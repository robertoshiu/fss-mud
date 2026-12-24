// telnet 外殼：IAC 協商（ECHO 隱藏密碼、GMCP 送 Char.Vitals／Room.Info），UTF-8，色碼轉 ANSI。

import net from 'node:net';
import { Session } from '../core/session.js';
import { toAnsi } from '../core/text.js';

const IAC = 255, DONT = 254, DO = 253, WONT = 252, WILL = 251, SB = 250, SE = 240;
const ECHO = 1, SGA = 3, NAWS = 31, GMCP = 201;
const MAX_LINE = 1024;

export class TelnetConn {
  constructor(socket) {
    this.socket = socket;
    this.state = 'data';
    this.line = [];
    this.sbBuf = [];
    this.cmd = 0;
    this.gmcp = false;
    this.cols = 80;
    this.kind = 'telnet';
    this.closed = false;
    this.onLine = null;
    this.onClose = null;
    socket.on('data', (b) => this.feed(b));
    socket.on('close', () => {
      this.closed = true;
      this.onClose?.();
    });
    socket.on('error', () => {});
  }

  raw(bytes) {
    if (!this.closed) this.socket.write(Buffer.from(bytes));
  }

  start() {
    this.raw([IAC, WILL, GMCP, IAC, DO, NAWS]);
  }

  // 位元組狀態機：剝除 IAC 協商，其餘組成一行
  feed(buf) {
    for (const b of buf) {
      switch (this.state) {
        case 'data':
          if (b === IAC) this.state = 'iac';
          else if (b === 10) this.flush();
          else if (b === 13 || b === 0) {
            /* 忽略 */
          } else if (b === 8 || b === 127) this.backspace();
          else if (this.line.length < MAX_LINE) this.line.push(b);
          break;
        case 'iac':
          if (b === IAC) {
            this.line.push(b);
            this.state = 'data';
          } else if (b === DO || b === DONT || b === WILL || b === WONT) {
            this.cmd = b;
            this.state = 'opt';
          } else if (b === SB) {
            this.sbBuf = [];
            this.state = 'sb';
          } else this.state = 'data';
          break;
        case 'opt':
          this.negotiate(this.cmd, b);
          this.state = 'data';
          break;
        case 'sb':
          if (b === IAC) this.state = 'sb-iac';
          else if (this.sbBuf.length < 4096) this.sbBuf.push(b);
          break;
        case 'sb-iac':
          this.state = b === SE ? 'data' : 'sb';
          if (b === IAC) this.sbBuf.push(IAC);
          if (b === SE) this.subnegotiation(this.sbBuf);
          break;
        default:
          this.state = 'data';
      }
    }
  }

  negotiate(cmd, opt) {
    if (cmd === DO) {
      if (opt === GMCP) {
        this.gmcp = true;
        return;
      }
      if (opt === ECHO || opt === SGA) return;
      this.raw([IAC, WONT, opt]);
    } else if (cmd === WILL) {
      if (opt === NAWS) return;
      this.raw([IAC, DONT, opt]);
    } else if (cmd === DONT && opt === GMCP) {
      this.gmcp = false;
    }
  }

  // NAWS 回報視窗大小：寬度兩個位元組、高度兩個位元組
  subnegotiation(buf) {
    if (buf[0] === NAWS && buf.length >= 5) {
      const w = buf[1] * 256 + buf[2];
      if (w >= 20 && w <= 400) this.cols = w;
    }
  }

  backspace() {
    if (!this.line.length) return;
    let i = this.line.length - 1;
    while (i > 0 && (this.line[i] & 0xc0) === 0x80) i--;
    this.line.length = i;
  }

  flush() {
    const text = Buffer.from(this.line).toString('utf8');
    this.line = [];
    this.onLine?.(text);
  }

  // ---- Session 的 conn 介面 ----
  send(text) {
    if (this.closed) return;
    this.socket.write(toAnsi(text).replace(/\r?\n/g, '\r\n'), 'utf8');
  }

  data(type, obj) {
    if (!this.gmcp || this.closed) return;
    const pkg = type === 'vitals' ? 'Char.Vitals' : type === 'room' ? 'Room.Info' : null;
    if (!pkg) return;
    // Room.Info 照 IRE 慣例：num、name、area、exits（方向 → 房號），地圖客戶端才畫得出來
    if (type === 'room') obj = { num: obj.num, id: obj.id, name: obj.name, area: obj.zone, zone: obj.area, exits: obj.exitMap || {} };
    const body = Buffer.from(`${pkg} ${JSON.stringify(obj)}`, 'utf8');
    const esc = [];
    for (const b of body) {
      esc.push(b);
      if (b === IAC) esc.push(IAC);
    }
    this.raw([IAC, SB, GMCP, ...esc, IAC, SE]);
  }

  echo(on) {
    this.raw([IAC, on ? WONT : WILL, ECHO]);
  }

  prompt() {
    if (!this.closed) this.socket.write('\r\n> ');
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    this.socket.end();
  }
}

export function startTelnet(world, { port, host }, log = console.log) {
  const perIp = new Map();
  const server = net.createServer((socket) => {
    const ip = socket.remoteAddress || '?';
    const n = (perIp.get(ip) || 0) + 1;
    if (n > 10) {
      socket.end('Too many connections.\r\n');
      return;
    }
    perIp.set(ip, n);
    socket.setNoDelay(true);
    // 對方斷電或斷網時不會送出 FIN，靠 keepalive 偵測
    socket.setKeepAlive(true, 60000);
    const conn = new TelnetConn(socket);
    conn.ip = ip;
    const session = new Session(world, conn);
    conn.onLine = (line) => session.input(line);
    conn.onClose = () => {
      perIp.set(ip, Math.max(0, (perIp.get(ip) || 1) - 1));
      session.disconnected();
    };
    conn.start();
    session.start();
  });
  server.listen(port, host, () => log(`telnet 伺服器：telnet ${host} ${port}`));
  return server;
}

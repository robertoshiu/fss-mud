// 零相依 WebSocket（RFC 6455）：握手、封包編解碼、ping/pong、close。只支援文字訊息。

import crypto from 'node:crypto';

const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
export const MAX_PAYLOAD = 64 * 1024;

export function acceptKey(key) {
  return crypto.createHash('sha1').update(key + GUID).digest('base64');
}

// 伺服器送出的封包不加遮罩
export function encodeFrame(payload, opcode = 0x1) {
  const data = Buffer.isBuffer(payload) ? payload : Buffer.from(String(payload), 'utf8');
  const len = data.length;
  let header;
  if (len < 126) {
    header = Buffer.alloc(2);
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  header[0] = 0x80 | opcode;
  return Buffer.concat([header, data]);
}

// 測試與客戶端模擬用：加遮罩的封包
export function encodeMaskedFrame(payload, opcode = 0x1) {
  const data = Buffer.from(String(payload), 'utf8');
  const frame = encodeFrame(data, opcode);
  const headLen = frame.length - data.length;
  const head = Buffer.from(frame.subarray(0, headLen));
  head[1] |= 0x80;
  const mask = crypto.randomBytes(4);
  const body = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i++) body[i] = data[i] ^ mask[i & 3];
  return Buffer.concat([head, mask, body]);
}

// 從緩衝區解出完整的封包；回傳 { frames, rest }。格式錯誤時拋出例外。
export function decodeFrames(buf) {
  const frames = [];
  let off = 0;
  while (buf.length - off >= 2) {
    const b0 = buf[off];
    const b1 = buf[off + 1];
    const fin = (b0 & 0x80) !== 0;
    const opcode = b0 & 0x0f;
    const masked = (b1 & 0x80) !== 0;
    let len = b1 & 0x7f;
    let p = off + 2;
    if (len === 126) {
      if (buf.length - p < 2) break;
      len = buf.readUInt16BE(p);
      p += 2;
    } else if (len === 127) {
      if (buf.length - p < 8) break;
      const big = buf.readBigUInt64BE(p);
      if (big > BigInt(MAX_PAYLOAD)) throw new Error('封包太大');
      len = Number(big);
      p += 8;
    }
    if (len > MAX_PAYLOAD) throw new Error('封包太大');
    let mask = null;
    if (masked) {
      if (buf.length - p < 4) break;
      mask = buf.subarray(p, p + 4);
      p += 4;
    }
    if (buf.length - p < len) break;
    const payload = Buffer.alloc(len);
    for (let i = 0; i < len; i++) payload[i] = mask ? buf[p + i] ^ mask[i & 3] : buf[p + i];
    frames.push({ fin, opcode, masked, payload });
    off = p + len;
  }
  return { frames, rest: buf.subarray(off) };
}

// 把一條已升級的 socket 包成簡單的訊息介面
export function wrapSocket(socket, { onMessage, onClose, pingMs = 30000 }) {
  let buf = Buffer.alloc(0);
  let fragments = [];
  let closed = false;
  // 每 30 秒 ping 一次；90 秒沒收到任何資料（含 pong）就當作斷線，走一般的斷線流程
  let lastSeen = Date.now();
  const beat = setInterval(() => {
    if (closed) return clearInterval(beat);
    if (Date.now() - lastSeen > pingMs * 3) {
      close(1001);
      return socket.destroy();
    }
    try {
      socket.write(encodeFrame('', 0x9));
    } catch {}
  }, pingMs);
  beat.unref?.();
  const close = (code = 1000) => {
    if (closed) return;
    closed = true;
    clearInterval(beat);
    const b = Buffer.alloc(2);
    b.writeUInt16BE(code);
    try {
      socket.write(encodeFrame(b, 0x8));
    } catch {}
    socket.end();
    onClose?.();
  };
  socket.on('data', (chunk) => {
    lastSeen = Date.now();
    buf = Buffer.concat([buf, chunk]);
    if (buf.length > MAX_PAYLOAD * 2) return close(1009);
    let res;
    try {
      res = decodeFrames(buf);
    } catch {
      return close(1009);
    }
    buf = Buffer.from(res.rest);
    for (const f of res.frames) {
      if (!f.masked) return close(1002);
      if (f.opcode === 0x8) return close(1000);
      if (f.opcode === 0x9) {
        socket.write(encodeFrame(f.payload, 0xa));
        continue;
      }
      if (f.opcode === 0xa) continue;
      if (f.opcode === 0x1 || f.opcode === 0x0) {
        fragments.push(f.payload);
        if (f.fin) {
          const text = Buffer.concat(fragments).toString('utf8');
          fragments = [];
          onMessage?.(text);
        }
      }
    }
  });
  socket.on('close', () => {
    if (!closed) {
      closed = true;
      clearInterval(beat);
      onClose?.();
    }
  });
  socket.on('error', () => {});
  return {
    send(text) {
      if (!closed) socket.write(encodeFrame(text));
    },
    close,
    get closed() {
      return closed;
    },
  };
}

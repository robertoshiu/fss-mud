// HTTP 外殼：提供網頁客戶端靜態檔，並在 /ws 升級成 WebSocket。

import { brand } from '../web/brand.js';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Session } from '../core/session.js';
import { acceptKey, wrapSocket } from './ws.js';

const WEB = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'web');
const FILES = {
  '/': ['client.html', 'text/html; charset=utf-8'],
  '/client.html': ['client.html', 'text/html; charset=utf-8'],
  '/client.css': ['client.css', 'text/css; charset=utf-8'],
  '/client.js': ['client.js', 'text/javascript; charset=utf-8'],
  '/scene.js': ['scene.js', 'text/javascript; charset=utf-8'],
  '/isomap.js': ['isomap.js', 'text/javascript; charset=utf-8'],
  '/piece.js': ['piece.js', 'text/javascript; charset=utf-8'],
  '/compass.js': ['compass.js', 'text/javascript; charset=utf-8'],
  '/diorama.js': ['diorama.js', 'text/javascript; charset=utf-8'],
  '/manifest.webmanifest': ['manifest.webmanifest', 'application/manifest+json; charset=utf-8'],
  '/icon.svg': ['icon.svg', 'image/svg+xml'],
  '/fonts/wuxia-kai.woff2': ['fonts/wuxia-kai.woff2', 'font/woff2'],
};

export function startHttp(world, { port, host }, log = console.log) {
  const perIp = new Map();
  const server = http.createServer(async (req, res) => {
    let url;
    try {
      url = new URL(req.url, 'http://x');
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('請求位址不正確');
    }
    const f = FILES[url.pathname];
    if (!f || req.method !== 'GET') {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('找不到頁面');
    }
    try {
      let body = await fs.readFile(path.join(WEB, f[0]));
      if (world.ed.id !== 'full' && !f[0].endsWith('.woff2')) body = brand(world.ed, f[0], body.toString('utf8'));
      res.writeHead(200, { 'Content-Type': f[1], 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
      res.end(body);
    } catch {
      res.writeHead(500);
      res.end();
    }
  });

  server.on('upgrade', (req, socket) => {
    let url;
    try {
      url = new URL(req.url, 'http://x');
    } catch {
      socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
      return;
    }
    const key = req.headers['sec-websocket-key'];
    if (url.pathname !== '/ws' || !key || String(req.headers.upgrade).toLowerCase() !== 'websocket') {
      socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
      return;
    }
    const ip = socket.remoteAddress || '?';
    const n = (perIp.get(ip) || 0) + 1;
    if (n > 10) {
      socket.end('HTTP/1.1 429 Too Many Requests\r\n\r\n');
      return;
    }
    perIp.set(ip, n);
    socket.write(
      'HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n' +
        `Sec-WebSocket-Accept: ${acceptKey(key)}\r\n\r\n`,
    );
    socket.setNoDelay(true);
    let session = null;
    const ws = wrapSocket(socket, {
      onMessage(text) {
        let line = text;
        try {
          const m = JSON.parse(text);
          if (m && m.t === 'naws') {
            const c = Number(m.cols);
            if (c >= 20 && c <= 400) conn.cols = Math.floor(c);
            return;
          }
          if (m && typeof m.text === 'string') line = m.text;
        } catch {}
        session?.input(line);
      },
      onClose() {
        const left = Math.max(0, (perIp.get(ip) || 1) - 1);
        // 歸零就移除鍵，避免長期開服後 perIp 累積空條目。
        if (left <= 0) perIp.delete(ip);
        else perIp.set(ip, left);
        session?.disconnected();
      },
    });
    const conn = {
      ip,
      cols: 80,
      panels: true,
      send: (text) => ws.send(JSON.stringify({ t: 'out', text })),
      data: (type, obj) => ws.send(JSON.stringify({ t: type, d: obj })),
      echo: (on) => ws.send(JSON.stringify({ t: 'echo', on })),
      close: () => ws.close(),
    };
    session = new Session(world, conn);
    session.start();
  });

  server.listen(port, host, () => log(`網頁客戶端：http://${host === '0.0.0.0' ? 'localhost' : host}:${port}/`));
  return server;
}

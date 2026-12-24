// 自寫小型打包器：把 web/local.js 與它引用的 core 模組包成函式作用域，連同網頁客戶端內嵌成 dist/fss-mud.html。
// 只支援本專案用到的 ESM 寫法：import {a, b as c} / import X / import * as N、export default、export function|class|const|let、export { a, b }。

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { EDITIONS } from '../core/editions.js';
import { brand } from '../web/brand.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');

function parseClause(clause) {
  clause = clause.trim();
  const out = { def: null, ns: null, named: [] };
  const ns = clause.match(/^\*\s+as\s+(\w+)$/);
  if (ns) {
    out.ns = ns[1];
    return out;
  }
  const brace = clause.match(/\{([\s\S]*)\}/);
  const before = clause.replace(/\{[\s\S]*\}/, '').replace(/,\s*$/, '').trim();
  if (before) out.def = before.replace(/,$/, '').trim();
  if (brace) {
    for (const part of brace[1].split(',').map((s) => s.trim()).filter(Boolean)) {
      const m = part.match(/^(\w+)(?:\s+as\s+(\w+))?$/);
      if (!m) throw new Error(`看不懂的 import：${part}`);
      out.named.push([m[1], m[2] || m[1]]);
    }
  }
  return out;
}

export function transform(src, file, resolve) {
  const deps = [];
  const exportsList = [];
  let code = src.replace(/^import\s+([\s\S]*?)\s+from\s+'([^']+)';?[ \t]*$/gm, (_, clause, spec) => {
    const target = resolve(spec);
    deps.push(target);
    const c = parseClause(clause);
    const lines = [];
    const req = `__require(${JSON.stringify(target)})`;
    if (c.ns) lines.push(`const ${c.ns} = ${req};`);
    if (c.def) lines.push(`const ${c.def} = ${req}.default;`);
    if (c.named.length) lines.push(`const { ${c.named.map(([a, b]) => (a === b ? a : `${a}: ${b}`)).join(', ')} } = ${req};`);
    return lines.join(' ');
  });
  if (/^import\s/m.test(code)) throw new Error(`${file} 有打包器看不懂的 import`);
  code = code.replace(/^export\s+default\s+/gm, '__exports.default = ');
  code = code.replace(/^export\s+((?:async\s+)?function\*?|class|const|let)\s+(\w+)/gm, (_, kw, name) => {
    exportsList.push([name, name]);
    return `${kw} ${name}`;
  });
  code = code.replace(/^export\s*\{([^}]*)\};?[ \t]*$/gm, (_, list) => {
    for (const part of list.split(',').map((s) => s.trim()).filter(Boolean)) {
      const m = part.match(/^(\w+)(?:\s+as\s+(\w+))?$/);
      exportsList.push([m[1], m[2] || m[1]]);
    }
    return '';
  });
  if (/^export\s/m.test(code)) throw new Error(`${file} 有打包器看不懂的 export`);
  const getters = exportsList.map(([local, name]) => `Object.defineProperty(__exports, ${JSON.stringify(name)}, { enumerable: true, get: () => ${local} });`).join('\n');
  return { code: `${code}\n${getters}`, deps };
}

// edition：要打包的版本；只換掉 web/edition.js 這一個模組
export async function bundle(entry, { edition = 'full' } = {}) {
  const mods = new Map();
  async function visit(abs) {
    const key = rel(abs);
    if (mods.has(key)) return key;
    mods.set(key, null);
    const src = key === 'web/edition.js' ? `export const EDITION = ${JSON.stringify(edition)};\n` : await fs.readFile(abs, 'utf8');
    const resolve = (spec) => {
      if (!spec.startsWith('.')) throw new Error(`${key} 引用了外部模組 ${spec}，單機版不支援`);
      return rel(path.resolve(path.dirname(abs), spec));
    };
    const { code, deps } = transform(src, key, resolve);
    mods.set(key, code);
    for (const d of deps) await visit(path.join(ROOT, d));
    return key;
  }
  const entryKey = await visit(path.join(ROOT, entry));
  let out = '(function () {\n"use strict";\nconst __defs = {}, __cache = {};\n';
  out += 'function __require(id) { if (__cache[id]) return __cache[id]; const e = (__cache[id] = {}); __defs[id](e, __require); return e; }\n';
  for (const [key, code] of mods) out += `__defs[${JSON.stringify(key)}] = function (__exports, __require) {\n${code}\n};\n`;
  out += `__require(${JSON.stringify(entryKey)});\n})();\n`;
  return out;
}

// 產出一個版本的單一頁面與它的網站目錄
async function build(ed, outFile, site) {
  const js = await bundle('web/local.js', { edition: ed.id });
  const read = (f) => fs.readFile(path.join(ROOT, f), 'utf8');
  const [html0, css0, client0, icon, manifest0, scene, isomap, piece] = await Promise.all([
    read('web/client.html'), read('web/client.css'), read('web/client.js'), read('web/icon.svg'), read('web/manifest.webmanifest'), read('web/scene.js'), read('web/isomap.js'), read('web/piece.js'),
  ]);
  const html = brand(ed, 'client.html', html0);
  let css = brand(ed, 'client.css', css0);
  // 字型內嵌，單檔離線也看得到楷體
  for (const [url, file] of [...css.matchAll(/url\("(fonts\/[\w.-]+\.woff2)"\)/g)]) css = css.replace(url, `url("data:font/woff2;base64,${(await fs.readFile(path.join(ROOT, 'web', file))).toString('base64')}")`);
  const client = brand(ed, 'client.js', client0);
  const manifest = brand(ed, 'manifest.webmanifest', manifest0);
  const safe = (s) => s.replace(/<\/script/gi, '<\\/script');
  const iconUri = `data:image/svg+xml,${encodeURIComponent(icon.trim())}`;
  const page = html
    .replace('<link rel="stylesheet" href="client.css">', () => `<style>\n${css}\n</style>`)
    .replace('<link rel="icon" href="icon.svg" type="image/svg+xml">', () => `<link rel="icon" href="${iconUri}" type="image/svg+xml">`)
    .replace(`<title>${ed.title}</title>`, `<title>${ed.title}（單機版）</title>`)
    .replace('<script src="scene.js"></script>\n<script src="isomap.js"></script>\n<script src="piece.js"></script>\n', '')
    .replace('<script src="client.js"></script>', () => `<script>\n${safe(scene)}\n</script>\n<script>\n${safe(isomap)}\n</script>\n<script>\n${safe(piece)}\n</script>\n<script>\n${safe(js)}\n</script>\n<script>\n${safe(client)}\n</script>`);
  if (page.includes('src="client.js"') || page.includes('src="scene.js"') || page.includes('src="isomap.js"') || page.includes('src="piece.js"') || page.includes('href="client.css"')) throw new Error('內嵌失敗：client.html 的標籤和打包器預期的不一樣');
  await fs.mkdir(site, { recursive: true });
  await fs.writeFile(outFile, page, 'utf8');
  // GitHub Pages 用的網站目錄：單一頁面 + 安裝到主畫面用的 manifest 與圖示
  await fs.writeFile(path.join(site, 'index.html'), page, 'utf8');
  await fs.writeFile(path.join(site, 'manifest.webmanifest'), manifest, 'utf8');
  await fs.writeFile(path.join(site, 'icon.svg'), icon, 'utf8');
  console.log(`已輸出 ${rel(outFile)} 與 ${rel(site)}/（${(page.length / 1024).toFixed(0)} KB）`);
}

async function main() {
  const dist = path.join(ROOT, 'dist');
  const site = path.join(dist, 'site');
  await build(EDITIONS.full, path.join(dist, 'fss-mud.html'), site);
  // 武俠版：單檔 dist/wuxia.html，網站放在子目錄 wuxia/
  await build(EDITIONS.wuxia, path.join(dist, 'wuxia.html'), path.join(site, 'wuxia'));
  await fs.writeFile(path.join(site, '.nojekyll'), '', 'utf8');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();

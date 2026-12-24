// v110：介面升級第一步——樣式收斂。顏色只寫在色票、文字對比、最小字級、觸控區。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { EDITIONS } from '../core/editions.js';
import { THEMES } from '../web/themes.js';
import { brand } from '../web/brand.js';

const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const css = read('web/client.css');
const js = read('web/client.js');

// 讀出樣式檔開頭的色票
const tokens = (text) => Object.fromEntries([...text.slice(0, text.indexOf('}')).matchAll(/--([\w-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]));
const lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const GROUND = ['bg', 'bg2', 'panel', 'sink', 'rite'];
const LINES = ['act2', 'line', 'gold2'];

test('v110：色票以外沒有寫死的顏色，也沒有用到不存在的變數', () => {
  const rules = css.slice(css.indexOf('* { box-sizing'));
  assert.deepEqual(rules.match(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\([^)]*\)/g) || [], []);
  assert.deepEqual(js.match(/['"`]#[0-9a-fA-F]{6}['"`]/g) || [], [], 'client.js 也不寫死顏色');
  const known = new Set([...Object.keys(tokens(css)), 'fs', 'title', 'lift', 'mono', 'sans', 'lf', 'app-h', 'ring', 'ring-skip', 'hit-x', 'north', 'mo', 'lp-rx', 'lp-rz', 'lp-a', 'lp-z', 'lp-u', 'lp-t']);
  for (const [, k] of rules.matchAll(/var\(--([\w-]+)/g)) assert.ok(known.has(k), `沒有定義 --${k}`);
});

test('v110：每個版本的色票欄位一致，文字在五種底色上對比都高於 4.5', () => {
  const star = tokens(css);
  assert.equal(Object.keys(star).length, 25);
  for (const [id, t] of Object.entries({ full: star, ...THEMES })) {
    assert.deepEqual(Object.keys(t).sort(), Object.keys(star).sort(), id);
    for (const [k, v] of Object.entries(t)) {
      if (GROUND.includes(k) || LINES.includes(k)) continue;
      for (const g of GROUND) assert.ok(contrast(v, t[g]) >= 4.5, `${id} ${k} 在 ${g} 上只有 ${contrast(v, t[g]).toFixed(2)}`);
    }
    for (const g of GROUND) assert.ok(contrast(t.line, t[g]) >= 2, `${id} 的線在 ${g} 上看不清`);
  }
  for (const id of Object.keys(EDITIONS)) if (id !== 'full') assert.ok(THEMES[id], `${id} 沒有色票`);
});

test('v110：最小字級 13 px，觸控與窄螢幕的按鈕至少 44 px', () => {
  for (const [, n] of css.matchAll(/font-size: ?([\d.]+)px/g)) assert.ok(Number(n) >= 13, `字級 ${n}`);
  for (const [, n] of css.matchAll(/--(?:fs|lf)[:,] ?([\d.]+)px/g)) assert.ok(Number(n) >= 13, `字級變數 ${n}`);
  assert.match(js, /Math\.max\(13, Math\.min\(22/, '玩家自己縮小字級也不低於 13');
  assert.match(js, /\(13 \/ M\.scale\)/, '地圖文字不隨縮放變小');
  for (const q of ['(pointer: coarse)', '(max-width: 1023px)']) {
    const at = css.indexOf(`@media ${q}`);
    assert.match(css.slice(at, at + 200), /button, \.prompt input, \.sect-search \{ min-height: 44px; \}/, q);
  }
  for (const [, n] of css.matchAll(/min-height: ?(\d+)px/g)) assert.ok(Number(n) >= 44, `有規則把高度壓到 ${n}`);
});

test('v110：武俠版只換色票與標題字型，其餘規則一字不差；網頁頂端顏色跟著換', () => {
  const ed = EDITIONS.wuxia;
  const out = brand(ed, 'client.css', css);
  assert.deepEqual(tokens(out), THEMES.wuxia);
  // 除了色票，只准多出標題字型：變數一行、檔尾的 @font-face 一段
  const rest = (s) => s.slice(s.indexOf('}')).replace(/\n\/\* 標題字型[\s\S]*$/, '').replace(/--title: [^;]+;/, '');
  assert.equal(rest(out), rest(css));
  assert.equal(brand(EDITIONS.full, 'client.css', css), css);
  assert.match(brand(ed, 'client.html', read('web/client.html')), new RegExp(`theme-color" content="${THEMES.wuxia.rite}"`));
  assert.equal(JSON.parse(brand(ed, 'manifest.webmanifest', read('web/manifest.webmanifest'))).background_color, THEMES.wuxia.bg);
  assert.ok(read('dist/wuxia.html').includes(`--bg: ${THEMES.wuxia.bg};`), '打包檔要重新產生');
});

test('v110：地圖方格只放最重要的一個標記，清單列出全部', () => {
  assert.match(js, /flags\[0\]\[0\]/);
  assert.match(js, /roomFlags\(r\)\.map\(\(\[, t\], i\) => h\('span'/);
  const order = [...js.slice(js.indexOf('function roomFlags'), js.indexOf('function roomNode')).matchAll(/flags\.push\(\['(.)'/g)].map((m) => m[1]);
  assert.equal(order.join(''), '任門師店宿任安');
});

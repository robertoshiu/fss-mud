// v116：介面升級第七步——星團版換膚。同一套版面，兩種材質；武俠版不變。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { EDITIONS } from '../core/editions.js';
import { brand } from '../web/brand.js';
import { ICONS, MARKS, THEMES } from '../web/themes.js';

const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const css = read('web/client.css');
const js = read('web/client.js');
const load = (f, key) => { const box = { window: {} }; vm.runInNewContext(read(f), box); return box.window[key]; };
const lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const star = Object.fromEntries([...css.slice(0, css.indexOf('}')).matchAll(/--([\w-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]));

test('v116：武俠版的用途色和原本的黃銅、水青一樣；星團版可操作是冷光、地點是恆星金', () => {
  const w = THEMES.wuxia;
  assert.deepEqual([w.act, w.act2, w.place], [w.gold, w.gold2, w.accent]);
  const hue = (h) => { const [r, , b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); return b > r ? 'cold' : 'warm'; };
  assert.equal(hue(star.act), 'cold');
  assert.equal(hue(star.place), 'warm');
  assert.equal(hue(star.gold), 'warm', '遊戲文字的亮黃與金錢仍是金色');
  // 亮底深字的按鈕（方向鍵、前往）也看得清
  for (const t of [star, w]) for (const k of ['act', 'gold', 'warn', 'bad']) assert.ok(contrast(t.sink, t[k]) >= 4.5, k);
});

test('v116：按得到的東西用 act，不再用 gold；地點名稱用 place', () => {
  const rule = (sel) => css.split('\n').find((l) => l.trim().startsWith(sel));
  for (const sel of ['.pad-key.on path', '.here .act {', '.tab[aria-selected="true"]', 'button.primary {', 'button:focus-visible', '.extra-dir {', '.worlds-go .pri,']) {
    assert.match(rule(sel), /var\(--act/, sel);
    assert.doesNotMatch(rule(sel), /var\(--gold/, sel);
  }
  for (const sel of ['.here-name {', '.map-title {', '.worlds h2 {']) assert.match(rule(sel), /var\(--place\)/, sel);
  assert.match(rule('.money b'), /var\(--gold\)/);
});

test('v116：兩種棋子都畫得出每一種人；野獸都是八角，星團版的人是六角；字看得清', () => {
  const P = load('web/piece.js', 'FSS_PIECE');
  const C = load('web/compass.js', 'FSS_COMPASS');
  assert.deepEqual([...P.arts].sort(), [...C.arts].sort());
  for (const art of P.arts) {
    const looks = new Set();
    for (const k of P.kinds) {
      const s = P.draw('劍', k, art);
      assert.ok(!/undefined|NaN/.test(s), `${art} ${k}`);
      looks.add(s);
      const corners = s.match(/<polygon points="([^"]+)"/)?.[1].split(' ').length || 0;
      assert.equal(corners, k === 'beast' ? 8 : art === 'star' ? 6 : 0, `${art} ${k}`);
      const ink = s.match(/<text[^>]*fill="(#[0-9a-f]{6})"/)[1];
      const top = [...s.matchAll(/ fill="(#[0-9a-f]{6})"/g)].map((m) => m[1]).slice(0, -1).filter((c) => c !== '#020a0b' && c !== '#ff7452' && c !== '#9fd8ff').at(-1);
      assert.ok(contrast(ink, top) >= 4.5, `${art} ${k} ${contrast(ink, top).toFixed(2)}`);
    }
    assert.equal(looks.size, P.kinds.length);
  }
});

test('v116：每個版本有自己的標誌、圖示與造型', () => {
  assert.match(js, /const ART = 'star';/);
  assert.match(read('web/client.html'), /<span class="mark" aria-hidden="true"><svg/);
  for (const [id, e] of Object.entries(EDITIONS)) {
    if (id === 'full') continue;
    assert.ok(MARKS[id] && ICONS[id] && e.client.art, id);
    assert.ok(brand(e, 'client.html', read('web/client.html')).includes(MARKS[id]));
    assert.equal(brand(e, 'icon.svg', read('web/icon.svg')), ICONS[id]);
    assert.ok(brand(e, 'client.js', js).includes(`const ART = '${e.client.art}';`));
  }
  // dist/site/ 不進版本庫，改看有提交的單一檔案裡內嵌的圖示
  const inlined = (f) => decodeURIComponent(read(f).match(/rel="icon" href="data:image\/svg\+xml,([^"]+)"/)[1]);
  assert.equal(inlined('dist/fss-mud.html'), read('web/icon.svg').trim());
  assert.equal(inlined('dist/wuxia.html'), ICONS.wuxia.trim());
  assert.notEqual(ICONS.wuxia, read('web/icon.svg'));
});

test('v116：換膚不碰版面——兩個版本的樣式只差色票與標題字型', () => {
  const rest = (s) => s.slice(s.indexOf('}')).replace(/\n\/\* 標題字型[\s\S]*$/, '').replace(/--title: [^;]+;/, '');
  assert.equal(rest(brand(EDITIONS.wuxia, 'client.css', css)), rest(css));
});

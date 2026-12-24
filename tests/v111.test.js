// v111：介面升級第二步——2D 資訊層。房間卡（here 面板）、羅盤方向鍵、圖示、標題字型。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { makeWorld, newChar } from './helpers.js';
import { EDITIONS } from '../core/editions.js';
import { brand } from '../web/brand.js';
import { FONTS } from '../web/themes.js';
import { fontChars } from '../tools/font-chars.mjs';

const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const js = read('web/client.js');

async function hero(edition = 'wuxia') {
  const w = makeWorld({ edition });
  const c = await newChar(w);
  c.s.rateLimited = () => false;
  c.conn.panels = true;
  return { w, c, p: c.player, here: () => c.data.filter((d) => d.type === 'here').at(-1)?.obj };
}

test('v111：不看文字紀錄，房間卡也說得出房名、描述、每個出口與每個人（兩個版本的每間房）', async () => {
  for (const ed of ['full', 'wuxia']) {
    const { w, p } = await hero(ed);
    for (const r of w.rooms.values()) {
      p.moveTo(r);
      const h = w.d.here.build(p);
      assert.equal(h.name, r.name);
      assert.equal(h.desc, r.desc);
      assert.deepEqual(h.exits.map((x) => x.dir), Object.keys(r.exits), r.id);
      for (const x of h.exits) assert.ok(x.name, `${r.id} 往 ${x.dir} 沒有名稱`);
      const others = r.livings().filter((l) => l !== p);
      assert.equal(h.people.reduce((n, q) => n + q.count, 0), others.length, `${r.id} 人數不符`);
      for (const q of h.people) assert.ok(q.name && [...q.glyph].length === 1 && q.glyph !== '？', `${r.id} ${q.name} 沒有代表字`);
      assert.ok(!/\{[A-Z]{3}\}/.test(JSON.stringify(h)), `${r.id} 有色碼外洩`);
    }
    assert.deepEqual(w.logs.filter((l) => /錯誤/.test(l)), []);
  }
});

test('v111：任務要找的人直接附上指令；有東西才出現「交出」', async () => {
  const { w, c, p, here } = await hero();
  await c.cmd('n');
  const elder = here().people.find((q) => q.name === '柳里正');
  assert.equal(elder.glyph, '柳');
  assert.match(elder.mark, /\?/);
  assert.match(elder.quest.label, /劫鏢/);
  await c.cmd(elder.quest.cmd);
  assert.equal(p.quests.main.step, 1, '照著按就完成第一步');
  p.quests.main.step = 2;
  p.moveTo(w.room('liuxi/dojo'));
  const give = () => w.d.here.build(p).people.find((q) => q.name === '嚴館主').quest;
  assert.match(give().cmd, /^give @\d+ to @\d+$/);
  for (const it of [...p.inv]) if (it.protoId === 'liuxi/iron-token') p.inv.splice(p.inv.indexOf(it), 1);
  assert.equal(give(), null);
});

test('v111：同種怪物疊成一張，受保護的人沒有「動手」', async () => {
  const { w, p } = await hero();
  p.moveTo(w.room('liuxi/hill'));
  const boar = w.d.here.build(p).people.find((q) => q.name === '後山野豬');
  assert.equal(boar.kind, 'beast');
  assert.equal(boar.glyph, '豬');
  assert.ok(boar.count >= 2 && boar.can.includes('kill') && !boar.can.includes('talk'));
  p.moveTo(w.room('liuxi/stockade'));
  assert.equal(w.d.here.build(p).people[0].kind, 'boss');
  p.moveTo(w.room('liuxi/clinic'));
  const doc = w.d.here.build(p).people.find((q) => q.name === '孫大夫');
  assert.ok(!doc.can.includes('kill') && doc.can.includes('shop') && doc.can.includes('talk'));
});

test('v111：有房間卡時走路只印一行，危險警告照樣出現；look、報讀模式、一般客戶端維持完整', async () => {
  const { w, c, p } = await hero();
  assert.match(await c.cmd('n'), /這裡明顯的出口是/, '沒開房間卡（telnet）照舊');
  await c.cmd('ui card on');
  const line = await c.cmd('n');
  assert.match(line, /▸ 石板街/);
  assert.doesNotMatch(line, /這裡明顯的出口是|兩旁是低矮的灰瓦屋/);
  assert.match(await c.cmd('look'), /這裡明顯的出口是/);
  p.moveTo(w.room('liuxi/hill'));
  assert.match(await c.cmd('e'), /⚠ 往 north（黑風嶺）/);
  await c.cmd('set screenreader on');
  assert.match(await c.cmd('w'), /這裡明顯的出口是/);
});

test('v111：走路、時辰、有人進出時才重送房間卡', async () => {
  const { w, c } = await hero();
  await c.cmd('look');
  const count = () => c.data.filter((d) => d.type === 'here').length;
  const n = count();
  await c.cmd('look');
  assert.equal(count(), n, '沒變就不送');
  w.clone('liuxi/hen').moveTo(c.player.room());
  await c.cmd('look');
  assert.equal(count(), n + 1);
});

test('v111：背包每樣東西都有圖示，客戶端畫得出來', async () => {
  const icons = new Set([...js.slice(js.indexOf('const ICONS = {'), js.indexOf('const ico =')).matchAll(/(\w+): 'M/g)].map((m) => m[1]));
  for (const ed of ['full', 'wuxia']) {
    const { w, p } = await hero(ed);
    p.inv.length = 0;
    for (const q of w.protos.values()) if (q.kind === 'item' && !(q.flags || []).includes('noget')) w.clone(q.id).moveTo(p);
    for (const it of w.d.ui.inv(p).items) assert.ok(icons.has(it.icon), `${it.name} ${it.icon}`);
  }
  for (const k of ['rest', 'water', 'work', 'portal', 'shop', 'bag']) assert.ok(icons.has(k), k);
});

test('v111：標題楷體涵蓋武俠版的房名、人名、武功與任務，檔案不超過 600 KB', () => {
  const have = new Set(read('web/fonts/wuxia-kai.txt'));
  const missing = [...fontChars('wuxia')].filter((c) => !have.has(c));
  // 原始字型沒有的罕用字會退回系統楷體；新增內容後缺字變多就要重跑 tools/font.py
  assert.ok(missing.length <= 12, `缺 ${missing.length} 字，請重跑 tools/font.py：${missing.join('')}`);
  assert.ok(fs.statSync(new URL('../web/fonts/wuxia-kai.woff2', import.meta.url)).size < 600 * 1024);
  assert.match(read('web/fonts/OFL.txt'), /SIL OPEN FONT LICENSE/i);
  const css = brand(EDITIONS.wuxia, 'client.css', read('web/client.css'));
  assert.ok(css.includes(`--title: "${FONTS.wuxia.family}"`) && css.includes(FONTS.wuxia.file));
  assert.ok(!read('web/client.css').includes('@font-face'), '原版不載入字型');
  const page = read('dist/wuxia.html');
  assert.ok(page.includes('data:font/woff2;base64,') && !page.includes(`url("${FONTS.wuxia.file}")`), '單機檔要內嵌字型');
});

test('v111：羅盤有鍵盤操作與報讀名稱，手機戰鬥時收起', () => {
  assert.match(js, /ArrowUp: 'north', ArrowDown: 'south', ArrowLeft: 'west', ArrowRight: 'east'/);
  assert.match(js, /setAttribute\('aria-label', on \? tip/);
  assert.match(js, /setAttribute\('aria-disabled', String\(!on\)\)/);
  const css = read('web/client.css');
  assert.match(css, /\.fighting #dock-pad \{ display: none; \}/);
  assert.match(css, /\.item\.q-rare \{[^}]*outline/, '稀有是雙框，不只換顏色');
});

// v115：介面升級第六步——3D 時刻與沙盤。圖形只是配圖：文字照舊、沒有畫面的連線不受影響、有退路。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { makeWorld, newChar } from './helpers.js';
import { EDITIONS } from '../core/editions.js';

const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const js = read('web/client.js');
const css = read('web/client.css');

async function hero(edition = 'wuxia', panels = true) {
  const w = makeWorld({ edition });
  const c = await newChar(w);
  c.s.rateLimited = () => false;
  c.conn.panels = panels;
  return { w, c, p: c.player, of: (t) => c.data.filter((d) => d.type === t).map((d) => d.obj) };
}

// 假的羅盤容器：只收 innerHTML，順便檢查沒有壞值
function compass() {
  const box = { window: {} };
  vm.runInNewContext(read('web/compass.js'), box);
  return box.window.FSS_COMPASS;
}
const clean = (s) => assert.ok(!/undefined|NaN|Infinity/.test(s), s.match(/.{40}(undefined|NaN|Infinity).{20}/)?.[0]);

test('v115：突破成功才有時刻；失敗、沒有畫面、報讀模式都沒有，文字不變', async () => {
  const run = async (panels, sr) => {
    const h = await hero('wuxia', panels);
    if (sr) await h.c.cmd('set screenreader on');
    const { p, c, w } = h;
    p.exp = 1e7;
    p.maxNeili = 5000;
    p.neili = 5000;
    p.hp = p.maxHp;
    p.moveTo(w.room('liuxi/hill'));
    let text = '';
    for (let i = 0; i < 12 && !p.realm; i++) { p.hp = p.maxHp; p.maxNeili = 5000; text = await c.cmd('breakthrough'); if (!p.realm) assert.equal(h.of('moment').length, 0, '失敗不演'); p.deviation = 0; }
    assert.equal(p.realm, 1, text);
    assert.match(text, /突破到了/);
    return h.of('moment');
  };
  const [m] = await run(true);
  assert.deepEqual([m.kind, m.tier, [...m.glyph].length], ['realm', 1, 1]);
  assert.ok(m.name);
  assert.equal((await run(false)).length, 0);
  assert.equal((await run(true, true)).length, 0);
});

test('v115：武俠版交出寨主鐵牌時令牌合一，只有一次', async () => {
  const { w, p, of } = await hero();
  const i = w.ed.main.findIndex((q) => q.moment === 'token');
  assert.equal(w.ed.main.filter((q) => q.moment).length, 1);
  assert.equal(w.ed.main[i].id, 'chief');
  p.quests.main.step = i;
  w.d.quest.complete(p);
  assert.deepEqual(of('moment').map((m) => [m.kind, m.name]), [['token', '壬申羅盤令']]);
  assert.ok(p.inv.some((x) => x.protoId === 'liuxi/whole-token'));
});

test('v115：驛站與星門：portal 送出世界清單；太危險的先警告，再選一次才會去', async () => {
  for (const ed of ['full', 'wuxia']) {
    const { w, c, p, of } = await hero(ed);
    p.moveTo(w.room(EDITIONS[ed].gateRoom));
    const text = await c.cmd('portal');
    const [d] = of('worlds');
    assert.equal(d.warn, null);
    assert.equal(d.list.length, w.d.nav.worlds().length);
    for (const x of d.list) {
      assert.ok(text.includes(x.name), '文字清單仍在');
      assert.ok(['ok', 'hard', 'easy', 'danger'].includes(x.fit) && x.levels);
    }
    const far = d.list.at(-1);
    assert.equal(far.fit, 'danger');
    await c.cmd(`portal ${far.key}`);
    assert.equal(of('worlds').at(-1).warn, far.key);
    assert.equal(p.room().id, EDITIONS[ed].gateRoom, '第一次只警告');
    await c.cmd(`portal ${far.key}`);
    assert.notEqual(p.room().id, EDITIONS[ed].gateRoom);
  }
  const t = await hero('wuxia', false);
  t.p.moveTo(t.w.room('liuxi/station'));
  await t.c.cmd('portal');
  assert.equal(t.of('worlds').length, 0);
});

test('v115：羅盤、突破、令牌的圖沒有壞值；漸層 id 不重複；字型收了羅盤的字', () => {
  const C = compass();
  const node = () => ({ style: { setProperty() {} }, clientWidth: 300, classList: { toggle() {} }, querySelectorAll: () => [], querySelector: () => node(), innerHTML: '' });
  const ids = [];
  for (const art of C.arts) {
    for (const n of [0, 6, 10]) {
      const el = node();
      C.build(el, { art, worlds: Array.from({ length: n }, (_, i) => `世界${i}・<b>`), get: () => '' }).to(0);
      clean(el.innerHTML);
      assert.ok(!el.innerHTML.includes('<b>'));
      ids.push(...[...el.innerHTML.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
    }
  }
  assert.equal(new Set(ids).size, ids.length);
  for (let t = 1; t <= 12; t++) clean(C.realm('<g/>', t, () => ''));
  clean(C.token(() => ''));
  const have = read('web/fonts/wuxia-kai.txt');
  for (const c of '子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬令突破境界') assert.ok(have.includes(c), c);
  for (const [id, e] of Object.entries(EDITIONS)) if (e.client) assert.ok(C.arts.includes(e.client.art), id);
});

test('v115：沙盤的網格：每個區域都蓋得出來、沒有壞值，每一面都有背面可轉', () => {
  const box = { window: { devicePixelRatio: 1 }, document: { createElement: () => ({}) } };
  vm.createContext(box);
  vm.runInContext(read('web/isomap.js'), box);
  vm.runInContext(read('web/diorama.js'), box);
  const { FSS_ISO: ISO, FSS_DIORAMA: DIO } = box.window;
  const w = makeWorld();
  let biggest = 0;
  for (const z of w.zones.values()) {
    if (!z.rooms.length) continue;
    const m = w.d.ui.zoneMap(z.id);
    const rooms = ISO.prepare(m.rooms.map((r) => ({ id: r.id, gx: r.x, gy: r.y, alt: r.alt, k: 1, terrain: r.terrain, prop: r.prop, style: r.style, edge: '#ff0000' })),
      m.rooms.flatMap((r) => Object.values(r.exits).filter((to) => r.id < to).map((to) => ({ a: r.id, b: to, dash: false }))));
    const g = DIO.mesh(rooms, { rim: '#5d190f', felt: '#17383b' });
    assert.equal(g.data.length, g.count * 10);
    assert.ok(g.data.every(Number.isFinite), z.id);
    biggest = Math.max(biggest, g.count);
  }
  assert.ok(biggest < 250000, `最大 ${biggest} 個頂點`);
  // 屋子四面都有牆：法線涵蓋東西南北
  const dirs = new Set(ISO.geometry('屋內', '', 'east', 0).map((f) => ISO.normal(f.pts).map((v) => Math.round(v)).join()));
  for (const d of ['1,0,0', '-1,0,0', '0,1,0', '0,-1,0']) assert.ok([...dirs].some((x) => x.replace(/-0/g, '0') === d), d);
});

test('v115：可以跳過、有退路，兩個版本都打包', () => {
  assert.match(js, /addEventListener\('keydown', \(\) => moOn && nextMoment\(\), true\)/);
  assert.match(js, /if \(!COMP \|\| S\.sr \|\| document\.hidden\) return;/);
  assert.match(js, /webglcontextlost/);
  assert.match(js, /ms: store\.get\('seen'\) \? 600 : 1600/);
  assert.match(css, /prefers-reduced-motion: reduce\) \{\n {2}\.lp-obj/);
  assert.doesNotMatch(css.slice(css.indexOf('/* 時刻')), /infinite/);
  for (const [f, art] of [['dist/fss-mud.html', 'star'], ['dist/wuxia.html', 'luopan']]) {
    const page = read(f);
    assert.ok(page.includes('window.FSS_COMPASS = {') && page.includes('window.FSS_DIORAMA = '), f);
    assert.ok(page.includes(`const ART = '${art}'`), f);
  }
  for (const f of ['compass', 'diorama']) assert.match(read('server/http.js'), new RegExp(`'/${f}\\.js'`));
});

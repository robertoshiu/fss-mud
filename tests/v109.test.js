// v109：版本切割（武俠版）。原版內容不變、武俠版自成一體、用語不外洩、主線走得完。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { makeWorld, makeClient } from './helpers.js';
import full from '../core/content/index.js';
import { getContent, rebuildFullForTest } from '../core/content/build.js';
import { EDITIONS, applyTerms, editionDef } from '../core/editions.js';
import { brand, savePrefixOf } from '../web/brand.js';
import { bundle } from '../tools/bundle.mjs';

const J = (x) => JSON.stringify(x);
const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

async function hero(w, id, gift = '1', name = '柳無名') {
  const c = makeClient(w);
  c.s.rateLimited = () => false;
  for (const x of [id, 'y', 'abc123', 'abc123', name, '1', gift, 'y', '2']) await c.cmd(x);
  assert.equal(c.s.state, 'playing');
  return c;
}

test('v109：先組武俠版再重組原版，原版內容完全相同', () => {
  getContent('wuxia');
  const now = Object.fromEntries(full.zones.map((z) => [z.id, J(z)]));
  for (const z of rebuildFullForTest()) assert.ok(J(z) === now[z.id], `${z.id} 內容不一致`);
  assert.ok(!full.zones.some((z) => z.id === 'liuxi'), '新手鎮不該出現在原版');
  assert.equal(applyTerms(EDITIONS.full, '100 枚星團幣'), '100 枚星團幣');
  assert.throws(() => editionDef('nope'), /沒有這個版本/);
});

test('v109：武俠版自成一體——內容檢查全過、沒有指向外部的參照', () => {
  const w = makeWorld({ edition: 'wuxia' });
  assert.deepEqual(w.validate(), []);
  assert.deepEqual(w.content.pruned, { drops: 0, weapon: 0, wear: 0, carry: 0, sells: 0, spawns: 0 });
  assert.deepEqual(w.logs, []);
  assert.deepEqual([...w.zones.keys()], EDITIONS.wuxia.zones);
  // 六個武俠世界都在，霹靂的人物與武功保留原名
  assert.deepEqual(w.d.nav.worlds().map((x) => x.key).sort(), ['eastern', 'fengyun', 'jianghu', 'pili', 'xiake', 'xiuzhen']);
  for (const id of ['su-huanzhen', 'yiyeshu']) assert.ok(w.protos.get(`w-pili/${id}`), id);
  assert.equal(applyTerms(w.ed, w.content.skills['nazhen-shenjue'].name), '納真神訣');
  for (const t of [...w.ed.sectTargets, ...w.ed.bounties]) assert.ok(w.protos.has(t.target), t.target);
  for (const s of w.ed.sectErrands) assert.ok(w.protos.has(s.item), s.item);
  for (const [n, room] of w.ed.landmarks) assert.ok(w.room(room), `${n} ${room}`);
  assert.ok(w.ed.sectTargets.length >= 80 && w.ed.bounties.length >= 50 && Object.keys(w.ed.families).length === 55);
});

test('v109：停用的系統沒有指令，突破用品在武俠版買得到', () => {
  const w = makeWorld({ edition: 'wuxia' });
  for (const n of EDITIONS.wuxia.disabledCommands) assert.ok(!w.cmds.get(n), n);
  const all = makeWorld();
  for (const n of EDITIONS.wuxia.disabledCommands) assert.ok(all.cmds.get(n), `原版應該有 ${n}`);
  const sold = new Set([...w.protos.values()].flatMap((p) => (p.shop?.sells || []).map((x) => w.resolveId(p.zone, x))));
  for (const id of ['zhuji-pill', 'jindan-pill', 'salve', 'bread', 'waterskin']) assert.ok(sold.has(`common/${id}`), id);
  assert.equal(w.protos.get('common/zhuji-pill').name, '先天丹');
  assert.ok(w.protos.get('common/zhuji-pill').ids.includes('先天丹'));
});

test('v109：柳溪鎮每個五級帶都有可重複打的怪，每間房都走得到', () => {
  const w = makeWorld({ edition: 'wuxia' });
  const rooms = [...w.rooms.values()].filter((r) => r.zone === 'liuxi');
  assert.ok(rooms.length >= 15);
  const mobs = [...w.protos.values()].filter((p) => p.zone === 'liuxi' && p.kind === 'npc' && !(p.flags || []).some((f) => ['nokill', 'spar', 'boss'].includes(f)));
  for (let lo = 1; lo <= 16; lo += 5) assert.ok(mobs.some((m) => m.level >= lo && m.level < lo + 5), `${lo}–${lo + 4} 級沒有怪`);
  for (const r of rooms) assert.ok(r.id === 'liuxi/clinic' || w.d.nav.findPath({ mech: null, tower: 0 }, 'liuxi/clinic', r.id, null)?.length, r.id);
});

// 掃過玩家看得到的文字，不能出現星團設定
const LEAK = /星團|法提瑪|Fatima|\bMH\b|究加|(?<!聖|諾頓|我們)騎士團|史坦德|異界|星門|機甲|彗星|格利斯|德爾塔|星墜(?!坑)|(?<!冥)王都|伊斯塔|星港|KOK|坦格拉|異想世界|失落的國度|凡人修仙|靈根|掌天瓶|(?<!南)修真|星際|致敬|\bportal\b|各江湖各地|江湖各地(?:代號|的入口)|的江湖各地|江湖江湖|京師(?:鐵匠|練武|中央)|復刻|經驛站|undefined|\[object/;

test('v109：指令輸出與面板資料沒有星團用語', async () => {
  const w = makeWorld({ edition: 'wuxia' });
  const c = await hero(w, 'leaka');
  const p = c.player;
  const bad = [];
  const run = async (cmd) => {
    const logs = w.logs.length;
    c.data.length = 0;
    const text = [await c.cmd(cmd), ...c.data.map((d) => J(d.obj))].join('\n');
    for (const l of text.split('\n')) {
      const m = l.match(LEAK);
      if (m && !/"portal"/.test(l.slice(m.index - 1, m.index + 8))) bad.push(`${cmd}：${l.slice(Math.max(0, m.index - 20), m.index + 30)}`);
    }
    for (const l of w.logs.slice(logs)) if (/錯誤/.test(l)) bad.push(`${cmd}：${l.slice(0, 200)}`);
  };
  for (const cm of w.cmdList) {
    if ((cm.level || 0) > 0 || cm.name === 'quit') continue;
    await run(`help ${cm.name}`);
    await run(cm.name);
  }
  for (const k of Object.keys(w.content.help)) await run(`help ${k}`);
  for (const f of Object.keys(w.ed.families)) await run(`sect ${f}`);
  for (const x of ['help family all', 'sect all']) await run(x);
  for (const lv of [10, 40, 120, 400]) {
    for (const k of ['sword', 'dodge', 'parry', 'force']) p.skills[k] = lv;
    for (const x of ['guide', 'next', 'hunt', 'realm', 'score', 'features']) await run(x);
  }
  for (const id of ['w-eastern/entry', 'w-jianghu/entry', 'w-xiake/entry', 'w-fengyun/entry', 'w-xiuzhen/entry', 'ghost/entry']) {
    p.moveTo(w.room(id));
    for (const x of ['look', 'map', 'travel', 'intel', 'portal', 'supply', 'areas', 'stories']) await run(x);
  }
  for (const [k, v] of Object.entries(w.d.guide.HINTS)) if (!w.ed.disabledHints.includes(k) && !k.startsWith('xiuxian_') && LEAK.test(applyTerms(w.ed, v))) bad.push(`提示 ${k}`);
  assert.deepEqual([...new Set(bad)], []);
  assert.equal(c.s.state, 'playing', '掃描途中斷線，後面的指令等於沒測');
  assert.match(await c.cmd('score'), /銀兩/);
});

test('v109：房間、人物、物品、劇情的文字沒有星團用語', () => {
  const w = makeWorld({ edition: 'wuxia' });
  const bad = [];
  const walk = (v, path) => {
    if (typeof v === 'string') {
      const t = applyTerms(w.ed, v);
      if (LEAK.test(t) && v !== 'portal') bad.push(`${path}：${t.slice(0, 60)}`);
    } else if (Array.isArray(v)) {
      if (!path.endsWith('.ids')) v.forEach((x) => walk(x, path));
    } else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!(path.endsWith('.world') && k === 'name')) walk(x, `${path}.${k}`);
  };
  for (const z of w.content.zones) walk(z, z.id);
  for (const m of w.ed.main) walk(m, `主線.${m.id}`);
  for (const b of w.ed.bounties) walk(b, '懸賞');
  assert.deepEqual(bad, []);
});

test('v109：用語替換不會誤傷人名、劇情名與一般句子', () => {
  const ed = EDITIONS.wuxia;
  for (const s of ['冥帝冥王都不是好惹的', '號「南修真」', '銀白南修真道袍', '歸元金丹', '九轉金丹', '九重天劫・問道凌霄', '每日養花、觀蝶、練氣，說起周伯通時', '納真神訣', '苦境武林', '異度魔界', '朱皇寶典']) {
    assert.equal(applyTerms(ed, s), s);
  }
  assert.equal(applyTerms(ed, '賞你 300 枚星團幣，回王都去'), '賞你 300 兩，回京師去');
  assert.equal(applyTerms(ed, '練氣 → 築基 → 金丹 → 元嬰'), '後天 → 先天 → 宗師 → 大宗師');
});

test('v109：四種預設配點，照主線指示打第一場都能贏八成五以上', async () => {
  let win = 0;
  const N = 8;
  for (let g = 1; g <= 4; g++) {
    for (let i = 0; i < N; i++) {
      const w = makeWorld({ edition: 'wuxia', seed: g * 1000 + i });
      const c = await hero(w, 'first', String(g));
      const p = c.player;
      const walk = async (cmd) => { await c.cmd(cmd); for (let k = 0; k < 400 && p.travelling; k++) w.pulse(); };
      await walk('travel quest');
      await c.cmd('ask 里正 about 劫鏢');
      await walk('travel 武館');
      for (const x of ['wield 木劍', 'learn trainer sword 10', 'learn trainer parry 10']) await c.cmd(x);
      await walk('travel quest');
      await c.cmd('kill 探子');
      for (let k = 0; k < 4000 && p.isFighting(); k++) w.pulse();
      if (p.quests.main.step >= 2 && !p.ghost) win++;
    }
  }
  assert.ok(win / (4 * N) >= 0.85, `首戰勝率 ${win}/${4 * N}`);
  if (process.env.SHOW) console.log('首戰', win, 4 * N);
});

test('v109：主線從黑風寨一路做到拜師，只用玩家指令', async () => {
  const w = makeWorld({ edition: 'wuxia' });
  const c = await hero(w, 'mainline');
  const p = c.player;
  const walk = async (cmd) => { const t = await c.cmd(cmd); for (let k = 0; k < 600 && p.travelling; k++) w.pulse(); return t; };
  const beat = async (n) => { await c.cmd(`kill ${n}`); for (let k = 0; k < 4000 && p.isFighting(); k++) { p.hp = p.maxHp; w.pulse(); } await c.cmd('loot'); };
  for (const k of ['sword', 'parry', 'dodge', 'force']) p.skills[k] = 60; // 戰力另外測，這裡只看流程
  await walk('travel quest'); await c.cmd('ask 里正 about 劫鏢'); await c.cmd('wield 木劍');
  await walk('travel quest'); await beat('探子');
  await walk('travel quest'); await c.cmd('give 鐵牌 to 館主');
  assert.equal(w.ed.main[p.quests.main.step].id, 'kiln');
  await walk('travel quest'); for (let i = 0; i < 3; i++) await beat('毛賊');
  assert.equal(w.ed.main[p.quests.main.step].id, 'chief');
  await walk('travel 黑風寨'); await beat('寨主'); await walk('travel 武館'); await c.cmd('give 寨主鐵牌 to 館主');
  assert.ok(p.inv.some((i) => i.protoId === 'liuxi/whole-token'), '拿到壬申羅盤令');
  assert.match(await walk('travel quest'), /柳溪驛站/);
  assert.match(await c.cmd('ride'), /輿圖/);
  await c.cmd('ride eastern');
  if (p.room().zone !== 'w-eastern') await c.cmd('ride eastern');
  assert.equal(p.room().zone, 'w-eastern');
  assert.equal(w.ed.main[p.quests.main.step].id, 'join');
  assert.doesNotMatch(await c.cmd('travel quest'), /錯誤/);
  p.travelling = null;
  await walk('travel 封山劍派');
  await c.cmd('bai 陸青崖');
  assert.equal(p.family, 'fengshan');
  assert.equal(w.ed.main[p.quests.main.step].id, 'first');
  p.moveTo(w.room('w-eastern/entry'));
  await c.cmd('ride home');
  assert.equal(p.room().id, 'liuxi/station');
});

test('v109：死後從還陽橋回到武俠版的起點', async () => {
  const w = makeWorld({ edition: 'wuxia' });
  const c = await hero(w, 'ghosta');
  w.d.combat.die ? w.d.combat.die(c.player, null) : w.d.death.die(c.player, null);
  assert.equal(c.player.ghost, true);
  assert.equal(c.player.room().name, '黃泉路・起點');
  for (const x of ['n', 'n', 'n', 'out']) await c.cmd(x);
  assert.equal(c.player.ghost, false);
  assert.equal(c.player.room().zone, 'liuxi');
});

test('v109：網頁客戶端換上武俠版名稱，存檔前綴分開，原版不動', async () => {
  const ed = EDITIONS.wuxia;
  for (const f of ['client.html', 'client.js', 'manifest.webmanifest']) {
    const src = read(`web/${f}`);
    assert.equal(brand(EDITIONS.full, f, src), src);
    const out = brand(ed, f, src);
    assert.doesNotMatch(out, /星團|法提瑪|異界|星門|究加|傳送門/, f);
    if (f !== 'client.js') assert.ok(out.includes(ed.title));
  }
  assert.notEqual(savePrefixOf('wuxia'), savePrefixOf('full'));
  assert.equal(savePrefixOf('full'), 'fss-mud:');

  const js = await bundle('web/local.js', { edition: 'wuxia' });
  const store = new Map();
  const sandbox = {
    console, setInterval: () => 0, clearInterval() {},
    localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) },
    document: { addEventListener() {}, visibilityState: 'visible' }, addEventListener() {},
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(js, sandbox);
  const out = [];
  const t = sandbox.FSS_LOCAL.connect((m) => m.t === 'out' && out.push(m.text));
  for (const line of ['solo', 'y', '柳無名', '1', '2', 'y', '1']) t.send(line);
  await new Promise((r) => setTimeout(r, 300));
  assert.match(out.join(''), /回春堂/);
  assert.ok(store.has('fss-mud-wuxia:p:solo'));
  assert.ok(![...store.keys()].some((k) => k.startsWith('fss-mud:')));
});

// v90：鹿鼎記周邊支線（羅剎女莫斯科宮廷政變、胡逸之三聖庵、韋家七美大團圓）＋歸辛樹 L145 校正。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

function startLine(w, p, line) {
  w.d.story.ensure(p);
  for (const req of line.requires || []) if (!p.quests.linesDone.includes(req)) p.quests.linesDone.push(req);
  w.d.story.onAsk(p, { protoId: line.giver }, String(line.topic).split('|')[0]);
  assert.ok(p.quests.lines[line.id], `劇情 ${line.id} 應可由 ${line.giver} 接取`);
}
function drive(w, p, g) {
  if (g.type === 'ask') w.d.story.onAsk(p, { protoId: g.npc }, String(g.topic).split('|')[0]);
  else if (g.type === 'enter') w.d.story.onEnter(p, w.room(g.room));
  else if (g.type === 'duel') w.d.story.onSparWin(p, { protoId: g.target });
  else if (g.type === 'kill') w.d.story.onKill(p, { protoId: g.target });
  else if (g.type === 'collect') {
    const need = (g.count || 1) - p.inv.filter((o) => o.protoId === g.item).length;
    for (let i = 0; i < Math.max(0, need); i++) w.clone(g.item).moveTo(p);
    w.d.story.onGet(p);
  } else if (g.type === 'give') {
    const npc = w.clone(g.npc); npc.moveTo(p.room());
    const it = p.inv.find((o) => o.protoId === g.item) || w.clone(g.item); it.moveTo(p);
    w.d.story.onGive(p, npc, it);
  } else throw new Error(`未支援 goal type ${g.type}`);
}
function walkStory(w, p, line) {
  startLine(w, p, line);
  for (let i = 0; i < line.steps.length; i++) {
    if (p.quests.lines[line.id]?.step !== i) continue;
    drive(w, p, line.steps[i].goal);
    if (i < line.steps.length - 1) assert.equal(p.quests.lines[line.id]?.step, i + 1, `${line.id} 第 ${i + 1} 步應推進`);
    else assert.ok(p.quests.linesDone.includes(line.id), `${line.id} 應完成`);
  }
}

test('胡逸之 L140 百勝刀王：ask／技能／abilities／兵器／掉落／spar／三聖庵 spawn；伊凡 L120 boss+spar；歸辛樹 L145', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  const simNames = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'sim').map((p) => p.name);
  const hu = w.protos.get('w-xiake/huyizhi');
  assert.ok(hu, '胡逸之存在');
  assert.equal(hu.name, '胡逸之');
  assert.equal(hu.title, '百勝刀王');
  assert.equal(hu.level, 140);
  assert.ok((hu.ids || []).includes('百勝刀王') && (hu.ids || []).includes('胡逸之'));
  assert.ok(Object.keys(hu.ask || {}).length >= 4, '胡逸之 ask≥4');
  assert.ok(Object.keys(hu.skills || {}).length >= 4, '胡逸之技能≥4');
  assert.ok((hu.abilities || []).length >= 2, '胡逸之 abilities≥2');
  assert.ok(hu.weapon && w.protos.get(`w-xiake/${hu.weapon}`), '胡逸之兵器存在');
  assert.ok((hu.drops || []).some((d) => w.resolveId('w-xiake', d.item) === 'w-xiake/huyizhi-saber'), '胡逸之掉百勝刀');
  assert.ok((hu.flags || []).includes('spar'), '胡逸之可切磋');
  assert.equal(w.d.nav.spawnRoomOf('w-xiake/huyizhi'), 'w-xiake/sansheng-an');
  assert.ok(w.room('w-xiake/sansheng-an').spawns.some((s) => (s.id || s.npc) === 'huyizhi' || (s.id || s.npc) === 'w-xiake/huyizhi'));
  for (const s of simNames) assert.ok(!hu.name.includes(s) && !s.includes(hu.name), `胡逸之不可與 sim「${s}」互含`);

  const ivan = w.protos.get('w-xiake/luosha-coup-leader');
  assert.ok(ivan, '羅剎近衛統領伊凡存在');
  assert.equal(ivan.name, '伊凡');
  assert.equal(ivan.level, 120);
  assert.ok((ivan.flags || []).includes('boss') && (ivan.flags || []).includes('spar'), '伊凡 boss+spar');
  assert.equal(w.d.nav.spawnRoomOf('w-xiake/luosha-coup-leader'), 'w-xiake/moscow-throne');
  assert.ok(ivan.ask && Object.keys(ivan.ask).length >= 3, '伊凡有 ask');
  assert.ok(ivan.weapon && ivan.drops?.length, '伊凡有兵器與掉落');

  const ql = w.protos.get('w-xiake/qiluonuofu');
  assert.ok(ql, '齊洛諾夫存在');
  assert.equal(ql.level, 105, '齊洛諾夫 L105');
  assert.ok(Object.keys(ql.ask || {}).length >= 3, '齊洛諾夫有 ask');
  assert.ok([...w.rooms.values()].some((r) => (r.spawns || []).some((s) => (s.id || s.npc) === 'qiluonuofu' || (s.id || s.npc) === 'w-xiake/qiluonuofu')), '齊洛諾夫有 spawn');
  assert.ok((w.room('w-xiake/moscow-palace').spawns || []).length >= 1, '克里姆林宮有 spawn');

  assert.equal(w.protos.get('w-xiake/gui-xinshu').level, 145, '歸辛樹校正為 L145');
});

test('新房間莫斯科・克里姆林宮／沙皇殿：互逆、可達、details≥2、spawn；羅剎宮廷北接；三聖庵 spawn 胡逸之', () => {
  const w = makeWorld();
  const palace = w.room('w-xiake/moscow-palace');
  const throne = w.room('w-xiake/moscow-throne');
  assert.ok(palace && throne, '兩間莫斯科房存在');
  assert.match(palace.name, /克里姆林宮/);
  assert.match(throne.name, /沙皇殿/);
  assert.equal(w.room('w-xiake/luosha-court').exits.north, 'w-xiake/moscow-palace', '羅剎宮廷北通克里姆林宮');
  assert.equal(palace.exits.south, 'w-xiake/luosha-court');
  assert.equal(palace.exits.north, 'w-xiake/moscow-throne');
  assert.equal(throne.exits.south, 'w-xiake/moscow-palace');
  for (const r of [palace, throne]) {
    assert.ok(r.details && Object.keys(r.details).length >= 2, `${r.id} details≥2`);
    assert.ok((r.spawns || []).length >= 1, `${r.id} spawn`);
  }
  // 由 w-xiake/entry 做 BFS，確認新房間可達。
  const seen = new Set(['w-xiake/entry']); const q = ['w-xiake/entry'];
  while (q.length) { const id = q.shift(); for (const to of Object.values(w.room(id)?.exits || {})) if (!seen.has(to)) { seen.add(to); q.push(to); } }
  assert.ok(seen.has('w-xiake/moscow-palace') && seen.has('w-xiake/moscow-throne'), '新房間可由 entry 到達');
  assert.ok(seen.has('w-xiake/sansheng-an'), '三聖庵可達');
  assert.ok(w.room('w-xiake/sansheng-an').spawns.some((s) => (s.id || s.npc) === 'huyizhi' || (s.id || s.npc) === 'w-xiake/huyizhi'), '三聖庵有胡逸之 spawn');
  // 既有 yakesa/qimei 故事步驟未被改動。
  assert.equal(w.d.story.lines.get('w-xiake-yakesa').steps.length, 4, '既有雅克薩仍 4 步');
  assert.equal(w.d.story.lines.get('w-xiake-qimei').steps.length, 8, '既有韋家七美仍 8 步');
});

test('三條新劇情：id／title／giver／requires／min／steps 型別與主題正確', () => {
  const w = makeWorld();
  const y = w.d.story.lines.get('w-xiake-yakesa-coup');
  assert.ok(y, '莫斯科政變 story 存在');
  assert.equal(y.title, '莫斯科宮廷政變・協助蘇菲亞穩固攝政權');
  assert.equal(y.giver, 'w-xiake/sophia');
  assert.equal(y.min, 85);
  assert.deepEqual(y.requires, ['w-xiake-yakesa']);
  assert.match(y.topic, /莫斯科|政變|攝政|親衛/);
  assert.ok(y.steps.length >= 5 && y.steps.length <= 6);
  assert.ok(y.steps.some((s) => s.goal.type === 'ask'));
  assert.ok(y.steps.some((s) => s.goal.type === 'duel' || s.goal.type === 'kill'));
  assert.ok(y.steps.some((s) => s.goal.type === 'enter'));
  assert.ok(y.steps.some((s) => s.goal.target === 'w-xiake/luosha-coup-leader' && ['duel', 'kill'].includes(s.goal.type)));
  for (const text of [y.intro, y.finale, y.thanks, ...y.steps.map((s) => s.done)]) assert.ok(text && text.length > 20, 'story 文字完整');
  const allText = [y.intro, y.finale, y.thanks, ...y.steps.map((s) => s.done)].join('');
  assert.match(allText, /收編.*親衛隊|親衛隊.*收編/, '提收編齊洛諾夫親衛隊');
  assert.match(allText, /雅克薩和議/, '提雅克薩和議');
  assert.match(allText, /鄭克塽|東寧海口/, '提第二次圍毆鄭克塽／東寧海口伏筆');

  const h = w.d.story.lines.get('w-xiake-huyizhi');
  assert.ok(h, '胡逸之 story 存在');
  assert.equal(h.title, '百勝刀王・三聖庵');
  assert.equal(h.giver, 'w-xiake/huyizhi');
  assert.equal(h.min, 120);
  assert.ok(h.steps.length >= 5 && h.steps.length <= 6);
  assert.ok(h.steps.some((s) => s.goal.type === 'ask' && s.goal.npc === 'w-xiake/huyizhi'));
  assert.ok(h.steps.some((s) => s.goal.type === 'ask' && s.goal.npc === 'w-xiake/chen-yuanyuan'));
  assert.ok(h.steps.some((s) => s.goal.type === 'collect'));
  assert.ok(h.steps.some((s) => s.goal.type === 'enter'));
  assert.ok(h.steps.some((s) => s.goal.type === 'duel' && s.goal.target === 'w-xiake/huyizhi'));

  const r = w.d.story.lines.get('w-xiake-qimei-reunion');
  assert.ok(r, '七美團圓 story 存在');
  assert.equal(r.title, '韋家七美・大團圓');
  assert.equal(r.giver, 'w-xiake/shuang-er');
  assert.equal(r.min, 120);
  assert.deepEqual(r.requires, ['w-xiake-luding-2']);
  assert.match(r.topic, /大團圓|七美團圓|團圓/);
  assert.equal(r.steps.length, 8);
  assert.ok(r.steps.every((s) => s.goal.type === 'ask'), '八步皆 ask');
  assert.deepEqual(r.steps.map((s) => s.goal.npc), ['w-xiake/shuang-er', 'w-xiake/jianning', 'w-xiake/a-ke', 'w-xiake/fang-yi', 'w-xiake/mu-jianping', 'w-xiake/zeng-rou', 'w-xiake/su-quan', 'w-xiake/wei-xiaobao']);
  for (const text of [r.intro, r.finale, r.thanks]) assert.ok(text && text.length > 20, '七美團圓文字完整');
  assert.match(r.finale + r.intro, /阿珂.*鄭克塽|鄭克塽.*阿珂/, '提阿珂看清鄭克塽');
  assert.match(r.finale + r.thanks, /七位夫人|七美/, '提七位夫人齊聚');
  assert.match(r.finale + r.thanks, /大團圓|團圓/, '提韋小寶大團圓');
});

test('實走《莫斯科宮廷政變》：6 步完成、取得稱號「羅剎攝政功臣」與權杖／火銃', async () => {
  const w = makeWorld();
  const c = await newChar(w); const p = c.player;
  const line = w.d.story.lines.get('w-xiake-yakesa-coup');
  walkStory(w, p, line);
  assert.ok(p.titles.includes('羅剎攝政功臣'), '取得稱號羅剎攝政功臣');
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/moscow-scepter'), '取得莫斯科權杖');
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/qiluonuofu-rifle'), '取得齊洛諾夫火銃');
  assert.ok(p.quests.linesDone.includes('w-xiake-yakesa-coup'));
  // 前置未完成時不能接取。
  const w2 = makeWorld(); const c2 = await newChar(w2); const p2 = c2.player;
  w2.d.story.ensure(p2);
  w2.d.story.onAsk(p2, { protoId: 'w-xiake/sophia', say: () => {} }, '莫斯科');
  assert.ok(!p2.quests.lines['w-xiake-yakesa-coup'], '未完成雅克薩不能接政變');
});

test('實走《百勝刀王・三聖庵》：6 步完成、取得稱號「百勝刀王」、百勝刀與刀譜', async () => {
  const w = makeWorld();
  const c = await newChar(w); const p = c.player;
  const line = w.d.story.lines.get('w-xiake-huyizhi');
  walkStory(w, p, line);
  assert.ok(p.titles.includes('百勝刀王'), '取得稱號百勝刀王');
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/huyizhi-saber'), '取得百勝刀');
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/baisheng-blade-manual'), '取得百勝刀譜');
  assert.ok(p.quests.linesDone.includes('w-xiake-huyizhi'));
});

test('實走《韋家七美・大團圓》：8 步 ask 完成、取得稱號「七美團圓」與畫卷／全家福', async () => {
  const w = makeWorld();
  const c = await newChar(w); const p = c.player;
  const line = w.d.story.lines.get('w-xiake-qimei-reunion');
  walkStory(w, p, line);
  assert.ok(p.titles.includes('七美團圓'), '取得稱號七美團圓');
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/qimei-reunion-scroll'), '取得韋府團圓畫卷');
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/qimei-family-portrait'), '取得七美全家福');
  assert.ok(p.quests.linesDone.includes('w-xiake-qimei-reunion'));
});

test('全故事 kill／duel／survive 目標唯一（含新三線）；新房間/故事不破壞世界', () => {
  const w = makeWorld();
  const m = new Map();
  for (const l of w.d.story.lines.values()) for (const st of l.steps) {
    if (!['kill', 'duel', 'survive'].includes(st.goal?.type)) continue;
    const t = st.goal.target;
    if (!m.has(t)) m.set(t, []);
    m.get(t).push(l.id);
  }
  const dups = [...m.entries()].filter(([, ls]) => ls.length > 1);
  assert.deepEqual(dups, [], '全故事目標零重複');
  // 新三線的戰鬥目標各只屬於自己。
  assert.deepEqual(m.get('w-xiake/luosha-coup-leader'), ['w-xiake-yakesa-coup']);
  assert.deepEqual(m.get('w-xiake/huyizhi'), ['w-xiake-huyizhi']);
  // 新故事 giver 都在可達房、ask 目標存在。
  for (const id of ['w-xiake-yakesa-coup', 'w-xiake-huyizhi', 'w-xiake-qimei-reunion']) {
    const l = w.d.story.lines.get(id);
    assert.ok(l.giver && w.protos.get(l.giver), `${id} giver 存在`);
    for (const st of l.steps) if (st.goal.type === 'ask') assert.ok(w.protos.get(st.goal.npc), `${id} ask 目標存在`);
  }
  assert.ok(w.rooms.size >= 783, `rooms ${w.rooms.size}`);
  assert.ok(w.d.story.lines.size >= 105, `stories ${w.d.story.lines.size}`);
  assert.deepEqual(w.validate(), []);
});

test('ask 指令對話（胡逸之／陳圓圓／伊凡）與《百勝刀譜》study；歸辛樹 L145 與 v87/v88 一致', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-xiake/sansheng-an');
  let out = strip(await c.cmd('ask 胡逸之 about 陳圓圓'));
  assert.match(out, /百勝刀王|陳姑娘|三聖庵/, '胡逸之 ask 有回應');
  out = strip(await c.cmd('ask 陳圓圓 about 胡逸之'));
  assert.match(out, /胡大哥|胡逸之|守候|三聖庵/, '陳圓圓 ask 有回應');
  goto(w, p, 'w-xiake/moscow-throne');
  out = strip(await c.cmd('ask 伊凡 about 政變'));
  assert.match(out, /沙皇|攝政|索菲亞/, '伊凡 ask 有回應');
  // 《百勝刀譜》可 study 提升基本刀法。
  p.exp = 500000; p.jing = 99999; p.neili = 99999; p.skills.literate = 20; p.skills.blade = 100;
  const book = w.clone('w-xiake/baisheng-blade-manual'); book.moveTo(p);
  await c.cmd(`study ${book.name} 20`);
  assert.ok((p.skills.blade || 0) > 100, '百勝刀譜可 study');
  // 歸辛樹：資料、v87 表、v88 名冊三處一致 L145。
  assert.equal(w.protos.get('w-xiake/gui-xinshu').level, 145);
  const v87 = (await import('node:fs')).readFileSync(new URL('./v87.test.js', import.meta.url), 'utf8');
  const v88 = (await import('node:fs')).readFileSync(new URL('./v88.test.js', import.meta.url), 'utf8');
  assert.match(v87, /歸辛樹', 145/);
  assert.match(v88, /'歸辛樹': 145/);
});

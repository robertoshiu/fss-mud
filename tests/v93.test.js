// v93：風雲補遺五條支線（天池殺手／生死門魔刀／南麟北飲／天門外關／如來神掌）與五門新武學／秘笈。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

const ARTS = ['rulai-shenzhang', 'modao', 'chuangdao', 'duanqing-qijue', 'jingji-daofa'];
const MANUALS = ['rulai-shenzhang-manual', 'modao-manual', 'chuangdao-manual', 'duanqing-qijue-manual', 'jingji-daofa-manual'];
const STORIES = {
  'w-fengyun-tianchi': {
    title: '天下會・天池殺手', giver: 'w-fengyun/wen-chouchou', min: 85,
    titleReward: '天池除害', items: ['w-fengyun/tianchi-token'],
  },
  'w-fengyun-shengsi': {
    title: '生死門・邪皇魔刀', giver: 'w-fengyun/daohuang', min: 250,
    titleReward: '魔刀傳人', items: ['w-fengyun/modao-manual', 'w-fengyun/modao-token', 'w-fengyun/duanqing-qijue-manual'],
  },
  'w-fengyun-nanlin': {
    title: '凌雲窟・南麟北飲', giver: 'w-fengyun/nierengwang', min: 240,
    titleReward: '南麟北飲', items: ['w-fengyun/xueyin-saber', 'w-fengyun/huolin-sword', 'w-fengyun/chuangdao-manual'],
  },
  'w-fengyun-tianmen-outer': {
    title: '天門外關・神將冰皇', giver: 'w-fengyun/huangying', min: 260,
    titleReward: '天門破關', items: ['w-fengyun/jingji-daofa-manual', 'w-fengyun/jingji-saber'],
  },
  'w-fengyun-rulai': {
    title: '無雙城・如來神掌', giver: 'w-fengyun/shiwuzun', min: 190,
    titleReward: '如來傳人', items: ['w-fengyun/rulai-shenzhang-manual', 'w-fengyun/rulai-bead'],
  },
};

const first = (topic) => String(topic).split('|')[0];

async function askAt(w, c, p, npcId, topic) {
  const g = w.protos.get(npcId);
  assert.ok(g, `${npcId} 存在`);
  const room = w.d.nav.spawnRoomOf(npcId);
  goto(w, p, room);
  let npc = p.room().livings().find((l) => l.protoId === npcId);
  if (!npc) { npc = w.clone(npcId); npc.moveTo(p.room()); }
  if (p.session) p.session.cmdTimes = [];
  return strip(await c.cmd(`ask @${npc.uid} about ${first(topic)}`));
}

async function walk(w, c, p, lineId) {
  const S = w.d.story;
  const line = S.lines.get(lineId);
  assert.ok(line, `${lineId} 存在`);
  S.ensure(p);
  goto(w, p, w.d.nav.spawnRoomOf(line.giver));
  let giver = p.room().livings().find((l) => l.protoId === line.giver);
  if (!giver) { giver = w.clone(line.giver); giver.moveTo(p.room()); }
  if (p.session) p.session.cmdTimes = [];
  await c.cmd(`ask @${giver.uid} about ${first(line.topic)}`);
  assert.ok(p.quests.lines[lineId], `${lineId} 可接取`);
  for (let guard = 0; guard < 30 && p.quests.lines[lineId]; guard++) {
    const step = S.current(line, p.quests.lines[lineId]);
    if (!step) break;
    const g = step.goal;
    if (g.type === 'ask') {
      await askAt(w, c, p, g.npc, g.topic);
    } else if (g.type === 'enter') {
      goto(w, p, g.room);
    } else if (g.type === 'kill') {
      const npc = w.clone(g.target);
      npc.moveTo(p.room());
      w.d.combat.die(npc, p);
    } else if (g.type === 'duel' || g.type === 'subdue' || g.type === 'survive') {
      S.onSparWin(p, { protoId: g.target });
    } else if (g.type === 'collect') {
      if (!p.inv.some((o) => o.protoId === g.item)) w.clone(g.item).moveTo(p);
      S.onGet(p);
    } else if (g.type === 'give') {
      const npc = w.clone(g.npc); npc.moveTo(p.room());
      const it = p.inv.find((o) => o.protoId === g.item) || w.clone(g.item);
      it.moveTo(p);
      S.onGive(p, npc, it);
    } else {
      assert.fail(`未知 goal ${g.type}`);
    }
  }
  assert.ok(p.quests.linesDone.includes(lineId), `${lineId} 走完`);
}

test('五門新武學註冊：型別、2 個絕招、招式敘述含 $N/$n，秘笈存在且為 book', () => {
  const w = makeWorld();
  const S = w.d.skills;
  for (const id of ARTS) {
    const d = S.defs?.[id] || S.def?.(id);
    assert.ok(d, `${id} 已註冊`);
    assert.equal(d.type, 'special', `${id} special`);
    assert.ok(d.name && d.desc && d.breakthrough && d.dazuo, `${id} 基本欄位`);
    assert.equal(Object.keys(d.performs || {}).length, 2, `${id} 有 2 絕招`);
    for (const [k, pf] of Object.entries(d.performs)) {
      assert.ok(pf.name && pf.msg.includes(`「${pf.name}」`), `${id}.${k} 訊息含絕招名`);
      assert.ok(pf.msg.includes('$N'), `${id}.${k} 含 $N`);
      assert.ok(['damage', 'multi', 'aoe', 'busy'].includes(pf.kind), `${id}.${k} kind 合法`);
    }
    for (const a of d.actions || []) {
      assert.ok(a.includes('$N') && a.includes('$n'), `${id} action 含 $N/$n`);
    }
    if ((d.cats || []).includes('parry')) assert.ok((d.parryMsgs || []).length, `${id} 有 parryMsgs`);
    for (const m of MANUALS) {
      if ((w.protos.get(`w-fengyun/${m}`)?.book?.skill) === id) {
        assert.equal(w.protos.get(`w-fengyun/${m}`).type, 'book', `${m} 是秘笈`);
        assert.ok(w.protos.get(`w-fengyun/${m}`).name.includes('《'), `${m} 有書名`);
      }
    }
  }
  for (const m of MANUALS) {
    const it = w.protos.get(`w-fengyun/${m}`);
    assert.ok(it, `${m} 存在`);
    assert.equal(it.type, 'book');
    assert.ok(it.book?.skill && it.book.max >= 100, `${m} 可修煉`);
  }
});

test('新武學可 study／enable／perform（魔刀、如來神掌實測）', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.jing = 99999; p.neili = p.maxNeili = 100000; p.hp = p.maxHp;
  p.skills.literate = 20; p.skills.blade = 100; p.skills.unarmed = 100; p.skills.force = 100; p.skills.parry = 100;
  c.s.rateLimited = () => false;
  goto(w, p, 'village/woods');
  for (const o of [...p.room().livings()]) if (o !== p) w.removeLiving(o);
  for (const [manual, art, cat, key] of [
    ['modao-manual', 'modao', 'blade', 'p1'],
    ['rulai-shenzhang-manual', 'rulai-shenzhang', 'unarmed', 'p1'],
  ]) {
    const book = w.clone(`w-fengyun/${manual}`);
    book.moveTo(p);
    await c.cmd(`study ${book.name} 20`);
    assert.ok((p.skills[art] || 0) > 0, `study ${manual} 習得 ${art}`);
    p.skills[art] = 100;
    const en = strip(await c.cmd(`enable ${cat} ${art}`));
    assert.match(en, /主技能|激發|已經|刀法|神掌/, `${art} 可 enable`);
    const m = w.clone('village/wild-boar');
    m.moveTo(p.room());
    m.hp = 999999;
    p.neili = 100000;
    const out = strip(await c.cmd(`perform ${cat}.${key} ${m.ids[0]}`));
    const pf = w.d.skills.defs[art].performs[key];
    assert.ok(out.includes(pf.name) || out.includes('絕招') || out.includes('施展'), `${art} 可 perform（${out.slice(0, 80)}）`);
    w.d.combat.stopAll(p); w.removeLiving(m);
  }
});

test('五條新故事：存在、giver／min／title 正確、giver 可達；本文涵蓋風雲補遺關鍵字', () => {
  const w = makeWorld();
  const S = w.d.story;
  for (const [id, exp] of Object.entries(STORIES)) {
    const line = S.lines.get(id);
    assert.ok(line, `${id} 存在`);
    assert.equal(line.title, exp.title, `${id} 標題`);
    assert.equal(line.giver, exp.giver, `${id} giver`);
    assert.equal(line.min, exp.min, `${id} min`);
    assert.ok(line.steps.length >= 5 && line.steps.length <= 8, `${id} 5–8 步（實際 ${line.steps.length}）`);
    assert.ok(S.lines.get(id)?.giver && w.protos.get(exp.giver), `${id} giver 存在`);
    assert.ok(w.d.nav.spawnRoomOf(exp.giver), `${id} giver 有 spawn 房`);
    assert.ok(line.steps.some((s) => s.goal.type === 'ask'), `${id} 有 ask`);
    assert.ok(line.steps.some((s) => ['kill', 'duel'].includes(s.goal.type)), `${id} 有 kill／duel`);
    for (const item of exp.items) assert.ok(w.protos.get(item), `${id} 獎勵物品 ${item} 存在`);
    assert.ok(line.steps.flatMap((s) => [s.reward?.title]).includes(exp.titleReward), `${id} 最後步驟獎勵稱號 ${exp.titleReward}`);
  }
  const text = JSON.stringify([...S.lines.values()].filter((l) => l.id.startsWith('w-fengyun-') && STORIES[l.id]).map((l) => l.steps)) + [...S.lines.values()].filter((l) => STORIES[l.id]).map((l) => `${l.finale}${l.thanks}`).join('');
  for (const word of ['天池', '十二煞', '魔刀', '南麟北飲', '雪飲刀', '火麟劍', '天門外關', '神將', '冰皇', '如來神掌', '萬佛朝宗', '釋武尊', '懷滅', '七武屠龍']) {
    assert.ok(text.includes(word), `故事文字涵蓋「${word}」`);
  }
  assert.ok(STORIES['w-fengyun-shengsi'] && STORIES['w-fengyun-shengsi'].titleReward === '魔刀傳人');
});

test('五條新故事可實際走完（ask／enter／duel／kill／collect），獎勵秘笈／令牌／稱號入手', async () => {
  for (const [id, exp] of Object.entries(STORIES)) {
    const w = makeWorld();
    const c = await newChar(w);
    const p = c.player;
    p.exp = 5000000;
    await walk(w, c, p, id);
    assert.ok(p.titles.includes(exp.titleReward), `${id} 取得稱號 ${exp.titleReward}`);
    for (const item of exp.items) assert.ok(p.inv.some((o) => o.protoId === item), `${id} 取得 ${item}`);
  }
});

test('全故事 kill／duel／survive 目標零重複；五條新故事沒有與既有故事共用擊殺／檢定目標', () => {
  const w = makeWorld();
  const m = new Map();
  for (const l of w.d.story.lines.values()) for (const st of l.steps) {
    if (['kill', 'duel', 'survive'].includes(st.goal?.type)) {
      const t = st.goal.target;
      if (!m.has(t)) m.set(t, []);
      m.get(t).push(l.id);
    }
  }
  const dups = [...m.entries()].filter(([, ls]) => ls.length > 1);
  assert.deepEqual(dups.map(([t, ls]) => `${t}:${ls.join('|')}`), [], '全故事目標唯一');
  const my = w.d.story.lines;
  assert.ok(my.get('w-fengyun-tianchi').steps.filter((s) => ['kill', 'duel'].includes(s.goal.type)).every((s) => s.goal.target === 'w-fengyun/bianfu' || s.goal.target === 'w-fengyun/xuelang'));
});

test('新故事 NPC／房間存在：文醜醜、蝙蝠、雪狼、邪皇、刀皇、豬皇、聶人王、顏盈、斷帥、皇影、神將、冰皇、釋武尊、無二、懷滅與 6 間新場景', () => {
  const w = makeWorld();
  const nps = ['wen-chouchou', 'bianfu', 'xuelang', 'shiwuzun', 'xiehuang', 'zhuhuang', 'daohuang', 'wuer', 'huaimie', 'yanying', 'nierengwang', 'duanshuai', 'shenjiang', 'binghuang', 'huangying'];
  for (const k of nps) {
    const p = w.protos.get(`w-fengyun/${k}`);
    assert.ok(p, `${k} 存在`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${k} ask≥3`);
  }
  for (const [k, lv] of [['wen-chouchou', 85], ['bianfu', 165], ['xuelang', 185], ['shiwuzun', 215], ['xiehuang', 345], ['zhuhuang', 280], ['daohuang', 295], ['wuer', 210], ['huaimie', 235], ['yanying', 100], ['nierengwang', 265], ['duanshuai', 255], ['shenjiang', 240], ['binghuang', 235], ['huangying', 285]]) {
    assert.equal(w.protos.get(`w-fengyun/${k}`).level, lv, `${k} L${lv}`);
  }
  for (const r of ['tianchi-camp', 'shengsi-gate', 'wushuang-tower', 'tianmen-outer', 'jingji-cliff', 'nie-house']) {
    const room = w.room(`w-fengyun/${r}`);
    assert.ok(room, `房間 ${r} 存在`);
    assert.ok(room.details && Object.keys(room.details).length >= 1, `${r} 有 details`);
  }
  // 戰鬥目標可切磋（或可擊殺）且不會在 ask 前主動偷襲。
  for (const k of ['xiehuang', 'duanshuai', 'shenjiang', 'binghuang', 'huangying', 'shiwuzun', 'huaimie']) {
    assert.ok((w.protos.get(`w-fengyun/${k}`).flags || []).includes('spar'), `${k} 可切磋`);
  }
});

test('world.validate() 乾淨、新故事目標存在、items 全部可取得（無 undefined）', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), []);
  for (const [id, exp] of Object.entries(STORIES)) {
    const line = w.d.story.lines.get(id);
    for (const st of line.steps) {
      const g = st.goal;
      if (g.npc) assert.ok(w.protos.get(g.npc), `${id} ${g.type} npc ${g.npc} 存在`);
      if (g.target) assert.ok(w.protos.get(g.target), `${id} ${g.type} target ${g.target} 存在`);
      if (g.item) assert.ok(w.protos.get(g.item), `${id} ${g.type} item ${g.item} 存在`);
      if (g.room) assert.ok(w.room(g.room), `${id} ${g.type} room ${g.room} 存在`);
    }
    for (const item of exp.items) assert.ok(w.protos.get(item), `${id} 獎勵 ${item}`);
  }
});

test('五本秘笈皆可 study 習得對應五門武學，並可 enable 至對應攻擊類', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.jing = 99999;
  p.skills.literate = 20;
  p.skills.unarmed = 100; p.skills.blade = 100; p.skills.sword = 100;
  p.skills.force = 100; p.skills.dodge = 100; p.skills.parry = 100;
  const pairs = [
    ['rulai-shenzhang-manual', 'rulai-shenzhang', 'unarmed'],
    ['modao-manual', 'modao', 'blade'],
    ['chuangdao-manual', 'chuangdao', 'blade'],
    ['duanqing-qijue-manual', 'duanqing-qijue', 'blade'],
    ['jingji-daofa-manual', 'jingji-daofa', 'blade'],
  ];
  for (const [manual, art, cat] of pairs) {
    const book = w.clone(`w-fengyun/${manual}`);
    book.moveTo(p);
    const out = strip(await c.cmd(`study ${book.name} 20`));
    assert.ok((p.skills[art] || 0) > 0, `study ${manual} 習得 ${art}（${out.slice(0, 80)}）`);
    p.skills[art] = 100;
    const en = strip(await c.cmd(`enable ${cat} ${art}`));
    assert.ok(p.skills[cat] === art || /主技能|激發|刀|掌|已經/.test(en), `${art} 可啟用為 ${cat}`);
  }
});

test('五個新稱號與五本秘笈皆在故事步驟獎勵中、稱號不重複且終獎位於最後一步', () => {
  const w = makeWorld();
  const S = w.d.story;
  const titles = [];
  const manuals = new Set();
  for (const [id, exp] of Object.entries(STORIES)) {
    const line = S.lines.get(id);
    const last = line.steps[line.steps.length - 1];
    assert.equal(last.reward?.title, exp.titleReward, `${id} 最後一步給稱號`);
    titles.push(last.reward.title);
    for (const st of line.steps) for (const it of st.reward?.items || []) if (MANUALS.includes(it.replace(/^w-fengyun\//, ''))) manuals.add(it.replace(/^w-fengyun\//, ''));
  }
  assert.deepEqual([...new Set(titles)], titles, '五個新稱號不重複');
  assert.deepEqual([...manuals].sort(), [...MANUALS].sort(), '五本秘笈全可經故事取得');
});

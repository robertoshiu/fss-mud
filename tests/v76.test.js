// v76：藍圖後續階段——東方故事（w-eastern）、異想世界（w-dream）與星團本體（capital／hasuha／fillmore）
// 的新房間、NPC、物品與劇情；並確認新劇情可由真實 ask 指令起接、完整走完且不動線安全。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { SIM_SECTS } from '../core/content/sims.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

const ROOMS = {
  'w-eastern': [
    'imperial-gate', 'six-doors', 'academy', 'garden', 'tianchao-forge',
    'norton-bastion', 'dragonbone-waste', 'spirit-spring', 'ghost-market', 'ghost-market-deep',
  ],
  'w-dream': ['suzaku-gate', 'onmyo-avenue', 'hyakki-street', 'rashomon', 'oeyama-nest', 'huangji-inner', 'huangji-vault'],
  capital: ['magi-trench', 'bunker'],
  hasuha: ['ap-barracks', 'arcane-trench', 'lateran-bunker'],
  fillmore: ['noble-quarter', 'arena-undercroft'],
};

const NPCS = {
  'w-eastern': [
    'imperial-guard', 'six-doors-captain', 'academy-scholar', 'garden-keeper', 'chao-assassin',
    'norton-captain', 'spring-guardian', 'bone-drake', 'ghost-merchant', 'ghost-bailiff', 'tianchao-smith',
  ],
  'w-dream': ['mo-jianming', 'onmyo-disciple', 'tamamo', 'tengu', 'shuten', 'huangji-elder', 'huangji-warden'],
  capital: ['front-mage-cap', 'bunker-keeper', 'ruin-echo'],
  hasuha: ['ap-commander', 'front-mage', 'bunker-archivist'],
  fillmore: ['noble-lord', 'arena-champion', 'arena-challenger'],
};

const STORIES = {
  'w-eastern': ['w-eastern-imperial-tide', 'w-eastern-norton-glory'],
  'w-dream': ['w-dream-hyakki-night', 'w-dream-huangji-blood'],
  capital: ['capital-ancient-dream'],
  hasuha: ['hasuha-lateran-siege'],
  fillmore: ['fillmore-knight-trial'],
};

const ALL_STORIES = Object.values(STORIES).flat();
const ALL_ROOMS = Object.entries(ROOMS).flatMap(([z, list]) => list.map((r) => `${z}/${r}`));
const ALL_NPCS = Object.entries(NPCS).flatMap(([z, list]) => list.map((r) => `${z}/${r}`));

const shortName = (name) => {
  const parts = String(name).trim().split(/\s+/);
  return parts[parts.length - 1] || name;
};

const doneStories = (w) => [...w.d.story.lines.values()];

async function runStory(w, c, p, id) {
  const story = w.d.story;
  const line = story.lines.get(id);
  assert.ok(line, `story ${id} 存在`);
  p.quests.lines = {};
  p.quests.linesDone ||= [];
  p.quests.linesDone = p.quests.linesDone.filter((x) => x !== id);
  p.quests.sect = null;
  p.quests.bounty = null;
  p.quests.main.step = 999;
  p.quests.main.progress = {};
  const giver = w.protos.get(line.giver) || w.protos.get(`${line.zone}/${line.giver}`);
  assert.ok(giver, `${id} 的 giver ${line.giver} 存在`);
  goto(w, p, w.d.nav.spawnRoomOf(giver.id));
  const out = strip(await c.cmd(`ask ${shortName(giver.name)} about ${String(line.topic).split('|')[0]}`));
  assert.ok(p.quests.lines[id], `${id} 可被 ask 起接：${out.slice(0, 120)}`);
  for (let guard = 0; guard < 24; guard++) {
    const st = p.quests.lines[id];
    if (!st) break;
    const step = story.current(line, st);
    assert.ok(step, `${id} 應有目前步驟`);
    const g = step.goal;
    if (g.type === 'ask') {
      const npc = w.protos.get(g.npc);
      assert.ok(npc, `${id} ask 目標 ${g.npc} 存在`);
      goto(w, p, w.d.nav.spawnRoomOf(npc.id));
      const topic = String(g.topic).split('|')[0];
      const reply = strip(await c.cmd(`ask ${shortName(npc.name)} about ${topic}`));
      assert.ok(p.quests.lines[id] !== st || st.step > 0 || p.quests.linesDone.includes(id), `${id} 的 ask ${npc.name} about ${topic} 要推進：${reply.slice(0, 120)}`);
    } else if (g.type === 'kill') {
      for (let i = 0; i < (g.count || 1); i++) story.onKill(p, { protoId: g.target });
    } else if (g.type === 'collect') {
      for (let i = 0; i < (g.count || 1); i++) w.clone(g.item).moveTo(p);
      story.onGet(p);
    } else if (g.type === 'give') {
      const it = w.clone(g.item);
      it.moveTo(p);
      story.onGive(p, { protoId: g.npc }, it);
    } else if (g.type === 'enter') {
      story.onEnter(p, w.room(g.room));
    } else {
      throw new Error(`${id} 未預期 goal type ${g.type}`);
    }
  }
  assert.ok(p.quests.linesDone.includes(id), `${id} 應已走完（目前 step ${p.quests.lines[id]?.step}）`);
  return line;
}

test('新地圖：24 間房全部存在、details 完整、有 spawn、出口互逆且無條件主動怪不擋 ask 路線', () => {
  const w = makeWorld();
  assert.equal(ALL_ROOMS.length, 24);
  for (const id of ALL_ROOMS) {
    const r = w.room(id);
    assert.ok(r, `${id} 存在`);
    assert.ok(r.details && Object.keys(r.details).length > 0, `${id} 有 details`);
    assert.ok(r.spawns.length > 0, `${id} 有 NPC 或物品 spawn`);
    for (const [dir, to] of Object.entries(r.exits || {})) {
      const t = w.room(to);
      assert.ok(t, `${id}.${dir} -> ${to} 存在`);
      const opp = { north: 'south', south: 'north', east: 'west', west: 'east', up: 'down', down: 'up' }[dir];
      assert.equal(t.exits?.[opp], id, `${id}.${dir} 與 ${to}.${opp} 互逆`);
    }
  }
  // 各區入口（或第一間房）避開無條件 aggressive 的可達性。
  for (const zid of Object.keys(ROOMS)) {
    const z = w.zones.get(zid);
    const rooms = [...w.rooms.values()].filter((r) => r.zone === zid);
    const start = rooms.find((r) => r.id === `${zid}/entry`) || rooms[0];
    const unsafe = new Set(rooms.filter((r) => r.spawns.some((s) => {
      const proto = w.protos.get(s.id);
      return proto?.kind === 'npc' && (proto.flags || []).includes('aggressive') && !proto.aggressiveWhen;
    })).map((r) => r.id));
    const seen = new Set([start.id]);
    const q = [start.id];
    while (q.length) {
      const cur = w.room(q.shift());
      for (const to of Object.values(cur.exits || {})) {
        if (to.startsWith(`${zid}/`) && w.room(to) && !unsafe.has(to) && !seen.has(to)) {
          seen.add(to);
          q.push(to);
        }
      }
    }
    for (const local of ROOMS[zid]) assert.ok(seen.has(`${zid}/${local}`), `${zid}/${local} 可由安全路線到達`);
    assert.ok(z, `${zid} 存在`);
  }
});

test('新 NPC：27 名全部存在、有 spawn、等級合理、不與模擬玩家名字互為包含', () => {
  const w = makeWorld();
  assert.equal(ALL_NPCS.length, 27);
  const simNames = SIM_SECTS.flatMap((s) => (s.members || []).map((m) => (Array.isArray(m) ? m[0] : m.name || m)));
  for (const id of ALL_NPCS) {
    const p = w.protos.get(id);
    assert.ok(p, `${id} 存在`);
    assert.equal(p.kind, 'npc');
    assert.ok(p.level >= 40 && p.level <= 459, `${id} 等級 ${p.level} 在合理範圍`);
    assert.ok(w.d.nav.spawnRoomOf(id), `${id} 有生怪房`);
    assert.ok(p.desc && p.desc.length > 20, `${id} 有描述`);
    for (const sn of simNames) {
      assert.ok(!sn.includes(p.name) && !p.name.includes(sn), `${p.name} 不可與模擬玩家 ${sn} 名字互為包含`);
    }
  }
  // 用 PHP 世界檢查：新 NPC 也能被 look 到；ask 起接不因名字解析失敗。
  for (const id of ['w-eastern/six-doors-captain', 'w-dream/mo-jianming', 'hasuha/ap-commander', 'fillmore/arena-champion']) {
    const p = w.protos.get(id);
    assert.ok(p.ids.some((x) => /[\u4e00-\u9fff]{2,}/.test(x)), `${id} 有中文別名`);
  }
});

test('新 NPC 掉落：4 個 collect 目標都必定掉落任務物', () => {
  const w = makeWorld();
  const expects = [
    ['w-eastern/chao-assassin', 'w-eastern/imperial-ledger'],
    ['w-eastern/bone-drake', 'w-eastern/dragonbone-shard'],
    ['w-dream/huangji-warden', 'w-dream/huangji-blood-jade'],
    ['capital/ruin-echo', 'capital/ancient-cultivator-shard'],
  ];
  for (const [npcId, itemId] of expects) {
    const p = w.protos.get(npcId);
    assert.ok(p, `${npcId} 存在`);
    const drop = (p.drops || []).find((d) => w.resolveId(p.zone, d.item) === itemId);
    assert.ok(drop && drop.chance >= 1, `${npcId} 必掉 ${itemId}`);
    assert.ok(w.protos.has(itemId), `${itemId} 物品存在`);
  }
});

test('東方故事：天朝皇城暗潮（6 步）與諾頓聖騎士榮耀（5 步）可由真實 ask 起接並完整走完', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'easternx', '東遊測');
  const p = c.player;
  const titles = [];
  for (const id of STORIES['w-eastern']) {
    const line = await runStory(w, c, p, id);
    assert.ok(line.steps.length >= 5);
    titles.push(line.steps.at(-1).reward.title);
  }
  assert.ok(p.titles.includes('皇城暗潮'), '拿到皇城暗潮稱號');
  assert.ok(p.titles.includes('諾頓榮耀'), '拿到諾頓榮耀稱號');
  assert.ok(p.inv.some((o) => o.protoId === 'w-eastern/imperial-command-token'), '皇城密令入袋');
  assert.ok(p.inv.some((o) => o.protoId === 'w-eastern/norton-paladins-token'), '諾頓信物入袋');
});

test('異想世界：百鬼夜行（6 步）與皇極血脈之謎（5 步）可由真實 ask 起接並完整走完', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'dreamtest', '異想測');
  const p = c.player;
  for (const id of STORIES['w-dream']) {
    const line = await runStory(w, c, p, id);
    assert.ok(line.steps.length >= 5);
  }
  assert.ok(p.titles.includes('百鬼封妖'), '拿到百鬼封妖稱號');
  assert.ok(p.titles.includes('皇極血脈'), '拿到皇極血脈稱號');
  assert.ok(p.inv.some((o) => o.protoId === 'w-dream/onmyo-talisman'), '陰陽封符入袋');
});

test('星團本體：拉特蘭圍城、古修殘夢、費摩爾騎士試煉三線可接可完成', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'clusterx', '星團測');
  const p = c.player;
  for (const id of ['hasuha-lateran-siege', 'capital-ancient-dream', 'fillmore-knight-trial']) {
    const line = await runStory(w, c, p, id);
    assert.ok(line.steps.length >= 5);
  }
  assert.ok(p.titles.includes('拉特蘭守護'), '拿到拉特蘭守護稱號');
  assert.ok(p.titles.includes('星團問道'), '拿到星團問道稱號');
  assert.ok(p.titles.includes('費摩爾騎士'), '拿到費摩爾騎士稱號');
  assert.ok(p.inv.some((o) => o.protoId === 'fillmore/imperial-accolade'), '帝國騎士勳章入袋');
});

test('新劇情資料：7 條新線 id／標題／giver／ask 房安全、步驟完整且 world.validate 乾淨', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate 乾淨');
  const lines = doneStories(w);
  for (const id of ALL_STORIES) {
    const line = lines.find((l) => l.id === id);
    assert.ok(line, `${id} 存在`);
    assert.ok(line.title && line.intro && line.finale && line.thanks, `${id} 有完整文案`);
    assert.ok(line.min > 0 && line.steps.length >= 5, `${id} 有建議等級與至少 5 步`);
    const giver = w.protos.get(`${line.zone}/${line.giver}`) || w.protos.get(line.giver);
    assert.ok(giver?.kind === 'npc', `${id} giver 是 NPC`);
    for (const st of line.steps) {
      const g = st.goal;
      if (g.type === 'ask') {
        const npc = w.protos.get(g.npc);
        assert.ok(npc, `${id} ask 目標 ${g.npc} 存在`);
        assert.ok(!(npc.flags || []).includes('aggressive'), `${id} 的 ask 目標 ${npc.name} 不是主動怪`);
        assert.ok(w.d.nav.spawnRoomOf(g.npc), `${id} 的 ask 目標有生怪房`);
      } else if (g.type === 'kill') {
        assert.ok(w.protos.has(g.target), `${id} kill 目標 ${g.target} 存在`);
        assert.equal(g.count, 1, `${id} 的劇情擊殺目標 count 為 1`);
      } else if (g.type === 'collect') {
        assert.ok(w.protos.has(g.item), `${id} collect 物品 ${g.item} 存在`);
      }
    }
  }
});

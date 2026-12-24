// v75：風雲城藍圖後續 — 凌雲窟／拜劍山莊／天下會三分校場／天門冰封神殿 的新地圖、NPC、物品與四條新劇情。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar } from './helpers.js';
import { SIM_SECTS } from '../core/content/sims.js';

const NEW_ROOMS = [
  'lingyun-cave', 'blood-bodhi', 'ten-walls', 'qilin-nest', 'qilin-ridge',
  'baijian-courtyard', 'baijian-forge', 'baijian-hall', 'sword-tomb',
  'sanfen-ground', 'three-halls', 'sanfen-armory',
  'ice-palace', 'dragon-altar',
];
const NEW_NPCS = {
  'w-fengyun/ni-pusa': 95,
  'w-fengyun/huo-qilin': 290,
  'w-fengyun/wu-wudi': 365,
  'w-fengyun/ao-tian': 180,
  'w-fengyun/ao-furen': 160,
  'w-fengyun/wen-chouchou': 85,
  'w-fengyun/forge-master': 220,
  'w-fengyun/sword-tomb-spirit': 245,
  'w-fengyun/sanfen-captain': 280,
  'w-fengyun/three-hall-elder': 240,
  'w-fengyun/ice-palace-guard': 390,
  'w-fengyun/longyuan-envoy': 360,
};
const NEW_ITEMS = [
  'w-fengyun/blood-bodhi', 'w-fengyun/qilin-scale', 'w-fengyun/xuantie', 'w-fengyun/fengyun-token',
  'w-fengyun/dragon-essence', 'w-fengyun/baijian-sword', 'w-fengyun/tulong-saber',
];
const NEW_STORIES = {
  'w-fengyun-hebi': { title: '風雲合璧・決戰三分校場', steps: 7 },
  'w-fengyun-baijian': { title: '拜劍山莊・絕世出世', steps: 5 },
  'w-fengyun-tulong': { title: '七武屠龍・抗天門', steps: 8 },
  'w-fengyun-qilin': { title: '凌雲窟・火麒麟', steps: 5 },
};

const startLine = (w, p, line) => {
  w.d.story.onAsk(p, { protoId: line.giver }, String(line.topic).split('|')[0]);
  assert.ok(p.quests.lines[line.id], `劇情 ${line.id} 應可向 giver 接取`);
};

// 依目前步驟的 goal 直接驅動 story（不依賴實際座標/戰鬥流程；duel 走 onSparWin，kill 走 onKill）。
function drive(w, p, line, step) {
  const g = step.goal;
  if (g.type === 'ask') w.d.story.onAsk(p, { protoId: g.npc }, String(g.topic).split('|')[0]);
  else if (g.type === 'enter') w.d.story.onEnter(p, w.room(g.room));
  else if (g.type === 'kill') w.d.story.onKill(p, { protoId: g.target });
  else if (g.type === 'duel' || g.type === 'survive') w.d.story.onSparWin(p, { protoId: g.target });
  else if (g.type === 'collect') {
    const need = (g.count || 1) - p.inv.filter((o) => o.protoId === g.item).length;
    for (let i = 0; i < Math.max(0, need); i++) w.clone(g.item).moveTo(p);
    w.d.story.onGet(p);
  } else if (g.type === 'give') {
    let it = p.inv.find((o) => o.protoId === g.item && !o.equipped);
    if (!it) {
      it = w.clone(g.item);
      it.moveTo(p);
    }
    const ok = w.d.story.onGive(p, { protoId: g.npc }, it);
    assert.ok(ok, `give 步驟 ${g.item} → ${g.npc} 應被接受`);
  } else {
    throw new Error(`未預期的 goal type ${g.type}`);
  }
}

function walkStory(w, p, line) {
  startLine(w, p, line);
  for (let i = 0; i < line.steps.length; i++) {
    const g = line.steps[i].goal;
    // 前置 collect/give 可能在 advance 時已自動完成，直接檢查是否還在該步。
    if (p.quests.lines[line.id]?.step !== i) continue;
    drive(w, p, line, line.steps[i]);
    if (i < line.steps.length - 1) {
      assert.equal(p.quests.lines[line.id]?.step, i + 1, `${line.id} 第 ${i + 1} 步應推進`);
    } else {
      assert.ok(p.quests.linesDone.includes(line.id), `${line.id} 應完成`);
    }
  }
}

test('風雲城新地圖：14 房存在、互逆、可由 entry 抵達、details/spawn 齊全、validate 乾淨', () => {
  const w = makeWorld();
  // 其他世界正由並行 agent 擴充；本測試只對 w-fengyun 的參照問題把關。
  assert.deepEqual(w.validate().filter((x) => x.startsWith('w-fengyun/')), [], 'w-fengyun 的 world.validate 應乾淨');
  assert.equal([...w.rooms.values()].filter((r) => r.zone === 'w-fengyun').length, 30 + NEW_ROOMS.length + 8 + 6 + 12);
  const OPP = {
    north: 'south', south: 'north', east: 'west', west: 'east', up: 'down', down: 'up',
    northeast: 'southwest', southwest: 'northeast', northwest: 'southeast', southeast: 'northwest',
  };
  for (const key of NEW_ROOMS) {
    const r = w.room(`w-fengyun/${key}`);
    assert.ok(r, `新房間 ${key} 存在`);
    assert.ok(r.details && Object.keys(r.details).length > 0, `${key} 有 details`);
    assert.ok((r.spawns || []).length > 0, `${key} 有 spawn`);
    for (const [dir, to] of Object.entries(r.exits || {})) {
      const t = w.room(to);
      assert.ok(t, `${key}.${dir} 指向存在房間`);
      assert.equal(t.exits[OPP[dir]], r.id, `${key}.${dir} ↔ ${to} 互逆`);
    }
  }
  // 從 entry 走訪（不迴避任何房間，只驗證連通）。
  const seen = new Set(['w-fengyun/entry']);
  const q = ['w-fengyun/entry'];
  while (q.length) {
    const cur = w.room(q.shift());
    for (const to of Object.values(cur.exits || {})) {
      if (!to.startsWith('w-fengyun/') || seen.has(to)) continue;
      seen.add(to);
      q.push(to);
    }
  }
  for (const key of NEW_ROOMS) assert.ok(seen.has(`w-fengyun/${key}`), `${key} 可由 entry 抵達`);
  // 原有四間房間也新增了通往新區的出口與描述方向。
  assert.equal(w.room('w-fengyun/cloud-ladder').exits.east, 'w-fengyun/lingyun-cave');
  assert.equal(w.room('w-fengyun/lingyun-cave').exits.west, 'w-fengyun/cloud-ladder');
  assert.equal(w.room('w-fengyun/stands').exits.north, 'w-fengyun/baijian-courtyard');
  assert.equal(w.room('w-fengyun/tianxia-hall').exits.north, 'w-fengyun/sanfen-ground');
  assert.equal(w.room('w-fengyun/tianmen').exits.north, 'w-fengyun/ice-palace');
});

test('風雲城新 NPC／物品：等級、技能、旗標、掉落與命名不與模擬玩家互含', () => {
  const w = makeWorld();
  for (const [id, level] of Object.entries(NEW_NPCS)) {
    const p = w.protos.get(id);
    assert.ok(p && p.kind === 'npc', `${id} 存在`);
    assert.equal(p.level, level, `${id} 等級應為 ${level}`);
    assert.ok(p.desc && p.desc.length > 20, `${id} 有描述`);
    assert.ok(p.skills && Object.keys(p.skills).length >= 2, `${id} 有技能`);
    assert.ok(w.d.nav.spawnRoomOf(id), `${id} 有生怪房`);
  }
  for (const id of NEW_ITEMS) assert.ok(w.protos.get(id), `新物品 ${id} 存在`);
  const weapon = w.protos.get('w-fengyun/baijian-sword');
  assert.equal(weapon.type, 'weapon');
  assert.ok(weapon.weapon.damage >= 150);
  assert.equal(w.protos.get('w-fengyun/tulong-saber').weapon.skill, 'blade');
  assert.equal(w.protos.get('w-fengyun/huo-qilin').flags.includes('aggressive'), true);
  for (const id of ['w-fengyun/wu-wudi', 'w-fengyun/ao-tian', 'w-fengyun/sword-tomb-spirit', 'w-fengyun/sanfen-captain', 'w-fengyun/ice-palace-guard']) {
    assert.ok(w.protos.get(id).flags.includes('spar'), `${id} 可切磋`);
  }
  assert.ok(w.protos.get('w-fengyun/sanfen-captain').drops.some((d) => w.resolveId('w-fengyun', d.item) === 'w-fengyun/fengyun-token'));
  assert.ok(w.protos.get('w-fengyun/ice-palace-guard').drops.some((d) => w.resolveId('w-fengyun', d.item) === 'w-fengyun/dragon-essence'));
  const simNames = SIM_SECTS.flatMap((s) => (s.members || []).map((m) => (Array.isArray(m) ? m[0] : m.name)));
  for (const id of Object.keys(NEW_NPCS)) {
    const name = w.protos.get(id).name;
    const bad = simNames.filter((sn) => sn && (sn.includes(name) || name.includes(sn)));
    assert.deepEqual(bad, [], `${name} 不可與模擬玩家名互為包含`);
  }
});

test('風雲城新劇情資料：四條 story 的 id／標題／步數／giver／主題與等級帶', () => {
  const w = makeWorld();
  for (const [id, meta] of Object.entries(NEW_STORIES)) {
    const line = w.d.story.lines.get(id);
    assert.ok(line, `${id} 存在`);
    assert.equal(line.title, meta.title);
    assert.equal(line.steps.length, meta.steps);
    assert.equal(w.protos.get(line.giver)?.kind, 'npc', `${id} giver 存在`);
    assert.ok(line.topic && line.topic.length > 0);
    assert.ok(line.min >= 100 && line.levels);
    assert.ok(w.room(w.d.nav.spawnRoomOf(line.giver)), `${id} giver 有房間`);
  }
  assert.equal(w.d.story.lines.get('w-fengyun-hebi').min, 220);
  assert.equal(w.d.story.lines.get('w-fengyun-baijian').min, 180);
  assert.equal(w.d.story.lines.get('w-fengyun-tulong').min, 320);
  assert.equal(w.d.story.lines.get('w-fengyun-qilin').min, 220);
});

test('《拜劍山莊・絕世出世》可完整走完，取得拜劍問天劍與稱號', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'fybaijian', '問劍測');
  const p = c.player;
  const line = w.d.story.lines.get('w-fengyun-baijian');
  walkStory(w, p, line);
  assert.ok(p.titles.includes('拜劍問天'), '取得稱號');
  assert.ok(p.inv.some((o) => o.protoId === 'w-fengyun/baijian-sword'), '取得拜劍問天劍');
  assert.ok(!p.inv.some((o) => o.protoId === 'w-fengyun/xuantie'), '玄鐵已交出');
});

test('《七武屠龍・抗天門》可完整走完：冰封神殿 → 龍元 → 絕無神、帝釋天 duel（onSparWin）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'fytulong', '屠龍測');
  const p = c.player;
  const line = w.d.story.lines.get('w-fengyun-tulong');
  // 真身等級與 spar 旗標維持。
  assert.equal(w.protos.get('w-fengyun/jue-wushen').level, 355);
  assert.ok(w.protos.get('w-fengyun/jue-wushen').flags.includes('spar'));
  assert.equal(w.protos.get('w-fengyun/di-shitian').level, 400);
  assert.ok(w.protos.get('w-fengyun/di-shitian').flags.includes('spar'));
  walkStory(w, p, line);
  assert.ok(p.titles.includes('七武屠龍'));
  assert.ok(p.inv.some((o) => o.protoId === 'w-fengyun/tulong-saber'));
  assert.ok(!p.inv.some((o) => o.protoId === 'w-fengyun/dragon-essence'), '龍元於劇情完成時回收');
});

test('《風雲合璧・決戰三分校場》可完整走完（含 onKill 相容擊殺雄霸）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'fyhebi', '合璧測');
  const p = c.player;
  const line = w.d.story.lines.get('w-fengyun-hebi');
  walkStory(w, p, line);
  assert.ok(p.titles.includes('風雲合璧'));
  assert.ok(p.inv.some((o) => o.protoId === 'w-fengyun/tulong-saber'));
});

test('《凌雲窟・火麒麟》可完整走完，血菩提交回泥菩薩並取得火麟行者', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'fyqilin', '火麟測');
  const p = c.player;
  const line = w.d.story.lines.get('w-fengyun-qilin');
  walkStory(w, p, line);
  assert.ok(p.titles.includes('火麟行者'));
  assert.ok(!p.inv.some((o) => o.protoId === 'w-fengyun/blood-bodhi'), '血菩提已交給泥菩薩');
  assert.ok(p.inv.some((o) => o.protoId === 'w-fengyun/qilin-scale'), '取得火麒麟鱗');
});

test('新劇情的 giver／ask／give 都在安全可達房，不被無條件主動怪堵路', () => {
  const w = makeWorld();
  const uncond = (p) => p && (p.flags || []).includes('aggressive') && !p.aggressiveWhen;
  const unsafeRooms = new Set();
  for (const r of w.rooms.values()) {
    if ((r.spawns || []).some((s) => { const p = w.protos.get(s.id); return uncond(p); })) unsafeRooms.add(r.id);
  }
  const seen = new Set(['w-fengyun/entry']);
  const q = ['w-fengyun/entry'];
  while (q.length) {
    const cur = w.room(q.shift());
    for (const to of Object.values(cur.exits || {})) {
      if (!to.startsWith('w-fengyun/') || seen.has(to) || unsafeRooms.has(to)) continue;
      seen.add(to);
      q.push(to);
    }
  }
  const newLines = [...w.d.story.lines.values()].filter((l) => Object.prototype.hasOwnProperty.call(NEW_STORIES, l.id));
  for (const line of newLines) {
    const giverRoom = w.d.nav.spawnRoomOf(line.giver);
    assert.ok(seen.has(giverRoom), `${line.id} giver 房 ${giverRoom} 應安全可達`);
    for (const st of line.steps) {
      if (st.goal.type === 'ask' || st.goal.type === 'give') {
        const room = w.d.nav.spawnRoomOf(st.goal.npc);
        assert.ok(room && !unsafeRooms.has(room), `${line.id} ${st.goal.npc} 不應在無條件主動怪房`);
        assert.ok(seen.has(room), `${line.id} ${st.goal.npc} 房 ${room} 應安全可達`);
      }
    }
  }
  assert.ok(!unsafeRooms.has('w-fengyun/sanfen-ground'), '三分校場沒有無條件主動怪');
  assert.ok(!unsafeRooms.has('w-fengyun/lingyun-cave'), '凌雲窟入口沒有無條件主動怪');
});

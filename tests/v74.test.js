// v74：藍圖後續階段 — w-xiake（百花谷、絕情谷底、萬壽道藏、血刀門）＋
// w-jianghu（梅莊、向陽巷、五霸岡、皇城密庫）新地圖／NPC／劇情。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const XIAKE_ROOMS = [
  'baihua-valley', 'baihua-hut', 'baihua-spring',
  'jueqing-bottom', 'jueqing-coldpool',
  'wanshou-cave', 'wanshou-library', 'wanshou-altar',
  'xuedao-mainhall', 'xuedao-cell',
];
const JIANGHU_ROOMS = [
  'meizhuang-gate', 'meizhuang-courtyard', 'meizhuang-qin', 'meizhuang-qi',
  'meizhuang-shu', 'meizhuang-hua', 'meizhuang-dungeon',
  'xiangyang-alley', 'fuwei-old-house',
  'wubagang-foot', 'wubagang-top',
  'royal-vault-entry', 'royal-vault-hall',
];
const NEW_NPCS = [
  'w-xiake/baihua-hermit', 'w-xiake/jueqing-keeper', 'w-xiake/wanshou-child', 'w-xiake/xuedao-elder',
  'w-jianghu/huangzhonggong', 'w-jianghu/heibaizi', 'w-jianghu/tubi-weng', 'w-jianghu/danqing-sheng',
  'w-jianghu/renwo-xing', 'w-jianghu/lin-pingzhi', 'w-jianghu/ping-yizhi', 'w-jianghu/yu-canghai',
  'w-jianghu/tian-boguang', 'w-jianghu/mu-gaofeng', 'w-jianghu/vault-guard', 'w-jianghu/vault-captain',
];
const NEW_STORIES = [
  ['w-xiake-baihua', '百花谷・左右互搏', 4],
  ['w-xiake-jueqing', '絕情谷底・十六年之約', 5],
  ['w-xiake-wanshou', '萬壽道藏・九陰真經本源', 6],
  ['w-jianghu-meizhuang', '西湖梅莊・地牢脫困', 7],
  ['w-jianghu-xiangyang', '向陽巷秘譜', 5],
  ['w-jianghu-yinyang', '陰陽雙璧・皇城殘影', 5],
];

test('新房間：w-xiake 10 房＋w-jianghu 13 房，互逆、details、spawn、可達', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate 乾淨');
  const all = [...XIAKE_ROOMS.map((k) => `w-xiake/${k}`), ...JIANGHU_ROOMS.map((k) => `w-jianghu/${k}`)];
  for (const id of all) {
    const r = w.room(id);
    assert.ok(r, `${id} 存在`);
    assert.ok(r.details && Object.keys(r.details).length > 0, `${id} 有 details`);
    assert.ok(r.spawns.length > 0, `${id} 有 spawn`);
    for (const s of r.spawns) assert.ok(w.protos.has(s.id), `${id} spawn ${s.id} 存在`);
  }
  // 同區出口互逆。
  const OPP = { north: 'south', south: 'north', east: 'west', west: 'east', up: 'down', down: 'up', northeast: 'southwest', southwest: 'northeast', northwest: 'southeast', southeast: 'northwest' };
  for (const id of all) {
    const r = w.room(id);
    for (const [dir, to] of Object.entries(r.exits)) {
      const t = w.room(to);
      assert.ok(t, `${id} 的 ${dir} 出口 ${to} 存在`);
      if (t.zone === r.zone) assert.equal(t.exits[OPP[dir]], id, `${id}↔${to} 出口互逆`);
    }
  }
  // 從各區入口以一般出口 BFS 可走到所有新房間。
  for (const zone of ['w-xiake', 'w-jianghu']) {
    const start = w.room(`${zone}/entry`);
    const seen = new Set([start.id]);
    const q = [start.id];
    while (q.length) {
      const cur = w.room(q.shift());
      for (const to of Object.values(cur.exits)) {
        if (to.startsWith(`${zone}/`) && w.room(to) && !seen.has(to)) { seen.add(to); q.push(to); }
      }
    }
    for (const id of all.filter((x) => x.startsWith(`${zone}/`))) assert.ok(seen.has(id), `${id} 從 ${zone}/entry 可達`);
  }
});

test('新 NPC：等級合理、關鍵交手對象有 spar、與模擬玩家名字不互為包含', () => {
  const w = makeWorld();
  for (const id of NEW_NPCS) {
    const p = w.protos.get(id);
    assert.ok(p && p.kind === 'npc', `${id} 存在`);
    assert.ok(p.level >= 80 && p.level <= 459, `${id} 等級在 80–459`);
    assert.ok(p.desc && p.desc.length > 10, `${id} 有描述`);
    assert.ok(p.skills && Object.keys(p.skills).length > 0, `${id} 有技能`);
  }
  for (const id of ['w-jianghu/renwo-xing', 'w-jianghu/yu-canghai', 'w-jianghu/huangzhonggong', 'w-jianghu/heibaizi', 'w-jianghu/tubi-weng', 'w-jianghu/danqing-sheng', 'w-xiake/baihua-hermit', 'w-xiake/jueqing-keeper']) {
    assert.ok(w.protos.get(id).flags?.includes('spar'), `${id} 是 spar 對手，可供 duel 檢定`);
  }
  const sims = [...w.protos.values()].filter((p) => p.sim).map((p) => p.name);
  for (const id of NEW_NPCS) {
    const name = w.protos.get(id).name;
    const clash = sims.filter((s) => s.includes(name) || name.includes(s));
    assert.deepEqual(clash, [], `${name} 不與模擬玩家名字互為包含`);
  }
});

test('新劇情：6 條 story 存在、標題／步數／giver 正確、duel 目標存在', () => {
  const w = makeWorld();
  for (const [id, title, steps] of NEW_STORIES) {
    const line = w.d.story.lines.get(id);
    assert.ok(line, `${id} 存在`);
    assert.equal(line.title, title);
    assert.equal(line.steps.length, steps);
    assert.ok(line.giver && w.protos.has(line.giver), `${id} giver ${line.giver} 存在`);
    assert.ok(line.min > 0 && line.levels);
    for (const st of line.steps) {
      if (st.goal.npc) assert.ok(w.protos.has(st.goal.npc), `${id}/${st.title} ask NPC ${st.goal.npc} 存在`);
      if (st.goal.room) assert.ok(w.room(st.goal.room), `${id}/${st.title} enter room ${st.goal.room} 存在`);
      if (st.goal.target) assert.ok(w.protos.has(st.goal.target), `${id}/${st.title} target ${st.goal.target} 存在`);
      if (st.goal.type === 'duel') assert.ok(w.protos.get(st.goal.target).flags?.includes('spar'), `${id}/${st.title} duel 目標有 spar`);
    }
  }
  for (const id of ['w-xiake-wanshou', 'w-jianghu-meizhuang', 'w-jianghu-xiangyang', 'w-jianghu-yinyang']) {
    const line = w.d.story.lines.get(id);
    assert.ok(line.steps.some((s) => s.goal.type === 'duel'), `${id} 使用 duel 檢定戰`);
  }
});

// 直接驅動 story daemon 的 step 目標；亦對照實際 ask 的 NPC 與房間。
async function runStory(w, c, id, { useSpar = true } = {}) {
  const p = c.player;
  const line = w.d.story.lines.get(id);
  w.d.story.ensure(p);
  w.d.story.start(p, line);
  assert.ok(p.quests.lines[id], `${id} 已開始`);
  let guard = 0;
  while (p.quests.lines[id] && guard++ < 20) {
    const st = p.quests.lines[id];
    const step = line.steps[st.step];
    assert.ok(step, `${id} step ${st.step} 存在`);
    const g = step.goal;
    if (g.type === 'ask') {
      const npc = w.protos.get(g.npc);
      assert.ok(npc, `ask NPC ${g.npc}`);
      w.d.story.onAsk(p, { protoId: g.npc, name: npc.name }, g.topic.split('|')[0]);
    } else if (g.type === 'enter') {
      w.d.story.onEnter(p, w.room(g.room));
    } else if (g.type === 'duel') {
      const npc = w.protos.get(g.target);
      if (useSpar) w.d.story.onSparWin(p, { protoId: g.target, name: npc.name });
      else w.d.story.onKill(p, { protoId: g.target, name: npc.name });
    } else if (g.type === 'kill') {
      w.d.story.onKill(p, { protoId: g.target, name: w.protos.get(g.target)?.name });
    } else if (g.type === 'collect') {
      for (let i = 0; i < (g.count || 1); i++) w.clone(g.item).moveTo(p);
      w.d.story.onGet(p);
    }
  }
  assert.ok(p.quests.linesDone.includes(id), `${id} 應完成`);
}

test('走完 w-xiake-baihua（4 步）與 w-jianghu-meizhuang（7 步，duel 任我行）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'blueprinta', '藍圖測甲');
  await runStory(w, c, 'w-xiake-baihua');
  await runStory(w, c, 'w-jianghu-meizhuang');
  assert.ok(c.player.titles.includes('百花谷奇客'));
  assert.ok(c.player.titles.includes('梅莊破局'));
});

test('走完 w-xiake-wanshou（duel 黃裳）、w-jianghu-xiangyang（duel 余滄海）、w-jianghu-yinyang（duel 童貫）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'blueprintb', '藍圖測乙');
  await runStory(w, c, 'w-xiake-wanshou');
  await runStory(w, c, 'w-jianghu-xiangyang');
  await runStory(w, c, 'w-jianghu-yinyang');
  assert.ok(c.player.titles.includes('九陰本源'));
  assert.ok(c.player.titles.includes('向陽巷秘聞'));
  assert.ok(c.player.titles.includes('陰陽雙璧'));
});

test('實際進房 → 問 NPC → 觸發 story 起始（梅莊／向陽巷 giver 與 ask 節點）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'blueprintc', '藍圖測丙');
  const p = c.player;
  goto(w, p, 'w-jianghu/inn');
  await c.cmd('ask 令狐沖 about 梅莊');
  assert.ok(p.quests.lines['w-jianghu-meizhuang'], '在春風樓問令狐沖可開始梅莊線');
  await c.cmd('ask 令狐沖 about 梅莊');
  assert.equal(p.quests.lines['w-jianghu-meizhuang'].step, 1, '再問令狐沖推進到琴室');
  goto(w, p, 'w-jianghu/meizhuang-qin');
  await c.cmd('ask 黃鍾公 about 琴');
  assert.equal(p.quests.lines['w-jianghu-meizhuang'].step, 2, '問黃鍾公後推進到棋軒');
  goto(w, p, 'w-jianghu/xiangyang-alley');
  const alley = w.room('w-jianghu/xiangyang-alley');
  assert.equal(w.room('w-jianghu/street').exits.southeast, alley.id, '臨安大街東南接向陽巷');
  assert.equal(alley.exits.north, 'w-jianghu/fuwei-old-house', '向陽巷北接林家老宅');
});

// v72：金庸修真錄世界擴充（蜀山鎖妖塔、蓬萊仙市／靈泉客棧、東海龍宮、天界南天門／凌霄寶殿與兩條新劇情）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

const NEW_ROOMS = [
  'lock-tower-1', 'lock-tower-2', 'lock-tower-3', 'lock-tower-4', 'lock-tower-5', 'lock-tower-6', 'lock-tower-7',
  'penglai-market', 'lingquan-inn', 'east-sea-gate', 'coral-corridor', 'dragon-king-hall',
  'south-heaven-gate', 'lingxiao-hall',
];

const NEW_NPCS = {
  'w-xiuzhen/penglai-elder': 210,
  'w-xiuzhen/lingquan-innkeeper': 70,
  'w-xiuzhen/lock-tower-warden': 190,
  'w-xiuzhen/lock-tower-guardian': 220,
  'w-xiuzhen/lock-tower-king': 255,
  'w-xiuzhen/coral-guard': 175,
  'w-xiuzhen/east-sea-dragon-king': 300,
  'w-xiuzhen/erlang': 433,
  'w-xiuzhen/nezha': 428,
  'w-xiuzhen/heaven-general': 438,
};

const OPP = {
  north: 'south', south: 'north', east: 'west', west: 'east', up: 'down', down: 'up',
  northeast: 'southwest', southwest: 'northeast', northwest: 'southeast', southeast: 'northwest',
};

test('新地圖：14 間新房存在、出口互逆、由 entry 可達、details 與 spawn 完整、validate 乾淨', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate 必須乾淨');
  const zone = w.zones.get('w-xiuzhen');
  for (const local of NEW_ROOMS) {
    const id = `w-xiuzhen/${local}`;
    const room = w.room(id);
    assert.ok(room, `${id} 存在`);
    assert.ok(room.details && Object.keys(room.details).length > 0, `${id} 有 details`);
    for (const [k, v] of Object.entries(room.details)) assert.ok(k.trim() && v.trim(), `${id}.${k} 非空`);
    assert.ok((room.spawns || []).length > 0, `${id} 至少一個 spawn`);
    for (const [dir, to] of Object.entries(room.exits || {})) {
      const target = w.room(to);
      assert.ok(target, `${id}.${dir} 指向存在房間 ${to}`);
      assert.equal(target.exits[OPP[dir]], id, `${id}.${dir} 與 ${to}.${OPP[dir]} 應互逆`);
    }
  }
  // 由 entry 只沿 w-xiuzhen 區內出口 BFS，新房間全部可達。
  const seen = new Set(['w-xiuzhen/entry']);
  const queue = ['w-xiuzhen/entry'];
  while (queue.length) {
    const room = w.room(queue.shift());
    for (const to of Object.values(room.exits || {})) {
      if (to.startsWith('w-xiuzhen/') && !seen.has(to)) { seen.add(to); queue.push(to); }
    }
  }
  for (const local of NEW_ROOMS) assert.ok(seen.has(`w-xiuzhen/${local}`), `w-xiuzhen/${local} 由 entry 可達`);
  for (const r of [...w.rooms.values()].filter((x) => x.zone === 'w-xiuzhen')) {
    assert.ok(r.details && Object.keys(r.details).length > 0, `${r.id} 有 details`);
  }
  assert.equal(w.room('w-xiuzhen/penglai').exits.north, 'w-xiuzhen/lock-tower-1');
  assert.equal(w.room('w-xiuzhen/penglai').exits.south, 'w-xiuzhen/penglai-market');
  assert.equal(w.room('w-xiuzhen/western-heaven').exits.east, 'w-xiuzhen/south-heaven-gate');
  assert.equal(w.room('w-xiuzhen/south-heaven-gate').exits.east, 'w-xiuzhen/lingxiao-hall');
});

test('新 NPC：等級／技能／flags 合理、不超過 459、關鍵 role 齊備', () => {
  const w = makeWorld();
  for (const [id, level] of Object.entries(NEW_NPCS)) {
    const p = w.protos.get(id);
    assert.ok(p, `${id} 存在`);
    assert.equal(p.kind, 'npc', `${id} 是 NPC`);
    assert.equal(p.level, level, `${id} 等級 ${level}`);
    assert.ok(p.level <= 459, `${id} 不得超過 459`);
    assert.ok(p.desc && p.desc.length > 10, `${id} 有描述`);
    assert.ok(p.skills && Object.keys(p.skills).length >= 2, `${id} 有技能`);
    assert.ok(Array.isArray(p.flags), `${id} 有 flags`);
    assert.ok(!p.flags.includes('aggressive'), `${id} 不應是無條件主動怪`);
  }
  assert.ok(w.protos.get('w-xiuzhen/erlang').flags.includes('spar'), '二郎神可切磋');
  assert.ok(w.protos.get('w-xiuzhen/nezha').flags.includes('spar'), '哪吒可切磋');
  assert.ok(w.protos.get('w-xiuzhen/lock-tower-king').flags.includes('boss'), '鎮獄妖王是 Boss');
  assert.equal(w.protos.get('w-xiuzhen/penglai-elder').shop.sells.length >= 4, true, '蓬萊丹藥長老可買丹藥');
  assert.equal(w.protos.get('w-xiuzhen/lingquan-innkeeper').shop.sells.length >= 4, true, '靈泉掌櫃可買飲食');
  assert.equal(w.protos.get('w-xiuzhen/lock-tower-warden').drops.some((d) => d.item === 'lock-tower-seal' && d.chance === 1), true, '巡塔妖卒必掉鎮妖符');
  assert.equal(w.protos.get('w-xiuzhen/lock-tower-king').drops.some((d) => d.item === 'zhenyao-pearl'), true, '妖王掉鎮獄妖丹');
  assert.equal(w.protos.get('w-xiuzhen/east-sea-dragon-king').drops.some((d) => d.item === 'dragon-king-scale'), true, '龍王掉東海龍鱗');

  // 新物品與裝備型別。
  const seal = w.protos.get('w-xiuzhen/lock-tower-seal');
  assert.equal(seal.type, 'misc');
  assert.ok(seal.flags.includes('quest'), '鎮妖符是任務物品');
  assert.equal(w.protos.get('w-xiuzhen/lingxiao-robe').type, 'armor');
  assert.equal(w.protos.get('w-xiuzhen/lingxiao-robe').armor.slot, 'body');
  assert.equal(w.protos.get('w-xiuzhen/heaven-trial-seal').type, 'misc');
});

test('新劇情：兩條 story 的 id／標題／步驟數／目標／獎勵與安全 giver 完整', () => {
  const w = makeWorld();
  const S = w.d.story;
  const lock = S.lines.get('w-xiuzhen-lock-tower');
  assert.ok(lock, '鎖妖塔鎮魔 story 存在');
  assert.equal(lock.title, '鎖妖塔鎮魔');
  assert.equal(lock.steps.length, 6);
  assert.equal(lock.min, 180);
  assert.equal(lock.giver, 'w-xiuzhen/wine-sword-immortal');
  assert.deepEqual(lock.steps.map((s) => s.goal.type), ['ask', 'enter', 'kill', 'collect', 'give', 'kill']);
  assert.deepEqual(lock.steps.map((s) => s.goal.npc || s.goal.target || s.goal.item || s.goal.room), [
    'w-xiuzhen/wine-sword-immortal', 'w-xiuzhen/lock-tower-1', 'w-xiuzhen/lock-tower-guardian',
    'w-xiuzhen/lock-tower-seal', 'w-xiuzhen/penglai-elder', 'w-xiuzhen/lock-tower-king',
  ]);
  assert.equal(lock.steps[2].goal.count, 1);
  assert.equal(lock.steps[3].goal.count, 3);
  assert.equal(lock.steps[5].reward.title, '鎖妖鎮魔使');
  assert.ok(lock.steps[5].reward.items.includes('w-xiuzhen/zhenyao-pearl'));
  for (const id of ['w-xiuzhen/wine-sword-immortal', 'w-xiuzhen/lock-tower-guardian', 'w-xiuzhen/penglai-elder', 'w-xiuzhen/lock-tower-king']) {
    assert.ok(w.protos.has(id), `lock story 參照 ${id} 存在`);
  }

  const heaven = S.lines.get('w-xiuzhen-heaven-trial');
  assert.ok(heaven, '九重天劫・問道凌霄 story 存在');
  assert.equal(heaven.title, '九重天劫・問道凌霄');
  assert.equal(heaven.steps.length, 7);
  assert.equal(heaven.min, 300);
  assert.equal(heaven.giver, 'w-xiuzhen/erlang');
  assert.deepEqual(heaven.steps.map((s) => s.goal.type), ['ask', 'ask', 'ask', 'ask', 'ask', 'kill', 'ask']);
  assert.deepEqual(heaven.steps.map((s) => s.goal.npc || s.goal.target), [
    'w-xiuzhen/erlang', 'w-xiuzhen/zhang-sanfeng', 'w-xiuzhen/wang-chongyang', 'w-xiuzhen/sweeping-monk',
    'w-xiuzhen/dugu-qiubai', 'w-xiuzhen/heaven-general', 'w-xiuzhen/shakyamuni',
  ]);
  for (const step of heaven.steps.filter((s) => s.goal.type === 'ask')) {
    assert.ok(step.goal.topic.includes('九重天劫'), `${step.title} 的 ask topic 要含完整「九重天劫」`);
  }
  assert.equal(heaven.steps[6].reward.title, '凌霄問道者');
  for (const item of ['w-xiuzhen/lingxiao-robe', 'w-xiuzhen/heaven-trial-seal', 'common/comet-core']) {
    assert.ok(heaven.steps[6].reward.items.includes(item), `heaven reward 含 ${item}`);
  }
  for (const id of ['w-xiuzhen/erlang', 'w-xiuzhen/zhang-sanfeng', 'w-xiuzhen/wang-chongyang', 'w-xiuzhen/sweeping-monk', 'w-xiuzhen/dugu-qiubai', 'w-xiuzhen/heaven-general', 'w-xiuzhen/shakyamuni']) {
    assert.ok(w.protos.has(id), `heaven story 參照 ${id} 存在`);
  }
  assert.equal([...S.lines.values()].filter((l) => l.zone === 'w-xiuzhen').length, 8, '原有 4 條＋新 2 條＋丹武中轉 2 條=8');
});

test('安全問話路徑：避開無條件主動怪，兩條新 story 的所有 ask／give／giver 房皆可達', () => {
  const w = makeWorld();
  const S = w.d.story;
  const zone = w.zones.get('w-xiuzhen');
  const unsafe = new Set();
  for (const r of [...w.rooms.values()].filter((x) => x.zone === 'w-xiuzhen')) {
    for (const sp of r.spawns || []) {
      const proto = sp.kind === 'npc' ? w.protos.get(sp.id) : null;
      if (proto && (proto.flags || []).includes('aggressive') && !proto.aggressiveWhen) unsafe.add(r.id);
    }
  }
  const seen = new Set(['w-xiuzhen/entry']);
  const queue = ['w-xiuzhen/entry'];
  while (queue.length) {
    const room = w.room(queue.shift());
    for (const to of Object.values(room.exits || {})) {
      if (!to.startsWith('w-xiuzhen/') || unsafe.has(to) || seen.has(to)) continue;
      seen.add(to);
      queue.push(to);
    }
  }
  const giverRooms = [];
  for (const id of ['w-xiuzhen-lock-tower', 'w-xiuzhen-heaven-trial']) {
    const line = S.lines.get(id);
    const gr = w.d.nav.spawnRoomOf(line.giver);
    assert.ok(gr && seen.has(gr), `${id} giver 房 ${gr} 應安全可達`);
    giverRooms.push(gr);
    for (const step of line.steps) {
      const g = step.goal;
      if (!['ask', 'give'].includes(g.type)) continue;
      const room = w.d.nav.spawnRoomOf(g.npc);
      assert.ok(room && seen.has(room), `${id} ${step.title} 的 ${g.npc} 應在安全可達房（實際 ${room}）`);
      assert.ok(!unsafe.has(room), `${id} ${step.title} 的 ${g.npc} 房不得有無條件主動怪`);
    }
  }
  assert.deepEqual(giverRooms, ['w-xiuzhen/penglai', 'w-xiuzhen/south-heaven-gate']);
});

test('可實際走完《鎖妖塔鎮魔》：問酒劍仙→進塔→破妖將→集符→交丹藥長老→鎮獄妖王', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'locktower', '鎖妖測');
  const p = c.player;
  const S = w.d.story;
  S.ensure(p);
  p.quests.main.step = 999;
  const line = S.lines.get('w-xiuzhen-lock-tower');
  const askAt = async (room, who, topic) => {
    goto(w, p, `w-xiuzhen/${room}`);
    if (p.session) p.session.cmdTimes = [];
    return strip(await c.cmd(`ask ${who} about ${topic}`));
  };
  const kill = (protoId) => {
    const npc = w.clone(protoId);
    npc.moveTo(p.room());
    w.d.combat.die(npc, p);
  };

  await askAt('penglai', '酒劍仙', '鎖妖塔');
  assert.ok(p.quests.lines[line.id], '向酒劍仙問鎖妖塔可開始劇情');
  await askAt('penglai', '酒劍仙', '鎖妖塔');
  assert.equal(p.quests.lines[line.id].step, 1, '第一問完成，前往鎖妖塔');

  goto(w, p, 'w-xiuzhen/lock-tower-1');
  assert.equal(p.quests.lines[line.id].step, 2, '踏入第一層完成探索步驟');
  assert.ok(w.room('w-xiuzhen/lock-tower-4').spawns.some((s) => s.id === 'w-xiuzhen/lock-tower-guardian'));

  kill('w-xiuzhen/lock-tower-guardian');
  assert.equal(p.quests.lines[line.id].step, 3, '擊敗守塔妖將完成第三步');

  for (let i = 0; i < 3; i++) w.clone('w-xiuzhen/lock-tower-seal').moveTo(p);
  S.onGet(p);
  assert.equal(p.quests.lines[line.id].step, 4, '收集 3 張鎮妖符完成第四步');

  goto(w, p, 'w-xiuzhen/penglai-market');
  const given = strip(await c.cmd('give 鎮妖符 to 蓬萊丹藥長老'));
  assert.match(given, /你把鎮妖符交給了蓬萊丹藥長老/);
  assert.equal(p.quests.lines[line.id].step, 5, '交付鎮妖符完成第五步');

  kill('w-xiuzhen/lock-tower-king');
  assert.ok(p.quests.linesDone.includes(line.id), '擊敗鎮獄妖王後劇情完成');
  assert.ok(p.titles.includes('鎖妖鎮魔使'), '取得稱號 鎖妖鎮魔使');
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiuzhen/zhenyao-pearl'), '取得鎮獄妖丹');
  assert.equal(p.inv.filter((o) => o.protoId === 'w-xiuzhen/lock-tower-seal').length, 0, '劇情結束收回多餘鎮妖符');
});

test('可實際走完《九重天劫・問道凌霄》：二郎神→四問→破雷部神將→釋迦牟尼', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'heaventrial', '天劫測');
  const p = c.player;
  const S = w.d.story;
  S.ensure(p);
  p.quests.main.step = 999;
  const line = S.lines.get('w-xiuzhen-heaven-trial');
  const askAt = async (room, who, topic = '九重天劫') => {
    goto(w, p, `w-xiuzhen/${room}`);
    if (p.session) p.session.cmdTimes = [];
    return strip(await c.cmd(`ask ${who} about ${topic}`));
  };
  const kill = (protoId) => {
    const npc = w.clone(protoId);
    npc.moveTo(p.room());
    w.d.combat.die(npc, p);
  };

  await askAt('south-heaven-gate', '二郎神');
  assert.ok(p.quests.lines[line.id], '向二郎神問九重天劫可開始劇情');
  await askAt('south-heaven-gate', '二郎神');
  assert.equal(p.quests.lines[line.id].step, 1, '第一問完成，前往武當');

  for (const [room, who] of [['wudang', '張三豐'], ['zhongnan', '王重陽'], ['shaolin', '掃地僧'], ['sword-tomb', '獨孤求敗']]) {
    const out = await askAt(room, who);
    assert.match(out, /完成|獎勵/, `向${who}問九重天劫應推進劇情`);
  }
  assert.equal(p.quests.lines[line.id].step, 5, '四問完成，前往凌霄寶殿破雷部神將');

  goto(w, p, 'w-xiuzhen/lingxiao-hall');
  assert.ok(w.room('w-xiuzhen/lingxiao-hall').spawns.some((s) => s.id === 'w-xiuzhen/heaven-general'));
  kill('w-xiuzhen/heaven-general');
  assert.equal(p.quests.lines[line.id].step, 6, '擊敗雷部神將完成第六步');

  await askAt('western-heaven', '釋迦牟尼');
  assert.ok(p.quests.linesDone.includes(line.id), '向釋迦牟尼問道後劇情完成');
  assert.ok(p.titles.includes('凌霄問道者'), '取得稱號 凌霄問道者');
  for (const id of ['w-xiuzhen/lingxiao-robe', 'w-xiuzhen/heaven-trial-seal', 'common/comet-core']) {
    assert.ok(p.inv.some((o) => o.protoId === id), `取得獎勵 ${id}`);
  }
});

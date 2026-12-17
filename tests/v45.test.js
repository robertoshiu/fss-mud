import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { Npc } from '../core/entity.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

test('模擬玩家放開等級限制：不再壓到玩家 +3，也不因玩家進場或升級被壓回', async () => {
  const w = makeWorld();
  const D = w.d.sim;
  const S = w.d.skills;
  const c = await newChar(w);
  const p = c.player;
  assert.equal(D.LEVEL_CAP, undefined);
  assert.equal(D.clampLevel, undefined);
  const sims = D.all();
  assert.equal(sims.length, 168);
  assert.ok(sims.some((s) => s.level > S.power(p) + 3), '低等玩家也能遇到等級高於自己 +3 的模擬玩家');
  const sim = sims[0];
  const room = sim.room();
  const baseline = S.power(p) + 80;
  D.setLevel(sim, baseline);
  D.onEnter(p, room);
  assert.equal(sim.level, baseline, '玩家進場不再壓低等級');
  D.onKill(sim, { level: 999, isPlayer: false, has: () => false });
  assert.ok(sim.level >= baseline, '升級後不受玩家 +3 上限限制');
});

test('模擬玩家改名：168 個名字彼此不重複、不與任何非模擬 NPC 同名', () => {
  const w = makeWorld();
  const sims = w.d.sim.all();
  const names = sims.map((s) => s.name);
  assert.equal(new Set(names).size, 168, '模擬玩家名字不重複');
  const npcNames = new Set([...w.protos.values()].filter((p) => p.kind === 'npc' && !p.sim && p.zone !== 'sim').map((p) => p.name));
  const clashes = names.filter((n) => npcNames.has(n));
  assert.deepEqual(clashes, [], `模擬玩家不可與現有角色同名：${clashes.join('、')}`);
  // 名字互為包含也算撞名（例：模擬玩家「孔慈兒」對 NPC「孔慈」、模擬玩家「天霸」對 NPC「天霸」）；全部 NPC（含野獸）都要檢查。
  const contained = [];
  for (const n of names) for (const m of npcNames) if (m !== n && (m.includes(n) || n.includes(m))) contained.push(`${n}／${m}`);
  assert.deepEqual(contained, [], `模擬玩家不可與 NPC 名字互為包含：${contained.join('、')}`);
  for (const n of ['傑諾', '歐陽燁', '方綺', '梅霜']) assert.ok(names.includes(n), `新名字 ${n} 在模擬玩家中`);
  for (const n of ['傑特', '歐陽克', '方怡', '梅劍']) assert.ok(!names.includes(n), `舊撞名 ${n} 已改掉`);
  // 原本的既有角色還在
  assert.equal(w.protos.get('w-eastern/knight').name, '傑特');
  assert.equal(w.protos.get('w-xiake/ouyang-ke').name, '歐陽克');
  assert.equal(w.protos.get('w-xiake/fang-yi').name, '方怡');
  assert.equal(w.protos.get('w-xiake/mei-jian').name, '梅劍');
});

test('模擬玩家不挑戰 50 級以上非師傅（含高階劇情人物、商人）；可挑戰師傅但僅限等級低於師傅', async () => {
  const w = makeWorld();
  const D = w.d.sim;
  const S = w.d.skills;
  const c = await newChar(w);
  const p = c.player;
  const room = w.room('w-xiake/train-33');
  for (const l of [...room.livings()]) if (l !== p) w.removeLiving(l);
  goto(w, p, room.id);
  const sim = D.all().find((s) => s.room().zone === 'w-xiake');
  assert.ok(sim, '有俠客古道的模擬玩家');
  sim.moveTo(room);
  D.setLevel(sim, 60);

  const highStory = w.clone('w-xiake/baixiaosheng'); // 120 級、有 title、非師傅
  assert.ok(highStory.level > 50 && !highStory.master);
  highStory.moveTo(room);
  const merchantProto = [...w.protos.values()].find((x) => x.kind === 'npc' && !x.master && !x.sim && x.shop && (x.level || 0) > 50);
  assert.ok(merchantProto, '有 >50 級商人');
  const highMerchant = w.clone(merchantProto.id);
  highMerchant.moveTo(room);
  const highFoe = w.clone('w-xiake/shenlong-follower');
  if (highFoe.level <= 50) highFoe.level = 60;
  highFoe.moveTo(room);
  const lowMob = w.clone('village/wild-boar');
  lowMob.moveTo(room);
  const master = w.clone('w-xiake/hong-qigong'); // 200 級師傅
  master.moveTo(room);

  // 師傅可打（模擬玩家 60 < 師傅 200），而且比一般怪優先
  assert.equal(D.pickPrey(sim, room), master, '低於師傅時可挑戰師傅');
  // 移除師傅後：只打 <=50 一般怪，不打 >50 劇情人物／商人／高階對手
  w.removeLiving(master);
  assert.equal(D.pickPrey(sim, room), lowMob, '只挑 50 級以下一般怪');
  w.removeLiving(lowMob);
  assert.equal(D.pickPrey(sim, room), null, '房裡只剩 >50 非師傅就不動手');
  // 師傅：模擬玩家等級不低於師傅時不能挑戰
  master.moveTo(room);
  // 師傅等級可能被 level-rebalance 上調（洪七公已非 200），以實際等級為基準。
  D.setLevel(sim, master.level);
  assert.equal(D.pickPrey(sim, room), null, '模擬玩家等級等於師傅時不挑戰');
  D.setLevel(sim, master.level + 20);
  assert.equal(D.pickPrey(sim, room), null, '模擬玩家等級高於師傅時不挑戰');
  D.setLevel(sim, master.level - 1);
  assert.equal(D.pickPrey(sim, room), master, '模擬玩家等級低於師傅時才可挑戰');

  // huntable：名單可列師傅，但 50 級以上非師傅永不列入
  D.setLevel(sim, 60);
  assert.equal(D.huntable(master, sim), true);
  assert.equal(D.huntable(master, { level: master.level }), false);
  assert.equal(D.huntable(highFoe, sim), false);
  assert.equal(D.huntable(highStory, sim), false);
  assert.equal(D.huntable(highMerchant, sim), false);

  // ally：50 級以上非師傅／商人／劇情人物被拒；師傅僅在模擬玩家較低時可結盟
  assert.match(strip(await c.cmd(`ally ${sim.ids[0]} ${highFoe.name}`)), /50 級以上的高階對手或商人，模擬玩家不能挑戰/);
  assert.match(strip(await c.cmd(`ally ${sim.ids[0]} ${highMerchant.name}`)), /50 級以上的高階對手或商人，模擬玩家不能挑戰/);
  assert.match(strip(await c.cmd(`ally ${sim.ids[0]} ${highStory.name}`)), /50 級以上的高階對手或商人，模擬玩家不能挑戰/);
  w.removeLiving(highStory);
  w.removeLiving(highMerchant);
  w.removeLiving(highFoe);
  D.setLevel(sim, 60);
  const okOut = strip(await c.cmd(`ally ${sim.ids[0]} ${master.name}`));
  assert.match(okOut, /答應和你結盟/, '模擬玩家 60 級可結盟挑戰 200 級師傅');
  assert.ok(p.followers.includes(sim));
  await c.cmd('ally dismiss');
  D.setLevel(sim, master.level);
  const badOut = strip(await c.cmd(`ally ${sim.ids[0]} ${master.name}`));
  assert.match(badOut, /只能挑戰等級比自己高的師傅/, '等級不低於師傅時不能結盟挑戰');
  assert.ok(!p.followers.includes(sim));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { SIM_SECTS } from '../core/content/sims.js';

const strip = (t) => t.replace(/\{[A-Z]+\}/g, '');

async function strongChar(w, lv = 90) {
  const c = await newChar(w);
  const p = c.player;
  p.exp = 500000;
  for (const k of ['sword', 'dodge', 'parry', 'force', 'unarmed']) p.skills[k] = lv;
  return { c, p };
}

test('新內功：玉女心經、羅漢伏魔神功、納真神訣、朱皇寶典、昊天神功、天魔心法、九邪御神訣、吸星大法', () => {
  const w = makeWorld();
  const S = w.d.skills;
  for (const id of ['yunv-xinjing', 'luohan-fumo', 'nazhen-shenjue', 'zhuhuang-baodian', 'haotian-shengong', 'tianmo-xinfa', 'jiuxie-yushen', 'xixing-dafa']) {
    const d = S.def(id);
    assert.ok(d?.cats.includes('force'), id);
    assert.ok(d.breakthrough >= 3 && d.breakthrough <= 27, `${id} ${d.breakthrough}`);
    assert.ok(S.forceSchoolName(id), id);
  }
  // 朱皇寶典原本只是收藏品，現在可以研讀
  assert.equal(w.protos.get('w-pili/zhuhuang-codex').book.skill, 'zhuhuang-baodian');
});

test('吸星大法：吸取效率是北冥的 9 倍（180%～270%）、戰鬥中補充自身內力，而且不能提升內力上限', async () => {
  const w = makeWorld();
  const { p } = await strongChar(w);
  const Cu = w.d.cultivate;
  w.d.combat.procChance = () => 1;
  goto(w, p, 'village/woods');
  for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
  const foe = w.clone('w-xiake/shenlong-follower');
  foe.moveTo(p.room());
  p.skills['xixing-dafa'] = 0;
  p.enabled.force = 'xixing-dafa';
  assert.ok(Math.abs(Cu.absorbRate(p, 'xixing-dafa') - 1.8) < 1e-9, '0 級 180%');
  p.skills['xixing-dafa'] = 200;
  assert.ok(Math.abs(Cu.absorbRate(p, 'xixing-dafa') - 2.7) < 1e-9, '200 級 270%');
  p.skills['xixing-dafa'] = 100;
  assert.ok(Math.abs(Cu.absorbRate(p, 'xixing-dafa') - 2.25) < 1e-9, '100 級 225%');
  // 吸星：吸到的量是北冥的 9 倍（100 級＝225%）
  const gap = w.d.skills.power(p) - w.d.skills.power(foe);
  const base = gap > 5 ? 0.3 : gap < -5 ? 0.05 : 0.1;
  foe.neili = foe.maxNeili;
  p.maxNeili = 100000;
  p.neili = 0;
  Cu.absorb(p, foe);
  const taken = Math.round(foe.maxNeili * base * 2.25);
  assert.ok(taken > 0);
  assert.equal(p.neili, taken, '吸到的內力補進自身內力');
  assert.equal(foe.neili, foe.maxNeili - taken, '對方少了同樣的內力');
  assert.ok(p.neili > Math.round(foe.maxNeili * base * 0.25) * 8, '比原本 9 倍效率還多');
  // 自身內力沒滿時，吸來的內力直接補到自身上限為止；多出的散掉，不拓寬丹田。
  w.pulses += 8;
  p.maxNeili = 100;
  p.neili = 0;
  foe.neili = foe.maxNeili;
  Cu.absorb(p, foe);
  assert.equal(p.neili, Math.min(100, taken), '補充自身內力到自身上限');
  assert.equal(p.maxNeili, 100, '內力上限不變');
  assert.equal(p.maxNeiliBase, 100, '基礎丹田上限不變');
  // 滿溢時不會拓寬丹田
  w.pulses += 8;
  foe.neili = foe.maxNeili;
  p.maxNeili = 50;
  p.neili = 50;
  Cu.absorb(p, foe);
  assert.equal(p.maxNeili, 50, '內力上限不變');
  assert.equal(p.neili, 50);
  // 北冥神功同時激發時，用效率最好的那門（北冥 675% > 吸星 225%，所以取北冥）
  p.skills['beiming-shengong'] = 50;
  p.enabledSet = { force: ['xixing-dafa', 'beiming-shengong'] };
  assert.equal(w.d.skills.forceWith(p, 'absorb'), 'beiming-shengong');
});

test('主動攻擊的敵人比你低 3 級以上就不會主動出手', async () => {
  const w = makeWorld();
  const { p } = await strongChar(w, 20);
  const L = w.d.life;
  const S = w.d.skills;
  const room = [...w.rooms.values()].find((r) => r.livings().some((l) => l.protoId === 'mountains/bamboo-viper'));
  goto(w, p, room.id);
  for (const o of room.livings()) if (o !== p && o.protoId !== 'mountains/bamboo-viper') w.removeLiving(o);
  const snake = room.livings().find((l) => l.protoId === 'mountains/bamboo-viper');
  for (const o of room.livings()) if (o !== p && o !== snake) w.removeLiving(o);
  snake.level = S.power(p) - 3;
  L.npcAct(snake);
  assert.ok(!snake.targets.includes(p), '低 3 級：不出手');
  snake.level = S.power(p) - 2;
  L.npcAct(snake);
  assert.ok(snake.targets.includes(p), '低 2 級：照樣撲上來');
});

test('原創練功怪減半：每間練功房只生一隻', () => {
  const w = makeWorld();
  let n = 0;
  for (const r of w.rooms.values()) {
    for (const s of r.spawns) {
      if (s.kind !== 'npc' || !/\/tr-/.test(s.id)) continue;
      assert.equal(s.max, 1, `${r.id} ${s.id}`);
      n++;
    }
  }
  assert.ok(n >= 100);
});

// 走進某個世界的練功路線（第一間練功房）
function enterZone(w, p, zone) {
  const rooms = w.zones.get(zone).rooms;
  const room = rooms.find((r) => r.id.split('/')[1].startsWith('train-')) || rooms.find((r) => !r.has('safe'));
  goto(w, p, room.id);
  return room;
}

test('模擬玩家全世界常駐：開服就有 222 名，沒有玩家的區域也真的在打怪、會陣亡公告並重生', async () => {
  const w = makeWorld();
  const D = w.d.sim;
  assert.equal(D.all().length, 222, '開服就生成');
  assert.equal(SIM_SECTS.reduce((n, s) => n + Math.min(3, s.members.length), 0), 222);
  const zones = new Set(D.all().map((s) => s.room().zone));
  for (const z of ['capital', 'w-xiake', 'w-jianghu', 'w-pili', 'w-xiuzhen', 'w-fengyun', 'w-kok', 'w-lost', 'w-dream', 'w-eastern']) assert.ok(zones.has(z), z);
  // 玩家待在新手村（沒有任何玩家在練功路線上），模擬玩家照樣在打
  const { c } = await strongChar(w);
  await c.cmd('set news all');
  let fought = 0;
  for (let i = 0; i < 600; i++) {
    w.advance(2);
    if (D.all().some((s) => s.isFighting())) fought++;
  }
  assert.ok(fought > 100, `沒人看也在打（${fought}）`);
  assert.match(strip(c.text()), /【江湖】.+（模擬玩家，\d+ 級）在「[^」]+」被.+殺死了/, 'set news all 時，遠方的陣亡也會公告');
  assert.ok(D.all().length >= 95, '陣亡的會重生');
});

test('模擬玩家：每個門派最多 3 名（舊派 2 名）、只在自己世界的練功路線上、學的是該區域門派的內功', async () => {
  const w = makeWorld();
  const D = w.d.sim;
  const { p } = await strongChar(w);
  const zones = [...new Set(SIM_SECTS.map((s) => s.zone))];
  for (const z of zones) {
    enterZone(w, p, z);
    const sims = D.all().filter((s) => s.room().zone === z);
    const per = {};
    for (const s of sims) {
      per[s.sim.sect] = (per[s.sim.sect] || 0) + 1;
      const sect = D.sect(s.sim.sect);
      assert.ok(D.inRegion(sect, s.room()), `${s.name} 在 ${s.room().id}`);
      assert.equal(s.enabled.force, sect.force);
      assert.ok(!s.has('aggressive'));
    }
    assert.equal(Object.keys(per).length, SIM_SECTS.filter((s) => s.zone === z).length, `${z} 每個門派都有`);
    for (const v of Object.values(per)) assert.ok(v <= 3);
    // 再進一次也不會超過 2 名
    D.onEnter(p, p.room());
    assert.equal(D.all().filter((s) => s.room().zone === z).length, sims.length);
  }
  // 新內功都有模擬玩家掉落秘笈
  for (const id of ['yunv-xinjing', 'luohan-fumo', 'nazhen-shenjue', 'zhuhuang-baodian', 'haotian-shengong', 'tianmo-xinfa', 'jiuxie-yushen', 'xixing-dafa']) {
    assert.ok(SIM_SECTS.some((s) => s.force === id && s.manual && w.protos.get(s.manual)?.book?.skill === id), `${id} 的秘笈`);
  }
});

test('模擬玩家：放開等級限制（不因玩家在場被壓低）；不會主動攻擊玩家；會自己找怪練功', async () => {
  const w = makeWorld();
  const D = w.d.sim;
  const S = w.d.skills;
  // 弱的玩家進高等區域：模擬玩家依路線等級生成，不再被壓到玩家 +3 級以內
  const { p } = await strongChar(w, 30);
  enterZone(w, p, 'w-pili');
  const cap = S.power(p) + 3;
  const high = D.all().filter((s) => s.room().zone === 'w-pili');
  assert.ok(high.length > 0);
  assert.ok(high.some((s) => s.level > cap), `放開等級限制：應有模擬玩家高於玩家 +3（${cap}）`);
  for (const s of high) {
    const [lo, hi] = D.regionLevels(D.sect(s.sim.sect));
    assert.ok(s.level >= lo && s.level <= hi, `${s.name} 生成等級 ${s.level} 在路線 ${lo}–${hi}`);
  }
  // 強的玩家進低等區域：沒有下限，維持這條路線的等級，不會被拉上來
  const w2 = makeWorld();
  const { p: p2 } = await strongChar(w2, 400);
  enterZone(w2, p2, 'w-jianghu');
  const [lo, hi] = w2.d.sim.regionLevels(w2.d.sim.sect('huashan'));
  for (const s of w2.d.sim.all().filter((x) => x.room().zone === 'w-jianghu')) assert.ok(s.level >= lo && s.level <= hi && s.level < w2.d.skills.power(p2) - 3, `${s.name} ${s.level}`);
  // 跑一段時間：不打玩家、有找怪練功
  const w3 = makeWorld();
  const { p: p3 } = await strongChar(w3, 70);
  goto(w3, p3, 'w-jianghu/train-48');
  const mine = () => w3.d.sim.all().filter((s) => s.room().zone === 'w-jianghu');
  let fought = 0;
  for (let i = 0; i < 300; i++) {
    p3.hp = p3.maxHp;
    w3.advance(2);
    assert.ok(!p3.targets.some((t) => t.sim), '模擬玩家不會主動攻擊玩家');
    if (mine().some((s) => s.isFighting())) fought++;
  }
  assert.ok(fought > 0, '有在找怪練功');
  // 升級不再受玩家 +3 上限限制
  const s = mine()[0];
  const over = w3.d.skills.power(p3) + 50;
  D.setLevel.call(w3.d.sim, s, over);
  w3.d.sim.onKill(s, { level: 999, isPlayer: false, has: () => false });
  assert.ok(s.level >= over, `升級後可高於玩家 +3（${s.level} ≥ ${over}）`);
});

test('模擬玩家：inspect 看得到完整狀態與可掉落物品；不加對象列出位置；一般 NPC 不能 inspect', async () => {
  const w = makeWorld();
  const { c, p } = await strongChar(w);
  enterZone(w, p, 'w-xiake');
  const s = w.d.sim.all().find((x) => x.sim.sect === 'gumu');
  goto(w, p, s.room().id);
  const out = strip(await c.cmd(`inspect ${s.ids[0]}`));
  for (const re of [/古墓派/, /等級：\d+/, /氣血：\d+\/\d+/, /內力：/, /膂力/, /玉女心經/, /〔裝備與隨身〕/, /精鋼劍/, /〔可掉落物品〕/, /《玉女心經》抄本\s+20%（研讀可學 玉女心經）/, /不會主動攻擊你/]) assert.match(out, re);
  const list = strip(await c.cmd('inspect'));
  assert.match(list, /清霜|暮遙/);
  assert.match(list, /俠客古道/);
  const npc = w.clone('mountains/bamboo-viper');
  npc.moveTo(p.room());
  assert.match(strip(await c.cmd('inspect viper')), /只能查看模擬玩家/);
});

test('模擬玩家：被殺死會公告，屍體裡有身上的裝備，過一陣子重新出現', async () => {
  const w = makeWorld();
  const { c, p } = await strongChar(w);
  const D = w.d.sim;
  enterZone(w, p, 'w-jianghu');
  const s = D.all().find((x) => x.sim.sect === 'huashan');
  const room = s.room();
  goto(w, p, room.id);
  const killer = room.livings().find((l) => l !== s && l !== p && !l.sim) || (() => { const m = w.clone('w-jianghu/tr-deserter'); m.moveTo(room); return m; })();
  c.clear();
  w.d.combat.startFight(killer, s, 'kill');
  w.d.combat.receiveDamage(s, s.hp + 10, killer);
  assert.ok(s.dead, '模擬玩家死了');
  assert.match(strip(c.text()), new RegExp(`【江湖】華山派的${s.name}（模擬玩家，\\d+ 級）在「${room.name}」被${killer.name}殺死了`));
  const corpse = room.inv.find((o) => o.type === 'corpse' && o.name.startsWith(s.name));
  assert.ok(corpse, '屍體留在原地');
  assert.ok(corpse.inv.some((o) => o.name === '精鋼劍'), '兵器在屍體裡');
  // 屍體裝備可能因品質詞綴變成「堅韌的布衣」等；只要底層仍是布衣即可。
  assert.ok(corpse.inv.some((o) => o.name === '布衣' || o.name.endsWith('布衣')), '衣服在屍體裡');
  await c.cmd('loot');
  assert.ok(p.inv.some((o) => o.name === '精鋼劍'), '經過的玩家可以撿走');
  // 冷卻期間不會重生，過了才會
  D.spawnAll();
  assert.ok(!D.alive(s.protoId));
  w.pulses += D.RESPAWN_SEC * 4 + 1;
  D.spawnAll();
  assert.ok(D.alive(s.protoId), '重新出現');
});

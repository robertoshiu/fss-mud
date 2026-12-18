import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { SIM_SECTS } from '../core/content/sims.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

test('全部 84 團模擬玩家都有兵器與防具（裝備在身，不是只放在背包）', () => {
  const w = makeWorld();
  const legacySects = SIM_SECTS.filter((s) => s.zone !== 'w-fanren-human');
  assert.equal(legacySects.length, 84);
  for (const s of legacySects) {
    assert.ok(s.weapon, `${s.id} 有兵器設定`);
    assert.ok((s.wear || []).length, `${s.id} 有防具設定`);
    assert.ok(w.protos.get(s.weapon)?.weapon, `${s.id} 的 ${s.weapon} 是兵器`);
    assert.ok((s.wear || []).some((id) => w.protos.get(id)?.armor?.slot === 'body'), `${s.id} 有身體防具`);
  }
  const all = w.d.sim.all().filter((s) => s.room().zone !== 'w-fanren-human');
  assert.equal(all.length, 168, '模擬玩家 168 名');
  for (const sim of all) {
    assert.ok(sim.weapon()?.weapon, `${sim.name} 有拿兵器`);
    assert.ok(sim.equip.body?.armor, `${sim.name} 有穿身體防具`);
  }
});

test('給模擬玩家兵器／防具：空著就裝備、較好的替換較差的、較差或同級不收', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const I = w.d.items;
  const sim = w.d.sim.all().find((s) => s.sim?.sect === 'shaolin');
  assert.ok(sim, '找到少林模擬玩家');
  goto(w, p, sim.room().id);

  // 找最高階與最低階的兵器／身體防具
  const items = [...w.protos.entries()].filter(([, x]) => x.kind === 'item');
  const bestWeapon = items.map(([id, x]) => [id, x]).filter(([, x]) => x.weapon).sort((a, b) => I.gearScore(w.clone(b[0])) - I.gearScore(w.clone(a[0])))[0];
  const worstWeapon = items.filter(([, x]) => x.weapon).sort((a, b) => I.gearScore(w.clone(a[0])) - I.gearScore(w.clone(b[0])))[0];
  const bestBody = items.filter(([, x]) => x.armor?.slot === 'body').sort((a, b) => I.gearScore(w.clone(b[0])) - I.gearScore(w.clone(a[0])))[0];
  const worstBody = items.filter(([, x]) => x.armor?.slot === 'body').sort((a, b) => I.gearScore(w.clone(a[0])) - I.gearScore(w.clone(b[0])))[0];
  const oldWeapon = sim.weapon();
  const oldBody = sim.equip.body;
  const oldWeaponTier = I.tier(oldWeapon);
  const oldBodyTier = I.tier(oldBody);
  assert.ok(I.gearScore(w.clone(bestWeapon[0])) > I.gearScore(oldWeapon), '有比少林念珠更高階的兵器可換');
  assert.ok(I.gearScore(w.clone(bestBody[0])) > I.gearScore(oldBody), '有比少林武僧袍更高階的身體防具可換');

  // 較差的兵器：不收，留在玩家身上
  const low = w.clone(worstWeapon[0]);
  low.moveTo(p);
  if (I.gearScore(low) < I.gearScore(oldWeapon)) {
    const out = strip(await c.cmd(`give ${low.name} to ${sim.name}`));
    assert.match(out, /搖了搖頭/);
    assert.equal(sim.weapon(), oldWeapon, '較差兵器不替換');
    assert.ok(p.inv.includes(low), '較差兵器仍在玩家身上');
  }

  // 較好的兵器：換上，舊兵器收進模擬玩家包袱
  const high = w.clone(bestWeapon[0]);
  high.moveTo(p);
  const out = strip(await c.cmd(`give ${high.name} to ${sim.name}`));
  assert.match(out, /握起/);
  assert.equal(sim.weapon(), high, '換上高階兵器');
  assert.equal(high.equipped, 'weapon');
  assert.ok(sim.inv.includes(oldWeapon), '舊兵器收進包袱');
  assert.equal(oldWeapon.equipped, null, '舊兵器已卸下');
  assert.ok(!p.inv.includes(high), '兵器已交給模擬玩家');

  // 同級同數值：不再替換
  const same = w.clone(bestWeapon[0]);
  same.moveTo(p);
  const sameOut = strip(await c.cmd(`give ${same.name} to ${sim.name}`));
  assert.match(sameOut, /搖了搖頭/);
  assert.equal(sim.weapon(), high, '同級裝備不替換');
  assert.ok(p.inv.includes(same));

  // 較差的防具：不收
  if (I.gearScore(w.clone(worstBody[0])) < I.gearScore(oldBody)) {
  // 挑一件玩家身上沒有的低階身體防具（避免指令找到玩家自己穿的那件）
  const lowBodyId = items.filter(([, x]) => x.armor?.slot === 'body').map(([id]) => id)
    .find((id) => w.d.items.gearScore(w.clone(id)) < w.d.items.gearScore(oldBody) && !p.inv.some((x) => x.protoId === id));
  const lowA = w.clone(lowBodyId || worstBody[0]);
  lowA.moveTo(p);
    const lowAOut = strip(await c.cmd(`give ${lowA.name} to ${sim.name}`));
    assert.match(lowAOut, /搖了搖頭/);
    assert.equal(sim.equip.body, oldBody);
    assert.ok(p.inv.includes(lowA));
  }

  // 較好的身體防具：換上
  const highA = w.clone(bestBody[0]);
  highA.moveTo(p);
  const aOut = strip(await c.cmd(`give ${highA.name} to ${sim.name}`));
  assert.match(aOut, /穿上/);
  assert.equal(sim.equip.body, highA, '換上高階身體防具');
  assert.equal(highA.equipped, 'body');
  assert.ok(sim.inv.includes(oldBody), '舊防具收進包袱');
  assert.ok(!p.inv.includes(highA));

  // 非裝備：模擬玩家不收
  const food = w.clone('common/dry-ration');
  food.moveTo(p);
  const foodOut = strip(await c.cmd(`give ${food.name} to ${sim.name}`));
  assert.match(foodOut, /搖了搖頭/);
  assert.ok(p.inv.includes(food));
  assert.equal(I.isGear(food), false);
});

test('裝備好壞比較：先比強度等級，同級再比實際傷害／護甲', () => {
  const w = makeWorld();
  const I = w.d.items;
  const t1 = w.clone('common/iron-sword');
  const t5 = w.clone('w-pili/fallen-god-blade');
  assert.ok(I.gearScore(t5) > I.gearScore(t1));
  assert.equal(I.betterGear(t5, t1), true);
  assert.equal(I.betterGear(t1, t5), false);
  assert.equal(I.betterGear(t1, null), true, '空槽位一律可裝備');
  // 同級：強化過的較好
  const a = w.clone('common/steel-sword');
  const b = w.clone('common/steel-sword');
  b.plus = 3;
  assert.equal(I.tier(a), I.tier(b));
  assert.equal(I.betterGear(b, a), true);
  assert.equal(I.betterGear(a, b), false);
  // 非裝備
  assert.equal(I.betterGear(w.clone('common/dry-ration'), a), false);
});

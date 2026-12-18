import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { SECT_GEAR, SIM_GEAR } from '../core/content/sect-gear.js';
import { SECT_ITEMS } from '../core/content/sect-items.js';
import { SIM_SECTS } from '../core/content/sims.js';

test('防具數量：手套、靴子、配飾都超過衣服（body）的三成', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  const counts = {};
  for (const p of w.protos.values()) {
    if (p.kind !== 'item') continue;
    const slot = p.weapon ? 'weapon' : p.armor ? p.armor.slot : 'other';
    counts[slot] = (counts[slot] || 0) + 1;
  }
  // 目前 body 318 件（含雄霸主袍、無名劍袍、劍聖戰袍、無神戰甲、天門帝袍、中華閣青衫、無神絕宮重甲、天門星紋戰袍），三成 = 95.4；手套、靴子、配飾都要嚴格超過 95.4。
  assert.ok(counts.body >= 340, `衣服至少 340 件（實際 ${counts.body}；78 門派新增門派戰袍後）`);
  assert.ok(counts.hands > counts.body * 0.3, `手套 ${counts.hands} 要超過衣服三成（${counts.body * 0.3}）`);
  assert.ok(counts.feet > counts.body * 0.3, `靴子 ${counts.feet} 要超過衣服三成（${counts.body * 0.3}）`);
  assert.ok(counts.accessory > counts.body * 0.3, `配飾 ${counts.accessory} 要超過衣服三成（${counts.body * 0.3}）`);
  assert.ok(counts.hands + counts.feet + counts.accessory > counts.body * 0.3, '三者合計也超過衣服三成');
  assert.ok(counts.hands >= 150 && counts.feet >= 150 && counts.accessory >= 150, `手套 ${counts.hands}／靴子 ${counts.feet}／配飾 ${counts.accessory} 都夠多`);
});

test('新增 420 件手套／靴子／配飾：84 團各 2 護手、2 靴、1 配飾，名字不與既有物品撞名', () => {
  const w = makeWorld();
  const gearIds = Object.keys(SECT_GEAR);
  assert.equal(gearIds.length, 420, '420 件新裝備');
  assert.equal(Object.keys(SIM_GEAR).length, 84, '84 個模擬玩家團體都有配裝');
  const bySlot = { hands: 0, feet: 0, accessory: 0 };
  for (const [id, def] of Object.entries(SECT_GEAR)) {
    assert.ok(SECT_ITEMS[id], `${id} 已併入 SECT_ITEMS`);
    assert.ok(def.type === 'armor' && def.armor && def.armor.ac > 0, `${id} 是有效防具`);
    assert.ok(def.name && def.desc && def.unit, `${id} 有名稱／說明／單位`);
    assert.ok(def.value > 0 && def.weight > 0, `${id} 有價值／重量`);
    bySlot[def.armor.slot]++;
  }
  assert.deepEqual(bySlot, { hands: 168, feet: 168, accessory: 84 }, '2 護手／2 靴／1 配飾 × 84 團');
  const newNames = Object.values(SECT_GEAR).map((d) => d.name);
  assert.equal(new Set(newNames).size, 420, '新裝備名字彼此不重複');
  const newIds = new Set(gearIds);
  const oldNames = new Set([...w.protos.values()].filter((p) => p.kind === 'item' && !newIds.has(p.id)).map((p) => p.name));
  for (const n of newNames) assert.ok(!oldNames.has(n), `新裝備 ${n} 不與既有物品撞名`);
  for (const s of SIM_SECTS.filter((x) => x.zone !== 'w-fanren-human')) {
    const g = SIM_GEAR[s.id];
    assert.ok(g, `${s.id} 有 SIM_GEAR`);
    assert.equal(g.hands.length, 2, `${s.id} 兩雙護手`);
    assert.equal(g.boots.length, 2, `${s.id} 兩雙靴子`);
    assert.ok(g.accessory, `${s.id} 有配飾`);
    for (const id of [...g.hands, ...g.boots, g.accessory]) assert.ok(SECT_GEAR[id], `${s.id} 的 ${id} 存在`);
  }
});

test('84 團 168 名模擬玩家都穿手套、靴子、配飾（同團甲乙不同），陣亡可從屍體撿到', async () => {
  const w = makeWorld();
  const sims = w.d.sim.all().filter((x) => x.room().zone !== 'w-fanren-human');
  assert.equal(sims.length, 168);
  for (const s of sims) {
    assert.ok(s.equip.body, `${s.name} 有身體防具`);
    assert.ok(s.equip.hands, `${s.name} 有手套`);
    assert.ok(s.equip.feet, `${s.name} 有靴子`);
    assert.ok(s.equip.accessory, `${s.name} 有配飾`);
  }
  for (const group of SIM_SECTS.filter((x) => x.zone !== 'w-fanren-human')) {
    const members = sims.filter((s) => s.sim.sect === group.id);
    assert.equal(members.length, 2, `${group.id} 兩名都在`);
    const g = SIM_GEAR[group.id];
    assert.equal(members[0].equip.hands.name, SECT_GEAR[g.hands[0]].name, `${group.id} 第一人拿甲護手`);
    assert.equal(members[1].equip.hands.name, SECT_GEAR[g.hands[1]].name, `${group.id} 第二人拿乙護手`);
    assert.equal(members[0].equip.feet.name, SECT_GEAR[g.boots[0]].name, `${group.id} 第一人穿甲靴`);
    assert.equal(members[1].equip.feet.name, SECT_GEAR[g.boots[1]].name, `${group.id} 第二人穿乙靴`);
    assert.equal(members[0].equip.accessory.name, SECT_GEAR[g.accessory].name, `${group.id} 第一人帶配飾`);
    assert.equal(members[1].equip.accessory.name, SECT_GEAR[g.accessory].name, `${group.id} 第二人帶配飾`);
  }
  // 殺死一名模擬玩家：新的手套、靴子、配飾都在屍體裡。
  const c = await newChar(w);
  const p = c.player;
  const victim = sims.find((s) => s.room().zone === 'capital');
  assert.ok(victim);
  goto(w, p, victim.room().id);
  const gearIds = [victim.equip.hands.protoId, victim.equip.feet.protoId, victim.equip.accessory.protoId];
  w.d.combat.startFight(p, victim, 'kill');
  w.d.combat.die(victim, p);
  const corpse = p.room().inv.find((o) => o.type === 'corpse' && o.name.startsWith(victim.name));
  assert.ok(corpse, '有屍體');
  const ids = corpse.inv.map((o) => o.protoId);
  for (const id of gearIds) assert.ok(ids.includes(id), `屍體有 ${SECT_GEAR[id].name}`);
});

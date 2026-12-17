import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar } from './helpers.js';
import { REALMS } from '../core/realms.js';
import { Player } from '../core/entity.js';

const BASE = { str: 20, int: 20, con: 20, dex: 20, luck: 20 };
const BONUS = [0, 0.2, 0.3, 0.5, 0.7, 0.9, 1.1, 1.3, 1.6];

async function prepare(w, realm = 0) {
  const c = await newChar(w);
  const p = c.player;
  p.realm = realm;
  p.attrs = { ...BASE };
  p.bonusHp = 0;
  p.bonusJing = 0;
  p.deviation = 0;
  p.buffs = {};
  p.skills.force = 100;
  p.enabled = {};
  p.enabledSet = {};
  p.maxNeili = 100;
  p.neili = 100;
  return { c, p };
}

test('境界加成：五維與氣血、精神、內力、食物、飲水依境界 +20%…+160%', async () => {
  const w = makeWorld();
  const { p } = await prepare(w, 0);
  const base = {
    hp: p.maxHp, jing: p.maxJing, neili: p.maxNeili,
    food: p.maxFood, water: p.maxWater,
  };
  assert.deepEqual(
    { hp: base.hp, jing: base.jing, neili: base.neili, food: base.food, water: base.water },
    { hp: 310, jing: 110, neili: 100, food: 300, water: 300 },
    '凡人基準：氣血 310、精神 110、內力 100、食物 300、飲水 300',
  );
  for (let i = 0; i < REALMS.length; i++) {
    p.realm = i;
    const f = 1 + BONUS[i];
    const label = REALMS[i].name;
    assert.equal(REALMS[i].attrBonus, BONUS[i], `${label} attrBonus`);
    // 五維
    for (const k of ['str', 'int', 'con', 'dex', 'luck']) {
      assert.equal(p.attr(k), Math.round(20 * f), `${label} ${k}`);
    }
    // 氣血、精神、內力、食物、飲水：全部依境界倍率提高
    assert.equal(p.maxHp, Math.round(base.hp * f), `${label} 氣血 ${base.hp} → ${p.maxHp}`);
    assert.equal(p.maxJing, Math.round(base.jing * f), `${label} 精神 ${base.jing} → ${p.maxJing}`);
    assert.equal(p.maxNeili, Math.round(base.neili * f), `${label} 內力 ${base.neili} → ${p.maxNeili}`);
    assert.equal(p.maxFood, Math.round(base.food * f), `${label} 食物 ${base.food} → ${p.maxFood}`);
    assert.equal(p.maxWater, Math.round(base.water * f), `${label} 飲水 ${base.water} → ${p.maxWater}`);
    assert.equal(p.maxNeiliBase, 100, `${label} 丹田基礎上限仍是 100`);
    assert.deepEqual(p.attrs, BASE, `${label} attrs 仍存基礎值`);
  }
});

test('突破境界：五維與五條氣血／精神／內力／食物／飲水立即提高並補滿；存讀檔不重複加成', async () => {
  const w = makeWorld();
  const { c, p } = await prepare(w, 0);
  p.exp = 1000;
  p.hp = p.maxHp;
  p.jing = p.maxJing;
  p.food = 10;
  p.water = 10;
  const before = { hp: p.maxHp, jing: p.maxJing, neili: p.maxNeili, food: p.maxFood, water: p.maxWater };
  const orig = w.rng.chance;
  w.rng.chance = () => true;
  const out = await c.cmd('breakthrough');
  w.rng.chance = orig;
  assert.equal(p.realm, 1, out);
  assert.match(out, /突破到了「練氣」境界/);
  for (const k of ['str', 'int', 'con', 'dex', 'luck']) assert.equal(p.attr(k), 24, k);
  assert.equal(p.maxHp, Math.round(before.hp * 1.2));
  assert.equal(p.maxJing, Math.round(before.jing * 1.2));
  assert.equal(p.maxNeili, Math.round(before.neili * 1.2));
  assert.equal(p.maxFood, Math.round(before.food * 1.2));
  assert.equal(p.maxWater, Math.round(before.water * 1.2));
  // 突破成功後氣血、精神、內力全滿，食物與飲水也補滿到新上限。
  assert.equal(p.hp, p.maxHp);
  assert.equal(p.jing, p.maxJing);
  assert.equal(p.neili, p.maxNeili);
  assert.equal(p.food, p.maxFood);
  assert.equal(p.water, p.maxWater);
  // 存檔：maxNeili 存基礎值（100），不是加成後的 120；讀檔只加一次。
  await w.d.login.save(p);
  const data = await w.storage.loadPlayer(p.id);
  assert.equal(data.maxNeili, 100, '存檔的 maxNeili 是基礎丹田上限');
  assert.deepEqual(data.attrs, BASE, '存檔 attrs 是基礎值');
  const back = Player.fromJSON(w, data);
  assert.equal(back.realm, 1);
  assert.equal(back.maxNeili, 120);
  assert.equal(back.maxNeiliBase, 100);
  assert.equal(back.maxHp, p.maxHp);
  assert.equal(back.maxJing, p.maxJing);
  assert.equal(back.maxFood, p.maxFood);
  assert.equal(back.maxWater, p.maxWater);
  const back2 = Player.fromJSON(w, JSON.parse(JSON.stringify(back.toJSON())));
  assert.equal(back2.maxNeili, 120, '再存再讀仍只加一次');
  assert.equal(back2.maxHp, p.maxHp);
  assert.equal(back2.maxFood, p.maxFood);
});

test('NPC 不套玩家的境界倍率（五維、內力、食物、飲水只依原本等級公式）', () => {
  const w = makeWorld();
  const npc = w.clone('village/wild-boar');
  const baseAttrs = { ...npc.attrs };
  const before = { attr: npc.attr('str'), neili: npc.maxNeili, food: npc.maxFood, water: npc.maxWater };
  for (const realm of [1, 3, 5]) {
    npc.realm = realm;
    assert.deepEqual(npc.attrs, baseAttrs, `realm ${realm} NPC attrs 不變`);
    assert.equal(npc.attr('str'), before.attr, `realm ${realm} NPC 五維不套玩家倍率`);
    assert.equal(npc.maxNeili, before.neili, `realm ${realm} NPC 內力不套玩家倍率`);
    assert.equal(npc.maxFood, before.food, `realm ${realm} NPC 食物不套玩家倍率`);
    assert.equal(npc.maxWater, before.water, `realm ${realm} NPC 飲水不套玩家倍率`);
  }
});

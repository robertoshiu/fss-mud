import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar } from './helpers.js';
import { REALMS } from '../core/realms.js';
import { Player } from '../core/entity.js';

// 境界表預期：id、attrBonus、basicBonus、mult、基礎 20 的有效屬性
const EXPECT = [
  ['mortal', 0, 0, 1.0, 20],
  ['lianqi', 0.2, 0.1, 1.1, 24],
  ['zhuji', 0.3, 0.15, 1.15, 26],
  ['jindan', 0.5, 0.25, 1.25, 30],
  ['yuanying', 0.7, 0.35, 1.35, 34],
  ['huashen', 0.9, 0.45, 1.45, 38],
  // 459 級重構：化神之上新增煉虛／合體／大乘三階（attrBonus 1.1／1.3／1.6）。
  ['lianxu', 1.1, 0.55, 1.55, 42],
  ['heti', 1.3, 0.65, 1.65, 46],
  ['daxing', 1.6, 0.8, 1.8, 52],
];

const BASE = { str: 20, int: 20, con: 20, dex: 20, luck: 20 };

// 給玩家一組固定的武功：四項基本功 100、特殊劍法 40、劍法已激發特殊功
function prepare(p, realm = 0) {
  p.realm = realm;
  p.attrs = { ...BASE };
  p.bonusHp = 0;
  p.bonusJing = 0;
  p.deviation = 0;
  p.buffs = {};
  p.exp = 60000;
  Object.assign(p.skills, { force: 100, unarmed: 100, sword: 100, dodge: 100, parry: 100, 'starlight-sword': 40 });
  p.enabled = { sword: 'starlight-sword' };
  p.enabledSet = { sword: ['starlight-sword'] };
}

test('境界表：attrBonus、basicBonus、mult 與有效屬性（基礎 20 → 20/24/26/30/34/38）', async () => {
  assert.equal(REALMS.length, EXPECT.length);
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.attrs = { ...BASE };
  EXPECT.forEach(([id, attrBonus, basicBonus, mult], i) => {
    const r = REALMS[i];
    assert.equal(r.id, id);
    assert.equal(r.attrBonus, attrBonus, `${id} attrBonus`);
    assert.equal(r.basicBonus, basicBonus, `${id} basicBonus`);
    assert.equal(r.mult, mult, `${id} mult`);
  });
  EXPECT.forEach(([id, , , , eff], i) => {
    p.realm = i;
    assert.equal(p.attr('str'), eff, `${id} 有效膂力`);
    assert.equal(p.attr('int'), eff, `${id} 有效悟性`);
    assert.equal(p.attr('con'), eff, `${id} 有效根骨`);
    assert.equal(p.attr('dex'), eff, `${id} 有效身法`);
    assert.equal(p.attr('luck'), eff, `${id} 有效福緣`);
    assert.deepEqual(p.effAttrs(), { str: eff, int: eff, con: eff, dex: eff, luck: eff });
    assert.deepEqual(p.attrs, BASE, `${id}：attrs 仍存基礎值，不寫入加成`);
  });
});

test('境界提升：氣血、精神、基本功夫、等級與技能上限同步提高，特殊功不乘基本加成', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const S = w.d.skills;
  const base = 100;
  const special = 40;
  let mortal = null;
  p.maxNeili = 100;
  for (const [i, [id, , b]] of EXPECT.entries()) {
    prepare(p, i);
    const E = Math.floor((base * (1 + b)) / 2);
    const con = p.attr('con');
    const int = p.attr('int');
    const str = p.attr('str');
    const factor = 1 + REALMS[i].attrBonus;
    assert.equal(con, EXPECT[i][4], id);
    // 氣血：以基礎根骨＋基礎內功（不含境界加成）算凡人基準，再乘境界倍率（+20/30/50/70/90%）。
    const forceBase = w.d.skills.baseEff(p, 'force');
    const hp = Math.round((60 + p.attrs.con * 5 + forceBase * 3 + p.bonusHp + (w.d.items.bonus(p, 'hp') || 0)) * factor);
    assert.equal(p.maxHp, hp, `${id} maxHp 公式`);
    assert.equal(p.maxJing, Math.round((50 + p.attrs.int * 3 + p.bonusJing) * factor), `${id} maxJing 公式`);
    assert.equal(p.maxFood, Math.round(((p.attrs.str + 10) * 10) * factor), `${id} maxFood 公式`);
    assert.equal(p.maxWater, Math.round(((p.attrs.str + 10) * 10) * factor), `${id} maxWater 公式`);
    assert.equal(p.maxNeili, Math.round(p.maxNeiliBase * factor), `${id} maxNeili 公式`);
    // 基本功有效等級 = floor(基本 × (1 + basicBonus) / 2)；沒有特殊功的類別就是這個值
    for (const cat of ['force', 'unarmed', 'dodge', 'parry']) assert.equal(S.eff(p, cat), E, `${id} ${cat} 有效等級`);
    assert.equal(S.basicEff(p, 'sword'), E, `${id} 基本功的有效部分（供戰鬥防禦等共用）`);
    // 特殊功直接加上，不因基本加成被乘
    assert.equal(S.eff(p, 'sword'), E + special, `${id} 劍法有效等級`);
    if (id === 'jindan') {
      assert.equal(S.eff(p, 'sword'), 102);
      assert.notEqual(S.eff(p, 'sword'), E + Math.floor(special * (1 + b)), '特殊功不該被 basicBonus 放大');
    }
    // 等級（power）：四項主要武功有效等級平均 ÷ 1.5 + 5
    assert.equal(S.power(p), Math.round(E / 1.5) + 5, `${id} power`);
    // 技能上限：∛(exp×10 + 1000) × 有效悟性倍率 × 新境界倍率
    const cap = Math.floor(Math.cbrt(p.exp * 10 + 1000) * (1 + (int - 20) * 0.01) * REALMS[i].mult);
    assert.equal(S.cap(p), cap, `${id} cap 公式`);
    if (i === 0) mortal = { hp: p.maxHp, jing: p.maxJing, E, power: S.power(p), cap };
    else {
      assert.ok(p.maxHp > mortal.hp, `${id} 氣血應高於凡人`);
      assert.ok(p.maxJing > mortal.jing, `${id} 精神應高於凡人`);
      assert.ok(E > mortal.E, `${id} 基本功夫有效等級應高於凡人`);
      assert.ok(S.power(p) > mortal.power, `${id} 等級應高於凡人`);
      assert.ok(S.cap(p) > mortal.cap, `${id} 技能上限應高於凡人`);
    }
  }
});

test('NPC 的屬性與有效武功不因境界被加成', () => {
  const w = makeWorld();
  const S = w.d.skills;
  const npc = w.clone('village/wild-boar');
  const base = { ...npc.attrs };
  const realm = npc.realm;
  const beforeAttr = npc.attr('str');
  const beforeEff = S.eff(npc, 'dodge');
  npc.realm = 5;
  assert.deepEqual(npc.attrs, base, 'NPC attrs 不變');
  assert.equal(npc.attr('str'), base.str, 'NPC attr 回基礎值');
  assert.equal(npc.attr('con'), base.con);
  assert.equal(npc.attr('int'), base.int);
  assert.deepEqual(npc.effAttrs(), { str: base.str, int: base.int, con: base.con, dex: base.dex, luck: base.luck });
  assert.equal(S.eff(npc, 'dodge'), beforeEff, 'NPC 有效武功仍只看 level');
  assert.equal(S.basicEff(npc, 'dodge'), Math.round(npc.level * 0.75), 'NPC 基本功的有效部分仍只看 level');
  assert.equal(S.eff(npc, 'dodge'), Math.round(npc.level * 0.75));
  npc.realm = realm;
  assert.equal(npc.attr('str'), beforeAttr);
});

test('突破境界：有效屬性、氣血與基本功夫立即提升，attrs 基礎值不變，存讀檔不重複疊加', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  prepare(p, 0);
  p.exp = 1000;
  p.maxNeili = 100;
  p.neili = 100;
  p.hp = p.maxHp;
  p.jing = p.maxJing;
  const base = { ...p.attrs };
  const hp0 = p.maxHp;
  const jing0 = p.maxJing;
  const neili0 = p.maxNeili;
  const eff0 = w.d.skills.eff(p, 'sword');
  const power0 = w.d.skills.power(p);
  const cap0 = w.d.skills.cap(p);
  const orig = w.rng.chance;
  w.rng.chance = () => true;
  const t = await c.cmd('breakthrough');
  w.rng.chance = orig;
  assert.equal(p.realm, 1, t);
  assert.match(t, /突破到了「練氣」境界/);
  // 基礎值保留；有效值依新境界即時計算
  assert.deepEqual(p.attrs, base, 'attrs 仍存基礎值');
  assert.equal(p.attr('str'), 24);
  assert.equal(p.attr('int'), 24);
  assert.equal(p.attr('con'), 24);
  assert.equal(p.attr('dex'), 24);
  assert.equal(p.attr('luck'), 24);
  // 氣血、精神、基本功夫、等級、上限全部立即提升
  assert.ok(p.maxHp > hp0, `氣血 ${hp0} → ${p.maxHp}`);
  assert.equal(p.maxHp, Math.round((60 + 20 * 5 + w.d.skills.baseEff(p, 'force') * 3 + p.bonusHp + (w.d.items.bonus(p, 'hp') || 0)) * 1.2));
  assert.ok(p.maxJing > jing0, `精神 ${jing0} → ${p.maxJing}`);
  assert.ok(p.maxNeili > neili0, `內力 ${neili0} → ${p.maxNeili}`);
  assert.equal(p.maxNeiliBase, 100, '內力基礎上限不變（100）');
  assert.equal(p.maxNeili, 120, '練氣境界內力上限 +20%');
  assert.equal(p.maxJing, Math.round(110 * 1.2));
  assert.equal(p.maxFood, 360);
  assert.equal(p.maxWater, 360);
  assert.equal(w.d.skills.eff(p, 'sword'), 95, '基本劍法 100 → floor(100×1.1/2) = 55，再加特殊劍法 40');
  assert.ok(w.d.skills.eff(p, 'sword') > eff0);
  assert.ok(w.d.skills.power(p) > power0);
  assert.ok(w.d.skills.cap(p) > cap0);
  // 突破成功後氣血、精神、內力全滿
  assert.equal(p.hp, p.maxHp);
  assert.equal(p.jing, p.maxJing);
  assert.equal(p.neili, p.maxNeili);
  // 存檔：attrs 仍是基礎值；讀檔後加成只算一次
  await w.d.login.save(p);
  const data = await w.storage.loadPlayer(p.id);
  assert.deepEqual(data.attrs, base, '存檔裡的 attrs 是基礎值');
  const back = Player.fromJSON(w, data);
  assert.equal(back.realm, 1);
  assert.deepEqual(back.attrs, base, '讀檔後 attrs 仍是基礎值');
  assert.equal(back.attr('str'), 24, '讀檔後有效屬性只加成一次');
  assert.equal(back.maxHp, p.maxHp);
  assert.equal(back.maxJing, p.maxJing);
  assert.equal(back.maxNeiliBase, 100);
  assert.equal(back.maxNeili, 120);
  assert.equal(back.maxFood, 360);
  assert.equal(back.maxWater, 360);
  assert.equal(w.d.skills.eff(back, 'sword'), 95);
  assert.equal(w.d.skills.cap(back), w.d.skills.cap(p));
  // 再存再讀也不會把加成疊進基礎值
  const back2 = Player.fromJSON(w, JSON.parse(JSON.stringify(back.toJSON())));
  assert.deepEqual(back2.attrs, base);
  assert.equal(back2.attr('str'), 24);
  assert.equal(back2.maxHp, p.maxHp);
});

test('突破成功率吃有效根骨與福緣：練氣境界的加成讓成功率提高', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.attrs = { ...BASE };
  p.exp = 1000;
  p.maxNeili = 100;
  p.hp = p.maxHp;
  const seen = [];
  const orig = w.rng.chance;
  w.rng.chance = (x) => { seen.push(x); return false; };
  await c.cmd('breakthrough');
  // 凡人：0.6 + (20 + 20 - 40)/100 - 0 = 0.60
  assert.ok(Math.abs(seen[0] - 0.6) < 1e-9, `凡人突破率 ${seen[0]}`);
  // 練氣：有效根骨、福緣 24 → 0.6 + (48 - 40)/100 - 0.05 = 0.63
  p.realm = 1;
  p.deviation = 0;
  p.exp = 10000;
  p.maxNeili = 300;
  p.neili = 300;
  p.hp = p.maxHp;
  w.clone('common/zhuji-pill').moveTo(p);
  w.rng.chance = (x) => { seen.push(x); return false; };
  await c.cmd('breakthrough');
  w.rng.chance = orig;
  assert.ok(Math.abs(seen[1] - 0.63) < 1e-9, `練氣突破率 ${seen[1]}`);
  assert.equal(p.realm, 1, '失敗不應提升境界');
});

test('突破失敗：境界與屬性不變，走火入魔', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.attrs = { ...BASE };
  p.exp = 1000;
  p.maxNeili = 100;
  p.neili = 100;
  p.hp = p.maxHp;
  const base = { ...p.attrs };
  const orig = w.rng.chance;
  w.rng.chance = () => false;
  const t = await c.cmd('breakthrough');
  w.rng.chance = orig;
  assert.equal(p.realm, 0);
  assert.deepEqual(p.attrs, base);
  assert.equal(p.attr('str'), 20);
  assert.equal(p.attr('con'), 20);
  assert.equal(p.deviation, 600);
  assert.equal(p.neili, 0);
  assert.match(t, /走火入魔/);
});

test('score 顯示有效屬性與境界加成說明', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.attrs = { ...BASE };
  p.realm = 3;
  let t = await c.cmd('score');
  assert.match(t, /膂力：30/);
  assert.match(t, /悟性：30/);
  assert.match(t, /根骨：30/);
  assert.match(t, /身法：30/);
  assert.match(t, /境界加成：所有屬性 \+50%、基本功夫 \+25%/);
  p.realm = 0;
  t = await c.cmd('score');
  assert.match(t, /膂力：20/);
  assert.match(t, /境界加成：無（尚未突破/);
});

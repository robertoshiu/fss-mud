// v104：主等級成長（氣血每級 +8、精神每級 +3、五維每 25 級 +1／福緣每 50 級 +1）與跳級／升等同步補足氣血、精神、內力。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, makeClient } from './helpers.js';
import { strip } from '../core/text.js';

const BASE = { str: 20, int: 20, con: 20, dex: 20, luck: 20 };

function prepare(p) {
  p.attrs = { ...BASE };
  p.bonusHp = 0;
  p.bonusJing = 0;
  p.deviation = 0;
  p.buffs = {};
  p.realm = 0;
  p.skills.force = 100;
  p.enabled = {};
  p.enabledSet = {};
}

test('主等級成長：maxHp 每級 +8、maxJing 每級 +3（再乘境界倍率）；level=null 舊公式不變', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'lvhp', '等級成長');
  const p = c.player;
  prepare(p);
  p.maxNeili = 100;
  p.neili = 100;

  // p.level === null：舊公式完全不變（凡人基準 310／110）
  assert.equal(p.maxHp, 310);
  assert.equal(p.maxJing, 110);

  // L26：等級底數 (26-1)*8 = 200、(26-1)*3 = 75
  p.level = 26;
  assert.equal(p.maxHp, 310 + 25 * 8);
  assert.equal(p.maxJing, 110 + 25 * 3);

  // 境界倍率（築基 +30%）乘在含等級底數的凡人基準之後
  p.realm = 2;
  assert.equal(p.maxHp, Math.round((60 + 20 * 5 + 50 * 3 + 25 * 8) * 1.3));
  assert.equal(p.maxJing, Math.round((50 + 20 * 3 + 25 * 3) * 1.3));
});

test('attr(k)：膂力／悟性／根骨／身法每 25 級 +1、福緣每 50 級 +1；attrs 基礎值不被改寫', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'lvattr', '五維成長');
  const p = c.player;
  prepare(p);

  assert.equal(p.attr('str'), 20, '未啟用主等級（level=null）維持基礎值');
  p.level = 25;
  assert.equal(p.attr('str'), 20, 'L25：floor((25-1)/25)=0');
  p.level = 26;
  assert.equal(p.attr('str'), 21, 'L26：floor(25/25)=1');
  assert.equal(p.attr('int'), 21);
  assert.equal(p.attr('con'), 21);
  assert.equal(p.attr('dex'), 21);
  assert.equal(p.attr('luck'), 20, '福緣需 50 級才 +1');
  p.level = 51;
  assert.equal(p.attr('str'), 22, 'L51：floor(50/25)=2');
  assert.equal(p.attr('int'), 22);
  assert.equal(p.attr('con'), 22);
  assert.equal(p.attr('dex'), 22);
  assert.equal(p.attr('luck'), 21, 'L51：floor(50/50)=1');
  p.realm = 1;
  assert.equal(p.attr('str'), Math.round(22 * 1.2), '含等級成長後再乘境界加成');
  assert.deepEqual(p.attrs, BASE, 'attrs 永遠是基礎值');
});

test('setLevel／syncVitalsToLevel：丹田基礎上限保底 level*10，氣血／精神／內力補上新增差額', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'lvsync', '升等同步');
  const p = c.player;
  const L = w.d.leveling;
  prepare(p);
  p.maxNeiliBase = 0;
  p.neili = 0;
  const hpBefore = p.maxHp;
  const jingBefore = p.maxJing;
  p.hp = Math.floor(hpBefore / 2);
  p.jing = Math.floor(jingBefore / 2);

  assert.equal(L.setLevel(p, 26), 26);
  assert.equal(p.maxHp, hpBefore + 25 * 8);
  assert.equal(p.maxJing, jingBefore + 25 * 3);
  assert.equal(p.hp, Math.floor(hpBefore / 2) + 25 * 8, '氣血補上升級新增的上限差額');
  assert.equal(p.jing, Math.floor(jingBefore / 2) + 25 * 3, '精神補上升級新增的上限差額');
  assert.equal(p.maxNeiliBase, 260, '丹田基礎上限保底 level*10');
  assert.equal(p.maxNeili, 260);
  assert.equal(p.neili, 260, '內力補到新上限');

  // 已打坐拓寬的高丹田不會被壓低，內力也不被重置
  p.maxNeiliBase = 5000;
  p.neili = 4000;
  const hpMid = p.hp;
  L.setLevel(p, 51);
  assert.equal(p.maxNeiliBase, 5000);
  assert.equal(p.neili, 4000);
  assert.equal(p.maxHp, 710);
  assert.equal(p.hp, hpMid + 200, 'L26→L51 再補 200 氣血');
});

test('onEnemyDefeated 跳級：氣血／精神／內力上限隨新等級成長並補足差額', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'lvjump', '跳級同步');
  const p = c.player;
  const L = w.d.leveling;
  L.ensure(p);
  p.level = 100;
  L.syncVitalsToLevel(p, p.level);
  p.hp = p.maxHp;
  p.jing = p.maxJing;
  p.neili = p.maxNeili;
  const before = { hp: p.maxHp, jing: p.maxJing, neili: p.maxNeili, base: p.maxNeiliBase };

  const r = L.onEnemyDefeated(p, { name: '強敵', protoId: 'lvfenemy', level: 120 }, 1);
  assert.equal(r.leaped, true);
  assert.equal(p.level, 106);
  assert.ok(p.maxHp > before.hp, `maxHp 應隨等級成長（${before.hp} → ${p.maxHp}）`);
  assert.ok(p.maxJing > before.jing, `maxJing 應隨等級成長（${before.jing} → ${p.maxJing}）`);
  assert.equal(p.hp, p.maxHp, '氣血補滿到新上限');
  assert.equal(p.jing, p.maxJing, '精神補滿到新上限');
  assert.equal(p.maxNeiliBase, 1060, '丹田基礎上限保底 level*10');
  assert.equal(p.neili, p.maxNeili, '內力補滿到新上限');
});

test('登入補齊：主等級已啟用的舊存檔登入後氣血／精神／內力與丹田基礎同步補足', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'lvlogin', '登入補齊');
  await c.cmd('quit');
  const data = await w.storage.loadPlayer('lvlogin');
  data.level = 100;
  data.maxNeili = 0; // 舊制未打坐的丹田基礎值
  data.hp = 1;
  data.jing = 1;
  data.neili = 0;
  await w.storage.savePlayer('lvlogin', data);

  const c2 = makeClient(w);
  await c2.cmd('lvlogin');
  await c2.cmd('abcde');
  const p2 = c2.player;
  assert.equal(p2.level, 100);
  assert.equal(p2.maxNeiliBase, 1000);
  assert.equal(p2.hp, p2.maxHp);
  assert.equal(p2.jing, p2.maxJing);
  assert.equal(p2.neili, p2.maxNeili);
});

test('score 顯示福緣，且福緣納入五維成長', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'lvscore', '福緣顯示');
  const p = c.player;
  p.attrs = { ...BASE };
  p.realm = 0;
  p.level = 51;
  const out = strip(await c.cmd('score'));
  assert.match(out, /福緣：21/);
  assert.match(out, /膂力：22/);
  assert.match(out, /根骨：22/);
  assert.match(out, /身法：22/);
});

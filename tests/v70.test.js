// v70：MH 改裝（refit／改裝／tuneup）與法提瑪同步共鳴（resonance／共鳴／sync burst）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto, makeClient } from './helpers.js';
import MODELS from '../core/content/mecha.js';
import {
  REFIT_COSTS, REFIT_MAX, SWORD_MODES, RESONANCE, RESONANCE_PROFILES,
} from '../core/daemons/mecha.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

function give(w, p, id, n = 1) {
  for (let i = 0; i < n; i++) w.clone(id).moveTo(p);
}

// 在機庫建立角色、給 MH，並把法提瑪帶到身邊；預設尚未 board。
async function setup(w, id, name, { template = 'iris', affinity = 40, model = 'lancer', gold = 100000 } = {}) {
  const c = await newChar(w, id, name);
  const p = c.player;
  p.mhOwned = [model];
  p.gold = gold;
  goto(w, p, 'capital/hangar');
  p.fatima = { template, name: `${name}的法提瑪`, affinity, level: 1, energy: 100, code: `T70-${id}` };
  w.d.fatima.spawn(p);
  return { c, p };
}

function setRandom(w, value = 0.5) {
  const old = w.rng.random;
  w.rng.random = () => value;
  return () => { w.rng.random = old; };
}

test('refit 拒絕條件：非機庫、未搭機、材料不足、未知部位都不扣錢', async () => {
  const w = makeWorld({ seed: 701 });
  const { c, p } = await setup(w, 'refitdeny', '改裝測');
  p.gold = 5000;

  // 未搭機（即使人在機庫、擁有 MH）
  let out = strip(await c.cmd('refit engine'));
  assert.match(out, /board|先搭上|駕駛艙/);
  assert.equal(p.mhTune.lancer, undefined);
  assert.equal(p.gold, 5000);

  await c.cmd('board');
  // 非機庫
  goto(w, p, 'capital/plaza');
  out = strip(await c.cmd('refit engine'));
  assert.match(out, /機庫/);
  assert.equal(p.gold, 5000);
  assert.equal(p.mech.power, MODELS.lancer.power);

  goto(w, p, 'capital/hangar');
  // 材料／星團幣不足（引擎 L1 要 1000 金＋2 碎晶；只有 1 碎晶）
  give(w, p, 'common/comet-crystal', 1);
  out = strip(await c.cmd('refit engine'));
  assert.match(out, /還缺|需要/);
  assert.match(out, /彗星碎晶/);
  assert.equal(p.gold, 5000);
  assert.equal(p.inv.filter((o) => o.protoId === 'common/comet-crystal').length, 1, '失敗不扣材料');

  // 未知部位
  give(w, p, 'common/comet-crystal', 1);
  p.gold = 5000;
  out = strip(await c.cmd('refit 翅膀'));
  assert.match(out, /不認識|可用/);
  assert.equal(p.gold, 5000);

  // 不加部位顯示現況與費用
  out = strip(await c.cmd('refit'));
  assert.match(out, /MH 改裝/);
  assert.match(out, /引擎 Lv0\/3/);
  assert.match(out, /裝甲 Lv0\/3/);
  assert.match(out, /光劍 Lv0\/3/);
});

test('refit engine：三階提升火力、扣星團幣與彗星碎晶／核晶，超過上限拒絕', async () => {
  const w = makeWorld({ seed: 702 });
  const { c, p } = await setup(w, 'refiteng', '引擎測');
  await c.cmd('board');
  give(w, p, 'common/comet-crystal', 12);
  give(w, p, 'common/comet-core', 3);
  p.gold = 100000;
  const base = p.mech.power;
  assert.equal(base, MODELS.lancer.power);

  let out = strip(await c.cmd('refit engine'));
  assert.match(out, /改裝成功：引擎 Lv1\/3/);
  assert.equal(p.mhTune.lancer.engine, 1);
  assert.equal(p.mech.power, 59);
  assert.equal(p.gold, 100000 - REFIT_COSTS[0].gold);
  assert.equal(p.inv.filter((o) => o.protoId === 'common/comet-crystal').length, 10);

  out = strip(await c.cmd('refit 引擎'));
  assert.match(out, /引擎 Lv2\/3/);
  assert.equal(p.mhTune.lancer.engine, 2);
  assert.equal(p.mech.power, 64);
  assert.equal(p.gold, 100000 - REFIT_COSTS[0].gold - REFIT_COSTS[1].gold);
  assert.equal(p.inv.filter((o) => o.protoId === 'common/comet-crystal').length, 6);
  assert.equal(p.inv.filter((o) => o.protoId === 'common/comet-core').length, 2);

  out = strip(await c.cmd('refit 引擎'));
  assert.match(out, /引擎 Lv3\/3/);
  assert.equal(p.mhTune.lancer.engine, 3);
  assert.equal(p.mech.power, 68);
  assert.ok(p.mech.power > base);
  assert.equal(p.gold, 100000 - REFIT_COSTS.reduce((s, x) => s + x.gold, 0));
  assert.equal(p.inv.filter((o) => o.protoId === 'common/comet-crystal').length, 0);
  assert.equal(p.inv.filter((o) => o.protoId === 'common/comet-core').length, 0);

  const goldBefore = p.gold;
  out = strip(await c.cmd('refit engine'));
  assert.match(out, /上限/);
  assert.equal(p.mhTune.lancer.engine, 3);
  assert.equal(p.gold, goldBefore);
  assert.equal(REFIT_MAX, 3);
});

test('refit armor 與 refit sword：提升裝甲／耐久，光劍依階變雷射劍並增傷', async () => {
  const w = makeWorld({ seed: 703 });
  const { c, p } = await setup(w, 'refitarmor', '裝甲測');
  await c.cmd('board');
  give(w, p, 'common/comet-crystal', 14);
  give(w, p, 'common/comet-core', 3);
  p.gold = 100000;

  let out = strip(await c.cmd('refit armor'));
  assert.match(out, /裝甲 Lv1\/3/);
  assert.match(out, /裝甲 12 → 13/);
  assert.equal(p.mhTune.lancer.armor, 1);
  assert.equal(p.mech.armor, 13);
  assert.equal(p.mech.maxHp, 1210);
  assert.equal(p.mech.hp, 1210);

  out = strip(await c.cmd('refit 裝甲'));
  assert.match(out, /裝甲 Lv2\/3/);
  assert.equal(p.mhTune.lancer.armor, 2);
  assert.equal(p.mech.armor, 15);
  assert.equal(p.mech.maxHp, 1320);
  assert.equal(p.mech.hp, 1320);

  out = strip(await c.cmd('refit sword'));
  assert.match(out, /光劍 Lv1\/3/);
  assert.match(out, /實劍 → 雷射劍/);
  assert.equal(p.mhTune.lancer.sword, 1);
  assert.equal(p.mech.swordMode, '雷射劍');
  assert.equal(p.mech.sword, 1);
  assert.equal(p.mech.swordBonus, 0.10);

  out = strip(await c.cmd('refit 光劍'));
  assert.match(out, /光劍 Lv2\/3/);
  assert.equal(p.mech.swordMode, '高周波雷射劍');
  assert.equal(p.mech.swordBonus, 0.20);
  assert.deepEqual(SWORD_MODES, ['實劍', '雷射劍', '高周波雷射劍', '雙重聖劍']);

  // 光劍增傷：用第二個角色當靶，固定亂數比較光劍 Lv0 與 Lv2 的實際傷害。
  const w2 = makeWorld({ seed: 704 });
  const { c: c1, p: a } = await setup(w2, 'swordatk', '劍攻測');
  const { c: c2, p: t } = await setup(w2, 'swordtgt', '劍靶測');
  for (const x of [a, t]) { goto(w2, x, 'capital/hangar'); await (x === a ? c1 : c2).cmd('board'); }
  w2.d.fatima.spawn(a); w2.d.fatima.spawn(t);
  setRandom(w2, 0.5);
  w2.d.combat.startFight(a, t, 'fight');
  const plain = w2.d.mecha.attack(a, t, { mult: 1 });
  t.mech.hp = t.mech.maxHp;
  w2.d.combat.stopFight(a, t);
  give(w2, a, 'common/comet-crystal', 8);
  give(w2, a, 'common/comet-core', 1);
  await c1.cmd('refit sword');
  await c1.cmd('refit sword');
  w2.d.combat.startFight(a, t, 'fight');
  const laser = w2.d.mecha.attack(a, t, { mult: 1 });
  assert.equal(a.mech.swordBonus, 0.2);
  assert.ok(laser.dmg > plain.dmg, `光劍 Lv2 傷害應高於實劍（${plain.dmg} → ${laser.dmg}）`);
});

test('改裝重新 board 仍生效，且存檔登出登入後 mhTune／火力／光劍保留', async () => {
  const w = makeWorld({ seed: 705 });
  const { c, p } = await setup(w, 'refitsave', '改裝存');
  await c.cmd('board');
  give(w, p, 'common/comet-crystal', 10);
  give(w, p, 'common/comet-core', 2);
  p.gold = 100000;
  await c.cmd('refit engine');
  await c.cmd('refit sword');
  assert.equal(p.mhTune.lancer.engine, 1);
  assert.equal(p.mhTune.lancer.sword, 1);

  await c.cmd('disembark');
  assert.equal(p.mech, null);
  await c.cmd('board');
  assert.equal(p.mech.power, 59, '重新 board 仍套用引擎改裝');
  assert.equal(p.mech.swordMode, '雷射劍');
  assert.equal(p.mech.swordBonus, 0.10);

  await c.cmd('quit');
  assert.equal(w.players.size, 0);
  const c2 = makeClient(w);
  await c2.cmd('refitsave');
  await c2.cmd('abcde');
  const q = c2.player;
  assert.ok(q, '重新登入成功');
  assert.deepEqual(q.mhTune.lancer, { engine: 1, armor: 0, sword: 1 });
  goto(w, q, 'capital/hangar');
  if (!w.d.fatima.present(q)) w.d.fatima.spawn(q);
  await c2.cmd('board');
  assert.equal(q.mech.power, 59);
  assert.equal(q.mech.swordMode, '雷射劍');
  assert.equal(q.mech.swordBonus, 0.10);
});

test('resonance 拒絕：不在 MH、無／不在身邊的法提瑪、同步率不足、能量不足', async () => {
  const w = makeWorld({ seed: 706 });
  const { c, p } = await setup(w, 'resdeny', '共鳴拒');

  // 不在 MH
  let out = strip(await c.cmd('resonance'));
  assert.match(out, /MH|board|駕駛艙/);
  assert.equal(p.fatima.energy, 100);

  await c.cmd('board');
  // 低同步率（affinity -80 → sync 0.6 < 0.9）
  p.fatima.affinity = -80;
  out = strip(await c.cmd('resonance'));
  assert.match(out, /同步率|門檻/);
  assert.equal(p.fatima.energy, 100);
  assert.equal(p._resonanceArmed, undefined);

  // 回到 1.2 同步；能量不足
  p.fatima.affinity = 40;
  p.fatima.energy = RESONANCE.cost - 1;
  out = strip(await c.cmd('resonance'));
  assert.match(out, /能量不足/);
  assert.equal(p.fatima.energy, RESONANCE.cost - 1);
  assert.equal(p._resonanceArmed, undefined);

  // 沒有法提瑪
  p.fatima.energy = 100;
  p.fatima = null;
  w.d.fatima.despawn(p);
  out = strip(await c.cmd('resonance'));
  assert.match(out, /沒有法提瑪/);
  assert.equal(p._resonanceArmed, undefined);

  // 有法提瑪但不在身邊（移動到沒有她的房間）
  p.fatima = { template: 'iris', name: '依絲特', affinity: 40, level: 1, energy: 100, code: 'T70-X' };
  goto(w, p, 'capital/plaza');
  w.d.fatima.spawn(p);
  // 把法提瑪留到別的房間；角色仍在 MH 上
  p.fatimaNpc.moveTo(w.room('capital/hangar'));
  assert.equal(w.d.fatima.present(p), false);
  out = strip(await c.cmd('resonance'));
  assert.match(out, /不在身邊/);
  assert.equal(p.fatima.energy, 100);

  // 狀態查詢不會消耗能量
  out = strip(await c.cmd('resonance status'));
  assert.match(out, /Fatima Sync Burst/);
  assert.match(out, /同步率/);
  assert.equal(p.fatima.energy, 100);
});

test('resonance 攻擊共鳴：達標消耗 30 能量、下一擊必中且倍率增傷、每場一次與冷卻', async () => {
  const w = makeWorld({ seed: 707 });
  const { c: c1, p } = await setup(w, 'resoattack', '共鳴攻', { template: 'iris', affinity: 40 });
  const { c: c2, p: q } = await setup(w, 'resotarget', '共鳴靶', { template: 'flora', affinity: 40 });
  await c1.cmd('board');
  await c2.cmd('board');
  const restore = setRandom(w, 0.5);

  w.d.combat.startFight(p, q, 'fight');
  const base = w.d.mecha.attack(p, q, { mult: 1 });
  assert.equal(base.result, 'hit');
  q.mech.hp = q.mech.maxHp;

  let out = strip(await c1.cmd('resonance'));
  assert.match(out, /攻擊共鳴已就緒/);
  assert.equal(p.fatima.energy, 70);
  assert.equal(p._resonanceArmed.mode, 'offense');
  assert.equal(p._resonanceArmed.label, RESONANCE_PROFILES.iris.label);
  assert.ok(p.fatima.resonanceCd >= w.pulses + RESONANCE.cooldown);
  const burst = w.d.mecha.attack(p, q, { mult: 1 });
  assert.equal(burst.resonance, true);
  assert.equal(burst.result, 'hit');
  assert.ok(burst.dmg > base.dmg, `共鳴傷害 ${burst.dmg} 應大於普通 ${base.dmg}`);
  assert.equal(q.mech.hp, q.mech.maxHp - burst.dmg);
  assert.equal(p._resonanceArmed, null);
  assert.equal(p._resonanceUsedKey, w.d.mecha.battleKey(p));

  // 冷卻中不能再蓄
  out = strip(await c1.cmd('resonance'));
  assert.match(out, /冷卻/);
  assert.equal(p.fatima.energy, 70);

  // 冷卻過後，同一場戰鬥仍只能用一次
  w.pulses = p.fatima.resonanceCd + 1;
  out = strip(await c1.cmd('resonance'));
  assert.match(out, /本場戰鬥.*已|已.*使用/);
  assert.equal(p.fatima.energy, 70);
  assert.equal(p._resonanceArmed, null);

  // 新的一場戰鬥（同一對手）重置每場限制
  w.d.combat.stopFight(p, q);
  w.d.combat.startFight(p, q, 'fight');
  out = strip(await c1.cmd('resonance'));
  assert.match(out, /攻擊共鳴已就緒/);
  assert.equal(p.fatima.energy, 40);
  restore();
});

test('resonance guard：代償防禦只擋致命傷、回復氣血並消耗共鳴；性格影響回復量', async () => {
  const w = makeWorld({ seed: 708 });
  const { c: c1, p } = await setup(w, 'resoguard', '共鳴盾', { template: 'iris', affinity: 40 });
  const { c: c2, p: q } = await setup(w, 'resoflower', '共鳴花', { template: 'flora', affinity: 40 });
  await c1.cmd('board');
  await c2.cmd('board');
  const restore = setRandom(w, 0.5);
  w.d.combat.startFight(p, q, 'fight');
  q.hp = Math.round(q.maxHp * 0.5);
  const half = q.hp;

  let out = strip(await c2.cmd('resonance guard'));
  assert.match(out, /代償防禦已就緒/);
  assert.equal(q.fatima.energy, 70);
  assert.equal(q._resonanceArmed.mode, 'guard');

  // 非致命攻擊：不消耗代償防禦
  const low = w.d.mecha.attack(p, q, { mult: 1 });
  assert.equal(low.result, 'hit');
  assert.ok(q.mech.hp > 0);
  assert.equal(q._resonanceArmed?.mode, 'guard', '非致命傷不消耗防禦共鳴');

  // 致命一擊：座機剩 1 耐久，回復 28%（flora）氣血，共鳴消耗。
  const lethal = w.d.mecha.attack(p, q, { mult: 100, noDefense: true });
  assert.equal(lethal.result, 'guard');
  assert.equal(lethal.resonance, true);
  assert.equal(q.mech.hp, 1);
  assert.equal(q.mech !== null, true);
  const expectHeal = Math.min(q.maxHp - half, Math.round(q.maxHp * RESONANCE_PROFILES.flora.guardHeal));
  assert.equal(lethal.healed, expectHeal);
  assert.equal(q.hp, half + expectHeal);
  assert.ok(q.hp > half && q.hp <= q.maxHp);
  assert.equal(q._resonanceArmed, null);
  assert.equal(q.fatima.energy, 70);
  assert.ok(q.fatima.resonanceCd > w.pulses);
  assert.ok(RESONANCE_PROFILES.flora.guardHeal > RESONANCE_PROFILES.sylvia.guardHeal, '溫柔型代償回復高於嚴厲型');
  assert.ok(RESONANCE_PROFILES.sylvia.offense > RESONANCE_PROFILES.flora.offense, '嚴厲型攻擊倍率高於溫柔型');

  // 同一場戰鬥不能再蓄
  out = strip(await c2.cmd('resonance guard'));
  assert.match(out, /冷卻|本場戰鬥.*已|已.*使用/);
  restore();
});

test('共鳴能量與冷卻、改裝等級可跨登出登入保存；sync burst 別名可用', async () => {
  const w = makeWorld({ seed: 709 });
  const { c, p } = await setup(w, 'resosave', '共鳴存');
  await c.cmd('board');
  give(w, p, 'common/comet-crystal', 2);
  await c.cmd('refit engine');
  assert.equal(p.mhTune.lancer.engine, 1);

  let out = strip(await c.cmd('sync burst'));
  assert.match(out, /攻擊共鳴已就緒/);
  assert.equal(p.fatima.energy, 70);
  const cd = p.fatima.resonanceCd;
  assert.equal(cd, w.pulses + RESONANCE.cooldown);

  await c.cmd('quit');
  const c2 = makeClient(w);
  await c2.cmd('resosave');
  await c2.cmd('abcde');
  const q = c2.player;
  assert.ok(q, '重新登入成功');
  assert.equal(q.mhTune.lancer.engine, 1);
  assert.equal(q.fatima.energy, 70);
  assert.equal(q.fatima.resonanceCd, cd);
  assert.equal(q._resonanceArmed, undefined, '蓄勢狀態不跨登出，避免離線保留');

  goto(w, q, 'capital/hangar');
  if (!w.d.fatima.present(q)) w.d.fatima.spawn(q);
  await c2.cmd('board');
  assert.equal(q.mech.power, 59);
  out = strip(await c2.cmd('resonance'));
  assert.match(out, /冷卻/);
  assert.equal(q.fatima.energy, 70);
  // fatima 狀態也同步顯示共鳴能量與冷卻
  out = strip(await c2.cmd('fatima'));
  assert.match(out, /共鳴：能量 70\/100/);
});

test('代償防禦也能擋下直接作用的致命氣血傷害（combat.receiveDamage 入口）', async () => {
  const w = makeWorld({ seed: 710 });
  const { c: c1, p } = await setup(w, 'guardsrc', '直傷源', { template: 'iris', affinity: 40 });
  const { c: c2, p: q } = await setup(w, 'guardtgt', '直傷靶', { template: 'flora', affinity: 40 });
  await c1.cmd('board');
  await c2.cmd('board');
  w.d.combat.startFight(p, q, 'fight');
  q.hp = Math.round(q.maxHp * 0.4);
  const before = q.hp;
  let out = strip(await c2.cmd('resonance guard'));
  assert.match(out, /代償防禦已就緒/);
  // 這一擊足以直接打空氣血（高於氣血上限）；光盾應抵銷並回復 28%（flora）氣血。
  w.d.combat.receiveDamage(q, q.maxHp * 100, p);
  const heal = Math.min(q.maxHp - before, Math.round(q.maxHp * RESONANCE_PROFILES.flora.guardHeal));
  assert.ok(q.hp > before, '致命傷被抵銷後氣血應回升');
  assert.equal(q.hp, before + heal);
  assert.equal(q._resonanceArmed, null);
  assert.equal(q.fatima.energy, 70);
  assert.ok(q.fatima.resonanceCd > w.pulses);
});

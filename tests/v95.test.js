// v95：L459–L1110 凡修階梯、T9／四絕頂重標、戰鬥同階 clamp ±45 與大境界壓制、222 模擬玩家防重名。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld } from './helpers.js';
import {
  LEVEL_CAP, LEVEL_OVERRIDES, FANREN_TOP_LEVELS, NEW_LEGENDS, LEVEL_TARGETS_BY_NAME, installLevelRebalance,
} from '../core/content/level-rebalance.js';
import {
  FANREN_LEVEL_CAP, FANREN_REALMS, fanrenRealmOf, fanrenStageOf, fanrenRealmGap, fanrenLevelGap,
} from '../core/fanren-realms.js';
import {
  LEVEL_DIFF_CLAMP, LEVEL_FACTOR_MIN, LEVEL_FACTOR_MAX, MAX_HIT_DAMAGE,
  levelInfo, levelGap, rawLevelGap, realmSuppression, levelFactor, damageFactor,
} from '../core/daemons/combat.js';
import { EXPECTED_SIM_PLAYERS } from '../core/world.js';

const TOP = {
  'capital/amaterasu': 920,
  'w-xiuzhen/shakyamuni': 910,
  'w-pili/qitiandi-true': 900,
  'capital/lachesis': 890,
  'w-xiake/xiaoyaozi': 475,
  'w-xiake/huang-shang': 468,
  'w-xiuzhen/dugu-qiubai': 464,
  'w-jianghu/tong-guan': 460,
};

test('等級上限 1110 與四絕頂 T9：八位新等級、FANREN_TOP_LEVELS／LEVEL_OVERRIDES 一致', () => {
  assert.equal(LEVEL_CAP, 1110);
  assert.equal(FANREN_LEVEL_CAP, 1110);
  assert.equal(Object.keys(FANREN_TOP_LEVELS).length, 8, '四絕頂共八位');
  assert.deepEqual({ ...FANREN_TOP_LEVELS }, TOP, 'FANREN_TOP_LEVELS 精確八位');
  for (const [id, level] of Object.entries(TOP)) {
    assert.equal(LEVEL_OVERRIDES[id], level, `${id} LEVEL_OVERRIDES=${level}`);
    assert.ok(level > 459 && level <= 1110, `${id} 在凡修上限之內`);
  }
  // 舊 T9／高階名單不被連帶改動。
  assert.equal(LEVEL_OVERRIDES['capital/atropos'], 445);
  assert.equal(LEVEL_OVERRIDES['capital/clotho'], 445);
  assert.equal(LEVEL_OVERRIDES['w-pili/qitiandi'], 405, '神州化身維持 405');
});

test('世界套用八位新等級；最高 NPC ≤1110；舊 L1–458 名單維持不變', () => {
  const w = makeWorld();
  for (const [id, level] of Object.entries(TOP)) {
    const p = w.protos.get(id);
    assert.ok(p, `${id} 存在`);
    assert.equal(p.level, level, `${p.name} 應為 ${level}`);
  }
  assert.equal(w.protos.get('capital/atropos').level, 445);
  assert.equal(w.protos.get('capital/clotho').level, 445);
  // 未列名既有角色不被新上限改動（原 L1–458 人物完全不動）。
  assert.equal(w.protos.get('w-xiake/wuyazi').level, 375);
  assert.equal(w.protos.get('w-xiuzhen/sweeping-monk').level, 425);
  assert.equal(w.protos.get('w-fengyun/xiongba').level, 300);
  const npcs = [...w.protos.values()].filter((p) => p.kind === 'npc');
  for (const p of npcs) {
    assert.ok(Number.isFinite(p.level), `${p.id} 等級為有限數字`);
    assert.ok(p.level <= 1110, `${p.id} 等級 ${p.level} ≤1110`);
  }
  const max = Math.max(...npcs.map((p) => p.level || 0));
  assert.ok(max >= 920 && max <= 1110, `全服最高在 920–1110（實際 ${max}）`);
});

test('NEW_LEGENDS 黃裳／童貫／棄天帝本體：等級與技能舊值同步（468／460／900）', () => {
  const w = makeWorld();
  for (const [id, level] of [['w-xiake/huang-shang', 468], ['w-jianghu/tong-guan', 460], ['w-pili/qitiandi-true', 900]]) {
    const d = NEW_LEGENDS[id];
    assert.ok(d, `${id} NEW_LEGENDS 記錄`);
    assert.equal(d.level, level, `${id} NEW_LEGENDS level`);
    for (const [skill, value] of Object.entries(d.skills)) {
      if (skill === 'literate') continue;
      assert.equal(value, level, `${id} ${skill} 同步到 ${level}`);
    }
    const p = w.protos.get(id);
    assert.equal(p.level, level);
    for (const [skill, value] of Object.entries(d.skills)) {
      if (skill === 'literate') continue;
      assert.equal(p.skills[skill], value, `${id} ${skill} 世界同步`);
    }
  }
  assert.equal(w.protos.get('w-xiake/huang-shang').skills['jiuyin-zhenjing'], 468);
  assert.equal(w.protos.get('w-jianghu/tong-guan').skills['bixie-jianfa'], 460);
  assert.equal(w.protos.get('w-pili/qitiandi-true').skills['zhuhuang-baodian'], 900);
  assert.equal(LEVEL_TARGETS_BY_NAME['天照帝'], 920);
  assert.equal(LEVEL_TARGETS_BY_NAME['釋迦牟尼'], 910);
  assert.equal(LEVEL_TARGETS_BY_NAME['棄天帝本體'], 900);
  assert.equal(LEVEL_TARGETS_BY_NAME['逍遙子'], 475);
  assert.equal(LEVEL_TARGETS_BY_NAME['黃裳'], 468);
  assert.equal(LEVEL_TARGETS_BY_NAME['獨孤求敗'], 464);
  assert.equal(LEVEL_TARGETS_BY_NAME['童貫'], 460);
});

test('installer 保留新 zone 的 520–1080 等級；只有 >1110 才夾到 1110（不截 fanren 內容）', () => {
  const w = makeWorld();
  const zones = {};
  for (const z of w.content.zones) zones[z.id] = z;
  zones['__v95-fanren-test'] = {
    id: '__v95-fanren-test',
    npcs: {
      low: { name: '測試低階', level: 520 },
      high: { name: '測試高階', level: 1080 },
      over: { name: '測試超越', level: 1400 },
    },
  };
  installLevelRebalance(zones, w.content.skills);
  assert.equal(zones['__v95-fanren-test'].npcs.low.level, 520, '520 不被截');
  assert.equal(zones['__v95-fanren-test'].npcs.high.level, 1080, '1080 不被截');
  assert.equal(zones['__v95-fanren-test'].npcs.over.level, 1110, '>1110 才夾到 1110');
  // 原本八位 T9 經重複安裝仍維持新等級。
  for (const [id, level] of Object.entries(TOP)) {
    const proto = zones[id.split('/')[0]]?.npcs?.[id.split('/')[1]];
    assert.equal(proto?.level, level, `${id} 重複安裝後仍 ${level}`);
  }
});

test('凡修三境門檻與階段：459 結丹、666 元嬰、987 化神，levelInfo 回傳 realm/stage', () => {
  assert.deepEqual(FANREN_REALMS.map((r) => [r.id, r.min, r.max]), [
    ['jiedan', 459, 665], ['yuanying', 666, 986], ['huashen', 987, 1110],
  ]);
  assert.equal(fanrenRealmOf(458).id, 'zhuji');
  assert.equal(fanrenRealmOf(459).id, 'jiedan');
  assert.equal(fanrenRealmOf(665).id, 'jiedan');
  assert.equal(fanrenRealmOf(666).id, 'yuanying');
  assert.equal(fanrenRealmOf(986).id, 'yuanying');
  assert.equal(fanrenRealmOf(987).id, 'huashen');
  assert.equal(fanrenRealmOf(1110).id, 'huashen');
  assert.equal(fanrenStageOf(459), '結丹初期');
  assert.equal(fanrenStageOf(666), '元嬰初期');
  assert.equal(fanrenStageOf(987), '化神初期');
  assert.equal(fanrenStageOf(1110), '化神圓滿');
  for (const [level, realm] of [[459, 'jiedan'], [665, 'jiedan'], [666, 'yuanying'], [986, 'yuanying'], [987, 'huashen'], [1110, 'huashen']]) {
    const info = levelInfo(level);
    assert.equal(info.realm, realm, `levelInfo(${level}).realm`);
    assert.ok(info.stage.startsWith(fanrenRealmOf(level).name), `levelInfo(${level}).stage`);
    assert.equal(info.level, level);
    assert.equal(info.cap, 1110);
  }
});

test('同大境界 diff clamp ±45；跨大境界 gap 顯著但有限（用 fanrenLevelGap）', () => {
  assert.equal(LEVEL_DIFF_CLAMP, 45);
  assert.equal(rawLevelGap(520, 500), 20);
  assert.equal(rawLevelGap(500, 520), -20);
  assert.equal(rawLevelGap(545, 500), 45);
  assert.equal(rawLevelGap(500, 545), -45);
  assert.equal(rawLevelGap(700, 500), 45, '原始差仍 clamp ±45');
  assert.equal(rawLevelGap(500, 700), -45);
  // fanrenLevelGap：同境 clamp；跨境再加上大境界壓制帶來的有限增量。
  assert.equal(levelGap(520, 500), 20);
  assert.equal(levelGap(545, 500), 45);
  assert.equal(levelGap(665, 500), 45, '結丹同境上限');
  assert.equal(levelGap(986, 666), 45, '元嬰同境上限');
  assert.equal(levelGap(1110, 987), 45, '化神同境上限');
  assert.equal(levelGap(665, 459), 45);
  assert.ok(levelGap(666, 459) > 45, '結丹→元嬰跨境界');
  assert.ok(levelGap(987, 666) > 45, '元嬰→化神跨境界');
  assert.ok(levelGap(1110, 459) > levelGap(666, 459), '跨兩境差距更大');
  assert.ok(Number.isFinite(levelGap(1110, 459)) && Math.abs(levelGap(1110, 459)) <= 200, '跨境差距有界');
  assert.equal(fanrenRealmGap(459, 665), 0);
  assert.equal(fanrenRealmGap(459, 666), -1);
  assert.equal(fanrenRealmGap(987, 1110), 0);
});

test('大境界壓制與傷害係數：雙向有界 0.25–2.2、單調、無 NaN／Infinity', () => {
  assert.equal(realmSuppression(500, 500), 1);
  assert.equal(realmSuppression(500, 700), 1 / 1.42, '結丹對元嬰');
  assert.equal(realmSuppression(700, 500), 1.42, '元嬰對結丹');
  assert.equal(realmSuppression(700, 900), 1, '元嬰同境（700 與 900 都在元嬰）');
  assert.equal(realmSuppression(1000, 700), 1.72, '化神對元嬰');
  assert.equal(realmSuppression(700, 1000), 1 / 1.72);
  assert.ok(realmSuppression(1110, 459) > 2, '化神對結丹顯著');
  assert.ok(realmSuppression(459, 1110) < 0.5 && realmSuppression(459, 1110) > 0);
  // 同境等級差：差 20／45／200／500 都經 clamp，係數只隨 ±45 變動，不會無限放大。
  assert.equal(levelFactor(500, 500), 1);
  assert.ok(levelFactor(500, 520) < 1 && levelFactor(500, 520) > levelFactor(500, 545));
  assert.equal(levelFactor(500, 545), levelFactor(500, 665), '同境超界都 clamp 到 ±45');
  assert.equal(levelFactor(500, 545), 0.65);
  assert.equal(levelFactor(545, 500), 1.35);
  assert.equal(levelFactor(665, 459), 1.35);
  assert.equal(levelFactor(459, 665), 0.65);
  assert.ok(levelFactor(459, 666) < 0.65, '跨入元嬰後更低');
  assert.ok(levelFactor(1110, 459) === LEVEL_FACTOR_MAX, '高打低封頂 2.2');
  assert.ok(levelFactor(459, 1110) === LEVEL_FACTOR_MIN, '低打高保底 0.25');
  for (const [a, b] of [[500, 520], [500, 700], [700, 900], [900, 1110], [1110, 459], [459, 1110], [666, 987], [986, 987]]) {
    const f = levelFactor(a, b);
    assert.ok(Number.isFinite(f), `${a}→${b} 有限`);
    assert.ok(f >= LEVEL_FACTOR_MIN && f <= LEVEL_FACTOR_MAX, `${a}→${b} 在界內 (${f})`);
    assert.equal(damageFactor(a, b), f, 'damageFactor 與 levelFactor 一致');
  }
  // 非數字／缺值不得產生 NaN。
  for (const bad of [undefined, null, '', 'x', NaN, Infinity]) {
    assert.ok(Number.isFinite(levelFactor(bad, 500)) || levelFactor(bad, 500) === 1);
    assert.ok(Number.isFinite(levelFactor(500, bad)));
  }
  // L1–458 既有戰鬥維持 1，不擾動舊公式。
  assert.equal(levelFactor(10, 100), 1);
  assert.equal(levelFactor(300, 400), 1);
});

test('高階實戰：attack 套用係數、459–1110 對打 hp／dmg 有限；receiveDamage 夾制 Infinity／負值', () => {
  const w = makeWorld();
  const C = w.d.combat;
  const oldRandom = w.rng.random;
  w.rng.random = () => 0.5;
  const mk = (lv) => {
    const n = w.clone('village/wild-boar');
    n.level = lv;
    n.skills.unarmed = lv;
    n.skills.force = lv;
    n.skills.dodge = 0;
    n.skills.parry = 0;
    n.hp = 1e9;
    return n;
  };
  const atk = mk(1000);
  const same = mk(1000);
  const low = mk(500);
  const rSame = C.attack(atk, same, { noDefense: true, cat: 'unarmed' });
  const rLow = C.attack(atk, low, { noDefense: true, cat: 'unarmed' });
  assert.ok(rSame.result === 'hit' && rLow.result === 'hit');
  assert.ok(Number.isFinite(rSame.dmg) && Number.isFinite(rLow.dmg) && rSame.dmg > 0 && rLow.dmg > 0);
  assert.ok(rLow.dmg > rSame.dmg * 1.8, `1000 打 500（${rLow.dmg}）應明顯高於同級（${rSame.dmg}）`);
  assert.ok(low.hp < 1e9 && Number.isFinite(low.hp));
  w.rng.random = oldRandom;

  // 真實高階 NPC 對打：不同大境界，多回合後 hp 不溢位、不出現 NaN。
  const a = w.clone('w-xiuzhen/shakyamuni');
  const b = w.clone('w-pili/qitiandi-true');
  a.moveTo(w.room('village/woods'));
  b.moveTo(w.room('village/woods'));
  a.hp = 5_000_000;
  b.hp = 5_000_000;
  for (let i = 0; i < 20; i++) {
    const r = C.attack(a, b, { noDefense: true });
    assert.ok(Number.isFinite(r.dmg), '高階 attack dmg 有限');
    assert.ok(Number.isFinite(b.hp), '高階目標 hp 有限');
    assert.ok(b.hp > -MAX_HIT_DAMAGE, 'hp 不因單擊下溢成 -Infinity');
    if (i === 0) assert.ok(r.dmg > 0);
  }
  // receiveDamage 入口：Infinity、負數、超大整數都必須夾成有限整數。
  for (const bad of [Infinity, -Infinity, NaN, -5, Number.MAX_SAFE_INTEGER, 1e308]) {
    const t = w.clone('village/wild-boar');
    t.hp = 1e9;
    C.receiveDamage(t, bad, null);
    assert.ok(Number.isFinite(t.hp), `receiveDamage(${bad}) 後 hp 有限`);
    assert.ok(t.hp <= 1e9 + 1, `receiveDamage(${bad}) 不會回血或溢位`);
  }
});

test('222 模擬玩家防重名：長度／唯一名稱／與非 sim NPC 精確或互含皆為 0', () => {
  const w = makeWorld();
  assert.equal(EXPECTED_SIM_PLAYERS, 222);
  const sims = w.d.sim.all();
  assert.equal(sims.length, 222, '完整 222 位模擬玩家');
  const names = sims.map((s) => s.name);
  assert.equal(new Set(names).size, 222, '222 個唯一名稱');
  const npcNames = [...new Set([...w.protos.values()]
    .filter((p) => p.kind === 'npc' && !p.sim && p.zone !== 'sim')
    .map((p) => p.name))];
  const collisions = [];
  for (const m of names) for (const n of npcNames) if (m === n || (m !== n && (m.includes(n) || n.includes(m)))) collisions.push(`${m}↔${n}`);
  assert.deepEqual(collisions, [], '模擬玩家不與任何非 sim NPC 同名或互含');
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  assert.equal([...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'sim').length, 222);
});

test('validate 會抓模擬玩家重名與等級超過 1110（且不改動世界）', () => {
  const w = makeWorld();
  const sims = w.d.sim.all();
  assert.equal(sims.length, 222);
  const original = sims[0].name;
  const victim = [...w.protos.values()].find((p) => p.kind === 'npc' && p.zone !== 'sim' && p.name.length >= 2);
  sims[0].name = victim.name;
  const dup = w.validate();
  assert.ok(dup.some((s) => s.includes('名稱') || s.includes('重複') || s.includes('互含')), `validate 抓到重名：${dup.join('；')}`);
  sims[0].name = original;

  const npc = w.protos.get('w-xiake/xiaoyaozi');
  const oldLevel = npc.level;
  npc.level = 1111;
  const over = w.validate();
  assert.ok(over.some((s) => s.includes('1111') || s.includes('超過上限')), `validate 抓等級 >1110：${over.join('；')}`);
  npc.level = oldLevel;
  assert.deepEqual(w.validate(), [], '還原後 validate 乾淨');
  // 不可誤報數值不存在的普通物品 proto（它們沒有 level）。
  assert.ok([...w.protos.values()].some((p) => p.kind === 'item' && p.level === undefined));
  assert.equal(w.validate().filter((s) => s.includes('等級不是有限數字')).length, 0);
});

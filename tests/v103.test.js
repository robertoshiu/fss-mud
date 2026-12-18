// v103：技能同步三階段（goal 基本功 → goal 特殊功 → cap 基本功／生效特殊功）與法提瑪經驗升級。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar } from './helpers.js';

const makeFatimaPlayer = async (w, id, name, fatima = {}) => {
  const c = await newChar(w, id, name);
  const p = c.player;
  p.fatima = {
    template: 'iris', name: '依絲特', affinity: 10, level: 1, exp: 0, energy: 100, code: 'V103',
    ...fatima,
  };
  w.d.fatima.spawn(p);
  return { c, p };
};

test('syncSkillsToPower：基本功先全補到 goal → 所有已學特殊功再補到 goal → 仍不足才放開到 cap', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vskillphase', '技能三階段');
  const p = c.player;
  const L = w.d.leveling;
  const S = w.d.skills;
  p.realm = 0;
  p.exp = L.expForCap(p, 120);
  const cap = S.cap(p);
  assert.ok(cap >= 120, `技能上限應 ≥120，實際 ${cap}`);
  const goal = Math.floor(cap * 0.8);
  p.weapon = () => ({ weapon: { skill: 'sword' } });

  const initial = {
    force: 10, dodge: 20, parry: 30, sword: 40, unarmed: 15, blade: 5, literate: 12,
    'taiyi-force': 10, 'cloud-step': 25, 'liuyun-palm': 35, 'knight-force': 5,
  };
  const basicKeys = ['force', 'dodge', 'parry', 'sword', 'unarmed', 'blade', 'literate'];
  const learnedSpecials = ['taiyi-force', 'cloud-step', 'liuyun-palm', 'knight-force'];
  const activeSpecials = ['taiyi-force', 'cloud-step', 'liuyun-palm'];
  const log = [];
  p.skills = new Proxy({ ...initial }, {
    set(obj, key, value) {
      log.push([key, value]);
      obj[key] = value;
      return true;
    },
  });
  // 三類有生效特殊功，劍法刻意不激發特殊功：即使全開到 cap 也只夠在第三階段靠生效特殊功補到 goal。
  p.enabled = { force: 'taiyi-force', dodge: 'cloud-step', parry: 'liuyun-palm' };
  p.enabledSet = undefined;

  const raised = L.syncSkillsToPower(p, goal);
  const lastBefore = (idx, key) => log.slice(0, idx).reverse().find(([k]) => k === key)?.[1] ?? initial[key];

  // 階段一：所有已學基本功（含非核心的 blade／literate／unarmed）先達 goal，才出現第一次特殊功加點。
  const firstSpecial = log.findIndex(([k]) => learnedSpecials.includes(k));
  assert.ok(firstSpecial > 0, '應先把基本功補到 goal');
  for (const key of basicKeys) assert.equal(lastBefore(firstSpecial, key), goal, `${key} 應在特殊功之前達到 goal`);
  assert.ok(log.slice(0, firstSpecial).every(([k, v]) => basicKeys.includes(k) && v <= goal), '第一階段只升基本功且不超過 goal');

  // 階段二：所有已學特殊功（含未激發的 knight-force）都補到 goal。
  // 此時戰力仍不足，才第一次放開基本功超過 goal；再來才輪到生效特殊功超過 goal。
  const firstBasicAboveGoal = log.findIndex(([k, v]) => basicKeys.includes(k) && v > goal);
  assert.ok(firstBasicAboveGoal > firstSpecial, '基本功與特殊功都到 goal 後才進第三階段');
  for (const key of basicKeys) assert.equal(lastBefore(firstBasicAboveGoal, key), goal, `${key} 進第三階段時應為 goal`);
  for (const key of learnedSpecials) assert.equal(lastBefore(firstBasicAboveGoal, key), goal, `${key} 應先補到 goal`);

  const firstSpecialAboveGoal = log.findIndex(([k, v]) => learnedSpecials.includes(k) && v > goal);
  assert.ok(firstSpecialAboveGoal > firstBasicAboveGoal, '第三階段先補基本功，之後才把生效特殊功推過 goal');
  for (const key of basicKeys) assert.equal(lastBefore(firstSpecialAboveGoal, key), cap, `${key} 應先補到 cap`);
  assert.ok(log.slice(0, firstSpecialAboveGoal).every(([k, v]) => !learnedSpecials.includes(k) || v <= goal), '基本功全到 cap 前，特殊功不得超過 goal');
  assert.ok(log.slice(firstSpecialAboveGoal).every(([k]) => learnedSpecials.includes(k)), '基本功全到 cap 後只再補特殊功');

  assert.ok(S.power(p) >= goal, `戰力應追上 ${goal}，實際 ${S.power(p)}`);
  for (const key of basicKeys) assert.equal(p.skills[key], cap, `${key} 第三階段最終應達 cap`);
  for (const key of activeSpecials) assert.ok(p.skills[key] > goal, `生效特殊功 ${key} 應在第三階段繼續補`);
  assert.equal(p.skills['knight-force'], goal, '未生效的已學特殊功只補到 goal，不浪費在 cap');
  for (const key of [...basicKeys, ...learnedSpecials]) assert.ok(raised.includes(key), `raised 應包含 ${key}`);
  assert.equal(p.enabled.force, 'taiyi-force');
  assert.equal(p.enabled.dodge, 'cloud-step');
  assert.equal(p.enabled.parry, 'liuyun-palm');
});

test('syncSkillsToPower：特殊功升級時同步更新所有啟用該功類別的主技能', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vskillpri', '主技能同步');
  const p = c.player;
  const L = w.d.leveling;
  const S = w.d.skills;
  p.realm = 0;
  p.exp = L.expForCap(p, 120);
  const cap = S.cap(p);
  const goal = 30;
  p.weapon = () => ({ weapon: { skill: 'sword' } });
  p.skills = {
    force: goal, dodge: goal, parry: goal, sword: goal,
    'taiyi-force': 20, 'knight-force': 1,
  };
  // 資質較低的 knight-force 在升級中追過 taiyi-force；同列兩門內功都要能成為主內功。
  p.enabledSet = { force: ['knight-force', 'taiyi-force'] };
  p.enabled = { force: 'taiyi-force' };

  const raised = L.syncSkillsToPower(p, goal);
  assert.ok(raised.includes('knight-force'));
  assert.ok(p.skills['knight-force'] >= 20, `knight-force 應被補上，實際 ${p.skills['knight-force']}`);
  assert.equal(p.enabled.force, 'knight-force', '主內功應同步切換為等級較高的 knight-force');
  assert.ok(S.power(p) >= goal, `戰力應追上 ${goal}`);
  assert.ok(p.skills.force <= cap);
});

test('法提瑪經驗曲線、跨多級升級、同行者等級更新與滿級上限', async () => {
  const w = makeWorld();
  const { c, p } = await makeFatimaPlayer(w, 'vfatlevel', '法提瑪升級');
  const F = w.d.fatima;
  assert.deepEqual([1, 2, 3, 4, 5].map((lv) => F.expNeed(lv)), [75, 150, 275, 450, 675]);
  assert.equal(F.expNeed(0), 75);
  assert.equal(F.expNeed(undefined), 75);
  assert.equal(p.fatimaNpc.level, 25, 'Lv.1 同行者等級 = 20 + 1×5');

  c.clear();
  F.gainExp(p, 0);
  F.gainExp(p, -10);
  F.gainExp(p, NaN);
  assert.equal(p.fatima.exp, 0);
  assert.equal(p.fatima.level, 1);
  assert.doesNotMatch(c.text(), /升至/);

  F.gainExp(p, 74);
  assert.equal(p.fatima.exp, 74);
  assert.equal(p.fatima.level, 1, '未達門檻不升級');
  assert.equal(p.fatimaNpc.level, 25);
  assert.doesNotMatch(c.text(), /升至/);

  F.gainExp(p, 1);
  assert.equal(p.fatima.level, 2);
  assert.equal(p.fatima.exp, 0, '跨門檻多餘經驗保留');
  assert.equal(p.fatimaNpc.level, 30, 'Lv.2 同行者等級 = 20 + 2×5');
  assert.match(c.text(), /你的法提瑪「依絲特」.*升至 Lv\.2/);

  c.clear();
  F.gainExp(p, 1000);
  // Lv.2: -150 → Lv.3；Lv.3: -275 → Lv.4；Lv.4: -450 → Lv.5，餘 125。
  assert.equal(p.fatima.level, 5);
  assert.equal(p.fatima.exp, 125);
  assert.equal(p.fatimaNpc.level, 45, 'Lv.5 同行者等級 = 20 + 5×5');
  assert.match(c.text(), /升至 Lv\.5/);
  assert.doesNotMatch(c.text(), /Lv\.4/);

  // 舊存檔缺 exp／level 時正規化為 Lv.1、經驗 0，再正常升級。
  p.fatima = { template: 'iris', name: '依絲特', affinity: 10, energy: 100, code: 'OLD' };
  F.gainExp(p, 75);
  assert.equal(p.fatima.level, 2);
  assert.equal(p.fatima.exp, 0);
  assert.equal(p.fatimaNpc.level, 30);

  // 玩家等級只剩 100 時，法提瑪等級上限為 100，不再升等但經驗照算。
  p.level = 100;
  p.fatima = { template: 'iris', name: '依絲特', affinity: 10, level: 99, exp: 0, energy: 100, code: 'CAP' };
  F.gainExp(p, 1e9);
  assert.equal(p.fatima.level, 100);
  assert.equal(p.fatima.exp, 1e9 - F.expNeed(99));
  assert.equal(p.fatimaNpc.level, 520, 'Lv.100 同行者等級 = 20 + 100×5');
  F.gainExp(p, 50);
  assert.equal(p.fatima.level, 100, '滿級不再升等');
  assert.equal(p.fatima.exp, 1e9 - F.expNeed(99) + 50);
});

test('法提瑪 onKill：在場時依敵人等級得經驗（最低 5），不在場不給', async () => {
  const w = makeWorld();
  const { p } = await makeFatimaPlayer(w, 'vfatkill', '法提瑪擊殺');
  const F = w.d.fatima;
  const origChance = w.rng.chance;
  w.rng.chance = () => false;
  try {
    w.d.fatima.despawn(p);
    assert.equal(p.fatima.exp, 0);
    F.onKill(p, { level: 30 });
    assert.equal(p.fatima.exp, 0, '不在場不得經驗');
    assert.equal(p.fatima.level, 1);

    F.spawn(p);
    F.onKill(p, { level: 30 }); // +60
    assert.equal(p.fatima.exp, 60);
    assert.equal(p.fatima.level, 1);
    F.onKill(p, { level: 1 }); // Math.max(5, 2) = +5
    assert.equal(p.fatima.exp, 65);
    F.onKill(p, {}); // 無等級視為 1 → +5
    assert.equal(p.fatima.exp, 70);
    F.onKill(p, { level: 20 }); // +40 → 110：升 Lv.2，餘 35
    assert.equal(p.fatima.level, 2);
    assert.equal(p.fatima.exp, 35);
    assert.equal(p.fatimaNpc.level, 30);
  } finally {
    w.rng.chance = origChance;
  }
});

test('法提瑪 gift：送禮好感度照舊，並依禮物價值給予 10 倍經驗、可因此升級', async () => {
  const w = makeWorld();
  const { c, p } = await makeFatimaPlayer(w, 'vfatgift', '法提瑪送禮');
  const F = w.d.fatima;
  const charm = w.clone('capital/knight-charm');
  charm.moveTo(p);
  c.clear();
  F.gift(p, charm);
  assert.equal(charm.env, null, '飾品被送出');
  assert.equal(p.fatima.affinity, 18, '飾品類 +8 好感');
  assert.equal(p.fatima.level, 2, '80 經驗達 Lv.1→2 門檻 75');
  assert.equal(p.fatima.exp, 5);
  assert.equal(p.fatimaNpc.level, 30);
  assert.match(c.text(), /好感度提升到 18/);
  assert.match(c.text(), /升至 Lv\.2/);

  const bread = w.clone('common/bread');
  bread.moveTo(p);
  F.gift(p, bread);
  assert.equal(p.fatima.affinity, 20, '食物類 +2 好感');
  assert.equal(p.fatima.level, 2);
  assert.equal(p.fatima.exp, 25, '食物類 2×10＝20 經驗');
});

test('法提瑪 heartBeat：療傷量計入好感度與等級×3', async () => {
  const w = makeWorld();
  const { c, p } = await makeFatimaPlayer(w, 'vfatbeat', '法提瑪療傷', {
    affinity: 40, level: 5, exp: 0, energy: 100,
  });
  const F = w.d.fatima;
  p.isFighting = () => true;
  p.hp = 1;
  const expected = Math.round(p.maxHp * 0.12 + 40 + 5 * 3);
  assert.ok(expected > Math.round(p.maxHp * 0.12 + 40), '等級加成須實際提高療傷量');
  assert.ok(1 + expected < p.maxHp, '測試血量不得被上限截斷');
  c.clear();
  F.heartBeat(p.fatimaNpc);
  assert.equal(p.fatima.energy, 75, '緊急療傷消耗 25 能量');
  assert.equal(p.hp, 1 + expected);
  assert.match(c.text(), new RegExp(`你恢復了 ${expected} 點氣血`));
});

test('法提瑪 status：顯示等級、經驗進度與能量，升級後同步更新', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vfatstat', '法提瑪狀態');
  const p = c.player;
  const F = w.d.fatima;
  p.fatima = { template: 'iris', name: '依絲特', affinity: 25, level: 3, exp: 42, energy: 80, code: 'STAT' };
  let out = await c.cmd('fatima');
  assert.match(out, /好感度：25\/100　等級：3（經驗 42\/275）　能量：80\/100/);
  assert.match(out, /共鳴：能量 80\/100/);

  F.gainExp(p, 233); // 42 + 233 = 275 → Lv.4，經驗歸零
  assert.equal(p.fatima.level, 4);
  assert.equal(p.fatima.exp, 0);
  out = await c.cmd('fatima');
  assert.match(out, /好感度：25\/100　等級：4（經驗 0\/450）　能量：80\/100/);
});

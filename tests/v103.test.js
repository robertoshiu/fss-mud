// v103：技能同步（非核心基本功有限配額、核心四類／已激發主力特殊功補到 goal／cap）與法提瑪經驗升級。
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

test('syncSkillsToPower：非核心已學基本功只分有限配額，核心四類補滿 goal，未激發特殊功不列入', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vskillphase', '技能三階段');
  const p = c.player;
  const L = w.d.leveling;
  const S = w.d.skills;
  p.realm = 0;
  p.exp = L.expForCap(p, 120);
  const cap = S.cap(p);
  assert.ok(cap >= 120, `技能上限應 ≥120，實際 ${cap}`);
  const goal = 60;
  p.weapon = () => ({ weapon: { skill: 'sword' } });

  const initial = {
    force: 20, dodge: 25, parry: 30, sword: 35, unarmed: 3, blade: 1, literate: 2, pilot: 4,
    'taiyi-force': 5, 'cloud-step': 10, 'liuyun-palm': 8, 'knight-force': 7,
  };
  const coreBasics = ['force', 'dodge', 'parry', 'sword'];
  const nonCoreBasics = ['unarmed', 'blade', 'literate', 'pilot'];
  const activeSpecials = ['taiyi-force', 'cloud-step', 'liuyun-palm'];
  const log = [];
  p.skills = new Proxy({ ...initial }, {
    set(obj, key, value) {
      log.push([key, value]);
      obj[key] = value;
      return true;
    },
  });
  // active 三門是各類目前等級最高的已激發特殊功；knight-force 已學但未激發，不應被灌等。
  p.enabled = { force: 'taiyi-force', dodge: 'cloud-step', parry: 'liuyun-palm' };
  p.enabledSet = undefined;

  const beforePower = S.power(p);
  const quota = 10;
  const raised = L.syncSkillsToPower(p, goal, quota);
  assert.equal(beforePower, 18, '初始戰力（用於確認配額為獨立有限點數）');

  // 前 quota 點全數由低等非核心基本功輪流分掉：blade 1→5、literate 2→5、unarmed 3→5、pilot 4→5。
  assert.ok(log.slice(0, quota).every(([k]) => nonCoreBasics.includes(k)), '配額先給最低等的已學基本功');
  assert.ok(log.slice(quota).every(([k]) => !nonCoreBasics.includes(k)), '配額用完後不得再升非核心基本功');
  assert.equal(nonCoreBasics.reduce((sum, k) => sum + p.skills[k] - initial[k], 0), quota, '非核心基本功總加點恰為配額');
  assert.deepEqual(Object.fromEntries(nonCoreBasics.map((k) => [k, p.skills[k]])), {
    unarmed: 5, blade: 5, literate: 5, pilot: 5,
  });

  // 配額用完後交回核心四類基本功補到 goal 以上，再由已激發主力特殊功補到 goal。
  assert.ok(S.power(p) >= goal, `戰力應追上 ${goal}，實際 ${S.power(p)}`);
  for (const key of coreBasics) {
    assert.ok(p.skills[key] >= goal && p.skills[key] <= cap, `${key} 應由核心階段補到 goal..cap（實際 ${p.skills[key]}）`);
  }
  for (const key of activeSpecials) {
    assert.equal(p.skills[key], goal, `已激發主力特殊功 ${key} 應補到 goal 即止（戰力在核心基本功放開時達標）`);
    assert.ok(raised.includes(key), `raised 應包含 ${key}`);
  }
  assert.equal(p.skills['knight-force'], initial['knight-force'], '未激發特殊功不列入自動拉升');
  assert.ok(!raised.includes('knight-force'));
  assert.ok(!log.some(([k]) => k === 'knight-force'));
  assert.equal(p.enabled.force, 'taiyi-force');
  assert.equal(p.enabled.dodge, 'cloud-step');
  assert.equal(p.enabled.parry, 'liuyun-palm');
});

test('syncSkillsToPower：未傳 jumpHint 時，非核心基本功配額為 goal - beforePower', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vskillquota', '預設配額');
  const p = c.player;
  const L = w.d.leveling;
  const S = w.d.skills;
  p.realm = 0;
  p.exp = L.expForCap(p, 120);
  p.weapon = () => ({ weapon: { skill: 'sword' } });
  const goal = 40;
  const initial = { force: goal, dodge: goal, parry: goal, sword: goal, unarmed: 4, blade: 1, literate: 2, pilot: 3 };
  p.skills = { ...initial };
  p.enabled = {};
  p.enabledSet = undefined;
  const beforePower = S.power(p);
  const expectedQuota = goal - beforePower;
  assert.ok(expectedQuota > 10);
  const raised = L.syncSkillsToPower(p, goal);
  const nonCoreBasics = ['unarmed', 'blade', 'literate', 'pilot'];
  const used = nonCoreBasics.reduce((sum, k) => sum + p.skills[k] - initial[k], 0);
  assert.equal(used, expectedQuota, '未指定 jumpHint 時以目標戰力差作為配額');
  assert.ok(nonCoreBasics.every((k) => raised.includes(k) && p.skills[k] < goal), '配額由低等非核心基本功輪流分攤');
  assert.ok(p.skills.force >= goal && p.skills.force <= S.cap(p), '核心基本功接手補到 goal');
  assert.ok(S.power(p) >= goal);
});

test('syncSkillsToPower：主力特殊功升級時同步更新所有啟用該功類別的主技能，非主力不升', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vskillpri', '主技能同步');
  const p = c.player;
  const L = w.d.leveling;
  const S = w.d.skills;
  p.realm = 0;
  p.exp = L.expForCap(p, 120);
  const goal = 60;
  // 空手：核心四類為 force／dodge／parry／unarmed。
  p.weapon = () => ({});
  p.skills = {
    force: goal, dodge: goal, parry: goal, unarmed: goal,
    'cloud-whip': 30, 'liuyun-palm': 10, 'paiyun-zhang': 5,
  };
  // 流雲掌同時激發在招架與拳腳；招架主技能原本是等級較高的雲帚，拳腳主技能是流雲掌。
  // 流雲掌升級追平雲帚後，招架的主技能也要同步切換；未列為主力的排雲掌不應被拉升。
  p.enabledSet = {
    parry: ['liuyun-palm', 'cloud-whip'],
    unarmed: ['liuyun-palm', 'paiyun-zhang'],
  };
  p.enabled = { parry: 'cloud-whip', unarmed: 'liuyun-palm' };

  const raised = L.syncSkillsToPower(p, goal);
  assert.ok(raised.includes('liuyun-palm'));
  assert.ok(raised.includes('cloud-whip'));
  assert.ok(p.skills['liuyun-palm'] >= 30, `流雲掌應補上，實際 ${p.skills['liuyun-palm']}`);
  assert.equal(p.skills['paiyun-zhang'], 5, '非該類主力的已激發特殊功不列入');
  assert.ok(!raised.includes('paiyun-zhang'));
  assert.equal(p.enabled.parry, 'liuyun-palm', '流雲掌成為招架最高等後應同步切換招架主技能');
  assert.equal(p.enabled.unarmed, 'liuyun-palm', '拳腳主技能同為流雲掌');
  assert.ok(S.power(p) >= goal, `戰力應追上 ${goal}`);
});

test('syncSkillsToPower：核心基本功全達 cap 仍不足時，才把已激發主力特殊功推過 goal 補至 cap', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vskillcap', '放開上限');
  const p = c.player;
  const L = w.d.leveling;
  const S = w.d.skills;
  p.realm = 0;
  p.exp = L.expForCap(p, 120);
  const cap = S.cap(p);
  assert.equal(cap, 120);
  const goal = Math.floor(cap * 0.8); // 96
  p.weapon = () => ({ weapon: { skill: 'sword' } });
  const coreBasics = ['force', 'dodge', 'parry', 'sword'];
  const activeSpecials = ['taiyi-force', 'cloud-step', 'liuyun-palm'];
  const initial = {
    force: goal, dodge: goal, parry: goal, sword: goal,
    'taiyi-force': 10, 'cloud-step': 10, 'liuyun-palm': 10, 'knight-force': 5,
  };
  const log = [];
  p.skills = new Proxy({ ...initial }, {
    set(obj, key, value) {
      log.push([key, value]);
      obj[key] = value;
      return true;
    },
  });
  p.enabled = { force: 'taiyi-force', dodge: 'cloud-step', parry: 'liuyun-palm' };
  p.enabledSet = undefined;

  const raised = L.syncSkillsToPower(p, goal);
  const lastBefore = (idx, key) => log.slice(0, idx).reverse().find(([k]) => k === key)?.[1] ?? initial[key];
  // 階段二：三個主角特殊功先由 10 補到 goal，才出現第一次核心基本功放開超過 goal。
  const firstBasic = log.findIndex(([k]) => coreBasics.includes(k));
  assert.ok(firstBasic > 0, '基本功先於特殊功階段的紀錄');
  for (const key of activeSpecials) assert.equal(lastBefore(firstBasic, key), goal, `${key} 應先補到 goal`);
  assert.ok(log.slice(firstBasic).some(([k]) => coreBasics.includes(k)));
  // 階段三：核心基本功由 goal 全數補到 cap，戰力仍只有 93 < 96。
  const firstSpecialAboveGoal = log.findIndex(([k, v]) => activeSpecials.includes(k) && v > goal);
  assert.ok(firstSpecialAboveGoal > firstBasic, '主力特殊功要在核心基本功全開到 cap 後才超過 goal');
  for (const key of coreBasics) assert.equal(lastBefore(firstSpecialAboveGoal, key), cap, `${key} 應先補到 cap`);
  assert.ok(log.slice(0, firstSpecialAboveGoal).every(([k, v]) => !activeSpecials.includes(k) || v <= goal), '基本功全滿 cap 前特殊功不得超過 goal');
  assert.ok(log.slice(firstSpecialAboveGoal).every(([k]) => activeSpecials.includes(k)), '放開 cap 後只再補已激發主力特殊功');

  assert.ok(S.power(p) >= goal, `戰力應追上 ${goal}，實際 ${S.power(p)}`);
  for (const key of coreBasics) assert.equal(p.skills[key], cap);
  for (const key of activeSpecials) {
    assert.ok(p.skills[key] > goal && p.skills[key] <= cap, `${key} 應越過 goal 補到 cap 範圍（實際 ${p.skills[key]}）`);
    assert.ok(raised.includes(key));
  }
  assert.equal(p.skills['knight-force'], 5, '未激發特殊功維持原等級');
  assert.ok(!raised.includes('knight-force'));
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

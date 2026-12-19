// v103：技能同步（基本功＋特殊功雨露均霑、低等優先分配）、凡人修仙雙師門與法提瑪經驗升級。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar } from './helpers.js';
import { EXTRA_SECT_WORLDS, SECT_TOTAL_SLOTS, sectLimit } from '../core/realms.js';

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

test('syncSkillsToPower：基本功與特殊功雨露均霑分配，等級越低的功夫分得越多', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vskillphase', '雨露均霑');
  const p = c.player;
  const L = w.d.leveling;
  const S = w.d.skills;
  p.realm = 0;
  p.exp = L.expForCap(p, 120);
  const cap = S.cap(p);
  assert.ok(cap >= 120);
  const goal = 60;
  p.weapon = () => ({ weapon: { skill: 'sword' } });

  const initial = {
    force: 20, dodge: 25, parry: 30, sword: 35, unarmed: 3, blade: 1, literate: 2, pilot: 4,
    'taiyi-force': 5, 'cloud-step': 10, 'liuyun-palm': 8, 'knight-force': 2,
  };
  p.skills = { ...initial };
  p.enabled = { force: 'taiyi-force', dodge: 'cloud-step', parry: 'liuyun-palm' };
  p.enabledSet = undefined;

  const quota = 20;
  const raised = L.syncSkillsToPower(p, goal, quota);

  // 非核心基本功與未激發特殊功 knight-force（初始 2 級）都在階段 0 依最低等優先分到點數
  assert.ok(p.skills['knight-force'] > initial['knight-force'], '低等特殊功 knight-force 應分到點數');
  assert.ok(raised.includes('knight-force'));
  assert.ok(p.skills.blade > initial.blade && p.skills.literate > initial.literate);
  // 越低的功夫分得越多：blade(1) 加點 >= pilot(4) 加點
  assert.ok((p.skills.blade - initial.blade) >= (p.skills.pilot - initial.pilot), '等級較低的功夫應分得更多點數');

  // 核心四類基本功與主力特殊功在階段 1 合併雨露均霑拉升，最終戰力達標且彼此差距不超過 1
  assert.ok(S.power(p) >= goal, `戰力應追上 ${goal}，實際 ${S.power(p)}`);
  const coreAll = ['force', 'dodge', 'parry', 'sword', 'taiyi-force', 'cloud-step', 'liuyun-palm'];
  const coreLevels = coreAll.map((k) => p.skills[k]);
  assert.ok(Math.max(...coreLevels) - Math.min(...coreLevels) <= 1, `核心基本功與主力特殊功應雨露均霑拉齊，實際 ${JSON.stringify(coreLevels)}`);
});

test('syncSkillsToPower：未傳 jumpHint 時，全清單雨露均霑配額為 goal - beforePower', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vskillquota', '預設配額');
  const p = c.player;
  const L = w.d.leveling;
  const S = w.d.skills;
  p.realm = 0;
  p.exp = L.expForCap(p, 120);
  p.weapon = () => ({ weapon: { skill: 'sword' } });
  const goal = 40;
  const initial = { force: goal, dodge: goal, parry: goal, sword: goal, unarmed: 4, blade: 1, literate: 2, pilot: 3, 'knight-force': 2 };
  p.skills = { ...initial };
  p.enabled = {};
  p.enabledSet = undefined;
  const beforePower = S.power(p);
  const expectedQuota = goal - beforePower;
  assert.ok(expectedQuota > 10);
  const raised = L.syncSkillsToPower(p, goal);
  const nonCore = ['unarmed', 'blade', 'literate', 'pilot', 'knight-force'];
  const used = nonCore.reduce((sum, k) => sum + p.skills[k] - initial[k], 0);
  assert.equal(used, expectedQuota, '未指定 jumpHint 時以目標戰力差作為雨露均霑配額');
  assert.ok(nonCore.every((k) => raised.includes(k) && p.skills[k] < goal), '配額由低等基本功與特殊功輪流分攤');
  assert.ok(S.power(p) >= goal);
});

test('syncSkillsToPower：主力特殊功升級時同步更新所有啟用該功類別的主技能，且副特殊功也享配額', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vskillpri', '主技能同步');
  const p = c.player;
  const L = w.d.leveling;
  const S = w.d.skills;
  p.realm = 0;
  p.exp = L.expForCap(p, 120);
  const goal = 60;
  p.weapon = () => ({});
  p.skills = {
    force: goal, dodge: goal, parry: goal, unarmed: goal,
    'cloud-whip': 30, 'liuyun-palm': 10, 'paiyun-zhang': 5,
  };
  p.enabledSet = {
    parry: ['liuyun-palm', 'cloud-whip'],
    unarmed: ['liuyun-palm', 'paiyun-zhang'],
  };
  p.enabled = { parry: 'cloud-whip', unarmed: 'liuyun-palm' };

  const raised = L.syncSkillsToPower(p, goal);
  assert.ok(raised.includes('liuyun-palm'));
  assert.ok(raised.includes('cloud-whip'));
  assert.ok(raised.includes('paiyun-zhang'), '低等副特殊功排雲掌也應雨露均霑分到配額');
  assert.ok(p.skills['paiyun-zhang'] > 5);
  assert.ok(p.skills['liuyun-palm'] >= 30);
  assert.ok(Math.abs(p.skills['liuyun-palm'] - p.skills['cloud-whip']) <= 1, '流雲掌與雲帚應雨露均霑拉齊');
  assert.ok(['liuyun-palm', 'cloud-whip'].includes(p.enabled.parry));
  assert.equal(p.enabled.unarmed, 'liuyun-palm');
  assert.ok(S.power(p) >= goal);
});

test('凡人修仙・人界篇可同時拜師兩門，第三門被拒且總上限為 15 門', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'fanrenb', '雙門修士');
  const p = c.player;
  p.exp = 50000;
  assert.ok(EXTRA_SECT_WORLDS.includes('凡人修仙・人界篇'));
  assert.equal(sectLimit('凡人修仙・人界篇'), 2);
  assert.equal(SECT_TOTAL_SLOTS, 15);

  p.moveTo(w.room('w-fanren-human/huangfeng-hall'));
  await c.cmd('bai 李化元');
  p.moveTo(w.room('w-fanren-human/yanyue-gate'));
  await c.cmd('bai 南宮婉');
  assert.equal(p.sectsInRegion('凡人修仙・人界篇').length, 2, '凡人修仙・人界篇可拜師兩門');

  p.moveTo(w.room('w-fanren-human/luoyun-gate'));
  const third = await c.cmd('bai 呂洛');
  assert.equal(p.sectsInRegion('凡人修仙・人界篇').length, 2, '第三門應被拒絕');
  assert.match(third, /最多|兩/);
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

test('秘笈分類修復：33 本曾誤歸 misc 的秘笈皆為 book、可研讀且背包歸入書冊', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vbookfix', '秘笈驗證');
  const p = c.player;
  p.pot = 5000;
  p.jing = p.maxJing;
  p.exp = w.d.leveling.expForCap(p, 300);
  Object.assign(p.skills, { literate: 30, force: 30, sword: 30, spells: 30 });

  const patchedIds = [
    'w-xiake/jiuyin-page', 'w-xiake/diamond-sutra', 'w-xiake/zhenlong-chess-manual', 'w-xiake/bixue-jinshe-scroll',
    'w-kok/selphysis-codex', 'w-fanren-human/yuanci-shenguang-jade', 'w-fanren-human/feisheng-jade',
    'w-pili/shennong-medical-book', 'w-pili/mingsheng-book', 'w-pili/ningan-book', 'w-pili/hongchen-manual',
    'w-pili/kuanglong-manual', 'w-pili/wujue-manual', 'w-pili/fengzhihen-manual', 'w-pili/jiuyang-manual',
    'w-pili/mori-manual', 'w-pili/minghong-scroll', 'w-pili/chunqiu-scroll', 'w-pili/canglong-codex',
    'w-pili/heijuan-scroll', 'w-pili/borechan-scroll', 'w-pili/tiandigen-manual', 'w-pili/rujiao-wudian',
    'w-pili/xindian-book', 'w-pili/jiulong-sutra', 'w-pili/guchen-manual', 'w-pili/wusheng-manual',
    'w-pili/tianmolu-book', 'w-pili/zhongxing-book', 'w-pili/canshen-manual', 'w-pili/wuliang-qin-score',
    'w-pili/pusayin-manual', 'w-pili/jiuxiao-manual',
  ];
  for (const id of patchedIds) {
    const proto = w.protos.get(id);
    assert.ok(proto, `應存在原型 ${id}`);
    assert.equal(proto.type, 'book', `${id} 應為 book`);
    assert.ok(proto.book?.skill && w.d.skills.defs[proto.book.skill], `${id} 應有有效 book.skill`);
  }

  for (const sampleId of ['w-xiake/jiuyin-page', 'w-pili/fengzhihen-manual', 'w-fanren-human/yuanci-shenguang-jade']) {
    const item = w.clone(sampleId);
    item.moveTo(p);
    const inv = w.d.ui.inv(p);
    const row = inv.items.find((x) => x.key === `@${item.uid}`);
    assert.equal(row?.type, 'book', `${sampleId} 在背包 UI 應歸類為 book`);
    assert.ok(row?.actions?.includes('study'), `${sampleId} 應提供 study 操作`);

    const skillId = item.book.skill;
    const before = p.skills[skillId] || 0;
    const out = await c.cmd(`study ${item.ids[0]}`);
    assert.ok((p.skills[skillId] || 0) > before, `研讀 ${sampleId} 應提升 ${skillId}，輸出：${out}`);
  }
});

test('傳送星門指引：所有 26 區皆有 portalInfo、nav 可尋路星門、地圖與 look 皆標示星門', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vportalinfo', '星門指引');
  const p = c.player;

  for (const [zid] of w.zones) {
    const info = w.d.nav.portalInfo(zid);
    assert.ok(info && info.roomId && w.rooms.has(info.roomId), `${zid} 應有有效 portalInfo.roomId`);
    assert.ok(info.hint && info.hint.length > 0, `${zid} 應有 portalInfo.hint`);
  }

  // 在異界（凡人篇非入口房）查星門與地圖
  p.moveTo(w.room('w-fanren-human/huangfeng-hall'));
  const resolved = w.d.nav.resolve(p, '星門');
  assert.equal(resolved, 'w-fanren-human/qixuan-back', '異界尋路「星門」應指向該世界入口星門房');
  const zmap = w.d.ui.zoneMap('w-fanren-human', p);
  assert.equal(zmap.portalInfo?.roomId, 'w-fanren-human/qixuan-back');
  assert.equal(zmap.rooms.find((r) => r.id === 'w-fanren-human/qixuan-back')?.portal, true);

  // 站在星門房 look 應明確提示傳送星門指令
  p.moveTo(w.room('w-fanren-human/qixuan-back'));
  const lookOut = await c.cmd('look');
  assert.match(lookOut, /portal/, '站在傳送星門房 look 應顯示星門傳送提示');

  // 在德爾塔主星一般地區查星門應指向萬界星門樞紐
  p.moveTo(w.room('capital/plaza'));
  const mainResolved = w.d.nav.resolve(p, '傳送星門');
  assert.equal(mainResolved, 'gate/hall', '主星尋路「傳送星門」應指向萬界星門');
});

test('玩家間轉帳星團幣：支援兩種語法與跨房線上玩家、拒絕給 NPC 且禁轉任務物品', async () => {
  const w = makeWorld();
  const c1 = await newChar(w, 'vgoldgiver', '財神甲');
  const c2 = await newChar(w, 'vgoldrecv', '俠客乙');
  const p1 = c1.player;
  const p2 = c2.player;
  p1.gold = 2000;
  p2.gold = 100;

  // 語法 1：give <數量> 星團幣 to <玩家>（同房）
  let out = await c1.cmd('give 500 星團幣 to vgoldrecv');
  assert.equal(p1.gold, 1500);
  assert.equal(p2.gold, 600);
  assert.match(out, /500.*星團幣/);

  // 語法 2：give <玩家> <數量> 星團幣（跨房線上玩家）
  p2.moveTo(w.room('capital/plaza'));
  out = await c1.cmd('give vgoldrecv 300 星團幣');
  assert.equal(p1.gold, 1200);
  assert.equal(p2.gold, 900);
  assert.match(out, /300.*星團幣/);

  // 拒絕把星團幣轉給 NPC
  p1.moveTo(w.room('capital/plaza'));
  const npc = p1.room().livings().find((l) => !l.isPlayer);
  if (npc) {
    const beforeGold = p1.gold;
    const npcOut = await c1.cmd(`give 100 星團幣 to ${npc.ids[0]}`);
    assert.equal(p1.gold, beforeGold, '不應扣除給 NPC 的星團幣');
    assert.match(npcOut, /其他玩家|不收/);
  }

  // 禁止把 quest 物品給其他玩家
  const qItem = w.clone('capital/knight-charm');
  qItem.flags.add('quest');
  qItem.moveTo(p1);
  const qOut = await c1.cmd(`give ${qItem.ids[0]} to vgoldrecv`);
  assert.equal(qItem.env, p1, '任務物品不應被轉給其他玩家');
  assert.match(qOut, /任務/);
});

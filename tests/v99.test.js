// v99：越級跳級＋大境界瓶頸鎖頂＋百分比推進＋破境緩衝＋小幅越級經驗倍率、
// 辟邪神雷 +40%、w-xiuzhen 丹武減傷、story／cultivate／combat 掛點。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { Player } from '../core/entity.js';
import leveling, {
  REALM_CAPS, MAX_LEAPFROG, MIN_LEAPFROG_DIFF, MIN_DAMAGE_SHARE,
  BREAKTHROUGH_BUFFER, BREAKTHROUGH_BONUS_MAX, MILESTONES, PILL_PROGRESS,
  getRealmInfo, getRealmKey, getCurrentRealmCap, smallGapMultiplier,
} from '../core/daemons/leveling.js';
import { bixieMultiplier, hybridDamageReduction } from '../core/daemons/combat.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

test('境界上限表：458／665／986／1110／1368／1687／4599，含 key／min／next', () => {
  assert.deepEqual(REALM_CAPS.map((r) => r.cap), [458, 665, 986, 1110, 1368, 1687, 4599]);
  assert.deepEqual(REALM_CAPS.map((r) => r.key), ['lianqi_zhuji', 'jiedan', 'yuanying', 'huashen', 'lianxu', 'heti', 'daxing']);
  assert.equal(REALM_CAPS[0].next, 459);
  assert.equal(REALM_CAPS[1].next, 666);
  assert.equal(REALM_CAPS[2].next, 987);
  assert.equal(REALM_CAPS[3].next, 1111);
  assert.equal(getRealmInfo(1).key, 'lianqi_zhuji');
  assert.equal(getRealmInfo(458).key, 'lianqi_zhuji');
  assert.equal(getRealmInfo(459).key, 'jiedan');
  assert.equal(getRealmInfo(666).key, 'yuanying');
  assert.equal(getRealmInfo(987).key, 'huashen');
  assert.equal(getRealmInfo(1111).key, 'lianxu');
  assert.equal(getRealmInfo(1369).key, 'heti');
  assert.equal(getRealmInfo(1688).key, 'daxing');
  assert.equal(getRealmKey(665), 'jiedan');
  assert.equal(getCurrentRealmCap(459), 665);
  assert.equal(getCurrentRealmCap(666), 986);
  assert.equal(getCurrentRealmCap(987), 1110);
  assert.equal(getCurrentRealmCap(1111), 1368);
  assert.equal(getCurrentRealmCap(1369), 1687);
  assert.equal(getCurrentRealmCap(1688), 4599);
  assert.equal(MAX_LEAPFROG, 9);
  assert.equal(MIN_LEAPFROG_DIFF, 10);
  assert.equal(MIN_DAMAGE_SHARE, 0.30);
  assert.equal(BREAKTHROUGH_BUFFER, 5);
  assert.equal(BREAKTHROUGH_BONUS_MAX, 35);
});

test('預設玩家沒有 p.level、isActive=false；ensure 不強制設 level；setLevel 才啟用', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const L = w.d.leveling;
  assert.equal(p.level, null);
  assert.equal(L.isActive(p), false);
  L.ensure(p);
  assert.equal(p.level, null, 'ensure 不可把舊玩家變成 active');
  assert.deepEqual(p.leapfrogClaimed, {});
  assert.equal(p.breakthroughBonus, 0);
  assert.ok(Number.isFinite(L.levelOf(p)), '未啟用時仍可以戰力估算');
  assert.equal(L.setLevel(p, 450), 450);
  assert.equal(L.isActive(p), true);
  assert.equal(L.levelOf(p), 450);
  assert.equal(p.level, 450);
});

test('小幅越級倍率：3→1.5、6→2.0、9→2.5、10→1、2→1', () => {
  assert.equal(smallGapMultiplier(100, 103), 1.5);
  assert.equal(smallGapMultiplier(100, 106), 2.0);
  assert.equal(smallGapMultiplier(100, 109), 2.5);
  assert.equal(smallGapMultiplier(100, 110), 1);
  assert.equal(smallGapMultiplier(100, 102), 1);
  assert.equal(smallGapMultiplier(100, 100), 1);
  const w = makeWorld();
  const L = w.d.leveling;
  assert.equal(L.smallGapMultiplier(100, 103), 1.5);
  assert.equal(L.smallGapMultiplier({ level: 100 }, { level: 106 }), 2.0);
});

test('越級跳級：diff 20、share 1 → 三成即 +6 級（100→106）；常規經驗與回傳欄位完整', () => {
  const w = makeWorld();
  const real = { isPlayer: true, world: w, id: 'lv-test', skills: {}, exp: 0, level: 100, tell() {} };
  const L = w.d.leveling;
  L.ensure(real);
  const enemy = { name: '強敵', protoId: 'lv-test-enemy', level: 120 };
  const res = L.onEnemyDefeated(real, enemy, 1);
  assert.equal(res.leaped, true);
  assert.equal(res.rawJump, 6);
  assert.equal(res.target, 106);
  assert.equal(res.capped, false);
  assert.equal(res.overflow, 0);
  assert.equal(res.realmKey, 'lianqi_zhuji');
  assert.equal(real.level, 106);
  assert.ok(res.regularExp > 0, '非 combat 來源會加常規經驗');
  assert.ok(real.exp >= res.regularExp, '跳級後經驗應不低於常規經驗');
  assert.ok(w.d.skills.cap(real) >= 106, '跳級後 p.exp 應同步補齊至目標等級上限');
  assert.deepEqual(real.leapfrogClaimed.lianqi_zhuji, ['lv-test-enemy']);
  assert.equal(res.multiplier, 1);
});

test('傷害占比：0.5 → +3；0.29 不跳；diff 9 不跳；diff 10 邊界 +3；剛達門檻至少 +1；單次上限 9', () => {
  const w = makeWorld();
  const L = w.d.leveling;
  const mk = (level) => ({ isPlayer: true, world: w, id: `share-${level}`, skills: {}, exp: 0, level, tell() {} });
  let p = mk(200);
  let r = L.onEnemyDefeated(p, { name: '甲', protoId: 'a', level: 220 }, 0.5);
  assert.equal(r.leaped, true);
  assert.equal(r.rawJump, 3);
  assert.equal(p.level, 203);

  p = mk(200);
  r = L.onEnemyDefeated(p, { name: '乙', protoId: 'b', level: 220 }, 0.29);
  assert.equal(r.leaped, false);
  assert.equal(p.level, 200);
  assert.equal(r.rawJump, 0);

  p = mk(200);
  r = L.onEnemyDefeated(p, { name: '丙', protoId: 'c', level: 209 }, 1);
  assert.equal(r.leaped, false);
  assert.equal(p.level, 200);

  p = mk(200);
  r = L.onEnemyDefeated(p, { name: '丁', protoId: 'd', level: 210 }, 1);
  assert.equal(r.leaped, true);
  assert.equal(r.rawJump, 3);
  assert.equal(p.level, 203);

  p = mk(100);
  r = L.onEnemyDefeated(p, { name: '巨獸', protoId: 'big', level: 500 }, 1);
  assert.equal(r.leaped, true);
  assert.equal(r.rawJump, 9);
  assert.equal(p.level, 109);

  p = mk(200);
  r = L.onEnemyDefeated(p, { name: '戊', protoId: 'e', level: 210 }, 0.3);
  assert.equal(r.rawJump, 1, '剛達等級差與占比門檻，至少跳 1 級');

  p = mk(200);
  r = L.onEnemyDefeated(p, { name: '己', protoId: 'f', level: 230 }, 1);
  assert.equal(r.rawJump, 9, '等級差 30 正好到上限');
});

test('同敵人同一境界只跳一次；不同敵人可再跳；換境界後同一 protoId 可再計', () => {
  const w = makeWorld();
  const L = w.d.leveling;
  const p = { isPlayer: true, world: w, id: 'claim-test', skills: {}, exp: 0, level: 100, tell() {} };
  const e = { name: '老對手', protoId: 'same-enemy', level: 120 };
  const r1 = L.onEnemyDefeated(p, e, 1);
  assert.equal(r1.leaped, true);
  assert.equal(p.level, 106);
  const r2 = L.onEnemyDefeated(p, e, 1);
  assert.equal(r2.leaped, false);
  assert.equal(p.level, 106);
  assert.deepEqual(p.leapfrogClaimed.lianqi_zhuji, ['same-enemy']);
  const r3 = L.onEnemyDefeated(p, { name: '新對手', protoId: 'other-enemy', level: 130 }, 1);
  assert.equal(r3.leaped, true);
  assert.equal(p.level, 113);
  // 換境界：同一 protoId 可在新境界再跳一次
  p.level = 459;
  const r4 = L.onEnemyDefeated(p, { name: '老對手', protoId: 'same-enemy', level: 500 }, 1);
  assert.equal(r4.leaped, true);
  assert.equal(r4.realmKey, 'jiedan');
  assert.ok(p.leapfrogClaimed.jiedan.includes('same-enemy'));
});

test('大境界瓶頸鎖頂：L450→458、L660→665、L980→986；溢出轉破境契機', () => {
  const w = makeWorld();
  const L = w.d.leveling;
  const mk = (level) => ({ isPlayer: true, world: w, id: `cap-${level}`, skills: {}, exp: 0, level, tell() {} });
  for (const [start, enemyLevel, cap, overflow] of [[450, 520, 458, 1], [660, 900, 665, 4], [980, 1100, 986, 3]]) {
    const p = mk(start);
    const r = L.onEnemyDefeated(p, { name: '高階強敵', protoId: `cap-e-${start}`, level: enemyLevel }, 1);
    assert.equal(r.leaped, true);
    assert.equal(r.capped, true);
    assert.equal(r.target, cap);
    assert.equal(r.overflow, overflow);
    assert.equal(p.level, cap, '不得跨出當前境界 cap');
    assert.equal(p.breakthroughBonus, Math.min(35, overflow * 2));
    assert.ok(p.breakthroughBonus <= 35);
  }
  // 超出 cap 的 level 也不能再被越級推上去
  const p2 = mk(458);
  const r2 = L.onEnemyDefeated(p2, { name: '更強敵', protoId: 'over-cap', level: 800 }, 1);
  assert.equal(r2.capped, true);
  assert.equal(p2.level, 458);
  assert.equal(p2.breakthroughBonus, 18, '溢出 9 級轉 18% 契機');
  L.onEnemyDefeated(p2, { name: '更強敵二', protoId: 'over-cap-2', level: 800 }, 1);
  assert.equal(p2.breakthroughBonus, 35, '累積後封頂 35');
});

test('advanceRealmPercent：結丹 459 的 20% → +41（→500）；鎖頂；min 1 級',
  () => {
    const w = makeWorld();
    const L = w.d.leveling;
    const p = { isPlayer: true, world: w, id: 'pct-test', skills: {}, exp: 0, level: 459, tell() {} };
    const r = L.advanceRealmPercent(p, 0.20);
    assert.equal(r.from, 459);
    assert.equal(r.gain, 41);
    assert.equal(r.to, 500);
    assert.equal(p.level, 500);
    assert.equal(r.capped, false);
    // 鎖頂：650 + round(206*0.2)=41 → 691 >= 665 → 665、overflow 26
    p.level = 650;
    const r2 = L.advanceRealmPercent(p, 0.20);
    assert.equal(r2.capped, true);
    assert.equal(r2.to, 665);
    assert.equal(p.level, 665);
    assert.equal(r2.overflow, 26);
    assert.equal(p.breakthroughBonus, 35);
    // 0 百分比仍至少 1 級
    p.level = 500;
    const r3 = L.advanceRealmPercent(p, 0);
    assert.equal(r3.gain, 1);
    assert.equal(p.level, 501);
  });

test('主線里程碑：xutian 20%、yuanci 25%、hulaoguai 30%；未啟用 level 的玩家不受影響', () => {
  const w = makeWorld();
  const L = w.d.leveling;
  assert.equal(MILESTONES['w-fanren-xutian'], 0.20);
  assert.equal(MILESTONES['w-fanren-yuanci'], 0.25);
  assert.equal(MILESTONES['w-fanren-hulaoguai'], 0.30);
  const p = { isPlayer: true, world: w, id: 'ms-test', skills: {}, exp: 0, level: 459, tell() {} };
  const r1 = L.onStoryComplete(p, 'w-fanren-xutian');
  assert.equal(r1.gain, 41);
  assert.equal(p.level, 500);
  const r2 = L.onStoryComplete(p, 'w-fanren-yuanci');
  assert.equal(r2.gain, 52);
  assert.equal(p.level, 552);
  const r3 = L.onStoryComplete(p, 'w-fanren-hulaoguai');
  assert.equal(r3.gain, 62);
  assert.equal(p.level, 614);
  assert.equal(L.onStoryComplete(p, 'not-a-milestone').skipped, true);
  const inactive = { isPlayer: true, world: w, id: 'ms-inactive', skills: {}, exp: 0, level: null, tell() {} };
  const r4 = L.onStoryComplete(inactive, 'w-fanren-xutian');
  assert.equal(r4.skipped, true);
  assert.equal(inactive.level, null);
});

test('丹藥推進：結金丹 15%、降塵丹 20%、化神丹／補天丹 25%；接受 id／中文名', () => {
  const w = makeWorld();
  const L = w.d.leveling;
  assert.equal(PILL_PROGRESS['zhuji-dan'], 0.15);
  assert.equal(PILL_PROGRESS['jiangchen-dan'], 0.20);
  assert.equal(PILL_PROGRESS['huashen-dan'], 0.25);
  const p = { isPlayer: true, world: w, id: 'pill-test', skills: {}, exp: 0, level: 459, tell() {} };
  let r = L.onPill(p, 'w-fanren-human/zhuji-dan');
  assert.equal(r.percent, 0.15);
  assert.equal(r.from, 459);
  assert.equal(r.gain, 31); // round(206*0.15)=31
  assert.equal(p.level, 490);
  r = L.onPill(p, '降塵丹');
  assert.equal(r.percent, 0.20);
  assert.equal(p.level, 531);
  r = L.onPill(p, 'w-fanren-human/huashen-dan');
  assert.equal(r.percent, 0.25);
  assert.equal(p.level, 583);
  r = L.onPill(p, '補天丹');
  assert.equal(r.percent, 0.25);
  assert.equal(p.level, 635);
  assert.equal(L.onPill(p, 'not-a-pill').skipped, true);
  const inactive = { isPlayer: true, world: w, id: 'pill-inactive', skills: {}, exp: 0, level: null, tell() {} };
  assert.equal(L.onPill(inactive, 'zhuji-dan').skipped, true);
});

test('破境緩衝：onRealmBreakthrough（666→671）與 onBreakthrough（1108→1110）皆不跨 cap', () => {
  const w = makeWorld();
  const L = w.d.leveling;
  const p = { isPlayer: true, world: w, id: 'bt-test', skills: {}, exp: 0, level: 666, tell() {} };
  let r = L.onRealmBreakthrough(p, 666, 666);
  assert.equal(r.from, 666);
  assert.equal(r.to, 671);
  assert.equal(r.buffer, 5);
  assert.equal(p.level, 671);
  p.level = 986;
  r = L.onRealmBreakthrough(p, 980, 986);
  assert.equal(r.to, 986, '不可跨出元嬰 cap 986');
  assert.equal(r.buffer, 0);
  p.level = 1108;
  r = L.onBreakthrough(p);
  assert.equal(r.to, 1110);
  assert.equal(p.level, 1110, '化神 cap 1110');
  const inactive = { isPlayer: true, world: w, id: 'bt-inactive', skills: {}, exp: 0, level: null, tell() {} };
  assert.equal(L.onRealmBreakthrough(inactive).skipped, true);
  assert.equal(inactive.level, null);
});

test('玩家持久化：level／leapfrogClaimed／breakthroughBonus 存讀；舊存檔仍為 null', () => {
  const w = makeWorld();
  const c0 = { player: null };
  const p = { isPlayer: true, world: w, id: 'persist-test', name: '測試者', gender: 'male', skills: {}, exp: 0, level: 450, leapfrogClaimed: { lianqi_zhuji: ['x'] }, breakthroughBonus: 12, tell() {} };
  Object.setPrototypeOf(p, Player.prototype);
  p.world = w;
  // 以 newChar 拿完整玩家會更穩；直接從 Player 建構的資料驗證 toJSON/fromJSON 亦可
  const base = new Player(w, {
    id: 'persist-test-2', name: '測試者二', gender: 'male', pwHash: 'x',
    level: 450, leapfrogClaimed: { lianqi_zhuji: ['x'] }, breakthroughBonus: 12,
  });
  assert.equal(base.level, 450);
  assert.deepEqual(base.leapfrogClaimed, { lianqi_zhuji: ['x'] });
  assert.equal(base.breakthroughBonus, 12);
  const data = base.toJSON();
  assert.equal(data.level, 450);
  assert.deepEqual(data.leapfrogClaimed, { lianqi_zhuji: ['x'] });
  assert.equal(data.breakthroughBonus, 12);
  const back = Player.fromJSON(w, data);
  assert.equal(back.level, 450);
  assert.deepEqual(back.leapfrogClaimed, { lianqi_zhuji: ['x'] });
  assert.equal(back.breakthroughBonus, 12);
  const fresh = Player.fromJSON(w, { id: 'fresh-level', name: '新人', gender: 'male', pwHash: 'x' });
  assert.equal(fresh.level, null);
  assert.deepEqual(fresh.leapfrogClaimed, {});
  assert.equal(fresh.breakthroughBonus, 0);
});

test('combat 真實擊殺：p.level=100 殺 120 級 NPC → 觸發跳級（106）且經驗倍率生效', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const L = w.d.leveling;
  L.setLevel(p, 100);
  const npc = w.clone('w-xiake/mao-shiba');
  npc.level = 120;
  npc.moveTo(p.room());
  npc.hp = 1;
  w.d.combat.die(npc, p);
  assert.equal(p.level, 106, '真實擊殺走 die → onEnemyDefeated');
  assert.ok(p.leapfrogClaimed.lianqi_zhuji.includes(npc.protoId));
  assert.ok(p.exp > 0, 'combat.reward 已加 exp');
});

test('combat 傷害占比：玩家 100／其他 100 → 50% 傷害占比 → +3 級；低於 30% 不跳', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const L = w.d.leveling;
  L.setLevel(p, 100);
  const npc = w.clone('w-xiake/mao-shiba');
  npc.level = 120;
  npc.moveTo(p.room());
  npc.hp = npc.maxHp;
  const other = w.clone('w-xiake/mao-shiba');
  other.level = 120;
  other.moveTo(p.room());
  w.d.combat.receiveDamage(npc, 100, p);
  w.d.combat.receiveDamage(npc, 100, other);
  assert.equal(npc.damageBy[p.id], 100);
  assert.equal(npc.damageBy.other, 100);
  assert.equal(npc.damageTotal, 200);
  npc.hp = 1;
  w.d.combat.die(npc, p);
  assert.equal(p.level, 103, '50% 傷害占比 → floor(20 × 0.3 × 0.5) = +3 級');
});

test('combat 傷害占比：玩家 100、其他 300 → 25% < 30%，即使最後一擊也不跳', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const L = w.d.leveling;
  L.setLevel(p, 100);
  const npc = w.clone('w-xiake/mao-shiba');
  npc.level = 120;
  npc.moveTo(p.room());
  npc.hp = npc.maxHp;
  const other = w.clone('w-xiake/mao-shiba');
  other.level = 120;
  other.moveTo(p.room());
  w.d.combat.receiveDamage(npc, 100, p);
  w.d.combat.receiveDamage(npc, 300, other);
  assert.equal(npc.damageTotal, 400);
  npc.hp = 1;
  w.d.combat.die(npc, p);
  assert.equal(p.level, 100, '25% < 30% 不跳級');
  assert.equal(L.smallGapMultiplier(100, 120), 1);
});

test('combat.reward 小幅越級倍率對所有玩家生效（未設 level 自動依 skills.power 回退）', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const L = w.d.leveling;
  const mk = (lvl) => { const n = w.clone('w-xiake/mao-shiba'); n.level = lvl; return n; };
  // 預設 level === null，無武功時 skills.power(p) === 5
  p.exp = 0;
  const beforeDefault = p.exp;
  w.d.combat.reward(p, mk(11), null, 1);
  const gainDefault = p.exp - beforeDefault;

  // 明設 level = 11（同級 diff = 0，無越級倍率）
  L.setLevel(p, 11);
  p.exp = 0;
  const beforeSame = p.exp;
  w.d.combat.reward(p, mk(11), null, 1);
  const gainSame = p.exp - beforeSame;

  // 明設 level = 5（diff = 6，應與預設 level === null 一致）
  L.setLevel(p, 5);
  p.exp = 0;
  const beforeExplicit = p.exp;
  w.d.combat.reward(p, mk(11), null, 1);
  const gainExplicit = p.exp - beforeExplicit;

  assert.equal(L.smallGapMultiplier(5, 11), 2.0);
  assert.equal(gainDefault, gainExplicit, '未設 level 應與明設同級時獲得相同越級倍率');
  assert.ok(gainDefault >= Math.round(gainSame * 1.9) && gainDefault <= Math.round(gainSame * 2.1), `同級 ${gainSame}／越級 ${gainDefault} 應約 2 倍`);
  assert.ok(gainSame > 0);
});

test('辟邪神雷 +40%：已學辟邪對棄天帝／魔類 1.4、對普通 1；未學一律 1', () => {
  const w = makeWorld();
  const c = { player: null };
  const learned = { isPlayer: true, world: w, skills: { 'bixie-shenlei': 1 } };
  const noSkill = { isPlayer: true, world: w, skills: {} };
  const qitiandi = w.protos.get('w-pili/qitiandi-true') || { protoId: 'w-pili/qitiandi-true', name: '棄天帝本體' };
  const normal = w.protos.get('w-xiake/mao-shiba') || { protoId: 'w-xiake/mao-shiba', name: '茅十八' };
  assert.equal(bixieMultiplier(learned, qitiandi), 1.4);
  assert.equal(bixieMultiplier(learned, { protoId: 'w-pili/qitiandi-true', name: '棄天帝本體' }), 1.4);
  assert.equal(bixieMultiplier(learned, { protoId: 'custom/demon', name: '魔將', flags: ['demon'] }), 1.4);
  assert.equal(bixieMultiplier(learned, normal), 1);
  assert.equal(bixieMultiplier(noSkill, qitiandi), 1);
  assert.equal(bixieMultiplier({ isPlayer: false, skills: { 'bixie-shenlei': 1 } }, qitiandi), 1);
  assert.equal(w.d.combat.bixieMultiplier(learned, qitiandi), 1.4);
});

test('w-xiuzhen 丹武減傷：helper 生效於 w-xiuzhen，其他區域為 0；receiveDamage 實際減傷', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const F = w.d.fanren;
  const oldHybrid = F?.hybridDamageReduction;
  const oldMartial = F?.martialResistance;
  try {
    if (F) {
      F.hybridDamageReduction = () => 0.25;
      F.martialResistance = () => 250;
    }
    const xiuzhenRoom = w.zones.get('w-xiuzhen')?.rooms?.find((r) => !r.has('safe'))?.id || w.zones.get('w-xiuzhen')?.rooms?.[0]?.id;
    assert.ok(xiuzhenRoom, 'w-xiuzhen 有房間');
    goto(w, p, xiuzhenRoom);
    assert.equal(hybridDamageReduction(p), 0.25);
    const attacker = w.clone('w-xiake/mao-shiba');
    attacker.moveTo(p.room());
    p.hp = p.maxHp;
    const before = p.hp;
    w.d.combat.receiveDamage(p, 100, attacker);
    const lost = before - p.hp;
    assert.ok(lost >= 1 && lost <= 80, `w-xiuzhen 減傷後損失 ${lost}（100 × 0.75 附近）`);
    // 其他區域：0
    const otherRoom = w.zones.get('w-xiake')?.rooms?.find((r) => !r.has('safe'))?.id;
    goto(w, p, otherRoom);
    assert.equal(hybridDamageReduction(p), 0);
  } finally {
    if (F) {
      if (oldHybrid === undefined) delete F.hybridDamageReduction; else F.hybridDamageReduction = oldHybrid;
      if (oldMartial === undefined) delete F.martialResistance; else F.martialResistance = oldMartial;
    }
  }
});

test('story.advance 完成主線里程碑會推進 20%（w-fanren-xutian）；leveling 指令設定與顯示', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const L = w.d.leveling;
  L.setLevel(p, 459);
  const line = w.d.story.lines.get('w-fanren-xutian');
  assert.ok(line, 'w-fanren-xutian 存在');
  p.quests.lines[line.id] = { step: line.steps.length - 1, n: 0 };
  w.d.story.advance(p, line);
  assert.equal(p.level, 500, '完成 w-fanren-xutian 的 20% 里程碑：459→500');
  assert.ok(p.quests.linesDone.includes('w-fanren-xutian'));
  const out = strip(await c.cmd('leveling'));
  assert.match(out, /境界進度/);
  assert.match(out, /結丹/);
  assert.match(out, /上限/);
  assert.match(out, /破境契機/);
  await c.cmd('leveling set 450');
  assert.equal(p.level, 450);
});

test('境界百分比／跳級後破境契機可用於突破成功率；成功後 +5 級緩衝並清空 bonus', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const L = w.d.leveling;
  L.setLevel(p, 100);
  p.exp = 2000;
  p.maxNeili = 120;
  p.attrs.con = 30;
  p.attrs.luck = 30;
  p.hp = p.maxHp;
  p.breakthroughBonus = 35;
  let seenChance = 0;
  const origChance = w.rng.chance;
  w.rng.chance = (ch) => { seenChance = ch; return false; };
  await c.cmd('breakthrough');
  w.rng.chance = origChance;
  assert.equal(p.realm, 0, '此次突破失敗');
  assert.ok(seenChance > 0.5, `突破率應吃到 +35%：${seenChance}`);
  assert.ok(seenChance <= 0.95);
  // 成功：level 100 + 5 級緩衝（且不跨 458 cap）
  p.hp = p.maxHp;
  p.exp = 2000;
  p.maxNeili = 120;
  p.breakthroughBonus = 35;
  w.rng.chance = () => true;
  await c.cmd('breakthrough');
  w.rng.chance = origChance;
  assert.equal(p.realm, 1, '成功突破至練氣');
  assert.equal(p.level, 105, '100 → +5 級緩衝');
  assert.equal(p.breakthroughBonus, 0, '成功後清空破境契機');
});

test('world.validate 仍乾淨；leveling daemon／command 已註冊；v99 不影響 v95 戰鬥 clamp', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), []);
  assert.ok(w.d.leveling);
  assert.ok(w.cmds.has('leveling'));
  assert.ok(w.cmds.has('跳級'));
  assert.equal(w.d.leveling.getCurrentRealmCap(450), 458);
  assert.equal(typeof w.d.combat.bixieMultiplier, 'function');
  assert.equal(typeof w.d.combat.hybridDamageReduction, 'function');
});

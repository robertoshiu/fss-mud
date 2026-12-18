// v63：459 級重構的共通底層——九階境界、45 層試煉塔、tier 6/7 掉落、L180–449 高階任務池。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { REALMS, NO_FAMILY_RANKS } from '../core/realms.js';
import { SECT_TARGETS, BOUNTIES } from '../core/content/quests.js';
import { SECT_GEAR } from '../core/content/sect-gear.js';
import {
  BAND_COUNT, LOOT_TIERS, bandOf, tierOf, lootTierOf, gearLevel,
} from '../core/content/level-loot.js';
import tower from '../core/content/zones/tower.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const TIER_BANDS = [180, 210, 240, 270, 300, 330, 360, 390, 420];

test('九階修真境界：煉虛／合體／大乘的 exp、mult、attrBonus、basicBonus 與 459 級參考', () => {
  assert.equal(REALMS.length, 9, '凡人到化神 6 階＋煉虛／合體／大乘 3 階');
  assert.deepEqual(REALMS.map((r) => r.id), ['mortal', 'lianqi', 'zhuji', 'jindan', 'yuanying', 'huashen', 'lianxu', 'heti', 'daxing']);
  assert.deepEqual(REALMS.map((r) => r.name), ['凡人', '練氣', '築基', '金丹', '元嬰', '化神', '煉虛', '合體', '大乘']);
  assert.deepEqual(REALMS.map((r) => r.exp), [0, 1000, 10000, 60000, 250000, 1000000, 2500000, 5000000, 9000000]);
  assert.deepEqual(REALMS.map((r) => r.mult), [1.0, 1.1, 1.15, 1.25, 1.35, 1.45, 1.55, 1.65, 1.8]);
  for (const r of REALMS) {
    assert.equal(r.basicBonus, Math.round((r.mult - 1) * 100) / 100, `${r.name} basicBonus = mult - 1`);
    assert.ok(r.attrBonus >= 0, `${r.name} attrBonus 存在`);
    if (r.id !== 'mortal') assert.ok(r.attrBonus >= 2 * r.basicBonus - 1e-9, `${r.name} attrBonus 不低於原本兩倍趨勢`);
  }
  // 原始經驗曲線的參考點：L459 ≈ 9,670,257；大乘門檻 9,000,000 的 raw 立方根約 448。
  // 設計書的 9,670,257 是參考值（公式 exp=(L³−1000)/10 的 459 級為 9,670,158，差約 100）。
  assert.ok(Math.abs((459 ** 3 - 1000) / 10 - 9670257) <= 100, 'L459 raw exp 約 9,670,257');
  assert.equal(Math.round(Math.cbrt(9670257 * 10 + 1000)), 459);
  assert.ok(Math.cbrt(9000000 * 10 + 1000) > 448 && Math.cbrt(9000000 * 10 + 1000) < 449, '大乘 exp 的 raw 曲線約 448–449');
  for (const [i, r] of REALMS.entries()) {
    assert.ok(r.neili >= 0 && r.hp >= 0 && r.jing >= 0, `${i} ${r.name} 資源欄位`);
    assert.ok(r.exp >= (REALMS[i - 1]?.exp ?? 0), `${r.name} exp 單調`);
  }
  for (let i = 6; i < 9; i++) {
    assert.ok(REALMS[i].item, `${REALMS[i].name} 有突破材料 key`);
    assert.ok(REALMS[i].trial, `${REALMS[i].name} 有 trial key`);
  }
  assert.equal(NO_FAMILY_RANKS.length, 9, '無門無派的稱號也涵蓋九階');
  assert.equal(REALMS.length, 9);
});

test('新境界可實際突破，且沿用既有材料／天劫不出錯；高階 NPC 與稱號也對應九階', async () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], '世界驗證乾淨');
  for (let i = 6; i < 9; i++) {
    const r = REALMS[i];
    assert.ok(w.protos.has(r.trial), `${r.name} 的 trial ${r.trial} 存在`);
    const item = [...w.protos.values()].find((x) => x.pill?.effect === 'realm' && x.pill.realm === r.item);
    assert.ok(item, `${r.name} 的突破材料 ${r.item} 存在於世界`);
  }
  assert.equal(w.d.rank.rankNameFor('knight', 8), '大乘仙人');
  assert.equal(w.d.rank.rankNameFor(null, 8), '大乘仙人');
  assert.equal(w.d.rank.rankNameFor('knight', 6), '煉虛宗師');
  assert.equal(w.d.rank.rankNameFor('knight', 7), '合體至尊');
  // NPC 境界：300+ → 煉虛、400+ → 合體、450 → 大乘（塔守關者換算）。
  assert.equal(w.clone('tower/g45').realm, 8, 'L450 守關者是大乘');
  assert.equal(w.clone('tower/g40').realm, 7, 'L401 守關者是合體');
  assert.equal(w.clone('tower/g31').realm, 6, 'L312 守關者是煉虛');

  const c = await newChar(w, 'realmup', '破境測');
  const p = c.player;
  p.exp = 9000000;
  p.maxNeiliBase = 20000;
  p.trials = {};
  p.realm = 5;
  for (let i = 0; i < 3; i++) w.clone('common/comet-core').moveTo(p);
  const origChance = w.rng.chance;
  w.rng.chance = () => true;
  try {
    for (const [i, name] of [[6, '煉虛'], [7, '合體'], [8, '大乘']]) {
      p.level = Math.max(p.level || 0, REALMS[i].minLevel || 1);
      p.trialPassed = REALMS[i].id; // 模擬已通過該階星劫（實際天劫見下）
      p.hp = p.maxHp;
      p.exp = REALMS[i].exp;
      const out = strip(await c.cmd('breakthrough'));
      assert.equal(p.realm, i, `突破到${name}：${out}`);
      assert.match(out, new RegExp(`突破到了「${name}」境界`));
    }
    assert.equal(p.realm, 8, '連續突破至大乘');
  } finally {
    w.rng.chance = origChance;
  }
});

test('試煉塔擴至 45 層：每層房間／守關者／出口／樓層鎖與守關者 L16→L450', async () => {
  assert.equal(Object.keys(tower.rooms).length, 46, '大廳＋45 層');
  assert.equal(Object.keys(tower.npcs).length, 46, '塔守＋45 位守關者');
  let prev = null;
  for (let n = 1; n <= 45; n++) {
    const room = tower.rooms[`f${n}`];
    const g = tower.npcs[`g${n}`];
    assert.ok(room, `f${n} 存在`);
    assert.ok(g, `g${n} 存在`);
    assert.equal(room.floor, n);
    assert.equal(room.spawns[0].npc, `g${n}`);
    assert.equal(room.spawns[0].max, 1);
    assert.equal(room.exits.down, n === 1 ? 'hall' : `f${n - 1}`);
    if (n < 45) assert.equal(room.exits.up, `f${n + 1}`);
    else assert.equal(room.exits.up, undefined, '第 45 層是塔頂，沒有再往上的出口');
    assert.ok(room.details && Object.keys(room.details).length === 1, `f${n} 有可 look 的細節`);
    // 每五層一位首領、第四位為菁英；其餘守關者沒有額外 abilities（沿用既有塔的節奏）。
    if (n % 5 === 4 || n % 5 === 0) assert.ok(g.abilities.length >= 1, `g${n} 菁英／首領技能`);
    if (prev != null) {
      assert.ok(g.level > prev, `g${n} 等級 ${g.level} 高於前一層 ${prev}`);
      assert.ok(g.level - prev >= 9 && g.level - prev <= 10, `g${n} 每層約 +10（${prev}→${g.level}）`);
    }
    prev = g.level;
  }
  assert.equal(tower.npcs.g1.level, 16, '第 1 層 L16');
  assert.equal(tower.npcs.g45.level, 450, '第 45 層 L450');
  assert.equal(tower.npcs.g30.level, 302, '第 30 層已依新公式延伸到 L302');
  assert.deepEqual(tower.rooms.f45.exits, { down: 'f44' });
  assert.deepEqual(tower.rooms.f1.exits, { down: 'hall', up: 'f2' });
  assert.match(tower.npcs.keeper.ask['試煉|規則|塔'], /四十五層/);
  assert.equal(tower.rooms.hall.exits.up, 'f1');

  // 實際世界：驗證乾淨、45 層房間可生成／有守關者、塔頂可透過塔 daemon 給稱號與獎勵。
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], '45 層塔內容 validate 乾淨');
  assert.ok(w.room('tower/f45'));
  assert.ok(w.room('tower/f45').spawns.some((s) => (s.id || s.npc) === 'tower/g45'));
  assert.equal(w.d.nav.spawnRoomOf('tower/g45'), 'tower/f45');

  const c = await newChar(w, 'towerup', '登塔測');
  const p = c.player;
  p.tower = 44;
  p.titles = [];
  p.title = '';
  const beforeExp = p.exp;
  w.d.tower.onKill(p, w.clone('tower/g45'));
  assert.equal(p.tower, 45, '首次擊殺第 45 層守關者後 tower 更新為 45');
  assert.ok(p.titles.includes('登塔者'), '登頂第 45 層取得登塔者稱號');
  assert.ok(p.inv.some((i) => i.protoId === 'common/comet-core'), '第 45 層里程碑給彗星核晶');
  assert.ok(p.exp > beforeExp, '通關給經驗');
});

test('掉落 tier 6（傳說 L300+）與 tier 7（神話 L400+）：實際覆蓋高階守關者、不破壞既有 SECT_GEAR 防具', () => {
  assert.equal(BAND_COUNT, 7);
  assert.equal(LOOT_TIERS.length, 7);
  assert.deepEqual(LOOT_TIERS.map((t) => t.tier), [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(LOOT_TIERS[5].name, '傳說');
  assert.equal(LOOT_TIERS[5].min, 300);
  assert.equal(LOOT_TIERS[6].name, '神話');
  assert.equal(LOOT_TIERS[6].min, 400);
  assert.equal(bandOf(299), 4, '160–299 仍在英雄帶');
  assert.equal(bandOf(300), 5, '300 起是傳說帶');
  assert.equal(bandOf(399), 5);
  assert.equal(bandOf(400), 6, '400 起是神話帶');
  assert.equal(bandOf(450), 6);
  assert.equal(tierOf(300), 6);
  assert.equal(tierOf(400), 7);
  assert.equal(lootTierOf(450).name, '神話');

  // 新防具來源仍全部沿用既有 SECT_GEAR（數量由資料檔決定，目前 420 件），只在 level-loot 裡把部分高階防具的建議等級移到新帶。
  const gearCount = Object.keys(SECT_GEAR).length;
  assert.ok(gearCount >= 340, `SECT_GEAR 至少 340 件（目前 ${gearCount}）`);
  const byBand = {};
  for (const [id, it] of Object.entries(SECT_GEAR)) {
    const b = bandOf(gearLevel(it));
    (byBand[b] ??= []).push(id);
  }
  assert.equal(Object.values(byBand).reduce((s, a) => s + a.length, 0), gearCount, '全部 SECT_GEAR 都有帶位');
  assert.ok(byBand[5]?.length >= 10, '傳說帶有實際新防具來源');
  assert.ok(byBand[6]?.length >= 10, '神話帶有實際新防具來源');
  assert.ok(byBand[5].every((id) => tierOf(gearLevel(SECT_GEAR[id])) === 6));
  assert.ok(byBand[6].every((id) => tierOf(gearLevel(SECT_GEAR[id])) === 7));

  // 實際世界：L312 守關者掉傳說帶新防具；L450 星辰主宰掉神話帶新防具（且可撿到既有裝備、消耗品）。
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], '世界驗證乾淨');
  const gearTier = (p, tier) => (p.drops || [])
    .map((d) => w.resolveId(p.zone, d.item))
    .filter((id) => SECT_GEAR[id])
    .some((id) => tierOf(gearLevel(SECT_GEAR[id])) === tier);
  const g31 = w.protos.get('tower/g31');
  const g45 = w.protos.get('tower/g45');
  assert.equal(g31.level, 312);
  assert.equal(g45.level, 450);
  assert.ok(gearTier(g31, 6), 'L312 虛空劍影掉傳說帶新防具');
  assert.ok(gearTier(g45, 7), 'L450 星辰主宰掉神話帶新防具');
  assert.ok((g45.drops || []).length > 3, '高階守關者仍有一整組裝備／消耗品掉落');
  assert.equal(bandOf(g31.level), 5);
  assert.equal(bandOf(g45.level), 6);
});

test('L180–449 任務池：每 30 級帶 4–6 個可選目標，target id 存在、高階 count 1、排除自己門派師父', async () => {
  const w = makeWorld();
  assert.ok(SECT_TARGETS.length > 109, `SECT_TARGETS 由 109 增至 ${SECT_TARGETS.length}`);
  assert.ok(BOUNTIES.length > 73, `BOUNTIES 由 73 增至 ${BOUNTIES.length}`);
  // 每 30 級帶覆蓋（min 落在帶內計）：180–209、210–239、…、420–449。
  for (const start of TIER_BANDS) {
    const ts = SECT_TARGETS.filter((t) => t.min >= start && t.min <= start + 29);
    const bs = BOUNTIES.filter((t) => t.min >= start && t.min <= start + 29);
    assert.ok(ts.length >= 4 && ts.length <= 6, `${start}–${start + 29} 師門目標 ${ts.length} 個（4–6）`);
    assert.ok(bs.length >= 4 && bs.length <= 6, `${start}–${start + 29} 懸賞 ${bs.length} 張（4–6）`);
  }
  // target id 唯一且存在；高階擊殺目標 count 1、unit/verb 與懸賞欄位完整。
  const tid = SECT_TARGETS.map((t) => t.target);
  assert.equal(new Set(tid).size, tid.length, '師門目標 target id 不重複');
  const bid = BOUNTIES.map((b) => b.target);
  assert.equal(new Set(bid).size, bid.length, '懸賞 target id 不重複');
  for (const t of SECT_TARGETS) {
    assert.ok(w.protos.has(t.target), `師門目標 ${t.target} 存在`);
    if (t.min >= 180) {
      assert.equal(t.count, 1, `${t.target} 高階 count 1`);
      assert.equal(t.unit, '名', `${t.target} unit 名`);
      assert.equal(t.verb, '擊敗', `${t.target} verb 擊敗`);
    }
  }
  for (const b of BOUNTIES) {
    assert.ok(w.protos.has(b.target), `懸賞目標 ${b.target} 存在`);
    if (b.min >= 180) {
      assert.equal(b.count, 1, `${b.target} 高階懸賞 count 1`);
      assert.ok(b.gold > 0 && b.exp > 0, `${b.target} 有賞金與經驗`);
      assert.ok(typeof b.text === 'string' && b.text.length >= 10, `${b.target} 有懸賞說明`);
    }
  }
  // 450 級時的最高帶 pool：排除自己門派的師父（含 rank2 素還真），仍有多個 420+ 可選目標。
  const c = await newChar(w, 'highpool', '高池測');
  const p = c.player;
  goto(w, p, 'w-pili/liuli');
  const master = p.room().livings().find((l) => l.master && l.master.family === 'sanren' && l.master.rank === 1);
  assert.ok(master, '琉璃仙境有散人 rank1 入門師父');
  const joinOut = strip(await c.cmd(`bai ${master.name}`));
  assert.ok(p.sectForFamily('sanren'), `拜入苦境散人：${joinOut}`);
  p.quests.main.step = 999;
  p.quests.main.progress = {};
  const saved = { power: w.d.skills.power, pick: w.rng.pick, chance: w.rng.chance };
  try {
    w.d.skills.power = () => 450;
    w.rng.chance = () => false;
    let captured = null;
    w.rng.pick = (arr) => {
      if (Array.isArray(arr) && arr.every((x) => x && typeof x.min === 'number')) captured = arr;
      return arr[0];
    };
    const askOut = strip(await c.cmd(`ask ${master.name} about 任務`));
    assert.ok(p.quests.sect, `450 級仍接得到師門任務：${askOut}`);
    assert.ok(captured && captured.length >= 4, `450 級擊殺 pool 有多個選擇（${captured?.length}）`);
    assert.ok(captured.every((t) => t.min >= 180), '450 級不再抽到低階目標');
    assert.ok(!captured.some((t) => t.target === 'w-pili/su-huanzhen'), '散人弟子不會被派去殺自己門派 rank2 師父素還真');
    assert.ok(captured.some((t) => t.min >= 420), '450 級仍有 420+ 帶的目標');
    assert.ok(captured.some((t) => ['w-pili/yiyeshu', 'w-pili/cang', 'w-pili/daozun', 'w-pili/tiance-zhenlong'].includes(t.target)), '其他門派 420+ 目標仍在 pool');

    p.quests.sect = null;
    p.quests.bounty = null;
    let bpool = null;
    w.rng.pick = (arr) => {
      if (Array.isArray(arr) && arr.every((x) => x && typeof x.min === 'number')) bpool = arr;
      return arr[0];
    };
    w.d.quest.bounty(p, master);
    assert.ok(p.quests.bounty, '450 級接得到懸賞');
    assert.ok(bpool && bpool.length >= 4, `450 級懸賞 pool 有多個選擇（${bpool?.length}）`);
    assert.ok(!bpool.some((b) => b.target === 'w-pili/su-huanzhen'), '散人弟子不會被派去殺自己門派 rank2 師父素還真的懸賞');
    assert.ok(bpool.some((b) => b.min >= 420), '450 級懸賞仍有 420+ 帶');
  } finally {
    w.d.skills.power = saved.power;
    w.rng.pick = saved.pick;
    w.rng.chance = saved.chance;
  }
});

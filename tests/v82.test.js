// v82：MAIN 第三章「萬界歸一」#13–#18、終盤 Boss「彗星本源・超維星影」，
// 以及懸賞池分流（靜態去重全故事 kill／duel／survive 目標＋activeStoryTargets 動態排除）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar } from './helpers.js';
import { MAIN, BOUNTIES } from '../core/content/quests.js';

const stepIndex = (id) => MAIN.findIndex((q) => q.id === id);
const setStep = (p, id) => { p.quests.main.step = stepIndex(id); p.quests.main.progress = {}; };
const storyTargets = (w) => {
  const out = new Set();
  for (const line of w.d.story.lines.values()) {
    for (const s of line.steps || []) {
      if (['kill', 'duel', 'survive'].includes(s.goal?.type) && s.goal.target) out.add(s.goal.target);
    }
  }
  return out;
};

test('MAIN 共 18 步：原 12 步不變，第三章 #13–#18 欄位／目標／獎勵完整', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  assert.equal(MAIN.length, 18);
  assert.deepEqual(MAIN.map((q) => q.id), [
    'wake', 'crash', 'capital', 'join', 'ruins', 'ceremony', 'battle', 'gate', 'portal', 'echoes', 'six', 'source',
    'fillmore-restart', 'sect-legacy', 'scholars', 'realm-ascend', 'grandmaster', 'peak',
  ]);
  assert.equal(new Set(MAIN.map((q) => q.id)).size, 18, '主線 id 不重複');
  assert.equal(MAIN[11].title, '彗星之源', '原第二章最後一步不變');
  for (const q of MAIN) {
    assert.ok(q.id && q.title && q.desc && q.goal && q.done && q.reward, `${q.id} 欄位完整`);
    assert.ok(q.desc.length >= 20, `${q.id} 有清楚 desc`);
    assert.ok(q.done.length >= 20, `${q.id} 有 done 敘事`);
    assert.ok(q.reward.exp > 0 && q.reward.pot > 0, `${q.id} 有經驗／潛能`);
  }
  const [c13, c14, c15, c16, c17, c18] = MAIN.slice(12);
  assert.deepEqual([c13.goal.type, c14.goal.type, c15.goal.type, c16.goal.type, c17.goal.type, c18.goal.type],
    ['chapter', 'chapter', 'lines', 'realm', 'trial', 'kill']);
  assert.equal(c15.goal.count, 10);
  assert.equal(c15.goal.worlds, 4);
  assert.equal(c15.goal.onlyWorlds, true);
  assert.equal(c16.goal.minRealm, 7);
  assert.equal(c16.goal.story, 'w-xiuzhen-heaven-trial');
  assert.equal(c17.goal.tower, 30);
  assert.ok(c17.goal.stories.includes('w-fengyun'));
  assert.equal(c18.goal.target, 'fillmore/comet-overlord');
  assert.equal(c18.reward.title, '星海傳說');
  assert.match(c18.desc, /fillmore\/red-rock/);
  assert.match(c18.desc, /420/);
});

test('#13 星團再啟：MH 改裝＋費摩爾競技場切磋（onSparWin／sparCd）才完成', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'fillmorea', '星團測試甲');
  const p = c.player;
  setStep(p, 'fillmore-restart');
  p.mhTune = { lancer: { engine: 1 } };
  w.d.quest.onRefit(p);
  assert.equal(MAIN[p.quests.main.step].id, 'fillmore-restart', '只有改裝，尚未完成');
  w.d.quest.onSparWin(p, { protoId: 'fillmore/arena-master' });
  assert.equal(MAIN[p.quests.main.step].id, 'sect-legacy', '改裝＋競技場切磋後推進至師門真傳');

  // 未改裝、只有 sparCd → 不完成
  const c2 = await newChar(w, 'fillmoreb', '星團測試乙');
  const p2 = c2.player;
  setStep(p2, 'fillmore-restart');
  p2.sparCd = { 'fillmore/arena-master': w.pulses + 100 };
  w.d.quest.checkMain(p2);
  assert.equal(MAIN[p2.quests.main.step].id, 'fillmore-restart', '未改裝不完成');

  // 已改裝＋既有 sparCd（實際切磋後留下的冷卻）→ checkMain 完成
  const c3 = await newChar(w, 'fillmorec', '星團測試丙');
  const p3 = c3.player;
  setStep(p3, 'fillmore-restart');
  p3.mhTune = { lancer: { armor: 1 } };
  p3.sparCd = { 'fillmore/arena-master': w.pulses + 100 };
  w.d.quest.checkMain(p3);
  assert.equal(MAIN[p3.quests.main.step].id, 'sect-legacy', '改裝＋競技場 sparCd 可完成');
});

test('#14 師門真傳：師門貢獻 ≥50 且（二階掌門或本派信物 token）', async () => {
  const w = makeWorld();
  const rank2 = [...w.protos.values()].find((p) => p.kind === 'npc' && p.master?.rank === 2);
  const rank1 = [...w.protos.values()].find((p) => p.kind === 'npc' && p.master?.rank === 1 && p.master.family === rank2.master.family);
  assert.ok(rank2 && rank1, '找到同門 rank1／rank2 師父');
  const fam = rank2.master.family;

  const c = await newChar(w, 'sectlegacya', '師門測試甲');
  const p = c.player;
  setStep(p, 'sect-legacy');
  p.families = { [fam]: { region: rank2.master.region, family: fam, master: rank2.id, contrib: 40 } };
  p.family = fam;
  w.d.quest.checkMain(p);
  assert.equal(MAIN[p.quests.main.step].id, 'sect-legacy', '貢獻 40 不足');
  p.families[fam].contrib = 60;
  w.d.quest.checkMain(p);
  assert.equal(MAIN[p.quests.main.step].id, 'scholars', '貢獻 60＋二階掌門 → 完成');

  // 兌換本派信物（*-token）亦可
  const c2 = await newChar(w, 'sectlegacyb', '師門測試乙');
  const p2 = c2.player;
  setStep(p2, 'sect-legacy');
  p2.families = { [fam]: { region: rank2.master.region, family: fam, master: rank1.id, contrib: 55 } };
  p2.family = fam;
  w.d.quest.checkMain(p2);
  assert.equal(MAIN[p2.quests.main.step].id, 'sect-legacy', '只有貢獻、無真傳或信物，不完成');
  const tokenId = [...w.protos.keys()].find((id) => /-token$/.test(id) && w.protos.get(id).kind === 'item');
  assert.ok(tokenId, '找到師門信物 token');
  w.clone(tokenId).moveTo(p2);
  w.d.quest.checkMain(p2);
  assert.equal(MAIN[p2.quests.main.step].id, 'scholars', '貢獻 55＋本派信物 → 完成');
});

test('#15 名家論道：需 10 條異界劇情且覆蓋至少 4 個世界', async () => {
  const w = makeWorld();
  const all = [...w.d.story.lines.values()];
  const byWorld = (zone, n) => all.filter((l) => l.zone === zone).slice(0, n).map((l) => l.id);
  const ten = [...byWorld('w-xiake', 3), ...byWorld('w-jianghu', 3), ...byWorld('w-fengyun', 2), ...byWorld('w-pili', 2)];
  assert.equal(new Set(ten).size, 10);
  assert.ok(new Set(ten.map((id) => w.d.quest.storyWorldOf(id))).size >= 4);

  // 10 條但只有 2 個世界 → 不完成
  const twoWorlds = [...byWorld('w-xiake', 5), ...byWorld('w-jianghu', 5)];
  const c = await newChar(w, 'scholarsa', '論道測試甲');
  const p = c.player;
  setStep(p, 'scholars');
  p.quests.linesDone = twoWorlds;
  w.d.quest.onLineDone(p);
  assert.equal(MAIN[p.quests.main.step].id, 'scholars', '10 條但只有 2 個世界，不完成');

  // 換成 10 條、4 個世界 → 完成
  const c2 = await newChar(w, 'scholarsb', '論道測試乙');
  const p2 = c2.player;
  setStep(p2, 'scholars');
  p2.quests.linesDone = ten;
  w.d.quest.onLineDone(p2);
  assert.equal(MAIN[p2.quests.main.step].id, 'realm-ascend', '10 條、4 世界 → 境界破關');
});

test('#16 境界破關：p.realm >= 7（合體）或完成九重天劫劇情', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'realma', '境界測試甲');
  const p = c.player;
  setStep(p, 'realm-ascend');
  p.realm = 6;
  w.d.quest.checkMain(p);
  assert.equal(MAIN[p.quests.main.step].id, 'realm-ascend', '煉虛 6 尚未突破');
  p.realm = 7;
  w.d.quest.checkMain(p);
  assert.equal(MAIN[p.quests.main.step].id, 'grandmaster', '合體 7 完成');

  const c2 = await newChar(w, 'realmb', '境界測試乙');
  const p2 = c2.player;
  setStep(p2, 'realm-ascend');
  p2.realm = 6;
  p2.quests.linesDone = ['w-xiuzhen-heaven-trial'];
  w.d.quest.checkMain(p2);
  assert.ok(MAIN.findIndex((q) => q.id === 'grandmaster') <= p2.quests.main.step, '完成九重天劫劇情亦可通過');
  assert.equal(MAIN[p2.quests.main.step].id, 'peak', '天劫劇情同時符合宗師檢定，會即時接續');
});

test('#17 宗師之證：試煉塔 30 層或完成指定宗師劇情', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'triala', '宗師測試甲');
  const p = c.player;
  setStep(p, 'grandmaster');
  p.tower = 29;
  w.d.quest.checkMain(p);
  assert.equal(MAIN[p.quests.main.step].id, 'grandmaster', '29 層尚未完成');
  p.titles = ['萬界行者'];
  w.d.quest.checkMain(p);
  assert.equal(MAIN[p.quests.main.step].id, 'grandmaster', '舊主線稱號「萬界行者」不算宗師之證');
  p.tower = 30;
  w.d.quest.checkMain(p);
  assert.equal(MAIN[p.quests.main.step].id, 'peak', '30 層完成');

  const c2 = await newChar(w, 'trialb', '宗師測試乙');
  const p2 = c2.player;
  setStep(p2, 'grandmaster');
  p2.tower = 0;
  p2.quests.linesDone = ['w-pili-shenzhou-finale'];
  w.d.quest.checkMain(p2);
  assert.equal(MAIN[p2.quests.main.step].id, 'peak', '神州終戰完成亦可取得宗師之證');
});

test('#18 萬界巔峰：彗星本源・超維星影 L420 存在、擊敗後完成並獎勵「星海傳說」', async () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  const bossProto = w.protos.get('fillmore/comet-overlord');
  assert.ok(bossProto, '終盤 Boss 原型存在');
  assert.equal(bossProto.name, '彗星本源・超維星影');
  assert.equal(bossProto.level, 420);
  assert.ok((bossProto.flags || []).includes('boss'));
  assert.equal(w.d.nav.spawnRoomOf('fillmore/comet-overlord'), 'fillmore/red-rock');
  assert.ok([...w.livings].some((l) => l.protoId === 'fillmore/comet-overlord'), 'Boss 實體已生成');
  for (const item of ['fillmore/star-sea-crown', 'fillmore/comet-source', 'fillmore/comet-blade']) {
    assert.ok(w.protos.get(item), `${item} 存在`);
    assert.ok((bossProto.drops || []).some((d) => w.resolveId('fillmore', d.item) === item), `Boss 掉落 ${item}`);
  }
  assert.ok(!BOUNTIES.some((b) => b.target === 'fillmore/comet-overlord'), '終盤 Boss 不在懸賞池');

  const c = await newChar(w, 'peaka', '巔峰測試');
  const p = c.player;
  setStep(p, 'peak');
  const beforeExp = p.exp;
  const boss = [...w.livings].find((l) => l.protoId === 'fillmore/comet-overlord');
  w.d.combat.die(boss, p);
  assert.equal(p.quests.main.step, MAIN.length, '擊敗最終 Boss 後主線全 18 步完成');
  assert.ok(p.titles.includes('星海傳說'), '獲得終極稱號星海傳說');
  assert.ok(p.inv.some((o) => o.protoId === 'fillmore/star-sea-crown'), '獲得星海遺冠');
  assert.ok(p.exp >= beforeExp + 500000, '取得大量經驗獎勵');
  assert.equal(w.d.quest.current(p), null);
});

test('BOUNTIES 靜態去重：不含任何故事 kill／duel／survive 目標，高階帶 4–6 個且目標都存在', () => {
  const w = makeWorld();
  const targets = storyTargets(w);
  const overlap = BOUNTIES.filter((b) => targets.has(b.target));
  assert.deepEqual(overlap.map((b) => b.target), [], 'BOUNTIES 與全故事 kill／duel／survive 目標零重疊');
  assert.equal(new Set(BOUNTIES.map((b) => b.target)).size, BOUNTIES.length, '懸賞 target 不重複');
  assert.equal(BOUNTIES.length, 84, '故事目標移出後 80 + 4 筆彗星副將替補');
  for (const b of BOUNTIES) {
    assert.ok(w.protos.has(b.target), `懸賞目標 ${b.target} 存在`);
    assert.ok(b.count >= 1, `${b.target} count`);
    assert.ok(Number.isFinite(b.min) && Number.isFinite(b.max) && b.min <= b.max, `${b.target} min/max`);
    assert.ok(b.gold > 0 && b.exp > 0, `${b.target} 有賞金與經驗`);
    assert.ok(typeof b.text === 'string' && b.text.length >= 10, `${b.target} 有懸賞文案`);
  }
  for (let start = 180; start <= 420; start += 30) {
    const band = BOUNTIES.filter((b) => b.min >= start && b.min <= start + 29);
    assert.ok(band.length >= 4 && band.length <= 6, `${start}–${start + 29} 帶有 ${band.length} 個懸賞（需 4–6）`);
  }
});

test('bounty() 排除玩家目前進行中劇情線的目標（activeStoryTargets）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'bountytest', '懸賞測試者');
  const p = c.player;
  // w-fengyun 主線第 7 步（index 6）的目標是葉孤城
  p.quests.lines = { 'w-fengyun': { step: 6, n: 0 } };
  const active = w.d.quest.activeStoryTargets(p);
  assert.ok(active.has('w-fengyun/pass-lord'), 'activeStoryTargets 掃到 active duel 目標');
  p.quests.lines = { 'w-fengyun': { step: 0, n: 0 } };
  assert.ok(w.d.quest.activeStoryTargets(p).has('w-fengyun/earth-champ'), 'activeStoryTargets 掃到 active duel 目標（荊無命）');

  // 暫時塞一張葉孤城懸賞，驗證 active 時被排除、非 active 時可抽中。
  const fake = { target: 'w-fengyun/pass-lord', count: 1, gold: 99999, exp: 88888, min: 420, max: 459, text: '測試用葉孤城懸賞（僅在 active 時應被排除）。' };
  BOUNTIES.push(fake);
  const saved = { power: w.d.skills.power, pick: w.rng.pick };
  try {
    w.d.skills.power = () => 450;
    w.rng.pick = (arr) => { captured = arr; return arr[0]; };
    let captured = null;
    p.quests.lines = { 'w-fengyun': { step: 6, n: 0 } };
    p.quests.bounty = null;
    w.d.quest.bounty(p, { say() {}, protoId: 'test-bounty-giver' });
    assert.ok(Array.isArray(captured) && captured.length > 0, 'bounty 有抽籤池');
    assert.ok(!captured.some((b) => b.target === 'w-fengyun/pass-lord'), 'active 的葉孤城不在懸賞池');
    assert.ok(captured.every((b) => !active.has(b.target)), 'active 目標全部排除');

    captured = null;
    p.quests.lines = {};
    p.quests.bounty = null;
    w.d.quest.bounty(p, { say() {}, protoId: 'test-bounty-giver' });
    assert.ok(captured.some((b) => b.target === 'w-fengyun/pass-lord'), '非 active 時測試懸賞可正常抽中');
  } finally {
    BOUNTIES.pop();
    w.d.skills.power = saved.power;
    w.rng.pick = saved.pick;
  }
});

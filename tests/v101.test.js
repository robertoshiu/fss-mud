import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { applyAllPerformRenames } from '../core/content/perform-renames.js';

const strip = (t) => String(t || '').replace(/\{[A-Z]+\}/g, '');

// =========================================================================
// 1. 越級跳級預設啟用、exp 同步、重複擊殺提示與召喚物傷害歸屬
// =========================================================================

test('預設玩家（p.level === null）擊殺越級強敵會觸發跳級並同步拉高 p.exp', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const L = w.d.leveling;

  // 模擬「71 級玩家打 120 級 Boss」（基本 66＋激發特殊 66 → 有效 99 → round(99/1.5)+5 = 71），存檔中 p.level 仍為 null
  p.skills = { force: 66, dodge: 66, parry: 66, unarmed: 66, 'taiyi-force': 66, 'liuyun-step': 66, 'liuyun-palm': 66 };
  p.enabled = { force: 'taiyi-force', dodge: 'liuyun-step', parry: 'liuyun-palm', unarmed: 'liuyun-palm' };
  p.level = null;
  p.exp = L.expForCap(p, 71);
  assert.equal(w.d.skills.cap(p), 71);
  assert.equal(L.levelOf(p), 71);

  const boss = w.clone('w-xiake/mao-shiba');
  boss.name = '艾德蒙測試';
  boss.level = 120;
  boss.moveTo(p.room());
  boss.hp = 1;
  c.clear();
  w.d.combat.die(boss, p);
  const out1 = strip(c.text());

  // 71 打 120：等級差 49 的三成是 14，封頂 9 → 80 級，且 skills.cap 與 p.level 同步
  assert.equal(p.level, 80, `預期跳級至 80 級，實際 ${p.level}`);
  assert.ok(w.d.skills.cap(p) >= p.level, `跳級後 skills.cap 應至少 ${p.level}，實際 ${w.d.skills.cap(p)}`);
  assert.match(out1, /【越級成功・臨陣頓悟】/);
  const jumpedLevel = p.level;

  // 同一境界再次擊敗同一隻 Boss（diff 仍 >= 10）：應出現明確提示而非靜默無反應
  const boss2 = w.clone('w-xiake/mao-shiba');
  boss2.name = '艾德蒙測試';
  boss2.level = 120;
  boss2.moveTo(p.room());
  boss2.hp = 1;
  c.clear();
  w.d.combat.die(boss2, p);
  const out2 = strip(c.text());
  assert.equal(p.level, jumpedLevel, '同一境界同一敵人不可重複跳級');
  assert.match(out2, /已領取越級頓悟/);
});

test('實戰等級 71 級但 skills.cap 105（經驗超前武功）擊敗 100 級強敵仍正確觸發越級跳級', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const L = w.d.leveling;

  // 練成 71 級戰力（基本 66＋激發特殊 66 → 有效 99 → round(99/1.5)+5 = 71）
  p.skills = { force: 66, dodge: 66, parry: 66, unarmed: 66, 'taiyi-force': 66, 'liuyun-step': 66, 'liuyun-palm': 66 };
  p.enabled = { force: 'taiyi-force', dodge: 'liuyun-step', parry: 'liuyun-palm', unarmed: 'liuyun-palm' };
  p.level = null;
  // 經驗超前：skills.cap(p) 高達 105（>= 91），但實戰戰力仍為 71 級
  p.exp = L.expForCap(p, 105);
  assert.equal(w.d.skills.power(p), 71);
  assert.ok(w.d.skills.cap(p) >= 105);

  const boss = w.clone('w-xiake/mao-shiba');
  boss.name = '艾德蒙';
  boss.level = 100;
  boss.moveTo(p.room());
  boss.hp = 1;
  c.clear();
  w.d.combat.die(boss, p);
  const out = strip(c.text());

  // 71 打 100：diff = 29 → floor(29×0.3) = 8 → 79 級，且 skills.power 同步升至 79，不被 cap 105 卡住！
  assert.equal(p.level, 79, `應從實戰 71 級跳至 79 級，實際 ${p.level}`);
  assert.equal(w.d.skills.power(p), 79, `跳級後實戰戰力 skills.power 應同步升至 79，實際 ${w.d.skills.power(p)}`);
  assert.match(out, /【越級成功・臨陣頓悟】你以 71 級擊敗高出 29 級的 艾德蒙（100 級），連升 8 級（L71 → L79/);
});

test('10 級內小幅越級提示（diff=2 無倍率與 diff=6 帶 2 倍加成）與高進度口徑一致', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const L = w.d.leveling;

  p.skills = { force: 66, dodge: 66, parry: 66, unarmed: 66, 'taiyi-force': 66, 'liuyun-step': 66, 'liuyun-palm': 66 };
  p.enabled = { force: 'taiyi-force', dodge: 'liuyun-step', parry: 'liuyun-palm', unarmed: 'liuyun-palm' };
  p.level = null;
  p.exp = L.expForCap(p, 120);
  assert.equal(w.d.skills.power(p), 71);

  // diff = 2：印出【越級成功】與（10 級內小幅越級，不觸發越級跳級）
  const e2 = w.clone('w-xiake/mao-shiba');
  e2.name = '微強敵';
  e2.level = 73;
  e2.moveTo(p.room());
  e2.hp = 1;
  c.clear();
  w.d.combat.die(e2, p);
  const out2 = strip(c.text());
  assert.match(out2, /【越級成功】你以 71 級擊敗高出 2 級的 微強敵（73 級）（10 級內小幅越級，不觸發越級跳級）/);

  // diff = 6：印出【越級成功】與經驗 ×2
  const e6 = w.clone('w-xiake/mao-shiba');
  e6.name = '小強敵';
  e6.level = 77;
  e6.moveTo(p.room());
  e6.hp = 1;
  c.clear();
  w.d.combat.die(e6, p);
  const out6 = strip(c.text());
  assert.match(out6, /【越級成功】你以 71 級擊敗高出 6 級的 小強敵（77 級），觸發小幅越級歷練加成（經驗 ×2）/);

  // 統一單一口徑後（p.level=91 優先於未追上的 71 武功），擊敗 100 級視為 L91 打 L100（diff=9 小幅越級）且不降級
  p.level = 91;
  const e29 = w.clone('w-xiake/mao-shiba');
  e29.name = '百級強敵';
  e29.level = 100;
  e29.moveTo(p.room());
  e29.hp = 1;
  c.clear();
  w.d.combat.die(e29, p);
  const out29 = strip(c.text());
  assert.equal(p.level, 91, '已有更高進度不可降級');
  assert.match(out29, /【越級成功】你以 91 級擊敗高出 9 級的 百級強敵（100 級）/);

  // 以 L91 擊敗 125 級強敵（diff=34）觸發跳級，三成即 10 級、封頂 9 級至 100 級，且武功戰力同步追上
  const e125 = w.clone('w-xiake/mao-shiba');
  e125.name = '破百強敵';
  e125.level = 125;
  e125.moveTo(p.room());
  e125.hp = 1;
  c.clear();
  w.d.combat.die(e125, p);
  const out125 = strip(c.text());
  assert.equal(p.level, 100);
  assert.equal(w.d.skills.power(p), 100);
  assert.match(out125, /【越級成功・臨陣頓悟】你以 91 級擊敗高出 34 級的 破百強敵（125 級），連升 9 級（L91 → L100/);
});

test('召喚物／跟班（owner／master）造成的傷害計入玩家傷害占比，不會稀釋 30% 門檻', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.level = 100;
  p.exp = w.d.leveling.expForCap(p, 100);

  const npc = w.clone('w-xiake/mao-shiba');
  npc.level = 120;
  npc.hp = 5000;
  npc.moveTo(p.room());

  const summonByOwner = w.clone('village/wild-boar');
  summonByOwner.owner = p;
  const summonByMaster = w.clone('village/wild-boar');
  summonByMaster.master = p;
  const bystander = w.clone('village/wild-boar');

  w.d.combat.receiveDamage(npc, 20, summonByOwner);
  w.d.combat.receiveDamage(npc, 20, summonByMaster);
  w.d.combat.receiveDamage(npc, 40, bystander);

  assert.equal(npc.damageBy[p.id], 40, 'owner 與 master 召喚物傷害皆應計入玩家');
  assert.equal(npc.damageTotal, 80);

  npc.hp = 1;
  w.d.combat.die(npc, summonByOwner);
  w.removeLiving(summonByOwner);
  w.removeLiving(summonByMaster);
  w.removeLiving(bystander);
  // 50% 傷害占比，diff = 20 → floor(20×0.3×0.5) = 3 → 103 級
  assert.equal(p.level, 103, '召喚物尾刀＋50% 占比應正確結算跳級');
  assert.ok(w.d.skills.cap(p) >= 103);
});

// =========================================================================
// 2. 多師門任務不互卡、任務欄目查詢、身負提示與指定門派放棄
// =========================================================================

test('多師門任務可同時接取與推進；quest／score／onLogin 顯示完整摘要與覆命高亮；quest cancel 防誤刪', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;

  goto(w, p, 'capital/training-yard');
  await c.cmd('bai 懷園');
  goto(w, p, 'w-jianghu/zhengqi-hall');
  await c.cmd('bai 寧中則');

  const knightMaster = p.masterForFamily('knight');
  const huashanMaster = p.masterForFamily('huashan');

  // 手動寫入兩派擊殺型任務（確保測試穩定不依賴隨機差事）
  const sects = w.d.quest.ensureSects(p);
  sects.huashan = { kind: 'kill', family: 'huashan', giver: huashanMaster, target: 'village/wild-boar', name: '山豬', count: 2, n: 0, verb: '除掉', unit: '隻' };
  sects.knight = { kind: 'kill', family: 'knight', giver: knightMaster, target: 'village/crystal-beast', name: '晶化野獸', count: 1, n: 0, verb: '除掉', unit: '隻' };
  w.d.quest.syncPrimarySect(p, 'huashan');

  // 1) quest 日誌應列出「師門任務（共 2 件）」與各自覆命師父
  const qLog1 = strip(await c.cmd('quest'));
  assert.match(qLog1, /【師門任務（共 2 件）】/);
  assert.match(qLog1, /【師門・華山派】除掉山豬 0\/2（覆命：寧中則）/);
  assert.match(qLog1, /【師門・格利斯騎士團】除掉晶化野獸 0\/1（覆命：道格拉斯・懷園）/);

  // 2) onKill 命中哪派就推進哪派，並標示門派名
  const boar = w.clone('village/wild-boar');
  const beast = w.clone('village/crystal-beast');
  c.clear();
  w.d.quest.onKill(p, boar);
  assert.match(strip(c.text()), /【師門・華山派】除掉山豬 1\/2/);
  c.clear();
  w.d.quest.onKill(p, beast);
  assert.match(strip(c.text()), /【師門・格利斯騎士團】除掉晶化野獸 1\/1，任務完成/);
  w.removeLiving(boar);
  w.removeLiving(beast);

  // 3) 已達標者高亮 [已完成・向 XXX 覆命]
  const qLog2 = strip(await c.cmd('quest'));
  assert.match(qLog2, /\[已完成・向 道格拉斯・懷園 覆命\]/);

  // 4) score 與 onLogin 都顯示「身負師門：...」
  const scoreOut = strip(await c.cmd('score'));
  assert.match(scoreOut, /身負師門：.*華山派（1\/2）/);
  assert.match(scoreOut, /身負師門：.*格利斯騎士團（可覆命）/);
  c.clear();
  w.d.quest.onLogin(p, false);
  const loginOut = strip(c.text());
  assert.match(loginOut, /身負師門：/);

  // 5) 背負 2 件以上時直接 quest cancel 會列出清單並要求指定門派名，不會誤刪
  const cancelPrompt = strip(await c.cmd('quest cancel'));
  assert.match(cancelPrompt, /同時身負 2 件師門任務/);
  assert.equal(w.d.quest.sectList(p).length, 2, '未指定門派時不可刪掉任何任務');

  // 6) quest cancel 華山派 只刪華山派，保留騎士團任務
  const cancelOne = strip(await c.cmd('quest cancel 華山派'));
  assert.match(cancelOne, /放棄了【華山派】的師門任務/);
  assert.equal(p.quests.sects.huashan, undefined);
  assert.ok(p.quests.sects.knight, '騎士團任務應保留');

  // 7) 只剩 1 件時直接 quest cancel 可直接放棄
  const cancelLast = strip(await c.cmd('quest cancel'));
  assert.match(cancelLast, /放棄了【格利斯騎士團】的師門任務/);
  assert.equal(w.d.quest.sectList(p).length, 0);
  assert.equal(p.quests.sect, null);
});

test('舊存檔單一 p.quests.sect 自動遷移進 p.quests.sects 且叛師只清除叛出門派任務', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;

  goto(w, p, 'capital/training-yard');
  await c.cmd('bai 懷園');
  goto(w, p, 'w-jianghu/zhengqi-hall');
  await c.cmd('bai 寧中則');

  // 模擬舊存檔格式：只有 p.quests.sect，沒有 p.quests.sects
  p.quests.sects = undefined;
  p.quests.sect = { kind: 'kill', family: 'huashan', target: 'village/wild-boar', name: '山豬', count: 2, n: 1 };
  const list = w.d.quest.sectList(p);
  assert.equal(list.length, 1);
  assert.equal(p.quests.sects.huashan?.name, '山豬');

  // 再加入騎士團任務，然後叛出華山派：應只清掉華山任務，保留騎士團任務
  p.quests.sects.knight = { kind: 'kill', family: 'knight', target: 'village/wolf', name: '野狼', count: 1, n: 0 };
  await c.cmd('betray 再戰江湖 yes');
  assert.equal(p.quests.sects.huashan, undefined, '叛出門派的任務應清除');
  assert.ok(p.quests.sects.knight, '未叛出門派的任務應保留');
});

// =========================================================================
// 3. 全域招式更名統一套用與 world.validate() 重名檢查
// =========================================================================

test('全域招式表無重名且 world.validate() 能偵測招式重名', () => {
  const w = makeWorld();
  assert.equal(typeof applyAllPerformRenames, 'function');
  assert.deepEqual(w.validate(), [], '預設世界應通過所有驗證含全域招式重名檢查');

  // 暫時注入一個重複招式名，確認 validate() 能抓出錯誤
  const skillKeys = Object.keys(w.content.skills).filter((k) => Object.keys(w.content.skills[k]?.performs || {}).length > 0);
  assert.ok(skillKeys.length >= 2);
  const firstSkill = w.content.skills[skillKeys[0]];
  const firstPfKey = Object.keys(firstSkill.performs)[0];
  const dupName = firstSkill.performs[firstPfKey].name;
  const secondSkill = w.content.skills[skillKeys[1]];
  const secondPfKey = Object.keys(secondSkill.performs)[0];
  const origName = secondSkill.performs[secondPfKey].name;
  try {
    secondSkill.performs[secondPfKey].name = dupName;
    const problems = w.validate();
    assert.ok(problems.some((m) => m.includes('招式名稱重複') && m.includes(dupName)), `應偵測到重名：${problems.join('; ')}`);
  } finally {
    secondSkill.performs[secondPfKey].name = origName;
  }
});

// =========================================================================
// 4. 師門索引查詢層（sect.js）、sect 指令、help family、nav 尋路與 UI 師門面板
// =========================================================================

test('sect 指令、help family 精簡／轉交、nav 門派／師父尋路與 ui.sects 面板皆正常運作', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;

  // 1) sect 總覽、按世界查詢、按門派名／師父名／id 查詢詳情卡
  const overview = strip(await c.cmd('sect'));
  assert.match(overview, /星團與九大異界師門總覽/);
  assert.match(overview, /華山派/);
  assert.match(overview, /黃楓谷/);

  const byWorld = strip(await c.cmd('sect 苦境武林'));
  assert.match(byWorld, /苦境武林・師門一覽/);
  assert.match(byWorld, /儒門/);
  assert.match(byWorld, /portal pili/);

  const bySect = strip(await c.cmd('sect 華山派'));
  assert.match(bySect, /華山派（huashan）/);
  assert.match(bySect, /寧中則/);
  assert.match(bySect, /傳授武功與絕招/);
  assert.match(bySect, /紫霞神功/);
  assert.match(bySect, /前往/);

  const byMaster = strip(await c.cmd('sect 李化元'));
  assert.match(byMaster, /黃楓谷（fr-huangfeng）/);
  assert.match(byMaster, /李化元/);
  assert.match(byMaster, /青元劍訣/);
  assert.match(byMaster, /靈根需求/);

  // 2) help family 精簡規則（不再洗版），help family <關鍵字> 直接轉交 sect
  const helpShort = strip(await c.cmd('help family'));
  assert.ok(helpShort.split('\n').length < 30, `help family 無參數應維持精簡（實際 ${helpShort.split('\n').length} 行）`);
  assert.match(helpShort, /最多同時保有 15 門/);
  assert.match(helpShort, /sect 〈門派或師父名〉/);

  const helpForwarded = strip(await c.cmd('help family 黃楓谷'));
  assert.match(helpForwarded, /黃楓谷（fr-huangfeng）/);
  assert.match(helpForwarded, /李化元/);

  // 3) nav.resolve 與 path 支援門派名／familyId／師父名
  assert.equal(w.d.nav.resolve(p, '華山派'), 'w-jianghu/zhengqi-hall');
  assert.equal(w.d.nav.resolve(p, 'huashan'), 'w-jianghu/zhengqi-hall');
  assert.equal(w.d.nav.resolve(p, '寧中則'), 'w-jianghu/zhengqi-hall');
  assert.equal(w.d.nav.resolve(p, '黃楓谷'), 'w-fanren-human/huangfeng-hall');
  assert.equal(w.d.nav.resolve(p, '李化元'), 'w-fanren-human/huangfeng-hall');
  const pathOut = strip(await c.cmd('path 格利斯騎士團'));
  assert.match(pathOut, /往騎士練武場的路|往騎士團大廳的路/);

  // 4) ui.sects(p) 與 ui.map(p) 結構化資料完整
  goto(w, p, 'capital/training-yard');
  await c.cmd('bai 懷園');
  const uiSects = w.d.ui.sects(p);
  assert.ok(uiSects.worlds.length >= 10);
  assert.ok(uiSects.sects.length >= 70);
  assert.equal(uiSects.joinedCount, 1);
  const knightCard = uiSects.sects.find((s) => s.id === 'knight');
  assert.equal(knightCard?.joined, true);
  assert.ok(knightCard?.rank1?.length >= 1);
  assert.ok(knightCard?.skills?.length >= 1);

  const mapData = w.d.ui.map(p);
  const yardRoom = mapData.rooms.find((r) => r.id === 'capital/training-yard');
  assert.equal(yardRoom?.hasMaster, true);
  assert.ok(yardRoom?.masterNames?.some((n) => n.includes('道格拉斯')), '小地圖房間應附帶師父名稱提示');
});

// =========================================================================
// 7. 方案 A（單一等級＋單一修仙境界階梯）與突破 L458 瓶頸對齊
// =========================================================================

test('方案 A 統一等級與境界：跳級後 skills.power 與 score／realm 顯示完全一致（練氣中期 L79）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'plana', '單一口徑');
  const p = c.player;
  const L = w.d.leveling;

  p.realm = 3; // 模擬舊存檔已破過「破境第 3 階（金丹）」，basicBonus +25% 下 61 級技能戰力正好 71 級
  p.skills = { force: 61, dodge: 61, parry: 61, unarmed: 61, 'taiyi-force': 61, 'liuyun-step': 61, 'liuyun-palm': 61 };
  p.enabled = { force: 'taiyi-force', dodge: 'liuyun-step', parry: 'liuyun-palm', unarmed: 'liuyun-palm' };
  p.level = null;
  p.exp = L.expForCap(p, 547);
  assert.equal(w.d.skills.power(p), 71);

  const boss = w.clone('w-xiake/mao-shiba');
  boss.name = '艾德蒙';
  boss.level = 100;
  boss.moveTo(p.room());
  boss.hp = 1;
  c.clear();
  w.d.combat.die(boss, p);

  assert.equal(p.level, 79);
  assert.equal(w.d.skills.power(p), 79, '實戰武功應同步拉升至 79 級');
  assert.equal(w.d.fanren.levelOf(p), 79, 'fanren.levelOf 不再被高額 p.exp 錯拉成築基');
  assert.equal(w.d.fanren.stageOf(p), '練氣中期');

  const scoreOut = strip(await c.cmd('score'));
  const realmOut = strip(await c.cmd('realm'));
  const hpOut = strip(await c.cmd('hp'));
  assert.match(scoreOut, /境界：練氣中期（破境第 3 階）/);
  assert.match(scoreOut, /等級：79（當前境界上限 L458；輸入 realm 查看破境進度）/);
  assert.match(realmOut, /等級：L79｜凡人修仙境界：練氣中期｜大境界：.*（L1–L458）/);
  assert.match(hpOut, /等級 79/);
});

test('breakthrough 接軌等級門檻、相容築基丹／結金丹／降塵丹並解鎖 L458 瓶頸進入 L464 結丹初期', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'btfour', '衝擊結丹');
  const p = c.player;
  const L = w.d.leveling;

  // 先測試等級未達門檻時會擋下提前破境（即使經驗、內力、丹藥皆足）
  p.realm = 2; // 築基，下一階為 jindan (minLevel: 458, entryLevel: 459)
  p.level = 100;
  p.exp = L.expForCap(p, 500);
  p.maxNeiliBase = 5000;
  p.skills = { force: 300, dodge: 300, parry: 300, unarmed: 300, 'taiyi-force': 300, 'liuyun-step': 300, 'liuyun-palm': 300 };
  p.enabled = { force: 'taiyi-force', dodge: 'liuyun-step', parry: 'liuyun-palm', unarmed: 'liuyun-palm' };
  const pillProto = w.protos.get('w-fanren-human/zhuji-dan') || w.protos.get('common/jindan-pill');
  assert.ok(pillProto, '應存在築基丹或凝金丹原型');
  w.clone(pillProto.id).moveTo(p);
  p.hp = p.maxHp;

  const blocked = strip(await c.cmd('breakthrough'));
  assert.equal(p.realm, 2, '等級不足時不應突破成功');
  assert.match(blocked, /等級需要達 L458/);

  // 練到 L458 瓶頸鎖頂，渡過天劫後服結金丹突破
  p.level = 458;
  p.trialPassed = 'jindan';
  p.hp = p.maxHp;
  const origChance = w.rng.chance;
  w.rng.chance = () => true;
  try {
    const okOut = strip(await c.cmd('breakthrough'));
    assert.equal(p.realm, 3, `突破後 realm 應進至 3：${okOut}`);
    assert.equal(p.level, 464, `L458 破境應解鎖進入 L459 並靈氣灌體 +5 至 L464：${okOut}`);
    assert.ok(w.d.skills.power(p) >= 464, `突破後實戰武功應同步追上 L464，實際 ${w.d.skills.power(p)}`);
    assert.match(okOut, /突破到了「金丹」境界/);
    assert.match(okOut, /L458 → L464/);

    const realmOut = strip(await c.cmd('realm'));
    const scoreOut = strip(await c.cmd('score'));
    assert.match(realmOut, /等級：L464｜凡人修仙境界：結丹初期/);
    assert.match(scoreOut, /境界：結丹初期（破境第 3 階）/);
    assert.match(scoreOut, /當前境界上限 L665/);
  } finally {
    w.rng.chance = origChance;
  }
});

test('sendVitals 同步統一等級與境界、登入自動補齊舊存檔落後武功，且舊存檔 breakthrough 不跳級', async () => {
  const { makeClient } = await import('./helpers.js');
  const w = makeWorld();
  const c = await newChar(w, 'oldsave', '舊存檔');
  const p = c.player;
  const L = w.d.leveling;

  // 模擬舊存檔：p.realm = 3（舊金丹）、p.level = 85（練氣中期），但武功還停在 71 級
  p.realm = 3;
  p.skills = { force: 61, dodge: 61, parry: 61, unarmed: 61, 'taiyi-force': 61, 'liuyun-step': 61, 'liuyun-palm': 61 };
  p.enabled = { force: 'taiyi-force', dodge: 'liuyun-step', parry: 'liuyun-palm', unarmed: 'liuyun-palm' };
  p.level = 85;
  p.exp = L.expForCap(p, 547);
  assert.equal(w.d.skills.power(p), 71);

  // 未重登前 sendVitals 也應送統一的 練氣中期 / 85
  w.d.login.sendVitals(p);
  const vitalsBefore = c.data.filter((d) => d.type === 'vitals').pop().obj;
  assert.equal(vitalsBefore.realm, '練氣中期');
  assert.equal(vitalsBefore.power, 85);

  // 在 L85 時輸入 breakthrough 應指向「築基（L229）」，不會因 p.realm=3 跳去「元嬰（L665）」
  const btEarly = strip(await c.cmd('breakthrough'));
  assert.match(btEarly, /突破到築基境界/);
  assert.match(btEarly, /等級需要達 L229（目前 L85）/);

  // 登出再登入：應自動補齊武功戰力到 85 級，且 vitals 顯示練氣中期、等級 85
  await c.cmd('quit');
  const c2 = makeClient(w);
  await c2.cmd('oldsave');
  await c2.cmd('abcde');
  const p2 = c2.player;
  assert.equal(w.d.skills.power(p2), 85, '登入後舊存檔落後的武功應自動補齊到 85 級');
  const vitalsAfter = c2.data.filter((d) => d.type === 'vitals').pop().obj;
  assert.equal(vitalsAfter.realm, '練氣中期');
  assert.equal(vitalsAfter.power, 85);

  // 練到 L229 突破築基時應正確以築基為目標，且成功後不降階（仍保有 >= 3 的既有境界加成）
  p2.level = 229;
  p2.maxNeiliBase = 500;
  p2.hp = p2.maxHp;
  w.clone('common/zhuji-pill').moveTo(p2);
  const origChance = w.rng.chance;
  w.rng.chance = () => true;
  try {
    const btZhuji = strip(await c2.cmd('breakthrough'));
    assert.match(btZhuji, /突破到了「築基」境界/);
    assert.equal(p2.realm, 3, '舊存檔原有 realm=3 加成不應倒退');
    assert.equal(p2.level, 235, '築基 entryLevel 230 + 5 級灌體緩衝 → L235');
  } finally {
    w.rng.chance = origChance;
  }
});


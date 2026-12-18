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

  // 模擬「71 級玩家打 100 級 Boss」，存檔中 p.level 仍為 null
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

  // 71 打 120：reward 先加戰果經驗後再結算越級跳級，且 skills.cap 與 p.level 同步
  assert.ok(p.level >= 95, `預期跳級至 95 級以上，實際 ${p.level}`);
  assert.ok(w.d.skills.cap(p) >= p.level, `跳級後 skills.cap 應至少 ${p.level}，實際 ${w.d.skills.cap(p)}`);
  assert.match(out1, /臨陣頓悟連升/);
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
  // 50% 傷害占比，diff = 20 → floor(20/2 * 0.5) = 5 → 105 級
  assert.equal(p.level, 105, '召喚物尾刀＋50% 占比應正確結算跳級');
  assert.ok(w.d.skills.cap(p) >= 105);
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

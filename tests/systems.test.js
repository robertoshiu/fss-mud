import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto, until } from './helpers.js';

test('拜師、學門派武功、激發、絕招、叛師', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.exp = 5000;
  p.pot = 500;
  p.skills.sword = 40;
  goto(w, p, 'capital/training-yard');
  let t = await c.cmd('bai knight-senior');
  assert.equal(p.family, 'knight', t);
  t = await c.cmd('learn knight-senior starlight-sword 20');
  assert.ok(p.skills['starlight-sword'] > 0, t);
  await c.cmd('enable sword starlight-sword');
  assert.equal(p.enabled.sword, 'starlight-sword');
  assert.ok(w.d.skills.eff(p, 'sword') > 20);
  t = await c.cmd('perform');
  assert.match(t, /斷星斬/);
  await c.cmd('betray yes');
  assert.equal(p.family, null);
  assert.equal(p.enabled.sword, undefined);
  assert.equal(p.betrayals, 1);
  t = await c.cmd('enable sword starlight-sword');
  assert.match(t, /無法運用/);
});

test('主線 3–4 步：把碎片交給法提瑪大師、拜師後自動推進', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.quests.main.step = 2;
  goto(w, p, 'capital/fatima-workshop');
  await c.cmd('give shard to meister');
  assert.equal(p.quests.main.step, 3);
  goto(w, p, 'mountains/taiyi-gate');
  await c.cmd('bai 師兄');
  assert.equal(p.family, 'taiyi');
  assert.equal(p.quests.main.step, 4, '拜師後主線應推進到遺跡深處');
});

test('修真突破：條件、成功、走火入魔', async () => {
  const w = makeWorld({ seed: 3 });
  const c = await newChar(w);
  const p = c.player;
  let t = await c.cmd('breakthrough');
  assert.match(t, /經驗需要 1000/);
  p.exp = 2000;
  p.maxNeili = 120;
  p.attrs.con = 30;
  p.attrs.luck = 30;
  p.hp = p.maxHp;
  const chance = w.rng.chance;
  w.rng.chance = () => true;
  await c.cmd('breakthrough');
  w.rng.chance = chance;
  assert.equal(p.realm, 1, '練氣突破失敗（成功率應該很高）');
  p.exp = 20000;
  p.maxNeili = 400;
  t = await c.cmd('breakthrough');
  assert.match(t, /築基丹/);
});

test('天劫：金丹突破前要先打倒雷劫靈', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.realm = 2;
  p.exp = 70000;
  p.maxNeili = 700;
  p.hp = p.maxHp;
  w.clone('common/jindan-pill').moveTo(p);
  goto(w, p, 'capital/plaza');
  let t = await c.cmd('breakthrough');
  assert.match(t, /荒郊野外/);
  goto(w, p, 'wilds/plain');
  p.hp = p.maxHp;
  t = await c.cmd('breakthrough');
  assert.match(t, /雷劫靈/);
  const spirit = p.room().livings().find((l) => l.protoId === 'common/thunder-spirit');
  assert.ok(spirit);
  w.d.combat.die(spirit, p);
  assert.equal(p.trialPassed, 'jindan');
});

test('法提瑪披露會：主線保底選中、會跟隨主人', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.quests.main.step = 5;
  goto(w, p, 'capital/fatima-workshop');
  await c.cmd('attend');
  w.advance(31);
  assert.ok(p.fatima, '沒有被選中');
  assert.equal(p.quests.main.step, 6);
  assert.ok(w.d.fatima.present(p));
  await c.cmd('s');
  assert.ok(w.d.fatima.present(p), '法提瑪沒有跟上');
  const t = await c.cmd('fatima');
  assert.match(t, /認證碼/);
  goto(w, p, 'capital/plaza');
  assert.match(await c.cmd(`kill fatima`), /星團法/);
  assert.ok(p.wanted > 0);
});

test('MH：借練習機、搭乘、同步率、戶外限定、破壞發射器通緝', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.quests.main.step = 6;
  goto(w, p, 'capital/hangar');
  let t = await c.cmd('ask hangar-chief about 借機');
  assert.equal(p.mhLoan, 'trainer', t);
  await c.cmd('board');
  assert.ok(p.mech);
  assert.equal(w.d.mecha.sync(p), 0.5);
  p.fatima = { template: 'iris', name: '伊莉絲', affinity: 40, level: 1, energy: 100, code: 'X' };
  w.d.fatima.spawn(p);
  assert.equal(w.d.mecha.sync(p), 1.2);
  goto(w, p, 'capital/temple');
  t = await c.cmd('n');
  goto(w, p, 'wilds/plain');
  t = await c.cmd('fire buster');
  assert.match(t, /沒有剩下/);
  p.mech.buster = 1;
  await c.cmd('fire buster');
  assert.ok(p.wanted >= 5000, '非戰區發射應被通緝');
});

test('主線荒野之戰：搭乘 MH 擊毀盜賊頭目', async () => {
  const w = makeWorld({ seed: 11 });
  const c = await newChar(w);
  const p = c.player;
  p.quests.main.step = 6;
  // 走到這一步的玩家通常已經在練武場學過機甲駕駛；這裡測的是流程，不要讓勝負只看一次亂數
  p.skills.pilot = 20;
  p.fatima = { template: 'iris', name: '伊莉絲', affinity: 40, level: 1, energy: 100, code: 'X' };
  w.d.fatima.spawn(p);
  p.mhLoan = 'trainer';
  goto(w, p, 'capital/hangar');
  await c.cmd('board');
  goto(w, p, 'wilds/outpost');
  const boss = p.room().livings().find((l) => l.protoId === 'wilds/bandit-leader-mh');
  assert.ok(boss, '前哨沒有盜賊頭目');
  await c.cmd('kill leader');
  assert.ok(until(w, () => boss.dead || !p.mech, 600), '戰鬥沒有結束');
  assert.ok(boss.dead, `MH 戰打輸了，剩餘耐久 ${p.mech?.hp}`);
  assert.equal(p.quests.main.step, 7);
  assert.ok(p.titles.includes('星墜之子'));
});

test('國家：建國、邀請、占領據點與經驗加成', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const c2 = await newChar(w, 'friend', '好友');
  const p = c.player;
  p.realm = 2;
  p.gold = 20000;
  await c.cmd('nation found 星輝國');
  assert.ok(p.nation);
  goto(w, c2.player, p.room().id);
  await c.cmd('nation invite friend');
  await c2.cmd('nation join');
  assert.equal(c2.player.nation, p.nation);
  goto(w, p, 'wilds/battlefield');
  for (const l of p.room().livings()) if (l !== p && !l.isPlayer) w.removeLiving(l);
  await c.cmd('claim');
  assert.equal(w.state.claims['wilds/battlefield'], p.nation);
  assert.equal(w.d.nation.expBonus(p), 1.1);
  assert.ok(w.d.nation.guardIn(p.room()));
});

test('結拜與結婚', async () => {
  const w = makeWorld();
  const a = await newChar(w, 'alpha', '阿爾法');
  const b = await newChar(w, 'bravo', '布拉沃');
  goto(w, a.player, 'capital/temple');
  goto(w, b.player, 'capital/temple');
  await a.cmd('swear bravo');
  await b.cmd('swear alpha');
  assert.equal(a.player.sworn[0].id, 'bravo');
  assert.equal(b.player.sworn[0].id, 'alpha');
  await a.cmd('propose bravo');
  await b.cmd('accept alpha');
  assert.equal(a.player.spouse.id, 'bravo');
  assert.equal(b.player.spouse.id, 'alpha');
  await a.cmd('divorce yes');
  assert.equal(a.player.spouse, null);
  assert.equal(b.player.spouse, null);
});

test('PK 規則：城內禁止、新手保護、非戰區殺人會被通緝', async () => {
  const w = makeWorld();
  const a = await newChar(w, 'alpha', '阿爾法');
  const b = await newChar(w, 'bravo', '布拉沃');
  goto(w, a.player, 'capital/plaza');
  goto(w, b.player, 'capital/plaza');
  assert.match(await a.cmd('kill bravo'), /城裡禁止/);
  goto(w, a.player, 'wilds/plain');
  goto(w, b.player, 'wilds/plain');
  assert.match(await a.cmd('kill bravo'), /新手/);
  a.player.exp = 5000;
  b.player.exp = 5000;
  await a.cmd('kill bravo');
  w.d.combat.die(b.player, a.player);
  assert.ok(a.player.wanted > 0);
  assert.ok(b.player.ghost);
});

test('彗星事件開始與結束、經驗加成', async () => {
  const w = makeWorld({ config: { cometEveryMin: 2, cometLastMin: 1 } });
  await newChar(w);
  w.advance(121);
  assert.ok(w.state.comet?.active, '彗星沒有出現');
  w.advance(61);
  assert.equal(w.state.comet.active, false);
});

test('師門任務：接任務、擊殺、覆命', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'mountains/practice-ground');
  await c.cmd('bai liuyun-senior');
  assert.equal(p.family, 'liuyun');
  await c.cmd('ask liuyun-senior about 任務');
  const s = p.quests.sect;
  assert.ok(s, '沒有接到任務');
  for (let i = 0; i < s.count; i++) {
    const npc = w.clone(s.target);
    npc.moveTo(p.room());
    w.d.combat.die(npc, p);
  }
  assert.equal(s.n, s.count);
  const exp = p.exp;
  await c.cmd('ask liuyun-senior about 任務');
  assert.equal(p.quests.sect, null);
  assert.ok(p.exp > exp);
  assert.ok(p.contrib > 0);
});

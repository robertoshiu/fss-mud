// v96：《凡人修仙傳・人界篇》修仙專屬系統——靈根、掌天瓶催熟煉丹、三槽化身、
// 靈獸出戰／神識海、法寶輪盤與本命青竹蜂雲劍、飛昇玉簡 HMAC 匯出／驗證。
import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { makeWorld, newChar, goto } from './helpers.js';
import { Player } from '../core/entity.js';
import fanren, {
  ROOTS, UNITS, ACTIVE_PETS, SEA_PETS, WHEEL, NATAL, RECIPES,
  ASCEND_SECRET, canonicalJson,
} from '../core/daemons/fanren.js';

async function setup() {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const D = w.d.fanren;
  D.ensure(p);
  // v98 aura：純武俠諸界關閉修仙系統；v96 的修仙系統測試改在凡人修仙・人界篇（tainan-market）進行。
  goto(w, p, 'w-fanren-human/tainan-market');
  return { w, c, p, D };
}

const shortIds = (p) => p.inv.map((it) => String(it.protoId || '').split('/').pop());

test('v96 靈根：ROOTS 七系倍率、測靈根壇限制、force 測試、不覆蓋既有 root', async () => {
  const { w, c, p, D } = await setup();
  const byId = Object.fromEntries(ROOTS.map((r) => [r.id, r]));
  assert.equal(byId.wei.rate, 0.65);
  assert.ok(byId.zhen.rate >= 1 && byId.zhen.rate <= 1.2);
  assert.equal(byId.tian.rate, 2.0);
  assert.equal(byId.wind.rate, 1.6);
  assert.equal(byId.thunder.rate, 1.7);
  assert.equal(byId.ice.rate, 1.6);
  assert.equal(byId.dark.rate, 1.6);
  assert.equal(ROOTS.length, 7);
  assert.equal(D.canJingzheTransform(p), false, '人界不可啟動驚蟄十二變完整變身');

  // 不在太南小會坊市・測靈根壇不能測
  goto(w, p, 'village/clinic');
  let out = D.testRoot(p, 'wind');
  assert.match(out, /太南|tainan-market|測靈根壇/);
  assert.equal(p.fanren.root, null);

  // force 選項可略過地點限制
  out = D.testRoot(p, '風靈根', { force: true });
  assert.match(out, /風靈根/);
  assert.match(out, /1\.6/);
  assert.equal(p.fanren.root.id, 'wind');
  assert.equal(p.fanren.root.rate, 1.6);

  // 已測過不可覆蓋
  out = D.testRoot(p, 'thunder', { force: true });
  assert.match(out, /風靈根|不可/);
  assert.equal(p.fanren.root.id, 'wind');

  // 正式在 tainan-market 測：id 與中文名皆可
  const w2 = makeWorld();
  const c2 = await newChar(w2);
  const p2 = c2.player;
  goto(w2, p2, 'w-fanren-human/tainan-market');
  assert.equal(p2.room().id, 'w-fanren-human/tainan-market');
  out = String(await c2.cmd('linggen test thunder'));
  assert.match(out, /雷靈根/);
  assert.match(out, /1\.7/);
  assert.equal(p2.fanren.root.id, 'thunder');
  const out3 = String(await c2.cmd('linggen test'));
  assert.match(out3, /雷靈根|不可/);
  assert.equal(p2.fanren.root.id, 'thunder');
  const w3 = makeWorld();
  const c3 = await newChar(w3);
  goto(w3, c3.player, 'w-fanren-human/tainan-market');
  const out4 = String(await c3.cmd('linggen test 冰靈根'));
  assert.match(out4, /冰靈根/);
  assert.equal(c3.player.fanren.root.id, 'ice');
});

test('v96 掌天瓶：每 240 pulse 凝 1 滴、上限 120、bottle drip 100／1000 催熟', async () => {
  const { w, p, D } = await setup();
  p.fanren.bottle.liquid = 0;
  p.fanren.bottle.lastPulse = 0;
  w.pulses = 240 * 3;
  assert.equal(D.syncBottle(p), 3);
  assert.equal(p.fanren.bottle.liquid, 3);
  // 不重複發放
  assert.equal(D.syncBottle(p), 0);
  assert.equal(p.fanren.bottle.liquid, 3);
  // 上限 120
  p.fanren.bottle.liquid = 119;
  p.fanren.bottle.lastPulse = w.pulses;
  w.pulses += 240 * 10;
  D.syncBottle(p);
  assert.equal(p.fanren.bottle.liquid, 120);

  // 沒有靈草時不消耗綠液
  p.fanren.bottle.liquid = 2;
  const outNoHerb = D.bottleDrip(p, 100);
  assert.match(outNoHerb, /靈草|lingcao/);
  assert.equal(p.fanren.bottle.liquid, 2);

  D.grantItem(p, 'lingcao', 2);
  const out100 = D.bottleDrip(p, 100);
  assert.match(out100, /百年靈草/);
  assert.ok(shortIds(p).includes('lingcao-100'));
  assert.equal(p.fanren.bottle.liquid, 1);
  const out1000 = D.bottleDrip(p, 1000);
  assert.match(out1000, /千年靈草/);
  assert.ok(shortIds(p).includes('lingcao-1000'));
  assert.equal(p.fanren.bottle.liquid, 0);

  const outBad = D.bottleDrip(p, 500);
  assert.match(outBad, /100|1000/);
  // 沒綠液
  D.grantItem(p, 'lingcao', 1);
  assert.match(D.bottleDrip(p, 100), /綠液不足/);
});

test('v96 煉丹：三種丹方材料／產出、alchemy 列表、alchemy use 與 eat 增修為', async () => {
  const { w, c, p, D } = await setup();
  D.grantItem(p, 'lingcao-100', 1);
  D.grantItem(p, 'lingcao-1000', 3);
  p.fanren.bottle.liquid = 5;
  assert.match(D.alchemy(p, ''), /zhuji-dan|築基丹/);

  // 築基丹：百年靈草 1＋綠液 1
  let out = D.alchemy(p, 'zhuji-dan');
  assert.match(out, /築基丹/);
  assert.equal(shortIds(p).filter((x) => x === 'zhuji-dan').length, 1);
  assert.equal(p.fanren.bottle.liquid, 4);
  // 降塵丹：千年靈草 1＋綠液 1
  out = D.alchemy(p, '降塵丹');
  assert.match(out, /降塵丹/);
  assert.equal(p.fanren.bottle.liquid, 3);
  // 補天丹：千年靈草 2＋綠液 2
  out = D.alchemy(p, 'butian-dan');
  assert.match(out, /補天丹/);
  assert.equal(p.fanren.bottle.liquid, 1);
  assert.equal(D.countItem(p, 'lingcao-1000'), 0);

  // alchemy use 增加 exp
  const e0 = p.exp || 0;
  out = D.alchemy(p, 'use zhuji-dan');
  assert.match(out, /修為/);
  assert.equal(p.exp, e0 + 5000);
  assert.equal(D.countItem(p, 'zhuji-dan'), 0);

  // eat 也可服用（含世界定義的 pill effect realm）；增加 exp
  const e1 = p.exp;
  const eatOut = String(await c.cmd('eat 降塵丹'));
  assert.match(eatOut, /降塵丹|修為/);
  assert.ok(p.exp > e1);
  assert.equal(D.countItem(p, 'jiangchen-dan'), 0);

  // 材料不足清楚報錯
  const outLack = D.alchemy(p, 'butian-dan');
  assert.match(outLack, /材料不足/);
});

test('v96 三槽化身：正規部署、獨立 HP、同 unit 不可重複、recall、五子單一實體與指令', async () => {
  const { w, c, p, D } = await setup();
  assert.deepEqual(p.fanren.slots, [null, null, null]);
  let out = D.deploy(p, '1 天煞魔屍');
  assert.match(out, /天煞魔屍/);
  assert.equal(p.fanren.slots[0].unit, 'tiansha-moshi');
  assert.equal(p.fanren.slots[0].hp, 6000);
  assert.equal(p.fanren.slots[0].maxHp, 6000);
  // 同一 unit 不可兩槽（即使換 id/名稱）
  out = D.deploy(p, '2 tiansha-moshi');
  assert.match(out, /嚴格唯一|不可/);
  assert.equal(p.fanren.slots[1], null);
  out = D.deploy(p, '3 天煞魔屍');
  assert.match(out, /嚴格唯一|不可/);
  assert.equal(p.fanren.slots[2], null);

  // 第二槽五子同心魔、第三槽大衍古傀
  D.deploy(p, '2 五子同心魔');
  D.deploy(p, '3 大衍古傀');
  assert.equal(p.fanren.slots[1].hp, 5200);
  assert.equal(p.fanren.slots[2].hp, 4200);
  // 五子同心魔只能佔一槽
  out = D.deploy(p, '3 五子同心魔');
  assert.match(out, /嚴格唯一|不可/);
  assert.equal(p.fanren.slots.filter((s) => s && s.unit === 'wuzi-tongxinmo').length, 1);

  // 各槽 HP 獨立
  p.fanren.slots[0].hp = 1234;
  assert.equal(p.fanren.slots[1].hp, 5200);
  assert.equal(p.fanren.slots[2].hp, 4200);
  const slotsOut = D.slotsText(p);
  assert.match(slotsOut, /1234\/6000/);
  assert.match(slotsOut, /5200\/5200/);
  assert.match(slotsOut, /4200\/4200/);

  // recall 單槽與全部；可再部署銀罡傀儡
  out = D.recall(p, '1');
  assert.match(out, /天煞魔屍/);
  assert.equal(p.fanren.slots[0], null);
  D.deploy(p, '1 銀罡傀儡');
  assert.equal(p.fanren.slots[0].hp, 7000);
  D.recall(p, 'all');
  assert.deepEqual(p.fanren.slots, [null, null, null]);

  // 指令：deploy 無參看可部署、deploy 帶槽、slots、deploy recall
  assert.match(String(await c.cmd('deploy')), /天煞魔屍|五子同心魔/);
  out = String(await c.cmd('deploy 2 五子同心魔'));
  assert.match(out, /五子同心魔/);
  assert.equal(p.fanren.slots[1].unit, 'wuzi-tongxinmo');
  assert.match(String(await c.cmd('slots')), /第 2 槽.*五子同心魔/);
  out = String(await c.cmd('deploy recall 2'));
  assert.match(out, /收回/);
  assert.equal(p.fanren.slots[1], null);
  // 錯誤槽位／不存在單位
  assert.match(D.deploy(p, '4 天煞魔屍'), /用法|1\|2\|3/);
  assert.match(D.deploy(p, '1 不存在傀儡'), /沒有/);
});

test('v96 靈獸：出戰限 1、神識海限 2、active/sea 不可混、toggle 與 passive 加成', async () => {
  const { w, c, p, D } = await setup();
  assert.equal(ACTIVE_PETS.length, 3);
  assert.equal(SEA_PETS.length, 7);
  assert.equal(p.fanren.pets.active, null);
  assert.deepEqual(p.fanren.pets.sea, []);
  assert.equal(D.passive(p).shenshi, 0);

  let out = D.pet(p, 'active 噬金蟲群');
  assert.match(out, /噬金蟲群/);
  assert.equal(p.fanren.pets.active, '噬金蟲群');
  out = D.pet(p, '啼魂獸');
  assert.match(out, /啼魂獸/);
  assert.equal(p.fanren.pets.active, '啼魂獸');
  assert.equal(p.fanren.pets.sea.length, 0);
  // 神識海靈寵不可設出戰
  out = D.pet(p, 'active 養魂木殘靈');
  assert.match(out, /神識海|不可混|不能/);
  assert.equal(p.fanren.pets.active, '啼魂獸');
  // 出戰靈獸不可放神識海
  out = D.pet(p, 'sea 噬金蟲群');
  assert.match(out, /出戰靈獸|不可混|不能/);
  assert.equal(p.fanren.pets.sea.length, 0);

  // 神識海 2 位
  out = D.pet(p, 'sea 養魂木殘靈');
  assert.match(out, /1\/2/);
  out = D.pet(p, 'sea 大衍神君神念碎片');
  assert.match(out, /2\/2/);
  assert.deepEqual(p.fanren.pets.sea, ['養魂木殘靈', '大衍神君神念碎片']);
  out = D.pet(p, 'sea 玄骨殘魂');
  assert.match(out, /已滿|2\/2/);
  assert.equal(p.fanren.pets.sea.length, 2);
  let ps = D.passive(p);
  assert.equal(ps.shenshi, 33, '養魂木 8＋大衍神君 25');
  assert.equal(ps.puppet, 15);
  assert.equal(ps['神識'], 33);

  // 再輸入同一位可卸下；可換其他神識海靈獸
  out = D.pet(p, 'sea 養魂木殘靈');
  assert.match(out, /卸下/);
  assert.deepEqual(p.fanren.pets.sea, ['大衍神君神念碎片']);
  D.pet(p, 'sea 青竹劍靈雛形');
  ps = D.passive(p);
  assert.equal(ps.natalSword, 12);
  assert.equal(ps.shenshi, 25);

  // 其他被動數值
  D.pet(p, 'sea clear');
  D.pet(p, 'sea 辛如音陣道靈印');
  assert.equal(D.passive(p).arrayDodge, 8);
  D.pet(p, 'sea clear');
  D.pet(p, 'sea 曲魂神識印記');
  assert.equal(D.passive(p).physicalResist, 10);
  D.pet(p, 'sea clear');
  D.pet(p, 'sea 玄骨殘魂');
  assert.equal(D.passive(p).ghostDamage, 20);
  assert.equal(D.passive(p).thunderTaken, 10);
  D.pet(p, 'sea clear');
  D.pet(p, 'sea 銀月（玲瓏妖妃分魂）');
  assert.equal(D.passive(p).fabao, 18);
  assert.equal(D.passive(p).weakpointHint, 1);

  // 卸下出戰與指令
  D.pet(p, 'none');
  assert.equal(p.fanren.pets.active, null);
  assert.match(String(await c.cmd('pet active 豹麟獸')), /豹麟獸/);
  assert.equal(p.fanren.pets.active, '豹麟獸');
  assert.match(String(await c.cmd('pets')), /出戰.*豹麟獸/);
});

test('v96 本命青竹蜂雲劍：72 口、溫養 0–5、3 解鎖大庚劍陣、5 解鎖辟邪神雷、native +40%', async () => {
  const { w, p, D } = await setup();
  assert.equal(p.fanren.fabao.natal.name, '青竹蜂雲劍');
  assert.equal(p.fanren.fabao.natal.count, 72);
  assert.equal(p.fanren.fabao.natal.temper, 0);
  assert.equal(NATAL.count, 72);
  let st = D.treasureStats(p);
  assert.equal(st.nativeBonus, 40);
  assert.equal(st.dageng, false);
  assert.equal(st.bixie, false);
  assert.equal(st.natalSword.temper, 0);
  assert.match(D.fabaoText(p), /七十二口|72/);
  assert.match(D.fabaoText(p), /大庚劍陣/);

  D.fabao(p, 'temper');
  D.fabao(p, 'temper');
  D.fabao(p, 'temper');
  st = D.treasureStats(p);
  assert.equal(st.temper, 3);
  assert.equal(st.dageng, true);
  assert.equal(st.bixie, false);
  assert.equal(p.fanren.fabao.natal.temper, 3);
  assert.match(D.fabaoText(p), /大庚劍陣已解鎖/);
  D.fabao(p, 'temper');
  D.fabao(p, 'temper');
  D.fabao(p, 'temper');
  st = D.treasureStats(p);
  assert.equal(st.temper, 5);
  assert.equal(st.bixie, true);
  assert.equal(p.fanren.fabao.natal.temper, 5, '不超過 5 級');
  assert.match(D.fabaoText(p), /辟邪神雷已解鎖/);
  // 溫養不掉落，仍在身上
  assert.equal(p.fanren.fabao.natal.name, '青竹蜂雲劍');
  assert.equal(p.fanren.fabao.natal.count, 72);
});

test('v96 法寶輪盤：六格、不重複、需持有靈寶或 unlock、auto、境界御使 1／2／3', async () => {
  const { w, c, p, D } = await setup();
  assert.deepEqual(WHEEL.map((x) => x.name), ['虛天鼎', '風雷翅', '元磁神山', '乾藍冰焰', '山河珠', '平天尺']);
  assert.equal(WHEEL.length, 6);
  // 未持有／未解鎖不可祭出
  let out = D.fabao(p, 'equip 虛天鼎');
  assert.match(out, /尚未持有|無法/);
  assert.equal(p.fanren.fabao.wheel.length, 0);
  // 持有背包物品即可
  for (const key of ['xu-tian-ding', 'fenglei-chi', 'ganlan-bingyan']) w.clone(`w-fanren-human/${key}`).moveTo(p);
  out = D.fabao(p, 'equip 虛天鼎');
  assert.match(out, /虛天鼎/);
  assert.equal(p.fanren.fabao.wheel[0], '虛天鼎');
  // 不可重複
  out = D.fabao(p, 'equip 虛天鼎');
  assert.match(out, /已在法寶輪盤/);
  assert.equal(p.fanren.fabao.wheel.length, 1);
  D.fabao(p, 'equip 風雷翅');
  D.fabao(p, 'equip 乾藍冰焰');
  assert.equal(p.fanren.fabao.wheel.length, 3);

  // 其他三件用 progress 解鎖
  const e1 = D.unlockTreasure(p, 'yuanci-shenshan');
  assert.ok(e1);
  assert.ok(D.unlockTreasure(p, 'shanhe-zhu'));
  assert.ok(D.unlockTreasure(p, 'pingtian-chi'));
  D.fabao(p, 'equip 元磁神山');
  D.fabao(p, 'equip 山河珠');
  D.fabao(p, 'equip 平天尺');
  assert.equal(p.fanren.fabao.wheel.length, 6);
  assert.equal(new Set(p.fanren.fabao.wheel).size, 6);
  assert.match(D.fabaoText(p), /目前已祭出 6\/6/);
  // 收起再祭回
  out = D.fabao(p, 'unequip 山河珠');
  assert.match(out, /收起/);
  assert.equal(p.fanren.fabao.wheel.length, 5);
  D.fabao(p, 'equip 山河珠');
  assert.equal(p.fanren.fabao.wheel.length, 6);

  // auto on/off
  assert.equal(D.fabao(p, 'auto on').includes('開啟'), true);
  assert.equal(p.fanren.fabao.auto, true);
  assert.equal(D.treasureStats(p).auto, true);
  D.fabao(p, 'auto off');
  assert.equal(p.fanren.fabao.auto, false);

  // 境界御使件數：結丹 1／元嬰 2／化神 3
  D.setLevel(p, 500);
  assert.equal(D.treasureStats(p).activeLimit, 1);
  D.setLevel(p, 700);
  assert.equal(D.treasureStats(p).activeLimit, 2);
  D.setLevel(p, 1000);
  assert.equal(D.treasureStats(p).activeLimit, 3);
  assert.match(D.fabaoText(p), /可同時御使 3 件/);
  assert.equal(D.treasureStats(p).wheelLimit, 6);
  // 指令 alias 與列表
  assert.match(String(await c.cmd('fabao list')), /虛天鼎.*風雷翅|虛天鼎/);
  assert.match(String(await c.cmd('本命法寶')), /青竹蜂雲劍/);
});

test('v96 飛昇資格：需等級 ≥987 且完成 w-fanren-jixiao（相容 feisheng／ascend）', async () => {
  const { w, c, p, D } = await setup();
  assert.equal(D.hasAscendQualification(p), false);
  assert.equal(D.exportJade(p), null);
  let out = D.ascend(p, 'export');
  assert.match(out, /尚未具備飛昇資格|不能匯出/);
  assert.match(out, /987/);

  p.quests.linesDone = ['w-fanren-jixiao'];
  D.setLevel(p, 986);
  assert.equal(D.hasAscendQualification(p), false, '等級不足');
  D.setLevel(p, 987);
  assert.equal(D.hasAscendQualification(p), true);
  // 舊相容 story id
  for (const id of ['w-fanren-feisheng', 'w-fanren-ascend']) {
    const w2 = makeWorld();
    const c2 = await newChar(w2);
    const p2 = c2.player;
    w2.d.fanren.setLevel(p2, 987);
    p2.quests.linesDone = [id];
    assert.equal(w2.d.fanren.hasAscendQualification(p2), true, id);
  }
  // 沒故事、有等級
  const w3 = makeWorld();
  const c3 = await newChar(w3);
  w3.d.fanren.setLevel(c3.player, 987);
  assert.equal(w3.d.fanren.hasAscendQualification(c3.player), false);
});

test('v96 飛昇玉簡 payload：白名單、keptTitle、legacyPassive、武俠剝離 filtered、HMAC 與 node:crypto 一致', async () => {
  const { w, c, p, D } = await setup();
  goto(w, p, 'w-fanren-human/tainan-market');
  D.testRoot(p, 'wind');
  p.fanren.bottle.liquid = 7;
  D.deploy(p, '1 天煞魔屍');
  D.deploy(p, '2 五子同心魔');
  D.deploy(p, '3 大衍古傀');
  D.pet(p, 'active 噬金蟲群');
  D.pet(p, 'sea 養魂木殘靈');
  D.pet(p, 'sea 大衍神君神念碎片');
  for (const key of ['xu-tian-ding', 'fenglei-chi', 'ganlan-bingyan', 'wuxing-zhibao', 'zhenling-gu-yu', 'jingxue-canpian', 'wuse-kongque-xue', 'feisheng-jade']) {
    w.clone(`w-fanren-human/${key}`).moveTo(p);
  }
  D.fabao(p, 'equip 虛天鼎');
  D.fabao(p, 'equip 風雷翅');
  D.fabao(p, 'equip 乾藍冰焰');
  D.fabao(p, 'temper');
  p.titles = ['某個稱號', '星宮客卿', '一等鹿鼎公'];
  p.gold = 12345;
  p.quests.linesDone = ['w-fanren-jixiao'];
  D.setLevel(p, 987);
  const jade = D.exportJade(p);
  assert.equal(typeof jade, 'string');
  const obj = JSON.parse(jade);
  assert.equal(obj.format, 'fss-fanren-ascend-jade');
  assert.equal(obj.version, 1);
  assert.equal(obj.hmac.length, 64);
  const payload = obj.payload;
  assert.equal(payload.level, 987);
  assert.equal(payload.realm.id, 'huashen');
  assert.equal(payload.realm.name, '化神');
  assert.match(payload.realm.stage, /化神/);
  assert.equal(payload.linggen.id, 'wind');
  assert.equal(payload.linggen.name, '風靈根');
  assert.equal(payload.linggen.rate, 1.6);
  assert.equal(payload.bottle.liquid, 7);
  assert.equal(payload.natalSword.name, '青竹蜂雲劍');
  assert.equal(payload.natalSword.count, 72);
  assert.equal(payload.natalSword.temper, 1);
  assert.deepEqual(payload.treasures.wheel, ['虛天鼎', '風雷翅', '乾藍冰焰']);
  assert.equal(payload.treasures.ganlan, true);
  assert.equal(payload.treasures.fenglei, true);
  assert.equal(payload.treasures.yuanci, true, '背包有五行至寶／元磁玉簡');
  assert.deepEqual(payload.puppets.map((s) => (s ? s.unit : null)), ['tiansha-moshi', 'wuzi-tongxinmo', 'dayan-gukui']);
  assert.equal(payload.puppets[0].hp, 6000);
  assert.deepEqual(payload.pets, { active: '噬金蟲群', sea: ['養魂木殘靈', '大衍神君神念碎片'] });
  assert.deepEqual(payload.spiritItems, ['zhenling-gu-yu', 'jingxue-canpian', 'wuse-kongque-xue']);
  assert.equal(payload.keptTitle, '一等鹿鼎公');
  assert.deepEqual(payload.legacyPassive, { id: 'xiajie-wudao-zhenyi', name: '下界武道真意', effect: '初入靈界神識／體魄 +5%' });
  // 武俠剝離：payload 不得有 skills／gold／inventory／titles／equipment
  for (const forbidden of ['skills', 'gold', 'inventory', 'equipment', 'equip', 'titles', 'bank']) {
    assert.equal(Object.prototype.hasOwnProperty.call(payload, forbidden), false, `payload 不應有 ${forbidden}`);
  }
  assert.equal(JSON.stringify(payload).includes('"skills"'), false);
  assert.equal(JSON.stringify(payload).includes('"gold"'), false);
  // filtered 只計數
  assert.equal(obj.filtered.gold, 12345);
  assert.ok(obj.filtered.martialSkills > 0);
  assert.ok(Number.isInteger(obj.filtered.martialItems));
  // HMAC 與 node:crypto 一致
  const expect = crypto.createHmac('sha256', ASCEND_SECRET).update(canonicalJson(payload)).digest('hex');
  assert.equal(obj.hmac, expect);
  const ver = D.verifyJade(jade);
  assert.equal(ver.ok, true);
  assert.deepEqual(ver.payload, payload);

  // keptTitle 優先序：星宮客卿（無鹿鼎公時）
  p.titles = ['其他', '星宮客卿'];
  D.setLevel(p, 987);
  const obj2 = JSON.parse(D.exportJade(p));
  assert.equal(obj2.payload.keptTitle, '星宮客卿');
  p.titles = ['只有這個'];
  const obj3 = JSON.parse(D.exportJade(p));
  assert.equal(obj3.payload.keptTitle, '只有這個');
  p.titles = [];
  const obj4 = JSON.parse(D.exportJade(p));
  assert.equal(obj4.payload.keptTitle, null);
});

test('v96 飛昇玉簡驗證：HMAC 通過、payload 竄改／HMAC 偽造／非 JSON 全部 FAIL、自訂密鑰', async () => {
  const { w, c, p, D } = await setup();
  p.quests.linesDone = ['w-fanren-jixiao'];
  D.setLevel(p, 987);
  const jade = D.exportJade(p);
  assert.ok(jade);
  const obj = JSON.parse(jade);
  assert.equal(D.verifyJade(jade).ok, true);
  const tampered = { ...obj, payload: { ...obj.payload, level: 986 } };
  const res = D.verifyJade(JSON.stringify(tampered));
  assert.equal(res.ok, false);
  assert.match(res.error, /HMAC|竄改|驗證/);
  assert.equal(D.verifyJade(JSON.stringify({ ...obj, payload: { ...obj.payload, keptTitle: '假冒' } })).ok, false);
  assert.equal(D.verifyJade(JSON.stringify({ ...obj, hmac: '0'.repeat(64) })).ok, false);
  assert.equal(D.verifyJade('not json at all').ok, false);
  assert.equal(D.verifyJade('{}').ok, false);
  assert.equal(D.verifyJade('null').ok, false);
  // 自訂密鑰
  const custom = D.exportJade(p, 'my-secret');
  assert.equal(D.verifyJade(custom).ok, false, '預設密鑰不能驗自訂密鑰玉簡');
  assert.equal(D.verifyJade(custom, 'my-secret').ok, true);
  assert.equal(D.verifyJade(jade, 'my-secret').ok, false);
  // ascend 指令：export 純 JSON；verify last／inspect；竄改 FAIL
  const outExport = String(await c.cmd('ascend export')).trim();
  assert.equal(outExport.startsWith('{'), true, 'ascend export 必須是純 JSON');
  const parsed = JSON.parse(outExport);
  assert.equal(parsed.payload.level, 987);
  const okOut = String(await c.cmd('ascend verify last'));
  assert.match(okOut, /^OK/);
  assert.match(okOut, /987/);
  const inspectOut = String(await c.cmd('ascend inspect last'));
  assert.match(inspectOut, /等級：987/);
  assert.match(inspectOut, /下界武道真意/);
  const badOut = String(await c.cmd('ascend verify ' + JSON.stringify(tampered)));
  assert.match(badOut, /^FAIL/);
  const textOut = String(await c.cmd('ascend verify hello'));
  assert.match(textOut, /^FAIL/);
});

test('v96 綜合狀態與指令：fanren status/realm/level、觀察 status、各 alias 已註冊', async () => {
  const { w, c, p, D } = await setup();
  const st = D.status(p);
  for (const key of ['等級', '境界', '靈根', '掌天瓶', '化身槽', '靈獸', '法寶', '飛昇資格', '驚蟄十二變']) {
    assert.ok(st.includes(key), `status 應含 ${key}`);
  }
  assert.match(st, /canJingzheTransform=false/);
  for (const name of ['fanren', '凡人', '修真', 'linggen', '靈根', 'bottle', '掌天瓶', '催熟', 'alchemy', '煉丹', 'deploy', '化身', '傀儡', 'slots', '槽位', 'pet', 'pets', '靈獸', 'fabao', '法寶', 'ascend', '飛昇', '玉簡']) {
    assert.ok(w.cmds.has(name), `指令 ${name} 已註冊`);
  }
  goto(w, p, 'w-fanren-human/tainan-market');
  assert.match(String(await c.cmd('fanren')), /修仙狀態/);
  assert.match(String(await c.cmd('fanren realm')), /等級/);
  assert.match(String(await c.cmd('fanren level 500')), /500/);
  assert.equal(D.levelOf(p), 500);
  assert.match(String(await c.cmd('fanren status')), /500/);
  assert.match(String(await c.cmd('linggen test wind')), /風靈根/);
  assert.match(String(await c.cmd('linggen')), /風靈根.*1\.6/);
  assert.match(String(await c.cmd('bottle')), /掌天瓶/);
  assert.match(String(await c.cmd('alchemy')), /丹方/);
  assert.match(String(await c.cmd('deploy')), /可部署傀儡/);
  assert.match(String(await c.cmd('slots')), /化身槽/);
  assert.match(String(await c.cmd('pet')), /靈獸/);
  assert.match(String(await c.cmd('fabao')), /青竹蜂雲劍/);
  assert.match(String(await c.cmd('ascend status')), /飛昇玉簡/);
});

test('v96 存檔：toJSON/Player.fromJSON 保存 fanren，舊存檔無此欄可 ensure，不影響 NPC', async () => {
  const { w, c, p, D } = await setup();
  goto(w, p, 'w-fanren-human/tainan-market');
  D.testRoot(p, 'wind');
  p.fanren.bottle.liquid = 9;
  D.deploy(p, '1 天煞魔屍');
  D.pet(p, 'active 噬金蟲群');
  D.pet(p, 'sea 養魂木殘靈');
  D.unlockTreasure(p, 'yuanci-shenshan');
  D.fabao(p, 'equip 元磁神山');
  D.fabao(p, 'temper');
  const json = p.toJSON();
  assert.ok(json.fanren, 'toJSON 含 fanren');
  assert.equal(json.fanren.root.id, 'wind');
  assert.equal(json.fanren.slots[0].unit, 'tiansha-moshi');
  const p2 = Player.fromJSON(w, JSON.parse(JSON.stringify(json)));
  assert.equal(p2.fanren.root.id, 'wind');
  assert.equal(p2.fanren.root.rate, 1.6);
  assert.equal(p2.fanren.bottle.liquid, 9);
  assert.equal(p2.fanren.slots[0].name, '天煞魔屍');
  assert.equal(p2.fanren.pets.active, '噬金蟲群');
  assert.deepEqual(p2.fanren.pets.sea, ['養魂木殘靈']);
  assert.deepEqual(p2.fanren.fabao.wheel, ['元磁神山']);
  assert.equal(p2.fanren.fabao.natal.temper, 1);
  assert.equal(w.d.fanren.levelOf(p2) >= w.d.fanren.levelOf(p), true);

  // 舊存檔沒有 fanren：fromJSON 不炸、ensure 惰性建立
  const old = JSON.parse(JSON.stringify(json));
  delete old.fanren;
  const p3 = Player.fromJSON(w, old);
  assert.equal(p3.fanren, null);
  const f3 = w.d.fanren.ensure(p3);
  assert.ok(f3);
  assert.deepEqual(f3.slots, [null, null, null]);
  assert.deepEqual(f3.pets, { active: null, sea: [] });
  assert.equal(f3.fabao.natal.name, '青竹蜂雲劍');
  assert.equal(f3.bottle.liquid, 0);

  // NPC 不會被 ensure 加上 fanren
  const npc = w.clone('w-fanren-human/han-li');
  assert.equal(npc.fanren, undefined);
  assert.equal(w.d.fanren.ensure(npc), null);
  assert.equal(npc.fanren, undefined);
});

test('v96 世界資料與完整度：tainan-market、必要物品、world.validate 乾淨', async () => {
  const { w } = await setup();
  assert.ok(w.room('w-fanren-human/tainan-market'), '太南小會坊市・測靈根壇房間存在');
  assert.ok(w.room('w-fanren-human/qixuan-back'), '七玄門後山入口房間存在');
  for (const key of ['lingcao', 'lingcao-100', 'lingcao-1000', 'bottle-liquid', 'zhuji-dan', 'jiangchen-dan', 'butian-dan', 'xu-tian-ding', 'ganlan-bingyan', 'fenglei-chi', 'yuanci-shenguang-jade', 'feisheng-jade', 'zhenling-gu-yu', 'jingxue-canpian', 'wuse-kongque-xue', 'wuxing-zhibao']) {
    assert.ok(w.protos.has(`w-fanren-human/${key}`), `必要物品 ${key} 存在`);
  }
  assert.deepEqual(w.validate(), []);
});

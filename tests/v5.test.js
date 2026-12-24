import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { MAIN, SECT_TARGETS, BOUNTIES } from '../core/content/quests.js';
import { REALMS } from '../core/realms.js';

const stepIndex = (id) => MAIN.findIndex((q) => q.id === id);

test('裝備需求依出處等級：異界劇情獎勵與商店貨在當地穿得上', () => {
  const w = makeWorld();
  const I = w.d.items;
  const req = (id) => I.reqRealm(w.clone(id));
  const zhuji = REALMS.findIndex((r) => r.id === 'zhuji');
  // 萬王之王主線首領已依原作戰力重構上調（藍達 275／黑暗邪神 285），劇情獎勵「征服者之劍」來源等級 275 → 元嬰（4）。
  assert.ok(req('w-kok/conqueror-sword') <= 4, '萬王之王劇情獎勵最多元嬰');
  assert.ok(req('w-pili/yinfeng-blade') <= zhuji, '霹靂商店貨最多築基');
  // 歐陽鋒已上調至 342（五絕），其蛇頭鐵杖依出處換算為金丹（3）；不再是新手築基裝備。
  assert.ok(req('w-xiake/snake-staff') <= 3, '蛇頭鐵杖最多金丹');
  assert.equal(req('common/iron-blade'), 0, '新手村賣的刀沒有需求');
  // 高等首領的兵器有對應的等級需求（境界需求改由等級換算，築基以上只出現在 230 級以後的裝備）
  const god = w.clone('w-pili/fallen-god-blade');
  assert.ok(I.reqLevel(god) >= 100, `魔神兵器需求 ${I.reqLevel(god)} 級`);
  assert.equal(I.reqRealm(god), I.reqLevel(god) >= 230 ? zhuji : 1);
  // 不會比依強度算的更嚴格
  for (const [id, p] of w.protos) {
    if (p.kind !== 'item' || !(p.weapon || p.armor)) continue;
    const it = w.clone(id);
    assert.ok(I.reqRealm(it) <= I.tier(it) - 1, id);
  }
});

test('主線第二章：星門異動 → 初入異界 → 三條、六條劇情 → 彗星之源', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.quests.main.step = stepIndex('gate');
  goto(w, p, 'capital/fatima-workshop');
  await c.cmd('ask meister about 星門');
  assert.equal(MAIN[p.quests.main.step].id, 'portal');
  // travel quest 帶去星門
  assert.equal(w.d.nav.questRoom(p), 'gate/hall');
  goto(w, p, 'gate/hall');
  await c.cmd('portal eastern');
  assert.equal(MAIN[p.quests.main.step].id, 'echoes');
  // 完成劇情線累計
  p.quests.linesDone = ['a', 'b'];
  w.d.quest.onLineDone(p);
  assert.equal(MAIN[p.quests.main.step].id, 'echoes');
  p.quests.linesDone.push('c');
  w.d.quest.onLineDone(p);
  assert.equal(MAIN[p.quests.main.step].id, 'six');
  p.quests.linesDone.push('d', 'e', 'f');
  w.d.quest.onLineDone(p);
  assert.equal(MAIN[p.quests.main.step].id, 'source');
  // 擊敗彗星之影
  goto(w, p, 'gate/depths');
  const shade = p.room().livings().find((l) => l.protoId === 'gate/comet-shade');
  assert.ok(shade, '星門深處有彗星之影');
  w.d.combat.die(shade, p);
  assert.equal(p.quests.main.step, stepIndex('source') + 1, '第二章「彗星之源」完成，接續第三章「萬界歸一」');
  assert.equal(MAIN[p.quests.main.step].id, 'fillmore-restart', '下一步是星團再啟');
  assert.ok(p.titles.includes('萬界行者'));
  const ring = p.inv.find((o) => o.protoId === 'gate/comet-heart');
  assert.ok(ring, '拿到彗心星環');
  assert.equal(ring.quality, 'legend');
  assert.ok(ring.mods.hp > 0);
});

test('已經完成三條劇情的人，走到異界篇時直接跳過', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.quests.linesDone = ['a', 'b', 'c', 'd'];
  p.quests.main.step = stepIndex('portal');
  goto(w, p, 'gate/hall');
  assert.match(await c.cmd('portal dream'), /建議 20–60 級/, '實力差太多要先確認');
  assert.equal(p.room().id, 'gate/hall');
  await c.cmd('portal dream');
  assert.equal(MAIN[p.quests.main.step].id, 'six', '三條已達成，停在累計六條');
  assert.match(await c.cmd('quest'), /4\/6/);
});

test('異界首領會掉彗星碎晶', () => {
  const w = makeWorld({ seed: 11 });
  const room = w.room('gate/hall');
  // 挑一隻原本掉落表裡沒有碎晶的異界首領
  const [id] = [...w.protos].find(([pid, pr]) => pr.kind === 'npc' && pid.startsWith('w-') && pr.flags?.includes('boss') && !(pr.drops || []).some((d) => String(d.item).includes('comet-crystal')));
  let crystals = 0;
  for (let i = 0; i < 60; i++) {
    const boss = w.clone(id);
    boss.moveTo(room);
    const corpse = w.d.combat.makeCorpse(boss);
    crystals += corpse.inv.filter((o) => o.protoId === 'common/comet-crystal').length;
    w.removeLiving(boss);
  }
  assert.ok(crystals >= 10 && crystals <= 35, `${id}：60 隻掉了 ${crystals} 塊`);
});

test('星門大廳：錢莊分號可以存物品，帳房發懸賞', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'gate/hall');
  const it = w.clone('common/iron-sword');
  it.moveTo(p);
  await c.cmd(`store @${it.uid}`);
  assert.equal(p.storage.length, 1);
  p.gold = 100;
  await c.cmd('deposit 50');
  assert.equal(p.bank, 50);
  w.d.skills.power = () => 120;
  await c.cmd('ask teller about 懸賞');
  assert.ok(p.quests.bounty, '接到懸賞');
});

test('師門任務與懸賞延伸到異界，next 會推薦還沒走過的異界', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const at = (list, pw) => list.filter((t) => pw >= t.min && pw <= t.max);
  assert.ok(at(SECT_TARGETS, 120).some((t) => t.target.startsWith('w-')));
  assert.ok(at(BOUNTIES, 120).filter((t) => t.target.startsWith('w-')).length >= 5);
  w.d.skills.power = () => 50;
  const tips = w.d.guide.next(p).join('\n');
  assert.match(tips, /portal \w+/);
  // 走完的異界不再推薦
  const line = [...w.d.story.lines.values()].find((l) => tips.includes(l.title));
  assert.ok(line);
  (p.quests.linesDone ||= []).push(line.id);
  assert.ok(!w.d.guide.next(p).join('\n').includes(line.title));
});

test('新角色的下一步不會叫人去異界', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const tips = w.d.guide.next(c.player).join('\n');
  assert.ok(!/portal/.test(tips), tips);
  assert.match(tips, /星墜村/);
});

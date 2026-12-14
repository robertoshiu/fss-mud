import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto, until } from './helpers.js';

test('休息：診所新手免費、補滿；別處不能休息時指出最近的休息處；實力高要付錢', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.hp = 10;
  p.food = 5;
  goto(w, p, 'village/square');
  assert.match(await c.cmd('rest'), /最近能休息的地方/);
  goto(w, p, 'village/clinic');
  const t = await c.cmd('rest');
  assert.match(t, /新手不收錢/);
  assert.equal(p.hp, p.maxHp);
  assert.equal(p.food, p.maxFood);
  // 實力高了要收錢
  for (const k of ['sword', 'dodge', 'parry', 'force']) p.skills[k] = 60;
  p.hp = 10;
  p.gold = 1000;
  await c.cmd('rest');
  assert.ok(p.gold < 1000, '有收錢');
});

test('打工：麥田賺錢、耗精神、要間隔', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'village/west-field');
  const g0 = p.gold;
  const j0 = p.jing;
  assert.match(await c.cmd('work'), /賺到 \d+ 星團幣/);
  assert.ok(p.gold > g0);
  assert.ok(p.jing < j0);
  assert.match(await c.cmd('work'), /喘口氣|正忙著/);
  p.busy = 0;
  goto(w, p, 'village/square');
  assert.match(await c.cmd('work'), /最近可以打工的地方/);
});

test('補給：supply 列出最近的休息處、食物、水源；travel 旅店 走到最近的休息處', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'village/square');
  const t = await c.cmd('supply');
  assert.match(t, /休息（rest）：/);
  assert.match(t, /雜貨鋪/);
  assert.match(t, /小溪邊/);
  await c.cmd('travel 旅店');
  assert.ok(until(w, () => w.d.service.canRestHere(p.room()), 120), `停在 ${p.room().id}`);
});

test('危險區域：描述警告、走進去要再走一次、travel 會先提醒', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-xiake/west-gate');
  assert.equal(w.d.service.dangerFor(p, 'w-xiake/highway'), 'deadly');
  assert.match(await c.cmd('west'), /很可能沒命/);
  assert.equal(p.room().id, 'w-xiake/west-gate', '第一次被擋下');
  await c.cmd('west');
  assert.equal(p.room().id, 'w-xiake/highway', '第二次真的進去');
  assert.match(c.text(), /危險區域/);
  // travel 經過危險區域要確認
  w.d.combat.stopAll(p);
  goto(w, p, 'w-xiake/entry');
  assert.match(await c.cmd('travel w-xiake/ferry'), /繞不開危險區域/);
  assert.ok(!p.travelling);
  await c.cmd('travel w-xiake/ferry');
  assert.ok(p.travelling?.confirmed, '確認後出發');
});

test('新手區怪物變多、野獸掉獸皮、人形敵人帶錢', () => {
  const w = makeWorld({ seed: 6 });
  const woods = w.room('village/woods');
  w.resetZone(w.zones.get('village'));
  const boars = woods.livings().filter((l) => l.protoId === 'village/wild-boar').length;
  assert.equal(boars, 3, '林間空地 2+1 隻野豬');
  let hides = 0;
  for (let i = 0; i < 30; i++) {
    const b = w.clone('village/wild-boar');
    b.moveTo(woods);
    hides += w.d.combat.makeCorpse(b).inv.filter((o) => o.protoId === 'common/beast-hide').length;
    w.removeLiving(b);
  }
  assert.ok(hides >= 10, `30 隻掉 ${hides} 張獸皮`);
  const d = w.clone('wilds/deserter');
  d.moveTo(w.room('wilds/old-road'));
  assert.ok(w.d.combat.makeCorpse(d).gold > 0, '逃兵身上有錢');
});

test('攻略：依實力說明階段與補給', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const t = await c.cmd('攻略');
  assert.match(t, /新手：星墜村/);
  assert.match(t, /補給：/);
  assert.match(t, /下一階段/);
});

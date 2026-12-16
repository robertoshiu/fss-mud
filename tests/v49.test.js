import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

test('禁止打鬥的地方解鎖高階對手與師傅；低階一般 NPC 仍受清靜之地保護', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const C = w.d.combat;

  // 清靜之地（茶館）：100 級紅豆、200 級師父洪七公可動手；低階 cloned 村民不行。
  goto(w, p, 'w-xiake/teahouse');
  const redbean = p.room().livings().find((l) => l.protoId === 'w-xiake/storyteller');
  const hong = p.room().livings().find((l) => l.protoId === 'w-xiake/hong-qigong');
  assert.equal(C.canAttack(p, redbean, 'kill'), null, '100 級紅豆在清靜之地解鎖');
  assert.equal(C.canAttack(p, hong, 'kill'), null, '200 級師父洪七公在清靜之地解鎖');
  const low = w.clone('village/elder');
  low.moveTo(p.room());
  assert.match(C.canAttack(p, low, 'kill'), /清靜之地|不是你能動手/, '低階村民仍受清靜之地保護');

  // 城內清靜之地的高階劇情對手（天照帝 300 級）與高階商人（葛無涯 160 級）也解鎖。
  goto(w, p, 'capital/palace-court');
  const amaterasu = p.room().livings().find((l) => l.protoId === 'capital/amaterasu');
  assert.ok(amaterasu);
  assert.equal(C.canAttack(p, amaterasu, 'kill'), null, '300 級天照帝在皇宮清靜之地解鎖');
  goto(w, p, 'peak/hermit-cave');
  const hermit = p.room().livings().find((l) => l.protoId === 'peak/hermit');
  assert.ok(hermit);
  assert.equal(C.canAttack(p, hermit, 'kill'), null, '160 級商人葛無涯在清靜之地解鎖');

  // 低階 nokill 居民（王都掌櫃）仍在清靜之地被擋。
  goto(w, p, 'capital/bank');
  const banker = p.room().livings().find((l) => l.protoId === 'capital/banker');
  assert.ok(banker);
  assert.match(C.canAttack(p, banker, 'kill'), /清靜之地|不是你能動手/, '低階掌櫃仍受保護');
});

test('清靜之地的高階對手可用 kill 指令直接開戰；低階 clone 仍被擋', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-xiake/teahouse');
  const out = await c.cmd('kill 紅豆');
  assert.ok(!/清靜之地/.test(out), `高階對手在清靜之地可開戰：${out}`);
  assert.ok(p.targets.some((t) => t.protoId === 'w-xiake/storyteller'), '已對紅豆開戰');
  w.d.combat.stopAll(p);

  const low = w.clone('village/elder');
  low.moveTo(p.room());
  const lowOut = await c.cmd(`kill ${low.name}`);
  assert.match(lowOut, /清靜之地|不是你能動手/);
  assert.ok(!p.targets.includes(low), '低階 clone 仍不能在被保護的清靜之地開戰');
});

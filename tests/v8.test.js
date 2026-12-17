import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto, until } from './helpers.js';

const setup = async (seed = 3) => {
  const w = makeWorld({ seed });
  const c = await newChar(w);
  const p = c.player;
  for (const k of ['unarmed', 'dodge', 'parry', 'force']) p.skills[k] = 20;
  p.exp = 20000;
  return { w, c, p };
};

test('切磋練功：洪七公在武廟（清靜之地）也肯過招，配合實力出手，打完指點並回復原狀', async () => {
  const { w, c, p } = await setup();
  goto(w, p, 'w-xiake/teahouse');
  const hong = p.room().livings().find((l) => l.protoId === 'w-xiake/hong-qigong');
  assert.ok(hong.has('spar'));
  const exp0 = p.exp;
  const pts0 = (p.pts.unarmed || 0) + (p.skills.unarmed ** 2);
  const t = await c.cmd('fight 洪七公');
  assert.match(t, /請前輩指教/);
  assert.ok(hong.spar, '進入切磋');
  assert.ok(hong.level <= w.d.skills.power(p), `收斂功力：${hong.level}`);
  assert.ok(until(w, () => !hong.spar, 300), '切磋結束');
  assert.equal(hong.level, 340, '功力恢復');
  assert.equal(hong.hp, hong.maxHp, '氣血回滿');
  assert.ok(p.exp > exp0, '得到經驗');
  assert.ok((p.pts.unarmed || 0) + (p.skills.unarmed ** 2) > pts0, '拳腳有長進');
  assert.match(c.text(), /指點讓你獲得/);
  assert.ok(p.hp > 0 && !p.ghost, '不會死');
  // 冷卻中
  p.hp = p.maxHp;
  assert.match(await c.cmd('fight 洪七公'), /過 \d+ 分鐘再來/);
});

test('切磋練功：被通緝或氣血不足時不肯過招；問「切磋」會說明', async () => {
  const { w, c, p } = await setup();
  goto(w, p, 'w-xiake/ferry');
  p.wanted = 100;
  assert.match(await c.cmd('fight 郭靖'), /官司/);
  p.wanted = 0;
  p.hp = Math.floor(p.maxHp * 0.3);
  assert.match(await c.cmd('fight 郭靖'), /傷還沒好/);
  assert.match(await c.cmd('ask 郭靖 about 切磋'), /fight/);
});

test('切磋練功：逃跑沒有指點，對方恢復原狀', async () => {
  const { w, c, p } = await setup(5);
  goto(w, p, 'w-xiake/ferry');
  const guo = p.room().livings().find((l) => l.protoId === 'w-xiake/guojing');
  await c.cmd('fight 郭靖');
  assert.ok(guo.spar);
  const exp0 = p.exp;
  w.d.combat.stopAll(p);
  assert.ok(!guo.spar);
  assert.equal(guo.level, 340);
  assert.equal(p.exp, exp0);
});

test('切磋練功：50 級以下的一般人物不能動手；清靜之地只解鎖高階對手與師父，低階仍受保護', async () => {
  const { w, c, p } = await setup();
  goto(w, p, 'village/woods');
  const elder = w.clone('village/elder');
  elder.moveTo(p.room());
  assert.match(await c.cmd(`fight ${elder.name}`), /不是你能動手/);
  goto(w, p, 'w-xiake/teahouse');
  // 低階角色在清靜之地仍不能動手
  const low = w.clone('village/elder');
  low.moveTo(p.room());
  assert.match(await c.cmd(`kill ${low.name}`), /清靜之地|不是你能動手/);
  // 50 級以上高階對手（紅豆 100 級）與師傅（洪七公 340 級）在清靜之地解鎖，可動手／擊殺。
  const redbean = p.room().livings().find((l) => l.protoId === 'w-xiake/storyteller');
  const hong = p.room().livings().find((l) => l.protoId === 'w-xiake/hong-qigong');
  assert.equal(w.d.combat.canAttack(p, redbean, 'kill'), null, '100 級紅豆在清靜之地可動手');
  assert.equal(w.d.combat.canAttack(p, hong, 'kill'), null, '340 級師父洪七公在清靜之地可動手');
});

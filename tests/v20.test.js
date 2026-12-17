import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto, until } from './helpers.js';

async function setup() {
  const w = makeWorld({ seed: 5 });
  const c = await newChar(w);
  const p = c.player;
  for (const k of ['unarmed', 'dodge', 'parry', 'force']) p.skills[k] = 120;
  p.exp = 200000;
  const room = [...w.rooms.values()].find((r) => r.livings().some((l) => l.protoId === 'mountains/bamboo-viper'));
  goto(w, p, room.id);
  for (const o of room.livings()) if (o !== p && o.protoId !== 'mountains/bamboo-viper') w.removeLiving(o);
  const snake = room.livings().find((l) => l.protoId === 'mountains/bamboo-viper');
  for (const o of room.livings()) if (o !== p && o !== snake) w.removeLiving(o);
  // 這裡測的是主動怪的生死規則，不測「低 3 級以上不主動攻擊」（見 v27）
  w.d.life.AGGRO_GAP = Infinity;
  w.d.life.npcAct(snake);
  return { w, c, p, snake };
}

test('主動攻擊的敵人：普通一擊先昏倒、戰鬥不停，下一擊才致命', async () => {
  const { w, p, snake } = await setup();
  assert.ok(snake.targets.includes(p), '蛇主動攻擊');
  assert.ok(w.d.combat.lethal(p, snake), '你也可以取牠的命');
  until(w, () => snake.dead || snake.unconscious > 0, 300);
  assert.ok(!snake.dead && snake.unconscious > 0, '先昏倒');
  assert.ok(p.targets.includes(snake), '戰鬥沒有停');
  until(w, () => snake.dead, 60);
  assert.ok(snake.dead, '昏倒後再被打就死');
});

test('主動攻擊的敵人：暴擊當場斃命；昏倒過一次的再被打倒直接死；不主動攻擊的怪物直接死', async () => {
  const { w, p, snake } = await setup();
  const C = w.d.combat;
  C.receiveDamage(snake, snake.hp + 10, p, { crit: true });
  assert.ok(snake.dead, '暴擊致死');
  const { w: w2, p: p2, snake: s2 } = await setup();
  const C2 = w2.d.combat;
  C2.receiveDamage(s2, s2.hp + 10, p2);
  assert.ok(!s2.dead && s2.unconscious > 0, '第一次昏倒');
  C2.wake(s2);
  C2.receiveDamage(s2, s2.hp + 10, p2);
  assert.ok(s2.dead, '第二次被打倒直接死');
  // 不主動攻擊的怪物
  const boar = w.clone('village/wild-boar');
  boar.moveTo(p.room());
  C.startFight(p, boar, 'kill');
  C.receiveDamage(boar, boar.hp + 10, p);
  assert.ok(boar.dead, '野豬直接死');
  // 玩家照舊先昏倒
  const { w: w3, p: p3, snake: s3 } = await setup();
  w3.d.combat.receiveDamage(p3, p3.hp + 10, s3, { crit: true });
  assert.ok(!p3.ghost && p3.unconscious > 0, '玩家先昏倒');
});

test('切磋（fight）照舊點到為止，不會死', async () => {
  const w = makeWorld({ seed: 5 });
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'village/woods');
  const boar = w.clone('village/wild-boar');
  boar.moveTo(p.room());
  w.d.combat.startFight(p, boar, 'fight');
  assert.ok(!w.d.combat.lethal(p, boar));
  w.d.combat.receiveDamage(boar, boar.hp + 10, p, { crit: true });
  assert.ok(!boar.dead, '切磋不致命');
});

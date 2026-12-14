import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto, until } from './helpers.js';

const strip = (t) => t.replace(/\{[A-Z]+\}/g, '');

test('死亡補償：經驗、潛能加上去；敗給的對手 30 回合內不能再挑戰、也不會主動找你', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.exp = 20000;
  p.pot = 400;
  goto(w, p, 'w-pili/road');
  const foe = w.clone('w-pili/blood-assassin');
  foe.moveTo(p.room());
  w.d.combat.die(p, foe);
  assert.equal(p.exp, 20400);
  assert.ok(p.pot > 400, '潛能變多');
  assert.ok(p.lostTo['w-pili/blood-assassin']);
  // 復活回到同一個房間：殺手不會主動攻擊，玩家也不能挑戰
  p.ghost = false;
  p.hp = p.maxHp;
  goto(w, p, 'w-pili/road');
  foe.moveTo(p.room());
  assert.equal(w.d.life.pickVictim(foe, p.room()), null, '不會主動找剛打贏的玩家');
  const t = strip(await c.cmd(`kill @${foe.uid}`));
  assert.match(t, /不可挑戰|回合才能再挑戰/);
  // 冷卻過後、對方又遠比你強：標示不可挑戰
  w.advance(70);
  assert.equal(w.d.combat.challengeBlock(p, foe)?.kind, 'strong');
  assert.match(strip(await c.cmd('look')), /〔不可挑戰〕/);
  // 等級接近了就能再挑戰
  for (const k of ['unarmed', 'dodge', 'parry', 'force']) p.skills[k] = 300;
  assert.ok(w.d.skills.power(p) >= 95);
  assert.equal(w.d.combat.challengeBlock(p, foe), null);
});

test('沒輸過的對手照樣可以打；look 看得到敵方等級、氣血與勝算', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'village/woods');
  const boar = p.room().livings().find((l) => l.protoId === 'village/wild-boar') || (() => { const b = w.clone('village/wild-boar'); b.moveTo(p.room()); return b; })();
  assert.match(strip(await c.cmd('look')), /Lv5/);
  const t = strip(await c.cmd(`look @${boar.uid}`));
  assert.match(t, /等級 5/);
  assert.match(t, /氣血 \d+\/\d+/);
  assert.match(t, /勝算/);
  assert.match(strip(await c.cmd(`consider @${boar.uid}`)), /等級 5（你 \d+）/);
});

test('自己的等級：score、hp 與網頁面板都看得到', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const lv = w.d.skills.power(p);
  assert.match(strip(await c.cmd('score')), new RegExp(`等級：${lv}`));
  assert.match(strip(await c.cmd('hp')), new RegExp(`等級 ${lv}`));
});

test('武功升級曲線平緩：高等級每升一級需要的點數是線性的', () => {
  const w = makeWorld();
  const S = w.d.skills;
  assert.equal(S.need(0), 26);
  assert.ok(S.need(100) < 700, '100 級時不到 700 點');
  assert.ok(S.need(200) / S.need(100) < 2.1, '線性成長');
});

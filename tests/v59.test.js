import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

test('戰鬥絕招代號不再撞號：拳腳的盾牆震擊、劍法的聖劍破曉都能正確施展，且冷卻各自獨立', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'movekeys', '招式測試');
  const p = c.player;
  for (const k of ['force', 'unarmed', 'sword', 'parry', 'dodge']) p.skills[k] = 200;
  for (const id of ['xianglong-zhang', 'knight-shield-bash', 'tianchao-jian', 'holy-knight-sword']) p.skills[id] = 150;
  p.neili = p.maxNeili = 99999;
  // 劍招需要持劍；拳腳招仍可空手施展。
  const sword = w.clone('common/steel-sword');
  sword.moveTo(p);
  sword.equipped = 'weapon';
  p.equip.weapon = sword;

  const S = w.d.skills;
  const status = S.performStatus(p);
  assert.equal(new Set(status.map((x) => x.key)).size, status.length, '戰鬥快捷列每個絕招都有唯一代號');
  const knight = status.find((x) => x.skill === 'knight-shield-bash' && x.key.endsWith('.p1'));
  const dragon = status.find((x) => x.skill === 'xianglong-zhang' && x.key.endsWith('.p1'));
  const holy = status.find((x) => x.skill === 'holy-knight-sword' && x.key.endsWith('.p1'));
  const tianchao = status.find((x) => x.skill === 'tianchao-jian' && x.key.endsWith('.p1'));
  assert.ok(knight && dragon && holy && tianchao);
  assert.equal(knight.name, '盾牆震擊', '騎士盾擊的絕招改名為忠實原著且不與招式同名的盾牆震擊');
  assert.equal(holy.name, '聖劍破曉', '聖者之劍的絕招改名為聖劍破曉');
  assert.notEqual(knight.name, '騎士盾擊');
  assert.notEqual(holy.name, '聖者之劍');
  assert.equal(knight.key, 'unarmed.knight-shield-bash.p1', '同類別撞號的拳腳招加上武功 id');
  assert.equal(dragon.key, 'unarmed.xianglong-zhang.p1');
  assert.equal(holy.key, 'sword.holy-knight-sword.p1', '同類別撞號的劍招加上武功 id');
  assert.equal(tianchao.key, 'sword.tianchao-jian.p1');

  // 武功面板也拿到同一組唯一代號與正確類別，不會把武功 id 當成類別。
  const ui = w.d.ui.skills(p);
  const uiKeys = ui.performs.map((x) => x.key);
  assert.equal(new Set(uiKeys).size, uiKeys.length, '武功面板絕招代號不重複');
  assert.equal(ui.performs.find((x) => x.skill === 'knight-shield-bash').key, knight.key);
  assert.equal(ui.performs.find((x) => x.skill === 'knight-shield-bash').cat, 'unarmed');
  assert.equal(ui.performs.find((x) => x.skill === 'holy-knight-sword').key, holy.key);
  assert.equal(ui.performs.find((x) => x.skill === 'holy-knight-sword').cat, 'sword');

  const list = strip(await c.cmd('perform'));
  assert.match(list, /unarmed\.knight-shield-bash\.p1\s+盾牆震擊/);
  assert.match(list, /sword\.holy-knight-sword\.p1\s+聖劍破曉/);

  // 實際施展：最新最後的盾牆震擊不再變成中間的亢龍有悔。
  goto(w, p, 'village/woods');
  for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
  const boar = w.clone('village/wild-boar');
  boar.moveTo(p.room());
  boar.level = 20;
  boar.hp = 999999;
  const hitKnight = strip(await c.cmd(`perform ${knight.key} ${boar.ids[0]}`));
  assert.match(hitKnight, /盾牆震擊/, '按騎士盾擊（盾牆震擊）要施展盾牆震擊');
  assert.doesNotMatch(hitKnight, /亢龍有悔|飛龍在天|降龍十八掌/, '不能變成降龍十八掌');

  // 騎士盾擊在冷卻，但同為拳腳的亢龍有悔不受影響（不再共用 unarmed.p1 冷卻）。
  const afterKnight = S.performStatus(p);
  assert.ok(afterKnight.find((x) => x.skill === 'knight-shield-bash').wait > 0, '盾牆震擊進入自己的冷卻');
  assert.equal(afterKnight.find((x) => x.name === '亢龍有悔').wait, 0, '亢龍有悔不跟著騎士盾擊冷卻');

  // 最新最後的聖劍破曉也不再變成中間的尚方劍。
  p.neili = p.maxNeili;
  boar.hp = 999999;
  const hitHoly = strip(await c.cmd(`perform ${holy.key} ${boar.ids[0]}`));
  assert.match(hitHoly, /聖劍破曉/, '按聖者之劍（聖劍破曉）要施展聖劍破曉');
  assert.doesNotMatch(hitHoly, /尚方劍|禁衛劍|天朝劍法/, '不能變成天朝劍法');
  const afterHoly = S.performStatus(p);
  assert.ok(afterHoly.find((x) => x.skill === 'holy-knight-sword').wait > 0, '聖劍破曉進入自己的冷卻');
  assert.equal(afterHoly.find((x) => x.skill === 'tianchao-jian').wait, 0, '尚方劍不跟著聖劍破曉冷卻');

  // 舊的模糊代號（unarmed.p1）在撞號時取最後學的那一門，至少不會退回去打中間的亢龍有悔。
  p.cooldowns = {};
  p.neili = p.maxNeili;
  boar.hp = 999999;
  const legacy = strip(await c.cmd(`perform unarmed.p1 ${boar.ids[0]}`));
  assert.match(legacy, /盾牆震擊/, '舊 unarmed.p1 也指向最後的盾牆震擊');
});

test('主動攻擊的敵人比玩家低 3 級起就不主動出手；低 2 級仍會撲上來', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'aggrogap', '主動測試');
  const p = c.player;
  p.exp = 500000;
  for (const k of ['sword', 'dodge', 'parry', 'force', 'unarmed']) p.skills[k] = 90;
  const L = w.d.life;
  const S = w.d.skills;
  assert.equal(L.AGGRO_GAP, 3, '主動攻擊的等級門檻改為 3');
  const room = [...w.rooms.values()].find((r) => r.livings().some((l) => l.protoId === 'mountains/bamboo-viper'));
  goto(w, p, room.id);
  for (const o of room.livings()) if (o !== p && o.protoId !== 'mountains/bamboo-viper') w.removeLiving(o);
  const snake = room.livings().find((l) => l.protoId === 'mountains/bamboo-viper');
  for (const o of room.livings()) if (o !== p && o !== snake) w.removeLiving(o);
  snake.targets = [];
  snake.level = S.power(p) - 3;
  L.npcAct(snake);
  assert.ok(!snake.targets.includes(p), '低 3 級：不主動出手');
  snake.level = S.power(p) - 2;
  L.npcAct(snake);
  assert.ok(snake.targets.includes(p), '低 2 級：照樣撲上來');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const LINE = 'w-xiake-shanfa';

test('俠客古道第二波：五個門派的新地點都連得到揚州', () => {
  const w = makeWorld();
  const seen = new Set(['w-xiake/entry']);
  const queue = ['w-xiake/entry'];
  while (queue.length) {
    const r = w.room(queue.shift());
    for (const to of Object.values(r.exits)) if (to.startsWith('w-xiake/') && !seen.has(to)) seen.add(to), queue.push(to);
  }
  for (const id of ['shenlong-hall', 'lingjiu-hall', 'piaomiao-cliff', 'wudu-altar', 'snake-cave', 'jueqing-manor', 'croc-pit', 'blood-cave', 'snow-hut', 'lichun']) {
    assert.ok(seen.has(`w-xiake/${id}`), `${id} 走得到`);
  }
  assert.equal(w.zones.get('w-xiake').world.levels, '35–115');
});

test('賞善罰惡：十步走完得到稱號與玄鐵令，劇情物品收回', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const S = w.d.story;
  assert.ok(S.lines.has(LINE));
  goto(w, p, 'w-xiake/xiake-isle');
  await c.cmd('ask 李四 about 罰惡令');
  assert.ok(!p.quests.lines[LINE], '沒完成北俠護鏢不能開始');
  p.quests.linesDone.push('w-xiake');
  await c.cmd('ask 李四 about 罰惡令');
  assert.ok(p.quests.lines[LINE]);
  const step = () => S.lines.get(LINE).steps[p.quests.lines[LINE]?.step]?.title;
  const kill = (id) => {
    const npc = w.clone(`w-xiake/${id}`);
    npc.moveTo(p.room());
    w.d.combat.die(npc, p);
  };
  kill('gongsun-zhi');
  goto(w, p, 'w-xiake/jueqing-manor');
  await c.cmd('ask 公孫綠萼 about 絕情丹');
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/jueqing-pill'), '拿到絕情丹');
  goto(w, p, 'w-xiake/tomb-hall');
  await c.cmd('give 絕情丹 to 楊過');
  assert.equal(step(), '麗春院打聽');
  goto(w, p, 'w-xiake/lichun');
  await c.cmd('ask 韋小寶 about 神龍教');
  // v79：神龍島改由新護法黑龍使把關（洪安通留給 w-xiake-bailong）；切磋勝利推進。
  w.d.story.onSparWin(p, { protoId: 'w-xiake/shenlong-protector' });
  goto(w, p, 'w-xiake/wudu-altar');
  await c.cmd('ask 何鐵手 about 解藥');
  assert.equal(step(), '瘴林金蠍');
  for (let i = 0; i < 3; i++) {
    const t = w.clone('w-xiake/scorpion-tail');
    t.moveTo(p.room());
    await c.cmd(`get @${t.uid}`);
  }
  assert.equal(step(), '縹緲峰');
  goto(w, p, 'w-xiake/lingjiu-hall');
  await c.cmd('ask 天山童姥 about 罰惡令');
  kill('wu-laoda'); // 第 9 步：帶頭圍山的烏老大（李秋水 220 級，改成後期挑戰）
  assert.equal(step(), '雪谷血刀');
  kill('xuedao-laozu');
  assert.ok(p.quests.linesDone.includes(LINE));
  assert.ok(p.titles.includes('賞善罰惡'));
  const token = p.inv.find((o) => o.protoId === 'w-xiake/xuantie-token');
  assert.ok(token, '拿到玄鐵令');
  assert.equal(token.quality, 'legend');
  assert.ok(!p.inv.some((o) => o.protoId === 'w-xiake/scorpion-tail'), '金蠍尾收回');
});

test('瘴林金蠍會掉金蠍尾', () => {
  const w = makeWorld({ seed: 9 });
  const room = w.room('w-xiake/miao-road');
  let tails = 0;
  for (let i = 0; i < 20; i++) {
    const m = w.clone('w-xiake/golden-scorpion');
    m.moveTo(room);
    tails += w.d.combat.makeCorpse(m).inv.filter((o) => o.protoId === 'w-xiake/scorpion-tail').length;
    w.removeLiving(m);
  }
  assert.ok(tails >= 6, `20 隻掉了 ${tails} 條`);
});

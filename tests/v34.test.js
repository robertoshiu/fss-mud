import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => t.replace(/\{[A-Z]+\}/g, '');

test('inspect 先列出同區域的模擬玩家；inspect list 才列出全世界', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-jianghu/train-48');
  const here = w.d.sim.all().filter((s) => s.room().zone === 'w-jianghu');
  const out = strip(await c.cmd('inspect'));
  assert.match(out, new RegExp(`「再戰江湖」這一區的模擬玩家 ${here.length} 名`));
  for (const s of here) assert.ok(out.includes(s.name), s.name);
  const elsewhere = w.d.sim.all().find((s) => s.room().zone === 'w-xiake');
  assert.ok(!out.includes(elsewhere.name), '別區的不列');
  const all = strip(await c.cmd('inspect list'));
  assert.match(all, /全世界活動中的模擬玩家 168 名/);
  assert.ok(all.includes(elsewhere.name));
  // 沒有模擬玩家的區域：提示用 inspect list
  goto(w, p, 'gate/hall');
  assert.match(strip(await c.cmd('inspect')), /這一區現在沒有模擬玩家。輸入 inspect list/);
});

test('背包負重上限 987', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  assert.equal(w.d.items.maxWeight(c.player), 987);
  assert.match(strip(await c.cmd('i')), /負重 \d+\/987/);
  assert.equal(w.d.ui.inv(c.player).maxWeight, 987);
});

test('任務資料：每一項都標出世界；其他世界接了的劇情與可接的支線都在；已完成另外列出', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const St = w.d.story;
  // 在兩個不同世界各接一條劇情，然後走到第三個地方
  const lines = [...St.lines.values()];
  const a = lines.find((l) => l.zone === 'w-xiake');
  const b = lines.find((l) => l.zone === 'w-jianghu');
  St.ensure(p);
  p.quests.lines[a.id] = { step: 0, n: 0 };
  p.quests.lines[b.id] = { step: 0, n: 0 };
  const done = lines.find((l) => l.zone === 'w-pili');
  p.quests.linesDone.push(done.id);
  goto(w, p, 'capital/plaza');
  const q = w.d.ui.quest(p);
  assert.equal(q.here, '星團');
  assert.ok(q.entries.every((e) => e.world), '每一項都有世界');
  const story = q.entries.filter((e) => e.kind === 'story');
  assert.ok(story.some((e) => e.world === '俠客古道' && e.title.startsWith(a.title)), '俠客古道接的劇情還在');
  assert.ok(story.some((e) => e.world === '再戰江湖' && e.title.startsWith(b.title)), '再戰江湖接的劇情還在');
  const side = q.entries.filter((e) => e.kind === 'side');
  assert.ok(new Set(side.map((e) => e.world)).size > 3, '可接的支線列出所有世界');
  assert.ok(!side.some((e) => e.title.startsWith(`${a.title}（`)), '接了的不重複列在可接');
  assert.ok(q.done.some((e) => e.title === done.title && e.world === '苦境武林'), '完成的劇情在已完成');
  // 存檔再讀回來，各世界的進度都在
  const data = JSON.parse(JSON.stringify(p.toJSON()));
  assert.ok(data.quests.lines[a.id] && data.quests.lines[b.id]);
  assert.ok(data.quests.linesDone.includes(done.id));
});

test('接了劇情立刻存檔（網頁版關掉分頁也不會丟）', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  let saved = 0;
  const orig = w.d.login.save.bind(w.d.login);
  w.d.login.save = (x) => { if (x === p) saved++; return orig(x); };
  const line = [...w.d.story.lines.values()][0];
  w.d.story.ensure(p);
  w.d.story.start(p, line);
  assert.ok(saved >= 1, '開始劇情時有存檔');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const LINE = 'w-xiake-huashan';

test('俠客古道擴充：新地點都連得到揚州，新人物都在', () => {
  const w = makeWorld();
  const start = 'w-xiake/entry';
  const seen = new Set([start]);
  const queue = [start];
  while (queue.length) {
    const r = w.room(queue.shift());
    for (const to of Object.values(r.exits)) if (to.startsWith('w-xiake/') && !seen.has(to)) seen.add(to), queue.push(to);
  }
  for (const id of ['peach-pavilion', 'stone-chambers', 'taoyuan', 'secret-tunnel', 'tomb-hall', 'sutra-pavilion', 'huashan-summit']) {
    assert.ok(seen.has(`w-xiake/${id}`), `${id} 走得到`);
  }
  for (const id of ['huang-yaoshi', 'zhou-botong', 'yideng', 'zhang-wuji', 'xiao-feng', 'yang-guo', 'jiumozhi', 'jinlun', 'cheng-kun', 'ding-chunqiu', 'qiu-qianren']) {
    assert.ok(w.protos.has(`w-xiake/${id}`), id);
  }
  assert.match(w.zones.get('w-xiake').world.levels, /^35–/);
});

test('華山論劍：要先完成北俠護鏢，之後九步走完得到稱號與論劍青鋒', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const S = w.d.story;
  assert.ok(S.lines.has(LINE));
  goto(w, p, 'w-xiake/teahouse');
  assert.match(await c.cmd('ask 洪七公 about 華山論劍'), /襄陽/);
  assert.ok(!p.quests.lines[LINE], '沒完成第一條不能開始');
  p.quests.linesDone.push('w-xiake');
  await c.cmd('ask 洪七公 about 華山論劍');
  assert.ok(p.quests.lines[LINE], '開始第二條');
  const step = () => S.lines.get(LINE).steps[p.quests.lines[LINE]?.step]?.title;
  const kill = (id) => {
    const npc = w.clone(`w-xiake/${id}`);
    npc.moveTo(p.room());
    w.d.combat.die(npc, p);
  };
  goto(w, p, 'w-xiake/peach-pavilion');
  await c.cmd('ask 黃藥師 about 論劍');
  assert.equal(step(), '骷髏灘');
  goto(w, p, 'w-xiake/skull-beach');
  kill('mei-chaofeng');
  await c.cmd('get all from corpse');
  await c.cmd('loot');
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/jiuyin-page'), '梅超風掉九陰真經殘頁');
  goto(w, p, 'w-xiake/peach-pavilion');
  await c.cmd('give 殘頁 to 黃藥師');
  assert.equal(step(), '南帝之憂');
  goto(w, p, 'w-xiake/taoyuan');
  await c.cmd('ask 一燈大師 about 論劍');
  kill('jiumozhi');
  goto(w, p, 'w-xiake/peach-cave');
  await c.cmd('ask 周伯通 about 論劍');
  assert.equal(step(), '終南山下');
  kill('jinlun');
  kill('cheng-kun');
  kill('ding-chunqiu');
  assert.equal(step(), '華山之巔');
  kill('qiu-qianren');
  assert.ok(p.quests.linesDone.includes(LINE));
  assert.ok(p.titles.includes('五絕傳人'));
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/huashan-sword'));
  // 劇情結束後九陰真經殘頁已經交出去，不會留在身上
  assert.ok(!p.inv.some((o) => o.protoId === 'w-xiake/jiuyin-page'));
});

test('stories 列出俠客古道的兩條劇情與各自的建議等級', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const t = await c.cmd('stories');
  assert.match(t, /北俠護鏢・西毒迷局（俠客古道，建議 35–75）/);
  assert.match(t, /華山論劍・五絕傳承（俠客古道，建議 75–105）/);
});

test('新的劇情獎勵與掉寶在當地穿得上', () => {
  const w = makeWorld();
  const I = w.d.items;
  for (const id of ['huashan-sword', 'yitian-sword', 'golden-wheel', 'bone-claw', 'red-whisk']) {
    const it = w.clone(`w-xiake/${id}`);
    // 五絕／華山論劍線已依原作戰力重構升到 325–342 級，獎勵「論劍青鋒」來源等級 325 → 元嬰（4）；
    // 其餘獎勵仍在金丹（3）以內。玩家走到當地劇情時已可穿。
    assert.ok(I.reqRealm(it) <= (id === 'huashan-sword' ? 4 : 3), `${id} 可在當地穿上（最多${id === 'huashan-sword' ? '元嬰' : '金丹'}）`);
  }
});

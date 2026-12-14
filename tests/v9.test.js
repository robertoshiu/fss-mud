import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto, until } from './helpers.js';

const LINE = 'w-jianghu-wuyue';

test('五嶽劍派：嵩山、泰山、恆山、衡山、華山正氣堂都走得到，人物都在', () => {
  const w = makeWorld();
  const seen = new Set(['w-jianghu/entry']);
  const queue = ['w-jianghu/entry'];
  while (queue.length) {
    const r = w.room(queue.shift());
    for (const to of Object.values(r.exits)) if (to.startsWith('w-jianghu/') && !seen.has(to)) seen.add(to), queue.push(to);
  }
  for (const id of ['fengshan-terrace', 'taishan-summit', 'xuankong-temple', 'liu-mansion', 'huiyan-tower', 'zhengqi-hall']) assert.ok(seen.has(`w-jianghu/${id}`), id);
  for (const id of ['zuo-lengchan', 'tianmen', 'dingxian', 'mo-da', 'liu-zhengfeng', 'ning-zhongze']) assert.ok(w.protos.has(`w-jianghu/${id}`), id);
  assert.equal(w.zones.get('w-jianghu').world.levels, '30–90');
});

test('丐幫揚州分舵與光明頂二使', () => {
  const w = makeWorld();
  assert.equal(w.room('w-xiake/east-street').exits.down, 'w-xiake/beggar-tunnel');
  const top = w.room('w-xiake/guangming-top');
  const names = top.livings().map((l) => l.name);
  for (const n of ['張無忌', '謝遜', '楊逍', '范遙']) assert.ok(names.includes(n), `${n} 在聖火廳`);
  for (const id of ['lu-youjiao', 'jian-elder', 'beggar-disciple', 'yang-xiao', 'fan-yao']) {
    assert.ok(w.protos.get(`w-xiake/${id}`).flags.includes('spar'), `${id} 可以切磋`);
  }
});

test('五嶽併派：要先完成再戰黑木崖，八步走完得到稱號', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const S = w.d.story;
  goto(w, p, 'w-jianghu/huiyan-tower');
  await c.cmd('ask 莫大先生 about 五嶽');
  assert.ok(!p.quests.lines[LINE]);
  p.quests.linesDone.push('w-jianghu');
  await c.cmd('ask 莫大先生 about 五嶽');
  assert.ok(p.quests.lines[LINE], '開始');
  const step = () => S.lines.get(LINE).steps[p.quests.lines[LINE]?.step]?.title;
  const kill = (id, n = 1) => {
    for (let i = 0; i < n; i++) {
      const npc = w.clone(`w-jianghu/${id}`);
      npc.moveTo(p.room());
      w.d.combat.die(npc, p);
    }
  };
  goto(w, p, 'w-jianghu/liu-mansion');
  await c.cmd('ask 劉正風 about 金盆洗手');
  kill('fei-bin');
  goto(w, p, 'w-jianghu/hengshan-north');
  await c.cmd('ask 定閒師太 about 嵩山');
  kill('songshan-disciple', 4);
  kill('ding-mian');
  goto(w, p, 'w-jianghu/taishan-summit');
  await c.cmd('ask 天門道長 about 併派');
  assert.equal(step(), '峻極禪院');
  kill('lu-bai');
  kill('zuo-lengchan');
  assert.ok(p.quests.linesDone.includes(LINE));
  assert.ok(p.titles.includes('五嶽劍俠'));
});

test('stories 顯示再戰江湖兩條劇情各自的等級', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const t = await c.cmd('stories');
  assert.match(t, /臨安會盟・再戰黑木崖（再戰江湖，建議 30–65）/);
  assert.match(t, /五嶽併派・封禪台（再戰江湖，建議 55–90）/);
});

test('丐幫弟子陪新人過招', async () => {
  const w = makeWorld({ seed: 4 });
  const c = await newChar(w);
  const p = c.player;
  for (const k of ['unarmed', 'dodge', 'parry', 'force']) p.skills[k] = 8;
  goto(w, p, 'w-xiake/beggar-hall');
  const d = p.room().livings().find((l) => l.protoId === 'w-xiake/beggar-disciple');
  await c.cmd(`fight @${d.uid}`);
  assert.ok(d.spar);
  assert.ok(until(w, () => !d.spar, 300));
  assert.equal(d.level, 50);
  assert.match(c.text(), /指點讓你獲得/);
});

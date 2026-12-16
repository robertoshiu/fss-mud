import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const LINE = 'w-pili-mokui';

test('苦境武林第四批：三途判、西丘三君、青陽子、魔魁、武皇都在、走得到', () => {
  const w = makeWorld();
  const seen = new Set(['w-pili/entry']);
  const queue = ['w-pili/entry'];
  while (queue.length) {
    const r = w.room(queue.shift());
    for (const to of Object.values(r.exits)) if (to.startsWith('w-pili/') && !seen.has(to)) seen.add(to), queue.push(to);
  }
  for (const id of ['lingyu-pool', 'baihua-residence', 'beishan', 'haijing-isle', 'mokui-tomb', 'nine-lotus-peak']) {
    assert.ok(seen.has(`w-pili/${id}`), `${id} 走得到`);
  }
  const names = new Set([...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'w-pili').map((p) => p.name));
  for (const n of ['鬼王棺', '業途靈', '山濤君', '雲岫君', '海殤君', '青陽子', '魔魁', '半尺劍']) assert.ok(names.has(n), n);
  assert.ok(w.room('w-pili/qianxie-cave').livings().some((l) => l.name === '業途靈'), '業途靈在千邪洞');
  for (const id of ['yetuling', 'qingyangzi', 'banchijian']) {
    const proto = w.protos.get(`w-pili/${id}`);
    assert.ok(proto.flags.includes('spar'), `${id} 可以切磋`);
    assert.ok(!proto.flags.includes('nokill'), `${id} 超過 50 級，不再是 nokill（可擊殺、會公告）`);
  }
  for (const id of ['guiwangguan', 'shantao-jun', 'mokui']) assert.ok(w.protos.get(`w-pili/${id}`).flags.includes('boss'), `${id} 是首領`);
  assert.ok(!w.protos.get('w-pili/yunxiu-jun').flags.includes('aggressive'), '雲岫君不主動攻擊');
});

test('魔魁再臨：要先完成英雄榜，六步走完得到稱號', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const S = w.d.story;
  goto(w, p, 'w-pili/beishan');
  await c.cmd('ask 青陽子 about 魔魁');
  assert.ok(!p.quests.lines[LINE], '沒完成英雄榜不能開始');
  p.quests.linesDone.push('w-pili', 'w-pili-yingxiong');
  await c.cmd('ask 青陽子 about 魔魁');
  assert.ok(p.quests.lines[LINE], '開始');
  const step = () => S.lines.get(LINE).steps[p.quests.lines[LINE]?.step]?.title;
  const kill = (id) => {
    const npc = w.clone(`w-pili/${id}`);
    npc.moveTo(p.room());
    w.d.combat.die(npc, p);
  };
  goto(w, p, 'w-pili/qianxie-cave');
  await c.cmd('ask 業途靈 about 三途判');
  assert.equal(step(), '囹圄池');
  kill('guiwangguan');
  goto(w, p, 'w-pili/xiqiu-rock');
  await c.cmd('ask 海殤君 about 山濤君');
  assert.equal(step(), '百花居');
  kill('shantao-jun');
  goto(w, p, 'w-pili/nine-lotus-peak');
  await c.cmd('ask 半尺劍 about 魔魁');
  assert.equal(step(), '魔魁之墓');
  kill('mokui');
  assert.ok(p.quests.linesDone.includes(LINE));
  assert.ok(p.titles.includes('戰神剋星'));
});

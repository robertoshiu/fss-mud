import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const LINE = 'w-pili-yingxiong';

test('苦境武林第三批：英雄榜前後人物與三教老教主都在、走得到', () => {
  const w = makeWorld();
  const seen = new Set(['w-pili/entry']);
  const queue = ['w-pili/entry'];
  while (queue.length) {
    const r = w.room(queue.shift());
    for (const to of Object.values(r.exits)) if (to.startsWith('w-pili/') && !seen.has(to)) seen.add(to), queue.push(to);
  }
  for (const id of ['caixin-garden', 'wuji-hall', 'qianxie-cave', 'dizhong-fort', 'shenwu-hall', 'shencan-palace', 'lingmei-hall', 'fourth-domain', 'xiqiu-rock', 'bodhi-academy']) {
    assert.ok(seen.has(`w-pili/${id}`), `${id} 走得到`);
  }
  const names = new Set([...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'w-pili').map((p) => p.name));
  for (const n of ['秦假仙', '一線生', '玉天璣', '歐陽上智', '非凡公子', '關足天', '圓流', '通瑤池', '血靈魔尊', '七重冥王', '海殤君', '老佛', '道尊', '聖夫子', '玉離經']) {
    assert.ok(names.has(n), n);
  }
  const academy = w.room('w-pili/bodhi-academy').livings().map((l) => l.name);
  for (const n of ['老佛', '道尊', '聖夫子']) assert.ok(academy.includes(n), `${n} 在菩提學院`);
  for (const id of ['laofo', 'daozun', 'shengfuzi', 'yu-lijing', 'qin-jiaxian', 'yixiansheng', 'haishang-jun']) {
    assert.ok(w.protos.get(`w-pili/${id}`).flags.includes('spar'), `${id} 可以切磋`);
  }
});

test('英雄榜・魔域風雲：七步走完得到稱號', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const S = w.d.story;
  goto(w, p, 'w-pili/qianxie-cave');
  await c.cmd('ask 秦假仙 about 英雄榜');
  assert.ok(!p.quests.lines[LINE]);
  p.quests.linesDone.push('w-pili');
  await c.cmd('ask 秦假仙 about 英雄榜');
  assert.ok(p.quests.lines[LINE], '開始');
  const step = () => S.lines.get(LINE).steps[p.quests.lines[LINE]?.step]?.title;
  const kill = (id) => {
    const npc = w.clone(`w-pili/${id}`);
    npc.moveTo(p.room());
    w.d.combat.die(npc, p);
  };
  kill('yu-tianji');
  kill('ouyang-shangzhi');
  goto(w, p, 'w-pili/qianxie-cave');
  await c.cmd('ask 一線生 about 十三聖殿');
  kill('guan-zutian');
  goto(w, p, 'w-pili/xiqiu-rock');
  await c.cmd('ask 海殤君 about 魔域');
  assert.equal(step(), '靈魅殿');
  kill('xueling-mozun');
  kill('qichong-mingwang');
  assert.ok(p.quests.linesDone.includes(LINE));
  assert.ok(p.titles.includes('英雄榜首'));
});

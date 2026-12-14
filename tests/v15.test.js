import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

test('苦境武林第五批：三教傳人、烽火錄、天魔錄、龍骨聖刀、藏鏡人都在、走得到', () => {
  const w = makeWorld();
  const seen = new Set(['w-pili/entry']);
  const queue = ['w-pili/entry'];
  while (queue.length) {
    const r = w.room(queue.shift());
    for (const to of Object.values(r.exits)) if (to.startsWith('w-pili/') && !seen.has(to)) seen.add(to), queue.push(to);
  }
  for (const id of ['yishui-tower', 'lingshan', 'xuandu-gate', 'qimu-hall', 'flesh-wall', 'tubian-tower', 'liangxin-house', 'qingheng-land', 'qilu', 'baduan-bridge', 'huolong-tongue', 'broken-shrine', 'mirror-hall']) {
    assert.ok(seen.has(`w-pili/${id}`), `${id} 走得到`);
  }
  const names = new Set([...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'w-pili').map((p) => p.name));
  for (const n of ['無忌天子', '素續緣', '誅心', '小嘆', '天魔', '蘅佛子', '白無垢', '魑魔', '飛疆', '星野殘紅', '崎路人', '萬俟焉', '金太極', '萬燭公', '哀三聲', '藏鏡人', '劍君十二恨', '黑白郎君']) {
    assert.ok(names.has(n), n);
  }
  // 原有的劍君十二恨、黑白郎君沒有重複，改成可以切磋
  assert.equal([...w.protos.values()].filter((p) => p.name === '黑白郎君').length, 1);
  assert.equal([...w.protos.values()].filter((p) => p.name === '劍君十二恨').length, 1);
  for (const id of ['jianjun', 'heibai', 'wuji-tianzi', 'su-xuyuan', 'xiaotan', 'bai-wugou', 'qiluren', 'moqi-yan', 'jin-taiji', 'wanzhu-gong']) {
    assert.ok(w.protos.get(`w-pili/${id}`).flags.includes('spar'), `${id} 可以切磋`);
  }
  for (const id of ['tianmo', 'hengfozi', 'chimo', 'zangjingren']) assert.ok(w.protos.get(`w-pili/${id}`).flags.includes('boss'), `${id} 是首領`);
});

async function setup(done) {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  w.d.story.ensure(p);
  p.quests.linesDone.push(...done);
  const kill = (id) => {
    const npc = w.clone(`w-pili/${id}`);
    npc.moveTo(p.room());
    w.d.combat.die(npc, p);
  };
  return { w, c, p, kill };
}

test('三教傳人：見三傳人、擊敗誅心、回菩提學院復命', async () => {
  const { w, c, p, kill } = await setup(['w-pili']);
  goto(w, p, 'w-pili/bodhi-academy');
  await c.cmd('ask 聖夫子 about 三傳人');
  assert.ok(p.quests.lines['w-pili-sanjiao']);
  goto(w, p, 'w-pili/water-bridge');
  await c.cmd('ask 葉小釵 about 三教');
  goto(w, p, 'w-pili/sect-square');
  await c.cmd('ask 劍君十二恨 about 三教');
  await c.cmd('ask 亂世狂刀 about 三教');
  kill('zhuxin');
  goto(w, p, 'w-pili/bodhi-academy');
  await c.cmd('ask 聖夫子 about 復命');
  assert.ok(p.quests.linesDone.includes('w-pili-sanjiao'));
  assert.ok(p.titles.includes('三教護法'));
});

test('天魔錄：要先完成英雄榜，五步走完', async () => {
  const { w, c, p, kill } = await setup(['w-pili']);
  goto(w, p, 'w-pili/liangxin-house');
  await c.cmd('ask 白無垢 about 天魔');
  assert.ok(!p.quests.lines['w-pili-tianmo']);
  p.quests.linesDone.push('w-pili-yingxiong');
  await c.cmd('ask 白無垢 about 天魔');
  assert.ok(p.quests.lines['w-pili-tianmo']);
  kill('feijiang');
  kill('chimo');
  goto(w, p, 'w-pili/yundu-top');
  await c.cmd('ask 一頁書 about 蘅佛子');
  kill('hengfozi');
  kill('tianmo');
  assert.ok(p.quests.linesDone.includes('w-pili-tianmo'));
  assert.ok(p.titles.includes('玄都破魔'));
});

test('龍骨聖刀：奪回聖刀交給金太極', async () => {
  const { w, c, p, kill } = await setup(['w-pili']);
  goto(w, p, 'w-pili/huolong-tongue');
  await c.cmd('ask 萬俟焉 about 龍骨聖刀');
  assert.ok(p.quests.lines['w-pili-longgu']);
  goto(w, p, 'w-pili/baduan-bridge');
  await c.cmd('ask 金太極 about 龍骨聖刀');
  goto(w, p, 'w-pili/qilu');
  await c.cmd('ask 崎路人 about 哀三聲');
  kill('ai-sansheng');
  assert.ok(p.inv.some((o) => o.protoId === 'w-pili/longgu-blade'), '拿到龍骨聖刀');
  goto(w, p, 'w-pili/baduan-bridge');
  await c.cmd('give 龍骨聖刀 to 金太極');
  assert.ok(p.quests.linesDone.includes('w-pili-longgu'));
  assert.ok(!p.inv.some((o) => o.protoId === 'w-pili/longgu-blade'), '聖刀交出去了');
  assert.ok(p.titles.includes('護刀人'));
});

test('黑白與藏鏡：破鏡、擊敗藏鏡人、回報黑白郎君', async () => {
  const { w, c, p, kill } = await setup(['w-pili']);
  goto(w, p, 'w-pili/sect-square');
  await c.cmd('ask 黑白郎君 about 藏鏡人');
  assert.ok(p.quests.lines['w-pili-heibai']);
  kill('mirror-shade');
  kill('mirror-shade');
  kill('zangjingren');
  goto(w, p, 'w-pili/sect-square');
  await c.cmd('ask 黑白郎君 about 藏鏡人');
  assert.ok(p.quests.linesDone.includes('w-pili-heibai'));
  assert.ok(p.titles.includes('黑白見證'));
});

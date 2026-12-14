import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

test('苦境武林第六批：佛劫、冥帝冥王、天策真龍、太學主、天扇子、月無缺、夜雨滄神都在、走得到', () => {
  const w = makeWorld();
  const seen = new Set(['w-pili/entry']);
  const queue = ['w-pili/entry'];
  while (queue.length) {
    const r = w.room(queue.shift());
    for (const to of Object.values(r.exits)) if (to.startsWith('w-pili/') && !seen.has(to)) seen.add(to), queue.push(to);
  }
  for (const id of ['tianhuan-valley', 'mofo-hall', 'qiongyin-nest', 'yunhan-pavilion', 'siguo-throne', 'tenglong-hall', 'guilin-swamp', 'xuehai', 'xuqiu-peak', 'tianxia-ping', 'yufeng-forest']) {
    assert.ok(seen.has(`w-pili/${id}`), `${id} 走得到`);
  }
  const names = new Set([...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'w-pili').map((p) => p.name));
  for (const n of ['魔佛波旬', '佛業雙身', '神愆', '啻非天', '天策真龍', '太學主', '道鋒天扇子', '月無缺', '夜雨滄神']) assert.ok(names.has(n), n);
  for (const id of ['longsu', 'tiance-zhenlong', 'tianshanzi', 'yue-wuque']) assert.ok(w.protos.get(`w-pili/${id}`).flags.includes('spar'), `${id} 可以切磋`);
  for (const id of ['bojun', 'foye', 'shenqian', 'chifeitian', 'taixuezhu']) assert.ok(w.protos.get(`w-pili/${id}`).flags.includes('boss'), `${id} 是首領`);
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

test('佛劫：魔佛波旬與佛業雙身', async () => {
  const { w, c, p, kill } = await setup(['w-pili']);
  goto(w, p, 'w-pili/yundu-top');
  await c.cmd('ask 一頁書 about 波旬');
  assert.ok(p.quests.lines['w-pili-fojie']);
  kill('yujie-demon');
  kill('yujie-demon');
  kill('bojun');
  goto(w, p, 'w-pili/xiqiu-rock');
  await c.cmd('ask 海殤君 about 佛業雙身');
  kill('foye');
  assert.ok(p.titles.includes('護法金剛'));
});

test('冥帝與冥王：要先完成英雄榜', async () => {
  const { w, c, p, kill } = await setup(['w-pili']);
  goto(w, p, 'w-pili/haofa-hall');
  await c.cmd('ask 天跡 about 冥王');
  assert.ok(!p.quests.lines['w-pili-mingdi']);
  p.quests.linesDone.push('w-pili-yingxiong');
  await c.cmd('ask 天跡 about 冥王');
  assert.ok(p.quests.lines['w-pili-mingdi']);
  kill('siguo-soldier');
  kill('siguo-soldier');
  kill('chifeitian');
  kill('tianxie-follower');
  kill('tianxie-follower');
  kill('shenqian');
  assert.ok(p.titles.includes('誅邪滅冥'));
});

test('學海無涯：擊敗太學主', async () => {
  const { w, c, p, kill } = await setup(['w-pili']);
  goto(w, p, 'w-pili/liuli');
  await c.cmd('ask 素還真 about 太學主');
  assert.ok(p.quests.lines['w-pili-xuehai']);
  kill('sishen-disciple');
  kill('sishen-disciple');
  kill('taixuezhu');
  assert.ok(p.titles.includes('學海引渡'));
});

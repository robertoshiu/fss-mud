import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const LINE = 'w-pili-sanjie';

test('苦境武林擴充：新地點都走得到，高人氣角色都在', () => {
  const w = makeWorld();
  const seen = new Set(['w-pili/entry']);
  const queue = ['w-pili/entry'];
  while (queue.length) {
    const r = w.room(queue.shift());
    for (const to of Object.values(r.exits)) if (to.startsWith('w-pili/') && !seen.has(to)) seen.add(to), queue.push(to);
  }
  for (const id of ['tiandu-hall', 'li-throne', 'taiyu-river', 'yongxu-peak', 'haofa-hall', 'yongye-theater', 'luoxia-lamp', 'butterfly-valley', 'ningjing-peak', 'time-city', 'juehai', 'tianyue-camp']) {
    assert.ok(seen.has(`w-pili/${id}`), `${id} 走得到`);
  }
  const names = new Set([...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'w-pili').map((p) => p.name));
  for (const n of ['羅喉', '黃泉', '君曼睩', '天之厲', '意琦行', '綺羅生', '一留衣', '原無鄉', '倦收天', '一步蓮華', '君奉天', '天跡', '地冥', '慕少艾', '羽人非獍', '蝴蝶君', '公孫月', '宵', '最光陰', '非常君', '四無君']) {
    assert.ok(names.has(n), n);
  }
  // 一步蓮華在大日殿，慕少艾在琉璃仙境
  assert.ok(w.room('w-pili/wansheng').livings().some((l) => l.name === '一步蓮華'));
  assert.ok(w.room('w-pili/liuli').livings().some((l) => l.name === '慕少艾'));
});

test('正派高人都可以切磋', () => {
  const w = makeWorld();
  for (const id of ['yiqixing', 'qiluosheng', 'yiliuyi', 'yuan-wuxiang', 'juan-shoutian', 'yibu-lianhua', 'jun-fengtian', 'tianji', 'mu-shaoai', 'yuren-feijing', 'hudie-jun', 'gongsun-yue', 'xiao-night', 'zui-guangyin', 'renjue']) {
    const p = w.protos.get(`w-pili/${id}`);
    assert.ok(p.flags.includes('spar'), id);
    assert.ok(!p.flags.includes('nokill'), `${id} 超過 50 級，不再是 nokill（可擊殺、會公告）`);
    assert.ok(p.sparWin && p.sparLose, `${id} 有切磋台詞`);
  }
});

test('三劫臨世：要先完成神州天罪，八步走完得到稱號與白玉天珠', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const S = w.d.story;
  goto(w, p, 'w-pili/wansheng');
  await c.cmd('ask 一步蓮華 about 三劫');
  assert.ok(!p.quests.lines[LINE]);
  p.quests.linesDone.push('w-pili');
  await c.cmd('ask 一步蓮華 about 三劫');
  assert.ok(p.quests.lines[LINE], '開始');
  const step = () => S.lines.get(LINE).steps[p.quests.lines[LINE]?.step]?.title;
  const kill = (id) => {
    const npc = w.clone(`w-pili/${id}`);
    npc.moveTo(p.room());
    w.d.combat.die(npc, p);
  };
  goto(w, p, 'w-pili/zhiyue-falls');
  await c.cmd('ask 意琦行 about 天都');
  goto(w, p, 'w-pili/tiandu-gate');
  await c.cmd('ask 君曼睩 about 羅喉');
  assert.equal(step(), '武君');
  kill('luohou');
  goto(w, p, 'w-pili/haofa-hall');
  await c.cmd('ask 君奉天 about 地冥');
  kill('diming');
  goto(w, p, 'w-pili/yongxu-peak');
  await c.cmd('ask 倦收天 about 天之厲');
  assert.equal(step(), '封印碎片');
  for (let i = 0; i < 3; i++) {
    const it = w.clone('w-pili/li-seal');
    it.moveTo(p.room());
    await c.cmd(`get @${it.uid}`);
  }
  assert.equal(step(), '厲王座');
  kill('tianzhili');
  assert.ok(p.quests.linesDone.includes(LINE));
  assert.ok(p.titles.includes('三劫終結'));
  const pearl = p.inv.find((o) => o.protoId === 'w-pili/baiyu-pearl');
  assert.ok(pearl && pearl.quality === 'legend');
  assert.ok(!p.inv.some((o) => o.protoId === 'w-pili/li-seal'), '封印碎片收回');
});

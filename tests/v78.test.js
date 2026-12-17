// v78（v81 更新）：古龍線人物補完（花滿樓／阿飛／孫小紅、西門吹雪／上官金虹／荊無命等）
// 與苦境武林缺 ask 人物補問。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const hasAsk = (p, re) => Object.keys(p.ask || {}).some((k) => re.test(k));

test('古龍線既有新人物：花滿樓 255、阿飛 260、孫小紅 230，房間／武功／裝備／掉落齊備', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  const rows = [
    ['w-fengyun/hua-manlou', '花滿樓', 255, 'w-fengyun/stands'],
    ['w-fengyun/afei', '阿飛', 260, 'w-fengyun/ring-man'],
    ['w-fengyun/sun-xiaohong', '孫小紅', 230, 'w-fengyun/stands'],
  ];
  for (const [id, name, level, room] of rows) {
    const p = w.protos.get(id);
    assert.ok(p, `${name} 存在`);
    assert.equal(p.name, name);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
    assert.ok(p.desc && p.desc.length > 30, `${name} 有 desc`);
    assert.ok((p.flags || []).includes('spar'), `${name} 可切磋`);
    assert.ok(p.skills && Object.keys(p.skills).length >= 4, `${name} 有武功`);
    assert.ok(p.weapon && w.protos.get(`w-fengyun/${p.weapon}`), `${name} 的兵器存在`);
    assert.ok((p.drops || []).some((d) => w.resolveId('w-fengyun', d.item) === `w-fengyun/${p.weapon}`), `${name} 會掉自己的兵器`);
    assert.equal(w.d.nav.spawnRoomOf(id), room, `${name} 生在 ${room}`);
    assert.ok(w.room(room).spawns.some((s) => s.id === id), `${name} 有 spawn`);
    assert.ok(hasAsk(p, /來歷|身世|武功|劍|刀|朋友|花家|天機/), `${name} 有 ask`);
  }
  for (const id of ['w-fengyun/hua-fan', 'w-fengyun/afei-sword', 'w-fengyun/sun-xiaohong-dao']) {
    const it = w.protos.get(id);
    assert.ok(it, `${id} 存在`);
    assert.equal(it.type, 'weapon');
    assert.ok(it.weapon?.damage > 20, `${it.name} 有傷害`);
  }
});

test('古龍線既有高手（v81 等級表）：天機老人 310、李尋歡 305、上官金虹 295、荊無命 265、西門吹雪 305、葉孤城 300、陸小鳳 285', () => {
  const w = makeWorld();
  const expect = {
    'w-fengyun/man-champ': ['西門吹雪', 305, /劍神|無劍|葉孤城|紫禁之巔/],
    'w-fengyun/heaven-champ': ['上官金虹', 295, /金錢幫|龍鳳雙環|兵器譜|荊無命/],
    'w-fengyun/earth-champ': ['荊無命', 265, /左手劍|右手|上官金虹|西門吹雪/],
    'w-fengyun/pass-lord': ['葉孤城', 300, /白雲城主|天外飛仙|西門吹雪/],
    'w-fengyun/ling-suqiu': ['李尋歡', 305, /小李飛刀|花滿樓|阿飛/],
    'w-fengyun/elder': ['天機老人', 310, /兵器譜|花滿樓|阿飛/],
    'w-fengyun/duan': ['陸小鳳', 285, /花滿樓|阿飛|西門吹雪|靈犀一指/],
  };
  for (const [id, [name, level, re]] of Object.entries(expect)) {
    const p = w.protos.get(id);
    assert.ok(p, `${name} 存在`);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
    assert.ok(hasAsk(p, re), `${name} 有對應主題的 ask`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${name} 至少 3 個問答主題`);
  }
  for (const id of ['w-fengyun/man-champ', 'w-fengyun/heaven-champ', 'w-fengyun/earth-champ']) {
    assert.ok((w.protos.get(id).flags || []).includes('spar'), `${id} 有 spar`);
  }
  assert.ok(w.protos.get('w-fengyun/man-champ').ask['葉孤城|紫禁之巔|決戰|月圓']?.includes('紫禁之巔'));
  assert.ok(w.protos.get('w-fengyun/heaven-champ').ask['荊無命|左手劍']?.includes('左手'));
});

test('古龍線人物可用 ask 指令對話（花滿樓／阿飛／孫小紅），且不會被既有故事 ask 搶走', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-fengyun/stands');
  let out = strip(await c.cmd('ask 花滿樓 about 眼睛'));
  assert.match(out, /花香|風聲|明眼人|看不見/);
  out = strip(await c.cmd('ask 孫小紅 about 快刀'));
  assert.match(out, /刀|快|救/);
  goto(w, p, 'w-fengyun/ring-man');
  out = strip(await c.cmd('ask 阿飛 about 李尋歡'));
  assert.match(out, /朋友|小李飛刀|李尋歡/);
});

test('苦境武林：所有人形／角色 NPC 都有 ask（動物靈獸除外），關鍵角色有專屬問答', () => {
  const w = makeWorld();
  const pili = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'w-pili');
  const missing = pili.filter((p) => !(p.flags || []).includes('animal') && !Object.keys(p.ask || {}).length);
  assert.deepEqual(missing.map((p) => p.id), [], '非動物 NPC 沒有缺 ask 的');
  const animals = pili.filter((p) => (p.flags || []).includes('animal'));
  assert.ok(animals.length >= 10, '動物靈獸仍保持原樣（不強行加 ask）');
  for (const id of ['w-pili/qitiandi', 'w-pili/qitiandi-true', 'w-pili/tunfo', 'w-pili/luohou', 'w-pili/huangquan', 'w-pili/tianzhili', 'w-pili/diming', 'w-pili/guiwangguan', 'w-pili/mokui', 'w-pili/bojun', 'w-pili/foye', 'w-pili/zangjingren']) {
    const p = w.protos.get(id);
    assert.ok(p, `${id} 存在`);
    assert.ok(Object.keys(p.ask || {}).length >= 2, `${p.name} 有至少 2 個問答主題`);
  }
  assert.match(Object.keys(w.protos.get('w-pili/qitiandi').ask).join('|'), /棄天帝|六天|神州終戰/);
  assert.match(Object.keys(w.protos.get('w-pili/qitiandi-true').ask).join('|'), /本體|六天|神州終戰/);
  assert.match(Object.keys(w.protos.get('w-pili/tunfo').ask).join('|'), /吞佛童子|魔界/);
  assert.match(Object.keys(w.protos.get('w-pili/luohou').ask).join('|'), /羅喉|天都/);
  assert.match(Object.keys(w.protos.get('w-pili/tianzhili').ask).join('|'), /天之厲|厲族/);
});

test('苦境問答可用 ask 指令對話，且既有 NPC 的原問答沒有被覆蓋', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-pili/tiandu-gate');
  const out = strip(await c.cmd('ask 黃泉 about 月族'));
  assert.match(out, /黃泉|月族|羅喉/);
  const yiyeshu = w.protos.get('w-pili/yiyeshu');
  assert.ok(yiyeshu && Object.keys(yiyeshu.ask || {}).length > 0, '既有角色一頁書的 ask 保留');
});

test('古龍線主線維持荊無命→西門吹雪→上官金虹 duel；side 已改用新守護者石觀音／宮九', async () => {
  const w = makeWorld();
  const S = w.d.story;
  const line = S.lines.get('w-fengyun');
  assert.deepEqual(line.steps.slice(0, 3).map((s) => [s.goal.type, s.goal.target]), [
    ['duel', 'w-fengyun/earth-champ'],
    ['duel', 'w-fengyun/man-champ'],
    ['duel', 'w-fengyun/heaven-champ'],
  ]);
  const sideArmor = S.lines.get('w-fengyun-side-armor');
  assert.equal(sideArmor.steps[2].goal.type, 'duel');
  assert.equal(sideArmor.steps[2].goal.target, 'w-fengyun/shi-guanyin');
  const sideBook = S.lines.get('w-fengyun-side-book');
  assert.equal(sideBook.steps[2].goal.type, 'duel');
  assert.equal(sideBook.steps[2].goal.target, 'w-fengyun/gong-jiu');

  const c = await newChar(w);
  const p = c.player;
  S.ensure(p);
  p.quests.main.step = 99;
  p.quests.lines['w-fengyun'] = { step: 0, n: 0 };
  S.onSparWin(p, { protoId: 'w-fengyun/earth-champ' });
  assert.equal(p.quests.lines['w-fengyun'].step, 1, '荊無命切磋勝出→西門吹雪');
  S.onSparWin(p, { protoId: 'w-fengyun/man-champ' });
  assert.equal(p.quests.lines['w-fengyun'].step, 2, '西門吹雪切磋勝出→上官金虹');
  S.onSparWin(p, { protoId: 'w-fengyun/heaven-champ' });
  assert.equal(p.quests.lines['w-fengyun'].step, 3, '上官金虹切磋勝出→陸小鳳');
  // 輸掉／打錯人不會推進
  p.quests.lines['w-fengyun-side-armor'] = { step: 2, n: 0 };
  S.onSparWin(p, { protoId: 'w-fengyun/man-champ' });
  assert.equal(p.quests.lines['w-fengyun-side-armor'].step, 2, '打錯人不會推進');
  assert.equal(w.protos.get('w-fengyun/man-champ').level, 305);
  assert.equal(w.protos.get('w-fengyun/heaven-champ').level, 295);
  assert.equal(w.protos.get('w-fengyun/earth-champ').level, 265);
});

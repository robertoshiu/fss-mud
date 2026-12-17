import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { MAIN } from '../core/content/quests.js';
import { Npc } from '../core/entity.js';

const strip = (t) => t.replace(/\{[A-Z]+\}/g, '');

async function hero(w, lv = 90) {
  const c = await newChar(w);
  const p = c.player;
  p.exp = 500000;
  for (const k of ['sword', 'dodge', 'parry', 'force', 'unarmed']) p.skills[k] = lv;
  return { c, p };
}

// 找一個在指定區域、比玩家高 gap 級以上、可以討伐的 NPC
function strongFoe(w, p, zone, gap = 5) {
  const S = w.d.skills;
  const sims = w.d.sim.all();
  return [...w.livings].find((l) => l instanceof Npc && !l.sim && l.room()?.zone === zone && S.power(l) > S.power(p) + gap
    && !l.has('nokill') && !l.shop && !l.isFatima
    && (l.master ? sims.every((s) => s.level < l.level) : (l.level || 0) <= 50));
}

test('江湖公告：完成懸賞令、師門任務、主線任務', async () => {
  const w = makeWorld();
  const { c, p } = await hero(w);
  // 懸賞
  const wolf = w.clone('mountains/bamboo-viper');
  p.quests.bounty = { target: wolf.protoId, name: '竹葉青', count: 1, n: 0, text: '', gold: 300, exp: 100 };
  c.clear();
  w.d.quest.onKill(p, wolf);
  assert.match(strip(c.text()), /【江湖】測試者完成了懸賞令：竹葉青，領走 300 星團幣的賞金！/);
  // 師門任務覆命
  const master = [...w.livings].find((l) => l.master && !l.master.public && l.master.family === 'knight');
  p.family = 'knight';
  p.quests.sect = { target: wolf.protoId, name: '竹葉青', count: 2, n: 2, family: 'knight' };
  c.clear();
  w.d.quest.sectQuest(p, master);
  assert.match(strip(c.text()), /【江湖】測試者完成了格利斯騎士團的師門任務：除掉 2 隻竹葉青。/);
  // 主線（沒有稱號的那一步走江湖公告；有稱號的照舊走【星團】）
  const i = MAIN.findIndex((q) => !q.reward?.title);
  p.quests.main.step = i;
  c.clear();
  w.d.quest.complete(p);
  assert.match(strip(c.text()), new RegExp(`【江湖】測試者完成了主線任務「${MAIN[i].title}」。`));
});

test('江湖公告：複數型對手只有高於玩家 10 級以上（弱勝強）才公告；非複數型 80 級以上一律公告', async () => {
  const w = makeWorld();
  // 神龍教教眾是一般主動怪（複數型）：玩家 85 級，目標 96 級（高 11 級）→ 以弱勝強公告；目標 95 級（只高 10 級）→ 不公告。
  const { c, p } = await hero(w, 240);
  const S = w.d.skills;
  goto(w, p, 'village/woods');
  const foe = w.clone('w-xiake/shenlong-follower');
  foe.moveTo(p.room());
  foe.level = S.power(p) + 11;
  c.clear();
  w.d.combat.startFight(p, foe, 'kill');
  w.d.combat.die(foe, p);
  assert.match(strip(c.text()), new RegExp(`【江湖】測試者（${S.power(p)} 級）擊敗了比自己高 11 級的${foe.name}（${S.power(p) + 11} 級）！`));
  const foe2 = w.clone('w-xiake/shenlong-follower');
  foe2.moveTo(p.room());
  foe2.level = S.power(p) + 10;
  c.clear();
  w.d.combat.die(foe2, p);
  assert.doesNotMatch(strip(c.text()), /擊敗了比自己高/);
  assert.doesNotMatch(strip(c.text()), /【江湖】/, '複數型只高 10 級，不公告');
});

test('江湖公告走 news 頻道，可以 tune 關掉；不能在上面發言', async () => {
  const w = makeWorld();
  const { c } = await hero(w);
  assert.match(strip(await c.cmd('江湖 大家好')), /只能看不能說/);
  await c.cmd('tune 江湖');
  c.clear();
  w.d.channel.news('測試公告');
  assert.doesNotMatch(c.text(), /測試公告/);
  await c.cmd('tune news');
  w.d.channel.news('第二則');
  assert.match(c.text(), /【江湖】第二則/);
});

test('結盟討伐：目標要比你高 5 級以上，最多 4 名，模擬玩家不會拒絕並跟著你走', async () => {
  const w = makeWorld();
  const { c, p } = await hero(w, 70);
  const D = w.d.sim;
  const S = w.d.skills;
  const [a, b, d, e, f] = D.all().filter((s) => s.room().zone === 'w-jianghu');
  goto(w, p, a.room().id);
  b.moveTo(p.room());
  d.moveTo(p.room());
  e.moveTo(p.room());
  f.moveTo(p.room());
  // 太弱的目標不行
  const weak = [...w.livings].find((l) => l instanceof Npc && !l.sim && l.room()?.zone === 'w-jianghu' && S.power(l) < S.power(p) + 5 && !l.has('nokill') && !l.master && !l.shop && (l.level || 0) <= 50);
  assert.match(strip(await c.cmd(`ally ${a.ids[0]} ${weak.ids[0]}`)), /沒有比你.*高 5 級以上/);
  const foe = strongFoe(w, p, 'w-jianghu');
  assert.ok(foe, '有比玩家強的目標');
  const out = strip(await c.cmd(`ally ${a.ids[0]} ${foe.name}`));
  assert.match(out, /答應和你結盟/);
  assert.match(out, new RegExp(`【江湖】測試者與模擬玩家${a.name}結盟，誓要討伐${foe.name}`));
  await c.cmd(`ally ${b.ids[0]}`);
  await c.cmd(`ally ${d.ids[0]}`);
  await c.cmd(`ally ${e.ids[0]}`);
  assert.equal(D.alliance(p).sims.length, 4);
  assert.match(strip(await c.cmd(`ally ${f.ids[0]}`)), /最多只能和 4 名/);
  // 跟著你走（走路一起走、傳送也會趕過來）
  const exit = Object.entries(p.room().exits)[0];
  await c.cmd(exit[0]);
  assert.equal(a.room(), p.room());
  goto(w, p, 'w-jianghu/train-88');
  w.advance(2);
  assert.equal(a.room(), p.room(), '傳送後盟友趕上來');
  assert.equal(b.room(), p.room());
  // ally 狀態、inspect 也看得到
  assert.match(strip(await c.cmd('ally')), new RegExp(`結盟討伐：${foe.name}`));
  assert.match(strip(await c.cmd(`inspect ${a.ids[0]}`)), new RegExp(`與測試者結盟，討伐${foe.name}`));
  // 解除
  assert.match(strip(await c.cmd('ally dismiss')), /解除了結盟/);
  assert.equal(D.alliance(p), null);
  assert.ok(!p.followers.includes(a));
});

test('結盟討伐：你打架時盟友全部出手，他們打倒的算你的；目標倒下自動解除結盟並公告', async () => {
  const w = makeWorld();
  const { c, p } = await hero(w, 70);
  const D = w.d.sim;
  const [a, b] = D.all().filter((s) => s.room().zone === 'w-jianghu');
  goto(w, p, a.room().id);
  b.moveTo(p.room());
  const foe = strongFoe(w, p, 'w-jianghu');
  await c.cmd(`ally ${a.ids[0]} ${foe.name}`);
  await c.cmd(`ally ${b.ids[0]}`);
  goto(w, p, foe.room().id);
  w.advance(2);
  // 路上隨便打一隻：盟友也出手
  const mob = w.clone('w-jianghu/tr-deserter');
  mob.moveTo(p.room());
  w.d.combat.startFight(p, mob, 'kill');
  w.advance(2);
  assert.ok(a.targets.includes(mob) && b.targets.includes(mob), '盟友出手');
  // 盟友打倒的敵人算你的
  const exp0 = p.exp;
  w.d.combat.die(mob, a);
  assert.ok(p.exp > exp0, '經驗算給盟主');
  // 討伐目標倒下：任務完成、自動解除
  c.clear();
  w.d.combat.startFight(p, foe, 'kill');
  w.d.combat.die(foe, b);
  const t = strip(c.text());
  assert.match(t, new RegExp(`【江湖】測試者與模擬玩家${a.name}、${b.name}聯手討伐${foe.name}（\\d+ 級），任務完成！`));
  assert.equal(D.alliance(p), null, '自動解除');
  assert.ok(!a.ally && !b.ally);
  w.advance(2);
  assert.ok(D.inRegion(D.sect(a.sim.sect), a.room()), '盟友回到自己的練功路線');
});

test('結盟討伐：盟友陣亡會公告、屍體可以撿；陣亡 9 分鐘後才重生；你下線就解散', async () => {
  const w = makeWorld();
  const { c, p } = await hero(w, 70);
  const D = w.d.sim;
  assert.equal(D.RESPAWN_SEC, 540);
  const [a, b] = D.all().filter((s) => s.room().zone === 'w-jianghu');
  goto(w, p, a.room().id);
  b.moveTo(p.room());
  const foe = strongFoe(w, p, 'w-jianghu');
  await c.cmd(`ally ${a.ids[0]} ${foe.name}`);
  await c.cmd(`ally ${b.ids[0]}`);
  c.clear();
  w.d.combat.startFight(foe, a, 'kill');
  w.d.combat.die(a, foe);
  assert.match(strip(c.text()), new RegExp(`【江湖】.+的${a.name}（模擬玩家，\\d+ 級）（與測試者結盟討伐${foe.name}時）在「.+」被${foe.name}殺死了`));
  assert.deepEqual(D.alliance(p).sims, [b], '剩下一名盟友');
  const corpse = p.room().inv.find((o) => o.type === 'corpse' && o.name.startsWith(a.name));
  assert.ok(corpse?.inv.length, '屍體裡有東西');
  await c.cmd('loot');
  assert.ok(!corpse.inv.some((o) => o.type === 'weapon'), '撿走了兵器');
  // 9 分鐘內不會重生
  w.pulses += 8 * 60 * 4;
  D.spawnAll();
  assert.ok(!D.alive(a.protoId), '8 分鐘還沒重生');
  w.pulses += 60 * 4 + 1;
  D.spawnAll();
  assert.ok(D.alive(a.protoId), '9 分鐘後重生');
  // 盟主下線：盟友解散回去
  w.removeLiving(p);
  w.advance(2);
  assert.ok(!b.ally, '解散');
});

test('結盟目標挑選：ally targets 列出這一區夠格的敵人，近的在前、附編號；可以用編號指定', async () => {
  const w = makeWorld();
  const { c, p } = await hero(w, 70);
  const D = w.d.sim;
  const S = w.d.skills;
  const a = D.all().find((s) => s.room().zone === 'w-jianghu');
  goto(w, p, a.room().id);
  const out = strip(await c.cmd('ally targets'));
  assert.match(out, /可以結盟討伐的敵人/);
  const list = p.allyTargets;
  assert.ok(list.length > 0);
  const dist = D.distances(p);
  for (let i = 0; i < list.length; i++) {
    assert.ok(S.power(list[i]) >= S.power(p) + 5, '都比你高 5 級以上');
    assert.equal(list[i].room().zone, 'w-jianghu', '都在這一區');
    if (i) assert.ok(D.stepsTo(dist, list[i - 1]) <= D.stepsTo(dist, list[i]), '近的在前');
  }
  assert.match(out, /1\.\s+\S+\s+\d+ 級\s+(就在這裡|\d+ 步)/);
  // 用編號指定
  const pick = list[Math.min(2, list.length - 1)];
  await c.cmd(`ally ${a.ids[0]} ${list.indexOf(pick) + 1}`);
  assert.equal(D.alliance(p).target, pick);
  // 編號超出範圍
  await c.cmd('ally dismiss');
  goto(w, p, a.room().id);
  a.moveTo(p.room());
  assert.match(strip(await c.cmd(`ally ${a.ids[0]} 999`)), /沒有第 999 個目標/);
  // 編號對到的目標已經死了
  p.allyTargets = [pick];
  pick.dead = true;
  assert.match(strip(await c.cmd(`ally ${a.ids[0]} 1`)), /已經不在了/);
});

test('結盟目標挑選：名字可以只打一部分；同名的挑最近的；不同名的列出來讓你用編號挑', async () => {
  const w = makeWorld();
  const { c, p } = await hero(w, 70);
  const D = w.d.sim;
  const a = D.all().find((s) => s.room().zone === 'w-jianghu');
  goto(w, p, a.room().id);
  // 只打一部分
  const r1 = D.resolveTarget(p, '不群');
  assert.equal(r1.target?.name, '岳不群');
  // 同名的好幾隻：挑最近的
  const tigers = [...w.livings].filter((l) => l.name === '斑斕山虎' && l.env);
  assert.ok(tigers.length >= 1);
  const far = w.clone(tigers[0].protoId);
  const dist = D.distances(p);
  const tigerRooms = new Set(tigers.map((l) => l.room()?.id));
  const farRoom = [...w.rooms.values()].filter((r) => r.zone === 'w-jianghu' && !tigerRooms.has(r.id)).sort((a, b) => (dist.get(b.id) ?? Infinity) - (dist.get(a.id) ?? Infinity))[0];
  far.moveTo(farRoom);
  const r2 = D.resolveTarget(p, '斑斕山虎');
  const nearest = Math.min(...[...w.livings].filter((l) => l.name === '斑斕山虎' && l.env).map((l) => D.stepsTo(dist, l)));
  assert.equal(D.stepsTo(dist, r2.target), nearest, '同名挑最近的');
  assert.notEqual(r2.target, far);
  // 不同名的：列出來
  const out = strip(await c.cmd(`ally ${a.ids[0]} 山`));
  assert.match(out, /符合「山」的不只一個，請用編號指定/);
  assert.ok(new Set(p.allyTargets.map((l) => l.name)).size > 1);
  assert.equal(D.alliance(p), null, '還沒結盟');
  // 列出來的不夠格的會標示
  if (p.allyTargets.some((l) => !D.worthy(p, l))) assert.match(out, /不夠格/);
  // 再用編號挑
  const i = p.allyTargets.findIndex((l) => D.worthy(p, l));
  await c.cmd(`ally ${a.ids[0]} ${i + 1}`);
  assert.ok(D.alliance(p), '用編號結盟成功');
  // 找不到
  assert.match(strip(await c.cmd('ally dismiss') && await c.cmd(`ally ${a.ids[0]} 不存在的人`)), /找不到「不存在的人」/);
});

test('結盟可指定不同目標：最多 4 名盟友可分組討伐，目標倒下只解除負責該目標的盟友', async () => {
  const w = makeWorld();
  const { c, p } = await hero(w, 70);
  const D = w.d.sim;
  const S = w.d.skills;
  const sims = D.all().filter((s) => s.room().zone === 'w-jianghu').slice(0, 4);
  goto(w, p, 'w-jianghu/train-88');
  for (const s of sims) s.moveTo(p.room());
  const room = p.room();
  const makeFoe = (name, id) => {
    const foe = w.clone('w-jianghu/tr-deserter');
    foe.name = name;
    foe.ids = [id, name];
    foe.level = S.power(p) + 10;
    foe.moveTo(room);
    return foe;
  };
  const foeA = makeFoe('討伐目標甲', 'target-a');
  const foeB = makeFoe('討伐目標乙', 'target-b');
  // 前兩名打甲、後兩名打乙；不指定目標時沿用上一個目標
  await c.cmd(`ally ${sims[0].ids[0]} ${foeA.name}`);
  await c.cmd(`ally ${sims[1].ids[0]}`);
  await c.cmd(`ally ${sims[2].ids[0]} ${foeB.name}`);
  await c.cmd(`ally ${sims[3].ids[0]}`);
  const cur = D.alliance(p);
  assert.equal(cur.sims.length, 4);
  assert.deepEqual(cur.targets.sort((x, y) => x.name.localeCompare(y.name)), [foeA, foeB].sort((x, y) => x.name.localeCompare(y.name)));
  const status = strip(await c.cmd('ally'));
  assert.match(status, /結盟討伐：討伐目標甲/);
  assert.match(status, /結盟討伐：討伐目標乙/);
  // 盟主開打時，負責乙的盟友也在同房，會一併打自己的目標
  w.d.combat.startFight(p, foeA, 'kill');
  w.advance(2);
  assert.ok(sims[2].targets.includes(foeB) || sims[3].targets.includes(foeB), '負責乙的盟友會出手打乙');
  assert.ok(sims[2].isFighting() || sims[3].isFighting(), '開打後負責乙的盟友正在和乙交手');
  // 甲倒下：只解除負責甲的兩名盟友，負責乙的兩名還在
  w.d.combat.die(foeA, sims[0]);
  const rest = D.alliance(p);
  assert.equal(rest?.sims.length, 2);
  assert.ok(rest.sims.includes(sims[2]) && rest.sims.includes(sims[3]));
  assert.ok(!sims[0].ally && !sims[1].ally);
  assert.ok(!sims[0].isFighting() && !sims[1].isFighting(), '解除的盟友要立刻停手，不能繼續打其他目標');
  assert.match(strip(c.text()), /討伐目標甲已經倒下，.+完成任務離去；其他盟友仍在/);
  // 乙倒下：最後兩名也完成，結盟解除
  w.d.combat.die(foeB, sims[2]);
  assert.equal(D.alliance(p), null);
});

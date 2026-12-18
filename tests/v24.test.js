import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => t.replace(/\{[A-Z]+\}/g, '');

test('逍遙派祖師：逍遙子 475、童姥 342 與無崖子 375，可以切磋；珍瓏棋局、琅嬛福地、逍遙谷走得到', async () => {
  const w = makeWorld();
  const seen = new Set(['w-xiake/entry']);
  const queue = ['w-xiake/entry'];
  while (queue.length) {
    const r = w.room(queue.shift());
    for (const to of Object.values(r.exits)) if (to.startsWith('w-xiake/') && !seen.has(to)) seen.add(to), queue.push(to);
  }
  for (const id of ['zhenlong-valley', 'zhenlong-hut', 'wuliang-mountain', 'langhuan', 'xiaoyao-valley']) assert.ok(seen.has(`w-xiake/${id}`), `${id} 走得到`);
  const lv = (id) => w.protos.get(id).level;
  assert.equal(lv('w-xiake/xiaoyaozi'), 475);
  assert.equal(lv('w-xiake/tianshan-tonglao'), 342);
  assert.equal(lv('w-xiake/wuyazi'), 375);
  assert.equal(lv('w-xiuzhen/sweeping-monk'), 425);
  for (const id of ['xiaoyaozi', 'wuyazi', 'tianshan-tonglao', 'su-xinghe']) assert.ok(w.protos.get(`w-xiake/${id}`).flags.includes('spar'), `${id} 可以切磋`);
  // 琅嬛福地的帛卷：地上撿得到，情報查得到
  const ground = w.room('w-xiake/langhuan').items().map((o) => o.protoId);
  assert.ok(ground.includes('w-xiake/beiming-scroll') && ground.includes('w-xiake/lingbo-scroll'));
  const c = await newChar(w);
  goto(w, c.player, 'w-xiake/entry');
  assert.match(strip(await c.cmd('intel 北冥')), /琅嬛福地/);
  goto(w, c.player, 'w-xiake/xiaoyao-valley');
  assert.match(strip(await c.cmd('look 逍遙子')), /等級 475/);
});

test('北冥神功：琅嬛福地的帛卷學得會，打中敵人吸取內力、提升內力上限；凌波微步加閃避', async () => {
  const w = makeWorld({ seed: 3 });
  w.d.combat.procChance = () => 1; // 測試裡固定必定發動
  const c = await newChar(w);
  const p = c.player;
  p.exp = 2000000;
  for (const k of ['force', 'unarmed', 'dodge', 'parry']) p.skills[k] = 120;
  p.skills.literate = 20;
  goto(w, p, 'w-xiake/langhuan');
  await c.cmd('get all');
  p.jing = 9999;
  await c.cmd('study 北冥神功 10');
  assert.ok(p.skills['beiming-shengong'] > 0, '學會北冥神功');
  await c.cmd('enable force beiming-shengong');
  assert.equal(p.enabled.force, 'beiming-shengong');
  assert.ok(w.d.cultivate.forceCap(p) > w.d.skills.eff(p, 'force') * 10, '北冥神功的內力上限比一般內功高');
  p.maxNeili = 100;
  p.neili = 100;
  goto(w, p, 'village/woods');
  for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
  const foe = w.clone('w-xiake/shenlong-follower');
  foe.moveTo(p.room());
  const n0 = foe.neili;
  w.d.combat.startFight(p, foe, 'kill');
  for (let i = 0; i < 10; i++) { foe.hp = 99999; p.hp = Math.max(p.hp, 200); w.advance(2); }
  assert.ok(foe.neili < n0, '敵人的內力被吸走');
  assert.ok(p.maxNeili > 100, '內力上限提升');
  assert.equal(w.content.skills['lingbo-weibu'].dodgeBonus > 1, true);
});

test('李秋水 310、段譽 342；賞善罰惡第 9 步改打烏老大', () => {
  const w = makeWorld();
  assert.equal(w.protos.get('w-xiake/li-qiushui').level, 310);
  assert.ok(!w.protos.get('w-xiake/li-qiushui').flags.includes('aggressive'), '李秋水不主動攻擊');
  assert.equal(w.protos.get('w-xiake/duan-yu').level, 342);
  const step = w.d.story.lines.get('w-xiake-shanfa').steps[8];
  assert.equal(step.goal.target, 'w-xiake/wu-laoda');
});

test('北冥神功：戰鬥吸取效率是吸星的 3 倍（100 級 675%），依等級差乘算，最多吸到對方剩一成、一回合只吸一次', () => {
  const w = makeWorld();
  w.d.combat.procChance = () => 1; // 測試裡固定必定發動
  const C = w.d.cultivate;
  const mk = (lv) => {
    const n = w.clone('w-xiake/shenlong-follower');
    n.level = lv;
    n.maxNeili = lv * 10;
    n.neili = n.maxNeili;
    return n;
  };
  const me = mk(100);
  me.skills['beiming-shengong'] = 100;
  me.enabled.force = 'beiming-shengong';
  // 同等級：一成
  const same = mk(100);
  C.absorb(me, same);
  // 北冥 100 級：效率 675%，同等級基礎一成 → 675 點
  assert.equal(same.neili, 325);
  assert.equal(Math.round(same.maxNeili * 0.1 * 6.75), 675);
  C.absorb(me, same);
  assert.equal(same.neili, 325, '同一回合不會吸第二次');
  for (let i = 0; i < 12; i++) { w.advance(2); C.absorb(me, same); }
  assert.equal(same.neili, 100, '最多吸到剩一成');
  // 高出 5 級以上：三成
  const weak = mk(80);
  w.advance(2);
  C.absorb(me, weak);
  assert.equal(weak.neili, 80, '高出 5 級以上時直接吸到對方剩一成');
});

test('三門神功的發動機率：三成起、200 級五成', () => {
  const w = makeWorld();
  const C = w.d.combat;
  assert.equal(C.procChance({ skills: {} }, 'beiming-shengong'), 0.3);
  assert.equal(C.procChance({ skills: { 'qiankun-danuoyi': 100 } }, 'qiankun-danuoyi'), 0.4);
  assert.equal(C.procChance({ skills: { 'douzhuan-xingyi': 300 } }, 'douzhuan-xingyi'), 0.5);
});

test('乾坤大挪移：被打中時七成卸開蓄到下一擊、只受三成；斗轉星移：絕招閃開並以五成反擊，普通攻擊不受影響', async () => {
  const w = makeWorld({ seed: 4 });
  const C = w.d.combat;
  C.procChance = () => 1;
  const c = await newChar(w);
  const p = c.player;
  p.exp = 2000000;
  for (const k of ['unarmed', 'dodge', 'parry', 'force']) p.skills[k] = 120;
  p.skills['qiankun-danuoyi'] = 60;
  p.skills['douzhuan-xingyi'] = 60;
  p.enabled.parry = 'qiankun-danuoyi';
  goto(w, p, 'village/woods');
  for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
  const foe = w.clone('w-xiake/shenlong-follower');
  foe.moveTo(p.room());
  // 乾坤大挪移
  p.hp = p.maxHp;
  const hp0 = p.hp;
  const hit = C.attack(foe, p, { noDefense: true });
  const lost = hp0 - p.hp;
  assert.ok(p.nuoyi > 0, '蓄了力道');
  assert.ok(Math.abs(p.nuoyi - Math.round((lost + p.nuoyi) * 0.7)) <= 1, '蓄的是七成');
  void hit;
  const stored = p.nuoyi;
  const fhp = foe.hp;
  foe.hp = 99999;
  C.attack(p, foe, { noDefense: true });
  assert.equal(p.nuoyi, 0, '下一擊用掉蓄的力道');
  assert.ok(99999 - foe.hp >= stored, '下一擊疊加了蓄的力道');
  foe.hp = fhp;
  // 斗轉星移
  p.enabled.parry = 'parry';
  p.enabled.dodge = 'douzhuan-xingyi';
  p.hp = p.maxHp;
  const foeHp = foe.hp;
  const r = C.attack(foe, p, { special: true, mult: 2, tpl: '測試絕招' });
  assert.equal(r.result, 'reflect');
  assert.equal(p.hp, p.maxHp, '絕招閃開');
  assert.ok(foe.hp < foeHp, '五成反擊回去');
  const r2 = C.attack(foe, p, { noDefense: true });
  assert.notEqual(r2.result, 'reflect', '普通攻擊不會被斗轉星移');
});

test('秘笈在原著出處：光明頂秘道的乾坤大挪移羊皮、燕子塢密室的斗轉星移秘本，情報查得到', async () => {
  const w = makeWorld();
  assert.ok(w.room('w-xiake/secret-tunnel').items().some((o) => o.protoId === 'w-xiake/qiankun-sheepskin'));
  assert.ok(w.room('w-xiake/bandit-camp').items().some((o) => o.protoId === 'w-xiake/douzhuan-manual'));
  const c = await newChar(w);
  goto(w, c.player, 'w-xiake/entry');
  assert.match(strip(await c.cmd('intel 乾坤')), /光明頂・秘道/);
  assert.match(strip(await c.cmd('intel 斗轉')), /燕子塢/);
});

test('斗轉星移反彈的是對方的招式（訊息寫出對方的招式名）；內力加成攻擊、閃避、招架', async () => {
  const w = makeWorld({ seed: 4 });
  const C = w.d.combat;
  C.procChance = () => 1;
  const c = await newChar(w);
  const p = c.player;
  p.enabled.dodge = 'douzhuan-xingyi';
  p.skills['douzhuan-xingyi'] = 60;
  goto(w, p, 'village/woods');
  for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
  const foe = w.clone('w-xiake/shenlong-follower');
  foe.moveTo(p.room());
  c.text();
  C.attack(foe, p, { special: '毒龍鑽', mult: 2, tpl: '$N使出毒龍鑽！' });
  assert.match(strip(c.text()), /斗轉星移[\s\S]*【毒龍鑽】落了空，反被原式奉還/);
  // 內力加成
  p.neili = 0;
  const ap0 = C.attackPower(p, 'unarmed');
  p.neili = 900;
  assert.equal(Math.round(C.attackPower(p, 'unarmed') - ap0), 30, '900 內力加 30 攻擊力');
  assert.equal(C.neiliBonus({ neili: 1600 }), 40);
});

// v98：《金庸修真錄》×《凡人修仙傳》丹武中轉、書中仙靈根／洗脈、w-pili 高武先天互通、全本傳三級 aura 與飛昇白名單。
import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { makeWorld, newChar, goto } from './helpers.js';
import { AURAS, AURA_RULES, installAuras, auraForZone } from '../core/content/aura.js';
import { ASCEND_SECRET, canonicalJson, LEGACY_MARKS, BIXIE_TARGETS } from '../core/daemons/fanren.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

async function setup() {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const D = w.d.fanren;
  D.ensure(p);
  return { w, c, p, D };
}

const drive = (w, p, step) => {
  const g = step.goal;
  if (g.type === 'ask') w.d.story.onAsk(p, { protoId: g.npc }, String(g.topic).split('|')[0]);
  else if (g.type === 'enter') w.d.story.onEnter(p, w.room(g.room));
  else if (g.type === 'collect') {
    const need = (g.count || 1) - p.inv.filter((o) => o.protoId === g.item).length;
    for (let i = 0; i < Math.max(0, need); i++) w.clone(g.item).moveTo(p);
    w.d.story.onGet(p);
  } else throw new Error(`unexpected goal ${g.type}`);
};

const walkLine = (w, p, line) => {
  for (let guard = 0; guard < 30; guard++) {
    const st = p.quests.lines[line.id];
    if (!st) break;
    const step = w.d.story.current(line, st);
    if (!step) break;
    drive(w, p, step);
  }
  assert.ok((p.quests.linesDone || []).includes(line.id), `${line.id} 應走完`);
};

test('v98 全本傳三級 aura：AURAS 欄位、zone 指派與 room.zone 對照', () => {
  const w = makeWorld();
  for (const id of ['mortal_wuxia', 'xiuzhen_hybrid', 'pili_high_martial', 'mortal_thin', 'spirit_rich']) {
    const a = AURAS[id];
    assert.ok(a, `${id} 存在`);
    assert.equal(a.id, id);
    assert.ok(a.name && a.desc);
    assert.equal(typeof a.cultivation, 'boolean');
    assert.equal(typeof a.jingzhe, 'boolean');
    assert.ok(a.battle);
  }
  assert.equal(AURAS.mortal_wuxia.cultivation, false);
  assert.equal(AURAS.spirit_rich.jingzhe, true);
  assert.equal(AURAS.xiuzhen_hybrid.jingzhe, false);
  assert.equal(AURA_RULES.mortal_wuxia.systems, false);
  for (const id of ['w-xiake', 'w-jianghu', 'w-fengyun', 'w-eastern', 'w-dream', 'w-kok', 'w-lost']) {
    assert.equal(w.zones.get(id).aura, 'mortal_wuxia', `${id} 純武俠`);
  }
  assert.equal(w.zones.get('w-xiuzhen').aura, 'xiuzhen_hybrid');
  assert.equal(w.zones.get('w-pili').aura, 'pili_high_martial');
  assert.equal(w.zones.get('w-fanren-human').aura, 'mortal_thin');
  assert.equal(auraForZone('w-xiake'), 'mortal_wuxia');
  assert.equal(auraForZone('capital'), 'xiuzhen_hybrid');
  // 單一 zone overlay 與重複 install 不破壞
  const z = { id: 'w-xiake' };
  assert.deepEqual(installAuras([z]), ['w-xiake']);
  assert.equal(z.aura, 'mortal_wuxia');
  assert.equal(w.room('w-xiake/lichun').zone, 'w-xiake');
});

test('v98 純武俠關閉修仙系統：w-xiake 的 linggen/deploy 被拒；fanren 狀態仍可看；w-xiuzhen/w-pili 可用', async () => {
  const { w, c, p, D } = await setup();
  goto(w, p, 'w-xiake/lichun');
  assert.equal(D.auraOf(p), 'mortal_wuxia');
  assert.equal(D.canUseSystems(p), false);
  assert.match(D.systemGuard(p), /此界靈氣稀薄/);
  assert.match(D.systemGuard(p), /純武俠諸界關閉修仙系統/);
  const lg = strip(await c.cmd('linggen test wind'));
  assert.match(lg, /此界靈氣稀薄|純武俠諸界關閉修仙系統/);
  const dep = strip(await c.cmd('deploy 1 五子同心魔'));
  assert.match(dep, /此界靈氣稀薄|純武俠諸界關閉修仙系統/);
  const bot = strip(await c.cmd('bottle'));
  assert.match(bot, /此界靈氣稀薄|純武俠諸界關閉修仙系統/);
  const st = strip(await c.cmd('fanren'));
  assert.match(st, /所在界域：純武俠/);
  assert.equal(p.fanren.root, null, '被拒後不應覺醒靈根');

  goto(w, p, 'w-xiuzhen/penglai');
  assert.equal(D.auraOf(p), 'xiuzhen_hybrid');
  assert.equal(D.canUseSystems(p), true);
  assert.equal(D.canJingzheTransform(p), false, '丹武中轉不可啟動驚蟄十二變完整變身');
  const ok = strip(await c.cmd('linggen test wind'));
  assert.match(ok, /風靈根/);
  assert.equal(p.fanren.root.id, 'wind');

  goto(w, p, 'w-pili/entry');
  assert.equal(D.auraOf(p), 'pili_high_martial');
  assert.equal(D.canUseSystems(p), true);
  assert.equal(D.canJingzheTransform(p), false);
  const dep2 = strip(await c.cmd('deploy 1 五子同心魔'));
  assert.match(dep2, /第 1 槽部署/);
  // spirit_rich 才允許完整變身
  const old = w.zones.get('w-pili').aura;
  w.zones.get('w-pili').aura = 'spirit_rich';
  assert.equal(D.canJingzheTransform(p), true);
  w.zones.get('w-pili').aura = old;
});

test('v98 丹武中轉：martialResistance = 內功總修為 × 15%，hybridDamageReduction 上限 35%', async () => {
  const { w, c, p, D } = await setup();
  goto(w, p, 'w-xiuzhen/penglai');
  p.skills.force = 100;
  p.skills['taiyi-force'] = 100; // 特殊內功（cats 含 force）
  p.skills['jiuyin-zhenjing'] = 50;
  p.skills.sword = 999; // 非內功不計
  assert.equal(D.martialResistance(p), Math.round(250 * 0.15));
  assert.equal(D.hybridDamageReduction(p), 0.038);
  p.skills.force = 5000;
  p.skills['taiyi-force'] = 5000;
  assert.ok(D.martialResistance(p) >= 1500);
  assert.equal(D.hybridDamageReduction(p), 0.35, '混元減傷上限 35%');
  const st = strip(await c.cmd('fanren'));
  assert.match(st, /武道真元抗性/);
  assert.match(st, /丹武中轉/);
});

test('v98 書中仙啟靈：醉仙亭詩詞全對、靈根純度 110%、reroll 1 與免費重選', async () => {
  const { w, c, p, D } = await setup();
  goto(w, p, 'w-xiuzhen/penglai');
  p.fanren.bookRootChoice = 'wind';
  const out1 = strip(await c.cmd('ask 書中仙 about 靈根'));
  for (const k of ['醉仙亭', '蓬萊仙氣啟靈', '風靈根', '詩詞全對', '純度 +10%']) assert.ok(out1.includes(k), `啟靈訊息含 ${k}：${out1}`);
  assert.equal(p.fanren.root.id, 'wind');
  assert.equal(D.purityOf(p), 110);
  assert.equal(p.fanren.reroll, 1);
  assert.deepEqual({ mode: p.fanren.bookTrial.mode, correct: p.fanren.bookTrial.correct, total: p.fanren.bookTrial.total }, { mode: 'root', correct: 3, total: 3 });

  p.fanren.bookRootChoice = 'thunder';
  const out2 = strip(await c.cmd('ask 書中仙 about 靈根'));
  assert.match(out2, /免費重選異靈根/);
  assert.equal(p.fanren.root.id, 'thunder');
  assert.equal(D.purityOf(p), 110);
  assert.equal(p.fanren.reroll, 0, '免費重選一次後消耗');
  assert.equal(p.fanren.bookTrial.mode, 'reroll');

  const out3 = strip(await c.cmd('ask 書中仙 about 靈根'));
  assert.match(out3, /已覺醒|無需再啟靈/);
  assert.equal(p.fanren.root.id, 'thunder');
});

test('v98 書中仙洗脈：+5～8% 純度、leimingClue／洗靈池線索；無靈根先拒洗', async () => {
  const { w, c, p, D } = await setup();
  goto(w, p, 'w-xiuzhen/penglai');
  const noRoot = strip(await c.cmd('ask 書中仙 about 洗脈'));
  assert.match(noRoot, /尚未覺醒靈根|先問我『靈根』/);
  assert.equal(p.fanren.leimingClue, undefined);

  p.fanren.bookRootChoice = 'ice';
  await c.cmd('ask 書中仙 about 靈根');
  const before = D.purityOf(p);
  const out = strip(await c.cmd('ask 書中仙 about 洗脈'));
  const gain = p.fanren.washPulse.gain;
  assert.ok(gain >= 5 && gain <= 8, `gain ${gain}`);
  assert.ok(out.includes('蓬萊洗脈'));
  assert.ok(out.includes(`+${gain}%`));
  assert.ok(out.includes('雷鳴大陸'));
  assert.ok(out.includes('洗靈池'));
  assert.equal(D.purityOf(p), before + gain);
  assert.equal(p.fanren.leimingClue, true);
  assert.equal(p.fanren.washPulse.clue, '雷鳴大陸・洗靈池');
  assert.equal(p.fanren.washPulse.at, w.pulses);
});

test('v98 書中仙詩詞／靜態 ask fallback；不搶既有劍魂殘卷 ask', async () => {
  const { w, c, p, D } = await setup();
  goto(w, p, 'w-xiuzhen/penglai');
  const poem = strip(await c.cmd('ask 書中仙 about 詩詞'));
  assert.match(poem, /醉仙亭|詩詞試煉|詩詞/);
  const askKeys = Object.keys(w.protos.get('w-xiuzhen/book-immortal').ask || {});
  for (const k of ['靈根|啟靈|蓬萊仙氣', '洗脈|蓬萊洗脈', '武道破虛|丹武中轉|轉修', '詩詞|詩仙|醉仙亭']) assert.ok(askKeys.includes(k), `靜態 ask ${k}`);
  // 非上述 topic 不攔截，既有劍魂殘卷仍由 story 處理
  assert.equal(D.onAsk(p, { protoId: 'w-xiuzhen/book-immortal' }, '劍魂殘卷'), false);
});

test('v98 w-xiuzhen-poxu《武道破虛・丹武中轉》metadata、可接、實走與獎勵', async () => {
  const { w, c, p, D } = await setup();
  const line = w.d.story.lines.get('w-xiuzhen-poxu');
  assert.ok(line);
  assert.equal(line.title, '武道破虛・丹武中轉');
  assert.equal(line.giver, 'w-xiuzhen/book-immortal');
  assert.equal(line.min, 350);
  assert.equal(line.steps.length, 6);
  goto(w, p, 'w-xiuzhen/penglai');
  w.d.story.onAsk(p, { protoId: 'w-xiuzhen/book-immortal' }, '武道破虛');
  assert.ok(p.quests.lines['w-xiuzhen-poxu'], '可接');
  walkLine(w, p, line);
  assert.ok(p.titles.includes('武道破虛'));
  assert.ok(p.inv.some((it) => it.protoId === 'w-xiuzhen/wudao-jindan'));
  assert.ok(p.inv.some((it) => it.protoId === 'w-xiuzhen/wudao-poxu-token'));
  assert.ok(w.protos.get('w-xiuzhen/wudao-jindan'));
  assert.ok(w.protos.get('w-xiuzhen/penglai-wash-clue'));
  assert.equal(w.room('w-xiuzhen/penglai').has('safe'), true);
});

test('v98 w-xiuzhen-fodao《大雷音寺・佛道舍利》metadata、可接、實走與獎勵', async () => {
  const { w, c, p, D } = await setup();
  const line = w.d.story.lines.get('w-xiuzhen-fodao');
  assert.ok(line);
  assert.equal(line.title, '大雷音寺・佛道舍利');
  assert.equal(line.giver, 'w-xiuzhen/shakyamuni');
  assert.equal(line.min, 860);
  assert.equal(line.steps.length, 5);
  goto(w, p, 'w-xiuzhen/western-heaven');
  w.d.story.onAsk(p, { protoId: 'w-xiuzhen/shakyamuni' }, '佛道舍利');
  assert.ok(p.quests.lines['w-xiuzhen-fodao'], '可接');
  walkLine(w, p, line);
  assert.ok(p.titles.includes('佛道舍利'));
  assert.ok(p.inv.some((it) => it.protoId === 'w-xiuzhen/fodao-sheli'));
  assert.ok(w.protos.get('w-xiuzhen/fodao-sheli'));
  assert.equal(w.room('w-xiuzhen/western-heaven').has('safe'), true);
});

test('v98 飛昇白名單：legacyMarks 與 spiritItems 納入武道金丹／佛道舍利，HMAC 仍通過', async () => {
  const { w, c, p, D } = await setup();
  goto(w, p, 'w-xiuzhen/penglai');
  D.testRoot(p, 'wind', { force: true, purity: 110 });
  p.titles = ['一等鹿鼎公'];
  D.setLevel(p, 987);
  p.quests.linesDone = ['w-fanren-jixiao'];
  w.clone('w-xiuzhen/wudao-jindan').moveTo(p);
  w.clone('w-xiuzhen/fodao-sheli').moveTo(p);
  const jade = D.exportJade(p);
  assert.ok(jade);
  const obj = JSON.parse(jade);
  assert.equal(obj.payload.level, 987);
  assert.equal(obj.payload.linggen.purity, 110);
  assert.equal(obj.payload.legacyMarks.length, 2);
  assert.deepEqual(obj.payload.legacyMarks.map((m) => m.name), ['武道金丹', '佛道舍利']);
  assert.equal(obj.payload.legacyMarks[0].id, 'w-xiuzhen/wudao-jindan');
  assert.equal(obj.payload.legacyMarks[0].passive, '抗魔 +3%');
  assert.equal(obj.payload.legacyMarks[1].id, 'w-xiuzhen/fodao-sheli');
  assert.equal(obj.payload.legacyMarks[1].passive, '抗心魔 +3%');
  for (const id of ['w-xiuzhen/wudao-jindan', 'w-xiuzhen/fodao-sheli', 'wudao-jindan', 'fodao-sheli']) {
    assert.ok(obj.payload.spiritItems.includes(id), `spiritItems 含 ${id}`);
  }
  const expect = crypto.createHmac('sha256', ASCEND_SECRET).update(canonicalJson(obj.payload)).digest('hex');
  assert.equal(obj.hmac, expect);
  assert.equal(D.verifyJade(jade).ok, true);
  const tampered = { ...obj, payload: { ...obj.payload, legacyMarks: [] } };
  assert.equal(D.verifyJade(JSON.stringify(tampered)).ok, false);
  // 沒有印記時 legacyMarks 為空，不影響舊 v96 白名單
  for (const it of [...p.inv]) if (it.protoId === 'w-xiuzhen/wudao-jindan' || it.protoId === 'w-xiuzhen/fodao-sheli') it.moveTo(null);
  const obj2 = JSON.parse(D.exportJade(p));
  assert.deepEqual(obj2.payload.legacyMarks, []);
  assert.deepEqual(obj2.payload.spiritItems, []);
});

test('v98 w-pili 高武先天：辟邪神雷對棄天帝本體／異度魔界 +40%，普通目標 1；系統可用', async () => {
  const { w, c, p, D } = await setup();
  assert.equal(D.isBixieTarget('w-pili/qitiandi-true'), true);
  assert.equal(D.isBixieTarget('w-pili/qitiandi'), true);
  assert.equal(D.isBixieTarget({ name: '異度魔界使者' }), true);
  assert.equal(D.isBixieTarget({ protoId: 'w-xiake/mao-shiba', name: '茅十八' }), false);
  assert.ok(BIXIE_TARGETS.includes('w-pili/qitiandi-true'));
  p.skills['bixie-shenlei'] = 1;
  assert.equal(D.bixieMultiplier(p, 'w-pili/qitiandi-true'), 1.4);
  assert.equal(D.bixieBonus(p, 'w-pili/qitiandi-true'), 0.4);
  assert.equal(D.bixieMultiplier(p, { protoId: 'w-xiake/mao-shiba', name: '茅十八' }), 1);
  assert.equal(D.bixieBonus(p, { protoId: 'w-xiake/mao-shiba', name: '茅十八' }), 0);
  const plain = { skills: {} };
  assert.equal(D.bixieMultiplier(plain, 'w-pili/qitiandi-true'), 1);
  goto(w, p, 'w-pili/entry');
  assert.equal(D.canUseSystems(p), true);
  assert.match(strip(await c.cmd('bottle')), /掌天瓶|綠液/);
  assert.match(strip(await c.cmd('fabao')), /本命法寶|青竹蜂雲劍/);
  assert.equal(w.validate().length, 0);
});

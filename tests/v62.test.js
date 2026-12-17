// v62：地圖／生活機能／空房／details／w-fengyun 正邪劇情線（地圖擴充內容驗收）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { LANDMARKS } from '../core/content/atlas.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

const NEW_NPCS = [
  'w-xiuzhen/innkeeper', 'mountains/innkeeper', 'w-xiake/banker', 'w-pili/banker',
  'w-xiake/plaza-vendor', 'w-xiake/street-crier', 'w-xiake/gate-guard', 'w-xiake/boatman',
  'w-xiake/caravan-guide', 'w-xiake/quanzhen-greeter', 'w-dream/tianjian-disciple',
  'w-jianghu/gate-guard', 'w-jianghu/pastry-vendor', 'w-pili/road-woodcutter',
  'w-pili/yundu-sweeper', 'w-xiuzhen/kunlun-guardian',
];
const NEW_SIGNS = ['village/lane-sign', 'starport/boarding-notice', 'hasuha/harbor-notice', 'w-xiake/road-milestone', 'w-xiake/peach-marker', 'w-xiake/wuliang-stele'];
const NEW_ROOMS = ['w-xiuzhen/inn', 'mountains/cloud-inn'];
const XIAKE_MAIN_ROADS = ['east-street', 'main-street', 'west-gate', 'east-dock', 'peach-maze', 'south-road', 'zhongnan-foot', 'jingshi-road', 'beijing-gate', 'shanhai-pass', 'wuliang-mountain'];

test('地圖擴充：793 房／23 有房區、validate 乾淨、details 全覆蓋、LANDMARKS 全部指向存在的房間', () => {
  const w = makeWorld();
  assert.equal(w.rooms.size, 793, '含全部藍圖新地圖與金庸補遺');
  assert.equal([...w.zones.values()].filter((z) => z.rooms.length).length, 23);
  assert.deepEqual(w.validate(), [], '內容參照全部有效');

  const noDetails = [...w.rooms.values()].filter((r) => !r.details || !Object.keys(r.details).length);
  assert.deepEqual(noDetails.map((r) => r.id), [], '183 間缺 details 已全部補齊');
  for (const r of w.rooms.values()) {
    assert.equal(typeof r.details, 'object');
    assert.ok(!Array.isArray(r.details), `${r.id} details 必須是物件`);
    for (const [k, v] of Object.entries(r.details)) {
      assert.ok(k.trim() && v.trim(), `${r.id} 的 detail 不可為空`);
    }
  }
  assert.match(w.room('tower/f1').detail('齒輪'), /機關|齒輪|石壁/);
  assert.match(w.room('w-xiuzhen/wudang').detail('金頂'), /雲海|金頂|銅瓦/);
  assert.match(w.room('village/store').detail('貨架'), /麵包|丹丸/);

  for (const [name, id] of LANDMARKS) assert.ok(w.room(id), `地標「${name}」指向不存在的房間 ${id}`);
  for (const id of NEW_ROOMS) assert.ok(w.room(id), `地標 pending 房間 ${id} 已建立`);
});

test('生活機能：w-xiuzhen 同福客棧、mountains 松風客棧、w-xiake/w-pili 錢莊分號', async () => {
  const w = makeWorld();
  const S = w.d.service;
  for (const id of NEW_ROOMS) {
    const r = w.room(id);
    assert.ok(r.has('inn'), `${id} 有 inn flag`);
    assert.ok(r.has('safe'), `${id} 是清靜之地`);
    assert.ok(S.canRestHere(r), `${id} 可 rest`);
    assert.ok(S.foodRooms().has(id), `${id} 是食物補給點`);
    assert.ok(r.livings().some((l) => l.shop), `${id} 有掌櫃可買東西`);
  }
  assert.equal(w.room('w-xiuzhen/entry').exits.south, 'w-xiuzhen/inn');
  assert.equal(w.room('w-xiuzhen/inn').exits.north, 'w-xiuzhen/entry');
  assert.equal(w.room('mountains/fork').exits.northwest, 'mountains/cloud-inn');
  assert.equal(w.room('mountains/cloud-inn').exits.southeast, 'mountains/fork');

  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-xiuzhen/entry');
  assert.equal(w.d.nav.resolve(p, '食物'), 'w-xiuzhen/inn', 'travel 食物 走到新客棧');
  goto(w, p, 'mountains/fork');
  assert.equal(w.d.nav.resolve(p, '旅店'), 'mountains/cloud-inn', 'travel 旅店 走到山間客棧');
  goto(w, p, 'w-xiuzhen/inn');
  p.hp = 1;
  p.jing = 1;
  const rest = await c.cmd('rest');
  assert.match(rest, /熱飯|好好睡了一覺|客棧/);
  assert.equal(p.hp, p.maxHp);
  assert.equal(p.jing, p.maxJing);

  // 兩個大世界的銀行分號：沿用既有 banker / bank 機制
  for (const id of ['w-xiake/shop', 'w-pili/teahouse']) {
    const r = w.room(id);
    assert.ok(r.has('bank'), `${id} 有 bank flag`);
    assert.ok(r.livings().some((l) => l.has('banker')), `${id} 有 banker NPC`);
  }
  goto(w, p, 'w-xiake/shop');
  assert.ok(w.d.items.atBank(p));
  p.gold = 500;
  const bankBefore = p.bank || 0;
  await c.cmd('deposit 40');
  assert.equal(p.bank, bankBefore + 40, 'w-xiake/榮寶齋 可以存款');
  const it = w.clone('common/iron-sword');
  it.moveTo(p);
  await c.cmd(`store @${it.uid}`);
  assert.ok(p.storage.length >= 1, 'w-xiake/榮寶齋 可以寄存物品');
  goto(w, p, 'w-pili/teahouse');
  assert.ok(w.d.items.atBank(p), 'w-pili/半駝廢小屋 也是錢莊');
  await c.cmd('withdraw 10');
  assert.equal(p.bank, bankBefore + 30, '苦境分號與揚州分號帳戶相通（withdraw）');
});

test('空房填補與新 NPC／告示物：w-xiake 11 間主幹道全數補上，僅剩 ghost 4 間與星港客艙刻意留空', () => {
  const w = makeWorld();
  const empty = [...w.rooms.values()].filter((r) => !r.spawns.some((s) => s.kind === 'npc') && !r.spawns.some((s) => s.kind === 'item') && !r.has('portal') && !r.has('water'));
  assert.deepEqual(empty.map((r) => r.id).sort(), ['ghost/corridor', 'ghost/entry', 'ghost/gate', 'ghost/mirror', 'starport/cabin']);
  for (const local of XIAKE_MAIN_ROADS) {
    const r = w.room(`w-xiake/${local}`);
    assert.ok(r.spawns.length > 0, `w-xiake/${local} 不再是空房`);
  }
  for (const id of NEW_NPCS) {
    const proto = w.protos.get(id);
    assert.ok(proto, `新 NPC ${id} 存在`);
    assert.ok(w.d.nav.spawnRoomOf(id), `新 NPC ${id} 有生成房間`);
    assert.ok(!(proto.flags || []).includes('aggressive'), `新 NPC ${id} 不會主動攻擊`);
  }
  for (const id of NEW_SIGNS) {
    const it = w.protos.get(id);
    assert.ok(it, `新告示物 ${id} 存在`);
    assert.equal(it.type, 'misc');
    assert.ok(it.flags.includes('noget'), `${id} 不可撿起`);
    assert.ok([...w.rooms.values()].some((r) => r.spawns.some((s) => s.id === id)), `${id} 有 spawn 出處`);
  }
  assert.ok(w.room('w-xiake/east-street').spawns.some((s) => s.id === 'w-xiake/plaza-vendor'));
  assert.ok(w.room('w-xiake/main-street').spawns.some((s) => s.id === 'w-xiake/street-crier'));
  assert.ok(w.room('w-xiake/west-gate').spawns.some((s) => s.id === 'w-xiake/gate-guard'));
  assert.ok(w.room('capital/south-street').spawns.some((s) => s.id === 'capital/guard'));
  assert.ok(w.room('capital/north-avenue').spawns.some((s) => s.id === 'capital/guard'));
});

test('w-fengyun 正邪劇情線：未完成主線時鎖住；依序走完無神之劫、天門弈局並拿到稱號與獎勵', async () => {
  const w = makeWorld();
  const S = w.d.story;
  for (const id of ['w-fengyun-zhengyi', 'w-fengyun-tianmen']) assert.ok(S.lines.has(id), `${id} 已加入`);
  const zlines = [...S.lines.values()].filter((l) => l.zone === 'w-fengyun');
  assert.equal(zlines.length, 18, '原有 4 條 + 正邪 2 條 + 藍圖 4 條 + 古龍 3 條 + 風雲補遺 5 條');
  assert.deepEqual(S.lines.get('w-fengyun-zhengyi').requires, ['w-fengyun']);
  assert.deepEqual(S.lines.get('w-fengyun-tianmen').requires, ['w-fengyun-zhengyi']);

  const c = await newChar(w);
  const p = c.player;
  S.ensure(p);
  p.quests.main.step = 99;
  const npcIn = (id) => {
    const room = w.room(w.d.nav.spawnRoomOf(id)) || p.room();
    goto(w, p, room.id);
    let n = room.livings().find((l) => l.protoId === id);
    if (!n) { n = w.clone(id); n.moveTo(room); }
    return n;
  };
  // 未完成主線時，找無名打聽「正道」只會聽到鎖住的回答，不會接任務
  const wumingRoom = w.room(w.d.nav.spawnRoomOf('w-fengyun/wu-ming'));
  goto(w, p, wumingRoom.id);
  const wuming = wumingRoom.livings().find((l) => l.protoId === 'w-fengyun/wu-ming');
  S.onAsk(p, wuming, '正道');
  assert.ok(!p.quests.lines['w-fengyun-zhengyi'], '主線未完成不可接');
  assert.ok(!p.quests.lines['w-fengyun-tianmen'], '前一條未完成不可接');

  p.quests.linesDone.push('w-fengyun');
  for (const id of ['w-fengyun-zhengyi', 'w-fengyun-tianmen']) {
    const line = S.lines.get(id);
    const giver = npcIn(line.giver);
    const started = S.onAsk(p, giver, String(line.topic).split('|')[0]);
    assert.ok(started && p.quests.lines[id], `${id} 可開始`);
    for (let guard = 0; guard < 40 && p.quests.lines[id]; guard++) {
      const st = p.quests.lines[id];
      const g = line.steps[st.step].goal;
      if (g.type === 'ask') S.onAsk(p, npcIn(g.npc), String(g.topic).split('|')[0]);
      else if (g.type === 'kill') { const t = w.clone(g.target); t.moveTo(p.room()); w.d.combat.die(t, p); }
      else if (g.type === 'duel' || g.type === 'survive') w.d.story.onSparWin(p, { protoId: g.target });
      else if (g.type === 'enter') goto(w, p, g.room);
    }
    assert.ok(p.quests.linesDone.includes(id), `${id} 走完（卡在第 ${(p.quests.lines[id]?.step ?? 0) + 1} 步）`);
  }
  assert.ok(p.titles.includes('風雲正道'), '取得稱號 風雲正道');
  assert.ok(p.titles.includes('天門破邪'), '取得稱號 天門破邪');
  for (const item of ['w-fengyun/wuming-robe', 'w-fengyun/juexin-sword', 'w-fengyun/dishi-robe', 'common/comet-crystal']) {
    assert.ok(p.inv.some((o) => o.protoId === item), `取得獎勵 ${item}`);
  }
  assert.match(strip(await c.cmd('stories')), /風雲正道・無神之劫/);
  assert.match(strip(await c.cmd('stories')), /天門弈局・帝釋天/);
});

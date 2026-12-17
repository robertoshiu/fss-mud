// v68：陰陽師式神（shikigami／seal）與六扇門動態緝捕（track）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto, until } from './helpers.js';
import { Player } from '../core/entity.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

// 把測試角色拉到能壓制低階靈怪／大盜的戰力（ power 由有效武學等級換算）。
function boost(p, w, v = 500) {
  p.skills = {
    ...p.skills, force: v, unarmed: v, dodge: v, parry: v, blade: v, sword: v, literate: 100,
  };
  p.attrs = { ...p.attrs, con: 500, str: 500, dex: 500 };
  p.jing = p.maxJing;
  p.hp = p.maxHp;
  p.neili = p.maxNeili;
  return w.d.skills.power(p);
}

const roomOf = (w, protoId) => {
  const id = w.d.nav.spawnRoomOf(protoId);
  assert.ok(id, `${protoId} 應該有生怪房`);
  return id;
};

test('式神／緝捕指令與 runtime 物件就緒，初次使用領 3 張封靈符', async () => {
  const w = makeWorld();
  assert.ok(w.cmds.get('shikigami'));
  assert.ok(w.cmds.get('seal'));
  assert.ok(w.cmds.get('式神'));
  assert.ok(w.cmds.get('封符'));
  assert.ok(w.cmds.get('收服'));
  assert.ok(w.cmds.get('track'));
  assert.ok(w.cmds.get('追蹤'));
  assert.ok(w.cmds.get('海捕文書'));
  assert.ok(w.protos.has('common/seal-charm'), '封靈符 runtime 注入');
  assert.ok(w.protos.has('w-eastern/constable'), '六扇門總捕頭 runtime 注入');
  assert.ok(w.protos.has('w-eastern/track-bandit'), '大盜原型 runtime 注入');
  assert.ok(w.room('w-eastern/east-town').livings().some((l) => l.protoId === 'w-eastern/constable'));
  // 只檢查本系統注入物件的參照；其他同時進行的地圖擴充由各自測試把關。
  const ownProblems = w.validate().filter((x) => /seal-charm|constable|track-bandit|六扇門|大盜|封靈符/.test(x));
  assert.deepEqual(ownProblems, [], '式神／緝捕 runtime 物件參照乾淨');

  const c = await newChar(w, 'shikiview', '式神檢');
  const p = c.player;
  assert.equal(p.shikigami.length, 0);
  assert.equal(p.shikigamiActive, null);
  assert.equal(p.track, null);
  let out = await c.cmd('shikigami');
  assert.match(out, /式神槽（0\/3）/);
  assert.match(out, /封靈符：3 張/);
  assert.match(out, /3 張封靈符/);
  assert.equal(w.d.shikigami.charmCount(p), 3);
  out = await c.cmd('式神');
  assert.match(out, /式神槽（0\/3）/);
  assert.doesNotMatch(out, /見面禮/, '第二次查看不重複發符');
  assert.equal(w.d.shikigami.charmCount(p), 3);
  assert.equal(p.toJSON().shikigami.length, 0);
  assert.equal(p.toJSON().shikigamiStarter, true);
});

test('seal 收服低階靈怪：記錄欄位、扣除封靈符、存檔還原、拒絕 Boss／師父／商店／過強', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'shikiseal', '封印測');
  const p = c.player;
  boost(p, w);

  goto(w, p, roomOf(w, 'w-dream/tr-caramel-hedgehog'));
  let out = strip(await c.cmd('seal 焦糖刺蝟'));
  assert.match(out, /封印成功/);
  assert.equal(p.shikigami.length, 1);
  const e = p.shikigami[0];
  assert.equal(e.protoId, 'w-dream/tr-caramel-hedgehog');
  assert.equal(e.name, '焦糖刺蝟');
  assert.equal(e.level, 18);
  assert.equal(e.kind, 'attack');
  assert.equal(e.energy, 100);
  assert.equal(w.d.shikigami.charmCount(p), 2, '消耗一張封靈符');
  assert.ok(out.includes('剩餘封靈符 2 張'));

  // 存檔持久化：toJSON → fromJSON 仍保留式神槽。
  const data = p.toJSON();
  assert.equal(data.shikigami.length, 1);
  assert.equal(data.shikigami[0].protoId, 'w-dream/tr-caramel-hedgehog');
  assert.equal(data.shikigami[0].kind, 'attack');
  const restored = Player.fromJSON(w, data);
  assert.equal(restored.shikigami.length, 1);
  assert.equal(restored.shikigami[0].name, '焦糖刺蝟');
  assert.equal(restored.shikigami[0].energy, 100);
  assert.equal(restored.shikigamiStarter, true);

  // 已收服的靈怪已不在房裡，重複 seal 不會多一隻。
  out = strip(await c.cmd('seal 焦糖刺蝟'));
  assert.match(out, /已經在你的式神槽|沒有/);
  assert.equal(p.shikigami.length, 1);

  // Boss 不可收服。
  w.d.combat.stopAll(p);
  goto(w, p, roomOf(w, 'w-dream/nightmare-king'));
  out = strip(await c.cmd('seal 魔道老者'));
  assert.match(out, /首領|菁英|強大/);
  assert.equal(p.shikigami.length, 1);
  w.d.combat.stopAll(p);

  // 師父不可收服。
  goto(w, p, roomOf(w, 'w-dream/huangji-rank1'));
  out = strip(await c.cmd('seal 龍淵'));
  assert.match(out, /師父|商人|人物|不能/);
  assert.equal(p.shikigami.length, 1);
  w.d.combat.stopAll(p);

  // 商店 NPC 不可收服。
  goto(w, p, roomOf(w, 'w-dream/merchant'));
  out = strip(await c.cmd('seal 藥舖掌櫃'));
  assert.match(out, /師父|商人|人物|不能/);
  assert.equal(p.shikigami.length, 1);

  // 等級高於玩家不可收服。
  p.skills = { force: 5, unarmed: 5, dodge: 5, parry: 5, blade: 5, literate: 10 };
  p.attrs = { ...p.attrs, con: 20, str: 20, dex: 20 };
  goto(w, p, roomOf(w, 'w-dream/tr-blade-ridge-lizard'));
  out = strip(await c.cmd('seal 鐵脊劍蜥'));
  assert.match(out, /實力|壓不住/);
  assert.equal(p.shikigami.length, 1);
});

test('式神槽上限 3 隻、放生與依名稱／編號操作', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'shikislot', '槽位測');
  const p = c.player;
  boost(p, w);
  const targets = [
    ['w-dream/tr-caramel-hedgehog', '焦糖刺蝟'],
    ['w-dream/tr-frosting-bees', '糖霜蜂群'],
    ['w-dream/tr-gingerbread-puppet', '薑餅傀儡'],
  ];
  for (const [id, name] of targets) {
    goto(w, p, roomOf(w, id));
    const out = strip(await c.cmd(`seal ${name}`));
    assert.match(out, /封印成功/);
  }
  assert.equal(p.shikigami.length, 3);
  assert.deepEqual(p.shikigami.map((x) => x.kind).sort(), ['attack', 'guard', 'heal']);

  // 第 4 隻被槽位上限擋下。
  goto(w, p, roomOf(w, 'w-dream/tr-clockwork-hound'));
  let out = strip(await c.cmd('seal 發條鐵犬'));
  assert.match(out, /式神槽已滿/);
  assert.equal(p.shikigami.length, 3);
  assert.equal(w.d.shikigami.charmCount(p), 0);

  // 放生第二隻，便可再收服。
  out = strip(await c.cmd('shikigami release 糖霜蜂群'));
  assert.match(out, /解除.*契約|放生|回歸/);
  assert.equal(p.shikigami.length, 2);
  assert.ok(!p.shikigami.some((x) => x.name === '糖霜蜂群'));
  out = strip(await c.cmd('shikigami release 1'));
  assert.match(out, /解除.*契約|放生|回歸/);
  assert.equal(p.shikigami.length, 1);

  // 沒有封靈符時可用內力代替：封靈符 0，內力足夠仍可收服。
  assert.equal(w.d.shikigami.charmCount(p), 0);
  p.neili = p.maxNeili = 400;
  const neiliBefore = p.neili;
  out = strip(await c.cmd('seal 發條鐵犬'));
  assert.match(out, /封印成功/);
  assert.ok(p.neili < neiliBefore, '無符時消耗內力畫符');
  assert.equal(p.shikigami.length, 2);
  // 也可用星團幣代替。
  p.neili = 0;
  p.gold = 500;
  goto(w, p, roomOf(w, 'w-dream/tr-belfry-bat'));
  out = strip(await c.cmd('seal 銅翼鐘蝠'));
  assert.match(out, /封印成功/);
  assert.ok(p.gold < 500, '無符無內力時消耗星團幣');
  assert.equal(p.shikigami.length, 3);
});

test('召喚／收回／切換冷卻／機甲限制／放生', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'shikisummon', '召喚測');
  const p = c.player;
  boost(p, w);
  goto(w, p, roomOf(w, 'w-dream/tr-caramel-hedgehog'));
  await c.cmd('seal 焦糖刺蝟');

  let out = strip(await c.cmd('shikigami summon 焦糖刺蝟'));
  assert.match(out, /已上場/);
  assert.equal(p.shikigamiActive, 0);
  assert.ok(p.shikigami[0].energy < 100);
  const f = p.followers.find((x) => x.isShikigami);
  assert.ok(f, '式神成為玩家 follower');
  assert.equal(f.owner, p);
  assert.equal(f.shikigamiKind, 'attack');
  assert.equal(f.room(), p.room());
  assert.ok(p.shikigamiCooldown > w.pulses);
  // 傳送／goto 時式神立即跟上。
  goto(w, p, 'w-dream/train-23');
  assert.equal(f.room().id, 'w-dream/train-23', 'goto 後式神同步在同房');

  // 已在場時不可重複召喚。
  out = strip(await c.cmd('shikigami summon'));
  assert.match(out, /已有式神在場/);
  // 可查看上場中。
  out = strip(await c.cmd('shikigami'));
  assert.match(out, /上場中/);

  // 收回 → 冷卻中不可立刻再召。
  out = strip(await c.cmd('shikigami recall'));
  assert.match(out, /收回/);
  assert.equal(p.shikigamiActive, null);
  assert.equal(p.followers.some((x) => x.isShikigami), false);
  assert.ok(p.shikigamiCooldown > w.pulses);
  out = strip(await c.cmd('shikigami summon 1'));
  assert.match(out, /休養|秒/);
  assert.equal(p.shikigamiActive, null);

  // 冷卻過後可再召；登入機甲不能召喚。
  w.pulses += 400;
  p.mech = { name: '測試機甲', hp: 100, maxHp: 100 };
  out = strip(await c.cmd('shikigami summon 1'));
  assert.match(out, /機甲戰中無法召喚/);
  assert.equal(p.shikigamiActive, null);
  p.mech = null;
  out = strip(await c.cmd('shikigami summon 1'));
  assert.match(out, /已上場/);
  assert.equal(p.shikigamiActive, 0);

  // 收回後放生。
  p.mech = { name: '測試機甲', hp: 100, maxHp: 100 };
  await c.cmd('shikigami recall');
  p.mech = null;
  out = strip(await c.cmd('shikigami release 焦糖刺蝟'));
  assert.match(out, /解除.*契約|回歸/);
  assert.equal(p.shikigami.length, 0);
  out = strip(await c.cmd('shikigami'));
  assert.match(out, /式神槽（0\/3）/);
});

test('夢境購買封靈符（星團幣）與非夢境地點限制', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'shikibuy', '買符測');
  const p = c.player;
  p.gold = 1000;
  // 非 w-dream 不能買。
  goto(w, p, 'w-eastern/east-town');
  let out = strip(await c.cmd('shikigami buy 1'));
  assert.match(out, /w-dream|晴明|張天師/);
  // 第一次使用式神系統會領到初始 3 張，即使在夢境外誤觸購買也不會重複發。
  assert.equal(w.d.shikigami.charmCount(p), 3);
  // w-dream 晴明居所可買，200 星團幣／張。
  goto(w, p, 'w-dream/rift-edge');
  out = strip(await c.cmd('shikigami buy 2'));
  assert.match(out, /買了 2 張封靈符/);
  assert.equal(p.gold, 600);
  assert.equal(w.d.shikigami.charmCount(p), 5);
  // 第一次查看時才領初始 3 張，加上購買共 5 張。
  out = strip(await c.cmd('shikigami'));
  assert.match(out, /封靈符：5 張/);
  // 星團幣不足。
  p.gold = 50;
  out = strip(await c.cmd('shikigami buy 1'));
  assert.match(out, /星團幣不足/);
  assert.equal(w.d.shikigami.charmCount(p), 5);
});

test('戰鬥整合：式神參戰、護盾減傷、治療回血與式神最後一擊算回主人', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'shikifight', '戰鬥測');
  const p = c.player;
  boost(p, w);
  goto(w, p, roomOf(w, 'w-dream/tr-caramel-hedgehog'));
  await c.cmd('seal 焦糖刺蝟');
  await c.cmd('shikigami summon 焦糖刺蝟');
  const f = p.followers.find((x) => x.isShikigami);
  assert.ok(f);

  // 用一個高血量、低攻擊的假想目標觀察式神是否加入戰鬥。
  const target = w.clone('w-dream/tr-frosting-bees');
  target.fixedHp = 5000;
  target.hp = 5000;
  target.dmgBonus = 1;
  target.name = '沙包蜂群';
  target.moveTo(p.room());
  w.d.combat.startFight(p, target, 'kill');
  assert.ok(f.targets.includes(target), 'startFight 時式神加入主人同一目標');
  for (let i = 0; i < 8; i++) w.pulse();
  assert.ok(target.hp < 5000 || target.dead, '式神與主人持續輸出');
  assert.equal(p.followers.some((x) => x.isShikigami), true);
  w.d.combat.stopAll(p);
  w.d.combat.stopAll(f);

  // 式神最後一擊要算回主人的經驗與擊殺（不搶玩家獎勵）。
  const t2 = w.clone('w-dream/tr-frosting-bees');
  t2.fixedHp = 10;
  t2.hp = 10;
  t2.moveTo(p.room());
  const expBefore = p.exp;
  w.d.combat.die(t2, f);
  assert.equal(t2.dead, true);
  assert.ok(p.exp > expBefore, '式神擊殺仍給主人經驗');
  w.d.combat.stopAll(f);

  // 護盾：召喚護盾式神，受到的 100 點傷害降為 75。
  const w2 = makeWorld();
  const c2 = await newChar(w2, 'shikiguard', '護盾測');
  const p2 = c2.player;
  boost(p2, w2);
  goto(w2, p2, roomOf(w2, 'w-dream/tr-gingerbread-puppet'));
  await c2.cmd('seal 薑餅傀儡');
  await c2.cmd('shikigami summon 薑餅傀儡');
  assert.equal(p2.shikigami[0].kind, 'guard');
  const hpBefore = p2.hp;
  w2.d.combat.receiveDamage(p2, 100, null, {});
  assert.equal(hpBefore - p2.hp, 75, '護盾減傷 25%');
  assert.ok(p2.shikigami[0].energy < 90, '護盾承傷消耗靈力');
  await c2.cmd('shikigami recall');

  // 治療：每回合回復氣血並消耗靈力。
  const w3 = makeWorld();
  const c3 = await newChar(w3, 'shikiheal', '治療測');
  const p3 = c3.player;
  boost(p3, w3);
  goto(w3, p3, roomOf(w3, 'w-dream/tr-frosting-bees'));
  await c3.cmd('seal 糖霜蜂群');
  await c3.cmd('shikigami summon 糖霜蜂群');
  assert.equal(p3.shikigami[0].kind, 'heal');
  const dummy = w3.clone('w-dream/tr-gingerbread-puppet');
  dummy.moveTo(p3.room());
  p3.targets = [dummy];
  dummy.targets = [p3];
  p3.hp = Math.round(p3.maxHp * 0.5);
  const beforeHeal = p3.hp;
  const energyBefore = p3.shikigami[0].energy;
  w3.d.shikigami.tickPlayer(p3);
  assert.ok(p3.hp > beforeHeal, '治療式神回血');
  assert.ok(p3.shikigami[0].energy < energyBefore, '治療消耗靈力');
  p3.targets = [];
  dummy.targets = [];
});

test('式神被擊倒不會永久死亡：回式神槽養傷，冷卻後可再召喚', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'shikidown', '重傷測');
  const p = c.player;
  boost(p, w);
  goto(w, p, roomOf(w, 'w-dream/tr-caramel-hedgehog'));
  await c.cmd('seal 焦糖刺蝟');
  await c.cmd('shikigami summon 焦糖刺蝟');
  const f = p.followers.find((x) => x.isShikigami);
  const energyBefore = p.shikigami[0].energy;
  w.d.combat.die(f, null);
  assert.equal(f.dead, true);
  assert.equal(p.followers.some((x) => x.isShikigami), false);
  assert.equal(p.shikigamiActive, null);
  assert.equal(p.shikigami.length, 1, '式神槽仍保留');
  assert.equal(p.shikigami[0].energy, Math.max(0, energyBefore - 20));
  assert.ok(p.shikigamiCooldown > w.pulses);
  assert.equal(p.room().inv.some((o) => o.type === 'corpse' && o.name?.includes?.(f.name)), false, '不會留下式神屍體');
  let out = strip(await c.cmd('shikigami summon 1'));
  assert.match(out, /休養|秒/);
  w.pulses += 400;
  out = strip(await c.cmd('shikigami summon 1'));
  assert.match(out, /已上場/);
  assert.equal(p.shikigamiActive, 0);
});

test('六扇門緝捕完整流程：接文書→走三線索→大盜現身→擊敗→回報領賞→冷卻', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'tracklife', '緝捕測');
  const p = c.player;
  boost(p, w);
  goto(w, p, 'w-eastern/east-town');

  let out = strip(await c.cmd('track'));
  assert.match(out, /六扇門海捕文書/);
  assert.match(out, /【線索 1\/3】/);
  assert.ok(p.track);
  assert.equal(p.track.stage, 'clue');
  assert.equal(p.track.clues.length, 3);
  assert.equal(new Set(p.track.clues).size, 3);
  assert.ok(w.room(p.track.targetRoom));
  assert.ok(p.track.level >= 12);
  assert.ok(p.track.banditName.includes('江洋大盜'));
  assert.ok(p.track.id.includes('tracklife'));
  const q = w.d.ui.quest(p);
  const wantedEntry = q.entries.find((e) => e.kind === 'wanted');
  assert.ok(wantedEntry, 'quest 日誌追加海捕文書條目');
  assert.match(wantedEntry.desc.join(''), /江洋大盜|線索/);
  assert.equal(q.canTravel, true);
  assert.equal(w.d.nav.questRoom(p), p.track.clues[0], 'travel quest 指向目前線索房');

  // 查看狀態含線索與方向，不推進。
  out = strip(await c.cmd('track status'));
  assert.match(out, /線索 1\/3/);
  assert.match(out, /足跡往/);
  assert.equal(p.track.current, 0);

  // 依序走訪三個線索房；走訪第一個線索前，其他線索房不算數。
  goto(w, p, p.track.clues[1]);
  assert.equal(p.track.current, 0, '不能跳關');
  goto(w, p, p.track.clues[0]);
  assert.equal(p.track.current, 1);
  goto(w, p, p.track.clues[1]);
  assert.equal(p.track.current, 2);
  goto(w, p, p.track.clues[2]);
  assert.equal(p.track.stage, 'hunt');
  assert.equal(p.track.current, 3);

  // 大盜已在指定房現身。
  const bandit = w.d.track.banditOf(p);
  assert.ok(bandit, '線索齊全後大盜現身');
  assert.equal(bandit.isTrackBandit, true);
  assert.equal(bandit.room().id, p.track.targetRoom);
  assert.equal(bandit.level, p.track.level);
  assert.equal(bandit.name, p.track.banditName);

  // 進入目標房，擊敗大盜。
  goto(w, p, p.track.targetRoom);
  bandit.hp = 1;
  const expBefore = p.exp;
  const goldBefore = p.gold;
  const fameBefore = p.fame;
  out = strip(await c.cmd('kill 大盜'));
  assert.match(out, /喝道|納命|戰鬥/);
  const died = until(w, () => bandit.dead, 60);
  assert.equal(died, true, '大盜被擊敗');
  assert.equal(p.track.stage, 'return');
  assert.equal(p.track.banditDead, true);

  // 未回六扇門不能領賞。
  out = strip(await c.cmd('track report'));
  assert.match(out, /喬陰縣街|六扇門|回/);
  assert.ok(p.track);
  assert.equal(p.trackDone, 0);

  // 回喬陰縣街回報。
  goto(w, p, 'w-eastern/east-town');
  out = strip(await c.cmd('track report'));
  assert.match(out, /結案/);
  assert.match(out, /賞金/);
  assert.equal(p.track, null);
  assert.equal(p.trackDone, 1);
  assert.ok(p.gold > goldBefore);
  assert.ok(p.exp > expBefore);
  assert.ok(p.fame > fameBefore);
  assert.ok(p.trackCooldown > w.pulses, '完成後進入冷卻');

  // 冷卻中不可重複刷。
  out = strip(await c.cmd('track accept'));
  assert.match(out, /整理|冷卻|冷卻|秒/);
  assert.equal(p.track, null);
  goto(w, p, 'w-eastern/east-town');
  out = strip(await c.cmd('track'));
  assert.match(out, /整理|秒/);
  assert.equal(p.track, null);

  // 冷卻結束可接新案。
  w.pulses += w.d.track.TRACK_COOLDOWN + 10;
  out = strip(await c.cmd('track accept'));
  assert.match(out, /六扇門海捕文書/);
  assert.ok(p.track);
  assert.equal(p.track.stage, 'clue');
  assert.notEqual(p.track.id, '');
});

test('緝捕可逮捕（track capture）、可放棄；不同玩家狀態互不污染且會存檔', async () => {
  const w = makeWorld();
  const ca = await newChar(w, 'trackone', '甲捕');
  const cb = await newChar(w, 'tracktwo', '乙捕');
  const a = ca.player;
  const b = cb.player;
  boost(a, w);
  boost(b, w);
  goto(w, a, 'w-eastern/east-town');
  goto(w, b, 'w-eastern/east-town');
  await ca.cmd('track');
  await cb.cmd('track');
  assert.ok(a.track && b.track);
  assert.notEqual(a.track.id, b.track.id, '每人各自的海捕文書');
  const aClues = [...a.track.clues];
  const bClues = [...b.track.clues];

  // 存檔持久化 track。
  const bData = b.toJSON();
  assert.equal(bData.track.id, b.track.id);
  assert.deepEqual(bData.track.clues, bClues);
  const bRestored = Player.fromJSON(w, bData);
  assert.equal(bRestored.track.id, b.track.id);
  assert.equal(bRestored.track.clues.length, 3);

  // 甲走完線索，但乙的進度不受影響。
  for (const id of aClues) goto(w, a, id);
  assert.equal(a.track.stage, 'hunt');
  assert.equal(b.track.stage, 'clue');
  assert.equal(b.track.current, 0);
  assert.deepEqual(b.track.clues, bClues);

  // 甲到目標房用 capture 逮捕。
  goto(w, a, a.track.targetRoom);
  const bandit = w.d.track.banditOf(a);
  assert.ok(bandit);
  let out = strip(await ca.cmd('track capture'));
  assert.match(out, /逮捕成功/);
  assert.equal(a.track.stage, 'return');
  assert.equal(a.track.banditDead, true);
  assert.equal(bandit.dead, true);
  assert.equal(w.d.track.banditOf(a), null);
  assert.equal(b.track.stage, 'clue', '乙仍未被影響');

  // 甲回六扇門，track 無參數會直接回報；獎勵只給甲。
  goto(w, a, 'w-eastern/east-town');
  const aGold = a.gold;
  const bGold = b.gold;
  out = strip(await ca.cmd('track'));
  assert.match(out, /結案/);
  assert.equal(a.track, null);
  assert.ok(a.gold > aGold);
  assert.equal(b.gold, bGold);
  assert.equal(a.trackDone, 1);
  assert.equal(b.trackDone, 0);

  // 乙放棄緝捕：清空狀態並進入冷卻，不可立刻再接。
  const oldId = b.track.id;
  out = strip(await cb.cmd('track abandon'));
  assert.match(out, /放棄/);
  assert.equal(b.track, null);
  assert.ok(b.trackCooldown > w.pulses);
  out = strip(await cb.cmd('track accept'));
  assert.match(out, /冷卻|秒/);
  assert.equal(b.track, null);
  w.pulses += w.d.track.ABANDON_CD + 10;
  out = strip(await cb.cmd('track accept'));
  assert.match(out, /六扇門海捕文書/);
  assert.ok(b.track);
  assert.notEqual(b.track.id, oldId);
  assert.equal(b.track.stage, 'clue');
});

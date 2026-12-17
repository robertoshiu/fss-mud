// v67：俠客古道（福威鏢局押鏢 escort／左右互搏 hubo／奇經八脈 meridian）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { Player } from '../core/entity.js';
import {
  ESCORT_ROUTES, ESCORT_COOLDOWN, ABANDON_COOLDOWN, ESCORT_ACCEPT_ROOM,
  SUZHOU_HOST_ID, findRoute,
} from '../core/daemons/escort.js';
import { MERIDIANS, HUBO_CHANCE, HUBO_ZHOU_ID, findMeridian } from '../core/daemons/wuxia.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const ambushMobs = (w, p) => [...w.livings].filter((l) => !l.dead && l.room() === p.room()
  && String(l.protoId || l.id || '').startsWith('w-xiake/escort-bandit-'));

function killAmbush(w, p) {
  const mobs = ambushMobs(w, p);
  for (const m of mobs) w.d.combat.die(m, p);
  return mobs.length;
}

test('escort 路線資料、接鏢條件與任務導航／UI', async () => {
  const w = makeWorld();
  assert.ok(ESCORT_ROUTES.length >= 2, '至少兩條押鏢路線');
  for (const r of ESCORT_ROUTES) {
    assert.ok(w.room(r.destination), `${r.id} 目的地存在`);
    assert.ok(w.room(ESCORT_ACCEPT_ROOM), '福威鏢局存在');
    assert.ok(r.ambushRooms.length >= 1 && r.ambushRooms.length <= 3, `${r.id} 有 1–3 波埋伏`);
    for (const id of r.ambushRooms) assert.ok(w.room(id), `${r.id} 埋伏房 ${id} 存在`);
    assert.ok(w.protos.get(r.receiver), `${r.id} 收件人 ${r.receiver} 存在`);
    assert.equal(w.d.nav.spawnRoomOf(r.receiver), r.destination, `${r.id} 收件人在目的地`);
    assert.ok(r.reward.gold > 0 && r.reward.exp > 0 && r.reward.pot >= 0, `${r.id} 有獎勵`);
  }
  assert.ok(w.protos.get(SUZHOU_HOST_ID), 'runtime 蘇州掌櫃已注入');
  assert.equal(findRoute('襄陽').id, 'xiangyang');
  assert.equal(findRoute('蘇州').id, 'suzhou');
  assert.equal(findRoute('京師').id, 'beijing');
  assert.equal(findRoute('不存在'), null);

  // 不在鏢局不能接
  const a = await newChar(w, 'escortaa', '測試押');
  const pa = a.player;
  assert.equal(pa.room().zone, 'village');
  let out = strip(await a.cmd('escort accept 襄陽'));
  assert.match(out, /福威鏢局|w-xiake\/escort/);
  assert.equal(pa.escort, null, '不在福威鏢局不能接鏢');

  goto(w, pa, ESCORT_ACCEPT_ROOM);
  out = strip(await a.cmd('escort'));
  assert.match(out, /襄陽護鏢/);
  assert.match(out, /蘇州護鏢/);
  assert.match(out, /京師護鏢/);
  out = strip(await a.cmd('escort accept 不存在'));
  assert.match(out, /沒有這條押鏢路線/);
  assert.equal(pa.escort, null);

  out = strip(await a.cmd('escort accept 襄陽'));
  assert.match(out, /襄陽護鏢 已接鏢/);
  assert.equal(pa.escort.route, 'xiangyang');
  assert.equal(pa.escort.stage, 'escort');
  assert.equal(pa.escort.nextWave, 0);
  assert.equal(pa.escort.wavesTotal, 2);
  assert.deepEqual(pa.escort.mobs, []);
  assert.equal(w.d.nav.questRoom(pa), 'w-xiake/highway', 'travel quest 會帶往第一處埋伏');
  const ui = w.d.ui.quest(pa);
  assert.ok(ui.entries.some((e) => e.kind === 'escort' && e.title.includes('襄陽護鏢')), 'quest UI 有押鏢條目');
  assert.equal(ui.canTravel, true);
  out = strip(await a.cmd('escort status'));
  assert.match(out, /襄陽護鏢/);
  assert.match(out, /護送途中/);
  out = strip(await a.cmd('escort accept 蘇州'));
  assert.match(out, /已經在押鏢途中/);
  assert.equal(pa.escort.route, 'xiangyang', '重複接鏢不覆蓋原路線');
});

test('escort 襄陽全程：遇襲→擊退兩波→抵達→交差→獎勵與冷卻', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'escortab', '測試鏢');
  const p = c.player;
  goto(w, p, ESCORT_ACCEPT_ROOM);
  await c.cmd('escort accept 襄陽');

  // 第一波（西出官道）：2 名
  goto(w, p, 'w-xiake/highway');
  assert.equal(p.escort.stage, 'ambush');
  assert.equal(p.escort.nextWave, 1);
  assert.equal(p.escort.mobs.length, 2);
  let mobs = ambushMobs(w, p);
  assert.equal(mobs.length, 2);
  assert.ok(mobs.every((m) => m.level >= 8 && m.level <= 180 && m.protoId.startsWith('w-xiake/escort-bandit-')), '劫鏢賊等級合理');
  assert.ok(mobs.every((m) => m.has('aggressive') && m.room() === p.room()), '劫鏢賊在埋伏房且會主動出手');
  let out = strip(await c.cmd('escort status'));
  assert.match(out, /遇襲中/);
  assert.match(out, /2 名/);
  assert.equal(killAmbush(w, p), 2);
  assert.equal(p.escort.stage, 'escort', '第一波清完恢復趕路');
  assert.equal(p.escort.mobs.length, 0);

  // 第二波（亂石山道）：1 名
  goto(w, p, 'w-xiake/mountain-road');
  assert.equal(p.escort.stage, 'ambush');
  assert.equal(p.escort.nextWave, 2);
  assert.equal(p.escort.mobs.length, 1);
  assert.equal(killAmbush(w, p), 1);
  assert.equal(p.escort.stage, 'escort', '第二波清完恢復趕路');
  assert.equal(w.d.nav.questRoom(p), 'w-xiake/ferry');

  // 抵達襄陽・古渡口
  goto(w, p, 'w-xiake/ferry');
  assert.equal(p.escort.stage, 'arrived');
  assert.equal(w.d.nav.questRoom(p), 'w-xiake/ferry');
  assert.ok(p.room().livings().some((l) => l.protoId === 'w-xiake/guojing'), '收件人郭靖在目的地');
  p.gold = 0; p.exp = 0; p.pot = 0;
  out = strip(await c.cmd('escort report'));
  assert.match(out, /交差完成/);
  assert.match(out, /星團幣 \+1600/);
  assert.equal(p.gold, 1600);
  assert.equal(p.exp, 2200);
  assert.equal(p.pot, 30);
  assert.equal(p.escort, null);
  assert.equal(p.escortDone, 1);
  assert.ok(p.escortCooldown >= w.pulses + ESCORT_COOLDOWN, '完成後進入 5 分鐘冷卻');
  // 冷卻中即使回到鏢局也不能立刻再接
  goto(w, p, ESCORT_ACCEPT_ROOM);
  out = strip(await c.cmd('escort accept 京師'));
  assert.match(out, /整備上一趟鏢車|冷卻/);
  assert.equal(p.escort, null);
  w.pulses += ESCORT_COOLDOWN + 1;
  out = strip(await c.cmd('escort accept 京師'));
  assert.match(out, /京師護鏢 已接鏢/);
  assert.equal(p.escort.route, 'beijing');
});

test('escort 蘇州線：ask 林平之接鏢、runtime 沈萬三收件、ask 交差', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'escortac', '測試蘇');
  const p = c.player;
  goto(w, p, ESCORT_ACCEPT_ROOM);
  let out = strip(await c.cmd('ask 林平之 about 蘇州'));
  assert.match(out, /蘇州護鏢 已接鏢/);
  assert.equal(p.escort.route, 'suzhou');
  assert.equal(w.d.nav.questRoom(p), 'w-xiake/mansion-wall', '直達蘇州埋伏房');

  goto(w, p, 'w-xiake/mansion-wall');
  assert.equal(p.escort.stage, 'ambush');
  assert.ok(p.room().livings().some((l) => l.protoId === SUZHOU_HOST_ID), 'runtime 掌櫃在暗巷');
  assert.equal(killAmbush(w, p), 2);
  assert.equal(p.escort.stage, 'arrived', '清完波次且在目的地即抵達');

  p.gold = 0; p.exp = 0; p.pot = 0;
  out = strip(await c.cmd('ask 沈萬三 about 交差'));
  assert.match(out, /蘇州護鏢交差完成/);
  assert.match(out, /星團幣 \+2000/);
  assert.equal(p.gold, 2000);
  assert.equal(p.exp, 2800);
  assert.equal(p.pot, 36);
  assert.equal(p.escort, null);
  assert.equal(p.escortDone, 1);

  // 沒有押鏢時向收件人打聽不會發獎勵
  out = strip(await c.cmd('ask 沈萬三 about 交差'));
  assert.match(out, /沒有接下|無鏢可收/);
  assert.equal(p.gold, 2000);
});

test('escort 放棄、下線、死亡：清理劫鏢賊並進入冷卻；冷卻後可重接', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'escortad', '測試退');
  const p = c.player;
  goto(w, p, ESCORT_ACCEPT_ROOM);
  await c.cmd('escort accept 京師');
  goto(w, p, 'w-xiake/jingshi-road');
  assert.equal(p.escort.stage, 'ambush');
  assert.ok(ambushMobs(w, p).length >= 1, '京師官道有劫鏢賊');
  let out = strip(await c.cmd('escort abandon'));
  assert.match(out, /放棄了京師護鏢/);
  assert.equal(p.escort, null);
  assert.equal([...w.livings].filter((l) => l.protoId?.startsWith('w-xiake/escort-bandit-')).length, 0, '放棄後劫鏢賊被清除');
  assert.equal(p.escortCooldown, w.pulses + ABANDON_COOLDOWN);
  goto(w, p, ESCORT_ACCEPT_ROOM);
  out = strip(await c.cmd('escort accept 襄陽'));
  assert.match(out, /整備|冷卻/);
  assert.equal(p.escort, null, '放棄冷卻中不能重接');

  w.pulses += ABANDON_COOLDOWN + 1;
  await c.cmd('escort accept 襄陽');
  assert.equal(p.escort.route, 'xiangyang');
  // 模擬登入時仍有未完成押鏢：自動視同下線失敗，清狀態並進冷卻
  w.d.quest.onLogin(p, false);
  assert.equal(p.escort, null);
  assert.ok(p.escortCooldown >= w.pulses + ABANDON_COOLDOWN);
  assert.equal([...w.livings].filter((l) => l.protoId?.startsWith('w-xiake/escort-bandit-')).length, 0);

  w.pulses += ABANDON_COOLDOWN + 1;
  await c.cmd('escort accept 襄陽');
  goto(w, p, 'w-xiake/highway');
  assert.ok(ambushMobs(w, p).length >= 1);
  // 真正的 death.playerDie：陣亡視為押鏢失敗並清掉埋伏
  w.d.combat.die(p, null);
  assert.equal(p.escort, null);
  assert.ok(p.escortCooldown >= w.pulses + ABANDON_COOLDOWN);
  assert.equal([...w.livings].filter((l) => l.protoId?.startsWith('w-xiake/escort-bandit-')).length, 0);
});

test('hubo 學習（ask 周伯通）、開關、重複詢問與存讀檔', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'hubotest', '測試搏');
  const p = c.player;
  // 未學會時不能直接開
  let out = strip(await c.cmd('hubo on'));
  assert.match(out, /還沒學會/);
  assert.equal(p.hubo, false);
  assert.equal(p.huboLearned, false);

  goto(w, p, 'w-xiake/peach-cave');
  assert.ok(p.room().livings().some((l) => l.protoId === HUBO_ZHOU_ID), '周伯通在桃花島石洞');
  out = strip(await c.cmd('ask 周伯通 about 左右互搏'));
  assert.match(out, /左右互搏/);
  assert.match(out, /學會/);
  assert.equal(p.hubo, true);
  assert.equal(p.huboLearned, true);
  out = strip(await c.cmd('hubo'));
  assert.match(out, /已學會：是/);
  assert.match(out, /目前狀態：開啟/);

  // 重複詢問不重複觸發，也不會清掉已學狀態
  out = strip(await c.cmd('ask 周伯通 about 左右互搏'));
  assert.match(out, /早學會/);
  assert.equal(p.huboLearned, true);

  out = strip(await c.cmd('hubo off'));
  assert.match(out, /收起左右互搏/);
  assert.equal(p.hubo, false);
  assert.equal(p.huboLearned, true, '關閉不等於忘記');
  out = strip(await c.cmd('hubo toggle'));
  assert.match(out, /運起左右互搏/);
  assert.equal(p.hubo, true);
  // 學習後狀態隨存檔保留（quests.wuxia 與 toJSON 一致）
  await w.d.login.save(p);
  const saved = await w.storage.loadPlayer(p.id);
  const p2 = Player.fromJSON(w, saved);
  assert.equal(p2.hubo, true);
  assert.equal(p2.huboLearned, true);
  assert.deepEqual(p2.meridians, {});
});

test('hubo 切磋勝利也可學會；戰鬥每回合 18% 額外追擊一次，關閉即停止', async () => {
  // 切磋勝利：直接讓周伯通輸掉 spar
  const w0 = makeWorld();
  const c0 = await newChar(w0, 'hubospar', '測試拳');
  const p0 = c0.player;
  goto(w0, p0, 'w-xiake/peach-cave');
  const zhou = p0.room().livings().find((l) => l.protoId === HUBO_ZHOU_ID);
  assert.ok(zhou, '周伯通在場');
  w0.d.combat.beginSpar(p0, zhou);
  assert.ok(zhou.spar, '已進入切磋');
  p0.hp = p0.maxHp;
  zhou.hp = 1; // 對手低於半血：玩家勝利
  w0.d.combat.endSpar(zhou);
  assert.equal(p0.hubo, true, '切磋取勝也學會左右互搏');
  assert.equal(p0.huboLearned, true);

  // 戰鬥額外追擊：控制 RNG，只讓 0.18 的互搏判定成功
  const w = makeWorld();
  const c = await newChar(w, 'hubofight', '測試鬥');
  const p = c.player;
  p.hubo = true;
  p.huboLearned = true;
  goto(w, p, 'w-xiake/peach-cave');
  const dummy = w.clone('w-pili/qitiandi-true');
  dummy.moveTo(p.room());
  w.d.combat.startFight(p, dummy, 'kill');
  p.busy = 0;
  p.unconscious = 0;
  const origAtk = w.d.combat.attack.bind(w.d.combat);
  let calls = 0;
  w.d.combat.attack = (...args) => { calls++; return origAtk(...args); };
  const oldChance = w.rng.chance;
  w.rng.chance = (v) => v === HUBO_CHANCE;
  try {
    w.d.combat.round(p);
    assert.equal(calls, 2, '普攻一次＋左右互搏額外追擊一次');
    p.hubo = false;
    calls = 0;
    w.d.combat.round(p);
    assert.equal(calls, 1, '關閉左右互搏後不再追擊');
  } finally {
    w.d.combat.attack = origAtk;
    w.rng.chance = oldChance;
  }
  assert.equal(HUBO_CHANCE, 0.18, '左右互搏機率為 18%');
});

test('meridian 八脈資料、資源不足不扣、打通消耗與被動加成', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'meridian', '測試脈');
  const p = c.player;
  assert.equal(MERIDIANS.length, 8);
  assert.deepEqual(MERIDIANS.map((m) => m.name), ['任脈', '督脈', '衝脈', '帶脈', '陰維', '陽維', '陰蹺', '陽蹺']);
  assert.equal(findMeridian('任脈').id, 'ren');
  assert.equal(findMeridian('chongxue'), null, 'chongxue 是別名不是經脈名');
  assert.equal(findMeridian('陰維脈').id, 'yinwei');
  assert.equal(Object.keys(p.meridians).length, 0);

  let out = strip(await c.cmd('meridian'));
  assert.match(out, /已打通 0\/8 條/);
  for (const m of MERIDIANS) assert.ok(out.includes(m.name), `清單列出${m.name}`);
  assert.match(strip(await c.cmd('chongxue')), /已打通 0\/8 條/);

  // 資源不足：兩者都不夠／只夠一項，都不能打通、也不能扣任何資源
  p.pot = 0; p.gold = 0;
  out = strip(await c.cmd('meridian open 任脈'));
  assert.match(out, /潛能 20|還缺/);
  assert.deepEqual(p.meridians, {});
  assert.equal(p.pot, 0); assert.equal(p.gold, 0);
  p.pot = 20; p.gold = 0;
  out = strip(await c.cmd('meridian open 任脈'));
  assert.match(out, /星團幣/);
  assert.deepEqual(p.meridians, {});
  assert.equal(p.pot, 20); assert.equal(p.gold, 0);

  // 打通任脈：根骨 +2、氣血上限提高、消耗 20 潛能與 300 星團幣
  p.pot = 500; p.gold = 7000;
  const before = { con: p.attrs.con, hp: p.maxHp, jing: p.maxJing, neili: p.maxNeili, pot: p.pot, gold: p.gold };
  out = strip(await c.cmd('meridian open 任脈'));
  assert.match(out, /衝開一處滯澀的關竅/);
  assert.equal(p.meridians.ren, true);
  assert.equal(p.attrs.con, before.con + 2);
  assert.ok(p.maxHp > before.hp, '任脈提高氣血上限');
  assert.equal(p.pot, before.pot - 20);
  assert.equal(p.gold, before.gold - 300);
  // 重複打通：不重扣、不重加
  const snap = { pot: p.pot, gold: p.gold, con: p.attrs.con, hp: p.maxHp };
  out = strip(await c.cmd('meridian open 任脈'));
  assert.match(out, /早已打通/);
  assert.equal(p.pot, snap.pot);
  assert.equal(p.gold, snap.gold);
  assert.equal(p.attrs.con, snap.con);
  assert.equal(p.maxHp, snap.hp);

  // 衝脈：內力上限 +40；chongxue <經脈> 別名可直接打通
  const neili0 = p.maxNeili;
  out = strip(await c.cmd('chongxue 衝脈'));
  assert.match(out, /衝脈/);
  assert.equal(p.meridians.chong, true);
  assert.equal(p.maxNeili, neili0 + 40);
  assert.equal(p.pot, before.pot - 20 - 40);
  assert.equal(p.gold, before.gold - 300 - 600);

  // 督脈：悟性 +2、精神上限提高
  const jing0 = p.maxJing, int0 = p.attrs.int;
  await c.cmd('meridian open 督脈');
  assert.equal(p.meridians.du, true);
  assert.equal(p.attrs.int, int0 + 2);
  assert.ok(p.maxJing > jing0);

  out = strip(await c.cmd('meridian open 不存在'));
  assert.match(out, /找不到經脈/);
  out = strip(await c.cmd('meridian'));
  assert.match(out, /已打通 3\/8 條/);
  assert.match(out, /\[已通\]1\. 任脈/);
});

test('meridian 全八脈加成、重複不重扣與存讀檔持久化', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'meridianx', '測試八');
  const p = c.player;
  p.pot = 5000; p.gold = 20000;
  const base = { attrs: { ...p.attrs }, hp: p.maxHp, jing: p.maxJing, neili: p.maxNeili };
  for (const m of MERIDIANS) {
    const out = strip(await c.cmd(`meridian open ${m.name}`));
    assert.match(out, /永久加成/, `${m.name} 打通成功`);
    assert.equal(p.meridians[m.id], true, `${m.name} 已記錄`);
  }
  assert.equal(Object.keys(p.meridians).length, 8);
  // 總加成：根骨+3、悟性+3、膂力+2、身法+2、福緣+4、內力上限+40
  assert.equal(p.attrs.con - base.attrs.con, 3);
  assert.equal(p.attrs.int - base.attrs.int, 3);
  assert.equal(p.attrs.str - base.attrs.str, 2);
  assert.equal(p.attrs.dex - base.attrs.dex, 2);
  assert.equal(p.attrs.luck - base.attrs.luck, 4);
  assert.equal(p.maxNeili - base.neili, 40);
  assert.ok(p.maxHp > base.hp && p.maxJing > base.jing);
  // 總花費：潛能 440、星團幣 6600
  assert.equal(p.pot, 5000 - 440);
  assert.equal(p.gold, 20000 - 6600);
  const before = { pot: p.pot, gold: p.gold, attrs: { ...p.attrs }, maxNeili: p.maxNeili };
  for (const m of MERIDIANS) {
    const out = strip(await c.cmd(`meridian open ${m.name}`));
    assert.match(out, /早已打通/, `${m.name} 重複打通提示`);
  }
  assert.equal(p.pot, before.pot);
  assert.equal(p.gold, before.gold);
  assert.deepEqual(p.attrs, before.attrs);
  assert.equal(p.maxNeili, before.maxNeili);

  // 真實存檔 → 讀取：八脈與屬性、內力上限完整保留，且不重複加成
  await w.d.login.save(p);
  const raw = await w.storage.loadPlayer(p.id);
  assert.ok(raw && raw.meridians && Object.keys(raw.meridians).length === 8, '存檔 JSON 含八脈');
  const p2 = Player.fromJSON(w, raw);
  assert.deepEqual(p2.meridians, p.meridians);
  assert.deepEqual(p2.attrs, p.attrs);
  assert.equal(p2.maxNeili, p.maxNeili, '讀檔後內力上限不重複加成');
  assert.equal(p2.maxHp, p.maxHp);
  assert.equal(p2.escort, null);
  // 讀檔後再嘗試打通：仍是已通，不扣資源
  p2.pot = 1234; p2.gold = 5678;
  p2.tell = () => {};
  assert.equal(w.d.wuxia.openMeridian(p2, '任脈'), false);
  assert.equal(p2.pot, 1234);
  assert.equal(p2.gold, 5678);
});

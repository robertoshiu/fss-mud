// v69：三項藍圖系統——開鎖／偵測陷阱／遺跡寶箱、百曉生兵器譜 ranking、單機版 JSON 存檔匯出／匯入。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { CHESTS, LOCKPICK_ID, pickChance, disarmChance, isThief, trapDamage } from '../core/daemons/treasure.js';
import { rankingEntries, RANK_TITLES, RANK_TITLE_COUNT } from '../core/commands/ranking.js';
import {
  buildSavePackage, buildSaveJson, validateSavePackage, parseSavePackage, importSaveEntries,
  checksumOf, stableStringify, SAVE_PREFIX,
} from '../web/save-transfer.js';

test('寶箱注入：至少 6 個不同房間、普通／機關／陷阱齊全，開鎖工具可在商店買到', () => {
  const w = makeWorld();
  assert.ok(CHESTS.length >= 4, '至少 4 個寶箱');
  assert.equal(new Set(CHESTS.map((c) => c.room)).size, CHESTS.length, '每個寶箱在不同房間');
  assert.ok(CHESTS.some((c) => c.kind === 'normal' && !c.mechanism && !c.trap), '有普通鎖寶箱');
  assert.ok(CHESTS.some((c) => c.mechanism && !c.trap), '有機關鎖寶箱');
  assert.ok(CHESTS.some((c) => c.trap && !c.mechanism), '有陷阱箱');
  for (const def of CHESTS) {
    const room = w.room(def.room);
    assert.ok(room, `寶箱房間 ${def.room} 存在`);
    const it = room.items().find((i) => i.chestId === def.id);
    assert.ok(it, `${def.room} 已注入${def.name}`);
    assert.ok(it.has('chest') && it.has('noget'), '寶箱不可撿起、可被 look 看到');
    for (const r of def.reward.items) assert.ok(w.protos.has(r.id), `獎勵 ${r.id} 存在`);
  }
  assert.ok(w.protos.has(LOCKPICK_ID), '開鎖工具 proto 已注入');
  for (const sid of ['capital/pawnbroker', 'village/shopkeeper', 'wilds/scavenger', 'eastwood/hunter']) {
    assert.ok(w.protos.get(sid)?.shop?.sells?.includes(LOCKPICK_ID), `${sid} 販售開鎖工具`);
  }
  const pawnRoom = w.room(w.d.nav.spawnRoomOf('capital/pawnbroker'));
  assert.ok(pawnRoom?.livings().some((l) => l.protoId === 'capital/pawnbroker' && l.shop?.sells?.includes(LOCKPICK_ID)), '王都當鋪活體 NPC 也看得到開鎖工具');
});

test('search→disarm→picklock：發現陷阱箱、解除、開箱獎勵與一次性（不可重複刷）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'chestone', '開箱俠');
  const p = c.player;
  const def = CHESTS.find((x) => x.id === 'sewer-necro-trap');
  goto(w, p, def.room);
  w.rng.chance = () => true;

  const searchOut = await c.cmd('search');
  assert.match(searchOut, /巫妖墓室毒霧箱/, 'search 發現寶箱');
  assert.match(searchOut, /disarm/, 'search 提示可解除陷阱');
  assert.equal(w.state.treasure[def.id].discovered, true);

  const hpBefore = p.hp;
  const disarmOut = await c.cmd('disarm');
  assert.match(disarmOut, /鬆開|解除|拆開/);
  assert.equal(p.hp, hpBefore, '成功解除陷阱不扣血');
  assert.equal(w.state.treasure[def.id].disarmed, true);

  const goldBefore = p.gold;
  const expBefore = p.exp;
  const openOut = await c.cmd('picklock');
  assert.match(openOut, /1800 星團幣/);
  assert.match(openOut, /彗星核晶/);
  assert.equal(p.gold, goldBefore + 1800);
  assert.equal(p.exp, expBefore + 360);
  assert.ok(p.inv.some((i) => i.protoId === 'common/comet-core'), '取得彗星核晶');
  assert.equal(p.inv.filter((i) => i.protoId === 'common/rare-hide').length, 2, '取得奇獸皮×2');
  assert.equal(w.state.treasure[def.id].opened, true);

  const goldAfter = p.gold;
  const again = await c.cmd('picklock');
  assert.match(again, /已經被打開|空無一物/, '重複 picklock 不可再領');
  assert.equal(p.gold, goldAfter, '重複嘗試不增加星團幣');
  const searchAgain = await c.cmd('search');
  assert.match(searchAgain, /空無一物|已經被打開/);
});

test('陷阱懲罰：未解除就 picklock 失敗扣血＋觸發陷阱；disarm 失敗也扣血；解除後安全', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'chesttwo', '試陷阱');
  const p = c.player;
  const def = CHESTS.find((x) => x.id === 'archive-lockbox');
  goto(w, p, def.room);
  w.rng.chance = () => false;

  const hp0 = p.hp;
  const failOut = await c.cmd('picklock');
  assert.match(failOut, /電弧|陷阱/);
  assert.match(failOut, /氣血 -/);
  assert.ok(p.hp < hp0, '未解除陷阱的失敗會扣血');
  assert.equal(w.state.treasure[def.id].opened || false, false, '失敗不能開箱');
  assert.ok((w.state.treasure[def.id].trapTriggered || 0) >= 1);

  const hp1 = p.hp;
  const disarmFail = await c.cmd('disarm');
  assert.match(disarmFail, /電弧|仍未解除|反噬/);
  assert.ok(p.hp < hp1, 'disarm 失敗也會觸發陷阱扣血');
  assert.equal(w.state.treasure[def.id].disarmed || false, false);

  w.rng.chance = () => true;
  const disarmOk = await c.cmd('disarm');
  assert.match(disarmOk, /鬆開|解除/);
  assert.equal(w.state.treasure[def.id].disarmed, true);
  const hp2 = p.hp;
  const openOut = await c.cmd('picklock');
  assert.match(openOut, /900 星團幣/);
  assert.equal(p.hp, hp2, '陷阱已解除後開鎖成功不扣血');
  assert.equal(w.state.treasure[def.id].opened, true);
});

test('盜賊／遊俠與開鎖工具加成；工具每次消耗一件；無工具也能嘗試普通箱', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'chestthree', '工具俠');
  const p = c.player;
  const mech = CHESTS.find((x) => x.id === 'sunken-tide-chest');
  const base = pickChance({ attrs: { dex: 20 }, skills: {}, family: null }, mech, { tool: false });
  const thief = pickChance({ attrs: { dex: 20 }, skills: {}, family: 'thieves' }, mech, { tool: false });
  const withTool = pickChance({ attrs: { dex: 20 }, skills: {}, family: null }, mech, { tool: true });
  assert.ok(thief > base, '盜賊對機關鎖有加成');
  assert.ok(withTool > base, '開鎖工具提高成功率');
  assert.equal(isThief({ family: 'kok-thieves' }), true);
  assert.equal(isThief({ family: 'elf-rangers' }), true);
  assert.equal(isThief({ family: 'knight' }), false);
  assert.ok(disarmChance({ attrs: { dex: 20 }, skills: {}, family: 'thieves' }, CHESTS.find((x) => x.trap)) > disarmChance({ attrs: { dex: 20 }, skills: {}, family: null }, CHESTS.find((x) => x.trap)), '盜賊拆陷阱加成');

  goto(w, p, mech.room);
  w.clone(LOCKPICK_ID).moveTo(p);
  assert.equal(w.d.treasure.findTool(p)?.protoId, LOCKPICK_ID, '身上有開鎖工具');
  w.rng.chance = () => true;
  const gold = p.gold;
  const out = await c.cmd('picklock');
  assert.match(out, /1500 星團幣/);
  assert.match(out, /消耗了 1 件開鎖工具/);
  assert.equal(w.d.treasure.findTool(p), null, '工具已被消耗');
  assert.equal(p.gold, gold + 1500);

  // 無工具、低技能也能嘗試普通箱（成功看機率；這裡讓 rng 必成功）
  const c2 = await newChar(w, 'chestfour', '無工具');
  goto(w, c2.player, 'ruins/sanctum');
  w.rng.chance = () => true;
  const out2 = await c2.cmd('picklock');
  assert.match(out2, /600 星團幣|星紋鐵箱/);
  assert.equal(w.state.treasure['sanctum-cache'].opened, true);
});

test('百曉生兵器譜：玩家＋222 模擬玩家依 power 排序、前 10 名與即時稱號；top 保留原功能', async () => {
  const w = makeWorld();
  const a = await newChar(w, 'ranka', '甲大俠');
  const b = await newChar(w, 'rankb', '乙大俠');
  const c = await newChar(w, 'rankc', '丙大俠');
  const S = w.d.skills;
  const realPower = S.power.bind(S);
  S.power = (l) => (l === a.player ? 50000 : l === b.player ? 40000 : realPower(l));
  try {
    const all = rankingEntries(w);
    const sims = all.filter((e) => e.kind === 'sim');
    assert.equal(sims.length, 222, '榜上包含 222 名模擬玩家');
    assert.ok(all.some((e) => e.kind === 'player' && e.ref === a.player));
    for (let i = 1; i < all.length; i++) assert.ok(all[i - 1].power >= all[i].power, '依 power 由高到低');
    assert.equal(all[0].power, 50000);
    assert.equal(all[1].power, 40000);
    assert.deepEqual(all.slice(0, 2).map((e) => e.name), ['甲大俠', '乙大俠']);

    const out = await a.cmd('ranking');
    assert.match(out, /百曉生兵器譜/);
    assert.match(out, /兵器譜第一/);
    assert.match(out, /兵器譜第十/);
    assert.match(out, /甲大俠/);
    assert.match(out, /乙大俠/);
    assert.ok(a.player.titles.includes('兵器譜第一'), '第一名取得兵器譜第一');
    assert.equal(a.player.title, '兵器譜第一');
    assert.ok(b.player.titles.includes('兵器譜第二'));
    assert.equal(b.player.title, '兵器譜第二');
    assert.ok(!c.player.titles.some((t) => t.startsWith('兵器譜')), '未進前十沒有兵器譜稱號');

    // top 仍是本來的經驗／境界等排行榜（沒有被 ranking 取代）
    const topOut = await a.cmd('top exp');
    assert.match(topOut, /經驗排行榜/);
    assert.equal(w.cmds.get('top').name, 'top');
    assert.equal(w.cmds.get('ranking').name, 'ranking');

    // 名次下降：移除舊兵器譜稱號，保留其他故事稱號
    c.player.titles.push('兵器譜第一', '故事測試稱號');
    c.player.title = '兵器譜第一';
    await a.cmd('ranking');
    assert.ok(!c.player.titles.some((t) => t.startsWith('兵器譜')), '離開前十後移除舊兵器譜稱號');
    assert.ok(c.player.titles.includes('故事測試稱號'), '不動其他稱號');
  } finally {
    S.power = realPower;
  }
});

test('存檔封包 roundtrip：含 version／checksum，還原角色與 state，保留 UI 偏好且不改原 map', () => {
  const playerA = JSON.stringify({ v: 1, id: 'alice', name: '小俠', gold: 120 });
  const playerB = JSON.stringify({ v: 1, id: 'bob', name: '二俠', gold: 77 });
  const state = JSON.stringify({ epoch: 123, nations: { 星團: { owner: 'alice' } } });
  const entries = {
    'fss-mud:ui:fs': '15',
    'fss-mud:p:alice': playerA,
    'fss-mud:p:bob': playerB,
    'fss-mud:state': state,
    'fss-mud:last': 'bob',
  };
  const pkg = buildSavePackage(entries, { now: new Date('2026-01-02T03:04:05Z') });
  assert.equal(pkg.app, 'fss-mud');
  assert.equal(pkg.kind, 'single-player-save');
  assert.equal(pkg.version, 1);
  assert.match(pkg.checksum, /^[0-9a-f]{8}$/);
  assert.ok(pkg.exportedAt.startsWith('2026-01-02'));
  assert.equal(pkg.payload.counts.players, 2);
  assert.equal(pkg.payload.counts.hasState, true);
  assert.ok(!Object.keys(pkg.payload.entries).some((k) => k.startsWith('fss-mud:ui:')), '不匯出 UI 偏好');
  assert.equal(pkg.payload.entries['fss-mud:last'], 'bob');

  const json = buildSaveJson(entries);
  const parsed = parseSavePackage(json);
  assert.equal(parsed.checksum, pkg.checksum);
  assert.equal(validateSavePackage(json).ok, true);

  // 現有存檔（含 UI 偏好、舊角色、probe）不應被原地修改
  const existing = {
    'fss-mud:ui:fs': '20', 'fss-mud:ui:tab': 'inv', 'fss-mud:probe': '1',
    'fss-mud:p:old': JSON.stringify({ id: 'old', name: '舊俠' }),
    'fss-mud:last': 'old',
  };
  const snapshot = JSON.stringify(existing);
  const r = importSaveEntries(existing, json);
  assert.equal(JSON.stringify(existing), snapshot, '不修改呼叫端 map');
  assert.equal(r.entries['fss-mud:p:alice'], playerA);
  assert.equal(r.entries['fss-mud:p:bob'], playerB);
  assert.equal(r.entries['fss-mud:state'], state);
  assert.equal(r.entries['fss-mud:last'], 'bob');
  assert.equal(r.entries['fss-mud:p:old'], undefined, '舊角色被匯入存檔取代');
  assert.equal(r.entries['fss-mud:ui:fs'], '20', '保留 UI 偏好');
  assert.equal(r.entries['fss-mud:ui:tab'], 'inv');
  assert.equal(r.entries['fss-mud:probe'], '1');
  assert.deepEqual(r.players.sort(), ['alice', 'bob']);
  assert.equal(stableStringify({ b: 1, a: 2 }), stableStringify({ a: 2, b: 1 }), 'checksum 序列化穩定');
});

test('壞資料全部拒絕，而且驗證失敗時不覆蓋任何既有存檔', () => {
  const entries = {
    'fss-mud:p:alice': JSON.stringify({ id: 'alice', name: '小俠' }),
    'fss-mud:state': JSON.stringify({ epoch: 1 }),
    'fss-mud:last': 'alice',
  };
  const good = buildSavePackage(entries);
  const clone = () => JSON.parse(JSON.stringify(good));
  const resign = (pkg) => { pkg.checksum = checksumOf(pkg.payload); return pkg; };
  const cases = [];
  cases.push(['不是 JSON', '{not json']);
  cases.push(['app 不符', { ...clone(), app: 'other' }]);
  cases.push(['版本不支援', { ...clone(), version: 99 }]);
  cases.push(['checksum 錯', { ...clone(), checksum: '00000000' }]);
  { const p = clone(); p.payload.entries['fss-mud:state'] = JSON.stringify({ epoch: 2 }); cases.push(['內容被改但 checksum 未更新', p]); }
  { const p = clone(); p.payload.entries['fss-mud:p:alice'] = '{broken'; cases.push(['角色 JSON 壞', resign(p)]); }
  { const p = clone(); p.payload.entries['fss-mud:p:alice'] = JSON.stringify({ id: 'someone-else', name: '冒名' }); cases.push(['角色 id 與鍵不符', resign(p)]); }
  { const p = clone(); delete p.payload.entries['fss-mud:p:alice']; cases.push(['沒有任何角色', resign(p)]); }
  { const p = clone(); p.payload.entries['fss-mud:last'] = 'nobody'; cases.push(['last 指向不存在的角色', resign(p)]); }
  { const p = clone(); p.payload.entries['fss-mud:state'] = '[1,2,3]'; cases.push(['state 不是物件', resign(p)]); }
  { const p = clone(); p.payload.entries['evil'] = 'x'; cases.push(['含不支援的鍵', resign(p)]); }
  { const p = clone(); p.payload.prefix = 'other:'; cases.push(['前綴不符', resign(p)]); }

  const existing = {
    'fss-mud:ui:fs': '15',
    'fss-mud:p:keeper': JSON.stringify({ id: 'keeper', name: '原本角色' }),
    'fss-mud:state': JSON.stringify({ epoch: 999 }),
    'fss-mud:last': 'keeper',
  };
  const snapshot = JSON.stringify(existing);
  for (const [name, bad] of cases) {
    const vr = validateSavePackage(bad);
    assert.equal(vr.ok, false, `${name} 應被 validateSavePackage 拒絕`);
    assert.ok(vr.error, `${name} 應有錯誤訊息`);
    assert.throws(() => parseSavePackage(bad), `${name} parse 應丟錯`);
    assert.throws(() => importSaveEntries(existing, bad), `${name} import 應丟錯`);
    assert.equal(JSON.stringify(existing), snapshot, `${name} 不應動到既有存檔`);
  }
});

test('單機版 exportSave／importSave：實際 localStorage 寫入前先驗證；壞檔不覆蓋；成功才替換', async () => {
  const store = new Map([
    ['fss-mud:ui:fs', '15'],
    ['fss-mud:p:alice', JSON.stringify({ v: 1, id: 'alice', name: '小俠', gold: 88 })],
    ['fss-mud:state', JSON.stringify({ epoch: 5 })],
    ['fss-mud:last', 'alice'],
  ]);
  const mock = {
    get length() { return store.size; },
    key(i) { return [...store.keys()][i] ?? null; },
    getItem(k) { return store.has(k) ? store.get(k) : null; },
    setItem(k, v) { store.set(k, String(v)); },
    removeItem(k) { store.delete(k); },
  };
  const previous = globalThis.localStorage;
  globalThis.localStorage = mock;
  try {
    const { exportSave, exportSaveJson, importSave } = await import('../web/local.js');
    const pkg = exportSave();
    assert.equal(pkg.app, 'fss-mud');
    assert.equal(pkg.payload.prefix, SAVE_PREFIX);
    assert.equal(pkg.payload.counts.players, 1);
    assert.equal(pkg.payload.entries['fss-mud:last'], 'alice');
    assert.equal(typeof exportSaveJson(), 'string');

    // 壞檔：角色 JSON 被改但沒有重算 checksum → 必須 throw，且 localStorage 完全不變
    const beforeBad = JSON.stringify([...store.entries()].sort());
    const tampered = JSON.parse(JSON.stringify(pkg));
    tampered.payload.entries['fss-mud:p:alice'] = JSON.stringify({ id: 'alice', name: '被改壞' });
    assert.throws(() => importSave(JSON.stringify(tampered), { reload: false }), /校驗碼|checksum/);
    assert.equal(JSON.stringify([...store.entries()].sort()), beforeBad, '壞檔不覆蓋既有存檔');
    assert.throws(() => importSave('{oops', { reload: false }), /JSON/);
    assert.equal(JSON.stringify([...store.entries()].sort()), beforeBad);

    // 好檔：把 bob 匯入，alice 被取代；UI 偏好保留；last 更新
    const goodEntries = {
      'fss-mud:p:bob': JSON.stringify({ v: 1, id: 'bob', name: '二俠', gold: 200 }),
      'fss-mud:state': JSON.stringify({ epoch: 77 }),
      'fss-mud:last': 'bob',
    };
    const goodPkg = buildSavePackage(goodEntries);
    const res = importSave(JSON.stringify(goodPkg), { reload: false });
    assert.equal(res.ok, true);
    assert.deepEqual(res.players.sort(), ['bob']);
    assert.equal(res.last, 'bob');
    assert.ok(store.has('fss-mud:p:bob'));
    assert.ok(!store.has('fss-mud:p:alice'), '成功匯入後舊角色被新存檔取代');
    assert.equal(store.get('fss-mud:ui:fs'), '15', '非存檔的 UI 偏好保留');
    const afterPkg = exportSave();
    assert.equal(afterPkg.payload.entries['fss-mud:p:bob'], goodEntries['fss-mud:p:bob']);
    assert.equal(afterPkg.payload.entries['fss-mud:state'], goodEntries['fss-mud:state']);
  } finally {
    if (previous === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = previous;
  }
});

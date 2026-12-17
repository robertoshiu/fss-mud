// v91：鹿鼎奇緣兩次「假公濟私」圍毆鄭克塽主線、subdue 20% 血量機制、韋小寶十組織履歷面板。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const firstTopic = (topic) => String(topic || '劇情').split('|')[0];
const mockNpc = (w, id) => ({ protoId: id, id, name: w.protos.get(id)?.name || id, say() {}, tell() {} });

function walkStory(w, p, line) {
  const S = w.d.story;
  S.ensure(p);
  assert.ok(S.onAsk(p, mockNpc(w, line.giver), firstTopic(line.topic)), `${line.id} giver 可接`);
  let guard = 0;
  while (p.quests.lines[line.id] && guard++ < 40) {
    const st = p.quests.lines[line.id];
    const step = line.steps[st.step];
    assert.ok(step, `${line.id} step ${st.step} 存在`);
    const g = step.goal;
    if (g.type === 'ask') assert.ok(S.onAsk(p, mockNpc(w, g.npc), firstTopic(g.topic)), `${line.id}#${st.step} ask ${g.npc}`);
    else if (g.type === 'enter') S.onEnter(p, { id: g.room });
    else if (g.type === 'duel' || g.type === 'subdue') {
      assert.ok((w.protos.get(g.target)?.flags || []).includes('spar'), `${line.id} ${g.type} target ${g.target} 有 spar`);
      S.onSparWin(p, { protoId: g.target });
    } else if (g.type === 'give') {
      S.onGive(p, mockNpc(w, g.npc), { protoId: g.item, name: w.protos.get(g.item)?.name || g.item, moveTo() {} });
    } else assert.fail(`${line.id} 未預期的 goal ${g.type}`);
  }
  assert.ok(guard < 40, `${line.id} 沒有卡死`);
  assert.ok(p.quests.linesDone.includes(line.id), `${line.id} 完成`);
}

test('兩條主線：title／giver／requires／min／topic 與 prerequisite 未完成時不可接', async () => {
  const w = makeWorld();
  const S = w.d.story;
  const l1 = S.lines.get('w-xiake-luding-1');
  const l2 = S.lines.get('w-xiake-luding-2');
  assert.ok(l1 && l2, '兩條主線存在');
  assert.equal(l1.title, '麗春院設局・假公濟私八路暴打鄭克塽');
  assert.equal(l1.giver, 'w-xiake/wei-xiaobao');
  assert.equal(l1.min, 90);
  assert.deepEqual(l1.requires, ['w-xiake-qingmu', 'w-xiake-bailong']);
  assert.match(l1.topic, /教訓鄭克塽\|假公濟私\|麗春院/);
  assert.equal(l2.title, '東寧降表・海陸空總動員連本帶利二度暴打鄭克塽');
  assert.equal(l2.giver, 'w-xiake/shi-lang');
  assert.equal(l2.min, 130);
  assert.deepEqual(l2.requires, ['w-xiake-luding-1', 'w-xiake-yakesa']);
  assert.match(l2.topic, /東寧\|降表\|收復台灣\|二度圍毆/);
  assert.ok(l1.steps.some((s) => s.goal.type === 'subdue' && s.goal.target === 'w-xiake/zheng-keshuang' && s.goal.hpPct === 0.2), '第一主線 subdue 鄭克塽 20%');
  assert.ok(l2.steps.some((s) => s.goal.type === 'subdue' && s.goal.target === 'w-xiake/zheng-keshuang-2' && s.goal.hpPct === 0.2), '第二主線 subdue 鄭克塽・二度 20%');
  assert.ok(l2.steps.some((s) => s.goal.type === 'duel' && s.goal.target === 'w-xiake/feng-xifan'), '第二主線 duel 馮錫範');

  const c = await newChar(w);
  const p = c.player;
  S.ensure(p);
    // 未完成 qingmu/bailong：無法接第一線
    assert.ok(S.onAsk(p, mockNpc(w, 'w-xiake/wei-xiaobao'), '教訓鄭克塽'));
    assert.equal(p.quests.lines['w-xiake-luding-1'], undefined, '缺 prerequisite 不可接第一線');
    assert.ok(!p.quests.linesDone.includes('w-xiake-luding-1'));
    p.quests.linesDone.push('w-xiake-qingmu', 'w-xiake-bailong');
    assert.ok(S.onAsk(p, mockNpc(w, 'w-xiake/wei-xiaobao'), '教訓鄭克塽'));
    assert.ok(p.quests.lines['w-xiake-luding-1'], '完成 qingmu+bailong 可接第一線');
    delete p.quests.lines['w-xiake-luding-1'];
    // 第二線 requires luding-1 + yakesa
    assert.ok(S.onAsk(p, mockNpc(w, 'w-xiake/shi-lang'), '東寧'));
    assert.equal(p.quests.lines['w-xiake-luding-2'], undefined, '缺 luding-1+yakesa 不可接第二線');
    p.quests.linesDone.push('w-xiake-luding-1', 'w-xiake-yakesa');
    assert.ok(S.onAsk(p, mockNpc(w, 'w-xiake/shi-lang'), '東寧'));
  assert.ok(p.quests.lines['w-xiake-luding-2'], '完成 luding-1+yakesa 可接第二線');
});

test('第一主線走完：八路 ask→enter→subdue→阿珂→雙兒→韋小寶，取得欠條／玉佩／一等忠勇伯／悔明大師', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.quests.linesDone.push('w-xiake-qingmu', 'w-xiake-bailong');
  const line = w.d.story.lines.get('w-xiake-luding-1');
  walkStory(w, p, line);
  assert.ok(p.titles.includes('一等忠勇伯'), '一等忠勇伯');
  assert.ok(p.titles.includes('悔明大師'), '悔明大師');
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/wei-io-u'), '第一張銀票欠條');
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/zheng-keshuang-jade'), '鄭克塽玉佩');
  const text = JSON.stringify(line);
  assert.match(text, /假公濟私/);
  assert.match(text, /欠條/);
  assert.match(text, /跪地求饒|抱頭鼠竄/);
});

test('第二主線走完：施琅總動員→enter→duel 馮錫範→subdue 二度→康熙復旨→七美團圓，取得降表／連本帶利欠條／一等鹿鼎公', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.quests.linesDone.push('w-xiake-luding-1', 'w-xiake-yakesa');
  const line = w.d.story.lines.get('w-xiake-luding-2');
  walkStory(w, p, line);
  assert.ok(p.titles.includes('一等鹿鼎公'), '一等鹿鼎公');
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/dongning-surrender'), '東寧降表');
  assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/wei-io-u-2'), '連本帶利欠條');
  const text = JSON.stringify(line);
  assert.match(text, /陳近南/);
  assert.match(text, /馮錫範/);
  assert.match(text, /東寧降表/);
  assert.match(text, /連本帶利/);
  assert.match(text, /阿珂|七美團圓/);
});

test('subdue 門檻：isDuelTarget／isSubdueTarget／sparThreshold 與真實 fight 在麗春院可開始、50% 不停、20% 觸發', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const S = w.d.story;
  S.ensure(p);
  p.quests.main.step = 999;
  p.quests.lines['w-xiake-luding-1'] = { step: 11, n: 0 };
  assert.equal(S.isDuelTarget(p, 'w-xiake/zheng-keshuang'), true, 'subdue 算 duel／spar 目標');
  assert.equal(S.isSubdueTarget(p, 'w-xiake/zheng-keshuang'), true);
  assert.equal(S.sparThreshold(p, 'w-xiake/zheng-keshuang'), 0.2, 'subdue 門檻 20%');
  assert.equal(S.sparThreshold(p, 'w-xiake/feng-xifan'), 0.5, '非 subdue 仍 50%');
  assert.match(S.stepHint(S.lines.get('w-xiake-luding-1').steps[11]), /20%/);
  assert.match(S.stepHint(S.lines.get('w-xiake-luding-1').steps[11]), /禁止擊殺|不可.*擊殺/);
  assert.ok(S.extraHints(p, S.lines.get('w-xiake-luding-1').steps[11]).some((l) => /制服|20%/.test(l)), 'extraHints 有制服提示');
  assert.equal(S.goalRoom(p), 'w-xiake/lichun', 'goalRoom 指到麗春院大廳');

  goto(w, p, 'w-xiake/lichun');
  // 清掉其他 livings，保留／確保鄭克塽在場。
  for (const l of [...p.room().livings()]) if (l !== p && l.protoId !== 'w-xiake/zheng-keshuang') w.removeLiving(l);
  let npc = p.room().livings().find((l) => l.protoId === 'w-xiake/zheng-keshuang');
  if (!npc) { npc = w.clone('w-xiake/zheng-keshuang'); npc.moveTo(p.room()); }
  // 真實 fight 指令在麗春院開始 spar
  const out = strip(await c.cmd('fight 鄭克塽'));
  assert.ok(p.targets.includes(npc), `fight 鄭克塽 可開始 spar（${out.slice(0, 60)}）`);
  assert.equal(npc.spar?.player, p, '鄭克塽進入 spar');
  assert.equal(S.sparThreshold(p, npc.protoId), 0.2);
  // 50% 血量：不應停手／不推進（仍在 spar，仍在 step 11）
  w.d.combat.receiveDamage(npc, npc.maxHp * 0.5, p);
  assert.ok(npc.spar, '50% 仍在切磋');
  assert.equal(p.quests.lines['w-xiake-luding-1'].step, 11, '50% 未推進');
  assert.ok(!npc.dead);
  // 20% 門檻：停手 → endSpar → onSparWin 推進到 step 12
  w.d.combat.receiveDamage(npc, npc.maxHp * 0.31, p);
  assert.equal(p.quests.lines['w-xiake-luding-1'].step, 12, '20% 觸發制服勝利並推進');
  assert.equal(npc.spar, null, 'spar 結束');
  assert.ok(!npc.dead, '真身沒有死');
  assert.equal(w.d.combat.isProtected(npc), false);
  // kill 模式被禁止
  assert.match(w.d.combat.canAttack(p, npc, 'kill') || '', /不可擊殺|只能切磋/);
});

test('subdue 保險：kill 指令不可擊殺、die() 不會令真身死亡，若在 spar 中則轉為制服勝利', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const S = w.d.story;
  S.ensure(p);
  p.quests.main.step = 999;
  p.quests.lines['w-xiake-luding-1'] = { step: 11, n: 0 };
  goto(w, p, 'w-xiake/lichun');
  for (const l of [...p.room().livings()]) if (l !== p && l.protoId !== 'w-xiake/zheng-keshuang') w.removeLiving(l);
  let npc = p.room().livings().find((l) => l.protoId === 'w-xiake/zheng-keshuang');
  if (!npc) { npc = w.clone('w-xiake/zheng-keshuang'); npc.moveTo(p.room()); }
  // kill 指令在 canAttack 前就被攔下
  const killOut = strip(await c.cmd('kill 鄭克塽'));
  assert.match(killOut, /不可擊殺|只能切磋/);
  assert.ok(!npc.dead);
  assert.equal(p.quests.lines['w-xiake-luding-1'].step, 11);
  // 未進入 spar 時直接 die()：仍被夾血、不死亡、不觸發 onKill／不推進
  w.d.combat.die(npc, p);
  assert.equal(npc.dead, false, 'die() 保險：subdue 目標不可死亡');
  assert.ok(npc.hp >= 1 && npc.hp <= npc.maxHp * 0.2 + 1, '血量被夾在 20% 或 1');
  assert.equal(p.quests.lines['w-xiake-luding-1'].step, 11, '未在 spar 的 die 不推進 subdue');
  assert.ok(w.room('w-xiake/lichun').livings().includes(npc), '沒有被移除');
  // 進入 spar 後 die()：endSpar 判定制服勝利並推進
  if (!npc.spar) w.d.combat.beginSpar(p, npc);
  w.d.combat.die(npc, p);
  assert.equal(npc.dead, false, 'spar 中 die() 仍不死亡');
  assert.equal(p.quests.lines['w-xiake-luding-1'].step, 12, 'spar 中 die() 轉制服勝利推進');
  assert.equal(npc.spar, null);
  w.d.combat.stopAll(p);
});

test('韋小寶十組織履歷：wei-titles／履歷／十組織 指令顯示 10 組織、職務與解鎖狀態', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const orgs = ['大清宮廷內務御前侍衛', '大清朝廷武職爵位', '平西王府', '天地會青木堂', '神龍教白龍門', '雲南沐王府', '少林寺／五台山清涼寺', '王屋派', '鐵劍門', '羅剎國'];
  for (const cmd of ['wei-titles', '履歷', '十組織', '官職']) {
    const out = strip(await c.cmd(cmd));
    assert.match(out, /韋小寶履歷/);
    for (const o of orgs) assert.ok(out.includes(o), `${cmd} 顯示 ${o}`);
    assert.match(out, /目前解鎖：0\/10/);
    assert.match(out, /未解鎖/);
  }
  // 有稱號與完成劇情後動態解鎖
  p.titles.push('御前侍衛副總管', '青木堂香主', '白龍使', '悔明大師', '一等忠勇伯', '撫遠大將軍', '一等鹿鼎公');
  p.quests.linesDone.push('w-xiake-xiaoguizi', 'w-xiake-qingmu', 'w-xiake-bailong', 'w-xiake-luding-1', 'w-xiake-yakesa', 'w-xiake-luding-2');
  const out = strip(await c.cmd('wei-titles'));
  for (const o of orgs) assert.ok(out.includes(o));
  assert.match(out, /目前解鎖：10\/10/);
  assert.match(out, /已解鎖/);
  assert.match(out, /一等鹿鼎公/);
  assert.match(out, /平西王府/);
  assert.match(out, /少林寺/);
});

test('ask 韋小寶 about 履歷 顯示面板，且不搶四十二章經／教訓鄭克塽等既有或新 story ask', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const S = w.d.story;
  S.ensure(p);
  goto(w, p, 'w-xiake/lichun');
  for (const l of [...p.room().livings()]) if (l !== p && l.protoId !== 'w-xiake/wei-xiaobao' && l.protoId !== 'w-xiake/zheng-keshuang') w.removeLiving(l);
  let wx = p.room().livings().find((l) => l.protoId === 'w-xiake/wei-xiaobao');
  if (!wx) { wx = w.clone('w-xiake/wei-xiaobao'); wx.moveTo(p.room()); }
  // 履歷：進面板、不開始任何 story
  const panel = strip(await c.cmd('ask 韋小寶 about 履歷'));
  assert.match(panel, /韋小寶履歷/);
  assert.match(panel, /天地會青木堂/);
  assert.match(panel, /羅剎國/);
  assert.equal(Object.keys(p.quests.lines).length, 0, 'ask 履歷 不啟動 story');
  // 四十二章經仍由韋小寶正常發放（既有行為）
  const sutra = strip(await c.cmd('ask 韋小寶 about 四十二章經'));
  assert.ok(p.quests.lines['w-xiake-sutra'], `四十二章經仍可接（${sutra.slice(0, 50)}）`);
  // 已有 active story 時，ask 履歷 只輸出面板、不推進 active step
  const before = JSON.stringify(p.quests.lines['w-xiake-sutra']);
  const panel2 = strip(await c.cmd('ask 韋小寶 about 履歷'));
  assert.match(panel2, /韋小寶履歷/);
  assert.equal(JSON.stringify(p.quests.lines['w-xiake-sutra']), before, 'ask 履歷 不搶走 active story step');
  // 教訓鄭克塽：沒有 prerequisite 時仍是 locked、不啟動
  const locked = strip(await c.cmd('ask 韋小寶 about 教訓鄭克塽'));
  assert.equal(p.quests.lines['w-xiake-luding-1'], undefined, '未完成 prerequisite 不接 luding-1');
  assert.match(locked, /尚未|先完成|天地會|白龍使/);
});

test('世界整合：必要房間／NPC／物品存在且 validate 乾淨，兩個 subdue 目標有 spar+subdue 且唯一 spawn 在對應大廳', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  for (const r of ['lichun', 'lichun-court', 'xiamen-ferry', 'yanping-gate', 'yanping-side-hall']) assert.ok(w.room(`w-xiake/${r}`), `${r} 存在`);
  for (const n of ['wei-xiaobao', 'duolong', 'yang-yizhi', 'xu-tianchuan', 'lu-gaoxuan', 'mu-jiansheng', 'chengguan', 'situ-bolei', 'jiunan', 'a-ke', 'shuang-er', 'shi-lang', 'suo-etu', 'kangqinwang-jieshu', 'qiluonuofu', 'zheng-keshuang', 'zheng-keshuang-2', 'feng-xifan', 'kangxi']) {
    assert.ok(w.protos.get(`w-xiake/${n}`), `${n} 存在`);
  }
  for (const it of ['wei-io-u', 'zheng-keshuang-jade', 'dongning-surrender', 'wei-io-u-2']) assert.ok(w.protos.get(`w-xiake/${it}`), `${it} 存在`);
  for (const id of ['w-xiake/zheng-keshuang', 'w-xiake/zheng-keshuang-2']) {
    const p = w.protos.get(id);
    assert.ok((p.flags || []).includes('spar') && (p.flags || []).includes('subdue'), `${id} 有 spar+subdue`);
  }
  assert.equal(w.protos.get('w-xiake/zheng-keshuang').level, 75);
  assert.equal(w.protos.get('w-xiake/zheng-keshuang-2').level, 85);
  assert.equal(w.protos.get('w-xiake/feng-xifan').level, 125);
  const roomsWith = (id) => [...w.rooms.values()].filter((r) => (r.spawns || []).some((s) => s.id === id || s.npc === id || s.npc === id.replace('w-xiake/', ''))).map((r) => r.id);
  assert.deepEqual(roomsWith('w-xiake/zheng-keshuang'), ['w-xiake/lichun'], '鄭克塽只 spawn 在麗春院大廳');
  assert.ok(roomsWith('w-xiake/zheng-keshuang-2').includes('w-xiake/yanping-side-hall'), '鄭克塽・二度 spawn 在偏廳');
  assert.ok(roomsWith('w-xiake/feng-xifan').includes('w-xiake/yanping-side-hall'), '馮錫範 spawn 在偏廳');
  // 麗春院是 safe 仍能用 fight 開始 spar（實際指令由第 4 個測試驗證）
});

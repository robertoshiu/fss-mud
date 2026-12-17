// v83：任務四欄導引、NPC !/? 標記、小地圖動態圖示、next 三項建議、features／help guide／HINTS。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

test('四欄任務卡：主線、劇情、師門都有 guide 四欄，舊 desc 保留', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const R = w.d.require;

  // 主線（第 1 步）
  let q = w.d.ui.quest(p);
  const main = q.entries.find((e) => e.kind === 'main');
  assert.ok(main, '有主線 entry');
  for (const k of ['location', 'level', 'command', 'prerequisite']) assert.ok(main.guide?.[k], `主線 guide.${k} 非空`);
  assert.match(main.guide.location, /travel/);
  assert.match(main.guide.level, /Lv\d+/);
  assert.match(main.guide.command, /ask|give|kill|travel|bai|attend|portal|stories/);
  assert.ok(main.desc.length > 0, '舊 desc 保留');

  // 劇情（古龍線主線第 1 步：荊無命 duel）
  p.quests.lines['w-fengyun'] = { step: 0, n: 0 };
  q = w.d.ui.quest(p);
  const story = q.entries.find((e) => e.kind === 'story' && /王圖一夢/.test(e.title));
  assert.ok(story, '有王圖一夢 story entry');
  for (const k of ['location', 'level', 'command', 'prerequisite']) assert.ok(story.guide?.[k], `story guide.${k} 非空`);
  assert.match(story.guide.location, /黃衣室/);
  assert.match(story.guide.location, /travel/);
  assert.match(story.guide.location, /portal fengyun/);
  assert.ok(story.guide.level.includes(`Lv${w.protos.get('w-fengyun/earth-champ').level}`), '劇情 guide 顯示荊無命實際等級');
  assert.match(story.guide.level, /先練功|組隊/);
  assert.match(story.guide.command, /duel 荊無命|fight 荊無命/);
  assert.match(story.guide.prerequisite, /切磋檢定/);
  assert.match(story.guide.prerequisite, /非擊殺真身/);
  assert.match(story.desc, /去哪裡：/, '舊 story desc 的「去哪裡：」保留');

  // 師門任務（合成一份進行中的擊殺任務，驗證 sect 欄位）
  p.quests.sect = { kind: 'kill', target: 'w-xiake/guojing', name: '郭靖', count: 1, n: 0, family: 'quanzhen' };
  q = w.d.ui.quest(p);
  const sect = q.entries.find((e) => e.kind === 'sect');
  assert.ok(sect, '有師門 entry');
  for (const k of ['location', 'level', 'command', 'prerequisite']) assert.ok(sect.guide?.[k], `sect guide.${k} 非空`);
  assert.match(sect.guide.command, /kill 郭靖/);
  assert.match(sect.guide.location, /古渡口/);
  assert.match(sect.guide.level, /Lv340/);
  assert.match(sect.guide.prerequisite, /師門|全真/);
  assert.match(sect.desc, /郭靖/);
  p.quests.sect = null;

  // 合成 survive 檢定（目前資料庫不一定有 survive 步）
  const sv = R.questGuide(p, { type: 'survive', target: 'w-fengyun/man-champ', rounds: 4 }, { kind: 'story' });
  assert.match(sv.command, /撐過 4 回合/);
  assert.match(sv.prerequisite, /切磋檢定/);
  assert.match(sv.prerequisite, /非擊殺真身/);

  // 合成 duel 檢定：明示 50% 氣血、不是擊殺真身
  const du = R.questGuide(p, { type: 'duel', target: 'w-fengyun/man-champ' }, { kind: 'story' });
  assert.match(du.command, /duel 西門吹雪/);
  assert.match(du.prerequisite, /半數氣血|50%/);
  assert.match(du.prerequisite, /非擊殺真身/);
});

test('四欄：behindCombat 必經敵區；escort／track 外掛任務也有 guide', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const R = w.d.require;

  const line = w.d.story.lines.get('w-pili-shenzhou-finale');
  assert.ok(line?.behindCombat, '神舟終戰有 behindCombat');
  p.quests.lines['w-pili-shenzhou-finale'] = { step: 0, n: 0 };
  const q = w.d.ui.quest(p);
  const e = q.entries.find((x) => x.kind === 'story' && /神州終戰/.test(x.title));
  assert.ok(e?.guide, 'behindCombat 劇情有 guide');
  assert.match(e.guide.level, /必經敵區/);
  assert.match(e.guide.prerequisite, /behindCombat/);
  assert.match(e.guide.location, /travel/);
  p.quests.lines = {};

  // 外掛任務（escort／track）在 origQuest 後才 push，仍應補上四欄
  const esc = R.entryGuide(p, { kind: 'escort', title: '福威鏢局・襄陽道', desc: '押鏢', progress: '已過 1/3 波' });
  assert.ok(esc.guide && esc.guide.location && esc.guide.level && esc.guide.command && esc.guide.prerequisite);
  assert.match(esc.guide.command, /escort/);
  assert.match(esc.guide.location, /travel/);
  assert.match(esc.guide.prerequisite, /冷卻|pulses/);
  const trk = R.entryGuide(p, { kind: 'wanted', title: '六扇門海捕文書', desc: '追緝', progress: '1/3' });
  assert.ok(trk.guide && trk.guide.location && trk.guide.command);
  assert.match(trk.guide.command, /track/);
  assert.match(trk.guide.prerequisite, /線索|冷卻/);
});

test('NPC 即時標記：! 可接新劇情、? 可覆命／下一步 ask，look 顯示且不影響名字', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;

  // ?：主線第 1 步 ask 村長
  goto(w, p, 'village/square');
  let marks = w.d.ui.npcMarks(p, p.room());
  assert.equal(marks['village/elder']?.ask, true);
  assert.equal(marks['village/elder']?.accept, false);
  assert.equal(marks['village/elder']?.mark, '?');
  let out = strip(await c.cmd('look'));
  assert.match(out, /穆爾[^\n]*\?/, 'look 的村長名字後有 ?');
  assert.match(out, /穆爾/, '名字仍在');

  // !：找一個目前可接、未鎖定的劇情 giver
  const av = w.d.story.available(p, true).find((x) => !x.locked && x.line.giver && w.d.nav.spawnRoomOf(x.line.giver));
  assert.ok(av, '有可接劇情 giver');
  const giver = av.line.giver;
  const gname = w.protos.get(giver).name;
  goto(w, p, w.d.nav.spawnRoomOf(giver));
  marks = w.d.ui.npcMarks(p, p.room());
  assert.equal(marks[giver]?.accept, true, `${gname} 有 !`);
  assert.ok(marks[giver]?.mark.includes('!'));
  out = strip(await c.cmd('look'));
  assert.match(out, new RegExp(`${gname.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^\\n]*!`), 'look 的 giver 名字後有 !');

});

test('小地圖：師／店／任／安／宿欄位齊全，questTarget 依玩家任務動態標記', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const U = w.d.ui;

  // 主線第 1 步目標：村中廣場（村長）
  const dyn = U.zoneMap('village', p);
  const target = dyn.rooms.find((r) => r.id === 'village/square');
  assert.equal(target?.questTarget, true, '村中廣場是動態任務目標');
  assert.equal(target?.hasQuest, true, '動態目標也顯示「任」');
  assert.equal(U.zoneMap('village').rooms.find((r) => r.id === 'village/square')?.questTarget, false, '無 player 時不標動態目標');
  assert.equal(U.zoneMap('village').rooms.find((r) => r.id === 'village/square')?.hasQuest, false);

  // 舊呼叫相容：所有房間都有五種圖示欄位
  for (const zone of ['village', 'capital', 'w-fengyun']) {
    for (const r of U.zoneMap(zone).rooms) {
      for (const k of ['safe', 'hasMaster', 'hasShop', 'hasQuest', 'inn', 'questTarget']) assert.equal(typeof r[k], 'boolean', `${zone}/${r.id}.${k} 是布林`);
    }
  }
  const cap = U.zoneMap('capital');
  assert.ok(cap.rooms.some((r) => r.hasMaster), '有「師」');
  assert.ok(cap.rooms.some((r) => r.hasShop), '有「店」');
  assert.ok(cap.rooms.some((r) => r.hasQuest), '有「任」');
  assert.ok(U.zoneMap('village').rooms.some((r) => r.safe), '有「安」');
  assert.ok(cap.rooms.some((r) => r.inn), '有「宿」');

  // 劇情目標也動態標記
  p.quests.lines['w-fengyun'] = { step: 0, n: 0 };
  const fy = U.zoneMap('w-fengyun', p);
  assert.equal(fy.rooms.find((r) => r.id === 'w-fengyun/ring-earth')?.questTarget, true, '黃衣室為劇情目標');
  assert.equal(U.map(p)?.zone, 'village', 'map(p) 仍回傳玩家所在區域（此處 p 仍在村中廣場）');
});

test('next：固定三項（主線／最適支線／下一系統），並保留 portal／星墜村舊行為', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const oldPower = w.d.skills.power;
  try {
    let tips = w.d.guide.next(p);
    assert.equal(tips.length, 3, '固定三項');
    assert.match(tips[0], /主線下一步/);
    assert.match(tips[2], /原版復刻系統/);
    assert.match(tips[2], /features/);
    const early = tips.join('\n');
    assert.ok(!/portal/.test(early), '新角色不應被叫去異界');
    assert.match(early, /星墜村/);

    w.d.skills.power = () => 50;
    tips = w.d.guide.next(p);
    assert.equal(tips.length, 3);
    assert.match(tips[0], /主線下一步/);
    assert.match(tips[1], /推薦支線/);
    assert.match(tips[1], /portal \w+/);
    const line = [...w.d.story.lines.values()].find((l) => tips[1].includes(l.title));
    assert.ok(line, '② 推薦支線要出現某條未解劇情標題');
    p.quests.linesDone ||= [];
    p.quests.linesDone.push(line.id);
    assert.ok(!w.d.guide.next(p).join('\n').includes(line.title), '已完成的支線不再推薦');
    assert.match(w.d.guide.next(p)[2], /原版復刻系統|已解鎖|Lv\d+/);
    // ③ 依實力挑「剛解鎖」的系統：60 式神、150 改裝、250 兵器譜
    w.d.skills.power = () => 60;
    assert.match(w.d.guide.next(p)[2], /式神/);
    w.d.skills.power = () => 150;
    assert.match(w.d.guide.next(p)[2], /MH 改裝/);
    w.d.skills.power = () => 250;
    assert.match(w.d.guide.next(p)[2], /兵器譜|古龍/);
  } finally {
    w.d.skills.power = oldPower;
  }
});

test('features：已解鎖／未解鎖／規劃中、travel 入口與詳情；featuresSeen 持久欄位', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const oldPower = w.d.skills.power;
  try {
    assert.ok(w.cmds.has('features'), 'features 指令已註冊');
    assert.ok(w.cmds.get('features').aliases.includes('功能'));
    assert.ok(w.cmds.get('features').aliases.includes('系統總覽'));

    w.d.skills.power = () => 5;
    let low = strip(w.d.guide.features(p));
    assert.match(low, /已解鎖/);
    assert.match(low, /未解鎖/);
    assert.match(low, /規劃中／尚未開放/);
    assert.match(low, /exam/);
    assert.match(low, /alchemy/);
    assert.match(low, /travel/);
    const lowEsc = strip(w.d.guide.features(p, 'escort'));
    assert.match(lowEsc, /未解鎖/);
    assert.match(lowEsc, /需要 Lv40/);

    w.d.skills.power = () => 200;
    const hi = strip(w.d.guide.features(p));
    assert.match(hi, /已解鎖/);
    assert.match(hi, /押鏢 escort/);
    assert.match(hi, /MH 改裝 refit/);
    assert.match(hi, /Fatima 同步共鳴 resonance/);
    assert.match(hi, /travel 福威鏢局/);
    assert.match(hi, /travel 機庫/);
    assert.match(hi, /KOK 二轉職業樹/);
    assert.match(hi, /開鎖 search/);
    assert.match(hi, /規劃中／尚未開放/);
    assert.ok(!/✔ 押鏢 escort/.test(hi) || hi.includes('押鏢 escort'), '押鏢已列在已解鎖');

    const esc = strip(w.d.guide.features(p, 'escort'));
    assert.match(esc, /狀態：已解鎖/);
    assert.match(esc, /入口：escort/);
    assert.match(esc, /前往：travel 福威鏢局/);
    assert.ok(p.featuresSeen.includes('escort'), '看詳情會記到 featuresSeen');
    assert.match(strip(w.d.guide.features(p, 'exam')), /規劃中／尚未開放/);
    assert.match(strip(w.d.guide.features(p, 'no-such-system')), /沒有這個系統代號/);

    const cmd = strip(await c.cmd('features escort'));
    assert.match(cmd, /押鏢 escort/);
    assert.match(cmd, /狀態：已解鎖/);
    const cmd2 = strip(await c.cmd('功能'));
    assert.match(cmd2, /原版復刻系統總覽/);
  } finally {
    w.d.skills.power = oldPower;
  }
});

test('help guide／help features／目錄：攻略總覽與系統總覽可查', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const guide = strip(await c.cmd('help guide'));
  assert.match(guide, /攻略總覽/);
  assert.match(guide, /任務卡四欄|位置與導航/);
  assert.match(guide, /features/);
  assert.match(guide, /HINTS|首次提示/);
  assert.match(guide, /NPC 標記|!/);
  const feat = strip(await c.cmd('help features'));
  assert.match(feat, /原版復刻系統總覽/);
  assert.match(feat, /features escort/);
  assert.match(feat, /規劃中/);
  const idx = strip(await c.cmd('help'));
  assert.match(idx, /features\s+原版復刻系統總覽/);
  assert.match(idx, /guide\s+攻略/);
});

test('HINTS：tick 依等級／狀態首次觸發一次，至少 10 個高價值提示；set hints off 可關', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const oldPower = w.d.skills.power;
  try {
    // 型錄涵蓋規劃中系統（誠實標示），以及已實作提示
    for (const k of ['features', 'duel', 'sectContrib', 'forge', 'escort', 'hubo', 'meridian', 'shikigami', 'track', 'treasure', 'jobtree', 'enchant', 'refit', 'formation', 'resonance', 'ranking', 'gulong', 'poem', 'mine', 'exam', 'alchemy', 'kaiguang', 'demonize', 'pray', 'build', 'promote', 'avatar', 'play', 'arts', 'alignment', 'planned']) {
      assert.ok(w.d.guide.hints[k], `HINTS.${k} 存在`);
    }
    w.d.skills.power = () => 300;
    p.hintsSeen = [];
    p.featuresSeen = [];
    const fired = w.d.guide.tick(p);
    assert.ok(fired.length >= 10, `一次 tick 至少觸發 10 個高價值提示（實際 ${fired.length}）`);
    for (const k of ['features', 'duel', 'forge', 'escort', 'hubo', 'meridian', 'shikigami', 'track', 'treasure', 'jobtree', 'enchant', 'refit', 'formation', 'resonance', 'ranking', 'gulong']) {
      assert.ok(fired.includes(k), `tick 應觸發 ${k}`);
    }
    assert.equal(new Set(p.hintsSeen).size, p.hintsSeen.length, 'hintsSeen 不重複');
    assert.ok(p.featuresSeen.includes('escort') && p.featuresSeen.includes('refit'));
    assert.deepEqual(w.d.guide.tick(p), [], '已觸發過不再重複');
    assert.equal(w.d.guide.enter(p, p.room()).length, 0, 'enter hook 也不再重複');

    await c.cmd('set hints off');
    p.hintsSeen = [];
    assert.deepEqual(w.d.guide.tick(p), [], 'set hints off 時 tick 不觸發');
    await c.cmd('set hints on');
    const fired2 = w.d.guide.tick(p);
    assert.ok(fired2.length >= 10, '重新開啟 hints 後可觸發');
  } finally {
    w.d.skills.power = oldPower;
  }
});

test('整合：world.validate() 乾淨、四欄不影響既有任務資料', async () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() == []');
  const c = await newChar(w);
  const p = c.player;
  p.quests.lines['w-fengyun'] = { step: 0, n: 0 };
  const q = w.d.ui.quest(p);
  assert.ok(Array.isArray(q.entries));
  for (const e of q.entries.filter((x) => ['main', 'story', 'sect'].includes(x.kind))) {
    assert.ok(e.guide && typeof e.guide === 'object', `${e.kind} 有結構化 guide`);
    assert.ok(typeof e.guide.location === 'string');
  }
  assert.ok(w.d.story.lines.has('w-fengyun'));
  assert.ok(w.d.guide.featureData.length >= 15);
  assert.ok(w.d.guide.plannedFeatures.length >= 8);
});

// v81：古龍主要正反派與相關人物補齊（w-fengyun 及古龍專線）＋ w-fengyun side 去重多樣化。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

const NEW_ROOM_KEYS = ['xingyun-hall', 'hua-fang', 'yihua-palace', 'bat-island-hall', 'shenshui-palace', 'damo-palace', 'taiping-mansion', 'jinpeng-hall'];
const NEW_CHARS = [
  ['guo-songyang', '郭嵩陽', 240, 'rite-hall'],
  ['lin-xianer', '林仙兒', 135, 'xingyun-hall'],
  ['long-xiaoyun', '龍嘯雲', 175, 'xingyun-hall'],
  ['sikong-zhaxing', '司空摘星', 220, 'cloud-ladder'],
  ['gong-jiu', '宮九', 290, 'taiping-mansion'],
  ['mu-daoren', '木道人', 275, 'rite-hall'],
  ['laoshi-heshang', '老實和尚', 275, 'stands'],
  ['huo-xiu', '霍休', 265, 'jinpeng-hall'],
  ['chu-liuxiang', '楚留香', 295, 'hua-fang'],
  ['hu-tiehua', '胡鐵花', 240, 'hua-fang'],
  ['shuimu-yinji', '水母陰姬', 310, 'shenshui-palace'],
  ['shi-guanyin', '石觀音', 285, 'damo-palace'],
  ['yuan-suiyun', '原隨雲', 270, 'bat-island-hall'],
  ['yan-nantian', '燕南天', 335, 'ring-man'],
  ['yao-yue', '邀月', 315, 'yihua-palace'],
  ['lian-xing', '憐星', 295, 'yihua-palace'],
  ['xiao-yuer', '小魚兒', 235, 'yihua-palace'],
  ['hua-wuque', '花無缺', 245, 'yihua-palace'],
  ['meng-xinghun', '孟星魂', 220, 'cloud-ladder'],
];
const TABLE21 = [
  ['郭嵩陽', 240], ['林仙兒', 135], ['龍嘯雲', 175], ['花滿樓', 255], ['司空摘星', 220],
  ['宮九', 290], ['木道人', 275], ['老實和尚', 275], ['霍休', 265], ['楚留香', 295],
  ['胡鐵花', 240], ['水母陰姬', 310], ['石觀音', 285], ['原隨雲', 270], ['燕南天', 335],
  ['邀月', 315], ['憐星', 295], ['小魚兒', 235], ['花無缺', 245], ['孟星魂', 220], ['阿飛', 260],
];
const OLD7 = {
  'w-fengyun/elder': 310, 'w-fengyun/ling-suqiu': 305, 'w-fengyun/heaven-champ': 295,
  'w-fengyun/earth-champ': 265, 'w-fengyun/man-champ': 305, 'w-fengyun/pass-lord': 300,
  'w-fengyun/duan': 285,
};

const OPP = { north: 'south', south: 'north', east: 'west', west: 'east', up: 'down', down: 'up' };

function reachable(w) {
  const seen = new Set(['w-fengyun/entry']);
  const q = ['w-fengyun/entry'];
  while (q.length) {
    const id = q.shift();
    const r = w.room(id);
    if (!r) continue;
    for (const to of Object.values(r.exits || {})) {
      if (!to.startsWith('w-fengyun/') || seen.has(to) || !w.room(to)) continue;
      seen.add(to);
      q.push(to);
    }
  }
  return seen;
}

function startLine(w, p, line) {
  w.d.story.ensure(p);
  w.d.story.onAsk(p, { protoId: line.giver }, String(line.topic).split('|')[0]);
  assert.ok(p.quests.lines[line.id], `劇情 ${line.id} 應可由 giver 接取`);
}

function drive(w, p, g) {
  if (g.type === 'ask') w.d.story.onAsk(p, { protoId: g.npc }, String(g.topic).split('|')[0]);
  else if (g.type === 'enter') w.d.story.onEnter(p, w.room(g.room));
  else if (g.type === 'duel') w.d.story.onSparWin(p, { protoId: g.target });
  else if (g.type === 'kill') w.d.story.onKill(p, { protoId: g.target });
  else if (g.type === 'collect') {
    const need = (g.count || 1) - p.inv.filter((o) => o.protoId === g.item).length;
    for (let i = 0; i < Math.max(0, need); i++) w.clone(g.item).moveTo(p);
    w.d.story.onGet(p);
  } else if (g.type === 'give') {
    let it = p.inv.find((o) => o.protoId === g.item && !o.equipped);
    if (!it) { it = w.clone(g.item); it.moveTo(p); }
    assert.ok(w.d.story.onGive(p, { protoId: g.npc }, it), `give ${g.item} → ${g.npc} 應被接受`);
  } else throw new Error(`未支援 goal type ${g.type}`);
}

function walkStory(w, p, line) {
  startLine(w, p, line);
  for (let i = 0; i < line.steps.length; i++) {
    if (p.quests.lines[line.id]?.step !== i) continue;
    drive(w, p, line.steps[i].goal);
    if (i < line.steps.length - 1) assert.equal(p.quests.lines[line.id]?.step, i + 1, `${line.id} 第 ${i + 1} 步應推進`);
    else assert.ok(p.quests.linesDone.includes(line.id), `${line.id} 應完成`);
  }
}

test('地圖：8 間新特色房存在、互逆、可達、details／spawn 齊全、description 含方向', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  assert.equal([...w.rooms.values()].filter((r) => r.zone === 'w-fengyun').length, 70, 'w-fengyun 共 70 房（58＋練功區 12）');
  const seen = reachable(w);
  for (const key of NEW_ROOM_KEYS) {
    const id = `w-fengyun/${key}`;
    const r = w.room(id);
    assert.ok(r, `${key} 存在`);
    assert.ok(r.details && Object.keys(r.details).length >= 2, `${key} 至少 2 個 details`);
    assert.ok((r.spawns || []).length >= 1, `${key} 至少 1 個 spawn`);
    assert.ok(seen.has(id), `${key} 可由 entry 抵達`);
    for (const [dir, to] of Object.entries(r.exits || {})) {
      const back = w.room(to)?.exits?.[OPP[dir]];
      assert.equal(back, id, `${key}.${dir} → ${to} 必須互逆`);
    }
  }
  assert.equal(w.room('w-fengyun/tea-pavilion').exits.south, 'w-fengyun/hua-fang');
  assert.equal(w.room('w-fengyun/xingyun-hall').exits.north, 'w-fengyun/bat-island-hall');
  assert.equal(w.room('w-fengyun/xingyun-hall').exits.south, 'w-fengyun/sutra-pavilion');
  assert.equal(w.room('w-fengyun/yihua-palace').exits.west, 'w-fengyun/ring-man');
  assert.equal(w.room('w-fengyun/hua-fang').exits.east, 'w-fengyun/shenshui-palace');
  assert.equal(w.room('w-fengyun/shenshui-palace').exits.west, 'w-fengyun/hua-fang');
  assert.equal(w.room('w-fengyun/damo-palace').exits.south, 'w-fengyun/train-83');
  assert.equal(w.room('w-fengyun/taiping-mansion').exits.north, 'w-fengyun/gate-plaza');
  assert.equal(w.room('w-fengyun/jinpeng-hall').exits.north, 'w-fengyun/entry');
});

test('19 位新古龍人物：等級／房間／武功／2 招 abilities／ask／專屬兵器掉落／spar；名字不與模擬玩家互含', () => {
  const w = makeWorld();
  const simNames = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'sim').map((p) => p.name);
  const bossKeys = new Set(['long-xiaoyun', 'gong-jiu', 'huo-xiu', 'shi-guanyin', 'yuan-suiyun', 'yan-nantian', 'yao-yue', 'shuimu-yinji']);
  for (const [key, name, level, room] of NEW_CHARS) {
    const id = `w-fengyun/${key}`;
    const p = w.protos.get(id);
    assert.ok(p, `${id}（${name}）存在`);
    assert.equal(p.name, name);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
    assert.equal(w.d.nav.spawnRoomOf(id), `w-fengyun/${room}`, `${name} 生於 ${room}`);
    assert.ok(w.room(`w-fengyun/${room}`).spawns.some((s) => s.id === id), `${name} 有 spawn`);
    assert.ok(p.desc && p.desc.length >= 35, `${name} 有足夠 desc`);
    assert.ok(p.ids && p.ids.length >= 2, `${name} 有 ids`);
    assert.ok(p.skills && Object.keys(p.skills).length >= 4, `${name} 有武功`);
    assert.equal(p.abilities?.length, 2, `${name} 有 2 招 abilities`);
    assert.ok(p.abilities.every((a) => a.name && a.kind && a.msg), `${name} abilities 完整`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${name} 至少 3 個 ask 主題`);
    assert.ok(p.chat?.lines?.length >= 2, `${name} 有 chat`);
    assert.ok(p.weapon && w.protos.get(`w-fengyun/${p.weapon}`), `${name} 兵器存在`);
    const wid = `w-fengyun/${p.weapon}`;
    assert.ok((p.drops || []).some((d) => w.resolveId('w-fengyun', d.item) === wid && d.chance === 1), `${name} 100% 掉專屬兵器`);
    assert.ok((p.flags || []).includes('spar'), `${name} 有 spar`);
    if (bossKeys.has(key)) assert.ok((p.flags || []).includes('boss'), `${name} 是 Boss`);
    for (const s of simNames) {
      assert.ok(!p.name.includes(s) && !s.includes(p.name), `${name} 不可與模擬玩家「${s}」互含`);
    }
  }
});

test('表格 21 位古龍人物全部在列（含水母陰姬別名）、既有古龍 7 人與花滿樓／阿飛／孫小紅等級正確', () => {
  const w = makeWorld();
  const fengyunNpcs = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'w-fengyun');
  for (const [name, level] of TABLE21) {
    const p = fengyunNpcs.find((x) => x.name === name || x.title?.includes(name) || (x.ids || []).includes(name));
    assert.ok(p, `古龍人物 ${name} 存在（name 或 title／ids）`);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
  }
  const shuimu = fengyunNpcs.find((p) => p.name === '水母陰姬');
  assert.ok(shuimu.title.includes('水母宮主') && shuimu.ids.includes('水母宮主'), '水母陰姬以 title／ids 保留水母宮主別名');
  for (const [id, level] of Object.entries(OLD7)) assert.equal(w.protos.get(id)?.level, level, `${id} 等級 ${level}`);
  assert.equal(w.protos.get('w-fengyun/hua-manlou').level, 255);
  assert.equal(w.protos.get('w-fengyun/afei').level, 260);
  assert.equal(w.protos.get('w-fengyun/sun-xiaohong').level, 230);
  assert.ok(fengyunNpcs.length >= 29, `古龍線人物至少 29 位（實際 ${fengyunNpcs.length}）`);
});

test('新武學／秘笈：嫁衣神功、明玉功、移花接玉已注入 skills 與秘笈，可 study、enable 並施展 performs', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.jing = 99999;
  p.skills.literate = 20;
  p.skills.force = 100;
  p.skills.unarmed = 100;
  const defs = [
    ['w-fengyun/jiayi-shengong-manual', 'jiayi-shengong', '嫁衣神功', 'force', '嫁衣真氣'],
    ['w-fengyun/mingyu-gong-manual', 'mingyu-gong', '明玉功', 'force', '明玉真氣'],
    ['w-fengyun/yihua-jieyu-manual', 'yihua-jieyu', '移花接玉', 'unarmed', '移花接玉'],
  ];
  const target = w.clone('w-fengyun/yan-nantian');
  target.moveTo(p.room());
  for (const [bookId, artId, artName, cat, perfName] of defs) {
    const book = w.protos.get(bookId);
    assert.ok(book && book.type === 'book' && book.book?.skill === artId, `${bookId} 秘笈存在`);
    assert.ok(w.d.skills.def(artId), `${artName} 技能已注入`);
    assert.ok((w.d.skills.def(artId).performs || {}) && Object.keys(w.d.skills.def(artId).performs).length >= 2, `${artName} 至少 2 個 performs`);
    const it = w.clone(bookId);
    it.moveTo(p);
    p.jing = 99999;
    p.neili = 99999;
    const out = strip(await c.cmd(`study ${it.name} 20`));
    assert.ok((p.skills[artId] || 0) > 0, `${artName} 可 study 習得（${out.slice(0, 60)}）`);
    p.skills[artId] = 70;
    target.hp = 9999;
    const en = strip(await c.cmd(`enable ${cat} ${artId}`));
    assert.match(en, /主技能|激發|已經/, `${artName} 可 enable（${en.slice(0, 60)}）`);
    const pf = strip(await c.cmd(`perform ${perfName} 燕南天`));
    assert.match(pf, new RegExp(perfName), `可施展 ${perfName}：${pf.slice(0, 100)}`);
    for (const l of [...p.room().livings()]) if (l !== p && l !== target && l.dead) w.removeLiving(l);
  }
  const yan = w.protos.get('w-fengyun/yan-nantian');
  assert.ok(yan.drops.some((d) => w.resolveId('w-fengyun', d.item) === 'w-fengyun/jiayi-shengong-manual'), '燕南天掉嫁衣神功秘笈');
  const yao = w.protos.get('w-fengyun/yao-yue');
  assert.ok(yao.drops.some((d) => w.resolveId('w-fengyun', d.item) === 'w-fengyun/mingyu-gong-manual'), '邀月掉明玉功秘笈');
  assert.ok(yao.drops.some((d) => w.resolveId('w-fengyun', d.item) === 'w-fengyun/yihua-jieyu-manual'), '邀月掉移花接玉掌譜');
});

test('3 條新古龍故事：5–7 步、giver／ask 可達、walkStory 完整走完並拿稱號與新秘笈', async () => {
  const w = makeWorld();
  const S = w.d.story;
  const specs = [
    ['w-fengyun-xingyun', 'w-fengyun/ling-suqi', 'w-fengyun/ling-suqiu', '興雲破局', 'w-fengyun/xiaoli-feidao-manual', 240, 300],
    ['w-fengyun-jinpeng', 'w-fengyun/duan', 'w-fengyun/duan', '金鵬破局', 'w-fengyun/lingxi-yizhi-manual', 250, 300],
    ['w-fengyun-xiangshuai', 'w-fengyun/chu-liuxiang', 'w-fengyun/chu-liuxiang', '蝙蝠島破局', 'w-fengyun/mingyu-gong-manual', 270, 310],
  ];
  const seenRooms = reachable(w);
  for (const [id, , giver, title, item, min, max] of specs) {
    const line = S.lines.get(id);
    assert.ok(line, `${id} 存在`);
    assert.equal(line.giver, giver, `${id} giver`);
    assert.equal(line.min, min);
    assert.ok(line.levels && line.levels.startsWith(String(min)));
    assert.ok(line.steps.length >= 5 && line.steps.length <= 7, `${id} 步數 5–7`);
    assert.ok(seenRooms.has(w.d.nav.spawnRoomOf(giver)), `${id} giver 房可達`);
    for (const st of line.steps) {
      if (st.goal.type === 'ask') assert.ok(seenRooms.has(w.d.nav.spawnRoomOf(st.goal.npc)), `${id} ask ${st.goal.npc} 可達`);
      if (st.goal.type === 'enter') assert.ok(seenRooms.has(st.goal.room), `${id} enter ${st.goal.room} 可達`);
    }
    assert.ok(line.steps.some((s) => s.goal.type === 'ask'), `${id} 含 ask`);
    assert.ok(line.steps.some((s) => s.goal.type === 'enter'), `${id} 含 enter`);
    assert.ok(line.steps.some((s) => s.goal.type === 'duel'), `${id} 含 duel`);
    const c = await newChar(w);
    const p = c.player;
    p.levels = { n: 1 };
    walkStory(w, p, line);
    assert.ok(p.titles.includes(title), `${id} 取得稱號 ${title}`);
    assert.ok(p.inv.some((o) => o.protoId === item), `${id} 獎勵 ${item}`);
  }
});

test('w-fengyun 3 條 side 去重＋多樣化：不再用 earth/man/heaven，三種節奏、新守護者、保留原獎勵', async () => {
  const w = makeWorld();
  const S = w.d.story;
  const weapon = S.lines.get('w-fengyun-side-weapon');
  const armor = S.lines.get('w-fengyun-side-armor');
  const book = S.lines.get('w-fengyun-side-book');
  assert.ok(weapon && armor && book);
  for (const l of [weapon, armor, book]) {
    for (const s of l.steps) {
      assert.ok(!['w-fengyun/earth-champ', 'w-fengyun/man-champ', 'w-fengyun/heaven-champ'].includes(s.goal.target), `${l.id} 不再用舊 target`);
    }
  }
  // weapon：ask → collect 材料 → give 鐵匠（無 duel）
  assert.deepEqual(weapon.steps.map((s) => s.goal.type), ['ask', 'collect', 'give']);
  assert.equal(weapon.steps[2].goal.npc, 'w-fengyun/forge-master');
  // armor：ask → collect 秘寶 → duel 新守衛石觀音
  assert.deepEqual(armor.steps.map((s) => s.goal.type), ['ask', 'collect', 'duel']);
  assert.equal(armor.steps[2].goal.target, 'w-fengyun/shi-guanyin');
  // book：ask → enter 隱密地標 → duel 新守護者宮九
  assert.deepEqual(book.steps.map((s) => s.goal.type), ['ask', 'enter', 'duel']);
  assert.equal(book.steps[2].goal.target, 'w-fengyun/gong-jiu');
  const rewards = [
    [weapon, 'w-fengyun/shadowless-sword'],
    [armor, 'w-fengyun/iron-bracers'],
    [book, 'w-fengyun/side-locking-manual'],
  ];
  for (const [line, item] of rewards) {
    assert.ok(line.steps.some((s) => (s.reward?.items || []).includes(item)), `${line.id} 保留原獎勵 ${item}`);
  }
  for (const line of [weapon, armor, book]) {
    const c = await newChar(w);
    walkStory(w, c.player, line);
  }
});

test('w-fengyun 全故事 kill／duel／survive 目標唯一；七武屠龍改用新守護者水母陰姬、邀月', () => {
  const w = makeWorld();
  const S = w.d.story;
  const fengyun = [...S.lines.values()].filter((l) => l.zone === 'w-fengyun');
  const seen = new Map();
  for (const l of fengyun) {
    for (const s of l.steps) {
      if (!['kill', 'duel', 'survive'].includes(s.goal.type)) continue;
      const t = s.goal.target;
      assert.ok(t, `${l.id} 的 ${s.goal.type} 有 target`);
      if (seen.has(t)) assert.fail(`w-fengyun 重複目標 ${t}：${seen.get(t)} 與 ${l.id}`);
      seen.set(t, l.id);
    }
  }
  assert.ok(seen.size >= 20, `w-fengyun 至少有 20 個唯一戰鬥目標（實際 ${seen.size}）`);
  assert.equal(seen.get('w-fengyun/shuimu-yinji'), 'w-fengyun-tulong');
  assert.equal(seen.get('w-fengyun/yao-yue'), 'w-fengyun-tulong');
  assert.equal(seen.has('w-fengyun/jue-wushen'), true);
  assert.equal(seen.get('w-fengyun/jue-wushen'), 'w-fengyun-zhengyi', '絕無神只留在正邪線');
  assert.equal(seen.get('w-fengyun/di-shitian'), 'w-fengyun-tianmen', '帝釋天只留在天門線');
  const tulong = S.lines.get('w-fengyun-tulong');
  assert.deepEqual(tulong.steps.map((s) => s.goal.type), ['ask', 'ask', 'ask', 'enter', 'kill', 'collect', 'duel', 'duel']);
  assert.deepEqual(tulong.steps.slice(6).map((s) => s.goal.target), ['w-fengyun/shuimu-yinji', 'w-fengyun/yao-yue']);
});

test('全故事 kill／duel／survive 掃描：w-fengyun 部分無重複；新角色不當其他 zone 故事重複目標', () => {
  const w = makeWorld();
  const S = w.d.story;
  const fengyunTargets = new Set();
  for (const l of S.lines.values()) {
    for (const s of l.steps) {
      if (['kill', 'duel', 'survive'].includes(s.goal.type) && s.goal.target?.startsWith('w-fengyun/')) fengyunTargets.add(s.goal.target);
    }
  }
  for (const t of fengyunTargets) {
    const owners = [...S.lines.values()].filter((l) => l.zone !== 'w-fengyun' && l.steps.some((s) => ['kill', 'duel', 'survive'].includes(s.goal.type) && s.goal.target === t));
    assert.deepEqual(owners.map((l) => l.id), [], `w-fengyun 目標 ${t} 不應被其他 zone 故事使用`);
  }
  // 新故事與三條 side 的目標不可互相重複。
  const newIds = ['w-fengyun-xingyun', 'w-fengyun-jinpeng', 'w-fengyun-xiangshuai', 'w-fengyun-side-armor', 'w-fengyun-side-book'];
  const ts = newIds.flatMap((id) => S.lines.get(id).steps.filter((s) => ['kill', 'duel', 'survive'].includes(s.goal.type)).map((s) => `${id}:${s.goal.target}`));
  const targets = ts.map((x) => x.split(':')[1]);
  assert.equal(new Set(targets).size, targets.length, '新 3 故事與 side 的戰鬥目標不重複');
});

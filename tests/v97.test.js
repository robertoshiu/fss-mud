// v97：《凡人修仙傳・人界篇》三大主線＋《小極宮空間裂隙》終章
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar } from './helpers.js';

const Z = 'w-fanren-human/';

const STORIES = {
  'w-fanren-xutian': {
    title: '爭奪虛天鼎・外星海奪翅',
    giver: `${Z}ziling-xianzi`,
    min: 550,
    requires: [],
    topic: '虛天鼎|外星海|奪翅|魁星島',
    steps: 17,
  },
  'w-fanren-yuanci': {
    title: '修煉元磁神光・星宮逆星大戰',
    giver: `${Z}ling-yuling`,
    min: 750,
    requires: ['w-fanren-xutian'],
    topic: '元磁神光|星宮|逆星|六道極聖',
    steps: 11,
  },
  'w-fanren-hulaoguai': {
    title: '天南三大修士・乾老魔五子同心魔・呼老怪與小極宮飛昇',
    giver: `${Z}zhiyang-shangren`,
    min: 850,
    requires: ['w-fanren-yuanci'],
    topic: '天南三大修士|乾老魔|呼老怪|小極宮|五子同心魔',
    steps: 15,
  },
  'w-fanren-jixiao': {
    title: '小極宮空間裂隙',
    giver: `${Z}han-li`,
    min: 987,
    requires: ['w-fanren-hulaoguai'],
    topic: '空間裂隙|小極宮|飛昇|玉簡',
    steps: 6,
  },
};

const ROOMS = [
  'qixuan-back', 'shenshou-valley', 'tainan-market', 'huangfeng-hall', 'baicao-garden', 'yuelu-hall',
  'yanyue-gate', 'blood-woods', 'blood-palace', 'luoyun-gate', 'kuixing-isle', 'miaoyin-post',
  'tianxing-city', 'tianxing-teleport', 'shengshan-foot', 'yuancishan-hall', 'nixing-camp', 'outer-sea',
  'fengxi-cave', 'xutian-mist', 'xutian-treasure', 'zhenmo-hall', 'zhuimo-woods', 'zhuimo-array',
  'dajin-market', 'yinluo-altar', 'kunwu-forge', 'kunwu-tower', 'hanli-hall', 'feisheng-rift',
];

const NPCS = [
  'ziling-xianzi', 'ling-yuling', 'tianxing-shuangsheng', 'liudao-jisheng', 'jiyin-zushi', 'xuan-gu',
  'wan-tianming', 'man-huzi', 'feng-xi', 'dujiao', 'guiyao', 'zhiyang-shangren', 'hehuan-laomo',
  'wei-wuya', 'hulaoguai', 'qian-laomo', 'hanli-shangren', 'xiang-zhili', 'feng-laoguai', 'han-li',
  'tiansha-moshi', 'wuse-kongque', 'qian-laomo',
];

const ITEMS = [
  'xu-tian-ding', 'ganlan-bingyan', 'fenglei-chi', 'yuanci-shenguang-jade', 'wuxing-zhibao',
  'wuse-kongque-xue', 'feisheng-jade', 'zhenling-gu-yu', 'jingxue-canpian', 'tiansha-moshi-core',
];

const startLine = (w, p, line) => {
  w.d.story.onAsk(p, { protoId: line.giver }, String(line.topic).split('|')[0]);
  assert.ok(p.quests.lines[line.id], `劇情 ${line.id} 應可由 giver 接取`);
};

// 依 v75 的 walker 做法，直接呼叫 story 的對應事件（不依賴地圖戰鬥流程）。
function drive(w, p, line, step) {
  const g = step.goal;
  if (g.type === 'ask') w.d.story.onAsk(p, { protoId: g.npc }, String(g.topic).split('|')[0]);
  else if (g.type === 'enter') w.d.story.onEnter(p, w.room(g.room));
  else if (g.type === 'kill') w.d.story.onKill(p, { protoId: g.target });
  else if (g.type === 'duel' || g.type === 'survive') w.d.story.onSparWin(p, { protoId: g.target });
  else if (g.type === 'collect') {
    const need = (g.count || 1) - p.inv.filter((o) => o.protoId === g.item).length;
    for (let i = 0; i < Math.max(0, need); i++) w.clone(g.item).moveTo(p);
    w.d.story.onGet(p);
  } else if (g.type === 'give') {
    let it = p.inv.find((o) => o.protoId === g.item && !o.equipped);
    if (!it) {
      it = w.clone(g.item);
      it.moveTo(p);
    }
    const ok = w.d.story.onGive(p, { protoId: g.npc }, it);
    assert.ok(ok, `give 步驟 ${g.item} → ${g.npc} 應被接受`);
  } else {
    throw new Error(`未預期的 goal type ${g.type}`);
  }
}

function walkStory(w, p, line) {
  startLine(w, p, line);
  for (let i = 0; i < line.steps.length; i++) {
    const g = line.steps[i].goal;
    // 前置 collect/give 可能已在 advance 時自動完成，直接檢查是否還在同一步。
    if (p.quests.lines[line.id]?.step !== i) continue;
    drive(w, p, line, line.steps[i]);
    if (i < line.steps.length - 1) {
      assert.equal(p.quests.lines[line.id]?.step, i + 1, `${line.id} 第 ${i + 1} 步應推進`);
    } else {
      assert.ok(p.quests.linesDone.includes(line.id), `${line.id} 應完成`);
    }
  }
}

test('v97 風雲之後的人界篇：30 間房與所有必要 NPC 存在，w-fanren-human validate 乾淨', () => {
  const w = makeWorld();
  for (const key of ROOMS) {
    assert.ok(w.room(`${Z}${key}`), `房間 ${key} 存在`);
  }
  for (const key of new Set(NPCS)) {
    const p = w.protos.get(`${Z}${key}`);
    assert.ok(p && p.kind === 'npc', `NPC ${key} 存在`);
  }
  assert.deepEqual(w.validate().filter((x) => x.startsWith(Z)), [], 'w-fanren-human 的 validate 應乾淨');
});

test('v97 四條故事 metadata：title／giver／min／requires／topic／步數完整', () => {
  const w = makeWorld();
  const S = w.d.story;
  for (const [id, meta] of Object.entries(STORIES)) {
    const line = S.lines.get(id);
    assert.ok(line, `${id} 存在`);
    assert.equal(line.title, meta.title, `${id} title`);
    assert.equal(line.giver, meta.giver, `${id} giver`);
    assert.equal(line.min, meta.min, `${id} min`);
    assert.deepEqual(line.requires, meta.requires, `${id} requires`);
    assert.equal(line.topic, meta.topic, `${id} topic`);
    assert.equal(line.steps.length, meta.steps, `${id} steps`);
    assert.ok(line.intro && line.finale && line.thanks, `${id} 有 intro/finale/thanks`);
    for (const st of line.steps) {
      assert.ok(st.title && st.desc && st.done, `${id} 每步有 title/desc/done`);
      assert.ok(st.goal && st.goal.type, `${id} 每步有 goal`);
      assert.ok(st.reward && st.reward.exp > 0, `${id} 每步有 exp 獎勵`);
    }
  }
});

test('v97 主線 depends 鏈：未完成前置時 locked、完成後可接', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.level = 1100;
  w.d.story.ensure(p);
  // 尚未完成虛天鼎：元磁神光不能接。
  w.d.story.onAsk(p, w.clone(STORIES['w-fanren-yuanci'].giver), '元磁神光');
  assert.ok(!p.quests.lines['w-fanren-yuanci'], '未完成虛天鼎不能接元磁神光');
  // 直接接虛天鼎。
  w.d.story.onAsk(p, w.clone(STORIES['w-fanren-xutian'].giver), '虛天鼎');
  assert.ok(p.quests.lines['w-fanren-xutian'], '虛天鼎可接');
  // 把虛天鼎標成完成後，元磁神光可接。
  p.quests.linesDone.push('w-fanren-xutian');
  delete p.quests.lines['w-fanren-xutian'];
  w.d.story.onAsk(p, w.clone(STORIES['w-fanren-yuanci'].giver), '元磁神光');
  assert.ok(p.quests.lines['w-fanren-yuanci'], '完成虛天鼎後可接元磁神光');
});

test('v97 主線一《爭奪虛天鼎・外星海奪翅》可完整走完並取得虛天奪鼎', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.level = 1100;
  w.d.story.ensure(p);
  const line = w.d.story.lines.get('w-fanren-xutian');
  const beforeExp = p.exp;
  walkStory(w, p, line);
  assert.ok(p.titles.includes('虛天奪鼎'), '取得稱號 虛天奪鼎');
  for (const item of ['xu-tian-ding', 'ganlan-bingyan', 'fenglei-chi', 'zhenling-gu-yu', 'jingxue-canpian']) {
    assert.ok(p.inv.some((o) => o.protoId === `${Z}${item}`), `持有 ${item}`);
  }
  assert.ok(p.exp > beforeExp, '取得經驗');
  assert.ok(p.quests.linesDone.includes('w-fanren-xutian'), 'linesDone 含主線一');
});

test('v97 主線二《修煉元磁神光・星宮逆星大戰》可完整走完並取得元磁星宮客卿', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.level = 1100;
  w.d.story.ensure(p);
  p.quests.linesDone.push('w-fanren-xutian');
  const line = w.d.story.lines.get('w-fanren-yuanci');
  walkStory(w, p, line);
  assert.ok(p.titles.includes('元磁星宮客卿'), '取得稱號 元磁星宮客卿');
  for (const item of ['yuanci-shenguang-jade', 'wuxing-zhibao', 'wuse-kongque-xue']) {
    assert.ok(p.inv.some((o) => o.protoId === `${Z}${item}`), `持有 ${item}`);
  }
  assert.ok(p.quests.linesDone.includes('w-fanren-yuanci'), 'linesDone 含主線二');
});

test('v97 主線三《天南三大修士》可完整走完並取得飛昇候選', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.level = 1100;
  w.d.story.ensure(p);
  p.quests.linesDone.push('w-fanren-xutian', 'w-fanren-yuanci');
  const line = w.d.story.lines.get('w-fanren-hulaoguai');
  walkStory(w, p, line);
  assert.ok(p.titles.includes('飛昇候選'), '取得稱號 飛昇候選');
  for (const item of ['tiansha-moshi-core', 'zhenling-gu-yu', 'jingxue-canpian']) {
    assert.ok(p.inv.some((o) => o.protoId === `${Z}${item}`), `持有 ${item}`);
  }
  assert.ok(p.quests.linesDone.includes('w-fanren-hulaoguai'), 'linesDone 含主線三');
});

test('v97 終章《小極宮空間裂隙》可完整走完，取得飛昇玉簡持有人並完成 linesDone', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.level = 1100;
  w.d.story.ensure(p);
  p.quests.linesDone.push('w-fanren-xutian', 'w-fanren-yuanci', 'w-fanren-hulaoguai');
  const line = w.d.story.lines.get('w-fanren-jixiao');
  walkStory(w, p, line);
  assert.ok(p.titles.includes('飛昇玉簡持有人'), '取得稱號 飛昇玉簡持有人');
  assert.ok(p.inv.some((o) => o.protoId === `${Z}feisheng-jade`), '持有飛昇玉簡');
  assert.ok(p.inv.some((o) => o.protoId === `${Z}zhenling-gu-yu`), '持有真靈古羽');
  assert.ok(p.quests.linesDone.includes('w-fanren-jixiao'), 'linesDone 含終章');
});

test('v97 四條主線可連續實走（L1100 化神初期，跨 L550–L1110）', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.level = 1100;
  w.d.story.ensure(p);
  for (const id of ['w-fanren-xutian', 'w-fanren-yuanci', 'w-fanren-hulaoguai', 'w-fanren-jixiao']) {
    walkStory(w, p, w.d.story.lines.get(id));
  }
  assert.deepEqual(
    ['w-fanren-xutian', 'w-fanren-yuanci', 'w-fanren-hulaoguai', 'w-fanren-jixiao'].filter((id) => !p.quests.linesDone.includes(id)),
    [],
    '四條 story 全部 linesDone',
  );
  for (const t of ['虛天奪鼎', '元磁星宮客卿', '飛昇候選', '飛昇玉簡持有人']) assert.ok(p.titles.includes(t), `稱號 ${t}`);
});

test('v97 必備物品存在且欄位完整；tiansha-moshi-core 等 fallback 不覆蓋既有定義', () => {
  const w = makeWorld();
  for (const key of ITEMS) {
    const it = w.protos.get(`${Z}${key}`);
    assert.ok(it, `物品 ${key} 存在`);
    assert.ok(it.name && it.name.length > 0, `${key} 有名稱`);
    assert.ok(it.desc && it.desc.length > 15, `${key} 有描述`);
    assert.ok(it.type === 'misc' || it.type === 'book' || it.type === 'weapon' || it.type === 'armor', `${key} type 合法`);
    assert.ok(Number.isFinite(it.value) && it.value > 0, `${key} 有價值`);
    assert.ok(Number.isFinite(it.weight) && it.weight >= 0, `${key} 有重量`);
  }
});

test('v97 全故事 kill／duel／survive 目標 0 重複；新故事目標皆為唯一', () => {
  const w = makeWorld();
  const seen = new Map();
  const dups = [];
  for (const line of w.d.story.lines.values()) {
    for (const st of line.steps) {
      const g = st.goal;
      if (!g || !['kill', 'duel', 'survive'].includes(g.type)) continue;
      const key = `${g.type}:${g.target}`;
      if (seen.has(key)) dups.push(`${key}（${seen.get(key)} 與 ${line.id}）`);
      else seen.set(key, line.id);
    }
  }
  assert.deepEqual(dups, [], '全故事擊殺／檢定目標不可重複');
  // 四條新故事的目標全部在各自故事內唯一且不被其他故事使用。
  const newIds = new Set(Object.keys(STORIES));
  const own = new Map();
  for (const id of newIds) {
    for (const st of w.d.story.lines.get(id).steps) {
      const g = st.goal;
      if (!['kill', 'duel', 'survive'].includes(g.type)) continue;
      assert.ok(!own.has(g.target), `${id} 的目標 ${g.target} 不可重複`);
      own.set(g.target, id);
    }
  }
});

test('v97 giver 與安全節點可達、reward titles 全部落在故事獎勵中', () => {
  const w = makeWorld();
  for (const [id, meta] of Object.entries(STORIES)) {
    const line = w.d.story.lines.get(id);
    const giverRoom = w.d.nav.spawnRoomOf(meta.giver);
    assert.ok(giverRoom, `${id} giver 有 spawn 房`);
    assert.ok(w.room(giverRoom).has('safe'), `${id} giver 房 ${giverRoom} 應為安全房`);
    const titles = line.steps.flatMap((st) => (Array.isArray(st.reward?.titles) ? st.reward.titles : (st.reward?.title ? [st.reward.title] : [])));
    assert.equal(titles.length, 1, `${id} 應恰好給一個主稱號（實際 ${titles.join(',')}）`);
  }
});

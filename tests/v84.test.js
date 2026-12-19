// v84：金庸補遺四部作品——《飛狐外傳》／《雪山飛狐》、《書劍恩仇錄》、
// 《白馬嘯西風》、《鴛鴦刀》：28 位人物、15 間房、4 條劇情、新武學與世界檢核。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const oid = (key) => `w-xiake/${key}`;
const firstTopic = (topic) => String(topic || '劇情').split('|')[0];

const ROSTER = [
  // 飛狐／雪山 9
  ['hu-yidao', '胡一刀', 285, 'hujia-cottage'],
  ['miao-renfeng', '苗人鳳', 280, 'miao-snow-valley'],
  ['hu-fei', '胡斐', 235, 'hujia-cottage'],
  ['cheng-lingsu', '程靈素', 140, 'yao-valley'],
  ['yuan-ziyi', '袁紫衣', 165, 'yao-valley'],
  ['miao-ruolan', '苗若蘭', 80, 'miao-snow-valley'],
  ['tian-guinong', '田歸農', 175, 'shangjia-fort', 'boss'],
  ['fu-kangan', '福康安', 130, 'shangjia-fort', 'boss'],
  ['yan-ji', '閻基', 100, 'liaodong-snowfield'],
  // 書劍 9（含余魚同）
  ['chen-jialuo', '陳家洛', 220, 'hangzhou-westlake'],
  ['huo-qingtong', '霍青桐', 180, 'tianshan-shuangying'],
  ['ka-si-li', '喀絲麗', 60, 'huijiang-desert'],
  ['qianlong', '乾隆', 110, 'liuhe-pagoda', 'boss'],
  ['wen-tailai', '文泰來', 210, 'hangzhou-westlake'],
  ['lu-feiqing', '陸菲青', 205, 'hangzhou-westlake'],
  ['zhang-zhaozhong', '張召重', 215, 'liuhe-pagoda', 'boss'],
  ['wuchen-daozhang', '無塵道長', 205, 'hangzhou-westlake'],
  ['yu-yutong', '余魚同', 125, 'hangzhou-westlake'],
  // 白馬 5
  ['li-wenxiu', '李文秀', 90, 'gaochang-maze-gate'],
  ['su-pu', '蘇普', 70, 'gaochang-maze-deep'],
  ['a-man', '阿曼', 65, 'gaochang-maze-deep'],
  ['ji-yeye', '計爺爺', 150, 'gaochang-maze-gate'],
  ['waerlazi', '瓦爾拉齊', 165, 'gaochang-treasure', 'boss'],
  // 鴛鴦刀 5
  ['xiao-zhonghui', '蕭中慧', 100, 'yuanyang-inn'],
  ['yuan-guannan', '袁冠南', 100, 'yuanyang-inn'],
  ['lin-yulong', '林玉龍', 150, 'renzhe-hall'],
  ['ren-feiyan', '任飛燕', 150, 'yuanyang-bridge'],
  ['zhuo-tianxiong', '卓天雄', 160, 'yuanyang-bridge', 'boss'],
];

const ROOMS = [
  ['liaodong-snowfield', '遼東雪原'],
  ['shangjia-fort', '商家堡'],
  ['yao-valley', '藥王谷'],
  ['miao-snow-valley', '苗人鳳'],
  ['hujia-cottage', '胡家舊居'],
  ['hangzhou-westlake', '西湖'],
  ['hangzhou-westlake', '紅花會'],
  ['liuhe-pagoda', '六和塔'],
  ['huijiang-desert', '回疆'],
  ['tianshan-shuangying', '天山雙鷹'],
  ['gaochang-maze-gate', '高昌迷宮'],
  ['gaochang-maze-deep', '高昌迷宮'],
  ['gaochang-treasure', '高昌迷宮'],
  ['yuanyang-inn', '鴛鴦客棧'],
  ['yuanyang-bridge', '鴛鴦橋'],
  ['renzhe-hall', '仁者無敵堂'],
];

function reachable(w) {
  const aggro = new Set();
  for (const r of w.rooms.values()) {
    if ((r.spawns || []).map((s) => w.protos.get(s.id)).some((p) => p && (p.flags || []).includes('aggressive') && !p.aggressiveWhen)) aggro.add(r.id);
  }
  const start = 'w-xiake/entry';
  const seen = new Set([start]);
  const q = [start];
  while (q.length) {
    const id = q.shift();
    for (const to of Object.values(w.room(id)?.exits || {})) {
      if (seen.has(to) || aggro.has(to)) continue;
      seen.add(to);
      q.push(to);
    }
  }
  return seen;
}

function mockNpc(protoId, p) {
  return { protoId, name: p?.name || protoId, say: (t) => p?.tell?.(t) || '', tell: () => {} };
}

// 用 story daemon 的正式流程走完一條故事（ask／enter／collect／duel／give）。
function walkStory(w, p, line) {
  const S = w.d.story;
  S.ensure(p);
  assert.ok(S.onAsk(p, mockNpc(line.giver, p), firstTopic(line.topic)), `${line.id} giver 可接`);
  let guard = 0;
  while (p.quests.lines[line.id] && guard++ < 20) {
    const st = p.quests.lines[line.id];
    const step = line.steps[st.step];
    assert.ok(step, `${line.id} step ${st.step} 存在`);
    const g = step.goal;
    if (g.type === 'ask') {
      assert.ok(S.onAsk(p, mockNpc(g.npc, p), firstTopic(g.topic)), `${line.id} ask ${g.npc}`);
    } else if (g.type === 'enter') {
      const room = w.room(g.room);
      assert.ok(room, `${line.id} enter ${g.room}`);
      S.onEnter(p, room);
    } else if (g.type === 'collect') {
      if (!p.inv.some((o) => o.protoId === g.item)) {
        const it = w.clone(g.item);
        assert.ok(it, `${line.id} collect ${g.item} 可取得`);
        it.moveTo(p);
      }
      S.onGet(p);
    } else if (g.type === 'give') {
      const npc = w.clone(g.npc);
      npc.moveTo(p.room());
      let it = p.inv.find((o) => o.protoId === g.item);
      if (!it) { it = w.clone(g.item); it.moveTo(p); }
      S.onGive(p, npc, it);
    } else if (g.type === 'duel' || g.type === 'survive') {
      assert.ok((w.protos.get(g.target)?.flags || []).includes('spar'), `${line.id} duel target ${g.target} 有 spar`);
      S.onSparWin(p, { protoId: g.target });
    } else {
      assert.fail(`${line.id} 未知 goal ${g.type}`);
    }
  }
  assert.ok(guard < 20, `${line.id} step 沒有卡死`);
  assert.ok(p.quests.linesDone.includes(line.id), `${line.id} 完成`);
}

test('28 位金庸補遺人物：等級／房間／性別／技能／enable／2 招 abilities／ask／chat／掉落／flags', () => {
  const w = makeWorld();
  const sims = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'sim').map((p) => p.name);
  assert.equal(ROSTER.length, 28);
  for (const [key, name, level, room, boss] of ROSTER) {
    const p = w.protos.get(oid(key));
    assert.ok(p, `人物 ${name}（${key}）存在`);
    assert.equal(p.name, name, `${name} name`);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
    assert.equal(p.zone, 'w-xiake');
    assert.ok(p.gender === 'male' || p.gender === 'female', `${name} 有 gender`);
    assert.ok(p.title && p.desc && p.desc.length >= 35, `${name} 有 title 與 desc`);
    assert.ok(Array.isArray(p.ids) && p.ids.length >= 2, `${name} 有 ids`);
    assert.ok(p.skills && Object.keys(p.skills).length >= 4, `${name} 有 4 項以上技能`);
    assert.ok(p.enable && Object.keys(p.enable).length >= 1, `${name} 有 enable`);
    for (const [slot, art] of Object.entries(p.enable)) {
      assert.ok(p.skills[art] !== undefined || w.d.skills.def?.(art), `${name} enable ${slot}→${art} 的技能存在`);
    }
    assert.ok(Array.isArray(p.abilities) && p.abilities.length >= 2, `${name} 至少 2 招 abilities`);
    for (const a of p.abilities) assert.ok(a.name && a.kind && a.msg, `${name} ability 完整`);
    assert.ok(p.weapon && w.protos.get(oid(p.weapon)), `${name} 的兵器 ${p.weapon} 存在`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${name} 至少 3 個 ask 主題`);
    for (const [q, a] of Object.entries(p.ask || {})) assert.ok(q && typeof a === 'string' && a.length >= 8, `${name} ask「${q}」有內容`);
    assert.ok(p.chat?.lines?.length >= 1, `${name} 有 chat`);
    assert.ok((p.drops || []).some((d) => w.resolveId('w-xiake', d.item) === oid(p.weapon) && d.chance === 1), `${name} 100% 掉專屬兵器`);
    assert.equal(w.d.nav.spawnRoomOf(oid(key)), oid(room), `${name} 生在 ${room}`);
    assert.ok(w.room(oid(room)).spawns.some((s) => s.id === oid(key)), `${name} 有 spawn`);
    assert.ok((p.flags || []).includes('spar'), `${name} 可切磋`);
    if (boss) assert.ok((p.flags || []).includes('boss'), `${name} 是 boss`);
    for (const s of sims) assert.ok(!p.name.includes(s) && !s.includes(p.name), `${name} 不可與模擬玩家「${s}」互含`);
  }
  // 特殊別名
  const xiang = w.protos.get('w-xiake/ka-si-li');
  assert.equal(xiang.name, '喀絲麗');
  assert.ok(xiang.title.includes('香香公主') && xiang.ids.includes('香香公主'), '喀絲麗 title／ids 含香香公主');
  const wuchen = w.protos.get('w-xiake/wuchen-daozhang');
  assert.equal(wuchen.name, '無塵道長');
  assert.ok(wuchen.ids.includes('無塵'), '無塵道長 ids 含無塵');
});

test('指定秘笈掉落：程靈素→藥王毒經、胡一刀→胡家刀法、苗人鳳→苗家劍法、陳家洛→百花錯拳、林玉龍／任飛燕→夫妻刀法', () => {
  const w = makeWorld();
  const cases = [
    ['cheng-lingsu', 'yaowang-dujing'],
    ['hu-yidao', 'hujia-daofa-manual'],
    ['miao-renfeng', 'miaojia-jianfa-manual'],
    ['chen-jialuo', 'baohua-cuoquan-manual'],
    ['lin-yulong', 'fuqi-daofa-manual'],
    ['ren-feiyan', 'fuqi-daofa-manual'],
  ];
  for (const [key, book] of cases) {
    const p = w.protos.get(oid(key));
    assert.ok(p, `${key} 存在`);
    assert.ok((p.drops || []).some((d) => w.resolveId('w-xiake', d.item) === oid(book) && d.chance === 1), `${p.name} 100% 掉 ${book}`);
    const bookProto = w.protos.get(oid(book));
    assert.ok(bookProto && bookProto.type === 'book' && bookProto.book?.skill, `${book} 是有效秘笈`);
  }
  // 秘笈對應技能存在
  const arts = ['yaowang-shenpian', 'hujia-daofa', 'miaojia-jianfa', 'baohua-cuoquan', 'fuqi-daofa'];
  for (const a of arts) {
    const def = w.d.skills.def?.(a);
    assert.ok(def, `武學 ${a} 已注入`);
    assert.ok(def.performs && Object.keys(def.performs).length >= 2, `${a} 至少 2 個 performs`);
  }
});

test('新增 15 間房：名稱關鍵字、details≥2、spawn≥1、出口互逆、可從安全路線到達', () => {
  const w = makeWorld();
  assert.equal(new Set(ROOMS.map(([k]) => k)).size, 15, '15 間新房');
  const seen = reachable(w);
  for (const [key, word] of ROOMS) {
    const r = w.room(oid(key));
    assert.ok(r, `房間 ${key} 存在`);
    assert.ok(r.name.includes(word), `${key} 名稱含「${word}」（${r.name}）`);
    assert.ok(r.desc && r.desc.length >= 30, `${key} 有 desc`);
    assert.ok(r.details && Object.keys(r.details).length >= 2, `${key} 至少 2 條 details`);
    assert.ok((r.spawns || []).length >= 1, `${key} 至少 1 個 spawn`);
    assert.ok(r.exits && Object.keys(r.exits).length >= 1, `${key} 有出口`);
    assert.ok(seen.has(oid(key)), `${key} 可由安全路線到達`);
  }
  // 新出口互逆
  const OPP = { north: 'south', south: 'north', east: 'west', west: 'east', northeast: 'southwest', southwest: 'northeast', northwest: 'southeast', southeast: 'northwest', up: 'down', down: 'up' };
  for (const [key] of ROOMS) {
    for (const [dir, to] of Object.entries(w.room(oid(key)).exits)) {
      const back = w.room(to).exits?.[OPP[dir]];
      assert.equal(back, oid(key), `${key}.${dir}→${to} 應互逆（回 ${back}）`);
    }
  }
  // 五個接點方向未被覆蓋
  const anchors = [
    ['train-88', 'east', 'liaodong-snowfield'],
    ['tianqiao', 'east', 'hangzhou-westlake'],
    ['kunlun-pass', 'southeast', 'huijiang-desert'],
    ['tianshan-foot', 'northeast', 'gaochang-maze-gate'],
    ['shanhai-pass', 'northeast', 'yuanyang-inn'],
  ];
  for (const [anchor, dir, to] of anchors) assert.equal(w.room(oid(anchor)).exits[dir], oid(to), `${anchor}.${dir} 接往 ${to}`);
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
});

test('4 條新支線：id／giver／min／levels／4–6 步／ask・enter・collect・duel 流程完整', () => {
  const w = makeWorld();
  const S = w.d.story;
  const specs = [
    ['w-xiake-feihu', 'w-xiake/hu-fei', 200, '雪山飛狐'],
    ['w-xiake-shujian', 'w-xiake/chen-jialuo', 180, '紅花會義士'],
    ['w-xiake-baima', 'w-xiake/li-wenxiu', 80, '高昌尋夢'],
    ['w-xiake-yuanyang', 'w-xiake/xiao-zhonghui', 95, '仁者無敵'],
  ];
  const givers = [];
  for (const [id, giver, min, title] of specs) {
    const line = S.lines.get(id);
    assert.ok(line, `${id} 存在`);
    assert.equal(line.giver, giver, `${id} giver`);
    assert.equal(line.min, min, `${id} min`);
    assert.ok(line.levels && line.levels.startsWith(String(min)), `${id} levels 以 min 開頭`);
    assert.ok(line.steps.length >= 4 && line.steps.length <= 6, `${id} 4–6 步（實 ${line.steps.length}）`);
    const types = line.steps.map((s) => s.goal.type);
    assert.ok(types.includes('ask'), `${id} 含 ask`);
    assert.ok(types.includes('enter'), `${id} 含 enter`);
    assert.ok(types.includes('collect'), `${id} 含 collect`);
    assert.ok(types.includes('duel'), `${id} 含 duel`);
    for (const st of line.steps) {
      if (st.goal.type === 'ask') assert.ok(w.protos.get(st.goal.npc), `${id} ask NPC ${st.goal.npc} 存在`);
      if (st.goal.type === 'enter') assert.ok(w.room(st.goal.room), `${id} enter room ${st.goal.room} 存在`);
      if (st.goal.type === 'collect') assert.ok(w.protos.get(st.goal.item), `${id} collect item ${st.goal.item} 存在`);
      if (st.goal.type === 'duel') {
        const p = w.protos.get(st.goal.target);
        assert.ok(p && (p.flags || []).includes('spar'), `${id} duel target ${st.goal.target} 有 spar`);
      }
    }
    assert.ok(title, `${id} 有稱號`);
  }
  for (const [id, giver] of specs) {
    assert.ok(!givers.includes(giver), `${id} giver 不與其他新線重複`);
    givers.push(giver);
    const usedByExisting = [...S.lines.values()].filter((l) => l.id !== id && l.giver === giver);
    assert.equal(usedByExisting.length, 0, `${id} giver ${giver} 不與既有故事重複`);
  }
});

test('4 條新支線可用正式 story 流程完整走完並取得獎勵／稱號', async () => {
  const w = makeWorld();
  const S = w.d.story;
  const rewards = [
    ['w-xiake-feihu', '雪山飛狐', ['w-xiake/hujia-daofa-manual', 'w-xiake/miaojia-jianfa-manual', 'w-xiake/feihu-snow-cloak']],
    ['w-xiake-shujian', '紅花會義士', ['w-xiake/baohua-cuoquan-manual', 'w-xiake/shujian-jade']],
    ['w-xiake-baima', '高昌尋夢', ['w-xiake/gaochang-treasure', 'w-xiake/baima-snow-cloak']],
    ['w-xiake-yuanyang', '仁者無敵', ['w-xiake/fuqi-daofa-manual', 'w-xiake/yuanyang-blade']],
  ];
  for (const [id, title, items] of rewards) {
    const line = S.lines.get(id);
    const c = await newChar(w);
    const p = c.player;
    p.quests.main.step = 999;
    walkStory(w, p, line);
    assert.ok(p.titles.includes(title), `${id} 取得稱號「${title}」`);
    for (const it of items) assert.ok(p.inv.some((o) => o.protoId === it), `${id} 取得 ${it}`);
  }
});

test('全故事 kill／duel／survive 目標不重複（含 4 條新線 4 個新 Boss）', () => {
  const w = makeWorld();
  const m = new Map();
  for (const l of w.d.story.lines.values()) {
    for (const st of l.steps) {
      if (!['kill', 'duel', 'survive'].includes(st.goal?.type)) continue;
      const t = st.goal.target;
      if (!m.has(t)) m.set(t, []);
      m.get(t).push(l.id);
    }
  }
  const dups = [...m.entries()].filter(([, ls]) => ls.length > 1);
  assert.deepEqual(dups.map(([t, ls]) => `${t}:${ls.join(',')}`), [], '全故事擊殺／檢定目標應唯一');
  const ours = ['w-xiake/tian-guinong', 'w-xiake/zhang-zhaozhong', 'w-xiake/waerlazi', 'w-xiake/zhuo-tianxiong'];
  for (const t of ours) {
    assert.ok(m.has(t), `${t} 是 story 目標`);
    assert.equal(m.get(t).length, 1, `${t} 只被一條 story 使用`);
  }
  assert.deepEqual(ours.filter((t) => m.get(t)?.[0] && !['w-xiake-feihu', 'w-xiake-shujian', 'w-xiake-baima', 'w-xiake-yuanyang'].includes(m.get(t)[0])), [], '我方 Boss 只出現在我方故事');
});

test('新秘笈可 study／enable／perform（至少胡家刀法、苗家劍法、百花錯拳、夫妻刀法）', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.jing = 99999;
  p.neili = 99999;
  p.skills.literate = 20;
  p.skills.blade = 100;
  p.skills.sword = 100;
  p.skills.unarmed = 100;
  p.skills.force = 100;
  const target = w.clone('w-xiake/zhang-zhaozhong');
  target.moveTo(p.room());
  target.hp = 9999;
  const defs = [
    ['w-xiake/hujia-daofa-manual', 'hujia-daofa', 'blade', '胡家快刀'],
    ['w-xiake/miaojia-jianfa-manual', 'miaojia-jianfa', 'sword', '白鶴舒翅'],
    ['w-xiake/baohua-cuoquan-manual', 'baohua-cuoquan', 'unarmed', '百花錯拳'],
    ['w-xiake/fuqi-daofa-manual', 'fuqi-daofa', 'blade', '夫唱婦隨'],
  ];
  for (const [bookId, artId, cat, perfName] of defs) {
    const book = w.protos.get(bookId);
    assert.ok(book && book.type === 'book' && book.book?.skill === artId, `${bookId} 秘笈存在`);
    assert.ok(w.d.skills.def(artId), `${artId} 技能存在`);
    const it = w.clone(bookId);
    it.moveTo(p);
    p.jing = 99999;
    p.neili = 99999;
    const out = strip(await c.cmd(`study ${it.name} 20`));
    assert.ok((p.skills[artId] || 0) > 0, `${artId} 可用 study 習得（${out.slice(0, 50)}）`);
    p.skills[artId] = 70;
    target.hp = 9999;
    const enOut = strip(await c.cmd(`enable ${cat} ${artId}`));
    assert.match(enOut, /主技能|激發|已激發/, `${artId} 可用 enable 激發（${enOut.slice(0, 60)}）`);
    const pf = strip(await c.cmd(`perform ${perfName} ${target.name}`));
    assert.match(pf, new RegExp(perfName), `可用 perform ${perfName}（${pf.slice(0, 100)}）`);
    for (const l of [...p.room().livings()]) if (l !== p && l !== target && l.dead) w.removeLiving(l);
  }
  // 藥王神篇・毒經也能習得
  const yao = w.clone('w-xiake/yaowang-dujing');
  yao.moveTo(p);
  p.jing = 99999;
  p.neili = 99999;
  const yaoOut = strip(await c.cmd(`study ${yao.name} 10`));
  assert.ok((p.skills['yaowang-shenpian'] || 0) > 0, `藥王神篇可用 study 習得（${yaoOut.slice(0, 50)}）`);
});

test('新人物可用 ask 指令對話（胡一刀／程靈素／陳家洛／李文秀／蕭中慧），既有故事 giver 未被搶話', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  // 直接站在房中；避免進入有主動怪的房間（新房全部是安全房）
  for (const [room, who, topic, re] of [
    ['w-xiake/hujia-cottage', '胡一刀', '胡家刀法', /胡家刀法|刀法|雪/],
    ['w-xiake/yao-valley', '程靈素', '藥王神篇', /藥王|毒|醫/],
    ['w-xiake/hangzhou-westlake', '陳家洛', '百花錯拳', /紅花會|百花|拳/],
    ['w-xiake/gaochang-maze-gate', '李文秀', '高昌迷宮', /高昌|迷宮|白馬/],
    ['w-xiake/yuanyang-inn', '蕭中慧', '鴛鴦刀', /蕭半和|仁者|鴛鴦/],
  ]) {
    gotoRoom(w, p, room);
    const npc = p.room().livings().find((l) => l.protoId === oid(ROSTER.find((r) => r[1] === who)[0]));
    assert.ok(npc, `${who} 在 ${room}`);
    const out = strip(await c.cmd(`ask ${who} about ${topic}`));
    assert.match(out, re, `${who} 回答 ${topic}（${out.slice(0, 100)}）`);
  }
  // 既有 w-xiake 故事 giver 仍可接取（如 黃裳），未被新 NPC 搶走
  const S = w.d.story;
  const wanshou = S.lines.get('w-xiake-wanshou');
  assert.ok(wanshou && wanshou.giver === 'w-xiake/huang-shang', '既有 w-xiake-wanshou giver 保留');
  assert.ok(![...S.lines.values()].some((l) => l.giver === wanshou.giver && l.id !== wanshou.id), '黃裳未新增衝突 giver');
});

function gotoRoom(w, p, roomId) {
  const room = w.room(roomId);
  assert.ok(room, `${roomId} 存在`);
  p.moveTo(room);
  w.d.story.onEnter?.(p, room);
}

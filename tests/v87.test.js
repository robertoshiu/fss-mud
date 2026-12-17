// v87：金庸補遺——《碧血劍》《俠客行》《連城訣》缺漏人物、場景與三條新支線。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const OPP = {
  north: 'south', south: 'north', east: 'west', west: 'east',
  northeast: 'southwest', southwest: 'northeast', northwest: 'southeast', southeast: 'northwest',
  up: 'down', down: 'up',
};

const BIXUE = [
  ['yuan-chengzhi', '袁承志', 245, 'huashan-jianlu'],
  ['wen-qingqing', '溫青青', 155, 'wenjia-bao'],
  ['xia-xueyi', '夏雪宜', 265, 'jinshe-cave'],
  ['musang-daozhang', '木桑道長', 215, 'huashan-siguo'],
  ['mu-renqing', '穆人清', 275, 'huashan-jianlu'],
  ['gui-xinshu', '歸辛樹', 145, 'huashan-jianlu'],
  ['chongzhen', '崇禎', 70, 'shangshu-room'],
  ['a-jiu', '阿九', 130, 'huashan-siguo'],
];
const XIAKEXING = [
  ['bai-zizai', '白自在', 225, 'snow-mountain'],
  ['xie-yanke', '謝煙客', 235, 'moti-ya'],
  ['ding-busan', '丁不三', 210, 'moti-ya'],
  ['ding-busi', '丁不四', 210, 'moti-ya'],
  ['a-xiu', '阿繡', 70, 'snow-mountain'],
  ['shi-xiaocui', '史小翠', 205, 'snow-mountain'],
  ['shi-qing', '石清', 185, 'snow-mountain'],
  ['ding-dang', '丁璫', 80, 'moti-ya'],
];
const LIANCHENG = [
  ['ding-dian', '丁典', 235, 'jingzhou-prison'],
  ['wan-zhenshan', '萬震山', 160, 'tianning-temple'],
  ['qi-changfa', '戚長發', 170, 'tianning-temple'],
  ['mei-niansheng', '梅念笙', 220, 'tianning-temple'],
];
const NEW_ROOMS = [
  ['huashan-jianlu', '華山'],
  ['huashan-siguo', '華山'],
  ['jinshe-cave', '金蛇'],
  ['wenjia-bao', '溫家'],
  ['snow-mountain', '雪山'],
  ['moti-ya', '摩天崖'],
  ['jingzhou-prison', '荊州'],
  ['tianning-temple', '天寧寺'],
];
const DIR_CHAR = {
  north: '北', south: '南', east: '東', west: '西',
  northeast: '東北', northwest: '西北', southeast: '東南', southwest: '西南', up: '上', down: '下',
};

function reachable(w) {
  const start = 'w-xiake/entry';
  const seen = new Set([start]);
  const q = [start];
  while (q.length) {
    const id = q.shift();
    const r = w.room(id);
    if (!r) continue;
    for (const to of Object.values(r.exits || {})) {
      if (!to.startsWith('w-xiake/') || seen.has(to) || !w.room(to)) continue;
      seen.add(to);
      q.push(to);
    }
  }
  return seen;
}

function safeReachable(w) {
  const aggro = new Map();
  for (const r of w.rooms.values()) {
    const list = (r.spawns || []).map((s) => w.protos.get(s.id)).filter((p) => p && (p.flags || []).includes('aggressive') && !p.aggressiveWhen);
    if (list.length) aggro.set(r.id, list);
  }
  const start = 'w-xiake/entry';
  const seen = new Set([start]);
  const q = [start];
  while (q.length) {
    const id = q.shift();
    const r = w.room(id);
    if (!r) continue;
    for (const to of Object.values(r.exits || {})) {
      if (seen.has(to) || aggro.has(to) || !to.startsWith('w-xiake/') || !w.room(to)) continue;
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

test('碧血劍 8 位人物：等級／房間／ask≥3／技能／abilities≥2／兵器／掉落齊備，夏雪宜掉金蛇秘笈', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  for (const [key, name, level, room] of BIXUE) {
    const id = `w-xiake/${key}`;
    const p = w.protos.get(id);
    assert.ok(p, `${name} 存在`);
    assert.equal(p.name, name);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
    assert.equal(w.d.nav.spawnRoomOf(id), `w-xiake/${room}`, `${name} 生於 ${room}`);
    assert.ok(w.room(`w-xiake/${room}`).spawns.some((s) => s.id === id), `${name} 有 spawn`);
    assert.ok(p.desc && p.desc.length >= 35, `${name} 有足夠 desc`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${name} 至少 3 個 ask`);
    assert.ok(p.skills && Object.keys(p.skills).length >= 4, `${name} 有武功`);
    assert.ok((p.abilities || []).length >= 2 && p.abilities.every((a) => a.name && a.kind && a.msg), `${name} 至少 2 招 abilities`);
    assert.ok(p.weapon && w.protos.get(w.resolveId('w-xiake', p.weapon)), `${name} 兵器存在`);
    assert.ok((p.drops || []).length >= 2 && p.drops.every((d) => w.protos.get(w.resolveId('w-xiake', d.item))), `${name} 掉落的物品都存在`);
  }
  const xie = w.protos.get('w-xiake/xia-xueyi');
  assert.equal(xie.name, '夏雪宜');
  assert.ok(xie.title.includes('金蛇郎君') && xie.ids.includes('金蛇郎君'), '夏雪宜 title／ids 保留金蛇郎君');
  assert.ok((xie.flags || []).includes('boss') && (xie.flags || []).includes('spar'), '夏雪宜 boss+spar');
  assert.ok(xie.drops.some((d) => w.resolveId('w-xiake', d.item) === 'w-xiake/jinshe-mijian' && d.chance === 1), '夏雪宜 100% 掉金蛇秘笈');
  const ajiu = w.protos.get('w-xiake/a-jiu');
  assert.ok(ajiu.title.includes('長平公主') && ajiu.ids.includes('長平公主'), '阿九 title／ids 保留長平公主');
  assert.ok(!(w.protos.get('w-xiake/chongzhen').flags || []).includes('aggressive'), '崇禎不主動攻擊（Lv70 的 nokill 依世界高階規則於載入時移除）');
  assert.equal([...w.protos.values()].filter((p) => p.kind === 'npc' && p.name === '何鐵手').length, 1, '何鐵手不重複');
});

test('俠客行 7 位＋丁璫：等級／玄鐵令／丁不四 boss+spar／阿繡 nokill；石破天不重複', () => {
  const w = makeWorld();
  for (const [key, name, level, room] of XIAKEXING) {
    const id = `w-xiake/${key}`;
    const p = w.protos.get(id);
    assert.ok(p, `${name} 存在`);
    assert.equal(p.name, name);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
    assert.equal(w.d.nav.spawnRoomOf(id), `w-xiake/${room}`, `${name} 生於 ${room}`);
    assert.ok(p.desc && p.desc.length >= 35, `${name} 有足夠 desc`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${name} 至少 3 個 ask`);
    assert.ok(p.skills && Object.keys(p.skills).length >= 4, `${name} 有武功`);
    assert.ok((p.abilities || []).length >= 2 && p.abilities.every((a) => a.name && a.kind && a.msg), `${name} 至少 2 招 abilities`);
    assert.ok(p.weapon && w.protos.get(w.resolveId('w-xiake', p.weapon)), `${name} 兵器存在`);
    assert.ok((p.drops || []).length >= 2 && p.drops.every((d) => w.protos.get(w.resolveId('w-xiake', d.item))), `${name} 掉落的物品都存在`);
  }
  const busi = w.protos.get('w-xiake/ding-busi');
  assert.equal(busi.name, '丁不四');
  assert.ok((busi.flags || []).includes('boss') && (busi.flags || []).includes('spar'), '丁不四 boss+spar');
  const yanke = w.protos.get('w-xiake/xie-yanke');
  assert.ok(yanke.drops.some((d) => w.resolveId('w-xiake', d.item) === 'w-xiake/xuantie-token' && d.chance === 1), '謝煙客 100% 掉玄鐵令');
  assert.ok(!(w.protos.get('w-xiake/a-xiu').flags || []).includes('aggressive'), '阿繡不主動攻擊（Lv70 的 nokill 依世界高階規則於載入時移除）');
  assert.equal([...w.protos.values()].filter((p) => p.kind === 'npc' && p.name === '石破天').length, 1, '石破天不重複');
});

test('連城訣 4 位：丁典掉神照經、戚長發 boss+spar；狄雲／水笙不重複', () => {
  const w = makeWorld();
  for (const [key, name, level, room] of LIANCHENG) {
    const id = `w-xiake/${key}`;
    const p = w.protos.get(id);
    assert.ok(p, `${name} 存在`);
    assert.equal(p.name, name);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
    assert.equal(w.d.nav.spawnRoomOf(id), `w-xiake/${room}`, `${name} 生於 ${room}`);
    assert.ok(p.desc && p.desc.length >= 35, `${name} 有足夠 desc`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${name} 至少 3 個 ask`);
    assert.ok(p.skills && Object.keys(p.skills).length >= 4, `${name} 有武功`);
    assert.ok((p.abilities || []).length >= 2 && p.abilities.every((a) => a.name && a.kind && a.msg), `${name} 至少 2 招 abilities`);
    assert.ok(p.weapon && w.protos.get(w.resolveId('w-xiake', p.weapon)), `${name} 兵器存在`);
    assert.ok((p.drops || []).length >= 2 && p.drops.every((d) => w.protos.get(w.resolveId('w-xiake', d.item))), `${name} 掉落的物品都存在`);
  }
  const ding = w.protos.get('w-xiake/ding-dian');
  assert.ok(ding.drops.some((d) => w.resolveId('w-xiake', d.item) === 'w-xiake/shenzhao-jing' && d.chance === 1), '丁典 100% 掉神照經');
  const qi = w.protos.get('w-xiake/qi-changfa');
  assert.ok((qi.flags || []).includes('boss') && (qi.flags || []).includes('spar'), '戚長發 boss+spar');
  assert.ok(w.protos.get('w-xiake/ding-dian').skills['shenzhao-jing'] >= 200, '丁典修習神照經');
  for (const nm of ['狄雲', '水笙']) assert.equal([...w.protos.values()].filter((p) => p.kind === 'npc' && p.name === nm).length, 1, `${nm} 不重複`);
});

test('命名：20 位新人物不與 168 模擬玩家互含，也不與既有 NPC 重名', () => {
  const w = makeWorld();
  const sims = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'sim').map((p) => p.name);
  const all = [...BIXUE, ...XIAKEXING, ...LIANCHENG];
  assert.equal(all.length, 20);
  for (const [key, name] of all) {
    const p = w.protos.get(`w-xiake/${key}`);
    for (const s of sims) assert.ok(!p.name.includes(s) && !s.includes(p.name), `${name} 不與模擬玩家「${s}」互含`);
    assert.equal([...w.protos.values()].filter((x) => x.kind === 'npc' && x.name === name).length, 1, `${name} 全服唯一`);
  }
});

test('8 間新房間：名稱關鍵字／details≥2／spawn／互逆／可達／描述方向一致', () => {
  const w = makeWorld();
  assert.equal([...w.rooms.values()].filter((r) => r.zone === 'w-xiake' && NEW_ROOMS.some(([k]) => r.id === `w-xiake/${k}`)).length, 8, '8 間新房間都在 w-xiake');
  const seen = reachable(w);
  const safe = safeReachable(w);
  for (const [key, word] of NEW_ROOMS) {
    const id = `w-xiake/${key}`;
    const r = w.room(id);
    assert.ok(r, `${key} 存在`);
    assert.ok(r.name.includes(word), `${key} 名稱含「${word}」（實際 ${r.name}）`);
    assert.ok(r.details && Object.keys(r.details).length >= 2, `${key} 至少 2 個 details`);
    assert.ok(Object.values(r.details).every((v) => String(v).trim()), `${key} details 非空`);
    assert.ok((r.spawns || []).length >= 1, `${key} 至少 1 個 spawn`);
    assert.ok(r.spawns.some((s) => s.kind === 'npc'), `${key} 至少 1 個 NPC spawn`);
    assert.ok(seen.has(id), `${key} 可由 entry 抵達`);
    assert.ok(safe.has(id), `${key} 可由 entry 安全抵達（避開無條件主動怪）`);
    assert.ok(r.exits && Object.keys(r.exits).length >= 1, `${key} 有出口`);
    for (const [dir, to] of Object.entries(r.exits)) {
      assert.equal(w.room(to)?.exits?.[OPP[dir]], id, `${key}.${dir} → ${to} 必須互逆`);
      assert.ok(r.desc.includes(DIR_CHAR[dir]), `${key} 描述提到 ${dir} 方向`);
    }
  }
  for (const [anchor, dir, target] of [
    ['chongyang-palace', 'north', 'huashan-jianlu'],
    ['east-dock', 'west', 'wenjia-bao'],
    ['kunlun-pass', 'northeast', 'snow-mountain'],
    ['jingshi-road', 'south', 'jingzhou-prison'],
  ]) {
    assert.equal(w.room(`w-xiake/${anchor}`).exits[dir], `w-xiake/${target}`, `${anchor}.${dir} → ${target}`);
    assert.ok(w.room(`w-xiake/${anchor}`).desc.includes(DIR_CHAR[dir]), `${anchor} 描述提到 ${dir}`);
  }
});

test('3 條新支線：4–6 步、含 ask／enter／collect／give／duel、giver／ask 可安全抵達、目標全故事唯一', () => {
  const w = makeWorld();
  const S = w.d.story;
  const specs = [
    ['w-xiake-bixue', 'w-xiake/yuan-chengzhi', '金蛇傳人', ['w-xiake/jinshe-mijian', 'w-xiake/bixue-jinshe-ring'], 130],
    ['w-xiake-xiakexing', 'w-xiake/bai-zizai', '玄鐵令主', ['w-xiake/xuantie-token', 'w-xiake/xiake-bingxin-lotus'], 150],
    ['w-xiake-liancheng', 'w-xiake/ding-dian', '神照傳人', ['w-xiake/shenzhao-jing', 'w-xiake/liancheng-tianning-relic'], 160],
  ];
  const safe = safeReachable(w);
  const targetOwners = new Map();
  for (const l of S.lines.values()) for (const s of l.steps) if (['kill', 'duel', 'survive'].includes(s.goal?.type)) {
    if (!targetOwners.has(s.goal.target)) targetOwners.set(s.goal.target, []);
    targetOwners.get(s.goal.target).push(l.id);
  }
  for (const [id, giver, title, items, min] of specs) {
    const line = S.lines.get(id);
    assert.ok(line, `${id} 存在`);
    assert.equal(line.giver, giver, `${id} giver`);
    assert.equal(line.zone, 'w-xiake');
    assert.equal(line.min, min);
    assert.ok(line.steps.length >= 4 && line.steps.length <= 6, `${id} 步數 4–6（實際 ${line.steps.length}）`);
    assert.ok(line.intro && line.finale && line.thanks, `${id} 有 intro／finale／thanks`);
    assert.ok(safe.has(w.d.nav.spawnRoomOf(giver)), `${id} giver 在安全可達房`);
    const types = new Set(line.steps.map((s) => s.goal.type));
    for (const need of ['ask', 'enter', 'collect', 'give', 'duel']) assert.ok(types.has(need), `${id} 含 ${need}`);
    for (const st of line.steps) {
      const g = st.goal;
      if (g.type === 'ask' || g.type === 'give') assert.ok(safe.has(w.d.nav.spawnRoomOf(g.npc)), `${id} ${g.type} ${g.npc} 在安全可達房`);
      if (g.type === 'enter') assert.ok(safe.has(g.room), `${id} enter ${g.room} 安全可達`);
      if (g.type === 'collect') {
        const room = [...w.rooms.values()].find((r) => (r.spawns || []).some((s) => s.id === g.item));
        assert.ok(room, `${id} collect ${g.item} 可由房間／掉落取得`);
        assert.ok(safe.has(room.id), `${id} collect 來源房安全可達`);
      }
      if (g.type === 'duel') {
        const p = w.protos.get(g.target);
        assert.ok(p && (p.flags || []).includes('spar') && (p.flags || []).includes('boss'), `${id} duel ${g.target} 為 boss+spar`);
        assert.ok(safe.has(w.d.nav.spawnRoomOf(g.target)), `${id} duel 目標房安全可達`);
        const owners = targetOwners.get(g.target) || [];
        assert.deepEqual(owners, [id], `${id} 的 duel 目標 ${g.target} 全故事唯一（實際 ${owners.join(',')}）`);
      }
    }
    assert.ok(items.every((it) => w.protos.get(it)), `${id} 獎勵物品都存在`);
    assert.ok(title, `${id} 有稱號`);
  }
});

test('走完 3 條新支線：可接取、逐步推進、拿到秘笈／原創物品／稱號', async () => {
  const w = makeWorld();
  const S = w.d.story;
  const specs = [
    ['w-xiake-bixue', '金蛇傳人', 'w-xiake/bixue-jinshe-ring', 'w-xiake/jinshe-mijian'],
    ['w-xiake-xiakexing', '玄鐵令主', 'w-xiake/xiake-bingxin-lotus', 'w-xiake/xuantie-token'],
    ['w-xiake-liancheng', '神照傳人', 'w-xiake/liancheng-tianning-relic', 'w-xiake/shenzhao-jing'],
  ];
  for (const [id, title, ownItem, manual] of specs) {
    const line = S.lines.get(id);
    const c = await newChar(w);
    const p = c.player;
    p.levels = { n: 1 };
    walkStory(w, p, line);
    assert.ok(p.titles.includes(title), `${id} 取得稱號 ${title}`);
    assert.ok(p.inv.some((o) => o.protoId === ownItem), `${id} 取得原創物品 ${ownItem}`);
    assert.ok(p.inv.some((o) => o.protoId === manual), `${id} 取得秘笈 ${manual}`);
    assert.ok(p.quests.linesDone.includes(id), `${id} 已標記完成`);
  }
});

test('碧血劍金蛇劍法／連城訣神照經：秘笈可 study、enable、perform', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.jing = 99999;
  p.neili = 99999;
  p.skills.literate = 20;
  p.skills.force = 100;
  p.skills.sword = 100;
  p.skills.unarmed = 100;
  const target = w.clone('w-xiake/xia-xueyi');
  target.moveTo(p.room());
  target.hp = 99999;
  // 金蛇秘笈 → 金蛇劍法
  const jinshe = w.clone('w-xiake/jinshe-mijian');
  jinshe.moveTo(p);
  const study1 = strip(await c.cmd(`study ${jinshe.name} 20`));
  assert.ok((p.skills['jinshe-jianfa'] || 0) > 0, `金蛇秘笈可 study（${study1.slice(0, 50)}）`);
  p.skills['jinshe-jianfa'] = 80;
  const en1 = strip(await c.cmd('enable sword jinshe-jianfa'));
  assert.match(en1, /主技能|激發|已經|劍法/, `金蛇劍法可 enable（${en1.slice(0, 60)}）`);
  const pf1 = strip(await c.cmd('perform 金蛇吐信 夏雪宜'));
  assert.match(pf1, /金蛇吐信/, `可施展金蛇吐信（${pf1.slice(0, 80)}）`);
  // 神照經
  const shenzhao = w.clone('w-xiake/shenzhao-jing');
  shenzhao.moveTo(p);
  const study2 = strip(await c.cmd(`study ${shenzhao.name} 20`));
  assert.ok((p.skills['shenzhao-jing'] || 0) > 0, `神照經可 study（${study2.slice(0, 50)}）`);
  p.skills['shenzhao-jing'] = 80;
  const en2 = strip(await c.cmd('enable force shenzhao-jing'));
  assert.match(en2, /主技能|激發|已經|神照/, `神照經可 enable（${en2.slice(0, 60)}）`);
  const pf2 = strip(await c.cmd('perform 照心一擊 夏雪宜'));
  assert.match(pf2, /照心一擊/, `可施展照心一擊（${pf2.slice(0, 80)}）`);
  assert.ok(w.protos.get('w-xiake/jinshe-mijian').book.skill === 'jinshe-jianfa');
  assert.ok(w.protos.get('w-xiake/shenzhao-jing').book.skill === 'shenzhao-jing');
});

test('全故事掃描：新增人物沒有重複 spawn、所有新場景可達且不影響既有故事', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  // 每位新 NPC 恰好一個生成房
  for (const [key] of [...BIXUE, ...XIAKEXING, ...LIANCHENG]) {
    const id = `w-xiake/${key}`;
    const rooms = [...w.rooms.values()].filter((r) => r.spawns.some((s) => s.id === id));
    assert.equal(rooms.length, 1, `${key} 恰好生成於一間房（實際 ${rooms.map((r) => r.id).join(',')}）`);
  }
  // 既有故事的目標未被本次新增擠佔或重複
  const dup = [];
  const owners = new Map();
  for (const l of w.d.story.lines.values()) for (const s of l.steps) if (['kill', 'duel', 'survive'].includes(s.goal?.type)) {
    if (!owners.has(s.goal.target)) owners.set(s.goal.target, new Set());
    owners.get(s.goal.target).add(l.id);
  }
  for (const [t, ls] of owners) if (ls.size > 1 && [...ls].some((id) => id.startsWith('w-xiake-'))) dup.push(`${t}:${[...ls].join(',')}`);
  assert.deepEqual(dup, [], 'w-xiake 新舊故事目標不重複');
  // 原創物品與新武器都在 protos 中
  for (const it of ['xueshan-jian', 'jinwu-dao', 'liancheng-jian', 'bixue-jinshe-ring', 'xiake-bingxin-lotus', 'liancheng-tianning-relic', 'bixue-jinshe-scroll']) {
    assert.ok(w.protos.get(`w-xiake/${it}`), `${it} 存在`);
  }
});

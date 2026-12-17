// v86：金庸補遺《射鵰英雄傳》《神鵰俠侶》《笑傲江湖》人物、等級校正、房間與三條新支線。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const first = (topic) => String(topic).split('|')[0];

const SHEDIAO = [
  ['yang-kang', '楊康', 150, 'jiaxing-tavern'],
  ['mu-nianci', '穆念慈', 115, 'niujiacun'],
  ['ke-zhene', '柯鎮惡', 165, 'jiaxing-tavern'],
  ['wanyan-honglie', '完顏洪烈', 110, 'niujiacun'],
];
const SHENDIAO = [
  ['guo-xiang', '郭襄', 215, 'emei-jinding'],
  ['cheng-ying', '程英', 165, 'emei-jinding'],
  ['lu-wushuang', '陸無雙', 150, 'duanchang-cliff'],
  ['hong-lingbo', '洪凌波', 145, 'duanchang-cliff'],
];

function assertNpc(w, key, name, level, room, extra = {}) {
  const id = `w-xiake/${key}`;
  const p = w.protos.get(id);
  assert.ok(p, `${name} 存在`);
  assert.equal(p.name, name);
  assert.equal(p.level, level, `${name} 等級 ${level}`);
  assert.equal(w.d.nav.spawnRoomOf(id), `w-xiake/${room}`, `${name} 生在 ${room}`);
  assert.ok(w.room(`w-xiake/${room}`).spawns.some((s) => s.id === id), `${name} 有 spawn`);
  assert.ok(p.desc && p.desc.length >= 35, `${name} 有 desc`);
  assert.ok(Array.isArray(p.skills) === false && Object.keys(p.skills || {}).length >= 4, `${name} 有技能`);
  assert.ok((p.abilities || []).length >= 2, `${name} 有至少 2 招`);
  for (const a of p.abilities) assert.ok(a.name && a.kind && a.msg, `${name} 招式資料完整`);
  assert.ok(Object.keys(p.ask || {}).length >= 3, `${name} 至少 3 個 ask 主題`);
  assert.ok(p.weapon && w.protos.get(`w-xiake/${p.weapon}`), `${name} 兵器存在`);
  assert.ok((p.drops || []).some((d) => w.resolveId('w-xiake', d.item) === `w-xiake/${p.weapon}` && d.chance === 1), `${name} 100% 掉兵器`);
  assert.ok(p.chat?.lines?.length >= 2, `${name} 有 chat`);
  if (extra.spar) assert.ok((p.flags || []).includes('spar'), `${name} 有 spar`);
  if (extra.boss) assert.ok((p.flags || []).includes('boss'), `${name} 是 Boss`);
  return p;
}

test('射鵰英雄傳 4 人：楊康、穆念慈、柯鎮惡、完顏洪烈存在，等級／房間／問答／技能／掉落齊備', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  const sims = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'sim').map((p) => p.name);
  const yang = assertNpc(w, ...SHEDIAO[0], { spar: true });
  const mu = assertNpc(w, ...SHEDIAO[1], { spar: false });
  const ke = assertNpc(w, ...SHEDIAO[2], { spar: true });
  const wan = assertNpc(w, ...SHEDIAO[3], { spar: true, boss: true });
  // 楊康／穆念慈的感情線 ask 必須存在且有實質內容。
  assert.ok(Object.keys(yang.ask).some((k) => /穆念慈|感情|比武招親/.test(k) && yang.ask[k].includes('穆念慈')));
  assert.ok(Object.keys(mu.ask).some((k) => /楊康|感情|小王爺/.test(k) && mu.ask[k].includes('楊康')));
  assert.ok(Object.keys(ke.ask).some((k) => /牛家村|風雪|十八年/.test(k)));
  assert.ok(Object.keys(wan.ask).some((k) => /楊康|義子|養育/.test(k)));
  for (const [key, name] of [SHEDIAO[0], SHEDIAO[1], SHEDIAO[2], SHEDIAO[3]].map((x) => [x[0], x[1]])) {
    const p = w.protos.get(`w-xiake/${key}`);
    for (const s of sims) assert.ok(!p.name.includes(s) && !s.includes(p.name), `${name} 不與模擬玩家「${s}」互含`);
  }
});

test('神鵰俠侶 4 人：郭襄 215／程英 165／陸無雙 150／洪凌波 145，峨嵋相關 ask 與掉落齊備', () => {
  const w = makeWorld();
  const sims = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'sim').map((p) => p.name);
  const guo = assertNpc(w, ...SHENDIAO[0], { spar: true });
  const cheng = assertNpc(w, ...SHENDIAO[1], { spar: true });
  const lu = assertNpc(w, ...SHENDIAO[2], { spar: true });
  const hong = assertNpc(w, ...SHENDIAO[3], { spar: true, boss: true });
  assert.ok(Object.keys(guo.ask).some((k) => /峨嵋/.test(k) && guo.ask[k].includes('峨嵋')), '郭襄有峨嵋相關 ask');
  assert.ok((guo.drops || []).some((d) => w.resolveId('w-xiake', d.item) === 'w-xiake/emei-jianfa-manual' && d.chance === 1), '郭襄掉峨嵋劍法秘笈');
  assert.ok((guo.skills || {})['emei-jianfa'] > 0, '郭襄會峨嵋劍法');
  assert.ok(Object.keys(cheng.ask).some((k) => /玉簫|楊過|陸無雙/.test(k)));
  assert.ok(Object.keys(lu.ask).some((k) => /陸無雙|跛足|銀狐|楊過/.test(k)));
  assert.ok(Object.keys(hong.ask).some((k) => /洪凌波|李莫愁|赤練/.test(k)));
  for (const [key, name] of [SHENDIAO[0], SHENDIAO[1], SHENDIAO[2], SHENDIAO[3]].map((x) => [x[0], x[1]])) {
    const p = w.protos.get(`w-xiake/${key}`);
    for (const s of sims) assert.ok(!p.name.includes(s) && !s.includes(p.name), `${name} 不與模擬玩家「${s}」互含`);
  }
});

test('笑傲江湖等級校正：余滄海 195（兩個余滄海同年級）、田伯光 165、平一指 140、黃鍾公 225、任我行 270；ask 至少 3', () => {
  const w = makeWorld();
  const expect = {
    'w-jianghu/yu-canghai': ['青城掌門 余滄海', 195],
    'w-jianghu/qingcheng-rank2': ['青城長老', 195],
    'w-jianghu/tian-boguang': ['田伯光', 165],
    'w-jianghu/ping-yizhi': ['神醫 平一指', 140],
    'w-jianghu/huangzhonggong': ['黃鍾公', 225],
    'w-jianghu/renwo-xing': ['任我行', 270],
  };
  for (const [id, [name, level]] of Object.entries(expect)) {
    const p = w.protos.get(id);
    assert.ok(p, `${id} 存在`);
    assert.equal(p.name, name, `${id} 名稱`);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${name} 至少 3 個 ask 主題（實際 ${Object.keys(p.ask || {}).length}）`);
  }
  // 不可出現兩個不同等級的余滄海。
  const yus = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'w-jianghu' && p.name.includes('余滄海'));
  assert.ok(yus.length >= 1);
  assert.equal(new Set(yus.map((p) => p.level)).size, 1, '所有余滄海等級必須一致');
  assert.ok(yus.every((p) => p.level === 195));
  const ping = w.protos.get('w-jianghu/ping-yizhi');
  assert.ok(Object.keys(ping.ask).some((k) => /殺人名醫|醫治|求醫/.test(k)), '平一指有醫治／殺人名醫 ask');
  const huang = w.protos.get('w-jianghu/huangzhonggong');
  assert.ok(Object.keys(huang.ask).some((k) => /平一指|藥方|心脈/.test(k)), '黃鍾公有琴心／醫治 ask');
  assert.ok(Object.keys(huang.ask).some((k) => /琴|梅莊|四友/.test(k)), '黃鍾公保留原琴／梅莊 ask');
});

test('新增房間：牛家村、嘉興醉仙樓、峨嵋金頂、絕情谷斷腸崖，出口互逆、可達、details≥2、有 spawn', () => {
  const w = makeWorld();
  const rows = [
    ['niujiacun', '牛家村'],
    ['jiaxing-tavern', '醉仙樓'],
    ['emei-jinding', '峨嵋'],
    ['duanchang-cliff', '絕情谷'],
  ];
  const seen = new Set(['w-xiake/entry']);
  const q = ['w-xiake/entry'];
  while (q.length) {
    for (const to of Object.values(w.room(q.shift())?.exits || {})) if (!seen.has(to)) { seen.add(to); q.push(to); }
  }
  for (const [key, namePart] of rows) {
    const r = w.room(`w-xiake/${key}`);
    assert.ok(r, `${key} 房間存在`);
    assert.ok(r.name.includes(namePart), `${key} 名稱含「${namePart}」`);
    assert.ok(r.desc && r.desc.length > 30, `${key} 有 desc`);
    assert.ok(seen.has(r.id), `${key} 可從 entry 抵達`);
    assert.ok(Object.keys(r.details || {}).length >= 2, `${key} details ≥ 2`);
    for (const [dk, dv] of Object.entries(r.details)) assert.ok(dk.trim() && dv.trim(), `${key} detail 非空`);
    assert.ok(r.spawns.some((s) => s.kind === 'npc'), `${key} 至少 1 個 NPC spawn`);
    for (const [dir, to] of Object.entries(r.exits)) {
      const back = Object.entries(w.room(to)?.exits || {}).find(([, v]) => v === r.id);
      assert.ok(back, `${key}.${dir} → ${to} 必須有互逆出口`);
      assert.ok(back[0], `${key} 互逆方向存在`);
    }
  }
  // 接點沒有覆蓋既有出口，且方向互逆。
  assert.equal(w.room('w-xiake/tavern').exits.east, 'w-xiake/niujiacun');
  assert.equal(w.room('w-xiake/niujiacun').exits.west, 'w-xiake/tavern');
  assert.equal(w.room('w-xiake/niujiacun').exits.east, 'w-xiake/jiaxing-tavern');
  assert.equal(w.room('w-xiake/jiaxing-tavern').exits.west, 'w-xiake/niujiacun');
  assert.equal(w.room('w-xiake/dali-city').exits.northeast, 'w-xiake/emei-jinding');
  assert.equal(w.room('w-xiake/emei-jinding').exits.southwest, 'w-xiake/dali-city');
  assert.equal(w.room('w-xiake/jueqing-gate').exits.east, 'w-xiake/duanchang-cliff');
  assert.equal(w.room('w-xiake/duanchang-cliff').exits.west, 'w-xiake/jueqing-gate');
  for (const key of ['niujiacun', 'jiaxing-tavern', 'emei-jinding', 'duanchang-cliff']) {
    const ids = w.room(`w-xiake/${key}`).spawns.map((s) => s.id);
    assert.ok(ids.some((id) => ['w-xiake/yang-kang', 'w-xiake/mu-nianci', 'w-xiake/ke-zhene', 'w-xiake/wanyan-honglie', 'w-xiake/guo-xiang', 'w-xiake/cheng-ying', 'w-xiake/lu-wushuang', 'w-xiake/hong-lingbo'].includes(id)), `${key} 有本輪新 NPC spawn`);
  }
});

test('三條新支線存在、步數 4–6、含 ask／enter／collect／duel、目標唯一且獎勵存在', () => {
  const w = makeWorld();
  const rows = [
    ['w-xiake-shediao', '射鵰英雄傳・牛家村風雪', 'w-xiake/ke-zhene', 6, '牛家村義士'],
    ['w-xiake-shendiao', '神鵰俠侶・峨嵋初陽', 'w-xiake/guo-xiang', 6, '峨嵋初陽'],
    ['w-jianghu-meizhuang-qin', '笑傲江湖・梅莊琴心', 'w-jianghu/huangzhonggong', 5, '梅莊琴心'],
  ];
  const S = w.d.story;
  for (const [id, title, giver, steps, rewardTitle] of rows) {
    const line = S.lines.get(id);
    assert.ok(line, `${id} 存在`);
    assert.equal(line.title, title);
    assert.equal(line.giver, giver);
    assert.equal(line.steps.length, steps);
    assert.ok(line.min > 0 && /^\d+–\d+$/.test(line.levels), `${id} min/levels`);
    const types = line.steps.map((s) => s.goal.type);
    assert.ok(types.includes('ask') && types.includes('duel'), `${id} 含 ask 與 duel`);
    assert.ok(types.includes('enter') && types.includes('collect'), `${id} 含 enter 與 collect`);
    assert.ok(types.includes('ask') && types.includes('duel'));
    for (const st of line.steps) {
      if (st.goal.npc) assert.ok(w.protos.has(st.goal.npc), `${id}/${st.title} NPC 存在`);
      if (st.goal.room) assert.ok(w.room(st.goal.room), `${id}/${st.title} 房間存在`);
      if (st.goal.item) assert.ok(w.protos.has(st.goal.item), `${id}/${st.title} 物品存在`);
      if (st.goal.target) {
        assert.ok(w.protos.has(st.goal.target), `${id}/${st.title} 目標存在`);
        if (st.goal.type === 'duel') assert.ok((w.protos.get(st.goal.target).flags || []).includes('spar'), `${id} duel 目標有 spar`);
      }
      assert.ok(st.title && st.desc && st.done, `${id}/${st.title} 文案完整`);
    }
    const final = line.steps.at(-1);
    assert.equal(final.reward?.title, rewardTitle, `${id} 最終稱號`);
    for (const it of final.reward?.items || []) assert.ok(w.protos.has(it), `${id} 獎勵物品存在 ${it}`);
    // giver 不可與其他故事重複（避免搶話）。
    const others = [...S.lines.values()].filter((l) => l.id !== id && l.giver === giver);
    assert.deepEqual(others.map((l) => l.id), [], `${id} giver 不與其他故事重複`);
  }
  // 全故事擊殺／檢定目標零重複（本輪三條 story 目標皆唯一）。
  const seen = new Map();
  for (const l of S.lines.values()) for (const st of l.steps) if (['kill', 'duel', 'survive'].includes(st.goal?.type)) {
    const t = st.goal.target;
    if (!seen.has(t)) seen.set(t, []);
    seen.get(t).push(l.id);
  }
  const dups = [...seen.entries()].filter(([, ls]) => ls.length > 1);
  assert.deepEqual(dups.map(([t, ls]) => `${t}:${ls.join('|')}`), [], '全故事 kill/duel/survive 目標不得重複');
  for (const t of ['w-xiake/wanyan-honglie', 'w-xiake/hong-lingbo', 'w-jianghu/meizhuang-qin-guard']) {
    assert.ok(seen.has(t), `新目標 ${t} 有被故事使用`);
  }
  for (const t of ['w-xiake/mu-nianci', 'w-xiake/yang-kang', 'w-xiake/ke-zhene', 'w-xiake/guo-xiang', 'w-xiake/cheng-ying', 'w-xiake/lu-wushuang', 'w-jianghu/ping-yizhi', 'w-jianghu/huangzhonggong']) {
    assert.ok([...S.lines.values()].some((l) => l.steps.some((st) => st.goal?.npc === t)), `新 NPC ${t} 有被新支線使用`);
  }
});

async function walk(w, lineId, name) {
  const c = await newChar(w, name);
  const p = c.player;
  const S = w.d.story;
  S.ensure(p);
  const line = S.lines.get(lineId);
  const askAt = async (npcId, topic) => {
    const room = w.d.nav.spawnRoomOf(npcId);
    goto(w, p, room);
    const npc = p.room().livings().find((l) => l.protoId === npcId);
    assert.ok(npc, `${lineId} 找不到 ${npcId} @ ${room}`);
    await c.cmd(`ask @${npc.uid} about ${first(topic)}`);
  };
  await askAt(line.giver, line.topic);
  assert.ok(p.quests.lines[lineId], `${lineId} 接取`);
  for (const step of line.steps) {
    const g = step.goal;
    if (g.type === 'ask') await askAt(g.npc, g.topic);
    else if (g.type === 'collect') {
      if (!p.inv.some((o) => o.protoId === g.item)) { const it = w.clone(g.item); it.moveTo(p); }
      S.onGet(p);
    } else if (g.type === 'enter') goto(w, p, g.room);
    else if (g.type === 'duel') S.onSparWin(p, { protoId: g.target });
    else if (g.type === 'give') {
      goto(w, p, w.d.nav.spawnRoomOf(g.npc));
      const npc = w.clone(g.npc); npc.moveTo(p.room());
      const it = p.inv.find((o) => o.protoId === g.item) || w.clone(g.item);
      it.moveTo(p);
      S.onGive(p, npc, it);
    } else assert.fail(`未支援的 step type ${g.type}`);
  }
  return { p, line, c };
}

test('三條新支線以 walker 實走：ask／collect／enter／duel 全流程完成並取得獎勵', async () => {
  const w = makeWorld();
  for (const [lineId, name, title] of [['w-xiake-shediao', 'jysa', '牛家村義士'], ['w-xiake-shendiao', 'jysb', '峨嵋初陽'], ['w-jianghu-meizhuang-qin', 'jysc', '梅莊琴心']]) {
    const { p, line, c } = await walk(w, lineId, name);
    assert.ok(p.quests.linesDone.includes(lineId), `${lineId} 完成`);
    assert.ok(p.titles.includes(title), `${lineId} 取得稱號 ${title}`);
    const finalItems = line.steps.at(-1).reward?.items || [];
    for (const it of finalItems) assert.ok(p.inv.some((o) => o.protoId === it), `${lineId} 取得最終獎勵 ${it}`);
    w.removeLiving?.(p);
  }
});

test('新人物可用 ask 指令對話：楊康／穆念慈感情線、郭襄峨嵋、平一指醫治', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'jysask');
  const p = c.player;
  goto(w, p, 'w-xiake/jiaxing-tavern');
  let out = strip(await c.cmd('ask 楊康 about 穆念慈'));
  assert.match(out, /穆念慈|比武招親|感情/);
  out = strip(await c.cmd('ask 柯鎮惡 about 牛家村'));
  assert.match(out, /牛家村|風雪|十八年/);
  goto(w, p, 'w-xiake/niujiacun');
  out = strip(await c.cmd('ask 穆念慈 about 楊康'));
  assert.match(out, /楊康|小王爺|感情/);
  goto(w, p, 'w-xiake/emei-jinding');
  out = strip(await c.cmd('ask 郭襄 about 峨嵋'));
  assert.match(out, /峨嵋|金頂|開山祖師/);
  goto(w, p, 'w-jianghu/fuwei-old-house');
  out = strip(await c.cmd('ask 平一指 about 殺人名醫'));
  assert.match(out, /殺人名醫|醫|規矩/);
  goto(w, p, 'w-jianghu/meizhuang-qin');
  out = strip(await c.cmd('ask 黃鍾公 about 平一指'));
  assert.match(out, /平一指|藥方|心脈|琴/);
});

test('新武器／秘笈／任務物品：型別、書本技能、100% 掉落與任務獎勵皆正確', async () => {
  const w = makeWorld();
  const weapons = ['yangjia-qiang', 'mu-nianci-sword', 'ke-zhene-staff', 'wanyan-saber', 'emei-sword', 'cheng-ying-flute', 'lu-wushuang-dao', 'hong-lingbo-sword'];
  for (const k of weapons) {
    const it = w.protos.get(`w-xiake/${k}`);
    assert.ok(it, `${k} 存在`);
    assert.equal(it.type, 'weapon');
    assert.ok(it.weapon?.damage > 0, `${k} 有傷害`);
  }
  const books = {
    'yangjia-qiangpu': 'staff',
    'emei-jianfa-manual': 'emei-jianfa',
    'dugu-jiujian-canpian': 'dugu-jiujian',
  };
  for (const [k, skill] of Object.entries(books)) {
    const it = w.protos.get(`w-xiake/${k}`);
    assert.ok(it, `${k} 存在`);
    assert.equal(it.type, 'book');
    assert.equal(it.book?.skill, skill, `${k} 傳授 ${skill}`);
    assert.ok(it.book?.max > 0);
  }
  assert.ok(w.protos.get('w-xiake/jinguo-secret-order')?.type === 'misc');
  assert.ok(w.protos.get('w-jianghu/qin-xin-jianpu')?.type === 'book');
  assert.equal(w.protos.get('w-jianghu/qin-xin-jianpu')?.book?.skill, 'meizhuang-force');
  assert.ok(w.protos.get('w-jianghu/qin-xin-sword')?.type === 'weapon');
  assert.ok(w.protos.get('w-jianghu/qin-xin-an')?.type === 'misc');
  // 實際研讀峨嵋劍法秘笈：學會 emei-jianfa。
  const c = await newChar(w, 'jysbook');
  const p = c.player;
  p.jing = 99999;
  p.skills.literate = 20;
  p.skills.sword = 100;
  const manual = w.clone('w-xiake/emei-jianfa-manual');
  manual.moveTo(p);
  await c.cmd(`study ${manual.name} 20`);
  assert.ok(p.skills['emei-jianfa'] > 0, '研讀峨嵋劍法秘笈可習得 emei-jianfa');
});

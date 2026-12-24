// v94：《凡人修仙傳・人界篇》世界總驗收 —— 30 房、19 派、19 掌門、核心／妖獸、54 新模擬玩家、新武學秘笈。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import fanrenWorld from '../core/content/fanren-world.js';
import { FAMILIES } from '../core/realms.js';
import { SECT_FAMILIES, SECT_MASTERS } from '../core/content/sects.js';
import { SIM_SECTS } from '../core/content/sims.js';
import { FANREN_SECT_FAMILIES, FANREN_SECT_MASTERS, FANREN_SIM_SECTS } from '../core/content/fanren-sects.js';
import { FANREN_ARTS, FANREN_FORCES, FANREN_BOOKS } from '../core/content/fanren-arts.js';
import { MASTER_ARTS } from '../core/content/sect-arts.js';
import { LANDMARKS, AREAS } from '../core/content/atlas.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const full = (id) => (id?.includes('/') ? id : `w-fanren-human/${id}`);

const ROOMS = ['qixuan-back', 'shenshou-valley', 'tainan-market', 'huangfeng-hall', 'baicao-garden', 'yuelu-hall', 'yanyue-gate', 'blood-woods', 'blood-palace', 'luoyun-gate', 'kuixing-isle', 'miaoyin-post', 'tianxing-city', 'tianxing-teleport', 'shengshan-foot', 'yuancishan-hall', 'nixing-camp', 'outer-sea', 'fengxi-cave', 'xutian-mist', 'xutian-treasure', 'zhenmo-hall', 'zhuimo-woods', 'zhuimo-array', 'dajin-market', 'yinluo-altar', 'kunwu-forge', 'kunwu-tower', 'hanli-hall', 'feisheng-rift'];
const CORE = {
  'mo-juren': 360, 'qu-hun': 430, 'li-huayuan': 520, 'linghu-laozu': 760, 'nangong-wan': 860,
  'zhongwu-zhanglao': 510, 'lv-luo': 730, 'cheng-tiankun': 730, 'wei-wuya': 920, 'jianyuan-zhanglao': 710,
  'hehuan-laomo': 920, 'wang-tiangu': 740, 'wang-chan': 540, 'moyan-zhanglao': 730, 'dongmen-tu': 750,
  'zhiyang-shangren': 920, 'wanfa-zhanglao': 720, 'tianxing-shuangsheng': 930, 'ling-yuling': 590,
  'liudao-jisheng': 940, 'wen-tianren': 620, 'ziling-xianzi': 840, 'qian-laomo': 925, 'hanli-shangren': 945,
  'dayan-canhun': 880, 'hulaoguai': 1035, 'jiyin-zushi': 740, 'wan-tianming': 770, 'man-huzi': 775,
  'xuan-gu': 790, 'feng-xi': 820, 'feng-laoguai': 1030, 'xiang-zhili': 1050, 'han-li': 1080, 'bing-feng': 1020,
  'che-laoyao': 975, 'yinchi-yecha': 840, 'qingjiao-wang': 860, 'dujiao': 680, 'guiyao': 690,
  'huochan-shou': 675, 'shuangtou-yinlang': 690, 'biyan-jiaojiao': 705, 'jinbei-yaolang': 715, 'ziwen-xie': 710,
  'tiansha-moshi': 750, 'wuse-kongque': 850,
};
const FAMILY_NAMES = {
  'fr-huangfeng': '黃楓谷', 'fr-yanyue': '掩月宗', 'fr-lingshou': '靈獸山', 'fr-luoyun': '落雲宗', 'fr-huayi': '化意門',
  'fr-gujian': '古劍門', 'fr-hehuan': '合歡宗', 'fr-guiling': '鬼靈門', 'fr-moyan': '魔焰門', 'fr-yuling': '御靈宗',
  'fr-taiyi': '太一門', 'fr-wanfa': '天道盟（萬法門）', 'fr-tianxing': '天星宮', 'fr-nixing': '逆星盟（六道魔門）',
  'fr-miaoyin': '妙音門', 'fr-yinluo': '陰羅宗', 'fr-xiaoji': '小極宮', 'fr-dayan': '大衍宗（千竹教）', 'fr-tianmo': '大晉天魔宗',
};
const ROOTS = {
  'fr-huangfeng': ['不限', '偽靈根'], 'fr-yanyue': ['水', '木'], 'fr-lingshou': ['木', '土'], 'fr-luoyun': ['不限'],
  'fr-huayi': ['金', '土'], 'fr-gujian': ['金', '風'], 'fr-hehuan': ['暗', '水'], 'fr-guiling': ['暗', '火'],
  'fr-moyan': ['火', '暗'], 'fr-yuling': ['木', '暗'], 'fr-taiyi': ['火', '金'], 'fr-wanfa': ['真靈根'],
  'fr-tianxing': ['五行均衡'], 'fr-nixing': ['暗', '火'], 'fr-miaoyin': ['水', '風'], 'fr-yinluo': ['暗'],
  'fr-xiaoji': ['冰', '水'], 'fr-dayan': ['不限'], 'fr-tianmo': ['暗', '火'],
};

test('凡人世界：zone 欄位、49 房（主線 30＋靈獸棲地 19）、三板塊、aura/portal/entry、全部互逆可達、details≥2、spawns≥1、safe 房', () => {
  const w = makeWorld();
  assert.equal(fanrenWorld.id, 'w-fanren-human');
  assert.equal(fanrenWorld.name, '凡人修仙・人界篇');
  assert.equal(fanrenWorld.reset, 900);
  assert.equal(fanrenWorld.aura, 'mortal_thin');
  assert.equal(fanrenWorld.world.key, 'fanren');
  assert.equal(fanrenWorld.world.name, '凡人修仙・人界篇');
  assert.equal(fanrenWorld.world.levels, '180–1110');
  assert.equal(fanrenWorld.world.entry, 'w-fanren-human/qixuan-back');
  const z = w.zones.get('w-fanren-human');
  assert.ok(z, 'zone 已載入');
  assert.equal([...w.rooms.values()].filter((r) => r.zone === 'w-fanren-human').length, 49);
  for (const r of w.zones.get('w-fanren-human').rooms) assert.ok(r.has('mortal_thin'), `${r.id} 靈氣旗標`);
  const entry = w.room('w-fanren-human/qixuan-back');
  assert.ok(entry.has('portal') && entry.has('safe'), '入口 portal+safe');
  assert.ok(entry.has('mortal_thin'), '入口有 mortal_thin flag');
  const safeIds = ['qixuan-back', 'tainan-market', 'kuixing-isle', 'tianxing-city', 'zhenmo-hall', 'dajin-market', 'hanli-hall', 'feisheng-rift'];
  for (const key of ROOMS) {
    const r = w.room(`w-fanren-human/${key}`);
    assert.ok(r, `${key} 存在`);
    assert.ok(Object.keys(r.details || {}).length >= 2, `${key} details≥2`);
    assert.ok((r.spawns || []).length >= 1, `${key} spawns≥1`);
    assert.ok(Object.keys(r.exits || {}).length >= 1, `${key} 有出口`);
    assert.ok(r.has('mortal_thin'), `${key} mortal_thin`);
    for (const [dir, to] of Object.entries(r.exits)) {
      const t = w.room(to);
      assert.ok(t, `${key}.${dir} → ${to} 存在`);
      const opp = { north: 'south', south: 'north', east: 'west', west: 'east', up: 'down', down: 'up' }[dir];
      assert.equal(t.exits[opp], r.id, `${key} ↔ ${to} 互逆`);
    }
  }
  for (const key of safeIds) assert.ok(w.room(`w-fanren-human/${key}`).has('safe'), `${key} safe`);
  // 由入口 BFS 可達全部房間
  const seen = new Set(['w-fanren-human/qixuan-back']);
  const q = ['w-fanren-human/qixuan-back'];
  while (q.length) {
    const cur = w.room(q.shift());
    for (const to of Object.values(cur.exits)) if (to.startsWith('w-fanren-human/') && !seen.has(to)) { seen.add(to); q.push(to); }
  }
  assert.equal(seen.size, 49, '49 房全部由入口可達');
  // 地圖與區域表
  for (const key of ROOMS) assert.ok(LANDMARKS.some(([, id]) => id === `w-fanren-human/${key}`), `${key} 有地標`);
  assert.ok(AREAS.some((a) => a.zone === 'w-fanren-human' && a.levels === '180–1110'), 'AREAS 有凡人世界');
  const world = w.d.nav.worlds().find((x) => x.key === 'fanren');
  assert.ok(world && world.entry === 'w-fanren-human/qixuan-back', 'portal fanren 入口正確');
});

test('19 派：名稱精確、家門 home 可達、roots/六稱號/force、FAMILIES 97、SECT_MASTERS 19 位掌門', () => {
  const w = makeWorld();
  assert.equal(Object.keys(FAMILIES).length, 97, 'FAMILIES 97 派');
  assert.equal(Object.keys(SECT_FAMILIES).filter((id) => id.startsWith('fr-')).length, 19);
  for (const [id, name] of Object.entries(FAMILY_NAMES)) {
    const f = FAMILIES[id];
    assert.ok(f, `${id} 在 FAMILIES`);
    assert.equal(f.name, name);
    assert.equal(f.world, '凡人修仙・人界篇');
    assert.equal(f.force, `${id}-force`);
    assert.ok(w.d.skills.def(f.force), `${id} force 技能存在`);
    assert.ok(f.home && w.room(f.home), `${id} home ${f.home} 存在`);
    assert.equal(f.ranks.length, 6, `${id} 六個稱號`);
    assert.deepEqual(f.roots, ROOTS[id], `${id} 靈根`);
    assert.ok(f.desc && f.desc.includes(name), `${id} 有門派簡介`);
    assert.ok(f.feature, `${id} 有特色`);
  }
  const frMasters = SECT_MASTERS.filter((s) => s.family.startsWith('fr-'));
  assert.equal(frMasters.length, 19, '19 位凡人掌門在 SECT_MASTERS');
  assert.equal(FANREN_SECT_MASTERS.length, 19);
  for (const spec of frMasters) {
    const p = w.protos.get(spec.npc);
    assert.ok(p, `${spec.npc} 存在`);
    assert.equal(p.level, spec.level);
    assert.equal(p.master?.family, spec.family, `${spec.npc} 是 ${spec.family} 的入門師父`);
    assert.equal(p.master?.rank, 1);
    assert.ok(p.ask?.['拜師|入門|加入'], `${spec.npc} 可問拜師`);
    assert.ok(Object.keys(spec.extraTeaches).length >= 1, `${spec.family} extraTeaches`);
    for (const art of Object.keys(spec.extraTeaches)) assert.ok(w.d.skills.def(art), `${spec.family} 教 ${art} 存在`);
    assert.ok(MASTER_ARTS[spec.npc]?.length >= 3, `${spec.npc} MASTER_ARTS 含內功＋至少 2 特殊功`);
  }
});

test('核心與妖獸 47 位：等級精確、ask≥3、技能≥4、≥2 abilities、兵器／掉落存在、掌門/妖獸 flags', () => {
  const w = makeWorld();
  for (const [key, level] of Object.entries(CORE)) {
    const p = w.protos.get(`w-fanren-human/${key}`);
    assert.ok(p, `${key} 存在`);
    assert.equal(p.level, level, `${key} 等級 ${level}`);
    assert.ok(p.name && p.title && p.desc && p.gender, `${key} 基本欄位`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${key} ask≥3`);
    assert.ok(Object.keys(p.skills || {}).length >= 4, `${key} 技能≥4`);
    assert.ok((p.abilities || []).length >= 2, `${key} abilities≥2`);
    assert.ok(p.weapon && w.protos.get(full(p.weapon)), `${key} 兵器存在 (${p.weapon})`);
    assert.ok((p.drops || []).length >= 1, `${key} 掉落`);
    for (const d of p.drops) assert.ok(w.protos.get(full(d.item)), `${key} 掉落 ${d.item} 存在`);
    assert.ok(p.ids.includes(p.name), `${key} ids 含名字`);
  }
  // 掌門 spar／boss 與妖獸 boss
  for (const id of ['li-huayuan', 'nangong-wan', 'han-li', 'hulaoguai', 'liudao-jisheng', 'qian-laomo', 'hanli-shangren', 'feng-xi', 'bing-feng', 'che-laoyao', 'tiansha-moshi', 'wuse-kongque']) {
    const p = w.protos.get(`w-fanren-human/${id}`);
    assert.ok(p.flags.includes('spar') || p.flags.includes('boss'), `${id} 有 spar 或 boss`);
  }
  for (const id of ['hulaoguai', 'liudao-jisheng', 'qian-laomo', 'hanli-shangren', 'feng-xi', 'bing-feng', 'che-laoyao', 'tiansha-moshi', 'wuse-kongque']) {
    assert.ok(w.protos.get(`w-fanren-human/${id}`).flags.includes('boss'), `${id} boss`);
  }
  for (const id of ['dujiao', 'guiyao', 'huochan-shou', 'shuangtou-yinlang', 'biyan-jiaojiao', 'jinbei-yaolang', 'ziwen-xie']) {
    assert.ok(w.protos.get(`w-fanren-human/${id}`).flags.includes('boss'), `${id} 妖獸 boss`);
  }
  // 特定劇情人物的 spawn 房
  assert.equal(w.d.nav.spawnRoomOf('w-fanren-human/mo-juren'), 'w-fanren-human/shenshou-valley');
  assert.equal(w.d.nav.spawnRoomOf('w-fanren-human/li-huayuan'), 'w-fanren-human/huangfeng-hall');
  assert.equal(w.d.nav.spawnRoomOf('w-fanren-human/han-li'), 'w-fanren-human/qixuan-back');
  assert.equal(w.d.nav.spawnRoomOf('w-fanren-human/hanli-shangren'), 'w-fanren-human/hanli-hall');
});

test('拜師與問答：ask 掌門 about 拜師、bai 入黃楓谷、ask 墨居仁 about 靈根、ask 韓立 about 掌天瓶、help family 有 19 派簡介', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-fanren-human/huangfeng-hall');
  const ask = strip(await c.cmd('ask 李化元 about 拜師'));
  assert.match(ask, /黃楓谷|拜師|收徒/);
  const bai = strip(await c.cmd('bai 李化元'));
  assert.match(bai, /黃楓谷|弟子|磕了/, `bai 李化元：${bai.slice(0, 100)}`);
  assert.equal(p.family, 'fr-huangfeng');
  goto(w, p, 'w-fanren-human/shenshou-valley');
  const askMo = strip(await c.cmd('ask 墨居仁 about 靈根'));
  assert.match(askMo, /靈根|資質/);
  goto(w, p, 'w-fanren-human/qixuan-back');
  const askHan = strip(await c.cmd('ask 韓立 about 掌天瓶'));
  assert.match(askHan, /掌天瓶|綠液|小瓶/, `ask 韓立 掌天瓶：${askHan.slice(0, 100)}`);
  const help = strip(await c.cmd('help family all'));
  for (const name of Object.values(FAMILY_NAMES)) assert.ok(help.includes(name), `help family all 顯示 ${name}`);
  assert.ok(help.includes(FAMILIES['fr-huangfeng'].desc), 'help family all 顯示黃楓谷簡介');
});

test('54 位新模擬玩家：19 派 54 人、SIM_SECTS 103、sim.all() 222、零重名與互含、無 token 缺失', () => {
  const w = makeWorld();
  const all = w.d.sim.all();
  assert.equal(all.length, 222, '168＋54＝222 位模擬玩家');
  assert.equal(SIM_SECTS.length, 103, '原 84＋19 派');
  assert.equal(FANREN_SIM_SECTS.length, 19, 'FANREN_SIM_SECTS 19 派');
  assert.equal(FANREN_SIM_SECTS.reduce((n, s) => n + s.members.length, 0), 54, '合計 54 位');
  assert.equal(FANREN_SIM_SECTS.filter((s) => s.members.length === 3).length, 16, '16 派各 3 人');
  assert.equal(FANREN_SIM_SECTS.filter((s) => s.members.length === 2).length, 3, '3 派各 2 人');
  const names = all.map((s) => s.name);
  assert.equal(new Set(names).size, 222, '222 名字不重複');
  const npcNames = new Set([...w.protos.values()].filter((p) => p.kind === 'npc' && !p.sim && p.zone !== 'sim').map((p) => p.name));
  assert.deepEqual(names.filter((n) => npcNames.has(n)), [], '不與 NPC 同名');
  const contained = [];
  for (const n of names) for (const m of npcNames) if (m !== n && (m.includes(n) || n.includes(m))) contained.push(`${n}/${m}`);
  assert.deepEqual(contained, [], '不與 NPC 名字互為包含');
  for (const s of FANREN_SIM_SECTS) {
    assert.equal(s.zone, 'w-fanren-human');
    assert.ok(s.force && w.d.skills.def(s.force), `${s.id} force`);
    assert.ok(w.protos.get(full(s.weapon))?.weapon, `${s.id} 兵器`);
    assert.ok(w.protos.get(full(s.manual))?.book, `${s.id} 秘笈`);
    for (const d of s.bonusDrops) assert.ok(w.protos.get(full(d.item)), `${s.id} bonusDrops ${d.item}`);
    for (const m of s.members) assert.ok(w.protos.get(`sim/${s.id}-${m.key}`), `sim/${s.id}-${m.key} 已生成`);
  }
  // 驗證每個新 sim 都可以在世界上活動（至少分佈於 w-fanren-human 非 safe 房）
  const fanrenSims = all.filter((s) => s.room()?.zone === 'w-fanren-human');
  assert.ok(fanrenSims.length >= 38, `凡人世界有 ${fanrenSims.length} 位模擬玩家`);
});

test('21 門鎮派武學＋19 心法＋21 本秘笈：註冊、2 絕招、可 study／enable／perform', async () => {
  const w = makeWorld();
  const S = w.d.skills;
  assert.equal(Object.keys(FANREN_FORCES).length, 19);
  assert.equal(Object.keys(FANREN_ARTS).length, 21);
  assert.equal(Object.keys(FANREN_BOOKS).length, 21);
  for (const id of Object.keys(FANREN_FORCES)) {
    const d = S.def(id);
    assert.ok(d && d.type === 'special' && d.cats.includes('force'), `${id} force`);
    assert.ok(d.name && d.desc && d.breakthrough && d.dazuo, `${id} 基本欄位`);
  }
  for (const id of Object.keys(FANREN_ARTS)) {
    const d = S.def(id);
    assert.ok(d && d.type === 'special', `${id} special`);
    assert.ok(d.actions.length >= 2 && d.parryMsgs.length >= 1, `${id} 出招／招架描述`);
    assert.equal(Object.keys(d.performs || {}).length, 2, `${id} 2 絕招`);
    for (const pf of Object.values(d.performs)) {
      assert.ok(pf.name && pf.msg.includes(`「${pf.name}」`) && pf.msg.includes('$N'), `${id} 絕招訊息`);
      assert.ok(['damage', 'multi', 'aoe', 'busy'].includes(pf.kind));
    }
    assert.ok(w.protos.get(`w-fanren-human/${id}-manual`)?.book, `${id} 秘笈`);
  }
  // 實際 study／enable／perform 六門代表武學
  const c = await newChar(w);
  const p = c.player;
  p.jing = 999999; p.neili = 999999;
  for (const k of ['force', 'sword', 'blade', 'unarmed', 'spells', 'dodge', 'parry', 'literate']) p.skills[k] = 200;
  goto(w, p, 'village/woods');
  const trials = [['qingyuan-jianjue', 'sword'], ['yuanci-shenguang', 'spells'], ['wuzi-tongxinmo', 'spells'], ['bixie-shenlei', 'spells'], ['fansheng-zhenmo', 'spells'], ['taiyi-chunyang', 'unarmed']];
  for (const [art, cat] of trials) {
    const book = w.clone(`w-fanren-human/${art}-manual`);
    book.moveTo(p);
    await c.cmd(`study ${book.name} 20`);
    assert.ok((p.skills[art] || 0) > 0, `study 習得 ${art}`);
    p.skills[art] = 100;
    const en = strip(await c.cmd(`enable ${cat} ${art}`));
    assert.match(en, /主技能|激發|已經|劍|掌|法|雷/, `${art} 可 enable`);
    const m = w.clone('village/wild-boar');
    m.moveTo(p.room());
    m.hp = 999999;
    p.neili = 100000;
    const out = strip(await c.cmd(`perform ${cat}.p1 ${m.ids[0]}`));
    assert.ok(out.includes(FANREN_ARTS[art].performs.p1.name) || /絕招|施展/.test(out), `${art} 可 perform（${out.slice(0, 80)}）`);
    w.d.combat.stopAll(p); w.removeLiving(m);
  }
});

test('新物品：修煉資源、虛天鼎、妖丹、真靈材料、秘笈齊全；妖獸 100% 掉對應材料', () => {
  const w = makeWorld();
  const must = ['lingcao', 'lingcao-100', 'lingcao-1000', 'matured-herb', 'bottle-liquid', 'zhuji-dan', 'jiangchen-dan', 'butian-dan', 'xu-tian-ding', 'ganlan-bingyan', 'fenglei-chi', 'fenglei-chi-zhu-yu', 'liefeng-shou-yaoyu', 'shangguleipeng-jingyu', 'yuanci-shenguang-jade', 'wuxing-zhibao', 'wuse-kongque-xue', 'feisheng-jade', 'zhenling-gu-yu', 'jingxue-canpian', 'tiansha-moshi-core', 'dujiao-yaodan', 'dujiao-sinew', 'guiyao-yaodan', 'xuangui-jia', 'huochan-yaodan', 'yinlang-yaodan', 'biyan-yaodan', 'jinbei-yaodan', 'ziwen-yaodan', 'fengxi-yaodan', 'bingfeng-yaodan', 'chelaoyao-yaodan', 'bixie-shenlei', 'wuzi-tongxinmo', 'dageng-jianzhen', 'bixie-shenlei-manual', 'wuzi-tongxinmo-manual', 'dageng-jianzhen-manual'];
  for (const id of must) assert.ok(w.protos.get(`w-fanren-human/${id}`), `物品 ${id} 存在`);
  const beats = [['dujiao', 'dujiao-yaodan'], ['guiyao', 'guiyao-yaodan'], ['feng-xi', 'fenglei-chi'], ['wuse-kongque', 'wuse-kongque-xue'], ['tiansha-moshi', 'tiansha-moshi-core'], ['bing-feng', 'bingfeng-yaodan'], ['che-laoyao', 'chelaoyao-yaodan']];
  for (const [npc, item] of beats) {
    const p = w.protos.get(`w-fanren-human/${npc}`);
    assert.ok(p.drops.some((d) => d.item === item && d.chance === 1), `${npc} 100% 掉 ${item}`);
  }
});

test('世界練功帶：180–1110 每 5 級都有不主動攻擊的普通練功妖獸（187 隻），按板塊分散在非安全區', () => {
  const w = makeWorld();
  const rooms = [...w.rooms.values()].filter((r) => r.zone === 'w-fanren-human');
  const wildRooms = new Map();
  for (const r of rooms) {
    for (const s of r.spawns) {
      const p = w.protos.get(s.id);
      if (p?.name?.startsWith('靈獸·')) wildRooms.set(p.id, r);
    }
  }
  assert.equal(wildRooms.size, 187, '187 隻練功妖獸');
  const entry = w.room('w-fanren-human/qixuan-back');
  assert.equal(entry.spawns.length, 3, '入口 spawn = 2 NPC＋1 item，不再塞入 187 隻靈獸');
  const bands = new Set();
  for (const [id, r] of wildRooms) {
    const p = w.protos.get(id);
    assert.equal(r.has('safe'), false, `${p.name} 棲息在非安全區（${r.id}）`);
    assert.equal(p.kind, 'npc');
    assert.ok(!(p.flags || []).includes('aggressive') && !(p.flags || []).includes('elite'), `${p.name} 不主動、不精英`);
    assert.ok(w.d.service.trainable(p), `${p.name} trainable`);
    assert.ok((p.drops || []).length >= 2, `${p.name} 有對應掉落`);
    for (const d of p.drops) {
      assert.ok(w.protos.get(w.resolveId('w-fanren-human', d.item)), `${p.name} 掉落 ${d.item} 存在`);
    }
    bands.add(Math.floor((p.level - 1) / 5));
  }
  for (let b = 35; b <= 221; b++) assert.ok(bands.has(b), `缺 ${b * 5 + 1}–${b * 5 + 5} 練功帶`);
  // 板塊分布：天南 L180–350、亂星海 L355–700、大晉 L705–1110
  const regionOf = (level) => (level <= 350 ? '天南' : level <= 700 ? '亂星海' : '大晉');
  const roomRegion = {
    'shenshou-valley': '天南', 'huangfeng-hall': '天南', 'baicao-garden': '天南', 'yuelu-hall': '天南', 'blood-woods': '天南', 'blood-palace': '天南',
    'tianxing-teleport': '亂星海', 'shengshan-foot': '亂星海', 'yuancishan-hall': '亂星海', 'nixing-camp': '亂星海',
    'outer-sea': '亂星海', 'fengxi-cave': '亂星海', 'xutian-mist': '亂星海', 'xutian-treasure': '亂星海',
    'zhuimo-woods': '大晉', 'zhuimo-array': '大晉', 'yinluo-altar': '大晉', 'kunwu-forge': '大晉', 'kunwu-tower': '大晉',
  };
  // 靈獸棲地（fanren-lairs.js）依前綴歸板塊
  const lairRegion = { hf: '天南', blood: '天南', sea: '亂星海', demon: '大晉', yin: '大晉' };
  for (const [id, r] of wildRooms) {
    const p = w.protos.get(id);
    const key = r.id.slice('w-fanren-human/'.length);
    assert.equal(roomRegion[key] || lairRegion[key.split('-')[0]], regionOf(p.level), `${p.name} 應在對應板塊房間（實際 ${key}）`);
  }
  assert.ok(w.room('w-fanren-human/shenshou-valley').spawns.some((s) => s.id === 'w-fanren-human/wild-180'), '天南起點棲息 L180 妖獸');
  assert.ok(w.room('w-fanren-human/kunwu-tower').spawns.some((s) => s.id === 'w-fanren-human/wild-1110'), '大晉深處棲息 L1110 妖獸');
});

test('凡人主線 4 條（虛天鼎／元磁神光／天南三大修士／飛昇）存在、giver 可接、目標唯一、validate 乾淨', () => {
  const w = makeWorld();
  const ids = ['w-fanren-xutian', 'w-fanren-yuanci', 'w-fanren-hulaoguai', 'w-fanren-jixiao'];
  const lines = [...w.d.story.lines.values()].filter((l) => l.zone === 'w-fanren-human');
  assert.ok(lines.length >= 4, '至少 4 條凡人劇情');
  for (const id of ids) {
    const l = w.d.story.lines.get(id);
    assert.ok(l, `${id} 存在`);
    assert.ok(l.title && l.giver && w.protos.get(l.giver), `${id} giver 存在`);
    assert.ok(l.steps.length >= 5, `${id} 至少 5 步`);
    assert.ok(l.steps.some((s) => ['ask', 'enter', 'collect'].includes(s.goal.type)), `${id} 有探索步`);
  }
  const targets = new Map();
  for (const l of w.d.story.lines.values()) for (const st of l.steps) {
    if (!['kill', 'duel', 'survive'].includes(st.goal?.type)) continue;
    const t = st.goal.target;
    if (!targets.has(t)) targets.set(t, []);
    targets.get(t).push(l.id);
  }
  const dup = [...targets.entries()].filter(([, ls]) => ls.length > 1);
  assert.deepEqual(dup, [], '全故事擊殺／檢定目標 0 重複');
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  assert.equal([...w.rooms.values()].filter((r) => r.zone === 'w-fanren-human').length, 49, '49 房（主線 30＋靈獸棲地 19）');
  assert.ok(lines.every((l) => l.steps.every((s) => s.goal?.type !== 'duel' || w.protos.get(s.goal.target))), 'duel 目標存在');
});

test('萬界星門 portal fanren 可直達七玄門後山；portal home 可回星門；所有主線 giver 都在安全房或可達', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'gate/hall');
  assert.match(strip(await c.cmd('portal fanren')), /⚠.*建議 180–1110 級/, '低等角色第一次只提醒');
  assert.equal(p.room().id, 'gate/hall');
  const out = strip(await c.cmd('portal fanren'));
  assert.equal(p.room().id, 'w-fanren-human/qixuan-back', `portal fanren 到七玄門後山（${out.slice(0, 80)}）`);
  assert.ok(p.room().has('portal') && p.room().has('safe'));
  const back = strip(await c.cmd('portal home'));
  assert.equal(p.room().id, 'gate/hall', `portal home 回萬界星門（${back.slice(0, 80)}）`);
  for (const l of [...w.d.story.lines.values()].filter((x) => x.zone === 'w-fanren-human')) {
    const giver = w.protos.get(l.giver);
    assert.ok(giver, `${l.id} giver 存在`);
    const room = w.room(w.d.nav.spawnRoomOf(l.giver));
    assert.ok(room, `${l.id} giver 有 spawn 房`);
    // 所有主線起點都應在可安全接取的房間（safe 或至少非 aggressive 怪房）
    assert.ok(room.has('safe') || !room.spawns.some((s) => (w.protos.get(s.id)?.flags || []).includes('aggressive')), `${l.id} giver 房 ${room.id} 安全`);
  }
});

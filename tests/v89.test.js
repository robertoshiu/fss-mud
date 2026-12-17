// v89：韋小寶十大組織人物、麗春院外前哨／廈門渡口／延平郡王府府門・偏廳與相關道具。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const hasFlag = (r, f) => (r.flags && typeof r.flags.has === 'function') ? r.flags.has(f) : (r.flags || []).includes(f);

// key / name / level / 是否重要反派(boss)
const ORG_NPCS = [
  ['zhang-kangnian', '張康年', 68], ['zhao-qixian', '趙齊賢', 68], ['wen-youdao', '溫有道', 35], ['wen-youfang', '溫有方', 35],
  ['kangqinwang-jieshu', '康親王傑書', 50], ['shi-lang', '施琅', 130], ['zhao-liangdong', '趙良棟', 120], ['zhang-yong', '張勇', 115], ['wang-jinbao', '王進寶', 118], ['sun-sike', '孫思克', 125],
  ['yang-yizhi', '楊溢之', 95], ['xia-guoxiang', '夏國相', 88],
  ['feng-jizhong', '風際中', 95], ['guan-anji', '關安基', 88], ['qian-laoben', '錢老本', 80], ['fan-gang', '樊綱', 85], ['gao-yanchao', '高彥超', 82], ['xuanzhen-daoren', '玄貞道人', 92],
  ['xu-xueting', '許雪亭', 96], ['zhang-danyue', '張淡月', 95], ['wugen-daoren', '無根道人', 95],
  ['wu-lishen', '吳立身', 86], ['liu-yizhou', '劉一舟', 72],
  ['chengxin', '澄心', 115], ['huicong', '晦聰方丈', 128],
  ['situ-bolei', '司徒伯雷', 90], ['situ-he', '司徒鶴', 80],
  ['a-qi', '阿琪', 78], ['qiluonuofu', '齊洛諾夫', 105],
  ['zheng-jing', '鄭經', 75], ['zheng-keshuang-2', '鄭克塽', 85],
];

const NEW_ROOMS = ['lichun-court', 'xiamen-ferry', 'yanping-gate', 'yanping-side-hall'];
const MAIN_ITEMS = ['wei-io-u', 'zheng-keshuang-jade', 'dongning-surrender', 'wei-io-u-2'];

test('十大組織 32 位新人物：存在／等級／ask≥3／技能≥4／abilities≥2／兵器／100% 掉落；名字不撞模擬玩家', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  const simNames = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'sim').map((p) => p.name);
  for (const [key, name, level] of ORG_NPCS) {
    const id = `w-xiake/${key}`;
    const p = w.protos.get(id);
    assert.ok(p, `${id}（${name}）存在`);
    assert.equal(p.name, name, `${key} 名稱`);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
    assert.equal(p.zone, 'w-xiake');
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${name} ask≥3`);
    assert.ok(Object.keys(p.skills || {}).length >= 4, `${name} 技能≥4`);
    assert.ok((p.abilities || []).length >= 2, `${name} abilities≥2`);
    assert.ok(p.weapon, `${name} 有兵器`);
    const wid = p.weapon.includes('/') ? p.weapon : `w-xiake/${p.weapon}`;
    assert.ok(w.protos.get(wid), `${name} 兵器 ${p.weapon} 存在`);
    assert.ok((p.drops || []).some((d) => d.chance === 1), `${name} 有 100% 掉落`);
    assert.ok(p.desc && p.desc.length >= 20, `${name} 有 desc`);
    assert.ok(p.chat?.lines?.length >= 2, `${name} 有 chat`);
    assert.ok((p.flags || []).includes('spar'), `${name} 可切磋 spar`);
    for (const s of simNames) assert.ok(!p.name.includes(s) && !s.includes(p.name), `${name} 不可與 sim「${s}」互含`);
    assert.ok(w.d.nav.spawnRoomOf(id), `${name} 有 spawn`);
  }
  // 重要反派與指定 flags
  for (const key of ['xu-xueting', 'zhang-danyue', 'wugen-daoren', 'qiluonuofu', 'feng-xifan', 'zheng-keshuang', 'zheng-keshuang-2']) {
    assert.ok((w.protos.get(`w-xiake/${key}`).flags || []).includes('boss'), `${key} 有 boss flag`);
  }
  for (const key of ['zheng-keshuang', 'zheng-keshuang-2']) {
    const fl = w.protos.get(`w-xiake/${key}`).flags || [];
    assert.ok(fl.includes('spar') && fl.includes('subdue'), `${key} 有 spar/subdue`);
  }
  for (const key of ['feng-xifan']) {
    assert.ok((w.protos.get(`w-xiake/${key}`).flags || []).includes('subdue'), `${key} 有 subdue`);
  }
  // 順治／行癡和尚；鄭克塽二公子；齊洛諾夫火槍親衛隊長；鄭經延平郡王
  assert.match(w.protos.get('w-xiake/shunzhi').title + '|' + (w.protos.get('w-xiake/shunzhi').ids || []).join(','), /行癡和尚/);
  assert.match(w.protos.get('w-xiake/shunzhi').title, /行癡|順治/);
  assert.match(w.protos.get('w-xiake/zheng-keshuang-2').title, /延平郡王二公子/);
  assert.match(w.protos.get('w-xiake/qiluonuofu').title, /羅剎火槍親衛隊長/);
  assert.match(w.protos.get('w-xiake/zheng-jing').title, /延平郡王/);
  assert.ok(w.protos.get('w-xiake/xingchi'), '既有行癡 xingchi 保留');
  assert.equal(w.protos.get('w-xiake/xingchi').name, '行癡');
  assert.equal(w.protos.get('w-xiake/wei-xiaobao').level, 120, '韋小寶未受影響');
});

test('既有 NPC 校正：徐天川 105、沐劍聲 92、柳大洪 98、澄觀 130、馮錫範 125、鄭克塽 75、鄭克塽二公子 85', () => {
  const w = makeWorld();
  const want = {
    'w-xiake/xu-tianchuan': 105, 'w-xiake/mu-jiansheng': 92, 'w-xiake/liu-dahong': 98, 'w-xiake/chengguan': 130,
    'w-xiake/feng-xifan': 125, 'w-xiake/zheng-keshuang': 75, 'w-xiake/zheng-keshuang-2': 85,
  };
  for (const [id, lv] of Object.entries(want)) assert.equal(w.protos.get(id)?.level, lv, `${id} 等級 ${lv}`);
  const feng = w.protos.get('w-xiake/feng-xifan');
  for (const f of ['spar', 'boss']) assert.ok(feng.flags.includes(f), `馮錫範有 ${f}`);
  assert.ok(!feng.flags.includes('aggressive'), '馮錫範不再無條件主動攻擊（劇情檢定用）');
  for (const id of ['w-xiake/zheng-keshuang', 'w-xiake/zheng-keshuang-2']) {
    for (const f of ['spar', 'boss', 'subdue']) assert.ok(w.protos.get(id).flags.includes(f), `${id} 有 ${f}`);
  }
  // 既有調整人物補上 abilities／weapon（不影響 ask）
  for (const id of ['w-xiake/xu-tianchuan', 'w-xiake/mu-jiansheng', 'w-xiake/liu-dahong', 'w-xiake/chengguan', 'w-xiake/zheng-keshuang']) {
    assert.ok((w.protos.get(id).abilities || []).length >= 2, `${id} 補足 abilities≥2`);
  }
  assert.equal(w.protos.get('w-xiake/wei-xiaobao').name, '韋小寶');
});

test('新房間：麗春院外前哨／廈門渡口／延平郡王府府門・偏廳 存在、互逆、可達、details≥2、spawn≥1', () => {
  const w = makeWorld();
  for (const key of NEW_ROOMS) {
    const r = w.room(`w-xiake/${key}`);
    assert.ok(r, `${key} 存在`);
    assert.ok(Object.keys(r.details || {}).length >= 2, `${key} details≥2`);
    assert.ok((r.spawns || []).length >= 1, `${key} 有 spawn`);
    for (const [dir, to] of Object.entries(r.exits || {})) {
      const back = w.room(to);
      assert.ok(back, `${key}.${dir} 目標存在`);
      assert.ok(Object.values(back.exits || {}).includes(`w-xiake/${key}`), `${key}.${dir} ↔ ${to} 互逆`);
    }
  }
  assert.equal(w.room('w-xiake/lichun-court').name, '揚州・麗春院外安全前哨');
  assert.ok(hasFlag(w.room('w-xiake/lichun-court'), 'safe') && hasFlag(w.room('w-xiake/lichun-court'), 'city'));
  assert.equal(w.room('w-xiake/xiamen-ferry').name, '廈門・東海渡口');
  assert.ok(hasFlag(w.room('w-xiake/xiamen-ferry'), 'safe') && hasFlag(w.room('w-xiake/xiamen-ferry'), 'outdoor'));
  assert.match(w.room('w-xiake/yanping-gate').name, /延平郡王府/);
  assert.match(w.room('w-xiake/yanping-gate').name, /府門/);
  assert.match(w.room('w-xiake/yanping-side-hall').name, /偏廳/);
  assert.ok(hasFlag(w.room('w-xiake/yanping-gate'), 'safe'));
  assert.ok(hasFlag(w.room('w-xiake/yanping-side-hall'), 'indoor'));
  // 接線
  assert.equal(w.room('w-xiake/lichun').exits.south, 'w-xiake/lichun-court');
  assert.equal(w.room('w-xiake/lichun-court').exits.north, 'w-xiake/lichun');
  assert.equal(w.room('w-xiake/shanhai-pass').exits.southeast, 'w-xiake/xiamen-ferry');
  assert.equal(w.room('w-xiake/xiamen-ferry').exits.northwest, 'w-xiake/shanhai-pass');
  assert.equal(w.room('w-xiake/yanping-palace').exits.west, 'w-xiake/yanping-gate');
  assert.equal(w.room('w-xiake/yanping-palace').exits.east, 'w-xiake/yanping-side-hall');
  assert.equal(w.room('w-xiake/yanping-gate').exits.east, 'w-xiake/yanping-palace');
  assert.equal(w.room('w-xiake/yanping-side-hall').exits.west, 'w-xiake/yanping-palace');
  // BFS 可達
  const seen = new Set(['w-xiake/entry']);
  const q = ['w-xiake/entry'];
  for (let i = 0; i < q.length; i++) for (const to of Object.values(w.room(q[i]).exits || {})) if (!seen.has(to) && w.room(to)) { seen.add(to); q.push(to); }
  for (const key of NEW_ROOMS) assert.ok(seen.has(`w-xiake/${key}`), `${key} 可由 entry 到達`);
});

test('新人物 spawn 掛接：鄭克塽第一戰在麗春院、二公子在延平、施琅在渡口、齊洛諾夫在羅剎、康親王在上書房', () => {
  const w = makeWorld();
  const spawn = (id) => w.d.nav.spawnRoomOf(id);
  assert.equal(spawn('w-xiake/zheng-keshuang'), 'w-xiake/lichun', '鄭克塽第一戰在麗春院');
  assert.ok(!w.room('w-xiake/yanping-palace').spawns.some((s) => s.id === 'w-xiake/zheng-keshuang'), 'yanping-palace 不重複 spawn 鄭克塽');
  assert.equal(spawn('w-xiake/zheng-keshuang-2'), 'w-xiake/yanping-side-hall', '二公子在偏廳');
  assert.equal(spawn('w-xiake/feng-xifan'), 'w-xiake/yanping-side-hall', '馮錫範在延平郡王府偏廳（第二主線）');
  assert.equal(spawn('w-xiake/zheng-jing'), 'w-xiake/yanping-palace', '鄭經在延平郡王府');
  assert.equal(spawn('w-xiake/shi-lang'), 'w-xiake/xiamen-ferry', '施琅在廈門渡口');
  assert.equal(spawn('w-xiake/kangqinwang-jieshu'), 'w-xiake/shangshu-room');
  assert.equal(spawn('w-xiake/yang-yizhi'), 'w-xiake/pingxi-mansion');
  assert.equal(spawn('w-xiake/situ-bolei'), 'w-xiake/wangwu-path');
  assert.equal(spawn('w-xiake/a-qi'), 'w-xiake/wutai-road');
  assert.ok(['w-xiake/luosha-court', 'w-xiake/xiamen-ferry'].includes(spawn('w-xiake/qiluonuofu')), '齊洛諾夫在羅剎或渡口');
  assert.equal(spawn('w-xiake/chengxin'), 'w-xiake/banruo-hall');
  assert.equal(spawn('w-xiake/huicong'), 'w-xiake/qingliang-temple');
  assert.equal(spawn('w-xiake/shunzhi'), 'w-xiake/qingliang-temple');
  assert.equal(spawn('w-xiake/liu-yizhou'), 'w-xiake/mu-yard');
  // 新房間都有至少一個新人物 spawn
  for (const key of NEW_ROOMS) {
    const r = w.room(`w-xiake/${key}`);
    assert.ok(r.spawns.some((s) => s.id && s.id.startsWith('w-xiake/')), `${key} 有 w-xiake spawn`);
  }
});

test('新物品：欠條／玉佩／降表／連本帶利欠條等存在；羅剎火槍是武器；掉落與需求道具對得上', () => {
  const w = makeWorld();
  for (const key of [...MAIN_ITEMS, 'weilu-badge', 'qinwang-seal', 'shi-lang-badge', 'qiluonuofu-rifle']) {
    const it = w.protos.get(`w-xiake/${key}`);
    assert.ok(it, `${key} 存在`);
    assert.ok(it.name && it.desc && it.type, `${key} 資料完整`);
  }
  assert.match(w.protos.get('w-xiake/wei-io-u').name, /欠條|銀票/);
  assert.match(w.protos.get('w-xiake/wei-io-u-2').name, /連本帶利|欠條/);
  assert.match(w.protos.get('w-xiake/zheng-keshuang-jade').name, /玉佩/);
  assert.match(w.protos.get('w-xiake/dongning-surrender').name, /降表|東寧/);
  assert.equal(w.protos.get('w-xiake/qiluonuofu-rifle').type, 'weapon');
  assert.ok(w.protos.get('w-xiake/qiluonuofu-rifle').weapon?.damage > 0);
  // 指定 100% 掉落
  const drops = (id) => (w.protos.get(id).drops || []).filter((d) => d.chance === 1).map((d) => w.resolveId('w-xiake', d.item) || d.item);
  assert.ok(drops('w-xiake/qiluonuofu').includes('w-xiake/qiluonuofu-rifle'));
  assert.ok(drops('w-xiake/zheng-keshuang-2').includes('w-xiake/wei-io-u-2'));
  assert.ok(drops('w-xiake/zheng-jing').includes('w-xiake/dongning-surrender'));
  assert.ok(drops('w-xiake/kangqinwang-jieshu').includes('w-xiake/qinwang-seal'));
  assert.ok(drops('w-xiake/shi-lang').includes('w-xiake/shi-lang-badge'));
  for (const [key] of ORG_NPCS) assert.ok(drops(`w-xiake/${key}`).length >= 1, `${key} 有 100% 掉落`);
});

test('ask 指令可與新人物對話（施琅／楊溢之／阿琪／順治／齊洛諾夫／康親王）', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const ask = async (room, npcId, text, re) => {
    goto(w, p, room);
    const npc = w.room(room).livings().find((l) => l.protoId === npcId);
    assert.ok(npc, `${npcId} 在 ${room} 生成`);
    const out = strip(await c.cmd(`ask @${npc.uid} about ${text}`));
    assert.match(out, re);
  };
  await ask('w-xiake/xiamen-ferry', 'w-xiake/shi-lang', '水師', /水師|廈門|戰船|台灣/);
  await ask('w-xiake/pingxi-mansion', 'w-xiake/yang-yizhi', '韋小寶', /小寶|朋友|結拜|義氣/);
  await ask('w-xiake/wutai-road', 'w-xiake/a-qi', '鐵劍門', /鐵劍門|九難|阿珂|師父/);
  await ask('w-xiake/qingliang-temple', 'w-xiake/shunzhi', '行癡和尚', /行癡|順治|皇上|貧僧/);
  await ask('w-xiake/luosha-court', 'w-xiake/qiluonuofu', '火槍', /火槍|親衛|羅剎/);
  await ask('w-xiake/shangshu-room', 'w-xiake/kangqinwang-jieshu', '朝廷', /朝廷|本王|皇上|王爺/);
});

test('新房間不覆蓋既有出口、方向／互逆／幾何一致；目前世界有 785 房以上且 validate 乾淨', () => {
  const w = makeWorld();
  // 既有出口抽樣仍在
  assert.equal(w.room('w-xiake/lichun').exits.northeast, 'w-xiake/main-street');
  assert.equal(w.room('w-xiake/shanhai-pass').exits.south, 'w-xiake/xiaoqi-camp');
  assert.equal(w.room('w-xiake/shanhai-pass').exits.north, 'w-xiake/yakesa');
  assert.equal(w.room('w-xiake/shanhai-pass').exits.east, 'w-xiake/luding-mountain');
  assert.equal(w.room('w-xiake/shanhai-pass').exits.northeast, 'w-xiake/yuanyang-inn');
  assert.equal(w.room('w-xiake/yanping-palace').exits.north, 'w-xiake/tongchi-isle');
  assert.ok(w.rooms.size >= 785, `房間數至少 785（實際 ${w.rooms.size}）`);
  assert.ok(w.d.story.lines.size >= 105, `story 至少 105（實際 ${w.d.story.lines.size}）`);
  assert.deepEqual(w.validate(), []);
});

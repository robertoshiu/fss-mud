// 56 個可拜師師門（星團 4＋九個異界 52）的內容測試：
// 各區域數量、門派資料、內功、入門師父、休息處、help、bai 入門與 installSects 的 idempotence。
// 多區域師門的核心行為（同時拜多個區域、betray、存檔遷移）由 tests/v37.test.js 負責，這裡不重複測。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { FAMILIES, SCHOOLS } from '../core/realms.js';
import { SECT_FAMILIES, SECT_MASTERS, SECT_LODGES, SECT_SCHOOLS, installSects } from '../core/content/sects.js';
import { MASTER_ARTS } from '../core/content/sect-arts.js';
import LODGES from '../core/content/lodges.js';
import skills from '../core/content/skills.js';
import wCapital from '../core/content/zones/capital.js';
import wEastern from '../core/content/zones/w-eastern.js';
import wDream from '../core/content/zones/w-dream.js';
import wJianghu from '../core/content/zones/w-jianghu.js';
import wXiake from '../core/content/zones/w-xiake.js';
import wFengyun from '../core/content/zones/w-fengyun.js';
import wKok from '../core/content/zones/w-kok.js';
import wLost from '../core/content/zones/w-lost.js';
import wXiuzhen from '../core/content/zones/w-xiuzhen.js';
import wPili from '../core/content/zones/w-pili.js';
import wFanren from '../core/content/fanren-world.js';

const strip = (t) => t.replace(/\{[A-Z]+\}/g, '');

const REGIONS = ['星團', '東方故事', '異想世界', '再戰江湖', '俠客古道', '風雲城', '坦格拉美亞', '失落的國度', '金庸修真錄', '苦境武林'];
const REGION_COUNTS = {
  星團: 6, 東方故事: 6, 異想世界: 5, 再戰江湖: 9, 俠客古道: 17,
  風雲城: 8, 坦格拉美亞: 6, 失落的國度: 6, 金庸修真錄: 6, 苦境武林: 9,
};
// 新增 43 派在各異界的分配（風雲城新增中華閣、無神絕宮、天門）
const NEW_REGION_COUNTS = { 星團: 2, 東方故事: 5, 異想世界: 4, 再戰江湖: 8, 俠客古道: 16, 風雲城: 7, 坦格拉美亞: 5, 失落的國度: 5, 金庸修真錄: 5, 苦境武林: 8 };
const OLD_IDS = ['knight', 'mage', 'taiyi', 'liuyun', 'fengshan', 'yufa', 'huashan', 'gumu', 'tianxia', 'warrior', 'temple', 'wudang', 'rumen'];
const OLD_WORLD_FAMILIES = {
  fengshan: ['封山劍派', '東方故事', 'w-eastern/east-temple', 'fengshan-force'],
  yufa: ['御法宗', '異想世界', 'w-dream/clock-tower', 'yufa-force'],
  huashan: ['華山派', '再戰江湖', 'w-jianghu/zhengqi-hall', 'zixia-shengong'],
  gumu: ['古墓派', '俠客古道', 'w-xiake/tomb-hall', 'yunv-xinjing'],
  tianxia: ['天下會', '風雲城', 'w-fengyun/entry', 'sanfen-guiyuan'],
  warrior: ['戰士公會', '坦格拉美亞', 'w-kok/adv-house', 'battle-aura'],
  temple: ['光明神殿', '失落的國度', 'w-lost/bell-tower', 'holy-prayer'],
  wudang: ['武當派', '金庸修真錄', 'w-xiuzhen/wudang', 'taiji-xinfa'],
  rumen: ['儒門', '苦境武林', 'w-pili/haofa-hall', 'haotian-shengong'],
};
const XIAKE_IDS = ['gumu', 'shaolin', 'xiaoyao', 'mingjiao', 'gaibang', 'taohua', 'lingjiu', 'wudu', 'xiake-quanzhen', 'emei', 'kongtong', 'baituo', 'xingxiu', 'shenlong', 'dali', 'xueshan', 'murong'];
const LEGACY_MASTERS = SECT_MASTERS.filter((s) => FAMILIES[s.family]?.world !== '凡人修仙・人界篇');

// 九個異界原有的入門師父：master block 必須保持原樣（不被 installSects 改動）。
const OLD_MASTERS = {
  'w-eastern/liuh': ['fengshan', { force: 85, sword: 85, parry: 85, dodge: 85, literate: 60, 'fengshan-force': 85 }],
  'w-dream/craftsman': ['yufa', { force: 120, spells: 120, parry: 110, dodge: 100, literate: 100, 'yufa-force': 120 }],
  'w-jianghu/ning-zhongze': ['huashan', { force: 160, sword: 160, parry: 160, dodge: 140, literate: 100, 'zixia-shengong': 160 }],
  'w-xiake/xiao-longnv': ['gumu', { force: 180, sword: 180, parry: 160, dodge: 160, literate: 80, 'yunv-xinjing': 180 }],
  'w-fengyun/tianxia-senior': ['tianxia', { force: 90, unarmed: 90, parry: 90, dodge: 80, literate: 70, 'sanfen-guiyuan': 90 }],
  'w-kok/guts': ['warrior', { force: 95, sword: 95, staff: 95, parry: 90, dodge: 80, blade: 80, 'battle-aura': 95 }],
  'w-lost/bell-ringer': ['temple', { force: 120, staff: 120, parry: 110, dodge: 100, literate: 100, 'holy-prayer': 120 }],
  'w-xiuzhen/zhang-sanfeng': ['wudang', { force: 140, sword: 140, parry: 140, dodge: 130, literate: 100, 'taiji-xinfa': 140 }],
  'w-pili/yu-lijing': ['rumen', { force: 200, sword: 200, parry: 190, dodge: 160, literate: 180, 'haotian-shengong': 200 }],
};

// 11 位新師父 NPC：id、名字、稱號。
const NEW_MASTERS = {
  xueting: ['w-eastern/xueting-master', '雷震天', '雪亭鏢局總鏢頭'],
  huangji: ['w-dream/huangji-master', '龍青雲', '皇極門門主'],
  songshan: ['w-jianghu/songshan-master', '樂厚', '嵩山派十三太保'],
  qingcheng: ['w-jianghu/qingcheng-master', '侯人英', '青城派大師兄'],
  wushuang: ['w-fengyun/wushuang-master', '獨孤一方', '無雙城城主'],
  arcane: ['w-kok/arcane-master', '克隆德維', '法師公會導師'],
  priest: ['w-kok/priest-master', '羅得斯', '牧師公會牧師'],
  'kok-thieves': ['w-kok/thief-master', '夜梟', '盜賊公會接引使'],
  thieves: ['w-lost/thief-master', '影匕', '盜賊公會接引人'],
  shushan: ['w-xiuzhen/shushan-master', '清微', '蜀山派掌門'],
  daozong: ['w-pili/daozong-master', '斷岳', '刀宗宗主'],
};

// 23 門新內功（含中華閣的中華劍心；無神絕宮用不滅金身、天門用聖心訣，皆為既有 force 特殊功）。
const NEW_FORCE_IDS = [
  'baixiang-force', 'tianchao-force', 'xueting-force', 'tianjian-force', 'huangji-force', 'yongchun-force',
  'hengshan-force', 'hengshan2-force', 'taishan-force', 'qingcheng-force', 'gaibang-force', 'lingjiu-force',
  'wudu-force', 'wushuang-force', 'jinshi-force', 'priest-force', 'lost-knight-force', 'shushan-force',
  'penglai-force', 'fomen-force', 'xuanzong-force', 'daozong-force', 'zhonghua-force',
];
// 非武俠的兩門（坦格拉美亞牧師公會、失落的國度騎士公會）沒有突破加成。
const NON_WUXIA_FORCES = new Set(['priest-force', 'lost-knight-force']);

// 新門派 → 新內功的對照（22 門新內功各屬一個新門派）。
const NEW_FORCE_FAMILY = new Map();
for (const [id, f] of Object.entries(SECT_FAMILIES)) if (NEW_FORCE_IDS.includes(f.force)) NEW_FORCE_FAMILY.set(f.force, id);

const masterNpcId = (spec) => (spec.newNpc ? `${spec.room.split('/')[0]}/${spec.newNpc.key}` : spec.npc);

// 師父房間兩步內找得到休息處（和 v18 同一個規則：同區域、旅店／傳送點／新休息處都算）。
function restWithin(w, roomId) {
  const S = w.d.service;
  const start = w.room(roomId);
  const seen = new Set([roomId]);
  let q = [start];
  for (let d = 0; d <= 2 && q.length; d++) {
    if (q.some((x) => S.canRestHere(x))) return true;
    const next = [];
    for (const x of q) for (const to of Object.values(x.exits)) {
      const y = w.room(to);
      if (y && y.zone === start.zone && !seen.has(to)) { seen.add(to); next.push(y); }
    }
    q = next;
  }
  return false;
}

// 每個房間生怪清單的快照（檢查 installSects 重複呼叫不會多生怪）。
function spawnSignature(world) {
  const out = {};
  for (const r of [...world.rooms.values()].sort((a, b) => a.id.localeCompare(b.id))) {
    out[r.id] = r.spawns.map((s) => `${s.id}x${s.max}`).sort();
  }
  return out;
}

test('56 個師門、10 個區域：各區域數量、新增 43 派、俠客古道九大門派', () => {
  const w = makeWorld();
  const byWorld = {};
  for (const [id, f] of Object.entries(FAMILIES)) {
    if (f.world === '凡人修仙・人界篇') continue;
    assert.ok(REGIONS.includes(f.world), `${id} 的區域 ${f.world} 要是 10 個區域之一`);
    byWorld[f.world] = (byWorld[f.world] || 0) + 1;
  }
  assert.deepEqual(byWorld, REGION_COUNTS, '十個區域的師門數量');
  assert.equal(Object.keys(FAMILIES).length, 97, '總共 97 個可拜師師門（原 78＋凡人人界 19）');

  // 新增的 43 派都在 SECT_FAMILIES，且合併進 FAMILIES 的是同一份資料。
  assert.equal(Object.keys(SECT_FAMILIES).length, 84);
  const newByWorld = {};
  for (const [id, f] of Object.entries(SECT_FAMILIES)) {
    if (id.startsWith('fr-')) continue;
    assert.ok(!OLD_IDS.includes(id), `${id} 不是舊有的 13 派`);
    assert.equal(FAMILIES[id], f, `${id} 已合併進 FAMILIES`);
    newByWorld[f.world] = (newByWorld[f.world] || 0) + 1;
  }
  assert.deepEqual(newByWorld, NEW_REGION_COUNTS, '新增 43 派在各異界的分配');

  // 原有 13 派保持不變。
  for (const id of OLD_IDS) assert.ok(FAMILIES[id] && !SECT_FAMILIES[id], `${id} 是原有門派`);
  for (const [id, [name, world, home, force]] of Object.entries(OLD_WORLD_FAMILIES)) {
    const f = FAMILIES[id];
    assert.equal(f.name, name);
    assert.equal(f.world, world);
    assert.equal(f.home, home);
    assert.equal(f.force, force);
    assert.ok(w.room(home), `${home} 房間存在`);
  }

  // 俠客古道正好九大門派。
  const xiake = Object.entries(FAMILIES).filter(([, f]) => f.world === '俠客古道').map(([id]) => id);
  assert.equal(xiake.length, 17);
  assert.deepEqual(new Set(xiake), new Set(XIAKE_IDS), '俠客古道九大門派');

  // 23 門新內功都在武功表裡。
  assert.equal(NEW_FORCE_IDS.length, 23);
  for (const id of NEW_FORCE_IDS) assert.ok(skills[id], `${id} 技能存在`);
});

test('每個師門：home、六個稱號、內功與 rank 1 師父；world.validate() 乾淨', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], '內容參照全部有效');
  const S = w.d.skills;

  for (const [id, f] of Object.entries(FAMILIES)) {
    if (f.world === '凡人修仙・人界篇') continue;
    assert.ok(typeof f.name === 'string' && f.name.trim(), `${id} 要有名稱`);
    assert.equal(f.ranks?.length, 6, `${id} 要有六個稱號`);
    for (const r of f.ranks) assert.ok(typeof r === 'string' && r.trim(), `${id} 的稱號不能是空的`);
    assert.ok(w.room(f.home), `${id} 的 home ${f.home} 存在`);
    const def = S.def(f.force);
    assert.ok(def, `${id} 的內功 ${f.force} 存在`);
    assert.equal(def.type, 'special', `${f.force} 是特殊功`);
    assert.ok(def.cats?.includes('force'), `${f.force} 可以激發為內功`);
    assert.ok(def.name?.trim() && def.desc?.trim(), `${f.force} 有名稱與說明`);
    assert.ok(S.forceSchoolName(f.force), `${f.force} 的流派名稱解析得到`);
    // 至少一位 rank 1、非 public 的入門師父，而且師父教的內功就是門派內功。
    const rank1 = [...w.protos.values()].filter((p) => p.master?.family === id && p.master.rank === 1 && !p.master.public);
    assert.ok(rank1.length >= 1, `${id} 至少有一位 rank 1 入門師父`);
    for (const m of rank1) {
      assert.equal(m.master.family, id, `${m.id} 的 master.family`);
      // 師父不需要 nokill：58 位師父全部可以挑戰、擊殺（擊殺會公告）；不再有 nokill。
      assert.ok(!(m.flags || []).includes('nokill'), `${m.id} 沒有 nokill（師父可以擊殺）`);
      assert.ok(w.d.nav.spawnRoomOf(m.id), `${m.id} 有生成房間`);
      assert.equal(m.master.teaches[f.force], m.master.teaches.force, `${m.id} 教本門內功`);
    }
  }

  // 23 門新內功：school = familyId（新門派自己的內功），突破加成 3%～27%（非武俠兩門沒有）。
  assert.equal(NEW_FORCE_FAMILY.size, 23);
  for (const id of NEW_FORCE_IDS) {
    const def = S.def(id);
    const familyId = NEW_FORCE_FAMILY.get(id);
    assert.ok(familyId, `${id} 對應到新門派`);
    assert.equal(def.school, familyId, `${id} 的 school 是自己門派的 id`);
    assert.equal(S.forceSchoolName(id), FAMILIES[familyId].name, `${id} 的流派名稱`);
    const bt = def.breakthrough || 0;
    if (NON_WUXIA_FORCES.has(id)) {
      assert.equal(bt, 0, `${id} 是非武俠內功，沒有突破加成`);
    } else {
      assert.ok(bt >= 3 && bt <= 27, `${id} 的突破加成 ${bt}% 要在 3%～27%`);
      assert.ok(def.desc.includes(`+${bt}%`), `${id} 的說明要寫出突破加成 +${bt}%`);
    }
    assert.ok(def.name?.trim() && def.desc?.trim(), `${id} 有名稱與說明`);
  }

  // 新流派的 school 名稱都併進 SCHOOLS。
  for (const [id, name] of Object.entries(SECT_SCHOOLS)) {
    assert.ok(name?.trim(), `SECT_SCHOOLS.${id} 有名稱`);
    assert.equal(SCHOOLS[id], name, `SCHOOLS.${id} 已合併`);
  }

  // 43 位新師父：32 位既有 NPC＋11 位新 NPC，全部 rank 1、非 public、掛在指定房間。
  assert.equal(LEGACY_MASTERS.length, 65);
  // rank2 擴充後部分 P 類門派換上新的 rank1（新 NPC 或既有師兄），newNpc 數量不再固定 11；
  // 仍要求全部 43 筆、每筆都是有效的新門派入門師父。
  assert.ok(LEGACY_MASTERS.filter((s) => s.newNpc).length >= 11, '至少 11 位新 NPC 入門師父');
  assert.equal(LEGACY_MASTERS.filter((s) => s.newNpc).length + LEGACY_MASTERS.filter((s) => !s.newNpc).length, 65);
  for (const spec of LEGACY_MASTERS) {
    const family = FAMILIES[spec.family];
    assert.ok(family, `${spec.family} 存在`);
    assert.ok(SECT_FAMILIES[spec.family], `${spec.family} 是新增門派`);
    const npcId = masterNpcId(spec);
    const proto = w.protos.get(npcId);
    assert.ok(proto, `${npcId} 存在`);
    assert.equal(proto.master?.family, spec.family, `${npcId} 屬於 ${spec.family}`);
    assert.equal(proto.master.rank, 1, `${npcId} 是 rank 1 入門師父`);
    assert.ok(!proto.master.public, `${npcId} 不是 public 師父`);
    assert.ok(!proto.flags.includes('nokill'), `${npcId} 沒有 nokill（師父可以擊殺）`);
    assert.equal(w.d.nav.spawnRoomOf(npcId), spec.room, `${npcId} 生成在 ${spec.room}`);
    assert.ok(restWithin(w, spec.room), `${spec.room} 兩步內有休息處`);
    // master.teaches 由 spec 自動組出：內功、主修基本功、招架、輕功、讀書識字、本門內功。
    const t = proto.master.teaches;
    // 等級重構（level-rebalance）可能把既有 rank1 師父上調，master.teaches 會依新等級重建；
    // 因此以 proto.level 為準；未上調者（含 22 位新門派師父）仍完整檢查自動教學公式。
    const L = proto.level;
    if (proto.level === spec.level) {
      assert.equal(t.force, L, `${npcId} 的基本內功`);
      assert.equal(t[family.force], L, `${npcId} 的 ${family.force}`);
      assert.equal(t[spec.cat], L, `${npcId} 的 ${spec.cat}`);
      assert.equal(t.parry, L, `${npcId} 的基本招架`);
      assert.equal(t.dodge, Math.max(40, L - 10), `${npcId} 的基本輕功`);
      assert.equal(t.literate, Math.min(100, Math.max(40, L - 30)), `${npcId} 的讀書識字`);
      for (const [k, v] of Object.entries(spec.extraTeaches || {})) assert.equal(t[k], v, `${npcId} 加教 ${k}`);
    } else {
      assert.ok(t.force > 0 && t[family.force] > 0 && t[spec.cat] > 0 && t.parry > 0 && t.dodge > 0 && t.literate > 0, `${npcId} 上調後仍有基本武功`);
    }
    // 通用「拜師」回答：保留既有 ask，並補上「拜師|入門|加入」。
    assert.ok(proto.ask?.['拜師|入門|加入'], `${npcId} 有拜師 ask`);
    assert.ok(proto.ask['拜師|入門|加入'].includes(family.name), `${npcId} 的拜師 ask 提到門派`);
    assert.ok(proto.ask['拜師|入門|加入'].includes(S.def(family.force).name), `${npcId} 的拜師 ask 提到本門內功`);
  }

  // 11 位新師父的 id、名字、稱號與生怪都正確，每個房間只生一隻。
  assert.equal(Object.keys(NEW_MASTERS).length, 11);
  for (const [family, [npcId, name, title]] of Object.entries(NEW_MASTERS)) {
    const proto = w.protos.get(npcId);
    assert.ok(proto, `${npcId} 存在`);
    assert.equal(proto.name, name, `${npcId} 的名字`);
    assert.equal(proto.title, title, `${npcId} 的稱號`);
    assert.equal(proto.master?.family, family, `${npcId} 的門派`);
    const spec = SECT_MASTERS.find((s) => s.family === family);
    assert.ok(spec, `${family} 有入門師父 spec`);
    const spawns = w.room(spec.room).spawns.filter((s) => s.id === npcId);
    assert.equal(spawns.length, 1, `${npcId} 在 ${spec.room} 只有一個生怪`);
    assert.equal(spawns[0].max, 1, `${npcId} 生怪上限 1`);
    if (proto.master?.rank === 1) assert.ok(proto.level >= spec.level, `${npcId} 的等級（可因等級重構上調）`);
    else assert.ok(proto.level >= 70, `${npcId} 的二階掌門等級 ${proto.level}`);
  }

  // 舊有 9 位異界入門師父的 master block 原封不動；原有 8 位星團師父也還在。
  for (const [id, [family, teaches]] of Object.entries(OLD_MASTERS)) {
    const m = w.protos.get(id);
    assert.ok(m, `${id} 存在`);
    assert.equal(m.master?.family, family, `${id} 的門派不變`);
    // 封山劍派的柳東蘆、武當的張三豐已依 RANK2_PLAN 升任二階掌門，其餘舊異界入門師父維持 rank1。
    const expectedRank = (id === 'w-eastern/liuh' || id === 'w-xiuzhen/zhang-sanfeng') ? 2 : 1;
    assert.equal(m.master.rank, expectedRank);
    assert.ok(!m.master.public);
    // 等級重構（level-rebalance）會把部分既有師父上調並按比例重建 master.teaches；
    // 舊師父的原始鍵值仍是下限，新學的特殊功夫只會再往上加。
    for (const [k, v] of Object.entries(teaches)) assert.ok(m.master.teaches[k] >= v, `${id} 的舊設定 ${k} 不得低於 ${v}（實際 ${m.master.teaches[k]}）`);
    for (const art of MASTER_ARTS[id] || []) assert.ok((m.master.teaches[art] || 0) > 0, `${id} 額外教特殊功夫 ${art}`);
    assert.equal(w.d.nav.spawnRoomOf(id), FAMILIES[family].home, `${id} 還在原本的門派大本營`);
  }
  for (const id of ['capital/knight-senior', 'capital/mage-senior', 'mountains/taiyi-senior', 'mountains/liuyun-senior']) {
    assert.equal(w.protos.get(id).master?.rank, 1, `${id} 是星團的 rank 1 師父`);
  }
  // 王重陽掛上師父後不補 nokill；既有 ask 條目也都還在。
  assert.ok(!w.protos.get('w-xiuzhen/wang-chongyang').flags.includes('nokill'));
  assert.ok(w.protos.get('w-eastern/monk').ask['白象寺|佛門'], '無念大師的既有 ask 保留');
  assert.ok(w.protos.get('w-pili/su-huanzhen').ask['棄天帝'], '素還真的既有 ask 保留');
  assert.ok(w.protos.get('w-xiake/chengguan').ask['武學|武功|拳法'], '澄觀的既有 ask 保留');
});

test('十個區域各一位代表：bai 入門、學當地內功、ask 師父 about 任務 接師門任務', async () => {
  const w = makeWorld();
  // [區域, 房間, 師父 protoId, family, 內功, 角色代號, 角色名]
  const reps = [
    ['星團', 'capital/training-yard', 'capital/knight-senior', 'knight', 'knight-force', 'repknight', '星測者'],
    ['東方故事', 'w-eastern/entry', 'w-eastern/xueting-master', 'xueting', 'xueting-force', 'repxueting', '東測者'],
    ['異想世界', 'w-dream/plaza', 'w-dream/huangji-rank1', 'huangji', 'huangji-force', 'rephuangji', '異測者'],
    ['再戰江湖', 'w-jianghu/entry', 'w-jianghu/songshan-master', 'songshan', 'hanbing-zhenqi', 'repsongshan', '再測者'],
    ['俠客古道', 'w-xiake/banruo-hall', 'w-xiake/chengguan', 'shaolin', 'luohan-fumo', 'repshaolin', '俠測者'],
    ['風雲城', 'w-fengyun/stands', 'w-fengyun/wushuang-master', 'wushuang', 'wushuang-force', 'repwushuang', '風測者'],
    ['坦格拉美亞', 'w-kok/adv-house', 'w-kok/arcane-master', 'arcane', 'arcane-meditation', 'reparcane', '坦測者'],
    ['失落的國度', 'w-lost/archive', 'w-lost/lost-knight-rank1', 'lost-knight', 'lost-knight-force', 'replost', '失測者'],
    ['金庸修真錄', 'w-xiuzhen/entry', 'w-xiuzhen/shushan-master', 'shushan', 'shushan-force', 'repshushan', '金測者'],
    ['苦境武林', 'w-pili/entry', 'w-pili/daozong-rank1', 'daozong', 'daozong-force', 'repdaozong', '苦測者'],
  ];
  for (const [region, room, npcId, family, forceSkill, id, name] of reps) {
    const c = await newChar(w, id, name);
    const p = c.player;
    p.exp = 5000;
    p.pot = 500;
    p.skills.force = 30;
    p.jing = p.maxJing;
    goto(w, p, room);
    const npc = p.room().livings().find((l) => l.protoId === npcId);
    assert.ok(npc, `${region} 的 ${npcId} 有生成`);
    // 第一次拜師（各區域各一位）
    const out = strip(await c.cmd(`bai ${npc.name}`));
    assert.equal(p.sectInRegion(region)?.family, family, `${region} 拜入 ${family}：${out}`);
    assert.equal(p.sectInRegion(region).master, npcId, `${region} 的師父是 ${npcId}`);
    assert.equal(p.family, family, `主要門派是剛拜入的 ${family}`);
    assert.equal(p.master, npcId);
    assert.equal(p.sectList().length, 1, '每個新角色只拜一個區域');
    // 學會當地內功（新門派的內功或沿用的舊內功）
    const learned = strip(await c.cmd(`learn ${npc.name} ${forceSkill} 1`));
    assert.ok((p.skills[forceSkill] || 0) > 0 || (p.pts?.[forceSkill] || 0) > 0, `${region} 學 ${forceSkill}：${learned}`);
    // 師門任務：ask 師父 about 任務 可以接（不被劇情、一般問答吃掉）
    const quest = strip(await c.cmd(`ask ${npc.name} about 任務`));
    assert.equal(p.quests.sect?.family, family, `${region} 的師門任務屬於 ${family}：${quest}`);
    assert.match(quest, /師門任務|委託|除掉|擊殺|目標|任務/, `${region} 的 ${npc.name} 可以接師門任務：${quest}`);
    w.removeLiving(p);
  }

  // 通用拜師 ask：新補的「拜師|入門|加入」在既有 NPC（澄觀）與原本沒有 ask 的 NPC（王重陽）上都可用，
  // 而且不會蓋掉既有的 ask 條目。
  const c = await newChar(w, 'askbai', '問拜者');
  const p = c.player;
  goto(w, p, 'w-xiake/banruo-hall');
  const chengguan = p.room().livings().find((l) => l.protoId === 'w-xiake/chengguan');
  const askBai = strip(await c.cmd(`ask ${chengguan.name} about 拜師`));
  assert.match(askBai, /少林派收徒不問出身/);
  assert.match(askBai, /羅漢伏魔神功/);
  assert.match(askBai, /bai/);
  const oldAsk = strip(await c.cmd('ask 澄觀 about 武功'));
  assert.match(oldAsk, /武學之道/, '澄觀原本的 ask 沒有被蓋掉');
  goto(w, p, 'w-xiuzhen/zhongnan');
  const wcy = p.room().livings().find((l) => l.protoId === 'w-xiuzhen/wang-chongyang');
  const askBai2 = strip(await c.cmd(`ask ${wcy.name} about 入門`));
  assert.match(askBai2, /全真教收徒不問出身/);
  assert.match(askBai2, /先天功/);
});

test('主線「拜師學藝」可以用新門派完成；help family 列出 10 個區域、53 派與師父', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'mainjoin', '主測者');
  const p = c.player;
  p.quests.main.step = 3;
  goto(w, p, 'w-pili/entry');
  const daozong = p.room().livings().find((l) => l.protoId === 'w-pili/daozong-rank1');
  assert.ok(daozong, '公開亭有刀宗入門師父凌鋒');
  await c.cmd(`bai ${daozong.name}`);
  assert.equal(p.family, 'daozong');
  assert.equal(p.quests.main.step, 4, '拜入新門派也完成「拜師學藝」');

  // help family 精簡規則；help family all 列出 10 個區域（含數量）、全部派別與師父。
  const helpRules = strip(await c.cmd('help family'));
  assert.match(helpRules, /最多同時保有 15 門/);
  assert.match(helpRules, /苦境武林、俠客古道、風雲城、凡人修仙・人界篇/);
  assert.match(helpRules, /sect/);
  const help = strip(await c.cmd('help family all'));
  for (const region of REGIONS) {
    assert.ok(help.includes(`${region}（${REGION_COUNTS[region]}）`), `help family all 要列出 ${region}（${REGION_COUNTS[region]}）`);
  }
  for (const [id, f] of Object.entries(FAMILIES)) {
    assert.ok(help.includes(f.name), `help family all 要列出 ${f.name}（${id}）`);
  }
  for (const [id, spec] of SECT_MASTERS.entries()) {
    const name = spec.newNpc ? spec.newNpc.name : w.protos.get(spec.npc).name;
    assert.ok(help.includes(name), `help family all 要列出師父 ${name}（${spec.family}）`);
  }
  for (const name of ['柳東蘆', '張天師', '寧中則', '小龍女', '秦霜', '蓋茲', '米瑞安', '張三豐', '玉離經']) {
    assert.ok(help.includes(name), `help family all 要列出舊師父 ${name}`);
  }
  // 俠客古道各大門派（含 7 個轉正＋慕容世家；新版圖在動態名單補列）都在 help family all。
  for (const id of XIAKE_IDS) assert.ok(help.includes(FAMILIES[id].name), `help family all 要列出俠客古道門派 ${FAMILIES[id].name}`);
  // 新規則
  assert.match(help, /最多同時保有 15 門師門/);
  assert.match(help, /苦境武林、俠客古道、風雲城、凡人修仙・人界篇門派規模較大，各可多拜一位/);
  assert.match(help, /每個區域通常只能拜一位師父/);
  assert.match(help, /不同區域可以同時拜師/);
  assert.match(help, /betray 〈世界〉 yes|betray 俠客古道 yes/);
  assert.match(help, /武功與絕招全部保留/);
  assert.match(help, /ask 〈師父〉 about 任務/);
  assert.match(help, /親傳弟子/);

  // 拜師提示（familyHowTo）：列出所在區域的當地門派與 bai 用法；其他地方看 help family。
  goto(w, p, 'w-pili/haofa-hall');
  const hint = w.d.require.familyHowTo(p);
  for (const id of ['rumen', 'sanren', 'yidu', 'tianmo', 'shenzu', 'fomen', 'xuanzong', 'daozong']) {
    assert.ok(hint.includes(FAMILIES[id].name), `苦境武林的提示要列出 ${FAMILIES[id].name}`);
  }
  assert.match(hint, /bai 〈師父〉/);
  assert.match(hint, /help family/);
  assert.match(hint, /10 個區域/);
  assert.match(hint, /苦境武林、俠客古道、風雲城、凡人修仙・人界篇/);
  // 星團：提示列出四派。
  goto(w, p, 'capital/plaza');
  const starHint = w.d.require.familyHowTo(p);
  for (const id of ['knight', 'mage', 'taiyi', 'liuyun']) assert.ok(starHint.includes(FAMILIES[id].name), `星團提示要列出 ${FAMILIES[id].name}`);
});

test('師父同時是劇情線開始者時，本門弟子 ask 師父 about 任務 仍接師門任務', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'yufatest', '御法測');
  const p = c.player;
  goto(w, p, 'w-dream/clock-tower');
  const master = p.room().livings().find((l) => l.protoId === 'w-dream/craftsman');
  assert.ok(master);
  await c.cmd(`bai ${master.name}`);
  assert.equal(p.family, 'yufa');
  // 張天師同時是「深淵取袍」的劇情開始者；接了那條劇情後仍要能接師門任務。
  p.quests.lines['w-dream-side-armor'] = { step: 0, n: 0 };
  const out = strip(await c.cmd(`ask ${master.name} about 任務`));
  assert.equal(p.quests.sect?.family, 'yufa', out);
  assert.match(out, /委託|任務/);
});

test('installSects 可重複呼叫：不重複生怪、不重複掛師父，舊師父與 validate 不受影響', () => {
  const zones = {
    capital: wCapital, 'w-eastern': wEastern, 'w-dream': wDream, 'w-jianghu': wJianghu, 'w-xiake': wXiake, 'w-fengyun': wFengyun,
    'w-kok': wKok, 'w-lost': wLost, 'w-xiuzhen': wXiuzhen, 'w-pili': wPili,
    'w-fanren-human': wFanren,
  };
  const w0 = makeWorld();
  const beforeSpawns = spawnSignature(w0);
  // 舊師父（星團 8 位＋舊異界 9 位＋新手教頭）的快照，installSects 不應該動到任何一位。
  const oldMasterIds = [...w0.protos.values()].filter((p) => p.master && !SECT_FAMILIES[p.master.family] && FAMILIES[p.master.family]?.world !== '凡人修仙・人界篇').map((p) => p.id);
  assert.ok(oldMasterIds.length >= 18, '舊師父至少 18 位');
  const oldMastersBefore = Object.fromEntries(oldMasterIds.map((id) => [id, JSON.stringify(w0.protos.get(id).master)]));
  const totalMastersBefore = [...w0.protos.values()].filter((p) => p.master).length;

  // 再安裝兩次（內容 index.js 已經安裝過一次）。
  installSects(zones);
  installSects(zones);

  const w1 = makeWorld();
  assert.deepEqual(w1.validate(), [], '重複安裝後內容仍然有效');
  assert.deepEqual(spawnSignature(w1), beforeSpawns, '重複 installSects 不會改變任何房間的生怪');
  for (const id of oldMasterIds) assert.equal(JSON.stringify(w1.protos.get(id).master), oldMastersBefore[id], `${id} 的舊師父設定不變`);
  assert.equal([...w1.protos.values()].filter((p) => p.master).length, totalMastersBefore, '師父總數不變（沒有重複掛師父）');

  // 43 位新師父：id 不重複、每位只掛一次、每個房間只有一個生怪、只生成在一個房間。
  assert.equal(new Set(LEGACY_MASTERS.map(masterNpcId)).size, 65, '65 位新師父的 id 不重複');
  for (const spec of LEGACY_MASTERS) {
    const npcId = masterNpcId(spec);
    assert.ok(!oldMasterIds.includes(npcId), `${npcId} 不是舊師父`);
    const spawns = w1.room(spec.room).spawns.filter((s) => s.id === npcId);
    assert.equal(spawns.length, 1, `${npcId} 在 ${spec.room} 只有一個生怪`);
    assert.equal(spawns[0].max, 1);
    const roomsWith = [...w1.rooms.values()].filter((r) => r.spawns.some((s) => s.id === npcId));
    assert.equal(roomsWith.length, 1, `${npcId} 只生成在一個房間`);
    const masters = [...w1.protos.values()].filter((p) => p.master?.family === spec.family);
    const r1s = masters.filter((m) => m.master.rank === 1);
    assert.equal(r1s.length, 1, `${spec.family} 只有一位 rank1 入門師父`);
    assert.equal(masters.length, 2, `${spec.family} 有 rank1 入門師父與 rank2 掌門`);
    assert.ok(masters.some((m) => m.id === npcId), `${spec.family} 的入門師父包含 ${npcId}`);
  }
  // 新 NPC 的 proto 與生怪都只有一份。
  for (const [family, [npcId]] of Object.entries(NEW_MASTERS)) {
    const spec = SECT_MASTERS.find((s) => s.family === family);
    assert.ok(spec, `${family} 有入門師父 spec`);
    const roomsWith = [...w1.rooms.values()].filter((r) => r.spawns.some((s) => s.id === npcId));
    assert.equal(roomsWith.length, 1, `${npcId} 只有一個生怪`);
    assert.equal(roomsWith[0].id, spec.room, `${npcId} 只生成在 ${spec.room}`);
  }
  // 每個房間都沒有重複的師父生怪。
  for (const r of w1.rooms.values()) {
    const count = {};
    for (const s of r.spawns) if (w1.protos.get(s.id)?.master) count[s.id] = (count[s.id] || 0) + 1;
    for (const [id, n] of Object.entries(count)) assert.equal(n, 1, `${r.id} 的師父 ${id} 生怪重複 ${n} 次`);
  }
});

test('21 處新休息處已合併進 LODGES；所有師父房間兩步內都找得到休息處', () => {
  const w = makeWorld();
  assert.equal(Object.keys(SECT_LODGES).length, 43, '43 處新休息處（原 21＋二階掌門房 5＋凡人人界 17）');
  for (const [id, lodge] of Object.entries(SECT_LODGES)) {
    const room = w.room(id);
    assert.ok(room, `${id} 房間存在`);
    assert.deepEqual(LODGES[id], lodge, `${id} 已合併進 LODGES`);
    assert.ok(lodge.kind && lodge.place, `${id} 有 kind 與 place`);
    assert.ok(w.d.service.canRestHere(room), `${id} 可以休息`);
  }
  // 全部非 public 的師父房間（含星團與舊異界）兩步內都有休息處。
  const masters = [...w.protos.values()].filter((p) => p.master && !p.master.public);
  assert.ok(masters.length >= 49, '至少 49 位非 public 師父');
  for (const m of masters) {
    const roomId = w.d.nav.spawnRoomOf(m.id);
    assert.ok(roomId, `${m.id} 有生成房間`);
    assert.ok(restWithin(w, roomId), `${m.id} 所在的「${w.room(roomId).name}」（${roomId}）兩步內沒有休息處`);
  }
});

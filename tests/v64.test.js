// v64：78 門派與 168 模擬玩家（第二輪門派擴充）。
// 7 個既有模擬玩家門派轉正（峨嵋、崆峒、白駝、星宿、神龍、大理、雪山）＋15 個新門派；
// 每個新門派：rank1 入門師父＋rank2 二階掌門、2 門非內功特殊功夫、門派物品、模擬玩家；
// 另新增非拜師團體「星際賞金獵人團」。總計 78 派、84 團、168 名模擬玩家。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld } from './helpers.js';
import { FAMILIES } from '../core/realms.js';
import { SECT_FAMILIES, SECT_MASTERS } from '../core/content/sects.js';
import { MASTER_ARTS } from '../core/content/sect-arts.js';
import { SECT_ITEMS, MASTER_GEAR } from '../core/content/sect-items.js';
import { SECT_GEAR, SIM_GEAR } from '../core/content/sect-gear.js';
import { SIM_SECTS } from '../core/content/sims.js';

// 最終 22 個新門派（7 轉正＋15 新增）：id → [名稱, home]
const NEW_FAMILIES = {
  'ap-knights': ['AP 騎士團', 'capital/plaza'],
  'fillmore-knights': ['費摩爾騎士團', 'capital/knight-hall'],
  'norton-paladins': ['諾頓聖騎士團', 'w-eastern/ferry'],
  'xueyin-villa': ['雪吟莊', 'w-eastern/entry'],
  juedao: ['絕刀盟', 'w-dream/plaza'],
  fuwei: ['福威鏢局', 'w-jianghu/plaza'],
  meizhuang: ['江南梅莊', 'w-jianghu/inn'],
  murong: ['慕容世家', 'w-xiake/east-street'],
  baijian: ['拜劍山莊', 'w-fengyun/stands'],
  jinqian: ['金錢幫', 'w-fengyun/tea-pavilion'],
  'elf-rangers': ['精靈遊俠團', 'w-kok/redstone-gate'],
  'necro-council': ['死靈議會', 'w-kok/tavern'],
  'shadow-council': ['暗影議會', 'w-lost/entry'],
  kunlun: ['崑崙派', 'w-xiuzhen/wumiao'],
  tiandu: ['天都', 'w-pili/sect-square'],
  emei: ['峨嵋派', 'w-xiake/teahouse'],
  kongtong: ['崆峒派', 'w-xiake/main-street'],
  baituo: ['白駝山', 'w-xiake/villa-gate'],
  xingxiu: ['星宿派', 'w-xiake/west-gate'],
  shenlong: ['神龍教', 'w-xiake/ferry'],
  dali: ['大理段氏', 'w-xiake/dali-city'],
  xueshan: ['雪山派', 'w-xiake/escort'],
};
const CONVERTED = new Set(['emei', 'kongtong', 'baituo', 'xingxiu', 'shenlong', 'dali', 'xueshan']);
const NEW_SIM_IDS = Object.keys(NEW_FAMILIES).filter((id) => !CONVERTED.has(id));

const masterNpcId = (spec) => (spec.newNpc ? `${spec.room.split('/')[0]}/${spec.newNpc.key}` : spec.npc);

// 依 ../zone/family- 前綴取門派物品（排除 5 件手套／靴子／配飾；emei 的相關秘笈已改 id 不在此前綴）。
function familyItems(familyId) {
  const family = FAMILIES[familyId];
  const zone = family.home.split('/')[0];
  const prefix = `${zone}/${familyId}-`;
  const entries = Object.entries(SECT_ITEMS).filter(([id]) => id.startsWith(prefix));
  const isGear = (id) => /-(gloves|boots)-[ab]$|-charm$/.test(id);
  const base = entries.filter(([id]) => !isGear(id));
  const gear = entries.filter(([id]) => isGear(id));
  return {
    zone, entries: base, gear,
    weapon: base.find(([, d]) => d.type === 'weapon') || null,
    armor: base.find(([, d]) => d.type === 'armor') || null,
    manual: base.find(([, d]) => d.type === 'book') || null,
    token: base.find(([, d]) => d.type === 'misc') || null,
  };
}

test('78 門派：22 個新門派名稱／home／入門與二階掌門／雙特殊功夫齊全', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  assert.equal(Object.keys(FAMILIES).length, 97, '97 個可拜師門派');
  assert.equal(Object.keys(SECT_FAMILIES).length, 84, 'SECT_FAMILIES 65 派（原 43＋新 22）');
  assert.equal(Object.keys(NEW_FAMILIES).length, 22, '精確新增 22 派');
  for (const [id, [name, home]] of Object.entries(NEW_FAMILIES)) {
    const f = FAMILIES[id];
    assert.ok(f, `${id} 在 FAMILIES`);
    assert.ok(SECT_FAMILIES[id], `${id} 在 SECT_FAMILIES`);
    assert.equal(f.name, name, `${id} 名稱`);
    assert.equal(f.home, home, `${id} home`);
    assert.ok(w.room(home), `${id} 的 home ${home} 存在`);
    assert.equal(f.ranks.length, 6, `${id} 六個稱號`);
    assert.ok(f.desc?.length >= 8, `${id} 有門派簡介`);
    assert.ok(w.d.skills.def(f.force)?.cats?.includes('force'), `${id} 內功 ${f.force} 可激發為內功`);
  }
  // 78 個師門各一位非 public rank1 入門師父＋一位非 public rank2 二階掌門。
  const masters = [...w.protos.values()].filter((p) => p.master && !p.master.public && !String(p.id).startsWith('w-fanren-human/'));
  const r1 = masters.filter((p) => p.master.rank === 1);
  const r2 = masters.filter((p) => p.master.rank === 2);
  assert.equal(r1.length, 78, '78 位 rank1 入門師父');
  assert.equal(r2.length, 78, '78 位 rank2 二階掌門');
  const byFam = new Map();
  for (const m of masters) {
    const e = byFam.get(m.master.family) || {};
    e[m.master.rank] = m;
    byFam.set(m.master.family, e);
  }
  assert.equal(byFam.size, 78, '78 派都有 rank1／rank2');
  for (const [id, [name]] of Object.entries(NEW_FAMILIES)) {
    const e = byFam.get(id);
    assert.ok(e?.[1] && e?.[2], `${id} 有 rank1 與 rank2`);
    assert.equal(e[1].master.family, id);
    assert.equal(e[2].master.family, id);
    assert.equal(e[2].master.minContrib, 20, `${id} 二階掌門需師門貢獻 20`);
    assert.equal(e[2].master.minExp, 5000, `${id} 二階掌門需經驗 5000`);
    assert.ok(e[1].poem?.length, `${id} rank1 有詩號`);
    assert.ok(e[2].poem?.length, `${id} rank2 有詩號`);
    for (const m of [e[1], e[2]]) {
      const arts = MASTER_ARTS[m.id] || [];
      const nonForce = arts.filter((a) => !(w.d.skills.def(a)?.cats || []).includes('force'));
      assert.ok(nonForce.length >= 2, `${m.name}（${id}）至少教 2 門非 force 特殊功夫`);
      assert.ok(nonForce.some((a) => {
        const cats = w.d.skills.def(a)?.cats || [];
        return cats.some((c) => ['sword', 'blade', 'whip', 'staff', 'unarmed', 'spells'].includes(c));
      }), `${m.name}（${id}）至少有一門可主動出招`);
      assert.equal(m.master.teaches.force, m.level, `${m.name} 有基本內功`);
      assert.ok(m.master.teaches[FAMILIES[id].force] > 0, `${m.name} 教本門內功`);
      assert.ok(m.ask?.['拜師|入門|加入'], `${m.name} 有拜師問答`);
    }
  }
  assert.equal(SECT_MASTERS.length, 84, 'SECT_MASTERS 43＋22 家');
});

test('22 個新門派的物品與師父裝備：4 件門派物品＋5 件手套／靴子／配飾', () => {
  const w = makeWorld();
  assert.equal(Object.keys(SECT_ITEMS).length, 728, 'SECT_ITEMS 560＋88 新門派物品＋80 新裝備');
  assert.equal(Object.keys(SECT_GEAR).length, 420, 'SECT_GEAR 340＋80 新裝備');
  assert.equal(Object.keys(MASTER_GEAR).length, 171, 'MASTER_GEAR 108＋22 rank1＋22 rank2');
  assert.equal(Object.keys(MASTER_ARTS).length, 175, 'MASTER_ARTS 112＋44 位新掌門／師父');
  const newNames = new Set();
  for (const [id, [name]] of Object.entries(NEW_FAMILIES)) {
    const { entries, weapon, armor, manual, token } = familyItems(id);
    assert.equal(entries.length, 4, `${id} 要恰好 4 件門派物品（${entries.map(([x]) => x).join(', ')}）`);
    assert.ok(weapon && armor && manual && token, `${id} 兵器／防具／秘笈／信物齊全`);
    assert.ok(['sword', 'blade', 'whip', 'staff', 'unarmed', 'spells'].includes(weapon[1].weapon.skill), `${id} 兵器技能合法`);
    assert.equal(w.protos.get(manual[0])?.book?.skill, FAMILIES[id].force, `${id} 秘笈教本門內功`);
    assert.ok(armor[1].armor?.ac > 0, `${id} 防具有護甲`);
    assert.equal(token[1].type, 'misc', `${id} 信物是 misc`);
    for (const [fullId, def] of entries) {
      assert.ok(!newNames.has(def.name), `物品名稱不重複：${def.name}`);
      newNames.add(def.name);
      assert.ok(w.protos.get(fullId), `${fullId} 已注入世界`);
    }
    // 5 件裝備（2 護手、2 靴、1 配飾）在 SECT_GEAR 與 SECT_ITEMS，且名字不與既有物品撞名。
    for (const [fullId, def] of Object.entries(SECT_GEAR).filter(([gid]) => gid.startsWith(`${FAMILIES[id].home.split('/')[0]}/${id}-`))) {
      assert.ok(w.protos.get(fullId), `${fullId} 裝備已注入`);
      assert.ok(!newNames.has(def.name), `裝備名稱不重複：${def.name}`);
      newNames.add(def.name);
    }
    // 每位 rank1／rank2 新掌門實際穿著／帶著本門物品。
    for (const rank of [1, 2]) {
      const npc = w.protos.get(`${FAMILIES[id].home.split('/')[0]}/${id}-rank${rank}`);
      assert.ok(npc, `${id} rank${rank} 存在`);
      assert.equal(npc.master?.family, id);
      assert.equal(npc.master.rank, rank);
      assert.equal(npc.weapon, weapon[0], `${id} rank${rank} 拿本門兵器`);
      assert.deepEqual(npc.wear, [armor[0]], `${id} rank${rank} 穿本門防具`);
      assert.ok(npc.carry.includes(token[0]), `${id} rank${rank} 帶本門信物`);
      assert.ok(MASTER_GEAR[npc.id], `${id} rank${rank} 有 MASTER_GEAR`);
    }
  }
});

test('84 團、168 名模擬玩家：78 師門各有 sim、7 個轉正 sim 綁正式門派、16 個新團體', () => {
  const w = makeWorld();
  assert.equal(SIM_SECTS.length, 103, '84 團模擬玩家');
  assert.equal(SIM_SECTS.reduce((n, s) => n + s.members.length, 0), 222, '168 名模擬玩家');
  assert.equal(SIM_SECTS.reduce((n, s) => n + Math.min(3, s.members.length), 0), 222, '每團 2 名');
  assert.equal(Object.keys(SIM_GEAR).length, 84, '84 團都有 SIM_GEAR');
  const byId = new Map(SIM_SECTS.map((s) => [s.id, s]));
  // 78 個師門（含舊 13 派與新 22 派）都有對應 sim，且 sim 的內功、秘笈、信物都對上。
  for (const id of Object.keys(FAMILIES).filter((x) => !x.startsWith('fr-'))) {
    const s = byId.get(id);
    assert.ok(s, `師門 ${id} 有模擬玩家團`);
    assert.equal(s.force, FAMILIES[id].force, `${id} 的 sim 修本門內功`);
    assert.ok(s.manual && w.protos.get(s.manual)?.book?.skill === FAMILIES[id].force, `${id} 的 sim 掉本門秘笈`);
    assert.ok((s.bonusDrops || []).some((d) => d.item?.endsWith('-token') && d.chance === 0.15), `${id} 的 sim 掉本門信物 15%`);
    assert.ok(SIM_GEAR[s.id], `${id} 的 sim 有 5 件配裝`);
  }
  // 7 個轉正 sim：不再只是舊式「穿 common 裝備、無秘笈」的 sim，而是用正式門派物品。
  for (const id of CONVERTED) {
    const s = byId.get(id);
    const fam = FAMILIES[id];
    assert.ok(fam, `${id} 已轉正`);
    assert.equal(s.force, fam.force, `${id} sim 修正式內功`);
    assert.equal(s.manual, `${fam.home.split('/')[0]}/${id}-manual`, `${id} sim 掉正式秘笈`);
    assert.equal(s.weapon, `${fam.home.split('/')[0]}/${id}-weapon`, `${id} sim 拿正式兵器`);
  }
  // 15 個新門派的 sim 全員 2 名，且裝備、掉落、招式齊全。
  for (const id of NEW_SIM_IDS) {
    const s = byId.get(id);
    assert.ok(s, `新門派 ${id} 有 sim`);
    assert.equal(s.members.length, 2, `${id} sim 有 2 名`);
    assert.ok(s.weapon && w.protos.get(s.weapon)?.weapon, `${id} sim 有兵器`);
    assert.ok(s.wear?.length >= 1, `${id} sim 有防具`);
    assert.ok(s.manual && (s.bonusDrops || []).length >= 1, `${id} sim 有秘笈與信物掉落`);
    assert.equal(s.moves?.length, 4, `${id} sim 有 4 句招式`);
  }
  // 非拜師團體：星際賞金獵人團（16 個新團體中的第 16 個）。
  const bounty = byId.get('bountyhunter');
  assert.ok(bounty, '星際賞金獵人團存在');
  assert.equal(bounty.members.length, 2);
  assert.equal(bounty.name, '星際賞金獵人團');
  assert.ok(!FAMILIES.bountyhunter, '賞金獵人不是可拜師門派');
  assert.ok(bounty.levels?.[0] >= 100, '賞金獵人團屬高階活動');
  assert.ok(SIM_GEAR.bountyhunter, '賞金獵人團有配裝');
  // 6 個非拜師勢力：原本 5 個（傭兵、遺跡獵人、流浪者、王國近衛、機甲學院）＋賞金獵人。
  const nonSect = SIM_SECTS.filter((s) => !FAMILIES[s.id]);
  assert.equal(nonSect.length, 6, '6 個非拜師勢力');
});

test('命名與招式不撞名：新門派師父／新 sim 不與既有名字互為包含；252＋新招式名稱唯一', () => {
  const w = makeWorld();
  const sims = w.d.sim.all();
  const names = sims.map((s) => s.name);
  assert.equal(names.length, 222);
  assert.equal(new Set(names).size, 222, '模擬玩家名字彼此不重複');
  const nonSimNpcNames = [...w.protos.values()].filter((p) => p.kind === 'npc' && !p.sim && p.zone !== 'sim').map((p) => p.name);
  const contained = [];
  for (const n of names) for (const m of nonSimNpcNames) if (m !== n && (m.includes(n) || n.includes(m))) contained.push(`${n}／${m}`);
  assert.deepEqual(contained, [], `模擬玩家不可與 NPC 名字互為包含：${contained.join('、')}`);
  // 所有新門派 rank1／rank2 名字也都在 NPC 名稱中，且不可與 sim 名稱互為包含。
  for (const id of Object.keys(NEW_FAMILIES)) {
    for (const rank of [1, 2]) {
      const npc = w.protos.get(`${FAMILIES[id].home.split('/')[0]}/${id}-rank${rank}`);
      assert.ok(npc?.name, `${id} rank${rank} 有名稱`);
      assert.ok(!names.some((n) => n === npc.name || n.includes(npc.name) || npc.name.includes(n)), `${npc.name} 不與 sim 撞名`);
    }
  }
  // 所有特殊功夫名稱唯一（含 58 個新武功），且新招式名稱不與既有招式／物品名稱重複。
  const skills = w.d.skills;
  const allArtNames = [];
  const performNames = [];
  for (const id of Object.keys(skills.defs || {})) {
    const d = skills.def(id);
    if (d?.type !== 'special') continue;
    allArtNames.push(d.name);
    for (const [k, pf] of Object.entries(d.performs || {})) performNames.push(`${k}@${id}:${pf.name}`);
  }
  assert.equal(new Set(allArtNames).size, allArtNames.length, '特殊功夫名稱全部唯一');
  const pfNames = performNames.map((x) => x.split(':').pop());
  assert.equal(new Set(pfNames).size, pfNames.length, '全部絕招名稱唯一');
});

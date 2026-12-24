// v38：門派物品、師父裝備、模擬玩家裝備與掉落。
// 43 個新門派各 4 件物品（兵器／防具／秘笈／信物）；58 位入門師父 weapon / wear / carry 齊全；
// 68 個模擬玩家門派、136 名；新門派的模擬玩家穿門派裝備、掉門派秘笈與信物；installSectItems idempotent。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld } from './helpers.js';
import { FAMILIES } from '../core/realms.js';
import { SECT_FAMILIES, SECT_MASTERS } from '../core/content/sects.js';
import { SECT_ITEMS, MASTER_GEAR, installSectItems } from '../core/content/sect-items.js';
import { SIM_SECTS } from '../core/content/sims.js';
import capital from '../core/content/zones/capital.js';
import mountains from '../core/content/zones/mountains.js';
import wEastern from '../core/content/zones/w-eastern.js';
import wDream from '../core/content/zones/w-dream.js';
import wJianghu from '../core/content/zones/w-jianghu.js';
import wXiake from '../core/content/zones/w-xiake.js';
import wFengyun from '../core/content/zones/w-fengyun.js';
import wKok from '../core/content/zones/w-kok.js';
import wLost from '../core/content/zones/w-lost.js';
import wXiuzhen from '../core/content/zones/w-xiuzhen.js';
import wPili from '../core/content/zones/w-pili.js';
import ruins from '../core/content/zones/ruins.js';
import wilds from '../core/content/zones/wilds.js';
import hasuha from '../core/content/zones/hasuha.js';
import wFanren from '../core/content/fanren-world.js';

const ZONES = {
  capital, mountains, 'w-eastern': wEastern, 'w-dream': wDream, 'w-jianghu': wJianghu, 'w-xiake': wXiake,
  'w-fengyun': wFengyun, 'w-kok': wKok, 'w-lost': wLost, 'w-xiuzhen': wXiuzhen, 'w-pili': wPili,
  ruins, wilds, hasuha, 'w-fanren-human': wFanren,
};

// 56 個可拜師門派 → 對應的模擬玩家門派 id（舊 13 派＋新 43 派）。
const FAMILY_SIM = {
  // 星團 4 派
  knight: 'knight', mage: 'mage', taiyi: 'taiyi', liuyun: 'liuyun',
  // 東方故事
  fengshan: 'fengshan', baixiang: 'baixiang', tianchao: 'tianchao', xueting: 'xueting',
  // 異想世界
  yufa: 'yufa', tianjian: 'tianjian', huangji: 'huangji', jiangjin: 'jiangjin',
  // 再戰江湖
  huashan: 'huashan', songshan: 'songshan', riyue: 'riyue', hengshan: 'hengshan', hengshan2: 'hengshan2', taishan: 'taishan', qingcheng: 'qingcheng',
  // 俠客古道
  gumu: 'gumu', shaolin: 'shaolin', xiaoyao: 'xiaoyao', mingjiao: 'mingjiao', gaibang: 'gaibang', taohua: 'taohua', lingjiu: 'lingjiu', wudu: 'wudu', 'xiake-quanzhen': 'xiake-quanzhen',
  // 風雲城
  tianxia: 'tianxia', wushuang: 'wushuang', jinshi: 'jinshi', zhonghua: 'zhonghua', wushen: 'wushen', tianmen: 'tianmen',
  // 坦格拉美亞
  warrior: 'warrior', arcane: 'arcane', priest: 'priest', 'kok-thieves': 'kok-thieves',
  // 失落的國度
  temple: 'temple', thieves: 'thieves', 'lost-warrior': 'lost-warrior', 'lost-knight': 'lost-knight', 'lost-arcane': 'lost-arcane',
  // 金庸修真錄
  wudang: 'wudang', quanzhen: 'quanzhen', 'xiuzhen-shaolin': 'xiuzhen-shaolin', shushan: 'shushan', penglai: 'penglai',
  // 苦境武林
  rumen: 'rumen', sanren: 'sanren', yidu: 'yidu', tianmo: 'tianmo', shenzu: 'shenzu', fomen: 'fomen', xuanzong: 'xuanzong', daozong: 'daozong',
  // 78 門派擴充：7 個轉正＋15 個新門派
  emei: 'emei', kongtong: 'kongtong', baituo: 'baituo', xingxiu: 'xingxiu', shenlong: 'shenlong', dali: 'dali', xueshan: 'xueshan', murong: 'murong',
  'ap-knights': 'ap-knights', 'fillmore-knights': 'fillmore-knights', 'norton-paladins': 'norton-paladins', 'xueyin-villa': 'xueyin-villa',
  juedao: 'juedao', fuwei: 'fuwei', meizhuang: 'meizhuang', baijian: 'baijian', jinqian: 'jinqian',
  'elf-rangers': 'elf-rangers', 'necro-council': 'necro-council', 'shadow-council': 'shadow-council', kunlun: 'kunlun', tiandu: 'tiandu',
  'fr-huangfeng': 'fr-huangfeng', 'fr-yanyue': 'fr-yanyue', 'fr-lingshou': 'fr-lingshou', 'fr-luoyun': 'fr-luoyun', 'fr-huayi': 'fr-huayi', 'fr-gujian': 'fr-gujian', 'fr-hehuan': 'fr-hehuan', 'fr-guiling': 'fr-guiling', 'fr-moyan': 'fr-moyan', 'fr-yuling': 'fr-yuling', 'fr-taiyi': 'fr-taiyi', 'fr-wanfa': 'fr-wanfa', 'fr-tianxing': 'fr-tianxing', 'fr-nixing': 'fr-nixing', 'fr-miaoyin': 'fr-miaoyin', 'fr-yinluo': 'fr-yinluo', 'fr-xiaoji': 'fr-xiaoji', 'fr-dayan': 'fr-dayan', 'fr-tianmo': 'fr-tianmo',
};

// 11 個新增 sim 門派（其餘 54 個是原本就有的）。
const NEW_SIM_IDS = ['fengshan', 'baixiang', 'jiangjin', 'xiake-quanzhen', 'jinshi', 'zhonghua', 'wushen', 'tianmen', 'priest', 'kok-thieves', 'lost-warrior', 'lost-knight', 'lost-arcane', 'xiuzhen-shaolin', 'ap-knights', 'fillmore-knights', 'norton-paladins', 'xueyin-villa', 'juedao', 'fuwei', 'meizhuang', 'murong', 'baijian', 'jinqian', 'elf-rangers', 'necro-council', 'shadow-council', 'kunlun', 'tiandu'];

// 各世界新門派兵器的傷害範圍（依世界等級）。
const DMG_RANGE = {
  capital: [22, 32], 'w-eastern': [20, 30], 'w-dream': [24, 32], 'w-jianghu': [25, 35], 'w-xiake': [27, 38], 'w-fengyun': [28, 36],
  'w-kok': [30, 38], 'w-lost': [30, 38], 'w-xiuzhen': [30, 36], 'w-pili': [32, 40],
};
const WEAPON_SKILLS = new Set(['sword', 'blade', 'whip', 'staff', 'unarmed', 'spells']);
const ARMOR_SLOTS = new Set(['body', 'head', 'feet', 'hands', 'accessory']);

// 依「區域/門派前綴」找出門派 4 件物品：兵器、防具、秘笈、信物。
function familyItems(familyId) {
  const family = FAMILIES[familyId];
  const zone = family.home.split('/')[0];
  const prefix = `${zone}/${familyId}-`;
  const entries = Object.entries(SECT_ITEMS).filter(([id]) => id.startsWith(prefix));
  // 每個門派另有 2 護手／2 靴／1 配飾（sect-gear.js），這裡只取原本的兵器／防具／秘笈／信物 4 件。
  const isGear = (id) => /-(gloves|boots)-[ab]$|-charm$/.test(id);
  const base = entries.filter(([id]) => !isGear(id));
  const gear = entries.filter(([id]) => isGear(id));
  const pick = (type) => base.find(([, d]) => d.type === type) || null;
  return { zone, family, entries: base, gear, weapon: pick('weapon'), armor: pick('armor'), manual: pick('book'), token: pick('misc') };
}

const masterNpcId = (spec) => (spec.newNpc ? `${spec.room.split('/')[0]}/${spec.newNpc.key}` : spec.npc);
const masterIds = () => [...new Set(SECT_MASTERS.map(masterNpcId))];

test('43 個新門派各 4 件物品：兵器／防具／秘笈／信物，類型、數值、內功與世界等級相符', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  assert.equal(Object.keys(FAMILIES).length, 97, '97 個可拜師門派');
  assert.equal(Object.keys(SECT_FAMILIES).length, 84, '84 個新門派（原 65＋凡人人界 19）');

  // 260 件新門派物品（65 派 × 4）＋30 件舊 13 派補件＋420 件手套／靴子／配飾（84 團 × 5）＋18 名家秘笈。
  assert.equal(Object.keys(SECT_ITEMS).length, 728, 'SECT_ITEMS = 65×4 + 30 舊派補件 + 84×5 手套／靴子／配飾 + 18 名家秘笈');
  const newFamilyItemIds = new Set();
  const seenNames = new Set();

  for (const id of Object.keys(SECT_FAMILIES).filter((id) => FAMILIES[id].world !== '凡人修仙・人界篇')) {
    const { zone, entries, weapon, armor, manual, token } = familyItems(id);
    const family = FAMILIES[id];
    assert.equal(entries.length, 4, `${id} 要有 4 件物品`);
    assert.ok(weapon && armor && manual && token, `${id} 要有兵器、防具、秘笈、信物各一`);
    for (const [fullId, def] of entries) newFamilyItemIds.add(fullId);

    // id 與名字唯一、基本欄位齊全。
    for (const [fullId, def] of entries) {
      assert.ok(!seenNames.has(def.name), `物品名稱重複：${def.name}（${fullId}）`);
      seenNames.add(def.name);
      assert.ok(typeof def.name === 'string' && def.name.trim(), `${fullId} 有名稱`);
      assert.ok(typeof def.desc === 'string' && def.desc.trim().length >= 8, `${fullId} 有說明`);
      assert.ok(typeof def.unit === 'string' && def.unit.trim(), `${fullId} 有單位`);
      assert.ok(Array.isArray(def.ids) && def.ids.length >= 2 && def.ids.length <= 5, `${fullId} 要有 2～5 個別名`);
      const aliases = def.ids.map((x) => x.toLowerCase());
      assert.equal(new Set(aliases).size, aliases.length, `${fullId} 的別名不能重複`);
      for (const alias of def.ids) {
        assert.ok(typeof alias === 'string' && alias.trim(), `${fullId} 別名不能為空`);
      }
      assert.ok(Number.isFinite(def.value) && def.value > 0, `${fullId} 有價值`);
      assert.ok(Number.isFinite(def.weight) && def.weight > 0, `${fullId} 有重量`);
      // 世界裡確實注入這件物品，而且原型內容與定義一致。
      const proto = w.protos.get(fullId);
      assert.ok(proto, `${fullId} 已注入世界`);
      assert.equal(proto.kind, 'item', `${fullId} 是物品`);
      assert.equal(proto.name, def.name, `${fullId} 名稱`);
      assert.equal(proto.type, def.type, `${fullId} 類型`);
    }

    // 兵器：合法技能、傷害在世界範圍內、價值 4000～12000。
    const wdef = weapon[1];
    assert.ok(WEAPON_SKILLS.has(wdef.weapon?.skill), `${weapon[0]} 兵器技能 ${wdef.weapon?.skill} 合法`);
    const [lo, hi] = DMG_RANGE[zone];
    assert.ok(wdef.weapon.damage >= lo && wdef.weapon.damage <= hi, `${weapon[0]} 傷害 ${wdef.weapon.damage} 要在 ${lo}～${hi}`);
    assert.ok(wdef.value >= 4000 && wdef.value <= 12000, `${weapon[0]} 價值 ${wdef.value} 合理`);

    // 防具：合法部位、ac 4～14、價值 3000～9000。
    const adef = armor[1];
    assert.ok(ARMOR_SLOTS.has(adef.armor?.slot), `${armor[0]} 防具部位 ${adef.armor?.slot} 合法`);
    assert.ok(adef.armor.ac >= 4 && adef.armor.ac <= 14, `${armor[0]} ac ${adef.armor.ac} 要在 4～14`);
    assert.ok(adef.value >= 3000 && adef.value <= 9000, `${armor[0]} 價值 ${adef.value} 合理`);

    // 秘笈：type book、教本門內功、上限 120～140、價值 8500～11000。
    const mdef = manual[1];
    assert.equal(mdef.type, 'book', `${manual[0]} 是書`);
    assert.equal(mdef.book?.skill, family.force, `${manual[0]} 要教本門內功 ${family.force}`);
    assert.ok(w.d.skills.def(mdef.book.skill), `${manual[0]} 教的內功存在`);
    assert.ok(mdef.book.max >= 120 && mdef.book.max <= 140, `${manual[0]} 上限 ${mdef.book.max} 要在 120～140`);
    assert.ok(mdef.value >= 8500 && mdef.value <= 11000, `${manual[0]} 價值 ${mdef.value} 合理`);
    assert.equal(mdef.weight, 1, `${manual[0]} 重 1`);

    // 信物：misc、價值 2500～7000、重量 1。
    const tdef = token[1];
    assert.equal(tdef.type, 'misc', `${token[0]} 是信物`);
    assert.ok(tdef.value >= 2500 && tdef.value <= 7000, `${token[0]} 價值 ${tdef.value} 要在 2500～7000`);
    assert.equal(tdef.weight, 1, `${token[0]} 重 1`);

    // 需求境界：依裝備強度（傷害／護甲）分級，不因模擬玩家原型等級而變成凡人可穿。
    for (const fullId of [weapon[0], armor[0]]) {
      const it = w.clone(fullId);
      const need = w.d.items.reqRealm(it);
      // 需求境界改由需求等級換算（築基 = 230 級），不超過強度分級，但至少練氣，且另有等級需求。
      assert.ok(need <= w.d.items.tier(it) - 1, `${fullId} 的需求境界不超過強度分級（${w.d.items.tier(it) - 1}）`);
      const lv = w.d.items.reqLevel(it);
      assert.ok(lv > 5, `${fullId} 有等級需求（${lv}），新角色不能直接穿`);
      if (lv >= 28) assert.ok(need >= 1, `${fullId} 至少需要練氣境界`);
    }
  }

  // 172 件新派物品的名字不可與任何既有物品（非 SECT_ITEMS）撞名。
  for (const p of w.protos.values()) {
    if (p.kind !== 'item' || SECT_ITEMS[p.id]) continue;
    assert.ok(!seenNames.has(p.name), `新物品名稱與既有物品撞名：${p.name}（${p.id}）`);
  }
  assert.equal(newFamilyItemIds.size, 260, '65 派 × 4 件 = 260 件');

  // 舊 13 派的補件：星團 4 派信物、封山／御法／天下／戰士／光明等 legacy 裝備與秘笈。
  for (const fullId of [
    'capital/knight-oath-token', 'capital/mage-token', 'mountains/taiyi-token', 'mountains/liuyun-focus', 'mountains/liuyun-token',
    'capital/knight-manual', 'capital/mage-manual', 'mountains/taiyi-manual', 'mountains/liuyun-manual',
    'w-xiake/gumu-token', 'w-xiuzhen/wudang-token', 'w-pili/rumen-token',
    'w-eastern/fengshan-sword', 'w-eastern/fengshan-robe', 'w-eastern/fengshan-manual', 'w-eastern/fengshan-token',
    'w-dream/yufa-sword', 'w-dream/yufa-robe', 'w-dream/yufa-manual', 'w-dream/yufa-token',
    'w-jianghu/huashan-qi-token', 'w-fengyun/tianxia-gauntlets', 'w-fengyun/tianxia-robe', 'w-fengyun/tianxia-token',
    'w-kok/warrior-greatsword', 'w-kok/warrior-armor', 'w-kok/warrior-token',
    'w-lost/temple-cross', 'w-lost/temple-robe', 'w-lost/temple-token',
  ]) {
    assert.ok(SECT_ITEMS[fullId], `舊派補件 ${fullId} 存在`);
    assert.ok(w.protos.get(fullId), `${fullId} 已注入世界`);
  }
});

test('78 位入門師父：兵器／防具／隨身信物齊全；新 NPC 用門派裝備；既有 canonical 裝備保留', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  const masters = [...w.protos.values()].filter((p) => p.master && p.master.rank === 1 && !p.master.public && FAMILIES[p.master.family]?.world !== '凡人修仙・人界篇');
  assert.equal(masters.length, 78, '78 位 rank 1、非 public 的入門師父（每派一位；二階掌門另 78 位）');
  assert.equal(Object.keys(MASTER_GEAR).length, 171, 'MASTER_GEAR 涵蓋 78 rank1＋74 rank2 舊師父＋19 凡人人界 rank1');
  for (const m of masters) assert.ok(MASTER_GEAR[m.id], `${m.id} 有 MASTER_GEAR 設定`);

  const resolve = (m, ref) => w.protos.get(w.resolveId(m.zone, ref));
  for (const m of masters) {
    assert.ok(m.weapon, `${m.id} 有兵器`);
    const wp = resolve(m, m.weapon);
    assert.ok(wp?.kind === 'item' && wp.weapon, `${m.id} 的兵器 ${m.weapon} 存在且是兵器`);
    assert.ok(Array.isArray(m.wear) && m.wear.length >= 1, `${m.id} 至少穿一件防具`);
    for (const ref of m.wear) {
      const it = resolve(m, ref);
      assert.ok(it?.kind === 'item' && it.armor, `${m.id} 的防具 ${ref} 存在且是防具`);
    }
    assert.ok(Array.isArray(m.carry) && m.carry.length >= 1, `${m.id} 至少帶一件隨身物`);
    for (const ref of m.carry) {
      const it = resolve(m, ref);
      assert.ok(it?.kind === 'item', `${m.id} 的隨身物 ${ref} 存在`);
    }
    // 實際 clone 出來：兵器裝在右手、身上有防具、隨身清單進了背包。
    const npc = w.clone(m.id);
    try {
      assert.ok(npc.weapon(), `${m.id} clone 後手上有兵器`);
      assert.ok(npc.equip.body, `${m.id} clone 後身上穿著防具`);
      for (const ref of m.carry) assert.ok(npc.inv.some((o) => o.protoId === w.resolveId(m.zone, ref)), `${m.id} clone 後帶著 ${ref}`);
    } finally {
      w.removeLiving(npc);
    }
  }

  // 11 位新 NPC（installSects 建立）三件全上：門派兵器、門派防具、門派信物。
  const newSpecs = SECT_MASTERS.filter((s) => s.newNpc);
  assert.ok(newSpecs.length >= 11, '至少 11 位新師父 NPC（rank2 擴充後有更多新入門師父）');
  for (const spec of newSpecs) {
    const id = masterNpcId(spec);
    const m = w.protos.get(id);
    assert.ok(m, `${id} 存在`);
    const { weapon, armor, token } = familyItems(spec.family);
    assert.equal(m.weapon, weapon[0], `${id} 拿 ${weapon[0]}（${weapon[1].name}）`);
    assert.deepEqual(m.wear, [armor[0]], `${id} 穿 ${armor[0]}（${armor[1].name}）`);
    assert.ok(m.carry.includes(token[0]), `${id} 帶著 ${token[0]}（${token[1].name}）`);
  }

  // 既有 canonical 兵器／防具不被覆蓋，且補上門派信物。
  const full = (id, ref) => w.resolveId(w.protos.get(id).zone, ref);
  const CANON_WEAPON = {
    'w-jianghu/renying': 'w-jianghu/shenggu-shortsword',
    'w-jianghu/mo-da': 'w-jianghu/huqin-sword',
    'w-jianghu/dingxian': 'w-jianghu/hengshan-sword',
    'w-jianghu/tianmen': 'w-jianghu/taishan-sword',
    'w-jianghu/ning-zhongze': 'w-jianghu/yunv-sword',
    'w-xiake/xiao-longnv': 'w-xiake/shunv-sword',
    'w-xiake/hong-qigong': 'w-xiake/dagou-stick',
    'w-xiake/huang-yaoshi': 'w-xiake/jade-xiao',
    'w-xiake/zhang-wuji': 'w-xiake/shenghuo-ling',
    'w-xiake/qiu-chuji': 'w-xiake/quanzhen-sword',
    'w-xiake/he-tieshou': 'w-xiake/iron-centipede-hook',
    'w-xiake/chengguan': 'w-xiake/shaolin-beads',
    'w-xiake/wuyazi': 'w-xiake/xiaoyao-jade-ring',
    'w-xiake/tianshan-tonglao': 'w-xiake/lingjiu-cold-ring',
    'w-pili/su-huanzhen': 'w-pili/zihua-sword',
    'w-pili/zhuwen-cangri': 'w-pili/shan-zhi-ren',
    'w-pili/bai-wugou': 'w-pili/tianmo-claw',
    'w-pili/tianji': 'w-pili/shenyu-sword',
    'w-pili/laofo': 'w-pili/fomen-beads',
    'w-pili/cang': 'w-pili/baihong-sword',
    'w-pili/yu-lijing': 'w-pili/xuanjing-sword',
    'w-xiuzhen/zhang-sanfeng': 'w-xiuzhen/zhenwu-sword',
    'w-xiuzhen/wang-chongyang': 'w-xiuzhen/chongyang-sword',
    'w-xiuzhen/sweeping-monk': 'w-xiuzhen/sutra-bamboo-broom',
    'w-fengyun/tianxia-senior': 'w-fengyun/tianxia-gauntlets',
    'w-kok/guts': 'w-kok/warrior-greatsword',
    'w-lost/bell-ringer': 'w-lost/temple-cross',
  };
  for (const [id, weapon] of Object.entries(CANON_WEAPON)) {
    assert.equal(full(id, w.protos.get(id).weapon), weapon, `${id} 保持 canonical 兵器 ${weapon}`);
  }
  // canonical 服裝不因補裝被覆蓋（原本已有防具的師父不再疊加門派防具）。
  const CANON_WEAR = {
    'w-jianghu/renying': ['w-jianghu/black-veil-hat', 'w-jianghu/green-bamboo-dress', 'w-jianghu/seven-string-qin'],
    'w-xiake/xiao-longnv': ['w-xiake/gumu-white-dress', 'w-xiake/golden-bell-ribbon'],
    'w-xiake/huang-yaoshi': ['w-xiake/taohua-blue-robe', 'w-xiake/human-skin-mask'],
    'w-xiake/hong-qigong': ['w-xiake/beggar-patched-robe', 'w-xiake/hong-wine-gourd'],
    'w-pili/su-huanzhen': ['w-pili/bailian-crown', 'w-pili/bailian-robe', 'w-pili/su-whisk'],
    'w-xiuzhen/zhang-sanfeng': ['w-xiuzhen/wudang-sloppy-daopao', 'w-xiuzhen/wudang-whisk'],
    'w-pili/yu-lijing': ['w-pili/lijing-crown', 'w-pili/lijing-robe'],
  };
  for (const [id, wear] of Object.entries(CANON_WEAR)) {
    assert.deepEqual(w.protos.get(id).wear.map((r) => full(id, r)), wear, `${id} 的 canonical 服裝不變`);
  }
  // 舊 carry 保留，門派信物追加在後。
  for (const [id, token] of [
    ['w-jianghu/renying', 'w-jianghu/riyue-token'],
    ['w-xiake/hong-qigong', 'w-xiake/gaibang-token'],
    ['w-pili/su-huanzhen', 'w-pili/sanren-token'],
    ['w-xiake/huang-yaoshi', 'w-xiake/taohua-token'],
    ['w-xiake/zhang-wuji', 'w-xiake/mingjiao-token'],
    ['w-xiake/qiu-chuji', 'w-xiake/xiake-quanzhen-token'],
    ['w-pili/cang', 'w-pili/xuanzong-token'],
  ]) {
    assert.ok(w.protos.get(id).carry.map((r) => full(id, r)).includes(token), `${id} 追加門派信物 ${token}`);
  }
  assert.ok(w.protos.get('w-xiake/hong-qigong').carry.map((r) => full('w-xiake/hong-qigong', r)).includes('w-xiake/beggar-chicken'), '洪七公原本的隨身叫化雞保留');
  assert.ok(w.protos.get('w-pili/su-huanzhen').carry.map((r) => full('w-pili/su-huanzhen', r)).includes('w-pili/jinye-token'), '素還真原本的金葉保留');
  assert.ok(w.protos.get('w-xiake/huang-yaoshi').carry.map((r) => full('w-xiake/huang-yaoshi', r)).includes('w-xiake/jiuhua-pill'), '黃藥師原本的九花玉露丸保留');
  // 星團 4 位 rank 1 師父與舊派：補上信物。
  for (const [id, token] of [
    ['capital/knight-senior', 'capital/knight-oath-token'],
    ['capital/mage-senior', 'capital/mage-token'],
    ['mountains/taiyi-senior', 'mountains/taiyi-token'],
    ['mountains/liuyun-senior', 'mountains/liuyun-token'],
    ['w-eastern/liuh', 'w-eastern/fengshan-token'],
    ['w-dream/craftsman', 'w-dream/yufa-token'],
    ['w-jianghu/ning-zhongze', 'w-jianghu/huashan-qi-token'],
    ['w-fengyun/tianxia-senior', 'w-fengyun/tianxia-token'],
    ['w-kok/guts', 'w-kok/warrior-token'],
    ['w-lost/bell-ringer', 'w-lost/temple-token'],
  ]) {
    assert.ok(w.protos.get(id).carry.map((r) => full(id, r)).includes(token), `${id} 帶著信物 ${token}`);
  }
  // 原本已有 canonical 隨身物且沒有新信物的舊派維持不變。
  for (const id of ['w-xiake/xiao-longnv', 'w-xiuzhen/zhang-sanfeng', 'w-pili/yu-lijing']) {
    assert.ok(w.protos.get(id).carry.length >= 1, `${id} 仍有隨身物`);
  }
});

test('模擬玩家 84 派、168 名：78 個師門都有對應 sim；65 新派的 sim 穿門派裝備、掉秘笈與信物', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  assert.equal(SIM_SECTS.length, 103, '103 個模擬玩家門派（78 個師門＋6 非拜師勢力＋19 凡人人界門派）');
  assert.equal(SIM_SECTS.reduce((n, s) => n + s.members.length, 0), 222, '共 222 名模擬玩家');
  assert.equal(SIM_SECTS.reduce((n, s) => n + Math.min(3, s.members.length), 0), 222, '每派最多 3 名，實得 222');
  for (const s of SIM_SECTS) assert.ok(s.members.length === 2 || s.members.length === 3, `${s.id} 有 2–3 名成員`);
  const names = SIM_SECTS.flatMap((s) => s.members.map((m) => m.name));
  assert.equal(new Set(names).size, 222, '222 個模擬玩家名字不重複');
  assert.equal(new Set(SIM_SECTS.map((s) => s.id)).size, 103, '103 個 sim 門派 id 不重複');
  // 原本 108 名成員的名字全部保留（只是追加 22 名）。
  for (const name of ['亞瑟', '清霜', '暮遙', '岳寒', '任鷹', '秋雨', '加隆', '路西安', '維克斯', '林大鏢頭', '趙統領', '張小符', '龍青川']) {
    assert.ok(names.includes(name), `原有模擬玩家 ${name} 還在`);
  }

  // 56 個可拜師師門都有對應的 sim 門派，且一對一。
  assert.equal(Object.keys(FAMILY_SIM).length, 97, '97 個師門映射');
  assert.equal(new Set(Object.values(FAMILY_SIM)).size, 97, '映射不重複');
  for (const fam of Object.keys(FAMILIES)) {
    assert.ok(FAMILY_SIM[fam], `師門 ${fam} 有對應 sim`);
    assert.ok(SIM_SECTS.some((s) => s.id === FAMILY_SIM[fam]), `師門 ${fam} 的 sim ${FAMILY_SIM[fam]} 存在`);
  }

  // 14 個新 sim：全部有內功、門派裝備、秘笈、信物掉落。
  assert.equal(NEW_SIM_IDS.length, 29);
  const simById = new Map(SIM_SECTS.map((s) => [s.id, s]));
  for (const simId of NEW_SIM_IDS) {
    const s = simById.get(simId);
    assert.ok(s, `新 sim ${simId} 存在`);
    assert.ok(s.force, `${simId} 有內功`);
    assert.ok(s.cat, `${simId} 有 cat`);
  }

  // 43 個新門派：對應 sim 的兵器／防具／秘笈／信物都要是門派物品，而且 cat 與兵器技能一致。
  for (const fam of Object.keys(SECT_FAMILIES).filter((id) => !id.startsWith('fr-'))) {
    const { entries, weapon, armor, manual, token } = familyItems(fam);
    const s = simById.get(FAMILY_SIM[fam]);
    assert.ok(s, `${fam} 的 sim ${FAMILY_SIM[fam]} 存在`);
    assert.equal(s.weapon, weapon[0], `${fam} sim 拿 ${weapon[1].name}`);
    assert.ok((s.wear || []).includes(armor[0]), `${fam} sim 穿 ${armor[1].name}`);
    assert.equal(s.manual, manual[0], `${fam} sim 掉 ${manual[1].name}`);
    assert.ok((s.bonusDrops || []).some((d) => d.item === token[0] && d.chance === 0.15), `${fam} sim 掉信物 ${token[1].name}（15%）`);
    assert.equal(w.protos.get(s.manual)?.book?.skill, FAMILIES[fam].force, `${fam} sim 掉落的秘笈教 ${FAMILIES[fam].force}`);
    assert.equal(w.protos.get(s.weapon)?.weapon?.skill, s.cat, `${fam} sim 的 cat ${s.cat} 與兵器技能一致`);
    // 56 個師門的 sim 都修本門內功（原本沒有 force 的 18 個舊 sim 也補上了）。
    assert.equal(s.force, FAMILIES[fam].force, `${fam} sim ${s.id} 的內功是 ${FAMILIES[fam].force}`);
    // 實際生成的原型：裝備與掉落都要對上。
    for (const m of s.members) {
      const proto = w.protos.get(`sim/${s.id}-${m.key}`);
      assert.ok(proto, `sim/${s.id}-${m.key} 存在`);
      assert.equal(proto.weapon, weapon[0], `${proto.id} 拿 ${weapon[1].name}`);
      assert.ok(proto.wear.includes(armor[0]), `${proto.id} 穿 ${armor[1].name}`);
      assert.ok(proto.drops.some((d) => d.item === manual[0] && d.chance === 0.2), `${proto.id} 20% 掉 ${manual[1].name}`);
      assert.ok(proto.drops.some((d) => d.item === token[0] && d.chance === 0.15), `${proto.id} 15% 掉 ${token[1].name}`);
    }
    // 門派物品清單覆蓋 4 件。
    assert.equal(s.manual && manual[0] ? 1 : 0, 1, `${fam} manual 設定`);
    assert.ok(entries.length === 4);
  }

  // 56 個可拜師門派（含舊 13 派）的 sim 都有本派秘笈與信物可掉。
  for (const [fam, simId] of Object.entries(FAMILY_SIM).filter(([fam]) => !fam.startsWith('fr-'))) {
    const s = simById.get(simId);
    assert.ok(s.manual && w.protos.get(s.manual)?.book?.skill, `${fam} 的 sim 有秘笈`);
    assert.ok((s.bonusDrops || []).some((d) => SECT_ITEMS[d.item]?.type === 'misc'), `${fam} 的 sim 有信物掉落`);
  }
  // 星團四派與古墓／武當／儒門／戰士的補件。
  for (const [simId, item] of [
    ['knight', 'capital/knight-oath-token'], ['mage', 'capital/mage-token'], ['taiyi', 'mountains/taiyi-token'],
    ['liuyun', 'mountains/liuyun-token'], ['gumu', 'w-xiake/gumu-token'], ['wudang', 'w-xiuzhen/wudang-token'],
    ['rumen', 'w-pili/rumen-token'], ['warrior', 'w-kok/warrior-token'],
  ]) {
    assert.ok(simById.get(simId).bonusDrops.some((d) => d.item === item && d.chance === 0.15), `${simId} 掉 ${item}`);
  }
  assert.equal(simById.get('liuyun').weapon, 'mountains/liuyun-focus', '流雲門 sim 拿流雲拳套');
  for (const [simId, manual] of [['knight', 'capital/knight-manual'], ['mage', 'capital/mage-manual'], ['taiyi', 'mountains/taiyi-manual'], ['liuyun', 'mountains/liuyun-manual']]) {
    assert.equal(simById.get(simId).manual, manual, `${simId} 掉 ${manual}`);
  }

  // 舊 13 派裡有 legacy 裝備的：封山（新 sim）、御法／天下／光明（原 sim 換上 legacy 裝備）、華山（追加信物）。
  for (const [simId, fam, tokenId] of [
    ['fengshan', 'fengshan', 'w-eastern/fengshan-token'],
    ['yufa', 'yufa', 'w-dream/yufa-token'],
    ['tianxia', 'tianxia', 'w-fengyun/tianxia-token'],
    ['temple', 'temple', 'w-lost/temple-token'],
  ]) {
    const s = simById.get(simId);
    const { weapon, armor, manual } = familyItems(fam);
    assert.equal(s.weapon, weapon[0], `${simId} 拿 ${weapon[1].name}`);
    assert.ok(s.wear.includes(armor[0]), `${simId} 穿 ${armor[1].name}`);
    if (manual) assert.equal(s.manual, manual[0], `${simId} 掉 ${manual[1].name}`);
    assert.ok(s.bonusDrops.some((d) => d.item === tokenId && d.chance === 0.15), `${simId} 掉信物 ${tokenId}`);
  }
  assert.ok(simById.get('huashan').bonusDrops.some((d) => d.item === 'w-jianghu/huashan-qi-token' && d.chance === 0.15), '華山 sim 掉華山氣宗玉牌');
  // 所有 sim 都有 2 名成員、武器技能與 cat 相符（無兵器者維持原樣）。
  for (const s of SIM_SECTS) {
    if (!s.weapon) continue;
    const wp = w.protos.get(s.weapon);
    assert.ok(wp?.weapon, `${s.id} 的兵器 ${s.weapon} 存在`);
    if (NEW_SIM_IDS.includes(s.id)) assert.equal(wp.weapon.skill, s.cat, `${s.id} 新 sim 兵器技能與 cat 一致`);
  }
});

test('installSectItems 可重複呼叫：物品與師父裝備不變、不覆蓋既有 canonical 裝備、validate 乾淨', () => {
  const before = makeWorld();
  const masterSnapshot = () => Object.fromEntries(masterIds().map((id) => {
    const p = before.protos.get(id);
    return [id, JSON.stringify({ weapon: p.weapon, wear: p.wear, carry: p.carry })];
  }));
  const gearBefore = masterSnapshot();
  const itemCountBefore = Object.keys(SECT_ITEMS).length;
  const protoCountBefore = before.protos.size;

  // 世界已在 index.js 安裝過一次；這裡再呼叫兩次。
  installSectItems(ZONES);
  installSectItems(ZONES);

  const after = makeWorld();
  assert.deepEqual(after.validate(), [], '重複安裝後 validate 仍乾淨');
  assert.equal(Object.keys(SECT_ITEMS).length, itemCountBefore, 'SECT_ITEMS 定義數不變');
  assert.equal(after.protos.size, protoCountBefore, '世界原型總數不變（沒有重複注入物品）');
  for (const [id, snap] of Object.entries(gearBefore)) {
    const p = after.protos.get(id);
    assert.equal(JSON.stringify({ weapon: p.weapon, wear: p.wear, carry: p.carry }), snap, `${id} 的裝備在重複安裝後不變`);
  }
  // 重複安裝後，新 NPC 的裝備仍只有一份、不重複。
  for (const spec of SECT_MASTERS.filter((s) => s.newNpc)) {
    const m = after.protos.get(masterNpcId(spec));
    assert.equal(new Set(m.wear).size, m.wear.length, `${m.id} 的 wear 不重複`);
    assert.equal(new Set(m.carry).size, m.carry.length, `${m.id} 的 carry 不重複`);
  }
  // 既有的 canonical 兵器沒被覆蓋（第二次安裝也一樣）。
  const afterFull = (id, ref) => after.resolveId(after.protos.get(id).zone, ref);
  assert.equal(afterFull('w-jianghu/renying', after.protos.get('w-jianghu/renying').weapon), 'w-jianghu/shenggu-shortsword');
  assert.equal(afterFull('w-pili/cang', after.protos.get('w-pili/cang').weapon), 'w-pili/baihong-sword');

  // 缺少區域或 NPC 時要給出明確錯誤（用獨立的空殼 zones，不動到真實內容）。
  assert.throws(() => installSectItems({}), /找不到區域/, '缺區域要報錯');
  assert.throws(() => installSectItems({ 'w-eastern': { items: {}, npcs: {} } }), /找不到區域 w-dream/, '缺 w-dream 區域要報錯');
  const shell = Object.fromEntries(Object.keys(ZONES).map((z) => [z, { items: {}, npcs: {} }]));
  assert.throws(() => installSectItems(shell), /找不到師父 NPC capital\/knight-senior/, '缺師父 NPC 要報錯');
  // 撞到既有同名物品時要報錯，不可覆蓋。
  const clash = Object.fromEntries(Object.keys(ZONES).map((z) => [z, { items: {}, npcs: {} }]));
  clash.capital.items['knight-oath-token'] = { name: '別的物品' };
  assert.throws(() => installSectItems(clash), /與 capital 既有物品衝突/, '撞名物品要報錯');
});

test('模擬玩家的秘笈／信物照表定機率掉（20%／15%），不吃一般怪物的五成加成', () => {
  const w = makeWorld();
  const sim = w.d.sim.all().find((s) => s.sim?.sect === 'shaolin');
  assert.ok(sim, '少林模擬玩家存在');
  const seen = [];
  const orig = w.rng.chance;
  w.rng.chance = (p) => { seen.push(p); return false; };
  try {
    w.d.combat.makeCorpse(sim);
  } finally {
    w.rng.chance = orig;
  }
  assert.ok(seen.includes(0.2), `秘笈機率應是 0.2：${seen.join(', ')}`);
  assert.ok(seen.includes(0.15), `信物機率應是 0.15：${seen.join(', ')}`);
  assert.ok(!seen.some((x) => Math.abs(x - 0.225) < 1e-9), '信物不應被加成成 0.225');
});

// 《凡人修仙傳・人界篇》修仙專屬系統（v96）。
// 只保存玩家進度與資料（靈根／掌天瓶／化身槽／靈獸／法寶／飛昇玉簡），
// 不直接修改戰鬥實體；所有效果以狀態與文字提示呈現，方便在單機與瀏覽器打包版共用。
import { fanrenRealmOf, fanrenStageOf } from '../fanren-realms.js';
import { AURAS, AURA_RULES, auraForZone } from '../content/aura.js';

export const FANREN_ZONE = 'w-fanren-human';
export const TAINAN_ROOM = `${FANREN_ZONE}/tainan-market`;
export const BOTTLE_CAP = 120;
export const BOTTLE_PERIOD = 240;
export const ASCEND_SECRET = 'fss-mud-fanren-ascend-v1';
export const ASCEND_FORMAT = 'fss-fanren-ascend-jade';
export const ASCEND_VERSION = 1;

// v98：金庸修真錄／苦境高武先天互通與飛昇白名單。
export const BIXIE_TARGETS = Object.freeze([
  'w-pili/qitiandi-true',
  'w-pili/qitiandi',
  'w-fanren-human/wuzi-tongxinmo',
  'w-fanren-human/tiansha-moshi',
]);
export const LEGACY_MARKS = Object.freeze([
  { id: 'w-xiuzhen/wudao-jindan', key: 'wudao-jindan', name: '武道金丹', title: '武道金丹', passive: '抗魔 +3%' },
  { id: 'w-xiuzhen/fodao-sheli', key: 'fodao-sheli', name: '佛道舍利', title: '佛道舍利', passive: '抗心魔 +3%' },
]);
export const AURA_TABLE = AURAS;

// 陣列同時可依 id / 名稱直接索引（ROOTS.wind、UNITS['tiansha-moshi']），也保留 find/map/for-of。
function indexById(list) {
  for (const item of list) {
    if (!item) continue;
    if (item.id) Object.defineProperty(list, item.id, { value: item, enumerable: false });
    if (item.name && item.name !== item.id) Object.defineProperty(list, item.name, { value: item, enumerable: false });
  }
  return Object.freeze(list);
}

// ---------- 靈根 ----------
export const ROOTS = indexById([
  { id: 'wei', name: '偽靈根', rate: 0.65, type: '五行', desc: '五行駁雜的偽靈根，吸納靈氣只有常人六成五；卻與五行靈物毫無排斥，修習元磁神光不會反噬。' },
  { id: 'zhen', name: '真靈根', rate: 1.1, type: '五行', desc: '五行俱全的真靈根，吸納靈氣約為常人一倍至一點二倍，踏實穩健，是修仙界最常見的中上資質。' },
  { id: 'tian', name: '天靈根', rate: 2.0, type: '天', desc: '萬中無一的單系天靈根，吸納靈氣二倍；同系功法威力 +30%，但受相剋屬性攻擊時會多受傷害。' },
  { id: 'wind', name: '風靈根', rate: 1.6, type: '風', desc: '風系異靈根，吸納靈氣一點六倍，遁速奇快，最適合催動風雷翅。' },
  { id: 'thunder', name: '雷靈根', rate: 1.7, type: '雷', desc: '雷系異靈根，吸納靈氣一點七倍；辟邪神雷破魔之力 +30%。' },
  { id: 'ice', name: '冰靈根', rate: 1.6, type: '冰', desc: '冰系異靈根，吸納靈氣一點六倍；擅長小極宮寒冰功法與乾藍冰焰控場。' },
  { id: 'dark', name: '暗靈根', rate: 1.6, type: '暗', desc: '暗系異靈根，吸納靈氣一點六倍；修習陰羅、天魔、梵聖等功法時可減少反噬。' },
]);

const ROOT_ALIASES = {
  wei: 'wei', 偽靈根: 'wei', 伪灵根: 'wei', 偽: 'wei', 伪: 'wei', 五行偽靈根: 'wei',
  zhen: 'zhen', 真靈根: 'zhen', 真: 'zhen', 五行真靈根: 'zhen',
  tian: 'tian', 天靈根: 'tian', 天: 'tian', 單系天靈根: 'tian', 单系天灵根: 'tian',
  wind: 'wind', 風靈根: 'wind', 风灵根: 'wind', 風: 'wind', 风: 'wind', 'wind root': 'wind',
  thunder: 'thunder', 雷靈根: 'thunder', 雷: 'thunder', 雷系靈根: 'thunder', 'thunder root': 'thunder',
  ice: 'ice', 冰靈根: 'ice', 冰: 'ice', 冰系靈根: 'ice', 'ice root': 'ice',
  dark: 'dark', 暗靈根: 'dark', 暗: 'dark', 暗系靈根: 'dark', 'dark root': 'dark',
};

// ---------- 掌天瓶／煉丹 ----------
export const BOTTLE_ITEMS = Object.freeze({
  herb: 'lingcao',
  liquid: 'bottle-liquid',
  hundred: 'lingcao-100',
  thousand: 'lingcao-1000',
});

export const RECIPES = indexById([
  { id: 'zhuji-dan', name: '築基丹', materials: [{ key: 'lingcao-100', count: 1 }, { key: 'bottle-liquid', count: 1 }], exp: 5000, desc: '百年靈草一株＋掌天瓶綠液一滴；煉成後服用可增修為，亦可作築基突破材料。' },
  { id: 'jiangchen-dan', name: '降塵丹', materials: [{ key: 'lingcao-1000', count: 1 }, { key: 'bottle-liquid', count: 1 }], exp: 15000, desc: '千年靈草一株＋掌天瓶綠液一滴；清心降塵、穩固心神，服用可增修為。' },
  { id: 'butian-dan', name: '補天丹', materials: [{ key: 'lingcao-1000', count: 2 }, { key: 'bottle-liquid', count: 2 }], exp: 60000, desc: '千年靈草兩株＋掌天瓶綠液兩滴；補益先天、修補道基，服用可大增修為。' },
]);

export const PILL_EXP = Object.freeze({
  'w-fanren-human/zhuji-dan': 5000,
  'w-fanren-human/jiangchen-dan': 15000,
  'w-fanren-human/butian-dan': 60000,
});

// ---------- 化身／傀儡 ----------
export const UNITS = indexById([
  { id: 'tiansha-moshi', name: '天煞魔屍', maxHp: 6000, tier: '第二元嬰', role: '天煞魔屍', desc: '以天煞魔屍核心煉成的第二元嬰化身，血厚力沉；五子同心魔之外可獨立出戰，佔一槽。' },
  { id: 'wuzi-tongxinmo', name: '五子同心魔', maxHp: 5200, tier: '元嬰', role: '五子同心魔', desc: '五子同心魔為單一獨立實體，只佔一槽，不可拆作兩隻或重複佔槽。' },
  { id: 'dayan-gukui', name: '大衍古傀', maxHp: 4200, tier: '元嬰', role: '大衍古傀', desc: '大衍神君遺留的古傀儡，防禦沉穩，適合前排牽制。' },
  { id: 'yinguang-kuilei', name: '銀罡傀儡', maxHp: 7000, tier: '元嬰後期', role: '銀罡傀儡', desc: '元嬰後期銀罡傀儡，以銀罡精鐵鑄成，血量高達七千。' },
]);

const UNIT_ALIASES = {
  'tiansha-moshi': 'tiansha-moshi', 天煞魔屍: 'tiansha-moshi', 天煞魔尸: 'tiansha-moshi', 天煞: 'tiansha-moshi',
  'wuzi-tongxinmo': 'wuzi-tongxinmo', 五子同心魔: 'wuzi-tongxinmo', 五子: 'wuzi-tongxinmo',
  'dayan-gukui': 'dayan-gukui', 大衍古傀: 'dayan-gukui', 大衍: 'dayan-gukui',
  'yinguang-kuilei': 'yinguang-kuilei', 銀罡傀儡: 'yinguang-kuilei', 银罡傀儡: 'yinguang-kuilei', 銀罡: 'yinguang-kuilei', 银罡: 'yinguang-kuilei',
};

// ---------- 靈獸 ----------
export const ACTIVE_PETS = indexById([
  { id: 'shijin-chongqun', name: '噬金蟲群', desc: '成群噬金蟲，專啃法器與護體罡氣；出戰時可擾亂敵手法寶。' },
  { id: 'tihun-shou', name: '啼魂獸', desc: '啼魂獸一啼，可震懾鬼物妖魂；出戰時為震懾型靈獸。' },
  { id: 'baolin-shou', name: '豹麟獸', desc: '豹麟獸速度奇快、爪牙鋒利，出戰時為追擊型靈獸。' },
]);

export const SEA_PETS = indexById([
  { id: 'yanghun-mu', name: '養魂木殘靈', desc: '養魂木殘靈寄於神識海，溫養神魂，神識 +8%。', bonus: { shenshi: 8 } },
  { id: 'qingzhu-jianling', name: '青竹劍靈雛形', desc: '青竹蜂雲劍的劍靈雛形，本命劍威力 +12%。', bonus: { natalSword: 12 } },
  { id: 'xin-ruyin', name: '辛如音陣道靈印', desc: '辛如音陣道靈印，識陣閃避 +8%。', bonus: { arrayDodge: 8 } },
  { id: 'quhun-yinji', name: '曲魂神識印記', desc: '曲魂神識印記，物抗 +10%。', bonus: { physicalResist: 10 } },
  { id: 'dayan-shennian', name: '大衍神君神念碎片', desc: '大衍神君神念碎片，神識 +25%；三槽傀儡攻防 +15%。', bonus: { shenshi: 25, puppet: 15 } },
  { id: 'xuangu-canhun', name: '玄骨殘魂', desc: '玄骨殘魂，鬼魔傷 +20%；受雷傷 +10%。', bonus: { ghostDamage: 20, thunderTaken: 10 } },
  { id: 'yinyue', name: '銀月（玲瓏妖妃分魂）', aliases: ['銀月', '银月', '玲瓏妖妃分魂', '玲珑妖妃分魂', 'yinyue'], desc: '銀月（玲瓏妖妃分魂）寄於神識海，法寶輪盤威力 +18%，並提供破弱點提示。', bonus: { fabao: 18, weakpointHint: 1 } },
]);

const ACTIVE_PET_ALIASES = {
  'shijin-chongqun': 'shijin-chongqun', 噬金蟲群: 'shijin-chongqun', 噬金虫群: 'shijin-chongqun',
  'tihun-shou': 'tihun-shou', 啼魂獸: 'tihun-shou', 啼魂兽: 'tihun-shou',
  'baolin-shou': 'baolin-shou', 豹麟獸: 'baolin-shou', 豹麟兽: 'baolin-shou',
};
const SEA_PET_ALIASES = {
  'yanghun-mu': 'yanghun-mu', 養魂木殘靈: 'yanghun-mu', 养魂木残灵: 'yanghun-mu', 養魂木: 'yanghun-mu', 养魂木: 'yanghun-mu',
  'qingzhu-jianling': 'qingzhu-jianling', 青竹劍靈雛形: 'qingzhu-jianling', 青竹剑灵雏形: 'qingzhu-jianling', 青竹劍靈: 'qingzhu-jianling',
  'xin-ruyin': 'xin-ruyin', 辛如音陣道靈印: 'xin-ruyin', 辛如音阵道灵印: 'xin-ruyin', 辛如音: 'xin-ruyin',
  'quhun-yinji': 'quhun-yinji', 曲魂神識印記: 'quhun-yinji', 曲魂神识印记: 'quhun-yinji', 曲魂: 'quhun-yinji',
  'dayan-shennian': 'dayan-shennian', 大衍神君神念碎片: 'dayan-shennian', 大衍神君: 'dayan-shennian', 神念碎片: 'dayan-shennian',
  'xuangu-canhun': 'xuangu-canhun', 玄骨殘魂: 'xuangu-canhun', 玄骨残魂: 'xuangu-canhun', 玄骨: 'xuangu-canhun',
  yinyue: 'yinyue', 銀月: 'yinyue', 银月: 'yinyue', 玲瓏妖妃分魂: 'yinyue', 玲珑妖妃分魂: 'yinyue', '銀月（玲瓏妖妃分魂）': 'yinyue', '银月（玲珑妖妃分魂）': 'yinyue',
};

const PASSIVE_KEYS = ['shenshi', 'natalSword', 'arrayDodge', 'physicalResist', 'puppet', 'ghostDamage', 'thunderTaken', 'fabao', 'weakpointHint'];
const PASSIVE_ALIASES = {
  shenshi: ['神識', '神识', 'spirit'],
  natalSword: ['本命劍', '本命剑', 'natal', 'sword'],
  arrayDodge: ['識陣閃避', '识阵闪避', 'formationDodge'],
  physicalResist: ['物抗', 'physicalResistance'],
  puppet: ['傀儡', 'puppetPower'],
  ghostDamage: ['鬼魔傷', '鬼魔伤', 'ghost'],
  thunderTaken: ['受雷傷', '受雷伤', 'thunderVulnerable'],
  fabao: ['法寶輪盤', '法宝轮盘', 'treasure'],
  weakpointHint: ['破弱點提示', '破弱点提示', 'weakpoint'],
};

// ---------- 法寶 ----------
export const NATAL = Object.freeze({ name: '青竹蜂雲劍', count: 72, temper: 0, unlocked: false });
export const WHEEL = indexById([
  { id: 'xutian-ding', name: '虛天鼎', item: 'xu-tian-ding', desc: '虛天鼎：可煉丹、困敵、鎮壓氣運；輪盤第一格。' },
  { id: 'fenglei-chi', name: '風雷翅', item: 'fenglei-chi', desc: '風雷翅：遁速奇快，風靈根催動更添威勢。' },
  { id: 'yuanci-shenshan', name: '元磁神山', item: 'yuanci-shenguang-jade', extraItems: ['wuxing-zhibao'], desc: '元磁神山：以元磁神光玉簡溫養，可鎮壓五行。' },
  { id: 'ganlan-bingyan', name: '乾藍冰焰', item: 'ganlan-bingyan', desc: '乾藍冰焰：至寒控場，冰靈根御使更佳。' },
  { id: 'shanhe-zhu', name: '山河珠', item: 'wuxing-zhibao', desc: '山河珠：五行至寶凝成的空間法寶。' },
  { id: 'pingtian-chi', name: '平天尺', item: 'pingtian-chi', desc: '平天尺：量天測地、鎮壓氣機的尺形法寶。' },
]);

const WHEEL_ALIASES = {
  'xutian-ding': 'xutian-ding', 'xu-tian-ding': 'xutian-ding', 虛天鼎: 'xutian-ding', 虚天鼎: 'xutian-ding', 虛天: 'xutian-ding', xutian: 'xutian-ding',
  'fenglei-chi': 'fenglei-chi', 風雷翅: 'fenglei-chi', 风雷翅: 'fenglei-chi',
  'yuanci-shenshan': 'yuanci-shenshan', 'yuanci-shenguang-jade': 'yuanci-shenshan', 元磁神山: 'yuanci-shenshan', 元磁: 'yuanci-shenshan',
  'ganlan-bingyan': 'ganlan-bingyan', 乾藍冰焰: 'ganlan-bingyan', 干蓝冰焰: 'ganlan-bingyan', 乾藍: 'ganlan-bingyan', 乾蓝冰焰: 'ganlan-bingyan',
  'shanhe-zhu': 'shanhe-zhu', 山河珠: 'shanhe-zhu', 山河: 'shanhe-zhu',
  'pingtian-chi': 'pingtian-chi', 平天尺: 'pingtian-chi', 平天: 'pingtian-chi',
};

// ---------- 飛昇白名單 ----------
export const SPIRIT_ITEM_KEYS = Object.freeze(['zhenling-gu-yu', 'jingxue-canpian', 'wuse-kongque-xue', 'wudao-jindan', 'fodao-sheli']);
export const LEGACY_PASSIVE = Object.freeze({ id: 'xiajie-wudao-zhenyi', name: '下界武道真意', effect: '初入靈界神識／體魄 +5%' });
const KEPT_TITLE_PRIORITY = ['一等鹿鼎公', '星宮客卿'];

// 若世界 agent 的物品尚未建立，僅在真的缺失時補上最小可用原型；
// 一旦 w-fanren-human 的正常資料存在，絕不覆蓋。
const FALLBACK_ITEMS = {
  lingcao: { name: '未催熟靈草', ids: ['lingcao', '靈草', '未催熟靈草'], unit: '株', type: 'misc', value: 60, weight: 1, desc: '一株尚未催熟的靈草，可用掌天瓶綠液催熟成百年或千年靈草。' },
  'lingcao-100': { name: '百年靈草', ids: ['lingcao-100', '百年靈草'], unit: '株', type: 'misc', value: 400, weight: 1, desc: '經掌天瓶綠液催熟百年的靈草，可煉築基丹。' },
  'lingcao-1000': { name: '千年靈草', ids: ['lingcao-1000', '千年靈草'], unit: '株', type: 'misc', value: 1800, weight: 1, desc: '經掌天瓶綠液催熟千年的靈草，可煉降塵丹、補天丹。' },
  'bottle-liquid': { name: '掌天瓶綠液', ids: ['bottle-liquid', '掌天瓶綠液', '綠液', '绿液'], unit: '滴', type: 'misc', value: 800, weight: 0, desc: '掌天瓶凝聚的綠色靈液，能催熟靈草，也是煉丹的靈引。' },
  'zhuji-dan': { name: '築基丹', ids: ['zhuji-dan', 'zhuji dan', '築基丹', '筑基丹'], unit: '顆', type: 'misc', value: 3200, weight: 1, pill: { effect: 'neili', amount: 400 }, desc: '修仙界常用的築基丹，可作築基突破材料，也可直接服用增進修為。' },
  'jiangchen-dan': { name: '降塵丹', ids: ['jiangchen-dan', 'jiangchen dan', '降塵丹', '降尘丹'], unit: '顆', type: 'misc', value: 9000, weight: 1, pill: { effect: 'neili', amount: 900 }, desc: '降塵丹清心降塵、穩固心神，服用可增修為。' },
  'butian-dan': { name: '補天丹', ids: ['butian-dan', 'butian dan', '補天丹', '补天丹'], unit: '顆', type: 'misc', value: 26000, weight: 1, pill: { effect: 'neili', amount: 1800 }, desc: '補天丹補益先天、修補道基，服用可大增修為。' },
  'xu-tian-ding': { name: '虛天鼎', ids: ['xu-tian-ding', '虛天鼎', '虚天鼎'], unit: '尊', type: 'misc', value: 260000, weight: 30, desc: '虛天真人遺留的通天靈寶，可煉丹、困敵、鎮壓氣運；亦是法寶輪盤的一員。' },
  'ganlan-bingyan': { name: '乾藍冰焰', ids: ['ganlan-bingyan', '乾藍冰焰', '干蓝冰焰', '乾藍冰焰'], unit: '簇', type: 'misc', value: 200000, weight: 1, desc: '虛天鼎中孕育的至寒冰焰，可作為法寶輪盤的控場靈焰。' },
  'fenglei-chi': { name: '風雷翅', ids: ['fenglei-chi', '風雷翅', '风雷翅'], unit: '對', type: 'misc', value: 220000, weight: 2, desc: '風雷翅展翅時風雷齊鳴，遁速奇快。' },
  'yuanci-shenguang-jade': { name: '元磁神光玉簡', ids: ['yuanci-shenguang-jade', '元磁神光玉簡', '元磁玉簡'], unit: '枚', type: 'misc', value: 240000, weight: 1, desc: '記載元磁神光修煉法門的玉簡，可溫養元磁神山。' },
  'wuxing-zhibao': { name: '五行至寶', ids: ['wuxing-zhibao', '五行至寶', '五行至宝'], unit: '份', type: 'misc', value: 210000, weight: 3, desc: '金木水火土五行靈物匯聚而成的至寶，是修成元磁神光、凝住星宮空間的關鍵。' },
  'zhenling-gu-yu': { name: '真靈古羽', ids: ['zhenling-gu-yu', '真靈古羽', '真灵古羽'], unit: '根', type: 'misc', value: 180000, weight: 1, desc: '真靈真羽；人界無法啟動完整《驚蟄十二變》，可待飛昇後解鎖。' },
  'jingxue-canpian': { name: '精血殘片', ids: ['jingxue-canpian', '精血殘片'], unit: '片', type: 'misc', value: 170000, weight: 1, desc: '古修士精血凝成的殘片；飛昇後可助《驚蟄十二變》。' },
  'wuse-kongque-xue': { name: '五色孔雀真血殘片', ids: ['wuse-kongque-xue', '五色孔雀真血殘片', '孔雀真血'], unit: '片', type: 'misc', value: 190000, weight: 1, desc: '五色孔雀真血殘片，五色靈光流轉；飛昇後可助《驚蟄十二變》。' },
  'feisheng-jade': { name: '飛昇玉簡', ids: ['feisheng-jade', '飛昇玉簡', '飛升玉簡'], unit: '枚', type: 'misc', value: 300000, weight: 1, desc: '小極宮空間裂隙中流出的無字玉簡，內含通往靈界的空間座標。' },
  'tiansha-moshi-core': { name: '天煞魔屍核心', ids: ['tiansha-moshi-core', '天煞魔屍核心'], unit: '枚', type: 'misc', value: 250000, weight: 2, desc: '天煞魔屍精氣凝聚的核心，可用來煉製第二元嬰化身。' },
  'bixie-shenlei-manual': { name: '辟邪神雷秘笈', ids: ['bixie-shenlei-manual', '辟邪神雷秘笈', '辟邪神雷'], unit: '冊', type: 'book', value: 120000, weight: 1, book: { skill: 'bixie-shenlei', max: 140 }, desc: '記載辟邪神雷的秘笈。' },
  'wuzi-tongxinmo-manual': { name: '五子同心魔秘笈', ids: ['wuzi-tongxinmo-manual', '五子同心魔秘笈'], unit: '冊', type: 'book', value: 140000, weight: 1, book: { skill: 'wuzi-tongxinmo', max: 140 }, desc: '記載五子同心魔煉製法的秘笈。' },
};

// ---------- 純 JS SHA-256／HMAC（不 import node:crypto，打包後可在瀏覽器執行） ----------
const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function utf8Bytes(str) {
  const s = String(str);
  const out = [];
  for (let i = 0; i < s.length; i++) {
    let c = s.charCodeAt(i);
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
      const c2 = s.charCodeAt(i + 1);
      if (c2 >= 0xdc00 && c2 <= 0xdfff) {
        const cp = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
        out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
        i++;
        continue;
      }
      out.push(0xef, 0xbf, 0xbd);
    } else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return Uint8Array.from(out);
}

const rotr = (x, n) => ((x >>> n) | (x << (32 - n))) >>> 0;

/** 純 JS SHA-256，回傳 Uint8Array。 */
export function sha256Bytes(bytes) {
  const data = bytes instanceof Uint8Array ? bytes : utf8Bytes(bytes);
  const bitLen = data.length * 8;
  const total = (((data.length + 9 + 63) >> 6) << 6);
  const padded = new Uint8Array(total);
  padded.set(data);
  padded[data.length] = 0x80;
  const dv = new DataView(padded.buffer);
  dv.setUint32(total - 8, Math.floor(bitLen / 0x100000000));
  dv.setUint32(total - 4, bitLen >>> 0);
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const w = new Uint32Array(64);
  for (let off = 0; off < total; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const a15 = w[i - 15], a2 = w[i - 2];
      const s0 = (rotr(a15, 7) ^ rotr(a15, 18) ^ (a15 >>> 3)) >>> 0;
      const s1 = (rotr(a2, 17) ^ rotr(a2, 19) ^ (a2 >>> 10)) >>> 0;
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (let i = 0; i < 64; i++) {
      const S1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
      const ch = ((e & f) ^ (~e & g)) >>> 0;
      const t1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
      const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  const out = new Uint8Array(32);
  const odv = new DataView(out.buffer);
  for (let i = 0; i < 8; i++) odv.setUint32(i * 4, H[i]);
  return out;
}

export function bytesToHex(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += bytes[i].toString(16).padStart(2, '0');
  return s;
}

export function hmacSha256Hex(secret, message) {
  const key = utf8Bytes(String(secret));
  const k = new Uint8Array(64);
  k.set(key.length > 64 ? sha256Bytes(key) : key);
  const msg = message instanceof Uint8Array ? message : utf8Bytes(message);
  const ipad = new Uint8Array(64);
  const opad = new Uint8Array(64);
  for (let i = 0; i < 64; i++) { ipad[i] = k[i] ^ 0x36; opad[i] = k[i] ^ 0x5c; }
  const inner = new Uint8Array(64 + msg.length);
  inner.set(ipad, 0); inner.set(msg, 64);
  const innerHash = sha256Bytes(inner);
  const outer = new Uint8Array(64 + 32);
  outer.set(opad, 0); outer.set(innerHash, 64);
  return bytesToHex(sha256Bytes(outer));
}

/** 穩定 JSON：物件鍵遞迴排序，供 HMAC canonical 使用。 */
export function canonicalJson(value) {
  if (value === null) return 'null';
  const t = typeof value;
  if (t === 'string' || t === 'number' || t === 'boolean') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map((v) => canonicalJson(v === undefined ? null : v)).join(',')}]`;
  if (t === 'object') {
    const keys = Object.keys(value).filter((k) => value[k] !== undefined).sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(',')}}`;
  }
  return 'null';
}

// ---------- 小工具 ----------
const clone = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
const shortKey = (id) => String(id || '').split('/').pop();
const normalize = (s) => String(s ?? '').trim().toLowerCase();
const asNumber = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);

function resolveRootEntry(choice) {
  if (choice == null || choice === '') return null;
  if (typeof choice === 'object') return ROOTS.find((r) => r.id === choice.id || r.name === choice.name) || null;
  const raw = String(choice).trim();
  if (raw === '') return null;
  const byId = ROOTS.find((r) => r.id === raw.toLowerCase() || r.name === raw);
  if (byId) return byId;
  const id = ROOT_ALIASES[raw] || ROOT_ALIASES[raw.toLowerCase()];
  return id ? ROOTS.find((r) => r.id === id) || null : null;
}

function resolveUnitEntry(choice) {
  if (choice == null || choice === '') return null;
  const raw = String(choice).trim();
  const id = UNIT_ALIASES[raw] || UNIT_ALIASES[raw.toLowerCase()];
  return id ? UNITS.find((u) => u.id === id) || null : null;
}

function resolveWheelEntry(choice) {
  if (choice == null || choice === '') return null;
  const raw = String(choice).trim();
  const id = WHEEL_ALIASES[raw] || WHEEL_ALIASES[raw.toLowerCase()];
  return id ? WHEEL.find((w) => w.id === id) || null : null;
}

function resolveActivePet(choice) {
  if (choice == null || choice === '') return null;
  const raw = String(choice).trim();
  const id = ACTIVE_PET_ALIASES[raw] || ACTIVE_PET_ALIASES[raw.toLowerCase()];
  return id ? ACTIVE_PETS.find((p) => p.id === id) || null : null;
}

function resolveSeaPet(choice) {
  if (choice == null || choice === '') return null;
  const raw = String(choice).trim();
  const id = SEA_PET_ALIASES[raw] || SEA_PET_ALIASES[raw.toLowerCase()];
  if (id) return SEA_PETS.find((p) => p.id === id) || null;
  return SEA_PETS.find((p) => (p.aliases || []).includes(raw)) || null;
}

function resolveRecipe(choice) {
  if (choice == null || choice === '') return null;
  const raw = String(choice).trim();
  const map = { zhuji: 'zhuji-dan', 'zhuji-dan': 'zhuji-dan', 築基丹: 'zhuji-dan', 筑基丹: 'zhuji-dan', 築基: 'zhuji-dan',
    jiangchen: 'jiangchen-dan', 'jiangchen-dan': 'jiangchen-dan', 降塵丹: 'jiangchen-dan', 降尘丹: 'jiangchen-dan', 降塵: 'jiangchen-dan',
    butian: 'butian-dan', 'butian-dan': 'butian-dan', 補天丹: 'butian-dan', 补天丹: 'butian-dan', 補天: 'butian-dan' };
  const id = map[raw] || map[raw.toLowerCase()];
  return id ? RECIPES.find((r) => r.id === id) || null : null;
}

function resolveAscendInput(p, rest) {
  const f = p.fanren || {};
  const raw = String(rest || '').trim();
  if (!raw || /^(last|上次|最後|最近)$/i.test(raw)) return f.lastJade || '';
  if (raw.startsWith('{')) {
    try { JSON.parse(raw); return raw; } catch { /* 可能被 512 字截斷，做前綴回退 */ }
    if (f.lastJade && raw.length >= 32 && f.lastJade.startsWith(raw)) return f.lastJade;
  }
  return raw;
}

const fanrenDaemon = {
  AURAS,
  AURA_RULES,
  BIXIE_TARGETS,
  LEGACY_MARKS,
  init(world) {
    this.world = world;
    // v98：書中仙動態問答。leveling agent 會在 story.onAsk 最前面呼叫 fanren.onAsk；
    // 這裡再做一層冪等保險，讓尚未接線的版本也能直接 ask 書中仙。
    const story = world.d?.story;
    if (story && typeof story.onAsk === 'function' && !story.__fanrenAskWrapped) {
      const orig = story.onAsk;
      story.onAsk = function (p, npc, topic) {
        try {
          if (world.d.fanren?.onAsk?.(p, npc, topic)) return true;
        } catch { /* 動態問答失敗時退回原 story */ }
        return orig.call(this, p, npc, topic);
      };
      story.__fanrenAskWrapped = true;
    }
    // 服用丹藥：在既有 eat/usePill 流程外補上修為效果；不改 cultivate.js 檔案。
    const cult = world.d?.cultivate;
    if (cult && !cult.__fanrenPillWrapped) {
      const orig = cult.usePill;
      cult.usePill = function (me, it) {
        const bonus = world.d.fanren?.pillExp?.(it) || 0;
        if (bonus > 0) {
          const effect = it.pill?.effect;
          if (effect === 'hp' || effect === 'jing' || effect === 'neili') {
            const before = it.env;
            const r = orig.call(this, me, it);
            if (it.env !== before) {
              me.exp = (Number(me.exp) || 0) + bonus;
              me.tell?.(`${it.name || '丹藥'}藥力化開，修為 +${bonus}。\n`);
              try { world.d.leveling?.onPill?.(me, it.protoId || it.name); } catch { /* 選配 */ }
            }
            return r;
          }
          if (typeof it.moveTo === 'function') it.moveTo(null);
          me.exp = (Number(me.exp) || 0) + bonus;
          const pname = it?.name || '丹藥';
          me.tell?.(`你服下${pname}，一股溫潤藥力沿經脈化開；修為 +${bonus}。\n`);
          try { world.d.leveling?.onPill?.(me, it.protoId || it.name); } catch { /* 選配 */ }
          world.d.login?.sendVitals?.(me);
          return;
        }
        const beforeEnv = it.env;
        const r = orig.call(this, me, it);
        if (it.env !== beforeEnv) {
          try { world.d.leveling?.onPill?.(me, it.protoId || it.name); } catch { /* 選配 */ }
        }
        return r;
      };
      cult.__fanrenPillWrapped = true;
    }
    // world.load 之後若世界 agent 的丹藥沒有 pill 欄位，補一個最小可服用效果。
    const origLoad = typeof world.load === 'function' ? world.load.bind(world) : null;
    if (origLoad && !world.__fanrenLoadWrapped) {
      world.load = (content) => {
        const out = origLoad(content);
        try { this.installPills(); } catch { /* 忽略，ensure 時會重試 */ }
        return out;
      };
      world.__fanrenLoadWrapped = true;
    }
  },

  world: null,

  ensure(p) {
    if (!p || typeof p !== 'object') return null;
    if (p.isPlayer === false) return null;
    this.installPills();
    if (!p.fanren || typeof p.fanren !== 'object' || Array.isArray(p.fanren)) p.fanren = {};
    const f = p.fanren;
    f.level = Math.max(0, Math.round(asNumber(f.level, 0)));
    if (!f.root) {
      const legacy = f.linggen || f.rootId || null;
      if (legacy) {
        const rr = resolveRootEntry(legacy);
        if (rr) f.root = { ...rr };
      }
    } else if (typeof f.root === 'string') {
      const rr = resolveRootEntry(f.root);
      if (rr) f.root = { ...rr };
    }
    if (f.root && typeof f.root === 'object') {
      const rr = resolveRootEntry(f.root);
      if (rr) {
        const prevPurity = Number.isFinite(Number(f.root.purity)) ? Number(f.root.purity) : 100;
        f.root = { id: rr.id, name: rr.name, rate: rr.rate, type: rr.type, desc: rr.desc, purity: Math.max(100, Math.min(200, Math.round(prevPurity))) };
        f.rootId = rr.id;
        f.linggen = f.root;
      }
    }
    if (!resolveRootEntry(f.root)) f.root = null;
    if (!f.root) f.linggen = null;
    f.rootId = f.rootId || f.root?.id || null;
    if (!f.bottle || typeof f.bottle !== 'object') f.bottle = { liquid: 0, lastPulse: 0 };
    f.bottle.liquid = Math.max(0, Math.min(BOTTLE_CAP, Math.floor(asNumber(f.bottle.liquid, 0))));
    f.bottle.lastPulse = Math.max(0, Math.floor(asNumber(f.bottle.lastPulse, 0)));
    if (!Array.isArray(f.slots)) f.slots = [null, null, null];
    while (f.slots.length < 3) f.slots.push(null);
    f.slots = f.slots.slice(0, 3).map((s) => {
      if (!s || typeof s !== 'object') return null;
      const u = resolveUnitEntry(s.unit || s.id || s.name);
      if (!u) return null;
      const maxHp = Math.max(1, Math.floor(asNumber(s.maxHp, u.maxHp)));
      const hp = Math.max(0, Math.min(maxHp, Math.floor(asNumber(s.hp, maxHp))));
      return { unit: u.id, id: u.id, name: u.name, hp, maxHp };
    });
    f.avatarMode = f.avatarMode === '替劫' ? '替劫' : '攻伐';
    if (!f.pets || typeof f.pets !== 'object') f.pets = { active: null, sea: [] };
    const active = resolveActivePet(f.pets.active);
    f.pets.active = active ? active.name : null;
    const sea = Array.isArray(f.pets.sea) ? f.pets.sea : [];
    f.pets.sea = [...new Set(sea.map((x) => resolveSeaPet(x)?.name).filter(Boolean))].slice(0, 2);
    if (!f.fabao || typeof f.fabao !== 'object') f.fabao = { natal: { ...NATAL }, wheel: [], auto: false };
    const fab = f.fabao;
    if (!fab.natal || typeof fab.natal !== 'object') fab.natal = { ...NATAL };
    fab.natal.name = fab.natal.name || NATAL.name;
    fab.natal.count = Math.max(1, Math.floor(asNumber(fab.natal.count, NATAL.count)));
    fab.natal.temper = Math.max(0, Math.min(5, Math.floor(asNumber(fab.natal.temper, 0))));
    fab.natal.unlocked = !!fab.natal.unlocked || fab.natal.temper > 0;
    fab.natal.dageng = fab.natal.temper >= 3;
    fab.natal.bixie = fab.natal.temper >= 5;
    if (!Array.isArray(fab.wheel)) fab.wheel = [];
    fab.wheel = [...new Set(fab.wheel.map((x) => resolveWheelEntry(x)?.name).filter(Boolean))].slice(0, 6);
    if (!Array.isArray(fab.owned)) fab.owned = [];
    fab.owned = [...new Set(fab.owned.map((x) => resolveWheelEntry(x)?.id).filter(Boolean))];
    fab.auto = !!fab.auto;
    if (!Array.isArray(fab.autoOrder)) fab.autoOrder = [];
    fab.autoOrder = fab.autoOrder
      .map((x) => (typeof x === 'number' || /^\d+$/.test(String(x)) ? Number(x) : String(x)))
      .filter((x) => (typeof x === 'number' ? Number.isInteger(x) && x >= 0 && x < 6 : !!x));
    return f;
  },

  installPills() {
    const w = this.world;
    if (!w?.protos) return;
    for (const key of ['zhuji-dan', 'jiangchen-dan', 'butian-dan']) {
      const proto = w.protos.get(`${FANREN_ZONE}/${key}`);
      if (proto && !proto.pill) proto.pill = { effect: 'neili', amount: key === 'butian-dan' ? 1800 : key === 'jiangchen-dan' ? 900 : 400 };
    }
  },

  // ---------- v98：全本傳三級 aura／丹武中轉／書中仙 ----------
  auraOf(p) {
    const room = p?.room?.();
    const zone = room?.zone || (room?.id ? String(room.id).split('/')[0] : '');
    const z = zone ? this.world?.zones?.get?.(zone) : null;
    // 未列於 installAuras 的星團小區（village/common 等）沿用純武俠 fallback，
    // 與規格「auraOf fallback mortal_wuxia」一致；已安裝的 capital 等仍有 xiuzhen_hybrid。
    return z?.aura || 'mortal_wuxia';
  },

  auraRules(p) {
    const id = this.auraOf(p);
    return AURA_RULES[id] || AURA_RULES.mortal_wuxia;
  },

  canUseSystems(p) {
    return this.auraRules(p).systems !== false;
  },

  systemGuard(p) {
    if (this.canUseSystems(p)) return null;
    const room = p?.room?.();
    const zone = room?.zone || '';
    const zoneName = this.world?.zones?.get?.(zone)?.name || zone || '純武俠諸界';
    return `此界（${zoneName}）天地元氣稀薄，無法驅動法寶輪盤與高階傀儡；請前往「金庸修真錄」「苦境武林」或「凡人人界」施展（輸入 guide aura 查看各界權限）。（此界靈氣稀薄；純武俠諸界關閉修仙系統。）\n`;
  },

  // 武道真元抗性：玩家既有內功總修為 × 15%（取整）；w-xiuzhen/w-pili 的丹武中轉、
  // 高武先天由 leveling agent 的 combat 讀取 hybridDamageReduction 做減傷。
  martialResistance(p) {
    const defs = this.world?.d?.skills?.defs || this.world?.content?.skills || {};
    let sum = 0;
    for (const [id, raw] of Object.entries(p?.skills || {})) {
      const v = Number(raw) || 0;
      if (v <= 0) continue;
      const def = defs[id];
      if (!def) continue;
      if (id === 'force' || def.type === 'force' || (Array.isArray(def.cats) && def.cats.includes('force'))) sum += v;
    }
    return Math.round(sum * 0.15);
  },

  hybridDamageReduction(p) {
    return Math.min(0.35, this.martialResistance(p) / 1000);
  },

  // 苦境高武先天：辟邪神雷／大庚劍陣對魔染目標 +40%。
  isBixieTarget(t) {
    if (!t) return false;
    const id = typeof t === 'string' ? t : (t.protoId || t.id || '');
    if (BIXIE_TARGETS.includes(id)) return true;
    const flags = t.flags instanceof Set ? [...t.flags] : (Array.isArray(t.flags) ? t.flags : (t.proto?.flags || []));
    if (flags.some((f) => ['demon', 'yidu', 'moyu', 'mohua', 'mo'].includes(f))) return true;
    const text = `${t.name || t.proto?.name || ''} ${t.title || t.proto?.title || ''}`;
    return /異度魔界|棄天帝|異度魔|魔染/.test(text);
  },

  bixieMultiplier(a, t) {
    if (!this.isBixieTarget(t)) return 1;
    const has = (a?.skills?.['bixie-shenlei'] || 0) > 0 || (a?.skills?.['dageng-jianzhen'] || 0) > 0;
    return has ? 1.4 : 1;
  },

  bixieBonus(a, t) {
    return this.bixieMultiplier(a, t) > 1 ? 0.4 : 0;
  },

  // 靈根純度：初始 100；蓬萊書中仙啟靈 +10%（110）；洗脈再 +5%～+8%。
  purityOf(p) {
    const f = this.ensure(p);
    const v = Number(f?.root?.purity);
    return Number.isFinite(v) ? Math.round(v) : 100;
  },

  // 書中仙動態問答（story.onAsk 最前面呼叫；回傳 true 表示已處理）。
  onAsk(p, npc, topic) {
    if (!p || !npc) return false;
    const pid = typeof npc === 'string' ? npc : (npc.protoId || npc.id || '');
    const name = typeof npc === 'string' ? '' : (npc.name || '');
    const title = typeof npc === 'string' ? '' : (npc.title || '');
    const isBook = pid === 'w-xiuzhen/book-immortal' || pid.endsWith('/book-immortal') || name === '書中仙' || /詩仙/.test(title);
    if (!isBook) return false;
    const t = String(topic || '');
    const f = this.ensure(p);
    if (!f) return false;
    const reply = (text) => { p.tell?.(text); return true; };

    // 蓬萊洗脈：需已有靈根。
    if (/洗脈|蓬萊洗脈/.test(t)) {
      const root = this.rootOf(p);
      if (!root) {
        return reply('書中仙輕搖羽扇：「你尚未覺醒靈根，談何洗脈？先問我『靈根』，於醉仙亭以蓬萊仙氣啟靈，再來洗脈吧。」\n');
      }
      const gain = 5 + (Math.max(0, Math.floor(Number(this.world?.pulses) || 0)) % 4);
      const curPurity = this.purityOf(p);
      f.root.purity = curPurity + gain;
      f.rootId = f.root.id;
      f.linggen = f.root;
      f.washPulse = { gain, at: this.world?.pulses || 0, clue: '雷鳴大陸・洗靈池' };
      f.leimingClue = true;
      return reply(`書中仙引你至醉仙亭後泉，以「蓬萊洗脈」為你滌盪經脈：靈根純度 +${gain}%，如今純度 ${this.purityOf(p)}%。\n  他遙指東南：「他日若得機緣，可往雷鳴大陸・洗靈池再洗靈根。」\n`);
    }

    // 靈根／啟靈／蓬萊仙氣。
    if (/靈根|啟靈|蓬萊仙氣/.test(t)) {
      const existing = this.rootOf(p);
      if (!existing) {
        const choice = f.bookRootChoice || undefined;
        const out = this.testRoot(p, choice, { force: true, purity: 110 });
        if (!this.rootOf(p)) {
          // 指定 root 無效時退回隨機，不讓書中仙試煉中斷。
          this.testRoot(p, undefined, { force: true, purity: 110 });
        }
        f.bookTrial = { mode: 'root', correct: 3, total: 3, completedAt: this.world?.pulses || 0 };
        f.reroll = 1;
        if (f.root) f.root.purity = 110;
        return reply(`書中仙在醉仙亭以三闋詩詞相試——你對答如流，詩詞全對，引得滿亭仙氣匯聚！\n  「蓬萊仙氣啟靈」：${out.trim()}\n  靈根純度 +10%（純度 110%），並獲一次免費重選異靈根之機（reroll 1）。\n`);
      }
      if (Number(f.reroll) > 0) {
        const choice = f.bookRootChoice || undefined;
        f.root = null; f.rootId = null; f.linggen = null;
        const out = this.testRoot(p, choice, { force: true, purity: 110 });
        if (!this.rootOf(p)) this.testRoot(p, undefined, { force: true, purity: 110 });
        f.reroll = 0;
        f.bookTrial = { mode: 'reroll', correct: 3, total: 3, completedAt: this.world?.pulses || 0 };
        if (f.root) f.root.purity = 110;
        return reply(`書中仙笑道：「詩詞全對，既有此緣，便為你免費重選異靈根。」\n  「免費重選異靈根」：${out.trim()}\n  純度維持 110%。\n`);
      }
      return reply(`你已覺醒【${existing.name}】（純度 ${this.purityOf(p)}%），無需再啟靈；若想再提純，可 ask 書中仙 about 洗脈（蓬萊洗脈）。\n`);
    }

    // 詩詞／詩仙／醉仙亭：只回試煉說明與當前靈根／洗脈提示，不搶其他書中仙既有 ask。
    if (/詩詞|詩仙|醉仙亭/.test(t)) {
      const root = this.rootOf(p);
      return reply(`書中仙指著醉仙亭石桌：「此亭以詩詞試靈根，三問全對者，可得蓬萊仙氣啟靈；靈根純度 +10%，並得一次免費重選。」\n  ${root ? `你目前靈根【${root.name}】，純度 ${this.purityOf(p)}%。` : '你尚未測靈根，可 ask 書中仙 about 靈根。'}\n  若欲提純，可 ask 書中仙 about 洗脈；洗脈引導：雷鳴大陸・洗靈池。\n`);
    }

    return false;
  },

  // ---------- 等級／境界 ----------
  levelOf(p) {
    if (!p) return 0;
    const S = this.world?.d?.skills;
    let sp = 0;
    try { sp = Number(S?.power?.(p)) || 0; } catch { sp = 0; }
    return Math.max(
      Number(p.level) || 0,
      Number(p.fanren?.level) || 0,
      sp,
      Math.floor(Math.cbrt(Math.max(0, Number(p.exp) || 0) * 10 + 1000)),
    );
  },

  realmOfLevel(level) {
    return fanrenRealmOf(level);
  },

  setLevel(p, n) {
    const f = this.ensure(p);
    if (!f) return 0;
    f.level = Math.max(0, Math.round(asNumber(n, 0)));
    return f.level;
  },

  stageOf(p) {
    return fanrenStageOf(this.levelOf(p));
  },

  // 人界靈氣稀薄，不足以支撐《驚蟄十二變》完整變身；真靈古羽／精血殘片留在背包，飛昇後解鎖。
  canJingzheTransform(p) {
    return this.auraOf(p) === 'spirit_rich';
  },

  // ---------- 物品小工具 ----------
  itemShortKeys(p) {
    return new Set((p?.inv || []).map((it) => shortKey(it.protoId)).filter(Boolean));
  },

  findItemInInv(p, key) {
    const short = shortKey(key);
    const full = key.includes('/') ? key : `${FANREN_ZONE}/${key}`;
    return (p?.inv || []).find((it) => it.protoId === full || it.protoId === key || shortKey(it.protoId) === short) || null;
  },

  countItem(p, key) {
    const short = shortKey(key);
    const full = key.includes('/') ? key : `${FANREN_ZONE}/${key}`;
    return (p?.inv || []).filter((it) => it.protoId === full || it.protoId === key || shortKey(it.protoId) === short).length;
  },

  // 煉丹材料：掌天瓶綠液計入 f.bottle.liquid（不是背包物品），其餘計背包。
  materialCount(p, key) {
    const short = shortKey(key);
    if (short === 'bottle-liquid') return (this.ensure(p)?.bottle?.liquid || 0) + this.countItem(p, key);
    return this.countItem(p, key);
  },

  consumeMaterial(p, key, count = 1) {
    const short = shortKey(key);
    if (short === 'bottle-liquid') {
      const f = this.ensure(p);
      const fromPool = Math.min(Math.max(0, Math.floor(asNumber(count, 1))), f.bottle.liquid || 0);
      f.bottle.liquid -= fromPool;
      const rest = Math.max(0, count - fromPool);
      if (rest > 0) this.consumeItem(p, key, rest);
      return fromPool;
    }
    return this.consumeItem(p, key, count);
  },

  fallbackProto(fullId) {
    const key = shortKey(fullId);
    const def = FALLBACK_ITEMS[key] || { name: key, ids: [key], unit: '件', type: 'misc', value: 1, weight: 1, desc: '' };
    return { ...clone(def), id: fullId, kind: 'item', zone: FANREN_ZONE };
  },

  grantItem(p, key, count = 1) {
    const w = this.world;
    if (!w || !p) return [];
    let full = key.includes('/') ? key : `${FANREN_ZONE}/${key}`;
    if (!w.protos.has(full)) {
      const proto = this.fallbackProto(full);
      w.protos.set(full, proto);
    }
    const out = [];
    for (let i = 0; i < Math.max(1, Math.floor(asNumber(count, 1))); i++) {
      const it = w.clone(full);
      it.moveTo(p);
      out.push(it);
    }
    return out;
  },

  consumeItem(p, key, count = 1) {
    let n = 0;
    const total = Math.max(0, Math.floor(asNumber(count, 1)));
    for (let i = 0; i < total; i++) {
      const it = this.findItemInInv(p, key);
      if (!it) break;
      it.moveTo(null);
      n++;
    }
    return n;
  },

  pillExp(it) {
    if (!it) return 0;
    return PILL_EXP[it.protoId] || PILL_EXP[`${FANREN_ZONE}/${shortKey(it.protoId)}`] || 0;
  },

  // ---------- 靈根 ----------
  rootOf(p) {
    const f = this.ensure(p);
    if (!f) return null;
    const r = resolveRootEntry(f.root || f.rootId);
    if (!r) return null;
    return { id: r.id, name: r.name, rate: r.rate, type: r.type, desc: r.desc, purity: Number.isFinite(Number(f.root?.purity)) ? Number(f.root.purity) : 100 };
  },

  rootText(p) {
    const r = this.rootOf(p);
    if (!r) return '【靈根】尚未測靈根。請前往太南小會坊市・測靈根壇（w-fanren-human/tainan-market），使用 {HIY}linggen test{NC}（可選：wei／zhen／tian／wind／thunder／ice／dark）或直接 linggen test 隨機測出；亦可於蓬萊仙島・醉仙亭 ask 書中仙 about 靈根，以蓬萊仙氣啟靈。\n';
    return [
      `【靈根】${r.name}（${r.type}系）｜吸納靈氣 ${r.rate} 倍（${r.rate}x）｜純度 ${this.purityOf(p)}%`,
      `  ${r.desc}`,
      '  靈根已定，不可覆蓋；欲重測須另尋機緣。',
    ].join('\n') + '\n';
  },

  /**
   * 測靈根。choice 可傳 id/name（wind／風靈根）；不傳則隨機。
   * opts.force（或第三參數 true）可略過 tainan-market 地點限制（供測試／模擬）。
   * 回傳文字含根名與倍率；已擁有靈根時不覆蓋。
   */
  testRoot(p, choice, opts = {}) {
    const f = this.ensure(p);
    if (!f) return '沒有可測靈根的對象。\n';
    const existing = this.rootOf(p);
    if (existing) {
      return `你已測得【${existing.name}】（${existing.rate} 倍）；靈根已定，不可覆蓋或重測。\n`;
    }
    const force = opts === true || opts?.force === true || opts?.anywhere === true;
    const roomId = p.room?.()?.id || '';
    const testAura = this.auraOf(p);
    const auraAllows = testAura === 'xiuzhen_hybrid' || testAura === 'pili_high_martial';
    if (!force && roomId !== TAINAN_ROOM && !roomId.endsWith('/tainan-market') && !auraAllows) {
      return `測靈根需前往太南小會坊市・測靈根壇（${TAINAN_ROOM}）；此地感受不到測靈石。\n`;
    }
    let entry = null;
    if (choice != null && choice !== '') {
      entry = resolveRootEntry(choice);
      if (!entry) {
        return `沒有「${choice}」這種靈根。可選：${ROOTS.map((r) => `${r.id}/${r.name}`).join('、')}。\n`;
      }
    } else {
      entry = this.world?.rng?.pick ? this.world.rng.pick(ROOTS) : ROOTS[Math.floor(Math.random() * ROOTS.length)];
    }
    const purity = Math.max(100, Math.min(200, Math.round(Number(opts?.purity) || 100)));
    f.root = { id: entry.id, name: entry.name, rate: entry.rate, type: entry.type, desc: entry.desc, purity };
    f.rootId = entry.id;
    f.linggen = f.root;
    return `你在測靈根壇將手掌按上測靈石，石中五色光華流轉——測得【${entry.name}】（${entry.type}系），吸納靈氣 ${entry.rate} 倍（${entry.rate}x）！\n  ${entry.desc}\n`;
  },

  rootsText() {
    return '【靈根品類】\n' + ROOTS.map((r) => `  ${r.id.padEnd(7)} ${r.name}：${r.rate} 倍｜${r.type}系｜${r.desc}`).join('\n') + '\n';
  },

  // daemon 端 linggen 入口（與 linggen 指令同義，方便直接呼叫／測試）。
  linggen(p, arg, extra) {
    { const __guard = this.systemGuard(p); if (__guard) return __guard; }
    if (extra !== undefined && arg !== undefined) arg = `${arg} ${extra}`;
    const raw = String(arg || '').trim();
    if (!raw || /^(show|status|查看|狀態|状态)$/i.test(raw)) return this.rootText(p);
    if (/^(list|列表|全部|品類|品类|roots)$/i.test(raw)) return this.rootsText();
    const m = raw.match(/^(?:test|測|测|測試|测试)(?:\s+|$)(.*)$/i);
    if (m) return this.testRoot(p, m[1]?.trim() || undefined);
    return this.testRoot(p, raw);
  },

  // ---------- 掌天瓶 ----------
  syncBottle(p) {
    const f = this.ensure(p);
    if (!f) return 0;
    const b = f.bottle;
    const now = Math.max(0, Math.floor(asNumber(this.world?.pulses, 0)));
    if (!Number.isFinite(b.lastPulse) || b.lastPulse < 0) b.lastPulse = now;
    if (now < b.lastPulse) b.lastPulse = now;
    if (b.liquid > BOTTLE_CAP) b.liquid = BOTTLE_CAP;
    const gained = Math.floor((now - b.lastPulse) / BOTTLE_PERIOD);
    if (gained <= 0) return 0;
    const room = BOTTLE_CAP - b.liquid;
    const add = Math.min(gained, Math.max(0, room));
    if (add > 0) b.liquid += add;
    // 已滿瓶時把 lastPulse 推進到現在，避免溢出後一次補回；
    // 未滿瓶時只推進已兌現的週期，保留餘數。
    if (add < gained || b.liquid >= BOTTLE_CAP) b.lastPulse = now;
    else b.lastPulse += gained * BOTTLE_PERIOD;
    return add;
  },

  bottleText(p) {
    { const __guard = this.systemGuard(p); if (__guard) return __guard; }
    const f = this.ensure(p);
    const gained = this.syncBottle(p);
    const b = f.bottle;
    const now = Math.max(0, Math.floor(asNumber(this.world?.pulses, 0)));
    const rem = Math.max(0, BOTTLE_PERIOD - ((now - b.lastPulse) % BOTTLE_PERIOD || 0));
    const mins = Math.ceil(rem / 240);
    const lines = [
      `【掌天瓶】綠液 ${b.liquid}/${BOTTLE_CAP} 滴（每 ${BOTTLE_PERIOD} pulse 約 1 分鐘凝 1 滴；下一滴約 ${mins} 分鐘後）`,
      `  背包靈草：未催熟 ${this.countItem(p, 'lingcao')} 株｜百年 ${this.countItem(p, 'lingcao-100')} 株｜千年 ${this.countItem(p, 'lingcao-1000')} 株`,
      '  用法：bottle drip 100（默認，消耗 1 滴綠液＋1 株未催熟靈草→百年靈草）；bottle drip 1000（→千年靈草）；再用 alchemy 煉丹。',
    ];
    if (gained > 0) lines.push(`  瓶口自行凝出 ${gained} 滴新綠液。`);
    return lines.join('\n') + '\n';
  },

  bottleDrip(p, years) {
    { const __guard = this.systemGuard(p); if (__guard) return __guard; }
    const f = this.ensure(p);
    this.syncBottle(p);
    const yraw = String(years ?? '').trim();
    let y = Number(yraw);
    if (!Number.isFinite(y) || (y !== 100 && y !== 1000)) {
      if (/千|1000/.test(yraw)) y = 1000;
      else if (/百|100|靈草|灵草|lingcao/i.test(yraw) || !yraw) y = 100;
      else return '只能催熟 100 年或 1000 年：bottle drip 100／bottle drip 1000（或 bottle drip 靈草／bottle drip 千年）。\n';
    }
    if (f.bottle.liquid < 1) return `掌天瓶綠液不足（目前 ${f.bottle.liquid} 滴）；請等待掌天瓶凝液（每 240 pulse 約 1 滴）後再試。\n`;
    const herb = this.findItemInInv(p, 'lingcao');
    if (!herb) return '背包中沒有未催熟靈草（lingcao），無法催熟；請先取得靈草。\n';
    f.bottle.liquid -= 1;
    herb.moveTo(null);
    const outKey = y === 1000 ? 'lingcao-1000' : 'lingcao-100';
    const out = this.grantItem(p, outKey, 1);
    const name = out[0]?.name || (y === 1000 ? '千年靈草' : '百年靈草');
    return `你將一滴掌天瓶綠液滴在未催熟靈草上，靈草以肉眼可見的速度舒展、拔高，轉眼化為${name}（${y} 年）！\n`;
  },

  // daemon 端 bottle 入口（與 bottle 指令同義）。
  bottle(p, arg, extra) {
    if (extra !== undefined && arg !== undefined) arg = `${arg} ${extra}`;
    const raw = String(arg || '').trim();
    if (!raw || /^(status|狀態|状态|show|查看|瓶)$/i.test(raw)) return this.bottleText(p);
    if (/^(collect|凝液|凝聚|sync|補充)$/i.test(raw)) {
      const n = this.syncBottle(p);
      return n > 0 ? `掌天瓶凝聚了 ${n} 滴新綠液。\n${this.bottleText(p)}` : this.bottleText(p);
    }
    const m = raw.match(/^(?:drip|催熟|滴)(?:\s+(.*))?$/i) || raw.match(/^(\d+)$/);
    if (m) return this.bottleDrip(p, (m[1] || '').trim() || 100);
    return '用法：bottle（查看）｜bottle drip 100（百年靈草）｜bottle drip 1000（千年靈草）｜bottle drip 靈草（自動催熟百年）｜bottle drip 千年。\n';
  },

  // ---------- 煉丹／服丹 ----------
  recipeText(p) {
    const f = this.ensure(p);
    this.syncBottle(p);
    const lines = [
      '【煉丹】丹方（alchemy <丹名> 煉製；alchemy use <丹名> 服用）：',
      `  掌天瓶綠液：${f.bottle.liquid} 滴｜未催熟靈草：${this.countItem(p, 'lingcao')}｜百年靈草：${this.countItem(p, 'lingcao-100')}｜千年靈草：${this.countItem(p, 'lingcao-1000')}`,
    ];
    for (const r of RECIPES) {
      const mats = r.materials.map((m) => `${this.itemName(m.key)}×${m.count}（持有 ${this.materialCount(p, m.key)}）`).join(' ＋ ');
      lines.push(`  ${r.id}（${r.name}）：${mats}；服用約可增修為 ${r.exp}。`);
    }
    lines.push('  目前持有丹藥：' + (Object.keys(PILL_EXP).map((id) => `${shortKey(id)}×${this.countItem(p, shortKey(id))}`).join('、') || '無'));
    return lines.join('\n') + '\n';
  },

  itemName(key) {
    const short = shortKey(key);
    const proto = this.world?.protos?.get(`${FANREN_ZONE}/${short}`) || this.world?.protos?.get(key);
    if (proto?.name) return proto.name;
    return FALLBACK_ITEMS[short]?.name || short;
  },

  consumePill(p, arg) {
    const r = resolveRecipe(arg);
    if (!r) return `沒有這種丹藥：${arg || '（未指定）'}。可選：${RECIPES.map((x) => `${x.id}/${x.name}`).join('、')}。\n`;
    const it = this.findItemInInv(p, r.id);
    if (!it) return `背包中沒有${r.name}（${r.id}）；可先 alchemy ${r.id} 煉製。\n`;
    it.moveTo(null);
    const bonus = PILL_EXP[`${FANREN_ZONE}/${r.id}`] || r.exp || 0;
    p.exp = (Number(p.exp) || 0) + bonus;
    try { this.world?.d?.leveling?.onPill?.(p, r.id); } catch { /* 境界百分比推進為選配 */ }
    return `你服下${r.name}，藥力化開、經脈溫潤——修為 +${bonus}。\n`;
  },

  alchemy(p, arg) {
    { const __guard = this.systemGuard(p); if (__guard) return __guard; }
    const f = this.ensure(p);
    this.syncBottle(p);
    let raw = String(arg || '').trim();
    if (!raw || /^(list|列表|recipes|丹方|help|說明)$/i.test(raw)) return this.recipeText(p);
    if (/^(use|服用|eat|服|服下)(?:\s+|$)/i.test(raw)) {
      return this.consumePill(p, raw.replace(/^(use|服用|eat|服下|服)\s*/i, '').trim());
    }
    raw = raw.replace(/^(煉製|炼製|煉丹|炼丹|煉|炼|製作|制作|alchemy)\s*/i, '').trim();
    const parts = raw.split(/\s+/);
    const name = parts[0];
    const count = Math.max(1, Math.min(99, Math.floor(asNumber(parts[1], 1))));
    const r = resolveRecipe(name);
    if (!r) return `沒有「${name}」的丹方。可用：${RECIPES.map((x) => `${x.id}/${x.name}`).join('、')}；或輸入 alchemy 查看丹方與材料。\n`;
    const lacks = [];
    for (const m of r.materials) {
      const need = m.count * count;
      const have = this.materialCount(p, m.key);
      if (have < need) lacks.push(`${this.itemName(m.key)} 需 ${need}、持有 ${have}`);
    }
    if (lacks.length) return `煉製${r.name}×${count}材料不足：${lacks.join('；')}。\n`;
    for (const m of r.materials) this.consumeMaterial(p, m.key, m.count * count);
    const out = this.grantItem(p, r.id, count);
    return `你以丹爐運轉靈火，${r.materials.map((m) => `${this.itemName(m.key)}×${m.count * count}`).join('、')} 逐一化開，藥香盈室——煉成${r.name}×${count}！（${out.length} 顆入手）\n`;
  },

  // ---------- 化身／傀儡 3 槽 ----------
  deployText(p) {
    const f = this.ensure(p);
    const lines = [
      '【化身／傀儡部署】deploy <1|2|3> <傀儡>（或 deploy <傀儡> <1|2|3>）；recall <1|2|3|all> 收回。',
      '  模式：avatar mode <攻伐|替劫>（或 deploy mode <攻伐|替劫>，預設攻伐）；avatar 查看 3 槽與模式。',
      '  可部署傀儡：' + UNITS.map((u) => `${u.name}（${u.id}，HP ${u.maxHp}）`).join('、'),
      '  同一傀儡嚴格唯一：同一 unit 不可同時佔兩槽；五子同心魔為單一獨立實體，只佔一槽。',
    ];
    const s = f.slots.map((x, i) => `  第 ${i + 1} 槽：${x ? `${x.name} HP ${x.hp}/${x.maxHp}` : '（空）'}`).join('\n');
    return lines.join('\n') + '\n' + s + '\n';
  },

  slotsText(p) {
    const f = this.ensure(p);
    const lines = ['【化身槽】三槽獨立血量（不壓縮戰陣，資料／槽位呈現）：'];
    f.slots.forEach((s, i) => {
      if (!s) { lines.push(`  第 ${i + 1} 槽：空 — 可用 deploy ${i + 1} <傀儡> 部署。`); return; }
      const pct = Math.round((s.hp / s.maxHp) * 100);
      const bars = Math.max(0, Math.round(pct / 10));
      lines.push(`  第 ${i + 1} 槽：${s.name}（${s.unit}）｜HP ${s.hp}/${s.maxHp}（${pct}%）[${'■'.repeat(bars)}${'□'.repeat(10 - bars)}]`);
    });
    lines.push('  ' + this.puppetPassiveHint(p));
    return lines.join('\n') + '\n';
  },

  // daemon 端 slots 入口；亦接受 slots recall <1|2|3|all>。
  slots(p, arg) {
    { const __guard = this.systemGuard(p); if (__guard) return __guard; }
    const raw = String(arg || '').trim();
    const m = raw.match(/^(?:recall|召回|收回|卸下)(?:\s+|$)(.*)$/i);
    if (m) return this.recall(p, m[1] || '');
    return this.slotsText(p);
  },

  puppetPassiveHint(p) {
    const ps = this.passive(p);
    return ps.puppet > 0 ? `大衍神君神念碎片：三槽傀儡攻防 +${ps.puppet}%。` : '神識海可寄宿大衍神君神念碎片，令三槽傀儡攻防 +15%。';
  },

  deploy(p, arg, extra) {
    { const __guard = this.systemGuard(p); if (__guard) return __guard; }
    if (extra !== undefined && arg !== undefined) arg = `${arg} ${extra}`;
    const f = this.ensure(p);
    let raw = String(arg || '').trim();
    if (!raw || /^(list|列表|可部署|help|說明)$/i.test(raw)) return this.deployText(p);
    if (/^(slots|槽位|狀態|status)$/i.test(raw)) return this.slotsText(p);
    const parts = raw.split(/\s+/);
    if (/^(recall|召回|收回|卸下)$/i.test(parts[0])) return this.recall(p, parts.slice(1).join(' '));
    if (/^(mode|模式|avatar|化身模式)$/i.test(parts[0])) return this.avatar(p, parts.slice(1).join(' '));
    let slot = null;
    let unitStr = '';
    if (/^[1-3]$/.test(parts[0])) { slot = Number(parts[0]); unitStr = parts.slice(1).join(' '); }
    else if (parts.length >= 2 && /^[1-3]$/.test(parts[parts.length - 1])) { slot = Number(parts[parts.length - 1]); unitStr = parts.slice(0, -1).join(' '); }
    if (!slot) return `用法：deploy <1|2|3> <傀儡名>（如 deploy 1 天煞魔屍；deploy 2 五子同心魔）。\n${this.deployText(p)}`;
    if (!unitStr) return `請指定要放入第 ${slot} 槽的傀儡；可選：${UNITS.map((u) => u.name).join('、')}。\n${this.deployText(p)}`;
    const u = resolveUnitEntry(unitStr);
    if (!u) return `沒有「${unitStr}」這種傀儡；可部署：${UNITS.map((x) => `${x.name}（${x.id}）`).join('、')}。\n`;
    const idx = slot - 1;
    const existing = f.slots[idx];
    const other = f.slots.findIndex((s, i) => i !== idx && s && (s.unit === u.id || s.name === u.name));
    if (other >= 0) return `【槽位衝突】槽位 ${other + 1} 已部署「${u.name}」。化身與傀儡 3 槽須各自獨立且不可重複相同單位，請改派其他型號（如天煞魔屍、五子同心魔或銀罡傀儡）。\n`;
    if (existing && existing.unit === u.id) return `【槽位衝突】槽位 ${slot} 已部署「${u.name}」。化身與傀儡 3 槽須各自獨立且不可重複相同單位，請改派其他型號（如天煞魔屍、五子同心魔或銀罡傀儡）。\n`;
    f.slots[idx] = { unit: u.id, id: u.id, name: u.name, hp: u.maxHp, maxHp: u.maxHp };
    try { this.world?.d?.guide?.hint?.(p, 'xiuxian_deploy'); } catch { /* 提示為選配 */ }
    return `第 ${slot} 槽部署【${u.name}】：獨立 HP ${u.maxHp}/${u.maxHp}${existing ? `（替換下原先的${existing.name}）` : ''}。${u.name === '五子同心魔' ? '五子同心魔為單一獨立實體，只佔一槽。' : ''}\n`;
  },

  avatarText(p) {
    const f = this.ensure(p);
    const mode = f.avatarMode || '攻伐';
    const lines = [
      '【化身模式】',
      `  目前模式：${mode}（avatar mode 攻伐|替劫；預設攻伐；不影響既有 deploy 行為）。`,
      '  3 槽獨立實體（每槽獨立 HP；不可重複同一單位；五子同心魔為單一實體只佔 1 槽）：',
    ];
    f.slots.forEach((s, i) => lines.push(`    第 ${i + 1} 槽：${s ? `${s.name} HP ${s.hp}/${s.maxHp}` : '（空）'}`));
    lines.push('  用法：avatar｜avatar mode <攻伐|替劫>｜deploy mode <攻伐|替劫>｜deploy <1-3> <單位>｜deploy recall <1-3|all>。');
    return lines.join('\n') + '\n';
  },

  avatar(p, arg) {
    { const __guard = this.systemGuard(p); if (__guard) return __guard; }
    const f = this.ensure(p);
    const raw = String(arg || '').trim();
    if (!raw || /^(status|狀態|状态|show|查看)$/i.test(raw)) return this.avatarText(p);
    const val = raw.replace(/^(mode|模式|avatar|化身模式)\s*/i, '').trim();
    if (/^(攻伐|替劫)$/.test(val)) {
      f.avatarMode = val;
      return `已將化身模式設為【${val}】（avatarMode=${val}）；3 槽與 deploy 行為不變。輸入 avatar 查看三槽與模式。\n`;
    }
    return `用法：avatar（查看三槽與模式）｜avatar mode <攻伐|替劫>（或 deploy mode <攻伐|替劫>）。\n`;
  },

  recall(p, arg) {
    const f = this.ensure(p);
    const raw = String(arg || '').trim();
    if (!raw) return `請指定要收回的槽位：recall <1|2|3|all>。\n`;
    if (/^(all|全部|所有|\*)$/i.test(raw)) {
      const had = f.slots.filter(Boolean).map((s) => s.name);
      f.slots = [null, null, null];
      return had.length ? `已收回全部化身：${had.join('、')}。\n` : '三槽皆空，沒有可收回的化身。\n';
    }
    if (!/^[1-3]$/.test(raw)) return `槽位只能是 1、2、3 或 all；recall <1|2|3|all>。\n`;
    const i = Number(raw) - 1;
    const s = f.slots[i];
    if (!s) return `第 ${i + 1} 槽是空的，沒有化身可收回。\n`;
    f.slots[i] = null;
    return `已收回第 ${i + 1} 槽的【${s.name}】；該槽現在是空的。\n`;
  },

  // ---------- 靈獸 ----------
  petsText(p) {
    const f = this.ensure(p);
    const ps = this.passive(p);
    const lines = [
      '【靈獸／跟班】出戰 1 位＋神識海 2 位（出戰與神識海不可混放）：',
      `  出戰：${f.pets.active || '（無）'}`,
      `  神識海（${f.pets.sea.length}/2）：${f.pets.sea.length ? f.pets.sea.join('、') : '（空）'}`,
      '  出戰可選：' + ACTIVE_PETS.map((x) => `${x.name}（${x.id}）`).join('、'),
      '  神識海可選：' + SEA_PETS.map((x) => `${x.name}（${x.id}）`).join('、'),
    ];
    const bonus = Object.entries(Object.fromEntries(PASSIVE_KEYS.map((k) => [k, ps[k] || 0]))).filter(([, v]) => v).map(([k, v]) => `${k} +${v}%`).join('、');
    lines.push(`  目前被動加成：${bonus || '無'}`);
    lines.push('  用法：pet active <出戰靈獸>｜pet <出戰靈獸>｜pet none；pet sea <靈獸>（最多 2，再輸入可卸下）｜pet sea clear。');
    return lines.join('\n') + '\n';
  },

  passive(p) {
    const f = this.ensure(p);
    const out = Object.fromEntries(PASSIVE_KEYS.map((k) => [k, 0]));
    for (const name of f?.pets?.sea || []) {
      const pet = resolveSeaPet(name);
      if (!pet) continue;
      for (const [k, v] of Object.entries(pet.bonus || {})) {
        if (k in out) out[k] += Number(v) || 0;
      }
    }
    for (const k of PASSIVE_KEYS) {
      for (const a of PASSIVE_ALIASES[k] || []) out[a] = out[k];
    }
    return out;
  },

  setActivePet(p, name) {
    const f = this.ensure(p);
    const raw = String(name || '').trim();
    if (!raw || /^(none|clear|off|卸下|清空|無|无)$/i.test(raw)) {
      f.pets.active = null;
      return '已卸下出戰靈獸；出戰位現為空。\n';
    }
    const u = resolveActivePet(raw);
    if (!u) {
      const sea = resolveSeaPet(raw);
      if (sea) return `「${sea.name}」是神識海寄宿靈寵，不能設為出戰（active/sea 不可混用）；請用 pet sea ${sea.name}。\n`;
      return `沒有「${raw}」這種出戰靈獸。出戰可選：${ACTIVE_PETS.map((x) => x.name).join('、')}。\n`;
    }
    const old = f.pets.active;
    f.pets.active = u.name;
    try { this.world?.d?.guide?.hint?.(p, 'xiuxian_pet'); } catch { /* 提示為選配 */ }
    return `出戰靈獸已設為【${u.name}】${old && old !== u.name ? `（替換下${old}）` : ''}；同時只限 1 位。\n`;
  },

  setSeaPet(p, name) {
    const f = this.ensure(p);
    const raw = String(name || '').trim();
    if (!raw) return this.petsText(p);
    const u = resolveSeaPet(raw);
    if (!u) {
      const act = resolveActivePet(raw);
      if (act) return `「${act.name}」是出戰靈獸，不能放入神識海（active/sea 不可混用）。\n`;
      return `沒有「${raw}」這種神識海靈寵。可選：${SEA_PETS.map((x) => x.name).join('、')}。\n`;
    }
    const i = f.pets.sea.indexOf(u.name);
    if (i >= 0) {
      f.pets.sea.splice(i, 1);
      return `已從神識海卸下【${u.name}】（目前 ${f.pets.sea.length}/2）。\n`;
    }
    if (f.pets.sea.length >= 2) return `神識海已滿（${f.pets.sea.length}/2）；請先用 pet sea clear 或卸下其中一位，再寄宿${u.name}。\n`;
    f.pets.sea.push(u.name);
    try { this.world?.d?.guide?.hint?.(p, 'xiuxian_pet'); } catch { /* 提示為選配 */ }
    return `已將【${u.name}】寄宿神識海（${f.pets.sea.length}/2）；被動加成生效。\n`;
  },

  // v100：神識海寄宿（spirit bind <1|2> <殘靈>／spirit unbind <1|2|all>），與 pet sea 共用 f.pets.sea。
  spirit(p, arg) {
    { const __guard = this.systemGuard(p); if (__guard) return __guard; }
    const f = this.ensure(p);
    const raw = String(arg || '').trim();
    if (!raw || /^(status|狀態|状态|list|列表|show|查看)$/i.test(raw)) return this.petsText(p);
    const parts = raw.split(/\s+/);
    const head = parts[0];
    const rest = parts.slice(1).join(' ').trim();
    if (/^(bind|寄宿|绑定|綁定|set)$/i.test(head)) {
      const m = rest.match(/^(\d+)\s+(.+)$/);
      if (!m) return `用法：spirit bind <1|2> <殘靈>（例：spirit bind 1 養魂木殘靈）；可選：${SEA_PETS.map((x) => x.name).join('、')}。\n`;
      const slot = Number(m[1]);
      if (![1, 2].includes(slot)) return `神識海最多寄宿 2 位（第 ${slot} 位會被拒）；請先用 spirit unbind <1|2> 卸下其中一位，再以 spirit bind 1／2 寄宿。\n`;
      const u = resolveSeaPet(m[2].trim());
      if (!u) {
        const act = resolveActivePet(m[2].trim());
        if (act) return `「${act.name}」是出戰靈獸，不能放入神識海（active/sea 不可混用）；請用 pet ${act.name} 出戰。\n`;
        return `沒有「${m[2].trim()}」這種神識海殘靈。可選：${SEA_PETS.map((x) => x.name).join('、')}。\n`;
      }
      const sea = f.pets.sea;
      const existingIdx = sea.indexOf(u.name);
      if (existingIdx === slot - 1) return `神識海第 ${slot} 位已是【${u.name}】（${sea.length}/2），無須重複寄宿。\n`;
      if (existingIdx < 0 && sea.length >= 2) return `神識海已滿（2/2）；第 3 位寄宿會被拒。請先用 spirit unbind <1|2> 卸下其中一位，再寄宿${u.name}。\n`;
      if (existingIdx >= 0) sea.splice(existingIdx, 1);
      if (slot === 1) sea.unshift(u.name);
      else if (sea.length === 0) sea.push(u.name);
      else sea.push(u.name);
      f.pets.sea = [...new Set(sea.map((x) => resolveSeaPet(x)?.name).filter(Boolean))].slice(0, 2);
      try { this.world?.d?.guide?.hint?.(p, 'xiuxian_pet'); } catch { /* 選配 */ }
      return `已將【${u.name}】寄宿神識海第 ${slot} 位（${f.pets.sea.length}/2）：${f.pets.sea.join('、')}；純被動加成生效。\n`;
    }
    if (/^(unbind|卸下|解除|移除|clear|清空)$/i.test(head)) {
      if (!rest || /^(all|全部|所有|\*)$/i.test(rest)) {
        const had = f.pets.sea;
        f.pets.sea = [];
        return had.length ? `已卸下神識海全部寄宿：${had.join('、')}（0/2）。\n` : '神識海已是空的（0/2）。\n';
      }
      const slot = Number(rest);
      if (![1, 2].includes(slot)) return '用法：spirit unbind <1|2|all>。\n';
      if (slot > f.pets.sea.length) return `神識海第 ${slot} 位目前是空的（${f.pets.sea.length}/2）。\n`;
      const [name] = f.pets.sea.splice(slot - 1, 1);
      return `已卸下神識海第 ${slot} 位【${name}】（目前 ${f.pets.sea.length}/2）。\n`;
    }
    // spirit <殘靈> 也接受直接寄宿（等同 pet sea）。
    if (resolveSeaPet(raw) || resolveActivePet(raw)) return this.setSeaPet(p, raw);
    return `用法：spirit（查看神識海）｜spirit bind <1|2> <殘靈>｜spirit unbind <1|2|all>。可選：${SEA_PETS.map((x) => x.name).join('、')}。\n`;
  },

  pet(p, arg, extra) {
    { const __guard = this.systemGuard(p); if (__guard) return __guard; }
    if (extra !== undefined && arg !== undefined) arg = `${arg} ${extra}`;
    const f = this.ensure(p);
    const raw = String(arg || '').trim();
    if (!raw || /^(status|狀態|状态|list|列表|show|pets)$/i.test(raw)) return this.petsText(p);
    const parts = raw.split(/\s+/);
    const head = parts[0];
    const rest = parts.slice(1).join(' ').trim();
    if (/^(summon|召喚|召唤|喚出|唤出)$/i.test(head)) {
      if (!rest) return this.petsText(p);
      return this.setActivePet(p, rest);
    }
    if (/^(active|出戰|出战|出阵|出陣)$/i.test(head)) {
      if (!rest) return this.petsText(p);
      return this.setActivePet(p, rest);
    }
    if (/^(sea|神識海|神识海|識海|识海|寄宿)$/i.test(head)) {
      if (!rest) return this.petsText(p);
      if (/^(clear|none|off|清空|卸下|全部卸下)$/i.test(rest)) {
        f.pets.sea = [];
        return '神識海已清空（0/2）。\n';
      }
      return this.setSeaPet(p, rest);
    }
    if (/^(none|clear|off|卸下|清空)$/i.test(head)) {
      f.pets.active = null;
      return '已卸下出戰靈獸。\n';
    }
    if (resolveActivePet(raw) || resolveSeaPet(raw)) return this.setActivePet(p, raw);
    return `沒有「${raw}」這種靈獸。出戰可選：${ACTIVE_PETS.map((x) => x.name).join('、')}；神識海可選：${SEA_PETS.map((x) => x.name).join('、')}。\n`;
  },

  // ---------- 法寶 ----------
  unlockTreasure(p, id) {
    const f = this.ensure(p);
    const entry = resolveWheelEntry(id);
    if (!entry) return null;
    if (!f.fabao.owned.includes(entry.id)) f.fabao.owned.push(entry.id);
    try { this.world?.d?.guide?.hint?.(p, 'xiuxian_fabao'); } catch { /* 提示為選配 */ }
    return entry;
  },

  hasTreasureItem(p, entry) {
    if (!entry) return false;
    const keys = new Set([entry.item, ...(entry.extraItems || [])].filter(Boolean).map(shortKey));
    for (const k of keys) if (this.findItemInInv(p, k)) return true;
    return false;
  },

  treasureStats(p) {
    const f = this.ensure(p);
    const L = this.levelOf(p);
    const realm = fanrenRealmOf(L);
    const activeLimit = realm.id === 'huashen' ? 3 : realm.id === 'yuanying' ? 2 : realm.id === 'jiedan' ? 1 : 0;
    const natal = { ...f.fabao.natal };
    return {
      activeLimit,
      realm: realm.id,
      nativeBonus: 40,
      nativeTargets: ['魔修', '五子同心魔'],
      natalSword: natal,
      natal: natal,
      temper: natal.temper,
      dageng: natal.temper >= 3,
      bixie: natal.temper >= 5,
      dagengUnlocked: natal.temper >= 3,
      bixieUnlocked: natal.temper >= 5,
      wheel: [...f.fabao.wheel],
      wheelLimit: 6,
      used: f.fabao.wheel.length,
      auto: !!f.fabao.auto,
      owned: [...f.fabao.owned],
    };
  },

  fabaoText(p) {
    const f = this.ensure(p);
    const st = this.treasureStats(p);
    const n = f.fabao.natal;
    const lines = [
      '【本命法寶・青竹蜂雲劍】',
      `  七十二口青竹蜂雲劍｜溫養 ${n.temper}/5｜${n.temper >= 5 ? '辟邪神雷已解鎖' : n.temper >= 3 ? '大庚劍陣已解鎖（辟邪神雷待溫養至 5）' : '尚未解鎖大庚劍陣（溫養 3 解鎖）'}`,
      `  本命劍對魔修與五子同心魔威力 +${st.nativeBonus}%；溫養不掉落。`,
      '【法寶輪盤（6 格）】',
      ...Array.from({ length: 6 }, (_, i) => `  第 ${i + 1} 格：${f.fabao.wheel[i] || '（空）'}`),
      `  目前已祭出 ${f.fabao.wheel.length}/6 件；依境界可同時御使 ${st.activeLimit} 件（結丹 1／元嬰 2／化神 3；目前 ${st.realm}）。`,
      `  自動輪轉（auto）：${f.fabao.auto ? '開啟' : '關閉'}；autoOrder：${(f.fabao.autoOrder || []).length ? f.fabao.autoOrder.join(' → ') : '（未設定）'}；每回合免費副動作／連攜只以狀態與說明呈現，不改戰鬥。`,
      '  可祭出：' + WHEEL.map((w) => w.name).join('、') + '（需持有對應靈寶或已解鎖 progress）。',
      '  用法：fabao equip [1-6] <法寶>｜fabao unequip <法寶>｜fabao temper｜fabao auto on|off 或 fabao auto 虛天鼎,風雷翅｜fabao list｜guide fabao。',
    ];
    return lines.join('\n') + '\n';
  },

  fabao(p, arg, extra) {
    { const __guard = this.systemGuard(p); if (__guard) return __guard; }
    if (extra !== undefined && arg !== undefined) arg = `${arg} ${extra}`;
    const f = this.ensure(p);
    const raw = String(arg || '').trim();
    if (!raw || /^(status|狀態|状态|show)$/i.test(raw)) return this.fabaoText(p);
    const parts = raw.split(/\s+/);
    const head = parts[0];
    const rest = parts.slice(1).join(' ').trim();
    if (/^(list|列表|可祭出|help|說明)$/i.test(head)) {
      return '【法寶輪盤可祭出清單】\n' + WHEEL.map((w) => `  ${w.id}（${w.name}）｜${w.desc}`).join('\n') + '\n';
    }
    if (/^(temper|溫養|温养|淬煉|淬炼)$/i.test(head)) {
      const n = f.fabao.natal;
      if (n.temper >= 5) return '青竹蜂雲劍已溫養至 5 級，大庚劍陣與辟邪神雷皆已解鎖，無法再溫養。\n';
      n.temper = Math.min(5, n.temper + 1);
      n.unlocked = true;
      n.dageng = n.temper >= 3;
      n.bixie = n.temper >= 5;
      let extra = '';
      if (n.temper === 3) extra = ' 大庚劍陣已解鎖！';
      if (n.temper === 5) extra = ' 辟邪神雷已解鎖！';
      try { this.world?.d?.guide?.hint?.(p, 'xiuxian_fabao'); } catch { /* 提示為選配 */ }
      return `青竹蜂雲劍溫養提升至 ${n.temper}/5（不掉落）。${extra}\n`;
    }
    if (/^(auto|自動|自动|輪轉|轮转)$/i.test(head)) {
      const v = rest.toLowerCase();
      if (!v) return `法寶自動輪轉目前為 ${f.fabao.auto ? '開啟' : '關閉'}；autoOrder：${(f.fabao.autoOrder || []).join(' → ') || '（未設定）'}；用法 fabao auto on|off 或 fabao auto 虛天鼎,風雷翅／fabao auto 1,2,3。\n`;
      if (/^(on|開|开|true|1|啟用|启用)$/i.test(v)) { f.fabao.auto = true; return '法寶輪盤自動輪轉已開啟（只影響狀態與說明，不改戰鬥）。\n'; }
      if (/^(off|關|关|false|0|停用|關閉|关闭)$/i.test(v)) { f.fabao.auto = false; return '法寶輪盤自動輪轉已關閉。\n'; }
      const resolved = [];
      for (const tok of rest.split(/[,，、\s]+/).map((x) => x.trim()).filter(Boolean)) {
        let e = resolveWheelEntry(tok);
        if (!e && /^[1-6]$/.test(tok)) {
          const nm = f.fabao.wheel[Number(tok) - 1];
          if (nm) e = resolveWheelEntry(nm);
        }
        if (e && !resolved.includes(e.name)) resolved.push(e.name);
      }
      if (!resolved.length) return '用法：fabao auto on|off；或 fabao auto 虛天鼎,風雷翅／fabao auto 1,2,3（以輪盤槽位或法寶名設定順序，不存在者略過）。\n';
      f.fabao.autoOrder = resolved;
      return `法寶輪盤自動輪轉順序已設為：${resolved.join(' → ')}（auto ${f.fabao.auto ? '開啟' : '關閉'}；不存在的法寶已略過）。\n`;
    }
    if (/^(equip|裝備|装备|祭出|裝配|装配|裝備法寶)$/i.test(head)) {
      if (!rest) return '用法：fabao equip [1-6] <法寶名>（虛天鼎／風雷翅／元磁神山／乾藍冰焰／山河珠／平天尺）；未指定槽位會自動找空槽。\n';
      const m = rest.match(/^([1-6])\s+(.+)$/);
      if (m) return this.equipTreasure(p, m[2].trim(), Number(m[1]));
      return this.equipTreasure(p, rest);
    }
    if (/^(unequip|卸下|收起|卸除)$/i.test(head)) {
      if (!rest) return '用法：fabao unequip <法寶名>。\n';
      return this.unequipTreasure(p, rest);
    }
    if (resolveWheelEntry(raw)) return this.equipTreasure(p, raw);
    return `不認識的法寶指令：${raw}。用法：fabao｜fabao temper｜fabao equip <法寶>｜fabao auto on|off｜fabao list。\n`;
  },

  equipTreasure(p, name, slot = null) {
    const f = this.ensure(p);
    const entry = resolveWheelEntry(name);
    if (!entry) return `沒有「${name}」這件法寶。可選：${WHEEL.map((w) => w.name).join('、')}。\n`;
    if (f.fabao.wheel.includes(entry.name)) return `${entry.name} 已在法寶輪盤中（${f.fabao.wheel.length}/6）。\n`;
    const owned = f.fabao.owned.includes(entry.id);
    const hasItem = this.hasTreasureItem(p, entry);
    if (!owned && !hasItem) {
      const need = entry.item ? `${this.itemName(entry.item)}（${entry.item}）` : '對應靈寶';
      return `你尚未持有或解鎖${entry.name}（需 ${need}，或先透過劇情解鎖 progress）；無法祭入輪盤。\n  可取得地點：虛天殿寶光閣（虛天鼎）、外星海風希洞府（風雷翅）、元磁山秘殿（元磁神山）、小極宮寒驪大殿／虛天殿（乾藍冰焰）、大晉／墜魔谷（山河珠、平天尺）。\n  輸入 guide fabao 查看法寶玩法與取得方式。\n`;
    }
    const hasSlot = Number.isInteger(slot);
    let placed = f.fabao.wheel.length + 1;
    if (hasSlot) {
      if (slot < 1 || slot > 6) return '槽位必須是 1–6：fabao equip 1 虛天鼎。\n';
      placed = slot;
      const i = slot - 1;
      if (i < f.fabao.wheel.length) {
        const old = f.fabao.wheel[i];
        f.fabao.wheel[i] = entry.name;
        try { this.world?.d?.guide?.hint?.(p, 'xiuxian_fabao'); } catch { /* 選配 */ }
        return `已將【${entry.name}】祭入法寶輪盤第 ${slot} 格${old ? `（替換下${old}）` : ''}（${f.fabao.wheel.length}/6）；依境界可同時御使 ${this.treasureStats(p).activeLimit} 件。\n`;
      }
    } else {
      if (f.fabao.wheel.length >= 6) return `法寶輪盤已滿（6/6）；請先 fabao unequip <法寶> 或 fabao equip <1-6> <法寶> 替換。\n`;
      placed = f.fabao.wheel.length + 1;
    }
    f.fabao.wheel.push(entry.name);
    try { this.world?.d?.guide?.hint?.(p, 'xiuxian_fabao'); } catch { /* 選配 */ }
    return `已將【${entry.name}】祭入法寶輪盤${f.fabao.wheel.length === 6 ? '第 6 格' : ''}（${f.fabao.wheel.length}/6；本次第 ${placed} 格）；依境界可同時御使 ${this.treasureStats(p).activeLimit} 件。\n`;
  },

  unequipTreasure(p, name) {
    const f = this.ensure(p);
    const entry = resolveWheelEntry(name);
    if (!entry) return `沒有「${name}」這件法寶。\n`;
    const i = f.fabao.wheel.indexOf(entry.name);
    if (i < 0) return `${entry.name} 目前不在法寶輪盤中。\n`;
    f.fabao.wheel.splice(i, 1);
    return `已從法寶輪盤收起【${entry.name}】（目前 ${f.fabao.wheel.length}/6）。\n`;
  },

  // ---------- 綜合狀態 ----------
  status(p) {
    const f = this.ensure(p);
    this.syncBottle(p);
    const L = this.levelOf(p);
    const realm = fanrenRealmOf(L);
    const root = this.rootOf(p);
    const st = this.treasureStats(p);
    const lines = [
      '═══ 《凡人修仙傳・人界篇》修仙狀態 ═══',
      `  所在界域：${AURAS[this.auraOf(p)]?.name || this.auraOf(p)}（aura=${this.auraOf(p)}）｜修仙系統：${this.canUseSystems(p) ? '開啟' : '關閉（純武俠）'}`,
      `  等級：${L}｜境界：${fanrenStageOf(L)}（${realm.name}・${realm.id}）｜靈根：${root ? `${root.name}（${root.rate} 倍・純度 ${this.purityOf(p)}%）` : '尚未測靈根'}`,
      `  武道真元抗性：${this.martialResistance(p)}（丹武中轉 15% 折算）｜混元減傷：${(this.hybridDamageReduction(p) * 100).toFixed(1)}%`,
      `  掌天瓶：綠液 ${f.bottle.liquid}/${BOTTLE_CAP} 滴｜靈草：未催熟 ${this.countItem(p, 'lingcao')}｜百年 ${this.countItem(p, 'lingcao-100')}｜千年 ${this.countItem(p, 'lingcao-1000')}`,
      '  化身槽：' + f.slots.map((s, i) => `第${i + 1}槽 ${s ? `${s.name} ${s.hp}/${s.maxHp}` : '空'}`).join('｜'),
      `  靈獸：出戰 ${f.pets.active || '無'}｜神識海 ${f.pets.sea.length ? f.pets.sea.join('、') : '空'}（${f.pets.sea.length}/2）`,
      `  法寶：本命 ${f.fabao.natal.name}（72 口・溫養 ${f.fabao.natal.temper}/5）｜輪盤 ${f.fabao.wheel.length}/6（${f.fabao.wheel.join('、') || '空'}）｜可御使 ${st.activeLimit} 件`,
      `  驚蟄十二變：${this.canJingzheTransform(p) ? '靈界靈氣充盈，可啟動完整變身' : '此界靈氣不足以啟動完整變身（canJingzheTransform=false）；真靈古羽／精血殘片留待獨立靈界解鎖'}。`,
      `  飛昇資格：${this.hasAscendQualification(p) ? '已達成（可 ascend export 匯出玉簡）' : '未達成'}｜${this.ascendRequirementsText(p)}`,
    ];
    return lines.join('\n') + '\n';
  },

  // ---------- 飛昇玉簡 ----------
  hasAscendQualification(p) {
    if (!p) return false;
    const L = this.levelOf(p);
    const done = p.quests?.linesDone || p.quests?.done || [];
    const storyDone = Array.isArray(done) && (done.includes('w-fanren-jixiao') || done.includes('w-fanren-feisheng') || done.includes('w-fanren-ascend'));
    return L >= 987 && storyDone;
  },

  ascendRequirementsText(p) {
    const L = this.levelOf(p);
    const done = p.quests?.linesDone || p.quests?.done || [];
    const storyDone = Array.isArray(done) && (done.includes('w-fanren-jixiao') || done.includes('w-fanren-feisheng') || done.includes('w-fanren-ascend'));
    if (L >= 987 && storyDone) return '等級與《小極宮空間裂隙》皆已圓滿。';
    const miss = [];
    if (L < 987) miss.push(`等級 ${L}/987（需化神初期）`);
    if (!storyDone) miss.push('未完成《小極宮空間裂隙》（w-fanren-jixiao）');
    return '尚缺：' + miss.join('；');
  },

  ascendStatus(p) {
    const f = this.ensure(p);
    const L = this.levelOf(p);
    const root = this.rootOf(p);
    return [
      '【飛昇玉簡・資格】',
      `  等級：${L} / 987（化神初期門檻）｜境界：${fanrenStageOf(L)}`,
      `  主線：${(p.quests?.linesDone || p.quests?.done || []).includes('w-fanren-jixiao') ? '《小極宮空間裂隙》已完成' : '需完成《小極宮空間裂隙》（w-fanren-jixiao）'}`,
      `  靈根：${root ? `${root.name}（${root.rate} 倍）` : '尚未測靈根'}`,
      `  飛昇資格：${this.hasAscendQualification(p) ? '已達成' : '未達成'}｜${this.ascendRequirementsText(p)}`,
      '  驚蟄十二變：人界無法啟動完整變身；真靈古羽／精血殘片留在背包，飛昇後解鎖。',
      '  用法：ascend export 匯出玉簡｜ascend verify <json>（或 ascend verify last）｜ascend inspect <json>。',
      '  玉簡 HMAC-SHA256 白名單只帶修仙進度與下界武道真意，不帶武俠招式／裝備／銀兩。',
    ].join('\n') + '\n';
  },

  buildPayload(p) {
    const f = this.ensure(p);
    this.syncBottle(p);
    const L = this.levelOf(p);
    const realm = fanrenRealmOf(L);
    const root = this.rootOf(p);
    const st = this.treasureStats(p);
    const invShort = this.itemShortKeys(p);
    const titles = Array.isArray(p.titles) ? p.titles : [];
    const keptTitle = KEPT_TITLE_PRIORITY.find((t) => titles.includes(t)) || titles[0] || null;
    const legacyMarks = LEGACY_MARKS.filter((m) => invShort.has(m.key)).map((m) => ({ id: m.id, name: m.name, title: m.title, passive: m.passive }));
    const spiritItems = [...new Set([
      ...SPIRIT_ITEM_KEYS.filter((k) => invShort.has(k)),
      ...legacyMarks.flatMap((m) => [m.id, m.key]),
    ])];
    const owned = f.fabao.owned || [];
    const wheel = f.fabao.wheel || [];
    const natal = f.fabao.natal;
    return {
      level: L,
      realm: { id: realm.id, name: realm.name, stage: fanrenStageOf(L), substage: fanrenStageOf(L).slice(realm.name.length) || fanrenStageOf(L) },
      linggen: root ? { id: root.id, name: root.name, type: root.type, purity: this.purityOf(p), rate: root.rate } : null,
      bottle: { liquid: f.bottle.liquid, lastPulse: f.bottle.lastPulse, cap: BOTTLE_CAP },
      natalSword: {
        name: natal.name, count: natal.count, temper: natal.temper,
        unlocked: !!natal.unlocked || natal.temper > 0,
        dageng: natal.temper >= 3, bixie: natal.temper >= 5,
      },
      treasures: {
        wheel: [...wheel],
        yuanci: !!(owned.includes('yuanci-shenshan') || invShort.has('yuanci-shenguang-jade') || invShort.has('wuxing-zhibao') || wheel.includes('元磁神山')),
        ganlan: !!(invShort.has('ganlan-bingyan') || owned.includes('ganlan-bingyan') || wheel.includes('乾藍冰焰')),
        fenglei: !!(invShort.has('fenglei-chi') || owned.includes('fenglei-chi') || wheel.includes('風雷翅')),
      },
      puppets: f.slots.map((s) => (s ? { unit: s.unit, name: s.name, hp: s.hp, maxHp: s.maxHp } : null)),
      pets: { active: f.pets.active || null, sea: [...f.pets.sea] },
      spiritItems,
      legacyMarks,
      keptTitle,
      legacyPassive: { ...LEGACY_PASSIVE },
    };
  },

  filteredSummary(p) {
    const skills = p?.skills && typeof p.skills === 'object' ? Object.values(p.skills).filter((v) => Number(v) > 0).length : 0;
    const items = (p?.inv || []).filter((it) => it.type === 'weapon' || it.type === 'armor' || it.weapon || it.armor || it.equipped).length;
    return { martialSkills: skills, martialItems: items, gold: Number(p?.gold) || 0 };
  },

  exportJade(p, secret = ASCEND_SECRET) {
    if (!this.hasAscendQualification(p)) return null;
    const f = this.ensure(p);
    const payload = this.buildPayload(p);
    const hmac = hmacSha256Hex(secret, canonicalJson(payload));
    const jade = JSON.stringify({
      format: ASCEND_FORMAT,
      version: ASCEND_VERSION,
      hmac,
      payload,
      filtered: this.filteredSummary(p),
    });
    f.lastJade = jade;
    return jade;
  },

  verifyJade(json, secret = ASCEND_SECRET) {
    let obj = json;
    if (typeof json === 'string') {
      try { obj = JSON.parse(json); } catch { return { ok: false, error: '不是有效的飛昇玉簡 JSON。' }; }
    }
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return { ok: false, error: '飛昇玉簡內容格式不正確。' };
    if (obj.format !== ASCEND_FORMAT) return { ok: false, error: `飛昇玉簡格式不符（format 應為 ${ASCEND_FORMAT}）。` };
    if (obj.version !== ASCEND_VERSION) return { ok: false, error: `不支援的玉簡版本：${obj.version}。` };
    if (!obj.payload || typeof obj.payload !== 'object' || Array.isArray(obj.payload)) return { ok: false, error: '飛昇玉簡缺少 payload。' };
    if (typeof obj.hmac !== 'string' || !/^[0-9a-f]+$/i.test(obj.hmac)) return { ok: false, error: '飛昇玉簡缺少有效的 HMAC。' };
    const expect = hmacSha256Hex(secret, canonicalJson(obj.payload));
    if (obj.hmac.toLowerCase() !== expect) return { ok: false, error: 'HMAC 驗證失敗：玉簡內容已被竄改，或使用了不同的密鑰。' };
    return { ok: true, payload: obj.payload, filtered: obj.filtered || null };
  },

  inspectText(payload) {
    if (!payload || typeof payload !== 'object') return '（無 payload）\n';
    const root = payload.linggen ? `${payload.linggen.name}（${payload.linggen.rate} 倍・純度 ${payload.linggen.purity ?? 100}%）` : '未測';
    const wheel = Array.isArray(payload.treasures?.wheel) ? payload.treasures.wheel.join('、') || '空' : '空';
    const sea = Array.isArray(payload.pets?.sea) ? payload.pets.sea.join('、') || '空' : '空';
    return [
      '【飛昇玉簡內容】',
      `  等級：${payload.level}｜境界：${payload.realm?.name || '?'}（${payload.realm?.stage || '?'}）｜靈根：${root}`,
      `  掌天瓶：${payload.bottle?.liquid ?? 0}/${payload.bottle?.cap ?? BOTTLE_CAP} 滴`,
      `  本命劍：${payload.natalSword?.name || '青竹蜂雲劍'}（${payload.natalSword?.count ?? 72} 口・溫養 ${payload.natalSword?.temper ?? 0}/5）`,
      `  法寶輪盤：${wheel}｜元磁：${payload.treasures?.yuanci ? '有' : '無'}｜乾藍：${payload.treasures?.ganlan ? '有' : '無'}｜風雷翅：${payload.treasures?.fenglei ? '有' : '無'}`,
      `  傀儡：${(payload.puppets || []).map((x, i) => `第${i + 1}槽 ${x ? `${x.name} ${x.hp}/${x.maxHp}` : '空'}`).join('｜')}`,
      `  靈獸：出戰 ${payload.pets?.active || '無'}｜神識海 ${sea}`,
      `  靈物：${(payload.spiritItems || []).join('、') || '無'}｜保留稱號：${payload.keptTitle || '無'}`,
      `  丹武印記：${(payload.legacyMarks || []).map((m) => `${m.name}（${m.passive}）`).join('、') || '無'}`,
      `  下界武道真意：${payload.legacyPassive?.name || '下界武道真意'}（${payload.legacyPassive?.effect || '初入靈界神識／體魄 +5%'}）`,
    ].join('\n') + '\n';
  },

  /**
   * ascend 指令的 daemon 端入口；回傳要顯示的文字。
   * export 成功時只回傳純 JSON 字串（前面不加任何提示文字）。
   */
  ascend(p, arg) {
    const f = this.ensure(p);
    const raw = String(arg || '').trim();
    const parts = raw ? raw.split(/\s+/) : [];
    const sub = parts[0] || 'status';
    const rest = raw.slice(sub.length).trim();
    if (/^(status|check|資格|资格|state|$)/i.test(sub)) return this.ascendStatus(p);
    if (/^(export|匯出|导出|產生|生成)$/i.test(sub)) {
      if (!this.hasAscendQualification(p)) return `【飛昇資格未滿】空間風暴極為狂暴，須達化神初期（L987+）並完成《小極宮空間裂隙》方能偷渡靈界。輸入 ascend check 查看目前缺漏條件。（尚未具備飛昇資格，不能匯出玉簡。）\n`;
      const jade = this.exportJade(p);
      if (!jade) return `【飛昇資格未滿】空間風暴極為狂暴，須達化神初期（L987+）並完成《小極宮空間裂隙》方能偷渡靈界。輸入 ascend check 查看目前缺漏條件。（尚未具備飛昇資格，不能匯出玉簡。）\n`;
      return jade;
    }
    if (/^(verify|驗證|验证|核驗|核验)$/i.test(sub)) {
      const input = resolveAscendInput(p, rest);
      if (!input) return 'FAIL：尚未匯出玉簡，或未提供要驗證的玉簡 JSON。用法：ascend verify <json>（或 ascend verify last）。\n';
      const res = this.verifyJade(input);
      if (!res.ok) return `FAIL：${res.error}\n`;
      const pl = res.payload;
      return `OK：飛昇玉簡驗證通過｜等級 ${pl.level}｜靈根 ${pl.linggen?.name || '未測'}｜保留稱號 ${pl.keptTitle || '無'}｜下界武道真意 ${pl.legacyPassive?.name || '下界武道真意'}\n`;
    }
    if (/^(inspect|查看|檢視|检视|內容|内容)$/i.test(sub)) {
      const input = resolveAscendInput(p, rest);
      if (!input) return 'FAIL：尚未匯出玉簡，或未提供要查看的玉簡 JSON。用法：ascend inspect <json>（或 ascend inspect last）。\n';
      const res = this.verifyJade(input);
      if (!res.ok) return `FAIL：${res.error}\n`;
      return this.inspectText(res.payload);
    }
    if (/^(last|上次|最近)$/i.test(sub)) {
      if (!f.lastJade) return '尚未匯出過飛昇玉簡；請先 ascend export。\n';
      const res = this.verifyJade(f.lastJade);
      return res.ok ? this.inspectText(res.payload) : `FAIL：${res.error}\n`;
    }
    return `不認識的飛昇指令：${sub}。用法：ascend [check|status|export|verify <json>|inspect <json>]。\n`;
  },

  // v100：驚蟄十二變——完整真靈法相僅 spirit_rich（獨立靈界）可啟動。
  tryJingzhe(p) {
    if (this.canJingzheTransform(p)) {
      return `【驚蟄十二變】靈界淨土靈氣充盈，真靈法相已可展開；真靈古羽／精血與十二神獸變身全面解鎖（spirit_rich）。\n`;
    }
    const room = p?.room?.();
    const zoneName = this.world?.zones?.get?.(room?.zone || '')?.name || room?.zone || '此界';
    return `【靈氣不足】人界元氣稀薄，無法支撐完整《驚蟄十二變》真靈法相；你目前收集的真靈古羽／精血已安全保存，待飛昇獨立靈界續作後將自動解鎖變身。\n`;
  },
};

export default fanrenDaemon;
// 方便測試／其他模組直接呼叫 HMAC 匯出與驗證；正式流程仍建議經 w.d.fanren。
export const exportJade = (p, secret = ASCEND_SECRET) => fanrenDaemon.exportJade(p, secret);
export const verifyJade = (json, secret = ASCEND_SECRET) => fanrenDaemon.verifyJade(json, secret);
export const martialResistance = (p) => fanrenDaemon.martialResistance(p);
export const hybridDamageReduction = (p) => fanrenDaemon.hybridDamageReduction(p);
export const isBixieTarget = (t) => fanrenDaemon.isBixieTarget(t);
export const bixieMultiplier = (a, t) => fanrenDaemon.bixieMultiplier(a, t);
export const bixieBonus = (a, t) => fanrenDaemon.bixieBonus(a, t);

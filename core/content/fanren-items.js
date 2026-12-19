// 凡人修仙・人界篇核心物品的單一定義。
// fanren-world.js（世界正式資料）、fanren-stories.js（劇情備援）、daemons/fanren.js（daemon 備援）
// 三處原本各寫一份同名道具，數值（例如飛昇玉簡 30 萬 vs 3200）與描述互相矛盾；統一由這裡提供。
// 只放跨模組共用的核心物品；一般妖丹、妖獸材料等仍由 fanren-world.js 的 ITEM_SPECS 定義。
import { FANREN_BOOKS } from './fanren-arts.js';

const uniq = (arr) => [...new Set(arr.filter(Boolean))];

// 高價值法寶／真靈材料（原 fanren-stories.js FALLBACK_ITEMS 的完整定義，daemon 的別名一併併入）。
const TREASURES = {
  'xu-tian-ding': {
    name: '虛天鼎', ids: uniq(['xu-tian-ding', '虛天鼎', '虚天鼎', 'xu tian ding']), unit: '尊', type: 'misc', value: 260000, weight: 30,
    desc: '昔年虛天真人遺留的通天靈寶，鼎身古樸、內蘊虛天火；能煉丹、能困敵，亦能鎮壓空間裂隙。爭奪虛天鼎，是外星海與天南修士翻臉的開端。',
  },
  'ganlan-bingyan': {
    name: '乾藍冰焰', ids: uniq(['ganlan-bingyan', '乾藍冰焰', '乾藍冰燄', '干蓝冰焰', 'ganlan bingyan']), unit: '縷', type: 'misc', value: 200000, weight: 1,
    desc: '虛天鼎中孕育的極寒靈焰，色作深藍，觸物成冰；對陰寒功法與煉器皆有莫大助益。',
  },
  'fenglei-chi': {
    name: '風雷翅', ids: uniq(['fenglei-chi', '風雷翅', '风雷翅', 'fenglei chi']), unit: '對', type: 'misc', value: 220000, weight: 2,
    desc: '風希妖王以本命翎羽煉成的飛行法寶，展翅時風雷齊鳴，瞬息千里；雖被奪來，翎羽上仍殘留妖王的桀驁氣息。',
  },
  'yuanci-shenguang-jade': {
    name: '元磁神光玉簡', ids: uniq(['yuanci-shenguang-jade', '元磁神光玉簡', '元磁玉簡', 'yuanci jade']), unit: '枚', type: 'book', book: { skill: 'yuanci-shenguang', max: 930 }, value: 240000, weight: 1,
    desc: '記載元磁神光修練法門的玉簡，玉質沉重、隱泛五色磁光；須以五行靈物輔助，方可化解五行反噬。',
  },
  'wuxing-zhibao': {
    name: '五行至寶', ids: uniq(['wuxing-zhibao', '五行至寶', '五行至宝', 'wuxing zhibao']), unit: '份', type: 'misc', value: 210000, weight: 3,
    desc: '金、木、水、火、土五行靈物匯聚而成的至寶，靈氣彼此牽引；是修成元磁神光、穩住星宮空間的關鍵。',
  },
  'wuse-kongque-xue': {
    name: '五色孔雀真血殘片', ids: uniq(['wuse-kongque-xue', '五色孔雀真血殘片', '孔雀真血', 'wuse kongque xue']), unit: '片', type: 'misc', value: 190000, weight: 1,
    desc: '五色孔雀隕落後留下的真血殘片，五色靈光流轉不息；傳聞能洗鍊五行靈根、壓制元磁反噬。',
  },
  'feisheng-jade': {
    name: '飛昇玉簡', ids: uniq(['feisheng-jade', '飛昇玉簡', '飛升玉简', 'feisheng jade']), unit: '枚', type: 'book', book: { skill: 'dayan-jue', max: 950 }, value: 300000, weight: 1,
    desc: '小極宮空間裂隙中流出的飛昇玉簡，內含通往靈界的空間座標與破界之法；持此玉簡者，方有資格踏入化神之後的飛昇之路。',
  },
  'zhenling-gu-yu': {
    name: '真靈古羽', ids: uniq(['zhenling-gu-yu', '真靈古羽', '真灵古羽', 'zhenling feather']), unit: '根', type: 'misc', value: 180000, weight: 1,
    desc: '真靈級妖獸遺落的古羽，羽色黯淡卻蘊著一絲真靈血脈；可用於煉器、煉丹，亦是天南三大修士爭相收藏的奇物。',
  },
  'jingxue-canpian': {
    name: '精血殘片', ids: uniq(['jingxue-canpian', '精血殘片', 'jingxue canpian']), unit: '片', type: 'misc', value: 170000, weight: 1,
    desc: '古修士精血凝成的殘片，其中殘存著些許化神層次的威壓；煉化得當，可助突破瓶頸，亦是《驚蟄十二變》所需。',
  },
  'tiansha-moshi-core': {
    name: '天煞魔屍核心', ids: uniq(['tiansha-moshi-core', '天煞魔屍核心', '天煞核心', 'tiansha moshi core']), unit: '枚', type: 'misc', value: 250000, weight: 2,
    desc: '天煞魔屍體內凝成的核心，煞氣與電光交織；乾老魔曾想藉此煉成第二元嬰，如今反成眾修士爭奪的凶物。',
  },
};

// 基礎修煉資源與丹藥（沿用世界正式資料的價值與效果，合併 daemon 的別名與單位）。
const RESOURCES = {
  lingcao: {
    name: '未催熟靈草', ids: uniq(['lingcao', '靈草', '未催熟靈草']), unit: '株', type: 'misc', value: 3200, weight: 1,
    desc: '一株尚未完全成熟的靈草，葉片嫩綠、靈氣微弱；可用掌天瓶綠液催熟成百年或千年靈草。',
  },
  'lingcao-100': {
    name: '百年靈草', ids: uniq(['lingcao-100', '百年靈草']), unit: '株', type: 'misc', value: 18200, weight: 1,
    desc: '百年藥齡的靈草，藥香濃郁、靈氣充盈，是煉製築基丹與多種丹藥的主材，也可再用綠液催熟。',
  },
  'lingcao-1000': {
    name: '千年靈草', ids: uniq(['lingcao-1000', '千年靈草']), unit: '株', type: 'misc', value: 120200, weight: 1,
    desc: '千年藥齡的靈草，葉脈間靈光流轉，藥力磅礴，對元嬰修士亦有莫大助益。',
  },
  'matured-herb': {
    name: '成熟靈草', ids: uniq(['matured-herb', '成熟靈草']), unit: '株', type: 'misc', value: 3200, weight: 1,
    desc: '百藥園中自然成熟的靈草，藥性溫和，最適合入門修士煉製丹藥。',
  },
  'bottle-liquid': {
    name: '掌天瓶綠液', ids: uniq(['bottle-liquid', '掌天瓶綠液', '綠液', '绿液']), unit: '滴', type: 'misc', value: 3200, weight: 0,
    desc: '從掌天瓶凝聚出的神秘綠液，一滴便可催熟靈草、洗滌靈根，是韓立最大的秘密。',
  },
  'zhuji-dan': {
    name: '築基丹', ids: uniq(['zhuji-dan', 'zhuji dan', '築基丹', '筑基丹']), unit: '顆', type: 'pill', value: 3200, weight: 1,
    pill: { effect: 'realm', realm: 'zhuji' },
    desc: '凝聚靈氣、助練氣大圓滿修士突破築基的靈丹，丹香清冽。',
  },
  'jiangchen-dan': {
    name: '降塵丹', ids: uniq(['jiangchen-dan', 'jiangchen dan', '降塵丹', '降尘丹']), unit: '顆', type: 'pill', value: 3200, weight: 1,
    pill: { effect: 'neili', amount: 8000 },
    desc: '洗滌雜質、穩固金丹的珍貴丹藥，對金丹修士大有裨益。',
  },
  'butian-dan': {
    name: '補天丹', ids: uniq(['butian-dan', 'butian dan', '補天丹', '补天丹']), unit: '顆', type: 'pill', value: 3200, weight: 1,
    pill: { effect: 'neili', amount: 12000 },
    desc: '傳說能補全受損靈根、修復經脈的無上靈丹，價值連城。',
  },
};

// 鎮派秘笈的備援定義直接沿用 fanren-arts.js 的 FANREN_BOOKS，不再另寫一份。
const MANUALS = Object.fromEntries(['bixie-shenlei', 'wuzi-tongxinmo'].map((id) => {
  const manual = FANREN_BOOKS[`${id}-manual`];
  return [`${id}-manual`, {
    ...manual,
    ids: uniq([...(manual?.ids || []), `${id}-manual`, `${id} manual`]),
    value: manual?.value ?? 22000,
  }];
}));

export const FANREN_CORE_ITEMS = Object.freeze({
  ...RESOURCES,
  ...TREASURES,
  ...MANUALS,
});

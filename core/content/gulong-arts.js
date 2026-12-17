// 古龍新武學與秘笈（v81）：嫁衣神功、明玉功、移花接玉。
// 天外飛仙／小李飛刀／靈犀一指已有 related-arts.js 定義與秘笈，這裡沿用不重造。
// 由 gulong-extra.js 的 applyGulongExtras() 呼叫，將技能併入 skills、秘笈併入 w-fengyun 物品。
import skills from './skills.js';

export const GULONG_ARTS = {
  'jiayi-shengong': {
    name: '嫁衣神功', type: 'special', cats: ['unarmed', 'force', 'parry'], breakthrough: 16, dazuo: 1.35,
    desc: '燕南天賴以縱橫武林的內家神功，真氣磅礡如江河；相傳練至深處，能將自身功力如嫁衣般轉予他人，捨己成人之際亦破而後立。',
    actions: [
      '$N雙掌一合，周身真氣如赤霞般湧起，使出「嫁衣神功」的「嫁衣真氣」，沛然內力直壓$n的$l！',
      '$N肩頭微沉，氣走百脈，一股陽和真力自掌心透出，「嫁衣神功」的「捨身嫁衣」挾著無匹勁風拍向$n的$l！',
      '$N深吸一口氣，衣袂無風自鼓，「嫁衣神功」的「破而後立」真氣層層推出，逼得$n連退數步！',
    ],
    parryMsgs: [
      '$n橫臂一擋，體內「嫁衣神功」真氣自然流轉，將這一擊卸向一旁。',
    ],
    performs: {
      p1: { name: '嫁衣真氣', kind: 'damage', mult: 2.7, cost: 65, minLevel: 60, msg: '{HIY}$N雙掌一合，周身真氣如赤霞湧起，使出「嫁衣神功」的絕招「嫁衣真氣」，沛然內力直取$n的$l！{NOR}' },
      p2: { name: '破而後立', kind: 'aoe', mult: 1.8, cost: 95, minLevel: 80, msg: '{HIY}$N衣袂無風自鼓，真氣自百脈迸發，「嫁衣神功」的絕招「破而後立」如怒濤般掃向四周！{NOR}' },
    },
  },
  'mingyu-gong': {
    name: '明玉功', type: 'special', cats: ['unarmed', 'force', 'parry'], breakthrough: 17, dazuo: 1.4,
    desc: '移花宮不傳之秘，內息澄明如冰玉，愈運愈冷、愈冷愈堅；相傳練至第九重，容顏不老、真氣不竭，舉手投足皆帶明玉清輝。',
    actions: [
      '$N指尖凝起一層清冷玉光，使出「明玉功」的「明玉真氣」，寒氣如練射向$n的$l！',
      '$N袖袂輕揚，周身浮現一層薄如蟬翼的玉色光暈，「明玉功」的「冰心玉骨」陰勁直透$n的$l！',
      '$N足尖輕點，內息如冰輪流轉，「明玉功」的「玉碎冰心」凝氣成霜，罩向$n的$l！',
    ],
    parryMsgs: [
      '$n身前浮起一層玉色光幕，以「明玉功」的陰柔真氣化去這一擊。',
    ],
    performs: {
      p1: { name: '明玉真氣', kind: 'damage', mult: 2.8, cost: 70, minLevel: 60, msg: '{HIY}$N指尖凝起清冷玉光，使出「明玉功」的絕招「明玉真氣」，寒氣如練直射$n的$l！{NOR}' },
      p2: { name: '玉碎冰心', kind: 'aoe', mult: 1.9, cost: 100, minLevel: 80, msg: '{HIY}$N雙袖一振，明玉真氣凝氣成霜，「明玉功」的絕招「玉碎冰心」如碎玉飛雪罩向四周！{NOR}' },
    },
  },
  'yihua-jieyu': {
    name: '移花接玉', type: 'special', cats: ['unarmed', 'parry'],
    desc: '移花宮鎮宮絕學，以柔克剛、借力打力；能將對手攻來的勁力如移花接玉般轉向，令其自食其果。',
    actions: [
      '$N掌勢一引，使出「移花接玉」的「移花接玉」，將$n的招式帶向一旁，反手拍向$n的$l！',
      '$N手腕輕轉，使出「移花接玉」的「接玉還花」，借著來勢一引一送，勁風反撲$n的$l！',
      '$N身形如花影輕移，「移花接玉」的「花影迷蹤」讓$n招式落空，掌風已印向$n的$l！',
    ],
    parryMsgs: [
      '$n雙掌一引，以「移花接玉」的借力之法將這一擊帶開，順勢反震回去。',
    ],
    performs: {
      p1: { name: '移花接玉', kind: 'damage', mult: 2.6, cost: 60, minLevel: 60, msg: '{HIY}$N掌勢一引，以「移花接玉」的絕招「移花接玉」帶偏$n攻勢，反手一掌拍向$n的$l！{NOR}' },
      p2: { name: '接玉還花', kind: 'multi', hits: 3, mult: 0.95, cost: 90, minLevel: 80, msg: '{HIY}$N雙掌連環引帶，使出「移花接玉」的絕招「接玉還花」，三道借來的勁力從不同方向回敬$n！{NOR}' },
    },
  },
};

export const GULONG_BOOKS = {
  'jiayi-shengong-manual': {
    name: '《嫁衣神功》秘笈', unit: '本',
    ids: ['jiayi manual', 'jiayi shengong manual', '嫁衣神功秘笈', '嫁衣神功', '《嫁衣神功》秘笈'],
    type: 'book', book: { skill: 'jiayi-shengong', max: 150 }, value: 16000, weight: 1,
    desc: '燕南天手錄的嫁衣神功心法，紙頁泛黃卻透著一股灼熱真氣；末頁寫著「捨得一身功力，方能破而後立」。研讀可修習嫁衣神功。',
  },
  'mingyu-gong-manual': {
    name: '《明玉功》秘笈', unit: '本',
    ids: ['mingyu manual', 'mingyu gong manual', '明玉功秘笈', '明玉功', '《明玉功》秘笈'],
    type: 'book', book: { skill: 'mingyu-gong', max: 150 }, value: 18000, weight: 1,
    desc: '移花宮珍藏的明玉功秘笈，絹面觸手生寒，翻開時似有玉光流轉；記載著明玉功九重境界與冰心玉骨的運息之法。研讀可修習明玉功。',
  },
  'yihua-jieyu-manual': {
    name: '《移花接玉》掌譜', unit: '本',
    ids: ['yihua manual', 'yihua jieyu manual', '移花接玉掌譜', '移花接玉', '《移花接玉》掌譜'],
    type: 'book', book: { skill: 'yihua-jieyu', max: 150 }, value: 15000, weight: 1,
    desc: '移花宮掌法圖譜，圖中兩道身影一引一送，將對手來勢轉向反擊；旁註「借力者不費力，移花者自接玉」。研讀可修習移花接玉。',
  },
};

let installed = false;

export function installGulongArts(zone) {
  for (const [id, def] of Object.entries(GULONG_ARTS)) {
    if (!skills[id]) skills[id] = def;
  }
  if (zone && typeof zone === 'object') {
    zone.items ||= {};
    for (const [id, item] of Object.entries(GULONG_BOOKS)) {
      if (!zone.items[id]) zone.items[id] = item;
    }
  }
  installed = true;
  return { skills, books: GULONG_BOOKS };
}

export function gulongArtsInstalled() {
  return installed;
}

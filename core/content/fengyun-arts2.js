// 風雲補遺新武學與秘笈（v93）：如來神掌、魔刀、創刀、斷情七絕、驚寂刀法。
// 由 fengyun-stories2.js 的 applyFengyunStories2() 呼叫 installFengyunArts2() 注入 skills 與 w-fengyun 物品。
import skills from './skills.js';

export const FENGYUN_ARTS2 = {
  'rulai-shenzhang': {
    name: '如來神掌', type: 'special', cats: ['unarmed', 'force', 'parry'], breakthrough: 18, dazuo: 1.4,
    desc: '無雙城護法高僧一脈的佛門絕學，掌勢如佛祖拈花、佛光普照；修至深處，萬佛朝宗，掌力可籠罩四方。',
    actions: [
      '$N雙掌合十，掌心泛起一層柔和金光，如來神掌的佛力緩緩推向$n的$l！',
      '$N一步踏出，掌影如蓮花綻放，一式「佛光初現」直取$n的$l！',
      '$N口誦佛號，一掌自天而降，如來神掌的雄渾掌力壓向$n的$l！',
    ],
    parryMsgs: ['$n雙掌一合，如來神掌的佛光流轉，將這一招輕輕化去。'],
    performs: {
      p1: { name: '佛光初現', kind: 'damage', mult: 2.85, cost: 70, minLevel: 60, msg: '{HIY}$N雙掌合十，掌心綻出萬道金光，一式「佛光初現」直取$n的$l！{NOR}' },
      p2: { name: '萬佛朝宗', kind: 'aoe', mult: 1.95, cost: 105, minLevel: 85, msg: '{HIY}$N凌空而起，掌影化作漫天佛陀，一式「萬佛朝宗」如佛光普照般罩向四周！{NOR}' },
    },
  },
  'modao': {
    name: '魔刀', type: 'special', cats: ['blade', 'parry'], breakthrough: 19, dazuo: 1.45,
    desc: '第一邪皇所創的魔道刀法，刀勢詭異狠絕，刀光如血；每出一刀，刀意便侵蝕心神一分，以魔心馭刀，方成魔刀。',
    actions: [
      '$N眼神一沉，$w帶著一股陰冷刀風斜劈而出，魔刀刀意直逼$n的$l！',
      '$N身形一晃，$w如鬼魅般自$n意想不到的角度斬向$l！',
      '$N低吼一聲，$w上泛起一層暗紅血光，魔刀刀勢暴漲，直取$n的$l！',
    ],
    parryMsgs: ['$n$w橫架，魔刀刀意一轉，將這一招的勁力導入地下。'],
    performs: {
      p1: { name: '魔刀一出', kind: 'damage', mult: 3.0, cost: 75, minLevel: 65, msg: '{HIR}$N$w高舉，暗紅刀光衝天而起，一式「魔刀一出」直劈$n的$l！{NOR}' },
      p2: { name: '魔刀噬心', kind: 'aoe', mult: 2.05, cost: 110, minLevel: 90, msg: '{HIR}$N周身魔氣暴湧，$w化作一片血色刀幕，一式「魔刀噬心」罩向四周！{NOR}' },
    },
  },
  'chuangdao': {
    name: '創刀', type: 'special', cats: ['blade', 'parry'], breakthrough: 18, dazuo: 1.4,
    desc: '刀皇自創的刀道，不拘成法、刀隨心轉；以創意馭刀，每一刀都是前所未有，令對手無從預判。',
    actions: [
      '$N手腕一翻，$w走出一個匪夷所思的弧度，創刀刀意直取$n的$l！',
      '$N$w忽左忽右，刀路全無章法，卻又渾然天成，削向$n的$l！',
      '$N眼神一亮，$w順著心意斜劃而出，創刀刀光流轉，劃向$n的$l！',
    ],
    parryMsgs: ['$n$w隨手一轉，創刀刀意如水順勢，將這一招卸開。'],
    performs: {
      p1: { name: '創刀', kind: 'damage', mult: 2.85, cost: 70, minLevel: 60, msg: '{HIY}$N$w斜指，刀路別開生面，一式「創刀」自不可思議的角度斬向$n的$l！{NOR}' },
      p2: { name: '刀隨心轉', kind: 'aoe', mult: 1.95, cost: 105, minLevel: 85, msg: '{HIY}$N心念電轉，$w隨著心意迴旋飛舞，一式「刀隨心轉」刀光罩向四周！{NOR}' },
    },
  },
  'duanqing-qijue': {
    name: '斷情七絕', type: 'special', cats: ['blade', 'parry'], breakthrough: 18, dazuo: 1.4,
    desc: '刀皇斷情絕愛所創的七絕刀法，以斷情之心馭刀，七刀連環、一刀比一刀絕；刀無情，人亦無情。',
    actions: [
      '$N$w橫斬，刀光冷硬如鐵，斷情七絕的刀意直切$n的$l！',
      '$N面上毫無表情，$w卻快如電閃，一連三刀削向$n的$l！',
      '$N$w斜挑，刀鋒上似有一層薄霜，斷情刀意直透$n的$l！',
    ],
    parryMsgs: ['$n$w橫於胸前，斷情七絕的守勢冷硬如冰，將這一招硬生生格住。'],
    performs: {
      p1: { name: '斷情', kind: 'damage', mult: 2.95, cost: 75, minLevel: 65, msg: '{HIC}$N$w一顫，刀光如秋水般冷冽，一式「斷情」無情斬向$n的$l！{NOR}' },
      p2: { name: '七絕', kind: 'aoe', mult: 2.0, cost: 110, minLevel: 90, msg: '{HIC}$N$w連揮七記，七道冷冽刀光首尾相接，一式「七絕」罩向四周！{NOR}' },
    },
  },
  'jingji-daofa': {
    name: '驚寂刀法', type: 'special', cats: ['blade', 'parry'], breakthrough: 18, dazuo: 1.4,
    desc: '驚寂崖上領悟的刀法，刀出無聲、寂靜如死；真正的殺意不在喧囂，而在對手聽見刀聲之前。',
    actions: [
      '$N$w無聲無息地遞出，驚寂刀法隱於一片死寂之中，削向$n的$l！',
      '$N足尖一點，$w如一片落葉般飄向$n的$l，刀鋒卻冷冽刺骨！',
      '$N$w一轉，刀光靜如止水，卻在剎那間逼近$n的$l！',
    ],
    parryMsgs: ['$n$w一橫，驚寂刀法的守勢無聲無息，將這一招消弭於無形。'],
    performs: {
      p1: { name: '驚寂', kind: 'damage', mult: 2.9, cost: 70, minLevel: 60, msg: '{HIC}$N$w無聲遞出，一式「驚寂」在寂靜中直刺$n的$l！{NOR}' },
      p2: { name: '寂滅', kind: 'aoe', mult: 1.95, cost: 105, minLevel: 85, msg: '{HIC}$N$w一揮，刀光如夜幕降臨，一式「寂滅」無聲罩向四周！{NOR}' },
    },
  },
};

export const FENGYUN_BOOKS2 = {
  'rulai-shenzhang-manual': {
    name: '《如來神掌》秘笈', ids: ['rulai manual', 'buddha palm manual', '如來神掌', '如來神掌秘笈'], unit: '冊',
    type: 'book', book: { skill: 'rulai-shenzhang', max: 150 }, value: 17000, weight: 1,
    desc: '無雙城護法高僧珍藏的佛門掌法秘笈，首頁繪著一尊拈花佛像，內載佛光初現、萬佛朝宗等絕學。',
  },
  'modao-manual': {
    name: '《魔刀》秘笈', ids: ['modao manual', 'demon blade manual', '魔刀', '魔刀秘笈'], unit: '冊',
    type: 'book', book: { skill: 'modao', max: 150 }, value: 18000, weight: 1,
    desc: '第一邪皇所遺魔道刀譜，字裡行間透著血氣；修習者須以魔心馭刀，否則恐為刀意所噬。',
  },
  'chuangdao-manual': {
    name: '《創刀》刀譜', ids: ['chuangdao manual', 'creation blade manual', '創刀', '創刀刀譜'], unit: '冊',
    type: 'book', book: { skill: 'chuangdao', max: 150 }, value: 16000, weight: 1,
    desc: '刀皇自創刀道的刀譜，頁上只有寥寥數語：「刀無定法，隨心而創。」其餘盡是空白，留待習者自悟。',
  },
  'duanqing-qijue-manual': {
    name: '《斷情七絕》刀譜', ids: ['duanqing manual', 'seven absolutes manual', '斷情七絕', '斷情七絕刀譜'], unit: '冊',
    type: 'book', book: { skill: 'duanqing-qijue', max: 150 }, value: 16500, weight: 1,
    desc: '刀皇斷情絕愛所悟的七絕刀法，刀譜上每個字都像用刀尖刻成，冷硬無情。',
  },
  'jingji-daofa-manual': {
    name: '《驚寂刀法》刀譜', ids: ['jingji manual', 'silent blade manual', '驚寂刀法', '驚寂刀譜'], unit: '冊',
    type: 'book', book: { skill: 'jingji-daofa', max: 150 }, value: 17000, weight: 1,
    desc: '驚寂崖上流傳的刀法，譜頁以細沙寫成，風過即散；所載刀勢無聲無息，殺意盡藏於寂靜之中。',
  },
};

let installed = false;

export function installFengyunArts2(zone) {
  for (const [id, def] of Object.entries(FENGYUN_ARTS2)) {
    if (!skills[id]) skills[id] = def;
  }
  if (zone && typeof zone === 'object') {
    zone.items ||= {};
    for (const [id, item] of Object.entries(FENGYUN_BOOKS2)) {
      if (!zone.items[id]) zone.items[id] = item;
    }
  }
  installed = true;
  return { skills, books: FENGYUN_BOOKS2 };
}

export function fengyunArts2Installed() {
  return installed;
}

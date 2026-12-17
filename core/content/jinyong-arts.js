// 金庸補遺新武學與秘笈（v84）：金蛇劍法、藥王神篇、冰蠶毒掌、神照經、夫妻刀法、胡家刀法、苗家劍法、百花錯拳。
// 由 jinyong-extra.js 的 applyJinyongExtras() 呼叫，技能併入 skills，秘笈併入 w-xiake 物品。
import skills from './skills.js';

export const JINYONG_ARTS = {
  'jinshe-jianfa': {
    name: '金蛇劍法', type: 'special', cats: ['sword', 'dodge', 'parry'], breakthrough: 16, dazuo: 1.35,
    desc: '金蛇郎君夏雪宜自金蛇秘笈所悟的詭奇劍法，劍走偏鋒、蜿蜒如蛇，時而貼地游走，時而凌空倒刺，令人捉摸不定。',
    actions: [
      '$N手腕一抖，$w如金蛇吐信，劍尖抖出三點寒星，直取$n的$l！',
      '$N身形一矮，$w貼地游走，忽地自不可思議的角度反撩$n的$l！',
      '$N足尖輕點，劍光蜿蜒盤旋，$w如金蛇纏身般繞向$n的$l！',
    ],
    dodgeMsgs: ['$n身形如金蛇游走，金蛇劍法施展開來，$N這一招竟擦著衣角落空。'],
    parryMsgs: ['$n金蛇劍勢一轉，$w如蛇身盤繞，將這一招卸向一旁。'],
    performs: {
      p1: { name: '金蛇吐信', kind: 'damage', mult: 2.75, cost: 65, minLevel: 60, msg: '{HIY}$N劍走偏鋒，$w抖出點點金芒，一式「金蛇吐信」直刺$n的$l！{NOR}' },
      p2: { name: '金蛇盤舞', kind: 'aoe', mult: 1.85, cost: 95, minLevel: 80, msg: '{HIY}$N身形盤旋，$w化作一道金色蛇影，一式「金蛇盤舞」罩向四周！{NOR}' },
    },
  },
  'yaowang-shenpian': {
    name: '藥王神篇', type: 'special', cats: ['unarmed', 'force', 'parry'], breakthrough: 15, dazuo: 1.3,
    desc: '毒手藥王一脈的醫毒雙修心法，以藥氣御真氣，既可救人，亦可制敵；程靈素以此篇療傷解毒、克敵制勝。',
    actions: [
      '$N指間彈出一縷藥香，真氣隨之送入$n的$l，看似輕柔卻暗藏藥力！',
      '$N袖中飛出數枚藥丸，落地化作一團藥霧，籠向$n的$l！',
    ],
    parryMsgs: ['$n藥氣流轉，藥王神篇的柔勁輕描淡寫地化去這一招的勁力。'],
    performs: {
      p1: { name: '藥王真氣', kind: 'damage', mult: 2.35, cost: 60, minLevel: 55, msg: '{HIG}$N運起「藥王神篇」真氣，藥香四溢，一式「藥王真氣」拍向$n的$l。{NOR}' },
      p2: { name: '七心海棠', kind: 'aoe', mult: 1.8, cost: 90, minLevel: 80, msg: '{HIY}$N指間七點紅光一閃，一式「七心海棠」藥毒齊發，罩向四周！{NOR}' },
    },
  },
  'bingcan-duzhang': {
    name: '冰蠶毒掌', type: 'special', cats: ['unarmed', 'force', 'parry'], breakthrough: 17, dazuo: 1.35,
    desc: '游坦之誤練冰蠶奇毒所成的陰寒掌力，掌風所至寒氣透骨，中者如墜冰窟、經脈僵凝。',
    actions: [
      '$N掌心泛起一層青白寒氣，一掌拍向$n的$l，掌風未至已凍得人牙關打顫！',
      '$N雙掌一錯，冰蠶寒毒隨真氣湧出，直侵$n的$l！',
    ],
    parryMsgs: ['$n掌緣凝起一層薄冰，硬生生將這一招凍得一滯。'],
    performs: {
      p1: { name: '冰蠶寒掌', kind: 'damage', mult: 2.9, cost: 70, minLevel: 65, msg: '{HIC}$N雙掌一合，冰蠶寒毒凝於掌心，一式「冰蠶寒掌」印向$n的$l！{NOR}' },
      p2: { name: '寒毒噬心', kind: 'aoe', mult: 1.9, cost: 100, minLevel: 85, msg: '{HIC}$N周身寒氣暴漲，一式「寒毒噬心」如冰潮般捲向四周！{NOR}' },
    },
  },
  'shenzhao-jing': {
    name: '神照經', type: 'special', cats: ['unarmed', 'force', 'parry'], breakthrough: 17, dazuo: 1.45,
    desc: '丁典以神照經起死回生、內息生生不息；其真氣渾厚綿長，既能療傷續命，亦能反震來敵。',
    actions: [
      '$N神照真氣流轉周身，一掌挾著一股溫和卻綿長的內勁拍向$n的$l！',
      '$N低誦經文，真氣自丹田湧出，如潮水般湧向$n的$l！',
    ],
    parryMsgs: ['$n神照真氣自然流轉，神照經的內勁將這一招化得如泥牛入海。'],
    performs: {
      p1: { name: '神照真氣', kind: 'damage', mult: 2.55, cost: 70, minLevel: 65, msg: '{HIG}$N運起「神照經」無上內功，真氣綿綿不絕，一式「神照真氣」拍向$n的$l。{NOR}' },
      p2: { name: '照心一擊', kind: 'damage', mult: 2.9, cost: 90, minLevel: 85, msg: '{HIY}$N神照真氣凝於一掌，一式「照心一擊」直取$n的$l！{NOR}' },
    },
  },
  'fuqi-daofa': {
    name: '夫妻刀法', type: 'special', cats: ['blade', 'parry'], breakthrough: 15, dazuo: 1.3,
    desc: '林玉龍與任飛燕夫妻所創的合擊刀法，二人刀勢一剛一柔、互為表裡，單人使來亦綿密無間。',
    actions: [
      '$N$w斜劈而出，刀勢剛猛，正是夫妻刀法中的「夫唱」，直取$n的$l！',
      '$N$w輕靈迴旋，刀光如燕，正是夫妻刀法中的「婦隨」，削向$n的$l！',
    ],
    parryMsgs: ['$n$w一橫一豎，夫妻刀法的守勢綿密得潑水不入。'],
    performs: {
      p1: { name: '夫唱婦隨', kind: 'damage', mult: 2.65, cost: 60, minLevel: 55, msg: '{HIY}$N$w一剛一柔，兩道刀光交錯而出，一式「夫唱婦隨」罩向$n的$l！{NOR}' },
      p2: { name: '鴛鴦雙飛', kind: 'aoe', mult: 1.75, cost: 90, minLevel: 75, msg: '{HIY}$N身法輕盈，$w化作兩道鴛鴦刀影，一式「鴛鴦雙飛」飛旋四周！{NOR}' },
    },
  },
  'hujia-daofa': {
    name: '胡家刀法', type: 'special', cats: ['blade', 'parry'], breakthrough: 16, dazuo: 1.35,
    desc: '遼東胡家世代相傳的刀法，招式古樸厚重、後發先至，胡一刀與胡斐皆以此刀法名震江湖。',
    actions: [
      '$N$w一沉，刀鋒自下而上反撩，正是胡家刀法的「海底撈月」，直取$n的$l！',
      '$N踏步橫刀，$w帶著一股遼東風雪般的豪氣劈向$n的$l！',
    ],
    parryMsgs: ['$n$w橫架，胡家刀法的守招沉穩如山。'],
    performs: {
      p1: { name: '胡家快刀', kind: 'damage', mult: 2.7, cost: 65, minLevel: 60, msg: '{HIY}$N$w連斬三記，一式「胡家快刀」快如閃電，直取$n的$l！{NOR}' },
      p2: { name: '風雪刀幕', kind: 'aoe', mult: 1.8, cost: 95, minLevel: 80, msg: '{HIY}$N$w舞成一片刀幕，一式「風雪刀幕」如遼東風雪鋪天蓋地罩向四周！{NOR}' },
    },
  },
  'miaojia-jianfa': {
    name: '苗家劍法', type: 'special', cats: ['sword', 'parry'], breakthrough: 16, dazuo: 1.35,
    desc: '「打遍天下無敵手」苗人鳳的苗家劍法，劍勢堂堂正正、大開大闔，一招「提撩劍白鶴舒翅」名震天下。',
    actions: [
      '$N$w平平刺出，劍勢堂皇，正是苗家劍法的「白鶴舒翅」，直取$n的$l！',
      '$N劍尖一挑，$w自中宮直進，沉穩凌厲地刺向$n的$l！',
    ],
    parryMsgs: ['$n$w中宮一立，苗家劍法的守勢堂堂正正，將這一招擋在門外。'],
    performs: {
      p1: { name: '白鶴舒翅', kind: 'damage', mult: 2.75, cost: 65, minLevel: 60, msg: '{HIY}$N$w一展，劍勢如白鶴舒翅，一式「白鶴舒翅」直取$n的$l！{NOR}' },
      p2: { name: '苗家劍幕', kind: 'aoe', mult: 1.85, cost: 95, minLevel: 80, msg: '{HIY}$N$w連揮，劍光如幕，一式「苗家劍幕」層層疊疊罩向四周！{NOR}' },
    },
  },
  'baohua-cuoquan': {
    name: '百花錯拳', type: 'special', cats: ['unarmed', 'parry', 'dodge'], breakthrough: 15, dazuo: 1.3,
    desc: '陳家洛於回疆所悟的拳法，融百家拳術於一爐，似是而非、錯中有對，令對手難以捉摸。',
    actions: [
      '$N拳勢一變，似掌非掌、似拳非拳，正是百花錯拳的「錯中有對」，直取$n的$l！',
      '$N身形一晃，拳風自側面詭異地拐向$n的$l！',
    ],
    dodgeMsgs: ['$n身形一錯，百花錯拳的步法似左實右，$N這一招竟走了個空。'],
    parryMsgs: ['$n拳勢一錯，百花錯拳的守招似守實攻，將這一招帶偏。'],
    performs: {
      p1: { name: '百花錯拳', kind: 'damage', mult: 2.65, cost: 60, minLevel: 55, msg: '{HIY}$N拳掌並用，一式「百花錯拳」似真似幻，直取$n的$l！{NOR}' },
      p2: { name: '錯中有對', kind: 'aoe', mult: 1.8, cost: 90, minLevel: 75, msg: '{HIY}$N身形錯落，拳影如百花齊放，一式「錯中有對」罩向四周！{NOR}' },
    },
  },
};

export const JINYONG_BOOKS = {
  'jinshe-mijian': {
    name: '《金蛇秘笈》', ids: ['jinshe mijian', 'golden snake manual', '金蛇秘笈', '金蛇郎君秘笈'], unit: '冊',
    type: 'book', book: { skill: 'jinshe-jianfa', max: 150 }, value: 16000, weight: 1,
    desc: '金蛇郎君夏雪宜留下的武學秘笈，內載金蛇劍法、金蛇錐法與破解溫家五老的種種法門；紙頁泛黃，字跡卻鋒利如劍。',
  },
  'yaowang-dujing': {
    name: '《藥王神篇・毒經》', ids: ['yaowang manual', 'yaowang dujing', '藥王神篇', '毒經', '藥谷毒經'], unit: '冊',
    type: 'book', book: { skill: 'yaowang-shenpian', max: 150 }, value: 14000, weight: 1,
    desc: '毒手藥王一脈的醫毒寶典，記載天下奇毒與解方；程靈素隨身攜帶，既能救人於垂死，也能殺人於無形。',
  },
  'bingcan-manual': {
    name: '《冰蠶毒掌秘笈》', ids: ['bingcan manual', 'ice silkworm manual', '冰蠶毒掌', '冰蠶秘笈'], unit: '冊',
    type: 'book', book: { skill: 'bingcan-duzhang', max: 150 }, value: 15000, weight: 1,
    desc: '記載冰蠶奇毒與寒毒掌力修練之法的殘篇，字裡行間透著刺骨寒意。',
  },
  'shenzhao-jing': {
    name: '《神照經》', ids: ['shenzhao jing', 'divine illumination scripture', '神照經', '神照真經'], unit: '冊',
    type: 'book', book: { skill: 'shenzhao-jing', max: 150 }, value: 18000, weight: 1,
    desc: '丁典以性命守護的無上內功經文，傳說修成者真氣生生不息，可起死回生。',
  },
  'fuqi-daofa-manual': {
    name: '《夫妻刀法》', ids: ['fuqi daofa', 'couple blade manual', '夫妻刀法', '夫妻刀譜'], unit: '冊',
    type: 'book', book: { skill: 'fuqi-daofa', max: 150 }, value: 13000, weight: 1,
    desc: '林玉龍與任飛燕夫妻合創的刀法秘譜，扉頁題著「仁者無敵」四字。',
  },
  'hujia-daofa-manual': {
    name: '《胡家刀法》', ids: ['hujia daofa', 'hu family blade manual', '胡家刀法', '胡家刀譜'], unit: '冊',
    type: 'book', book: { skill: 'hujia-daofa', max: 150 }, value: 15000, weight: 1,
    desc: '遼東胡家祖傳刀譜，刀勢古樸厚重，胡一刀父子皆以此名震江湖。',
  },
  'miaojia-jianfa-manual': {
    name: '《苗家劍法》', ids: ['miaojia jianfa', 'miao family sword manual', '苗家劍法', '苗家劍譜'], unit: '冊',
    type: 'book', book: { skill: 'miaojia-jianfa', max: 150 }, value: 15000, weight: 1,
    desc: '「打遍天下無敵手」苗人鳳的劍法秘譜，一招一式堂堂正正，毫無花巧。',
  },
  'baohua-cuoquan-manual': {
    name: '《百花錯拳》', ids: ['baohua cuoquan', 'hundred flowers fist manual', '百花錯拳', '百花錯拳譜'], unit: '冊',
    type: 'book', book: { skill: 'baohua-cuoquan', max: 150 }, value: 14000, weight: 1,
    desc: '陳家洛融會百家拳術所創的拳譜，看似錯亂，實則錯中有對、變化無窮。',
  },
};

let installed = false;

export function installJinyongArts(zone) {
  for (const [id, def] of Object.entries(JINYONG_ARTS)) {
    if (!skills[id]) skills[id] = def;
  }
  if (zone && typeof zone === 'object') {
    zone.items ||= {};
    for (const [id, item] of Object.entries(JINYONG_BOOKS)) {
      if (!zone.items[id]) zone.items[id] = item;
    }
  }
  installed = true;
  return { skills, books: JINYONG_BOOKS };
}

export function jinyongArtsInstalled() {
  return installed;
}

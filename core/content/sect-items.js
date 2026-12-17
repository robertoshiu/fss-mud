// 門派物品與師父裝備：40 個新門派各 4 件（兵器／防具／秘笈／信物）＋舊 13 派補件，
// 以及 53 位入門師父（40 新派＋舊 9 異界派＋星團 4 派）的 MASTER_GEAR。
// 物品 id 一律「區域/本地 id」，本地 id 以門派 id 開頭，方便對照。
// installSectItems(zones) 由 core/content/index.js 在 installSects 之後呼叫：
//   - 把 SECT_ITEMS 注入 zones[zoneId].items[localKey]（既有同名物品衝突會報錯；可重複呼叫）
//   - 依 MASTER_GEAR 補师父裝備：新 NPC 三件全上；其餘只補缺（不覆蓋原本的兵器／防具），信物一律補上不重複
//   - 缺少參照的物品或 NPC 會丟出明確錯誤。

import { SECT_GEAR } from './sect-gear.js';
import { RELATED_ITEMS } from './related-arts.js';
import { RANK2_PLAN } from './rank2-plan.js';
import { EXTRA_SECT_ITEMS } from './extra-sects.js';

export const SECT_ITEMS = {
  // ============================================================
  // 東方故事（w-eastern）
  // ============================================================
  // 白象寺：無念大師的佛門武學，以念珠為兵器、袈裟護身。
  'w-eastern/baixiang-beads': {
    name: '白象念珠',
    ids: ['baixiang prayer beads', 'prayer beads', '念珠', '白象念珠'],
    unit: '串',
    desc: '白象寺武僧修習拳掌時纏於腕間的烏木念珠，珠粒沉實，揮出時帶著一股檀香勁風。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 26 },
    req: { realm: 'zhuji' },
    value: 6000,
    weight: 2,
  },
  'w-eastern/baixiang-kasaya': {
    name: '白象袈裟',
    ids: ['baixiang kasaya', 'kasaya', '袈裟', '白象袈裟'],
    unit: '件',
    desc: '白象寺武僧所披的赭黃袈裟，內襯細麻，走動時衣角翻飛如白象揚鼻。',
    type: 'armor',
    armor: { slot: 'body', ac: 9 },
    req: { realm: 'lianqi' },
    value: 4200,
    weight: 2,
  },
  'w-eastern/baixiang-manual': {
    name: '《白象心法》',
    ids: ['baixiang manual', 'book', 'manual', '白象心法'],
    unit: '冊',
    desc: '白象寺歷代口傳的吐納心法，以「象步沉穩、鼻息綿長」為要訣，練成後內息渾厚如負山。',
    type: 'book',
    book: { skill: 'baixiang-force', max: 120 },
    value: 9000,
    weight: 1,
  },
  'w-eastern/baixiang-token': {
    name: '白象佛珠',
    ids: ['baixiang token', 'buddhist beads', '佛珠', '白象佛珠'],
    unit: '串',
    desc: '白象寺方丈授予護寺武僧的佛珠信物，每顆珠上皆刻一頭負經白象。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 天朝禁衛：於蘭兼毅座下拱衛天朝的精銳。
  'w-eastern/tianchao-spear': {
    name: '天朝長槍',
    ids: ['tianchao spear', 'long spear', '長槍', '天朝長槍'],
    unit: '把',
    desc: '天朝禁衛制式長槍，槍桿以老松木浸油製成，槍尖寒光凜凜，陣前平舉時如林如牆。',
    type: 'weapon',
    weapon: { skill: 'staff', damage: 28 },
    req: { realm: 'zhuji' },
    value: 6800,
    weight: 4,
  },
  'w-eastern/tianchao-armor': {
    name: '禁衛甲',
    ids: ['imperial guard armor', 'guard armor', '禁衛甲'],
    unit: '件',
    desc: '天朝禁衛的魚鱗鐵甲，胸前綴著金烏紋鐵片，既能擋刀劍又便於列陣轉向。',
    type: 'armor',
    armor: { slot: 'body', ac: 10 },
    req: { realm: 'lianqi' },
    value: 5200,
    weight: 4,
  },
  'w-eastern/tianchao-manual': {
    name: '《天朝心法》',
    ids: ['tianchao manual', 'book', 'manual', '天朝心法'],
    unit: '冊',
    desc: '禁衛營中傳習的內功心訣，講究「氣沉丹田、勢如山嶽」，長期習練可穩固下盤、久戰不疲。',
    type: 'book',
    book: { skill: 'tianchao-force', max: 130 },
    value: 9500,
    weight: 1,
  },
  'w-eastern/tianchao-token': {
    name: '禁衛腰牌',
    ids: ['guard waist token', 'waist token', '腰牌', '禁衛腰牌'],
    unit: '面',
    desc: '天朝禁衛懸在腰間的銅質腰牌，正面刻「天朝禁衛」，背面記著所屬營隊與編號。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 雪亭鏢局：走遍天朝南北的鏢行，一柄厚背刀保得鏢銀平安。
  'w-eastern/xueting-blade': {
    name: '雪亭厚背刀',
    ids: ['xueting broadblade', 'broadblade', '厚背刀', '雪亭厚背刀'],
    unit: '把',
    desc: '雪亭鏢局鏢師佩用的厚背短刀，刀身寬厚、重心沉穩，最適合在狹路與劫匪近身相搏。',
    type: 'weapon',
    weapon: { skill: 'blade', damage: 27 },
    req: { realm: 'zhuji' },
    value: 6400,
    weight: 4,
  },
  'w-eastern/xueting-garb': {
    name: '鏢師勁裝',
    ids: ['escort garb', 'escort uniform', '勁裝', '鏢師勁裝'],
    unit: '件',
    desc: '雪亭鏢局發給鏢師的深青短打勁裝，袖口束緊、腰間加厚，趕路時利落，動手時也不礙身法。',
    type: 'armor',
    armor: { slot: 'body', ac: 9 },
    req: { realm: 'lianqi' },
    value: 4300,
    weight: 2,
  },
  'w-eastern/xueting-manual': {
    name: '《雪亭心法》',
    ids: ['xueting manual', 'book', 'manual', '雪亭心法'],
    unit: '冊',
    desc: '雪亭鏢局世代相傳的鏢師心法，行氣如踏雪無聲，久練能養足腳力與耐力。',
    type: 'book',
    book: { skill: 'xueting-force', max: 120 },
    value: 9000,
    weight: 1,
  },
  'w-eastern/xueting-token': {
    name: '雪亭鏢旗',
    ids: ['xueting escort flag', 'escort flag', '鏢旗', '雪亭鏢旗'],
    unit: '面',
    desc: '繡著「雪亭」二字的青底鏢旗，插在鏢車上可令沿途綠林知道這是雪亭鏢局保的鏢。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // ============================================================
  // 異想世界（w-dream）
  // ============================================================
  // 天劍派：以心御劍的劍道宗門。
  'w-dream/tianjian-sword': {
    name: '天劍',
    ids: ['tianjian sword', 'heaven sword', '天劍'],
    unit: '把',
    desc: '天劍派掌門所賜的細長古劍，劍身薄如秋水，出鞘時龍吟清越，須以心念馭之方能發揮全力。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 28 },
    req: { realm: 'zhuji' },
    value: 7000,
    weight: 3,
  },
  'w-dream/tianjian-robe': {
    name: '天劍道袍',
    ids: ['tianjian robe', 'daoist robe', '道袍', '天劍道袍'],
    unit: '件',
    desc: '以月白細絹裁成的道袍，襟口繡著一柄小劍，行動時衣袂飄然，頗有出塵之意。',
    type: 'armor',
    armor: { slot: 'body', ac: 9 },
    req: { realm: 'lianqi' },
    value: 4200,
    weight: 2,
  },
  'w-dream/tianjian-manual': {
    name: '《天劍心法》',
    ids: ['tianjian manual', 'book', 'manual', '天劍心法'],
    unit: '冊',
    desc: '天劍派入門心法，先教「心靜如止水」，再教「意動則劍生」，字裡行間盡是御劍之思。',
    type: 'book',
    book: { skill: 'tianjian-force', max: 130 },
    value: 9500,
    weight: 1,
  },
  'w-dream/tianjian-token': {
    name: '天劍令',
    ids: ['tianjian token', 'sword token', '天劍令'],
    unit: '面',
    desc: '天劍派頒給內門弟子的劍形銅令，令上刻著「以心御劍」四字。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 皇極門：龍青雲一脈的拳掌傳承，以皇極驚天拳聞名。
  'w-dream/huangji-gauntlets': {
    name: '皇極拳套',
    ids: ['huangji gauntlets', 'knuckles', '拳套', '皇極拳套'],
    unit: '副',
    desc: '皇極門練拳用的鯊皮拳套，指節處襯著薄鐵片，既能護手，也讓拳風更顯凌厲。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 27 },
    req: { realm: 'zhuji' },
    value: 6800,
    weight: 2,
  },
  'w-dream/huangji-robe': {
    name: '皇極戰袍',
    ids: ['huangji robe', 'battle robe', '戰袍', '皇極戰袍'],
    unit: '件',
    desc: '皇極門弟子對練時所穿的玄黑戰袍，肩背處以金線繡著一圈皇極圖紋。',
    type: 'armor',
    armor: { slot: 'body', ac: 10 },
    req: { realm: 'lianqi' },
    value: 4800,
    weight: 3,
  },
  'w-dream/huangji-manual': {
    name: '《皇極真氣秘笈》',
    ids: ['huangji manual', 'book', 'manual', '皇極真氣'],
    unit: '冊',
    desc: '皇極門真氣運行法門，主張將周身勁力聚於一點、再如驚雷般爆發，與皇極驚天拳相輔相成。',
    type: 'book',
    book: { skill: 'huangji-force', max: 130 },
    value: 9800,
    weight: 1,
  },
  'w-dream/huangji-token': {
    name: '皇極令牌',
    ids: ['huangji token', 'command token', '令牌', '皇極令牌'],
    unit: '面',
    desc: '皇極門門內通行令牌，烏鐵鑄成，正面浮雕皇極印記，見令如見門主。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 江津武館：江津一帶的詠春武館，木人樁前練黐手、養生功。
  'w-dream/jiangjin-gloves': {
    name: '詠春拳套',
    ids: ['jiangjin gloves', 'wing chun gloves', '拳套', '詠春拳套'],
    unit: '副',
    desc: '江津武館學徒練詠春時戴的軟皮拳套，掌指處纏著細麻布，專練黐手聽勁。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 26 },
    req: { realm: 'zhuji' },
    value: 6000,
    weight: 2,
  },
  'w-dream/jiangjin-uniform': {
    name: '江津練功服',
    ids: ['jiangjin uniform', 'training uniform', '練功服', '江津練功服'],
    unit: '件',
    desc: '武館統一發放的灰藍練功服，衣料厚實吸汗，蹲馬步、打套路都自在。',
    type: 'armor',
    armor: { slot: 'body', ac: 8 },
    req: { realm: 'lianqi' },
    value: 3600,
    weight: 2,
  },
  'w-dream/jiangjin-manual': {
    name: '《詠春養生功》秘笈',
    ids: ['jiangjin manual', 'book', 'manual', '詠春養生功'],
    unit: '冊',
    desc: '江津武館的內功講義，以詠春「中線」之理帶動氣血，練拳之餘也能調養筋骨。',
    type: 'book',
    book: { skill: 'yongchun-force', max: 120 },
    value: 9000,
    weight: 1,
  },
  'w-dream/jiangjin-token': {
    name: '江津武館徽',
    ids: ['jiangjin badge', 'dojo badge', '武館徽', '江津武館徽'],
    unit: '枚',
    desc: '江津武館的銅質館徽，正面是木人樁圖樣，背面刻著「以武立身」。',
    type: 'misc',
    value: 2800,
    weight: 1,
  },

  // ============================================================
  // 再戰江湖（w-jianghu）
  // ============================================================
  // 嵩山派：五嶽盟主所在，寒冰真氣與大嵩陽手威震江湖。
  'w-jianghu/songshan-frost-sword': {
    name: '嵩山寒冰劍',
    ids: ['songshan frost sword', 'frost sword', '寒冰劍', '嵩山寒冰劍'],
    unit: '把',
    desc: '嵩山派弟子佩劍，劍身泛著一層冷白寒光，運起寒冰真氣時劍脊似有薄霜凝結。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 30 },
    req: { realm: 'zhuji' },
    value: 6400,
    weight: 4,
  },
  'w-jianghu/songshan-taihao-garb': {
    name: '嵩山太保勁裝',
    ids: ['songshan taihao garb', 'taihao garb', '太保勁裝', '嵩山太保勁裝'],
    unit: '件',
    desc: '嵩山十三太保行走江湖時所穿的深灰勁裝，內裡襯著軟甲片，外觀仍是尋常武袍。',
    type: 'armor',
    armor: { slot: 'body', ac: 13 },
    req: { realm: 'zhuji' },
    value: 5600,
    weight: 3,
  },
  'w-jianghu/songshan-manual': {
    name: '《寒冰真氣秘笈》',
    ids: ['songshan manual', 'book', 'manual', '寒冰真氣'],
    unit: '冊',
    desc: '嵩山派寒冰真氣的較完整抄本，將行氣路線與「寒而不僵、凝而不滯」的要領寫得比坊間心訣更細。',
    type: 'book',
    book: { skill: 'hanbing-zhenqi', max: 135 },
    value: 9500,
    weight: 1,
  },
  'w-jianghu/songshan-token': {
    name: '嵩山鐵令',
    ids: ['songshan iron token', 'iron token', '鐵令', '嵩山鐵令'],
    unit: '面',
    desc: '嵩山派發給外門弟子的鐵令，正面鑄著嵩山三峰，背面烙有左盟主的令字。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 日月神教：黑木崖上的日月神教，吸星大法與教眾令行禁止。
  'w-jianghu/riyue-shortsword': {
    name: '黑木崖短劍',
    ids: ['heimu shortsword', 'blackwood sword', '短劍', '黑木崖短劍'],
    unit: '把',
    desc: '日月神教教眾慣用的短劍，劍鞘烏黑不反光，適合夜行偷襲與崖道近戰。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 30 },
    req: { realm: 'zhuji' },
    value: 6500,
    weight: 3,
  },
  'w-jianghu/riyue-robe': {
    name: '黑木崖袍',
    ids: ['heimu robe', 'blackwood robe', '黑木崖袍'],
    unit: '件',
    desc: '日月神教教眾的玄黑長袍，領口與袖緣繡著暗紅日紋，夜色中幾乎看不出蹤影。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 5200,
    weight: 3,
  },
  'w-jianghu/riyue-manual': {
    name: '《吸星大法秘笈》',
    ids: ['riyue manual', 'book', 'manual', '吸星大法'],
    unit: '冊',
    desc: '日月神教珍藏的吸星大法抄本，首頁便寫著「當今之世，能與此功相抗者寥寥」，字跡狂放。',
    type: 'book',
    book: { skill: 'xixing-dafa', max: 135 },
    value: 9800,
    weight: 1,
  },
  'w-jianghu/riyue-token': {
    name: '黑木令',
    ids: ['heimu token', 'blackwood token', '黑木令'],
    unit: '面',
    desc: '黑木崖傳令用的烏木令牌，正面刻日月，背面刻「千秋萬載」四字。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 衡山派：瀟湘山水間的琴劍名門，莫大先生的胡琴與劍齊名。
  'w-jianghu/hengshan-qin-sword': {
    name: '瀟湘琴劍',
    ids: ['xiaoxiang qin sword', 'qin sword', '琴劍', '瀟湘琴劍'],
    unit: '把',
    desc: '衡山派名匠所鑄的細身琴劍，劍身狹長如琴絃，出劍時嗡嗡作響，似有琴音相和。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 29 },
    req: { realm: 'zhuji' },
    value: 6400,
    weight: 3,
  },
  'w-jianghu/hengshan-green-robe': {
    name: '衡山青衫',
    ids: ['hengshan green robe', 'green robe', '青衫', '衡山青衫'],
    unit: '件',
    desc: '衡山派弟子慣穿的青布長衫，衣擺繡著幾竿瀟湘竹，行走山道間輕便又不起眼。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 5000,
    weight: 2,
  },
  'w-jianghu/hengshan-manual': {
    name: '《衡山心法》',
    ids: ['hengshan manual', 'book', 'manual', '衡山心法'],
    unit: '冊',
    desc: '衡山派內功心法，取瀟湘水雲之韻，行氣如琴絃震盪，綿長而不絕。',
    type: 'book',
    book: { skill: 'hengshan-force', max: 130 },
    value: 9200,
    weight: 1,
  },
  'w-jianghu/hengshan-token': {
    name: '瀟湘琴譜',
    ids: ['xiaoxiang score', 'qin score', '琴譜', '瀟湘琴譜'],
    unit: '卷',
    desc: '衡山派代代相傳的手抄琴譜，譜中暗藏衡山劍法的進退節奏，非本門弟子難以參透。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 恆山派：全是女尼的北嶽劍派，恆山劍法與天紳倒懸沉穩剛健。
  'w-jianghu/hengshan2-sword': {
    name: '恆山梵音劍',
    ids: ['hengshan fanin sword', 'fanin sword', '梵音劍', '恆山梵音劍'],
    unit: '把',
    desc: '恆山派女尼佩劍，劍身修長素淨，揮動時劍風清越，宛如梵唱。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 29 },
    req: { realm: 'zhuji' },
    value: 6300,
    weight: 3,
  },
  'w-jianghu/hengshan2-robe': {
    name: '恆山緇衣',
    ids: ['hengshan ziyi robe', 'ziyi robe', '緇衣', '恆山緇衣'],
    unit: '件',
    desc: '恆山派女尼所穿的深灰緇衣，布質樸素厚實，腰間以同色布帶束緊，行動間不帶半點煙火氣。',
    type: 'armor',
    armor: { slot: 'body', ac: 13 },
    req: { realm: 'zhuji' },
    value: 5200,
    weight: 2,
  },
  'w-jianghu/hengshan2-manual': {
    name: '《恆山心法》',
    ids: ['hengshan2 manual', 'nunnery manual', 'book', '恆山心法'],
    unit: '冊',
    desc: '恆山派內功心法，以靜制動、以柔克剛，行氣時如見性峰上的雲霧缓缓流轉。',
    type: 'book',
    book: { skill: 'hengshan2-force', max: 130 },
    value: 9200,
    weight: 1,
  },
  'w-jianghu/hengshan2-token': {
    name: '恆山令',
    ids: ['hengshan2 token', 'north peak token', '恆山令'],
    unit: '面',
    desc: '恆山派掌門信物，青銅鑄成，令面刻著見性峰與一朵白蓮。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 泰山派：東嶽道門，劍法以「岱宗如何」與十八盤聞名。
  'w-jianghu/taishan-daizong-sword': {
    name: '泰山岱宗劍',
    ids: ['taishan daizong sword', 'daizong sword', '岱宗劍', '泰山岱宗劍'],
    unit: '把',
    desc: '泰山派名劍，劍身寬厚古樸，劍格刻著「岱宗」二字，舞動時沉穩如山岳壓頂。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 30 },
    req: { realm: 'zhuji' },
    value: 6500,
    weight: 4,
  },
  'w-jianghu/taishan-jade-robe': {
    name: '泰山玉皇道袍',
    ids: ['taishan jade robe', 'jade emperor robe', '玉皇道袍', '泰山玉皇道袍'],
    unit: '件',
    desc: '泰山派道人於玉皇頂參與大典時所穿的道袍，青底繡金，衣擺繡著十八盤石階。',
    type: 'armor',
    armor: { slot: 'body', ac: 13 },
    req: { realm: 'zhuji' },
    value: 5200,
    weight: 3,
  },
  'w-jianghu/taishan-manual': {
    name: '《泰山心法》',
    ids: ['taishan manual', 'book', 'manual', '泰山心法'],
    unit: '冊',
    desc: '泰山派內功心法，講究「穩紮穩打、步步登高」，氣行週身如攀十八盤，越練越見根基。',
    type: 'book',
    book: { skill: 'taishan-force', max: 130 },
    value: 9200,
    weight: 1,
  },
  'w-jianghu/taishan-token': {
    name: '泰山令',
    ids: ['taishan token', 'mt tai token', '泰山令'],
    unit: '面',
    desc: '泰山派掌門令牌，正面刻五嶽真形圖中的東嶽，背面刻「岱宗」二字。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 青城派：青城天下幽，松風劍法與摧心掌陰柔莫測。
  'w-jianghu/qingcheng-sword': {
    name: '青城松風劍',
    ids: ['qingcheng pine sword', 'pine wind sword', '松風劍', '青城松風劍'],
    unit: '把',
    desc: '青城派弟子佩劍，劍身細長微彎，出劍時如松濤拂面，看似輕柔實則暗藏殺機。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 28 },
    req: { realm: 'zhuji' },
    value: 6000,
    weight: 3,
  },
  'w-jianghu/qingcheng-robe': {
    name: '青城松紋道袍',
    ids: ['qingcheng pine robe', 'pine pattern robe', '松紋道袍', '青城松紋道袍'],
    unit: '件',
    desc: '青城派弟子所穿的青灰道袍，衣料織著松針暗紋，山風穿林時遠看幾乎與松影融為一體。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 4800,
    weight: 2,
  },
  'w-jianghu/qingcheng-manual': {
    name: '《青城心法》',
    ids: ['qingcheng manual', 'book', 'manual', '青城心法'],
    unit: '冊',
    desc: '青城派內功心法，取青城幽谷之氣，行氣綿密陰柔，配合松風劍法更顯詭奇。',
    type: 'book',
    book: { skill: 'qingcheng-force', max: 130 },
    value: 9200,
    weight: 1,
  },
  'w-jianghu/qingcheng-token': {
    name: '青城令',
    ids: ['qingcheng token', 'green city token', '青城令'],
    unit: '面',
    desc: '青城派掌門余滄海所授的銅令，正面刻著青城山門，背面刻「松風」二字。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // ============================================================
  // 俠客古道（w-xiake）
  // ============================================================
  // 少林派：嵩山少林，羅漢伏魔神功與七十二絕技名震天下。
  'w-xiake/shaolin-beads': {
    name: '少林鐵念珠',
    ids: ['shaolin iron beads', 'iron prayer beads', '鐵念珠', '少林鐵念珠'],
    unit: '串',
    desc: '少林武僧練功用的鐵念珠，每顆皆有龍眼大小，握在掌中沉甸甸的，也能用來砸穴迎敵。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 30 },
    req: { realm: 'zhuji' },
    value: 7200,
    weight: 3,
  },
  'w-xiake/shaolin-warrior-robe': {
    name: '少林武僧袍',
    ids: ['shaolin warrior robe', 'warrior monk robe', '武僧袍', '少林武僧袍'],
    unit: '件',
    desc: '少林武僧日常練武所穿的灰布僧袍，肩肘處加縫了一層厚布，耐磨耐扯。',
    type: 'armor',
    armor: { slot: 'body', ac: 13 },
    req: { realm: 'zhuji' },
    value: 6200,
    weight: 2,
  },
  'w-xiake/shaolin-manual': {
    name: '《羅漢伏魔秘笈》',
    ids: ['shaolin manual', 'luohan manual', 'book', '羅漢伏魔'],
    unit: '冊',
    desc: '少林羅漢堂傳下的伏魔神功抄本，較坊間秘本多出十八幅行氣圖，圖旁註著梵漢對照的口訣。',
    type: 'book',
    book: { skill: 'luohan-fumo', max: 140 },
    value: 9800,
    weight: 1,
  },
  'w-xiake/shaolin-token': {
    name: '少林佛珠',
    ids: ['shaolin bead token', 'buddha beads', '佛珠', '少林佛珠'],
    unit: '串',
    desc: '少林寺頒給有功武僧的菩提佛珠，珠面磨得溫潤，串繩上繫著一枚小小的羅漢銅牌。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 逍遙派：無崖子一脈，小無相功與天山折梅手變幻無方。
  'w-xiake/xiaoyao-jade-ring': {
    name: '逍遙寒玉指環',
    ids: ['xiaoyao jade ring', 'cold jade ring', '寒玉指環', '逍遙寒玉指環'],
    unit: '枚',
    desc: '逍遙派以寒玉雕成的指環，戴在指上觸手冰涼，運起小無相功時寒氣自指尖透出。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 30 },
    req: { realm: 'zhuji' },
    value: 7500,
    weight: 1,
  },
  'w-xiake/xiaoyao-cloud-robe': {
    name: '逍遙雲紋道袍',
    ids: ['xiaoyao cloud robe', 'cloud robe', '雲紋道袍', '逍遙雲紋道袍'],
    unit: '件',
    desc: '逍遙派弟子所穿的月白道袍，衣上繡著流雲紋，迎風走動時翩然若仙。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 6400,
    weight: 2,
  },
  'w-xiake/xiaoyao-manual': {
    name: '《小無相功秘笈》',
    ids: ['xiaoyao manual', 'xiaowuxiang manual', 'book', '小無相功'],
    unit: '冊',
    desc: '逍遙派鎮派內功的全本抄錄，較殘卷多出「無相」與「有相」兩章的詳細註解。',
    type: 'book',
    book: { skill: 'xiaowuxiang-gong', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-xiake/xiaoyao-token': {
    name: '逍遙令',
    ids: ['xiaoyao token', 'carefree token', '逍遙令'],
    unit: '面',
    desc: '逍遙派掌門信物，白玉雕成，正面刻著「逍遙」二字，背面刻著一卷雲紋。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 明教：光明頂上的明教，聖火令與九陽真經並稱鎮教之寶。
  'w-xiake/mingjiao-bronze-token': {
    name: '聖火銅令',
    ids: ['bronze fire token', 'sacred fire token', '聖火銅令'],
    unit: '面',
    desc: '明教仿聖火令所鑄的銅令，令面刻著火焰紋，質地雖不及真令，卻也沉手得很。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 31 },
    req: { realm: 'jindan' },
    value: 7800,
    weight: 2,
  },
  'w-xiake/mingjiao-flame-robe': {
    name: '明教火袍',
    ids: ['mingjiao flame robe', 'flame robe', '火袍', '明教火袍'],
    unit: '件',
    desc: '明教教眾的赤紅長袍，衣襟繡著一簇躍動的聖火，在光明頂的日光下格外醒目。',
    type: 'armor',
    armor: { slot: 'body', ac: 13 },
    req: { realm: 'zhuji' },
    value: 6600,
    weight: 3,
  },
  'w-xiake/mingjiao-manual': {
    name: '《九陽真經》手抄本',
    ids: ['mingjiao manual', 'jiuyang manuscript', 'book', '九陽真經'],
    unit: '冊',
    desc: '明教高手手抄的九陽真經，字跡端正，首章寫著「他強由他強，清風拂山崗」。',
    type: 'book',
    book: { skill: 'jiuyang-shengong', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-xiake/mingjiao-token': {
    name: '聖火令旗',
    ids: ['sacred fire flag', 'fire flag', '令旗', '聖火令旗'],
    unit: '面',
    desc: '明教香主以上才能持有的令旗，黑底紅火，旗角繡著「光明」二字。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 丐幫：天下第一大幫，降龍十八掌與打狗棒法名揚四海。
  'w-xiake/gaibang-wristguards': {
    name: '丐幫降龍護腕',
    ids: ['gaibang wristguards', 'dragon wristguards', '護腕', '丐幫降龍護腕'],
    unit: '副',
    desc: '丐幫弟子練降龍掌時纏在腕上的厚布護腕，掌心處補了一層牛皮，拍擊時更顯沉猛。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 30 },
    req: { realm: 'zhuji' },
    value: 7200,
    weight: 2,
  },
  'w-xiake/gaibang-shortgarb': {
    name: '丐幫青布短打',
    ids: ['gaibang short garb', 'short garb', '短打', '丐幫青布短打'],
    unit: '件',
    desc: '丐幫弟子慣穿的青布短打，衣上補丁雖多卻洗得乾淨，腰間繫著一條粗麻繩。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 5600,
    weight: 2,
  },
  'w-xiake/gaibang-manual': {
    name: '《混元一氣功秘笈》',
    ids: ['gaibang manual', 'hunyuan manual', 'book', '混元一氣功'],
    unit: '冊',
    desc: '丐幫長老口述、幫中弟子手錄的混元一氣功，講究「一氣流行、百脈俱通」，頁角沾著酒漬。',
    type: 'book',
    book: { skill: 'gaibang-force', max: 140 },
    value: 9800,
    weight: 1,
  },
  'w-xiake/gaibang-token': {
    name: '丐幫布袋',
    ids: ['gaibang sack', 'beggar sack', '布袋', '丐幫布袋'],
    unit: '只',
    desc: '丐幫弟子隨身攜帶的粗布布袋，袋口以麻繩紮緊，袋面繡著幫中袋數的記號。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 桃花島：黃藥師的東海仙島，落英神劍與奇門五行無所不精。
  'w-xiake/taohua-falling-sword': {
    name: '桃花落英劍',
    ids: ['taohua falling sword', 'falling blossom sword', '落英劍', '桃花落英劍'],
    unit: '把',
    desc: '桃花島弟子佩劍，劍身輕薄，劍柄纏著淡粉絲絛，舞動時劍光繽紛如落英漫天。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 31 },
    req: { realm: 'jindan' },
    value: 8000,
    weight: 3,
  },
  'w-xiake/taohua-island-robe': {
    name: '桃花島衫',
    ids: ['taohua island robe', 'peach island robe', '桃花島衫'],
    unit: '件',
    desc: '桃林間裁成的青碧長衫，衣擺繡著幾片桃花，海風一吹便帶起淡淡花香。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 6400,
    weight: 2,
  },
  'w-xiake/taohua-manual': {
    name: '《九陰真經》手錄',
    ids: ['taohua manual', 'jiuyin manuscript', 'book', '九陰真經'],
    unit: '冊',
    desc: '桃花島主手錄的九陰真經下卷，字句間夾著不少批註，想是黃藥師多年研讀的心得。',
    type: 'book',
    book: { skill: 'jiuyin-zhenjing', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-xiake/taohua-token': {
    name: '桃花玉簫',
    ids: ['taohua jade flute', 'peach jade flute', '桃花玉簫'],
    unit: '管',
    desc: '以桃花島玉石琢磨而成的短簫，簫聲清幽，簫身刻著「碧海潮生」四字。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 靈鷲宮：天山縹緲峰上的靈鷲宮，生死符與天山六陽掌震懾三十六洞七十二島。
  'w-xiake/lingjiu-cold-ring': {
    name: '靈鷲玄冰指環',
    ids: ['lingjiu ice ring', 'ice ring', '玄冰指環', '靈鷲玄冰指環'],
    unit: '枚',
    desc: '靈鷲宮以天山寒玉磨成的指環，戴之寒氣入骨，運起生死符手法時指端凝霜。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 31 },
    req: { realm: 'jindan' },
    value: 8200,
    weight: 1,
  },
  'w-xiake/lingjiu-palace-robe': {
    name: '靈鷲宮袍',
    ids: ['lingjiu palace robe', 'palace robe', '宮袍', '靈鷲宮袍'],
    unit: '件',
    desc: '靈鷲宮宮人所穿的玄紫長袍，衣領滾著一圈白狐毛，袖口繡有靈鷲展翅紋。',
    type: 'armor',
    armor: { slot: 'body', ac: 13 },
    req: { realm: 'zhuji' },
    value: 6800,
    weight: 2,
  },
  'w-xiake/lingjiu-manual': {
    name: '《靈鷲心法》',
    ids: ['lingjiu manual', 'book', 'manual', '靈鷲心法'],
    unit: '冊',
    desc: '靈鷲宮內功心法，以寒氣養脈、以靜功馭勁，與生死符及天山折梅手同出一源。',
    type: 'book',
    book: { skill: 'lingjiu-force', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-xiake/lingjiu-token': {
    name: '靈鷲令牌',
    ids: ['lingjiu token', 'palace token', '令牌', '靈鷲令牌'],
    unit: '面',
    desc: '靈鷲宮號令三十六洞七十二島的令牌，玄鐵鑄成，正面浮雕一頭展翅靈鷲。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 五毒教：苗疆五毒教，金蠍尾鞭與五毒神掌令人聞風喪膽。
  'w-xiake/wudu-scorpion-whip': {
    name: '蠍尾鞭',
    ids: ['scorpion tail whip', 'scorpion whip', '蠍尾鞭'],
    unit: '條',
    desc: '五毒教馴蠍人所用的細長軟鞭，鞭梢綴著一枚淬毒鐵鉤，收放時宛如金蠍翹尾。',
    type: 'weapon',
    weapon: { skill: 'whip', damage: 30 },
    req: { realm: 'zhuji' },
    value: 7200,
    weight: 2,
  },
  'w-xiake/wudu-sect-robe': {
    name: '五毒教袍',
    ids: ['wudu sect robe', 'five poison robe', '五毒教袍'],
    unit: '件',
    desc: '五毒教教眾的彩繡長袍，袖口與衣襟上繡著蜈蚣、毒蛇、蠍子、壁虎、蟾蜍五毒圖樣。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 6200,
    weight: 2,
  },
  'w-xiake/wudu-manual': {
    name: '《五毒心法》',
    ids: ['wudu manual', 'five poison manual', 'book', '五毒心法'],
    unit: '冊',
    desc: '五毒教內功心法，以毒氣逆行經脈、以藥力護住心脈，修習時須佐以本教解藥。',
    type: 'book',
    book: { skill: 'wudu-force', max: 140 },
    value: 9800,
    weight: 1,
  },
  'w-xiake/wudu-token': {
    name: '五毒令',
    ids: ['wudu token', 'five poison token', '五毒令'],
    unit: '面',
    desc: '五毒教教主頒下的五彩銅令，令面五毒環繞，見令者須聽其調遣。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 全真教（俠客古道）：丘處機所在的全真教，先天功為鎮教內功。
  'w-xiake/xiake-quanzhen-star-sword': {
    name: '全真七星劍',
    ids: ['quanzhen seven star sword', 'seven star sword', '七星劍', '全真七星劍'],
    unit: '把',
    desc: '全真教弟子按天罡北斗陣位所佩的長劍，劍脊嵌著七枚銅星，結陣時劍光呼應。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 31 },
    req: { realm: 'jindan' },
    value: 7800,
    weight: 3,
  },
  'w-xiake/xiake-quanzhen-purple-robe': {
    name: '全真七星道袍',
    ids: ['quanzhen seven star robe', 'seven star robe', '七星道袍', '全真七星道袍'],
    unit: '件',
    desc: '全真教道人於重大法會所穿的紫金道袍，衣背繡著太極與北斗七星。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 6600,
    weight: 2,
  },
  'w-xiake/xiake-quanzhen-manual': {
    name: '《先天功》手抄本',
    ids: ['quanzhen manual', 'xiantian manuscript', 'book', '先天功'],
    unit: '冊',
    desc: '全真教門人手抄的先天功，較重陽祖師所傳心訣多出幾段丘處機的練功批註。',
    type: 'book',
    book: { skill: 'xiantian-gong', max: 140 },
    value: 9800,
    weight: 1,
  },
  'w-xiake/xiake-quanzhen-token': {
    name: '全真教令',
    ids: ['quanzhen token', 'quanzhen order token', '全真教令'],
    unit: '面',
    desc: '全真教掌教所授的銅令，正面刻「全真」二字，背面刻重陽祖師的「活死人墓」詩句。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // ============================================================
  // 風雲城（w-fengyun）
  // ============================================================
  // 無雙城：獨孤一方的無雙城，無雙劍法名動風雲江湖。
  'w-fengyun/wushuang-sword': {
    name: '無雙劍',
    ids: ['wushuang sword', 'peerless sword', '無雙劍'],
    unit: '把',
    desc: '無雙城城主佩劍，劍身寒光如水，劍格鑄著古篆「無雙」二字，出鞘時隱隱有風雷之聲。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 32 },
    req: { realm: 'jindan' },
    value: 8200,
    weight: 4,
  },
  'w-fengyun/wushuang-battle-robe': {
    name: '無雙戰袍',
    ids: ['wushuang battle robe', 'peerless robe', '無雙戰袍'],
    unit: '件',
    desc: '無雙城精銳所穿的玄青戰袍，內襯薄鐵鱗片，腰間繫著一枚無雙城徽。',
    type: 'armor',
    armor: { slot: 'body', ac: 13 },
    req: { realm: 'zhuji' },
    value: 6600,
    weight: 3,
  },
  'w-fengyun/wushuang-manual': {
    name: '《無雙心法》',
    ids: ['wushuang manual', 'peerless manual', 'book', '無雙心法'],
    unit: '冊',
    desc: '無雙城不外傳的內功心法，講究「劍無雙、氣無雙、心無雙」，行氣剛猛凌厲。',
    type: 'book',
    book: { skill: 'wushuang-force', max: 135 },
    value: 10000,
    weight: 1,
  },
  'w-fengyun/wushuang-token': {
    name: '無雙令',
    ids: ['wushuang token', 'peerless token', '無雙令'],
    unit: '面',
    desc: '無雙城城主令牌，玄鐵鑄造，正面刻「無雙」二字，背面刻著風雲際會的圖樣。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 金獅鏢局：風雲城中的金獅鏢局，金獅鏢旗所到之處綠林賣三分薄面。
  'w-fengyun/jinshi-blade': {
    name: '金獅厚背刀',
    ids: ['golden lion broadblade', 'lion broadblade', '金獅厚背刀'],
    unit: '把',
    desc: '金獅鏢局總鏢頭的厚背大刀，刀身鐫著一頭蹲伏金獅，沉重厚實，一刀劈落有如獅撲。',
    type: 'weapon',
    weapon: { skill: 'blade', damage: 30 },
    req: { realm: 'zhuji' },
    value: 7600,
    weight: 4,
  },
  'w-fengyun/jinshi-garb': {
    name: '金獅鏢師服',
    ids: ['golden lion escort garb', 'lion escort garb', '鏢師服', '金獅鏢師服'],
    unit: '件',
    desc: '金獅鏢局鏢師的赭黃短打，胸前繡著金色獅頭，衣料厚實，趕鏢時沾了風沙也不顯舊。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 6200,
    weight: 2,
  },
  'w-fengyun/jinshi-manual': {
    name: '《金獅心法》',
    ids: ['jinshi manual', 'golden lion manual', 'book', '金獅心法'],
    unit: '冊',
    desc: '金獅鏢局歷代總鏢頭修習的內功心法，講究「氣沉腰馬、勢如獅踞」，最利久戰與負重。',
    type: 'book',
    book: { skill: 'jinshi-force', max: 130 },
    value: 9800,
    weight: 1,
  },
  'w-fengyun/jinshi-token': {
    name: '金獅鏢旗',
    ids: ['golden lion escort flag', 'lion flag', '金獅鏢旗'],
    unit: '面',
    desc: '金獅鏢局的鏢旗，金線繡成的一頭雄獅踏著祥雲，是風雲城綠林最認得的記號。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 中華閣（正派）：無名所傳的劍道與中華劍心。
  'w-fengyun/zhonghua-sword': {
    name: '中華清風劍',
    ids: ['zhonghua sword', 'clear wind sword', '中華清風劍', '清風劍'],
    unit: '把',
    desc: '中華閣弟子所佩的長劍，劍身薄如秋水，出鞘時只聞一縷清風，劍格刻著「中華」二字。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 34 },
    req: { realm: 'jindan' },
    value: 8400,
    weight: 4,
  },
  'w-fengyun/zhonghua-robe': {
    name: '中華閣青衫',
    ids: ['zhonghua robe', 'azure scholar robe', '中華閣青衫', '青衫'],
    unit: '件',
    desc: '中華閣弟子所穿的素青長衫，衣料輕軟卻經劍氣淬煉，袖口繡著一線竹紋。',
    type: 'armor',
    armor: { slot: 'body', ac: 13 },
    req: { realm: 'zhuji' },
    value: 6800,
    weight: 3,
  },
  'w-fengyun/zhonghua-manual': {
    name: '《中華劍心》',
    ids: ['zhonghua manual', 'sword heart manual', 'book', '中華劍心'],
    unit: '冊',
    desc: '無名留在中華閣窗前的劍道心法手稿，以茶水寫成，字跡疏淡；翻開卻似有萬千劍影映入眼簾。',
    type: 'book',
    book: { skill: 'zhonghua-force', max: 135 },
    value: 10000,
    weight: 1,
  },
  'w-fengyun/zhonghua-token': {
    name: '中華閣令',
    ids: ['zhonghua token', 'zhonghua seal', '中華閣令'],
    unit: '面',
    desc: '中華閣的竹製令牌，正面刻「無名」二字，背面刻著「得無名者得天下」——令牌主人卻只守著一閣清風。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 無神絕宮（反派）：絕無神的不滅金身與無神絕功。
  'w-fengyun/wushen-war-gauntlets': {
    name: '無神戰拳',
    ids: ['wushen war gauntlets', 'wushen gauntlet', '無神戰拳', '絕宮拳套'],
    unit: '副',
    desc: '無神絕宮以寒鐵與金霞砂鍛成的戰拳，拳面隱現暗金紋路；運起無神絕功時，拳風可裂金石。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 35 },
    req: { realm: 'jindan' },
    value: 8600,
    weight: 3,
  },
  'w-fengyun/wushen-heavy-armor': {
    name: '無神絕宮重甲',
    ids: ['wushen heavy armor', 'wushen cuirass', '無神絕宮重甲', '絕宮重甲'],
    unit: '件',
    desc: '以東海寒鐵層層鍛叠的重甲，胸甲正中鑄著一張猙獰鬼面；沉重非常，卻能承受劈山裂石之擊。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 7200,
    weight: 5,
  },
  'w-fengyun/wushen-golden-manual': {
    name: '《無神金身訣》',
    ids: ['wushen golden manual', 'immortal body manual', 'book', '無神金身訣'],
    unit: '冊',
    desc: '無神絕宮的不傳護體心法，封面以金漆書《無神金身訣》五字；每頁都留著絕無神以指力刻下的行氣要訣。',
    type: 'book',
    book: { skill: 'bumie-jinshen', max: 135 },
    value: 10200,
    weight: 1,
  },
  'w-fengyun/wushen-palace-token': {
    name: '無神絕宮令',
    ids: ['wushen palace token', 'wushen order token', '無神絕宮令', '絕宮令'],
    unit: '面',
    desc: '無神絕宮的玄鐵令牌，正面刻著一張鬼面，背面刻「絕宮」二字；持此令者，可自由出入絕神殿。',
    type: 'misc',
    value: 3400,
    weight: 1,
  },

  // 天門（反派）：帝釋天的聖心訣與天極劍法，破軍的破軍劍法亦歸天門。
  'w-fengyun/tianmen-star-sword': {
    name: '天門星極劍',
    ids: ['tianmen star sword', 'star extreme sword', '天門星極劍', '星極劍'],
    unit: '把',
    desc: '天門以星鐵鑄造的長劍，劍身鑲著七點星紋，出鞘時星光流轉，與天極殿穹頂星圖隱隱相應。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 36 },
    req: { realm: 'jindan' },
    value: 8800,
    weight: 4,
  },
  'w-fengyun/tianmen-star-robe': {
    name: '天門星紋戰袍',
    ids: ['tianmen star robe', 'starlight battle robe', '天門星紋戰袍', '星紋戰袍'],
    unit: '件',
    desc: '天門弟子所穿的白底星紋戰袍，袍角以銀線繡出周天星斗；夜間行走，星紋會隨月華微微發亮。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 7000,
    weight: 3,
  },
  'w-fengyun/tianmen-sacred-manual': {
    name: '《天門聖心錄》',
    ids: ['tianmen sacred manual', 'sacred heart manual', 'book', '天門聖心錄'],
    unit: '冊',
    desc: '天門歷代門主手錄的聖心訣註解，以星圖為頁、銀線為字；參悟者可得聖心流轉、生生不息之妙。',
    type: 'book',
    book: { skill: 'shengxin-jue', max: 140 },
    value: 10500,
    weight: 1,
  },
  'w-fengyun/tianmen-star-token': {
    name: '天門星令',
    ids: ['tianmen star token', 'tianmen star order', '天門星令', '星令'],
    unit: '面',
    desc: '天門的星鐵令牌，正面刻著一座旋轉的星圖，背面刻「天門」二字；持令者可見天極殿中的星光。',
    type: 'misc',
    value: 3600,
    weight: 1,
  },

  // ============================================================
  // 坦格拉美亞（w-kok）
  // ============================================================
  // 法師公會：冒險者之家裡傳授奧術冥想的法師們。
  'w-kok/arcane-star-staff': {
    name: '星輝法杖',
    ids: ['starfall staff', 'starlight staff', '法杖', '星輝法杖'],
    unit: '把',
    desc: '法師公會導師贈予高階學徒的法杖，杖頭鑲著一枚星輝石，冥想時會隨呼吸明滅。',
    type: 'weapon',
    weapon: { skill: 'spells', damage: 31 },
    req: { realm: 'jindan' },
    value: 8600,
    weight: 3,
  },
  'w-kok/arcane-robe': {
    name: '法師長袍',
    ids: ['mage robe', 'arcane robe', '法師長袍'],
    unit: '件',
    desc: '以深藍法師呢裁成的長袍，袍角繡著星軌與咒文，施法時衣袂微鼓。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 6400,
    weight: 2,
  },
  'w-kok/arcane-manual': {
    name: '《奧術冥想》手札',
    ids: ['arcane manual', 'book', 'manual', '奧術冥想'],
    unit: '冊',
    desc: '法師公會高階學徒的冥想手札，頁邊畫滿了精神集中的練習要訣與失敗記錄。',
    type: 'book',
    book: { skill: 'arcane-meditation', max: 135 },
    value: 9800,
    weight: 1,
  },
  'w-kok/arcane-token': {
    name: '法師徽章',
    ids: ['mage badge', 'arcane badge', '法師徽章'],
    unit: '枚',
    desc: '法師公會頒發的銀質徽章，徽面刻著六芒星與一本攤開的書。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 牧師公會：冒險者之家裡以聖光祝禱的牧師們。
  'w-kok/priest-staff': {
    name: '聖光權杖',
    ids: ['holy light scepter', 'holy scepter', '權杖', '聖光權杖'],
    unit: '把',
    desc: '牧師公會使用的銀白權杖，杖頂是一枚發著柔光的聖光晶石，驅邪祝禱時會亮起一圈光暈。',
    type: 'weapon',
    weapon: { skill: 'staff', damage: 31 },
    req: { realm: 'jindan' },
    value: 8600,
    weight: 3,
  },
  'w-kok/priest-robe': {
    name: '牧師白袍',
    ids: ['priest white robe', 'priest robe', '牧師白袍'],
    unit: '件',
    desc: '牧師公會發給正式牧師的素白長袍，領口與袖緣綴著金線，胸前繡有一輪聖光。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 6400,
    weight: 2,
  },
  'w-kok/priest-manual': {
    name: '《聖光祝禱秘笈》',
    ids: ['priest manual', 'book', 'manual', '聖光祝禱'],
    unit: '冊',
    desc: '牧師公會傳習的祝禱詞與導引法，教人如何以自身精神力呼應聖光、撫平傷痛。',
    type: 'book',
    book: { skill: 'priest-force', max: 135 },
    value: 9800,
    weight: 1,
  },
  'w-kok/priest-token': {
    name: '牧師徽章',
    ids: ['priest badge', 'clergy badge', '牧師徽章'],
    unit: '枚',
    desc: '牧師公會的銅質徽章，徽面刻著一雙捧著光焰的手，背面刻「願光與你同在」。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 盜賊公會（坦格拉美亞）：綠色矮人酒吧角落裡接引生面孔的盜賊們。
  'w-kok/kok-thieves-dagger': {
    name: '夜梟短匕',
    ids: ['night owl dagger', 'owl dagger', '短匕', '夜梟短匕'],
    unit: '把',
    desc: '盜賊公會接引使夜梟慣用的短匕，匕身塗著一層不反光的黑漆，尖端卻磨得雪亮。',
    type: 'weapon',
    weapon: { skill: 'blade', damage: 30 },
    req: { realm: 'zhuji' },
    value: 7800,
    weight: 2,
  },
  'w-kok/kok-thieves-garb': {
    name: '夜行衣',
    ids: ['nightwalker garb', 'night garb', '夜行衣'],
    unit: '件',
    desc: '盜賊公會發給新進成員的夜行衣，以粗麻混著黑棉織成，腰後縫著幾個暗袋。',
    type: 'armor',
    armor: { slot: 'body', ac: 11 },
    req: { realm: 'lianqi' },
    value: 5800,
    weight: 2,
  },
  'w-kok/kok-thieves-manual': {
    name: '《暗影吐納》秘笈',
    ids: ['night owl manual', 'shadow thief manual', 'book', '暗影吐納'],
    unit: '冊',
    desc: '盜賊公會前輩整理的行氣小冊，教人如何在奔走與潛伏之間調勻氣息、壓低存在感。',
    type: 'book',
    book: { skill: 'shadow-breath', max: 135 },
    value: 9800,
    weight: 1,
  },
  'w-kok/kok-thieves-token': {
    name: '盜賊徽章',
    ids: ['thief badge', 'rogue badge', '盜賊徽章'],
    unit: '枚',
    desc: '盜賊公會的暗銅徽章，正面是一隻半闔的夜梟眼，只有同道才看得出門道。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // ============================================================
  // 失落的國度（w-lost）
  // ============================================================
  // 盜賊公會（失落的國度）：渡口暗處引領新人的影匕一脈。
  'w-lost/thieves-dagger': {
    name: '影匕',
    ids: ['shadow dagger', 'shadow blade', '影匕'],
    unit: '把',
    desc: '失落盜賊公會接引人影匕的招牌匕首，匕身細薄如影，在燭火下幾乎看不見刃口。',
    type: 'weapon',
    weapon: { skill: 'blade', damage: 32 },
    req: { realm: 'jindan' },
    value: 8800,
    weight: 2,
  },
  'w-lost/thieves-cloak': {
    name: '夜行斗篷',
    ids: ['night cloak', 'shadow cloak', '夜行斗篷'],
    unit: '件',
    desc: '渡口盜賊慣披的灰黑斗篷，帽簷壓得極低，走在夜色裡只餘一抹模糊輪廓。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 6600,
    weight: 2,
  },
  'w-lost/thieves-manual': {
    name: '《暗影吐納》古卷',
    ids: ['old shadow manual', 'shadow breath scroll', 'book', '暗影吐納'],
    unit: '冊',
    desc: '失落盜賊公會傳承的暗影吐納古卷，羊皮紙已泛黃發脆，字跡細如蚊足。',
    type: 'book',
    book: { skill: 'shadow-breath', max: 135 },
    value: 9800,
    weight: 1,
  },
  'w-lost/thieves-token': {
    name: '盜賊印',
    ids: ['thief seal', 'rogue seal', '盜賊印'],
    unit: '面',
    desc: '失落盜賊公會的暗銀小印，印面刻著一枚交叉的短匕，按在密信上便是身分。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 戰士公會（失落的國度）：羅塔所屬的失落戰士公會，以巨斧與戰士鬥氣作戰。
  'w-lost/lost-warrior-axe': {
    name: '戰士巨斧',
    ids: ['warrior great axe', 'great axe', '巨斧', '戰士巨斧'],
    unit: '把',
    desc: '失落戰士公會的重型戰斧，斧刃厚闊，斧背還帶著一記破甲尖錐，揮起來虎虎生風。',
    type: 'weapon',
    weapon: { skill: 'blade', damage: 33 },
    req: { realm: 'jindan' },
    value: 9200,
    weight: 5,
  },
  'w-lost/lost-warrior-armor': {
    name: '戰士鎧',
    ids: ['warrior armor', 'fighter armor', '戰士鎧'],
    unit: '件',
    desc: '失落戰士公會的重型鎧甲，肩甲寬大、胸甲厚實，關節處以鉚釘加固，粗獷而實用。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 7400,
    weight: 4,
  },
  'w-lost/lost-warrior-manual': {
    name: '《戰士鬥氣》秘笈',
    ids: ['warrior manual', 'battle aura manual', 'book', '戰士鬥氣'],
    unit: '冊',
    desc: '失落戰士公會的鬥氣秘笈，教人將怒意與氣血凝成護體鬥氣，越戰越勇。',
    type: 'book',
    book: { skill: 'battle-aura', max: 135 },
    value: 9800,
    weight: 1,
  },
  'w-lost/lost-warrior-token': {
    name: '戰士印',
    ids: ['warrior seal', 'fighter seal', '戰士印'],
    unit: '面',
    desc: '失落戰士公會的鐵印，印面是一柄交叉的戰斧，背面刻著公會格言「力盡方休」。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 騎士公會（失落的國度）：路易所屬的失落騎士公會，以騎士長劍與誓約之力守護同伴。
  'w-lost/lost-knight-sword': {
    name: '騎士長劍',
    ids: ['knight longsword', 'holy longsword', '騎士長劍'],
    unit: '把',
    desc: '失落騎士公會的制式長劍，劍身筆直修長，劍格鑄著一對展開的銀翼。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 34 },
    req: { realm: 'jindan' },
    value: 9400,
    weight: 4,
  },
  'w-lost/lost-knight-armor': {
    name: '騎士戰鎧',
    ids: ['knight battle armor', 'holy knight armor', '騎士戰鎧'],
    unit: '件',
    desc: '失落騎士公會的銀白戰鎧，胸甲打磨得能映出人影，甲縫間刻著古老的守護誓詞。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 7600,
    weight: 5,
  },
  'w-lost/lost-knight-manual': {
    name: '《騎士誓約》',
    ids: ['knight oath', 'knight manual', 'book', '騎士誓約'],
    unit: '冊',
    desc: '失落騎士公會的誓約手冊，既是入會誓言，也是將誓言化為護體聖力的修行法門。',
    type: 'book',
    book: { skill: 'lost-knight-force', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-lost/lost-knight-token': {
    name: '騎士印',
    ids: ['knight seal', 'holy seal', '騎士印'],
    unit: '面',
    desc: '失落騎士公會的銀質小印，印面刻著盾與長劍，是按在誓約書上的憑證。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 法師公會（失落的國度）：凱瑞納所屬的失落法師公會，保存著古老的奧術冥想傳承。
  'w-lost/lost-arcane-staff': {
    name: '大法師杖',
    ids: ['archmage staff', 'arch staff', '大法師杖'],
    unit: '把',
    desc: '失落法師公會典藏的大法師杖，杖身以古木與銀絲纏繞，杖頭懸著一枚幽藍魔晶。',
    type: 'weapon',
    weapon: { skill: 'spells', damage: 33 },
    req: { realm: 'jindan' },
    value: 9000,
    weight: 3,
  },
  'w-lost/lost-arcane-robe': {
    name: '失落法師袍',
    ids: ['lost mage robe', 'relic mage robe', '失落法師袍'],
    unit: '件',
    desc: '失落法師公會的深紫長袍，袍面以銀線繡著早已失傳的古老法陣。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 6800,
    weight: 2,
  },
  'w-lost/lost-arcane-manual': {
    name: '《奧術冥想》古卷',
    ids: ['lost arcane manual', 'arcane codex', 'book', '奧術冥想'],
    unit: '冊',
    desc: '失落法師公會保存的奧術冥想古卷，以古語寫成，閱讀時需逐字對照一旁的譯註。',
    type: 'book',
    book: { skill: 'arcane-meditation', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-lost/lost-arcane-token': {
    name: '法師印',
    ids: ['mage seal', 'arcane seal', '法師印'],
    unit: '面',
    desc: '失落法師公會的秘銀小印，印面刻著一枚閉環的星陣，是公會認可身分的憑記。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // ============================================================
  // 金庸修真錄（w-xiuzhen）
  // ============================================================
  // 全真教（金庸修真錄）：王重陽所創的全真教，先天功與天罡北斗陣震古爍今。
  'w-xiuzhen/quanzhen-tiangang-sword': {
    name: '天罡全真劍',
    ids: ['tiangang quanzhen sword', 'tiangang sword', '天罡劍', '天罡全真劍'],
    unit: '把',
    desc: '全真教依天罡北斗之數所鑄的長劍，劍身鐫著星位刻度，與同門結陣時劍氣相連。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 32 },
    req: { realm: 'jindan' },
    value: 8400,
    weight: 4,
  },
  'w-xiuzhen/quanzhen-gold-robe': {
    name: '全真金絲道袍',
    ids: ['quanzhen gold robe', 'golden silk robe', '金絲道袍', '全真金絲道袍'],
    unit: '件',
    desc: '全真教高人講經時所穿的道袍，月白底上以金絲繡出雲篆，走動時流光隱隱。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 7200,
    weight: 3,
  },
  'w-xiuzhen/quanzhen-manual': {
    name: '《先天功秘笈》',
    ids: ['quanzhen manual', 'xiantian manual', 'book', '先天功'],
    unit: '冊',
    desc: '重陽祖師所傳先天功的祕本，開篇寫著「先天而天弗違」，較一般心訣更重築基養氣。',
    type: 'book',
    book: { skill: 'xiantian-gong', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-xiuzhen/quanzhen-token': {
    name: '全真令牌',
    ids: ['quanzhen token', 'chongyang token', '全真令牌'],
    unit: '面',
    desc: '全真教掌教令牌，古銅色，正面刻「全真」二字，背面刻重陽祖師的修真詩。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 少林派（金庸修真錄）：掃地僧所在的少林，易筋經與洗髓經並稱少林二寶。
  'w-xiuzhen/xiuzhen-shaolin-knuckles': {
    name: '少林羅漢指虎',
    ids: ['shaolin arhat knuckles', 'arhat knuckles', '羅漢指虎', '少林羅漢指虎'],
    unit: '副',
    desc: '少林武僧練羅漢拳與指法時套在指節上的鐵指虎，指孔內襯著軟皮，擊出時沉猛有力。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 32 },
    req: { realm: 'jindan' },
    value: 8600,
    weight: 2,
  },
  'w-xiuzhen/xiuzhen-shaolin-kasaya': {
    name: '少林藏經袈裟',
    ids: ['shaolin sutra kasaya', 'sutra kasaya', '藏經袈裟', '少林藏經袈裟'],
    unit: '件',
    desc: '少林藏經閣老僧所披的暗金袈裟，布面上織著細密的梵文經句，據說穿久能定心安神。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 8000,
    weight: 3,
  },
  'w-xiuzhen/xiuzhen-shaolin-manual': {
    name: '《易筋經》秘本',
    ids: ['shaolin manual', 'yijin manual', 'book', '易筋經'],
    unit: '冊',
    desc: '少林易筋經的完整秘本，圖文並茂，教人易筋換骨、化僵為柔，頁面已有多年翻閱的痕跡。',
    type: 'book',
    book: { skill: 'yijin-jing', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-xiuzhen/xiuzhen-shaolin-token': {
    name: '少林達摩令',
    ids: ['shaolin dharma token', 'dharma token', '達摩令', '少林達摩令'],
    unit: '面',
    desc: '少林寺頒給護經武僧的達摩令，烏木所製，正面刻一葦渡江的達摩像。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 蜀山派：清微掌門的蜀山仙劍一脈。
  'w-xiuzhen/shushan-immortal-sword': {
    name: '蜀山仙劍',
    ids: ['shushan immortal sword', 'immortal sword', '仙劍', '蜀山仙劍'],
    unit: '把',
    desc: '蜀山派劍爐所煉的仙劍，劍身泛著一層淡淡青光，握在手中能感到絲絲靈氣流轉。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 34 },
    req: { realm: 'jindan' },
    value: 10000,
    weight: 4,
  },
  'w-xiuzhen/shushan-robe': {
    name: '蜀山道袍',
    ids: ['shushan robe', 'shushan daoist robe', '蜀山道袍'],
    unit: '件',
    desc: '蜀山弟子所穿的青白道袍，袖口與衣擺繡著流雲仙鶴，山風中衣袂飄舉如欲乘雲。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 7400,
    weight: 2,
  },
  'w-xiuzhen/shushan-manual': {
    name: '《蜀山心法》',
    ids: ['shushan manual', 'book', 'manual', '蜀山心法'],
    unit: '冊',
    desc: '蜀山派入門心法，以養氣馭劍為根本，行氣路線走的正是御劍飛行時的經脈。',
    type: 'book',
    book: { skill: 'shushan-force', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-xiuzhen/shushan-token': {
    name: '蜀山劍令',
    ids: ['shushan sword token', 'immortal token', '劍令', '蜀山劍令'],
    unit: '面',
    desc: '蜀山派掌門所授的劍形玉令，令身通透，內裡似有一道劍氣流轉。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 蓬萊仙島：東海蓬萊的仙家傳承，羽衣仙氣。
  'w-xiuzhen/penglai-fairy-sword': {
    name: '蓬萊仙劍',
    ids: ['penglai immortal sword', 'fairy sword', '蓬萊仙劍'],
    unit: '把',
    desc: '蓬萊仙島所藏的仙劍，劍身輕靈如羽，舞動時帶起一層淡淡海霧。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 33 },
    req: { realm: 'jindan' },
    value: 9600,
    weight: 3,
  },
  'w-xiuzhen/penglai-feather-robe': {
    name: '蓬萊羽衣',
    ids: ['penglai feather robe', 'feather robe', '羽衣', '蓬萊羽衣'],
    unit: '件',
    desc: '以海鳥細羽與雲紗綴成的羽衣，入手輕若無物，海風吹過時泛起流光。',
    type: 'armor',
    armor: { slot: 'body', ac: 13 },
    req: { realm: 'zhuji' },
    value: 7200,
    weight: 2,
  },
  'w-xiuzhen/penglai-manual': {
    name: '《蓬萊仙氣》',
    ids: ['penglai manual', 'fairy breath manual', 'book', '蓬萊仙氣'],
    unit: '冊',
    desc: '蓬萊仙島的吐納法門，以海潮呼吸為節、以日精月華為養，練成後氣息綿長不絕。',
    type: 'book',
    book: { skill: 'penglai-force', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-xiuzhen/penglai-token': {
    name: '蓬萊仙令',
    ids: ['penglai token', 'fairy token', '蓬萊仙令'],
    unit: '面',
    desc: '蓬萊仙島的通行仙令，白玉琢成，令面刻著一島浮於雲海之上。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // ============================================================
  // 苦境武林（w-pili）
  // ============================================================
  // 苦境散人：琉璃仙境一脈的散人傳承，素還真為代表人物。
  'w-pili/sanren-sword': {
    name: '散人青鋒劍',
    ids: ['sanren sword', 'wanderer sword', '散人青鋒劍'],
    unit: '把',
    desc: '苦境散人行走江湖所佩的青鋒長劍，劍身樸素無華，卻在揮動時透出一股清正之氣。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 33 },
    req: { realm: 'jindan' },
    value: 9000,
    weight: 4,
  },
  'w-pili/sanren-robe': {
    name: '散人布衣',
    ids: ['sanren cloth robe', 'wanderer robe', '散人布衣'],
    unit: '件',
    desc: '苦境散人慣穿的素色布衣，布料尋常，卻漿洗得乾乾淨淨，行走江湖不惹眼目。',
    type: 'armor',
    armor: { slot: 'body', ac: 13 },
    req: { realm: 'zhuji' },
    value: 6800,
    weight: 2,
  },
  'w-pili/sanren-manual': {
    name: '《納真神訣》抄本',
    ids: ['sanren manual', 'nazhen manuscript', 'book', '納真神訣'],
    unit: '冊',
    desc: '苦境散人間傳抄的納真神訣，紙面磨得起了毛邊，行間夾著各家各派的練功心得。',
    type: 'book',
    book: { skill: 'nazhen-shenjue', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-pili/sanren-token': {
    name: '散人令',
    ids: ['sanren token', 'wanderer token', '散人令'],
    unit: '面',
    desc: '苦境散人彼此相認的木質小令，正面刻著一葉浮萍，背面刻著「江湖自在」。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 異度魔界：朱聞蒼日所在的異度魔界，朱皇寶典與扇之刃威震苦境。
  'w-pili/yidu-blade': {
    name: '異度魔刀',
    ids: ['yidu demon blade', 'yidu blade', '異度魔刀'],
    unit: '把',
    desc: '異度魔界兵將所佩的長刀，刀身暗紅如凝血，刀背刻著異度魔界的古紋。',
    type: 'weapon',
    weapon: { skill: 'blade', damage: 34 },
    req: { realm: 'jindan' },
    value: 9600,
    weight: 4,
  },
  'w-pili/yidu-robe': {
    name: '異度戰袍',
    ids: ['yidu battle robe', 'demon realm robe', '異度戰袍'],
    unit: '件',
    desc: '異度魔界精銳的暗紅戰袍，肩部綴著魔紋護片，袍角翻飛時透出森森魔氣。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 7600,
    weight: 3,
  },
  'w-pili/yidu-manual': {
    name: '《朱皇寶典》殘卷',
    ids: ['yidu manual', 'zhuhuang fragment', 'book', '朱皇寶典'],
    unit: '冊',
    desc: '《朱皇寶典》流落在外的一冊殘卷，雖缺了前幾章，行功運氣的主幹仍清晰可辨。',
    type: 'book',
    book: { skill: 'zhuhuang-baodian', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-pili/yidu-token': {
    name: '異度令',
    ids: ['yidu token', 'demon realm token', '異度令'],
    unit: '面',
    desc: '異度魔界的行軍令牌，黑鐵所鑄，令面刻著異度魔界的三道魔紋。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 魔界：白無垢所在的魔界，天魔心法與魔界武學詭譎莫測。
  'w-pili/tianmo-claw': {
    name: '天魔玄爪',
    ids: ['tianmo claw', 'demon claw', '天魔玄爪'],
    unit: '副',
    desc: '魔界武者套在雙手的玄鐵爪套，五指尖銳如鉤，揮動時帶起一縷黑氣。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 33 },
    req: { realm: 'jindan' },
    value: 9000,
    weight: 2,
  },
  'w-pili/tianmo-robe': {
    name: '魔界戰袍',
    ids: ['demon realm battle robe', 'tianmo robe', '魔界戰袍'],
    unit: '件',
    desc: '魔界戰將的黑紫戰袍，布料以魔蠶絲混織，隱隱流轉著一層幽光。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 7600,
    weight: 3,
  },
  'w-pili/tianmo-manual': {
    name: '《天魔心法》真解',
    ids: ['tianmo manual', 'demon heart manual', 'book', '天魔心法'],
    unit: '冊',
    desc: '魔界流傳的天魔心法真解，除了行氣法門，還附有壓制心魔反噬的幾段要訣。',
    type: 'book',
    book: { skill: 'tianmo-xinfa', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-pili/tianmo-token': {
    name: '魔界令',
    ids: ['tianmo token', 'demon realm token', '魔界令'],
    unit: '面',
    desc: '魔界號令部眾的骨質令牌，令面刻著一頭張口的魔獸，觸手冰涼。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 天外神族：天跡所在的天外神族，九邪御神訣與神族兵刃。
  'w-pili/shenzu-blade': {
    name: '天外神刃',
    ids: ['shenzu blade', 'outer god blade', '天外神刃'],
    unit: '把',
    desc: '天外神族戰士所用的長刃，刃身泛著星辰般的冷光，劈落時似有隕石破空之勢。',
    type: 'weapon',
    weapon: { skill: 'blade', damage: 35 },
    req: { realm: 'jindan' },
    value: 10000,
    weight: 4,
  },
  'w-pili/shenzu-armor': {
    name: '神族戰甲',
    ids: ['god clan armor', 'shenzu armor', '神族戰甲'],
    unit: '件',
    desc: '天外神族的銀藍戰甲，甲片薄而堅韌，胸口嵌著一枚流轉星輝的神晶。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 8000,
    weight: 4,
  },
  'w-pili/shenzu-manual': {
    name: '《九邪御神訣》抄本',
    ids: ['shenzu manual', 'jiuxie manuscript', 'book', '九邪御神訣'],
    unit: '冊',
    desc: '天外神族禁術的抄本，字句以銀粉寫成，翻頁時偶爾會閃過一道細小電光。',
    type: 'book',
    book: { skill: 'jiuxie-yushen', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-pili/shenzu-token': {
    name: '神族令',
    ids: ['shenzu token', 'god clan token', '神族令'],
    unit: '面',
    desc: '天外神族的銀色令牌，令面刻著九曜星圖，握在手中能感到微微的星力震顫。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 佛門：老佛所在的苦境佛門，以禪定與佛門武學度化世人。
  'w-pili/fomen-beads': {
    name: '佛門念珠',
    ids: ['fomen prayer beads', 'buddhist beads', '佛門念珠'],
    unit: '串',
    desc: '佛門行者隨身持誦的念珠，珠子是沉水香木所車，持在掌中既可入定，也可降魔。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 33 },
    req: { realm: 'jindan' },
    value: 9200,
    weight: 3,
  },
  'w-pili/fomen-kasaya': {
    name: '佛門袈裟',
    ids: ['fomen kasaya', 'buddhist kasaya', '佛門袈裟'],
    unit: '件',
    desc: '苦境佛門的福田袈裟，赭紅底上以金線拼出百納格，莊嚴而不失樸素。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 7800,
    weight: 3,
  },
  'w-pili/fomen-manual': {
    name: '《佛門心法》',
    ids: ['fomen manual', 'buddhist manual', 'book', '佛門心法'],
    unit: '冊',
    desc: '佛門禪修心法，以「明心見性」為旨，行氣平和寬廣，能定心神、禦外魔。',
    type: 'book',
    book: { skill: 'fomen-force', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-pili/fomen-token': {
    name: '佛門佛珠',
    ids: ['fomen bead token', 'buddhist bead token', '佛門佛珠'],
    unit: '串',
    desc: '佛門長者賜予修行者的信物佛珠，珠粒溫潤，每顆都刻著一個小小的「佛」字。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 玄宗：蒼所在的玄宗，六絃之首的玄宗劍法與道門心法。
  'w-pili/xuanzong-sixstring-sword': {
    name: '玄宗六絃劍',
    ids: ['xuanzong six string sword', 'six string sword', '六絃劍', '玄宗六絃劍'],
    unit: '把',
    desc: '玄宗六絃一脈的佩劍，劍身修長，劍柄尾端繫著一縷素白琴絃，出劍時帶起清越絃音。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 34 },
    req: { realm: 'jindan' },
    value: 9800,
    weight: 4,
  },
  'w-pili/xuanzong-white-robe': {
    name: '玄宗素白道袍',
    ids: ['xuanzong white robe', 'xuanzong daoist robe', '素白道袍', '玄宗素白道袍'],
    unit: '件',
    desc: '玄宗道人所穿的素白道袍，衣緣滾著淡紫流蘇，清雅出塵。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 7600,
    weight: 2,
  },
  'w-pili/xuanzong-manual': {
    name: '《玄宗心法》',
    ids: ['xuanzong manual', 'book', 'manual', '玄宗心法'],
    unit: '冊',
    desc: '玄宗道門內功心法，以音律入道，行氣如撫琴按絃，虛實相生、綿綿若存。',
    type: 'book',
    book: { skill: 'xuanzong-force', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-pili/xuanzong-token': {
    name: '玄宗令',
    ids: ['xuanzong token', 'xuanzong order token', '玄宗令'],
    unit: '面',
    desc: '玄宗的紫木令牌，令面刻著六道琴絃與一輪明月，是玄宗弟子行走苦境的信物。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 刀宗：斷岳所在的刀宗，以重刀與刀宗心法立派。
  'w-pili/daozong-blade': {
    name: '斷岳刀',
    ids: ['duanyue blade', 'mountain cleaver', '斷岳刀'],
    unit: '把',
    desc: '刀宗宗主一脈的重刀，刀身寬厚無鞘，刀背厚重如岳，一刀劈落似能斷山。',
    type: 'weapon',
    weapon: { skill: 'blade', damage: 34 },
    req: { realm: 'jindan' },
    value: 9800,
    weight: 5,
  },
  'w-pili/daozong-garb': {
    name: '刀宗勁裝',
    ids: ['daozong garb', 'blade sect garb', '刀宗勁裝'],
    unit: '件',
    desc: '刀宗弟子練刀時所穿的玄色勁裝，肩部與腰間以厚皮加固，揮刀時不礙肩背。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 7600,
    weight: 3,
  },
  'w-pili/daozong-manual': {
    name: '《刀宗心法》',
    ids: ['daozong manual', 'blade sect manual', 'book', '刀宗心法'],
    unit: '冊',
    desc: '刀宗內功心法，講究「刀意入氣、氣隨刀走」，行氣剛猛直接，最合重刀路數。',
    type: 'book',
    book: { skill: 'daozong-force', max: 140 },
    value: 10000,
    weight: 1,
  },
  'w-pili/daozong-token': {
    name: '刀宗令',
    ids: ['daozong token', 'blade sect token', '刀宗令'],
    unit: '面',
    desc: '刀宗的鐵質刀形令牌，令身就是一小截斷刀刃，背面刻著「斷岳」二字。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // ============================================================
  // 舊 13 派補件（星團 4 派＋舊異界 9 派）：不覆蓋原作裝備，只補缺。
  // ============================================================
  // 星團 4 派：信物（流雲門另補拳套）。
  'capital/knight-oath-token': {
    name: '騎士團銀徽',
    ids: ['knight silver badge', 'silver badge', '騎士團銀徽'],
    unit: '枚',
    desc: '格利斯騎士團頒給資深騎士的銀徽，徽面刻著王國騎士盾徽，背面刻著入團誓詞。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },
  'capital/mage-token': {
    name: '魔導院徽章',
    ids: ['mage academy badge', 'academy badge', '魔導院徽章'],
    unit: '枚',
    desc: '王立魔導院的法師徽章，銀邊藍底，中央繡著一枚星芒，是院內身分的證明。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },
  'mountains/taiyi-token': {
    name: '太一宗玉符',
    ids: ['taiyi jade talisman', 'jade talisman', '太一宗玉符'],
    unit: '枚',
    desc: '太一宗頒給門人的青玉符，符面刻著太一星圖，觸手生涼，據說能安神定息。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },
  'mountains/liuyun-focus': {
    name: '流雲拳套',
    ids: ['liuyun gauntlets', 'cloud knuckles', '拳套', '流雲拳套'],
    unit: '副',
    desc: '流雲門弟子練排雲掌時所戴的軟皮拳套，掌心縫著一層細麻，出掌時更易聽勁。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 28 },
    req: { realm: 'zhuji' },
    value: 5200,
    weight: 2,
  },
  'mountains/liuyun-token': {
    name: '流雲門令牌',
    ids: ['liuyun token', 'cloud gate token', '流雲門令牌'],
    unit: '面',
    desc: '流雲門的雲紋木令，令面刻著流雲繚繞的山門，是門人回山覆命的憑證。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 封山劍派：柳東蘆的封山劍廬，玄蘇劍與封山劍訣。
  'w-eastern/fengshan-sword': {
    name: '封山玄蘇劍',
    ids: ['fengshan xuan su sword', 'xuan su sword', '玄蘇劍', '封山玄蘇劍'],
    unit: '把',
    desc: '封山劍派掌門柳東蘆的佩劍，劍身古樸、劍鋒泛著一層淡淡的青氣，出鞘時如松濤低鳴。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 27 },
    req: { realm: 'zhuji' },
    value: 7800,
    weight: 4,
  },
  'w-eastern/fengshan-robe': {
    name: '封山劍袍',
    ids: ['fengshan sword robe', 'sword robe', '封山劍袍'],
    unit: '件',
    desc: '封山劍派弟子所穿的青灰劍袍，衣襬繡著半截松枝，腰間束著一掌寬的布帶。',
    type: 'armor',
    armor: { slot: 'body', ac: 10 },
    req: { realm: 'lianqi' },
    value: 5400,
    weight: 3,
  },
  'w-eastern/fengshan-manual': {
    name: '《封山劍訣》',
    ids: ['fengshan manual', 'book', 'manual', '封山劍訣'],
    unit: '冊',
    desc: '封山劍派的內功與劍理合編，首頁寫著「劍出封山，氣留松根」，字體蒼勁。',
    type: 'book',
    book: { skill: 'fengshan-force', max: 130 },
    value: 9000,
    weight: 1,
  },
  'w-eastern/fengshan-token': {
    name: '封山令牌',
    ids: ['fengshan token', 'sword gate token', '封山令牌'],
    unit: '面',
    desc: '封山劍派掌門頒給真傳弟子的青銅令牌，正面刻著封山劍廬的山門。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 御法宗：張天師的御法宗，桃木劍與御法心訣。
  'w-dream/yufa-sword': {
    name: '御法桃木劍',
    ids: ['yufa peachwood sword', 'peachwood sword', '桃木劍', '御法桃木劍'],
    unit: '把',
    desc: '御法宗法師行法所持的桃木劍，劍身刻滿細小符紋，施術時符紋會微微泛光。',
    type: 'weapon',
    weapon: { skill: 'spells', damage: 28 },
    req: { realm: 'zhuji' },
    value: 7600,
    weight: 2,
  },
  'w-dream/yufa-robe': {
    name: '御法道袍',
    ids: ['yufa robe', 'spell master robe', '御法道袍'],
    unit: '件',
    desc: '御法宗法師所穿的紫灰道袍，袖口寬大、背繡八卦，衣角以朱砂畫著辟邪符。',
    type: 'armor',
    armor: { slot: 'body', ac: 10 },
    req: { realm: 'lianqi' },
    value: 5200,
    weight: 2,
  },
  'w-dream/yufa-manual': {
    name: '《御法心訣》',
    ids: ['yufa manual', 'book', 'manual', '御法心訣'],
    unit: '冊',
    desc: '御法宗的內功心訣，教人凝神聚念、以意馭法，字句間穿插著不少符籙口訣。',
    type: 'book',
    book: { skill: 'yufa-force', max: 130 },
    value: 9000,
    weight: 1,
  },
  'w-dream/yufa-token': {
    name: '御法令牌',
    ids: ['yufa token', 'spell master token', '御法令牌'],
    unit: '面',
    desc: '御法宗法師的桃木令牌，正面刻著五雷符，背面刻著御法宗的宗門印記。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 華山派：寧中則的氣宗玉牌（華山劍令已是華山支線任務物，另補信物）。
  'w-jianghu/huashan-qi-token': {
    name: '華山氣宗玉牌',
    ids: ['huashan qi token', 'qi sect jade', '氣宗玉牌', '華山氣宗玉牌'],
    unit: '枚',
    desc: '華山氣宗長輩所佩的青玉牌，正面刻著「以氣御劍」四字，溫潤中透著一絲紫霞。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 天下會：秦霜的天下會，天霜拳套與天下會袍。
  'w-fengyun/tianxia-gauntlets': {
    name: '天霜拳套',
    ids: ['tianxia frost gauntlets', 'frost knuckles', '天霜拳套'],
    unit: '副',
    desc: '天下會內堂高手練天霜拳所戴的拳套，掌心嵌著一層薄霜鐵片，出拳時寒氣逼人。',
    type: 'weapon',
    weapon: { skill: 'unarmed', damage: 30 },
    req: { realm: 'zhuji' },
    value: 7600,
    weight: 2,
  },
  'w-fengyun/tianxia-robe': {
    name: '天下會袍',
    ids: ['tianxia robe', 'world society robe', '天下會袍'],
    unit: '件',
    desc: '天下會幹部所穿的玄色長袍，胸口繡著一枚斗大的「天下」朱印。',
    type: 'armor',
    armor: { slot: 'body', ac: 12 },
    req: { realm: 'zhuji' },
    value: 6200,
    weight: 3,
  },
  'w-fengyun/tianxia-token': {
    name: '天下令牌',
    ids: ['tianxia token', 'world society token', '天下令牌'],
    unit: '面',
    desc: '天下會發給堂主的烏金令牌，令面刻著雄霸天下的雲龍紋，見令如見幫主。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },

  // 戰士公會（坦格拉美亞）：蓋茲的戰士公會，狂戰巨劍與黑鐵戰甲。
  'w-kok/warrior-greatsword': {
    name: '狂戰巨劍',
    ids: ['berserker greatsword', 'warrior greatsword', '狂戰巨劍'],
    unit: '把',
    desc: '戰士公會老戰士留下的雙手巨劍，劍身寬厚粗糙，刃口滿是缺口，揮動時帶著一股狂猛氣勢。',
    type: 'weapon',
    weapon: { skill: 'sword', damage: 31 },
    req: { realm: 'jindan' },
    value: 8200,
    weight: 5,
  },
  'w-kok/warrior-armor': {
    name: '黑鐵戰甲',
    ids: ['black iron armor', 'dark iron armor', '黑鐵戰甲'],
    unit: '件',
    desc: '戰士公會的厚重黑鐵戰甲，甲片以粗鐵環相扣，厚重得驚人，卻能擋下最狠的劈砍。',
    type: 'armor',
    armor: { slot: 'body', ac: 14 },
    req: { realm: 'zhuji' },
    value: 7200,
    weight: 4,
  },
  'w-kok/warrior-token': {
    name: '戰士徽章',
    ids: ['warrior badge', 'fighter badge', '戰士徽章'],
    unit: '枚',
    desc: '戰士公會頒給資深戰士的鐵質徽章，徽面刻著一柄交叉的戰斧與一面盾。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 光明神殿：米瑞安的光明神殿，聖十字架與光明祭司袍。
  'w-lost/temple-cross': {
    name: '聖十字架',
    ids: ['holy cross', 'sacred cross', '聖十字架'],
    unit: '把',
    desc: '光明神殿牧師手持的銀質十字權杖，十字交會處嵌著一枚聖光晶石，祝禱時散發柔和白光。',
    type: 'weapon',
    weapon: { skill: 'staff', damage: 32 },
    req: { realm: 'jindan' },
    value: 8600,
    weight: 3,
  },
  'w-lost/temple-robe': {
    name: '光明祭司袍',
    ids: ['temple priest robe', 'light priest robe', '祭司袍', '光明祭司袍'],
    unit: '件',
    desc: '光明神殿祭司的白底金邊長袍，胸前繡著光芒四射的聖徽，衣擺垂著兩條素白流蘇。',
    type: 'armor',
    armor: { slot: 'body', ac: 13 },
    req: { realm: 'zhuji' },
    value: 6800,
    weight: 2,
  },
  'w-lost/temple-token': {
    name: '光明徽章',
    ids: ['temple badge', 'light badge', '光明徽章'],
    unit: '枚',
    desc: '光明神殿頒給祭司的銀白徽章，徽面是一輪升起的光日，背面刻著神殿的祝禱詞。',
    type: 'misc',
    value: 3200,
    weight: 1,
  },

  // 星團四派：模擬玩家原本沒有秘笈；補上各派內功秘笈（掉落 20%）。
  'capital/knight-manual': {
    name: '《騎士心法》',
    ids: ['knight manual', 'book', '騎士心法'],
    unit: '冊',
    desc: '格利斯騎士團的內功講義，從站樁、呼吸到把星團之力導入經脈，扉頁印著王國劍徽。',
    type: 'book',
    book: { skill: 'knight-force', max: 140 },
    value: 9000,
    weight: 1,
  },
  'capital/mage-manual': {
    name: '《魔導心法》',
    ids: ['mage manual', 'book', '魔導心法'],
    unit: '冊',
    desc: '王立魔導院的基礎心法，字句之間夾著星圖與算式，是見習魔導師必修的第一本講義。',
    type: 'book',
    book: { skill: 'mage-force', max: 140 },
    value: 9000,
    weight: 1,
  },
  'mountains/taiyi-manual': {
    name: '《太一玄功》',
    ids: ['taiyi manual', 'book', '太一玄功'],
    unit: '卷',
    desc: '太一宗入門弟子抄錄的玄功心訣，紙頁帶著山間松脂與長明燈的氣味。',
    type: 'book',
    book: { skill: 'taiyi-force', max: 140 },
    value: 9000,
    weight: 1,
  },
  'mountains/liuyun-manual': {
    name: '《流雲心經》',
    ids: ['liuyun manual', 'book', '流雲心經'],
    unit: '卷',
    desc: '流雲門弟子以雲氣吐納為本的內功抄卷，字跡清瘦，頁邊畫著幾道流雲掌的走向。',
    type: 'book',
    book: { skill: 'liuyun-force', max: 140 },
    value: 9000,
    weight: 1,
  },

  // 舊派信物：讓古墓、武當、儒門的模擬玩家也有本派信物可掉（15%）。
  'w-xiake/gumu-token': {
    name: '古墓玉蜂令',
    ids: ['gumu token', 'jade bee token', '古墓玉蜂令'],
    unit: '枚',
    desc: '古墓派弟子隨身攜帶的玉令牌，正面刻著一隻振翅玉蜂，背面是活死人墓的入口題字。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },
  'w-xiuzhen/wudang-token': {
    name: '武當太極令',
    ids: ['wudang token', 'taiji token', '武當太極令'],
    unit: '枚',
    desc: '武當弟子佩帶的銅令，正面是陰陽太極，背面刻著「以靜制動、以柔克剛」八字。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },
  'w-pili/rumen-token': {
    name: '儒門德風令',
    ids: ['rumen token', 'defeng token', '儒門德風令'],
    unit: '枚',
    desc: '德風古道儒門弟子所持的玉令，正面刻「德風」、背面刻「古道」，入手溫潤。',
    type: 'misc',
    value: 3000,
    weight: 1,
  },
};

// 65 個模擬玩家團體各 2 雙護手、2 雙靴與 1 件配飾（325 件）；由 sect-gear.js 產生資料，
// 併入 SECT_ITEMS 後與其他門派物品一起注入各區域，並配給模擬玩家（見 sims.js 的 SIM_GEAR）。
Object.assign(SECT_ITEMS, SECT_GEAR, RELATED_ITEMS, EXTRA_SECT_ITEMS);

// 53 位 rank 1、非 public 入門師父的裝備（key 是完整 NPC id）。
// 新 NPC（newNpc: true）三件全上；既有師父只補缺：
//   weapon ── 原本沒有兵器時才補（新 NPC 一律用門派兵器）；
//   wear   ── 原本沒有防具時才補（既有 canonical 服裝不覆蓋、不再疊加）；
//   carry  ── 一律把門派信物補進隨身清單，不重複、不移除原有物品。
export const MASTER_GEAR = {
  // ---------- 星團 4 派（只補缺） ----------
  'capital/knight-senior': { carry: ['capital/knight-oath-token'] },
  'capital/mage-senior': { carry: ['capital/mage-token'] },
  'mountains/taiyi-senior': { carry: ['mountains/taiyi-token'] },
  'mountains/liuyun-senior': { weapon: 'mountains/liuyun-focus', carry: ['mountains/liuyun-token'] },

  // ---------- 東方故事 ----------
  'w-eastern/liuh': { weapon: 'w-eastern/fengshan-sword', wear: ['w-eastern/fengshan-robe'], carry: ['w-eastern/fengshan-token'] },
  'w-eastern/sage': { weapon: 'w-eastern/tianchao-spear', wear: ['w-eastern/tianchao-armor'], carry: ['w-eastern/tianchao-token'] },
  'w-eastern/monk': { weapon: 'w-eastern/baixiang-beads', wear: ['w-eastern/baixiang-kasaya'], carry: ['w-eastern/baixiang-token'] },
  'w-eastern/xueting-master': { newNpc: true, weapon: 'w-eastern/xueting-blade', wear: ['w-eastern/xueting-garb'], carry: ['w-eastern/xueting-token'] },

  // ---------- 異想世界 ----------
  'w-dream/craftsman': { weapon: 'w-dream/yufa-sword', wear: ['w-dream/yufa-robe'], carry: ['w-dream/yufa-token'] },
  'w-dream/maid': { weapon: 'w-dream/tianjian-sword', wear: ['w-dream/tianjian-robe'], carry: ['w-dream/tianjian-token'] },
  'w-dream/huangji-master': { newNpc: true, weapon: 'w-dream/huangji-gauntlets', wear: ['w-dream/huangji-robe'], carry: ['w-dream/huangji-token'] },
  'w-dream/cat': { weapon: 'w-dream/jiangjin-gloves', wear: ['w-dream/jiangjin-uniform'], carry: ['w-dream/jiangjin-token'] },

  // ---------- 再戰江湖 ----------
  'w-jianghu/songshan-master': { newNpc: true, weapon: 'w-jianghu/songshan-frost-sword', wear: ['w-jianghu/songshan-taihao-garb'], carry: ['w-jianghu/songshan-token'] },
  'w-jianghu/renying': { carry: ['w-jianghu/riyue-token'] },
  'w-jianghu/mo-da': { carry: ['w-jianghu/hengshan-token'] },
  'w-jianghu/dingxian': { carry: ['w-jianghu/hengshan2-token'] },
  'w-jianghu/tianmen': { carry: ['w-jianghu/taishan-token'] },
  'w-jianghu/qingcheng-master': { newNpc: true, weapon: 'w-jianghu/qingcheng-sword', wear: ['w-jianghu/qingcheng-robe'], carry: ['w-jianghu/qingcheng-token'] },
  'w-jianghu/ning-zhongze': { carry: ['w-jianghu/huashan-qi-token'] },

  // ---------- 俠客古道 ----------
  'w-xiake/chengguan': { weapon: 'w-xiake/shaolin-beads', carry: ['w-xiake/shaolin-token'] },
  'w-xiake/wuyazi': { weapon: 'w-xiake/xiaoyao-jade-ring', carry: ['w-xiake/xiaoyao-token'] },
  'w-xiake/zhang-wuji': { carry: ['w-xiake/mingjiao-token'] },
  'w-xiake/hong-qigong': { carry: ['w-xiake/gaibang-token'] },
  'w-xiake/huang-yaoshi': { carry: ['w-xiake/taohua-token'] },
  'w-xiake/tianshan-tonglao': { weapon: 'w-xiake/lingjiu-cold-ring', carry: ['w-xiake/lingjiu-token'] },
  'w-xiake/he-tieshou': { carry: ['w-xiake/wudu-token'] },
  'w-xiake/qiu-chuji': { carry: ['w-xiake/xiake-quanzhen-token'] },
  'w-xiake/xiao-longnv': {},

  // ---------- 風雲城 ----------
  'w-fengyun/porter': { weapon: 'w-fengyun/jinshi-blade', wear: ['w-fengyun/jinshi-garb'], carry: ['w-fengyun/jinshi-token'] },
  'w-fengyun/tianxia-senior': { weapon: 'w-fengyun/tianxia-gauntlets', wear: ['w-fengyun/tianxia-robe'], carry: ['w-fengyun/tianxia-token'] },
  'w-fengyun/wushuang-master': { newNpc: true, weapon: 'w-fengyun/wushuang-sword', wear: ['w-fengyun/wushuang-battle-robe'], carry: ['w-fengyun/wushuang-token'] },
  'w-fengyun/wu-ming': { weapon: 'w-fengyun/yingxiong-sword', wear: ['w-fengyun/wuming-robe'], carry: ['w-fengyun/zhonghua-token'] },
  'w-fengyun/jue-wushen': { weapon: 'w-fengyun/wushen-gauntlets', wear: ['w-fengyun/wushen-robe'], carry: ['w-fengyun/wushen-palace-token'] },
  'w-fengyun/di-shitian': { weapon: 'w-fengyun/tianji-sword', wear: ['w-fengyun/dishi-robe'], carry: ['w-fengyun/tianmen-star-token'] },
  'w-fengyun/xiongba': { weapon: 'w-fengyun/xiongba-gauntlets', wear: ['w-fengyun/xiongba-robe'], carry: ['w-fengyun/tianxia-token'] },
  'w-fengyun/jian-sheng': { weapon: 'w-fengyun/shengling-sword', wear: ['w-fengyun/jiansheng-robe'], carry: ['w-fengyun/wushuang-token'] },

  // ---------- 坦格拉美亞 ----------
  'w-kok/guts': { weapon: 'w-kok/warrior-greatsword', wear: ['w-kok/warrior-armor'], carry: ['w-kok/warrior-token'] },
  'w-kok/arcane-master': { newNpc: true, weapon: 'w-kok/arcane-star-staff', wear: ['w-kok/arcane-robe'], carry: ['w-kok/arcane-token'] },
  'w-kok/priest-master': { newNpc: true, weapon: 'w-kok/priest-staff', wear: ['w-kok/priest-robe'], carry: ['w-kok/priest-token'] },
  'w-kok/thief-master': { newNpc: true, weapon: 'w-kok/kok-thieves-dagger', wear: ['w-kok/kok-thieves-garb'], carry: ['w-kok/kok-thieves-token'] },

  // ---------- 失落的國度 ----------
  'w-lost/thief-master': { newNpc: true, weapon: 'w-lost/thieves-dagger', wear: ['w-lost/thieves-cloak'], carry: ['w-lost/thieves-token'] },
  'w-lost/rotar': { weapon: 'w-lost/lost-warrior-axe', wear: ['w-lost/lost-warrior-armor'], carry: ['w-lost/lost-warrior-token'] },
  'w-lost/louie': { weapon: 'w-lost/lost-knight-sword', wear: ['w-lost/lost-knight-armor'], carry: ['w-lost/lost-knight-token'] },
  'w-lost/chronicler': { weapon: 'w-lost/lost-arcane-staff', wear: ['w-lost/lost-arcane-robe'], carry: ['w-lost/lost-arcane-token'] },
  'w-lost/bell-ringer': { weapon: 'w-lost/temple-cross', wear: ['w-lost/temple-robe'], carry: ['w-lost/temple-token'] },

  // ---------- 金庸修真錄 ----------
  'w-xiuzhen/wang-chongyang': { carry: ['w-xiuzhen/quanzhen-token'] },
  'w-xiuzhen/sweeping-monk': { carry: ['w-xiuzhen/xiuzhen-shaolin-token'] },
  'w-xiuzhen/book-immortal': { weapon: 'w-xiuzhen/penglai-fairy-sword', wear: ['w-xiuzhen/penglai-feather-robe'], carry: ['w-xiuzhen/penglai-token'] },
  'w-xiuzhen/shushan-master': { newNpc: true, weapon: 'w-xiuzhen/shushan-immortal-sword', wear: ['w-xiuzhen/shushan-robe'], carry: ['w-xiuzhen/shushan-token'] },
  'w-xiuzhen/zhang-sanfeng': {},

  // ---------- 苦境武林 ----------
  'w-pili/su-huanzhen': { carry: ['w-pili/sanren-token'] },
  'w-pili/zhuwen-cangri': { carry: ['w-pili/yidu-token'] },
  'w-pili/bai-wugou': { weapon: 'w-pili/tianmo-claw', carry: ['w-pili/tianmo-token'] },
  'w-pili/tianji': { carry: ['w-pili/shenzu-token'] },
  'w-pili/laofo': { weapon: 'w-pili/fomen-beads', carry: ['w-pili/fomen-token'] },
  'w-pili/cang': { carry: ['w-pili/xuanzong-token'] },
  'w-pili/yu-lijing': {},
  'w-pili/daozong-master': { newNpc: true, weapon: 'w-pili/daozong-blade', wear: ['w-pili/daozong-garb'], carry: ['w-pili/daozong-token'] },
};

// 二階掌門與 P 類新入門的裝備：沿用原 rank1 的兵器／防具／信物（既有角色保留自己的），
// 讓 v38 的「每位師父都有裝備」與 installSectItems 的完整效能檢查都通過。
for (const plan of RANK2_PLAN) {
  for (const role of [plan.finalRank1, plan.finalRank2]) {
    if (!role?.npcId || MASTER_GEAR[role.npcId] || !role.gear) continue;
    const g = {};
    if (role.newNpc) g.newNpc = true;
    // 只沿用真正有效的兵器／防具／信物（既有角色可能把秘笈或其他物品放在 carry，不能照搬）。
    const gearZone = String(role.npcId).split('/')[0];
    const gearDef = (id) => SECT_ITEMS[id] || SECT_ITEMS[`${gearZone}/${id}`];
    if (role.gear.weapon) g.weapon = role.gear.weapon;
    if (role.gear.wear?.length) g.wear = [...role.gear.wear];
    if (role.gear.carry?.length) g.carry = role.gear.carry.filter((id) => gearDef(id)?.type === 'misc');
    // 若原本的兵器／隨身物不是信物（例如張三豐只帶木劍），補上本門信物，確保每位入門師父都有可辨識的門派信物。
    if (!g.carry?.length) {
      const token = Object.entries(SECT_ITEMS).find(([id, d]) => id.startsWith(`${gearZone}/${plan.family}-`) && d.type === 'misc');
      if (token) g.carry = [token[0]];
    }
    // 全新建立的 rank1／rank2 一律用本門自己的一套兵器／防具／信物（不沿用舊掌門的裝備）。
    if (role.newNpc) {
      const famItems = Object.entries(SECT_ITEMS).filter(([id]) => id.startsWith(`${gearZone}/${plan.family}-`));
      const fw = famItems.find(([, d]) => d.type === 'weapon');
      const fa = famItems.find(([id, d]) => d.type === 'armor' && !/-(gloves|boots)-[ab]$|-charm$/.test(id));
      const ft = famItems.find(([, d]) => d.type === 'misc');
      if (fw) g.weapon = fw[0];
      if (fa) g.wear = [fa[0]];
      if (ft) g.carry = [ft[0]];
    }
    MASTER_GEAR[role.npcId] = g;
  }
}

// 把 SECT_ITEMS 與 MASTER_GEAR 套進區域內容（zones 是 { 'w-eastern': wEastern, ... }）。
// 需要 9 個異界區域＋capital＋mountains；可重複呼叫（第二次不會再改動任何東西）。
export function installSectItems(zones) {
  if (!zones || typeof zones !== 'object') throw new Error('installSectItems: 需要 zones 物件');

  // 1. 注入物品。重複呼叫時 zone.items[key] 已指向同一份 SECT_ITEMS 定義，直接略過；
  //    若撞到別的既有物品則報錯，避免覆蓋原作物品。
  for (const [fullId, def] of Object.entries(SECT_ITEMS)) {
    const cut = fullId.indexOf('/');
    if (cut <= 0 || cut === fullId.length - 1) throw new Error(`installSectItems: 物品 id 必須是「區域/本地 id」：${fullId}`);
    const zoneId = fullId.slice(0, cut);
    const key = fullId.slice(cut + 1);
    const zone = zones[zoneId];
    if (!zone) throw new Error(`installSectItems: 找不到區域 ${zoneId}（物品 ${fullId} 需要該區域）`);
    if (!zone.items || typeof zone.items !== 'object') zone.items = {};
    const cur = zone.items[key];
    if (cur && cur !== def) throw new Error(`installSectItems: 物品 ${fullId} 與 ${zoneId} 既有物品衝突，不覆蓋`);
    zone.items[key] = def;
  }

  // 2. 師父裝備。
  for (const [npcId, gear] of Object.entries(MASTER_GEAR)) {
    const cut = npcId.indexOf('/');
    const zoneId = npcId.slice(0, cut);
    const key = npcId.slice(cut + 1);
    const zone = zones[zoneId];
    if (!zone) throw new Error(`installSectItems: 找不到區域 ${zoneId}（師父 ${npcId} 需要該區域）`);
    const proto = zone.npcs?.[key];
    if (!proto) throw new Error(`installSectItems: 找不到師父 NPC ${npcId}（請先 installSects）`);
    if (!proto.master) throw new Error(`installSectItems: ${npcId} 不是拜師 NPC`);

    // 解析參照的物品：完整 id 或同區域的本地 id；不存在就報錯。
    const resolve = (ref, field) => {
      if (!ref || typeof ref !== 'string') throw new Error(`installSectItems: ${npcId} 的 ${field} 參照為空`);
      const full = ref.includes('/') ? ref : `${zoneId}/${ref}`;
      const c = full.indexOf('/');
      const iz = full.slice(0, c);
      const ik = full.slice(c + 1);
      if (!SECT_ITEMS[full] && !zones[iz]?.items?.[ik]) throw new Error(`installSectItems: ${npcId} 的 ${field} 參照物品 ${full} 不存在`);
      return full;
    };

    if (gear.weapon) {
      const w = resolve(gear.weapon, 'weapon');
      // 新 NPC 一律拿門派兵器；既有師父只補空手。
      if (gear.newNpc || !proto.weapon) proto.weapon = w;
    }
    if (gear.wear && (gear.newNpc || !proto.wear?.length)) {
      if (!Array.isArray(proto.wear)) proto.wear = [];
      for (const ref of gear.wear) {
        const id = resolve(ref, 'wear');
        if (!proto.wear.includes(id)) proto.wear.push(id);
      }
    }
    if (gear.carry) {
      if (!Array.isArray(proto.carry)) proto.carry = [];
      for (const ref of gear.carry) {
        const id = resolve(ref, 'carry');
        if (!proto.carry.includes(id)) proto.carry.push(id);
      }
    }
  }

  // 3. 覆蓋檢查：zones 內所有 rank 1、非 public 的師父都必須有 MASTER_GEAR 設定。
  for (const [zoneId, zone] of Object.entries(zones)) {
    for (const [key, proto] of Object.entries(zone?.npcs || {})) {
      if (proto?.master && proto.master.rank === 1 && !proto.master.public && !MASTER_GEAR[`${zoneId}/${key}`]) {
        throw new Error(`installSectItems: 入門師父 ${zoneId}/${key} 沒有 MASTER_GEAR 設定`);
      }
    }
  }
  return zones;
}

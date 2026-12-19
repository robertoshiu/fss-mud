// 弱勢武器流派擴充：鞭法（原本僅 2 門／4 招）、杖槍法、修真法寶（魔導）、騎士光劍。
// 14 門新特殊武功、33 個新絕招；全部透過各坊市商店販售的秘笈（study）學習，不綁門派。
// 由 content/index.js 最後呼叫 installWeaponSchools(skills, zonesById) 注入 skills 與商店。

export const WEAPON_SCHOOL_SKILLS = {
  // ---------- 鞭法（4 門 / 10 招） ----------
  'tiancan-bianfa': {
    name: '天蠶鞭法', type: 'special', cats: ['whip', 'parry'], breakthrough: 15, dazuo: 1.3,
    desc: '天南散修自天蠶吐絲化出的鞭法，鞭勢柔韌如蠶絲、收放無聲；纏上敵刃便能卸力反捲，最善以柔克剛。',
    actions: [
      '$N手腕一抖，$w如天蠶吐絲般輕柔滑出，無聲無息地纏向$n的$l！',
      '$N身形微側，$w在空中劃出一道細密弧線，鞭梢點向$n的$l！',
      '$N五指一扣，$w忽地繃直如弦，凌厲抽向$n的$l！',
    ],
    parryMsgs: ['$n$w一捲，如蠶絲繞枝，將這一招的力道層層卸去。'],
    performs: {
      p1: { name: '天蠶纏繞', kind: 'damage', mult: 2.55, cost: 62, minLevel: 45, msg: '{HIG}$N$w一圈圈繞出，如天蠶吐絲般纏向$n，一式「天蠶纏繞」越收越緊！{NOR}' },
      p2: { name: '蠶絲殺陣', kind: 'aoe', mult: 1.9, cost: 92, minLevel: 70, msg: '{HIG}$N手腕連抖，$w在空中織出一張細密鞭網，「蠶絲殺陣」當頭罩向四周！{NOR}' },
      p3: { name: '天蠶縛神', kind: 'busy', rounds: 2, cost: 85, minLevel: 60, msg: '{HIY}$N$w無聲無息地繞上$n周身，一式「天蠶縛神」將$n手腳縛得動彈不得！{NOR}' },
    },
  },
  'chiyan-ruanbian': {
    name: '赤焰軟鞭', type: 'special', cats: ['whip', 'dodge'], breakthrough: 15, dazuo: 1.3,
    desc: '以赤焰蛇蛻煉製軟鞭所創的鞭法，鞭身輕靈如火舌，走位飄忽；揮舞時鞭影如焰，令人難以捉摸。',
    actions: [
      '$N足尖一點，$w如赤焰火舌般舔向$n的$l！',
      '$N身形一矮，$w自下而上斜抽，帶起一串赤紅鞭影掃向$n的$l！',
      '$N旋身避開來勢，順手一甩$w，鞭梢如蛇信般彈向$n的$l！',
    ],
    dodgeMsgs: ['$n身形如火苗般一晃，赤焰軟鞭的鞭勢貼著衣角落了空。'],
    performs: {
      p1: { name: '赤焰纏絲', kind: 'damage', mult: 2.6, cost: 65, minLevel: 50, msg: '{HIR}$N$w抖出一圈赤紅鞭花，一式「赤焰纏絲」層層捲向$n！{NOR}' },
      p2: { name: '火蛇噬影', kind: 'multi', hits: 3, cost: 95, minLevel: 75, msg: '{HIR}$N身形連閃，$w化作三道火蛇鞭影，「火蛇噬影」自三個方向同時咬向$n！{NOR}' },
    },
  },
  'xuantie-bianfa': {
    name: '玄鐵鞭法', type: 'special', cats: ['whip', 'parry'], breakthrough: 17, dazuo: 1.4,
    desc: '以玄鐵軟鞭使出的剛猛鞭法，鞭身沉重卻能彎折；一鞭落下如山岳傾壓，硬碰硬時最佔上風。',
    actions: [
      '$N沉腰坐馬，$w帶著沉沉風聲砸向$n的$l！',
      '$N手腕一翻，$w如玄鐵蟒蛇般橫掃$n的$l！',
      '$N高舉$w當頭劈落，鞭風壓得$n腳下塵土四散！',
    ],
    parryMsgs: ['$n$w一橫，玄鐵鞭身硬生生架住這一擊，震得對手虎口發麻。'],
    performs: {
      p1: { name: '玄鐵斷岳', kind: 'damage', mult: 2.95, cost: 72, minLevel: 55, msg: '{HIW}$N雙手掄起$w，一式「玄鐵斷岳」帶著千鈞之勢砸向$n！{NOR}' },
      p2: { name: '鞭震山河', kind: 'aoe', mult: 1.95, cost: 100, minLevel: 80, msg: '{HIW}$N$w猛力一振，「鞭震山河」的氣浪以$N為中心向四周擴散，逼得$n連退數步！{NOR}' },
    },
  },
  'bihai-chaosheng-bian': {
    name: '碧海潮生鞭', type: 'special', cats: ['whip', 'parry'], breakthrough: 16, dazuo: 1.35,
    desc: '亂星海修士觀潮悟出的鞭法，鞭勢起伏如浪，時而綿柔時而洶湧；連綿不絕的攻勢令對手無從喘息。',
    actions: [
      '$N$w輕甩，鞭身如潮水般柔柔捲向$n的$l！',
      '$N順勢一帶，$w翻起一道碧色鞭浪拍向$n的$l！',
      '$N回身一抽，$w如退潮般倏然收回，又猛然彈向$n的$l！',
    ],
    parryMsgs: ['$n$w輕揚，如潮水托舟般將這一招引向一旁。'],
    performs: {
      p1: { name: '碧海潮湧', kind: 'aoe', mult: 1.88, cost: 90, minLevel: 70, msg: '{HIB}$N$w揮灑如潮，「碧海潮湧」的層層鞭浪自四面湧向$n！{NOR}' },
      p2: { name: '浪捲千層', kind: 'damage', mult: 2.8, cost: 70, minLevel: 60, msg: '{HIB}$N手腕連抖，$w捲起千層浪影，一式「浪捲千層」重重拍向$n！{NOR}' },
    },
  },

  // ---------- 杖法／槍法（4 門 / 10 招） ----------
  'xuanshui-zhangfa': {
    name: '玄水杖法', type: 'special', cats: ['staff', 'parry'], breakthrough: 15, dazuo: 1.3,
    desc: '玄水門流傳的杖法，杖勢綿密如水流；以圓轉卸力、以沉勁破敵，守中帶攻。',
    actions: [
      '$N$w一轉，杖尾如水波般掃向$n的$l！',
      '$N雙手持杖平推，$w帶著潺潺水勢壓向$n的$l！',
      '$N足下換步，$w自側面劃出一圈水紋，敲向$n的$l！',
    ],
    parryMsgs: ['$n$w畫圓一引，玄水杖法如水引流，將這一招卸往空處。'],
    performs: {
      p1: { name: '玄水覆舟', kind: 'damage', mult: 2.55, cost: 62, minLevel: 45, msg: '{HIC}$N$w高舉過頂，一式「玄水覆舟」帶著傾覆之勢砸向$n！{NOR}' },
      p2: { name: '潮湧杖影', kind: 'aoe', mult: 1.85, cost: 88, minLevel: 65, msg: '{HIC}$N$w連點，杖影如潮水般一波波湧向四周，一式「潮湧杖影」罩住$n！{NOR}' },
    },
  },
  'longwen-qiangfa': {
    name: '龍紋槍法', type: 'special', cats: ['staff', 'parry'], breakthrough: 16, dazuo: 1.35,
    desc: '刻有龍紋的古槍法，槍出如龍、勢大力沉；一槍既出，往往連環不絕，最適合陣前對敵。',
    actions: [
      '$N槍身一抖，$w如怒龍出淵直刺$n的$l！',
      '$N跨步擰腰，$w帶著龍吟般的破空聲橫掃$n的$l！',
      '$N槍尾一沉，$w自下而上挑向$n的$l！',
    ],
    parryMsgs: ['$n$w斜挑，槍桿如龍身擺動，將這一擊格向一旁。'],
    performs: {
      p1: { name: '龍紋破甲', kind: 'damage', mult: 2.8, cost: 68, minLevel: 55, msg: '{HIY}$N雙手握槍，槍尖泛起一層龍紋靈光，一式「龍紋破甲」貫向$n！{NOR}' },
      p2: { name: '游龍穿雲', kind: 'multi', hits: 3, cost: 96, minLevel: 80, msg: '{HIY}$N身形如龍游走，$w連刺三槍，「游龍穿雲」自三個角度刺向$n！{NOR}' },
      p3: { name: '龍戰於野', kind: 'aoe', mult: 1.9, cost: 98, minLevel: 85, msg: '{HIY}$N掄槍橫掃，一式「龍戰於野」的槍風如狂龍般捲向四周！{NOR}' },
    },
  },
  'puti-zhangfa': {
    name: '菩提杖法', type: 'special', cats: ['staff', 'force'], breakthrough: 15, dazuo: 1.35,
    desc: '佛門護法杖法，招式樸實無華卻沉穩厚重；以慈悲心御剛猛杖勢，守己而退敵。',
    actions: [
      '$N$w斜舉，杖端帶著柔和佛光點向$n的$l！',
      '$N步履沉穩，$w直直劈落，帶起一陣勁風掃向$n的$l！',
      '$N手腕輕轉，$w橫向一攔，再順勢敲向$n的$l！',
    ],
    performs: {
      p1: { name: '菩提杖影', kind: 'damage', mult: 2.4, cost: 60, minLevel: 45, msg: '{HIG}$N$w連揮，杖影層層如菩提樹影，「菩提杖影」罩向$n！{NOR}' },
      p2: { name: '萬法歸杖', kind: 'aoe', mult: 1.82, cost: 90, minLevel: 70, msg: '{HIG}$N口誦佛號，$w往地上一頓，「萬法歸杖」的勁氣向四周擴散開來！{NOR}' },
    },
  },
  'tieji-qiangfa': {
    name: '鐵騎槍法', type: 'special', cats: ['staff', 'parry'], breakthrough: 16, dazuo: 1.35,
    desc: '沙場騎戰所創的槍法，大開大合、氣勢如虹；一招一式皆為衝陣破敵而生。',
    actions: [
      '$N挺槍前刺，$w帶著鐵騎衝鋒之勢直取$n的$l！',
      '$N借勢迴槍，$w自腋下反挑，直刺$n的$l！',
      '$N沉肩壓槍，$w如鐵騎踏陣般撞向$n的$l！',
    ],
    parryMsgs: ['$n槍桿一橫，鐵騎槍勢如城牆般擋下這一擊。'],
    performs: {
      p1: { name: '鐵騎衝陣', kind: 'damage', mult: 2.85, cost: 70, minLevel: 60, msg: '{HIY}$N雙腿一夾，整個人如鐵騎般衝出，$w一式「鐵騎衝陣」破空直刺$n！{NOR}' },
      p2: { name: '回馬槍', kind: 'damage', mult: 3.05, cost: 82, minLevel: 70, msg: '{HIY}$N佯退半步，忽然旋身一槍回刺，正是「回馬槍」！$w直取$n的$l！{NOR}' },
    },
  },

  // ---------- 修真法寶／魔導（4 門 / 8 招） ----------
  'yubao-jue': {
    name: '御寶訣', type: 'special', cats: ['spells'], breakthrough: 16, dazuo: 1.35,
    desc: '修真界御使法寶的基礎法訣，以神識驅動本命法寶；修至高深處，多件法寶可同時環身飛旋、攻守兼備。',
    actions: [
      '$N抬手一指，一道靈光如法寶般呼嘯射向$n的$l！',
      '$N神識一凝，半空中靈光流轉，化作數道光刃斬向$n的$l！',
      '$N袖袍一拂，靈力凝成的寶光在身前盤旋一圈，猛地砸向$n的$l！',
    ],
    performs: {
      p1: { name: '法寶輪轉', kind: 'aoe', mult: 1.9, cost: 95, minLevel: 60, msg: '{HIC}$N神識一動，靈光化作數件虛影法寶環身輪轉，「法寶輪轉」帶起層層靈光罩向四周！{NOR}' },
      p2: { name: '萬寶齊鳴', kind: 'damage', mult: 2.8, cost: 78, minLevel: 55, msg: '{HIY}$N指訣一掐，耳畔彷彿響起萬寶齊鳴，一道凝聚的寶光「萬寶齊鳴」貫向$n！{NOR}' },
    },
  },
  'qingzhu-fengyun-jian': {
    name: '青竹蜂雲劍陣', type: 'special', cats: ['spells'], breakthrough: 17, dazuo: 1.4,
    desc: '以神識馭使七十二口青竹蜂雲劍組成的劍陣，劍光如竹葉紛飛、如蜂群攢刺；修至高深處可化劍幕千重。',
    actions: [
      '$N神識一催，一道青色劍光如竹葉般掠向$n的$l！',
      '$N指訣連彈，劍光嗡嗡作響，化作細密劍影攢向$n的$l！',
      '$N袖中青光一閃，劍陣盤旋著削向$n的$l！',
    ],
    performs: {
      p1: { name: '青竹蜂雲', kind: 'multi', hits: 3, cost: 92, minLevel: 60, msg: '{HIG}$N神識鋪開，青竹蜂雲劍陣嗡嗡作響，三道青色劍光「青竹蜂雲」同時攢向$n！{NOR}' },
      p2: { name: '劍幕千重', kind: 'aoe', mult: 1.95, cost: 98, minLevel: 80, msg: '{HIG}$N指訣急轉，七十二道劍光在身前編成一幅青色劍幕，「劍幕千重」向四周傾壓而下！{NOR}' },
    },
  },
  'fenglei-dunjia': {
    name: '風雷遁甲', type: 'special', cats: ['spells', 'dodge'], breakthrough: 17, dazuo: 1.35,
    desc: '結合風雷之力的遁法與術法，身形隨風隱現、借雷疾走；既能避敵鋒芒，也能引雷反擊。',
    actions: [
      '$N足下風聲一響，身影倏地貼近，一道雷光直劈$n的$l！',
      '$N借風勢一閃，避開來招的同時回手甩出一道細小電弧，擊向$n的$l！',
      '$N衣袂被風雷之氣鼓盪，掌心雷光一閃，拍向$n的$l！',
    ],
    dodgeMsgs: ['$n身影被風聲一帶，借雷光倏地閃到一旁，這一招只劈中了殘影。'],
    performs: {
      p1: { name: '風雷遁影', kind: 'damage', mult: 2.85, cost: 74, minLevel: 60, msg: '{HIC}$N身形化作一道風雷殘影，瞬息間已欺近$n身前，一式「風雷遁影」直擊$n！{NOR}' },
      p2: { name: '雷翼千里', kind: 'aoe', mult: 1.86, cost: 92, minLevel: 75, msg: '{HIY}$N背後雷光凝成一對虛影雙翼，振翅間雷電四散，「雷翼千里」逼得$n連退數步！{NOR}' },
    },
  },
  'wuse-shenguang': {
    name: '五色神光', type: 'special', cats: ['spells'], breakthrough: 18, dazuo: 1.45,
    desc: '傳說中的真靈神通，五色神光流轉可刷落萬物、鎮壓法寶；凡人修士雖只得皮毛，亦足以威懾一方。',
    actions: [
      '$N掌心浮現五色華光，輕輕一刷，神光掃向$n的$l！',
      '$N五指一張，青黃赤白黑五色靈光輪轉，照向$n的$l！',
      '$N周身神光流轉，抬手一揮，五色光華如潮水般湧向$n的$l！',
    ],
    performs: {
      p1: { name: '五色刷落', kind: 'damage', mult: 3.1, cost: 90, minLevel: 80, msg: '{HIY}$N掌心五色神光一閃，一式「五色刷落」當頭刷向$n，靈光到處萬法皆滯！{NOR}' },
      p2: { name: '神光鎮世', kind: 'aoe', mult: 2.0, cost: 110, minLevel: 95, msg: '{HIY}$N五色神光大盛，化作一圈圈光輪「神光鎮世」向四周鎮壓而下，$n只覺週身靈力一滯！{NOR}' },
    },
  },

  // ---------- 騎士光劍（2 門 / 5 招） ----------
  'guangjian-jiujue': {
    name: '光劍九訣', type: 'special', cats: ['sword', 'parry'], breakthrough: 16, dazuo: 1.35,
    desc: '費摩爾騎士團流傳的光劍九訣，以靈力貫注劍身、劍刃化光；招式簡潔凌厲，最重一瞬決斷。',
    actions: [
      '$N手腕一震，$w劍刃亮起一道灼白劍光，直刺$n的$l！',
      '$N踏前半步，$w斜斬而下，拖出一道明亮的光弧切向$n的$l！',
      '$N反手撩劍，$w的光刃在空氣中留下一道殘光，削向$n的$l！',
    ],
    parryMsgs: ['$n$w一橫，光刃交擊處迸出一串細碎星火，將這一擊卸開。'],
    performs: {
      p1: { name: '光刃裂空', kind: 'damage', mult: 2.7, cost: 62, minLevel: 45, msg: '{HIW}$N高舉$w，劍刃上的光芒暴漲，一式「光刃裂空」當頭斬落！{NOR}' },
      p2: { name: '九訣連星', kind: 'multi', hits: 4, cost: 100, minLevel: 80, msg: '{HIW}$N劍訣連催，$w化作九道星光般的光刃，「九訣連星」連環攢向$n！{NOR}' },
    },
  },
  'xinghe-zhanguang': {
    name: '星河戰光', type: 'special', cats: ['sword', 'parry'], breakthrough: 17, dazuo: 1.4,
    desc: '以星輝之力灌注光劍的實戰劍術，劍勢如星河奔流、生生不息；守時如星幕垂落，攻時如戰光破夜。',
    actions: [
      '$N$w一揮，劍光如星河傾瀉般掃向$n的$l！',
      '$N劍勢一轉，$w劃出一道璀璨星弧，切向$n的$l！',
      '$N身隨劍走，$w帶著點點星芒直刺$n的$l！',
    ],
    parryMsgs: ['$n$w一抖，星輝般的劍幕在身前展開，穩穩接下了這一招。'],
    performs: {
      p1: { name: '星河斷流', kind: 'damage', mult: 2.95, cost: 76, minLevel: 60, msg: '{HIC}$N$w一劍斬出，劍光如星河橫空，「星河斷流」硬生生截斷$n的攻勢並反削而去！{NOR}' },
      p2: { name: '戰光不滅', kind: 'aoe', mult: 1.92, cost: 96, minLevel: 75, msg: '{HIW}$N周身亮起不滅戰光，$w揮灑間光刃四散，「戰光不滅」照亮全場、逼向$n！{NOR}' },
    },
  },
};

// 秘笈：學習途徑（各坊市商店）。預設放在凡人世界 w-fanren-human；光劍放在費摩爾 fillmore。
export const WEAPON_SCHOOL_MANUALS = {
  'tiancan-bianfa': { max: 150, value: 12000, seller: 'tainan-smith' },
  'xuanshui-zhangfa': { max: 150, value: 12000, seller: 'tainan-smith' },
  'chiyan-ruanbian': { max: 165, value: 24000, seller: 'kuixing-shopkeeper' },
  'xuantie-bianfa': { max: 175, value: 32000, seller: 'kuixing-shopkeeper' },
  'longwen-qiangfa': { max: 175, value: 34000, seller: 'kuixing-shopkeeper' },
  'puti-zhangfa': { max: 165, value: 26000, seller: 'kuixing-shopkeeper' },
  'tieji-qiangfa': { max: 175, value: 36000, seller: 'kuixing-shopkeeper' },
  'bihai-chaosheng-bian': { max: 190, value: 54000, seller: 'dajin-shopkeeper' },
  'yubao-jue': { max: 170, value: 42000, seller: 'tianxing-shopkeeper' },
  'qingzhu-fengyun-jian': { max: 185, value: 64000, seller: 'tianxing-shopkeeper' },
  'fenglei-dunjia': { max: 185, value: 58000, seller: 'tianxing-shopkeeper' },
  'wuse-shenguang': { max: 200, value: 98000, seller: 'dajin-shopkeeper' },
  'guangjian-jiujue': { max: 175, value: 38000, seller: 'engineer', zone: 'fillmore' },
  'xinghe-zhanguang': { max: 190, value: 58000, seller: 'engineer', zone: 'fillmore' },
};

function manualItem(skillId, { max, value }) {
  const skillName = WEAPON_SCHOOL_SKILLS[skillId].name;
  return {
    name: `《${skillName}》秘笈`,
    ids: [`${skillId}-manual`, `${skillId} manual`, `${skillName}秘笈`, `《${skillName}》秘笈`, skillName],
    unit: '冊', type: 'book', value, weight: 1,
    book: { skill: skillId, max },
    desc: `記載「${skillName}」修練法門的秘笈，紙頁泛黃、靈光內蘊；study 可習得此門武功。`,
  };
}

/** 把新武器流派武功注入 skills，並在各坊市商店上架對應秘笈。 */
export function installWeaponSchools(skills, zonesById) {
  for (const [id, def] of Object.entries(WEAPON_SCHOOL_SKILLS)) {
    if (!skills[id]) skills[id] = def;
  }
  for (const [skillId, spec] of Object.entries(WEAPON_SCHOOL_MANUALS)) {
    const zoneId = spec.zone || 'w-fanren-human';
    const zone = zonesById?.[zoneId];
    if (!zone) continue;
    const key = `${skillId}-manual`;
    zone.items ||= {};
    if (!zone.items[key]) zone.items[key] = manualItem(skillId, spec);
    const seller = zone.npcs?.[spec.seller];
    const sells = seller?.shop?.sells;
    if (Array.isArray(sells) && !sells.includes(key)) sells.push(key);
  }
  return skills;
}

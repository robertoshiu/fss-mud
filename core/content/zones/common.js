// 共用物品與天劫 NPC（沒有房間）。

export default {
  id: 'common',
  name: '共用',
  reset: 3600,
  rooms: {},
  npcs: {
    'thunder-spirit': {
      name: '雷劫靈', ids: ['thunder spirit', 'spirit', '雷劫靈', '天劫'], gender: 'none', level: 60,
      desc: '由天雷凝聚而成的人形，全身纏繞著藍白色的電弧，每走一步地面就焦黑一片。',
      skills: { unarmed: 60, dodge: 50, parry: 50, force: 60 }, flags: ['boss'],
      attackMsgs: ['$N化作一道落雷，直劈$n的$l！', '$N雙掌一合，一團球狀閃電撞向$n的$l。'],
    },
    'heart-demon': {
      name: '心魔', ids: ['heart demon', 'demon', '心魔', '天劫'], gender: 'none', level: 100,
      desc: '一個和你長得一模一樣的身影，眼神卻充滿了你最深的恐懼與慾望。',
      skills: { unarmed: 100, dodge: 90, parry: 90, force: 100 }, flags: ['boss'],
      attackMsgs: ['$N用你最熟悉的招式攻向$n的$l，冷笑道：「你打得過自己嗎？」', '$N低聲說出$n最不願想起的往事，一掌趁虛拍向$n的$l。'],
    },
    'star-tribulation': {
      name: '星劫', ids: ['star tribulation', 'tribulation', '星劫', '天劫'], gender: 'none', level: 180,
      desc: '天上的星辰彷彿被扯了下來，化作一團不斷坍縮的光。那是星團本身對修行者的考驗。',
      skills: { unarmed: 180, dodge: 160, parry: 160, force: 180 }, flags: ['boss'],
      attackMsgs: ['$N墜下一顆燃燒的流星，砸向$n的$l！', '$N周圍的空間扭曲，一股引力撕扯著$n的$l。'],
    },
  },
  items: {
    // 武器
    'wooden-sword': { name: '木劍', ids: ['wooden sword', 'sword', '木劍', '劍'], unit: '把', type: 'weapon', weapon: { skill: 'sword', damage: 4 }, value: 20, weight: 2, desc: '用硬木削成的練習劍，劍身上還留著刀痕。' },
    'iron-sword': { name: '鐵劍', ids: ['iron sword', 'sword', '鐵劍', '劍'], unit: '把', type: 'weapon', weapon: { skill: 'sword', damage: 8 }, value: 80, weight: 4, desc: '一把普通的鐵劍，劍刃開得還算鋒利。' },
    'steel-sword': { name: '精鋼劍', ids: ['steel sword', 'sword', '精鋼劍', '劍'], unit: '把', type: 'weapon', weapon: { skill: 'sword', damage: 14 }, value: 400, weight: 4, desc: '以王都工坊的精鋼打造，劍身映著冷冷的青光。' },
    spad: { name: '騎士光劍', ids: ['spad', 'light sword', '光劍', '騎士光劍', '劍'], unit: '把', type: 'weapon', weapon: { skill: 'sword', damage: 22 }, value: 3000, weight: 3, desc: '騎士專用的光劍（Spad），劍柄一按，便會伸出一道嗡嗡作響的光刃。' },
    'iron-blade': { name: '鐵刀', ids: ['iron blade', 'blade', '鐵刀', '刀'], unit: '把', type: 'weapon', weapon: { skill: 'blade', damage: 9 }, value: 90, weight: 5, desc: '厚背薄刃的單刀，砍起來比劍更有分量。' },
    'leather-whip': { name: '牛皮鞭', ids: ['leather whip', 'whip', '牛皮鞭', '鞭'], unit: '條', type: 'weapon', weapon: { skill: 'whip', damage: 7 }, value: 80, weight: 2, desc: '浸過桐油的牛皮長鞭，甩起來呼呼作響。' },
    'quarterstaff': { name: '齊眉棍', ids: ['quarterstaff', 'staff', '齊眉棍', '棍'], unit: '根', type: 'weapon', weapon: { skill: 'staff', damage: 8 }, value: 70, weight: 4, desc: '與眉同高的白蠟木棍，少林與丐幫弟子都愛用。' },
    'steel-spear': { name: '鋼槍', ids: ['steel spear', 'spear', '鋼槍', '槍'], unit: '桿', type: 'weapon', weapon: { skill: 'staff', damage: 15 }, value: 420, weight: 6, desc: '紅纓鋼槍，騎士團步兵的制式兵器。' },
    'steel-saber': { name: '精鋼刀', ids: ['steel saber', 'saber', '精鋼刀', '刀'], unit: '把', type: 'weapon', weapon: { skill: 'blade', damage: 15 }, req: { realm: 'mortal' }, value: 420, weight: 5, desc: '以王都精鋼打造的單刀，刀背厚實。' },
    knuckles: { name: '鐵指虎', ids: ['knuckles', '指虎', '鐵指虎'], unit: '副', type: 'weapon', weapon: { skill: 'unarmed', damage: 6 }, value: 60, weight: 1, desc: '套在拳頭上的鐵環，打起人來格外疼。' },
    wand: { name: '魔導杖', ids: ['wand', 'staff', '魔導杖', '杖'], unit: '根', type: 'weapon', weapon: { skill: 'spells', damage: 8 }, value: 150, weight: 2, desc: '頂端鑲著星晶的短杖，能讓魔導的威力更集中。' },
    // 防具
    cloth: { name: '布衣', ids: ['cloth', '布衣', '衣服'], unit: '件', type: 'armor', armor: { slot: 'body', ac: 1 }, value: 10, weight: 1, desc: '一件洗得發白的粗布衣。' },
    'leather-armor': { name: '皮甲', ids: ['leather armor', 'armor', '皮甲'], unit: '件', type: 'armor', armor: { slot: 'body', ac: 4 }, value: 120, weight: 5, desc: '用荒原獸皮硝製的護甲，輕便耐用。' },
    'knight-armor': { name: '騎士鎧', ids: ['knight armor', 'armor', '騎士鎧', '鎧甲'], unit: '套', type: 'armor', armor: { slot: 'body', ac: 12 }, value: 1500, weight: 10, desc: '格利斯騎士團的制式鎧甲，胸口刻著王國的星紋。' },
    robe: { name: '道袍', ids: ['robe', '道袍', '袍'], unit: '件', type: 'armor', armor: { slot: 'body', ac: 5 }, value: 300, weight: 2, desc: '以靈蠶絲織成的道袍，穿上去冬暖夏涼。' },
    boots: { name: '皮靴', ids: ['boots', '皮靴', '靴子'], unit: '雙', type: 'armor', armor: { slot: 'feet', ac: 1 }, value: 50, weight: 1, desc: '一雙結實的皮靴。' },
    helmet: { name: '鐵盔', ids: ['helmet', '鐵盔', '頭盔'], unit: '頂', type: 'armor', armor: { slot: 'head', ac: 2 }, value: 100, weight: 3, desc: '一頂護住額頭與後腦的鐵盔。' },
    gloves: { name: '手套', ids: ['gloves', '手套'], unit: '雙', type: 'armor', armor: { slot: 'hands', ac: 1 }, value: 40, weight: 1, desc: '一雙皮手套。' },
    // 食物飲水
    bread: { name: '麵包', ids: ['bread', '麵包'], unit: '個', type: 'food', food: 40, value: 5, weight: 1, desc: '一個烤得金黃的圓麵包。' },
    'beast-meat': { name: '獸肉', ids: ['beast meat', 'meat', '獸肉', '肉'], unit: '塊', type: 'food', food: 45, value: 6, weight: 2, desc: '從野獸身上割下來的一塊肉，烤一烤就能填飽肚子。' },
    'dry-ration': { name: '乾糧', ids: ['dry ration', 'ration', '乾糧'], unit: '包', type: 'food', food: 50, value: 6, weight: 1, desc: '一包用油紙裹著的乾餅和肉乾，出門在外的人身上多少都帶著。' },
    dumpling: { name: '包子', ids: ['dumpling', '包子'], unit: '個', type: 'food', food: 60, value: 10, weight: 1, desc: '熱騰騰的肉包子，咬一口滿嘴湯汁。' },
    waterskin: { name: '水袋', ids: ['waterskin', '水袋'], unit: '個', type: 'drink', drink: 40, uses: 5, value: 15, weight: 2, desc: '羊皮縫成的水袋，可以在井邊或溪邊裝水（fill）。' },
    // 丹藥
    salve: { name: '金創藥', ids: ['salve', '金創藥', '藥'], unit: '包', type: 'pill', pill: { effect: 'hp', amount: 80 }, value: 50, weight: 1, desc: '治外傷的藥粉，用 eat 服下（敷上）。' },
    'jing-pill': { name: '養精丹', ids: ['jing pill', '養精丹', '丹'], unit: '顆', type: 'pill', pill: { effect: 'jing', amount: 60 }, value: 60, weight: 1, desc: '恢復精神的丹藥。' },
    'neili-pill': { name: '回氣丹', ids: ['neili pill', '回氣丹', '丹'], unit: '顆', type: 'pill', pill: { effect: 'neili', amount: 60 }, value: 80, weight: 1, desc: '恢復內力的丹藥。' },
    // 突破材料
    'zhuji-pill': { name: '築基丹', ids: ['zhuji pill', '築基丹'], unit: '顆', type: 'pill', pill: { effect: 'realm', realm: 'zhuji' }, value: 2000, weight: 1, desc: '修士突破築基境界時服用的靈丹，藥香清冽。' },
    'jindan-pill': { name: '凝金丹', ids: ['jindan pill', '凝金丹'], unit: '顆', type: 'pill', pill: { effect: 'realm', realm: 'jindan' }, value: 8000, weight: 1, desc: '色澤如金的丹藥，能助修士凝結金丹。荒野盜賊與遺跡守衛身上偶爾帶著。' },
    'yuanying-fruit': { name: '元嬰果', ids: ['yuanying fruit', 'fruit', '元嬰果'], unit: '顆', type: 'pill', pill: { effect: 'realm', realm: 'yuanying' }, value: 30000, weight: 1, desc: '形似嬰孩的奇異果實，只生長在超帝國遺跡深處。' },
    'beast-hide': { name: '獸皮', ids: ['beast hide', 'hide', '獸皮', '皮'], unit: '張', type: 'misc', value: 40, weight: 2, desc: '剛剝下來的獸皮，還帶著野獸的氣味。當鋪收，能換幾個錢。' },
    'fine-hide': { name: '上等獸皮', ids: ['fine hide', 'hide', '上等獸皮', '獸皮', '皮'], unit: '張', type: 'misc', value: 200, weight: 2, desc: '毛色油亮、沒什麼破洞的好皮子，皮貨商人搶著要。' },
    'rare-hide': { name: '奇獸皮', ids: ['rare hide', 'hide', '奇獸皮', '獸皮', '皮'], unit: '張', type: 'misc', value: 800, weight: 3, desc: '從罕見的異獸身上剝下來的皮，摸起來隱隱有股熱氣，價值不菲。' },
    'comet-crystal': { name: '彗星碎晶', ids: ['comet crystal', 'crystal', '彗星碎晶', '碎晶'], unit: '塊', type: 'misc', value: 500, weight: 1, desc: '史坦德彗星落下的碎片，內部有星光在流轉。可以賣給當鋪換錢。' },
    'comet-core': { name: '彗星核晶', ids: ['comet core', 'core', '彗星核晶', '核晶'], unit: '顆', type: 'pill', pill: { effect: 'realm', realm: 'huashen' }, value: 100000, weight: 1, desc: '彗星碎片中最純粹的核心，傳說能讓修士觸摸到化神的門檻。' },
    // 書籍
    primer: { name: '識字課本', ids: ['primer', 'book', '識字課本', '課本'], unit: '本', type: 'book', book: { skill: 'literate', max: 20 }, value: 30, weight: 1, desc: '給孩童啟蒙用的課本，從星團通用文字教起。（study primer）' },
    'sword-manual': { name: '劍譜殘卷', ids: ['sword manual', 'manual', '劍譜', '劍譜殘卷'], unit: '本', type: 'book', book: { skill: 'sword', max: 50 }, value: 500, weight: 1, desc: '不知哪位劍客留下的劍譜，缺了好幾頁。' },
    'force-manual': { name: '吐納圖', ids: ['force manual', 'manual', '吐納圖'], unit: '幅', type: 'book', book: { skill: 'force', max: 50 }, value: 500, weight: 1, desc: '畫著人體經脈與呼吸法的古圖。' },
    // 師門差事（deliver）：由師父發出，只能交給指定的同門；quest 旗標讓它不能被丟棄／賣掉。
    'sect-letter': { name: '師門密函', ids: ['sect letter', 'secret letter', 'missive', '密函', '師門密函'], unit: '封', type: 'misc', flags: ['quest'], value: 0, weight: 0, desc: '封口處蓋著師門印信的密函，不得拆閱。只能交給指定的同門。' },
    // 路線修正後留在城鎮／官道旁的指路牌（不可撿起，只看得到安全動線）。
    'road-sign': { name: '路旁指路牌', ids: ['road sign', 'signpost', '路牌', '指路牌', '路旁指路牌'], unit: '面', type: 'misc', flags: ['noget'], value: 0, weight: 999, desc: '一面新釘的指路牌，寫著往來城鎮、客棧與各派山門的方向；原本擋在路上的煞星已被引到旁支，主幹道如今可以安心通行。' },
  },
};

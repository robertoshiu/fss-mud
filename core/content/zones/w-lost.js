import { applyRouteFixes } from '../route-fixes.js';

const zoneData = {
  id: 'w-lost',
  name: '異界・失落的國度',
  reset: 900,
  world: { key: 'lost', name: '失落的國度', levels: '60–100', homage: '失落的國度' },

  rooms: {
    'entry': {
      name: '愚人鎮・新手渡口',
      desc: '星門的光在你身後闔上，四周迷霧茫茫，腳下是「失落的國度」新手起點愚人鎮外的石砌渡口。殘缺石柱上刻著「有失落的地方就有愛」的古老銘文，水底隱約映著沉沒於海底的坎德斯王國輪廓。北邊石堤伸進陰森的鬼魅森林，西邊一條月光灑落的小路通往月光村。在此輸入 portal home 可返回萬界星門。',
      exits: { north: 'mist-marsh', west: 'moon-village-gate' },
      flags: ['water', 'portal', 'safe', 'outdoor'],
      details: {
        '石柱|銘文': '石柱上刻著坎德斯遺民的口號：「有失落的地方就有愛（Where is lost, where is love）」。',
        '坎德斯|水底': '相傳四千年前伊克斯國王以紫水晶與邪神同歸於盡，整座坎德斯王國因此沉沒。',
      },
    },

    'mist-marsh': {
      name: '黑暗大陸・鬼魅森林',
      desc: '石堤通往黑暗大陸外圍的「鬼魅森林」，白霜覆滿枯葦，霧中徘徊著受黑暗魔氣侵蝕的迷霧幽影。西邊一點暖黃篝火是迪納鎮與摩里斯商人的貨棧，北邊霧中矗立著一座半沉的巨大古城門。南邊回愚人鎮渡口。往東有一條通往腐葦泥沼的小路，越往深處對手越強，是練功的去處。',
      exits: { south: 'entry', west: 'peddler-camp', north: 'sunken-gate', east: 'train-58' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'mist-shade', max: 2 }],
      details: {
        '城門|北邊': '那是沉沒的坎德斯王城遺跡，受邪神力量牽引而重現迷霧之中。',
      },
    },

    'peddler-camp': {
      name: '迪納鎮・摩里斯貨棧',
      desc: '小土丘上篝火正旺，將陰冷迷霧推開一圈。貨車旁掛著「摩里斯鐵匠鋪」招牌，鐵匠大師兄「哈伯特」正擦拭著紫翎劍、聖徽鎖子甲與恆熱斗篷，旁邊放著幾瓶補血的王冠藥劑。東邊回鬼魅森林。',
      exits: { east: 'mist-marsh' },
      flags: ['inn', 'outdoor', 'safe'],
      spawns: [{ npc: 'peddler', max: 1 }],
      details: {
        '貨車|兵器': '貨架上從新手劍、紫翎劍到防凍的恆熱斗篷一應俱全。',
      },
    },

    'sunken-gate': {
      name: '沉沒的坎德斯城門',
      desc: '半沉於黑水中的宏偉石門，門楣雕著「坎德斯王國」王冠與紫色水晶徽記。當年伊克斯國王與邪神一戰令王國沉海，至今仍有身披鏽甲的坎德斯亡兵死守城門洞。南邊回鬼魅森林，北邊踏入坎德斯王道。',
      exits: { south: 'mist-marsh', north: 'kings-road' },
      flags: ['outdoor'],
      spawns: [{ npc: 'drowned-soldier', max: 2 }],
      details: {
        '門楣|紫水晶': '原本鑲嵌紫色水晶的凹槽如今空空如也，僅剩細微紫光殘留。',
      },
    },

    'kings-road': {
      name: '坎德斯王道',
      desc: '寬闊石板大道直貫沉沒王城，昔日騎士羅塔與路易曾率軍由此出征。大道兩側石屋傾頹，受詛咒的闇黑騎士與亡兵仍日夜巡邏。西邊是拜瑞爾聖堂遺跡，東邊為索丹法師書殿，北邊直通邪神要塞前庭。',
      exits: { south: 'sunken-gate', north: 'palace-court', west: 'cathedral-nave', east: 'royal-library' },
      flags: ['outdoor', 'dark'],
      spawns: [{ npc: 'death-knight', max: 2 }, { npc: 'drowned-soldier', max: 1 }],
      details: {
        '大道|蹄印': '石板上滿是戰馬鐵蹄與黑暗魔火灼燒的痕跡。',
      },
    },

    'cathedral-nave': {
      name: '拜瑞爾聖堂遺跡',
      desc: '仿照史庫爾島拜瑞爾城牧師公會所建的宏偉大教堂，穹頂已塌了一半，廊柱上盤踞著兇惡石像鬼。北面祭壇後殿透出濃烈血腥與蝙蝠振翅聲，螺旋石梯往上通往聖鐘樓，地上暗門往下通向陰森的「索斯古墓」。東邊回王道。',
      exits: { east: 'kings-road', north: 'cathedral-apse', up: 'bell-tower', down: 'catacomb-stair' },
      flags: ['dark'],
      spawns: [{ npc: 'gargoyle', max: 2 }],
      details: {
        '花窗|聖十字架': '殘存花窗描繪著牧師米瑞安高舉聖十字架召喚光明援軍的歷史一幕。',
      },
    },

    'cathedral-apse': {
      name: '祭壇後殿・暗夜血壇',
      desc: '大教堂後殿被黑霧與紅燭吞沒，聖十字架被倒懸壁上，數群烈火蝙蝠在穹頂盤旋。邪神五大爪牙之一、吸血鬼公會始祖「索斯」披著暗紅斗篷立於血壇之前，手中把玩著一枚紫水晶碎片。南邊回聖堂中殿。',
      exits: { south: 'cathedral-nave' },
      flags: ['dark'],
      spawns: [{ npc: 'archbishop', max: 1 }],
      details: {
        '血壇|蝙蝠': '索斯本是由蝙蝠幻化而成的吸血鬼始祖，懼怕烈日與聖十字架，卻在暗夜中近乎無敵。',
      },
    },

    'bell-tower': {
      name: '牧師聖鐘樓',
      desc: '四面透風的鐘樓之頂，聖鐘已裂，鐘舌不知去向。當年與凱瑞納共創牧師公會的虔誠牧師「米瑞安」仍手執聖十字架守候於此，企盼重新敲響晨鐘驅散籠罩坎德斯的黑暗迷霧。往下回聖堂中殿。',
      exits: { down: 'cathedral-nave' },
      flags: ['safe'],
      spawns: [{ npc: 'bell-ringer', max: 1 }],
      details: {
        '聖鐘|麻繩': '只要尋回被石像鬼叼走的聖鐘鐘舌，光明鐘聲就能震懾黑暗軍團。',
      },
    },

    'catacomb-stair': {
      name: '索斯古墓石階',
      desc: '暗門底下是通往「索斯古墓」與「封印之塔地宮」的潮濕石階，壁龕裡堆滿白骨，食屍鬼在暗處發出低沉啃咬聲。北邊進入地下墓穴，往上回聖堂。',
      exits: { up: 'cathedral-nave', northeast: 'catacombs' },
      flags: ['dark'],
      spawns: [{ npc: 'crypt-ghoul', max: 1 }],
      details: {
        '白骨|壁龕': '這些都是在坎德斯大爆炸中殉難的王城百姓遺骸。',
      },
    },

    'catacombs': {
      name: '封印之塔・地宮',
      desc: '縱橫交錯的地下魔窟，牆壁刻滿封印之塔力之宮與地之宮的古老陣紋。幾頭食屍鬼在骨堆間爬行，東邊盡頭是一扇灼熱的赤鐵魔門。南邊回石階。',
      exits: { southwest: 'catacomb-stair', east: 'guard-crypt' },
      flags: ['dark'],
      spawns: [{ npc: 'crypt-ghoul', max: 2 }],
      details: {
        '魔門': '門縫裡滲出硫磺與惡魔之血的灼熱氣息。',
      },
    },

    'guard-crypt': {
      name: '艾索魔殿・惡魔密室',
      desc: '赤鐵魔門後是一座熔岩紋飾的地下戰殿，正是惡魔島與艾索城惡魔勢力在此設下的前線據點。邪神麾下力量最強的惡魔領主、惡魔公會創始者「戴諾」揮舞利爪鎮守於此，石梯往上可直通邪神要塞前庭。西邊回地宮。',
      exits: { west: 'catacombs', up: 'palace-court' },
      flags: ['dark'],
      spawns: [{ npc: 'guard-captain', max: 1 }],
      details: {
        '熔岩|魔紋': '地面刻著惡魔護身符的暗紅法陣。',
      },
    },

    'royal-library': {
      name: '索丹法師書殿',
      desc: '圓頂石殿內堆滿記載著諾特柏山、紫色水晶與九大公會起源的古籍，半空浮著幽綠魔法燈火。北面小門是光明聖殿密室，螺旋鐵梯往上通往索丹黑魔塔頂層。西邊回坎德斯王道。',
      exits: { west: 'kings-road', north: 'archive', up: 'mage-spire' },
      flags: ['dark'],
      spawns: [{ npc: 'mist-shade', max: 1 }, { item: 'kingdom-annals', max: 1 }],
      details: {
        '書架|古籍': '其中一冊正是《坎德斯王國編年殘卷》，詳載伊克斯國王與邪神的宿命之戰。',
      },
    },

    'archive': {
      name: '光明聖殿密室',
      desc: '一間由溫暖聖光護持的靜室，桌上點著不滅明燈。棄暗投明的大魔法師「凱瑞納」正研讀著南極與黑暗大陸傳來的古文密信，身旁站著創立戰士公會的坎德斯第一戰士「羅塔」與騎士領袖「路易」，三位傳奇英雄正籌劃討伐邪神要塞。南邊回法師書殿。',
      exits: { south: 'royal-library' },
      flags: ['safe'],
      spawns: [{ npc: 'chronicler', max: 1 }, { npc: 'rotar', max: 1 }, { npc: 'louie', max: 1 }],
      details: {
        '密信|地圖': '桌上攤開的正是黑暗大陸邪神要塞五層構造圖與十聖器的記載。',
      },
    },

    'mage-spire': {
      name: '索丹魔塔・星象頂層',
      desc: '螺旋鐵梯盡頭是冰冷高聳的索丹法師塔頂層，水晶穹頂映照著諾特柏山的暗星。原與凱瑞納同門修法、卻選擇效忠邪神並於索丹城創立魔法師公會的「黑魔法師 尤麗」手握魔杖傲立塔心，掌控著第三枚紫水晶碎片。往下回法師書殿。',
      exits: { down: 'royal-library' },
      flags: [],
      spawns: [{ npc: 'court-mage', max: 1 }],
      details: {
        '魔陣|書桌': '星象儀上寫著邪神密令：「絕不能讓凱瑞納重聚紫色水晶！」',
      },
    },

    'palace-court': {
      name: '邪神要塞・前庭',
      desc: '坎德斯王道盡頭，一座漆黑猙獰的五層魔堡拔地而起——正是黑暗大陸終極禁地「邪神要塞」！前庭堆滿歷代挑戰者的斷甲，闇黑騎士與石像鬼森嚴把守。北面高大魔門直通黑暗王座廳，石梯往下通向艾索魔殿。南邊回王道。',
      exits: { south: 'kings-road', north: 'throne-hall', down: 'guard-crypt' },
      flags: ['outdoor'],
      spawns: [{ npc: 'death-knight', max: 1 }, { npc: 'gargoyle', max: 1 }],
      details: {
        '要塞|魔門': '傳說唯有踏破邪神要塞，方能奪得永久留存世間的「十聖器」與鑽石神劍。',
      },
    },

    'throne-hall': {
      name: '邪神要塞・黑暗王座',
      desc: '無盡陰寒的黑暗大殿中，九級黑曜石台階之上，披著「邪神披風」的半獸人魔王端坐王座——它正是遠古惡龍吸收黑暗力量幻化而成的「黑暗大陸 邪神」！身旁懸浮著足以炸沉大陸的毀滅「中子球」，王座前還插著當年伊克斯國王遺落的「鑽石神劍」殘光。南邊退回要塞前庭。',
      exits: { south: 'palace-court' },
      flags: ['dark'],
      spawns: [{ npc: 'crownless-king', max: 1 }],
      details: {
        '王座|中子球': '黑曜石王座散發著令人窒息的威壓，中子球暗紫電弧劈啪作響。',
      },
    },

    // ---------- 練功路線（Lv58–98） ----------
    'train-58': {
      details: {
              "泥沼|氣泡": "水面上的綠沫一踩就散，底下的泥卻越陷越深。氣泡破開時帶出一股腥臭，遠處水下傳來的鳴叫像在打嗝。",
            },
      name: '腐葦泥沼',
      desc: '迷霧裡一片望不到邊的泥沼，枯黃蘆葦長得比人還高，水面浮著一層油亮的綠沫。每走一步，腳下就咕嘟冒出一串帶腥臭的氣泡。遠處偶爾傳來沉悶的鳴叫，像有什麼東西在水下打嗝。往西回到黑暗大陸・鬼魅森林；往東再深入是沉船黑灘，那裡的對手更強。',
      exits: { west: 'mist-marsh', east: 'train-63' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-blister-bog-toad', max: 1 }],
    },

    'train-63': {
      details: {
              "船骸|破帆": "擱淺的船骸一艘疊著一艘，船釘早已鏽斷。破帆在風裡嘆息般地響，船板上的藤壺殼一摸就碎。",
            },
      name: '沉船黑灘',
      desc: '退潮後露出的一片黑沙灘，擱淺的船骸一艘疊著一艘，歪斜的桅杆刺向灰濛濛的天空。船板上爬滿藤壺與海藻，風吹過破帆，發出嘆息般的聲響。沙裡偶爾閃過一點白，是被浪磨亮的骨頭。往西回到腐葦泥沼；往東再深入是淹沒的長街，那裡的對手更強。',
      exits: { west: 'train-58', east: 'train-68' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-bonecrust-crab', max: 1 }],
    },

    'train-68': {
      details: {
              "石屋|噴泉": "石屋的門窗被泥沙封死，窗框邊緣還留著海藻的印子。乾涸的噴泉水池底躺著幾枚長綠鏽的錢幣，幣面花紋已看不出來。",
            },
      name: '淹沒的長街',
      desc: '沉沒王城外圍的一條長街，海水退去後仍留著齊膝的黑水。兩旁石屋的門窗都被泥沙封死，屋簷下垂著一串串發白的海藻，像死人的頭髮。街心噴泉早已乾涸，池底躺著幾枚長滿綠鏽的錢幣。往西回到沉船黑灘；往東再深入是王陵積水墓廊，那裡的對手更強。',
      exits: { west: 'train-63', east: 'train-73' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-street-drowned-wraith', max: 1 }],
    },

    'train-73': {
      details: {
              "墓廊|磷火": "壁上的磷火隨氣流輕輕搖曳，映得積水一片幽綠。翻倒的棺木裡散著碎骨與陪葬的銅器，有些銅器竟還泛著新光。",
            },
      name: '王陵積水墓廊',
      desc: '地底一條長長的墓廊，積水漫過石階，水面倒映著壁上搖曳的幽綠磷火。兩側石龕裡的棺木大多已經翻倒，陪葬的器物散落一地。空氣又濕又冷，每吸一口氣都像有水灌進肺裡。往西回到淹沒的長街；往東再深入是斷柱王庭廣場，那裡的對手更強。',
      exits: { west: 'train-68', east: 'train-78' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-blind-crypt-eel', max: 1 }],
    },

    'train-78': {
      details: {
              "石柱|無頭石像": "斷柱上的浮雕依稀是王庭出征的場面，人物面目已被海水蝕平。無頭石像周圍的碎石排列得太整齊，像有人特意擺過。",
            },
      name: '斷柱王庭廣場',
      desc: '王城中央一片巨大的廣場，數十根石柱倒的倒、斷的斷，浮雕被海水蝕得只剩模糊輪廓。正中立著一尊無頭石像，石座四周散落的碎石排列得有些古怪，不像是被浪沖來的。往西回到王陵積水墓廊；往東再深入是焦黑裂谷，那裡的對手更強。',
      exits: { west: 'train-73', east: 'train-83' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-mossworn-sentinel', max: 1 }],
    },

    'train-83': {
      details: {
              "火光|爪痕": "谷底的火光把岩壁映成暗紅，熱風推得人往後退。岩壁上的爪痕深如刀刻，邊緣竟還帶著一絲沒有冷透的焦黑。",
            },
      name: '焦黑裂谷',
      desc: '大地在此裂開一道長長的深谷，谷底透出暗紅的火光，熱風夾著硫磺味一陣陣湧上來。岩壁被燒得焦黑發亮，上頭留著巨大的爪痕。這裡寸草不生，連迷霧都不敢靠近。往西回到斷柱王庭廣場；往東再深入是黑幡祭營，那裡的對手更強。',
      exits: { west: 'train-78', east: 'train-88' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-cinder-hound', max: 1 }],
    },

    'train-88': {
      details: {
              "黑幡|指骨": "黑幡的布面被風撕得殘破，幡腳綴著的指骨在火光下泛白。營火燒的是棺板，火焰竟帶著一點幽綠。",
            },
      name: '黑幡祭營',
      desc: '魔堡外牆下一片簡陋的營地，帳篷用黑布與獸皮胡亂搭成，營火燒的是不知從哪拆來的棺板。帳前插著一排黑幡，幡腳綴滿乾枯的指骨。營中瀰漫著焚香與腐肉混雜的怪味。往西回到焦黑裂谷；往東再深入是黑曜城垛，那裡的對手更強。',
      exits: { west: 'train-83', east: 'train-93' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-eyeless-zealot', max: 1 }],
    },

    'train-93': {
      details: {
              "垛口|旗幟": "黑曜石垛口摸上去冰涼光滑，像永遠不會融的冰。城上爛成灰的旗幟在夜風裡幾乎看不出顏色，只餘一根焦黑的旗桿。",
            },
      name: '黑曜城垛',
      desc: '魔堡最外一圈的城牆頂端，黑曜石砌成的垛口冰冷光滑，摸上去像一塊永遠不會融的冰。城下黑霧翻湧，城上的旗幟早已爛成了灰。夜空中不時有巨大的黑影掠過，捲起帶著血腥味的風。往西回到黑幡祭營；往東再深入是深淵之緣，那裡的對手更強。',
      exits: { west: 'train-88', east: 'train-98' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-parapet-giant-bat', max: 1 }],
    },

    'train-98': {
      details: {
              "深淵|呼吸": "平台邊緣的岩石光滑如鏡，蹲下能聽見深淵裡極緩慢的吐息。看久了，彷彿黑暗正沿著腳踝一寸寸往上爬。",
            },
      name: '深淵之緣',
      desc: '黑石平台的盡頭是一道望不見底的深淵，邊緣的岩石被某種巨力磨得光滑如鏡。從底下升起的不是風，而是一聲聲極其緩慢的呼吸。站得久了，會覺得腳下的黑暗正一寸一寸地爬上來。往西回到黑曜城垛；這裡已經是這條路的盡頭。',
      exits: { west: 'train-93' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-abyss-lurker', max: 1 }],
    },

    // ── 月光村：愚人鎮西側的安全聚落，月光守望者與重整中的公會駐地 ──
    'moon-village-gate': {
      name: '月光村・村口哨塔',
      desc: '一座低矮的木石哨塔立在村口，塔頂懸著一盞以月長石磨成的長明燈，燈光在霧裡暈開一圈溫柔的銀白。村道兩旁栽著耐霜的月光花，哨兵站在塔下，遠遠便能看見愚人鎮渡口的星門微光。東邊回愚人鎮渡口，北邊進月光村。',
      exits: { east: 'entry', north: 'moon-village' },
      flags: ['outdoor', 'city', 'safe'],
      spawns: [{ npc: 'moon-sentry', max: 1 }],
      details: {
        '哨塔|長明燈|月長石': '塔頂的月長石燈罩上刻滿守望者的名字，最上面一行是「願歸人皆見燈火」。',
        '月光花|村道|星門': '月光花只在夜裡舒展花瓣，花心泛著淡淡的銀藍光；從這裡回望，愚人鎮渡口的星門像落在霧裡的一顆星。',
      },
    },

    'moon-village': {
      name: '月光村・村中廣場',
      desc: '廣場中央是一口以沉沒王宮白石砌成的老井，井水映著月光，村婦們在井邊打水，孩子們繞著石磨追逐。村長站在井旁的公告木牌前，正和幾名重整公會的志願者討論防線。東邊是月光酒館，西邊是重整公會營地，北邊的林間小道通往沉沒王宮的方向；南邊回村口哨塔。',
      exits: { south: 'moon-village-gate', east: 'moon-tavern', west: 'moon-camp', north: 'moon-forest-path' },
      flags: ['outdoor', 'city', 'safe'],
      spawns: [{ npc: 'village-elder', max: 1 }],
      details: {
        '老井|白石|井水': '井沿的白石上有細細的浪紋，據說那是整座沉沒王宮的地基石材；井水清甜，喝一口像含著月光。',
        '公告木牌|防線|公會': '木牌上釘著幾張手繪的地圖，鬼魅森林與林間小道的路口都被圈了紅線，旁邊寫著「夜裡別單獨出村」。',
      },
    },

    'moon-tavern': {
      name: '月光村・月光酒館',
      desc: '酒館由一間廢棄的哨屋改建，屋樑上掛著曬乾的月光花與幾面褪色的坎德斯舊旗。爐火燒得很旺，粗木桌上擺著熱湯、黑麥麵包與村民自釀的月光蜜酒；老闆娘羅莎在吧台後擦著杯子，總替晚歸的旅人留一盞燈。西邊回到村中廣場。',
      exits: { west: 'moon-village' },
      flags: ['inn', 'city', 'safe'],
      spawns: [{ npc: 'moon-innkeeper', max: 1 }],
      details: {
        '舊旗|坎德斯|屋樑': '舊旗上的紫晶紋已經褪成灰紫色，但邊角的王冠繡線仍能辨認；老闆娘說那是曾祖父從沉沒王宮外撿回來的。',
        '蜜酒|爐火|麵包': '月光蜜酒入口微甜，後勁卻像夜裡的霧一樣慢慢湧上來；爐火旁永遠溫著一鍋給晚歸人的熱湯。',
      },
    },

    'moon-camp': {
      name: '月光村・重整公會營地',
      desc: '村西的空地上搭起幾頂灰藍色帳篷，馬車改成的公會辦事桌擺滿地圖、卷宗與尚未歸檔的委託單。幾名公會志願者正修補破損的盾牌與繩梯，一位披著舊公會披風的隊長站在圖桌前，把自願守夜的村民名字一一寫進冊子。東邊回村中廣場。',
      exits: { east: 'moon-village' },
      flags: ['outdoor', 'city', 'safe'],
      spawns: [{ npc: 'reform-captain', max: 1 }],
      details: {
        '帳篷|地圖|委託單': '帳篷布上補丁疊著補丁，釘著一張張來自各地的委託單；最上面那張用紅筆圈著「沉沒王宮・古神封印」。',
        '盾牌|繩梯|冊子': '修補中的盾牌邊緣還留著舊爪痕，繩梯的麻繩剛換過；隊長的名冊上已寫了半頁，字跡一筆一畫都很用力。',
      },
    },

    'moon-forest-path': {
      name: '月光村・林間小道',
      desc: '林間小道沿著村外的坡地往北延伸，月光穿過稀疏的枝葉灑在潮濕的泥地上，路旁插著幾支以布條綁成的路標。遠處能聽見海浪拍打沉沒王宮殘垣的聲音，東邊岔路通往一處被枯枝遮蔽的埋伏地。南邊回月光村，北邊通往沉沒王宮的潮汐入口。',
      exits: { south: 'moon-village', north: 'sunken-palace-gate', east: 'moon-ambush' },
      flags: ['outdoor'],
      spawns: [{ npc: 'forest-guide', max: 1 }],
      details: {
        '路標|泥地|月光': '路標的布條濕得發沉，卻仍繫得牢牢的；泥地上有雜亂的腳印和幾道拖行的痕跡，一路往東邊的枯枝後延伸。',
        '海浪|殘垣|沉沒王宮': '越往北，海浪聲越清晰；霧裡偶爾露出半截雕著王冠的白石柱，像從海底伸出來的手臂。',
      },
    },

    'moon-ambush': {
      name: '月光村・林間埋伏地',
      desc: '枯枝與倒木圍出一塊狹窄的林間空地，月光幾乎照不進來，泥地上留著被利爪翻起的痕跡。一團由陰影與怨氣凝成的「月夜掠影」伏在暗處，正等著落單的旅人；西邊穿過枯枝可回到林間小道。',
      exits: { west: 'moon-forest-path' },
      flags: ['outdoor', 'dark'],
      spawns: [{ npc: 'moon-raider', max: 1 }],
      details: {
        '枯枝|倒木|泥地': '倒木的斷面早已腐空，上頭留著幾道新鮮的爪痕；泥地裡的腳印從西邊一路延伸到暗處。',
        '陰影|怨氣|月夜掠影': '那團陰影沒有固定的形狀，只有一雙泛著暗紅的細長眼睛，偶爾從枯枝間閃過。',
      },
    },

    // ── 沉沒的坎德斯王宮與古神封印祭壇 ──
    'sunken-palace-gate': {
      name: '坎德斯沉沒王宮・潮汐入口',
      desc: '潮水退去後，海底露出一條通往沉沒王宮的白石階道。兩側的珊瑚與藤壺攀滿宮牆，原本莊嚴的王宮浮雕被海水磨得只剩模糊的輪廓，門楣上的紫晶王冠卻仍泛著幽光。一名披著舊王宮甲冑的守衛立在階道前，長戟上纏著海藻。南邊回林間小道，北邊通往遺詔王座。',
      exits: { south: 'moon-forest-path', north: 'sunken-palace-throne' },
      flags: ['dark'],
      spawns: [{ npc: 'palace-guardian', max: 1 }],
      details: {
        '白石階道|珊瑚|宮牆': '石階被海水沖得光滑如鏡，縫隙間的白沙裡埋著細小的貝殼；珊瑚叢中偶爾閃過一兩點幽藍的光。',
        '紫晶王冠|浮雕|潮水': '門楣上的紫晶王冠缺了一角，卻仍映著微光；浮雕上似乎刻著初代坎德斯王與古神立約的場景。',
      },
    },

    'sunken-palace-throne': {
      name: '坎德斯沉沒王宮・遺詔王座',
      desc: '王座大廳的穹頂已經塌了半邊，海水從缺口滲入，在王座前匯成一面淺淺的水鏡。紫金王座上已無國王，只有一卷以蠟封住的古老遺詔懸在座前的光柱裡。守衛隊長站在王座旁，目光警惕地看著每一個踏進大廳的人。南邊回潮汐入口，西邊是遺詔密室，北邊通往古神封印祭壇。',
      exits: { south: 'sunken-palace-gate', west: 'sunken-palace-vault', north: 'ancient-altar' },
      flags: ['dark'],
      spawns: [{ npc: 'palace-warden', max: 1 }],
      details: {
        '王座|水鏡|光柱': '水鏡映著崩落的穹頂與一角星空；懸在光柱裡的遺詔被海風吹得輕輕轉動，蠟封上的紫晶印仍完整無缺。',
        '守衛隊長|長戟|舊甲': '隊長的甲冑滿是鹽漬，長戟卻磨得雪亮；他的眼神像在守著一個比性命更重要的承諾。',
      },
    },

    'sunken-palace-vault': {
      name: '坎德斯沉沒王宮・遺詔密室',
      desc: '王座西側的密室以紫晶與黑曜石封閉，海水只能從門縫滲進幾滴，在地上積成細小的水珠。石臺上攤著一卷泛黃的坎德斯遺詔，旁邊的守詔史官正以炭筆小心抄錄著上面的字句，生怕海風帶走任何一劃。東邊回到遺詔王座。',
      exits: { east: 'sunken-palace-throne' },
      flags: ['dark'],
      spawns: [{ npc: 'vault-scribe', max: 1 }, { item: 'sunken-edict', max: 1 }],
      details: {
        '遺詔|蠟封|石臺': '遺詔的紙邊已泛黃捲曲，墨跡卻仍清晰；蠟封上的紫晶印與王座光柱中的那卷一模一樣。',
        '史官|炭筆|抄本': '史官的指尖沾著炭灰，抄本要不時壓上鎮紙才不會被海風吹翻；他說這份遺詔記載著古神封印的真正代價。',
      },
    },

    'ancient-altar': {
      name: '古神封印祭壇',
      desc: '王座後方的石門通往一座圓形祭壇，八根刻滿古神符文的石柱環成結界，中央的紫晶祭臺上懸著一顆跳動的暗紫色晶核。海水在這裡被無形的力量隔開，空氣乾燥得發苦，祭壇邊緣的符文一明一滅。古神祭司站在祭臺旁，雙手按著一本比人還高的石典。南邊回遺詔王座，北邊通往封印核心。',
      exits: { south: 'sunken-palace-throne', north: 'ancient-altar-heart' },
      flags: ['dark'],
      spawns: [{ npc: 'ancient-priest', max: 1 }],
      details: {
        '石柱|符文|結界': '八根石柱上的符文像被海水浸過的星圖，每一道都對應著祭臺上晶核的一次跳動。',
        '紫晶祭臺|晶核|石典': '晶核內部像有一團被關住的風暴，偶爾透出紫黑色的閃電；石典攤開的那一頁，刻著「以王血為鎖，以遺詔為鑰」。',
      },
    },

    'ancient-altar-heart': {
      name: '古神封印祭壇・封印核心',
      desc: '祭壇最深處是一間被紫晶包圍的圓室，地面刻著巨大的封印法陣，陣心懸著一道緩緩旋轉的暗紫色裂隙。裂隙另一端傳來低沉的心跳與邪神的呢喃，仿佛整座沉沒王宮的重量都壓在這一道封印上。古神封印守衛持戟立在陣邊，鎧甲上覆著薄薄的紫晶。南邊回古神封印祭壇。',
      exits: { south: 'ancient-altar' },
      flags: ['dark'],
      spawns: [{ npc: 'seal-guardian', max: 1 }],
      details: {
        '封印法陣|裂隙|心跳': '法陣的每一道紋路都在微微發光，裂隙裡的心跳聲與祭臺晶核的跳動同步，彷彿有生命被鎖在另一端。',
        '守衛|紫晶|長戟': '守衛的鎧甲上凝著一層薄薄的紫晶，長戟橫在裂隙前；他說自己的職責不是殺敵，而是不讓任何人把封印打開。',
      },
    },
  },

  npcs: {
    'mist-shade': {
      name: '鬼魅幽影',
      ids: ['mist shade', 'shade', '幽影', '鬼魅幽影'],
      desc: '遊蕩於鬼魅森林的灰白魔影，散發刺骨陰寒。',
      gender: 'none',
      level: 62,
      skills: { unarmed: 62, dodge: 76, parry: 40, force: 50, 'beast-claw': 62 },
      enable: { unarmed: 'beast-claw' },
      drops: [{ item: 'mist-essence', chance: 0.4 }, { item: 'common/jing-pill', chance: 0.1 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N伸出霧氣魔爪攫向$n的$l！',
        '$N撲入懷中，透骨寒意直灌$n的$l！',
        '$N霧尾狠抽$n的$l！',
      ],
    },

    'drowned-soldier': {
      name: '坎德斯亡兵',
      ids: ['undead soldier', 'soldier', '士兵', '亡兵', '坎德斯亡兵'],
      desc: '披著鏽蝕鎖子甲的坎德斯王國亡兵，仍死守著沉沒的城門。',
      gender: 'male',
      level: 68,
      skills: { sword: 68, parry: 62, dodge: 45, force: 55, 'knight-force': 60, 'starlight-sword': 68, 'knight-step': 45 },
      enable: { force: 'knight-force', sword: 'starlight-sword', parry: 'starlight-sword', dodge: 'knight-step' },
      weapon: 'common/iron-sword',
      wear: ['common/helmet'],
      gold: [30, 120],
      drops: [{ item: 'common/salve', chance: 0.15 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N舉起鏽蝕$w重重劈向$n的$l！',
        '$N盾緣猛撞，順勢刺向$n的$l！',
        '$N喉間咯咯作響，$w橫掃$n的$l！',
      ],
    },

    'gargoyle': {
      name: '聖堂石像鬼',
      ids: ['gargoyle', '石像鬼', '石怪'],
      desc: '蹲踞在拜瑞爾聖堂斷簷上的石雕魔怪，藏匿著偷走的聖鐘鐘舌。',
      gender: 'none',
      level: 74,
      skills: { unarmed: 74, dodge: 58, parry: 72, force: 60, 'beast-claw': 74 },
      enable: { unarmed: 'beast-claw' },
      drops: [{ item: 'bell-clapper', chance: 0.35 }, { item: 'common/comet-crystal', chance: 0.04 }],
      flags: ['animal', 'aggressive'],
      attackMsgs: [
        '$N從廊柱撲落，石爪抓向$n的$l！',
        '$N低頭以羊角狠頂$n的$l！',
        '$N石翼合擊夾向$n的$l！',
      ],
    },

    'death-knight': {
      name: '闇黑騎士',
      ids: ['death knight', 'knight', '騎士', '闇黑騎士'],
      desc: '失落的國度中著名的黑暗魔軍精銳，身披黑甲、騎乘骸骨戰馬在坎德斯王道巡邏。',
      gender: 'male',
      level: 80,
      skills: { sword: 80, parry: 80, dodge: 60, force: 75, 'knight-force': 80, 'starlight-sword': 80, 'knight-step': 65 },
      enable: { force: 'knight-force', sword: 'starlight-sword', parry: 'starlight-sword', dodge: 'knight-step' },
      weapon: 'common/steel-sword',
      wear: ['common/knight-armor'],
      drops: [{ item: 'royal-insignia', chance: 0.3 }, { item: 'silver-longsword', chance: 0.04 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N策馬衝鋒，$w重重劈向$n的$l！',
        '$N馬背俯身一劍直取$n的$l！',
        '$N骸骨戰馬前蹄踏向$n的$l！',
      ],
    },

    'crypt-ghoul': {
      name: '古墓食屍鬼',
      ids: ['crypt ghoul', 'ghoul', '食屍鬼', '古墓食屍鬼'],
      desc: '潛伏於索斯古墓與地宮的慘白魔物，指甲烏黑如鉤，嗜血兇殘。',
      gender: 'none',
      level: 86,
      skills: { unarmed: 86, dodge: 72, parry: 60, force: 65, 'beast-claw': 86 },
      enable: { unarmed: 'beast-claw' },
      drops: [{ item: 'common/jing-pill', chance: 0.2 }, { item: 'common/comet-crystal', chance: 0.05 }],
      flags: ['animal', 'aggressive'],
      attackMsgs: [
        '$N自黑暗撲出，利爪撕向$n的$l！',
        '$N張口狠咬$n的$l！',
        '$N繞至身後猛抓$n的$l！',
      ],
    },

    // ---------- 邪神三大爪牙小王（原作公會始祖反派） ----------
    'archbishop': {
      name: '索斯',
      title: '吸血鬼始祖',
      ids: ['soth', 'vampire', '索斯', '吸血鬼始祖', '吸血鬼'],
      desc: '失落的國度中蝙蝠幻化而成的吸血鬼始祖、賽興島吸血鬼公會創始者。他披著「吸血鬼斗蓬」，雙瞳赤紅，昔日隨邪神潛入坎德斯皇宮，如今在拜瑞爾血壇看守第一枚紫水晶碎片。',
      gender: 'male',
      level: 84,
      skills: { spells: 84, force: 80, dodge: 65, parry: 75, 'mage-force': 84, 'star-thunder': 84, 'void-step': 65 },
      enable: { spells: 'star-thunder', parry: 'star-thunder', force: 'mage-force', dodge: 'void-step' },
      weapon: 'reliquary-staff',
      abilities: [
        { name: '烈火蝙蝠群', kind: 'aoe', mult: 1.5, chance: 0.14,
          msg: '$N將身後的吸血鬼斗蓬向上揚起，震耳欲聾的尖銳叫聲中，一大群火焰蝙蝠從斗蓬中竄出撲向眾人！' },
        { name: '暗夜吸血', kind: 'heal', amount: 0.12, below: 0.5, chance: 0.2,
          msg: '$N化作血霧掠過祭壇，吸取暗影之力迅速癒合傷口！' },
      ],
      drops: [{ item: 'crown-shard', chance: 1 }, { item: 'common/neili-pill', chance: 0.3 }, { item: 'common/jindan-pill', chance: 0.05 }],
      flags: ['elite', 'aggressive'],
      chat: { chance: 0.02, lines: ['愚蠢的凡人，敢闖入索斯家族的暗夜血壇？'] },
      attackMsgs: [
        '$N斗篷一揚，血色利爪揮向$n的$l！',
        '$N指尖凝出血芒，直刺$n的$l！',
        '$N化為蝙蝠幻影掠過，狠咬$n的$l！',
      ],
    },

    'guard-captain': {
      name: '戴諾',
      title: '惡魔領主',
      ids: ['dyno', 'demon lord', '戴諾', '惡魔領主', '惡魔'],
      desc: '邪神麾下力量最強的惡魔、艾索城與惡魔島惡魔公會創始者！他生具堅不可摧的魔皮與暗紅利爪，胸佩「惡魔護身符」，當年與邪神一同攻入坎德斯皇宮，守護著第二枚紫水晶碎片。',
      gender: 'male',
      level: 88,
      skills: { sword: 88, parry: 90, dodge: 65, force: 82, 'knight-force': 88, 'starlight-sword': 88, 'knight-step': 70 },
      enable: { force: 'knight-force', sword: 'starlight-sword', parry: 'starlight-sword', dodge: 'knight-step' },
      weapon: 'common/steel-sword',
      wear: ['guard-helm', 'common/knight-armor'],
      abilities: [
        { name: '惡魔裂爪斬', kind: 'damage', mult: 2.4, chance: 0.14, charge: true,
          warn: '$N胸前惡魔護身符紅光大盛，雙爪燃起地獄烈焰……',
          msg: '$N狂吼撲出，地獄魔焰伴隨利爪重重撕裂$n防禦！' },
        { name: '魔威震懾', kind: 'busy', rounds: 2, chance: 0.12,
          msg: '$N發出一聲震動地宮的惡魔咆哮，$n氣血翻湧一時難以動彈！' },
      ],
      drops: [{ item: 'crown-shard', chance: 1 }, { item: 'common/salve', chance: 0.3 }, { item: 'common/jindan-pill', chance: 0.05 }],
      flags: ['elite', 'aggressive'],
      chat: { chance: 0.02, lines: ['光明？坎德斯早就沉進海底了！'] },
      attackMsgs: [
        '$N惡魔利爪挾著硫磺烈焰劈向$n的$l！',
        '$N憑硬皮硬扛攻擊，反手重擊$n的$l！',
        '$N狂嘯著一記重斬掃向$n的$l！',
      ],
    },

    'court-mage': {
      name: '尤麗',
      title: '黑魔法師・索丹公會創始者',
      ids: ['yuri', 'mage', '尤麗', '黑魔法師', '魔法師'],
      desc: '身披深紫魔袍、戴著「智慧之戒」的絕美黑魔法師。她原與凱瑞納同修魔法，卻因執著禁忌力量轉投邪神陣營，於索丹城創立魔法師公會，此刻正於魔塔頂層看守最後一枚紫水晶碎片。',
      gender: 'female',
      level: 93,
      skills: { spells: 93, force: 88, dodge: 75, parry: 80, 'mage-force': 93, 'star-thunder': 93, 'void-step': 80 },
      enable: { spells: 'star-thunder', parry: 'star-thunder', force: 'mage-force', dodge: 'void-step' },
      weapon: 'common/wand',
      abilities: [
        { name: '地獄火・絕對零度', kind: 'damage', mult: 2.6, chance: 0.14, charge: true,
          warn: '$N高舉魔杖吟唱冰火雙咒，魔塔頂層同時燃起地獄火與冰霜漩渦……',
          msg: '$N魔杖一揮，熾熱地獄火與絕對零度交織轟落$n！' },
        { name: '冰雪冰封', kind: 'busy', rounds: 2, chance: 0.12,
          msg: '$N召喚冰雪精靈將$n凍成冰柱，$n暫時無法攻擊！' },
      ],
      drops: [
        { item: 'crown-shard', chance: 1 },
        { item: 'starfall-grimoire', chance: 0.2 },
        { item: 'common/neili-pill', chance: 0.3 },
        { item: 'common/jindan-pill', chance: 0.08 },
      ],
      flags: ['elite', 'aggressive'],
      chat: { chance: 0.02, lines: ['凱瑞納選擇了軟弱的光明，而我選擇了無盡魔力！'] },
      attackMsgs: [
        '$N魔杖一點，火燄精靈化火海燒向$n的$l！',
        '$N召喚冰箭連環射向$n的$l！',
        '$N指間迸發紫電球轟擊$n的$l！',
      ],
    },

    // ---------- 終極魔王 ----------
    'crownless-king': {
      name: '黑暗邪神',
      title: '黑暗大陸主宰',
      ids: ['evil god', 'dark god', '邪神', '黑暗邪神', '魔王'],
      desc: '失落的國度世界觀終極魔王！原為遠古惡龍，在黑暗大陸吸收無盡邪惡力量化作半獸人模樣的「邪神」，身披邪神披風、手握毀天滅地的「中子球」。四千年前與伊克斯國王同歸於盡沉沒坎德斯，如今再度於邪神要塞復甦，誓將世界納入黑暗統治！',
      gender: 'male',
      level: 105,
      skills: { spells: 105, force: 105, dodge: 85, parry: 100, 'mage-force': 105, 'star-thunder': 105, 'void-step': 90 },
      enable: { spells: 'star-thunder', parry: 'star-thunder', force: 'mage-force', dodge: 'void-step' },
      weapon: 'common/wand',
      abilities: [
        { name: '中子球爆裂', kind: 'damage', mult: 3.2, chance: 0.15, charge: true,
          warn: '$N仰天狂笑，掌心凝出曾炸沉諾特柏山的漆黑「中子球」，毀滅波動令整座邪神要塞劇烈震動……',
          msg: '$N擲出中子球轟然引爆，毀天滅地的暗黑衝擊正面吞噬$n！' },
        { name: '邪神軍團徵召', kind: 'summon', npc: 'drowned-soldier', count: 2, once: true, below: 0.6, chance: 0.5,
          msg: '$N振臂一呼：「黑暗大陸的亡魂，起身！」兩名亡兵從地底爬出參戰！' },
        { name: '闇黑風暴', kind: 'aoe', mult: 1.7, chance: 0.12,
          msg: '$N揚起邪神披風，無邊黑暗風暴捲過大殿，灼傷四周眾人！' },
        { name: '惡龍真怒', kind: 'enrage', mult: 1.5, below: 0.3, once: true, chance: 1,
          msg: '$N發出遠古惡龍般的震天怒吼：「我喜歡看人類受苦的樣子！」魔力狂飆，攻勢再無保留！' },
      ],
      drops: [
        { item: 'usurper-scepter', chance: 1 },
        { item: 'common/yuanying-fruit', chance: 0.3 },
        { item: 'common/jindan-pill', chance: 0.5 },
        { item: 'common/comet-core', chance: 0.05 },
      ],
      flags: ['aggressive', 'boss', 'spar'],
      chat: { chance: 0.02, lines: ['我邪神心中所想，就是將整個世界納入黑暗統治！'] },
      attackMsgs: [
        '$N揮動暗黑魔爪，邪能鎖鏈勒向$n的$l！',
        '$N吐出一團惡龍黑焰焚向$n的$l！',
        '$N暗黑威壓當頭轟落$n的$l！',
      ],
    },

    // ---------- 正義陣營創始英雄（原作角色） ----------
    'chronicler': {
      name: '凱瑞納',
      title: '大魔法師・牧師公會共創者',
      ids: ['karenna', 'chronicler', '凱瑞納', '大魔法師'],
      desc: '一位氣度端莊智慧的大魔法師，原與尤麗同修魔道，感於伊克斯國王仁德而棄暗投明，與米瑞安共創牧師公會。此刻她正守在光明聖殿密室，等待能重聚紫色水晶、擊潰邪神的勇者。',
      gender: 'female',
      level: 160,
      flags: ['nokill'],
      chat: { chance: 0.02, lines: ['*凝視著手中的古文密信，眉頭微蹙。', '只要紫色水晶重現光芒，坎德斯的悲劇便不會重演。'] },
      ask: {
        '坎德斯|王國|歷史': '昔日坎德斯王國有伊克斯國王、戰士羅塔、騎士路易與我共禦黑暗大陸。不料邪神聲東擊西潛入皇宮，國王以鑽石神劍與紫水晶同歸於盡，王國因此沉海。',
        '米瑞安|鐘樓': '米瑞安就在拜瑞爾聖堂上的鐘樓，只要替她找回被石像鬼搶走的聖鐘鐘舌，就能敲響驅霧晨鐘。',
        '尤麗|索斯|戴諾': '邪神當年麾下三大強敵如今各據一方：血壇的吸血鬼索斯、艾索魔殿的惡魔戴諾、魔塔的尤麗，他們各自藏了一枚紫水晶碎片。',
      },
    },

    'rotar': {
      name: '羅塔',
      title: '戰士公會創始人',
      ids: ['rotar', 'fighter', '羅塔', '戰士'],
      desc: '身披黑鋼鎧甲、腰懸黑鋼闊劍的坎德斯第一戰士，大爆炸後於月光村創立戰士公會，勇猛無畏。',
      gender: 'male',
      level: 150,
      flags: ['nokill'],
      chat: { chance: 0.02, lines: ['*緊握黑鋼闊劍：「為了伊克斯陛下，絕不能讓邪神再臨！」'] },
      ask: {
        '戰士公會|羅塔': '戰士公會象徵「勇者之冠」，以身軀與鋼劍守衛正義。',
      },
    },

    'louie': {
      name: '路易',
      title: '騎士公會創始人',
      ids: ['louie', 'knight', '路易', '騎士'],
      desc: '儀表堂堂的坎德斯騎士領袖，佩「聖者之劍」，大爆炸後創立騎士公會，與羅塔並肩守護聖殿密室。',
      gender: 'male',
      level: 150,
      flags: ['nokill'],
      chat: { chance: 0.02, lines: ['騎士之劍，唯為光明與弱者而揮。'] },
      ask: {
        '騎士公會|路易': '我與羅塔當年被邪神調虎離山，未能護住國王，這份遺憾誓要在邪神要塞討回！',
      },
    },

    'bell-ringer': {
      name: '米瑞安',
      title: '拜瑞爾聖堂牧師',
      ids: ['mirian', 'bellringer', 'priest', '米瑞安', '牧師'],
      desc: '手執「聖十字架」的虔誠牧師，當年就是她以聖法召回羅塔、路易與醫療師尼斯提馳援皇宮。她正守候在聖鐘樓，等待勇士幫她奪回聖鐘鐘舌。',
      gender: 'female',
      level: 120,
      flags: ['nokill'],
      chat: { chance: 0.03, lines: ['*緊握聖十字架祈禱：「願光明重臨坎德斯……」'] },
      master: {
        family: 'temple', rank: 1,
        teaches: { force: 120, staff: 120, parry: 110, dodge: 100, literate: 100, 'holy-prayer': 120 },
      },
      ask: {
        '拜師|入門|加入': '光明神殿接納每一位願意以聖光助人的行者。想學聖光禱言與神殿的杖法、防身功夫，向我拜師（bai）就好；入門後先在鐘樓靜心禱告。',
        '鐘|晨鐘|鐘舌': '聖堂的石像鬼把晨鐘鐘舌叼走了！請幫我打倒下面中殿的石像鬼找回鐘舌！',
        '凱瑞納': '凱瑞納就在東邊索丹書殿後的密室裡，鐘聲一響，我們就能削弱邪神爪牙的暗黑結界。',
      },
    },

    'peddler': {
      name: '哈伯特',
      title: '摩里斯鐵匠大師兄',
      ids: ['hobbert', 'peddler', 'merchant', '哈伯特', '鐵匠', '商人'],
      desc: '失落的國度摩里斯城著名鐵匠大師兄，指戴「冰魄藍晶指環」，精通「紅色閃電」等神兵鑄造，在此貨棧為挑戰邪神要塞的勇者供應良兵寶甲。',
      gender: 'male',
      level: 80,
      flags: ['nokill', 'shopkeeper'],
      shop: { sells: ['silver-longsword', 'chapel-mail', 'mistwalker-cloak', 'common/salve', 'common/jing-pill', 'common/neili-pill'] },
      chat: { chance: 0.03, lines: ['紫翎劍、聖徽鎖子甲、恆熱斗篷，打邪神要塞沒好裝備可不行（list）！'] },
      ask: {
        '貨|買|裝備': '我這裡有紫翎劍、聖徽鎖子甲、恆熱斗篷與各式藥劑，全都是摩里斯出品的精品。',
      },
    },

    // ---------- 練功路線（Lv58–98）人物 ----------
    'tr-blister-bog-toad': {
      id: 'tr-blister-bog-toad',
      name: '疣背沼蟾',
      ids: ['blister bog toad', 'toad', '疣背沼蟾', '沼蟾', '蟾蜍'],
      desc: '一隻蹲著就有半人高的大蟾蜍，背上的疙瘩一顆顆像腐爛的漿果，不時滲出黃綠色的黏液。牠的舌頭又長又韌，能一口捲走一頭小羊。大多時候，牠只是半沉在泥裡懶懶地眨眼。',
      gender: 'female',
      level: 58,
      flags: ['animal'],
      skills: { unarmed: 58, dodge: 58, parry: 46 },
      chat: { chance: 0.02, lines: ['*鼓起喉囊，發出一聲沉悶的「咕——」。', '*慢慢沉進泥裡，只剩一雙鼓脹的黃眼浮在水面。'] },
      attackMsgs: ['$N長舌如鞭彈出，狠狠抽中$n的$l！', '$N鼓身一躍，沉重的肚皮壓向$n的$l！', '$N噴出一口腥臭黏液，糊住$n的$l！'],
    },

    'tr-bonecrust-crab': {
      id: 'tr-bonecrust-crab',
      name: '骸殼巨蟹',
      ids: ['bonecrust crab', 'crab', '骸殼巨蟹', '巨蟹', '螃蟹'],
      desc: '一隻背殼足有圓桌大的灰白巨蟹，殼上黏滿碎骨與貝殼，遠看就像一座會走路的小墳。牠的大螯一開一闔喀喀作響，能輕易夾斷粗麻纜繩。牠把這片船骸當成自己的領地，終日橫行其間。',
      gender: 'male',
      level: 63,
      flags: ['animal'],
      skills: { unarmed: 63, dodge: 63, parry: 50 },
      chat: { chance: 0.02, lines: ['*舉起大螯喀喀開闔兩下，橫著挪進船骸的陰影裡。', '*從沙裡刨出一截骨頭，慢條斯理地剔著上面的藤壺。'] },
      attackMsgs: ['$N巨螯一夾，狠狠鉗住$n的$l！', '$N橫衝過來，鋸齒般的殼緣刮過$n的$l！', '$N揮動大螯橫掃，重重砸在$n的$l上！'],
    },

    'tr-street-drowned-wraith': {
      id: 'tr-street-drowned-wraith',
      name: '長街溺魂',
      ids: ['drowned wraith', 'wraith', '長街溺魂', '溺魂'],
      desc: '一團人形的蒼白水影，依稀還看得出生前市民的衣著，頭髮與衣角無風自飄，彷彿仍浸在水裡。它在長街上來回徘徊，像在找回家的路，偶爾停在某扇封死的門前低聲啜泣。',
      gender: 'none',
      level: 68,
      flags: [],
      skills: { unarmed: 68, dodge: 68, parry: 54 },
      chat: { chance: 0.02, lines: ['*停在一扇封死的門前，伸手去推，手卻穿了過去。', '*低聲啜泣，滴落的水珠在黑水面上漾開一圈圈漣漪。'] },
      attackMsgs: ['$N蒼白的雙手掐向$n的$l，冰冷得像深海的水！', '$N整團水影撲上來，灌進$n的$l！', '$N發出一聲淒厲的嗚咽，寒氣直透$n的$l！'],
    },

    'tr-blind-crypt-eel': {
      id: 'tr-blind-crypt-eel',
      name: '盲眼墓鰻',
      ids: ['blind crypt eel', 'eel', '盲眼墓鰻', '墓鰻', '鰻'],
      desc: '一條比人臂還粗的白色長鰻，眼睛早已退化成兩點灰斑，全靠皮膚感知水波震動。牠盤在翻倒的棺木底下，偶爾滑過人的腳踝，冰涼滑膩，像一隻死人的手。',
      gender: 'female',
      level: 73,
      flags: ['animal'],
      skills: { unarmed: 73, dodge: 73, parry: 58 },
      chat: { chance: 0.02, lines: ['*從棺木底下無聲滑出，在積水裡劃出一道細長的水痕。', '*盤成一團浮在水面，灰斑似的眼睛對著磷火一動不動。'] },
      attackMsgs: ['$N自水中暴起，滿口細牙咬向$n的$l！', '$N長身一捲，死死纏住$n的$l！', '$N甩動粗尾，濕滑的尾鞭抽中$n的$l！'],
    },

    'tr-mossworn-sentinel': {
      id: 'tr-mossworn-sentinel',
      name: '苔蝕石衛',
      ids: ['mossworn sentinel', 'sentinel', 'golem', '苔蝕石衛', '石衛', '石像'],
      desc: '一尊由斷柱碎石拼湊而成的石像衛士，渾身長滿青苔與藤壺，胸口嵌著一塊黯淡的符石。它早已不記得自己守護的是誰，只是沿著廣場邊緣一圈又一圈地巡行。',
      gender: 'none',
      level: 78,
      flags: [],
      skills: { unarmed: 78, dodge: 78, parry: 62 },
      chat: { chance: 0.02, lines: ['*拖著沉重的步伐繞過一根斷柱，石縫間簌簌落下細沙。', '*胸口的符石微微一亮，又很快黯淡下去。'] },
      attackMsgs: ['$N掄起石臂，轟然砸向$n的$l！', '$N沉重的石掌橫掃而來，拍中$n的$l！', '$N胸口符石一閃，整個身軀撞向$n的$l！'],
    },

    'tr-cinder-hound': {
      id: 'tr-cinder-hound',
      name: '灰燼獵犬',
      ids: ['cinder hound', 'hound', '灰燼獵犬', '獵犬'],
      desc: '一頭瘦長的黑犬，皮毛底下隱隱透著炭火般的紅光，每一次喘息都噴出一縷灰煙。牠走過的岩石會留下焦黑的腳印。牠的鼻子極靈，據說隔著三座山都嗅得出活人的血味。',
      gender: 'male',
      level: 83,
      flags: ['animal'],
      skills: { unarmed: 83, dodge: 83, parry: 66 },
      chat: { chance: 0.02, lines: ['*趴在發燙的岩石上喘氣，鼻孔裡噴出兩縷灰煙。', '*豎起耳朵朝裂谷深處望了一眼，喉間滾過一陣低沉的嗚咽。'] },
      attackMsgs: ['$N張開燒紅的大口，一口咬向$n的$l！', '$N甩頭噴出一團火星，燙在$n的$l上！', '$N飛身撲來，滾燙的爪子按向$n的$l！'],
    },

    'tr-eyeless-zealot': {
      id: 'tr-eyeless-zealot',
      name: '剜目狂信徒',
      ids: ['eyeless zealot', 'zealot', 'cultist', '剜目狂信徒', '狂信徒', '信徒'],
      desc: '一個親手剜去雙眼的狂信徒，空洞的眼窩裡塞著兩枚黑石，額上用炭灰畫著扭曲的符號。他說自己已經看見了真正的黑暗，所以不再需要眼睛，嘴裡總喃喃念著無人能懂的禱詞。',
      gender: 'male',
      level: 88,
      flags: [],
      skills: { unarmed: 88, dodge: 88, parry: 70 },
      chat: { chance: 0.02, lines: ['黑暗不是沒有光……黑暗是另一種光。你很快就會看見。', '*仰起臉，用空洞的眼窩對著魔堡的方向，嘴唇不住顫抖。'] },
      attackMsgs: ['$N尖叫著撲上，十指指甲抓向$n的$l！', '$N循聲出手，枯瘦的拳頭砸中$n的$l！', '$N口中禱詞驟急，一掌拍向$n的$l！'],
      drops: [{ item: 'common/salve', chance: 0.2 }],
    },

    'tr-parapet-giant-bat': {
      id: 'tr-parapet-giant-bat',
      name: '薄翼巨蝠',
      ids: ['parapet giant bat', 'bat', '薄翼巨蝠', '巨蝠', '蝙蝠'],
      desc: '一頭翼展足有兩丈的巨蝠，翼膜薄得能透出背後的月光，上頭佈滿細密的血管。牠白天倒掛在垛口下方，收攏雙翼一動不動，像一把合起來的黑傘。牠的尖叫人耳聽不見，卻能叫人頭痛欲裂。',
      gender: 'female',
      level: 93,
      flags: ['animal'],
      skills: { unarmed: 93, dodge: 93, parry: 74 },
      chat: { chance: 0.02, lines: ['*倒掛在垛口下輕輕搖晃，薄翼在月光下透出細細的血絲。', '*忽然張開雙翼，無聲地繞著城垛盤旋一圈，又倒掛回去。'] },
      attackMsgs: ['$N自垛口下翻身撲出，尖牙咬向$n的$l！', '$N張口發出無聲尖嘯，震得$n的$l一陣劇痛！', '$N雙翼一合，帶鉤的翼爪撕向$n的$l！'],
    },

    'tr-abyss-lurker': {
      id: 'tr-abyss-lurker',
      name: '深淵窺影',
      ids: ['abyss lurker', 'lurker', 'shadow', '深淵窺影', '窺影', '黑影'],
      desc: '一團從深淵邊緣爬上來的黑影，沒有固定的形狀，時而像人，時而像獸，只有中央那隻巨大的獨眼始終不變。它對光很好奇，會慢慢湊近火把，伸出幾條細長的影子，像是想摸一摸。',
      gender: 'none',
      level: 98,
      flags: [],
      skills: { unarmed: 98, dodge: 98, parry: 78 },
      chat: { chance: 0.02, lines: ['*獨眼緩緩轉動，盯著你手中的光亮看了很久。', '*幾條細長的影子從深淵邊緣探出來，又悄悄縮了回去。'] },
      attackMsgs: ['$N伸出數條影觸，纏向$n的$l！', '$N獨眼一睜，冰冷的黑暗湧入$n的$l！', '$N整團黑影罩下，將$n的$l吞沒在陰影裡！'],
    },

    // ── 月光村與沉沒王宮 NPC ──
    'moon-sentry': {
      name: '月光村哨兵 諾亞',
      title: '月光村村口哨塔守望者',
      ids: ['moon sentry', 'sentry', '諾亞', '月光村哨兵'],
      desc: '諾亞的皮甲上縫著一塊月光花形的布徽，長弓斜背在肩後，腰間掛著一只裝滿燈油的銅壺。他每天黃昏點亮哨塔的月長石燈，直到天明才熄；他說只要燈還亮著，夜歸的人就不會找不到家。',
      gender: 'male',
      level: 140,
      flags: ['nokill'],
      skills: { sword: 140, force: 140, dodge: 130, parry: 130 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.03, lines: ['燈亮著，村裡的人就能安心睡覺。', '林間小道最近不太平，入夜後別一個人往北走。'] },
      ask: { '哨塔|異動|鬼魅|月光村|防衛': '巡夜時我在林間小道看見鬼魅的腳印，比往年都深。村長和公會的人正在商量對策，你往北進村就能找到他們。' },
    },

    'village-elder': {
      name: '月光村長 瑪琳',
      title: '月光村守望者・村長',
      ids: ['village elder', 'elder', '瑪琳', '月光村長', '村長'],
      desc: '瑪琳的頭髮已經花白，背卻仍像哨塔的木柱一樣挺直。她年輕時曾在坎德斯王宮當過侍女，親眼看著整座王國沉入海底；如今她守著月光村，不讓任何一個村民再被黑暗帶走。',
      gender: 'female',
      level: 150,
      flags: ['nokill'],
      skills: { spells: 150, force: 150, dodge: 120, parry: 130 },
      enable: { force: 'force', spells: 'spells', parry: 'parry', dodge: 'dodge' },
      chat: { chance: 0.03, lines: ['月光村不大，但每一盞燈都是村民自己點的。', '沉沒王宮的潮水退了，海底的壞東西也跟著醒了。'] },
      ask: {
        '月光村|防衛|委託|月夜': '近來林間埋伏地有月夜掠影出沒，村裡的人夜裡不敢出門。你願意替月光村走一趟嗎？先問哨兵諾亞，再找公會重整隊長朵拉商量防線。',
        '沉沒王宮|遺詔|坎德斯': '坎德斯王宮沉在海底四千年了，只有潮水退得最低時才露出入口。村西公會營地的朵拉隊長對王宮很熟，你可以去問她。',
      },
    },

    'moon-innkeeper': {
      name: '月光酒館老闆 荷莉',
      title: '月光村酒館兼旅店主人',
      ids: ['moon innkeeper', 'innkeeper', '荷莉', '月光酒館老闆'],
      desc: '荷莉把酒館的爐火生得很旺，吧台後的架子上排著村民自釀的月光蜜酒與一罐罐醃菜。她說旅人不必客氣，進了門就是月光村的客人，喝碗熱湯再上路也不遲。',
      gender: 'female',
      level: 120,
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['common/salve', 'common/neili-pill', 'common/jing-pill', 'common/jindan-pill'] },
      skills: { unarmed: 120, force: 120, dodge: 110, parry: 100 },
      enable: { unarmed: 'unarmed', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.04, lines: ['進來坐吧，爐火邊還有位子。', '月光蜜酒甜得很，可別當水喝。'] },
      ask: { '月光酒館|旅店|休息|補給|藥': '樓上有乾淨的客房，爐邊有熱湯；金創藥、聚氣丹、安神丹、金丹我這兒都備著。' },
    },

    'reform-captain': {
      name: '公會重整隊長 朵拉',
      title: '月光村重整公會營地隊長',
      ids: ['reform captain', 'captain', '朵拉', '公會重整隊長'],
      desc: '朵拉的披風洗得發白，邊角卻縫得整整齊齊。她原是坎德斯公會的見習書記，王國沉沒後帶著一箱殘存的委託單在月光村重整公會；她相信只要還有人願意接委託、守承諾，失落的地方就不算真的失落。',
      gender: 'female',
      level: 210,
      flags: ['nokill'],
      skills: { sword: 210, force: 210, dodge: 180, parry: 190 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.03, lines: ['委託單不是紙，是有人把希望交到你手上。', '沉沒王宮的封印最近不太穩，海水退了又漲，像在呼吸。'] },
      ask: {
        '月光村|防線|公會|重整|防衛': '林間埋伏地的月夜掠影必須先清掉，否則村民連北邊的路都走不了。我已經把守夜的名冊排好了，只差有人去把那東西趕回暗處。',
        '沉沒王宮|遺詔|王宮|潮汐': '潮水退到最低時，沉沒王宮的潮汐入口會從林間小道北面露出來。王座前懸著一卷以紫晶封住的遺詔，聽說裡頭藏著古神封印的代價。',
        '古神|封印|祭壇': '王座北邊還有座古神封印祭壇，祭壇深處的裂隙連著邪神被封印的地方。老實說，我每次靠近那裡都覺得海水在發抖。',
      },
    },

    'forest-guide': {
      name: '林間嚮導 艾文',
      title: '月光村林間小道嚮導',
      ids: ['forest guide', 'guide', '艾文', '林間嚮導'],
      desc: '艾文的靴底沾滿泥，肩上停著一隻灰羽小鳥。他每天清晨走一遍林間小道，檢查路標的布條有沒有被夜風扯掉；東邊埋伏地的枯枝，他從來不讓村民靠近。',
      gender: 'male',
      level: 160,
      flags: ['nokill'],
      skills: { sword: 160, force: 160, dodge: 150, parry: 140 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.03, lines: ['路標的布條是我綁的，看到它就別走岔。', '東邊枯枝後頭有動靜，沒把握別過去。'] },
      ask: { '林間|埋伏|沉沒王宮|路|方向': '北邊順著路標走就是沉沒王宮的潮汐入口；東邊那叢枯枝後是埋伏地，月夜掠影盤踞在那裡。' },
    },

    'moon-raider': {
      name: '月夜掠影',
      title: '林間埋伏地・暗影怨靈',
      ids: ['moon raider', 'raider', '月夜掠影', '掠影'],
      desc: '一團由海霧、怨氣與枯枝陰影纏成的魔物，身形忽長忽短，只有一雙暗紅的細長眼睛始終不變。它總在月光照不到的角落等待落單的旅人，出手時像一陣帶著鹽腥味的冷風。',
      gender: 'none',
      level: 165,
      flags: ['elite', 'aggressive'],
      skills: { blade: 165, force: 165, dodge: 160, parry: 140 },
      enable: { blade: 'blade', parry: 'parry', dodge: 'dodge', force: 'force' },
      drops: [
        { item: 'common/rare-hide', chance: 0.4 },
        { item: 'common/yuanying-fruit', chance: 0.35 },
        { item: 'common/neili-pill', chance: 0.4 },
      ],
      chat: { chance: 0.03, lines: ['*暗紅的眼睛在枯枝間一閃。', '*它的形影忽然拉長，像一道被海風扯動的黑布。'] },
      attackMsgs: ['$N化作一道暗影從側面掠向$n的$l！', '$N的細長手臂如鉤，抓向$n的$l！', '$N帶著鹽腥寒風撲下，黑影纏向$n的$l！'],
    },

    'palace-guardian': {
      name: '沉沒王宮守衛 布蘭',
      title: '坎德斯沉沒王宮潮汐入口守衛',
      ids: ['palace guardian', 'guardian', '布蘭', '沉沒王宮守衛'],
      desc: '布蘭身上的舊甲冑滿是海水留下的鹽漬，長戟卻仍磨得雪亮。他是自願留下守著沉沒王宮入口的守望者，只認得兩件事：潮汐的時辰，以及不讓沒有敬意的人踏進王座大廳。',
      gender: 'male',
      level: 200,
      flags: ['spar'],
      skills: { sword: 200, force: 200, dodge: 160, parry: 180 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.03, lines: ['潮水退時進，潮水漲前出，否則你會留在海底。', '王座上的遺詔不是給貪心的人看的。'] },
      ask: { '潮汐|王宮|遺詔|入口': '潮水退到最低，白石階道才會露出來。王座在裡頭，遺詔懸在光柱中；守衛隊長奧斯華會告訴你王座的規矩。' },
    },

    'palace-warden': {
      name: '沉沒王宮守衛隊長 奧斯華',
      title: '坎德斯沉沒王宮遺詔守護者',
      ids: ['palace warden', 'warden', '奧斯華', '沉沒王宮守衛隊長'],
      desc: '奧斯華的銀甲已斑駁，面容卻像王座上的白石一樣沉靜。他守了遺詔四千年，看著海水一次次漫過王座又一次次退去；他說遺詔不是命令，而是初代國王留給後人的一個問題。',
      gender: 'male',
      level: 220,
      flags: ['spar'],
      skills: { sword: 220, force: 220, dodge: 180, parry: 200 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.03, lines: ['我守的不是王座，是一個還沒被回答的問題。', '古神祭壇的封印鬆了，海水才會這樣反覆無常。'] },
      ask: { '遺詔|王座|潮汐|古神|凱瑞納': '遺詔的抄本在密室裡，守詔史官賽拉斯知道怎麼讀。封印的代價只有遺詔上寫得清楚；讀完它，去問問老朋友羅塔和路易，他們比誰都清楚古神的事。' },
    },

    'vault-scribe': {
      name: '守詔史官 賽拉斯',
      title: '坎德斯遺詔密室史官',
      ids: ['vault scribe', 'scribe', '賽拉斯', '守詔史官'],
      desc: '賽拉斯的指尖永遠沾著炭灰，懷裡總揣著一疊裁好的抄紙。他原是坎德斯王宮的年輕史官，沉沒那夜抱著遺詔抄本躲進密室，靠著一點微光與海風搶奪的紙頁活了下來；如今他要把遺詔上的每一個字都留給後世。',
      gender: 'male',
      level: 210,
      flags: ['nokill'],
      skills: { spells: 210, force: 210, dodge: 160, parry: 170 },
      enable: { force: 'force', spells: 'spells', parry: 'parry', dodge: 'dodge' },
      chat: { chance: 0.03, lines: ['遺詔上寫的不是王位，是代價。', '海風又來了，快幫我壓住這頁紙。'] },
      ask: { '遺詔|封印|王座|抄本': '遺詔上寫著：古神以王血為鎖，以遺詔為鑰；若後人只知王權而忘了守護，封印便會從內側鬆動。要讀懂它，親手把石臺上的遺詔拿起來吧。' },
    },

    'ancient-priest': {
      name: '古神祭司 維達',
      title: '古神封印祭壇祭司',
      ids: ['ancient priest', 'priest', '維達', '古神祭司'],
      desc: '維達的長袍上繡著早已被世人遺忘的古神符文，雙眼在祭壇的紫光裡顯得格外清亮。他每天都在祭壇前重複同一段禱文，不是求古神賜福，而是求那道封印再多撐一天。',
      gender: 'male',
      level: 250,
      flags: ['spar'],
      skills: { spells: 250, force: 250, dodge: 190, parry: 210 },
      enable: { force: 'force', spells: 'spells', parry: 'parry', dodge: 'dodge' },
      chat: { chance: 0.03, lines: ['封印不是牆，是一道需要有人守著的門。', '晶核又跳得快了，邪神在另一頭聽著。'] },
      ask: { '封印|古神|邪神|遺詔': '古神的力量不是用來崇拜的，是用來封住更深的黑暗。如今封印核心的裂隙正在變寬，若黑暗邪神掙脫，整座失落的國度都會再沉一次。' },
    },

    'seal-guardian': {
      name: '古神封印守衛 泰倫',
      title: '古神封印核心守衛',
      ids: ['seal guardian', '泰倫', '古神封印守衛'],
      desc: '泰倫的鎧甲上凝著一層薄薄的紫晶，長戟橫在封印裂隙之前。他的眼神疲憊卻堅定，像是在這裡站了比四千年更久的時間；他說自己不是守衛，只是不肯讓封印在他眼前打開的人。',
      gender: 'male',
      level: 240,
      flags: ['spar'],
      skills: { sword: 240, force: 240, dodge: 190, parry: 220 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.03, lines: ['裂隙後面有東西在敲門，別回應它。', '紫晶不是裝飾，是封印長出來的痂。'] },
      ask: { '封印|裂隙|古神|邪神': '裂隙每跳一次，祭壇的晶核就跟著跳一次。若要徹底了結，得打敗黑暗邪神本身的意志；但別在這裡把裂隙打開。' },
    },
  },

  items: {
    'silver-longsword': {
      name: '紫翎劍',
      ids: ['pure sword', 'silver longsword', 'sword', '紫翎劍', '劍'],
      unit: '柄',
      desc: '失落的國度中高階冒險者夢寐以求的名劍「紫翎劍（pure sword）」，命中極高、鋒銳異常。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 30 },
      value: 8000,
      weight: 3,
    },
    'chapel-mail': {
      name: '聖徽鎖子甲',
      ids: ['chapel mail', 'mail', 'armor', '鎖子甲', '聖徽鎖子甲'],
      unit: '件',
      desc: '刻有拜瑞爾牧師聖十字架的銀鐵鎖子甲，極能抵禦黑暗大陸魔物爪擊。',
      type: 'armor',
      armor: { slot: 'body', ac: 15 },
      value: 7500,
      weight: 5,
    },
    'mistwalker-cloak': {
      name: '恆熱斗篷',
      ids: ['thermal cloak', 'mistwalker cloak', 'cloak', '斗篷', '恆熱斗篷'],
      unit: '件',
      desc: '失落的國度南極大陸必備名甲，穿戴可驅散極寒與迷霧侵襲。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 5 },
      value: 4500,
      weight: 2,
    },
    'reliquary-staff': {
      name: '血蝠魔杖',
      ids: ['reliquary staff', 'staff', '魔杖', '血蝠魔杖'],
      unit: '柄',
      desc: '吸血鬼始祖索斯所持的暗紅法杖，杖頭雕著展翼血蝠。',
      type: 'weapon',
      weapon: { skill: 'spells', damage: 32 },
      value: 9000,
      weight: 3,
    },
    'guard-helm': {
      name: '惡魔戰盔',
      ids: ['guard helm', 'helm', 'helmet', '戰盔', '惡魔戰盔'],
      unit: '頂',
      desc: '惡魔領主戴諾的漆黑角盔，堅硬如黑曜石。',
      type: 'armor',
      armor: { slot: 'head', ac: 6 },
      value: 5000,
      weight: 3,
    },
    'starfall-grimoire': {
      name: '索丹魔導秘典',
      ids: ['starfall grimoire', 'grimoire', '秘典', '索丹魔導秘典'],
      unit: '冊',
      desc: '黑魔法師尤麗留下的高階法術典籍，記載著地獄火與絕對零度奧秘。',
      type: 'book',
      book: { skill: 'spells', max: 150 },
      value: 9500,
      weight: 1,
    },
    'usurper-scepter': {
      name: '聖者之杖',
      ids: ['avatar staff', 'usurper scepter', 'scepter', '聖者之杖', '權杖'],
      unit: '柄',
      desc: '傳說中邪神要塞掉落、可永久留存於世的「十聖器」之一！杖身流轉神聖紫光，蘊含震懾妖邪的無上魔力。',
      type: 'weapon',
      weapon: { skill: 'spells', damage: 37 },
      value: 12000,
      weight: 3,
    },
    'crown-shard': {
      name: '紫水晶碎片',
      ids: ['purple crystal shard', 'crown shard', 'shard', '紫水晶碎片', '碎片'],
      unit: '片',
      desc: '誕生於諾特柏山、曾鑲嵌於伊克斯國王「鑽石神劍」上的正義紫色水晶碎片，散發淨化邪惡的溫潤光華。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },
    'bell-clapper': {
      name: '聖鐘鐘舌',
      ids: ['bell clapper', 'clapper', '鐘舌', '聖鐘鐘舌'],
      unit: '根',
      desc: '拜瑞爾聖堂晨鐘的青銅鐘舌，刻有聖十字架紋樣。',
      type: 'misc',
      value: 0,
      weight: 4,
      flags: ['quest'],
    },
    'dawn-pendant': {
      name: '聖十字護符',
      ids: ['holy cross pendant', 'dawn pendant', 'pendant', '聖十字護符', '護符'],
      unit: '枚',
      desc: '牧師米瑞安親手祝聖的銀十字吊墜，乃牧師公會象徵物，能護佑佩戴者對抗黑暗邪神。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 5 },
      value: 4000,
      weight: 1,
      flags: ['quest'],
    },
    'mist-essence': {
      name: '黑暗霧精',
      ids: ['mist essence', 'essence', '霧精', '黑暗霧精'],
      unit: '瓶',
      desc: '封存於玻璃瓶中的鬼魅森林魔霧。',
      type: 'misc',
      value: 300,
      weight: 1,
    },
    'royal-insignia': {
      name: '坎德斯騎士徽章',
      ids: ['royal insignia', 'insignia', '徽章', '坎德斯騎士徽章'],
      unit: '枚',
      desc: '昔日坎德斯王國騎士團的銀質胸章。',
      type: 'misc',
      value: 600,
      weight: 1,
    },
    'kingdom-annals': {
      name: '坎德斯王國編年殘卷',
      ids: ['kingdom annals', 'annals', '編年殘卷', '坎德斯王國編年殘卷'],
      unit: '冊',
      desc: '詳載伊克斯國王、紫色水晶、黑暗大陸邪神與九大公會由來的珍貴史冊。',
      type: 'book',
      book: { skill: 'literate', max: 150 },
      value: 4000,
      weight: 2,
    },
    'sunken-edict': {
      name: '坎德斯沉沒遺詔',
      ids: ['sunken edict', 'edict', '遺詔', '坎德斯遺詔', '沉沒遺詔'],
      unit: '卷',
      desc: '以紫晶蠟封封住的坎德斯王室遺詔，紙邊被海水浸得泛黃，墨跡卻仍清晰：古神以王血為鎖、以遺詔為鑰，若後人只知王權而忘了守護，封印便會從內側鬆動。是《沉沒王宮的遺詔》的關鍵證物。',
      type: 'misc',
      flags: ['quest'],
      value: 0,
      weight: 0,
    },
  },

  story: {
    title: '坎德斯之光・紫晶討魔',
    giver: 'chronicler',
    topic: '王冠|紫水晶|邪神|坎德斯',
    min: 60,
    intro: '大魔法師凱瑞納神情凝重地放下古文密信：「四千年前，伊克斯國王以紫色水晶與黑暗大陸邪神同歸於盡，坎德斯王國因此沉海。如今邪神竟在黑暗王座復甦，麾下索斯、戴諾、尤麗三人瓜分了紫水晶碎片！請助我與羅塔、路易、米瑞安一臂之力，重聚紫水晶，徹底終結邪神的黑暗統治！」',
    steps: [
      {
        title: '淨化王道亡騎',
        desc: '從光明聖殿密室往南出書殿，往西回到坎德斯王道，擊敗兩名受邪神詛咒的「闇黑騎士」，讓坎德斯英靈安息。',
        goal: { type: 'kill', target: 'death-knight', count: 2 },
        done: '闇黑騎士倒下化為星塵，王道上的黑霧淡去幾分。西邊拜瑞爾聖堂傳來陣陣石像鬼尖嘯。',
        reward: { exp: 12800, pot: 4800, gold: 3200 },
      },
      {
        title: '奪回聖鐘鐘舌',
        desc: '從坎德斯王道往西進入拜瑞爾聖堂遺跡，擊敗「聖堂石像鬼」，奪回被叼走的「聖鐘鐘舌」。',
        goal: { type: 'collect', item: 'bell-clapper', count: 1 },
        done: '沉甸甸的青銅「聖鐘鐘舌」終於回到手中！快送上鐘樓交給牧師米瑞安。',
        reward: { exp: 11000, pot: 4100, gold: 2750 },
      },
      {
        title: '重響光明聖鐘',
        desc: '從拜瑞爾聖堂遺跡沿螺旋石梯往上（up）登上牧師聖鐘樓，把「聖鐘鐘舌」交給米瑞安（give 鐘舌 to 米瑞安）。',
        goal: { type: 'give', npc: 'bell-ringer', item: 'bell-clapper' },
        done: '米瑞安裝回鐘舌，用力拉響聖鐘——噹——清越聖音驅散暗雲，邪神三爪牙的暗黑護罩應聲削弱！米瑞安贈你一枚「聖十字護符」護身。',
        reward: { exp: 9000, pot: 3400, gold: 2250, items: ['dawn-pendant'] },
      },
      {
        title: '血壇討索斯',
        desc: '下回拜瑞爾聖堂遺跡，往北闖入祭壇後殿・暗夜血壇，擊敗吸血鬼始祖「索斯」，取回第一片「紫水晶碎片」。',
        goal: { type: 'kill', target: 'archbishop', count: 1 },
        done: '烈火蝙蝠煙消雲散，索斯退回暗影，留下一片散發正義紫芒的「紫水晶碎片」！記得撿起碎片。',
        reward: { exp: 14100, pot: 5300, gold: 3500 },
      },
      {
        title: '地宮伐戴諾',
        desc: '從拜瑞爾聖堂暗門往下（down），經索斯古墓石階往北入封印之塔地宮，再往東進艾索魔殿，擊敗惡魔領主「戴諾」，奪取第二片紫水晶碎片。',
        goal: { type: 'kill', target: 'guard-captain', count: 1 },
        done: '惡魔領主戴諾不甘倒下，第二片「紫水晶碎片」應聲落地！',
        reward: { exp: 15500, pot: 5800, gold: 3900 },
      },
      {
        title: '魔塔破尤麗',
        desc: '從坎德斯王道往東入索丹法師書殿，往上（up）登上索丹魔塔・星象頂層，擊敗黑魔法師「尤麗」，湊齊三片「紫水晶碎片」。',
        goal: { type: 'collect', item: 'crown-shard', count: 3 },
        done: '三片紫水晶碎片在行囊中合而為一，綻放出四千年前諾特柏山與伊克斯國王的正義紫光！北方邪神要塞傳來邪神憤怒的咆哮！',
        reward: { exp: 17300, pot: 6500, gold: 4300 },
      },
      {
        title: '邪神要塞終戰',
        desc: '攜帶紫水晶碎片前往坎德斯王道北邊的邪神要塞・前庭（或由艾索魔殿往上），再往北殺入黑暗王座，徹底擊敗「黑暗邪神」！',
        goal: { type: 'duel', target: 'crownless-king', count: 1 },
        done: '正義紫光貫穿中子球與黑暗王座！邪神發出震天慘嚎，惡龍黑影寸寸崩滅，十聖器之一的「聖者之杖」在聖光中顯現。失落的國度，終於迎來了久違的黎明！',
        reward: { exp: 110000, pot: 40000, gold: 27500, title: '坎德斯守護者' },
      },
    ],
    finale: '拜瑞爾聖鐘再度響徹天際，籠罩坎德斯數千年的黑暗迷霧終於散去。凱瑞納、米瑞安、羅塔與路易並肩向你致敬——有失落的地方就有愛，坎德斯的光明將由後人永遠傳承。',
    thanks: '凱瑞納微笑致意：「勇者，感謝你替伊克斯國王與所有坎德斯子民了結了四千年的宿命。」',
  },

  stories: [
    {
      id: 'w-lost-side-weapon',
      title: '血壇魔杖',
      giver: 'peddler',
      topic: '兵器情報|神兵',
      min: 79,
      levels: '79–94',
      intro: '哈伯特把鐵鎚往砧上一擱，抹了把汗：「索斯手裡那柄血蝠魔杖，杖身原是拜瑞爾聖堂的銀杖，被他嵌上蝙蝠骨，又拿血壇的血養了幾百年。這種東西我打不出來，也不該留在吸血鬼手裡。聖鐘樓的米瑞安天天看著血壇，你先去問她。」',
      steps: [
        {
          title: '鐘樓窺壇',
          desc: '從摩里斯貨棧往東、往北經城門到坎德斯王道，往西進拜瑞爾聖堂遺跡，往上登牧師聖鐘樓，問「米瑞安」血壇的事（ask 米瑞安 about 血壇）。',
          goal: { type: 'ask', npc: 'w-lost/bell-ringer', topic: '血壇|血蝠魔杖|索斯' },
          done: '米瑞安握緊聖十字架：「每到午夜，索斯舉起那柄杖，血壇的紅燭便一齊轉暗。下樓回中殿往北就是血壇。他一揚斗篷，火蝙蝠會撲滿後殿；他若化成血霧，就是在吸血回氣。」',
          reward: { exp: 6720, pot: 2100, gold: 2100 },
        },
        {
          title: '血壇奪杖',
          desc: '從聖鐘樓往下回聖堂中殿，往北闖進祭壇後殿・暗夜血壇，擊敗「索斯」。火蝙蝠群會掃到在場所有人，要一鼓作氣，別給他化霧回血的空檔。',
          goal: { type: 'kill', target: 'w-lost/archbishop', count: 1 },
          done: '索斯散成一團血霧，從穹頂裂縫溜走了，只留下那柄血蝠魔杖橫在祭壇上。杖頭的蝙蝠骨還微微發燙，杖身底下卻隱約露出一圈拜瑞爾聖堂的銀紋。',
          reward: { exp: 33600, pot: 8400, gold: 10080, items: ['w-lost/reliquary-staff'] },
        },
        {
          title: '貨棧覆命',
          desc: '帶著魔杖從血壇回聖堂中殿，往東、往南經城門回鬼魅森林，再往西進迪納鎮・摩里斯貨棧，向「哈伯特」覆命（ask 哈伯特 about 覆命）。',
          goal: { type: 'ask', npc: 'w-lost/peddler', topic: '覆命|消息|回報' },
          done: '哈伯特用火鉗撥了撥杖頭，點點頭：「血氣褪了一半，剩下的看用的人了。銀紋還在，表示它還記得自己原本是聖堂的東西。好好用它，別讓它再嘗到無辜的血。」',
          reward: { exp: 6720, pot: 2100, gold: 2100 },
        },
      ],
      finale: '那夜拜瑞爾聖堂的紅燭第一次全數熄滅。鐘樓上的米瑞安說，她聽見後殿傳來一聲很輕的嘆息，像那柄杖終於睡著了。',
      thanks: '哈伯特敲了敲鐵砧：「下回兵器缺了口，拿來摩里斯貨棧，我替你免費補！」',
    },
    {
      id: 'w-lost-side-armor',
      title: '魔殿奪盔',
      giver: 'rotar',
      topic: '防具情報|寶甲',
      min: 83,
      levels: '83–98',
      intro: '羅塔拔出黑鋼闊劍，指著刃口一道缺痕：「這是當年砍在戴諾頭盔上留下的。那頂惡魔戰盔用艾索城的地獄火鍛成，硬得連我的劍都吃不消。想破它，先去迪納鎮找鐵匠哈伯特——他替我修過這把劍，看得出那頂盔的門道。」',
      steps: [
        {
          title: '缺口裡的線索',
          desc: '從光明聖殿密室往南到索丹法師書殿，往西回坎德斯王道，往南經城門到鬼魅森林，再往西進摩里斯貨棧，問「哈伯特」戰盔的事（ask 哈伯特 about 戰盔）。',
          goal: { type: 'ask', npc: 'w-lost/peddler', topic: '戰盔|惡魔戰盔|缺口' },
          done: '哈伯特瞇眼回想：「羅塔那道缺口，是被盔上的魔角卡住崩的。那頂盔頂上最硬，兩側鉸鏈卻是後來補的，敲那裡就對了。戴諾守在艾索魔殿，從聖堂暗門下去，經地宮往東穿過赤鐵門就到。」',
          reward: { exp: 7040, pot: 2200, gold: 2200 },
        },
        {
          title: '地宮伐魔',
          desc: '從坎德斯王道往西進拜瑞爾聖堂遺跡，往下經索斯古墓石階、往北到封印之塔・地宮，再往東進艾索魔殿・惡魔密室，擊敗「戴諾」。護身符紅光大盛就是裂爪斬。',
          goal: { type: 'kill', target: 'w-lost/guard-captain', count: 1 },
          done: '戴諾轟然跪倒，頭上的戰盔順著鉸鏈裂開一道縫，滾落在熔岩紋的地磚上。你撿起它，盔頂的魔角還帶著餘溫，內襯卻冰得像地宮的石頭。',
          reward: { exp: 35200, pot: 8800, gold: 10560, items: ['w-lost/guard-helm'] },
        },
        {
          title: '密室覆命',
          desc: '帶著惡魔戰盔從艾索魔殿往上到邪神要塞前庭，往南回坎德斯王道，往東進索丹法師書殿，再往北到光明聖殿密室，向「羅塔」覆命（ask 羅塔 about 覆命）。',
          goal: { type: 'ask', npc: 'w-lost/rotar', topic: '覆命|消息|回報' },
          done: '羅塔拿劍刃的缺口去對盔頂的魔角，竟嚴絲合縫。他大笑一聲，把戰盔塞回你懷裡：「四千年前沒砍開的，今天由你替我砍開了！戴上它，讓惡魔也嘗嘗被自己的東西擋住的滋味。」',
          reward: { exp: 7040, pot: 2200, gold: 2200 },
        },
      ],
      finale: '光明聖殿密室裡，羅塔第一次把那柄缺了口的闊劍掛回牆上。他說那道缺口不必補了，留著，好記得是誰替他還了這筆帳。',
      thanks: '羅塔用力拍了拍你的肩膀：「戰士公會的大門，永遠為你敞開！」',
    },
    {
      id: 'w-lost-side-book',
      title: '魔塔秘典',
      giver: 'bell-ringer',
      topic: '秘笈情報|武學秘笈',
      min: 88,
      levels: '88–103',
      intro: '米瑞安握著聖十字架，神情憂慮：「尤麗把她鑽研多年的禁咒全寫進了一冊《索丹魔導秘典》，地獄火與絕對零度都在裡頭。凱瑞納說，那本書毀了可惜，留在尤麗手上卻太危險。路易曾率騎士強攻那座魔塔，最清楚上頭的情形，你先去密室問他。」',
      steps: [
        {
          title: '騎士舊戰',
          desc: '從牧師聖鐘樓往下回聖堂中殿，往東到坎德斯王道，再往東進索丹法師書殿、往北到光明聖殿密室，問「路易」魔塔的事（ask 路易 about 魔塔）。',
          goal: { type: 'ask', npc: 'w-lost/louie', topic: '魔塔|秘典|星象頂層' },
          done: '路易沉默片刻：「那一仗我帶上去十二個人，只走下來三個。螺旋鐵梯就在書殿裡，往上便是星象頂層。她同時唸起冰火兩道咒時，趕緊護住要害；被冰封住的人只能挨打。秘典她從不離身。」',
          reward: { exp: 7440, pot: 2325, gold: 2325 },
        },
        {
          title: '星象頂層',
          desc: '從光明聖殿密室往南到索丹法師書殿，沿螺旋鐵梯往上（up）登上索丹魔塔・星象頂層，擊敗「尤麗」。她吟唱冰火雙咒是大招前兆，冰封也會讓你停手。',
          goal: { type: 'kill', target: 'w-lost/court-mage', count: 1 },
          done: '尤麗跌坐在水晶穹頂下，懷裡的秘典滑落在地。她沒有伸手去撿，只望著窗外的暗星冷笑：「拿去吧。讓凱瑞納看看，她當年不敢學的東西，我學會了多少。」',
          reward: { exp: 37200, pot: 9300, gold: 11160, items: ['w-lost/starfall-grimoire'] },
        },
        {
          title: '鐘樓回報',
          desc: '帶著秘典從星象頂層往下回索丹法師書殿，往西到坎德斯王道，往西進拜瑞爾聖堂遺跡，再往上登牧師聖鐘樓，向「米瑞安」回報（ask 米瑞安 about 回報）。',
          goal: { type: 'ask', npc: 'w-lost/bell-ringer', topic: '覆命|消息|回報' },
          done: '米瑞安翻開秘典，扉頁上並排寫著兩個名字，其中一個被墨水重重劃掉。她輕輕合上書：「這是她們當年一起寫下的第一頁……書交給你吧，願你用它守護光明，而不是追逐力量。」',
          reward: { exp: 7440, pot: 2325, gold: 2325 },
        },
      ],
      finale: '索丹魔塔頂層的暗星黯淡了幾分。聖鐘樓上，米瑞安為兩位曾經同窗的法師各點了一盞燈，一盞為過去，一盞為將來。',
      thanks: '米瑞安在胸前劃了個十字：「願光明指引你的每一道咒文。」',
    },

    {
      id: 'w-lost-moon-defense',
      title: '月光村防衛戰',
      giver: 'village-elder',
      topic: '月光村|防衛|守望|月夜',
      min: 120,
      levels: '120–190',
      intro: '月光村長瑪琳指著村口的方向，語氣沉重：「近來林間埋伏地出現一頭月夜掠影，專挑夜歸的村民下手。哨兵諾亞已經盯了牠好幾夜，公會重整隊長朵拉也把防線排好了；只是村裡能拿兵器的人不多。你願意替月光村走這一趟嗎？」',
      steps: [
        {
          title: '哨塔問異動',
          desc: '從愚人鎮渡口往西到月光村村口哨塔，向「月光村哨兵 諾亞」打聽夜裡的異動（ask 諾亞 about 異動）。',
          goal: { type: 'ask', npc: 'w-lost/moon-sentry', topic: '哨塔|異動|鬼魅|林間' },
          done: '諾亞指向北邊的林間小道：「那東西在東邊枯枝後面築了窩，腳印比平常的鬼魅深得多。公會隊長朵拉在村西營地，她已經把防線畫好了，你先去聽她怎麼說。」',
          reward: { exp: 5000, pot: 1500, gold: 1200 },
        },
        {
          title: '營地看防線',
          desc: '從哨塔往北進月光村，往西到重整公會營地，找「公會重整隊長 朵拉」了解防線（ask 朵拉 about 防線）。',
          goal: { type: 'ask', npc: 'w-lost/reform-captain', topic: '月光村|防線|公會|重整' },
          done: '朵拉攤開手繪的地圖：「村民守村口，我們守營地；唯一的口子是林間小道東邊的埋伏地。你從村北的林間小道過去，把月夜掠影處理掉，我們就能把巡夜的路線重新連起來。」',
          reward: { exp: 6000, pot: 1800, gold: 1500 },
        },
        {
          title: '林間埋伏地',
          desc: '從月光村北邊進入林間小道，往東穿過枯枝進入「月光村・林間埋伏地」（enter 林間埋伏地）。月夜掠影就藏在暗處。',
          goal: { type: 'enter', room: 'w-lost/moon-ambush' },
          done: '枯枝後的空地幾乎照不到月光，泥地上滿是利爪翻起的痕跡。一團暗紅眼睛的陰影從倒木後緩緩升起，帶著海水與鹽腥的冷風。',
          reward: { exp: 7000, pot: 2000, gold: 2000 },
        },
        {
          title: '驅逐月夜掠影',
          desc: '在月光村・林間埋伏地擊敗「月夜掠影」，替月光村清出夜行的道路。',
          goal: { type: 'kill', target: 'w-lost/moon-raider', count: 1 },
          done: '月夜掠影在月光與枯枝間散成一團冷霧，暗紅的眼睛最後閃了一下便熄滅了。林間小道的月光重新落了下來，泥地上的爪痕也慢慢平復。',
          reward: { exp: 22000, pot: 5500, gold: 6000 },
        },
        {
          title: '回村長覆命',
          desc: '回到月光村・村中廣場，向「月光村長 瑪琳」回報防衛戰的結果（ask 瑪琳 about 覆命）。',
          goal: { type: 'ask', npc: 'w-lost/village-elder', topic: '覆命|防衛|守望' },
          done: '瑪琳聽完，長長鬆了一口氣，轉頭吩咐村民把哨塔的燈油添滿：「從今晚起，孩子們又能坐在井邊聽故事了。月光村欠你一份情，這枚月光守望者的徽記請你收下。」',
          reward: { exp: 10000, pot: 3000, gold: 3000, title: '月光守望者', items: ['common/yuanying-fruit'] },
        },
      ],
      finale: '哨塔的月長石燈亮了一整夜。月光村的廣場上重新傳出孩子們的笑聲，公告木牌上多了一行新字：「林間小道已通，夜歸無懼。」',
      thanks: '月光村長瑪琳把一盞小月光燈遞給你：「帶著它，往後夜裡走路，記得有人在等你回來。」',
    },

    {
      id: 'w-lost-palace-edict',
      title: '沉沒王宮的遺詔',
      giver: 'chronicler',
      topic: '沉沒王宮|遺詔|王誓',
      min: 190,
      levels: '190–285',
      intro: '大魔法師凱瑞納把一卷舊地圖攤在光明聖殿密室桌上：「潮水退得越來越低了，沉沒王宮的遺詔恐怕已經暴露。那上面記著古神封印的真正代價，而黑暗邪神的意志正在另一頭等著有人讀懂它。先去月光村找公會重整隊長朵拉，再問羅塔與路易；務必在潮水再漲之前，把遺詔帶出來。」',
      steps: [
        {
          title: '羅塔的建議',
          desc: '在光明聖殿密室向「羅塔」詢問月光村與沉沒王宮的近況（ask 羅塔 about 月光村）。',
          goal: { type: 'ask', npc: 'w-lost/rotar', topic: '月光村|凱瑞納|重整|公會' },
          done: '羅塔放下手中的地圖：「朵拉隊長在月光村重整公會，她最清楚王宮的潮汐時辰。路易前幾天還在說，封印祭壇那邊的海水一直在發抖——你先去找朵拉，再回頭問路易。」',
          reward: { exp: 9000, pot: 2500, gold: 2400 },
        },
        {
          title: '月光村的拜託',
          desc: '從愚人鎮渡口往西經月光村村口哨塔、村中廣場，到村西的重整公會營地，向「公會重整隊長 朵拉」打聽沉沒王宮（ask 朵拉 about 沉沒王宮）。',
          goal: { type: 'ask', npc: 'w-lost/reform-captain', topic: '沉沒王宮|遺詔|王宮|潮汐' },
          done: '朵拉從冊子裡抽出一張手繪的潮汐圖：「潮水退到最低時，林間小道北邊會露出王宮的潮汐入口。王座前懸著遺詔，守衛隊長奧斯華會告訴你王座的規矩；遺詔的抄本在密室裡，守詔史官賽拉斯知道怎麼讀。」',
          reward: { exp: 10000, pot: 2800, gold: 2800 },
        },
        {
          title: '王座前的守衛',
          desc: '從林間小道往北進「坎德斯沉沒王宮・潮汐入口」，穿過潮汐階道到「遺詔王座」，向「沉沒王宮守衛隊長 奧斯華」詢問遺詔（ask 奧斯華 about 遺詔）。',
          goal: { type: 'ask', npc: 'w-lost/palace-warden', topic: '遺詔|王座|古神' },
          done: '奧斯華的長戟在光柱前微微一側：「遺詔不是命令，是初代國王留給後人的問題。抄本在密室石臺上，守詔史官賽拉斯守著它；讀完之後，去問問羅塔與路易，古神的封印不是靠一把劍就能守住。」',
          reward: { exp: 12000, pot: 3200, gold: 3200 },
        },
        {
          title: '遺詔密室取證',
          desc: '從遺詔王座往西進入「坎德斯沉沒王宮・遺詔密室」，取得石臺上的「坎德斯沉沒遺詔」（get 坎德斯沉沒遺詔）。',
          goal: { type: 'collect', item: 'w-lost/sunken-edict', count: 1 },
          done: '你展開泛黃的遺詔，紫晶蠟封在指尖微微一熱。紙上寫著：「古神以王血為鎖，以遺詔為鑰；若後人只知王權而忘了守護，封印便會從內側鬆動。」字跡到最後一行有些發顫，卻仍力透紙背。',
          reward: { exp: 14000, pot: 3800, gold: 3800 },
        },
        {
          title: '路易談古神',
          desc: '帶著遺詔的內容沿原路回到索丹法師書殿，再進光明聖殿密室，向「路易」詢問古神封印與邪神（ask 路易 about 古神）。',
          goal: { type: 'ask', npc: 'w-lost/louie', topic: '古神|封印|邪神' },
          done: '路易的臉色沉了下來：「遺詔上說的一點沒錯。邪神的意志從來沒有消失，只是被封印壓在黑暗王座底下。如今封印鬆動，祂已在王座上等著有人帶著紫晶與遺詔走近——你要去，就別指望祂會手下留情。」',
          reward: { exp: 16000, pot: 4200, gold: 4200 },
        },
        {
          title: '黑暗王座終戰',
          desc: '帶著讀懂的遺詔，從坎德斯王道殺入邪神要塞・前庭，再往北進入黑暗王座，向「黑暗邪神」發起劇情檢定戰（duel 黑暗邪神）。',
          goal: { type: 'duel', target: 'w-lost/crownless-king', count: 1 },
          done: '黑暗王座上的邪影在王誓與紫晶的光芒中寸寸崩散，過了許久，沉沒王宮深處傳來一聲悠長的嘆息。遺詔上的最後一行字在光裡浮現：「以守護為王，則鎖不開。」失落的國度，終於有人替坎德斯回答了那個四千年的問題。',
          reward: { exp: 45000, pot: 12000, gold: 15000, title: '坎德斯王誓', items: ['common/comet-crystal', 'common/yuanying-fruit'] },
        },
      ],
      finale: '潮水重新漫過沉沒王宮的白石階道，但這一次，王座上的遺詔不再顫抖。光明聖殿密室裡，凱瑞納、羅塔與路易把你的名字寫進了坎德斯的新編年史。',
      thanks: '凱瑞納收起地圖，語氣難得柔和：「王權不是鎖，守護才是。你替坎德斯讀懂了這句話。」',
    },
  ],
};

// v80：w-lost side 尋寶線多樣化＋重複 Boss 去重＋古神祭壇終戰分流。
{
  const allLines = () => [zoneData.story, ...(zoneData.stories || [])].filter(Boolean);
  const lineOf = (id) => allLines().find((l) => l.id === id);
  const setLine = (id, patch) => { const l = lineOf(id); if (l) Object.assign(l, patch); };
  const addSpawn = (roomKey, npcKey) => {
    const r = zoneData.rooms?.[roomKey];
    if (!r) return;
    r.spawns ||= [];
    if (!r.spawns.some((s) => s && (s.npc === npcKey || s.npc === `w-lost/${npcKey}`))) r.spawns.push({ npc: npcKey, max: 1 });
  };

  Object.assign(zoneData.items, {
    'blood-bat-fang': { name: '血蝠獠牙', ids: ['blood bat fang', 'bat fang', '血蝠獠牙', '獠牙'], unit: '枚', type: 'misc', value: 0, weight: 1, flags: ['quest'], desc: '暗夜血壇裡老血蝠的獠牙，骨質泛著暗紅血光，仍帶著一絲灼熱的血氣；哈伯特說重鑄血蝠魔杖時，少了這枚引子便壓不住杖上的血焰。' },
    'abyss-iron-plate': { name: '地獄火護心鐵', ids: ['abyss iron plate', 'hellfire plate', '地獄火護心鐵', '護心鐵'], unit: '塊', type: 'misc', value: 0, weight: 2, flags: ['quest'], desc: '從艾索魔殿熔岩爐底夾出的赤黑鐵片，表面佈滿細密的蜂窩紋，觸手溫熱。哈伯特說，用它墊在盔內，才擋得住惡魔戰盔反噬的獄火。' },
  });

  Object.assign(zoneData.npcs, {
    'demon-warden': {
      name: '魔殿鐵衛 骨鐸', title: '艾索魔殿・戰盔守衛',
      ids: ['demon warden', 'guduo', '骨鐸', '魔殿鐵衛', '魔殿鐵衛 骨鐸'], gender: 'male', level: 180,
      desc: '艾索魔殿深處的鐵甲衛士，臉上覆著一張以熔岩冷卻後的黑石磨成的面甲，看不清五官。他原是戴諾帳下最沉默的副將，如今守在惡魔密室最深處，替那頂真正的地獄火戰盔擋住一切來人。',
      flags: ['elite', 'spar'], skills: { sword: 180, parry: 178, force: 180, dodge: 165, unarmed: 160 },
      enable: { sword: 'sword', parry: 'parry', force: 'force' }, weapon: 'common/iron-sword',
      abilities: [
        { name: '熔鐵重斬', kind: 'damage', mult: 2.4, chance: 0.15, msg: '$N雙臂一沉，$w帶著一線赤紅火光直劈$n的$l，像整座熔爐都被他舉了起來！' },
        { name: '鐵壁回震', kind: 'busy', rounds: 1, chance: 0.1, msg: '$N橫劍一封，鐵甲的縫隙裡爆出一圈熱浪，$n被震得腳步一亂！' },
      ],
      drops: [{ item: 'common/neili-pill', chance: 0.35 }, { item: 'common/jindan-pill', chance: 0.04 }],
      chat: { chance: 0.03, lines: ['此盔只屬於能活著走出魔殿的人。', '*面甲後傳來沉悶的呼吸聲，像熔岩在地下流動。'] },
    },
    'star-warden': {
      name: '星象守衛 黯星', title: '索丹魔塔・星象頂層守衛',
      ids: ['star warden', 'anxing', '黯星', '星象守衛', '星象守衛 黯星'], gender: 'male', level: 180,
      desc: '索丹魔塔星象頂層的守衛，身披一襲繡滿暗星紋的灰藍長袍，手中托著一顆黯淡的水晶球。他曾是尤麗最信任的觀星助手，如今替她守著那冊誰也不許碰的《索丹魔導秘典》，眼神像窗外永不天亮的暗星。',
      flags: ['elite', 'spar'], skills: { spells: 180, parry: 170, force: 180, dodge: 160, unarmed: 150 },
      enable: { spells: 'spells', parry: 'parry', force: 'force' },
      abilities: [
        { name: '黯星落', kind: 'damage', mult: 2.5, chance: 0.16, msg: '$N托起水晶球，穹頂的暗星忽然亮了一瞬，一道灰藍星芒直貫$n的$l！' },
        { name: '星圖錯位', kind: 'busy', rounds: 2, chance: 0.1, msg: '$N手指在星圖上一撥，$n只覺四周星光全被挪了位，一時分不清東南西北！' },
      ],
      drops: [{ item: 'common/neili-pill', chance: 0.35 }, { item: 'common/jindan-pill', chance: 0.04 }],
      chat: { chance: 0.03, lines: ['星辰不會說謊，但看星的人會。', '秘典不是誰都能翻的，翻錯了，燒掉的是自己的命。'] },
    },
    'ancient-warden': {
      name: '古神守衛 寂淵', title: '古神封印祭壇・封印守衛',
      ids: ['ancient warden', 'jiyuan', '寂淵', '古神守衛', '古神守衛 寂淵'], gender: 'male', level: 285,
      desc: '古神封印祭壇深處的沉默守衛，身形高瘦，披著一襲綴滿青銅封紋的長袍，面上沒有面具，卻像被歲月磨去了所有表情。他不是邪神，而是古神留下看守封印核心的最後一道鎖；千年來，他只在有人踏入封印核心時睜開眼睛。',
      flags: ['boss', 'spar'], skills: { spells: 285, unarmed: 280, force: 285, dodge: 260, parry: 270 },
      enable: { spells: 'spells', unarmed: 'unarmed', parry: 'parry', force: 'force' },
      abilities: [
        { name: '封神印', kind: 'damage', mult: 2.8, chance: 0.16, charge: true, warn: '$N雙手結出一枚青銅古印，祭壇四壁的封紋同時亮起——他要把你封進這座祭壇！', msg: '$N雙掌推出，青銅古印帶著千年的沉寂壓向$n的$l，封紋如鎖鏈般纏繞而上！' },
        { name: '寂淵回響', kind: 'aoe', mult: 1.6, chance: 0.12, msg: '$N低聲誦念古神真言，祭壇地面浮現無數符文，沉悶的回響同時撞向四周所有來人！' },
      ],
      drops: [{ item: 'common/comet-core', chance: 0.5 }, { item: 'common/neili-pill', chance: 0.4 }],
      chat: { chance: 0.02, lines: ['封印不可解，只能守。', '你身上沒有邪神的氣息……那為何要踏進核心？', '*青銅封紋在衣袍上微微發亮，像在數著來人的腳步。'] },
    },
  });

  addSpawn('sunken-palace-gate', 'demon-warden');
  addSpawn('royal-library', 'star-warden');
  addSpawn('ancient-altar-heart', 'ancient-warden');

  setLine('w-lost-side-weapon', {
    intro: '哈伯特把鐵鎚往砧上一擱，抹了把汗：「索斯那柄血蝠魔杖，杖身原是拜瑞爾聖堂的銀杖，被他嵌上蝙蝠骨，又拿血壇的血養了幾百年。要重鑄它，得用血壇老血蝠的獠牙做引；聖鐘樓的米瑞安手裡還留著一枚。你先去問她。」',
    steps: [
      {
        title: '鐘樓窺壇', desc: '從摩里斯貨棧往東、往北經城門到坎德斯王道，往西進拜瑞爾聖堂遺跡，往上登牧師聖鐘樓，問「米瑞安」血壇的事（ask 米瑞安 about 血壇）。',
        goal: { type: 'ask', npc: 'w-lost/bell-ringer', topic: '血壇|血蝠魔杖|索斯' },
        done: '米瑞安握緊聖十字架，從袖中取出一枚暗紅獠牙交給你：「這是血壇裡老血蝠留下的。哈伯特說要重鑄那柄杖，少了它便壓不住血焰。你帶回去給他吧。」',
        reward: { exp: 6720, pot: 2100, gold: 2100, items: ['w-lost/blood-bat-fang'] },
      },
      {
        title: '血蝠獠牙', desc: '你已從米瑞安手中取得血蝠獠牙；確認身上帶著它（若沒有，可在聖鐘樓再找找）。',
        goal: { type: 'collect', item: 'w-lost/blood-bat-fang', count: 1 },
        done: '血蝠獠牙在你掌中微微發燙，暗紅血光與聖堂的燭火互相映照。',
      },
      {
        title: '貨棧覆命', desc: '帶著血蝠獠牙回迪納鎮・摩里斯貨棧，將獠牙交給鐵匠哈伯特（give 哈伯特 血蝠獠牙）。',
        goal: { type: 'give', npc: 'w-lost/peddler', item: 'w-lost/blood-bat-fang' },
        done: '哈伯特接過獠牙，投入爐火，拉風箱直到火焰轉成暗紅。他從爐中夾出重鑄好的血蝠魔杖，杖頭蝙蝠骨上的血焰已褪成溫潤的銀紅：「血氣馴了，剩下的看用的人。」',
        reward: { exp: 40320, pot: 10500, gold: 12180, items: ['w-lost/reliquary-staff'] },
      },
    ],
    finale: '那夜拜瑞爾聖堂的紅燭第一次全數熄滅。鐘樓上的米瑞安說，她聽見後殿傳來一聲很輕的嘆息，像那柄杖終於睡著了。',
    thanks: '哈伯特敲了敲鐵砧：「下回兵器缺了口，拿來摩里斯貨棧，我替你免費補！」',
  });

  setLine('w-lost-side-armor', {
    intro: '羅塔拔出黑鋼闊劍，指著刃口一道缺痕：「這是當年砍在戴諾頭盔上留下的。戴諾倒台後，那頂真正的惡魔戰盔一直由他的副將骨鐸守著；近來他退到坎德斯沉沒王宮的潮汐入口。想破它，先去迪納鎮找鐵匠哈伯特——他替我修過這把劍，也打得出一塊擋得住獄火的護心鐵。」',
    steps: [
      {
        title: '缺口裡的線索', desc: '從光明聖殿密室往南到索丹法師書殿，往西回坎德斯王道，往南經城門到鬼魅森林，再往西進摩里斯貨棧，問「哈伯特」戰盔的事（ask 哈伯特 about 戰盔）。',
        goal: { type: 'ask', npc: 'w-lost/peddler', topic: '戰盔|惡魔戰盔|缺口' },
        done: '哈伯特瞇眼回想：「羅塔那道缺口，是被盔上的魔角卡住崩的。那副盔由骨鐸守著，硬闖不得；你先把這塊地獄火護心鐵帶上，墊在胸口，才扛得住盔上的獄火。」他從爐底夾出一塊赤黑鐵片，熱氣逼人。',
        reward: { exp: 7040, pot: 2200, gold: 2200, items: ['w-lost/abyss-iron-plate'] },
      },
      {
        title: '地獄火護心鐵', desc: '你已從哈伯特手中取得地獄火護心鐵；帶著它往艾索魔殿・惡魔密室去（collect 會自動認列）。',
        goal: { type: 'collect', item: 'w-lost/abyss-iron-plate', count: 1 },
        done: '護心鐵貼在胸口，竟像第二層心跳，將四周的熱浪隔在外面。',
      },
      {
        title: '地宮伐魔', desc: '從坎德斯王道往東南到坎德斯沉沒王宮・潮汐入口，與守衛「骨鐸」切磋（duel 骨鐸；fight／切磋）。',
        goal: { type: 'duel', target: 'w-lost/demon-warden', count: 1 },
        done: '骨鐸單膝跪地，面甲後的呼吸聲漸漸平息。他伸手卸下胸前的扣環，那頂惡魔戰盔從石座上滑落；盔頂魔角還帶著餘溫，內襯卻冰得像地宮的石頭。',
        reward: { exp: 42240, pot: 11000, gold: 12760, items: ['w-lost/guard-helm'] },
      },
    ],
    finale: '光明聖殿密室裡，羅塔第一次把那柄缺了口的闊劍掛回牆上。他說那道缺口不必補了，留著，好記得是誰替他還了這筆帳。',
    thanks: '羅塔用力拍了拍你的肩膀：「戰士公會的大門，永遠為你敞開！」',
  });

  setLine('w-lost-side-book', {
    intro: '米瑞安握著聖十字架，神情憂慮：「尤麗把她鑽研多年的禁咒全寫進了一冊《索丹魔導秘典》，地獄火與絕對零度都在裡頭。尤麗失蹤後，星象頂層由她的星象守衛黯星守著，誰也不許靠近。路易曾率騎士強攻那座魔塔，最清楚上頭的情形，你先去密室問他。」',
    steps: [
      {
        title: '騎士舊戰', desc: '從牧師聖鐘樓往下回聖堂中殿，往東到坎德斯王道，再往東進索丹法師書殿、往北到光明聖殿密室，問「路易」魔塔的事（ask 路易 about 魔塔）。',
        goal: { type: 'ask', npc: 'w-lost/louie', topic: '魔塔|秘典|星象頂層' },
        done: '路易沉默片刻：「那一仗我帶上去十二個人，只走下來三個。螺旋鐵梯就在書殿裡，往上便是星象頂層。如今守在頂層的是黯星，他手裡那顆水晶球能挪動星光，別被他騙了方向。秘典他從不離身。」',
      },
      {
        title: '星象頂層', desc: '從光明聖殿密室往南到索丹法師書殿，循黯星留下的星圖暗記走入書殿深處（enter 索丹法師書殿）。',
        goal: { type: 'enter', room: 'w-lost/royal-library' },
        done: '索丹法師書殿深處的星圖忽然亮了一圈，水晶球在黯星掌中轉了轉，映出你踏進門的身影。',
      },
      {
        title: '黯星守衛', desc: '在索丹魔塔・星象頂層與星象守衛「黯星」切磋（duel 黯星；fight／切磋）。水晶球亮起時他正在引星芒，先穩住腳步再還手。',
        goal: { type: 'duel', target: 'w-lost/star-warden', count: 1 },
        done: '黯星手中的水晶球滾落在地，光芒一點點暗下去。他望向窗外的暗星，低聲道：「秘典……終究還是要交給能讀懂它的人。」書頁從他袖中滑出，封面上的星紋微微發亮。',
        reward: { exp: 44640, pot: 11625, gold: 13485, items: ['w-lost/starfall-grimoire'] },
      },
    ],
    finale: '索丹魔塔頂層的暗星黯淡了幾分。聖鐘樓上，米瑞安為兩位曾經同窗的法師各點了一盞燈，一盞為過去，一盞為將來。',
    thanks: '米瑞安在胸前劃了個十字：「願光明指引你的每一道咒文。」',
  });

  // w-lost-palace-edict：最終戰改為古神祭壇的新守衛，讓主線的黑暗邪神保持唯一。
  {
    const l = lineOf('w-lost-palace-edict');
    const i = l?.steps?.findIndex((s) => s.goal?.target === 'w-lost/crownless-king') ?? -1;
    if (i >= 0) {
      l.steps[i] = {
        ...l.steps[i],
        title: '古神祭壇終戰',
        desc: '帶著沉沒遺詔踏入古神封印祭壇最深處的封印核心，與古神守衛「寂淵」切磋（duel 寂淵；fight／切磋），問明遺詔與封印的真相。',
        goal: { type: 'duel', target: 'w-lost/ancient-warden', count: 1 },
        done: '寂淵雙掌合攏，青銅封紋自衣袍上層層退去。他望著你手中的遺詔良久，終於讓開封印核心前的最後一步：「千年了……終於有人帶著王室的遺詔走到這裡。去吧，封印該由活人來守，不該由我這道舊鎖來鎖。」',
        reward: { ...(l.steps[i].reward || {}), exp: (l.steps[i].reward?.exp || 0) + 18000, pot: (l.steps[i].reward?.pot || 0) + 4200, gold: (l.steps[i].reward?.gold || 0) + 4200 },
      };
    }
  }
}

applyRouteFixes('w-lost', zoneData);
export default zoneData;

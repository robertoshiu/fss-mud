// 異界・萬王之王（King of Kings / KOK MUD，坦格拉美亞大陸）

import { applyRouteFixes } from '../route-fixes.js';

const zoneData = {
  id: 'w-kok',
  name: '異界・萬王之王',
  reset: 900,
  world: { key: 'kok', name: '坦格拉美亞', levels: '50–95', homage: '萬王之王' },

  rooms: {
    'entry': {
      name: '史坎布雷・時空魔法陣',
      desc: '青白石砌成的圓形廣場刻滿古老的銀月符紋，座落於史坎布雷城冒險者之家東側、月神神殿旁。昔日無數冒險者在此雙手合十祈禱（pray），跨越大陸前往各國建城征戰。西邊是溫暖喧鬧的冒險者之家，南邊飄來綠色矮人酒吧的麥酒香，東邊聳立著法師公會的魔法塔，北邊通往坦格拉美亞大道。（輸入 portal home 可返回萬界星門）',
      exits: { west: 'adv-house', south: 'tavern', east: 'magic-tower', north: 'north-gate' },
      flags: ['portal', 'safe', 'outdoor', 'city'],
      details: {
        '魔法陣|符紋': '石板中央的銀月陣紋微微發亮，隱約迴盪著萬王大陸的史詩低語：「戰吧！！」',
        '神殿|月神': '旁側的月神神殿靜謐莊嚴，庇佑著每一名從史坎布雷啟程的旅人。',
      },
    },

    'adv-house': {
      name: '史坎布雷・冒險者之家',
      desc: '所有坦格拉美亞傳奇的起點！原木長桌旁掛滿戰士、法師、牧師與游擊兵的轉職徽章，牆上留著創世先賢「餅乾超人」與歷代英雄的簽名。新手指導員佩兒正在櫃檯旁微笑迎客，角落火爐邊站著威名赫赫的「超魔劍王」蓋茲，替遠征者打造兵甲。地板一角有道鐵蓋階梯往下，通往危機四伏的史坎布雷下水道；北邊的拱門後是公會試煉場。東邊回到時空魔法陣。',
      exits: { east: 'entry', down: 'sewer', north: 'trial-ground' },
      flags: ['inn', 'city', 'safe'],
      spawns: [{ npc: 'guide-peir', max: 1 }, { npc: 'guts', max: 1 }],
      details: {
        '徽章|牆': '牆上整齊排著戰士、騎士、狂戰士、法師、巫術士、賢者、牧師、大祭司等二十七種一二轉職業紋章。',
        '鐵蓋|階梯': '掀開鐵蓋便湧上一股潮濕與獸人嘶吼的氣味——那是無數新手第一次揮劍練功的史坎布雷下水道。',
      },
    },

    'tavern': {
      name: '綠色矮人酒吧',
      desc: '史坎布雷城最熱鬧的酒館，厚重橡木吧台後疊滿矮人釀造的黑麥酒桶。各國城邦的傭兵與大法師們在木桌邊高談無門塔外的孤風與紅石帝國的秘辛。角落裡坐著消息最靈通的「烏里（Uli）」，正晃著酒杯打量每一位進門的冒險者。北邊門外是時空魔法陣。',
      exits: { north: 'entry' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'uli', max: 1 }],
      details: {
        '酒桶|黑麥酒': '酒桶上烙著矮人鐵錘紋章，據說喝完一杯連對上惡魔莫多拉都不會手軟。',
      },
    },

    'magic-tower': {
      name: '魔法塔閣樓',
      desc: '沿著旋轉石梯登上法師公會頂層閣樓，整面書牆漂浮著咒文捲軸，空氣裡翻湧著濃烈的火球、閃電與驅散（dispel）魔力。一名身披破舊灰袍、雙眼如電的「老法師（Old mage）」靜靜浮在陣心——他是整個史坎布雷最令冒險者敬畏的鎮館級強者。西邊下樓回時空魔法陣。',
      exits: { west: 'entry' },
      flags: ['city'],
      spawns: [{ npc: 'old-mage', max: 1 }],
      details: {
        '捲軸|陣心': '地上畫著免疫定身與法術反制的古老結界，無數前來搶奪破舊長袍的英雄曾在此化為焦炭。',
      },
    },

    'sewer': {
      name: '史坎布雷下水道',
      desc: '陰冷潮濕的磚砌水道從王城底下穿過，火把在青苔牆面上投出搖晃的影子。持著鏽斧的半獸人在積水中來回巡邏，耳畔隱約傳來東邊大裂縫深處的獸王咆哮與死靈低吟。鐵梯往上回到冒險者之家，東邊通往下水道大裂縫。',
      exits: { up: 'adv-house', east: 'sewer-deep' },
      flags: ['dark'],
      spawns: [{ npc: 'orc', max: 2 }],
      details: {
        '積水|牆面': '水道牆上刻滿新手冒險者留下的記號，最醒目的一行寫著：「小心巫妖的死靈法術！」',
      },
    },

    'sewer-deep': {
      details: {
              "石墓|鬼火": "鬼火在碎骨間浮沉，映出墓壁上古老的刻紋。墓壇深處飄來的寒氣帶著腐朽味，讓人不由自主地屏住呼吸。",
            },
      name: '下水道大裂縫・巫妖墓室',
      desc: '下水道盡頭崩塌出一道巨大裂縫，底下竟連著一座遠古石墓！鬼火在碎骨間浮沉，凶悍的「獸人王・達魯巴魯」揮舞雙刃巨斧扼守入口，墓壇深處更有散發腐朽寒氣的「下水道巫妖（Lich）」盤踞其中。西邊退回下水道。',
      exits: { west: 'sewer' },
      flags: ['dark'],
      spawns: [{ npc: 'orc-king', max: 1 }, { npc: 'sewer-lich', max: 1 }],
    },

    'north-gate': {
      details: {
              "戰旗|官道": "東邊紅石帝國的戰旗在風裡獵獵作響，西邊森林的濃霧壓得極低。官道上的車轍很深，一路向北沒入雪霧。",
            },
      name: '坦格拉美亞大道',
      desc: '踏出史坎布雷北門，遼闊的坦格拉美亞大陸在眼前展開。紅石帝國的戰旗在東邊遙遙飄揚，西邊則是濃霧籠罩、鳥獸絕跡的戰慄森林，北邊官道直抵終年飄雪的浮冰港與寒冰海域。南邊回到史坎布雷時空魔法陣。往東南有一條通往城郊溢流渠的小路，越往深處對手越強，是練功的去處。',
      exits: { south: 'entry', east: 'redstone-gate', west: 'shiver-forest', north: 'ice-port', southeast: 'train-48' },
      flags: ['outdoor'],
      spawns: [{ npc: 'bandit-knight', max: 1 }],
    },

    'redstone-gate': {
      name: '紅石城・凱亞神殿',
      desc: '赤紅巨岩砌成的紅石帝國城門莊嚴巍峨，城內正中聳立著大地之神「凱亞（Kaia）」的黃金圓頂神殿。身披聖潔白甲的紅石帝國公主、大地之神神人「賽佛西絲（Selphysis）」正佇立神壇之前，眉宇間閃耀著永不屈服的堅毅光輝。東邊石廊通往戒備森嚴的凱亞圖書館法典迷宮，西邊回大道，北邊月華門後則是與世隔絕的精靈月光城。',
      exits: { west: 'north-gate', east: 'codex-maze', north: 'moonlit-gate' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'selphysis', max: 1 }],
      details: {
        '神壇|凱亞': '神壇基座銘刻著萬王預言：「在所有生物陷入絕望之際，將有一位英雄藉由火焰重生，世人稱他為：『萬王之王』。」',
      },
    },

    'codex-maze': {
      details: {
              "書架|結界": "書架間泛著一層淡藍色的結界光，手指靠近便會微微發麻。青銅守衛立在廊柱旁，眼中的符文一明一滅。",
            },
      name: '紅石城・法典地下迷宮',
      desc: '凱亞神殿圖書館地底層層相套的古老迴廊，書架間布滿魔法結界與青銅守衛。據說記載著神人血脈與封印黑暗之龍秘法的《賽佛西絲法典》便藏於迷宮深處的石台之上。西邊退回凱亞神殿。',
      exits: { west: 'redstone-gate' },
      flags: ['dark'],
      spawns: [{ npc: 'maze-golem', max: 2 }, { item: 'selphysis-codex', max: 1 }],
    },

    'shiver-forest': {
      details: {
              "血霧|德魯伊石壇": "血霧貼著地面流動，沾在衣角便留下一點暗紅。石壇上的歐瑪祭文被什麼東西刮花，只剩幾行還看得清。",
            },
      name: '戰慄森林・德魯伊祭壇',
      desc: '參天古木遮蔽天日，林間瀰漫著讓人背脊發涼的血霧。昔日祭祀水神化身、自然之神「歐瑪（Oma）」的德魯伊石壇如今被黑暗力量玷汙，強大而殘忍的吸血貴族「魯克大公」正盤踞祭壇之上，周身湧動著暗紅魔焰。東邊回大道，北邊穿出密林通往摩亞達廢墟。',
      exits: { east: 'north-gate', north: 'moata-ruins' },
      flags: ['outdoor'],
      spawns: [{ npc: 'duke-luke', max: 1 }],
    },

    'ice-port': {
      details: {
              "棧橋|浮冰": "棧橋的木樁結滿冰殼，浮冰互相擠壓發出沉悶的咯吱聲。海盜帆船的旗幟在風裡凍得硬邦邦。",
            },
      name: '浮冰港・寒冰島',
      desc: '凜冽海風夾帶著碎雪呼嘯而過，木製棧橋邊擠滿了浮冰與海盜帆船。叛軍首領「多利歐將軍」身披寒鐵重甲、手持鏡盾扼守寒冰島要津，企圖截斷通往北方魔域的補給航道。南邊回坦格拉美亞大道，西邊是摩亞達廢墟，北邊越過冰橋便進入惡魔迷宮。',
      exits: { south: 'north-gate', west: 'moata-ruins', north: 'demon-maze' },
      flags: ['outdoor'],
      spawns: [{ npc: 'general-dorio', max: 1 }, { npc: 'ice-pirate', max: 1 }],
    },

    'moata-ruins': {
      name: '摩亞達廢墟・摩亞達之塔',
      desc: '殘破的黑曜石高塔孤獨聳立在焦黑荒原上——這裡曾是火神化身、古代大法師「烏魯・摩亞達」鑽研元素奧義的聖地。塔內殘火至今未熄，邪惡強橫的魔導頭目「多爾菲」手持傳說中的巫術士神器「邪龍杖（Dragon wand）」在此鎮守。南邊回戰慄森林，東邊通往浮冰港。',
      exits: { south: 'shiver-forest', east: 'ice-port' },
      flags: ['outdoor'],
      spawns: [{ npc: 'dolfi', max: 1 }],
      details: {
        '高塔|遺跡': '焦黑石壁上刻著烏魯・摩亞達留下的元素魔紋，隱隱與火焰泉遙相呼應。',
      },
    },

    'demon-maze': {
      details: {
              "火柱|硫磺": "火柱從黑石地板的縫隙竄起，熱浪烤得人皮膚發疼。空氣裡的硫磺味嗆得人直流眼淚，長翼惡魔的影子在火柱間穿梭。",
            },
      name: '惡魔迷宮・火柱通道',
      desc: '踏入五層惡魔迷宮的最深層，灼熱火柱從黑石地板縫隙轟然竄起，硫磺濃煙幾乎令人窒息。一對對張開焦黑肉翼的「長翼惡魔」在火柱間穿梭獵殺闖入者。南邊退回浮冰港，北邊衝出火柱便是米羅西亞火焰泉。',
      exits: { south: 'ice-port', north: 'fire-spring' },
      flags: ['dark'],
      spawns: [{ npc: 'winged-demon', max: 2 }],
    },

    'fire-spring': {
      details: {
              "岩漿泉|石門": "赤金色岩漿泉在黑盆地中央翻湧，灼熱氣浪把夜空映成暗紅。東邊石門陰森深邃，北邊孤風呼嘯，兩條路都通往禁地。",
            },
      name: '米羅西亞・火焰泉',
      desc: '赤金色的岩漿泉水在黑色盆地中央永恆湧動，灼熱氣浪竟將夜空映成暗紅。傳說萬王之王將在火焰之中重生，而這裡亦是通往坦格拉美亞兩大終極禁地的分岔口：東邊石門陰森深邃，通往莫多拉地下城；北邊孤風呼嘯，直指沒有門戶的傳說高塔——無門塔！南邊回惡魔迷宮。',
      exits: { south: 'demon-maze', east: 'modora-dungeon', north: 'gateless-tower' },
      flags: ['outdoor'],
      spawns: [{ npc: 'death-lord', max: 1 }],
    },

    'modora-dungeon': {
      details: {
              "白骨王座|黑炎": "白骨王座由無數枯骨砌成，扶手處卻打磨得光滑。黑炎繞著王座燃燒，沒有溫度，只有一股讓人心悸的寒。",
            },
      name: '莫多拉地下城',
      desc: '坦格拉美亞最險惡的地下死城，枯骨砌成的迴廊迴盪著地獄深處的獰笑。身形魁梧如山、周身燃燒地獄黑炎的「惡魔莫多拉（Modora）」正坐鎮於白骨王座之前，不知有多少滿級隊伍曾在此飲恨滅團。西邊退回火焰泉。',
      exits: { west: 'fire-spring' },
      flags: ['dark'],
      spawns: [{ npc: 'modora', max: 1 }],
    },

    'gateless-tower': {
      name: '無門塔・瘋神神殿',
      desc: '萬王大陸最寂寥也最壯烈的決戰之巔！一座沒有門戶的蒼白高塔刺入血色雲霄，狂風在塔外日夜嗚咽。瘋神塔揚的暗影在穹頂盤旋，經由巴爾卡特以黑暗之名解封的太古魔龍——「黑暗之龍・藍達（Landa）」正展開遮天蔽日的漆黑雙翼，發出震動整個坦格拉美亞的怒吼！南邊退回火焰泉。',
      exits: { south: 'fire-spring' },
      flags: ['outdoor'],
      spawns: [{ npc: 'landa', max: 1 }],
      details: {
        '無門塔|高塔': '高塔石碑刻著《傳說之歌》的末句：「誰能告訴我，那無門塔外的風，為什麼總是寂寥來去……」',
      },
    },

    // ---------- 練功路線（Lv48–93） ----------
    'train-48': {
      details: {
              "溢流渠|鐵柵": "污水夾著爛菜葉和碎陶片流過，石壁上的油垢黑綠發亮。鏽斷的鐵柵只剩半截掛在渠口，水下不時冒起一串氣泡。",
            },
      name: '城郊溢流渠',
      desc: '王城外牆根下的一道寬闊溢流渠，污水夾著爛菜葉與碎陶片緩緩流過，石壁上糊滿黑綠色的油垢。渠口鐵柵早已鏽斷，水面不時冒起一串氣泡，暗處傳來窸窣的啃咬聲。往西北回到坦格拉美亞大道；往東南再深入是滴水苔廊，那裡的對手更強。',
      exits: { northwest: 'north-gate', southeast: 'train-53' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-sludge-rat', max: 1 }],
    },

    'train-53': {
      details: {
              "水珠|青苔": "拱頂水珠一滴滴落在青苔上，回聲在暗廊裡來回撞。苔蘚間偶爾有什麼東西慢慢地蠕動，一碰又縮了回去。",
            },
      name: '滴水苔廊',
      desc: '一段年久失修的磚砌暗廊，拱頂不停滴下冰冷的水珠，每一滴落地都濺起細碎的回聲。牆面與地磚長滿厚厚的青苔，踩上去又軟又滑，苔蘚間偶爾有什麼東西慢慢地蠕動。往西北回到城郊溢流渠；往東南再深入是荒村風車坡，那裡的對手更強。',
      exits: { northwest: 'train-48', southeast: 'train-58' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-moss-ooze', max: 1 }],
    },

    'train-58': {
      details: {
              "風車|麥田": "風車缺了兩片扇葉，轉起來吱呀作響。枯黃的麥田裡掛著破爛衣帽的木樁，遠遠看去像幾個人站在那裡。",
            },
      name: '荒村風車坡',
      desc: '被遺棄的村子只剩斷牆殘瓦，坡頂的木造風車缺了兩片扇葉，在風裡吱呀吱呀地空轉。荒廢的麥田長滿枯黃雜草，田裡幾根木樁上還掛著破爛的衣帽，遠遠看去就像人影。往西北回到滴水苔廊；往東南再深入是灰鴉丘陵，那裡的對手更強。',
      exits: { northwest: 'train-53', southeast: 'train-63' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-straw-golem', max: 1 }],
    },

    'train-63': {
      details: {
              "芒草|軍旗殘片": "灰白芒草被風吹得東倒西歪，草間散落著折斷的槍桿與褪色軍旗。熄滅的營火旁留著啃剩的骨頭，還帶著餘溫。",
            },
      name: '灰鴉丘陵',
      desc: '低矮的丘陵連綿起伏，坡上長滿灰白的芒草，成群烏鴉停在枯樹枝頭啞啞亂叫。草叢間散落著折斷的槍桿與褪色的軍旗殘片，一堆熄滅不久的營火旁，還留著啃剩的骨頭。往西北回到荒村風車坡；往東南再深入是沉泥沼澤，那裡的對手更強。',
      exits: { northwest: 'train-58', southeast: 'train-68' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-deserter-pike', max: 1 }],
    },

    'train-68': {
      details: {
              "爛泥|尾巴": "爛泥踩下去陷到小腿，氣泡破開時散出硫磺臭。水面偶爾掃過一截粗壯的尾巴，快得像是錯覺。",
            },
      name: '沉泥沼澤',
      desc: '大片灰黑色的爛泥一眼望不到盡頭，只有零星幾叢蘆葦與枯樹露出水面。泥裡不斷冒出帶著硫磺臭味的氣泡，每走一步都陷到小腿，偶爾有一截粗壯的尾巴在泥面上一掃而過。往西北回到灰鴉丘陵；往東南再深入是崩塌法師塔，那裡的對手更強。',
      exits: { northwest: 'train-63', southeast: 'train-73' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-bog-lizard', max: 1 }],
    },

    'train-73': {
      details: {
              "石塔|符紋": "半塌的石塔斜插在荒原上，裂縫裡滲出淡紫色微光。碎石堆裡滿是燒焦的書頁與水晶瓶碎片，焦油味刺鼻。",
            },
      name: '崩塌法師塔',
      desc: '一座半邊倒塌的石塔斜插在荒原上，塔身的符紋早已黯淡，只剩幾道裂縫還滲出淡紫色的微光。碎石堆裡散落著燒焦的書頁與摔碎的水晶瓶，空氣裡殘留著刺鼻的焦油味。往西北回到沉泥沼澤；往東南再深入是霧凇松林，那裡的對手更強。',
      exits: { northwest: 'train-68', southeast: 'train-78' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-ashrobe-cultist', max: 1 }],
    },

    'train-78': {
      details: {
              "霧凇|爪印": "黑松枝頭的霧凇像凝住的浪花，風一吹便簌簌落下碎屑。雪地上的爪印大得驚人，穿過樹幹之間，消失在林深處。",
            },
      name: '霧凇松林',
      desc: '高大的黑松枝頭掛滿雪白的霧凇，像一片凝固的浪花，寒氣刺得人鼻腔生疼。林間積雪平整無痕，只有一行行碩大的爪印穿過樹幹之間，遠處不時傳來悠長的嗥叫，在林子裡迴盪。往西北回到崩塌法師塔；往東南再深入是黑曜廢礦坑，那裡的對手更強。',
      exits: { northwest: 'train-73', southeast: 'train-83' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-rime-wolf', max: 1 }],
    },

    'train-83': {
      details: {
              "黑曜石|礦車": "坑壁的黑曜石映著火光，像一片片烏亮的鱗。翻倒的礦車旁散著碎礦與斷鎬，深處隱約傳來敲擊岩壁的聲音。",
            },
      name: '黑曜廢礦坑',
      desc: '廢棄多年的礦道深入山腹，坑壁上嵌著大片烏亮的黑曜石，映出搖晃的火光。斷裂的木撐架東倒西歪，礦車翻倒在鐵軌旁，坑道深處隱約傳來鎬頭敲擊岩壁的聲音。往西北回到霧凇松林；往東南再深入是焦灰熔岩原，那裡的對手更強。',
      exits: { northwest: 'train-78', southeast: 'train-88' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-mine-wraith', max: 1 }],
    },

    'train-88': {
      details: {
              "熔岩|火山灰": "焦黑岩板間流淌著暗紅熔岩，熱浪把空氣扭成水波。火山灰像雪一樣落下，落在手背上還帶著燙意。",
            },
      name: '焦灰熔岩原',
      desc: '大地裂成一塊塊焦黑的岩板，縫隙裡流淌著暗紅的熔岩，熱浪把空氣扭曲得像水波。天空被厚厚的灰燼遮住，太陽只是一團昏黃的光暈，滾燙的火山灰像雪一樣不停落下。往西北回到黑曜廢礦坑；往東南再深入是虛空裂谷，那裡的對手更強。',
      exits: { northwest: 'train-83', southeast: 'train-93' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-ash-wyvern', max: 1 }],
    },

    'train-93': {
      details: {
              "暗紫色霧氣|星光": "裂谷深不見底，斷面光滑如鏡。暗紫色霧氣緩緩翻湧，裡頭偶爾映出不屬於這個世界的星光。",
            },
      name: '虛空裂谷',
      desc: '一道深不見底的裂谷橫亙在荒原盡頭，谷壁岩石像被巨力撕開，斷面光滑如鏡。谷底沒有風也沒有聲音，只有一片緩緩翻湧的暗紫色霧氣，偶爾映出不屬於這個世界的星光。往西北回到焦灰熔岩原；這裡已經是這條路的盡頭。',
      exits: { northwest: 'train-88' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-void-stalker', max: 1 }],
    },

    // ── 精靈月光城：紅石城北面的月華門，通往精靈、矮人與聖光騎士的盟約之地 ──
    'moonlit-gate': {
      name: '精靈月光城・月華門',
      desc: '銀白色的月華門由整株千年月桂雕成，藤蔓間垂著會隨風低鳴的銀鈴。門後是一條鋪滿碎月光石的小徑，兩側古樹的枝葉在頭頂交合成穹頂，將紅石城的喧囂隔在門外。月華衛士持著月牙長弓守在門側；南邊回到紅石城凱亞神殿，北邊通往月泉廣場。',
      exits: { south: 'redstone-gate', north: 'moonlit-court' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'moon-guard', max: 1 }],
      details: {
        '月桂|銀鈴|月華門': '月桂樹幹上刻著歷代精靈王的名字，最下面一行還留著新刻的痕跡；風吹過時銀鈴會發出像嘆息一樣的清響。',
        '月光石|小徑|古樹': '碎石小徑在夜色裡泛著淡淡的銀藍光，踩上去竟不覺涼；古樹枝葉間偶爾閃過幾隻提著燈籠的小精靈。',
      },
    },

    'moonlit-court': {
      name: '精靈月光城・月泉廣場',
      desc: '月泉廣場中央是一口終年不凍的銀色泉水，水面倒映著一輪永不西沉的明月。精靈們在泉邊低聲吟唱古老的月歌，花瓣與螢火隨著歌聲盤旋。北邊是精靈女王的月華宮，西邊通往銀葉庭，東邊的林道可往矮人鐵爐堡與聖光騎士堡。南邊回月華門。',
      exits: { south: 'moonlit-gate', north: 'moonlit-palace', west: 'silverleaf-garden', east: 'elf-road' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'moon-herald', max: 1 }],
      details: {
        '月泉|泉水|明月': '泉水清澈得能看見底部的銀色符文，據說那是初代精靈王以自己的名字寫下的守月誓約。',
        '月歌|花瓣|螢火': '精靈們哼唱的旋律很輕，像是怕驚動水面上的月亮；每當歌聲停下，螢火便會落在聽眾肩頭。',
      },
    },

    'moonlit-palace': {
      name: '精靈月光城・月華宮',
      desc: '月華宮由活著的銀葉樹交織而成，穹頂敞開處正好框住滿月，銀色月光像瀑布一樣灑在白玉王階上。精靈女王坐在月桂王座前，手中權杖的月石與窗外月色相互呼應；她身旁的精靈長老們正低聲商議著龍之谷的異動。南邊回到月泉廣場。',
      exits: { south: 'moonlit-court' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'elf-queen', max: 1 }],
      details: {
        '月桂王座|白玉王階|權杖': '王座扶手上纏著新發的銀葉，權杖頂端的月石裡封著一小片夜空，能看到星辰緩緩流轉。',
        '長老|月圖|龍之谷': '長老們圍著的月圖上，龍之谷的位置被一圈暗紅色的光暈標了出來，旁邊用古精靈語寫著「龍焰將醒」。',
      },
    },

    'silverleaf-garden': {
      name: '精靈月光城・銀葉庭',
      desc: '銀葉庭是一座被月光照透的藥草花園，層層疊疊的銀葉草與夜曇花沿著石徑生長，空氣裡滿是清苦又甘甜的花香。藥師在庭心的石桌旁調配草藥，搗藥聲和遠處的月歌此起彼落。東邊回到月泉廣場；這裡是精靈族最安靜的角落。',
      exits: { east: 'moonlit-court' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'moon-healer', max: 1 }],
      details: {
        '銀葉草|夜曇花|草藥': '夜曇花只在月光下開，花瓣邊緣泛著淡淡的銀光；藥師說花蜜能安神，但根莖有微毒，不能亂嚼。',
        '石桌|藥臼|藥師': '石桌上的藥臼已經磨得發亮，旁邊整齊排著標了精靈文的小藥瓶。',
      },
    },

    'elf-road': {
      name: '精靈月光城・溪畔林道',
      desc: '一條沿著銀溪蜿蜒的林道，溪水拍著長滿青苔的石頭，水面上浮著零星的月光花瓣。往西可回精靈月光城，往東穿過林間石橋便是矮人鐵爐堡的爐門；北邊的坡道通往聖光騎士堡的朝聖道。巡林客在林間警戒，遠處已能聞到爐火與鐵鏽的味道。',
      exits: { west: 'moonlit-court', east: 'dwarf-gate', north: 'holy-road' },
      flags: ['outdoor'],
      spawns: [{ npc: 'elf-scout', max: 1 }],
      details: {
        '銀溪|石橋|月光花瓣': '溪水清得能看見游魚；幾片月光花瓣卡在石橋的縫隙裡，還帶著淡淡的銀光。',
        '林間|爐火|鐵鏽': '東邊的樹梢上飄著一層極淡的煙，混著鐵鏽味；北邊高處則隱約傳來教堂的鐘聲。',
      },
    },

    // ── 矮人鐵爐堡：爐門、鍛造王座與地心熔爐 ──
    'dwarf-gate': {
      name: '矮人鐵爐堡・爐門',
      desc: '嵌入山壁的青銅大門足有三人高，門面上鑄著矮人諸王舉錘的浮雕，門縫裡透出橘紅色的爐火與叮叮噹噹的錘聲。門前石橋橫跨岩漿溝，熱氣撲面而來；矮人守衛拄著戰鎚守在兩側。西邊回精靈林道，東邊是地心熔爐，北邊的鐵階通往鍛造王座。',
      exits: { west: 'elf-road', east: 'dwarf-forge', north: 'dwarf-king-hall' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'dwarf-guard', max: 1 }],
      details: {
        '青銅大門|浮雕|戰鎚': '門上的浮雕記著七位矮人王，每位王腳下都刻著一座不同的山；最末尾那位王的戰鎚上還留著一道未補的裂痕。',
        '岩漿溝|石橋|爐火': '橋下的岩漿流得很慢，表面的黑殼間歇裂開，透出刺目的金紅色；熱浪把石橋欄杆烤得發燙。',
      },
    },

    'dwarf-king-hall': {
      name: '矮人鐵爐堡・鍛造王座',
      desc: '鍛造王座設在熔爐大廳最深處，牆上掛滿歷代矮人王打造的傳奇兵刃，有的早已缺口，有的仍泛著寒光。鍛造王坐在鐵砧形王座上，一手掂著新出爐的戰鎚，一邊聆聽來自精靈月光城的求援。南邊鐵階回爐門；這裡也是矮人補給與軍備的所在。',
      exits: { south: 'dwarf-gate' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'dwarf-king', max: 1 }],
      details: {
        '兵器|牆|戰鎚': '牆上最顯眼的一柄戰鎚銘著「山心」，鎚頭滿是細小的刻痕，據說每一道都代表一場守城戰。',
        '鐵砧王座|爐火|鍛造王': '王座的鐵砧面上還有餘溫，旁邊的淬火桶冒著白煙；鍛造王說好鋼要經得起冷熱反覆。',
      },
    },

    'dwarf-forge': {
      name: '矮人鐵爐堡・地心熔爐',
      desc: '地心熔爐是整座鐵爐堡的心臟，巨大的風箱由齒輪與鐵鍊帶動，將地底的地火吹成一道白熾的焰流。矮人鍛造師在鐵砧前揮錘，火星像雨一樣灑落；一旁的武器架上擺滿剛出爐的兵甲與藥品。西邊回爐門。',
      exits: { west: 'dwarf-gate' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'dwarf-smith', max: 1 }],
      details: {
        '風箱|齒輪|地火': '風箱每一次推拉都伴著低沉的轟鳴，齒輪咬合處滴著潤滑用的獸油。',
        '鐵砧|火星|武器架': '鐵砧上的劍坯還泛著樱桃紅，鍛造師一錘落下，火星濺到水槽裡嗤地冒起白煙。',
      },
    },

    // ── 聖光騎士堡：朝聖道、白牆門與大聖堂 ──
    'holy-road': {
      name: '聖光騎士堡・朝聖道',
      desc: '朝聖道沿著山脊盤旋而上，兩旁立著七座風化的聖徒石像，每一座都被旅人摸得發亮。前方山頂的聖光騎士堡在雲霧裡露出一排白色尖塔，遠處傳來低沉的聖歌與鐘聲。南邊下坡回精靈林道，東邊白牆門是入堡正門。',
      exits: { south: 'elf-road', east: 'holy-gate' },
      flags: ['outdoor'],
      spawns: [{ npc: 'holy-pilgrim', max: 1 }],
      details: {
        '石像|聖徒|朝聖道': '七座石像的神情各異，有微笑的、有落淚的；據說那是七位在黑暗年代守住山門的騎士。',
        '尖塔|聖歌|鐘聲': '雲霧散開時能看見尖塔上的彩繪玻璃，日光穿過玻璃，在山道上投下細碎的七彩光斑。',
      },
    },

    'holy-gate': {
      name: '聖光騎士堡・白牆門',
      desc: '白牆門由整塊雪白巨石砌成，門楣上刻著「以光為誓，以盾為牆」八個古字，牆上掛著歷代騎士團長的盾徽。聖光守衛身披銀白鎧甲、手握長戟，在門前迎著山風一動不動。西邊是朝聖道，東邊通往大聖堂，北邊的沼澤棧道則沒入濃霧。',
      exits: { west: 'holy-road', east: 'holy-cathedral', north: 'necro-marsh' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'holy-guard', max: 1 }],
      details: {
        '門楣|古字|盾徽': '八個古字被歲月磨得有些淺，卻仍能看出刻工極深；盾徽上的銀色鳶尾紋在日光下微微反光。',
        '長戟|銀白鎧甲|聖光守衛': '守衛的鎧甲擦得能照出人影，長戟尖上凝著清晨的露水。',
      },
    },

    'holy-cathedral': {
      name: '聖光騎士堡・大聖堂',
      desc: '大聖堂的穹頂高得幾乎看不見盡頭，飛扶壁與彩繪窗把日光切成一道道神聖的光柱，落在白玉祭壇與古老的聖典上。聖殿大主教站在祭壇前，手中握着鑲有月長石的權杖，正為遠征龍之谷的勇士祝禱。西邊回白牆門；風從高窗灌入，燭火整齊地朝東搖曳。',
      exits: { west: 'holy-gate' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'high-bishop', max: 1 }],
      details: {
        '彩繪窗|光柱|聖典': '彩繪窗上畫的是初代聖騎士與巨龍立約的場景；聖典翻開的那一頁，正好記載著龍之谷的古老盟約。',
        '白玉祭壇|權杖|月長石': '祭壇上的月長石散發著清冷的藍白光，與遠方月光城的月石遙相呼應。',
      },
    },

    // ── 幽暗沼澤與龍之谷 ──
    'necro-marsh': {
      name: '幽暗沼澤・腐泥棧道',
      desc: '穿過白牆門北面的濃霧，木棧道在腐泥與枯葦間蜿蜒，濁綠的水面偶爾浮起一串氣泡，散開時帶出陳年骨骸的氣味。遠處一座漆黑的尖塔刺破霧幕，塔身上纏著恍惚的鬼火。南邊回聖光騎士堡，東邊木板路通往死靈塔。',
      exits: { south: 'holy-gate', east: 'necro-tower' },
      flags: ['outdoor', 'dark'],
      spawns: [{ npc: 'marsh-soul', max: 1 }],
      details: {
        '棧道|腐泥|氣泡': '木板踩上去會發出沉悶的吱呀聲；濁水裡的氣泡破開後，水面浮起一圈淡淡的磷光。',
        '尖塔|鬼火|濃霧': '霧裡的尖塔時隱時現，鬼火繞著塔尖緩緩轉圈，像在守著什麼不肯離開。',
      },
    },

    'necro-tower': {
      name: '幽暗沼澤・死靈塔',
      desc: '死靈塔的內部比外觀更加陰冷，階梯由黑曜石砌成，牆縫裡滲著藍綠色的鬼火。高處的觀星臺上擺著一具以骨骸拼成的星盤，死靈大法師正俯身研究著星盤上紊亂的軌跡。西邊木棧道回沼澤，北邊的暗門通向龍之谷的龍骨關。',
      exits: { west: 'necro-marsh', north: 'dragon-gate' },
      flags: ['dark'],
      spawns: [{ npc: 'necro-archmage', max: 1 }],
      details: {
        '黑曜石|鬼火|星盤': '骨骸星盤上的星辰正在緩緩移位，其中代表龍之谷的那顆星散發著不祥的暗紅色。',
        '觀星臺|死靈大法師|軌跡': '法師的指尖懸在星盤上方，隨著軌跡移動，塔內的鬼火便跟著搖曳。',
      },
    },

    'dragon-gate': {
      name: '龍之谷・龍骨關',
      desc: '死靈塔北面的暗門通向一道天然石關，巨大的龍骨橫亙在峽谷入口，泛黃的骨節間纏著風化的盟約布條。峽谷裡吹出的風帶著硫磺與焦土的氣味，遠處的山壁上满是爪痕與燒灼的舊印。南邊回死靈塔，北邊便是龍焰谷地。',
      exits: { south: 'necro-tower', north: 'dragon-valley' },
      flags: ['outdoor'],
      spawns: [{ npc: 'dragon-scout', max: 1 }],
      details: {
        '龍骨|峽谷|盟約布條': '骨架上還留著早已褪色的三族徽記——月桂、鐵鎚與聖光，布條上的誓詞只剩下「共守」二字仍可辨認。',
        '爪痕|焦土|硫磺': '山壁上的爪痕深達數尺，焦黑的岩面在日光下泛著暗紅；越往北，硫磺味越濃。',
      },
    },

    'dragon-valley': {
      name: '龍之谷・龍焰谷地',
      desc: '龍焰谷地是一片被赤紅岩壁環抱的盆地，地面裂開一道道滲著熔岩的縫隙，熱風捲著火星盤旋。紅龍領主與冰龍領主分別盤踞在谷地兩側的岩臺上，一赤一白兩股龍威在谷心相撞，连空氣都發出低沉的震顫。南邊回龍骨關；這裡是坦格拉美亞最危險的禁地之一。',
      exits: { south: 'dragon-gate' },
      flags: ['outdoor'],
      spawns: [{ npc: 'red-dragon-lord', max: 1 }, { npc: 'ice-dragon-lord', max: 1 }],
      details: {
        '紅龍|冰龍|岩臺': '東側岩臺被龍焰燒得通紅，西側岩臺卻覆著一層不化的白霜；兩位領主遙遙對峙，誰也沒有先出手。',
        '熔岩|裂縫|熱風': '裂縫裡的熔岩像被甚麼力量牽引，隨著兩頭巨龍的呼吸一明一暗。',
      },
    },

    // ── 四公會二轉試煉場：從冒險者之家北面拱門進入 ──
    'trial-ground': {
      name: '公會試煉場',
      desc: '冒險者之家北面的拱門後藏著一座環形石砌試煉場，四角立著戰士、法師、牧師與盜賊公會的旗幟，中央沙地上刻著四道不同的試煉符文。四具由公會長年灌注鬥氣與魔力煉成的試煉傀儡分立四方，等待通過二轉考驗的挑戰者。南邊拱門回到冒險者之家。',
      exits: { south: 'adv-house' },
      flags: ['city'],
      spawns: [{ npc: 'trial-warrior', max: 1 }, { npc: 'trial-arcane', max: 1 }, { npc: 'trial-priest', max: 1 }, { npc: 'trial-thief', max: 1 }],
      details: {
        '旗幟|符文|沙地': '四面旗幟的邊緣都磨得發白；沙地上的四道符文分別對應勇氣、智慧、慈悲與機敏。',
        '傀儡|鬥氣|魔力': '四具傀儡的關節處嵌著公會徽記，靜立時像四尊石像，只有眼中的符文光一明一滅。',
      },
    },
  },

  npcs: {
    'guide-peir': {
      name: '新手指導員佩兒',
      title: '史坎布雷冒險者之家',
      ids: ['peir', 'guide', '佩兒', '指導員', '新手指導員'],
      desc: '身穿清爽綠白旅袍的溫柔少女，胸前別著月神銀徽。從創世至今，她一直守在史坎布雷的冒險者之家，替每位踏上坦格拉美亞的新手遞上地圖與祝福。',
      gender: 'female',
      level: 80,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '歡迎來到史坎布雷！出發前別忘了去蓋茲那裡備齊兵甲與藥水喔。',
          '去東邊紅石城的凱亞神殿見見賽佛西絲公主吧，她正尋找預言中的英雄。',
        ],
      },
      ask: {
        '萬王|冒險|史坎布雷': '史坎布雷是大陸的自由之都。西邊戰慄森林、東邊紅石城、北邊浮冰港與無門塔皆有強敵，建議先找賽佛西絲公主打聽「萬王」預言。',
        '餅乾超人|Ruby': '那是締造坦格拉美亞大陸的創世先賢，他們留下的冒險精神至今仍在史坎布雷流傳。',
      },
    },

    'guts': {
      name: '蓋茲',
      title: '超魔劍王・狂戰士',
      ids: ['guts', 'blacksmith', '蓋茲', '超魔劍王', '狂戰士', '鐵匠'],
      desc: '一名肩扛巨型重劍、披著黑鐵戰披的雄偉戰士，正是名震坦格拉美亞的「超魔劍王」蓋茲。他平日在冒險者之家替戰士與法師們鍛造武器、提供補給，渾身散發著歷經百戰的狂戰士氣魄。',
      gender: 'male',
      level: 95,
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['kok-greatsword', 'kok-plate', 'kok-ring', 'common/salve', 'common/neili-pill', 'common/jing-pill'] },
      chat: {
        chance: 0.02,
        lines: [
          '*重重放下巨劍，火星在鐵砧上炸開一圈。',
          '怕流血的人，沒資格走進無門塔！',
        ],
      },
      master: {
        family: 'warrior', rank: 1,
        teaches: { force: 95, sword: 95, staff: 95, parry: 90, dodge: 80, blade: 80, 'battle-aura': 95 },
      },
      ask: {
        '拜師|入門|加入': '戰士公會不問血統，只問你肯不肯把力氣練進骨子裡。想學戰士鬥氣與長兵、刀劍的基本功，向我拜師（bai）就對了；入門後先去木樁前把架勢站穩。',
        '裝備|武器|狂戰士': '我這裡有坦格拉美亞重劍、紅石騎士鎧與魔力之戒。對付老法師、莫多拉與藍達，裝備和藥水一樣都不能少。',
        '無門塔|藍達': '無門塔外的風從沒停過。想斬殺黑暗之龍藍達，先去紅石城找賽佛西絲公主問清楚法典與魔龍封印吧。',
      },
    },

    'uli': {
      name: '烏里',
      title: '綠色矮人酒吧',
      ids: ['uli', '烏里', '酒吧情報客'],
      desc: '一名留著濃密絡腮鬍、眼神精明機靈的旅人，長年佔據綠色矮人酒吧最靠門的木桌。從史坎布雷下水道到大裂縫、從法典迷宮到摩亞達廢墟，沒有他不知道的門路。',
      gender: 'male',
      level: 55,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*晃著手中的矮人黑麥酒，壓低嗓門道：「下水道大裂縫裡的達魯巴魯最近越來越不安分了。」',
          '聽說法師公會閣樓的老法師又把三個想搶破舊長袍的法師電飛出來了。',
        ],
      },
      ask: {
        '下水道|法典|線索': '你想查清瘋神神殿與黑暗之龍藍達的異動？聽我一句勸：先鑽進冒險者之家地底的下水道大裂縫，把騷擾王城的「獸人王・達魯巴魯」解決掉，再去紅石城凱亞圖書館的法典地下迷宮，把《賽佛西絲法典》親手交回賽佛西絲公主手上！',
        '老法師|破舊的長袍': '魔法塔閣樓的老法師（Old mage）免疫定身，還會驅散法術！不過打倒他有機會拿到全服夢寐以求的「破舊的長袍（Worn-out robe）」。',
        '邪龍杖|多爾菲': '摩亞達廢墟的「多爾菲」藏著巫術士終極神器「邪龍杖」，本事夠大就去奪回來吧。',
      },
    },

    'selphysis': {
      name: '賽佛西絲公主',
      title: '紅石帝國・凱亞神人',
      ids: ['selphysis', 'princess', '賽佛西絲', '賽佛西絲公主', '公主'],
      desc: '身披純白金邊神殿戰袍的絕美少女，額前綻放著大地之神凱亞的神聖印記。她是紅石帝國公主、大地之神凱亞的神人「賽佛西絲」，肩負守護坦格拉美亞與尋覓預言中「萬王之王」的重任。',
      gender: 'female',
      level: 100,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*望向北方翻湧的黑雲，雙手合十為坦格拉美亞祈禱。',
          '無論黑暗有多深沉，紅石的旗幟與凱亞的榮光絕不倒下。',
        ],
      },
      ask: {
        '預言|萬王之王': '古籍記載：在所有生物陷入絕望之際，將有一位英雄藉由火焰重生，世人稱他為「萬王之王」。黑暗之龍藍達已於無門塔甦醒，我需要真正的英雄助我一臂之力。',
        '無門塔|藍達|瘋神': '瘋神塔揚的信徒解封了魔界之龍藍達。唯有集齊法典智慧、擊潰老法師試煉、斬殺魯克大公與惡魔莫多拉，方能登上無門塔與藍達決一死戰。',
      },
    },

    'orc': {
      name: '下水道半獸人',
      ids: ['orc', '半獸人', '下水道半獸人'],
      desc: '皮膚呈暗綠、獠牙外露的強壯半獸人，拎著缺口鐵斧在下水道積水中咆哮。',
      gender: 'male',
      level: 50,
      skills: { unarmed: 50, parry: 45, dodge: 40, 'wild-fist': 50 },
      enable: { unarmed: 'wild-fist' },
      gold: [60, 140],
      drops: [{ item: 'common/salve', chance: 0.25 }],
      flags: ['aggressive'],
    },

    'bandit-knight': {
      name: '暗影騎士',
      ids: ['bandit knight', 'knight', '暗影騎士', '騎士'],
      desc: '背叛王國誓言的墮落騎士，身披沾滿血垢的黑鐵鎖甲，在坦格拉美亞大道劫掠商隊。',
      gender: 'male',
      level: 56,
      skills: { sword: 56, parry: 54, dodge: 48, force: 50, 'starlight-sword': 56 },
      enable: { sword: 'starlight-sword', parry: 'starlight-sword' },
      weapon: 'kok-greatsword',
      gold: [90, 200],
      drops: [{ item: 'common/neili-pill', chance: 0.2 }],
      flags: ['aggressive'],
    },

    'orc-king': {
      name: '獸人王・達魯巴魯',
      title: '下水道大裂縫霸主',
      ids: ['darubaru', 'orc king', '達魯巴魯', '獸人王'],
      desc: '比尋常半獸人高大一倍的巨漢，披著殘破王袍，雙手各持一柄血跡斑斑的重斧，雄踞史坎布雷下水道大裂縫，是無數冒險者必經的成名之戰。',
      gender: 'male',
      level: 60,
      skills: { unarmed: 62, parry: 58, dodge: 50, force: 60, 'wild-fist': 62 },
      enable: { unarmed: 'wild-fist' },
      gold: [200, 450],
      drops: [{ item: 'kok-greatsword', chance: 0.25 }, { item: 'common/jindan-pill', chance: 0.15 }],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '獸王裂地斧', kind: 'damage', mult: 2.1, chance: 0.15, msg: '$N狂吼一聲，雙斧如旋風交錯劈下，震得下水道石磚龜裂，重創$n！' },
      ],
    },

    'sewer-lich': {
      name: '下水道巫妖',
      title: '死靈法師',
      ids: ['lich', 'sewer lich', '巫妖', '下水道巫妖'],
      desc: '枯槁骷髏身軀披著殘破黑袍，眼眶燃燒著幽綠死靈鬼火，雙手凝聚著令人窒息的冰霜與劇毒魔力。',
      gender: 'none',
      level: 64,
      skills: { spells: 66, dodge: 55, parry: 50, force: 62, 'star-thunder': 66, 'void-step': 55 },
      enable: { spells: 'star-thunder', parry: 'star-thunder', dodge: 'void-step' },
      gold: [220, 480],
      drops: [{ item: 'common/jing-pill', chance: 0.4 }],
      flags: ['aggressive'],
      abilities: [
        { name: '死靈凋零術', kind: 'aoe', mult: 1.4, chance: 0.14, msg: '$N舉起白骨法杖，墨綠色的死靈毒霧瞬間席捲整個墓室！' },
      ],
    },

    'maze-golem': {
      name: '法典石像守衛',
      ids: ['maze golem', 'golem', '石像守衛', '守衛'],
      desc: '凱亞圖書館法典迷宮的魔法構裝體，全身刻滿紅石防禦符紋，凡未經允許闖入法典密室者一律驅逐。',
      gender: 'none',
      level: 62,
      skills: { unarmed: 62, parry: 62, dodge: 45, force: 60, 'machine-strike': 62 },
      enable: { unarmed: 'machine-strike' },
      gold: [120, 260],
      drops: [{ item: 'selphysis-codex', chance: 0.5 }],
      flags: ['machine', 'aggressive'],
    },

    'old-mage': {
      name: '老法師',
      title: '史坎布雷魔法塔鎮館強者',
      ids: ['old mage', 'mage', '老法師', '法師'],
      desc: '名震萬王之王歷史的傳奇強敵「Old mage」！他看似白髮蒼蒼、身披一件毫不起眼的破舊灰袍，卻免疫一切定身術，精通毀天滅地的高階元素法術與驅散（dispel），無數高階玩家曾為他身上的神裝「破舊的長袍」前仆後繼。',
      gender: 'male',
      level: 72,
      skills: {
        spells: 76, force: 74, dodge: 66, parry: 68,
        'mage-force': 74, 'star-thunder': 76, 'void-step': 66,
      },
      enable: { force: 'mage-force', spells: 'star-thunder', parry: 'star-thunder', dodge: 'void-step' },
      weapon: 'common/wand',
      gold: [400, 900],
      drops: [{ item: 'worn-out-robe', chance: 0.45 }, { item: 'common/jindan-pill', chance: 0.3 }],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '大驅散・連鎖閃電', kind: 'damage', mult: 2.3, chance: 0.16, msg: '$N冷哼一聲施展驅散（dispel）破去護盾，隨即萬道藍白閃電轟然劈落$n頭頂！' },
        { name: '流星火雨', kind: 'aoe', mult: 1.5, chance: 0.13, msg: '$N高舉法杖詠唱遠古火咒，整座魔法塔閣樓頓時降下焚天火雨！' },
      ],
    },

    'ice-pirate': {
      name: '寒冰島海盜頭子',
      ids: ['ice pirate', 'pirate', '海盜頭子', '海盜'],
      desc: '常年盤踞浮冰港海域的悍匪，腰掛彎刀、身披白熊毛皮，專搶過往商船。',
      gender: 'male',
      level: 66,
      skills: { sword: 66, parry: 62, dodge: 60, 'starlight-sword': 66 },
      enable: { sword: 'starlight-sword', parry: 'starlight-sword' },
      weapon: 'kok-greatsword',
      gold: [150, 320],
      flags: ['aggressive'],
    },

    'general-dorio': {
      name: '多利歐將軍',
      title: '寒冰島叛將',
      ids: ['dorio', 'general dorio', '多利歐', '多利歐將軍', '將軍'],
      desc: '身披湛藍寒鐵重甲、左手持「鏡盾」、指戴「藍天之戒」的強悍軍閥，以無堅不摧的防禦與霸道劍勢雄霸寒冰島。',
      gender: 'male',
      level: 74,
      skills: {
        sword: 74, parry: 76, dodge: 62, force: 72,
        'knight-force': 72, 'starlight-sword': 74, 'knight-step': 62,
      },
      enable: { force: 'knight-force', sword: 'starlight-sword', parry: 'starlight-sword', dodge: 'knight-step' },
      weapon: 'kok-greatsword',
      gold: [380, 850],
      drops: [{ item: 'sky-ring', chance: 0.45 }, { item: 'kok-plate', chance: 0.3 }],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '鏡盾反震斬', kind: 'damage', mult: 2.2, chance: 0.15, msg: '$N舉起鏡盾反震衝擊，寒鐵長劍緊接如怒潮斬落$n胸口！' },
      ],
    },

    'duke-luke': {
      name: '魯克大公',
      title: '戰慄森林暗紅領主',
      ids: ['duke luke', 'luke', '魯克大公', '魯克', '大公'],
      desc: '身著黑紅天鵝絨貴族披風的強大暗魔貴族，盤踞戰慄森林的德魯伊祭壇，手中握著散發不祥紅光的「惡魔之心」，渾身充斥嗜血魔力。',
      gender: 'male',
      level: 76,
      skills: {
        sword: 76, spells: 74, parry: 72, dodge: 70, force: 76,
        'knight-force': 76, 'starlight-sword': 76, 'void-step': 70,
      },
      enable: { force: 'knight-force', sword: 'starlight-sword', parry: 'starlight-sword', dodge: 'void-step' },
      weapon: 'kok-greatsword',
      gold: [420, 950],
      drops: [{ item: 'demon-heart', chance: 0.5 }, { item: 'common/jindan-pill', chance: 0.35 }],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '血月吸血劍', kind: 'damage', mult: 2.3, chance: 0.16, msg: '$N化作一道暗紅殘影掠過，$n只覺氣血翻湧，一道猩紅劍氣直貫要害！' },
        { name: '戰慄血霧', kind: 'aoe', mult: 1.5, chance: 0.13, msg: '$N高舉惡魔之心，整座德魯伊祭壇瞬間被窒息的猩紅血霧吞沒！' },
      ],
    },

    'dolfi': {
      name: '多爾菲',
      title: '摩亞達之塔守主',
      ids: ['dolfi', '多爾菲'],
      desc: '佔據古代大法師烏魯・摩亞達遺塔的邪惡大魔導，手中緊握著全坦格拉美亞巫術士夢寐以求的終極神器——「邪龍杖（Dragon wand）」。',
      gender: 'male',
      level: 80,
      skills: {
        spells: 82, force: 80, dodge: 72, parry: 72,
        'mage-force': 80, 'star-thunder': 82, 'void-step': 72,
      },
      enable: { force: 'mage-force', spells: 'star-thunder', parry: 'star-thunder', dodge: 'void-step' },
      weapon: 'dragon-wand',
      gold: [500, 1100],
      drops: [{ item: 'dragon-wand', chance: 0.4 }, { item: 'common/yuanying-fruit', chance: 0.2 }],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '邪龍炎爆', kind: 'damage', mult: 2.5, chance: 0.16, msg: '$N揮動邪龍杖，一頭純黑火龍咆哮撲出，將$n吞噬在焚骨烈焰之中！' },
      ],
    },

    'winged-demon': {
      name: '長翼惡魔',
      ids: ['winged demon', 'demon', '長翼惡魔', '惡魔'],
      desc: '惡魔迷宮五樓最凶殘的巡邏惡魔，背後伸展兩對焦黑骨翼，利爪燃燒著冥界硫磺火。',
      gender: 'none',
      level: 78,
      skills: { unarmed: 78, dodge: 74, parry: 70, force: 74, 'beast-claw': 78 },
      enable: { unarmed: 'beast-claw' },
      gold: [260, 560],
      flags: ['aggressive'],
    },

    'death-lord': {
      name: '死者之王',
      ids: ['death lord', '死者之王', '死王'],
      desc: '身披焦黑王冠與殘破骨甲的不死霸主，遊蕩於米羅西亞火焰泉周邊，揮手便能召來萬千亡魂。',
      gender: 'male',
      level: 82,
      skills: { sword: 82, parry: 80, dodge: 72, force: 80, 'starlight-sword': 82 },
      enable: { sword: 'starlight-sword', parry: 'starlight-sword' },
      weapon: 'kok-greatsword',
      gold: [350, 750],
      flags: ['aggressive'],
    },

    'modora': {
      name: '惡魔莫多拉',
      title: '莫多拉地下城魔王',
      ids: ['modora', 'demon modora', '莫多拉', '惡魔莫多拉'],
      desc: '坦格拉美亞最令人聞風喪膽的地下城魔王「Modora」！漆黑魔角直指穹頂，全身纏繞滾燙煉獄魔火，昔日無數頂級冒險團必須齊聚戰牧法三職方能與之一戰。',
      gender: 'male',
      level: 86,
      skills: {
        unarmed: 88, spells: 84, parry: 84, dodge: 74, force: 86,
        'mage-force': 86, 'beast-claw': 88, 'void-step': 74,
      },
      enable: { force: 'mage-force', unarmed: 'beast-claw', parry: 'beast-claw', dodge: 'void-step' },
      gold: [800, 1800],
      drops: [{ item: 'dragon-ring', chance: 0.45 }, { item: 'common/yuanying-fruit', chance: 0.35 }],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '地獄審判炎', kind: 'damage', mult: 2.6, chance: 0.16, charge: true,
          warn: '$N仰天長嘯，雙角之間凝成一顆漆黑灼熱的地獄魔球，整座地下城轟隆震顫……',
          msg: '$N將地獄魔球狠狠砸落，毀滅黑炎瞬間吞沒$n！' },
        { name: '魔獄震波', kind: 'aoe', mult: 1.6, chance: 0.13, msg: '$N巨蹄重踏白骨大地，暗紅衝擊波夾帶地獄火海橫掃全場！' },
      ],
    },

    'landa': {
      name: '黑暗之龍・藍達',
      title: '無門塔終極魔龍',
      ids: ['landa', 'dark dragon', 'dragon', '藍達', '黑暗之龍', '魔龍'],
      desc: '被黑暗祭司巴爾卡特以禁忌之名解封的太古魔界之龍「藍達（Landa）」！盤踞於瘋神神殿與無門塔之巔，雙翼遮蔽星辰，每一聲龍吟都帶著毀滅坦格拉美亞七國的無上威壓——唯有真正的「萬王之王」方能將其斬於劍下！',
      gender: 'male',
      level: 95,
      skills: {
        unarmed: 96, spells: 94, parry: 92, dodge: 82, force: 96,
        'mage-force': 96, 'beast-claw': 96, 'void-step': 82,
      },
      enable: { force: 'mage-force', unarmed: 'beast-claw', parry: 'beast-claw', dodge: 'void-step' },
      gold: [2000, 4500],
      drops: [
        { item: 'dragon-ring', chance: 0.6 },
        { item: 'common/yuanying-fruit', chance: 0.6 },
        { item: 'common/comet-core', chance: 0.15 },
      ],
      flags: ['boss', 'aggressive', 'spar'],
      abilities: [
        { name: '滅世黑龍息', kind: 'damage', mult: 3.0, chance: 0.16, charge: true,
          warn: '$N展開遮天蔽日的漆黑雙翼，龍口深處匯聚起吞噬天地的暗紫龍焰，無門塔外的狂風驟然靜止……',
          msg: '$N噴吐出毀滅萬物的太古黑龍息，烈焰與暗雷瞬間吞噬$n！' },
        { name: '瘋神闇雲', kind: 'aoe', mult: 1.7, chance: 0.14, msg: '$N振翅捲起瘋神塔揚的暗黑風暴，億萬道黑鱗如利刃暴雨般席捲整座塔頂！' },
        { name: '龍族逆鱗・絕望咆哮', kind: 'enrage', mult: 1.5, below: 0.3, once: true, chance: 1,
          msg: '$N發出震裂蒼穹的太古龍嘯，逆鱗綻放血紅魔光：「凡人，承受魔界之龍藍達的終極怒火吧！」' },
      ],
      attackMsgs: [
        '$N巨爪撕裂長空，裹挾暗黑雷火狠抓$n的$l！',
        '$N漆黑龍尾如山嶽橫掃，砸向$n的$l！',
        '$N龍口吐出一道暗紫魔焰，直焚$n的$l！',
      ],
    },

    // ---------- 練功路線（Lv48–93）人物 ----------
    'tr-sludge-rat': {
      id: 'tr-sludge-rat',
      name: '污渠巨鼠',
      ids: ['sludge rat', 'rat', '污渠巨鼠', '巨鼠', '老鼠'],
      desc: '一隻比獵犬還大的灰褐巨鼠，皮毛濕漉漉地黏成一綹一綹，尾巴光禿而粗長。牠在污水裡泡久了，連牙齒都染成黃黑色，咬起東西來喀喀作響，什麼都往嘴裡塞。',
      gender: 'female',
      level: 48,
      flags: ['animal'],
      skills: { unarmed: 48, dodge: 48, parry: 38 },
      chat: { chance: 0.02, lines: ['*蹲在渠邊的碎陶片上，用前爪仔細地洗著鬍鬚。', '*豎起耳朵聽了聽，又低頭啃起一截爛木頭。'] },
      attackMsgs: ['$N從污水裡猛地竄起，一口咬向$n的$l！', '$N甩動光禿的長尾，啪地抽在$n的$l上！', '$N齜出黃黑的門牙，撲上來撕扯$n的$l！'],
    },

    'tr-moss-ooze': {
      id: 'tr-moss-ooze',
      name: '苔綠黏怪',
      ids: ['moss ooze', 'ooze', 'slime', '苔綠黏怪', '黏怪'],
      desc: '一團半透明的綠色黏液，大小約莫一口水缸，體內懸浮著還沒溶完的骨頭、鈕扣與鏽鐵釘。牠緊貼著牆面緩緩爬行，所到之處青苔被吸得一乾二淨，只留下一道冒著酸氣的濕痕。',
      gender: 'none',
      level: 53,
      flags: [],
      skills: { unarmed: 53, dodge: 53, parry: 42 },
      chat: { chance: 0.02, lines: ['*身體微微鼓脹，吐出一顆被溶得光滑的鈕扣。', '*貼著牆面慢慢滑下，在地磚上攤成一灘。'] },
      attackMsgs: ['$N猛然伸出一條黏稠的觸足，捲住$n的$l！', '$N整團撲了上來，酸液滋滋地腐蝕著$n的$l！', '$N身體一縮一彈，重重撞向$n的$l！'],
    },

    'tr-straw-golem': {
      id: 'tr-straw-golem',
      name: '附魔稻草人',
      ids: ['straw golem', 'scarecrow', 'golem', '附魔稻草人', '稻草人'],
      desc: '一具用麻繩紮成的稻草人，頭上套著破麻袋，畫著歪斜的笑臉。不知是哪個學徒的咒文出了差錯，它竟自己拔出木樁，在麥田裡一跳一跳地巡邏，見了會動的東西就揮起草臂。',
      gender: 'none',
      level: 58,
      flags: [],
      skills: { unarmed: 58, dodge: 58, parry: 46 },
      chat: { chance: 0.02, lines: ['*在風中沙沙作響，麻袋上的笑臉似乎歪得更厲害了。', '*一跳一跳地繞著田埂打轉，掉下幾根乾草。'] },
      attackMsgs: ['$N揮起紮得硬梆梆的草臂，掃向$n的$l！', '$N整個身子撲倒過來，乾草刺扎進$n的$l！', '$N甩動木樁下肢，咚地踹中$n的$l！'],
    },

    'tr-deserter-pike': {
      id: 'tr-deserter-pike',
      name: '逃營長槍兵',
      ids: ['deserter pikeman', 'deserter', 'pikeman', '逃營長槍兵', '逃兵', '長槍兵'],
      desc: '一個滿臉鬍渣的漢子，身上的鎖子甲鏽跡斑斑，胸前的徽記被人用刀刮掉了。他從前線逃回來後不敢進城，只好帶著一根斷了半截的長槍躲在丘陵裡，靠搶劫過路旅人過活。',
      gender: 'male',
      level: 63,
      flags: [],
      skills: { unarmed: 63, dodge: 63, parry: 50 },
      chat: { chance: 0.02, lines: ['都打完了……還打什麼？把乾糧留下，咱們兩不相欠。', '*神經兮兮地回頭張望，生怕有人認出他的臉。'] },
      attackMsgs: ['$N挺起半截長槍，狠狠刺向$n的$l！', '$N掄起槍桿當棍使，橫掃$n的$l！', '$N低吼一聲，用鐵護肩撞向$n的$l！'],
      drops: [{ item: 'common/salve', chance: 0.2 }],
    },

    'tr-bog-lizard': {
      id: 'tr-bog-lizard',
      name: '沼泥鱷蜥',
      ids: ['bog lizard', 'lizard', '沼泥鱷蜥', '鱷蜥', '蜥蜴'],
      desc: '一頭長逾兩丈的巨蜥，背上覆著疙瘩般的厚鱗，與爛泥同一個顏色。牠大半天都一動不動地埋在泥裡，只露出一對金黃的眼睛，等獵物走近才猛然張開滿是細牙的長吻。',
      gender: 'male',
      level: 68,
      flags: ['animal'],
      skills: { unarmed: 68, dodge: 68, parry: 54 },
      chat: { chance: 0.02, lines: ['*緩緩眨了眨金黃的眼睛，鼻孔噴出兩道泥水。', '*拖著沉重的身軀翻了個身，泥漿啪嗒啪嗒地往下淌。'] },
      attackMsgs: ['$N從泥裡暴起，長吻一口咬住$n的$l！', '$N甩動粗壯的尾巴，重重抽中$n的$l！', '$N翻身一滾，用滿是疙瘩的鱗背撞向$n的$l！'],
    },

    'tr-ashrobe-cultist': {
      id: 'tr-ashrobe-cultist',
      name: '灰袍禁咒徒',
      ids: ['ashrobe cultist', 'cultist', '灰袍禁咒徒', '禁咒徒', '邪教徒'],
      desc: '一個裹著灰色兜帽長袍的瘦削男子，手指被魔力灼得焦黑。他從廢塔裡撿到幾頁殘缺的禁咒，便自以為窺見了真理，日夜在塔下喃喃念誦，對任何闖入者都毫不留情。',
      gender: 'male',
      level: 73,
      flags: [],
      skills: { unarmed: 73, dodge: 73, parry: 58 },
      chat: { chance: 0.02, lines: ['塔裡的聲音告訴我……再念一遍，只要再念一遍就好。', '*把一頁焦黑的書頁湊到眼前，嘴唇無聲地蠕動。'] },
      attackMsgs: ['$N指尖迸出一團紫黑色的火花，炸在$n的$l上！', '$N唸出一串刺耳的咒語，一股無形的力道撞向$n的$l！', '$N揮起焦黑的手掌，狠狠拍向$n的$l！'],
      drops: [{ item: 'common/salve', chance: 0.2 }],
    },

    'tr-rime-wolf': {
      id: 'tr-rime-wolf',
      name: '霜鬃狼',
      ids: ['rime wolf', 'wolf', '霜鬃狼', '狼'],
      desc: '一頭比尋常野狼大上一圈的灰白巨狼，頸間的長鬃結滿了冰晶，奔跑時叮噹作響。牠呼出的氣息在空中凝成白霧，一雙淡藍色的眼睛冷得像冰湖，總是不聲不響地跟在獵物身後。',
      gender: 'male',
      level: 78,
      flags: ['animal'],
      skills: { unarmed: 78, dodge: 78, parry: 62 },
      chat: { chance: 0.02, lines: ['*仰起頭發出一聲悠長的嗥叫，鬃毛上的冰晶簌簌掉落。', '*低頭嗅了嗅雪地上的爪印，耳朵轉向林子深處。'] },
      attackMsgs: ['$N踏雪無聲地撲上，利齒咬向$n的$l！', '$N猛甩頭頸，結冰的長鬃像刀片般刮過$n的$l！', '$N繞到$n身後，一爪撕向$n的$l！'],
    },

    'tr-mine-wraith': {
      id: 'tr-mine-wraith',
      name: '礦坑怨靈',
      ids: ['mine wraith', 'wraith', 'ghost', '礦坑怨靈', '怨靈'],
      desc: '一團灰濛濛的人形霧氣，依稀看得出頭戴皮帽、手握鐵鎬的輪廓。據說是當年坑道崩塌時被活埋的礦工，至今仍不知道自己已經死了，每天在黑暗裡敲著岩壁，等待永遠不會來的救援。',
      gender: 'none',
      level: 83,
      flags: [],
      skills: { unarmed: 83, dodge: 83, parry: 66 },
      chat: { chance: 0.02, lines: ['*舉起半透明的鐵鎬，一下一下敲著岩壁，卻發不出半點聲響。', '*對著坑道深處呆呆地站著，像在聽什麼人喊它的名字。'] },
      attackMsgs: ['$N揮起虛幻的鐵鎬，一股寒意直透$n的$l！', '$N猛然撲來，冰冷的霧氣鑽進$n的$l！', '$N發出一聲淒厲的哀號，陰風颳向$n的$l！'],
    },

    'tr-ash-wyvern': {
      id: 'tr-ash-wyvern',
      name: '灰燼飛龍',
      ids: ['ash wyvern', 'wyvern', '灰燼飛龍', '飛龍'],
      desc: '一頭雙足雙翼的小型飛龍，身長約莫三丈，鱗片像冷卻的熔岩般黑中透紅。牠在熔岩原上築巢，借岩縫的熱氣孵蛋，翼膜邊緣被高溫燒得殘破，振翅時會揚起一陣滾燙的灰雨。',
      gender: 'female',
      level: 88,
      flags: ['animal'],
      skills: { unarmed: 88, dodge: 88, parry: 70 },
      chat: { chance: 0.02, lines: ['*伏在岩板上曬著熱氣，鱗片縫隙裡透出暗紅的光。', '*張開殘破的翼膜扇了扇，捲起一陣嗆人的火山灰。'] },
      attackMsgs: ['$N從空中俯衝而下，後爪抓向$n的$l！', '$N長頸一探，灼熱的利齒咬住$n的$l！', '$N猛振雙翼，滾燙的灰燼撲向$n的$l！'],
    },

    'tr-void-stalker': {
      id: 'tr-void-stalker',
      name: '虛影獵魔',
      ids: ['void stalker', 'stalker', '虛影獵魔', '獵魔', '魔物'],
      desc: '從裂谷霧氣裡爬出來的細長魔物，身形像被拉長的影子，四肢末端是彎鉤般的骨爪。它沒有臉，只有一道橫裂的縫隙不時張合，所經之處光線都暗下一截，連人的影子都會被它吸走。',
      gender: 'none',
      level: 93,
      flags: [],
      skills: { unarmed: 93, dodge: 93, parry: 74 },
      chat: { chance: 0.02, lines: ['*身形在霧氣中忽隱忽現，像一道被風吹動的影子。', '*臉上的裂縫緩緩張開，發出一聲讓人頭皮發麻的低鳴。'] },
      attackMsgs: ['$N身形一閃，骨爪從暗處劃向$n的$l！', '$N化作一道黑影纏上$n，冰冷的骨鉤刺入$n的$l！', '$N臉上的裂縫猛然張開，一口咬向$n的$l！'],
    },

    // ── 精靈月光城與盟約眾 NPC ──
    'elf-queen': {
      name: '精靈女王 瑟蘭',
      title: '月光城之主・月桂誓約守護者',
      ids: ['elf queen', 'queen', '瑟蘭', '精靈女王', '月桂女王'],
      desc: '月光城當代精靈女王，銀白長髮間綴著月桂枝，眼眸像沉著月光的深潭。她親歷過三族盟約簽訂的那一夜，也親眼見過龍之谷的龍焰熄滅又復燃；如今她握著權杖，等待能讓精靈、矮人與人類再次並肩的人。',
      gender: 'female',
      level: 240,
      flags: ['spar'],
      skills: { spells: 240, force: 240, dodge: 210, parry: 220, unarmed: 200 },
      enable: { force: 'force', spells: 'spells', parry: 'parry', dodge: 'dodge' },
      chat: { chance: 0.03, lines: ['月光城的月桂不會為侵略者開花，卻會為守約者常青。', '龍之谷的火焰又起了，三族不能再各守一隅。'] },
      ask: {
        '精靈|盟約|月光城|龍谷|女王': '百年前精靈、矮人與人類曾在月桂樹下立誓共守龍之谷。如今龍焰再起，我願再派月華衛士與你同行；帶上矮人王的戰鎚與聖光騎士的祝福，去龍谷看看究竟。',
        '三族|盟約|援軍': '精靈族從不背誓。請轉告紅石城的賽佛西絲公主：月光城的月華衛士已在月華門集結，只待號令。',
      },
      drop: [],
    },

    'moon-guard': {
      name: '月華衛士 瑟芮',
      title: '月光城月華門守衛',
      ids: ['moon guard', 'moon sentry', '瑟芮', '月華衛士', '月衛'],
      desc: '月華門前最年輕的月華衛士，銀甲上刻著月桂紋，手中的月牙長弓據說能射穿月色。她站崗時腰背挺得筆直，只有聽到龍之谷的消息時，才會悄悄握緊弓弦。',
      gender: 'female',
      level: 150,
      flags: ['nokill'],
      skills: { sword: 150, force: 150, dodge: 130, parry: 140 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.03, lines: ['月華門後是月光城，請勿高聲驚擾月泉。', '龍之谷的方向最近總有燒焦的風吹來。'] },
      ask: { '月光城|月華門|路|方向': '往北是月泉廣場；往西走進銀葉庭，往東沿溪畔林道可到矮人鐵爐堡與聖光騎士堡。' },
    },

    'moon-herald': {
      name: '精靈使者 希雅',
      title: '月泉廣場引路使者',
      ids: ['moon herald', 'herald', '希雅', '精靈使者'],
      desc: '希雅的聲音很輕，像月泉上浮著的一層薄霧。她記得城裡每一條小徑與每一個精靈的名字，總能在旅人迷路前先一步替他們指對方向。',
      gender: 'female',
      level: 130,
      flags: ['nokill'],
      skills: { spells: 130, force: 130, dodge: 120, parry: 110 },
      enable: { force: 'force', spells: 'spells', parry: 'parry', dodge: 'dodge' },
      chat: { chance: 0.03, lines: ['月泉的水聲像在說故事，你聽見了嗎？', '女王陛下在月華宮，她正等著紅石城的消息。'] },
      ask: { '精靈女王|月華宮|路|月光城': '月華宮在廣場北邊；往西是銀葉庭，往東的林道可通往矮人鐵爐堡和聖光騎士堡。' },
    },

    'moon-healer': {
      name: '銀葉藥師 溫蒂',
      title: '銀葉庭草藥師',
      ids: ['moon healer', 'healer', '溫蒂', '銀葉藥師'],
      desc: '溫蒂的袖口永遠沾著一小片銀葉草的碎屑，手指修長，搗藥時卻穩得驚人。她說精靈的草藥不能只治傷，還要撫平旅人驚惶的心。',
      gender: 'female',
      level: 160,
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['common/salve', 'common/neili-pill', 'common/jing-pill', 'common/jindan-pill', 'common/yuanying-fruit'] },
      skills: { spells: 160, force: 160, dodge: 130, parry: 120 },
      enable: { force: 'force', spells: 'spells', parry: 'parry', dodge: 'dodge' },
      chat: { chance: 0.03, lines: ['受了傷就別硬撐，銀葉庭的藥草比逞強管用。', '夜曇花的花蜜能安神，根莖可別亂吃。'] },
      ask: { '藥|銀葉|治療|補給': '我這兒有金創藥、聚氣丹、安神丹與金丹；再往高處走，元嬰果也帶一些吧。' },
    },

    'elf-scout': {
      name: '巡林客 伊恩',
      title: '溪畔林道巡林客',
      ids: ['elf scout', 'scout', '伊恩', '巡林客'],
      desc: '伊恩的斗篷上綴滿了林間的落葉，走起路來卻聽不見半點腳步聲。他在溪畔林道巡守了三十年，能從風裡分辨出矮人爐火與聖光鐘聲的方向。',
      gender: 'male',
      level: 170,
      flags: ['nokill'],
      skills: { sword: 170, force: 170, dodge: 160, parry: 150 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.03, lines: ['東邊的爐火是矮人打的，北邊的鐘聲是聖光騎士敲的。', '龍之谷的風越來越燙了，連溪水都帶著硫磺味。'] },
      ask: { '矮人|鐵爐堡|聖光|騎士堡|龍谷|路': '往東過溪橋就是矮人鐵爐堡；北邊上坡是聖光騎士堡的朝聖道。兩邊的掌門都願意接見為龍谷而來的旅人。' },
    },

    'dwarf-guard': {
      name: '矮人守衛 葛林',
      title: '鐵爐堡爐門守衛',
      ids: ['dwarf guard', '葛林', '矮人守衛'],
      desc: '葛林的身量只到尋常人的胸口，肩膀卻寬得像鐵砧。他拄著一柄足有半人高的戰鎚站在爐門前，銅鬍子被爐火映得發亮，說起矮人鍛造的兵器便停不下來。',
      gender: 'male',
      level: 180,
      flags: ['spar'],
      skills: { sword: 180, force: 180, dodge: 150, parry: 160 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.03, lines: ['鐵爐堡的爐火從初代矮人王點燃至今，從未熄過。', '想找鍛造王？往北進王座大廳；想買兵甲，往東去地心熔爐。'] },
      ask: { '鐵爐堡|矮人|鍛造|爐門|路': '往北是鍛造王座，往東是地心熔爐。鍛造王杜林和鍛造師布洛都在裡頭，你的兵器若有缺口，他們一錘就能補上。' },
    },

    'dwarf-king': {
      name: '矮人鍛造王 杜林',
      title: '鐵爐堡之主・七王之嗣',
      ids: ['dwarf king', 'durinn', '杜林', '鍛造王', '矮人王'],
      desc: '杜林是七位矮人王中最後一脈的後裔，鬍鬚編成三股，末梢繫著三枚不同顏色的爐火銅環。他說話像打鐵一樣一錘一釘，不愛轉彎；聽到精靈女王願意再次結盟，他只是把手中的戰鎚往鐵砧上一頓，說矮人從不缺席。',
      gender: 'male',
      level: 230,
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['kok-greatsword', 'kok-plate', 'kok-ring', 'common/salve', 'common/neili-pill', 'common/jing-pill'] },
      skills: { sword: 230, force: 230, dodge: 190, parry: 210 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.03, lines: ['矮人的盟約刻在鐵上，鐵不爛，誓不滅。', '龍焰再起？正好，我的戰鎚也閒得太久了。'] },
      ask: {
        '龍谷|盟約|三族|援軍': '精靈女王要再結三族盟約？鐵爐堡的爐火從不為背誓者點燃，但你們這次是去打龍，不是去送死。我把最新出爐的兵甲都給你們帶上，矮人精銳隨後就到。',
        '矮人|援軍|鍛造|鐵爐堡': '鐵爐堡的戰士從不落後。告訴賽佛西絲公主：只要你們在龍谷點起烽火，矮人的戰鎚就會敲在龍鱗上。',
        '裝備|兵器|防具|商店': '我這兒有坦格拉美亞重劍、紅石騎士鎧與魔力之戒；地心熔爐那邊還有更多剛出爐的好東西。',
      },
    },

    'dwarf-smith': {
      name: '矮人鍛造師 布洛',
      title: '地心熔爐鍛造師',
      ids: ['dwarf smith', 'smith', '布洛', '鍛造師'],
      desc: '布洛在地心熔爐前站了四十年，手臂上的燒疤比他的鬍鬚還多。他看一眼兵器上的缺口，就能說出它打過哪一類的魔物，再一錘敲出最合適的角度。',
      gender: 'male',
      level: 190,
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['kok-greatsword', 'kok-plate', 'kok-ring', 'common/salve', 'common/neili-pill', 'common/jing-pill', 'common/yuanying-fruit'] },
      skills: { sword: 190, force: 190, dodge: 150, parry: 170 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.03, lines: ['好鋼要經得起冷熱反覆，人也是。', '拿兵器來，我替你把崩口磨平。'] },
      ask: { '鍛造|熔爐|兵器|裝備|商店': '地心熔爐的火候正好，兵甲、丹藥都備齊了。要上龍谷，護甲可別嫌沉。' },
    },

    'holy-pilgrim': {
      name: '朝聖者 米亞',
      title: '聖光朝聖道旅人',
      ids: ['pilgrim', '米亞', '朝聖者'],
      desc: '米亞背著一只舊布包，包口露出半截磨得發亮的木杖。她每天沿著朝聖道來回走一遍，在七座聖徒石像前各停一會兒，說那是替所有遠行的人祈一段平安。',
      gender: 'female',
      level: 130,
      flags: ['nokill'],
      skills: { spells: 130, force: 130, dodge: 110, parry: 110 },
      enable: { force: 'force', spells: 'spells', parry: 'parry', dodge: 'dodge' },
      chat: { chance: 0.03, lines: ['聖徒石像第七座的表情最安詳，像知道有人會平安回來。', '大聖堂的鐘響三聲，就是主教在為遠行的人祝禱。'] },
      ask: { '聖光|騎士堡|朝聖|大聖堂|路': '往東就是白牆門，穿過門後便是大聖堂。大主教奧古斯丁總在祭壇前為旅人祝禱。' },
    },

    'holy-guard': {
      name: '聖光守衛 賽門',
      title: '聖光騎士堡白牆門衛',
      ids: ['holy guard', '賽門', '聖光守衛'],
      desc: '賽門的銀白鎧甲擦得像一面鏡子，長戟斜倚肩頭，站姿像從石壁上刻下來的一樣。他不太說話，只有看到旅人佩著為民除害的兵器時，眼神才會柔和半點。',
      gender: 'male',
      level: 190,
      flags: ['spar'],
      skills: { sword: 190, force: 190, dodge: 150, parry: 170 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.03, lines: ['以光為誓，以盾為牆。', '大聖堂在東邊，大主教正等著龍谷的消息。'] },
      ask: { '聖光|騎士堡|白牆門|大聖堂|路': '東邊是大聖堂，大主教奧古斯丁在祭壇前。西邊出朝聖道；北邊的沼澤棧道通往死靈塔與龍骨關，尋常人別輕易踏進。' },
    },

    'high-bishop': {
      name: '聖殿大主教 奧古斯丁',
      title: '聖光騎士堡大主教',
      ids: ['high bishop', 'bishop', '奧古斯丁', '大主教', '聖殿大主教'],
      desc: '奧古斯丁的頭髮已經全白，背卻依然挺得筆直。他雙手按在聖典上，聲音不高，卻能讓整座大聖堂的燭火同時安靜下來。他相信光不是用來審判的，而是用來替迷路的人照路。',
      gender: 'male',
      level: 235,
      flags: ['spar'],
      skills: { spells: 235, force: 235, dodge: 190, parry: 210 },
      enable: { force: 'force', spells: 'spells', parry: 'parry', dodge: 'dodge' },
      chat: { chance: 0.03, lines: ['願光為你照見前路，而非替你走完它。', '死靈塔那邊的星盤最近亂了，連聖典上的預言也跟著震動。'] },
      ask: {
        '龍谷|盟約|祝福|三族|聖光': '勇氣若無慈悲相伴，不過是另一種暴戾。我願以聖光為遠征者祝福，願你們在龍焰中仍記得為何而戰；大聖堂的鍾聲會為三族盟約而鳴。',
        '聖光|祝福|援軍': '騎士堡不會在盟約上缺席。去吧，讓龍谷知道，人類的誓言同樣重。',
        '死靈|星盤|龍谷': '死靈塔的星盤照見龍焰將醒，大法師馬爾斯並非敵人，他只是不肯承認自己也在害怕。',
      },
    },

    'marsh-soul': {
      name: '沼澤遊魂 莫爾',
      title: '幽暗沼澤迷途之魂',
      ids: ['marsh soul', 'wisp', '莫爾', '沼澤遊魂'],
      desc: '莫爾的形影在霧裡若隱若現，像一縷被水汽浸透的舊燭火。他記不得自己生前的名字，只記得要替後來的人指出死靈塔的方向，免得他們也陷進腐泥裡。',
      gender: 'none',
      level: 170,
      flags: ['nokill'],
      skills: { spells: 170, force: 170, dodge: 180, parry: 120 },
      enable: { force: 'force', spells: 'spells', parry: 'parry', dodge: 'dodge' },
      chat: { chance: 0.04, lines: ['*磷火在水面上晃了晃，像是在招手。', '別踩那些泡泡，底下有東西在等人。'] },
      ask: { '死靈塔|沼澤|路|方向': '東邊的木棧道通往死靈塔，塔上那位大法師雖然脾氣古怪，卻不曾害過迷路的人。' },
    },

    'necro-archmage': {
      name: '死靈大法師 馬爾斯',
      title: '幽暗沼澤死靈塔主',
      ids: ['necro archmage', 'archmage', '馬爾斯', '死靈大法師', '大法師'],
      desc: '馬爾斯披著綴滿星象符文的黑袍，臉色蒼白得像被月光漂洗過。他一生都在研究亡者與星辰的軌跡，卻在星盤上發現龍焰的復燃竟與百年前那份三族盟約的裂痕有關。',
      gender: 'male',
      level: 240,
      flags: ['spar'],
      skills: { spells: 240, force: 240, dodge: 200, parry: 210 },
      enable: { force: 'force', spells: 'spells', parry: 'parry', dodge: 'dodge' },
      chat: { chance: 0.03, lines: ['亡者不會說謊，活人才會。', '星盤上的龍焰變紅了，這不是吉兆。'] },
      ask: {
        '死靈|異動|龍谷|星盤|盟約': '星盤顯示龍焰正在甦醒，原因不是龍本身，而是百年前三族盟約留下的裂痕。精靈、矮人與人類若不能再次站在同一道火線前，龍谷便會吞沒整片大陸。',
        '死靈塔|星盤|大法師': '我只是替亡者記錄星辰，不代表我喜歡它們。要上龍谷，北邊的暗門會通向龍骨關；別讓紅龍與冰龍同時盯上你。',
      },
    },

    'dragon-scout': {
      name: '龍谷斥候 卡珊',
      title: '龍谷龍骨關斥候',
      ids: ['dragon scout', '卡珊', '龍谷斥候'],
      desc: '卡珊的皮甲上滿是焦痕與龍爪刮出的白印，她在龍骨關守了五年，是少數能活著從龍焰谷地走回來的人。她說紅龍與冰龍從不一起出手，但誰也不知道這份「默契」還能維持多久。',
      gender: 'female',
      level: 210,
      flags: ['nokill'],
      skills: { sword: 210, force: 210, dodge: 180, parry: 190 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      chat: { chance: 0.03, lines: ['別在谷口高聲說話，牠們聽得見。', '紅龍的焰息會留在地面，冰龍的霜爪會封住退路。'] },
      ask: { '龍谷|龍骨關|龍焰|紅龍|冰龍': '北面就是龍焰谷地，紅龍領主伊格尼斯與冰龍領主霜牙分踞兩側。牠們都有弱點，但得先撐過第一輪龍威。' },
    },

    'red-dragon-lord': {
      name: '紅龍領主 伊格尼斯',
      title: '龍焰谷地・赤焰之主',
      ids: ['red dragon lord', 'ignis', '伊格尼斯', '紅龍領主', '紅龍'],
      desc: '一頭鱗片如熔岩般流轉的赤紅巨龍，雙翼展開能遮住半片谷地，吐息所過之處岩壁都在滴落金紅的火漿。牠盤踞在東側岩臺，豎瞳裡映著百年來每一位闖谷者的劍光。',
      gender: 'none',
      level: 250,
      flags: ['boss', 'aggressive', 'spar'],
      skills: { unarmed: 250, force: 250, dodge: 200, parry: 220 },
      enable: { force: 'force', parry: 'parry', dodge: 'dodge', unarmed: 'unarmed' },
      drops: [
        { item: 'common/comet-core', chance: 0.5 },
        { item: 'common/yuanying-fruit', chance: 0.5 },
        { item: 'common/jindan-pill', chance: 0.5 },
      ],
      abilities: [
        { name: '赤焰龍息', kind: 'damage', mult: 2.9, chance: 0.16, charge: true,
          warn: '$N仰首深吸，赤紅鱗片一張一合，喉間翻湧起足以熔化岩石的金紅焰流……',
          msg: '$N猛然俯首，熾烈的龍焰如熔岩洪流般噴向$n！' },
        { name: '龍爪裂地', kind: 'aoe', mult: 1.6, chance: 0.12,
          warn: '$N抬起前爪，爪尖燃起赤焰，重重拍向谷地岩面……',
          msg: '$N一爪拍落，岩面崩裂出蛛網般的火縫，熱浪與碎石掃向四周！' },
      ],
      chat: { chance: 0.02, lines: ['*鼻孔噴出兩縷金紅的熱氣。', '*豎瞳轉動，盯著來人的兵刃。'] },
      attackMsgs: ['$N的巨爪帶著赤焰拍向$n的$l！', '$N振翼俯衝，灼熱的鱗片刮向$n的$l！', '$N甩尾橫掃，尾端拖起一道金紅的火痕砸向$n的$l！'],
    },

    'ice-dragon-lord': {
      name: '冰龍領主 霜牙',
      title: '龍焰谷地・寒霜之主',
      ids: ['ice dragon lord', 'frostfang', '霜牙', '冰龍領主', '冰龍'],
      desc: '一頭通體覆著蒼白冰晶的巨龍，呼出的氣息在岩壁上凝成不化的霜花，連火焰谷地的熱風也不能融去牠鱗片上的寒光。牠盤踞在西側岩臺，與紅龍遙遙對峙，誰也不肯先讓出半步。',
      gender: 'none',
      level: 260,
      flags: ['boss', 'aggressive', 'spar'],
      skills: { unarmed: 260, force: 260, dodge: 200, parry: 230 },
      enable: { force: 'force', parry: 'parry', dodge: 'dodge', unarmed: 'unarmed' },
      drops: [
        { item: 'common/comet-core', chance: 0.5 },
        { item: 'common/yuanying-fruit', chance: 0.5 },
        { item: 'common/jindan-pill', chance: 0.5 },
      ],
      abilities: [
        { name: '寒霜龍息', kind: 'damage', mult: 3.0, chance: 0.16, charge: true,
          warn: '$N的冰晶鱗片泛出蒼白寒光，口中凝結起一團足以凍裂岩石的霜息……',
          msg: '$N一口霜息噴出，冰冷的白霧如潮水般吞向$n！' },
        { name: '冰稜龍爪', kind: 'aoe', mult: 1.6, chance: 0.12,
          warn: '$N抬起覆滿冰稜的前爪，寒氣沿著岩面急速蔓延……',
          msg: '$N一爪拍落，鋒利的冰稜與寒霧同時炸向四周！' },
      ],
      chat: { chance: 0.02, lines: ['*冰晶鱗片在日光下折射出蒼白的光。', '*吐息掠過地面，腳下的熔岩瞬間凝出一層白霜。'] },
      attackMsgs: ['$N的冰爪帶著霜霧抓向$n的$l！', '$N振翼掠過，冰稜般的鱗片刮向$n的$l！', '$N甩尾橫掃，尾端凝出的冰稜刺向$n的$l！'],
    },

    // ── 四公會二轉試煉傀儡（只切磋、不主動攻擊；勝利才算通過） ──
    'trial-warrior': {
      name: '狂戰試煉傀儡',
      title: '戰士公會二轉試煉・勇氣',
      ids: ['trial warrior', 'warrior puppet', '狂戰試煉傀儡', '戰士試煉傀儡'],
      desc: '由戰士公會歷代會長灌注狂戰鬥氣煉成的石鐵傀儡，胸口刻著「勇氣」符文，雙臂是磨得發亮的戰斧與重盾。它不會下殺手，只會用最直接的猛攻測試挑戰者是否撐得住狂戰之道。',
      gender: 'none',
      level: 135,
      flags: ['spar'],
      skills: { sword: 135, force: 135, dodge: 110, parry: 120 },
      enable: { sword: 'sword', parry: 'parry', dodge: 'dodge', force: 'force' },
      drops: [{ item: 'kok-warrior-emblem', chance: 0.75 }],
      chat: { chance: 0.02, lines: ['*胸腔裡的鬥氣像戰鼓一樣咚咚作響。', '*雙眼符文亮起，舉起戰斧等你出手。'] },
      attackMsgs: ['$N的戰斧帶著狂風劈向$n的$l！', '$N重盾一頂，挾著鬥氣撞向$n的$l！'],
    },

    'trial-arcane': {
      name: '秘法試煉傀儡',
      title: '法師公會二轉試煉・智慧',
      ids: ['trial arcane', 'arcane puppet', '秘法試煉傀儡', '法師試煉傀儡'],
      desc: '由法師公會以星塵與符文石煉成的施法傀儡，額間嵌著一枚不斷轉動的「智慧」晶石。它的法術像一陣陣試探的潮水，逼挑戰者看穿咒文的節奏再找出破綻。',
      gender: 'none',
      level: 140,
      flags: ['spar'],
      skills: { spells: 140, force: 140, dodge: 110, parry: 120 },
      enable: { force: 'force', spells: 'spells', parry: 'parry', dodge: 'dodge' },
      drops: [{ item: 'kok-arcane-emblem', chance: 0.75 }],
      chat: { chance: 0.02, lines: ['*額間晶石旋轉，周圍浮現淡藍色的咒文。', '*傀儡抬手，指尖凝出一點星塵。'] },
      attackMsgs: ['$N指尖星塵一閃，一道秘法光束射向$n的$l！', '$N腳下浮現法陣，星火自地面噴向$n的$l！'],
    },

    'trial-priest': {
      name: '聖光試煉傀儡',
      title: '牧師公會二轉試煉・慈悲',
      ids: ['trial priest', 'priest puppet', '聖光試煉傀儡', '牧師試煉傀儡'],
      desc: '由牧師公會以聖光禱文封入白石的傀儡，胸口鑲著「慈悲」符文。它的聖光時而化盾守護、時而凝成審判之矛，提醒挑戰者真正的聖職者既要能承受傷害，也要知道為何而戰。',
      gender: 'none',
      level: 140,
      flags: ['spar'],
      skills: { spells: 140, force: 140, dodge: 110, parry: 130 },
      enable: { force: 'force', spells: 'spells', parry: 'parry', dodge: 'dodge' },
      drops: [{ item: 'kok-priest-emblem', chance: 0.75 }],
      chat: { chance: 0.02, lines: ['*胸口的「慈悲」符文發出溫暖的白光。', '*傀儡雙手合十，聖光在掌間流轉。'] },
      attackMsgs: ['$N掌心聖光凝成矛形，直刺$n的$l！', '$N念了一句禱文，聖光如錘般落向$n的$l！'],
    },

    'trial-thief': {
      name: '暗影試煉傀儡',
      title: '盜賊公會二轉試煉・機敏',
      ids: ['trial thief', 'thief puppet', '暗影試煉傀儡', '盜賊試煉傀儡'],
      desc: '由盜賊公會以夜梟羽毛與黑鐵細片拼成的輕巧傀儡，關節處藏著「機敏」符紋。它移動時幾乎不帶聲響，刀刃像從影子裡長出來一樣，專挑挑戰者架勢最鬆的一瞬出手。',
      gender: 'none',
      level: 138,
      flags: ['spar'],
      skills: { blade: 138, force: 138, dodge: 138, parry: 120 },
      enable: { blade: 'blade', parry: 'parry', dodge: 'dodge', force: 'force' },
      drops: [{ item: 'kok-thief-emblem', chance: 0.75 }],
      chat: { chance: 0.02, lines: ['*傀儡的身影在原地淡了一下，像一片被風吹動的暗影。', '*關節處的符紋亮起，它已換了一個起手姿勢。'] },
      attackMsgs: ['$N的身影一閃，匕首自暗處刺向$n的$l！', '$N貼地滑近，短刃斜挑$n的$l！'],
    },
  },

  items: {
    'selphysis-codex': {
      name: '《賽佛西絲法典》',
      ids: ['selphysis codex', 'codex', '賽佛西絲法典', '法典'],
      unit: '卷',
      desc: '紅石帝國凱亞神殿秘藏的聖潔典籍，羊皮封面上烙印著大地之神凱亞的黃金紋章，記載著封印魔界黑暗之龍藍達的古老儀軌與萬王預言。',
      type: 'book', book: { skill: 'spells', max: 240 },
      value: 0,
      weight: 2,
      flags: ['quest'],
    },

    'kok-greatsword': {
      name: '坦格拉美亞重劍',
      ids: ['kok greatsword', 'greatsword', 'sword', '坦格拉美亞重劍', '重劍', '劍'],
      unit: '柄',
      desc: '史坎布雷冒險者之家名匠蓋茲親手鍛造的雙手重劍，厚重鋒利，專為正面劈開魔物重甲而設。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 28 },
      value: 4500,
      weight: 5,
    },

    'dragon-wand': {
      name: '邪龍杖',
      ids: ['dragon wand', 'wand', '邪龍杖', '龍杖', '法杖'],
      unit: '柄',
      desc: '萬王之王巫術士夢寐以求的終極神器（Dragon wand）！通體由太古黑龍脊骨雕成，杖首嵌著一顆緩緩搏動的暗紅龍晶，揮動時自帶焚天魔威。',
      type: 'weapon',
      weapon: { skill: 'spells', damage: 36 },
      value: 16000,
      weight: 3,
    },

    'conqueror-sword': {
      name: '征服者之劍',
      ids: ['conqueror sword', 'sword', '征服者之劍', '征服者', '王者之劍'],
      unit: '柄',
      desc: '唯有應驗萬王預言、於無門塔斬殺黑暗之龍藍達的英雄方能獲頒的王者聖劍！金銀交織的劍刃刻著「戰吧！！」古銘，寒光所至群魔辟易。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 40 },
      value: 25000,
      weight: 4,
    },

    'worn-out-robe': {
      name: '破舊的長袍',
      ids: ['worn-out robe', 'robe', 'armor', '破舊的長袍', '長袍'],
      unit: '件',
      desc: '史坎布雷魔法塔老法師（Old mage）珍藏的傳奇法袍（Worn-out robe）！外觀看似洗得發白起毛邊，實則織入了無數層古代防禦與回魔符紋，防禦驚人。',
      type: 'armor',
      armor: { slot: 'body', ac: 16 },
      value: 14000,
      weight: 2,
    },

    'kok-plate': {
      name: '紅石騎士鎧',
      ids: ['kok plate', 'plate', 'armor', '紅石騎士鎧', '騎士鎧'],
      unit: '套',
      desc: '紅石帝國精銳騎士制式重鎧，胸甲鑄著大地之神凱亞的紅岩徽記，堅固沉穩。',
      type: 'armor',
      armor: { slot: 'body', ac: 14 },
      value: 6800,
      weight: 9,
    },

    'kok-ring': {
      name: '月神魔力戒',
      ids: ['kok ring', 'ring', '月神魔力戒', '魔力戒'],
      unit: '枚',
      desc: '史坎布雷月神神殿祝福過的銀環戒指，能微幅增強配戴者的護體靈光。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 4 },
      value: 3200,
      weight: 1,
    },

    'sky-ring': {
      name: '藍天之戒',
      ids: ['sky ring', 'ring', '藍天之戒', '戒指'],
      unit: '枚',
      desc: '多利歐將軍珍藏的傳說指環，湛藍寶石映著寒冰海域萬里晴空，護體魔力極為渾厚。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 7 },
      value: 9500,
      weight: 1,
    },

    'dragon-ring': {
      name: '龍戒',
      ids: ['dragon ring', 'ring', '龍戒', '魔龍之戒'],
      unit: '枚',
      desc: '以魔界龍血與星鐵淬鍊而成的頂級飾品，隱隱散發威懾百獸的龍威。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 9 },
      value: 15000,
      weight: 1,
    },

    'demon-heart': {
      name: '惡魔之心',
      ids: ['demon heart', 'heart', '惡魔之心'],
      unit: '顆',
      desc: '戰慄森林魯克大公身上掉落的暗紅魔核，至今仍在掌心微弱搏動，蘊含龐大魔導能量。',
      type: 'misc',
      value: 3500,
      weight: 1,
    },

    // ---------- 裝備支線的獎勵 ----------
    'side-bone-diary': {
      name: '骨廊餘生錄',
      ids: ['bone diary', 'diary', 'manual', '餘生錄', '骨廊餘生錄'],
      unit: '本',
      desc: '一本被地獄火燎焦了邊角的皮面手記，是某支冒險團的隊長在莫多拉地下城裡寫下的。每一頁都記著魔王出手前的徵兆與閃身的方位，字跡越往後越潦草。研讀可精進輕功身法。',
      type: 'book',
      book: { skill: 'dodge', max: 106 },
      value: 17200,
      weight: 1,
    },

    // ---------- 四公會二轉試煉資格徽記 ----------
    'kok-warrior-emblem': {
      name: '狂戰資格徽記',
      ids: ['warrior emblem', 'berserker emblem', '狂戰資格', '狂戰徽記', '戰士二轉徽記'],
      unit: '枚',
      type: 'misc',
      value: 0,
      weight: 0,
      desc: '戰士公會頒給通過二轉試煉者的赤鐵徽記，正面刻著戰斧與「勇氣」，背面留著歷代狂戰士的指印。代表已具備二轉「狂戰士」的資格；可向公會導師詢問轉職。',
    },
    'kok-arcane-emblem': {
      name: '秘法資格徽記',
      ids: ['arcane emblem', 'mage emblem', '秘法資格', '秘法徽記', '法師二轉徽記'],
      unit: '枚',
      type: 'misc',
      value: 0,
      weight: 0,
      desc: '法師公會頒給通過二轉試煉者的星藍徽記，中央封著一小片旋轉的星塵。代表已具備二轉「大法師」的資格；可向公會導師詢問轉職。',
    },
    'kok-priest-emblem': {
      name: '聖職資格徽記',
      ids: ['priest emblem', 'cleric emblem', '聖職資格', '聖職徽記', '牧師二轉徽記'],
      unit: '枚',
      type: 'misc',
      value: 0,
      weight: 0,
      desc: '牧師公會頒給通過二轉試煉者的銀白徽記，邊緣刻著「慈悲」與一圈祈禱文。代表已具備二轉「大祭司」的資格；可向公會導師詢問轉職。',
    },
    'kok-thief-emblem': {
      name: '暗影資格徽記',
      ids: ['thief emblem', 'shadow emblem', '暗影資格', '暗影徽記', '盜賊二轉徽記'],
      unit: '枚',
      type: 'misc',
      value: 0,
      weight: 0,
      desc: '盜賊公會頒給通過二轉試煉者的黑鐵徽記，表面像蒙著一層夜梟羽粉。代表已具備二轉「暗殺者」的資格；可向公會導師詢問轉職。',
    },
  },

  story: {
    title: '萬王重臨',
    giver: 'selphysis',
    topic: '萬王|劇情|任務|瘋神|藍達',
    min: 50,
    intro: '瘋神塔揚的暗影已籠罩無門塔，被巴爾卡特解封的黑暗之龍藍達隨時可能踏平七國！我需要一位能應驗萬王預言的英雄——先回史坎布雷的「綠色矮人酒吧」，找消息最靈通的「烏里」打聽下水道與法典的線索吧。',
    steps: [
      {
        title: '矮人酒吧探訊',
        desc: '回到史坎布雷的綠色矮人酒吧，向「烏里」打聽「下水道」與「法典」的線索。',
        goal: { type: 'ask', npc: 'uli', topic: '下水道|法典|線索' },
        done: '烏里壓低聲音指出：下水道大裂縫的獸人王達魯巴魯正暗中勾結黑暗勢力，而紅石城凱亞圖書館地底藏著封印藍達關鍵的《賽佛西絲法典》。',
        reward: { exp: 4000, gold: 1200 },
      },
      {
        title: '蕩平大裂縫',
        desc: '從史坎布雷冒險者之家往下進入下水道大裂縫，擊敗「獸人王・達魯巴魯」。',
        goal: { type: 'kill', target: 'orc-king', count: 1 },
        done: '達魯巴魯轟然倒下，史坎布雷地底的威脅暫告平息。快前往紅石城東側的法典地下迷宮取回《賽佛西絲法典》吧！',
        reward: { exp: 8000, pot: 2000, gold: 2500 },
      },
      {
        title: '尋回神人法典',
        desc: '深入紅石城法典地下迷宮取得《賽佛西絲法典》，交回凱亞神殿的「賽佛西絲公主」（give codex to selphysis）。',
        goal: { type: 'give', npc: 'selphysis', item: 'selphysis-codex' },
        done: '賽佛西絲公主捧起法典，神聖金光映亮大殿：「法典記載，欲破無門塔黑龍結界，必須先證明你無懼最高階魔導——去史坎布雷魔法塔閣樓擊敗鎮館的『老法師』吧！」',
        reward: { exp: 10000, pot: 2500, gold: 3000 },
      },
      {
        title: '魔法塔試煉',
        desc: '前往史坎布雷魔法塔閣樓，擊敗鎮館強者「老法師（Old mage）」。',
        goal: { type: 'kill', target: 'old-mage', count: 1 },
        done: '老法師收起法杖微微點頭，認可了你的實力。接下來必須前往西邊戰慄森林的德魯伊祭壇，清除玷汙自然聖地的「魯克大公」！',
        reward: { exp: 15000, pot: 3500, gold: 4500 },
      },
      {
        title: '淨化戰慄森林',
        desc: '前往戰慄森林德魯伊祭壇，討伐暗紅領主「魯克大公」。',
        goal: { type: 'kill', target: 'duke-luke', count: 1 },
        done: '魯克大公化作飛灰，自然之神歐瑪的祭壇重見天光。如今北境通道已經打通，直闖莫多拉地下城討伐「惡魔莫多拉」吧！',
        reward: { exp: 20000, pot: 4500, gold: 6000 },
      },
      {
        title: '血戰莫多拉',
        desc: '穿過浮冰港、惡魔迷宮與米羅西亞火焰泉，殺入莫多拉地下城擊敗「惡魔莫多拉」。',
        goal: { type: 'kill', target: 'modora', count: 1 },
        done: '莫多拉的煉獄黑炎熄滅了！火焰泉北邊的無門塔結界應聲洞開——黑暗之龍藍達就在塔頂！',
        reward: { exp: 28000, pot: 6000, gold: 9000 },
      },
      {
        title: '無門塔斬龍',
        desc: '登上米羅西亞火焰泉北方的「無門塔・瘋神神殿」，擊敗終極魔王「黑暗之龍・藍達」。',
        goal: { type: 'duel', target: 'landa', count: 1 },
        done: '太古魔龍藍達發出震天悲鳴，漆黑龍軀在火焰泉的赤光中崩解！無門塔外的孤風頓時化作晴空長風。回紅石城凱亞神殿向賽佛西絲公主覆命吧！',
        reward: { exp: 45000, pot: 10000, gold: 15000 },
      },
      {
        title: '萬王加冕',
        desc: '回到紅石城凱亞神殿，向「賽佛西絲公主」回報「萬王」結局。',
        goal: { type: 'ask', npc: 'selphysis', topic: '萬王|預言|結局' },
        done: '賽佛西絲公主在凱亞神壇前將「征服者之劍」鄭重授於你手——七國鐘聲齊鳴，傳說中的「萬王之王」已然降臨！',
        reward: { exp: 20000, gold: 10000, items: ['conqueror-sword'], title: '萬王之王' },
      },
    ],
    finale: '史坎布雷與紅石城的鐘聲響徹坦格拉美亞大陸，無門塔的陰霾煙消雲散。世人齊聲傳唱《傳說之歌》，銘記那位自火焰重生的「萬王之王」。',
    thanks: '萬王之王，紅石帝國與整個坦格拉美亞大陸永遠銘記你斬殺黑暗之龍藍達的功績！',
  },

  stories: [
    {
      id: 'w-kok-side-weapon',
      title: '摩亞達奪杖',
      giver: 'guts',
      topic: '兵器情報|神兵',
      min: 75,
      levels: '75–90',
      intro: '蓋茲把重劍往牆邊一靠，難得壓低了聲音：「我打了一輩子鐵，打得出好劍，卻打不出那種東西——摩亞達之塔裡多爾菲握著的邪龍杖。杖首那顆龍晶還在跳，像顆活的心臟。巫術士都想要它，去的人卻沒幾個回來。路怎麼走，酒吧的烏里最清楚。」',
      steps: [
        {
          title: '酒吧問路',
          desc: '從冒險者之家往東回時空魔法陣，往南進綠色矮人酒吧，問「烏里」摩亞達之塔的事（ask 烏里 about 摩亞達之塔）。',
          goal: { type: 'ask', npc: 'w-kok/uli', topic: '摩亞達之塔|摩亞達|廢墟' },
          done: '烏里晃著酒杯：「兩條路。出北門到大道往西，穿過戰慄森林再往北就是摩亞達廢墟，不過魯克大公在林子裡；或往北到浮冰港再往西，那裡有多利歐將軍。龍晶一亮，黑火龍就要撲出來了。」',
          reward: { exp: 6400, pot: 2000, gold: 2000 },
        },
        {
          title: '塔中黑火',
          desc: '從時空魔法陣往北到坦格拉美亞大道，往西穿過戰慄森林、往北進摩亞達廢墟・摩亞達之塔（或經浮冰港往西），擊敗「多爾菲」，小心邪龍炎爆。',
          goal: { type: 'kill', target: 'w-kok/dolfi', count: 1 },
          done: '多爾菲的魔袍在殘火中燒成灰，邪龍杖滾到你腳邊。杖首的龍晶跳了兩下，慢慢穩住，貼在掌心竟有些溫熱，彷彿正在打量它的新主人。',
          reward: { exp: 32000, pot: 8000, gold: 9600, items: ['w-kok/dragon-wand'] },
        },
        {
          title: '鐵砧旁覆命',
          desc: '帶著邪龍杖回到史坎布雷，從時空魔法陣往西進冒險者之家，向「蓋茲」覆命（ask 蓋茲 about 覆命）。',
          goal: { type: 'ask', npc: 'w-kok/guts', topic: '覆命|消息|回報' },
          done: '蓋茲接過杖端詳了好一陣，先搖頭又點頭：「這手工……我服了。不過杖是死的，人是活的，別讓它反過來用你。」他把杖還給你，掄起鐵鎚又敲了起來，火星濺得比平時都高。',
          reward: { exp: 6400, pot: 2000, gold: 2000 },
        },
      ],
      finale: '從那天起，綠色矮人酒吧多了一個新話題：摩亞達之塔的殘火熄了，邪龍杖換了主人。烏里說，這個消息他可以免費講。',
      thanks: '蓋茲把重劍往肩上一扛：「下回要闖無門塔，記得叫上我。」',
    },
    {
      id: 'w-kok-side-armor',
      title: '閣樓的破袍',
      giver: 'uli',
      topic: '防具情報|寶甲',
      min: 67,
      levels: '67–82',
      intro: '烏里朝東邊魔法塔的方向努努嘴：「全大陸最好的護甲長得像塊抹布——就是閣樓老法師身上那件破舊的長袍。每個禮拜都有人頂著一頭焦髮從塔上滾下來。想去？先找冒險者之家的佩兒，那些倒楣鬼都是她包紮的，她最清楚老頭的脾氣。」',
      steps: [
        {
          title: '包紮過的傷',
          desc: '從綠色矮人酒吧往北回時空魔法陣，再往西進冒險者之家，問「佩兒」魔法塔的事（ask 佩兒 about 魔法塔）。',
          goal: { type: 'ask', npc: 'w-kok/guide-peir', topic: '魔法塔|老法師|閣樓' },
          done: '佩兒嘆了口氣：「他總是先驅散你身上的護持，再落一道閃電，那是最痛的一下。定身對他沒用，別白費力氣。他舉杖唸長咒時，整座閣樓會下火雨。從魔法陣往東就是了，我先把繃帶備好。」',
          reward: { exp: 5760, pot: 1800, gold: 1800 },
        },
        {
          title: '閣樓試煉',
          desc: '從冒險者之家往東回時空魔法陣，再往東登上魔法塔閣樓，擊敗「老法師」。他會驅散護持再落雷，火雨波及全場，血量要隨時補滿。',
          goal: { type: 'kill', target: 'w-kok/old-mage', count: 1 },
          done: '老法師落在陣心咳了兩聲，竟自己脫下那件灰袍丟給你：「拿去，反正我也穿膩了。」袍子輕得像沒有重量，往身上一披，層層疊疊的古老符紋在布紋底下微微發亮。',
          reward: { exp: 28800, pot: 7200, gold: 8640, items: ['w-kok/worn-out-robe'] },
        },
        {
          title: '酒吧回報',
          desc: '穿著破舊的長袍從魔法塔閣樓往西回時空魔法陣，往南進綠色矮人酒吧，向「烏里」回報（ask 烏里 about 回報）。',
          goal: { type: 'ask', npc: 'w-kok/uli', topic: '覆命|消息|回報' },
          done: '烏里上下打量你身上的長袍，一口麥酒噴了出來：「老天，真讓你穿回來了！」他敲著桌子把整間酒吧的人都叫來看：「這消息值三桶黑麥酒——今晚我請客，你負責講故事。」',
          reward: { exp: 5760, pot: 1800, gold: 1800 },
        },
      ],
      finale: '魔法塔閣樓的燈還亮著，聽說老法師換了一件新灰袍，看起來一樣破。綠色矮人酒吧裡，你的名字被人掛在嘴邊講了一整晚。',
      thanks: '烏里舉起酒杯：「穿著那件袍子來喝酒的人，第一杯永遠記我帳上！」',
    },
    {
      id: 'w-kok-side-book',
      title: '骨廊餘生錄',
      giver: 'guide-peir',
      topic: '秘笈情報|武學秘笈',
      min: 81,
      levels: '81–96',
      intro: '佩兒從櫃檯下抽出一張舊地圖，輕聲說：「這是我送出去的最後一支隊伍。隊長出發前答應我，要把莫多拉怎麼出手全寫下來，帶回來留給新人。他們沒有回來，聽說那本手記被莫多拉擺在白骨王座上當戰利品。蓋茲替那支隊伍打過兵器，你先問問他。」',
      steps: [
        {
          title: '鐵匠的記憶',
          desc: '就在冒險者之家裡，向站在火爐邊的「蓋茲」打聽莫多拉地下城的事（ask 蓋茲 about 地下城）。',
          goal: { type: 'ask', npc: 'w-kok/guts', topic: '地下城|莫多拉|骨廊' },
          done: '蓋茲的鐵鎚停在半空：「那支隊伍的劍是我打的。後來我去收屍，只撿回幾截斷刃，手記攤在王座扶手上，我搆不著。從北門一路往北過浮冰港、惡魔迷宮，到火焰泉往東就是。牠雙角聚魔球時，快閃。」',
          reward: { exp: 6880, pot: 2150, gold: 2150 },
        },
        {
          title: '白骨王座',
          desc: '從時空魔法陣往北經大道、浮冰港、惡魔迷宮到米羅西亞・火焰泉，再往東進莫多拉地下城，擊敗「惡魔莫多拉」。牠雙角凝出魔球時就要閃。',
          goal: { type: 'kill', target: 'w-kok/modora', count: 1 },
          done: '莫多拉的黑炎熄滅，白骨王座塌了半邊。你在扶手的骨縫裡找到那本焦邊的手記，最後一頁只寫了半行字：「左邊，牠總是先踏左——」字跡在這裡斷了。',
          reward: { exp: 34400, pot: 8600, gold: 10320, items: ['w-kok/side-bone-diary'] },
        },
        {
          title: '帶回承諾',
          desc: '帶著骨廊餘生錄從莫多拉地下城一路往南回到史坎布雷，從時空魔法陣往西進冒險者之家，向「佩兒」回報（ask 佩兒 about 回報）。',
          goal: { type: 'ask', npc: 'w-kok/guide-peir', topic: '覆命|消息|回報' },
          done: '佩兒捧著手記看了很久，用指尖撫平捲起的頁角，才把它推回你面前：「他答應過要把這本東西留給後來的人。你就是後來的人，好好讀它，然後活著回來。」',
          reward: { exp: 6880, pot: 2150, gold: 2150 },
        },
      ],
      finale: '冒險者之家的牆上多了一個簽名，就寫在那支未歸隊伍的名字旁邊。佩兒說，這樣一來，他們的手記也算是送到了。',
      thanks: '佩兒微笑著遞來一張新地圖：「下一段路，也請平安回來喔。」',
    },

    {
      id: 'w-kok-alliance',
      title: '三族盟約・龍谷討伐',
      giver: 'selphysis',
      topic: '三族|盟約|龍谷|討伐',
      min: 180,
      levels: '180–275',
      intro: '賽佛西絲公主望向北方的天空，眉間帶著憂色：「龍之谷的龍焰又起了，紅龍與冰龍領主同時甦醒，黑暗之龍藍達的暗影也在無門塔外盤旋。百年前精靈、矮人與人類曾在月桂樹下立下三族盟約，如今盟約的封印正在鬆動。請你先去紅石城北面的精靈月光城，見一見精靈女王瑟蘭；再帶著矮人與聖光的援軍，一起前往龍谷。」',
      steps: [
        {
          title: '月華宮問誓',
          desc: '從紅石城凱亞神殿往北進入精靈月光城，經月華門、月泉廣場到月華宮，向「精靈女王 瑟蘭」詢問三族盟約（ask 瑟蘭 about 盟約）。',
          goal: { type: 'ask', npc: 'w-kok/elf-queen', topic: '三族|盟約|援軍|龍谷' },
          done: '精靈女王將權杖輕輕頓在白玉王階上，月華宮的月石隨之一亮：「精靈族從不背誓。月華衛士已在月華門集結；你再去矮人鐵爐堡與聖光騎士堡，讓三族的誓言重新響在同一道火線前。」',
          reward: { exp: 12000, pot: 3000, gold: 3000 },
        },
        {
          title: '鐵爐堡請錘',
          desc: '從月泉廣場往東沿溪畔林道過橋，進入矮人鐵爐堡，在鍛造王座向「矮人鍛造王 杜林」請求援軍（ask 杜林 about 盟約）。',
          goal: { type: 'ask', npc: 'w-kok/dwarf-king', topic: '三族|盟約|援軍|矮人' },
          done: '杜林把手中的戰鎚重重頓在鐵砧上，爐火濺起半丈高：「矮人的盟約刻在鐵上，鐵不爛，誓不滅！鐵爐堡的精銳隨後就到——你們先走，別讓龍焰燒進山谷。」',
          reward: { exp: 14000, pot: 3500, gold: 3600 },
        },
        {
          title: '大聖堂受祝',
          desc: '沿溪畔林道往北走上朝聖道，經白牆門進大聖堂，請「聖殿大主教 奧古斯丁」為遠征龍谷的三族勇士祝福（ask 奧古斯丁 about 祝福）。',
          goal: { type: 'ask', npc: 'w-kok/high-bishop', topic: '龍谷|盟約|祝福|聖光' },
          done: '大聖堂的七盞聖燭同時亮起，奧古斯丁在遠征者額前畫下聖光印記：「願光為你照見前路，也願你在龍焰中仍記得為何而戰。死靈塔的星盤也已照見龍焰，大法師馬爾斯在等你們。」',
          reward: { exp: 15000, pot: 4000, gold: 4200 },
        },
        {
          title: '越過龍骨關',
          desc: '從大聖堂往北穿過幽暗沼澤與死靈塔，登上龍之谷・龍骨關（enter 龍骨關）。龍骨上還留著百年前三族的盟約布條。',
          goal: { type: 'enter', room: 'w-kok/dragon-gate' },
          done: '巨大的龍骨橫亙在眼前，褪色的布條上仍能辨出月桂、鐵鎚與聖光三個徽記，以及「共守」二字。龍谷的熱風從峽谷深處撲面而來，帶著硫磺與龍焰的氣味。',
          reward: { exp: 16000, pot: 4000, gold: 4800 },
        },
        {
          title: '赤焰之主',
          desc: '踏入龍焰谷地，向東側岩臺的「紅龍領主 伊格尼斯」發起劇情檢定戰（duel 伊格尼斯）。牠的龍焰會留在地面，別在火縫上久站。',
          goal: { type: 'duel', target: 'w-kok/red-dragon-lord', count: 1 },
          done: '紅龍領主收攏雙翼，熾熱的吐息在谷壁上慢慢熄去。牠的豎瞳盯著你看了很久，終於低吼一聲讓開東側岩臺；西邊的寒霜卻在此時更濃了幾分。',
          reward: { exp: 24000, pot: 6000, gold: 7200 },
        },
        {
          title: '寒霜之主',
          desc: '轉向西側岩臺，向「冰龍領主 霜牙」發起劇情檢定戰（duel 霜牙）。冰稜與霜霧會封住退路，留意腳下的白霜。',
          goal: { type: 'duel', target: 'w-kok/ice-dragon-lord', count: 1 },
          done: '冰龍領主甩開覆滿白霜的長尾，寒霧在谷心散去。兩頭龍領主一左一右伏在岩臺上，竟同時朝無門塔的方向低鳴——黑暗之龍藍達的暗影，正從未門塔頂壓下來。',
          reward: { exp: 28000, pot: 7000, gold: 8400 },
        },
        {
          title: '三族終戰・藍達',
          desc: '沿原路回到米羅西亞・火焰泉北方的「無門塔・瘋神神殿」，向黑暗之龍「藍達」發起最後的劇情檢定戰（duel 藍達）。三族盟約能否重續，就看這一戰。',
          goal: { type: 'duel', target: 'w-kok/landa', count: 1 },
          done: '藍達的漆黑巨翼在無門塔頂收起，太古魔龍的怒吼化為一聲長長的嘆息。月光城的月桂、鐵爐堡的爐火與大聖堂的鐘聲同時響起——百年前的三族盟約，終於在龍谷的風裡重新燃起。',
          reward: { exp: 45000, pot: 12000, gold: 16000, title: '龍谷盟約者', items: ['common/comet-crystal', 'common/yuanying-fruit'] },
        },
      ],
      finale: '賽佛西絲公主在凱亞神殿前展開三族盟約的布條，精靈女王、矮人王與大主教的徽記在日光下並排發亮。藍達的暗影散去，龍谷的風重新帶著青草的味道。',
      thanks: '賽佛西絲公主微笑點頭：「三族盟約不是寫在布上的，是你們一起走過龍谷的腳印。坦格拉美亞會記得這一天。」',
    },

    {
      id: 'w-kok-second-warrior',
      title: '戰士二轉・狂戰試煉',
      giver: 'warrior-rank2',
      topic: '二轉|狂戰|戰士試煉',
      min: 120,
      levels: '120–160',
      intro: '戰士公會導師巴洛恩把一柄缺口戰斧放在桌上：「二轉不是換個稱號，是把你手上的斧頭變成你身體的一部分。想成為狂戰士，先問蓋茲什麼叫『勇氣』，再去試煉場接狂戰傀儡幾招。贏了，才算有資格。」',
      steps: [
        {
          title: '問蓋茲：何謂勇氣',
          desc: '在冒險者之家向「超魔劍王」蓋茲打聽二轉狂戰試煉（ask 蓋茲 about 狂戰）。',
          goal: { type: 'ask', npc: 'w-kok/guts', topic: '二轉|狂戰|試煉' },
          done: '蓋茲把巨劍往地上一插，火星濺了滿地：「勇氣不是不怕死，是怕得手發抖還把斧頭舉起來。去北邊試煉場，狂戰傀儡不會留手，你也別留。」',
          reward: { exp: 5000, pot: 1500, gold: 1200 },
        },
        {
          title: '狂戰傀儡試煉',
          desc: '從冒險者之家北面拱門進入公會試煉場，向「狂戰試煉傀儡」發起切磋（duel 狂戰試煉傀儡）；擊敗它才算通過勇氣試煉。',
          goal: { type: 'duel', target: 'w-kok/trial-warrior', count: 1 },
          done: '狂戰傀儡胸口的「勇氣」符文由赤轉白，雙臂的戰斧緩緩垂下。它退到試煉場邊，把一塊赤鐵徽記留在沙地上。',
          reward: { exp: 16000, pot: 4000, gold: 3600 },
        },
        {
          title: '向巴洛恩覆命',
          desc: '帶著剛通過的試煉回到冒險者之家，向戰士公會導師「巴洛恩」覆命（ask 巴洛恩 about 覆命）。',
          goal: { type: 'ask', npc: 'w-kok/warrior-rank2', topic: '覆命|二轉|完成' },
          done: '巴洛恩接過赤鐵徽記，用拇指抹去上面的沙：「從今天起，你的斧頭不再只是兵器。去把狂戰士的路走出來吧。」',
          reward: { exp: 6000, pot: 1800, gold: 1500, items: ['w-kok/kok-warrior-emblem'] },
        },
      ],
      finale: '戰士公會的火爐旁多了一面新的赤鐵徽記，巴洛恩說，那是下一位狂戰士的起點。',
      thanks: '巴洛恩拍了拍你的肩：「別忘了，狂戰士的力量不是用來發洩的，是用來替身後的人擋住什麼。」',
    },

    {
      id: 'w-kok-second-arcane',
      title: '法師二轉・大法師試煉',
      giver: 'arcane-rank2',
      topic: '二轉|秘法|法師試煉',
      min: 120,
      levels: '120–160',
      intro: '法師公會導師安東尼奧翻開一卷星塵咒文：「大法師不是背更多咒語，而是看得見咒語之間的空隙。先問克隆德維什麼叫『智慧』，再去試煉場破解秘法傀儡的節奏。記住，別和星塵硬碰硬。」',
      steps: [
        {
          title: '問克隆德維：何謂智慧',
          desc: '在冒險者之家向法師公會導師「克隆德維」打聽二轉秘法試煉（ask 克隆德維 about 秘法）。',
          goal: { type: 'ask', npc: 'w-kok/arcane-master', topic: '二轉|秘法|試煉' },
          done: '克隆德維把法杖輕輕一轉，杖尖的星塵凝成一個小小的漩渦：「智慧不是把所有咒文都塞進腦子，是知道哪一句該念、哪一句該留。秘法傀儡每三拍換一次咒，找出中間那一拍。」',
          reward: { exp: 5000, pot: 1500, gold: 1200 },
        },
        {
          title: '秘法傀儡試煉',
          desc: '從冒險者之家北面拱門進入公會試煉場，向「秘法試煉傀儡」發起切磋（duel 秘法試煉傀儡）；在它換咒的節奏裡贏下戰鬥。',
          goal: { type: 'duel', target: 'w-kok/trial-arcane', count: 1 },
          done: '秘法傀儡額間的「智慧」晶石停止旋轉，周圍的星塵咒文一圈圈散去。它抬手一揮，一塊星藍徽記落在沙地上。',
          reward: { exp: 16000, pot: 4000, gold: 3600 },
        },
        {
          title: '向安東尼奧覆命',
          desc: '帶著試煉成果回到冒險者之家，向法師公會導師「安東尼奧」覆命（ask 安東尼奧 about 覆命）。',
          goal: { type: 'ask', npc: 'w-kok/arcane-rank2', topic: '覆命|二轉|完成' },
          done: '安東尼奧接過星藍徽記，指尖在上面的星塵微微一劃：「你已經能看見咒語之間的空隙了。接下來，去把屬於大法師的星軌畫出來吧。」',
          reward: { exp: 6000, pot: 1800, gold: 1500, items: ['w-kok/kok-arcane-emblem'] },
        },
      ],
      finale: '魔法塔的星塵燈亮了一整夜，安東尼奧說，那是在替新的大法師指路。',
      thanks: '安東尼奧收起咒文卷：「記住，力量越大，越要知道什麼時候不該出手。」',
    },

    {
      id: 'w-kok-second-priest',
      title: '牧師二轉・大祭司試煉',
      giver: 'priest-rank2',
      topic: '二轉|聖職|牧師試煉',
      min: 120,
      levels: '120–160',
      intro: '牧師公會導師貝爾納把聖徽按在你掌心：「大祭司不是躲在後面唸禱文的人。你要能承受傷害，也要知道為什麼要替別人承受。先問羅得斯什麼叫『慈悲』，再去試煉場接受聖光傀儡的考驗。」',
      steps: [
        {
          title: '問羅得斯：何謂慈悲',
          desc: '在冒險者之家向牧師公會導師「羅得斯」打聽二轉聖職試煉（ask 羅得斯 about 聖職）。',
          goal: { type: 'ask', npc: 'w-kok/priest-master', topic: '二轉|聖職|試煉' },
          done: '羅得斯把手按在胸前的聖徽上：「慈悲不是替人擋下所有痛，而是讓人有力量自己站起來。聖光傀儡會先攻你，再試你會不會只顧自己；記住，防住，再還手。」',
          reward: { exp: 5000, pot: 1500, gold: 1200 },
        },
        {
          title: '聖光傀儡試煉',
          desc: '從冒險者之家北面拱門進入公會試煉場，向「聖光試煉傀儡」發起切磋（duel 聖光試煉傀儡）；在它的聖光攻勢下守住節奏並取勝。',
          goal: { type: 'duel', target: 'w-kok/trial-priest', count: 1 },
          done: '聖光傀儡胸口的「慈悲」符文由銳轉柔，殿中的白光慢慢收攏。它合十行了一禮，一塊銀白徽記輕輕落在你腳邊。',
          reward: { exp: 16000, pot: 4000, gold: 3600 },
        },
        {
          title: '向貝爾納覆命',
          desc: '帶著試煉成果回到冒險者之家，向牧師公會導師「貝爾納」覆命（ask 貝爾納 about 覆命）。',
          goal: { type: 'ask', npc: 'w-kok/priest-rank2', topic: '覆命|二轉|完成' },
          done: '貝爾納接過銀白徽記，在胸前畫了一個聖光印記：「你已經知道何時該擋、何時該出手。大祭司的道路，從這一刻起由你自己走。」',
          reward: { exp: 6000, pot: 1800, gold: 1500, items: ['w-kok/kok-priest-emblem'] },
        },
      ],
      finale: '大聖堂的鐘聲在遠方響了三下，貝爾納說，那是為新的大祭司鳴的。',
      thanks: '貝爾納把聖徽遞還給你：「光會照著你，也請你照著別人。」',
    },

    {
      id: 'w-kok-second-thief',
      title: '盜賊二轉・暗殺者試煉',
      giver: 'kok-thieves-rank2',
      topic: '二轉|暗影|盜賊試煉',
      min: 120,
      levels: '120–160',
      intro: '盜賊公會導師暗影把一柄薄如柳葉的短刃在指間轉了一圈：「暗殺者不是殺得最多的人，是最懂得什麼時候不出聲的人。先問夜梟什麼叫『機敏』，再去試煉場跟暗影傀儡玩一場誰先露破綻的遊戲。」',
      steps: [
        {
          title: '問夜梟：何謂機敏',
          desc: '在綠色矮人酒吧向盜賊公會導師「夜梟」打聽二轉暗影試煉（ask 夜梟 about 暗影）。',
          goal: { type: 'ask', npc: 'w-kok/thief-master', topic: '二轉|暗影|試煉' },
          done: '夜梟把酒杯往桌上一轉，杯底在木紋上滑了半圈卻沒發出半點聲音：「機敏不是跑得快，是讓對手以為你還在原地。暗影傀儡的刀從影子裡出來，你要比影子更早動。」',
          reward: { exp: 5000, pot: 1500, gold: 1200 },
        },
        {
          title: '暗影傀儡試煉',
          desc: '從綠色矮人酒吧往北回時空魔法陣，往西進冒險者之家，再由北面拱門進公會試煉場，向「暗影試煉傀儡」發起切磋（duel 暗影試煉傀儡）。',
          goal: { type: 'duel', target: 'w-kok/trial-thief', count: 1 },
          done: '暗影傀儡的身影在沙地上淡了一下，徹底停了下來。它關節間的「機敏」符紋閃了最後一閃，一塊黑鐵徽記悄無聲息地滑到你腳邊。',
          reward: { exp: 16000, pot: 4000, gold: 3600 },
        },
        {
          title: '向暗影覆命',
          desc: '帶著黑鐵徽記回到綠色矮人酒吧，向盜賊公會導師「暗影」覆命（ask 暗影 about 覆命）。',
          goal: { type: 'ask', npc: 'w-kok/kok-thieves-rank2', topic: '覆命|二轉|完成' },
          done: '暗影接過徽記，在指間一翻便消失無蹤：「你已經學會讓對手先露破綻。暗殺者的路沒有掌聲，只有活著回來的人才知道你走過。」',
          reward: { exp: 6000, pot: 1800, gold: 1500, items: ['w-kok/kok-thief-emblem'] },
        },
      ],
      finale: '綠色矮人酒吧的角落多了一個空杯，夜梟說，那是留給下一位暗殺者的位置。',
      thanks: '暗影的聲音從陰影裡傳來：「記住，最快的刀，是對手沒看見的那一把。」',
    },
  ],
};

// v80：w-kok side 尋寶線多樣化＋重複 Boss 去重（三族盟約終戰改黑龍守護者，主線藍達保持唯一）。
{
  const allLines = () => [zoneData.story, ...(zoneData.stories || [])].filter(Boolean);
  const lineOf = (id) => allLines().find((l) => l.id === id);
  const setLine = (id, patch) => { const l = lineOf(id); if (l) Object.assign(l, patch); };
  const addSpawn = (roomKey, npcKey) => {
    const r = zoneData.rooms?.[roomKey];
    if (!r) return;
    r.spawns ||= [];
    if (!r.spawns.some((s) => s && (s.npc === npcKey || s.npc === `w-kok/${npcKey}`))) r.spawns.push({ npc: npcKey, max: 1 });
  };

  Object.assign(zoneData.items, {
    'dragon-crystal-dust': { name: '邪龍晶粉', ids: ['dragon crystal dust', 'dragon dust', '邪龍晶粉', '晶粉'], unit: '包', type: 'misc', value: 2000, weight: 1, desc: '從龍焰谷地焦黑龍骨上刮下的細粉，在暗處會自行發出幽藍微光。蓋茲說，想重鑄摩亞達之杖，得靠它壓住杖裡那頭邪龍的凶性。' },
    'arcane-thread': { name: '星紋法線', ids: ['arcane thread', 'star thread', '星紋法線', '法線'], unit: '束', type: 'misc', value: 2200, weight: 1, desc: '以星光與蠶絲交織成的細線，摸起來冰涼柔韌，在火光下會浮現細小的星紋；它是縫合老法師那件舊法袍的唯一材料。' },
  });

  Object.assign(zoneData.npcs, {
    'tower-warden': {
      name: '魔法塔守衛 星塵', title: '魔法塔・殘星守衛',
      ids: ['tower warden', 'xingchen', '星塵', '魔法塔守衛', '魔法塔守衛 星塵'], gender: 'male', level: 180,
      desc: '一名披著深藍星紋法袍的守衛，臉上蒙著半透明的星紗，手中托著一盞懸浮的銀燈。他原是魔法塔閣樓的掃階學徒，老法師離去後仍守著那件舊法袍與滿地散落的法術筆記，一守就是幾十年。',
      flags: ['elite', 'spar'], skills: { spells: 180, parry: 170, force: 180, dodge: 165, unarmed: 150 },
      enable: { spells: 'spells', parry: 'parry', force: 'force' },
      abilities: [
        { name: '殘星閃', kind: 'damage', mult: 2.5, chance: 0.16, msg: '$N托起銀燈，燈芯裡迸出一點慘白星光，拖著細長尾焰直射$n的$l！' },
        { name: '法線纏縛', kind: 'busy', rounds: 2, chance: 0.1, msg: '$N指尖一彈，數道星紋法線自袖中飛出，像活蛇般纏住$n的手腳！' },
      ],
      drops: [{ item: 'arcane-thread', chance: 0.5 }, { item: 'common/neili-pill', chance: 0.35 }, { item: 'common/jindan-pill', chance: 0.04 }],
      chat: { chance: 0.03, lines: ['老法師留下的法袍，不是誰都能穿。', '星燈不滅，閣樓便還在。'] },
    },
    'bone-warden': {
      name: '白骨王座守衛 骸骨', title: '白骨王座・最後守衛',
      ids: ['bone warden', 'haigu', '骸骨', '白骨王座守衛', '白骨王座守衛 骸骨'], gender: 'male', level: 200,
      desc: '莫多拉地下城最深處的守衛，披著一件以獸骨片編成的蒼白長甲，臉上戴著半副骷髏面具。他並非亡靈，而是自願留在白骨王座前守著主人遺物的最後一名侍從；歲月把他的聲音磨得沙啞，骨甲卻仍擦得發亮。',
      flags: ['elite', 'spar'], skills: { blade: 200, parry: 195, force: 200, dodge: 180, unarmed: 180 },
      enable: { blade: 'blade', parry: 'parry', force: 'force' }, weapon: 'common/steel-saber',
      abilities: [
        { name: '骨甲衝撞', kind: 'damage', mult: 2.6, chance: 0.16, msg: '$N肩甲一沉，整副骨甲像一頭白獸般撞向$n，骨片摩擦發出令人牙酸的聲響！' },
        { name: '白骨震懾', kind: 'busy', rounds: 2, chance: 0.1, msg: '$N低吼一聲，白骨面具後透出兩點幽光，$n只覺一股寒意順著背脊爬上來！' },
      ],
      drops: [{ item: 'common/neili-pill', chance: 0.35 }, { item: 'common/jindan-pill', chance: 0.04 }],
      chat: { chance: 0.03, lines: ['王座空了，可守衛還在。', '主人留下的日記？……你打贏我，我便帶你去看。'] },
    },
    'black-dragon-warden': {
      name: '黑龍守護者 冥淵', title: '龍焰谷地・黑龍將',
      ids: ['black dragon warden', 'mingyuan', '冥淵', '黑龍守護者', '黑龍守護者 冥淵'], gender: 'male', level: 275,
      desc: '龍焰谷地深處的黑甲守護者，盔上兩支彎角如黑曜石般泛著幽光，手中一柄長戟拖在地上，劃出長長的焦痕。他是黑暗之龍・藍達以龍血與黑焰塑成的守護者，替藍達守著龍焰谷地的最後一道關隘；只要他還在，任何想踏入龍焰谷地的人都要先問過那柄長戟。',
      flags: ['boss', 'spar'], skills: { blade: 275, parry: 270, force: 275, dodge: 255, unarmed: 250 },
      enable: { blade: 'blade', parry: 'parry', force: 'force' }, weapon: 'common/steel-saber',
      abilities: [
        { name: '黑焰龍戟', kind: 'damage', mult: 2.9, chance: 0.16, charge: true, warn: '$N的長戟拖過地面，漆黑龍焰順著戟刃攀上來，整座龍骨關的空氣都被燒得扭曲……', msg: '$N踏步刺出長戟，黑焰如龍般順著戟鋒撲向$n的$l！' },
        { name: '龍骨壁壘', kind: 'heal', amount: 0.1, below: 0.5, chance: 0.18, msg: '$N將長戟插入地面，黑焰沿著龍骨關的石壁蔓延，替他補回一部分傷勢！' },
      ],
      drops: [{ item: 'common/comet-core', chance: 0.5 }, { item: 'common/neili-pill', chance: 0.35 }],
      chat: { chance: 0.02, lines: ['藍達大人的龍焰，不是你們這些人能熄滅的。', '*長戟上的黑焰呼地一漲，映得角盔一片幽紅。'] },
    },
  });

  addSpawn('redstone-gate', 'tower-warden');
  addSpawn('trial-ground', 'bone-warden');
  addSpawn('dragon-gate', 'black-dragon-warden');

  setLine('w-kok-side-weapon', {
    intro: '蓋茲把一柄燒得半熔的符文彎刀往鐵砧上一放，搖了搖頭：「多爾菲那時在塔裡玩黑火，這柄摩亞達之杖被他用邪龍晶粉餵得凶性大發；要重鑄，得用純一點的邪龍晶粉壓住它。你去問問烏里，他在綠色矮人酒吧裡藏了不少塔裡帶出來的東西。」',
    steps: [
      {
        title: '酒吧問路', desc: '從冒險者之家往綠色矮人酒吧，問「烏里」摩亞達之塔與邪龍晶粉的事（ask 烏里 about 摩亞達之塔）。',
        goal: { type: 'ask', npc: 'w-kok/uli', topic: '摩亞達之塔|摩亞達|廢墟' },
        done: '烏里從吧台底下摸出一個小皮袋，倒出一撮泛著幽藍微光的細粉：「這是從龍焰谷地焦骨上刮下來的，比多爾菲塔裡那些雜粉純多了。拿去給蓋茲，這一下他的鐵砧該不會再被黑火燒穿了。」',
        reward: { exp: 6400, pot: 2000, gold: 2000, items: ['w-kok/dragon-crystal-dust'] },
      },
      {
        title: '邪龍晶粉', desc: '你已從烏里手中取得邪龍晶粉，帶著它回冒險者之家（collect 會自動認列）。',
        goal: { type: 'collect', item: 'w-kok/dragon-crystal-dust', count: 1 },
        done: '皮袋裡的晶粉透出細細藍光，像是一小撮被鎖住的龍焰。',
      },
      {
        title: '鐵砧旁覆命', desc: '回到史坎布雷・冒險者之家，把邪龍晶粉交給鐵匠蓋茲（give 蓋茲 邪龍晶粉）。',
        goal: { type: 'give', npc: 'w-kok/guts', item: 'w-kok/dragon-crystal-dust' },
        done: '蓋茲把晶粉均勻撒進爐火，火舌頓時由赤轉藍，又被他一錘一錘敲回赤色。他夾起重鑄好的摩亞達之杖，杖頭寶石裡那頭邪龍的凶光平靜下來，像睡著了：「好了，這回它是根法杖，不是一頭會咬人的野獸。」',
        reward: { exp: 38400, pot: 10000, gold: 11600, items: ['w-kok/dragon-wand'] },
      },
    ],
    finale: '綠色矮人酒吧那晚多了一輪酒。蓋茲把重鑄的摩亞達之杖插在爐邊，說等它哪天又鬧脾氣，他再免費敲它兩錘。',
    thanks: '蓋茲拍了拍你的肩：「冒險者之家的大門永遠開著，缺了兵器也別客氣！」',
  });

  setLine('w-kok-side-armor', {
    intro: '烏里把一杯麥酒推到你面前，壓低聲音：「老法師那件法袍，可不是普通貨色。他走後，閣樓那位星塵小學徒還守著；那孩子認死理，你硬闖他只會跟你拼命。佩兒以前常去給他送飯，曉得怎麼讓他肯聽你說話。你先去問問她，順便帶束星紋法線——那件袍子的裂口，得靠它縫。」',
    steps: [
      {
        title: '包紮過的傷', desc: '在冒險者之家向新手指導員「佩兒」打聽魔法塔與星塵的事（ask 佩兒 about 魔法塔）。',
        goal: { type: 'ask', npc: 'w-kok/guide-peir', topic: '魔法塔|老法師|閣樓' },
        done: '佩兒從醫藥箱裡取出一束星紋法線，遞到你手上：「星塵是個好孩子，只是太念舊。你帶著這束線去找他，他看見線，就知道老法師沒有被人忘了。他如今守在紅石城凱亞神殿前，替老法師看著那件法袍。」',
        reward: { exp: 5760, pot: 1800, gold: 1800, items: ['w-kok/arcane-thread'] },
      },
      {
        title: '星紋法線', desc: '你已從佩兒手中取得星紋法線，帶著它去紅石城・凱亞神殿前找星塵（collect 會自動認列）。',
        goal: { type: 'collect', item: 'w-kok/arcane-thread', count: 1 },
        done: '星紋法線在日光下浮起一層淡淡的銀紋，像是把一段舊時光縫在了掌心。',
      },
      {
        title: '殘星試煉', desc: '到紅石城・凱亞神殿前，與魔法塔守衛「星塵」切磋（duel 星塵；fight／切磋）。他手中的銀燈會引星芒，先穩住腳步。',
        goal: { type: 'duel', target: 'w-kok/tower-warden', count: 1 },
        done: '星塵手中的銀燈漸漸黯淡，他看著你掌中那束星紋法線，眼眶微微發紅。半晌，他摘下臉上的星紗，從身後取出疊得整整齊齊的舊法袍：「老法師說，若有一天有人帶著這束線來，便把法袍交給他。你接住星燈了，也接住它吧。」',
        reward: { exp: 34560, pot: 9000, gold: 10440, items: ['w-kok/worn-out-robe'] },
      },
    ],
    finale: '紅石城神殿前，星塵把銀燈重新點亮。他說那件法袍有了新主人，老法師留在閣樓的燈，也該換他來點了。',
    thanks: '烏里舉起麥酒大笑：「好小子，老法師那件破袍子，總算沒被埋在灰裡！」',
  });

  setLine('w-kok-side-book', {
    intro: '佩兒合上記錄本，輕聲說：「莫多拉地下城的白骨王座前，還守著一位叫骸骨的侍從；據說他替主人保存著一本《骨邪日記》，裡頭記著地下城最深處的祕密。蓋茲以前替那副骨甲磨過刀，你去問他，該怎麼讓骸骨肯開口。」',
    steps: [
      {
        title: '鐵匠的記憶', desc: '在冒險者之家問鐵匠「蓋茲」地下城與骸骨的事（ask 蓋茲 about 地下城）。',
        goal: { type: 'ask', npc: 'w-kok/guts', topic: '地下城|莫多拉|骨廊' },
        done: '蓋茲放下鐵鎚，想了想：「骸骨那傢伙啊……他只認骨甲與刀。你若要見他，得先到公會試煉場去，他現在替公會守著那些試煉傀儡。他是個死腦筋，你若能在試煉場勝過他，他便會把主人留下的日記交給你。」',
      },
      {
        title: '公會試煉場', desc: '從冒險者之家往公會試煉場，去見白骨王座守衛「骸骨」。',
        goal: { type: 'enter', room: 'w-kok/trial-ground' },
        done: '試煉場的風捲起細沙，四具試煉傀儡靜立在一旁；骸骨披著骨甲站在場心，手中厚背刀斜斜指地，像在等你開口。',
      },
      {
        title: '白骨王座', desc: '在公會試煉場與白骨王座守衛「骸骨」切磋（duel 骸骨；fight／切磋）。他的骨甲能回震，別被拖入久戰。',
        goal: { type: 'duel', target: 'w-kok/bone-warden', count: 1 },
        done: '骸骨退了一步，骨甲上的刀痕又多了兩道。他沉默地解下腰間一只以獸骨封口的皮囊，取出泛黃的日記，雙手遞來：「主人說過，能勝過這副骨甲的人，便有資格讀它。拿去吧……別讓白骨王座的故事，隨我一起埋在土裡。」',
        reward: { exp: 41280, pot: 10750, gold: 12470, items: ['w-kok/side-bone-diary'] },
      },
    ],
    finale: '試煉場的風停了。骸骨把刀插回骨鞘，對著空無一人的白骨王座方向微微躬身，像完成了一場遲了很多年的交差。',
    thanks: '佩兒在你的冒險記錄上添了一筆，笑得很輕：「骸骨肯把日記交給你，說明他終於肯放下啦。」',
  });

  // 三族盟約終戰：改打龍骨關的黑龍守護者，主線的黑暗之龍・藍達保持唯一。
  {
    const l = lineOf('w-kok-alliance');
    const i = l?.steps?.findIndex((s) => s.goal?.target === 'w-kok/landa') ?? -1;
    if (i >= 0) {
      l.steps[i] = {
        ...l.steps[i],
        title: '三族終戰・黑龍',
        desc: '從龍焰谷地退回龍骨關，與黑暗之龍座下的黑龍守護者「冥淵」決一死戰（duel 冥淵；fight／切磋）。他是藍達最後的屏障，打敗他，三族盟約才算真正立下。',
        goal: { type: 'duel', target: 'w-kok/black-dragon-warden', count: 1 },
        done: '冥淵的長戟重重插進龍骨關的石地，戟上黑焰寸寸熄滅。他單膝跪地，角盔後的聲音沙啞：「藍達大人的龍焰……終究還是滅了。去吧，龍谷的風，從今往後屬於你們三族。」黑龍守護者倒下後，龍焰谷地的黑煙散開，露出久違的晴空。',
        reward: { ...(l.steps[i].reward || {}), exp: (l.steps[i].reward?.exp || 0) + 12000, pot: (l.steps[i].reward?.pot || 0) + 3000, gold: (l.steps[i].reward?.gold || 0) + 3000 },
      };
    }
  }
}

applyRouteFixes('w-kok', zoneData);
export default zoneData;

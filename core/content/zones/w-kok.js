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
      desc: '所有坦格拉美亞傳奇的起點！原木長桌旁掛滿戰士、法師、牧師與游擊兵的轉職徽章，牆上留著創世先賢「餅乾超人」與歷代英雄的簽名。新手指導員佩兒正在櫃檯旁微笑迎客，角落火爐邊站著威名赫赫的「超魔劍王」蓋茲，替遠征者打造兵甲。地板一角有道鐵蓋階梯往下，通往危機四伏的史坎布雷下水道。東邊回到時空魔法陣。',
      exits: { east: 'entry', down: 'sewer' },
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
      desc: '赤紅巨岩砌成的紅石帝國城門莊嚴巍峨，城內正中聳立著大地之神「凱亞（Kaia）」的黃金圓頂神殿。身披聖潔白甲的紅石帝國公主、大地之神神人「賽佛西絲（Selphysis）」正佇立神壇之前，眉宇間閃耀著永不屈服的堅毅光輝。東邊石廊通往戒備森嚴的凱亞圖書館法典迷宮，西邊回大道。',
      exits: { west: 'north-gate', east: 'codex-maze' },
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
      flags: ['boss', 'aggressive'],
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
  },

  items: {
    'selphysis-codex': {
      name: '《賽佛西絲法典》',
      ids: ['selphysis codex', 'codex', '賽佛西絲法典', '法典'],
      unit: '卷',
      desc: '紅石帝國凱亞神殿秘藏的聖潔典籍，羊皮封面上烙印著大地之神凱亞的黃金紋章，記載著封印魔界黑暗之龍藍達的古老儀軌與萬王預言。',
      type: 'misc',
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
        goal: { type: 'kill', target: 'landa', count: 1 },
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
  ],
};

applyRouteFixes('w-kok', zoneData);
export default zoneData;

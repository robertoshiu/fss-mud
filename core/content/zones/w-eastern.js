export default {
  id: 'w-eastern',
  name: '異界・東方故事',
  reset: 900,
  world: { key: 'eastern', name: '東方故事', levels: '15–45', homage: '東方故事' },

  rooms: {
    'entry': {
      name: '天朝觀渡亭',
      desc: '光門在身後緩緩合攏，你站在一座古雅的八角亭裡。四根亭柱刻著四方風物：諾頓大陸的騎士盾徽、天朝帝國的金色烏鴉圖騰、謫仙島的紙垂、以及黑暗大陸的混沌裂紋。亭下石階通往雪亭鎮老榕樹廣場，隱約傳來飲風客棧的說書聲與遠方渡口號角。用 portal home 可以回到萬界星門。',
      exits: { down: 'ferry' },
      flags: ['water', 'portal', 'safe'],
      spawns: [{ npc: 'adventurer', max: 1 }],
      details: {
        '亭柱|柱子|圖騰': '金色烏鴉是天朝始祖商句與太陽神金烏的圖騰；另三柱分別刻著諾頓遠風鎮、謫仙島與陰間地氣塔的異象。',
        '石階|廣場': '石階往下便是天朝江湖起點「雪亭鎮」的老榕樹廣場。',
      },
    },

    'ferry': {
      name: '雪亭鎮・老榕樹廣場',
      desc: '雪亭鎮中央的青石廣場寬闊熱鬧，一株百年老榕樹下放著一口著名的「大水缸」，傳說江湖俠客總愛把多餘的兵器甲冑投入缸裡供新人自取。廣場一角掛著紙糊燈籠，上書「飲風客棧」，旁題「莊思啞題」四字。四方官道與渡口向外延伸：西赴諾頓大陸遠風鎮、東入天朝喬陰與封山、北登謫仙島、南渡黑暗大陸。石階往上回到觀渡亭。',
      exits: { up: 'entry', west: 'west-road', east: 'east-town', north: 'isle-pier', south: 'nether-shore' },
      flags: ['inn', 'outdoor', 'safe'],
      spawns: [{ npc: 'sage', max: 1 }, { npc: 'merchant', max: 1 }],
      details: {
        '大水缸|水缸|老榕樹': '這口大水缸是無數天朝初入江湖之人的回憶，缸沿磨得油亮，水面倒映著四方星象。',
        '飲風客棧|燈籠|招牌': '門口一串紙糊燈籠隨風搖擺，寫著「飲風客棧」——即使身無分文，也歡迎進來聊天聽書、喝西北風。',
      },
    },

    'west-road': {
      name: '諾頓大陸・遠風鎮大道',
      desc: '穿過西方海渡，眼前是東方故事最古老的西幻大地「諾頓大陸」。遠風鎮外的石板大道穿過麥田，里程石指著諾達尼亞城與精靈村的方向。田埂與灌木間不時竄出矮小的綠皮哥布林與野豬人，咯咯怪笑著四處劫掠。東邊回雪亭鎮，西邊通往諾達尼亞城。',
      exits: { east: 'ferry', west: 'castle-yard' },
      flags: ['outdoor'],
      spawns: [{ npc: 'goblin', max: 2 }],
      details: {
        '里程石': '石碑刻著「遠風鎮 → 諾達尼亞城」，底下有人留字：「深淵廳的闇天使極難對付，小心猜謎！」',
      },
    },

    'castle-yard': {
      name: '諾達尼亞城前庭',
      desc: '諾頓大陸名城「諾達尼亞城」城門半掩，石板上留著漆黑焦痕。前庭一角支起行醫帳篷，天朝龍圖丹派的醫師正在替受傷的冒險者煎藥療傷。北邊是聖騎士駐守的大廳，東邊回到遠風鎮大道。',
      exits: { east: 'west-road', north: 'castle-hall' },
      flags: ['outdoor'],
      spawns: [{ npc: 'healer', max: 1 }],
      details: {
        '帳篷|傷兵': '傷兵身上的傷痕纏繞著深淵魔氣，醫師正以針灸與金創藥為其拔毒。',
      },
    },

    'castle-hall': {
      name: '聖騎士大廳',
      desc: '高聳的石砌大廳裡掛著諾頓騎士團的銀藍旗幟，火炬映照出斑駁盾徽。大廳盡頭一道鐵柵門通往地底的「死亡迷宮・深淵廳」，據說昔日《失落的封印》中鎮守弗雷斯印的闇天使正盤踞其下。南邊回到前庭。',
      exits: { south: 'castle-yard', down: 'castle-crypt' },
      spawns: [{ npc: 'knight', max: 1 }],
      details: {
        '鐵柵門|深淵廳': '鐵柵後冷風呼嘯，隱約傳來闇天使戲謔的低笑。',
      },
    },

    'castle-crypt': {
      name: '死亡迷宮・深淵廳',
      desc: '沿石階深入地底，眼前是諾頓大陸最凶險的死亡迷宮深淵廳。四壁刻滿「Lilia」女王的古老銘文，正中央黑焰繚繞，一雙巨大的漆黑羽翼在暗影中舒展——正是《失落的封印》中名震諾頓的「闇天使 亞奇芬德」。往上退回聖騎士大廳。',
      exits: { up: 'castle-hall' },
      spawns: [{ npc: 'west-boss', max: 1 }],
      details: {
        '銘文|黑焰': '銘文記載著弗雷斯印與上古封印之秘，黑焰之中隱隱閃耀著青銅印記的光芒。',
      },
    },

    'east-town': {
      name: '天朝・喬陰縣街',
      desc: '離開雪亭鎮向東，來到天朝武林重鎮「喬陰縣」。青石長街兩旁是金水客棧、算命攤與酒肆，三教九流匯聚於此。街角陰影裡，來自亂葬崗瑯夷派的盜賊宗師正冷冷打量過往俠客。東邊林道通往老松林與封山，西邊回雪亭鎮。',
      exits: { west: 'ferry', east: 'east-stair' },
      flags: ['outdoor'],
      spawns: [{ npc: 'rogue', max: 1 }],
      details: {
        '金水客棧|算命攤': '算命先生低聲說道：「三百年前皇叔砍倒聖木取出穿靈劍，侮天鬼元神早晚要重臨天朝啊……」',
      },
    },

    'east-stair': {
      name: '老松林山道',
      desc: '喬陰縣以東是古松參天的老松林，盤山石道蜿蜒而上。林間不時傳來山鬼「赤魈」與老松寨山賊的怪叫，松枝上掛著幾縷撕碎的鏢旗。往上是封山與白象寺交界的禪院，往西回喬陰縣。',
      exits: { west: 'east-town', up: 'east-temple' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'imp', max: 2 }],
      details: {
        '古松|松林': '松林深處曾是虎刀門與老松寨交鋒之地，樹幹上刀痕猶新。',
      },
    },

    'east-temple': {
      name: '封山劍廬・白象禪院',
      desc: '半山平台上，封山劍派的劍廬與護國名剎白象寺比鄰而居。院前香煙裊裊、劍氣清越，白象寺方丈無念大師與封山派掌門柳東蘆正對弈議事，商討雪吟莊魚鐵山勾結妖魔的野心。再往上便是寒霜蔽頂的雪吟莊，往下回老松林。',
      exits: { down: 'east-stair', up: 'east-peak' },
      flags: ['outdoor'],
      spawns: [{ npc: 'monk', max: 1 }, { npc: 'liuh', max: 1 }],
      details: {
        '劍廬|蔑天劍': '劍廬壁上懸著封山鎮派神兵「蔑天劍」的拓印，寒意森然。',
      },
    },

    'east-peak': {
      name: '雪吟莊・天邪殿',
      desc: '穿過雲霧登上峰頂，氣勢森嚴的「雪吟莊」傲立寒風之中。大殿前燃著詭異天邪妖火，莊主魚鐵山負手而立，周身滾動著源自天邪國的狂暴內勁，妄圖奪取穿靈殘印稱霸天朝武林。往下回到封山劍廬。',
      exits: { down: 'east-temple' },
      flags: ['outdoor'],
      spawns: [{ npc: 'east-boss', max: 1 }, { npc: 'imp', max: 1 }],
      details: {
        '天邪殿|妖火': '殿心供著一枚散發白鏈劍氣的古印，正是鎮壓侮天鬼的「穿靈殘印」。',
      },
    },

    'isle-pier': {
      name: '謫仙島渡口',
      desc: '自雪亭鎮向北乘舟，登上和風韻味濃厚的「謫仙島」。渡口旁立著著名的和平紀念碑，遠處可見龍門客棧與成片櫻桃林，海風吹過，風鈴清響不絕。往北通往島上茅山靈雲道觀，往南回雪亭鎮。',
      exits: { south: 'ferry', north: 'isle-shrine' },
      flags: ['water', 'outdoor'],
      details: {
        '和平紀念碑|龍門客棧': '紀念碑上刻著早年東方故事開站先賢的事蹟，見證四大洲交會的歷史。',
      },
    },

    'isle-shrine': {
      name: '靈雲道觀',
      desc: '石階頂端矗立著一座融合道門符籙與謫仙古風的道觀——「靈雲觀」。觀內供奉茅山祖師與五雷神牌，觀主林正陽手持桃木拂塵，正以「茅山五雷術」鎮壓從棄劍石滲來的暴戾雷煞。南邊回渡口，東邊入桃林竹徑。',
      exits: { south: 'isle-pier', east: 'isle-bamboo' },
      flags: ['outdoor'],
      spawns: [{ npc: 'mage', max: 1 }],
      details: {
        '五雷神牌|道觀': '靈雲觀的「上五雷」術法名震天朝，能為武者加持護體雷罡。',
      },
    },

    'isle-bamboo': {
      name: '幽篁桃林',
      desc: '桃林與翠竹交錯成蔭，小徑上散落著無數刀劈劍削的竹節。林間棲息著受魔氣侵染的謫仙妖鴉天狗，錫杖叮噹作響，見人便撲。西邊回靈雲道觀，北邊登上天山棄劍石。',
      exits: { west: 'isle-shrine', north: 'isle-cliff' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tengu', max: 2 }],
      details: {
        '竹節|切口': '整齊如鏡的刀口還殘留著凌厲電光，絕非凡手所為。',
      },
    },

    'isle-cliff': {
      name: '天山・棄劍石',
      desc: '桃林盡頭接連極北絕崖「棄劍石」，斷崖直插雲海，紫電在烏雲間遊走。崖邊插滿歷代劍客遺下的名刃，謫仙島傳說武將「神我人將軍」盤坐石前，鬼面寒甲紋絲不動，身側嵌著蘊含空間劍意的「旋芒劍印」。南邊退回幽篁桃林。',
      exits: { south: 'isle-bamboo' },
      flags: ['outdoor'],
      spawns: [{ npc: 'isle-boss', max: 1 }],
      details: {
        '棄劍石|名刃': '巨石上刻著「絕聖棄智」四字，與上古神劍「旋芒」的奧義遙相呼應。',
      },
    },

    'nether-shore': {
      name: '黑暗大陸・地下河岸',
      desc: '南方小舟穿過無盡黑暗，靠上「黑暗大陸」與陰間交界的地下河岸。岸邊骨砂冰冷，水面漂著幽藍鬼燈，披著殘破冥甲的酆都鬼卒手持判官斧來回巡邏。北邊乘舟回雪亭鎮，南邊進入丱天樹荒原。',
      exits: { north: 'ferry', south: 'nether-field' },
      flags: ['water', 'outdoor'],
      spawns: [{ npc: 'bone-soldier', max: 2 }],
      details: {
        '鬼燈|骨砂': '河對岸隱約可見矮人廢墟與地府關隘的輪廓。',
      },
    },

    'nether-field': {
      name: '亂葬崗・丱天樹下',
      desc: '陰風呼號的荒原正中聳立著一株遮蔽蒼穹的枯死巨木——「丱天樹」。樹冠間盤旋著無數哀嚎鬼火與孤魂野鬼，樹根裂開一道深不見底的地府峽谷，谷底傳出令大地顫抖的沉重魔息。北邊回地下河岸，往下（down）進入地獄地氣塔。',
      exits: { north: 'nether-shore', down: 'nether-abyss' },
      flags: ['outdoor'],
      spawns: [{ npc: 'bone-soldier', max: 1 }, { npc: 'ghost-fire', max: 2 }],
      details: {
        '丱天樹|樹根': '據說丱天樹連結著陰間與混沌界，唯有擊敗地氣塔的守關怪人才能踏入最深處。',
      },
    },

    'nether-abyss': {
      name: '地獄・地氣塔',
      desc: '陰間峽谷深處矗立著陰森高聳的「地氣塔」。塔內魔氣沖天，地靈「域摩」的古老祭痕斑駁可見。一名身披漆黑斗篷、手持「離玄光熾」與「封神寶鏡」的神秘「黑袍怪人」傲立塔心，擋在通往混沌封印殿的巨門之前。往上回丱天樹，南邊便是混沌封印殿。',
      exits: { up: 'nether-field', south: 'demon-hall' },
      flags: ['outdoor'],
      spawns: [{ npc: 'nether-boss', max: 1 }, { npc: 'ghost-fire', max: 1 }],
      details: {
        '地氣塔|巨門': '黑門上刻著上古始祖寒於氏與十三靈的封印陣紋，四個印槽正等待四印歸位。',
      },
    },

    'demon-hall': {
      name: '混沌封印殿',
      desc: '黑門之後是天地初分時的混沌古殿，斷裂的聖木巨樁插在殿心，漆黑妖氣如潮水翻湧。三百年前因皇叔於蘭淳焉拔走「穿靈」寶劍而脫困的上古終極妖魔「侮天鬼」正盤踞於此，無頭魔軀燃起混沌黑焰，誓要吞滅整個天朝與四洲大地！北邊是來時的地氣塔。',
      exits: { north: 'nether-abyss' },
      spawns: [{ npc: 'demon-lord', max: 1 }],
      details: {
        '聖木|斷樁': '曾棲息金色烏鴉的太古聖木被攔腰砍斷，切口至今仍冒著漆黑混沌妖煙。',
      },
    },
  },

  npcs: {
    'adventurer': {
      name: '安惜迩',
      title: '雪亭錢莊東家',
      ids: ['annihilator', 'an xier', 'adventurer', '安惜迩', '東家'],
      desc: '一位神態悠然的中年文士，腰掛一柄樸素短劍與帳本，笑眯眯地站在亭邊俯視著雪亭鎮的燈火。江湖上人稱雪亭錢莊老闆安惜迩，卻很少有人知道，他正是開創東方故事與天朝帝國一切法則的傳奇化身。',
      gender: 'male',
      level: 100,
      flags: ['spar', 'nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '少年，望著天上的浮雲，你的心思是不是也跟著飛起來了？',
          '雪亭鎮老榕樹下的大水缸，永遠留給初出茅廬的俠客。',
          '下面廣場的於蘭兼毅盟主正在尋找有緣人，去問問他「四印」與「侮天鬼」的事吧。',
        ],
      },
      ask: {
        '東方故事|四洲|天朝|這裡': '這裡交會了東方故事的諾頓大陸、謫仙島、黑暗大陸，以及一千年前的天朝帝國雪亭鎮與江湖諸派。',
        '於蘭兼毅|盟主|任務|委託': '武林盟主於蘭兼毅就在下面老榕樹廣場，你問他「四印」或「侮天鬼」，他會把寒於氏封魔的始末告訴你。',
        '飲風客棧|大水缸': '飲風客棧的燈籠是莊思啞題的，意思是沒錢也能來喝西北風聽書；大水缸則是老手藏裝接濟新人的傳統。',
        '穿靈|旋芒|寒於氏': '上古勇士寒於氏持「穿靈」「旋芒」雙劍斬妖十七日夜，化為十三精靈護佑天朝。如今侮天鬼復甦，正需重尋四印。',
      },
    },

    'sage': {
      name: '於蘭兼毅',
      title: '天朝武林盟主',
      ids: ['juran archmaster', 'yulan jianyi', 'sage', '於蘭兼毅', '盟主', '天邪掌門'],
      desc: '一位氣度沉凝如山的偉岸長者，身披黑龍皮織就的「怒龍錦冑」，腳踏玄蛛皂白靴。他是天邪國公獨子、天朝「六賢」之一，更是當今武林盟主兼天邪派掌門。此刻他神色凝重地凝視著老榕樹下的星盤，憂心上古妖魔侮天鬼破封之劫。',
      gender: 'male',
      level: 120,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*按著怒龍錦冑，眉頭深鎖：「侮天鬼的妖氣越來越重了。」',
          '閣下若是心懷俠義，不妨與老夫談談「四印」之事。',
        ],
      },
      ask: {
        '四洲|天朝|這裡': '天朝由商句與太陽神金烏血脈建立，如今卻與千年後的諾頓、謫仙、黑暗諸洲重疊，皆因侮天鬼動搖了混沌封印。',
        '諾頓|弗雷斯印|亞奇芬德': '西邊諾頓大陸死亡迷宮深處的闇天使亞奇芬德奪走了「弗雷斯印」，聖騎士傑特知曉其底細。',
        '封山|雪吟莊|魚鐵山|穿靈殘印': '東邊雪吟莊主魚鐵山野心勃勃，藉侮天鬼之亂竊取「穿靈殘印」，白象寺無念大師與封山柳東蘆已趕赴半山阻截。',
        '謫仙島|神我人|旋芒劍印': '北邊謫仙島天山棄劍石的神我人將軍鎮守著「旋芒劍印」，靈雲觀林正陽觀主熟悉那裡的雷勢。',
        '地氣塔|黑袍怪人|混沌之印': '南邊地獄地氣塔的黑袍怪人手握離玄光熾與封神寶鏡，看守著最危險的「混沌之印」。',
      },
    },

    'merchant': {
      name: '莊思啞',
      title: '飲風客棧掌櫃',
      ids: ['zhuang siya', 'merchant', '莊思啞', '掌櫃', '飲風客棧'],
      desc: '一位笑容可掬、留著山羊鬍的中年掌櫃，正是題寫「飲風客棧」招牌的雅士。他櫃檯上除了燒餅、水袋與金創藥，還備有旅劍與旅人斗篷，招呼過無數剛從雪亭鎮起步的江湖少年。',
      gender: 'male',
      level: 40,
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['common/bread', 'common/waterskin', 'common/salve', 'traveler-blade', 'wayfarer-cloak'] },
      chat: {
        chance: 0.02,
        lines: [
          '沒錢也能進飲風客棧喝西北風——要買乾糧兵器的，儘管看（list）！',
          '*拂了拂門口的紙糊燈籠，笑眯眯地打著算盤。',
        ],
      },
      ask: {
        '飲風客棧|貨|買賣': '吃喝金創藥、四洲旅劍與渡口旅人斗篷都有，價格公道，童叟無欺。',
        '於蘭兼毅|盟主': '於蘭盟主就在廣場邊上，快去問問他「四印」與「侮天鬼」的委託吧。',
      },
    },

    'healer': {
      name: '江述仁',
      title: '龍圖丹派醫師',
      ids: ['jiang shuren', 'healer', '江述仁', '醫師', '方士'],
      desc: '一位身穿素淨青衫的天朝方士醫師，腰懸藥囊與銀針匣，精通神農煉丹與醫治傷患，特地跨海來到諾達尼亞城前庭救治被深淵魔氣所傷的冒險者。',
      gender: 'male',
      level: 60,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*替一名傷兵施針拔除黑氣，輕嘆一聲。',
          '深淵廳的魔氣非比尋常，進城前多帶些金創藥。',
        ],
      },
      ask: {
        '傷兵|治療|龍圖丹派': '我出身天朝龍圖丹派，略通神農煉丹與針灸之術。深淵的妖氣一日不除，傷者只會越來越多。',
        '亞奇芬德|闇天使': '那闇天使盤踞在聖騎士大廳底下的死亡迷宮，既詭計多端又武力驚人。',
      },
    },

    'knight': {
      name: '傑特',
      title: '諾頓聖騎士',
      ids: ['jitter', 'knight', '傑特', '聖騎士', '騎士'],
      desc: '一位披掛銀白重甲、雙持長劍的魁梧騎士，正是東方故事《失落的封印》中名揚諾頓大陸的聖騎士傑特。他神情剛毅，正緊盯通往死亡迷宮深淵廳的鐵柵門。',
      gender: 'male',
      level: 80,
      flags: ['spar', 'nokill'],
      weapon: 'common/steel-sword',
      wear: ['common/knight-armor'],
      chat: {
        chance: 0.02,
        lines: [
          '*擦拭著騎士長劍，沉聲道：「以女王 Lilia 之名，絕不讓深淵妖魔跨出半步。」',
          '闇天使亞奇芬德狡猾無比，下死亡迷宮務必提防他的重斬。',
        ],
      },
      ask: {
        '亞奇芬德|闇天使|弗雷斯印': '闇天使奪走了弗雷斯印，藏身在下方死亡迷宮深淵廳。打倒他取回印記，送回雪亭鎮交給於蘭盟主吧。',
        '諾頓|女王': '諾達尼亞城是諾頓大陸最後的屏障，我們騎士團誓死守護此地。',
      },
    },

    'rogue': {
      name: '吳長貴',
      title: '瑯夷派・無常鬼',
      ids: ['wu changgui', 'rogue', 'thief', '吳長貴', '無常鬼', '盜賊'],
      desc: '一個精瘦滑溜的黑衣漢子，外號「無常鬼」，乃是天朝亂葬崗瑯夷派盜賊師父，擅長蝶影幻步與背刺絕學，正蹲在喬陰縣金水客棧外探聽雪吟莊動靜。',
      gender: 'male',
      level: 75,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*在指間翻轉一枚銅錢，嘿嘿冷笑。',
          '魚鐵山那老狐狸在雪吟莊搞大動作，連我們瑯夷派都聞到血腥味了。',
        ],
      },
      ask: {
        '魚鐵山|雪吟莊': '魚鐵山修的天邪內功狠辣異常，還勾結了不少妖魔，上山前先去半山找無念大師與柳東蘆打聽吧。',
        '瑯夷派|無常鬼': '我們盜賊講究來去無蹤，蝶影幻步一出，連鬼都抓不著。',
      },
    },

    'monk': {
      name: '無念大師',
      title: '白象寺方丈',
      ids: ['wunian', 'monk', '無念大師', '無念', '方丈'],
      desc: '天朝護國名剎白象寺方丈，身披灰布僧袍，眉目慈和卻隱含羅漢金剛之威，手持溫潤念珠，正為天朝蒼生與山頂妖氣日夜誦經。',
      gender: 'male',
      level: 85,
      flags: ['spar', 'nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '阿彌陀佛。善惡終有報，魚鐵山莫再執迷不悟。',
          '*低聲誦念佛號，壓制著山頂傾瀉而下的天邪煞氣。',
        ],
      },
      ask: {
        '白象寺|佛門': '白象寺護佑天朝百年，如今妖魔作亂，老衲自當與封山柳掌門共進退。',
        '魚鐵山|穿靈殘印': '魚鐵山貪圖武林霸業，以妖火強煉穿靈殘印，施主上雪吟莊時切記提防他的範圍妖焰。',
      },
    },

    'liuh': {
      name: '柳東蘆',
      title: '封山劍派掌門',
      ids: ['liuh donlu', 'liuh', '柳東蘆', '封山掌門'],
      desc: '一名氣宇沉靜的青衣劍客，腰佩名劍「玄蘇劍」，乃是天朝名門封山劍派掌門，劍法精妙絕倫，正與無念大師合守半山遏止雪吟莊妖氣。',
      gender: 'male',
      level: 85,
      flags: ['spar', 'nokill'],
      chat: { chance: 0.02, lines: ['*輕按玄蘇劍柄，遠眺雪吟莊頂的妖火。', '封山劍道，貴在心神氣芒合一。'] },
      ask: {
        '封山|蔑天劍': '蔑天劍乃本門鎮派神兵，上不敬天神、下無視鬼怪，唯心志堅定者方能駕馭。',
        '魚鐵山': '雪吟莊魚鐵山與哭笑門暗中勾結，已成天朝大患。',
      },
    },

    'mage': {
      name: '林正陽',
      title: '茅山靈雲觀主',
      ids: ['lin zhengyang', 'mage', '林正陽', '靈雲觀主', '道長'],
      desc: '一位道骨仙風的中年道長，身穿玄青道袍，手持拂塵與五雷符印。他是茅山靈雲觀主，精通幽冥三箭與名滿天朝的「茅山五雷術」。',
      gender: 'male',
      level: 85,
      flags: ['spar', 'nokill'],
      weapon: 'common/wand',
      wear: ['common/robe'],
      chat: {
        chance: 0.02,
        lines: [
          '*口誦道訣，一道清亮雷光在指尖一閃即逝。',
          '要上棄劍石見神我人將軍？記住，他收刀蓄雷之時切勿硬接！',
        ],
      },
      ask: {
        '茅山|五雷術': '茅山五雷術可護體避邪，可惜此間魔氣過重，須待四印齊聚方能徹底驅散。',
        '神我人|棄劍石|旋芒劍印': '神我人將軍乃謫仙島絕世武將，被魔氣蒙蔽心神後死守旋芒劍印。他拔刀引雷那一式威力驚人。',
      },
    },

    'goblin': {
      name: '諾頓哥布林',
      ids: ['goblin', '哥布林', '諾頓哥布林'],
      desc: '遠風鎮外常見的綠皮小怪物，尖耳塌鼻，成群偷啃麥田與埋伏新人冒險者。',
      gender: 'male',
      level: 15,
      skills: { unarmed: 15, dodge: 18, parry: 10, 'wild-fist': 15 },
      enable: { unarmed: 'wild-fist' },
      gold: [2, 10],
      drops: [{ item: 'common/bread', chance: 0.3 }],
      flags: ['wander'],
      chat: { chance: 0.02, lines: ['*從麥稈間探出頭，咯咯怪笑。'] },
      attackMsgs: [
        '$N尖叫著撲上來，一口咬向$n的$l！',
        '$N抓起石塊狠狠砸向$n的$l！',
        '$N冷不防踹向$n的$l！',
      ],
    },

    'imp': {
      name: '赤魈山鬼',
      ids: ['imp', 'chixiao', '赤魈山鬼', '赤魈', '山鬼'],
      desc: '天朝神話四鬼之一「赤魈」衍生的青面山精，盤踞於老松林間，長臂利爪，兇悍敏捷。',
      gender: 'male',
      level: 22,
      skills: { unarmed: 22, dodge: 26, parry: 15, 'beast-claw': 22 },
      enable: { unarmed: 'beast-claw' },
      drops: [{ item: 'common/salve', chance: 0.15 }],
      flags: ['animal', 'aggressive'],
      attackMsgs: [
        '$N從古松倒掛撲下，黑爪抓向$n的$l！',
        '$N長臂一甩，獠牙咬向$n的$l！',
        '$N怪笑翻身，雙足蹬向$n的$l！',
      ],
    },

    'tengu': {
      name: '謫仙妖鴉',
      ids: ['tengu', 'crow tengu', '謫仙妖鴉', '鴉天狗', '天狗'],
      desc: '背生黑羽、手持錫杖的謫仙島妖族，雙目泛著紫電，封鎖通往天山棄劍石的竹徑。',
      gender: 'male',
      level: 30,
      skills: { unarmed: 30, dodge: 34, parry: 25, 'wild-fist': 30 },
      enable: { unarmed: 'wild-fist' },
      drops: [{ item: 'common/jing-pill', chance: 0.15 }, { item: 'common/salve', chance: 0.2 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N振翅掠過，錫杖重敲$n的$l！',
        '$N從竹梢俯衝而下，鐵喙啄向$n的$l！',
        '$N捲起狂風割向$n的$l！',
      ],
    },

    'bone-soldier': {
      name: '酆都鬼卒',
      ids: ['bone soldier', 'ghost soldier', '酆都鬼卒', '鬼卒', '骷髏'],
      desc: '披著殘破冥甲、手持黃泉判官斧的陰間鬼卒，眼窩燃著幽綠鬼火，守衛著黑暗大陸與地府要道。',
      gender: 'none',
      level: 36,
      skills: { sword: 36, parry: 34, dodge: 20, unarmed: 30 },
      weapon: 'common/iron-sword',
      wear: ['common/helmet'],
      drops: [{ item: 'common/salve', chance: 0.25 }, { item: 'common/comet-crystal', chance: 0.03 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N舉起冥兵直劈$n的$l！',
        '$N骨肘猛撞$n的$l！',
        '$N兵刃一挑刺向$n的$l！',
      ],
    },

    'ghost-fire': {
      name: '丱天幽魂',
      ids: ['ghost fire', 'wisp', '丱天幽魂', '幽魂', '鬼火'],
      desc: '盤踞在丱天樹下的陰冷亡魂，化為一團青綠鬼火，嘶嚎著撲向所有活人氣息。',
      gender: 'none',
      level: 40,
      skills: { unarmed: 40, dodge: 44, parry: 20, force: 36 },
      drops: [{ item: 'common/neili-pill', chance: 0.2 }, { item: 'common/jing-pill', chance: 0.15 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N猛地一竄，陰寒鬼火燎過$n的$l！',
        '$N化作綠光鑽向$n的$l！',
        '$N炸開幽冥火星灑向$n的$l！',
      ],
    },

    'west-boss': {
      name: '亞奇芬德',
      title: '深淵闇天使',
      ids: ['archfiend', 'yaqifende', '亞奇芬德', '闇天使'],
      desc: '東方故事《失落的封印》中名震諾頓大陸的「闇天使 亞奇芬德」，身披黑焰魔鎧、展開一雙殘破黑翼，手握魔劍守護著「弗雷斯印」，性情戲謔卻殺機森然。',
      gender: 'male',
      level: 30,
      skills: { sword: 30, parry: 32, dodge: 18, force: 28 },
      weapon: 'common/steel-sword',
      wear: ['common/knight-armor'],
      drops: [
        { item: 'west-seal', chance: 1 },
        { item: 'common/salve', chance: 0.5 },
        { item: 'common/helmet', chance: 0.2 },
      ],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '深淵黑焰斬', kind: 'damage', mult: 2, chance: 0.15,
          msg: '$N振開雙翼，魔劍燃起漆黑冥火，當頭重斬$n！' },
        { name: '墮天魔怒', kind: 'enrage', mult: 1.3, below: 0.35, once: true, chance: 1,
          msg: '$N仰天狂笑：「答錯的代價，就是你的性命！」黑焰驟然暴漲！' },
      ],
      chat: { chance: 0.02, lines: ['想拿弗雷斯印？先接下闇天使的劍再說！'] },
      attackMsgs: [
        '$N黑火長劍橫掃，斬向$n的$l！',
        '$N漆黑羽翼如刀般拍向$n的$l！',
        '$N劍尖挾著焦臭黑焰刺向$n的$l！',
      ],
    },

    'east-boss': {
      name: '魚鐵山',
      title: '雪吟莊主',
      ids: ['yu tieshan', 'yutieshan', '魚鐵山', '雪吟莊主'],
      desc: '雪吟莊莊主，身材魁梧、目露精光，修習源自天邪國的剛烈奇功。他野心勃勃、勾結哭笑門妄圖稱霸天朝武林，此刻正強行煉化「穿靈殘印」之力。',
      gender: 'male',
      level: 33,
      skills: { unarmed: 33, dodge: 38, parry: 26, force: 30, 'wild-fist': 33 },
      enable: { unarmed: 'wild-fist' },
      drops: [
        { item: 'east-seal', chance: 1 },
        { item: 'common/neili-pill', chance: 0.3 },
        { item: 'common/comet-crystal', chance: 0.1 },
      ],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '天邪烈掌', kind: 'aoe', mult: 1.4, chance: 0.14,
          msg: '$N暴喝一聲，天邪內勁捲起緋紅氣浪席捲全場！' },
        { name: '寒霜鎖脈', kind: 'busy', rounds: 2, chance: 0.12,
          msg: '$N五指一扣，陰寒勁力封住$n周身要穴，$n一時動彈不得！' },
      ],
      chat: { chance: 0.02, lines: ['武林盟主？天朝江湖，早該由雪吟莊作主！'] },
      attackMsgs: [
        '$N運起天邪掌勁拍向$n的$l！',
        '$N步法詭異，一記暗勁切向$n的$l！',
        '$N雙掌合推，狂風勁氣撞向$n的$l！',
      ],
    },

    'isle-boss': {
      name: '神我人將軍',
      title: '謫仙島名將',
      ids: ['shenworen', 'general', '神我人將軍', '神我人', '將軍'],
      desc: '東方故事謫仙島上的傳說武將，身披漆黑和風大鎧，頭戴赤紅鬼面，膝上橫著一柄纏繞紫電的太刀。因魔氣滲入棄劍石，他死守「旋芒劍印」，凡踏足者皆斬無赦。',
      gender: 'male',
      level: 36,
      skills: { sword: 36, parry: 36, dodge: 32, force: 34 },
      weapon: 'common/steel-sword',
      drops: [
        { item: 'isle-seal', chance: 1 },
        { item: 'common/steel-sword', chance: 0.2 },
        { item: 'common/jing-pill', chance: 0.3 },
      ],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '天雷居合斬', kind: 'damage', mult: 2.4, chance: 0.14, charge: true,
          warn: '$N緩緩收刀入鞘，棄劍石上空雷雲翻滾，紫色電光悉數匯聚於刀鞘之上……',
          msg: '霹靂一聲！$N身影閃現$n身後，雷光一閃斬開$n的防禦！' },
        { name: '鳴雷震', kind: 'aoe', mult: 1.3, chance: 0.12,
          msg: '$N太刀插地，天雷應聲炸開，電弧橫掃整個斷崖！' },
      ],
      chat: { chance: 0.02, lines: ['踏上棄劍石者，拔劍！'] },
      attackMsgs: [
        '$N拔刀一閃，雷光刀芒斬向$n的$l！',
        '$N踏前半步，刀柄猛撞$n的$l！',
        '$N刀勢一轉，挾著電光撩向$n的$l！',
      ],
    },

    'nether-boss': {
      name: '黑袍怪人',
      title: '地獄地氣塔主',
      ids: ['black robed man', 'heipao', '黑袍怪人', '怪人'],
      desc: '天朝帝國地獄地氣塔中最神秘強大的傳說 Boss，通體裹在漆黑斗篷下，左手托著能照破一切虛妄的「封神寶鏡」，右手緊握神兵雙握杖「離玄光熾」，看守著最後的「混沌之印」。',
      gender: 'male',
      level: 40,
      skills: { unarmed: 40, parry: 38, dodge: 28, force: 40, 'wild-fist': 40 },
      enable: { unarmed: 'wild-fist' },
      drops: [
        { item: 'nether-seal', chance: 1 },
        { item: 'common/neili-pill', chance: 0.3 },
        { item: 'common/comet-crystal', chance: 0.15 },
      ],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '封神寶鏡・定魂', kind: 'busy', rounds: 2, chance: 0.14,
          msg: '$N舉起封神寶鏡一照，詭異金光鎖住$n神魂，$n僵立原地動彈不得！' },
        { name: '地氣召卒', kind: 'summon', npc: 'bone-soldier', count: 2, once: true, below: 0.6, chance: 0.5,
          msg: '$N以離玄光熾重擊地面，兩名酆都鬼卒自地氣裂縫爬出！' },
      ],
      chat: { chance: 0.02, lines: ['*黑袍無風自動，離玄光熾迸出暗紫火花。', '想見侮天鬼？先過地氣塔！'] },
      attackMsgs: [
        '$N揮動離玄光熾，暗黑電芒掃向$n的$l！',
        '$N黑袖一拂，陰寒掌風拍向$n的$l！',
        '$N杖尾點地借力，反掃$n的$l！',
      ],
    },

    'demon-lord': {
      name: '侮天鬼',
      title: '上古混沌妖魔',
      ids: ['wutian gui', 'wutian', 'demon lord', '侮天鬼', '妖魔', '魔王'],
      desc: '東方故事上古神話中的終極災厄！昔日人界與混沌界相通之時，始祖勇士寒於氏持「穿靈」「旋芒」雙劍力戰十七日夜，終將其斬首鎮壓於聖木之下。三百年前聖木遭砍、元神脫困，如今龐大魔軀重聚混沌封印殿，四方妖焰滔天，誓要覆滅天朝！',
      gender: 'male',
      level: 48,
      skills: { unarmed: 48, parry: 46, dodge: 30, force: 48, 'wild-fist': 48 },
      enable: { unarmed: 'wild-fist' },
      drops: [
        { item: 'common/zhuji-pill', chance: 0.5 },
        { item: 'demonbane-sword', chance: 1 },
        { item: 'common/comet-crystal', chance: 0.3 },
      ],
      flags: ['boss', 'aggressive'],
      abilities: [
        { name: '混沌吞天焰', kind: 'damage', mult: 2.8, chance: 0.14, charge: true,
          warn: '$N無頭巨軀劇烈震動，整個混沌封印殿的妖氣盡數吸入魔胸，化作毀滅黑焰……',
          msg: '$N轟然噴出遮天蔽日的「混沌吞天焰」，正面吞沒$n！' },
        { name: '聖木崩毀', kind: 'aoe', mult: 1.6, chance: 0.12,
          msg: '$N雙爪怒拍大地，混沌衝擊波伴隨漆黑雷火掃過全場！' },
        { name: '陰兵復起', kind: 'summon', npc: 'bone-soldier', count: 2, once: true, below: 0.6, chance: 0.5,
          msg: '$N發出撼動陰間的魔嘯，兩名酆都鬼卒自骨灰中重組撲上！' },
        { name: '侮天之怒', kind: 'enrage', mult: 1.5, below: 0.3, once: true, chance: 1,
          msg: '$N魔軀燃起純黑妖火，狂暴嘶吼震裂穹頂，攻勢變得毫無保留！' },
      ],
      chat: { chance: 0.02, lines: ['寒於氏已死……天朝，終將歸於混沌！'] },
      attackMsgs: [
        '$N巨大魔爪橫掃，撕向$n的$l！',
        '$N混沌黑焰凝成巨拳，狠狠砸向$n的$l！',
        '$N捲起漫天魔風抽向$n的$l！',
      ],
    },
  },

  items: {
    'west-seal': {
      name: '弗雷斯印',
      ids: ['fres seal', 'west seal', 'seal', '弗雷斯印', '封印'],
      unit: '枚',
      desc: '自諾頓大陸死亡迷宮闇天使亞奇芬德處奪回的古老印記，刻著諾頓封印紋路，是重啟寒於封印的四印之一。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },

    'east-seal': {
      name: '穿靈殘印',
      ids: ['chuanling seal', 'east seal', 'seal', '穿靈殘印', '封印'],
      unit: '枚',
      desc: '自雪吟莊魚鐵山手中奪回的白玉古印，隱隱流轉著始祖神劍「穿靈」的潔白劍氣，是四印之一。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },

    'isle-seal': {
      name: '旋芒劍印',
      ids: ['xuanmang seal', 'isle seal', 'seal', '旋芒劍印', '封印'],
      unit: '枚',
      desc: '自天山棄劍石神我人將軍處取回的雷銅劍印，蘊含神兵「旋芒」的吞吐劍意，是四印之一。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },

    'nether-seal': {
      name: '混沌之印',
      ids: ['chaos seal', 'nether seal', 'seal', '混沌之印', '封印'],
      unit: '枚',
      desc: '自地獄地氣塔黑袍怪人手中取得的黑骨古印，封印著混沌通道的最後一道枷鎖，是四印之一。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },

    'traveler-blade': {
      name: '四洲旅劍',
      ids: ['traveler blade', 'blade', 'sword', '四洲旅劍', '旅劍', '劍'],
      unit: '把',
      desc: '飲風客棧掌櫃莊思啞備給天朝遊俠的精鋼長劍，輕巧鋒利，走遍四洲皆稱手。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 14 },
      value: 650,
      weight: 3,
    },

    'wayfarer-cloak': {
      name: '渡口旅人斗篷',
      ids: ['wayfarer cloak', 'cloak', '渡口旅人斗篷', '旅人斗篷', '斗篷'],
      unit: '件',
      desc: '以天朝錦布與諾頓油布縫製的厚實斗篷，既防風雨又能卸去大半劈砍勁道。',
      type: 'armor',
      armor: { slot: 'body', ac: 8 },
      value: 900,
      weight: 4,
    },

    'demonbane-sword': {
      name: '穿靈神劍',
      ids: ['chuanling sword', 'demonbane sword', 'sword', '穿靈神劍', '穿靈', '劍'],
      unit: '把',
      desc: '傳說中上古始祖勇士寒於氏斬妖除魔的雙神兵之一「穿靈」！劍身潔白如霜，揮動之際宛如一道白鏈貫穿妖邪，隱隱傳來一股熱氣湧入掌心。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 19 },
      value: 2400,
      weight: 4,
    },
  },

  story: {
    title: '寒於封魔・四印重聚',
    giver: 'sage',
    topic: '四印|封印|魔王|侮天鬼',
    min: 25,
    intro: '於蘭兼毅按著怒龍錦冑，神色莊嚴：「上古之時，勇士寒於氏以穿靈、旋芒雙劍斬殺妖魔侮天鬼，封於聖木之下。三百年前皇叔砍木取劍，放出了侮天鬼元神，如今連帶令天朝與千年後的諾頓、謫仙、黑暗諸洲交錯震盪！唯有集齊四方封印——諾頓死亡迷宮的『弗雷斯印』、雪吟莊的『穿靈殘印』、棄劍石的『旋芒劍印』、地氣塔的『混沌之印』——方能踏入混沌封印殿，徹底了結侮天鬼之禍。」',
    steps: [
      {
        title: '諾頓弗雷斯印',
        desc: '從雪亭鎮老榕樹廣場往西，經遠風鎮大道進入諾達尼亞城，由聖騎士大廳往下到死亡迷宮・深淵廳，擊敗闇天使「亞奇芬德」，取回「弗雷斯印」。',
        goal: { type: 'collect', item: 'west-seal', count: 1 },
        done: '闇天使化作一陣黑羽消散，青銅「弗雷斯印」落入掌心，諾達尼亞城的陰霾頓時淡去幾分。',
        reward: { exp: 1800, pot: 600, gold: 450 },
      },
      {
        title: '雪吟穿靈殘印',
        desc: '從老榕樹廣場往東到喬陰縣街，沿老松林山道往上，經封山劍廬・白象禪院再往上登上雪吟莊・天邪殿，擊敗莊主「魚鐵山」，取回「穿靈殘印」。',
        goal: { type: 'collect', item: 'east-seal', count: 1 },
        done: '魚鐵山敗退，雪吟莊上的天邪妖火漸息，「穿靈殘印」綻放出潔白劍芒，與你掌心呼應。',
        reward: { exp: 2200, pot: 700, gold: 550 },
      },
      {
        title: '棄劍旋芒劍印',
        desc: '從老榕樹廣場往北登上謫仙島渡口，經靈雲道觀與幽篁桃林，到天山・棄劍石擊敗「神我人將軍」，取回「旋芒劍印」。',
        goal: { type: 'collect', item: 'isle-seal', count: 1 },
        done: '雷雲漸散，神我人將軍收刀欠身，「旋芒劍印」發出清越劍鳴落入你的行囊。',
        reward: { exp: 2600, pot: 850, gold: 650 },
      },
      {
        title: '地氣混沌之印',
        desc: '從老榕樹廣場往南渡至黑暗大陸・地下河岸，往南過丱天樹下再往下（down）進入地獄・地氣塔，擊敗「黑袍怪人」，取回「混沌之印」。',
        goal: { type: 'collect', item: 'nether-seal', count: 1 },
        done: '黑袍怪人退入冥霧，最後一枚「混沌之印」終於到手！四枚古印在行囊中交相輝映，直指地氣塔南邊的混沌封印殿。',
        reward: { exp: 3200, pot: 1100, gold: 800 },
      },
      {
        title: '斬除侮天鬼',
        desc: '帶著四印從地獄・地氣塔往南踏入混沌封印殿，徹底擊敗上古妖魔「侮天鬼」。小心牠蓄力噴發「混沌吞天焰」。',
        goal: { type: 'kill', target: 'demon-lord', count: 1 },
        done: '四印同時迸發太陽神金烏與寒於雙劍的浩然正氣，將侮天鬼的混沌魔軀寸寸淨化！殘破的聖木斷樁旁，神劍「穿靈」重現人間。',
        reward: { exp: 16000, pot: 5500, gold: 4000, title: '天朝勇者' },
      },
    ],
    finale: '你回到雪亭鎮老榕樹廣場時，飲風客棧的燈籠溫暖明亮，四洲星象重歸平靜。於蘭兼毅親自為你斟上一碗烈酒，安惜迩在亭上微笑點頭：「少年，這段東方故事，如今有了新的傳奇。」',
    thanks: '於蘭兼毅抱拳笑道：「天朝與四洲得閣下相助，方保千年太平。飲風客棧的酒，永遠為閣下留著。」',
  },
};

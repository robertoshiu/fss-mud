export default {
  id: 'mountains',
  name: '星隱山與流雲谷',
  reset: 600,

  rooms: {
    'trail': {
      name: '西山山道',
      desc: '出了王都西門，官道很快就變成一條沿著山腳蜿蜒的碎石山道。路旁的界碑上刻著「星隱山」三個古字，碑頂卻嵌著一枚早已失效的導航信標。山風從谷口吹來，帶著松脂與濕土的氣味，回頭還能望見王都的白色城牆。往西是一片松林。',
      exits: { east: 'capital/west-gate', west: 'pine-path' },
      spawns: [{ npc: 'grey-wolf', max: 1 }, { npc: 'mountain-muntjac', max: 2 }],
      flags: ['outdoor', 'nomh'],
      details: {
        '界碑|信標': '界碑是千年前的古物，信標卻是近百年才裝上去的，如今兩者都一樣斑駁，倒像是本來就長在一起。',
        '城牆|王都': '王都的白色城牆在陽光下閃閃發亮，懸浮車道的導光軌像一條細細的銀線，掛在城市上空。',
      },
    },

    'pine-path': {
      name: '松濤徑',
      desc: '山徑穿過一大片古松林，松針鋪滿地面，踩上去軟綿綿的沒有聲音。風一吹，整座林子便發出浪濤似的轟響。樹幹上偶爾能看見被利爪抓過的痕跡，林子深處，似乎有幾雙眼睛正盯著你。東邊回山道，往西是山路的岔口。',
      exits: { east: 'trail', west: 'fork' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'grey-wolf', max: 2 }, { npc: 'herb-gatherer', max: 1 }],
      details: {
        '爪痕|樹幹': '爪痕有三道，深入樹皮半寸，高度大約在你的胸口。',
      },
    },

    'fork': {
      name: '雲岔口',
      desc: '山路在這裡分成三條。往北是一道陡峭的石階，隱入雲霧之中，太一宗的山門就在上頭；往南的小徑鑽進一片青翠的竹林，通往流雲谷；往西則是一條荒僻的碎石路，路邊的告示牌被人砍成了兩半。岔口立著一座小小的土地祠，香爐裡插著幾截沒燒完的香。西北邊松林裡有間松風客棧，供往來修士歇腳補給。',
      exits: { east: 'pine-path', north: 'stone-steps', south: 'bamboo-grove', west: 'eagle-cliff', northwest: 'cloud-inn' },
      spawns: [{ npc: 'grey-wolf', max: 1 }],
      flags: ['outdoor', 'nomh'],
      details: {
        '土地祠|香爐': '土地祠只有半人高，裡頭供著一尊看不出年代的小石像。石像的額頭上不知被誰貼了一枚亮晶晶的晶片，像是第三隻眼睛。',
        '告示牌': '告示牌斷成兩截，上半截寫著「前有」，下半截寫著「山賊」，中間那幾個字被刀砍得看不清了。',
      },
    },

    'cloud-inn': {
      name: '松風客棧',
      desc: '雲岔口西北邊、松林深處的一間山間客棧。半截屋身架在石坡上，舊木門一推便吱呀作響，門前掛著一盞隨山風搖晃的油燈。屋裡只有六張桌子，卻終年備著熱茶、山蔬燉肉與乾糧；靠牆的木架上擺了幾包金創藥與回氣丹，供往來太一宗、流雲門的弟子和過路旅人應急。掌櫃松伯在灶前添柴，見人進門便招呼：「歇歇腳吧，山裡的風可不留情。」東南邊回雲岔口。',
      exits: { southeast: 'fork' },
      flags: ['inn', 'safe'],
      spawns: [{ npc: 'innkeeper', max: 1 }],
      details: {
        '油燈|燈籠': '門前的油燈罩子被煙熏得發黃，燈芯卻剪得整整齊齊，山風再大也沒讓它熄過。',
        '木架|藥包|乾糧': '木架上整齊擺著油紙包好的金創藥、養精丹與回氣丹，下層是幾包乾糧；每包上都貼著松伯手寫的價籤。',
        '桌子|山蔬燉肉': '靠窗的桌上擱著一鍋燉得酥爛的山蔬燉肉，熱氣把窗紙熏出一小片水霧。夥計說那是用後山採的野菇和今早獵的山豬燉的。',
      },
    },

    'eagle-cliff': {
      name: '鷹嘴崖',
      desc: '碎石路在一處突出的斷崖前到了盡頭，崖頂的巨石形似鷹嘴，探向深不見底的山谷。地上散落著燒過的火堆、啃剩的獸骨，還有幾道新鮮的拖痕——看來有人把這裡當成了據點。風從崖下倒灌上來，吹得人站不穩腳步。東邊回岔口。',
      exits: { east: 'fork' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'mountain-bandit', max: 2 }],
      details: {
        '鷹嘴|巨石': '鷹嘴石上綁著一根粗繩，繩子垂進雲霧裡，不知道通到哪裡。',
        '火堆|獸骨': '火堆的灰還是溫的。獸骨旁丟著幾個空酒罈，罈底印著「流星酒館」的字樣。',
      },
    },

    'stone-steps': {
      name: '千級石階',
      desc: '一道由整塊青石鑿成的石階沿著山壁盤旋而上，每一級都被無數腳步磨得微微凹陷。石階兩側的岩壁上刻著古老的劍痕，有的深達數寸，彷彿是被飛劍一劍削出。越往上雲霧越濃，耳邊只剩下自己的呼吸，和遠處隱約的鐘聲。',
      exits: { south: 'fork', north: 'taiyi-gate' },
      spawns: [{ npc: 'grey-wolf', max: 1 }],
      flags: ['outdoor', 'nomh'],
      details: {
        '劍痕|岩壁': '劍痕筆直而深，切口平滑如鏡。用手指一摸，竟還能感到一絲涼意，像是劍氣至今未散。',
      },
    },

    'taiyi-gate': {
      name: '太一宗山門',
      desc: '雲霧在這裡忽然散開，一座古樸的石牌坊矗立在山腰平台上，橫匾以篆書刻著「太一」二字。牌坊兩側的石柱上纏繞著發著淡光的細紋，近看才發現是某種早已失傳的金屬線路，和石頭長成了一體。幾名青衣弟子在平台上練劍，劍光在雲海間一閃一閃。北邊是正殿，南邊是下山的石階。',
      exits: { south: 'stone-steps', north: 'taiyi-hall' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'taiyi-senior', max: 1 }],
      details: {
        '牌坊|橫匾': '「太一」兩字筆力沉雄，最後一筆拖得極長，像一柄出鞘的劍。',
        '石柱|細紋|線路': '細紋像葉脈一樣在石柱裡蔓延，偶爾閃過一道微光，又沉寂下去。太一宗的弟子說，那是山在呼吸。',
      },
    },

    'taiyi-hall': {
      name: '太一宗正殿',
      desc: '正殿寬敞而簡樸，沒有多餘的裝飾，只在正中供著一尊手捧星盤的古代仙人像。殿內點著長明燈，青煙繚繞，卻聞不到一點煙火氣，只有一股清冽如雪水的味道。兩側蒲團上坐著幾名閉目打坐的弟子，呼吸綿長得幾乎聽不見。殿後石門通往閉關石洞，一旁的木梯直上峰頂的觀星台。',
      exits: { south: 'taiyi-gate', north: 'retreat-cave', up: 'star-dial' },
      flags: [],
      spawns: [{ npc: 'taiyi-master', max: 1 }],
      details: {
        '仙人像|神像': '仙人像衣袂飄飄，手中星盤的紋路，竟與峰頂那座古星盤一模一樣。',
        '長明燈': '燈芯不是棉線，而是一小截發光的晶絲，據說自開山以來從未熄滅過。',
      },
    },

    'retreat-cave': {
      name: '閉關石洞',
      desc: '山腹中開鑿出的一間石室，四壁光滑如鏡，嵌著幾顆發出柔和白光的晶石，照得洞內一片清明。洞中只有一張石床和一個蒲團，石壁上刻滿了密密麻麻的口訣，字跡由工整漸漸變得狂放，最後幾行幾乎是用指力硬生生劃出來的。這裡安靜得能聽見自己的心跳。',
      exits: { south: 'taiyi-hall' },
      flags: [],
      spawns: [{ item: 'common/force-manual', max: 1 }],
      details: {
        '口訣|石壁|字跡': '口訣講的是如何引氣歸元、凝練真元。讀到最後幾行，字跡潦草難辨，只認得出「心定」「勿躁」「金丹」幾個字。',
        '晶石': '晶石的光不冷不熱，照在身上像月光一樣。',
      },
    },

    'star-dial': {
      name: '觀星台',
      desc: '星隱山的峰頂被削成一座圓形石台，台中央嵌著一座直徑數丈的古星盤。星盤以不知名的銀白金屬鑄成，表面的星軌隨時辰緩緩轉動，即使在白天也閃著細碎的星光。太一宗典籍記載，這是超帝國時代遺留的觀測儀器，開山祖師便是在此悟出太一玄功。山風凜冽，雲海在腳下翻湧。',
      exits: { down: 'taiyi-hall', up: 'peak/foot' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'star-keeper', max: 1 }, { item: 'ancient-astrolabe', max: 1 }],
      details: {
        '雲海': '雲海一望無際，偶爾裂開一道縫，露出底下王都的白色城牆，小得像一枚棋子。',
      },
    },

    'bamboo-grove': {
      name: '翠竹林',
      desc: '小徑穿過一片茂密的竹林，修長的竹竿在頭頂交錯，把陽光篩成一地晃動的碎金。竹葉沙沙作響，偶爾有一片落在肩上。空氣潮濕而清涼，帶著竹子特有的青澀香氣。只是地上的落葉堆裡，不時傳來細微的窸窣聲。北邊回岔口，南邊通往流雲谷。',
      exits: { north: 'fork', south: 'liuyun-valley' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'bamboo-viper', max: 2 }],
      details: {
        '竹子|竹竿': '有幾根竹竿上留著整齊的掌印，深入竹皮，卻一根也沒有折斷。',
        '落葉': '落葉堆裡有一截蛻下的蛇皮，翠綠得幾乎和竹葉分不出來。',
      },
    },

    'liuyun-valley': {
      name: '流雲谷口',
      desc: '竹林盡頭豁然開朗，一道狹長的山谷夾在兩座青峰之間，谷中終年白雲流淌，像一條慢慢流動的河。谷口立著一塊巨石，上面龍飛鳳舞地寫著「流雲」兩個大字。西邊傳來轟隆的水聲，東邊的草坪上有人在呼喝練掌，南面的雲霧後，隱約可見流雲門的屋頂。',
      exits: { north: 'bamboo-grove', south: 'liuyun-hall', west: 'waterfall', east: 'practice-ground' },
      spawns: [{ npc: 'bamboo-viper', max: 1 }],
      flags: ['outdoor', 'nomh'],
      details: {
        '巨石|流雲': '「流雲」兩字是用掌力拍上去的，字跡邊緣圓潤如雲，沒有一絲鑿痕。',
        '白雲|雲': '雲從你腳邊流過，冰冰涼涼的，伸手一撈，卻什麼也撈不到。',
      },
    },

    'liuyun-hall': {
      name: '流雲門大堂',
      desc: '大堂依山而建，三面敞開，只用竹簾隔開外頭的雲氣，簾子一掀，白雲便悠悠地飄進堂來。堂上懸著一塊匾額，寫著「行雲無跡」四字。地上的青磚被踩出一圈圈淺淺的凹痕，排列成一幅複雜的步法圖。堂中沒有香案，只擺著一壺茶和幾隻粗陶杯。北邊回谷口。',
      exits: { north: 'liuyun-valley' },
      flags: [],
      spawns: [{ npc: 'liuyun-master', max: 1 }],
      details: {
        '步法圖|青磚|凹痕': '凹痕看似雜亂，順著走上幾步，卻發現每一步都恰好落在最省力的位置上。',
        '匾額': '「行雲無跡」四字寫得極淡，像是隨時會被風吹散。',
      },
    },

    'waterfall': {
      name: '飛雲瀑',
      desc: '一道白練似的瀑布從百丈高的崖頂直瀉而下，砸進底下的深潭，激起漫天水霧。陽光一照，水霧中便掛起一道淡淡的彩虹。潭邊的岩石長滿青苔，滑溜溜的不好落腳。瀑布後頭似乎有個洞穴，偶爾有幾道毛茸茸的影子在水簾後一閃而過，頭上還閃著晶光。東邊回谷口。',
      exits: { east: 'liuyun-valley' },
      flags: ['water', 'outdoor', 'nomh'],
      spawns: [{ npc: 'crystal-ape', max: 2 }],
      details: {
        '水簾|洞穴': '水簾後黑黝黝的，隱約傳出吱吱的叫聲，還有啃果子的聲音。',
        '深潭|潭': '潭水深綠，看不見底。據說流雲門的弟子要能在潭面上踏出七步，才算出師。',
      },
    },

    'practice-ground': {
      name: '練功坪',
      desc: '谷中一塊平整的草坪，四周插著一圈竹竿，竿頭綁著隨風飄動的白布條。流雲門的弟子們在這裡練掌，掌風拂過，布條便整齊地朝同一個方向飄起。草坪中央立著幾根高低不一的木樁，樁頂被踩得光滑發亮，那是練踏雲步用的。西邊回谷口。',
      exits: { west: 'liuyun-valley' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'liuyun-senior', max: 1 }],
      details: {
        '木樁': '最高的那根木樁比人還高兩倍，樁頂只有巴掌大。上面刻著一行小字：「站一炷香者，可下山。」',
        '布條': '布條在沒有風的時候也微微飄動，像是記住了掌風的方向。',
      },
    },
  },

  npcs: {
    'taiyi-master': {
      name: '玄微真人',
      title: '太一宗掌門',
      ids: ['xuanwei', 'taiyi master', '玄微真人', '玄微', '掌門', '真人'],
      desc: '一位鶴髮童顏的老道人，一身洗得發白的青色道袍，背上斜負一柄古樸長劍，劍鞘上嵌著七顆黯淡的晶石。他盤膝坐在殿中蒲團上，身周三尺之內的青煙竟凝而不散，緩緩繞著他旋轉。',
      gender: 'male',
      level: 180,
      skills: {
        force: 180, sword: 180, dodge: 180, parry: 180,
        'taiyi-force': 180, 'flying-sword': 180, 'shrink-earth': 180, blade: 180, 'taiyi-blade': 180,
      },
      enable: { force: 'taiyi-force', sword: 'flying-sword', parry: 'flying-sword', dodge: 'shrink-earth' },
      weapon: 'common/steel-sword',
      wear: ['common/robe'],
      master: {
        family: 'taiyi',
        rank: 2,
        minExp: 5000,
        minContrib: 20,
        teaches: {
          force: 180, sword: 180, dodge: 180, parry: 180,
          'taiyi-force': 180, 'flying-sword': 180, 'shrink-earth': 180, blade: 180, 'taiyi-blade': 180,
        },
      },
      chat: {
        chance: 0.02,
        lines: [
          '*閉目吐納，一口白氣在身前凝成一柄小劍的形狀，隨即散去。',
          '大道至簡，難在一個「恆」字。',
          '星盤又轉了一格……彗星近了。',
        ],
      },
      ask: {
        '太一宗|太一': '太一者，萬物之始。本門以修真入道，以御劍護身。武功只是枝葉，修的是那一點不滅的真元。',
        '拜師|入門': '初入門的弟子，先到山門找照塵，跟著他打好根基。等你的修為到了，再來殿上見我。',
        '修真|境界|築基|金丹': '練氣、築基、金丹、元嬰、化神，一步一重天。突破之時要靠丹藥護持，更要靠心定。心不定的人，丹藥吃得再多，也只是走火入魔。',
        '星盤|觀星台': '峰頂那座星盤，是超帝國時代留下的東西。開山祖師在它面前坐了七年，才悟出太一玄功的第一層。你若有心，也上去看看。',
        '御劍|御劍術': '劍是死的，氣是活的。以氣御劍，劍便成了你延伸出去的手。等你的太一玄功有了火候，自然明白。',
      },
      attackMsgs: [
        '$N並指一引，背上長劍錚然出鞘，化作一道青虹射向$n的$l！',
        '$N身形不動，$w卻在半空中連轉三圈，劍尖直取$n的$l！',
        '$N一步跨出，竟已到了$n身後，$w輕輕點向$n的$l！',
      ],
    },

    'taiyi-senior': {
      name: '林照塵',
      title: '太一宗大師兄',
      ids: ['zhaochen', 'taiyi senior', '林照塵', '照塵', '師兄', '大師兄'],
      desc: '一位身形清瘦的青年道士，眉目溫和，青色道袍的衣角被山風吹得獵獵作響。他手中的木劍輕輕一抖，便有三片落葉被劍尖串在一起。他負責在山門接引新入門的弟子。',
      gender: 'male',
      level: 80,
      flags: ['nokill'],
      skills: {
        force: 80, sword: 80, dodge: 80, parry: 80,
        'taiyi-force': 80, 'flying-sword': 80, 'shrink-earth': 80, blade: 80, 'taiyi-blade': 80,
      },
      enable: { force: 'taiyi-force', sword: 'flying-sword', parry: 'flying-sword', dodge: 'shrink-earth' },
      weapon: 'common/iron-sword',
      wear: ['common/robe'],
      master: {
        family: 'taiyi',
        rank: 1,
        teaches: {
          force: 80, sword: 80, dodge: 80, parry: 80,
          'taiyi-force': 80, 'flying-sword': 80, 'shrink-earth': 80, blade: 80, 'taiyi-blade': 80,
        },
      },
      chat: {
        chance: 0.03,
        lines: [
          '師弟，劍要穩，心更要穩。',
          '*劍尖一挑，把一片飄過的落葉切成了兩半。',
          '每日打坐，一日不可斷。',
        ],
      },
      ask: {
        '拜師|入門': '想入太一宗？向我拜師（bai）便是。本門規矩不多：不欺弱小、不妄殺生、每日打坐不可間斷。',
        '打坐|太一玄功': '打坐（dazuo）時，把氣血一點一點煉成內力。本門玄功在這上頭最有效率，突破境界時的把握，也比別派多上幾分。',
        '縮地成寸|輕功': '縮地成寸不是跑得快，是讓腳下的路變短。聽起來很玄？練個一百遍就懂了。',
        '師父|掌門|玄微': '師父他老人家在正殿上。別看他整天閉著眼，山裡哪隻鳥換了羽毛他都知道。',
      },
    },

    'liuyun-master': {
      name: '凌素秋',
      title: '流雲門掌門',
      ids: ['suqiu', 'liuyun master', '凌素秋', '素秋', '掌門'],
      desc: '一位素衣白裙的中年女子，坐在堂中慢慢斟茶。她的動作輕柔得像在撫摸流水，茶水注入杯中，竟沒有濺起半點水花。可是當一縷白雲飄進堂來，她只是衣袖一拂，那團雲便整整齊齊地被切成了兩半。',
      gender: 'female',
      level: 180,
      skills: {
        force: 180, unarmed: 180, dodge: 180, parry: 180,
        'liuyun-force': 180, 'liuyun-palm': 180, 'cloud-step': 180, whip: 180, 'cloud-whip': 180,
      },
      enable: { force: 'liuyun-force', unarmed: 'liuyun-palm', parry: 'liuyun-palm', dodge: 'cloud-step' },
      wear: ['common/cloth'],
      master: {
        family: 'liuyun',
        rank: 2,
        minExp: 5000,
        minContrib: 20,
        teaches: {
          force: 180, unarmed: 180, dodge: 180, parry: 180,
          'liuyun-force': 180, 'liuyun-palm': 180, 'cloud-step': 180, whip: 180, 'cloud-whip': 180,
        },
      },
      chat: {
        chance: 0.02,
        lines: [
          '*為自己斟了一杯茶，看著茶面上的熱氣慢慢散開。',
          '雲沒有形狀，所以什麼也困不住它。',
          '風遙那孩子，嗓門又大了。',
        ],
      },
      ask: {
        '流雲門|流雲': '流雲門不爭天下第一，只求來去自如。雲沒有形狀，所以什麼也困不住它。',
        '拜師|入門': '想入門，先去東邊練功坪找風遙。他嗓門大，心卻細，會把你教好的。',
        '流雲掌|點穴': '流雲掌看似輕柔，掌力卻一層疊一層，像雲越積越厚。點中對手要穴，能讓他一時半刻動彈不得。',
        '踏雲步|輕功': '踏雲步是本門的根本。打不贏，至少要走得掉——活著的人，才有資格談勝負。',
        '太一宗|玄微': '太一宗的玄微道長是我的老棋友。他修心，我修身，下了三十年棋，誰也沒能說服誰。',
      },
      attackMsgs: [
        '$N衣袖一拂，掌風如雲捲般籠向$n的$l！',
        '$N足尖輕點，身形飄到$n身側，一掌拍向$n的$l！',
        '$N雙掌一錯，掌力一層疊一層，綿綿不絕地壓向$n的$l！',
      ],
    },

    'liuyun-senior': {
      name: '韓風遙',
      title: '流雲門大師兄',
      ids: ['fengyao', 'liuyun senior', '韓風遙', '風遙', '師兄', '大師兄'],
      desc: '一位身穿灰色短打的青年，腳下踩在一根細細的木樁頂端，身子卻穩得像釘在那裡。他一邊看著師弟們練掌，一邊不時出聲指點，嗓門大，笑聲更大。',
      gender: 'male',
      level: 80,
      flags: ['nokill'],
      skills: {
        force: 80, unarmed: 80, dodge: 80, parry: 80,
        'liuyun-force': 80, 'liuyun-palm': 80, 'cloud-step': 80, whip: 80, 'cloud-whip': 80,
      },
      enable: { force: 'liuyun-force', unarmed: 'liuyun-palm', parry: 'liuyun-palm', dodge: 'cloud-step' },
      wear: ['common/cloth', 'common/boots'],
      master: {
        family: 'liuyun',
        rank: 1,
        teaches: {
          force: 80, unarmed: 80, dodge: 80, parry: 80,
          'liuyun-force': 80, 'liuyun-palm': 80, 'cloud-step': 80, whip: 80, 'cloud-whip': 80,
        },
      },
      chat: {
        chance: 0.03,
        lines: [
          '腰！腰要鬆！掌力是從腳底上來的！',
          '*在木樁頂上翻了個筋斗，穩穩落回原處。',
          '哈哈哈，又掉下去一個！',
        ],
      },
      ask: {
        '拜師|入門': '哈哈，又有新師弟啦！向我拜師（bai）就行。先說好，本門第一課是挨打——要先學會怎麼躲。',
        '練功|木樁': '看見那些木樁沒有？等你能在最高那根上站一炷香不掉下來，踏雲步就算入門了。',
        '山賊|鷹嘴崖': '鷹嘴崖那夥山賊越來越大膽，連上山進香的人都搶。師門常派人去收拾他們，你功夫練好了也可以去。',
        '師父|掌門|凌素秋': '師父在大堂上喝茶。她老人家一年到頭都在喝茶，可是沒人見過她的茶喝完過。',
      },
    },

    'herb-gatherer': {
      name: '採藥老人',
      ids: ['herb gatherer', 'gatherer', '採藥人', '採藥老人', '老人'],
      desc: '一位背著竹簍的老人，簍裡裝滿了沾著泥土的草藥。他的手掌粗糙得像松樹皮，腰間繫著一把小藥鋤和一個油亮的葫蘆。',
      gender: 'male',
      level: 5,
      flags: ['nokill'],
      chat: {
        chance: 0.03,
        lines: [
          '*蹲下身，小心翼翼地挖起一株不起眼的小草。',
          '林子裡的灰狼白天不太惹人，可別半夜來。',
          '鷹嘴崖那邊最近不太平，聽說有一夥山賊。',
        ],
      },
      ask: {
        '山賊|鷹嘴崖': '岔口往西就是鷹嘴崖，那夥山賊見人就搶。你功夫不夠的話，千萬別往那邊走。',
        '灰狼|狼': '松林裡的灰狼白天懶得理人，你別招惹牠，牠也不會招惹你。不過狼皮在王都能賣個好價錢。',
        '太一宗|流雲門|門派': '岔口往北爬石階是太一宗，修仙的；往南穿過竹林是流雲門，練掌的。兩邊都是好人家。',
        '草藥|藥|蛇膽': '竹林裡的竹葉青會咬人，可蛇膽是好東西，能補精神。我採的藥，都賣給王都西門的回春藥鋪。',
      },
    },

    'star-keeper': {
      name: '守盤道人',
      ids: ['star keeper', 'keeper', '守盤道人', '道人'],
      desc: '一位駝背的老道人，抱著一卷竹簡坐在星盤邊緣，眼睛幾乎貼在星盤上，嘴裡念念有詞地數著什麼。他的鬍子上結了一層薄霜，似乎已經在這裡坐了很久很久。',
      gender: 'male',
      level: 60,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '……一千四百九十七，一千四百九十八……',
          '*用凍得發紅的手指，在竹簡上刻下一道淺痕。',
        ],
      },
      ask: {
        '星盤': '這星盤一天轉一格，一年轉一圈，一千多年才走完一個大週期。上一個大週期結束的時候……史坦德彗星來了。',
        '超帝國': '超帝國的人把星辰當作齒輪來用。我們看得懂它的刻度，卻看不懂它到底在計算什麼。',
        '彗星|史坦德': '星盤上的彗星刻度又亮了一些。它近了，年輕人，它近了。',
      },
    },

    'bamboo-viper': {
      name: '竹葉青',
      ids: ['viper', 'bamboo viper', '竹葉青', '毒蛇', '蛇'],
      desc: '一條通體翠綠的毒蛇，盤在竹枝上，幾乎和竹葉融為一體，只有一雙紅色的小眼睛冷冷地盯著你，信子一吞一吐。',
      gender: 'none',
      level: 8,
      skills: { unarmed: 10, dodge: 12, parry: 6, 'beast-claw': 8 },
      enable: { unarmed: 'beast-claw' },
      drops: [{ item: 'snake-gall', chance: 0.4 }],
      flags: ['animal', 'aggressive'],
      attackMsgs: [
        '$N從竹葉間猛地竄出，一口咬向$n的$l！',
        '$N盤起身子，閃電般彈向$n的$l！',
        '$N尾巴一甩，狠狠抽在$n的$l上！',
      ],
    },

    'grey-wolf': {
      name: '灰狼',
      ids: ['wolf', 'grey wolf', '灰狼', '狼'],
      desc: '一頭毛色灰白的大狼，肩膀幾乎有人的腰那麼高。牠在松樹間來回踱步，保持著一段距離打量你，喉嚨裡發出低沉的嗚嚕聲。',
      gender: 'none',
      level: 12,
      skills: { unarmed: 14, dodge: 12, parry: 8, 'beast-claw': 12 },
      enable: { unarmed: 'beast-claw' },
      drops: [{ item: 'wolf-pelt', chance: 0.5 }],
      flags: ['animal'],
      attackMsgs: [
        '$N低吼一聲，撲上來咬向$n的$l！',
        '$N利爪一揮，在$n的$l上留下三道血痕！',
        '$N繞到$n身側，猛地一口咬住$n的$l！',
      ],
    },

    'crystal-ape': {
      name: '晶角山猿',
      ids: ['ape', 'crystal ape', '晶角山猿', '山猿', '猿'],
      desc: '一頭體型壯碩的山猿，渾身棕毛，額頭卻長著一根半透明的淡藍色晶角，在水霧中閃閃發光。據說牠們的祖先吃了彗星落下的碎晶，才長出這根角來。牠正蹲在潭邊的石頭上撈魚，對你愛理不理。',
      gender: 'none',
      level: 16,
      skills: { unarmed: 18, dodge: 20, parry: 12, 'beast-claw': 16 },
      enable: { unarmed: 'beast-claw' },
      drops: [{ item: 'ape-horn', chance: 0.35 }],
      flags: ['animal'],
      attackMsgs: [
        '$N捶胸怪叫，掄起長臂砸向$n的$l！',
        '$N低頭一頂，額上晶角直撞$n的$l！',
        '$N抓起一塊溼淋淋的石頭，朝$n的$l狠狠扔了過來！',
      ],
    },

    'mountain-bandit': {
      name: '山賊',
      ids: ['bandit', 'mountain bandit', '山賊', '賊'],
      desc: '一個滿臉橫肉的山賊，頭上纏著髒兮兮的布巾，腰間掛著一把缺了口的鐵劍，胸前還歪歪斜斜地別著一枚不知從哪裡搶來的騎士徽章。他看見你，咧嘴露出一口黃牙。',
      gender: 'male',
      level: 22,
      skills: { sword: 24, unarmed: 20, parry: 20, dodge: 20, 'wild-fist': 20 },
      enable: { unarmed: 'wild-fist' },
      weapon: 'common/iron-sword',
      wear: ['common/leather-armor'],
      gold: [15, 45],
      drops: [
        { item: 'bandit-token', chance: 0.6 },
        { item: 'common/salve', chance: 0.1 },
      ],
      flags: ['aggressive'],
      chat: {
        chance: 0.03,
        lines: [
          '把錢留下，人可以走！',
          '*用劍尖剔著指甲，斜眼看你。',
        ],
      },
      ask: {
        '山賊|寨主|老大': '問那麼多幹什麼？把錢交出來！',
        '徽章|騎士徽章': '這徽章？撿來的！……好吧，搶來的。怎樣？',
      },
      attackMsgs: [
        '$N大喝一聲，掄起$w劈向$n的$l！',
        '$N使出一招野路子，$w斜斜削向$n的$l！',
        '$N趁$n不備，一腳踹向$n的$l！',
      ],
    },

    // ---------- 練功路線：不主動攻擊的怪物人物 ----------
    'mountain-muntjac': {
      name: '山羌',
      ids: ['mountain muntjac', 'muntjac', '山羌', '羌'],
      desc: '一隻體型嬌小的山羌，紅褐色的短毛油亮，額前生著一對短小的叉角，嘴邊露出兩枚細長的獠牙。牠受驚時會發出像狗一樣短促的吠叫，然後一頭鑽進灌木叢不見蹤影。山裡人說，聽見林間有狗叫卻不見狗，多半就是牠。',
      gender: 'male',
      level: 8,
      skills: { unarmed: 8, dodge: 8, parry: 6 },
      flags: ['animal'],
      chat: { chance: 0.02, lines: ['*豎起耳朵，警覺地朝四周張望。', '*忽然發出一聲短促的吠叫，嚇了你一跳。'] },
      attackMsgs: ['$N低頭一衝，短角頂向$n的$l！', '$N猛地躍起，前蹄踢向$n的$l！', '$N齜出細長的獠牙，一口咬向$n的$l！'],
    },

    'innkeeper': {
      name: '松伯',
      title: '松風客棧掌櫃',
      ids: ['innkeeper', 'keeper', 'songbo', '松伯', '松風掌櫃', '客棧掌櫃', '掌櫃'],
      desc: '一位兩鬢斑白、腰間圍著舊圍裙的老掌櫃，手掌粗厚得像老樹皮。他年輕時也是太一宗的外門弟子，後來在山腰開了這間客棧，太一宗與流雲門的弟子下山路過，總要進來喝他一碗熱湯。',
      gender: 'male',
      level: 30,
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['common/dumpling', 'common/bread', 'common/waterskin', 'common/dry-ration', 'common/salve', 'common/jing-pill', 'common/neili-pill'] },
      ask: {
        '松風客棧|住宿|客房|休息': '山裡夜寒，歇一晚再走吧。要休息就打 rest，樓上有乾淨的客房。乾糧、水袋、金創藥與丹藥都在架上（list）。',
        '太一宗|流雲門|星隱山': '往北沿石階上去是太一宗的山門，往南穿過竹林就是流雲谷。兩派的掌門都是明白人，你若想拜師，先到他們山門前問問。',
      },
      chat: { chance: 0.02, lines: ['*往灶裡添了一把松柴，火舌劈啪作響。', '山裡的風最會偷人暖氣，多喝兩口湯。', '太一宗的劍光，我這裡的屋簷都看得見。'] },
    },
  },

  items: {
    'snake-gall': {
      name: '蛇膽',
      ids: ['snake gall', 'gall', '蛇膽'],
      unit: '顆',
      desc: '一顆墨綠色的蛇膽，摸起來冰冰涼涼的。據說生吞下去能提神醒腦，就是苦得讓人想哭。',
      type: 'pill',
      pill: { effect: 'jing', amount: 30 },
      value: 15,
      weight: 1,
    },
    'wolf-pelt': {
      name: '灰狼皮',
      ids: ['wolf pelt', 'pelt', '灰狼皮', '狼皮'],
      unit: '張',
      desc: '一張完整的灰狼皮，毛色灰白、又厚又軟。王都的皮匠很喜歡收這種東西。',
      type: 'misc',
      value: 20,
      weight: 3,
    },
    'ape-horn': {
      name: '晶角',
      ids: ['ape horn', 'horn', '晶角'],
      unit: '根',
      desc: '一根半透明的淡藍色晶角，裡頭像是封著一縷流動的星光。煉器師和魔導院都願意出好價錢收購。',
      type: 'misc',
      value: 45,
      weight: 1,
    },
    'bandit-token': {
      name: '山賊腰牌',
      ids: ['bandit token', 'token', '山賊腰牌', '腰牌'],
      unit: '塊',
      desc: '一塊粗糙的木頭腰牌，上面歪歪扭扭地刻著一隻鷹，背面寫著一個編號。拿去給師門看，就知道你收拾過幾個山賊。',
      type: 'misc',
      value: 5,
      weight: 1,
    },
    'ancient-astrolabe': {
      name: '古星盤',
      ids: ['astrolabe', 'ancient astrolabe', '古星盤', '星盤'],
      unit: '座',
      desc: '一座直徑數丈的巨大星盤，嵌在觀星台的石地中。銀白色的盤面上刻著上百條同心星軌，每條軌道上都有一顆小小的晶珠，隨時辰緩緩移動。盤緣刻著一圈無人能解的超帝國文字，其中一個符號，正在一閃一閃地發光——形狀像是一顆拖著長尾的彗星。',
      type: 'misc',
      value: 0,
      weight: 999,
      flags: ['noget'],
    },
  },
};

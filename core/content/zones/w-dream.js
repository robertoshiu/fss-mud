import { applyEastDreamExtras } from './extra-east-dream.js';
import { applyRouteFixes } from '../route-fixes.js';

const zoneData = {
  id: 'w-dream',
  name: '異界・異想世界',
  reset: 900,
  world: { key: 'dream', name: '異想世界', levels: '20–60', homage: '異想世界' },

  rooms: {
    'entry': {
      name: '新手村・靈門',
      desc: '穿過星門，你來到「異想世界（Imaginary world）」的新手村口。村內糧倉忙著招工，遠處傳來江津武館弟子練拳的吆喝聲，空氣中同時流淌著東方武俠的真氣與道門陰陽術的靈息。北邊便是江津武館前院。用 portal home 可以回到萬界星門。',
      exits: { north: 'plaza' },
      flags: ['portal', 'safe'],
      details: {
        '糧倉|新手村': '初入異想世界的俠客總先在糧倉打工賺點盤纏，再去江津武館拜江雲師父學內功與拳腳。',
      },
    },

    'plaza': {
      name: '江津武館前院',
      desc: '寬敞的武館院落立著一排練功紙人，江津武館師父「江雲」正坐鎮院心指點新手配點與武學；一旁藥舖與雜貨攤擺滿補精補氣良藥與精鐵細劍。西邊出村是迷藏森林，東北邊為御法宗外門鎮，北邊山道則通往山林重建的天劍派。南邊回新手村靈門。',
      exits: { south: 'entry', west: 'candy-forest', northeast: 'clock-town', north: 'castle-gate' },
      flags: ['inn', 'outdoor', 'safe'],
      spawns: [{ npc: 'cat', max: 1 }, { npc: 'merchant', max: 1 }],
      details: {
        '紙人|武館': '幾個練功紙人上佈滿「春寒殘雪」詠春奧義與春風拳的拳印。',
      },
    },

    'candy-forest': {
      name: '迷藏森林',
      desc: '新手村外霧氣迷離的古林，是異想世界菜鳥打怪練功的第一站。林中怪石嶙峋、古樹盤根，近來因魔界之門鬆動，成群妖化野獸與樹魔在林間四處作亂。東邊回江津武館，北邊是林中深澗。往南有一條通往糖霜小徑的小路，越往深處對手越強，是練功的去處。',
      exits: { east: 'plaza', north: 'syrup-falls', south: 'train-18' },
      flags: ['outdoor'],
      spawns: [{ npc: 'candy-golem', max: 2 }],
      details: {
        '古樹|妖氣': '樹皮上殘留著魔界之門滲出的漆黑魔斑。',
      },
    },

    'syrup-falls': {
      name: '迷藏深澗',
      desc: '迷藏森林深處飛瀑垂落，清潭邊偶爾浮起散發清光的「封印靈晶」——那是十六年前御法宗初代宗主封印魔界之門時崩落的靈力碎片。南邊回迷藏森林，北邊通往名城「昊龍城」外的龍泉湖。',
      exits: { south: 'candy-forest', north: 'moon-lake' },
      flags: ['outdoor'],
      spawns: [{ npc: 'candy-golem', max: 1 }, { item: 'dream-shard', max: 1 }],
      details: {
        '清潭|靈晶': '潭水映照靈光，似乎蘊含著能修復封魔大陣的純淨靈力。',
      },
    },

    'moon-lake': {
      name: '昊龍城・龍泉湖',
      desc: '由巧匠修築的宏偉名城「昊龍城」城郊碧湖如鏡，水月妖魅在湖面飄盪，湖畔散落著一枚發光的封印靈晶。東邊小徑直上天劍派劍心堂，東北方天際則裂開一道漆黑魔縫——正是「封印之地・魔界之門」！南邊回迷藏深澗。',
      exits: { south: 'syrup-falls', east: 'castle-hall', northeast: 'rift-edge' },
      flags: ['water', 'outdoor'],
      spawns: [{ npc: 'moon-jelly', max: 2 }, { item: 'dream-shard', max: 1 }],
      details: {
        '昊龍城|魔縫': '東北方魔氣翻湧，彷彿隨時會有魔界妖物破封而出。',
      },
    },

    'castle-gate': {
      name: '天劍派山門',
      desc: '群峰掩映之間立著一座簡樸卻劍意凌雲的新建山門——正是第七代掌門「劍心自在 雲天翔」率眾師弟於山林重建的「天劍派」！山門外幾名絕刀盟刀手虎視眈眈，企圖再行滅門毒計。南邊回江津武館，北邊進入劍心堂。',
      exits: { south: 'plaza', north: 'castle-hall' },
      flags: ['outdoor'],
      spawns: [{ npc: 'clockwork-soldier', max: 1 }],
      details: {
        '山門|劍意': '門匾「天劍」二字筆鋒如龍，透著至柔克剛的翔天流雲劍意。',
      },
    },

    'castle-hall': {
      name: '天劍派・劍心堂',
      desc: '寬闊明亮的木造劍堂，正壁懸著「天即是劍，故劍無所不在」九字墨寶。堂內第八代天劍五俠（司徒風羽等）留下的練劍劍痕猶新。螺旋木梯通往樓上劍心靜室，西通龍泉湖，東通魔氣瀰漫的影魔塔下，南回山門。',
      exits: { south: 'castle-gate', west: 'moon-lake', east: 'star-desert', up: 'bedchamber' },
      spawns: [{ npc: 'tianjian-disciple', max: 1 }],
      details: {
        '墨寶': '「翔天流雲，至柔克剛；以心御劍，劍心自在。」',
      },
    },

    'bedchamber': {
      name: '天劍靜室',
      desc: '清幽雅致的山閣靜室，第七代掌門「劍心自在 雲天翔」手按長劍佇立窗前，憂心看著遠處影魔塔與封印之地；內室尚有手腳筋遭叛徒挑斷、卻仍將《天劍訣》修至深不可測的大師兄「莫劍明」靜坐調息。往下回劍心堂。',
      exits: { down: 'castle-hall' },
      flags: ['safe'],
      spawns: [{ npc: 'maid', max: 1 }],
      details: {
        '長劍|窗外': '雲天翔望著影魔塔方向，那裡正是叛師滅門的二師兄厲劍擎所在。',
      },
    },

    'clock-town': {
      name: '御法宗・外門鎮',
      desc: '武館東北邊是一座香火與符紙氣息濃厚的小鎮，街頭掛滿茅山八卦銅鏡，正是十六年前為抗衡魔界妖魔而成立的術士大派「御法宗」外圍。失控的絕刀盟衛士與妖傀在此橫行。往上（up）登上御法宗總壇，南邊通往皇極藏書閣，北邊前往影魔塔下，西南回江津武館。',
      exits: { southwest: 'plaza', up: 'clock-tower', north: 'star-desert', south: 'library-gate' },
      flags: ['outdoor'],
      spawns: [{ npc: 'clockwork-soldier', max: 2 }],
      details: {
        '銅鏡|總壇': '總壇之上隱隱有太上丹道與道家仙術的金光閃爍。',
      },
    },

    'clock-tower': {
      name: '御法宗總壇',
      desc: '八卦石壇居中，四周懸滿桃木劍與空白符紙。現任宗主「晴明」為追查魔界之門真相已深入封印之地，由中心長老「張天師」坐鎮總壇，聯同道乾、道坤諸位長老竭力維持封魔大陣。往下回外門鎮。',
      exits: { down: 'clock-town' },
      flags: ['safe'],
      spawns: [{ npc: 'craftsman', max: 1 }],
      details: {
        '八卦石壇|桃木劍': '祭壇上的封魔符文已缺損大半，急需取回失落的《御法封魔錄》方能重繪。',
      },
    },

    'library-gate': {
      name: '皇極藏書閣',
      desc: '雕龍畫棟的皇族密閣，乃暗中掌控武林的神秘大派「皇極門」外殿，架上藏有《元極帝鑑》與《皇極驚世錄》抄本。陰影中成群皇城影衛嚴守暗階。北邊回外門鎮，往下（down）進入皇極禁地。',
      exits: { north: 'clock-town', down: 'library-stacks' },
      spawns: [{ npc: 'page-bat', max: 2 }],
      details: {
        '典籍': '書卷記載著初代雙生兄弟龍嘯天與龍嘯雲的皇朝秘辛。',
      },
    },

    'library-stacks': {
      name: '皇極禁地',
      desc: '深藏地底的皇家秘境，龍氣翻湧如雷。十七歲便將《龍訣》修至第七層、背負方士預言「成也青天，敗也青天」的皇極門少主「龍青天」雙目泛紅盤立禁地中央，因急於突破「龍魂不死身」而被魔氣乘虛而入，強奪了御法宗的《御法封魔錄》！往上回皇極藏書閣。',
      exits: { up: 'library-gate' },
      spawns: [{ npc: 'book-demon', max: 1 }, { npc: 'page-bat', max: 1 }],
      details: {
        '龍氣|預言': '壁上刻著「不滅龍體，傲視蒼生」，底下一行小字則是「成也青天，敗也青天」。',
      },
    },

    'star-desert': {
      name: '影魔塔下',
      desc: '異想世界最凶險的練功高塔「影魔塔」巍峨聳立於荒原之上，塔身滲出令武者精血受損的濃烈魔氣，塔腳散落著最後一處封印靈晶。西回天劍派，南回外門鎮，東入影魔塔高層，西北直奔封印之地。',
      exits: { west: 'castle-hall', south: 'clock-town', east: 'hourglass', northwest: 'rift-edge' },
      flags: ['outdoor'],
      spawns: [{ npc: 'moon-jelly', max: 1 }, { item: 'dream-shard', max: 1 }],
      details: {
        '影魔塔': '相傳在影魔塔練功時魔氣蝕體極重，如今更被絕刀盟霸佔為前哨。',
      },
    },

    'hourglass': {
      name: '影魔塔・絕刀殿',
      desc: '影魔塔高層魔氣如墨，刀痕劍氣縱橫交錯。叛出天劍派、殺害同門並創立絕刀盟的二師兄「厲劍擎」手執妖刀狂傲而立，揮刀之際竟能同時爆出刀氣與劍氣雙重勁道！他正緊握開啟封印之地的「魔門鑰印」。西邊退回塔下。',
      exits: { west: 'star-desert' },
      spawns: [{ npc: 'hourglass-keeper', max: 1 }],
      details: {
        '刀痕|劍氣': '同時兼具絕刀霸氣與天劍鋒芒的斬痕深深烙印在塔壁之上。',
      },
    },

    'rift-edge': {
      name: '封印之地・魔界之門',
      desc: '天空被撕裂出一道漆黑漩渦，十六年前御法宗初代宗主以肉身封印的「魔界之門」正劇烈震動！深入此地查探真相的海外陰陽術士、御法宗現任宗主「晴明」正以六道印與八卦步牽制湧出的影魔侍從。西南回龍泉湖，東南回影魔塔下，往下（down）踏入魔道深淵。',
      exits: { southwest: 'moon-lake', southeast: 'star-desert', down: 'throne' },
      flags: ['outdoor'],
      spawns: [{ npc: 'qingming', max: 1 }, { npc: 'nightmare-shade', max: 2 }],
      details: {
        '魔界之門|漩渦': '裂縫深處透出令人戰慄的血紅雙眼與無盡魔氣。',
      },
    },

    'throne': {
      name: '封印之地・魔道深淵',
      desc: '魔界之門最底層是一片荒蕪枯樹與血霧交織的異空間。一名看似枯槁卻氣息駭人的「魔道神秘老者」端坐魔座之上——他曾指點雲天翔領悟劍道，卻實為精通魔道絕學的幕後巨擘，此刻雙眼轉為血紅，背後伸出數道毒蛇般的骷髏魔臂！往上退回魔界之門。',
      exits: { up: 'rift-edge' },
      spawns: [{ npc: 'nightmare-king', max: 1 }],
      details: {
        '枯樹|魔座': '正是《異俠》楔子中那座詭異枯樹茅屋的幻影重現。',
      },
    },

    // ---------- 練功路線（Lv18–58） ----------
    'train-18': {
      details: {
              "糖霜|糖果子": "小徑上的糖霜一踩即碎，糖果子在日光下閃著彩色糖衣。螞蟻搬走的是最外層的糖粒，留下一粒粒光禿的果核。",
            },
      name: '糖霜小徑',
      desc: '林間小徑鋪著一層白白的糖霜，踩上去沙沙作響，路旁灌木結滿五顏六色的硬糖果子。空氣甜得發膩，螞蟻排成長隊搬運糖粒，樹根旁不時能看見黏著焦糖的乾草窩，裡頭傳來窸窸窣窣的聲音。往北回到迷藏森林；往南再深入是蜜漿花圃，那裡的對手更強。',
      exits: { north: 'candy-forest', south: 'train-23' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-caramel-hedgehog', max: 1 }],
    },

    'train-23': {
      details: {
              "巨花|蜜漿": "花瓣薄得透光，蜜漿順著花莖淌下，在根部凝成琥珀色的糖塊。幾隻拳頭大的蜂伏在花心，翅膀振得嗡嗡作響。",
            },
      name: '蜜漿花圃',
      desc: '一片被遺忘的花圃，花朵開得比人頭還大，花瓣半透明，像是用麥芽糖吹出來的。花心淌著濃稠的金色蜜漿，滴在地上結成一顆顆糖珠。嗡嗡聲從四面八方傳來，連空氣都在輕輕震動。往北回到糖霜小徑；往南再深入是薑餅屋廢墟，那裡的對手更強。',
      exits: { north: 'train-18', south: 'train-28' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-frosting-bees', max: 1 }],
    },

    'train-28': {
      details: {
              "薑餅小人|糖瓦": "碎在地上的薑餅小人仍帶著烘烤的焦香，有的缺了手臂，有的只剩半張笑臉。屋內牆角的糖漿早已凝成硬塊。",
            },
      name: '薑餅屋廢墟',
      desc: '林子深處一座崩塌的薑餅小屋，牆壁受潮發軟，屋頂的糖瓦碎了一地，煙囪歪成古怪的角度。窗框上的糖霜花紋早已發黃，門口散落著斷手斷腳的薑餅小人，地上卻留著一串新鮮的碎餅屑腳印。往北回到蜜漿花圃；往南再深入是齒輪荒巷，那裡的對手更強。',
      exits: { north: 'train-23', south: 'train-33' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-gingerbread-puppet', max: 1 }],
    },

    'train-33': {
      details: {
              "鐘面|齒輪": "停擺的鐘面指針各自指向不同的時刻，有的停在三點，有的停在午夜。齒輪縫裡卡著糖粒與細小的發條。",
            },
      name: '齒輪荒巷',
      desc: '小鎮邊緣一條沒有人住的窄巷，兩旁店鋪的招牌都換成了停擺的鐘面，指針各自停在不同的時刻。石板縫裡卡滿大大小小的齒輪與彈簧，牆角油漬泛著鐵鏽味，巷子深處不時傳來喀噠喀噠的上發條聲。往北回到薑餅屋廢墟；往南再深入是停擺鐘樓，那裡的對手更強。',
      exits: { north: 'train-28', south: 'train-38' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-clockwork-hound', max: 1 }],
    },

    'train-38': {
      details: {
              "大鐘|木梯": "生滿銅綠的大鐘鐘面刻著甜點圖案，鐘舌下掛著一團黑乎乎的絮狀物。木梯的踏板一踩就陷，得貼著牆走。",
            },
      name: '停擺鐘樓',
      desc: '鎮中央那座高聳的鐘樓早已停擺，巨大的鐘面裂成好幾塊，一根斷掉的指針垂在半空。蛀爛的木梯盤旋而上，頂層懸著一口生滿銅綠的大鐘，鐘舌下倒掛著密密麻麻的黑影，一有動靜便翅聲大作。往北回到齒輪荒巷；往南再深入是斷劍石坡，那裡的對手更強。',
      exits: { north: 'train-33', south: 'train-43' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-belfry-bat', max: 1 }],
    },

    'train-43': {
      details: {
              "斷劍|練劍場": "石坡上的斷劍有的鏽成暗紅，有的還泛著冷光；劍柄木質大多腐爛，只餘纏布。石板上縱橫的劍痕深淺不一，像是有許多人在此練過不同門派的劍。",
            },
      name: '斷劍石坡',
      desc: '出了小鎮往山上走，一道亂石坡上插著許多斷劍，有的只剩劍柄，有的鏽成暗紅色。這裡曾是某座山門的練劍場，石階早已崩落，雜草從劍痕縱橫的石板縫裡長出。坡頂幾座破帳篷前，篝火終日不熄。往北回到停擺鐘樓；往南再深入是寒松絕壁，那裡的對手更強。',
      exits: { north: 'train-38', south: 'train-48' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-outcast-swordsman', max: 1 }],
    },

    'train-48': {
      details: {
              "冰柱|爪印": "岩縫裡的冰柱粗如手臂，滴下的水在地上結成薄冰。雪地上一串碗口大的梅花爪印繞過老松，消失在崖壁轉角。",
            },
      name: '寒松絕壁',
      desc: '山路越走越窄，最後只剩一條貼著絕壁鑿出的棧道。崖邊幾棵老松被積雪壓彎了腰，岩縫裡結著粗長的冰柱，寒風從谷底倒灌上來，吹得人睜不開眼。雪地上一串碗口大的梅花爪印，一路延伸到松樹後面。往北回到斷劍石坡；往南再深入是荒廢劍塚，那裡的對手更強。',
      exits: { north: 'train-43', south: 'train-53' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-frost-leopard', max: 1 }],
    },

    'train-53': {
      details: {
              "無字碑|劍陣": "每一把劍下的無字碑都刻著同一個圖形——一片燒過的葉子。劍身不時輕顫，像是在對誰的到來有所感應。",
            },
      name: '荒廢劍塚',
      desc: '絕壁盡頭的一片平台上，密密麻麻插滿了無主的長劍，每一把底下都壓著一塊無字石碑。這裡沒有鳥叫也沒有蟲鳴，連風聲都像被劍刃割碎了。偶爾某把劍會自己嗡嗡顫動，劍身映出一張模糊的人臉。往北回到寒松絕壁；往南再深入是雷劈枯峰，那裡的對手更強。',
      exits: { north: 'train-48', south: 'train-58' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-sword-wraith', max: 1 }],
    },

    'train-58': {
      details: {
              "焦松|灰鐵骨片": "焦黑的松幹像一柄柄斷戟，山風穿過時發出低沉的哨音。散落的灰鐵骨片邊緣鋒利，斷面閃著不屬於這座山的冷光。",
            },
      name: '雷劈枯峰',
      desc: '山頂只剩一片被雷火燒焦的亂石，枯死的松樹只剩焦黑樹幹，像一柄柄插在地上的斷戟。天空終日陰沉，悶雷在雲裡翻滾。碎石堆間散落著巴掌大的灰鐵骨片，邊緣鋒利如刀，不知是什麼巨獸褪下來的。往北回到荒廢劍塚；這裡已經是這條路的盡頭。',
      exits: { north: 'train-53' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-blade-ridge-lizard', max: 1 }],
    },
  },

  npcs: {
    'cat': {
      name: '江雲',
      title: '江津武館師父',
      ids: ['jiang yun', 'jiangyun', 'master', '江雲', '師父', '武館師父'],
      desc: '神采奕奕的中年武師，乃是異想世界江津武館師父，教導過無數初出茅廬的俠客習得基礎拳法、詠春奧義與發呆即可精進的養生內功。',
      gender: 'male',
      level: 80,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '初入異想世界，先別急著衝影魔塔，把基本功練紮實再說！',
          '天劍派雲天翔掌門正在北邊山門樓上找幫手，去問問他「魔界之門」的事吧。',
        ],
      },
      ask: {
        '異想世界|這裡|武功': '這裡中西合璧，武館起步，門派以御法宗、皇極門、天劍派最負盛名。領悟詠春拳奧義「春寒殘雪」可是許多高手的夢想。',
        '雲天翔|天劍派|任務': '北邊就是天劍派山門，上劍心堂二樓找「劍心自在」雲天翔掌門，問他「魔門」或「天劍劫」便知原委。',
        '影魔塔|御法宗': '東北邊外門鎮上是御法宗總壇，張天師坐鎮；再往北的影魔塔魔氣甚重，絕刀盟的厲劍擎正盤踞其上。',
      },
    },

    'maid': {
      name: '雲天翔',
      title: '天劍派第七代掌門・劍心自在',
      ids: ['yun tianxiang', 'tianxiang', '雲天翔', '劍心自在', '掌門'],
      desc: '氣度清逸、目光堅定的白衣劍客，天劍派第七代掌門，人稱「劍心自在」。昔日二師兄厲劍擎叛派滅門、挑斷大師兄莫劍明手腳筋，他負傷逃生領悟「翔天流雲劍」後重建天劍派，誓要護衛武林不落魔道之手。',
      gender: 'male',
      level: 100,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*輕撫劍柄，喃喃道：「天即是劍，故劍無所不在。」',
          '厲劍擎與魔界之門暗中勾連，絕不可坐視不管！',
        ],
      },
      ask: {
        '天劍派|莫劍明|莫言': '大師兄莫劍明雖遭挑斷手腳筋，卻將《天劍訣》修至化境；副掌門莫言沉默寡言，時刻想替兄長報仇。',
        '厲劍擎|絕刀盟': '厲劍擎原是我二師兄，為求至強而叛師立絕刀盟，如今更霸佔影魔塔，企圖打開魔界之門！',
        '魔道老者|魔界之門': '昔日我重傷落難時，曾蒙那位魔道老者點撥劍理，想不到他竟是影魔深淵背後的魔道巨擘……',
        '張天師|晴明': '御法宗晴明宗主已先赴封印之地查探，總壇由張天師坐鎮修補封魔陣。',
      },
    },

    'craftsman': {
      name: '張天師',
      title: '御法宗中心長老',
      ids: ['zhang tianshi', 'tianshi', 'craftsman', '張天師', '天師', '長老'],
      desc: '鬚髮皆白、仙風道骨的御法宗中心長老，繼承歷代道術最高者「張天師」尊號，精通道家仙術、茅山十二盤與桃花杖法，正竭力穩固封魔大陣。',
      gender: 'male',
      level: 120,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*揮動桃木劍畫出一道五行雷符，微微嘆氣。',
          '若能取回被龍青天奪走的《御法封魔錄》，老道便能重啟封魔大陣！',
        ],
      },
      master: {
        family: 'yufa', rank: 1,
        teaches: { force: 120, spells: 120, parry: 110, dodge: 100, literate: 100, 'yufa-force': 120 },
      },
      ask: {
        '拜師|入門|加入': '御法宗以符籙道法入道，不問出身，只問心性。想學御法心法與術法，向我拜師（bai）便行；入門後先修基本內功與法術根基。',
        '御法宗|晴明': '十六年前妖魔肆虐，初代宗主以肉身封印魔界之門。現任宗主晴明來自海外倭國，陰陽術出神入化，已親赴封印之地查探。',
        '御法封魔錄|皇極禁地|龍青天': '南邊皇極禁地的少主龍青天急於修成龍訣第九層而走火入魔，奪走了本宗《御法封魔錄》！',
        '影魔塔|厲劍擎': '通往魔道深淵的「魔門鑰印」落在影魔塔厲劍擎手中，務必奪回。',
      },
    },

    'qingming': {
      name: '晴明',
      title: '御法宗現任宗主',
      ids: ['qingming', 'seimei', '晴明', '宗主', '陰陽師'],
      desc: '身披白狩衣的海外陰陽術士、御法宗現任宗主，擅長六道印、八卦步與諸般咒術。他為追查魔界之門異變深入封印之地，正冷靜監控下方魔道深淵動靜。',
      gender: 'male',
      level: 140,
      flags: ['nokill'],
      chat: { chance: 0.02, lines: ['*結起六道印壓制裂縫魔氣：「深淵裡那位魔道老者，比傳聞中更加危險。」'] },
      ask: {
        '魔界之門|魔道老者': '下方魔道深淵的魔道老者精通骷髏毒蛇魔臂與滅世魔咒，務必先集齊靈晶、請張天師重繪封魔陣，再下深淵一戰！',
        '詠春|奧義': '哈哈哈，當年我一時興起領悟了詠春拳奧義『春寒殘雪』，倒是讓全江湖轟動了一陣。',
      },
    },

    'merchant': {
      name: '藥舖掌櫃',
      title: '異想雜貨藥商',
      ids: ['apothecary', 'merchant', '藥舖掌櫃', '掌櫃', '商人'],
      desc: '笑容和氣的異想世界藥舖與兵器商，櫃檯擺滿補精補氣良藥、星砂細劍與護身軟甲。',
      gender: 'male',
      level: 30,
      flags: ['shopkeeper', 'nokill'],
      shop: {
        sells: [
          'common/bread', 'common/dumpling', 'common/waterskin',
          'common/salve', 'common/jing-pill', 'common/neili-pill',
          'dream-rapier', 'pillow-mail',
        ],
      },
      chat: { chance: 0.02, lines: ['補精補氣良藥、精鍛細劍與軟甲，進迷藏森林和影魔塔前帶足囉（list）！'] },
      ask: {
        '貨|買|藥': '金創藥、養精丹、回氣丹加上天劍細劍與護心軟甲，童叟無欺。',
      },
    },

    'candy-golem': {
      name: '迷藏林妖',
      ids: ['forest fiend', 'golem', '迷藏林妖', '林妖'],
      desc: '盤踞迷藏森林的粗壯樹妖，周身沾滿魔界黑氣，見人便掄拳猛砸。',
      gender: 'none',
      level: 22,
      skills: { unarmed: 22, parry: 26, dodge: 8, 'wild-fist': 22 },
      enable: { unarmed: 'wild-fist' },
      drops: [{ item: 'common/bread', chance: 0.2 }, { item: 'common/salve', chance: 0.15 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N掄起粗壯樹臂重拍$n的$l！',
        '$N甩出硬木藤蔓抽向$n的$l！',
        '$N沉重身軀猛壓$n的$l！',
      ],
    },

    'clockwork-soldier': {
      name: '絕刀盟刀手',
      ids: ['juedao fighter', 'soldier', '絕刀盟刀手', '刀手'],
      desc: '厲劍擎麾下絕刀盟好手，身著赤黑勁裝，刀法兇悍霸道。',
      gender: 'male',
      level: 30,
      skills: { unarmed: 30, parry: 28, dodge: 16, 'wild-fist': 30 },
      enable: { unarmed: 'wild-fist' },
      drops: [{ item: 'common/neili-pill', chance: 0.1 }, { item: 'common/salve', chance: 0.2 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N拔刀斜劈$n的$l！',
        '$N狂笑搶攻，刀氣橫掃$n的$l！',
        '$N沉肩猛撞$n的$l！',
      ],
    },

    'page-bat': {
      name: '皇極禁衛',
      ids: ['imperial guard', 'guard', '皇極禁衛', '禁衛'],
      desc: '把守皇極藏書閣與禁地的黑衣密探，身法極快，拳掌剛猛。',
      gender: 'male',
      level: 38,
      skills: { unarmed: 38, dodge: 44, parry: 20, 'wild-fist': 38 },
      enable: { unarmed: 'wild-fist' },
      drops: [{ item: 'dream-shard', chance: 0.1 }, { item: 'common/jing-pill', chance: 0.15 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N使出皇影幻步閃至身側，一掌拍向$n的$l！',
        '$N袖中射出密探暗鏢襲向$n的$l！',
        '$N凌空劈拳轟向$n的$l！',
      ],
    },

    'moon-jelly': {
      name: '龍泉妖魅',
      ids: ['lake spirit', 'jelly', '龍泉妖魅', '妖魅'],
      desc: '受魔界之門妖氣侵染的水靈妖魅，在昊龍城龍泉湖與影魔塔外飄盪噬人。',
      gender: 'none',
      level: 46,
      skills: { unarmed: 46, dodge: 40, parry: 30, force: 40, 'beast-claw': 46 },
      enable: { unarmed: 'beast-claw' },
      drops: [{ item: 'dream-shard', chance: 0.1 }, { item: 'common/neili-pill', chance: 0.15 }],
      flags: ['animal', 'aggressive'],
      attackMsgs: [
        '$N甩出陰寒妖絲纏向$n的$l！',
        '$N噴出紫黑陰氣撞向$n的$l！',
        '$N尖嘯撲近，冰冷魔氣侵蝕$n的$l！',
      ],
    },

    'nightmare-shade': {
      name: '影魔侍從',
      ids: ['shadow demon', 'shade', '影魔侍從', '影魔'],
      desc: '自魔界之門湧出的漆黑魔影，能腐蝕武者精血，嚎叫聲令人心悸。',
      gender: 'none',
      level: 55,
      skills: { unarmed: 55, dodge: 50, parry: 40, force: 50, 'wild-fist': 55 },
      enable: { unarmed: 'wild-fist' },
      drops: [{ item: 'dream-shard', chance: 0.08 }, { item: 'common/jing-pill', chance: 0.2 }, { item: 'common/comet-crystal', chance: 0.04 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N化作漆黑惡影撲咬$n的$l！',
        '$N魔爪撕裂空氣抓向$n的$l！',
        '$N發出尖銳魔嘯震傷$n的$l！',
      ],
    },

    'book-demon': {
      name: '龍青天',
      title: '皇極門少主',
      ids: ['long qingtian', 'qingtian', '龍青天', '皇極少主'],
      desc: '皇極門門主龍青雲之子，年僅十七便將《龍訣》修至第七層，方士曾斷言「成也青天，敗也青天」。因執著突破第九層「龍魂不死身」而誤觸魔氣，發狂強奪御法宗秘錄。',
      gender: 'male',
      level: 46,
      skills: { unarmed: 46, parry: 42, dodge: 36, force: 44, 'wild-fist': 46 },
      enable: { unarmed: 'wild-fist' },
      drops: [
        { item: 'lullaby-score', chance: 1 },
        { item: 'dream-shard', chance: 0.5 },
        { item: 'common/comet-crystal', chance: 0.15 },
        { item: 'common/neili-pill', chance: 0.3 },
      ],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '皇極驚天拳・毀十方', kind: 'aoe', mult: 1.5, chance: 0.15,
          msg: '$N龍氣狂湧，一式「皇極毀十方」拳勁震盪整座皇極禁地！' },
        { name: '龍訣・龍魂威壓', kind: 'busy', rounds: 2, chance: 0.12,
          msg: '$N周身金黑龍氣大作，帝王威壓震得$n一時動彈不得！' },
      ],
      chat: { chance: 0.02, lines: ['不滅龍體，傲視蒼生！誰也別想阻我修成龍訣第九層！'] },
      attackMsgs: [
        '$N一招「皇極空斬破」轟向$n的$l！',
        '$N雙拳齊出，「皇極碎山河」重擊$n的$l！',
        '$N龍氣護體，反手震向$n的$l！',
      ],
    },

    'hourglass-keeper': {
      name: '厲劍擎',
      title: '絕刀盟盟主',
      ids: ['li jianqing', 'jianqing', '厲劍擎', '絕刀盟主'],
      desc: '原為天劍派二師兄，叛出師門挑斷大師兄莫劍明手腳筋並創立絕刀盟！他揮刀之間可同時爆出刀氣與劍氣雙重殺勁，與赤尤勾結魔道佔據影魔塔。',
      gender: 'male',
      level: 52,
      skills: { sword: 52, unarmed: 52, parry: 48, dodge: 44, force: 50 },
      weapon: 'common/steel-sword',
      drops: [
        { item: 'hourglass-key', chance: 1 },
        { item: 'dream-shard', chance: 0.5 },
        { item: 'common/comet-crystal', chance: 0.2 },
        { item: 'common/jing-pill', chance: 0.3 },
      ],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '絕刀天劍雙氣斬', kind: 'damage', mult: 2.4, chance: 0.14, charge: true,
          warn: '$N獰笑舉刀，刀身同時凝聚出絕刀狂瀾與天劍劍氣兩種截然相反的殺機……',
          msg: '$N刀劍雙氣同時轟爆，霸烈斬光重重劈在$n身上！' },
        { name: '絕刀回氣', kind: 'heal', amount: 0.15, below: 0.5, once: true, chance: 0.5,
          msg: '$N狂吸塔內影魔之氣，傷勢迅速恢復如初！' },
      ],
      chat: { chance: 0.02, lines: ['雲天翔那小子還活著？這回我要把天劍派徹底抹除！'] },
      attackMsgs: [
        '$N妖刀橫劈，刀氣中暗藏天劍指勁刺向$n的$l！',
        '$N大笑搶攻，雙重氣勁絞向$n的$l！',
        '$N反手撩刀斬向$n的$l！',
      ],
    },

    'nightmare-king': {
      name: '魔道老者',
      title: '影魔深淵之主',
      ids: ['modao elder', 'nightmare king', '魔道老者', '影魔尊', '老者'],
      desc: '看似枯槁瘦削、實則深不可測的魔道至高巨擘！當年曾於枯樹茅屋指點雲天翔劍理，一旦動真格便雙目轉為血紅、背後伸出數道毒蛇般的漆黑骷髏魔臂，企圖藉魔界之門將人界化為魔域。',
      gender: 'male',
      level: 62,
      skills: { unarmed: 62, parry: 58, dodge: 50, force: 62, 'wild-fist': 62 },
      enable: { unarmed: 'wild-fist' },
      drops: [
        { item: 'common/jindan-pill', chance: 0.3 },
        { item: 'dawn-watch', chance: 1 },
        { item: 'common/comet-crystal', chance: 0.3 },
      ],
      flags: ['boss', 'aggressive'],
      abilities: [
        { name: '骷髏毒蛇魔臂', kind: 'damage', mult: 3.0, chance: 0.13, charge: true,
          warn: '$N雙眼驟然化為血紅，枯槁身軀背後緩緩伸出數道如毒蛇般扭動的漆黑骷髏手臂，鎖定了$n……',
          msg: '$N冷笑「生而為人真可悲！」數道骷髏魔臂同時貫穿虛空重擊$n！' },
        { name: '魔門狂潮', kind: 'aoe', mult: 1.6, chance: 0.12,
          msg: '$N張開雙臂引動魔界之門，滔天影魔黑潮席捲整個深淵！' },
        { name: '喚影成軍', kind: 'summon', npc: 'nightmare-shade', count: 2, once: true, below: 0.6, chance: 0.5,
          msg: '$N枯指一彈，裂縫中湧出兩名影魔侍從撲向戰局！' },
        { name: '魔道鎖魂', kind: 'busy', rounds: 2, chance: 0.12,
          msg: '$N血眸凝視$n，陰森魔音直刺神魂，$n一時動彈不得！' },
      ],
      chat: { chance: 0.02, lines: ['要進入魔道，我看你還不夠資格。'] },
      attackMsgs: [
        '$N背後骷髏魔臂如毒蛇般猛戳$n的$l！',
        '$N枯掌一翻，毀滅魔勁拍向$n的$l！',
        '$N血眸一閃，無形魔威震傷$n的$l！',
      ],
    },

    // ---------- 練功路線（Lv18–58）人物 ----------
    'tr-caramel-hedgehog': {
      id: 'tr-caramel-hedgehog',
      name: '焦糖刺蝟',
      ids: ['caramel hedgehog', 'hedgehog', '焦糖刺蝟', '刺蝟'],
      desc: '一隻圓滾滾的刺蝟，背上的尖刺沾滿凝固的焦糖，金褐發亮，像頂著一身麥芽糖針。牠最愛在糖霜堆裡打滾，越滾刺就越黏越硬；受了驚便縮成一團往人身上直撞，被扎到可不好受。',
      gender: 'male',
      level: 18,
      flags: ['animal'],
      skills: { unarmed: 18, dodge: 18, parry: 14 },
      chat: { chance: 0.02, lines: ['*在糖霜堆裡打了個滾，背刺又多黏了一層糖。', '*抽動著小黑鼻子，嗅著空氣裡的甜味。'] },
      attackMsgs: ['$N縮成一團焦糖刺球，滾撞向$n的$l！', '$N猛一抖背，黏硬的糖刺扎向$n的$l！', '$N張開小嘴，一口咬住$n的$l！'],
    },

    'tr-frosting-bees': {
      id: 'tr-frosting-bees',
      name: '糖霜蜂群',
      ids: ['frosting bees', 'bee swarm', 'bees', '糖霜蜂群', '蜂群', '蜜蜂'],
      desc: '一大團拇指大小的白色蜜蜂，翅膀沾著亮晶晶的糖霜，飛起來像一陣會轉彎的細雪。牠們守著花圃裡的蜜漿，嗡嗡聲忽高忽低；只要有人伸手摘花，整團蜂群便猛地收攏，朝來人臉上撲去。',
      gender: 'none',
      level: 23,
      flags: [],
      skills: { unarmed: 23, dodge: 23, parry: 18 },
      chat: { chance: 0.02, lines: ['*嗡嗡聲忽然拔高，整團蜂群繞著花朵轉了一圈。', '*幾隻蜜蜂離群飛到你面前，又慢悠悠地飛了回去。'] },
      attackMsgs: ['$N猛地收攏成一團，螫向$n的$l！', '$N化作一陣糖霜白霧，鑽到$n的$l上亂螫！', '$N嗡嗡怪響，群蜂齊撲$n的$l！'],
    },

    'tr-gingerbread-puppet': {
      id: 'tr-gingerbread-puppet',
      name: '薑餅傀儡',
      ids: ['gingerbread puppet', 'puppet', '薑餅傀儡', '傀儡', '薑餅人'],
      desc: '一個和孩童差不多高的薑餅人，糖霜畫的笑臉已經裂開，鈕扣是三顆褪色的軟糖。不知被誰施了法，它自己從烤盤裡爬了出來，至今還在廢墟裡來回巡邏；烤焦的手臂硬得像石頭，打在人身上咚咚作響。',
      gender: 'none',
      level: 28,
      flags: [],
      skills: { unarmed: 28, dodge: 28, parry: 22 },
      chat: { chance: 0.02, lines: ['*用裂開的糖霜笑臉看著你，喀啦喀啦地歪了歪頭。', '*彎腰撿起一塊碎餅乾，努力想把它黏回牆上。'] },
      attackMsgs: ['$N揮動烤得焦硬的手臂，咚地敲向$n的$l！', '$N掄起掛著軟糖鈕扣的拳頭，砸向$n的$l！', '$N整個身子撲上來，硬邦邦地撞向$n的$l！'],
    },

    'tr-clockwork-hound': {
      id: 'tr-clockwork-hound',
      name: '發條鐵犬',
      ids: ['clockwork hound', 'hound', 'dog', '發條鐵犬', '鐵犬', '發條犬'],
      desc: '一隻黃銅與鐵片拼成的獵犬，背上插著一把大大的發條鑰匙，走一步就轉一格。牠的眼睛是兩片綠玻璃，鼻子裡裝著會噴蒸汽的小風箱，鐵齒咬合時喀嚓作響。主人早已不知去向，牠卻依然守著這條巷子。',
      gender: 'none',
      level: 33,
      flags: [],
      skills: { unarmed: 33, dodge: 33, parry: 26 },
      chat: { chance: 0.02, lines: ['*背上的發條鑰匙喀噠轉了一格，鼻孔噴出兩縷白汽。', '*用綠玻璃眼睛盯著你，喉嚨裡的齒輪嗡嗡低鳴。'] },
      attackMsgs: ['$N鐵齒喀嚓一合，咬向$n的$l！', '$N發條猛地鬆開，整個身子彈撞向$n的$l！', '$N鼻中噴出滾燙蒸汽，燙向$n的$l！'],
    },

    'tr-belfry-bat': {
      id: 'tr-belfry-bat',
      name: '銅翼鐘蝠',
      ids: ['belfry bat', 'bat', '銅翼鐘蝠', '鐘蝠', '蝙蝠'],
      desc: '一隻翼展比手臂還長的大蝙蝠，翼膜上長著暗綠銅鏽般的斑紋，拍動時會發出細微的金屬嗡鳴。牠們成群倒掛在大鐘裡頭，據說是聽了太多年鐘聲，連叫聲都帶著回音；被吵醒時會尖嘯著直撲人臉。',
      gender: 'female',
      level: 38,
      flags: ['animal'],
      skills: { unarmed: 38, dodge: 38, parry: 30 },
      chat: { chance: 0.02, lines: ['*倒掛在鐘舌下，翅膀一收一展地發出嗡鳴。', '*發出一聲帶著回音的尖嘯，震得鐘身微微顫響。'] },
      attackMsgs: ['$N從鐘頂俯衝而下，利齒咬向$n的$l！', '$N銅綠翼膜一掃，刮過$n的$l！', '$N尖嘯著貼身急掠，在$n的$l抓出一道血痕！'],
    },

    'tr-outcast-swordsman': {
      id: 'tr-outcast-swordsman',
      name: '棄徒劍匪',
      ids: ['outcast swordsman', 'outcast', 'bandit', '棄徒劍匪', '劍匪', '棄徒'],
      desc: '一個披著破舊練功服的青年，衣襟上原本繡著徽紋的地方被撕掉了一塊。據說他是被逐出師門的弟子，劍學到一半便流落山野，如今提著一柄崩口長劍在石坡上攔路收錢，招式凌厲卻雜亂無章。',
      gender: 'male',
      level: 43,
      flags: [],
      skills: { unarmed: 43, dodge: 43, parry: 34 },
      chat: { chance: 0.02, lines: ['哼，說我學不成？我倒要讓你看看我學成了沒有！', '*在石板上磨著那柄崩口長劍，嘴裡念念有詞。'] },
      attackMsgs: ['$N一劍斜挑，劍尖直刺$n的$l！', '$N使出半套不成章法的劍招，亂劈$n的$l！', '$N劍勢一收，反手用劍柄撞向$n的$l！'],
      drops: [{ item: 'common/salve', chance: 0.2 }],
    },

    'tr-frost-leopard': {
      id: 'tr-frost-leopard',
      name: '霜崖雪豹',
      ids: ['frost leopard', 'leopard', '霜崖雪豹', '雪豹', '豹'],
      desc: '一頭灰白毛色、綴滿墨黑環斑的雪豹，粗長的尾巴幾乎和身子一樣長。牠伏在松後積雪裡時，就算走到跟前也看不出來；一旦撲出，四爪踏雪無聲，轉眼便到了身前。牠的眼睛是淺淺的冰藍色。',
      gender: 'female',
      level: 48,
      flags: ['animal'],
      skills: { unarmed: 48, dodge: 48, parry: 38 },
      chat: { chance: 0.02, lines: ['*伏在積雪裡一動不動，只有尾尖輕輕擺了擺。', '*舔了舔前爪上的冰碴，冰藍的眼睛半瞇著。'] },
      attackMsgs: ['$N從雪堆裡暴起，利爪撕向$n的$l！', '$N踏雪無聲地繞到身側，一口咬向$n的$l！', '$N長尾一甩，帶起一片冰雪抽向$n的$l！'],
    },

    'tr-sword-wraith': {
      id: 'tr-sword-wraith',
      name: '劍塚遊魂',
      ids: ['sword wraith', 'wraith', '劍塚遊魂', '遊魂', '劍魂'],
      desc: '一團依附在斷劍上的灰白魂影，看得出是個持劍的人形，五官卻像被霧抹去了。它生前大概就死在這片劍塚，執念不散，仍一遍又一遍地練著同一招劍式；有人闖進來，它便把來人當成當年的對手。',
      gender: 'none',
      level: 53,
      flags: [],
      skills: { unarmed: 53, dodge: 53, parry: 42 },
      chat: { chance: 0.02, lines: ['*對著空無一人的地方，一遍又一遍地演練同一招劍式。', '*魂影一陣晃動，身旁的斷劍嗡嗡顫鳴起來。'] },
      attackMsgs: ['$N化作一道灰白劍光，穿透$n的$l！', '$N手中虛影長劍一抖，冷冷刺向$n的$l！', '$N引動滿地斷劍齊鳴，劍氣割向$n的$l！'],
    },

    'tr-blade-ridge-lizard': {
      id: 'tr-blade-ridge-lizard',
      name: '鐵脊劍蜥',
      ids: ['blade ridge lizard', 'lizard', '鐵脊劍蜥', '劍蜥', '蜥蜴'],
      desc: '一頭身長近兩丈的巨蜥，背脊上豎著一整排鐵灰色骨板，邊緣薄如刀刃，遠看像插了一排斷劍。牠喜歡趴在焦石上曬雷雨間短暫的日光，動作看似遲緩，尾巴一掃卻能把巨石劈成兩半。',
      gender: 'male',
      level: 58,
      flags: ['animal'],
      skills: { unarmed: 58, dodge: 58, parry: 46 },
      chat: { chance: 0.02, lines: ['*趴在焦黑的巨石上，慢慢吐了吐分叉的舌頭。', '*背上的骨板一片片豎起又放下，發出金屬摩擦般的聲響。'] },
      attackMsgs: ['$N巨尾橫掃，刀刃般的骨板劈向$n的$l！', '$N張開血盆大口，狠狠咬住$n的$l！', '$N猛一側身，背脊骨板刮過$n的$l！'],
    },

    'tianjian-disciple': {
      name: '天劍派弟子',
      title: '天劍派',
      ids: ['tianjian disciple', 'disciple', '天劍派弟子', '劍心堂弟子', '天劍弟子'],
      desc: '一名身穿月白劍袍的年輕弟子，正以抹布細細擦拭劍心堂兩側的木人樁。他腰間懸著一柄未開鋒的長劍，見你進門，規規矩矩地抱拳行禮：「劍心堂重地，請勿大聲喧嘩。」',
      gender: 'male',
      level: 40,
      flags: ['nokill'],
      ask: {
        '天劍派|劍心堂|雲天翔': '天劍派以劍心堂為本，掌門雲天翔師尊在後面的天劍靜室清修。前院是江津武館，南邊山門通往武館；御法宗在東北。',
        '天劍靜室|御法宗|魔界': '靜室在劍心堂樓上（up）；御法宗要出山門往西南回武館，再往東北走。近來魔界之門異動，皇極禁地也鎖得更嚴了。',
      },
      chat: { chance: 0.02, lines: ['*把木人樁擦得錚亮。', '劍心通明，方能一劍破萬法。', '師尊說過，練劍先練心。'] },
    },
  },

  items: {
    'dream-shard': {
      name: '封印靈晶',
      ids: ['seal crystal', 'dream shard', 'shard', '封印靈晶', '靈晶'],
      unit: '片',
      desc: '十六年前御法宗初代宗主封印魔界之門時散落的純淨靈晶，觸手微溫，散發克制魔氣的清光。',
      type: 'misc',
      value: 10,
      weight: 1,
    },
    'lullaby-score': {
      name: '御法封魔錄',
      ids: ['seal scroll', 'lullaby score', '封魔錄', '御法封魔錄'],
      unit: '卷',
      desc: '御法宗鎮派秘籍，詳載茅山十二盤與修補魔界之門封印大陣的完整道家符咒。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },
    'hourglass-key': {
      name: '魔門鑰印',
      ids: ['gate key', 'hourglass key', 'key', '魔門鑰印', '鑰印'],
      unit: '把',
      desc: '厲劍擎自影魔塔秘藏中取出的暗金符鑰，能打開通往封印之地魔道深淵的結界。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },
    'dream-rapier': {
      name: '流雲細劍',
      ids: ['cloud rapier', 'rapier', 'sword', '流雲細劍', '細劍', '劍'],
      unit: '把',
      desc: '仿天劍派劍式打造的輕靈長劍，出招行雲流水。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 20 },
      value: 1800,
      weight: 2,
    },
    'pillow-mail': {
      name: '八卦護心甲',
      ids: ['bagua mail', 'pillow mail', 'armor', '八卦護心甲', '護心甲', '軟甲'],
      unit: '件',
      desc: '內繡御法宗護身八卦符的輕巧軟甲，能大幅減緩影魔侵蝕。',
      type: 'armor',
      armor: { slot: 'body', ac: 10 },
      value: 2200,
      weight: 3,
    },
    'dawn-watch': {
      name: '太上護心鏡',
      ids: ['taishang mirror', 'dawn watch', '護心鏡', '太上護心鏡'],
      unit: '面',
      desc: '擊潰魔道老者後自深淵淨化而出的古銅道鏡，佩於胸前可鎮守靈台、諸邪不侵。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 5 },
      value: 3800,
      weight: 1,
    },

    // ---------- 裝備支線的獎勵 ----------
    'side-sealgate-robe': {
      name: '封門紫綬袍',
      ids: ['sealgate robe', 'robe', '封門紫綬袍', '紫綬袍', '道袍'],
      unit: '件',
      desc: '御法宗初代宗主封印魔界之門時所穿的紫綬道袍，衣襟以金線繡滿封魔符紋，在深淵沉了十六年仍不沾半點魔氣。',
      type: 'armor',
      armor: { slot: 'body', ac: 8 },
      value: 7440,
      weight: 4,
    },

    'side-duanyi-blade': {
      name: '斷義妖刀',
      ids: ['duanyi blade', 'blade', '斷義妖刀', '妖刀', '刀'],
      unit: '把',
      desc: '厲劍擎叛出天劍派後親手重鍛的長刀，刀背開出一道劍脊，劈落時刀氣與劍氣同時迸發。刀身刻著「斷義」二字，摸上去總是溫熱的。',
      type: 'weapon',
      weapon: { skill: 'blade', damage: 21 },
      value: 7800,
      weight: 5,
    },

    'side-jingzhe-fist-manual': {
      name: '《驚蟄拳譜》',
      ids: ['jingzhe fist manual', 'manual', 'book', '驚蟄拳譜', '拳譜', '秘笈'],
      unit: '本',
      desc: '龍青天走火入魔時親筆寫下的拳法手冊，字跡越到後頭越潦草。每一招都講究沉肩蓄勁、一發如春雷破土，頁緣滿是反覆塗改的批註。研讀可練成皇極驚天拳（study），基本拳腳要比它高。',
      type: 'book',
      book: { skill: 'huangji-fist', max: 66 },
      value: 9200,
      weight: 1,
    },
  },

  story: {
    title: '魔界之門・天劍封魔',
    giver: 'maid',
    topic: '魔門|天劍劫|厲劍擎|魔界',
    min: 35,
    intro: '雲天翔神情凝重地按住劍柄：「十六年前，御法宗初代宗主以肉身封印了魔界之門。如今叛出本門的二師兄厲劍擎不僅霸佔影魔塔，還暗中勾結深淵裡的魔道老者欲破封印！皇極少主龍青天更因魔氣干擾奪走了《御法封魔錄》。請助天劍派與御法宗一臂之力，重封魔界之門！」',
    steps: [
      {
        title: '蒐集封印靈晶',
        desc: '到迷藏深澗、昊龍城・龍泉湖與影魔塔下尋回三片散落的「封印靈晶」（皇極禁衛、龍泉妖魅與影魔侍從身上也會掉落）。',
        goal: { type: 'collect', item: 'dream-shard', count: 3 },
        done: '三片封印靈晶在行囊中交相輝映，清澈靈光微微壓制了四周浮動的魔氣。',
        reward: { exp: 3200, pot: 1000, gold: 800 },
      },
      {
        title: '皇極禁地奪錄',
        desc: '從御法宗外門鎮往南進皇極藏書閣，往下（down）進入皇極禁地，制伏走火入魔的「龍青天」，取回「御法封魔錄」。',
        goal: { type: 'collect', item: 'lullaby-score', count: 1 },
        done: '龍青天眼中的魔紅漸漸褪去，喘息跌坐於地，手中《御法封魔錄》完好歸還！',
        reward: { exp: 4200, pot: 1400, gold: 1050 },
      },
      {
        title: '重繪封魔大陣',
        desc: '登上御法宗外門鎮上方的御法宗總壇，將「御法封魔錄」交給張天師（give 封魔錄 to 張天師）。',
        goal: { type: 'give', npc: 'craftsman', item: 'lullaby-score' },
        done: '張天師大喜，立即執桃木劍重繪封魔大陣：「陣法已復原七成！如今只差奪回厲劍擎在影魔塔藏匿的『魔門鑰印』，就能隨晴明宗主踏入深淵根除魔源！」',
        reward: { exp: 2000, pot: 700, gold: 500 },
      },
      {
        title: '影魔塔誅叛徒',
        desc: '從天劍派劍心堂往東到影魔塔下，再往東攻入影魔塔・絕刀殿，擊敗絕刀盟盟主「厲劍擎」，奪取「魔門鑰印」。',
        goal: { type: 'collect', item: 'hourglass-key', count: 1 },
        done: '厲劍擎妖刀斷折，不甘倒地！你拾起「魔門鑰印」，天劍派滅門血仇終於得以伸張。',
        reward: { exp: 5400, pot: 1800, gold: 1350 },
      },
      {
        title: '深入魔道深淵',
        desc: '攜帶魔門鑰印前往封印之地・魔界之門（由龍泉湖往東北或影魔塔下往西北），再往下（down）踏入封印之地・魔道深淵。',
        goal: { type: 'enter', room: 'throne' },
        done: '魔門鑰印化解了深淵禁制，枯樹血霧中，那名深不可測的魔道老者緩緩睜開了血紅雙眼！',
        reward: { exp: 6000, pot: 2000, gold: 1500 },
      },
      {
        title: '決戰魔道老者',
        desc: '在魔道深淵擊敗幕後魔頭「魔道老者」。小心他背後伸出骷髏毒蛇魔臂的蓄力絕殺！',
        goal: { type: 'kill', target: 'nightmare-king', count: 1 },
        done: '最後一擊斬斷骷髏魔臂，魔道老者發出狂笑化為黑煙散盡！三片封印靈晶凌空飛起融入大陣，魔界之門轟然閉合！',
        reward: { exp: 38000, pot: 12000, gold: 9500, title: '劍心御法使' },
      },
    ],
    finale: '魔界之門重歸沉寂，影魔塔的戾氣一掃而空。晴明與張天師設宴致謝，清醒過來的龍青天親自登門致歉；天劍靜室內，雲天翔微笑向你抱拳：「以心御劍，劍心自在——異想世界永遠記得你的恩情。」',
    thanks: '雲天翔笑道：「天劍派與御法宗的大門永遠為你敞開，改日再一起切磋翔天流雲劍吧！」',
  },

  stories: [
    {
      id: 'w-dream-side-weapon',
      title: '絕刀殿奪刀',
      giver: 'merchant',
      topic: '兵器情報|神兵',
      min: 47,
      levels: '47–62',
      intro: '藥舖掌櫃把一柄細劍掛回架上，壓低嗓子：「小店賣的都是正經兵器，真正的凶刃在影魔塔。厲劍擎那把刀叫『斷義』，一刀劈下刀氣劍氣齊出，據說是他叛出天劍派那晚親手重鍛的。晴明宗主守在魔界之門盯著那座塔，你先去問他。」',
      steps: [
        {
          title: '魔門問刀',
          desc: '從江津武館前院往東北經外門鎮往北到影魔塔下，再往西北到封印之地・魔界之門，向「晴明」打聽厲劍擎的刀（ask 晴明 about 妖刀）。',
          goal: { type: 'ask', npc: 'w-dream/qingming', topic: '妖刀|斷義妖刀' },
          done: '晴明指尖結印，望向東南：「那把刀的刀背開了一道劍脊，所以一刀兩勁。往東南回影魔塔下，再往東上絕刀殿。他舉刀凝氣時立刻防禦；打到一半他會吸塔裡的魔氣回傷，要一鼓作氣。」',
          reward: { exp: 4160, pot: 1300, gold: 1300 },
        },
        {
          title: '斷義之刃',
          desc: '從影魔塔下往東攻入影魔塔・絕刀殿，擊敗絕刀盟盟主「厲劍擎」。外門鎮的絕刀盟刀手與塔下的龍泉妖魅會沿路攔截。',
          goal: { type: 'kill', target: 'w-dream/hourglass-keeper', count: 1 },
          done: '厲劍擎的刀勢一亂，刀氣與劍氣在塔壁上互相撞碎。他鬆手的瞬間，那柄刀背帶脊的妖刀落在你腳邊，刀身上「斷義」二字還在發燙。',
          reward: { exp: 20800, pot: 5200, gold: 6240, items: ['w-dream/side-duanyi-blade'] },
        },
        {
          title: '藥舖回報',
          desc: '從影魔塔下往南到御法宗・外門鎮，再往西南回到江津武館前院，向「藥舖掌櫃」回報（ask 藥舖掌櫃 about 回報）。',
          goal: { type: 'ask', npc: 'w-dream/merchant', topic: '覆命|消息|回報' },
          done: '藥舖掌櫃繞著刀看了三圈，硬是沒敢伸手：「這刀小店不收也不賣，你自己帶著最好。只是記得，它斬過同門，可別讓它再斬第二回。」',
          reward: { exp: 4160, pot: 1300, gold: 1300 },
        },
      ],
      finale: '影魔塔上的刀痕不再滲出魔氣，絕刀盟的刀手陸續散去。天劍派弟子路過武館時，總會多看你腰間那把刀一眼。',
      thanks: '藥舖掌櫃笑道：「那把刀用得慣嗎？磨刀石和刀油，小店都替你留著。」',
    },
    {
      id: 'w-dream-side-armor',
      title: '深淵取袍',
      giver: 'craftsman',
      topic: '防具情報|寶甲',
      min: 57,
      levels: '57–72',
      intro: '張天師望著缺角的封魔陣，緩緩道：「十六年前初代宗主封門時，身上穿著一件紫綬道袍，人與袍一同沉進了深淵。如今那件道袍被魔道老者墊在魔座底下，袍上的符紋一天比一天暗。晴明宗主守在魔界之門，深淵的動靜他最清楚，你先去問他。」',
      steps: [
        {
          title: '門前問袍',
          desc: '從御法宗總壇往下到外門鎮，往北到影魔塔下，再往西北到封印之地・魔界之門，向「晴明」打聽封門道袍（ask 晴明 about 道袍）。',
          goal: { type: 'ask', npc: 'w-dream/qingming', topic: '道袍|封門紫綬袍' },
          done: '晴明收起六道印，望向腳下漩渦：「每到子時，魔座底下會透出一線紫光，就是那件袍上的符紋。從這裡往下便是魔道深淵。那老者背後伸出骷髏魔臂時是在蓄力，看見了立刻防禦，別貪攻。」',
          reward: { exp: 4960, pot: 1550, gold: 1550 },
        },
        {
          title: '魔座之下',
          desc: '從封印之地・魔界之門往下（down）進入魔道深淵，擊敗「魔道老者」。他傷重時會喚出影魔侍從，最好組隊前往。',
          goal: { type: 'kill', target: 'w-dream/nightmare-king', count: 1 },
          done: '魔道老者化作黑煙散去，魔座崩成一地枯木。碎木底下露出一角紫色衣襟，你撥開灰燼拾起那件封門紫綬袍，袍上的符紋一碰到你的手便重新亮起。',
          reward: { exp: 24800, pot: 6200, gold: 7440, items: ['w-dream/side-sealgate-robe'] },
        },
        {
          title: '總壇覆命',
          desc: '從魔界之門往東南到影魔塔下，往南到外門鎮再往上回御法宗總壇，向「張天師」回報（ask 張天師 about 覆命）。',
          goal: { type: 'ask', npc: 'w-dream/craftsman', topic: '覆命|消息|回報' },
          done: '張天師雙手捧袍端詳良久，又鄭重披回你肩上：「初代宗主穿著它封了魔門，如今它選了你。穿上它，魔氣便近不得身。」',
          reward: { exp: 4960, pot: 1550, gold: 1550 },
        },
      ],
      finale: '總壇祭壇旁多了一盞長明燈，張天師說是替初代宗主點的。你身上紫綬袍的符紋在燈下微微發亮，像在回應。',
      thanks: '張天師撫鬚笑道：「那件道袍可還安好？符紋若褪了色，拿回總壇，我替你重描。」',
    },
    {
      id: 'w-dream-side-book',
      title: '禁地拳譜',
      giver: 'cat',
      topic: '秘笈情報|武學秘笈',
      min: 41,
      levels: '41–56',
      intro: '江雲揉了揉拳上的老繭：「皇極門少主龍青天練功走火，這些日子把悟到的拳法一招招寫在冊子上，封面題作《驚蟄拳譜》。人雖入了魔，拳理卻是真的好。御法宗的張天師跟他交過手，你先上總壇問問。」',
      steps: [
        {
          title: '總壇問拳',
          desc: '從江津武館前院往東北到御法宗・外門鎮，往上（up）登上御法宗總壇，向「張天師」打聽龍青天的拳譜（ask 張天師 about 拳譜）。',
          goal: { type: 'ask', npc: 'w-dream/craftsman', topic: '拳譜|驚蟄拳譜' },
          done: '張天師撫鬚道：「那孩子一拳下來，龍氣像春雷滾地，我的桃木劍斷了兩柄。拳譜他貼身收著。從外門鎮往南進皇極藏書閣，再往下便是禁地。他龍氣一壓，人會動彈不得，先穩住心神。」',
          reward: { exp: 3680, pot: 1150, gold: 1150 },
        },
        {
          title: '禁地驚雷',
          desc: '從御法宗・外門鎮往南進皇極藏書閣，往下（down）進入皇極禁地，擊敗走火入魔的「龍青天」。藏書閣的皇極禁衛不少，小心被圍。',
          goal: { type: 'kill', target: 'w-dream/book-demon', count: 1 },
          done: '龍青天一拳落空，踉蹌靠上刻字的石壁，眼中的血紅慢慢退去。他從懷裡摸出一本被汗水浸皺的冊子，苦笑著遞給你：「拿去吧，留在我手上只會害人。」',
          reward: { exp: 18400, pot: 4600, gold: 5520, items: ['w-dream/side-jingzhe-fist-manual'] },
        },
        {
          title: '武館回報',
          desc: '從皇極藏書閣往北到御法宗・外門鎮，再往西南回到江津武館前院，向「江雲」回報（ask 江雲 about 回報）。',
          goal: { type: 'ask', npc: 'w-dream/cat', topic: '覆命|消息|回報' },
          done: '江雲翻開拳譜看了半晌，嘆道：「十七歲就想得出這些變化，可惜心太急。你練的時候記住，拳勁要等氣到了才發，別學他硬催。」',
          reward: { exp: 3680, pot: 1150, gold: 1150 },
        },
      ],
      finale: '武館的練功紙人換上了新拳印，拳痕深處隱隱帶著雷聲。聽說龍青天醒來後閉門靜坐，再也不急著求突破了。',
      thanks: '江雲笑道：「那本拳譜練到哪一招了？哪天來武館拆給我看看。」',
    },
  ],
};

applyRouteFixes('w-dream', zoneData);
applyEastDreamExtras('w-dream', zoneData);


// v79：任務去重＋尋寶支線多樣化（quest-dedupe-a：capital／w-eastern／w-dream／w-jianghu／w-xiake）
{
  const __P = {
  "items": {
    "blade-soul-iron": {
      "name": "斷義刀魂鐵",
      "ids": [
        "blade soul iron",
        "duanyi iron",
        "斷義刀魂鐵",
        "刀魂鐵"
      ],
      "unit": "塊",
      "desc": "絕刀殿深處的刀魂凝結成一塊黑沉鐵胎，入手冰冷，耳邊似有斷刀悲鳴。用它重鑄妖刀，刀身會留下永不癒合的一線暗紅。",
      "type": "misc",
      "value": 2100,
      "weight": 2
    },
    "sealgate-robe-shard": {
      "name": "封門紫綬布片",
      "ids": [
        "sealgate robe shard",
        "sealgate shard",
        "封門紫綬布片",
        "紫綬布片"
      ],
      "unit": "片",
      "desc": "天劍派山門前拾到的一角紫綬布，金線勾著半個封門符印；布面殘留著封印深淵的冷香。",
      "type": "misc",
      "value": 1800,
      "weight": 1
    }
  },
  "npcs": {
    "seal-robe-warden": {
      "name": "封門紫綬衛 玄衣",
      "title": "封印之地・封門紫綬衛",
      "ids": [
        "seal robe warden",
        "warden xuanyi",
        "玄衣",
        "封門紫綬衛",
        "紫綬衛"
      ],
      "gender": "male",
      "level": 120,
      "desc": "封印之地深處的守袍人，身披一襲繡滿封門符印的紫綬長袍，面容藏在兜帽陰影裡。她守著魔道深淵的衣冠封印，也守著封門紫綬袍不落凡俗。",
      "flags": [
        "spar"
      ],
      "skills": {
        "unarmed": 120,
        "sword": 120,
        "dodge": 110,
        "parry": 112,
        "force": 115
      },
      "abilities": [
        {
          "name": "紫綬封門",
          "kind": "damage",
          "mult": 2.5,
          "chance": 0.15,
          "msg": "$N紫袖一揮，袖口符印亮起，一道封門紫氣如長綬般抽向$n的$l！"
        },
        {
          "name": "玄衣縛魂",
          "kind": "busy",
          "rounds": 2,
          "chance": 0.11,
          "msg": "$N低聲誦咒，紫綬無風自揚，$n只覺神魂被輕輕一束，動作頓時澀滯！"
        }
      ],
      "drops": [
        {
          "item": "common/salve",
          "chance": 0.5
        },
        {
          "item": "common/neili-pill",
          "chance": 0.4
        }
      ],
      "chat": {
        "chance": 0.03,
        "lines": [
          "深淵的風，總想掀開這件袍子。",
          "*兜帽下的目光微微抬起，紫綬上的符印閃了一閃。",
          "站穩了，別讓影子先動。"
        ]
      },
      "ask": {
        "封門紫綬衛|玄衣|紫綬袍|封印": "封門紫綬袍不是一件衣裳，是一道符。穿上它的人，得先擋得住深淵的誘惑，再談守護。",
        "魔道深淵|封印之地|深淵|試煉": "魔道深淵就在腳下；封印雖在，魔息從未斷過。你既然找到這件袍子的碎片，就來試試能否承接完整的紫綬。"
      }
    },
    "jingzhe-warden": {
      "name": "驚蟄拳衛 雷七",
      "title": "皇極禁地・驚蟄拳衛",
      "ids": [
        "jingzhe warden",
        "fist warden leiqi",
        "雷七",
        "驚蟄拳衛",
        "驚蟄拳衛 雷七"
      ],
      "gender": "male",
      "level": 125,
      "desc": "皇極禁地看守拳譜的石傀衛士，關節間纏滿細小銅鏈，每動一拳便如春雷破土。它的拳路正是《驚蟄拳譜》的活註腳：不講花巧，只講一拳驚醒蟄伏的力道。",
      "flags": [
        "spar"
      ],
      "skills": {
        "unarmed": 125,
        "sword": 125,
        "dodge": 115,
        "parry": 117,
        "force": 120
      },
      "abilities": [
        {
          "name": "驚蟄破土",
          "kind": "damage",
          "mult": 2.6,
          "chance": 0.16,
          "msg": "$N拳峰一沉，如春雷破土般自下而上轟出，直震$n的$l！"
        },
        {
          "name": "連環震脈",
          "kind": "busy",
          "rounds": 2,
          "chance": 0.1,
          "msg": "$N雙拳連震，銅鏈嘩然作響，$n被震得氣血翻騰，一時難以站穩！"
        }
      ],
      "drops": [
        {
          "item": "common/salve",
          "chance": 0.5
        },
        {
          "item": "common/neili-pill",
          "chance": 0.4
        }
      ],
      "chat": {
        "chance": 0.03,
        "lines": [
          "春雷一響，百蟲皆驚。拳也一樣。",
          "*銅鏈隨呼吸輕響，拳面泛起淡淡雷光。",
          "出手要快，收手要更穩。"
        ]
      },
      "ask": {
        "驚蟄拳衛|雷七|拳譜|驚蟄": "拳譜不是給人背的，是給人打的。驚蟄一到，蟄伏的力道自會醒來；你準備好了嗎？",
        "皇極禁地|禁地|拳衛|試煉": "這片禁地藏著皇極拳譜的真意；想帶走《驚蟄拳譜》，先接下我的驚蟄三震。"
      }
    }
  },
  "spawns": {
    "hourglass": [
      {
        "item": "blade-soul-iron",
        "max": 1
      }
    ],
    "castle-gate": [
      {
        "item": "sealgate-robe-shard",
        "max": 1
      }
    ],
    "throne": [
      {
        "npc": "seal-robe-warden",
        "max": 1
      }
    ],
    "library-stacks": [
      {
        "npc": "jingzhe-warden",
        "max": 1
      }
    ]
  },
  "lines": {
    "w-dream-side-weapon": {
      "finalItems": [
        "w-dream/side-duanyi-blade"
      ],
      "steps": {
        "1": {
          "title": "絕刀殿取魂鐵",
          "desc": "進入影魔塔的絕刀殿（hourglass），在斷刀堆中拾取「斷義刀魂鐵」。",
          "goal": {
            "type": "collect",
            "item": "w-dream/blade-soul-iron",
            "count": 1
          },
          "done": "你在斷刀堆底摸到一塊黑沉鐵胎，刀魂鐵在掌中發出一聲低沉的刀鳴。"
        },
        "2": {
          "title": "藥舖覆命",
          "desc": "回江津武館前院的藥舖，把「斷義刀魂鐵」交給藥舖掌櫃，請他轉交鑄刀師重鑄斷義妖刀。",
          "goal": {
            "type": "give",
            "npc": "w-dream/merchant",
            "item": "w-dream/blade-soul-iron"
          },
          "done": "藥舖掌櫃把刀魂鐵封進木匣，不一會兒鑄刀師便送來一柄斷義妖刀：刀身如墨，刃口卻泛著一線暗紅，像是不肯熄滅的刀魂。"
        }
      }
    },
    "w-dream-side-armor": {
      "finalItems": [
        "w-dream/side-sealgate-robe"
      ],
      "steps": {
        "1": {
          "title": "山門拾紫綬",
          "desc": "到天劍派山門（castle-gate）拾取「封門紫綬布片」。",
          "goal": {
            "type": "collect",
            "item": "w-dream/sealgate-robe-shard",
            "count": 1
          },
          "done": "你在山門石階縫裡撿到一角紫綬布，金線符印依然清晰，布面透著封印深處的冷香。"
        },
        "2": {
          "title": "深淵試袍",
          "desc": "進入封印之地的魔道深淵（throne），與「封門紫綬衛 玄衣」切磋；勝出才能讓完整的封門紫綬袍認主。",
          "goal": {
            "type": "duel",
            "target": "w-dream/seal-robe-warden",
            "count": 1
          },
          "done": "玄衣解下身上的紫綬長袍，親手披到你肩頭：「深淵的冷，從今往後由你替它擋著。」"
        }
      }
    },
    "w-dream-side-book": {
      "finalItems": [
        "w-dream/side-jingzhe-fist-manual"
      ],
      "steps": {
        "1": {
          "title": "皇極禁地",
          "desc": "自皇極藏書閣進入皇極禁地（library-stacks），追查《驚蟄拳譜》的真本。",
          "goal": {
            "type": "enter",
            "room": "w-dream/library-stacks"
          },
          "done": "禁地深處書頁翻飛如蝶，一道纏著銅鏈的石傀身影自書架陰影間走出，拳面雷光隱現。"
        },
        "2": {
          "title": "驚蟄三震",
          "desc": "在皇極禁地與「驚蟄拳衛 雷七」切磋，接下驚蟄三震。",
          "goal": {
            "type": "duel",
            "target": "w-dream/jingzhe-warden",
            "count": 1
          },
          "done": "雷七收拳，銅鏈嘩然垂落；書架頂端飛下一冊泛黃拳譜，封面四個墨字如雷貫耳：《驚蟄拳譜》。"
        }
      }
    }
  }
};
  const __line = (id) => {
    const line = (zoneData.stories || []).find((s) => s.id === id);
    if (!line) throw new Error('[v79] side story missing: ' + id);
    return line;
  };
  for (const [k, v] of Object.entries(__P.items || {})) {
    if (zoneData.items[k]) throw new Error('[v79] item already exists: ' + k);
    zoneData.items[k] = v;
  }
  for (const [k, v] of Object.entries(__P.npcs || {})) {
    if (zoneData.npcs[k]) throw new Error('[v79] npc already exists: ' + k);
    zoneData.npcs[k] = v;
  }
  for (const [roomKey, spawns] of Object.entries(__P.spawns || {})) {
    const room = zoneData.rooms[roomKey];
    if (!room) throw new Error('[v79] room missing: ' + roomKey);
    room.spawns ||= [];
    for (const entry of spawns) {
      const id = entry.npc || entry.item;
      if (!room.spawns.some((s) => (s.npc || s.item) === id)) room.spawns.push(entry);
    }
  }
  for (const [npcKey, asks] of Object.entries(__P.askAdd || {})) {
    const npc = zoneData.npcs[npcKey];
    if (!npc) throw new Error('[v79] ask target missing: ' + npcKey);
    npc.ask ||= {};
    for (const [topic, ans] of Object.entries(asks)) if (!(topic in npc.ask)) npc.ask[topic] = ans;
  }
  for (const [id, patch] of Object.entries(__P.lines || {})) {
    const line = __line(id);
    for (const k of ['giver', 'topic', 'intro', 'thanks']) if (k in patch) line[k] = patch[k];
    const finalItems = patch.finalItems || [];
    if (finalItems.length) {
      const s1 = line.steps[1];
      const s2 = line.steps[2];
      const old1 = s1.reward || {};
      const old2 = s2.reward || {};
      s1.reward = { ...old1, items: [] };
      delete s1.reward.title;
      s2.reward = { ...old2, items: [...(old2.items || []), ...finalItems] };
      if (old1.title && !s2.reward.title) s2.reward.title = old1.title;
    }
    for (const [idx, patchStep] of Object.entries(patch.steps || {})) {
      const st = line.steps[Number(idx)];
      if (!st) throw new Error('[v79] step missing: ' + id + '#' + idx);
      Object.assign(st, patchStep);
    }
  }
}

export default zoneData;

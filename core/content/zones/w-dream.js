export default {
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
      desc: '寬敞的武館院落立著一排練功紙人，江津武館師父「江雲」正坐鎮院心指點新手配點與武學；一旁藥舖與雜貨攤擺滿補精補氣良藥與精鐵細劍。西邊出村是迷藏森林，東邊為御法宗外門鎮，北邊山道則通往山林重建的天劍派。南邊回新手村靈門。',
      exits: { south: 'entry', west: 'candy-forest', east: 'clock-town', north: 'castle-gate' },
      flags: ['inn', 'outdoor', 'safe'],
      spawns: [{ npc: 'cat', max: 1 }, { npc: 'merchant', max: 1 }],
      details: {
        '紙人|武館': '幾個練功紙人上佈滿「春寒殘雪」詠春奧義與春風拳的拳印。',
      },
    },

    'candy-forest': {
      name: '迷藏森林',
      desc: '新手村外霧氣迷離的古林，是異想世界菜鳥打怪練功的第一站。林中怪石嶙峋、古樹盤根，近來因魔界之門鬆動，成群妖化野獸與樹魔在林間四處作亂。東邊回江津武館，北邊是林中深澗。',
      exits: { east: 'plaza', north: 'syrup-falls' },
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
      desc: '武館東邊是一座香火與符紙氣息濃厚的小鎮，街頭掛滿茅山八卦銅鏡，正是十六年前為抗衡魔界妖魔而成立的術士大派「御法宗」外圍。失控的絕刀盟衛士與妖傀在此橫行。往上（up）登上御法宗總壇，南邊通往皇極藏書閣，北邊前往影魔塔下，西回江津武館。',
      exits: { west: 'plaza', up: 'clock-tower', north: 'star-desert', south: 'library-gate' },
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
        '影魔塔|御法宗': '東邊外門鎮上是御法宗總壇，張天師坐鎮；再往北的影魔塔魔氣甚重，絕刀盟的厲劍擎正盤踞其上。',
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
      ask: {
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
};

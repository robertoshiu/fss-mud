import { applyRouteFixes } from '../route-fixes.js';

const zoneData = {
  id: 'w-fengyun',
  name: '異界・風雲再起',
  reset: 900,
  world: { key: 'fengyun', name: '風雲城', levels: '45–85', homage: '風雲再起' },

  rooms: {
    'entry': {
      name: '風雲城・南城門',
      desc: '星門的光芒褪去，你立身在一座氣勢磅礴的天下第一大城門前，城樓巨匾龍飛鳳舞地題著「風雲城」三字。古龍筆下的江湖氣息撲面而來：馬蹄踏過青石板，披風獵獵的浪子與豪俠絡繹不絕。城門旁，天下會天霜堂堂主秦霜負手而立，正打量著來往的年輕俠客。北面通往城西長街，東邊是熱鬧的金獅鏢局・千金肆，西側朱門便是天下會總壇「風雲堂」。用 portal home 可回萬界星門。',
      exits: { north: 'cloud-ladder', east: 'tea-pavilion', west: 'tianxia-hall' },
      flags: ['portal', 'safe', 'outdoor'],
      spawns: [{ npc: 'tianxia-senior', max: 1 }],
      details: {
        '牌坊|巨匾|風雲城': '風雲城乃天下武林中樞，天機閣、風雲閣、金錢幫總壇與紫禁皇城皆聚於此。',
        '天下會|風雲堂': '南城門西側的朱門之後便是天下會總壇；幫主雄霸與聶風、步驚雲等天下會高手都在堂中。',
      },
    },

    'tianxia-hall': {
      name: '天下會・風雲堂',
      desc: '朱門之後是一座氣派森嚴的總壇大殿，紅毯直鋪階前，壁上懸著「雄霸天下」四個鎏金大字。幫主雄霸端坐主位，目光如鷹；二弟子步驚雲抱劍立於左首，三弟子聶風負手站在右側，義女孔慈與雄霸之女幽若在旁侍立，南麟劍首之子斷浪則斜倚門柱，神色陰晴不定。東邊回到南城門。',
      exits: { east: 'entry' },
      flags: [],
      spawns: [
        { npc: 'xiongba', max: 1 },
        { npc: 'nie-feng', max: 1 },
        { npc: 'bu-jingyun', max: 1 },
        { npc: 'kongci', max: 1 },
        { npc: 'duanlang', max: 1 },
        { npc: 'youruo', max: 1 },
      ],
      details: {
        '雄霸天下|主位|牌匾': '「金麟豈是池中物，一遇風雲便化龍」——雄霸相信，天下終將盡入他手。',
        '風雲堂|議事': '天下會三堂（天霜堂、飛雲堂、風神堂）與幫主議事之處；秦霜在城門接引，聶風、步驚雲則常駐堂中。',
      },
    },

    'tea-pavilion': {
      name: '金獅鏢局・千金肆',
      desc: '臨街一座寬敞的武館與兵器肆，招牌上繪著威猛金獅。貨架擺滿精鋼長劍、軟甲、快靴與各色療傷丹藥，總鏢頭查猛正坐鎮櫃後擦拭兵刃。西邊回到南城門。',
      exits: { west: 'entry' },
      flags: ['inn', 'safe'],
      spawns: [{ npc: 'porter', max: 1 }],
      details: {
        '兵器|貨架': '架上擺著疾風劍、雲紋軟甲與踏雲靴，都是走跳風雲城必備之物。',
      },
    },

    'cloud-ladder': {
      name: '風雲城・城西長街',
      desc: '寬闊的青石長街連接南城門與中心廣場，街角茶肆裡江湖人壓低嗓音談論著「月圓之夜，紫禁之巔」的決戰傳聞。往西城外小徑可達群盜盤踞的狼山黑松嶺，往上（up）登上中心廣場，南邊回南城門。往北有一條通往西郊荒渡的小路，越往深處對手越強，是練功的去處。',
      exits: { south: 'entry', up: 'gate-plaza', west: 'roc-cliff', north: 'train-43' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'cloud-harpy', max: 2 }],
      details: {
        '茶肆|傳聞': '有人低語：「聽說白雲城主葉孤城與劍神西門吹雪即將決戰紫禁之巔，可金錢幫上官金虹也在暗中蠢動……」',
      },
    },

    'roc-cliff': {
      name: '狼山・黑松嶺',
      desc: '風雲城西外險惡山嶺，黑松森森，正是「盜王之王」朱五太爺麾下狼山群盜出沒之處。地上散著劫來的商旅貨物與斷裂兵刃，幾名兇悍狼山悍匪見人即撲。東邊回城西長街。',
      exits: { east: 'cloud-ladder' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'cloud-harpy', max: 2 }],
      details: {
        '黑松|貨物': '樹幹上刻著狼頭徽記，警示外人莫闖狼山地界。',
      },
    },

    'gate-plaza': {
      name: '風雲城・中心廣場',
      desc: '風雲城心一片開闊的白石廣場，正北高築「探花詩台」，東側朱門高懸「天機閣」匾額，西側則是名滿天下的「風雲閣」；西北邊林間小路通往城外的興雲莊。幾名受金錢幫收買的江湖亡命之徒在廣場邊緣虎視眈眈。往下回城西長街。',
      exits: { down: 'cloud-ladder', north: 'arena', east: 'rite-hall', west: 'stands', northwest: 'sutra-pavilion' },
      flags: ['outdoor'],
      spawns: [{ npc: 'lost-challenger', max: 2 }],
      details: {
        '天機閣|風雲閣': '東邊天機閣住著兵器譜第一的天機老人；西邊風雲閣則有小李探花李尋歡與四條眉毛陸小鳳。',
      },
    },

    'rite-hall': {
      name: '天機閣',
      desc: '古雅清幽的閣樓裡書卷茶香瀰漫，牆上高懸百曉生《兵器譜》拓本。一位身披灰袍、手握旱煙袋的白鬚老者悠然坐於茶案前——他正是兵器譜排名第一、逍遙派祖師「閒雲野鶴 天機老人」。西邊回中心廣場。',
      exits: { west: 'gate-plaza' },
      flags: ['safe'],
      spawns: [{ npc: 'elder', max: 1 }],
      details: {
        '兵器譜': '榜首：天機老人天機棒；第二：上官金虹龍鳳雙環；第三：小李飛刀李尋歡！',
      },
    },

    'stands': {
      name: '風雲閣',
      desc: '朱漆大門兩側懸著一副響徹江湖的對聯：「一門七進士，父子三探花」。閣內酒香清冽，面容清癯、手中削著木像的「小李飛刀 李尋歡」與留著四條眉毛、眼神機靈的「陸小鳳」正對飲深談。東邊回中心廣場，西邊則通往無雙城劍聖殿。',
      exits: { east: 'gate-plaza', west: 'wushuang-hall' },
      flags: ['outdoor', 'safe'],
      spawns: [{ npc: 'ling-suqiu', max: 1 }, { npc: 'duan', max: 1 }],
      details: {
        '對聯|木像': '木像雕得眉目如生，那是李尋歡念茲在茲的舊夢；陸小鳳則把玩著酒杯，正盤算皇城陰謀。',
      },
    },

    'arena': {
      name: '探花詩台',
      desc: '風雲城英雄豪傑比武題詩的圓形石台，石壁刻著「今日有酒今朝醉，哪管它日劍割頭」。自詩台向外延伸出三條決戰之路：西入金錢幫黃衣室，東往寒梅如雪的萬梅山莊，往上（up）九十九級金階則直上金錢幫「黃金塔」。南邊回中心廣場。',
      exits: { south: 'gate-plaza', west: 'ring-earth', east: 'ring-man', up: 'ring-heaven' },
      flags: ['outdoor'],
      spawns: [{ npc: 'lost-challenger', max: 2 }],
      details: {
        '石壁|題詩': '歷代風雲劍客在此留詩論武，酒痕與劍痕交錯。',
      },
    },

    'wushuang-hall': {
      name: '無雙城・劍聖殿',
      desc: '無雙城深處的一座青石劍殿，殿中只供一柄古劍與一塊無字石碑。北劍聖獨孤劍負手立於碑前，身上劍意如霜；少城主獨孤鳴抱劍侍立一旁，第二夢則靜靜坐在殿角，眉目間帶著一絲揮之不去的憂色。東邊回風雲閣。',
      exits: { east: 'stands' },
      flags: ['outdoor'],
      spawns: [
        { npc: 'jian-sheng', max: 1 },
        { npc: 'di-er-meng', max: 1 },
        { npc: 'dugu-ming', max: 1 },
      ],
      details: {
        '無字碑|古劍': '碑上無字，卻有一道淺淺劍痕；相傳是劍聖悟出「劍二十三」時所留。',
        '無雙城|劍聖': '無雙城立於風雲城西，城主獨孤一方；其兄獨孤劍人稱北劍聖，劍道修為更在城主之上。',
      },
    },

    'ring-earth': {
      name: '金錢幫・黃衣室',
      desc: '金錢幫總壇前殿一片森冷肅殺，牆面盡懸黃緞金錢旗。一名眼神死灰如枯井、慣用左手的黑衣劍客默立殿心，腰間只配一口平凡鐵劍——正是上官金虹最致命的殺人利器「左手劍 荊無命」。東邊退回探花詩台。',
      exits: { east: 'arena' },
      flags: ['outdoor'],
      spawns: [{ npc: 'earth-champ', max: 1 }],
      details: {
        '金錢旗': '金錢幫勢力遍布中原，幫中高手唯上官金虹馬首是瞻。',
      },
    },

    'ring-man': {
      name: '萬梅山莊・梅林劍台',
      desc: '寒雪紛飛，千樹白梅傲然怒放，白石劍台纖塵不染。一名白衣勝雪、面容冷峻如萬年寒冰的劍客負手立於梅下，腰佩名劍「寒天吹血」——當世劍神「西門吹雪」正靜候足以令他出劍的對手。西邊回探花詩台。',
      exits: { west: 'arena' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'man-champ', max: 1 }],
      details: {
        '白梅|劍台': '落梅未落地已被無形劍氣截成兩瓣，那是已臻無劍境界的劍神之威。',
      },
    },

    'ring-heaven': {
      name: '金錢幫・黃金塔',
      desc: '九十九級石階之巔，一座金碧輝煌的高塔遙望紫禁皇城——正是金錢幫幫主總壇「黃金塔」。塔心負手而立的黃袍霸主眼神如鷹，雙掌隱現龍鳳雙環寒光——兵器譜排名第二的「上官金虹」。塔後飛索往上（up）可通皇城太和殿階，往下回探花詩台。',
      exits: { down: 'arena', up: 'wind-eye' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'heaven-champ', max: 1 }],
      details: {
        '黃金塔|紫禁皇城': '從黃金塔極目遠眺，太和殿金瓦與紫禁之巔盡收眼底。',
      },
    },

    'sutra-pavilion': {
      name: '興雲莊・梅園書閣',
      desc: '風雲城外梅林環繞的古雅莊園，原為李尋歡故居李園，後更名興雲莊。書閣架上擺滿武林秘籍，角落還靜靜躺著一冊《無劍心法》殘卷。幾具機關暗衛守在樓梯前，樓上（up）暗道竟通往海外「蝙蝠島」暗室。東南邊回中心廣場，東邊臨水小徑通往中華閣。',
      exits: { southeast: 'gate-plaza', up: 'puppet-hall', east: 'zhonghua-pavilion' },
      flags: [],
      spawns: [{ npc: 'storm-puppet', max: 1 }, { item: 'cloud-step-manual', max: 1 }],
      details: {
        '書架|無劍心法': '相傳西門吹雪所著《無劍心法》被陸小鳳偷出後流落江湖，此處竟留有抄本。',
      },
    },

    'zhonghua-pavilion': {
      name: '中華閣・無名居',
      desc: '城外一處臨水而築的清雅小閣，竹簾半捲、素琴橫案。武林神話無名正坐在窗前烹茶，眉目淡然；弟子劍晨與懷空在廊下練劍，劍風過處，竹葉卻一片未落。西邊回興雲莊。',
      exits: { west: 'sutra-pavilion' },
      flags: ['outdoor', 'safe'],
      spawns: [
        { npc: 'wu-ming', max: 1 },
        { npc: 'jian-chen', max: 1 },
        { npc: 'huai-kong', max: 1 },
      ],
      details: {
        '素琴|茶案': '茶案上只有一壺清茶與一張素琴；無名說，劍意到了深處，聽的是水聲。',
        '中華閣|無名': '無名隱居中華閣，江湖傳言「得無名者得天下」，他卻只守著這一閣清風。',
      },
    },

    'puppet-hall': {
      name: '蝙蝠島・暗室',
      desc: '漆黑無光的秘道盡頭是一座詭譎石室，牆上雕著張翼蝙蝠——海外鬼蜮「蝙蝠島」在風雲城的秘密分舵！幾名訓練有素的蝙蝠島機關死士隱伏黑暗之中，頭頂海風呼嘯，沿木梯往上（up）通往海外「白雲島碼頭」。往下回興雲莊。',
      exits: { down: 'sutra-pavilion', up: 'thunder-pool' },
      flags: [],
      spawns: [{ npc: 'storm-puppet', max: 2 }],
      details: {
        '蝙蝠雕像|密道': '蝙蝠公子原隨雲經營的地下交易網，竟也與白雲城有所往來。',
      },
    },

    'thunder-pool': {
      name: '白雲島・東海碼頭',
      desc: '白浪拍岸，海霧翻湧，一座雲煙繚繞的東海仙島浮現眼前——「白雲城」所在。碼頭邊巡邏著身法詭異的白雲精銳衛士，據說他們身上藏著葉孤城進出皇城的「紫禁腰牌」。東邊海道直達紫禁皇城外階，往下回蝙蝠暗室。',
      exits: { down: 'puppet-hall', east: 'wind-eye' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'thunder-toad', max: 2 }],
      details: {
        '白雲城|碼頭': '遠望白雲城白牆青瓦如仙境，誰料城主心中竟懷「王圖霸業」之野心。',
      },
    },

    'wushen-palace': {
      name: '無神絕宮・絕神殿',
      desc: '東海孤島深處，一座以黑鐵與赤銅鑄成的陰沉宮殿，殿門上嵌著一張猙獰的鬼面。無神絕宮之主絕無神端坐殿中，身形魁梧、周身泛著暗金微光；其子絕心垂手立於階下，眼神陰冷。西邊回紫禁皇城太和殿階。',
      exits: { west: 'wind-eye' },
      flags: [],
      spawns: [
        { npc: 'jue-wushen', max: 1 },
        { npc: 'jue-xin', max: 1 },
      ],
      details: {
        '鬼面|絕神殿': '鬼面口中銜著一枚鐵環，環上刻著「無神」二字；殿中終年迴盪著低沉的氣流聲。',
        '絕無神|不滅金身': '絕無神修成不滅金身，刀槍不入；江湖傳言，唯有「萬劍歸宗」一類的絕世劍道方能破之。',
      },
    },

    'wind-eye': {
      name: '紫禁皇城・太和殿階',
      desc: '巍峨莊嚴的紫禁皇城太和殿前，月華如銀，殺氣卻冰冷刺骨。數名被收買的黑衣魔教刺客潛伏於漢白玉欄杆之間，阻攔任何欲上金鑾殿頂之人。西邊海道通往白雲島碼頭，東邊通往無神絕宮，北邊通往皇城北苑的天門地宮，往下回黃金塔，沿飛簷石階往上（up）便是萬眾矚目的「紫禁之巔」！',
      exits: { down: 'ring-heaven', west: 'thunder-pool', east: 'wushen-palace', up: 'summit', north: 'tianmen' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'gale-fiend', max: 2 }],
      details: {
        '太和殿|飛簷': '漢白玉台階映著滿月清輝，殿頂琉璃瓦上似有一襲白衣傲立。',
      },
    },

    'tianmen': {
      name: '天門・天極殿',
      desc: '紫禁皇城北苑深處，竟藏著一座以白玉與星鐵砌成的地下神殿，穹頂鑲著一整幅旋轉的星圖。天門之主帝釋天白衣如雪，負手立於星圖之下；破軍抱劍守在殿門旁，劍意如虹。南邊回太和殿階。',
      exits: { south: 'wind-eye' },
      flags: [],
      spawns: [
        { npc: 'di-shitian', max: 1 },
        { npc: 'po-jun', max: 1 },
      ],
      details: {
        '星圖|天極殿': '星圖緩緩轉動，每一顆星辰都對應著人間的一道劍意；帝釋天說，天極之上，還有一層天。',
        '帝釋天|天門': '天門之主帝釋天，來歷無人知曉；有人說他已在人間活了千年。',
      },
    },

    'summit': {
      name: '紫禁之巔',
      desc: '金鑾殿琉璃屋脊之上，一輪明月大如銀盤，清冷月光照遍萬里江山——「月圓之夜，紫禁之巔」！屋脊盡頭背手佇立著一襲如雪白衣，腰佩名劍「墨子劍」，神情孤高如天外飛仙——白雲城主「葉孤城」！往下退回太和殿階。',
      exits: { down: 'wind-eye' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'pass-lord', max: 1 }],
      details: {
        '明月|琉璃瓦': '滿月當空，劍意沖霄，這一劍「天外飛仙」，註定名垂武林青史！',
      },
    },

    // ---------- 練功路線（Lv43–83） ----------
    'train-43': {
      details: {
              "渡頭|老柳": "老柳的枝條垂進渾濁河水，拴船的木樁朽得只剩半截。泥灘上的野狗翻找魚骨，見人走近只抬頭看了一眼，又低頭啃食。",
            },
      name: '西郊荒渡',
      desc: '城外一處早已荒廢的渡頭，老柳把枝條垂進渾濁的河水，拴船的木樁朽得只剩半截。黃昏時泥灘上滿是翻找魚骨的野狗，吠聲隔著蘆葦遠遠傳開，又被風吹散。往南回到風雲城・城西長街；往北再深入是廢棄驛站，那裡的對手更強。',
      exits: { south: 'cloud-ladder', north: 'train-48' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-mudflat-cur', max: 1 }],
    },

    'train-48': {
      details: {
              "馬槽|緝捕告示": "馬槽的積水映著破屋簷，水面浮著幾片爛葉。牆上緝捕告示的畫像早已模糊，只剩「懸賞」二字還清清楚楚。",
            },
      name: '廢棄驛站',
      desc: '官道旁一座廢棄的驛站，馬槽裡積滿雨水，牆上還貼著幾張褪色的緝捕告示，畫像上的臉早已被風雨磨平。牆角的火堆灰燼猶溫，昨夜顯然有人在這裡過夜。往南回到西郊荒渡；往北再深入是荒郊亂葬崗，那裡的對手更強。',
      exits: { south: 'train-43', north: 'train-53' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-brokenblade-drifter', max: 1 }],
    },

    'train-53': {
      details: {
              "木牌|烏鴉": "墳頭木牌大多沒有名字，有幾塊被野狗刨倒。枯枝上的烏鴉一聲不響，直到你走近才撲稜一聲飛起。",
            },
      name: '荒郊亂葬崗',
      desc: '一片無人收殮的亂葬崗，墳頭木牌東倒西歪，有的連名字都沒刻上。烏鴉停在枯枝上，一聲不響地看著來人。翻開的泥土裡偶爾露出半截鏽刀，不知是哪一年哪一場私鬥留下的。往南回到廢棄驛站；往北再深入是焦松嶺道，那裡的對手更強。',
      exits: { south: 'train-48', north: 'train-58' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-grave-vulture', max: 1 }],
    },

    'train-58': {
      details: {
              "焦松|爪痕": "焦松的樹皮一摸就掉渣，爪痕深得能嵌進半個手掌。風從嶺上灌下，腥膻味裡混著一絲若有若無的狼臊。",
            },
      name: '焦松嶺道',
      desc: '山路越走越窄，兩旁盡是被雷火燒焦的老松，樹皮上留著幾道深深的爪痕。風從嶺上灌下來，夾著一股腥膻氣。遠處偶爾傳來一聲狼嚎，很快又被松濤吞沒。往南回到荒郊亂葬崗；往北再深入是焦土廢寨，那裡的對手更強。',
      exits: { south: 'train-53', north: 'train-63' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-scarred-lone-wolf', max: 1 }],
    },

    'train-63': {
      details: {
              "聚義堂|交椅": "聚義堂的匾額掉在地上，摔成了兩半，仍看得出「聚義」二字。倒在瓦礫間的交椅扶手上，還留著被刀砍出的豁口。",
            },
      name: '焦土廢寨',
      desc: '山腰上一座被燒過的山寨，柵欄只剩幾根焦黑的木樁，聚義大堂塌了半邊，交椅倒在瓦礫裡。寨主早就死了，可總有幾個不肯下山的人守著空寨，彷彿還在等誰回來發號施令。往南回到焦松嶺道；往北再深入是嗚咽峽谷，那裡的對手更強。',
      exits: { south: 'train-58', north: 'train-68' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-lingering-brigand', max: 1 }],
    },

    'train-68': {
      details: {
              "白骨|岩洞": "谷底白骨層層疊疊，獸骨與人骨早已分不清，有些骨頭上還留著咬痕。岩壁高處的洞穴裡，幽綠的眼睛一亮一滅。",
            },
      name: '嗚咽峽谷',
      desc: '兩面峭壁夾著一道深谷，風穿過岩縫，嗚嗚咽咽，像有人在哭。谷底散落著白骨，有獸骨也有人骨，已分不太清。岩壁高處的洞穴裡，偶爾亮起一雙雙幽綠的眼睛。往南回到焦土廢寨；往北再深入是孤崖斷橋，那裡的對手更強。',
      exits: { south: 'train-63', north: 'train-73' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-gorge-mandrill', max: 1 }],
    },

    'train-73': {
      details: {
              "吊橋|石碑": "吊橋的老藤被風吹得吱呀作響，缺了橋板的地方一眼望不到底。橋頭石碑上的刀痕很深，像是有人不願讓那兩個字留下來。",
            },
      name: '孤崖斷橋',
      desc: '一座吊橋橫在兩崖之間，橋板缺了大半，只剩幾條老藤勉強相連。崖下雲霧翻滾，看不見底。橋頭石碑上原本刻著兩個字，卻被人用刀削去了，只留下一片深深的刀痕。往南回到嗚咽峽谷；往北再深入是雪嶺荒祠，那裡的對手更強。',
      exits: { south: 'train-68', north: 'train-78' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-veiled-killer', max: 1 }],
    },

    'train-78': {
      details: {
              "神像|香爐": "神像的頭滾落在供桌底下，臉上的漆早已剝落。香爐裡的積雪被什麼東西扒開過，露出底下殘存的香腳。",
            },
      name: '雪嶺荒祠',
      desc: '嶺頂一座破敗的山神祠，神像的頭不知被誰砍下，滾在供桌底下。雪從屋頂破洞落進來，堆滿了香爐。祠外風雪呼嘯，祠裡卻靜得出奇，靜得能聽見自己的心跳。往南回到孤崖斷橋；往北再深入是絕頂風口，那裡的對手更強。',
      exits: { south: 'train-73', north: 'train-83' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-shrine-snow-bear', max: 1 }],
    },

    'train-83': {
      details: {
              "罡風|鏽劍": "罡風吹得人幾乎站不住腳，得側著身子才能往前挪。石縫裡插著的鏽劍劍柄都被磨得光滑，像是曾有許多人握著它們在這裡站過。",
            },
      name: '絕頂風口',
      desc: '山脊最高處的一道隘口，四下再無遮蔽，罡風颳得人幾乎站不住腳。石縫裡插著幾柄鏽得看不出原樣的劍，劍穗早已爛光。來到這裡的人不多，能活著回去的更少。往南回到雪嶺荒祠；這裡已經是這條路的盡頭。',
      exits: { south: 'train-78' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-windgap-sword-fool', max: 1 }],
    },
  },

  npcs: {
    'cloud-harpy': {
      name: '狼山悍匪',
      ids: ['wolf bandit', 'bandit', '狼山悍匪', '悍匪'],
      desc: '狼山群盜麾下精銳悍匪，身法凶狠，擅長搏浪暗襲，專在風雲城外劫殺落單俠客。',
      gender: 'male',
      level: 48,
      skills: { unarmed: 48, dodge: 58, parry: 35, 'wild-fist': 48 },
      enable: { unarmed: 'wild-fist' },
      drops: [{ item: 'cloud-feather', chance: 0.4 }, { item: 'common/salve', chance: 0.1 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N一聲狼嚎，鐵爪狠抓$n的$l！',
        '$N揮動短斧劈向$n的$l！',
        '$N身形撲進，重膝頂向$n的$l！',
      ],
    },

    'lost-challenger': {
      name: '金錢幫死士',
      ids: ['jinqian guard', 'challenger', '金錢幫死士', '死士'],
      desc: '身穿黃衣、腰懸銅錢徽記的金錢幫死士，眼神冷漠，劍招狠辣無情。',
      gender: 'male',
      level: 56,
      skills: { sword: 56, parry: 52, dodge: 50, force: 46 },
      weapon: 'common/steel-sword',
      gold: [20, 80],
      drops: [{ item: 'contest-token', chance: 0.5 }, { item: 'common/salve', chance: 0.15 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N面無表情，$w快如閃電刺向$n的$l！',
        '$N黃衣一晃，狠辣一劍削向$n的$l！',
        '$N沉肩搶攻，$w直劈$n的$l！',
      ],
    },

    'storm-puppet': {
      name: '蝙蝠島暗衛',
      ids: ['bat assassin', 'puppet', '蝙蝠島暗衛', '暗衛'],
      desc: '來自海外蝙蝠島的黑暗死士，雙目蒙布卻聽聲辨位，精通蝙蝠刀法與奇門暗器。',
      gender: 'male',
      level: 64,
      skills: { unarmed: 64, parry: 66, dodge: 50, force: 55, 'wild-fist': 64 },
      enable: { unarmed: 'wild-fist' },
      drops: [{ item: 'thunder-core', chance: 0.4 }, { item: 'common/neili-pill', chance: 0.1 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N身化黑影，十萬神魔掌風襲向$n的$l！',
        '$N聽聲辨位，冷冷一擊直轟$n的$l！',
        '$N從暗處飛身反折，猛擊$n的$l！',
      ],
    },

    'gale-fiend': {
      name: '西方魔教刺客',
      ids: ['western cultist', 'fiend', '魔教刺客', '刺客'],
      desc: '受邀潛伏於紫禁皇城外的西方魔教高手，身法飄忽如鬼魅，刀氣森寒。',
      gender: 'male',
      level: 72,
      skills: { unarmed: 72, dodge: 86, parry: 50, force: 60, 'wild-fist': 72 },
      enable: { unarmed: 'wild-fist' },
      drops: [{ item: 'common/jing-pill', chance: 0.15 }, { item: 'common/comet-crystal', chance: 0.04 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N黑袖一捲，陰毒掌風刮向$n的$l！',
        '$N鬼魅般貼近，寒勁直貫$n的$l！',
        '$N旋身一擊撞在$n的$l上！',
      ],
    },

    'thunder-toad': {
      name: '白雲城衛士',
      ids: ['baiyun guard', 'guard', '白雲城衛士', '白雲衛士'],
      desc: '東海白雲城精銳劍衛，一身素白勁裝，劍法頗具飛仙遺韻，隨身攜帶進出皇城的「紫禁腰牌」。',
      gender: 'male',
      level: 78,
      skills: { sword: 78, dodge: 68, parry: 72, force: 70 },
      weapon: 'common/steel-sword',
      drops: [{ item: 'thunder-pearl', chance: 0.45 }, { item: 'thunder-core', chance: 0.25 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N長劍輕揚，白雲劍氣直射$n的$l！',
        '$N凌空一躍，$w自上而下劈向$n的$l！',
        '$N快劍連環刺向$n的$l！',
      ],
    },

    // ---------- 三大名角小王 ----------
    'earth-champ': {
      name: '荊無命',
      title: '左手劍・金錢幫護法',
      ids: ['jing wuming', 'wuming', 'jing', '荊無命', '左手劍'],
      desc: '面色陰冷、雙眼死灰如枯井的黑衣劍客，上官金虹座下最致命的殺手。他左手出劍快如閃電，右手更藏著無人能料的絕殺劍招，為人冷酷如鐵。',
      gender: 'male',
      level: 66,
      skills: { sword: 66, parry: 72, dodge: 60, force: 66 },
      weapon: 'common/steel-sword',
      wear: ['iron-bracers'],
      abilities: [
        { name: '右手訣', kind: 'damage', mult: 2.3, chance: 0.15, charge: true,
          warn: '$N左手劍勢忽緩，長年不動的右手竟緩緩握上劍柄，眼中泛起死寂殺意……',
          msg: '$N右手閃電拔劍，「右手訣」快得匪夷所思，一劍貫穿$n防線！' },
        { name: '殺人如麻', kind: 'heal', amount: 0.12, below: 0.5, chance: 0.2,
          msg: '$N冷冷調息，殺氣愈發森寒，傷勢竟在瞬息間穩住。' },
      ],
      drops: [{ item: 'common/salve', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.03 }],
      flags: ['elite'],
      chat: { chance: 0.03, lines: ['你的破綻，太多。', '*死灰般的雙眼冷冷盯著你的咽喉。'] },
      attackMsgs: [
        '$N左手$w無聲刺向$n的$l，角度刁鑽至極！',
        '$N劍尖一抖，冷酷殺招直取$n的$l！',
        '$N反手揮劍，寒光掠過$n的$l！',
      ],
    },

    'man-champ': {
      name: '西門吹雪',
      title: '劍神・萬梅山莊主',
      ids: ['ximen chuixue', 'ximen', '西門吹雪', '劍神', '萬梅莊主'],
      desc: '白衣勝雪、面容冷峻的絕世劍神，萬梅山莊之主，手握名劍「寒天吹血」。他視劍如命、已達無劍之境，唯獨重視與葉孤城的紫禁之約；唯有接下他三招不敗者，方能得他首肯。',
      gender: 'male',
      level: 72,
      skills: { sword: 72, dodge: 82, parry: 76, force: 70, 'flying-sword': 72, 'cloud-step': 72 },
      enable: { sword: 'flying-sword', parry: 'flying-sword', dodge: 'cloud-step' },
      weapon: 'shadowless-sword',
      abilities: [
        { name: '渾然一劍', kind: 'damage', mult: 2.0, chance: 0.15,
          msg: '$N周身劍意與白梅飛雪融為一體，「渾然一劍」無聲無息斬落$n肩頭！' },
        { name: '傲天劍意', kind: 'busy', rounds: 2, chance: 0.12,
          msg: '$N目光如霜，純粹無匹的劍意壓得$n心神一震，一時難以出招！' },
      ],
      drops: [{ item: 'common/neili-pill', chance: 0.3 }, { item: 'common/jindan-pill', chance: 0.03 }],
      flags: ['elite'],
      chat: { chance: 0.02, lines: ['高手寂寞。想見葉孤城，先過吾這一劍。', '*拂去劍鋒上的白梅花瓣，神情清冷。'] },
      attackMsgs: [
        '$N手中$w輕揚，一線雪白劍光刺向$n的$l！',
        '$N人劍合一，寒天吹血劍法直取$n的$l！',
        '$N還劍入鞘的剎那，$n的$l已掠過一陣刺骨寒意！',
      ],
    },

    'heaven-champ': {
      name: '上官金虹',
      title: '金錢幫幫主・兵器譜第二',
      ids: ['shangguan jinhong', 'shangguan', '上官金虹', '金錢幫主'],
      desc: '身穿明黃錦袍、雙目威嚴深邃的武林霸主，金錢幫幫主，憑一對「龍鳳雙環」高居百曉生兵器譜第二。他野心滔天、城府極深，竟暗中與白雲城串謀皇城大事。',
      gender: 'male',
      level: 80,
      skills: { unarmed: 80, sword: 80, force: 80, dodge: 75, parry: 78 },
      weapon: 'thunder-brush',
      wear: ['common/robe'],
      abilities: [
        { name: '龍翔鳳舞・脫手雙飛', kind: 'aoe', mult: 1.5, chance: 0.14,
          msg: '$N雙手一震，龍鳳雙環脫手飛旋而出，金芒交錯掃過黃金塔四周所有人！' },
        { name: '蒼龍乍現', kind: 'busy', rounds: 2, chance: 0.12,
          msg: '$N步法一變「蒼龍乍現」，金環鎖住$n兵刃與氣機，$n一時難以脫身！' },
      ],
      drops: [
        { item: 'evil-talisman', chance: 1 },
        { item: 'common/neili-pill', chance: 0.3 },
        { item: 'common/jindan-pill', chance: 0.05 },
      ],
      flags: ['elite'],
      chat: { chance: 0.03, lines: ['金錢所能買到的，不只是銀子，還有江湖人的命。'] },
      attackMsgs: [
        '$N揮動龍鳳雙環，金芒如龍蛇絞向$n的$l！',
        '$N一記「烈焰寒冰掌」剛柔並濟拍向$n的$l！',
        '$N環影翻飛，重重套擊$n的$l！',
      ],
    },

    // ---------- 終極魔王 ----------
    'pass-lord': {
      name: '葉孤城',
      title: '白雲城主・天外飛仙',
      ids: ['ye gucheng', 'gucheng', 'ye', '葉孤城', '白雲城主'],
      desc: '一襲勝雪白衣獨立於紫禁之巔明月之下，眉目如畫卻帶著不食人間煙火的孤傲。他是海外白雲城主，手握名劍「墨子劍」，一招「天外飛仙」冠絕天下。為了心中那場「王圖霸業」，他不惜以紫禁之決為局，與天下英雄一決生死。',
      gender: 'male',
      level: 90,
      skills: {
        sword: 90, force: 90, dodge: 88, parry: 88, spells: 80,
        'flying-sword': 90, 'taiyi-force': 90, 'shrink-earth': 85, 'star-thunder': 80,
      },
      enable: { sword: 'flying-sword', parry: 'flying-sword', force: 'taiyi-force', dodge: 'shrink-earth', spells: 'star-thunder' },
      weapon: 'common/steel-sword',
      abilities: [
        { name: '天外飛仙', kind: 'damage', mult: 3.0, chance: 0.15, charge: true,
          warn: '$N白衣飄舉，人劍緩緩騰空於滿月之前，墨子劍光華大盛，如仙人御劍西來，封鎖了$n一切退路……',
          msg: '一劍西來，天外飛仙！$N化作一道無暇白虹貫穿月夜，絕世劍光正中$n胸口！' },
        { name: '白雲劍雨', kind: 'aoe', mult: 1.6, chance: 0.12,
          msg: '$N劍尖輕振，滿天月華化作千百道白雲劍氣傾瀉而下，掃過紫禁屋脊！' },
        { name: '白雲歸元', kind: 'heal', amount: 0.15, below: 0.5, chance: 0.2,
          msg: '$N衣袂無風自動，白雲心法流轉周身，氣息瞬間重歸圓滿。' },
        { name: '王圖一夢', kind: 'enrage', mult: 1.5, below: 0.3, once: true, chance: 1,
          msg: '$N眼中孤傲化為決絕：「王圖霸業，難道真是黃粱一夢？我不甘啊！」劍勢暴漲，招招皆是同歸於盡的絕學！' },
      ],
      drops: [
        { item: 'storm-bell-sword', chance: 1 },
        { item: 'common/yuanying-fruit', chance: 0.2 },
        { item: 'common/jindan-pill', chance: 0.4 },
        { item: 'common/comet-crystal', chance: 0.2 },
      ],
      flags: ['aggressive', 'boss'],
      chat: { chance: 0.02, lines: ['月圓之夜，紫禁之巔，可有人配接吾這一劍？'] },
      attackMsgs: [
        '$N身法飄逸如仙，$w如長虹貫日刺向$n的$l！',
        '$N一招飛仙劍法輕靈點出，劍芒掠過$n的$l！',
        '$N白影一閃，$w無聲斬向$n的$l！',
      ],
    },

    // ---------- 友善角色 ----------
    'elder': {
      name: '天機老人',
      title: '兵器譜第一・閒雲野鶴',
      ids: ['tianji laoren', 'tianji', 'elder', '天機老人', '天機'],
      desc: '慈祥豁達的白鬚老者，手持旱煙袋，正是逍遙派祖師、百曉生兵器譜排名第一的「天機老人」。在風雲城中，無論初入江湖的小蝦米還是成名宗師，都要聽他老人家指點江湖大任。',
      gender: 'male',
      level: 200,
      flags: ['spar', 'nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*吧嗒抽了口旱煙，笑道：「想成為高手，就得先替老夫跑跑腿兒。」',
          '生命可貴，莫自尋死路；但該拔劍的時候，也千萬別猶豫！',
        ],
      },
      ask: {
        '天機老人|你|兵器譜': '老夫兵器譜排第一，不過年紀大了，如今只愛坐在天機閣裡喝茶派任務。',
        '葉孤城|紫禁之巔|王圖一夢': '月圓之夜將近，葉孤城約戰西門吹雪於紫禁之巔，表面上是絕世劍決，暗地裡卻牽動著一場皇城驚天陰謀！',
        '李尋歡|陸小鳳': '小李探花與陸小鳳都在西邊風雲閣喝酒呢，有解不開的謎團，去找陸小鳳準沒錯。',
      },
    },

    'ling-suqiu': {
      name: '李尋歡',
      title: '小李探花・兵器譜第三',
      ids: ['li xunhuan', 'xunhuan', 'li', '李尋歡', '小李探花', '小李飛刀'],
      desc: '清癯俊雅、微帶幾分蒼白病容的青衫文士，手裡握著一柄小小的刻刀雕著木像，腰間卻藏著令天下邪道聞風喪膽、例無虛發的「小李飛刀」。',
      gender: 'male',
      level: 200,
      flags: ['spar', 'nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*輕咳兩聲，飲盡杯中烈酒，手中木雕愈發精細。',
          '飛刀不是為了殺人，而是為了救人。',
        ],
      },
      ask: {
        '小李飛刀|飛刀': '例無虛發的小李飛刀，只出於不得不出之時。',
        '上官金虹|金錢幫': '上官金虹的龍鳳雙環確是當世一絕，但心術不正者，終究勝不了正氣。',
        '陸小鳳': '陸兄四條眉毛鬼點子最多，皇城陰謀的關鍵線索，他一眼就能看穿。',
      },
    },

    'duan': {
      name: '陸小鳳',
      title: '四條眉毛',
      ids: ['lu xiaofeng', 'xiaofeng', 'lu', '陸小鳳', '四條眉毛'],
      desc: '嘴唇上留著兩撇修剪得像眉毛一樣整齊的鬍子，合著雙眉恰好是「四條眉毛」。他風流倜儻、愛管天下閒事，一雙手指練成「靈犀一指」，能空手夾住天下任何神兵利刃。',
      gender: 'male',
      level: 180,
      flags: ['spar', 'nokill'],
      chat: {
        chance: 0.03,
        lines: [
          '*摸了摸兩撇小鬍子笑道：「西門吹雪又說要殺我了，可我這人偏偏最愛湊熱鬧。」',
          '有麻煩？找我陸小鳳就對了！',
        ],
      },
      ask: {
        '靈犀一指|武功': '心有靈犀一點通，只要對方出招，我這兩根手指就夾得住！',
        '西門吹雪': '那個冷冰冰的劍神就在東邊萬梅山莊，你要上去找葉孤城，先去跟西門過兩招吧。',
        '葉孤城|白雲島|腰牌': '你若從上官金虹身上搜出什麼密令，快拿來給我瞧瞧！',
      },
    },

    'porter': {
      name: '查猛',
      title: '金獅鏢局總鏢頭',
      ids: ['zha meng', 'zhameng', 'porter', 'merchant', '查猛', '總鏢頭', '掌櫃'],
      desc: '風雲城金獅鏢局總鏢頭，嗓門洪亮、豪爽乾脆，在南城門旁開設千金肆，供應走跳風雲城的俠客良兵快甲與靈藥。',
      gender: 'male',
      level: 60,
      flags: ['nokill', 'shopkeeper'],
      shop: { sells: ['gale-sword', 'cloud-vest', 'cloudstep-boots', 'common/salve', 'common/jing-pill', 'common/neili-pill'] },
      chat: { chance: 0.03, lines: ['金獅鏢局出品，疾風劍、雲紋軟甲，要上紫禁之巔前先來挑挑（list）！'] },
      ask: {
        '貨|買|兵器': '疾風劍、雲紋軟甲、踏雲靴加上金創回氣丹藥，全是上等貨色！',
      },
    },

    'tianxia-senior': {
      name: '秦霜',
      title: '天霜堂堂主',
      ids: ['qin shuang', 'qinshuang', '秦霜', '天霜堂堂主', '香主', '天下會'],
      desc: '一名神情沉穩、身穿天下會青緞勁裝的青年，腰間懸著一柄樸素長劍；他是幫主雄霸的大弟子、天霜堂堂主，奉幫主之命在南城門收攬有志於江湖的年輕俠客。',
      gender: 'male',
      level: 90,
      skills: { force: 90, unarmed: 90, parry: 90, dodge: 80, literate: 70, 'sanfen-guiyuan': 90 },
      enable: { force: 'sanfen-guiyuan' },
      flags: ['nokill'],
      chat: { chance: 0.02, lines: ['*望向城內風雲閣的方向，若有所思。', '天下會用人唯才，只要你有心，江湖上就有你的位置。'] },
      master: {
        family: 'tianxia', rank: 1,
        teaches: { force: 90, unarmed: 90, parry: 90, dodge: 80, literate: 70, 'sanfen-guiyuan': 90 },
      },
      ask: {
        '拜師|入門|加入': '天下會廣納江湖豪傑，不看出身，只看膽識與義氣。想學本會《三分歸元氣》與拳腳、防身功夫，向我拜師（bai）就行；入門後先從基本內功與拳腳練起。',
        '天下會|風雲城': '風雲城乃天下武林中樞。天下會總壇「風雲堂」就在南城門西側，幫主雄霸與二弟子步驚雲、三弟子聶風都在堂中；無論你想行俠仗義或揚名立萬，這裡都是起點。',
      },
    },

    // ---------- 天下會主要角色：雄霸、聶風、步驚雲、孔慈、斷浪、幽若 ----------
    'xiongba': {
      name: '雄霸',
      title: '天下會幫主・雄霸天下',
      ids: ['xiongba', 'xiong ba', '雄霸', '幫主', '天下會幫主'],
      desc: '天下會幫主，霸氣深沉、目光如鷹。他以「三分歸元氣」為本，融匯排雲掌、天霜拳、風神腿三絕，一手創立天下會，立志將天下盡握掌中。相傳他信奉「金麟豈是池中物，一遇風雲便化龍」，卻不知自己終將被風雲所噬。',
      gender: 'male',
      level: 160,
      // 天下會幫主也是入門師父（風雲城六派之一；秦霜仍是南城門的入門師父）。
      master: {
        family: 'tianxia', rank: 1,
        teaches: { force: 160, 'sanfen-guiyuan': 160, unarmed: 160, parry: 160, dodge: 160, literate: 100 },
      },
      skills: {
        force: 160, unarmed: 160, parry: 155, dodge: 150, literate: 120,
        'sanfen-guiyuan': 160, 'paiyun-zhang': 160, 'tianshuang-quan': 160, 'fengshen-tui': 160,
      },
      enable: { force: 'sanfen-guiyuan', unarmed: 'paiyun-zhang', parry: 'tianshuang-quan', dodge: 'fengshen-tui' },
      weapon: 'xiongba-gauntlets',
      wear: ['xiongba-robe'],
      carry: ['tianxia-token'],
      abilities: [
        { name: '排雲掌', kind: 'damage', mult: 2.7, chance: 0.22, msg: '$N右掌一翻，掌風如怒濤般拍向$n的$l！' },
        { name: '天霜拳', kind: 'damage', mult: 2.6, chance: 0.22, msg: '$N拳上凝起一層寒霜，一拳擊向$n的$l！' },
        { name: '風神腿', kind: 'damage', mult: 2.5, chance: 0.2, msg: '$N身形一拔，腿影如風掃向$n的$l！' },
        {
          name: '三分歸元氣', kind: 'aoe', mult: 2.4, chance: 0.25, below: 0.5, once: true, charge: true,
          warn: '$N雙掌一合，天、地、人三氣歸元，四周空氣為之一沉……',
          msg: '$N雙掌平推，三分歸元氣如狂濤般掃向四週！',
        },
      ],
      drops: [
        { item: 'paiyun-manual', chance: 0.35 },
        { item: 'fengshen-manual', chance: 0.25 },
        { item: 'tianxia-token', chance: 0.5 },
        { item: 'common/jindan-pill', chance: 0.2 },
      ],
      gold: [8000, 12000],
      flags: ['boss', 'main'],
      chat: { chance: 0.04, lines: ['*端坐主位，指尖輕敲扶手，目光似乎已越過風雲城，看向更遠的地方。', '「金麟豈是池中物，一遇風雲便化龍。」'] },
      ask: {
        '天下會|幫主|風雲': '天下會是我一手創立。秦霜沉穩、步驚雲剛烈、聶風仁厚——三人各有所長，卻都還需磨練。',
        '三分歸元氣|武功': '天、地、人三氣歸元，凝於一掌可開山裂石。想學？先看看自己有沒有那份根骨。',
        '排雲掌|風神腿|天霜拳': '排雲掌、天霜拳、風神腿合稱三絕；步驚雲的排雲掌已得其形，聶風的風神腿更見神韻。',
        '聶風|步驚雲': '步驚雲是我二弟子，性情孤冷，出手卻從不留情；聶風是我三弟子，宅心仁厚，偏偏身負麒麟血。',
      },
    },

    'nie-feng': {
      name: '聶風',
      title: '風神堂堂主・風中之神',
      ids: ['nie feng', 'niefeng', '聶風', '風師弟', '風神堂堂主'],
      desc: '天下會三弟子、風神堂堂主，面容俊朗、神情溫厚。他身負聶家麒麟血，以風神腿與傲寒六訣名動江湖，平日卻以冰心訣壓制體內魔性；一頭長髮隨風輕揚，正如其名。',
      gender: 'male',
      level: 120,
      skills: {
        force: 120, unarmed: 120, blade: 120, parry: 115, dodge: 125, literate: 80,
        'bingxin-jue': 120, 'sanfen-guiyuan': 110, 'fengshen-tui': 120, 'aohan-liujue': 120,
      },
      enable: { force: 'bingxin-jue', unarmed: 'fengshen-tui', blade: 'aohan-liujue', parry: 'aohan-liujue', dodge: 'fengshen-tui' },
      weapon: 'xueyin-blade',
      wear: ['fengshen-boots', 'tianxia-robe'],
      carry: ['tianxia-token'],
      abilities: [
        { name: '風神腿', kind: 'damage', mult: 2.6, chance: 0.22, msg: '$N身隨風起，腿影如疾風連環踢向$n的$l！' },
        { name: '傲寒六訣', kind: 'damage', mult: 2.9, chance: 0.2, msg: '$N手中$w一揮，寒氣凝刃直劈$n的$l！' },
        { name: '風捲殘雲', kind: 'aoe', mult: 1.9, chance: 0.18, below: 0.6, msg: '$N旋身而起，腿風如旋風掃向四週！' },
        { name: '冰心訣', kind: 'heal', amount: 0.12, below: 0.65, chance: 0.18, msg: '$N閉目凝神，冰心訣流轉，沸騰的麒麟血漸漸平復。' },
      ],
      drops: [
        { item: 'fengshen-manual', chance: 0.3 },
        { item: 'aohan-manual', chance: 0.3 },
        { item: 'bingxin-manual', chance: 0.25 },
        { item: 'common/jindan-pill', chance: 0.2 },
      ],
      gold: [6000, 9000],
      flags: ['elite', 'main'],
      chat: { chance: 0.04, lines: ['*望向堂外的天空，長髮被風輕輕吹起。', '「風，是自由的；可人一旦背負了什麼，就再也飛不起來了。」'] },
      ask: {
        '風神腿|武功': '風神腿講究借風使力、身隨意動；若只憑蠻力，便失了我的本意。',
        '傲寒六訣|雪飲刀': '傲寒六訣是聶家祖傳刀法，需以雪飲刀施展；刀冷，心卻不能冷。',
        '冰心訣|麒麟血': '麒麟血一旦沸騰，便會令人入魔；冰心訣能暫壓魔性，卻壓不住一輩子。',
        '雄霸|幫主|步驚雲': '師父待我不薄，只是他的野心太大；雲師兄外冷內熱，很多事他都一個人扛著。',
      },
    },

    'bu-jingyun': {
      name: '步驚雲',
      title: '飛雲堂堂主・不哭死神',
      ids: ['bu jingyun', 'bujingyun', '步驚雲', '雲師兄', '飛雲堂堂主'],
      desc: '天下會二弟子、飛雲堂堂主，一身黑衣、神情冷峻，左臂麒麟鱗紋隱隱泛紅。他繼承霍家劍法，又以排雲掌與麒麟臂名震江湖；寡言少語，出手卻如驚雲破空，從不留半分餘地。',
      gender: 'male',
      level: 120,
      skills: {
        force: 120, unarmed: 120, sword: 120, parry: 115, dodge: 110, literate: 80,
        'sanfen-guiyuan': 110, 'paiyun-zhang': 120, 'huojia-jianfa': 120, 'qilin-bi': 120,
      },
      enable: { force: 'sanfen-guiyuan', unarmed: 'paiyun-zhang', sword: 'huojia-jianfa', parry: 'qilin-bi' },
      weapon: 'jueshi-sword',
      wear: ['qilin-armguard', 'tianxia-robe'],
      carry: ['tianxia-token'],
      abilities: [
        { name: '排雲掌', kind: 'damage', mult: 2.7, chance: 0.22, msg: '$N右掌一翻，掌風如排山倒海拍向$n的$l！' },
        { name: '霍家劍法', kind: 'damage', mult: 2.8, chance: 0.22, msg: '$N手中$w一抖，劍光直取$n的$l！' },
        { name: '麒麟臂', kind: 'damage', mult: 3.0, chance: 0.2, msg: '$N左臂泛起赤紅火光，一拳轟向$n的$l！' },
        { name: '麒麟烈焰', kind: 'aoe', mult: 1.9, chance: 0.18, below: 0.55, msg: '$N臂上鱗紋大亮，烈焰拳風掃向四週！' },
      ],
      drops: [
        { item: 'paiyun-manual', chance: 0.3 },
        { item: 'huojia-manual', chance: 0.3 },
        { item: 'qilin-manual', chance: 0.25 },
        { item: 'common/jindan-pill', chance: 0.2 },
      ],
      gold: [6000, 9000],
      flags: ['elite', 'main'],
      chat: { chance: 0.03, lines: ['*抱劍而立，目光冷冷掃過堂外。', '「我步驚雲要殺的人，從來沒有活著離開的。」'] },
      ask: {
        '排雲掌|武功': '排雲掌是師父所授；掌勢要如雲海翻湧，不能只靠手臂的力。',
        '霍家劍法|霍家': '霍家劍法是我義父所傳；霍家滿門的血債，我遲早要討回來。',
        '麒麟臂|麒麟血': '麒麟臂是火麒麟之血融於臂骨；力量雖強，卻也要以內力鎮住它的躁動。',
        '聶風|風師弟|雄霸': '師弟心軟，卻比誰都倔；師父的野心，總有一天會把天下會拖進深淵。',
      },
    },

    'kongci': {
      name: '孔慈',
      title: '天下會義女',
      ids: ['kong ci', 'kongci', '孔慈', '義女'],
      desc: '雄霸收養的義女，性情溫柔嫻靜，常伴在幫主身側奉茶研墨；她雖不精武藝，卻能於刀光劍影之間，看見旁人看不見的真心。',
      gender: 'female',
      level: 100,
      skills: { force: 100, unarmed: 90, parry: 85, dodge: 95, literate: 80, 'sanfen-guiyuan': 100 },
      enable: { force: 'sanfen-guiyuan' },
      wear: ['tianxia-robe'],
      drops: [
        { item: 'common/salve', chance: 0.5 },
        { item: 'common/neili-pill', chance: 0.25 },
      ],
      gold: [1000, 2000],
      flags: ['main'],
      chat: { chance: 0.04, lines: ['*低頭替雄霸添了一杯熱茶，眉眼間帶著幾分憂色。', '「幫主、雲師兄、風師兄……大家都把心事藏得太深了。」'] },
      ask: {
        '雄霸|幫主': '幫主收養了我，待我如親女；只是他近來越發沉默，常常一個人望著那四個字出神。',
        '聶風|步驚雲|天下會': '風師兄溫和、雲師兄寡言；他們都很好，卻都不是會把心事說出口的人。',
      },
    },

    'duanlang': {
      name: '斷浪',
      title: '南麟劍首之子',
      ids: ['duan lang', 'duanlang', '斷浪', '南麟劍首之子'],
      desc: '南麟劍首斷帥之子，天資卓絕、心高氣傲。他自小在天下會長大，卻始終覺得自己活在雄霸與聶風、步驚雲的陰影之下；一柄火麟劍、一套蝕日劍法，藏著他不甘屈居人下的野心。',
      gender: 'male',
      level: 120,
      skills: { force: 120, sword: 120, parry: 115, dodge: 110, literate: 70, 'shiri-jianfa': 120 },
      enable: { sword: 'shiri-jianfa', parry: 'shiri-jianfa' },
      weapon: 'huolin-sword',
      wear: ['tianxia-robe'],
      carry: ['tianxia-token'],
      abilities: [
        { name: '蝕日劍法', kind: 'damage', mult: 2.7, chance: 0.22, msg: '$N手中$w一橫，劍氣如烈日掃向$n的$l！' },
        { name: '烈日焚天', kind: 'aoe', mult: 1.9, chance: 0.2, below: 0.6, msg: '$N劍尖一挑，灼熱劍芒如日輪炸向四週！' },
      ],
      drops: [
        { item: 'shiri-manual', chance: 0.3 },
        { item: 'common/jindan-pill', chance: 0.12 },
      ],
      gold: [3000, 5000],
      flags: ['elite', 'main'],
      chat: { chance: 0.04, lines: ['*倚著門柱擦拭火麟劍，眼神陰晴不定。', '「總有一天，我要讓天下人記住的是斷浪，而不是誰的兒子。」'] },
      ask: {
        '火麟劍|蝕日劍法': '火麟劍與蝕日劍法本是一體；劍如火，法如日，日能蝕空，劍能焚心。',
        '雄霸|天下會': '幫主把我留在天下會，是看重我斷家的名聲，還是想讓我替他賣命？這筆帳，我自會算清楚。',
        '聶風|步驚雲': '他們一個是風神堂堂主，一個是飛雲堂堂主；我斷浪哪裡比他們差了？',
      },
    },

    'youruo': {
      name: '幽若',
      title: '雄霸之女',
      ids: ['you ruo', 'youruo', '幽若', '雄霸之女'],
      desc: '雄霸的獨生女，容色清麗、性子卻剛烈倔強。她自幼在天下會長大，見慣江湖算計，唯有一次遇見聶風，才把一顆心悄悄繫在了風裡。',
      gender: 'female',
      level: 110,
      skills: { force: 110, unarmed: 100, sword: 95, parry: 100, dodge: 110, literate: 90, 'sanfen-guiyuan': 110, 'paiyun-zhang': 100 },
      enable: { force: 'sanfen-guiyuan', unarmed: 'paiyun-zhang' },
      weapon: 'gale-sword',
      wear: ['tianxia-robe'],
      abilities: [
        { name: '排雲掌', kind: 'damage', mult: 2.2, chance: 0.15, msg: '$N雙掌一翻，掌風拍向$n的$l！' },
      ],
      drops: [
        { item: 'common/jing-pill', chance: 0.4 },
        { item: 'common/salve', chance: 0.3 },
      ],
      gold: [1500, 2500],
      flags: ['main'],
      chat: { chance: 0.04, lines: ['*悄悄看向聶風的方向，又很快移開視線。', '「爹爹總說我任性，可這天下會裡，誰又真的問過我想要什麼？」'] },
      ask: {
        '雄霸|爹爹|幫主': '爹爹心裡只有天下；他總說等他一統江湖，便會多陪陪我，可這句話我已經聽了很多年。',
        '聶風|風師兄': '風師兄待誰都好，可他心裡裝著天下蒼生，未必裝得下我一個人。',
      },
    },

    // ---------- 風雲正反派：無名、劍聖、無雙城、無神絕宮、天門 ----------
    'wu-ming': {
      name: '無名',
      title: '武林神話',
      ids: ['wu ming', 'wuming', '無名', '武林神話', '中華閣'],
      desc: '隱居中華閣的一代劍道宗師，江湖人稱「武林神話」。他面容清瘦、神情淡然，手中無劍，心中卻有萬劍；一套莫名劍法與萬劍歸宗，曾讓無數高手望而卻步。',
      gender: 'male',
      level: 200,
      skills: {
        force: 200, sword: 200, parry: 200, dodge: 190, literate: 160,
        'wanjian-guizong': 200, 'moming-jianfa': 200,
      },
      enable: { sword: 'wanjian-guizong', parry: 'moming-jianfa' },
      weapon: 'yingxiong-sword',
      wear: ['wuming-robe'],
      abilities: [
        { name: '莫名劍法', kind: 'damage', mult: 2.9, chance: 0.22, msg: '$N手中$w輕描淡寫地一遞，劍意似有若無，直取$n的$l！' },
        { name: '無名劍氣', kind: 'damage', mult: 2.7, chance: 0.2, msg: '$N並指如劍，一道無形劍氣破空射向$n的$l！' },
        { name: '萬劍歸宗', kind: 'aoe', mult: 2.4, chance: 0.25, below: 0.6, msg: '$N手中$w高舉，萬道劍影如暴雨傾瀉，掃向$n與四週！' },
      ],
      drops: [
        { item: 'wanjian-manual', chance: 0.35 },
        { item: 'moming-manual', chance: 0.3 },
        { item: 'common/jindan-pill', chance: 0.2 },
      ],
      gold: [7000, 10000],
      flags: ['elite', 'main'],
      chat: { chance: 0.04, lines: ['*替茶案添了一盞清茶，目光落在窗外流水上。', '「劍，不在手中，也不在心中；你覺得它在哪裡，它就在哪裡。」'] },
      ask: {
        '萬劍歸宗|莫名劍法|武功': '萬劍歸宗，歸的是一個「宗」字；若心中無宗，劍再多也不過是亂麻。莫名劍法亦然，似有若無，才最難防。',
        '劍聖|獨孤劍': '北劍聖獨孤劍，是我今生最敬重的對手之一；他的聖靈劍法已臻化境，最後一劍「劍二十三」更是超越凡俗。',
        '雄霸|天下會': '雄霸的野心太大，三分歸元氣雖強，卻終究容不下這片江湖。',
        '風雲|聶風|步驚雲': '聶風仁厚、步驚雲剛烈，兩人都是可造之材；只是江湖路遠，還得看他們自己怎麼走。',
      },
    },

    'jian-chen': {
      name: '劍晨',
      title: '無名首徒',
      ids: ['jian chen', 'jianchen', '劍晨', '無名首徒'],
      desc: '無名的首徒，性情溫厚、劍法沉穩，一柄莫名劍使得中規中矩卻後勁綿長。他對師父敬若神明，也一直以守護中華閣為己任。',
      gender: 'male',
      level: 110,
      skills: { force: 110, sword: 110, parry: 110, dodge: 100, literate: 90, 'moming-jianfa': 110 },
      enable: { sword: 'moming-jianfa', parry: 'moming-jianfa' },
      weapon: 'moming-sword',
      wear: ['cloud-vest'],
      abilities: [
        { name: '莫名劍法', kind: 'damage', mult: 2.5, chance: 0.2, msg: '$N手中$w一遞，劍意似有若無，直取$n的$l！' },
        { name: '莫名劍氣', kind: 'damage', mult: 2.3, chance: 0.16, msg: '$N手中$w連揮，一道劍氣削向$n的$l！' },
      ],
      drops: [
        { item: 'moming-manual', chance: 0.25 },
        { item: 'common/jindan-pill', chance: 0.1 },
      ],
      gold: [2000, 3500],
      flags: ['elite', 'main'],
      chat: { chance: 0.04, lines: ['*在中華閣廊下練劍，劍風過處竹葉不落。', '「師父說，劍練到最後，比的不是快，而是靜。」'] },
      ask: {
        '無名|師父': '師父他老人家從不輕易出劍；他說劍一出手，便要有守護的東西。',
        '莫名劍法|武功': '莫名劍法看似平平無奇，可每一劍都留著三分後著；我練了十年，也只摸到一點皮毛。',
        '萬劍歸宗': '萬劍歸宗是師父的絕學；我資質有限，還未能領悟。',
      },
    },

    'huai-kong': {
      name: '懷空',
      title: '無名弟子',
      ids: ['huai kong', 'huaikong', '懷空', '無名弟子'],
      desc: '無名的弟子，天性純良、重情重義，劍法雖不如師兄劍晨沉穩，卻多了一分一往無前的赤誠。',
      gender: 'male',
      level: 110,
      skills: { force: 110, sword: 110, parry: 105, dodge: 100, literate: 85, 'moming-jianfa': 110 },
      enable: { sword: 'moming-jianfa', parry: 'moming-jianfa' },
      weapon: 'moming-sword',
      wear: ['cloud-vest'],
      abilities: [
        { name: '莫名劍法', kind: 'damage', mult: 2.5, chance: 0.2, msg: '$N手中$w一遞，劍意似有若無，直取$n的$l！' },
        { name: '莫名劍氣', kind: 'damage', mult: 2.2, chance: 0.15, msg: '$N手中$w一揮，一道劍氣削向$n的$l！' },
      ],
      drops: [
        { item: 'moming-manual', chance: 0.2 },
        { item: 'common/salve', chance: 0.35 },
      ],
      gold: [1800, 3000],
      flags: ['elite', 'main'],
      chat: { chance: 0.04, lines: ['*抱著劍坐在門檻上，望著天上的雲。', '「師兄說我劍法太直，可我覺得，有些事情就是要直著來。」'] },
      ask: {
        '無名|師父': '師父待我恩重如山；等我劍法練成，一定要替他分擔些什麼。',
        '劍晨|師兄': '師兄練劍最是勤奮，我常偷懶，被他念了好幾回。',
      },
    },

    'jian-sheng': {
      name: '劍聖',
      title: '北劍聖・獨孤劍',
      ids: ['jian sheng', 'jiansheng', '劍聖', '獨孤劍', '北劍聖'],
      desc: '無雙城城主獨孤一方之兄，人稱「北劍聖」。他一生痴於劍道，白髮如霜、眼神卻銳利如劍；聖靈劍法在他手中已至化境，最後一式「劍二十三」更被視為超越人力極限的一劍。',
      gender: 'male',
      level: 120,
      // 北劍聖獨孤劍也是無雙城的入門師父（獨孤一方仍是風雲閣的入門師父）。
      master: {
        family: 'wushuang', rank: 1,
        teaches: { force: 120, 'wushuang-force': 120, sword: 120, parry: 120, dodge: 120, literate: 90, 'shengling-jianfa': 120 },
      },
      skills: { force: 120, 'wushuang-force': 120, sword: 120, parry: 120, dodge: 120, literate: 90, 'shengling-jianfa': 120 },
      enable: { sword: 'shengling-jianfa', parry: 'shengling-jianfa' },
      weapon: 'shengling-sword',
      wear: ['jiansheng-robe'],
      abilities: [
        { name: '聖靈劍法', kind: 'damage', mult: 2.8, chance: 0.22, msg: '$N手中$w一橫，劍氣如聖光直取$n的$l！' },
        { name: '聖靈劍氣', kind: 'damage', mult: 2.5, chance: 0.2, msg: '$N手中$w連揮，凌厲劍氣射向$n的$l！' },
        {
          name: '劍二十三', kind: 'damage', mult: 4.2, chance: 0.3, below: 0.7, once: true, charge: true,
          warn: '$N周身劍意暴漲，白衣無風自動，緩緩舉起手中$w……',
          msg: '$N一劍破空，天地失色——「劍二十三」直斬$n的$l！',
        },
      ],
      drops: [
        { item: 'shengling-manual', chance: 0.35 },
        { item: 'common/jindan-pill', chance: 0.15 },
      ],
      gold: [5000, 8000],
      flags: ['boss', 'main'],
      chat: { chance: 0.04, lines: ['*閉目立在無字碑前，指尖在碑面輕輕劃過。', '「劍，是我一生的道；除此之外，別無他物。」'] },
      ask: {
        '聖靈劍法|劍二十三|武功': '聖靈劍法共二十三式，前二十二式練的是劍，最後一式練的是命。劍二十三既出，便再無回頭路。',
        '無名|武林神話': '無名的萬劍歸宗與我的聖靈劍法，曾是江湖上最常被人並提的兩門劍道；可惜我們終究沒能真正分個高下。',
        '獨孤一方|無雙城': '一方是我弟弟，他守的是無雙城，我守的是劍；城主之位，我從來無意與他爭。',
        '雄霸|天下會': '雄霸的野心，遲早會把天下會帶向毀滅；到那時，我這把劍或許還得再出一次。',
      },
    },

    'di-er-meng': {
      name: '第二夢',
      title: '無雙城大小姐',
      ids: ['di er meng', 'dier-meng', '第二夢', '無雙城大小姐'],
      desc: '無雙城的大小姐，容色清麗、性子溫柔卻倔強；自幼習無雙劍法，卻不喜爭強好勝。她與聶風相識於江湖，自此心中便多了一道吹不散的風。',
      gender: 'female',
      level: 100,
      skills: { force: 100, sword: 100, parry: 95, dodge: 110, literate: 90, 'wushuang-jianfa': 100 },
      enable: { sword: 'wushuang-jianfa', parry: 'wushuang-jianfa' },
      weapon: 'wushuang-sword',
      wear: ['wushuang-battle-robe'],
      carry: ['wushuang-token'],
      abilities: [
        { name: '無雙劍法', kind: 'damage', mult: 2.3, chance: 0.18, msg: '$N手中$w一轉，無雙劍意直取$n的$l！' },
        { name: '傾城之戀', kind: 'damage', mult: 2.6, chance: 0.15, below: 0.65, msg: '$N手中$w一引，劍光如月華傾瀉，直取$n的$l！' },
      ],
      drops: [
        { item: 'common/jing-pill', chance: 0.35 },
        { item: 'wushuang-token', chance: 0.15 },
      ],
      gold: [1500, 2500],
      flags: ['main'],
      chat: { chance: 0.04, lines: ['*倚著殿柱，靜靜看著手中的劍，眼神卻飄向遠方。', '「風師兄說，等他處理完天下會的事，就帶我去看海。」'] },
      ask: {
        '聶風|風師兄': '風師兄待我很好，只是他心裡裝著太多事；我明白，卻還是忍不住想他。',
        '無雙城|爹爹|獨孤一方': '爹爹總說我該多練劍、少想些沒用的；可我覺得，人活著不能只剩一把劍。',
        '劍聖|伯伯': '伯伯一心只有劍，連爹爹都說他這輩子嫁給了劍；可他對我倒還算溫和。',
      },
    },

    'dugu-ming': {
      name: '獨孤鳴',
      title: '無雙城少城主',
      ids: ['dugu ming', 'duguming', '獨孤鳴', '無雙城少城主', '少城主'],
      desc: '無雙城少城主，獨孤一方之子，性情急躁卻不失赤子之心；無雙劍法已有火候，只是閱歷尚淺，總想著早日重振無雙城聲威。',
      gender: 'male',
      level: 100,
      skills: { force: 100, sword: 100, parry: 100, dodge: 100, literate: 80, 'wushuang-jianfa': 100 },
      enable: { sword: 'wushuang-jianfa', parry: 'wushuang-jianfa' },
      weapon: 'wushuang-sword',
      wear: ['wushuang-battle-robe'],
      carry: ['wushuang-token'],
      abilities: [
        { name: '無雙劍法', kind: 'damage', mult: 2.3, chance: 0.18, msg: '$N手中$w一轉，無雙劍意直取$n的$l！' },
        { name: '無雙無對', kind: 'damage', mult: 2.6, chance: 0.15, below: 0.6, msg: '$N手中$w一振，劍光如匹練直取$n的$l！' },
      ],
      drops: [
        { item: 'common/salve', chance: 0.35 },
        { item: 'wushuang-token', chance: 0.15 },
      ],
      gold: [1500, 2500],
      flags: ['main'],
      chat: { chance: 0.04, lines: ['*抱著劍靠在碑旁，時不時往殿外張望。', '「總有一天，我要讓無雙城的名號再次響徹江湖。」'] },
      ask: {
        '無雙城|爹爹|獨孤一方': '爹爹總說我火候未到；可若不去江湖上闖一闖，火候又怎麼會到？',
        '劍聖|伯伯': '伯伯的劍法深不可測，我每次看他練劍，都覺得自己像個初學者。',
        '第二夢|妹妹': '妹妹總說我太急躁；可無雙城如今四面楚歌，不急怎麼行？',
      },
    },

    'jue-wushen': {
      name: '絕無神',
      title: '無神絕宮宮主',
      ids: ['jue wushen', 'juewushen', '絕無神', '無神絕宮宮主', '絕宮主'],
      desc: '無神絕宮之主，來自東瀛的絕世梟雄。他身形魁梧如鐵塔，周身暗金微光流轉，修成不滅金身、刀槍不入；一套無神絕功霸道無匹，舉手投足間盡是睥睨天下的氣勢。',
      gender: 'male',
      level: 180,
      skills: {
        force: 180, unarmed: 180, parry: 180, dodge: 160, literate: 100,
        'wushen-juegong': 180, 'bumie-jinshen': 180,
      },
      enable: { force: 'bumie-jinshen', unarmed: 'wushen-juegong', parry: 'wushen-juegong' },
      weapon: 'wushen-gauntlets',
      wear: ['wushen-robe'],
      abilities: [
        { name: '無神絕功', kind: 'damage', mult: 2.9, chance: 0.22, msg: '$N雙掌一合，霸道無匹的無神真氣如山壓向$n的$l！' },
        { name: '殺拳', kind: 'damage', mult: 2.7, chance: 0.2, msg: '$N欺身而上，一記殺拳轟向$n的$l！' },
        { name: '無神崩天', kind: 'aoe', mult: 2.1, chance: 0.2, below: 0.5, msg: '$N吐氣開聲，無神真氣如狂濤般掃向$n與四週！' },
        { name: '不滅金身', kind: 'heal', amount: 0.15, below: 0.65, chance: 0.2, msg: '$N周身暗金光芒大盛，不滅金身流轉，傷勢迅速平復。' },
      ],
      drops: [
        { item: 'wushen-manual', chance: 0.35 },
        { item: 'bumie-manual', chance: 0.3 },
        { item: 'common/jindan-pill', chance: 0.2 },
      ],
      gold: [6500, 9500],
      flags: ['boss', 'main'],
      chat: { chance: 0.04, lines: ['*端坐黑鐵王座，指節輕輕敲著扶手。', '「不滅金身已成，這世上還有誰能傷老夫？」'] },
      ask: {
        '無神絕功|不滅金身|武功': '無神絕功主攻，不滅金身主守；攻守合一，方為無神絕宮的至高境界。',
        '無名|萬劍歸宗': '無名的萬劍歸宗，是老夫少數忌憚的武功；若他親自前來，倒值得老夫活動活動筋骨。',
        '帝釋天|天門': '帝釋天？哼，裝神弄鬼之輩；天門遲早也要臣服於無神絕宮。',
        '絕心|兒子': '絕心資質不差，只是心思太沉；總有一天，他得學會自己站起來。',
      },
    },

    'jue-xin': {
      name: '絕心',
      title: '無神絕宮少主',
      ids: ['jue xin', 'juexin', '絕心', '無神絕宮少主'],
      desc: '絕無神之子，面容陰沉、心思深沉；自幼在無神絕宮長大，修習無神絕功與劍術，一心想要超越父親，卻又始終活在他的陰影之下。',
      gender: 'male',
      level: 120,
      skills: { force: 120, unarmed: 120, parry: 120, sword: 110, dodge: 110, literate: 80, 'wushen-juegong': 120 },
      enable: { unarmed: 'wushen-juegong', parry: 'wushen-juegong' },
      weapon: 'juexin-sword',
      wear: ['cloud-vest'],
      abilities: [
        { name: '無神絕功', kind: 'damage', mult: 2.6, chance: 0.2, msg: '$N雙掌一合，無神真氣拍向$n的$l！' },
        { name: '絕心一劍', kind: 'damage', mult: 2.9, chance: 0.18, msg: '$N手中$w一顫，劍光如毒蛇吐信，直取$n的$l！' },
      ],
      drops: [
        { item: 'common/jindan-pill', chance: 0.15 },
        { item: 'common/neili-pill', chance: 0.25 },
      ],
      gold: [2500, 4000],
      flags: ['elite', 'main'],
      chat: { chance: 0.04, lines: ['*垂手立於階下，目光冷冷掃向殿門。', '「父親的天下，遲早會是我的；但在那之前，我得先證明自己。」'] },
      ask: {
        '無神絕功|武功': '無神絕功我自然會；只是父親總說，我的火候還差得遠。',
        '絕無神|父親': '父親眼裡只有他的霸業；他從來沒問過我想要什麼。',
        '帝釋天|天門': '帝釋天和父親一樣，都是被野心吞掉的人；我不會走他們的路。',
      },
    },

    'po-jun': {
      name: '破軍',
      title: '劍宗大師兄',
      ids: ['po jun', 'pojun', '破軍', '劍宗大師兄'],
      desc: '劍宗大師兄，無名的師兄，性情剛烈、爭強好勝。他畢生以超越無名為念，一套破軍劍法剛猛無匹；後投天門，成為帝釋天座下最鋒利的一把劍。',
      gender: 'male',
      level: 120,
      skills: { force: 120, sword: 120, parry: 120, dodge: 110, literate: 80, 'pojun-jianfa': 120 },
      enable: { sword: 'pojun-jianfa', parry: 'pojun-jianfa' },
      weapon: 'pojun-sword',
      wear: ['jiansheng-robe'],
      abilities: [
        { name: '破軍劍法', kind: 'damage', mult: 2.8, chance: 0.22, msg: '$N手中$w一沉，劍勢如破軍星直劈$n的$l！' },
        { name: '破軍七殺', kind: 'damage', mult: 2.6, chance: 0.18, msg: '$N手中$w連揮，七道劍光罩向$n的$l！' },
        { name: '劍破千軍', kind: 'aoe', mult: 2.0, chance: 0.18, below: 0.55, msg: '$N大喝一聲，手中$w橫掃，劍氣如潮掃向$n與四週！' },
      ],
      drops: [
        { item: 'pojun-manual', chance: 0.35 },
        { item: 'common/jindan-pill', chance: 0.15 },
      ],
      gold: [2500, 4000],
      flags: ['elite', 'main'],
      chat: { chance: 0.04, lines: ['*抱劍立在殿門旁，眼神銳利如刀。', '「無名，總有一天，我會用破軍劍法勝過你的萬劍歸宗。」'] },
      ask: {
        '破軍劍法|武功': '破軍劍法只有一個字：破。破盡萬法、破盡敵招，也破盡自己心中的那道坎。',
        '無名|師弟': '無名是我師弟，天資勝我十倍；正因如此，我才更要勝他。',
        '帝釋天|天門': '帝釋天能給我打敗無名的機會；至於他心裡打的什麼算盤，我不在乎。',
      },
    },

    'di-shitian': {
      name: '帝釋天',
      title: '天門之主',
      ids: ['di shi tian', 'dishitian', '帝釋天', '天門之主', '天門'],
      desc: '天門之主，來歷如謎，有人說他已活了千年。他白衣如雪、面容年輕得不像凡人，眼底卻藏著看透世事的冷漠；聖心訣與天極劍法在他手中，已近天人之境。',
      gender: 'male',
      level: 220,
      skills: {
        force: 220, sword: 220, parry: 210, dodge: 210, literate: 180,
        'shengxin-jue': 220, 'tianji-jianfa': 220,
      },
      enable: { force: 'shengxin-jue', sword: 'tianji-jianfa', parry: 'tianji-jianfa' },
      weapon: 'tianji-sword',
      wear: ['dishi-robe'],
      abilities: [
        { name: '天極劍法', kind: 'damage', mult: 3.1, chance: 0.22, msg: '$N手中$w斜指蒼穹，劍光如天極降世直取$n的$l！' },
        { name: '地極劍氣', kind: 'damage', mult: 2.8, chance: 0.2, msg: '$N手中$w連揮，三道劍氣貼地射向$n的$l！' },
        { name: '聖心訣', kind: 'heal', amount: 0.16, below: 0.65, chance: 0.2, msg: '$N閉目凝神，聖心訣流轉，周身傷勢轉眼平復。' },
        {
          name: '天極滅世', kind: 'aoe', mult: 2.4, chance: 0.25, below: 0.5, once: true, charge: true,
          warn: '$N手中$w高舉，天門星圖隨之逆轉，整座神殿都在微微震顫……',
          msg: '$N一劍落下，天極滅世，無匹劍壓如天崩般掃向$n與四週！',
        },
      ],
      drops: [
        { item: 'shengxin-manual', chance: 0.4 },
        { item: 'tianji-manual', chance: 0.35 },
        { item: 'common/jindan-pill', chance: 0.2 },
      ],
      gold: [9000, 13000],
      flags: ['boss', 'main'],
      chat: { chance: 0.04, lines: ['*負手立於星圖之下，彷彿在數著千年來往的星辰。', '「凡人爭的是天下，本座爭的是天；你們眼裡的江湖，不過是本座棋盤上的一角。」'] },
      ask: {
        '聖心訣|天極劍法|武功': '聖心訣乃天門根本，天極劍法不過是它的影子；你若能參透聖心，才配談天極。',
        '無名|武林神話': '無名？他守著他那點可笑的正道；本座倒想看看，他的劍能不能斬斷天命。',
        '雄霸|天下會': '雄霸不過是池中物；他的天下會，在本座眼裡連一枚棋子都算不上。',
        '破軍|天門': '破軍有野心、有恨意，這正是本座用他的理由；至於他的忠誠，本座從不需要。',
      },
    },

    // ---------- 練功路線（Lv43–83）人物 ----------
    'tr-mudflat-cur': {
      id: 'tr-mudflat-cur',
      name: '黃毛野犬',
      ids: ['mudflat cur', 'cur', 'dog', '黃毛野犬', '野犬', '狗'],
      desc: '一頭瘦骨嶙峋的黃毛野狗，肋骨一根根浮在皮下，左耳缺了半邊，大概是搶食時被同伴咬掉的。牠不怕人，也不親人，只是遠遠地、一眨不眨地盯著你手裡的乾糧。',
      gender: 'male',
      level: 43,
      flags: ['animal'],
      skills: { unarmed: 43, dodge: 43, parry: 34 },
      chat: { chance: 0.02, lines: ['*在泥灘上嗅來嗅去，叼起一截魚骨又扔下。', '*夾著尾巴退開兩步，喉嚨裡發出低低的嗚聲。'] },
      attackMsgs: ['$N猛地竄上前，一口咬向$n的$l！', '$N壓低身子繞到側面，利齒撕向$n的$l！', '$N瘋了似地撲上來，前爪亂抓$n的$l！'],
    },

    'tr-brokenblade-drifter': {
      id: 'tr-brokenblade-drifter',
      name: '斷刀浪人',
      ids: ['brokenblade drifter', 'drifter', 'ronin', '斷刀浪人', '浪人'],
      desc: '一個衣衫襤褸的浪人，腰間掛著一柄斷了半截的刀。他不說自己從哪裡來，也不說要往哪裡去，只是一口一口地喝著劣酒。聽說他從前也有過名號，如今連他自己都忘了。',
      gender: 'male',
      level: 48,
      flags: [],
      skills: { unarmed: 48, dodge: 48, parry: 38 },
      chat: { chance: 0.02, lines: ['酒是苦的，可是比人好。', '*摩挲著腰間那半截斷刀，眼神忽然變得很遠。'] },
      attackMsgs: ['$N連刀帶鞘一揮，重重砸向$n的$l！', '$N腳下一錯，一記肘錘撞向$n的$l！', '$N醉步踉蹌，忽然一掌劈向$n的$l！'],
      drops: [{ item: 'common/salve', chance: 0.2 }],
    },

    'tr-grave-vulture': {
      id: 'tr-grave-vulture',
      name: '禿頸食腐鷲',
      ids: ['grave vulture', 'vulture', '禿頸食腐鷲', '食腐鷲', '鷲'],
      desc: '一隻翼展比人還寬的禿鷲，頸上光禿禿的，只剩一層皺巴巴的紅皮。牠總是蹲在最高的那座墳頭上，耐心地等著。牠知道，在這座城外，每天都會有人倒下。',
      gender: 'female',
      level: 53,
      flags: ['animal'],
      skills: { unarmed: 53, dodge: 53, parry: 42 },
      chat: { chance: 0.02, lines: ['*收攏雙翼蹲在墳頭上，歪著光禿禿的腦袋打量你。', '*張開翅膀抖了抖，揚起一陣帶著腐味的灰。'] },
      attackMsgs: ['$N自墳頭俯衝而下，鉤喙啄向$n的$l！', '$N雙翼猛拍，利爪抓向$n的$l！', '$N貼地掠過，翅骨狠狠掃中$n的$l！'],
    },

    'tr-scarred-lone-wolf': {
      id: 'tr-scarred-lone-wolf',
      name: '獨眼灰狼',
      ids: ['scarred lone wolf', 'wolf', '獨眼灰狼', '灰狼', '狼'],
      desc: '一頭肩背泛著鐵灰色的山狼，比尋常的狼大上一圈，左眼只剩一道舊疤。牠獨來獨往，從不跟狼群一起，大概是被趕出來的。被趕出來的狼，往往比留在群裡的更狠。',
      gender: 'male',
      level: 58,
      flags: ['animal'],
      skills: { unarmed: 58, dodge: 58, parry: 46 },
      chat: { chance: 0.02, lines: ['*在焦黑的松根下嗅了嗅，抬起獨眼冷冷看了你一眼。', '*對著嶺上的風低嗥一聲，聲音沙啞而短促。'] },
      attackMsgs: ['$N一聲不吭地撲出，獠牙直取$n的$l！', '$N從瞎眼那側欺近，一口咬住$n的$l！', '$N後腿一蹬，利爪撕開$n的$l！'],
    },

    'tr-lingering-brigand': {
      id: 'tr-lingering-brigand',
      name: '守寨殘匪',
      ids: ['lingering brigand', 'brigand', 'bandit', '守寨殘匪', '殘匪', '山賊'],
      desc: '一個鬍子拉碴的山賊，身上還套著當年寨裡發的皮背心，早已破得不成樣子。他把一雙鐵拳纏滿布條，每天對著木樁打上幾百下。寨子沒了，他卻不知道還能去哪裡。',
      gender: 'male',
      level: 63,
      flags: [],
      skills: { unarmed: 63, dodge: 63, parry: 50 },
      chat: { chance: 0.02, lines: ['寨主說過，天塌下來，這寨子也得有人守著。', '*掄起纏著布條的拳頭，一拳一拳砸在焦黑的木樁上。'] },
      attackMsgs: ['$N大喝一聲，纏布的鐵拳砸向$n的$l！', '$N低頭猛撞，肩膀頂向$n的$l！', '$N抄起一截燒焦的木樁，狠狠掄向$n的$l！'],
      drops: [{ item: 'common/salve', chance: 0.2 }],
    },

    'tr-gorge-mandrill': {
      id: 'tr-gorge-mandrill',
      name: '鬼面山魈',
      ids: ['gorge mandrill', 'mandrill', '鬼面山魈', '山魈'],
      desc: '一頭人立起來比人還高的山魈，臉上紅藍相間的紋路像戴了一張鬼面具。牠會學人笑，笑聲在谷裡來回迴盪，聽得人頭皮發麻。牠的手臂極長，能從石縫裡把東西一把撈出來。',
      gender: 'male',
      level: 68,
      flags: ['animal'],
      skills: { unarmed: 68, dodge: 68, parry: 54 },
      chat: { chance: 0.02, lines: ['*蹲在岩石上咧嘴學人笑，笑聲在峽谷裡迴盪不止。', '*撿起一塊白骨敲了敲，又嫌棄地丟下谷底。'] },
      attackMsgs: ['$N長臂一掄，巨掌搧向$n的$l！', '$N怪笑著撲上，一口咬向$n的$l！', '$N抓起碎石劈頭砸向$n的$l！'],
    },

    'tr-veiled-killer': {
      id: 'tr-veiled-killer',
      name: '黑巾殺手',
      ids: ['veiled killer', 'killer', 'assassin', '黑巾殺手', '殺手'],
      desc: '一個用黑巾蒙著臉的殺手，只露出一雙沒有表情的眼睛。收了誰的銀子，要殺的是誰，他自己也許都不在意。他只在意一件事：出手的時候，一定要比對方快。',
      gender: 'male',
      level: 73,
      flags: [],
      skills: { unarmed: 73, dodge: 73, parry: 58 },
      chat: { chance: 0.02, lines: ['你不該來的。來了，就別問我是誰。', '*靠在斷橋的老藤上，慢慢纏緊手上的黑布。'] },
      attackMsgs: ['$N身形一閃，掌緣如刀切向$n的$l！', '$N不知何時已到了身後，一指點向$n的$l！', '$N欺身直進，膝撞狠狠頂上$n的$l！'],
      drops: [{ item: 'common/salve', chance: 0.2 }],
    },

    'tr-shrine-snow-bear': {
      id: 'tr-shrine-snow-bear',
      name: '白毛巨羆',
      ids: ['shrine snow bear', 'bear', '白毛巨羆', '巨羆', '熊'],
      desc: '一頭毛色雪白的巨羆，站起來比祠門還高，掌上的爪子像五把彎刀。牠在祠後的石洞裡過冬，被吵醒時脾氣不大好。不過只要不去碰牠的洞，牠多半懶得理你。',
      gender: 'female',
      level: 78,
      flags: ['animal'],
      skills: { unarmed: 78, dodge: 78, parry: 62 },
      chat: { chance: 0.02, lines: ['*慢吞吞地舔著掌上的雪，鼻孔噴出兩道白氣。', '*翻了個身，背靠著無頭神像打了個長長的呵欠。'] },
      attackMsgs: ['$N人立而起，巨掌當頭拍向$n的$l！', '$N低吼一聲，彎刀般的爪子撕向$n的$l！', '$N整個身軀撞過來，壓向$n的$l！'],
    },

    'tr-windgap-sword-fool': {
      id: 'tr-windgap-sword-fool',
      name: '風口劍癡',
      ids: ['windgap sword fool', 'swordsman', 'fool', '風口劍癡', '劍癡'],
      desc: '一個披頭散髮的劍客，衣衫破得只剩幾條布，赤腳站在風口上一動不動。他的劍早已斷了，如今只用兩根手指比劃。有人說他在等一個人，也有人說，那人早就死在他劍下了。',
      gender: 'male',
      level: 83,
      flags: [],
      skills: { unarmed: 83, dodge: 83, parry: 66 },
      chat: { chance: 0.02, lines: ['劍斷了，可是劍還在。在這裡。', '*並指如劍，對著呼嘯的風一下一下地刺，神情專注得嚇人。'] },
      attackMsgs: ['$N並指如劍，嗤的一聲刺向$n的$l！', '$N身隨風動，雙指斜斜劃過$n的$l！', '$N忽然欺近，指尖一點直取$n的$l！'],
      drops: [{ item: 'common/salve', chance: 0.2 }],
    },
  },

  items: {
    'gale-sword': {
      name: '疾風劍',
      ids: ['gale sword', 'sword', '疾風劍', '劍'],
      unit: '柄',
      desc: '金獅鏢局精鑄的窄身快劍，揮舞時劍鳴清越如風。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 24 },
      value: 3200,
      weight: 3,
    },
    'cloud-vest': {
      name: '雲紋軟甲',
      ids: ['cloud vest', 'vest', 'armor', '軟甲', '雲紋軟甲'],
      unit: '件',
      desc: '鋼絲與蠶絲編織的貼身軟甲，輕盈防割。',
      type: 'armor',
      armor: { slot: 'body', ac: 11 },
      value: 3000,
      weight: 3,
    },
    'cloudstep-boots': {
      name: '踏雲靴',
      ids: ['cloudstep boots', 'boots', '靴', '踏雲靴'],
      unit: '雙',
      desc: '鹿皮快靴，飛簷走壁穩如平地。',
      type: 'armor',
      armor: { slot: 'feet', ac: 4 },
      value: 2200,
      weight: 2,
    },
    'iron-bracers': {
      name: '無命護臂',
      ids: ['iron bracers', 'bracers', '護臂', '無命護臂'],
      unit: '對',
      desc: '荊無命慣戴的漆黑精鐵護臂，冷硬無比。',
      type: 'armor',
      armor: { slot: 'hands', ac: 5 },
      value: 2800,
      weight: 5,
    },
    'shadowless-sword': {
      name: '寒天吹血劍',
      ids: ['hantian sword', 'shadowless sword', 'sword', '寒天吹血劍', '吹血劍', '劍'],
      unit: '柄',
      desc: '西門吹雪佩劍仿製名兵，劍身烏沉寒冽，吹毛斷髮。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 28 },
      value: 4200,
      weight: 2,
    },
    'thunder-brush': {
      name: '龍鳳雙環',
      ids: ['dragon phoenix rings', 'rings', '龍鳳雙環', '雙環'],
      unit: '對',
      desc: '上官金虹成名兵器，百曉生兵器譜排名第二的精金雙環，攻守兼備。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 28 },
      value: 4500,
      weight: 3,
    },
    'storm-bell-sword': {
      name: '墨子劍',
      ids: ['mozi sword', 'storm bell sword', 'sword', '墨子劍', '劍'],
      unit: '柄',
      desc: '白雲城主葉孤城的絕世名劍！海外寒鐵精鍛，劍氣純淨無瑕，出鞘之際宛如月光傾瀉，正是施展「天外飛仙」的無雙神劍。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 34 },
      value: 10000,
      weight: 3,
    },
    'sword-tassel': {
      name: '小李飛刀護符',
      ids: ['feidao charm', 'sword tassel', '護符', '小李飛刀護符', '飛刀'],
      unit: '枚',
      desc: '李尋歡親手所贈的飛刀信物，暗含小李探花一縷破魔正氣，佩帶在身可護心神清明，直面紫禁之巔的絕世劍威。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 5 },
      value: 3000,
      weight: 1,
      flags: ['quest'],
    },
    'evil-talisman': {
      name: '金錢密令',
      ids: ['jinqian order', 'evil talisman', '密令', '金錢密令', '令'],
      unit: '張',
      desc: '上官金虹與海外白雲城密約的蠟封書函，字裡行間暗指月圓之夜紫禁皇城的篡位之局。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },
    'thunder-pearl': {
      name: '紫禁腰牌',
      ids: ['palace token', 'thunder pearl', '腰牌', '紫禁腰牌', '牌'],
      unit: '枚',
      desc: '白雲城衛士私藏的皇城出入金牌，正面刻著金龍，背面則是白雲城暗記。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },
    'cloud-feather': {
      name: '狼山令旗',
      ids: ['wolf flag', 'feather', '狼山令旗', '令旗'],
      unit: '面',
      desc: '狼山群盜的粗布狼頭令旗。',
      type: 'misc',
      value: 200,
      weight: 1,
    },
    'thunder-core': {
      name: '蝙蝠玄鐵令',
      ids: ['bat token', 'thunder core', '蝙蝠玄鐵令', '玄鐵令'],
      unit: '塊',
      desc: '蝙蝠島暗衛隨身攜帶的玄鐵令牌。',
      type: 'misc',
      value: 400,
      weight: 1,
    },
    'contest-token': {
      name: '金錢幫銅錢',
      ids: ['jinqian coin', 'contest token', '銅錢', '金錢幫銅錢'],
      unit: '枚',
      desc: '金錢幫死士佩帶的沉重方孔銅錢。',
      type: 'misc',
      value: 30,
      weight: 1,
    },
    'cloud-step-manual': {
      name: '無劍心法殘卷',
      ids: ['wujian manual', 'manual', '無劍心法殘卷', '心法'],
      unit: '冊',
      desc: '相傳由劍神西門吹雪所著的劍道心法手抄殘卷，研讀可大幅精進輕功身法。',
      type: 'book',
      book: { skill: 'dodge', max: 120 },
      value: 5000,
      weight: 1,
    },

    // ---------- 天下會主要角色：雄霸、聶風、步驚雲、斷浪的裝備與武功秘笈 ----------
    'xiongba-robe': {
      name: '天下會主袍',
      ids: ['xiongba robe', 'tianxia master robe', '天下會主袍', '主袍'],
      unit: '件',
      desc: '雄霸親穿的玄黑金紋主袍，肩繡雲龍、襟鑲赤金，袍角繡著「天下」二字；尋常刀劍難透。',
      type: 'armor',
      armor: { slot: 'body', ac: 18 },
      req: { realm: 'jindan' },
      value: 36000,
      weight: 4,
    },
    'xiongba-gauntlets': {
      name: '雄霸拳套',
      ids: ['xiongba gauntlets', 'paiyun gauntlets', '雄霸拳套', '排雲手套'],
      unit: '對',
      desc: '雄霸施展排雲掌與天霜拳時所戴的烏金拳套，拳面刻著三分歸元的雲紋，出拳時沉猛無匹。',
      type: 'weapon',
      weapon: { skill: 'unarmed', damage: 44 },
      req: { realm: 'jindan' },
      value: 30000,
      weight: 3,
    },
    'xueyin-blade': {
      name: '雪飲刀',
      ids: ['xueyin blade', 'snow drink blade', '雪飲刀', '雪飲'],
      unit: '柄',
      desc: '聶家世代相傳的神兵，刀身如萬年寒冰，通體泛著冷冽白光；刀名「雪飲」，飲雪而生寒。',
      type: 'weapon',
      weapon: { skill: 'blade', damage: 50 },
      req: { realm: 'jindan' },
      value: 32000,
      weight: 4,
    },
    'fengshen-boots': {
      name: '風神靴',
      ids: ['fengshen boots', 'wind god boots', '風神靴', '風神戰靴'],
      unit: '雙',
      desc: '聶風踏風而行時所穿的輕軟快靴，靴底納著一層細密風紋，起落無聲，縱躍如風。',
      type: 'armor',
      armor: { slot: 'feet', ac: 9 },
      req: { realm: 'jindan' },
      value: 14000,
      weight: 2,
    },
    'jueshi-sword': {
      name: '絕世好劍',
      ids: ['jueshi sword', 'peerless sword', '絕世好劍', '絕世劍'],
      unit: '柄',
      desc: '步驚雲的貼身名劍，通體烏黑如墨，劍脊隱泛赤光；傳說是師門以麒麟血淬鍊而成，沉雄絕世。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 52 },
      req: { realm: 'jindan' },
      value: 36000,
      weight: 4,
    },
    'qilin-armguard': {
      name: '麒麟臂甲',
      ids: ['qilin armguard', 'kylin armguard', '麒麟臂甲', '麒麟臂'],
      unit: '件',
      desc: '步驚雲套在麒麟臂外的赤鱗臂甲，甲面隱隱透出火紅紋路，能承受麒麟血氣奔湧時的灼熱。',
      type: 'armor',
      armor: { slot: 'hands', ac: 10 },
      req: { realm: 'jindan' },
      value: 16000,
      weight: 3,
    },
    'huolin-sword': {
      name: '火麟劍',
      ids: ['huolin sword', 'fire kylin sword', '火麟劍', '火麟'],
      unit: '柄',
      desc: '斷浪所佩的赤紅名劍，劍身似有火焰流轉，出鞘時熱浪逼人；與蝕日劍法相得益彰。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 44 },
      req: { realm: 'jindan' },
      value: 22000,
      weight: 3,
    },
    'paiyun-manual': {
      name: '《排雲掌》秘笈',
      ids: ['paiyun manual', 'paiyun-zhang manual', '排雲掌秘笈', '排雲掌'],
      unit: '冊',
      desc: '雄霸與步驚雲一脈相承的掌法秘笈，詳載排雲掌的運勁竅門與「排山倒海」「雲海翻騰」諸訣。',
      type: 'book',
      book: { skill: 'paiyun-zhang', max: 200 },
      value: 18000,
      weight: 1,
    },
    'fengshen-manual': {
      name: '《風神腿》秘笈',
      ids: ['fengshen manual', 'fengshen-tui manual', '風神腿秘笈', '風神腿'],
      unit: '冊',
      desc: '聶風的成名腿法秘笈，記載風神腿的起落步法與「神風動」「風捲殘雲」的發勁之道。',
      type: 'book',
      book: { skill: 'fengshen-tui', max: 200 },
      value: 18000,
      weight: 1,
    },
    'aohan-manual': {
      name: '《傲寒六訣》秘笈',
      ids: ['aohan manual', 'aohan-liujue manual', '傲寒六訣秘笈', '傲寒六訣'],
      unit: '冊',
      desc: '聶家祖傳的寒刀秘笈，以雪飲刀施展「冰封三尺」「雪窖冰天」「寒梅傲雪」等六訣。',
      type: 'book',
      book: { skill: 'aohan-liujue', max: 200 },
      value: 20000,
      weight: 1,
    },
    'bingxin-manual': {
      name: '《冰心訣》秘笈',
      ids: ['bingxin manual', 'bingxin-jue manual', '冰心訣秘笈', '冰心訣'],
      unit: '冊',
      desc: '聶風平定麒麟血與入魔之心的家傳心訣抄本；心若冰清，天塌不驚。',
      type: 'book',
      book: { skill: 'bingxin-jue', max: 200 },
      value: 16000,
      weight: 1,
    },
    'huojia-manual': {
      name: '《霍家劍法》秘笈',
      ids: ['huojia manual', 'huojia-jianfa manual', '霍家劍法秘笈', '霍家劍法'],
      unit: '冊',
      desc: '霍家世代相傳的劍譜，步驚雲憑此劍法行走江湖；劍勢沉雄，後發先至。',
      type: 'book',
      book: { skill: 'huojia-jianfa', max: 200 },
      value: 18000,
      weight: 1,
    },
    'qilin-manual': {
      name: '《麒麟臂》秘笈',
      ids: ['qilin manual', 'qilin-bi manual', '麒麟臂秘笈', '麒麟臂'],
      unit: '冊',
      desc: '記載麒麟臂運勁法門的殘卷，繪著火麒麟鱗紋與「麒麟烈焰」「火麟崩山」的拳路。',
      type: 'book',
      book: { skill: 'qilin-bi', max: 200 },
      value: 20000,
      weight: 1,
    },
    'shiri-manual': {
      name: '《蝕日劍法》秘笈',
      ids: ['shiri manual', 'shiri-jianfa manual', '蝕日劍法秘笈', '蝕日劍法'],
      unit: '冊',
      desc: '斷浪的成名劍譜，劍勢如烈日蝕空、焚風撲面，與火麟劍相輔相成。',
      type: 'book',
      book: { skill: 'shiri-jianfa', max: 200 },
      value: 18000,
      weight: 1,
    },

    // ---------- 風雲正反派角色：無名、劍聖、絕無神、帝釋天等人的裝備與秘笈 ----------
    'yingxiong-sword': {
      name: '英雄劍',
      ids: ['yingxiong sword', 'hero sword', '英雄劍', '英雄'],
      unit: '柄',
      desc: '無名的佩劍，劍身古樸無華，卻蘊著一代武林神話的浩然劍意；劍名英雄，問的是持劍之人的心。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 54 },
      req: { realm: 'yuanying' },
      value: 40000,
      weight: 4,
    },
    'wuming-robe': {
      name: '無名劍袍',
      ids: ['wuming robe', 'nameless robe', '無名劍袍', '劍袍'],
      unit: '件',
      desc: '無名慣穿的素白長袍，袖口與衣襟繡著淡墨劍紋，看似文士衣衫，卻能卸去尋常刀劍的大部分勁力。',
      type: 'armor',
      armor: { slot: 'body', ac: 20 },
      req: { realm: 'yuanying' },
      value: 32000,
      weight: 3,
    },
    'shengling-sword': {
      name: '聖靈劍',
      ids: ['shengling sword', 'holy spirit sword', '聖靈劍'],
      unit: '柄',
      desc: '劍聖獨孤劍的佩劍，劍身如秋水凝霜，隱隱透著一股凜然聖意；傳說此劍曾與無名的英雄劍並稱於世。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 48 },
      req: { realm: 'jindan' },
      value: 30000,
      weight: 4,
    },
    'jiansheng-robe': {
      name: '劍聖戰袍',
      ids: ['jiansheng robe', 'sword saint robe', '劍聖戰袍', '劍聖袍'],
      unit: '件',
      desc: '劍聖閉關悟劍時所穿的青灰戰袍，衣擺繡著二十三道細密劍痕，每一道都是一次生死領悟。',
      type: 'armor',
      armor: { slot: 'body', ac: 16 },
      req: { realm: 'jindan' },
      value: 24000,
      weight: 4,
    },
    'wushen-gauntlets': {
      name: '無神拳套',
      ids: ['wushen gauntlets', 'godless gauntlets', '無神拳套'],
      unit: '對',
      desc: '無神絕宮以寒鐵與金霞砂鍛成的拳套，拳面隱現暗金紋路；絕無神運起無神絕功時，拳風可裂金石。',
      type: 'weapon',
      weapon: { skill: 'unarmed', damage: 46 },
      req: { realm: 'jindan' },
      value: 28000,
      weight: 3,
    },
    'wushen-robe': {
      name: '無神戰甲',
      ids: ['wushen armor', 'godless armor', '無神戰甲', '無神袍'],
      unit: '件',
      desc: '無神絕宮的暗金重甲，甲片層層相疊，胸口嵌著一枚「絕」字鐵印；尋常兵刃難入。',
      type: 'armor',
      armor: { slot: 'body', ac: 20 },
      req: { realm: 'yuanying' },
      value: 34000,
      weight: 5,
    },
    'juexin-sword': {
      name: '絕心劍',
      ids: ['juexin sword', 'heartless sword', '絕心劍'],
      unit: '柄',
      desc: '絕心所用的長劍，劍脊刻著細密咒紋，出鞘時寒氣中帶著一縷若有若無的邪意。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 44 },
      req: { realm: 'jindan' },
      value: 22000,
      weight: 3,
    },
    'pojun-sword': {
      name: '破軍劍',
      ids: ['pojun sword', 'army breaker sword', '破軍劍'],
      unit: '柄',
      desc: '劍宗大師兄破軍的佩劍，劍身厚重如刀，劍鋒帶著一股一往無前的殺伐之氣。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 46 },
      req: { realm: 'jindan' },
      value: 26000,
      weight: 4,
    },
    'moming-sword': {
      name: '莫名劍',
      ids: ['moming sword', 'nameless sword', '莫名劍'],
      unit: '柄',
      desc: '無名弟子慣用的制式長劍，劍身輕靈、韌而不折，最適合施展莫名劍法那種似有若無的劍意。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 42 },
      req: { realm: 'jindan' },
      value: 20000,
      weight: 3,
    },
    'tianji-sword': {
      name: '天極劍',
      ids: ['tianji sword', 'heaven pole sword', '天極劍'],
      unit: '柄',
      desc: '帝釋天的佩劍，劍身流轉著暗金與銀白兩色光華，仿佛將天極星輝凝於一劍之中。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 56 },
      req: { realm: 'yuanying' },
      value: 42000,
      weight: 4,
    },
    'dishi-robe': {
      name: '天門帝袍',
      ids: ['dishi robe', 'heaven gate robe', '天門帝袍', '帝袍'],
      unit: '件',
      desc: '天門之主帝釋天的玄金帝袍，袍上繡著日月星辰與天門紋章；水火不侵，尋常刀劍難透。',
      type: 'armor',
      armor: { slot: 'body', ac: 21 },
      req: { realm: 'yuanying' },
      value: 38000,
      weight: 4,
    },
    'wanjian-manual': {
      name: '《萬劍歸宗》秘笈',
      ids: ['wanjian manual', 'wanjian-guizong manual', '萬劍歸宗秘笈', '萬劍歸宗'],
      unit: '冊',
      desc: '無名記下的萬劍歸宗劍理，詳述以神御劍、萬氣歸宗的法門，以及「無名劍氣」的運使訣竅。',
      type: 'book',
      book: { skill: 'wanjian-guizong', max: 200 },
      value: 26000,
      weight: 1,
    },
    'moming-manual': {
      name: '《莫名劍法》秘笈',
      ids: ['moming manual', 'moming-jianfa manual', '莫名劍法秘笈', '莫名劍法'],
      unit: '冊',
      desc: '無名自創的莫名劍法劍譜，記載「莫名劍法」「無名一劍」與「莫名劍氣」的變化。',
      type: 'book',
      book: { skill: 'moming-jianfa', max: 200 },
      value: 22000,
      weight: 1,
    },
    'shengling-manual': {
      name: '《聖靈劍法》秘笈',
      ids: ['shengling manual', 'shengling-jianfa manual', '聖靈劍法秘笈', '聖靈劍法'],
      unit: '冊',
      desc: '劍聖獨孤劍留下的聖靈劍法殘譜，末頁以朱筆寫著「劍二十三」四字，筆跡凌厲如劍。',
      type: 'book',
      book: { skill: 'shengling-jianfa', max: 200 },
      value: 24000,
      weight: 1,
    },
    'wushen-manual': {
      name: '《無神絕功》秘笈',
      ids: ['wushen manual', 'wushen-juegong manual', '無神絕功秘笈', '無神絕功'],
      unit: '冊',
      desc: '無神絕宮的鎮宮絕功秘本，記載無神真氣的運行法門與「殺拳」「無神崩天」的發勁之道。',
      type: 'book',
      book: { skill: 'wushen-juegong', max: 200 },
      value: 26000,
      weight: 1,
    },
    'bumie-manual': {
      name: '《不滅金身》秘笈',
      ids: ['bumie manual', 'bumie-jinshen manual', '不滅金身秘笈', '不滅金身'],
      unit: '冊',
      desc: '無神絕宮的護體神功抄本，記載以真氣凝金身、化去外力的法門；字裡行間透著霸道之氣。',
      type: 'book',
      book: { skill: 'bumie-jinshen', max: 200 },
      value: 24000,
      weight: 1,
    },
    'shengxin-manual': {
      name: '《聖心訣》秘笈',
      ids: ['shengxin manual', 'shengxin-jue manual', '聖心訣秘笈', '聖心訣'],
      unit: '冊',
      desc: '天門秘傳的聖心訣殘卷，字句古奧，記載帝釋天賴以窺探天人之境的根本心法。',
      type: 'book',
      book: { skill: 'shengxin-jue', max: 200 },
      value: 32000,
      weight: 1,
    },
    'tianji-manual': {
      name: '《天極劍法》秘笈',
      ids: ['tianji manual', 'tianji-jianfa manual', '天極劍法秘笈', '天極劍法'],
      unit: '冊',
      desc: '帝釋天的天極劍法秘笈，以聖心訣馭劍；末章「天極滅世」的劍壓記載得尤其詳盡。',
      type: 'book',
      book: { skill: 'tianji-jianfa', max: 200 },
      value: 30000,
      weight: 1,
    },
    'pojun-manual': {
      name: '《破軍劍法》秘笈',
      ids: ['pojun manual', 'pojun-jianfa manual', '破軍劍法秘笈', '破軍劍法'],
      unit: '冊',
      desc: '劍宗大師兄破軍的劍譜，劍路剛猛、招招搶攻；其中「破軍七殺」與「劍破千軍」最為霸道。',
      type: 'book',
      book: { skill: 'pojun-jianfa', max: 200 },
      value: 24000,
      weight: 1,
    },

    // ---------- 裝備支線的獎勵 ----------
    'side-locking-manual': {
      name: '金塔鎖刃譜',
      ids: ['jinta manual', 'locking manual', 'manual', '鎖刃譜', '金塔鎖刃譜'],
      unit: '本',
      desc: '一本巴掌大的黃緞小冊，上官金虹親筆記下兵器譜上各家兵刃的出手路數，以及如何用雙環一一鎖住它們。研讀可精進招架之道。',
      type: 'book',
      book: { skill: 'parry', max: 100 },
      value: 16000,
      weight: 1,
    },
  },

  story: {
    title: '王圖一夢・紫禁之巔',
    giver: 'elder',
    topic: '論武|風雲|王圖一夢|紫禁之巔',
    min: 45,
    intro: '天機老人磕了磕旱煙袋，神色難得一肅：「月圓之夜將近，白雲城主葉孤城約戰劍神西門吹雪於紫禁之巔。可老夫夜觀星象，金錢幫上官金虹、蝙蝠島暗影皆在風雲城蠢動，這絕不只是一場單純的劍決！你替老夫走一趟探花詩台，先過荊無命、西門吹雪與上官金虹三關，揭破這場『王圖一夢』！」',
    steps: [
      {
        title: '試劍黃衣室',
        desc: '從天機閣往西回中心廣場，往北登上探花詩台，再往西進入金錢幫・黃衣室，擊敗左手劍「荊無命」。',
        goal: { type: 'kill', target: 'earth-champ', count: 1 },
        done: '荊無命鐵劍震落，死灰般的眼神頭一回閃過驚詫：「金錢幫真正的佈局，在上面黃金塔……」',
        reward: { exp: 8700, pot: 3300, gold: 2200 },
      },
      {
        title: '問劍萬梅莊',
        desc: '從探花詩台往東進入萬梅山莊・梅林劍台，與劍神「西門吹雪」切磋論劍，贏得他的認可。',
        goal: { type: 'kill', target: 'man-champ', count: 1 },
        done: '西門吹雪收劍入鞘，白梅飄落肩頭：「你的劍夠快，心夠靜。上官金虹正企圖染指紫禁之約，去黃金塔查明真相吧。」',
        reward: { exp: 10400, pot: 3900, gold: 2600 },
      },
      {
        title: '決戰黃金塔',
        desc: '從探花詩台沿九十九級石階往上（up）登上金錢幫・黃金塔，擊敗幫主「上官金虹」，取得「金錢密令」。',
        goal: { type: 'kill', target: 'heaven-champ', count: 1 },
        done: '龍鳳雙環落地鏗然作響，上官金虹懷中掉落一封蠟封「金錢密令」。務必把密令撿起來交給善於查案的陸小鳳！',
        reward: { exp: 12800, pot: 4800, gold: 3200 },
      },
      {
        title: '風雲閣破局',
        desc: '回到中心廣場往西進入風雲閣，將「金錢密令」交給四條眉毛「陸小鳳」（give 密令 to 陸小鳳）。',
        goal: { type: 'give', npc: 'duan', item: 'evil-talisman' },
        done: '陸小鳳拆信一看，雙眉緊蹙：「好一個葉孤城！他借紫禁決戰調虎離山，暗中派人偷運『紫禁腰牌』入宮，企圖謀奪皇位！腰牌正藏在東海白雲島碼頭，從城外西北的興雲莊穿過蝙蝠島暗室即可直達！」',
        reward: { exp: 9000, pot: 3400, gold: 2250 },
      },
      {
        title: '白雲奪腰牌',
        desc: '從中心廣場往西北進入興雲莊・梅園書閣，往上經蝙蝠島・暗室，再往上抵達白雲島・東海碼頭，擊敗白雲城衛士取得一枚「紫禁腰牌」。',
        goal: { type: 'collect', item: 'thunder-pearl', count: 1 },
        done: '一枚刻著金龍與白雲暗記的「紫禁腰牌」落入手中！葉孤城果然早已安排人手滲入皇城，快回去交給李尋歡商議破敵之策！',
        reward: { exp: 12200, pot: 4600, gold: 3050 },
      },
      {
        title: '飛刀託重任',
        desc: '帶著紫禁腰牌回到風雲閣，交給小李探花「李尋歡」（give 腰牌 to 李尋歡）。',
        goal: { type: 'give', npc: 'ling-suqiu', item: 'thunder-pearl' },
        done: '李尋歡神色凝重地收起腰牌，取出一枚凝結正氣的「小李飛刀護符」交給你：「葉孤城的『天外飛仙』舉世無雙，我與陸兄負責截斷宮中接應，紫禁之巔上那一劍，就託付給你了！」',
        reward: { exp: 9000, pot: 3400, gold: 2250, items: ['sword-tassel'] },
      },
      {
        title: '紫禁之巔',
        desc: '從黃金塔往上（或白雲島往西）到達紫禁皇城・太和殿階，再往上（up）登上紫禁之巔，與白雲城主「葉孤城」展開終極一戰！',
        goal: { type: 'kill', target: 'pass-lord', count: 1 },
        done: '滿月清輝下，天外飛仙的絕世劍光終於散去。葉孤城按劍而立，望著腳下萬家燈火與金鑾殿宇，輕嘆一聲：「劍無愧於心，唯王圖終成一夢……」隨即化作一抹白雲消散於夜風之中，墨子劍靜靜留於琉璃瓦上。',
        reward: { exp: 81000, pot: 30000, gold: 20250, title: '風雲魁首' },
      },
    ],
    finale: '月落晨升，紫禁皇城平安無事。風雲閣內，李尋歡與陸小鳳為你舉杯慶賀；萬梅山莊前，西門吹雪遙遙頷首致意；天機閣裡，天機老人提筆在兵器譜旁添下一行新評：「風雲再起，英才輩出。」',
    thanks: '天機老人抽著旱煙呵呵直笑：「好小子，連葉孤城的天外飛仙都接得住，風雲城日後就靠你們年輕人啦！」',
  },

  stories: [
    {
      id: 'w-fengyun-side-weapon',
      title: '萬梅問劍',
      giver: 'porter',
      topic: '兵器情報|神兵',
      min: 67,
      levels: '67–82',
      intro: '查猛把擦了一半的刀擱在櫃上，壓低嗓門：「走鏢二十年，好兵器見得多了，真能叫人背脊發涼的只有一柄——萬梅山莊西門吹雪腰上那口寒天吹血劍。他不輕易出劍，要逼他出劍，得先摸清他的脾氣。風雲閣的陸小鳳跟他有交情，你先去問問。」',
      steps: [
        {
          title: '探問劍神',
          desc: '從千金肆往西回南城門，往北到城西長街，往上到中心廣場，再往西進風雲閣，問「陸小鳳」萬梅山莊的事（ask 陸小鳳 about 萬梅山莊）。',
          goal: { type: 'ask', npc: 'w-fengyun/duan', topic: '萬梅山莊|寒天吹血|劍神' },
          done: '陸小鳳摸著兩撇鬍子笑道：「西門那口劍從不為錢出鞘，只為值得的對手。從中心廣場往北上探花詩台，再往東走進梅林，他就站在劍台上。記住，他看你一眼時你若慌了，那一劍就到了。」',
          reward: { exp: 5760, pot: 1800, gold: 1800 },
        },
        {
          title: '梅台試劍',
          desc: '從風雲閣往東回中心廣場，往北上探花詩台，再往東進萬梅山莊・梅林劍台，擊敗「西門吹雪」。他的劍意會壓得人一時出不了手，丹藥備足再去。',
          goal: { type: 'kill', target: 'w-fengyun/man-champ', count: 1 },
          done: '西門吹雪收劍入鞘，白梅落了一肩。他解下腰間長劍拋給你：「這口寒天吹血，是照我少年時那柄打的。真正的劍，早就不在手上了。拿去，替它多找幾個好對手。」',
          reward: { exp: 28800, pot: 7200, gold: 8640, items: ['w-fengyun/shadowless-sword'] },
        },
        {
          title: '鏢局覆命',
          desc: '帶著寒天吹血劍從梅林劍台往西回探花詩台，往南、往下、再往南回到南城門，往東進金獅鏢局・千金肆，向「查猛」覆命（ask 查猛 about 覆命）。',
          goal: { type: 'ask', npc: 'w-fengyun/porter', topic: '覆命|消息|回報' },
          done: '查猛接過劍看了一眼，便雙手奉還，嘖嘖稱奇：「劍鋒上一點血光都沒有，可見西門吹雪是心甘情願給的。這口劍跟了你，金獅鏢局往後走鏢，也敢報你的名號了。」',
          reward: { exp: 5760, pot: 1800, gold: 1800 },
        },
      ],
      finale: '萬梅山莊的梅花照舊開著，風雲城裡卻多了一則傳聞：有人從劍神手上接過了寒天吹血劍，而劍神那天竟然笑了。',
      thanks: '查猛豎起大拇指：「下回走鏢遇上硬點子，我可要請你來押陣！」',
    },
    {
      id: 'w-fengyun-side-armor',
      title: '黃衣室護臂',
      giver: 'ling-suqiu',
      topic: '防具情報|寶甲',
      min: 61,
      levels: '61–76',
      intro: '李尋歡放下刻刀，輕咳兩聲：「荊無命右臂上那副黑鐵護臂，你見過沒有？他用左手殺人，右手卻始終藏在護臂裡，誰也看不清。那副護臂擋得住刀劍，也擋得住旁人的眼睛。南城門邊的查猛吃過金錢幫的虧，你先去聽聽他怎麼說。」',
      steps: [
        {
          title: '鏢頭舊恨',
          desc: '從風雲閣往東回中心廣場，往下到城西長街，往南出南城門，再往東進金獅鏢局・千金肆，問「查猛」劫鏢的事（ask 查猛 about 劫鏢）。',
          goal: { type: 'ask', npc: 'w-fengyun/porter', topic: '劫鏢|黃衣室|荊無命' },
          done: '查猛臉色一沉：「去年一趟紅貨折在金錢幫手裡。那人只用左手，三招放倒我三個趟子手，右臂套著黑鐵護臂，從頭到尾沒動過。他守在探花詩台西邊的黃衣室，從中心廣場往北就到。」',
          reward: { exp: 5280, pot: 1650, gold: 1650 },
        },
        {
          title: '決鬥黃衣室',
          desc: '從千金肆往西回南城門，往北、往上到中心廣場，再往北上探花詩台、往西進金錢幫・黃衣室，擊敗「荊無命」。他左手劍勢一緩，就是右手要出劍了。',
          goal: { type: 'kill', target: 'w-fengyun/earth-champ', count: 1 },
          done: '荊無命倒在黃緞旗下，那隻從不動的右手終於鬆開。你解下他臂上的護臂，鐵面冰冷，內側卻磨得發亮——那是一個人日復一日按捺殺意磨出來的。',
          reward: { exp: 26400, pot: 6600, gold: 7920, items: ['w-fengyun/iron-bracers'] },
        },
        {
          title: '風雲閣覆命',
          desc: '帶著無命護臂從黃衣室往東回探花詩台，往南到中心廣場，再往西進風雲閣，向「李尋歡」覆命（ask 李尋歡 about 覆命）。',
          goal: { type: 'ask', npc: 'w-fengyun/ling-suqiu', topic: '覆命|消息|回報' },
          done: '李尋歡接過護臂掂了掂，又遞還給你：「戴上它，記得它原來的主人是怎麼輸的——不是輸在劍慢，是輸在心裡只剩下別人的命令。」說罷，他又低頭刻起了木像。',
          reward: { exp: 5280, pot: 1650, gold: 1650 },
        },
      ],
      finale: '黃衣室裡從此少了一道死灰色的目光。風雲閣的酒照舊溫著，李尋歡手裡那尊木像的眉眼，又清晰了幾分。',
      thanks: '李尋歡舉杯向你示意：「護臂擋得住刀，擋不住酒。來，陪我喝一杯。」',
    },
    {
      id: 'w-fengyun-side-book',
      title: '金塔秘譜',
      giver: 'duan',
      topic: '秘笈情報|武學秘笈',
      min: 75,
      levels: '75–90',
      intro: '陸小鳳湊過來，聲音壓得極低：「上官金虹袖子裡藏著一本黃緞小冊，叫《金塔鎖刃譜》。兵器譜上每件兵器怎麼出手、他的雙環該怎麼鎖，全記在裡頭。這冊子要是流出來，天下的招架功夫都得重寫。小李跟那對雙環照過面，你先問問他。」',
      steps: [
        {
          title: '探花論環',
          desc: '就在風雲閣裡，向同桌飲酒的「李尋歡」打聽上官金虹的雙環（ask 李尋歡 about 雙環）。',
          goal: { type: 'ask', npc: 'w-fengyun/ling-suqiu', topic: '雙環|鎖刃譜|黃金塔' },
          done: '李尋歡指尖的刻刀停了：「他的雙環不急著傷人，先鎖你的兵器，再鎖你的氣。從探花詩台沿九十九級石階往上就是黃金塔。他雙手一震，環便脫手飛旋，站得近的人都躲不開。」',
          reward: { exp: 6400, pot: 2000, gold: 2000 },
        },
        {
          title: '黃金塔奪譜',
          desc: '從風雲閣往東回中心廣場，往北上探花詩台，再沿石階往上（up）登上金錢幫・黃金塔，擊敗「上官金虹」。被雙環鎖住時別硬掙，撐過去再還手。',
          goal: { type: 'kill', target: 'w-fengyun/heaven-champ', count: 1 },
          done: '龍鳳雙環噹啷落地，上官金虹的黃袍袖口滑出一本黃緞小冊。翻開第一頁，密密麻麻寫滿各家兵器的名字，每個名字旁都畫著兩個圓圈，像兩隻張開的手。',
          reward: { exp: 32000, pot: 8000, gold: 9600, items: ['w-fengyun/side-locking-manual'] },
        },
        {
          title: '風雲閣交差',
          desc: '帶著金塔鎖刃譜從黃金塔往下回探花詩台，往南到中心廣場，再往西進風雲閣，向「陸小鳳」回報（ask 陸小鳳 about 回報）。',
          goal: { type: 'ask', npc: 'w-fengyun/duan', topic: '覆命|消息|回報' },
          done: '陸小鳳翻了兩頁，忽然大笑：「好傢伙，連我這兩根手指都被他記進去了！」他把冊子塞回你手裡：「這東西放我這兒，遲早被人偷走。你練熟了，比藏在誰的袖子裡都安全。」',
          reward: { exp: 6400, pot: 2000, gold: 2000 },
        },
      ],
      finale: '黃金塔頂的燈熄了一夜。第二天，風雲城的兵器舖都在傳：上官金虹那本記滿天下兵器的小冊，落到了一個新人手裡。',
      thanks: '陸小鳳摸著鬍子眨眨眼：「下回有麻煩，記得先來找我——有好酒，更要先來找我。」',
    },,
    {
      "id": "w-fengyun-zhengyi",
      "title": "風雲正道・無神之劫",
      "giver": "wu-ming",
      "topic": "正道|護道|無神絕宮|風雲",
      "min": 70,
      "levels": "70–90",
      "requires": [
        "w-fengyun"
      ],
      "intro": "無名在無名居裡煮了一壺清茶，茶煙裊裊，他卻少有地皺著眉：「無神絕宮兵臨城外，帝釋天在暗處撥弄風雲，連雄霸也開始動搖。我本想獨自走這一趟，可我這把劍，已經太久沒有為江湖出鞘了。」他抬眼看你：「替我去問問風雲堂——天下會，還記不記得什麼叫正道。」",
      "steps": [
        {
          "title": "中華問計",
          "desc": "到天下會・風雲堂，向聶風打聽雄霸近來的動向：無神絕宮來勢洶洶，天下會是戰是和一念之間。",
          "goal": {
            "type": "ask",
            "npc": "nie-feng",
            "topic": "雄霸|天下會|正道"
          },
          "done": "聶風收起風神腿，沉聲道：「師父近來總在天機閣與無神絕宮的使者密談。我勸過他，他只說大勢如此。無名前輩若要出手，天下會絕不能成為第二個無神絕宮。」",
          "reward": {
            "exp": 9000,
            "pot": 3000,
            "gold": 2400
          }
        },
        {
          "title": "試探雄霸",
          "desc": "到天下會・風雲堂，親自向雄霸打聽「結盟」之事：他究竟想與無神絕宮結盟，還是願與中華閣共守正道？",
          "goal": {
            "type": "ask",
            "npc": "xiongba",
            "topic": "結盟|無神絕宮|正道"
          },
          "done": "雄霸負手立於主位之前，目光如鷹：「結盟？強者為盟，弱者為盟下之鬼。無名若真想談，叫他親自來風雲堂。」他話鋒一轉：「不過……無神絕宮那位帝釋天，倒是比想像中更懂得做生意。」",
          "reward": {
            "exp": 11000,
            "pot": 3600,
            "gold": 3000
          }
        },
        {
          "title": "天門問罪",
          "desc": "往紫禁皇城北側的天門・天極殿，擊敗替帝釋天守路的破軍，逼他背後的棋手現身。",
          "goal": {
            "type": "kill",
            "target": "po-jun",
            "count": 1
          },
          "done": "破軍手中長劍落地，人卻笑了：「你以為殺了我就能見到帝釋天？他早已在絕無神身後佈好了局。」他的身影在星紋殿柱間淡去，只留下這句話在殿中迴盪。",
          "reward": {
            "exp": 32000,
            "pot": 8000,
            "gold": 9000
          }
        },
        {
          "title": "帝釋天的棋局",
          "desc": "在天門・天極殿，向帝釋天打聽「天門」與無神絕宮的關係，問清這盤棋究竟是誰在下。",
          "goal": {
            "type": "ask",
            "npc": "di-shitian",
            "topic": "天門|無神絕宮|聖心訣"
          },
          "done": "帝釋天端坐天極殿上，語氣平淡得像在說別人的事：「絕無神是我手中最鋒利的一把刀。雄霸？他不過是想借我的刀殺人。無名想當救世的英雄，卻忘了英雄也要有人替他鋪路。」他抬手一揮：「去吧，讓絕無神看看，中華閣的劍還剩下幾分鋒芒。」",
          "reward": {
            "exp": 14000,
            "pot": 4200,
            "gold": 3600
          }
        },
        {
          "title": "闖無神絕宮",
          "desc": "循著帝釋天留下的線索，經紫禁皇城東行，踏入無神絕宮・絕神殿。",
          "goal": {
            "type": "enter",
            "room": "wushen-palace"
          },
          "done": "絕神殿中鬼面森然，絕無神端坐高台之上，不滅金身的氣勁將整座大殿壓得沉重如鐵。他緩緩抬眼：「無名不敢來，倒叫個後輩送死？」",
          "reward": {
            "exp": 16000,
            "pot": 4800,
            "gold": 4000
          }
        },
        {
          "title": "決戰絕無神",
          "desc": "在無神絕宮・絕神殿，正面擊敗絕無神，斬斷帝釋天插向風雲城最鋒利的一把刀。",
          "goal": {
            "type": "kill",
            "target": "jue-wushen",
            "count": 1
          },
          "done": "絕無神的重甲轟然碎裂，他瞪大的眼睛裡還映著帝釋天的名字。殿外風雲翻湧，無名不知何時已立在門前，手中英雄劍未出鞘：「你做得到。」",
          "reward": {
            "exp": 90000,
            "pot": 26000,
            "gold": 28000,
            "title": "風雲正道",
            "items": [
              "wuming-robe"
            ]
          }
        }
      ],
      "finale": "無神絕宮的鬼面旗落了下來。雄霸在天下會・風雲堂前沉默良久，最終下令封閉天門；而帝釋天在暗處撫著星圖，笑意未減。無名將英雄劍收入鞘中，把無名劍袍披在你肩上：「從今以後，正道不只是一個名字。」",
      "thanks": "你已用劍證明，風雲城的正道不只是口號。帝釋天不會善罷甘休，天門之上，還有更深的一盤棋。"
    },
    {
      "id": "w-fengyun-tianmen",
      "title": "天門弈局・帝釋天",
      "giver": "nie-feng",
      "topic": "天門|帝釋天|聖心訣|弈局",
      "min": 85,
      "levels": "85–105",
      "requires": [
        "w-fengyun-zhengyi"
      ],
      "intro": "聶風在風雲堂外的石階上等你，風神腿的殺氣猶在，眉宇間卻帶著憂色：「無神絕宮倒了，可帝釋天還在。他操縱師父，操縱絕無神，為的從來不是稱霸風雲城，而是天門之上那盤更大的棋。我一個人的腿，追不上他的影子。」他把一張摺得極小的星圖交給你：「替我問問步驚雲，也問問我師父——他欠天下一個交代。」",
      "steps": [
        {
          "title": "步驚雲的證詞",
          "desc": "在天下會・風雲堂，向步驚雲打聽帝釋天與天門的關係，確認幕後黑手究竟是誰。",
          "goal": {
            "type": "ask",
            "npc": "bu-jingyun",
            "topic": "帝釋天|天門|雄霸"
          },
          "done": "步驚雲負手立於堂前，聲音冷得像麒麟臂上的寒鐵：「帝釋天找過師父，說只要天下會替他守住天門，整個風雲城都可以姓雄。師父沒有答應，卻也沒有拒絕。那一夜，我看見天極殿的星圖亮了一整晚。」",
          "reward": {
            "exp": 12000,
            "pot": 3800,
            "gold": 2800
          }
        },
        {
          "title": "雄霸的抉擇",
          "desc": "在天下會・風雲堂，向雄霸打聽「帝釋天」與「聖心訣」，要他自己說出這場交易的真相。",
          "goal": {
            "type": "ask",
            "npc": "xiongba",
            "topic": "帝釋天|天門|聖心訣"
          },
          "done": "雄霸沉默了很久，掌中三分歸元氣明滅不定：「帝釋天說要助我統一風雲城，條件是替他守住天門。我以為可以借他的勢，卻險些把半生基業都賠進去。」他抬起頭，眼中竟有一絲昔日的霸氣：「去吧，替我把天門那盤棋掀了。這是我欠風雲城的。」",
          "reward": {
            "exp": 14000,
            "pot": 4200,
            "gold": 3200
          }
        },
        {
          "title": "絕心攔路",
          "desc": "前往無神絕宮・絕神殿一帶，擊敗替帝釋天守在外圍的絕心，替風雲堂清理門戶。",
          "goal": {
            "type": "kill",
            "target": "jue-xin",
            "count": 1
          },
          "done": "絕心的劍斷成兩截，他卻笑了：「父親敗了，我也敗了……可帝釋天大人不會敗。他在天極殿等你，等你去替他掀開下一層棋盤。」",
          "reward": {
            "exp": 36000,
            "pot": 9000,
            "gold": 10800,
            "items": [
              "juexin-sword"
            ]
          }
        },
        {
          "title": "登天極殿",
          "desc": "穿過紫禁皇城，踏上通往天門・天極殿的石階——這是最後一層棋盤。",
          "goal": {
            "type": "enter",
            "room": "tianmen"
          },
          "done": "天極殿內星圖流轉，帝釋天坐在最高處，手中拈著一枚棋子。他看著你，像看著一枚早已算好的落子：「無名教得不錯。可惜他沒告訴你——這盤棋，從來就沒有贏家。」",
          "reward": {
            "exp": 16000,
            "pot": 4800,
            "gold": 4000
          }
        },
        {
          "title": "天門決戰",
          "desc": "在天門・天極殿，擊敗帝釋天，讓風雲城真正走出他的棋局。",
          "goal": {
            "type": "kill",
            "target": "di-shitian",
            "count": 1
          },
          "done": "帝釋天的聖心訣在劍光中寸寸崩解，他臉上的笑意卻始終未改：「好棋……可惜，你以為掀了這張棋盤，就沒有下一張了麼？」星圖在他身後碎裂成滿天流光，天極殿的鐘聲響了九下。",
          "reward": {
            "exp": 160000,
            "pot": 44000,
            "gold": 52000,
            "title": "天門破邪",
            "items": [
              "dishi-robe",
              "common/comet-crystal"
            ]
          }
        }
      ],
      "finale": "天門的鐘聲散入風雲城的夜色。雄霸親自封了天極殿，將星圖沉入紫禁皇城的地底；聶風與步驚雲並肩立於城頭，看著東方泛白的天色。帝釋天留下的最後一句話隨風散去，但風雲城的江湖仍在前行——而你的名字，已經與這一夜的鐘聲一同刻進了風雲城的傳說。",
      "thanks": "天門已封，星圖已沉，多虧你替風雲城掀了這盤棋。往後江湖若再有風浪，記得回風雲堂喝一杯。"
    }
  ],
};

applyRouteFixes('w-fengyun', zoneData);
export default zoneData;

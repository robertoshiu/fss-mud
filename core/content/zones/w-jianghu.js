import { applyRouteFixes } from '../route-fixes.js';
import { applyJinyongExtras } from '../jinyong-extra.js';

const zoneData = {
  id: 'w-jianghu',
  name: '異界・再戰江湖',
  reset: 900,
  world: { key: 'jianghu', name: '再戰江湖', levels: '30–90', homage: '再戰江湖' },

  rooms: {
    entry: {
      name: '臨安・城隍廟亭',
      desc: '古道旁立著一座青石小亭，緊鄰「再戰江湖」俠客最熟悉的臨安城隍廟，簷角銅鈴隨風清響。亭心浮著一圈星光漩渦，往北跨過城門便是繁華的臨安城與春風樓。想回星團，在此輸入 portal home 即可。',
      exits: { north: 'town-gate' },
      flags: ['portal', 'safe'],
      details: {
        '城隍廟|亭': '江湖上流傳，凡在江湖折戟見了黑白無常，皆可循著香火回到臨安城隍廟重頭再來。',
        '漩渦|星門': '星光漩渦緩緩旋轉，通往王都萬界星門。',
      },
    },

    'town-gate': {
      name: '臨安城門',
      desc: '高大的「臨安」城樓矗立在江南煙雨中，城門洞裡擠滿佩刀負劍的武林人士，有少林、武當、桃花島，也有晚月莊與威武營的豪傑。城牆上貼著一張墨跡未乾的告示，引得眾人議論紛紛。南邊是城隍廟亭，北面進臨安大街。往東有一條通往江畔蘆蕩的小路，越往深處對手越強，是練功的去處。',
      exits: { south: 'entry', north: 'street', east: 'train-28' },
      flags: ['outdoor', 'city'],
      spawns: [{ npc: 'gate-guard', max: 1 }],
      details: {
        '告示': '告示上寫道：「日月神教東方教主重出江湖，黑木崖號令天下！」旁有人以劍氣刻下一行：「各派速至臨安武林廣場共議！」',
      },
    },

    street: {
      name: '臨安大街',
      desc: '青石板鋪成的臨安大街熱鬧非凡，兩旁林立著龍井泉、慈心藥鋪、錢莊與臨安驛站，空氣裡混著茶香與鐵腥味。西邊就是俠客落腳必去的「春風樓」，東邊是龍門鏢局兼營的「臨安打鐵鋪」，北面是武林大會廣場，南邊回城門。',
      exits: { south: 'town-gate', west: 'inn', east: 'smithy', north: 'plaza', southeast: 'xiangyang-alley' },
      flags: ['outdoor', 'city'],
      spawns: [{ npc: 'pastry-vendor', max: 1 }],
      details: {
        '臨安驛站|慈心藥鋪': '驛站前幾個初入江湖的少年正急著跑腿送信賺盤纏，藥鋪裡則擠滿了買金創藥的武人。',
      },
    },

    inn: {
      name: '春風樓',
      desc: '臨安城最具盛名的酒樓「春風樓」，大堂十餘張方桌座無虛席，燒刀子與滷牛肉香氣四溢。靠窗角落裡，一個衣衫落拓、腰懸朱紅酒葫蘆的青衫青年獨自痛飲，腳邊已倒了好幾個空罈，眼神卻清亮如出鞘利劍。東邊出門回臨安大街。',
      exits: { east: 'street', north: 'meizhuang-gate' },
      flags: ['inn', 'city'],
      spawns: [{ npc: 'linghu', max: 1 }, { npc: 'waiter', max: 1 }],
      details: {
        '酒罈|窗': '那青年每飲一口酒，便望向北方黑木崖方向，偶爾以筷作劍隨手點出無招妙著。',
      },
    },

    smithy: {
      name: '臨安打鐵鋪・龍門鏢局',
      desc: '鋪內爐火熊熊，牆上整齊懸著刀、劍、鞭、槍、斧、鎚、弓諸般兵器與軟甲。臨安龍門鏢局總鑣頭「伏魔神掌 薛慶年」坐鎮櫃檯後檢視一批剛出爐的雁翎刀與青鋼劍，神情沉穩。西邊回臨安大街。',
      exits: { west: 'street' },
      flags: ['city'],
      spawns: [{ npc: 'smith', max: 1 }],
      details: {
        '兵器|龍門鏢局': '牆上刀劍鞭槍樣樣俱全，每一口都經過龍門鏢局精細試刃。',
      },
    },

    plaza: {
      name: '臨安武林廣場',
      desc: '廣場正中搭著一座三丈擂台，台邊插滿少林、武當、華山、桃花島、晚月莊、威武營、丐幫等十餘門派大旗，卻有幾面被人扯落在地。擂台旁白玉石碑前，晚月莊開山祖師「迴音仙子 藍止萍」正輕撫長鞭記錄各派動態。南邊回大街，北面出臨安赴長江北渡口。廣場西邊是往衡山城的大路。',
      exits: { south: 'street', north: 'crossroads', west: 'hengshan-town', east: 'royal-vault-entry' },
      flags: ['outdoor', 'city'],
      spawns: [{ npc: 'historian', max: 1 }],
      details: {
        '旗幟|門派': '各派旗幟迎風招展，唯獨幾面被自家叛徒撕破——照江湖規矩，叛師者武功必廢去一半！',
      },
    },

    crossroads: {
      name: '長江北渡口',
      desc: '出臨安北行來到江水浩蕩的長江北渡口，古道由此分岔：西邊通往險峻華山，西北官道赴嵩山少林寺，東北竹徑深處隱著晚月莊綠竹精舍，東邊則是陰沉肅殺的黑松林與黑木崖。地上散落著被撕碎的門派腰牌。南邊回臨安武林廣場。往北一條石階路通上泰山。',
      exits: { south: 'plaza', west: 'huashan-foot', northwest: 'shaolin-gate', east: 'blackwood-foot', northeast: 'bamboo', north: 'taishan-path', southeast: 'wubagang-foot' },
      flags: ['water', 'outdoor'],
      spawns: [{ npc: 'renegade', max: 2 }, { npc: 'cult-disciple', max: 1 }],
      details: {
        '腰牌|渡口': '碎裂的腰牌上寫著各派字號，顯然不少弟子禁不住誘惑叛師投敵。',
      },
    },

    bamboo: {
      name: '晚月莊・綠竹精舍',
      desc: '碎石小徑穿過晚月莊外圍幽深竹林，竹葉沙沙隔絕塵囂。精舍簷下垂著細密竹簾，簾後傳來清冷悠遠的琴音——日月神教聖姑「任盈盈」正端坐撫琴，與此地靜候有緣之人。西南回長江北渡口。',
      exits: { southwest: 'crossroads' },
      flags: ['outdoor'],
      spawns: [{ npc: 'renying', max: 1 }],
      details: {
        '竹簾|琴音': '琴音清越如山泉，正是《笑傲江湖》遺韻。',
      },
    },

    'huashan-foot': {
      name: '華山思過崖下',
      desc: '華山山門立於蒼松絕壁之間，石壁上「華山派」三字被一道陰冷劍氣劃破。山門前幾名撕去門派徽記的叛派弟子鬼祟徘徊。東邊回北渡口，往上是蒼龍嶺，往西小徑通往華山隱秘之地「思過崖」。北邊石階上去是華山派的正氣堂。',
      exits: { east: 'crossroads', up: 'huashan-ridge', west: 'siguo-cliff', north: 'zhengqi-hall' },
      flags: ['outdoor'],
      spawns: [{ npc: 'renegade', max: 2 }],
      details: {
        '石壁|思過崖': '西側峭壁間隱約可見一座幽靜石洞，傳說華山劍宗前輩長居於此。',
      },
    },

    'siguo-cliff': {
      name: '華山・思過崖',
      desc: '雲霧繚繞的孤峰石洞外，青苔滿地，石壁上刻滿五嶽劍派與魔教十長老昔日破招圖譜。一名白鬚飄飄、神態瀟灑的青袍老者負手立於崖畔——正是隱居此地數十載的華山劍宗前輩「風清揚」。東邊下回思過崖下。',
      exits: { east: 'huashan-foot' },
      flags: ['outdoor', 'safe'],
      spawns: [{ npc: 'feng-qingyang', max: 1 }],
      details: {
        '石壁|圖譜': '崖洞石壁上留著凌厲無比的破劍式刻痕，彷彿在訴說「無招勝有招」的至高劍理。',
      },
    },

    'huashan-ridge': {
      name: '華山・蒼龍嶺',
      desc: '刀背般的山脊橫跨兩峰，兩側深淵雲湧。嶺上巨石旁，一名面容儒雅、留著長鬚的青袍中年劍客負手而立，腰佩長劍，看似君子端方，眼底卻藏著陰鷙冷光——正是暗中勾結神教、偷練辟邪劍法的華山掌門「君子劍 岳不群」。往下回到華山山門。',
      exits: { down: 'huashan-foot' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'huashan-traitor', max: 1 }],
      details: {
        '巨石|絕壁': '巨石上留著幾道又快又詭異的細劍痕，全然不似堂堂正正的華山紫霞劍氣。',
      },
    },

    'shaolin-gate': {
      name: '嵩山少林山門',
      desc: '嵩山蒼松掩映著千年古剎「少林寺」山門，石階前橫著幾截斷裂禪杖。數名破戒投敵的少林叛僧在山門外叫囂喧嘩。東南邊回長江北渡口，北面進入少林方丈院，東邊山道通往泰山十八盤；山門西側另有一條石徑，通往嵩山派的峻極禪院。',
      exits: { southeast: 'crossroads', north: 'shaolin-hall', east: 'taishan-path', west: 'songshan-temple' },
      flags: ['outdoor'],
      spawns: [{ npc: 'renegade-monk', max: 2 }],
      details: {
        '匾額|斷杖': '「少林寺」三個金字厚重威嚴，豈容宵小輕侮。',
      },
    },

    'shaolin-hall': {
      name: '少林方丈院',
      desc: '院中古柏參天，青石掃得一塵不染。方丈「方證大師」手持烏木念珠肅立古柏下，身旁則是再戰江湖少林二十一代拳法總教練「澄法和尚」，正與諸位武僧嚴陣以待。南邊回山門。',
      exits: { south: 'shaolin-gate' },
      flags: ['outdoor'],
      spawns: [{ npc: 'fangzheng', max: 1 }, { npc: 'chengfa', max: 1 }],
      details: {
        '古柏': '樹幹上留著數十年千手如來掌與易筋經修為留下的淺淺印痕。',
      },
    },

    'blackwood-foot': {
      name: '黑木崖下',
      desc: '黑松林盡頭，漆黑孤崖拔地而起，直插陰雲。崖下亂石灘插滿日月神教黑旗，神教哨卒嚴密巡防。巨石陰影後，光明左使「向問天」正壓低身影朝你招手。西邊回北渡口，往上攀登風雷關。',
      exits: { west: 'crossroads', up: 'cliff-gate' },
      flags: ['outdoor'],
      spawns: [{ npc: 'xiang', max: 1 }, { npc: 'cult-disciple', max: 2 }, { npc: 'cliff-guard', max: 1 }],
      details: {
        '黑旗|鐵索棧道': '之字形鐵索棧道懸掛絕壁，直通黑木崖總壇。',
      },
    },

    'cliff-gate': {
      name: '黑木崖・風雷關',
      desc: '鑿在崖腰的險峻石關，兩扇包鐵大門鑄著日月雙輪。鎮守關卡的正是再戰江湖中惡名昭彰的黑風寨二頭目「殺人不見血 李艷紅」，如今投靠黑木崖，手握「血紅刀」冷冷擋在關前。往下回崖底，往上是日月堂。',
      exits: { down: 'blackwood-foot', up: 'cliff-hall' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'cliff-guard', max: 2 }, { npc: 'tiger-elder', max: 1 }],
      details: {
        '鐵門|日月雙輪': '關門鐵鏽斑斑，刀氣與腥風迎面撲來。',
      },
    },

    'cliff-hall': {
      name: '黑木崖・日月堂',
      desc: '總壇大殿高闊陰森，黑漆巨柱盤著金色日月紋。虎皮交椅上坐著手按虎頭金刀的日月神教總管「楊蓮亭」，正仗著東方教主寵信對階下教眾頤指氣使。殿後窄梯通往崖頂繡閣。往下回風雷關。',
      exits: { down: 'cliff-gate', up: 'cliff-top' },
      flags: [],
      spawns: [{ npc: 'sun-envoy', max: 2 }, { npc: 'yang-lianting', max: 1 }],
      details: {
        '虎皮交椅|窄梯': '通往崖頂的窄梯上飄落著幾片新鮮紅牡丹花瓣。',
      },
    },

    'cliff-top': {
      name: '黑木崖・崖頂繡閣',
      desc: '崖頂竟是一座花木扶疏的幽靜小園，胭脂色窗紗之後擺著繡架，架上半幅紅牡丹針腳細密得看不見線頭。一位身披緋紅錦袍、指尖拈著細若牛毛繡花針的絕世人物端坐其前——日月神教教主「東方不敗」。往下回日月堂。',
      exits: { down: 'cliff-hall' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'dongfang', max: 1 }],
      details: {
        '繡架|牡丹': '每片花瓣都由千針走成，藏著足以冠絕天下的《葵花寶典》極速殺機。',
      },
    },

    // ---------- 五嶽劍派：嵩山、泰山、恆山、衡山、華山正氣堂 ----------
    'songshan-temple': {
      name: '嵩山・峻極禪院',
      desc: '峻極峰下的古禪院早已換了主人，佛殿改成練武廳，香爐旁斜插著一排待磨的長劍。院中青石被踩得發亮，十幾名嵩山弟子對著木樁齊聲出劍，劍風整齊得像同一隻手在揮。迴廊下站著一名瘦長的灰袍漢子，雙手籠在袖裡，冷眼打量每個進門的人。東邊回少林山門，北面石階通往封禪台。',
      exits: { east: 'shaolin-gate', north: 'fengshan-terrace' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'songshan-disciple', max: 2 }, { npc: 'lu-bai', max: 1 }],
      details: { '木樁|練武廳': '木樁上的劍痕密密麻麻，深淺幾乎一致。嵩山派練劍講究整齊劃一，不許弟子各出己意。' },
    },

    'fengshan-terrace': {
      name: '嵩山・封禪台',
      desc: '峻極峰頂鑿平了一大片山岩，砌成三層方正的石台，據說古時帝王曾在此祭告天地。台邊新豎起五根旗桿，泰山、華山、衡山、恆山的旗號在風裡翻卷，嵩山那面卻足足大了一倍，壓得其餘四面黯然失色。台心擺著一張鋪了錦墊的寬大座椅，椅旁堆著尚未送出的請柬。南邊石階下回峻極禪院。',
      exits: { south: 'songshan-temple' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'zuo-lengchan', max: 1 }],
      details: { '請柬|旗桿': '請柬上蓋著五嶽盟主的朱紅大印，措辭客客氣氣，末尾卻多添了一行小字：逾期不到者，視同背盟。' },
    },

    'taishan-path': {
      name: '泰山・十八盤',
      desc: '石階像一條灰白長帶從山腰折進雲裡，每轉一彎就陡上幾分，挑山的腳夫走幾步便得歇口氣。今天階上不見香客，只有幾名嵩山弟子守在轉角，逐一盤問上山的人。一名身材魁梧的老者大剌剌坐在石欄上，雙掌擱在膝頭，像一座搬不動的鐵塔。往上登玉皇頂，北邊山路通往恆山，西邊山道通往嵩山少林山門，南邊下山回長江北渡口。',
      exits: { south: 'crossroads', up: 'taishan-summit', north: 'hengshan-north', west: 'shaolin-gate' },
      flags: ['outdoor'],
      spawns: [{ npc: 'songshan-disciple', max: 2 }, { npc: 'ding-mian', max: 1 }],
      details: { '石階|十八盤': '石階一級比一級高，邊上的鐵鍊被無數隻手握得烏亮。往下望去，來時的路已縮成一條細線。' },
    },

    'taishan-summit': {
      name: '泰山・玉皇頂',
      desc: '泰山絕頂立著一座小小的玉皇廟，廟前一方無字石碑被歷代登山客摸得溫潤發亮。雲海在腳下緩緩翻湧，東方天際透出一線金紅。幾名泰山派弟子分立廟門兩側，人人手按劍柄、神色凝重。廟前空地上，一位長鬚道人背對雲海而立，道袍被山風吹得獵獵作響。往下回十八盤。',
      exits: { down: 'taishan-path' },
      flags: ['outdoor', 'safe'],
      spawns: [{ npc: 'tianmen', max: 1 }],
      details: { '石碑|無字碑': '石碑上一個字也沒有，有人說是古人特意留給後人自己去填。泰山弟子每回下山前，都會伸手摸它一下。' },
    },

    'hengshan-north': {
      name: '恆山・見性峰',
      desc: '見性峰上松柏蒼翠，幾座素樸的庵堂依山勢錯落，簷下掛著銅磬，風一吹便叮噹輕響。本該是早課時分，院裡的小尼姑卻三三兩兩聚在一處低聲說話，不時回頭望向北邊山谷。庵堂前，一位清瘦的老師太手撥念珠，眉間鎖著一層淡淡的憂色。南邊山路回泰山十八盤，北面山谷裡便是懸空寺。',
      exits: { south: 'taishan-path', north: 'xuankong-temple' },
      flags: ['outdoor', 'safe'],
      spawns: [{ npc: 'dingxian', max: 1 }, { npc: 'yilin', max: 1 }],
      details: { '庵堂|銅磬': '庵堂門楣上沒有匾額，只刻著一朵小小的蓮花。銅磬擦得發亮，看得出天天有人照料。' },
    },

    'xuankong-temple': {
      name: '恆山・懸空寺',
      desc: '整座寺院靠幾根木樑插進峭壁撐起，殿閣層層懸在半空，腳下棧道窄得只容一人側身而過，往下看便是雲霧繚繞的深谷。這裡本是恆山弟子參禪的清靜地，如今殿門被人用劍鞘撬開，蒲團踢得東倒西歪，樑柱後頭不時有劍光一閃。南邊棧道回見性峰。',
      exits: { south: 'hengshan-north' },
      flags: ['nomh'],
      spawns: [{ npc: 'songshan-disciple', max: 3 }],
      details: { '木樑|棧道': '木樑細得叫人心驚，踩上去還會微微晃動。據說這座寺已經懸在崖上一千多年，從沒掉下去過一片瓦。' },
    },

    'hengshan-town': {
      name: '衡山城・大街',
      desc: '衡山腳下的小城這幾日格外熱鬧，客店茶肆住滿了遠道而來的武林人士，掛著紅綢的賀禮挑子一擔接一擔往北邊抬。街口卻站著幾個佩劍漢子，不喝茶也不說話，只盯著往來賓客；為首一個高大漢子「費彬」抱臂靠在劉府門前的石獅旁。東邊通回臨安武林廣場，北面是劉府，西邊是回雁樓。',
      exits: { east: 'plaza', north: 'liu-mansion', west: 'huiyan-tower' },
      flags: ['outdoor', 'city'],
      spawns: [{ npc: 'songshan-disciple', max: 1 }, { npc: 'fei-bin', max: 1 }],
      details: { '賀禮|挑子|石獅': '挑子上蓋著紅綢，露出壽桃、綢緞與幾罈好酒。可每一擔抬到劉府門口，總會被那幾個佩劍漢子攔下來翻看盤問，挑夫們敢怒不敢言，只好在石獅旁排成一長串乾等。' },
    },

    'liu-mansion': {
      name: '衡山城・劉府',
      desc: '劉府大廳張燈結綵，數十張八仙桌排得整整齊齊，來的賓客卻稀稀落落，說話都壓低了嗓子。廳心一張紫檀小几上擱著一隻金盆，盆裡清水映著燭光，平靜無波。主人「劉正風」一身簇新長袍在廳中招呼，屏風後的偏座上，一位白髮老者「曲洋」正閉目撫著膝上的琴。南邊出門回大街。',
      exits: { south: 'hengshan-town' },
      flags: ['safe'],
      spawns: [{ npc: 'liu-zhengfeng', max: 1 }, { npc: 'qu-yang', max: 1 }],
      details: { '金盆|清水|紫檀小几': '金盆打得素淨，盆沿只刻了一圈細細的水紋。照江湖慣例，當著天下同道把雙手浸進盆裡，從此便不再過問武林恩怨；可這盆水已經擺了三天，至今還沒有人碰過。' },
    },

    'huiyan-tower': {
      name: '衡山城・回雁樓',
      desc: '回雁樓是衡山城最高的酒樓，三層木樓臨街而立，樓上窗口望得見遠方群峰的青影。這幾天樓裡擠滿來喝喜酒的江湖人，划拳聲、碗筷聲吵成一片。唯獨樓梯旁的角落坐著一個身形瘦削、面色灰黃的老者「莫大先生」，面前一壺冷茶，懷裡抱著一把舊胡琴，誰也不理。東邊下樓回大街。',
      exits: { east: 'hengshan-town' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'mo-da', max: 1 }],
      details: { '胡琴|冷茶|角落': '胡琴的琴筒磨得發亮，琴桿卻比尋常胡琴粗了一圈，指節敲上去聲音發悶，不像是實心木頭。老者察覺你在打量，眼皮也不抬，只把胡琴往懷裡攏了攏。' },
    },

    'zhengqi-hall': {
      name: '華山・正氣堂',
      desc: '華山派的正堂，梁上懸著黑底金字的「正氣」匾額，堂中供著歷代祖師牌位，三炷清香筆直上升。兩廊兵器架擦得一塵不染，石磚被一代代弟子的腳步磨出淺淺凹痕。掌門夫人「寧中則」端坐主位，神色鎮定，眉間卻壓著一層憂慮；身旁少女「岳靈珊」正拿著長劍比劃新招。南邊出堂回華山山門。',
      exits: { south: 'huashan-foot' },
      flags: ['safe'],
      spawns: [{ npc: 'ning-zhongze', max: 1 }, { npc: 'yue-lingshan', max: 1 }],
      details: { '牌位|供桌|劍痕': '供桌一角刻著一道很深的劍痕，據說是早年華山氣宗、劍宗兩派相爭時留下的。寧中則從不許人把它磨平，說要讓後來的弟子記住，同門刀劍相向是什麼代價。' },
    },

    // ---------- 練功路線（Lv28–88） ----------
    'train-28': {
      details: {
              "蘆葦|破網": "蘆葦叢間的破網掛滿魚鱗，網腳泡得發黑。泥灘上的魚骨大多被鳥啄得乾乾淨淨，只餘細刺。",
            },
      name: '江畔蘆蕩',
      desc: '江水在這裡拐了個彎，岸邊蘆葦長得比人還高，白花花的蘆絮隨風飄散，沾了一身。泥灘上散落著漁人丟棄的破網與魚骨，幾隻水鳥被腳步聲驚起，撲棱棱飛進蘆葦深處。往西回到臨安城門；往東再深入是荒廢茶坡，那裡的對手更強。',
      exits: { west: 'town-gate', east: 'train-33' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-reed-otter', max: 1 }],
    },

    'train-33': {
      details: {
              "茶壟|焙茶土屋": "茶壟的枝葉間蛛網密布，蛛絲上沾著枯葉。土屋裡的竹匾裂了縫，匾底還黏著幾片發黑的舊茶葉。",
            },
      name: '荒廢茶坡',
      desc: '一層層茶壟沿著山坡鋪開，茶樹早已無人修剪，長得又高又亂，枝葉間結滿蛛網。坡頂一間焙茶的土屋塌了半邊，灶口積著冷灰，只剩幾只裂開的竹匾在風裡輕輕晃蕩。往西回到江畔蘆蕩；往東再深入是破落驛道，那裡的對手更強。',
      exits: { west: 'train-28', east: 'train-38' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-tea-wildcat', max: 1 }],
    },

    'train-38': {
      details: {
              "驛亭|懸賞榜": "焦黑的驛亭柱上，那張懸賞榜的字跡被雨水泡得模糊，只隱約看得出「緝拿」二字與一枚官印。",
            },
      name: '破落驛道',
      desc: '一條青石鋪成的舊驛道蜿蜒入山，石板被雜草頂得東倒西歪。路旁驛亭的瓦頂早已掀光，只剩四根焦黑的柱子，柱上釘著一張泛黃的懸賞榜，字跡被雨水泡得模糊不清。往西回到荒廢茶坡；往東再深入是幽篁深處，那裡的對手更強。',
      exits: { west: 'train-33', east: 'train-43' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-road-cutpurse', max: 1 }],
    },

    'train-43': {
      details: {
              "竹林|落葉": "竹竿上的節紋密得像年輪，落葉厚厚一層，底下露出幾截被砍斷的竹根。風過時滿林沙沙，像有人隔著竹簾低聲說話。",
            },
      name: '幽篁深處',
      desc: '竹林在這裡密得不透風，竹竿粗如碗口，一根挨著一根直插天際，陽光只剩點點碎金灑在厚厚的落葉上。四下靜得出奇，偶爾一陣風過，滿林竹葉齊聲沙沙作響，像有人在低語。往西回到破落驛道；往東再深入是廢棄兵寨，那裡的對手更強。',
      exits: { west: 'train-38', east: 'train-48' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-bamboo-viper', max: 1 }],
    },

    'train-48': {
      details: {
              "寨門|營房": "歪倒的寨門上留著刀砍的缺口，營房角落的破鍋裡還有乾硬的飯粒。旗桿根部缠著一段褪色的紅布。",
            },
      name: '廢棄兵寨',
      desc: '半山腰上圍著一圈腐朽的木柵，寨門歪倒在泥裡，門楣上的旗號早被撕去，只剩幾個釘孔。營房裡散落著破鍋、斷矛與發霉的草蓆，牆角一堆灰燼尚有餘溫，看來最近還有人落腳。往西回到幽篁深處；往東再深入是紅楓古道，那裡的對手更強。',
      exits: { west: 'train-43', east: 'train-53' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-deserter', max: 1 }],
    },

    'train-53': {
      details: {
              "楓葉|里程石碑": "楓葉鋪地，底下藏著尖石；踩得深了會聽見葉層下傳來細碎的滾石聲。斜倒的里程碑底座刻著「臨安」二字，已被泥掩去半邊。",
            },
      name: '紅楓古道',
      desc: '古道兩旁的楓樹紅得像要燒起來，落葉鋪了厚厚一層，踩下去軟綿綿的，底下卻藏著尖銳的碎石。一塊里程石碑斜倒在路旁，刻字已經磨平，碑腳的泥地上印著一串碗口大的爪印。往西回到廢棄兵寨；往東再深入是斷橋溪谷，那裡的對手更強。',
      exits: { west: 'train-48', east: 'train-58' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-maple-wolf', max: 1 }],
    },

    'train-58': {
      details: {
              "斷橋|青苔": "斷橋的殘段上青苔厚滑，橋墩旁的水流打著旋。幾塊像人影的石頭其實是裹滿青苔的舊橋墩，上頭還留著繫繩的凹痕。",
            },
      name: '斷橋溪谷',
      desc: '一座石拱橋從中間斷成兩截，殘段孤零零地伸向對岸，底下溪水湍急，打著白沫衝過滿河亂石。溪邊大石都裹著厚厚的青苔，有幾塊形狀古怪，乍看像是蹲著的人影，教人心裡發毛。往西回到紅楓古道；往東再深入是松濤陡坡，那裡的對手更強。',
      exits: { west: 'train-53', east: 'train-63' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-moss-stone-sprite', max: 1 }],
    },

    'train-63': {
      details: {
              "抓痕|松脂": "被抓爛的樹皮間滲出琥珀色的松脂，順著樹幹凝成一條條硬淚。腥臊味在松濤裡時濃時淡，像是有什麼東西剛離開不久。",
            },
      name: '松濤陡坡',
      desc: '山勢陡然拔高，滿坡古松斜斜地扎在岩縫裡，山風一過，松濤聲像潮水般一波波湧來。幾棵老松的樹皮被抓得稀爛，露出底下淌著松脂的白木，空氣中瀰漫著一股濃烈的腥臊味。往西回到斷橋溪谷；往東再深入是荒山野廟，那裡的對手更強。',
      exits: { west: 'train-58', east: 'train-68' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-black-bear', max: 1 }],
    },

    'train-68': {
      details: {
              "神像|黑燭": "神像沒有頭，頸部斷口卻很平整，像是被利器一下削去。供桌上的黑燭蠟淚層層堆積，雞血竟還沒完全乾透。",
            },
      name: '荒山野廟',
      desc: '半截坍塌的山神廟蹲在崖邊，神像的頭顱滾落在供桌底下，臉上的彩漆剝得斑駁。供桌上卻擺著新鮮的雞血與一圈黑燭，牆上用硃砂畫滿看不懂的符紋，燭火在穿堂風裡忽明忽暗。往西回到松濤陡坡；往東再深入是亂石虎嶺，那裡的對手更強。',
      exits: { west: 'train-63', east: 'train-73' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-shrine-witch', max: 1 }],
    },

    'train-73': {
      details: {
              "獸骨|低吼": "亂石縫裡的獸骨有些已經發白，有些還帶著血絲。低吼聲從石陣深處傳來，繞了幾個彎，讓人分不清遠近。",
            },
      name: '亂石虎嶺',
      desc: '嶺上寸草不生，巨大的亂石東倒西歪地堆疊著，石縫間積著發白的獸骨，有的還連著一截撕爛的皮毛。風在石陣裡打著旋，發出低低的嗚咽，偶爾夾著一聲悶雷般的低吼，震得碎石滾落。往西回到荒山野廟；往東再深入是寒潭古洞，那裡的對手更強。',
      exits: { west: 'train-68', east: 'train-78' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-ridge-tiger', max: 1 }],
    },

    'train-78': {
      details: {
              "深潭|薄霜": "潭面墨黑，偶爾一圈漣漪盪開，又很快平復。石壁薄霜在掌心化得極快，潭底升起的那股腥冷氣味卻久久不散。",
            },
      name: '寒潭古洞',
      desc: '山腹裂開一道幽深的洞口，洞內寒氣逼人，石壁上結著一層薄霜。洞底是一汪黑沉沉的深潭，水面平得像一塊墨玉，偶爾泛起一圈漣漪，便有一股腥冷的氣味從潭底悠悠升起。往西回到亂石虎嶺；往東再深入是懸崖斷棧，那裡的對手更強。',
      exits: { west: 'train-73', east: 'train-83' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-pool-python', max: 1 }],
    },

    'train-83': {
      details: {
              "木樁|崖風": "插在岩孔裡的木樁大半朽爛，有幾根只剩半截。崖風穿過石孔發出尖細嗚咽，像是有人在暗處哭。",
            },
      name: '懸崖斷棧',
      desc: '一條朽爛的木棧道貼著絕壁蜿蜒，許多木板早已脫落，只剩插在岩孔裡的木樁，底下是望不見底的深淵。崖風穿過岩孔，發出尖細的嗚咽，像有人躲在暗處啜泣。往西回到寒潭古洞；往東再深入是風雪絕巔，那裡的對手更強。',
      exits: { west: 'train-78', east: 'train-88' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-one-leg-imp', max: 1 }],
    },

    'train-88': {
      details: {
              "鹿屍|足印": "凍僵的鹿屍半埋在雪裡，傷口早已凍成暗紅色。梅花般的足印比普通野獸大得多，每一步都陷得很深。",
            },
      name: '風雪絕巔',
      desc: '山頂終年積雪，狂風捲著冰粒打在臉上，像刀割一樣疼，四下白茫茫一片，分不清天與地。幾塊黑色巨岩從雪中探出，岩下壓著半截凍僵的鹿屍，雪面上一行梅花般的足印延伸進風雪深處。往西回到懸崖斷棧；這裡已經是這條路的盡頭。',
      exits: { west: 'train-83' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-snow-leopard', max: 1 }],
    },

    'meizhuang-gate': {
      name: '梅莊・湖岸石門',
      desc: '臨安春風樓北面，穿過一道遍植老梅的長堤，西湖的煙波便鋪展在眼前。湖岸盡頭有一座青石砌成的小莊，門楣上題著「梅莊」二字，門前泊著一葉烏篷小舟。南邊沿堤可回春風樓，北面石階通向莊中庭院。',
      exits: { south: 'inn', north: 'meizhuang-courtyard' },
      flags: ['outdoor'],
      spawns: [{ npc: 'meizhuang-steward', max: 1 }],
      details: {
        '石門|梅莊|莊': '石門兩側刻著一副對聯：「琴棋書畫皆兵法，梅蘭竹菊盡人情。」字跡清瘦，像是莊中主人親手所題。',
        '小舟|西湖|長堤': '烏篷小舟靜靜泊在岸邊，船頭放著一壺酒與一支竹笛；湖面上霧氣未散，遠處雷峰塔的影子若隱若現。',
      },
    },

    'meizhuang-courtyard': {
      name: '梅莊・中庭',
      desc: '梅莊中庭不大，卻布置得極為雅致：青石鋪地，四角各有一株老梅，花影落在月洞門上。正廳的門緊閉著，東西兩側分別是琴室與棋軒，北面一道迴廊通往書齋；畫閣可由棋軒北面小門前往。南邊石階回湖岸石門。',
      exits: { south: 'meizhuang-gate', west: 'meizhuang-qin', east: 'meizhuang-qi', north: 'meizhuang-shu' },
      flags: ['outdoor', 'safe'],
      spawns: [{ npc: 'meizhuang-maid', max: 1 }],
      details: {
        '老梅|花影|月洞門': '四株老梅各有姿態：一株如龍探海，一株似鶴獨立，花瓣落在青石上，被風吹成四個淡淡的字。',
        '迴廊|正廳|月洞門': '正廳門上掛著一把大銅鎖，迴廊的窗欞後隱約透出墨香與琴聲，卻聽不真切。',
      },
    },

    'meizhuang-qin': {
      name: '梅莊・琴室',
      desc: '琴室臨湖而建，三面開窗，湖風帶著梅香穿堂而過。室中一張古琴橫陳案上，琴弦在日光下泛著微光，案邊香爐裡燃著一線沉香。東邊月洞門回中庭；琴聲似乎剛停不久，餘韻還留在樑間。',
      exits: { east: 'meizhuang-courtyard' },
      flags: ['city'],
      spawns: [{ npc: 'huangzhonggong', max: 1 }],
      details: {
        '古琴|琴弦|香爐': '古琴的漆面已有細密裂紋，琴腹刻著「廣陵」二字；香爐裡的沉香燒到一半，灰燼彎彎的，像一筆未寫完的簪花小楷。',
        '湖|窗|梅香': '透過臨湖的木窗，可以看見湖面薄霧中有一葉小舟輕輕划過，船尾拖出一道長長的水痕。',
      },
    },

    'meizhuang-qi': {
      name: '梅莊・棋軒',
      desc: '棋軒的窗上糊著素紙，室內光線柔和。正中一方棋盤，黑白棋子錯落，似乎下到中盤；棋盤旁放著兩罐棋子與一本翻到一半的棋譜。西邊月洞門通中庭，北面小門通往畫閣。',
      exits: { west: 'meizhuang-courtyard', north: 'meizhuang-hua' },
      flags: ['city'],
      spawns: [{ npc: 'heibaizi', max: 1 }],
      details: {
        '棋盤|黑白子|棋譜': '棋盤上的白子被黑子圍住一大片，卻在角落留著一個不起眼的劫；棋譜的頁角寫著一行小字：「棄子爭先，捨小就大。」',
        '窗|素紙|棋子': '素紙窗欞上畫著幾枝墨梅，枝幹蒼勁，花瓣卻只點了一半，像是主人下棋下到興起便忘了畫完。',
      },
    },

    'meizhuang-shu': {
      name: '梅莊・書齋',
      desc: '書齋裡四壁都是書架，架上古籍、字帖、琴譜與棋譜雜陳，案頭一方端硯，硯池裡的墨還泛著濕意。推開北窗，能看見梅莊後園的竹影與一角湖光。南邊月洞門回中庭。',
      exits: { south: 'meizhuang-courtyard' },
      flags: ['city'],
      spawns: [{ npc: 'tubi-weng', max: 1 }],
      details: {
        '書架|古籍|字帖': '書架最上層擺著一部手抄的《棋經》，書頁裡夾著不少寫滿批註的紙條；旁邊卻又立著半排刀譜，書脊都磨得發亮。',
        '端硯|墨|案': '端硯的墨池裡墨汁濃黑，旁邊的毛筆筆尖濕潤，筆架下的宣紙上寫著兩個狂放的大字：「破局」。',
      },
    },

    'meizhuang-hua': {
      name: '梅莊・畫閣',
      desc: '畫閣建在湖面之上，四面垂著竹簾，透過竹簾的縫隙可以看到湖水在腳下輕輕晃動。閣中懸著一幅巨大的水墨山水，畫中湖心有一座小島，島上卻用朱砂點了一座沒有題名的樓閣。南邊通向棋軒，地上的木板有一道暗門，通往湖底地牢。',
      exits: { south: 'meizhuang-qi', down: 'meizhuang-dungeon' },
      flags: ['city'],
      spawns: [{ npc: 'danqing-sheng', max: 1 }],
      details: {
        '山水|畫|朱砂': '水墨山水畫得極盡空靈，唯有湖心小島上那座朱砂樓閣格外鮮明，像是畫者刻意留下的一個破綻。',
        '暗門|木板|湖底': '暗門藏在山水畫下的木板間，掀開來是一道向下的石階，水氣混著鐵銹味從地底湧上來。',
      },
    },

    'meizhuang-dungeon': {
      name: '梅莊・湖底地牢',
      desc: '石階往下走了數十級，便到了梅莊的湖底地牢。這裡原是莊中藏酒的地方，如今四壁卻嵌著粗大的鐵環與半截生銹鎖鏈，空氣濕冷，隱約能聽見湖水在石壁外拍打的聲音。牢房深處的陰影裡坐著一個披頭散髮的人影。上邊石階回畫閣。',
      exits: { up: 'meizhuang-hua' },
      flags: ['dark', 'nomh'],
      spawns: [{ npc: 'renwo-xing', max: 1 }],
      details: {
        '鐵環|鎖鏈|石壁': '鐵環深深嵌在石壁裡，鎖鏈卻早已被扯斷；斷口參差不齊，像是有人用極強的內力硬生生掙開的。',
        '湖水|石壁|牢房': '地牢一角滲著湖水，水珠順著石縫滴落，在寂靜中一聲一聲，像誰在慢慢數著歲月。',
      },
    },

    'xiangyang-alley': {
      name: '福州・向陽巷',
      desc: '臨安大街東南的巷口立著一塊褪色的木牌，上面寫著「向陽巷」。巷子窄而深，兩旁是青磚馬頭牆，牆頭探出幾枝石榴，石板路上卻有一道早已發黑的舊血漬。西北邊可回臨安大街，北面巷尾是一戶掛著白燈籠的老宅。',
      exits: { northwest: 'street', north: 'fuwei-old-house' },
      flags: ['outdoor', 'city'],
      spawns: [{ npc: 'xiangyang-neighbor', max: 1 }],
      details: {
        '木牌|向陽巷|巷口': '木牌被風雨侵蝕得字跡模糊，只有「向陽」二字還看得清；牌角不知被誰用刀刻了一道深深的斜痕。',
        '血漬|白燈籠|老宅': '巷尾老宅門上掛著兩盞白燈籠，燈籠紙上沒有寫字，只在中央點了一點朱砂，像是替誰戴著無聲的孝。',
      },
    },

    'fuwei-old-house': {
      name: '福威鏢局・向陽巷老宅',
      desc: '老宅的大門虛掩著，門楣上「福威鏢局」的匾額已被人用刀劈成兩半，斜斜掛在一邊。院中一株老槐樹下落滿枯葉，正廳的一些家具被翻得亂七八糟，像是許久以前遭過一場大劫。西邊巷口可回向陽巷。',
      exits: { south: 'xiangyang-alley' },
      flags: ['city'],
      spawns: [{ npc: 'lin-pingzhi', max: 1 }, { npc: 'ping-yizhi', max: 1 }, { npc: 'yu-canghai', max: 1 }],
      details: {
        '匾額|福威鏢局|刀痕': '斷成兩半的匾額上，「福威」二字尚存，「鏢局」的「鏢」字卻被刀鋒直直劈過，像是有人要把「福威」兩字硬生生從江湖上抹去。',
        '老槐|枯葉|正廳': '老槐樹的枝幹粗得需兩人合抱，樹皮上刻著一道道劍痕；正廳地上散著翻倒的箱籠與半張燒焦的鏢旗。',
      },
    },

    'wubagang-foot': {
      name: '五霸岡・山腳',
      desc: '長江北渡口東南有一片起伏的黃土岡地，岡下立著一塊缺了半邊的石碑，隱約可辨「五霸岡」三字。岡上竹林茂密，風穿竹林時發出低沉的嗚咽聲，像有人在暗處磨刀。西北邊可回長江北渡口，東邊山道通往岡頂。',
      exits: { northwest: 'crossroads', east: 'wubagang-top' },
      flags: ['outdoor'],
      spawns: [{ npc: 'tian-boguang', max: 1 }],
      details: {
        '石碑|五霸岡|岡下': '石碑的斷口十分平整，像是被什麼利器一刀削斷；碑面其餘部分爬滿青苔，只能勉強辨出幾個模糊的名字。',
        '竹林|山道|嗚咽': '竹林深處傳來隱隱的刀風聲；風一停，那聲音也跟著斷了，只剩下竹葉沙沙作響。',
      },
    },

    'wubagang-top': {
      name: '五霸岡・岡頂',
      desc: '岡頂地勢開闊，幾塊巨大的青石被人削平，石上留著縱橫交錯的刀痕與劍孔。遠處可以看見長江像一條銀灰色的帶子蜿蜒向東，江風獵獵，吹得岡上野草伏倒一片。西邊山道可下山。',
      exits: { west: 'wubagang-foot' },
      flags: ['outdoor'],
      spawns: [{ npc: 'mu-gaofeng', max: 1 }],
      details: {
        '青石|刀痕|劍孔': '青石平面上的刀痕深淺不一，最深的一道幾乎將石面劈成兩半；旁邊的劍孔卻細如針眼，像是另一個人以極快的劍法留下的。',
        '長江|江風|野草': '江風從水面吹上岡頂，帶著潮濕的氣息；遠處有幾點帆影順流而下，轉眼便消失在煙波裡。',
      },
    },

    'royal-vault-entry': {
      name: '皇城密庫・甬道',
      desc: '臨安武林廣場東面有一道不起眼的石階，走下去竟是一條青磚砌成的密道。甬道兩壁每隔幾步便嵌著一盞長明燈，燈火幽暗，隱約能聽見深處有滴水聲。西邊石階可回武林廣場，東面一扇鑄鐵大門通往藏寶密室。',
      exits: { west: 'plaza', east: 'royal-vault-hall' },
      flags: ['dark', 'nomh'],
      spawns: [{ npc: 'vault-guard', max: 1 }],
      details: {
        '石階|青磚|長明燈': '青磚上刻著細密的防滑紋路，長明燈的火苗紋絲不動，像是剛有人添過燈油。',
        '鑄鐵門|大門|滴水': '鑄鐵大門上鑄著兩條盤旋的龍，龍口各含一枚銅環；門縫裡滲出的風帶著一股陳舊的紙墨味。',
      },
    },

    'royal-vault-hall': {
      name: '皇城密庫・藏寶密室',
      desc: '鑄鐵門後是一間寬敞的石室，四壁的鐵架上擺著一隻隻上了鎖的樟木箱，箱面貼著褪色的封條；地上的青磚被歲月磨得發亮。石室深處放著一張紫檀木案，案上攤著一幅未乾的水墨畫，畫的是臨安皇城的飛簷斗拱，旁邊用朱筆批了四個小字：「陰陽雙璧」。西邊鑄鐵門回甬道。',
      exits: { west: 'royal-vault-entry' },
      flags: ['dark', 'nomh'],
      spawns: [{ npc: 'vault-captain', max: 1 }],
      details: {
        '樟木箱|封條|鐵架': '每隻木箱上都貼著封條，封條上的字跡有早有晚，最舊的一張已經發黃脆裂，隱約能辨出「先帝密詔」四字。',
        '紫檀木案|水墨畫|批字': '水墨畫上的皇城飛簷畫得極為精細，唯有宮門處留了一點空白；朱筆批的「陰陽雙璧」四字力透紙背，墨跡未乾。',
      },
    },

  },

  npcs: {
    'linghu': {
      name: '令狐沖',
      title: '浪跡江湖',
      ids: ['linghu chong', 'linghu', '令狐沖', '令狐'],
      desc: '二十多歲的青衫浪子，衣襟沾著酒漬，腰佩長劍與朱紅酒葫蘆，笑起來灑脫不羈。他是華山大弟子、獨孤九劍傳人，生性愛酒重義，眼見神教再起風波，決定聯手同道再上黑木崖。',
      gender: 'male',
      level: 120,
      weapon: 'huashan-longsword',
      wear: ['huashan-blue-robe', 'linghu-gourd'],
      flags: ['spar', 'nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*仰頭灌了一大口春風樓燒刀子，暢快長笑。',
          '好酒！可惜少了盈盈在旁撫琴。',
        ],
      },
      ask: {
        '酒|春風樓': '春風樓的燒刀子夠烈！來，陪我滿飲一碗。',
        '獨孤九劍|風清揚': '風太師叔就在華山思過崖，老人家教的獨孤九劍「無招勝有招」，破盡天下劍招破綻。',
        '任盈盈|盈盈|聖姑': '盈盈在東北邊晚月莊綠竹精舍裡彈琴，她若肯出竹符相助，上黑木崖便穩了一半。',
        '岳不群|華山': '師父……哼，想不到他竟為了一己野心暗通魔教、偷練辟邪劍法。',
      },
    },

    'renying': {
      name: '任盈盈',
      title: '日月神教聖姑',
      ids: ['ren yingying', 'yingying', '任盈盈', '盈盈', '聖姑'],
      desc: '素衣女子端坐竹簾之後，膝橫古琴，神容清麗冷淡，唯有提起令狐沖時指尖微頓。她是日月神教聖姑，神教上下見她竹符莫敢不從。',
      gender: 'female',
      level: 100,
      weapon: 'shenggu-shortsword',
      wear: ['black-veil-hat', 'green-bamboo-dress', 'seven-string-qin'],
      flags: ['nokill'],
      chat: { chance: 0.02, lines: ['*玉指輕撥琴弦，一曲《笑傲江湖》清韻悠揚。'] },
      ask: {
        '黑木崖|東方不敗|信物': '欲上黑木崖，須先聚齊各派人心。你先去揪出內應、說動少林與華山，再來取我的竹符。',
        '令狐沖': '他又在臨安春風樓喝醉了吧……你多替我看著他些。',
        '向問天': '向叔叔在黑木崖下接應，他認得我的聖姑竹符。',
      },
    },

    'xiang': {
      name: '向問天',
      title: '日月神教光明左使',
      ids: ['xiang wentian', 'xiang', '向問天', '向左使', '苗疆刀神'],
      desc: '高瘦剛猛的中年奇俠，長髮披肩、目銳如鷹，人稱「天王老子」，在再戰江湖中更以「苗疆刀神」威名遠播。他正潛伏黑木崖下，等候聖姑信物共除崖上奸佞。',
      gender: 'male',
      level: 110,
      weapon: 'tianwang-sword',
      wear: ['xiang-blue-robe', 'meizhuang-scroll'],
      flags: ['spar', 'nokill'],
      chat: { chance: 0.02, lines: ['*仰望黑木崖頂，冷哼一聲：「東方不敗與楊蓮亭，這筆帳該算清了。」'] },
      ask: {
        '黑木崖|風雷關': '風雷關由投敵的黑風寨煞星李艷紅把守，過關是楊蓮亭的日月堂，崖頂便是東方不敗。',
        '聖姑|任盈盈|竹符': '見聖姑竹符如見聖姑親臨，快把竹符拿來。',
        '東方不敗': '他的葵花針法快絕人寰，一旦見他拈針停手，切記立即防禦！',
      },
    },

    'fangzheng': {
      name: '方證大師',
      title: '少林寺方丈',
      ids: ['fangzheng', 'abbot', '方證', '方證大師', '方丈'],
      desc: '白眉垂目、慈祥威嚴的少林方丈，身披灰布袈裟，精通易筋經與千手如來掌，乃當世正教泰山北斗。',
      gender: 'male',
      level: 180,
      wear: ['shaolin-abbot-kasaya', 'ebony-prayer-beads'],
      flags: ['spar', 'nokill'],
      chat: { chance: 0.02, lines: ['阿彌陀佛。', '*輕撚烏木念珠，憂心江湖浩劫。'] },
      ask: {
        '少林|易筋經': '少林以慈悲為懷，然妖孽橫行之時，亦當挺身護道。',
        '結盟|密函|證據': '施主若查得神教勾結各派的密函憑據，交給老衲過目便是。',
        '東方不敗': '東方教主武功深不可測，非合眾人之力難以抗衡。',
      },
    },

    'chengfa': {
      name: '澄法和尚',
      title: '少林拳法總教練',
      ids: ['chengfa', 'monk', '澄法和尚', '澄法'],
      desc: '再戰江湖嵩山少林二十一代拳法總教練，雙臂筋肉虯結，精通羅漢拳、龍爪手與大力金剛掌，正協助方證大師整頓山門。',
      gender: 'male',
      level: 130,
      wear: ['shaolin-monk-robe', 'shaolin-shoes'],
      flags: ['spar', 'nokill'],
      chat: { chance: 0.02, lines: ['*演練一式大力金剛掌，掌風虎虎生威。'] },
      ask: {
        '少林|武功': '羅漢拳、如來神掌、易筋經皆為少林根基，凡叛出師門者，武功減半乃江湖鐵律！',
      },
    },

    'feng-qingyang': {
      name: '風清揚',
      title: '華山劍宗前輩',
      ids: ['feng qingyang', 'feng', '風清揚', '風太師叔'],
      desc: '隱居華山思過崖數十年的白鬚劍宗宗師，神態超然物外，身懷劍魔獨孤求敗絕學「獨孤九劍」，乃任我行平生最佩服的三位高手之一。',
      gender: 'male',
      level: 220,
      weapon: 'dry-branch-sword',
      wear: ['jianzong-robe'],
      flags: ['spar', 'nokill'],
      chat: { chance: 0.02, lines: ['*望著雲海淡淡一笑：「世上武學，活學活用，無招勝有招。」'] },
      ask: {
        '獨孤九劍|劍法': '總訣式、破劍式、破刀式……招式是死的，人是活的，料敵機先方為劍道真諦。',
        '令狐沖': '沖兒性子灑脫，是個可造之材，比岳不群那偽君子強出百倍。',
        '岳不群': '蒼龍嶺上那偽君子已入魔障，你若遇上，不必手軟。',
      },
    },

    'historian': {
      name: '藍止萍',
      title: '晚月莊開山祖師・迴音仙子',
      ids: ['lan zhiping', 'historian', '藍止萍', '迴音仙子', '晚月莊主'],
      desc: '一襲淡紫紗裙、風姿綽約的絕代女宗師，正是「再戰江湖」中晚月莊開山祖師「迴音仙子 藍止萍」，擅長寒意神功與玲瓏鞭法。此刻她正佇立臨安武林廣場，記錄各大門派興衰與叛師名冊。',
      gender: 'female',
      level: 150,
      flags: ['nokill'],
      chat: {
        chance: 0.03,
        lines: [
          '*輕揮玲瓏長鞭，嘆道：「叛師者武功減半，何苦為虛名背棄師門？」',
          '春風樓裡那個愛喝酒的令狐少俠，正在找人共赴黑木崖呢。',
        ],
      },
      ask: {
        '晚月莊|你': '我乃晚月莊藍止萍，江湖上人稱迴音仙子。我莊門下皆習寒意神功與七寶天嵐舞。',
        '叛派|叛師': '在我們這方江湖，拜入他派叛師者，所有武功盡廢一半！那些投靠神教的叛徒，招式早已後繼無力。',
        '令狐沖|東方不敗': '去西邊春風樓找令狐沖打聽「黑木崖」吧，這場再戰江湖的大戲，就等你上場。',
      },
    },

    'smith': {
      name: '薛慶年',
      title: '臨安龍門鏢局總鑣頭',
      ids: ['xue qingnian', 'smith', 'blacksmith', '薛慶年', '總鑣頭', '掌櫃'],
      desc: '臨安龍門鏢局總鑣頭，人稱「伏魔神掌」，身材魁梧剛猛。除主持鏢局外亦兼管臨安打鐵鋪，為南來北往的豪俠打製兵刃與鎖子甲。',
      gender: 'male',
      level: 100,
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['wild-goose-sabre', 'azure-steel-sword', 'chain-mail', 'common/salve', 'common/jing-pill', 'common/neili-pill'] },
      chat: { chance: 0.02, lines: ['龍門鏢局精製兵器丹藥，上黑木崖前先備妥（list）！'] },
      ask: {
        '兵器|買|龍門鏢局': '雁翎刀、青鋼劍、鎖子甲與各色丹藥一應俱全，我薛慶年出品，絕無虛貨。',
      },
    },

    'waiter': {
      name: '店小二',
      ids: ['waiter', 'xiaoer', '店小二', '小二'],
      desc: '春風樓裡手腳俐落的瘦小夥計，肩搭抹布，對臨安城裡的江湖八卦瞭若指掌。',
      gender: 'male',
      level: 8,
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['common/bread', 'common/dumpling', 'common/waterskin', 'shaodaozi-wine'] },
      chat: { chance: 0.03, lines: ['客官裡邊請！春風樓的燒刀子與包子熱騰騰出爐囉！'] },
      ask: {
        '令狐沖': '窗邊那位令狐大俠酒量驚人，正愁找不到好漢一起闖黑木崖呢。',
      },
    },

    'renegade': {
      name: '叛派弟子',
      ids: ['renegade', 'disciple', '叛派弟子', '叛徒', '弟子'],
      desc: '撕毀師門徽記投靠神教的年輕叛徒，受江湖叛師鐵律懲戒，原本武功已減去一半，只能靠狠辣神教外招撐場面。',
      gender: 'male',
      level: 32,
      skills: { sword: 32, parry: 28, dodge: 30, force: 25 },
      weapon: 'common/steel-sword',
      wear: ['common/cloth'],
      gold: [20, 70],
      drops: [{ item: 'sun-moon-badge', chance: 0.3 }, { item: 'common/salve', chance: 0.2 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N使出殘缺的師門劍法，$w斜削$n的$l！',
        '$N搶步上前，$w狠狠劈向$n的$l！',
        '$N招式忽變，陰狠地刺向$n的$l！',
      ],
    },

    'cult-disciple': {
      name: '神教教眾',
      ids: ['cult disciple', 'cultist', '神教教眾', '教眾'],
      desc: '黑衣黑巾、胸繡紅日白月的日月神教教眾，手持鬼頭刀，只聽黑木崖號令。',
      gender: 'male',
      level: 38,
      skills: { sword: 38, parry: 34, dodge: 32, force: 30 },
      weapon: 'ghost-sabre',
      wear: ['common/leather-armor'],
      gold: [25, 90],
      drops: [{ item: 'sun-moon-badge', chance: 0.4 }, { item: 'common/salve', chance: 0.2 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N掄起$w，一刀劈向$n的$l！',
        '$N大喝一聲，刀光捲向$n的$l！',
        '$N以刀柄猛撞$n的$l！',
      ],
    },

    'renegade-monk': {
      name: '少林叛僧',
      ids: ['renegade monk', 'monk', '少林叛僧', '叛僧'],
      desc: '破戒下山投靠神教的魁梧武僧，一雙鐵拳剛猛暴躁卻失了佛門正氣。',
      gender: 'male',
      level: 42,
      skills: { unarmed: 42, 'wild-fist': 42, parry: 38, dodge: 30, force: 36 },
      enable: { unarmed: 'wild-fist' },
      wear: ['shaolin-monk-robe', 'shaolin-shoes'],
      gold: [20, 80],
      drops: [{ item: 'sun-moon-badge', chance: 0.3 }, { item: 'common/jing-pill', chance: 0.2 }],
      flags: ['aggressive'],
      attackMsgs: [
        '$N使出羅漢拳直搗$n的$l！',
        '$N金剛掌力推向$n的$l！',
        '$N暴喝一聲鐵肘撞向$n的$l！',
      ],
    },

    'cliff-guard': {
      name: '黑木崖守衛',
      ids: ['cliff guard', 'guard', '黑木崖守衛', '守衛'],
      desc: '黑木崖精銳守衛，黑袍罩皮甲，刀法冷酷，嚴守鐵索棧道。',
      gender: 'male',
      level: 47,
      skills: { sword: 47, parry: 45, dodge: 38, force: 40 },
      weapon: 'ghost-sabre',
      wear: ['common/leather-armor', 'common/helmet'],
      gold: [40, 120],
      drops: [
        { item: 'sun-moon-badge', chance: 0.4 },
        { item: 'chain-mail', chance: 0.06 },
        { item: 'common/neili-pill', chance: 0.2 },
      ],
      flags: ['aggressive'],
      attackMsgs: [
        '$N長刀自上而下劈向$n的$l！',
        '$N連環三刀削向$n的$l！',
        '$N刀背砸向$n的$l！',
      ],
    },

    'sun-envoy': {
      name: '日月旗使',
      ids: ['sun moon envoy', 'envoy', '日月旗使', '旗使'],
      desc: '日月堂執旗使者，左手黑令旗、右手九節鋼鞭，專司處決違令教眾。',
      gender: 'male',
      level: 55,
      skills: { sword: 55, parry: 50, dodge: 48, force: 45 },
      weapon: 'steel-whip',
      wear: ['common/leather-armor'],
      gold: [60, 160],
      drops: [
        { item: 'sun-moon-badge', chance: 0.5 },
        { item: 'three-corpse-antidote', chance: 0.15 },
        { item: 'common/neili-pill', chance: 0.25 },
      ],
      flags: ['aggressive'],
      attackMsgs: [
        '$N手腕輕抖，$w如毒蛇捲向$n的$l！',
        '$N令旗遮眼，$w趁勢抽向$n的$l！',
        '$N鞭梢炸響，狠狠抽中$n的$l！',
      ],
    },

    // ---------- 小王（原作人物） ----------
    'huashan-traitor': {
      name: '岳不群',
      title: '君子劍・華山掌門',
      ids: ['yue buqun', 'yue', '岳不群', '君子劍'],
      desc: '面目儒雅、長鬚飄灑的華山派掌門，江湖人稱「君子劍」，實則工於心計。為了奪取五嶽霸權，他不惜暗中與魔教勾連、更自宮修成陰毒迅疾的《辟邪劍法》，面容已泛起幾分詭異陰柔。',
      gender: 'male',
      // 華山派掌門兼練紫霞神功與辟邪劍法，實力與五嶽掌門同級（寧中則 160、定閒 170、莫大 165、天門 160）。
      level: 170,
      skills: { sword: 170, parry: 165, dodge: 175, force: 160 },
      weapon: 'azure-steel-sword',
      wear: ['scholar-headscarf', 'huashan-blue-robe'],
      gold: [120, 300],
      drops: [
        { item: 'sun-moon-badge', chance: 1 },
        { item: 'zixia-manual', chance: 0.18 },
        { item: 'bixie-kasaya', chance: 0.12 },
        { item: 'scholar-headscarf', chance: 0.15 },
        { item: 'common/neili-pill', chance: 0.3 },
        { item: 'common/zhuji-pill', chance: 0.08 },
      ],
      flags: ['elite', 'aggressive', 'spar'],
      abilities: [
        { name: '辟邪流星劍', kind: 'damage', mult: 2.1, chance: 0.15,
          msg: '$N身形驟然鬼魅般閃動，一招《辟邪劍法》「流星飛墮」，三道寒芒同時刺入$n要害！' },
        { name: '紫霞劍氣', kind: 'aoe', mult: 1.3, chance: 0.1,
          msg: '$N面泛紫氣，長劍橫掃蒼龍嶺，凌厲劍氣捲起飛沙走石！' },
      ],
      chat: { chance: 0.02, lines: ['哼，武林稱雄，唯實力為尊，何必拘泥虛名？'] },
      attackMsgs: [
        '$N華山劍式起手，$w卻陡然加速如鬼魅刺向$n的$l！',
        '$N身形陰柔一旋，$w直削$n的$l！',
        '$N紫霞真氣灌注劍鋒，點向$n的$l！',
      ],
    },

    'tiger-elder': {
      name: '李艷紅',
      title: '殺人不見血・黑風寨二頭目',
      ids: ['li yanhong', 'lee', '李艷紅', '殺人不見血'],
      desc: '再戰江湖中威震黑道的女煞星，黑風寨二頭目，人稱「殺人不見血」。她手持森寒「血紅刀」，精通狂風神功、狂風十連斬與風魔狂殺技，受黑木崖重金禮聘鎮守風雷關。',
      gender: 'female',
      level: 57,
      skills: { sword: 57, parry: 52, dodge: 50, force: 55 },
      weapon: 'blood-red-blade',
      wear: ['common/robe'],
      gold: [150, 350],
      drops: [
        { item: 'blood-red-blade', chance: 0.3 },
        { item: 'tiger-gauntlets', chance: 0.3 },
        { item: 'common/neili-pill', chance: 0.3 },
        { item: 'common/jindan-pill', chance: 0.04 },
      ],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '狂風十連斬', kind: 'damage', mult: 2.2, chance: 0.15,
          msg: '$N冷笑一聲，血紅刀化作狂風暴雨，一式「狂風十連斬」連環劈向$n！' },
        { name: '七旋鎖脈', kind: 'busy', rounds: 2, chance: 0.12,
          msg: '$N刀勢化出「七旋斬」封死四周退路，$n被刀風逼得動彈不得！' },
      ],
      chat: { chance: 0.02, lines: ['想闖風雷關？先問過老娘的血紅刀！'] },
      attackMsgs: [
        '$N揮動$w，一式「風魔狂殺」劈向$n的$l！',
        '$N狂風掌勁緊隨刀鋒，拍向$n的$l！',
        '$N身形如風，反手一刀削向$n的$l！',
      ],
    },

    'yang-lianting': {
      name: '楊蓮亭',
      title: '日月神教總管',
      ids: ['yang lianting', 'yang', '楊蓮亭', '總管'],
      desc: '魁梧漢子，錦緞長袍、腰懸虎頭金刀，憑東方不敗寵信把持日月神教大權，心狠手辣，總壇長老皆敢怒不敢言。',
      gender: 'male',
      level: 61,
      skills: { sword: 61, parry: 55, dodge: 45, force: 50 },
      weapon: 'chief-sabre',
      wear: ['chain-mail', 'zongguan-jade'],
      gold: [200, 450],
      drops: [
        { item: 'chief-sabre', chance: 0.3 },
        { item: 'zongguan-jade', chance: 0.2 },
        { item: 'three-corpse-antidote', chance: 0.25 },
        { item: 'common/neili-pill', chance: 0.4 },
        { item: 'common/jindan-pill', chance: 0.08 },
      ],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '總管號令', kind: 'summon', npc: 'cliff-guard', count: 2, once: true, below: 0.6, chance: 0.5,
          msg: '$N拍案喝道：「來人！將這狂徒拿下！」兩名黑木崖守衛立即搶出！' },
        { name: '虎頭斷刀', kind: 'damage', mult: 2.0, chance: 0.15,
          msg: '$N雙手掄起虎頭金刀當頭猛劈$n！' },
      ],
      chat: { chance: 0.02, lines: ['教主的意思，就是我的意思！'] },
      attackMsgs: [
        '$N掄起$w砍向$n的$l！',
        '$N一腳踢翻案几，順勢斬向$n的$l！',
        '$N刀背砸向$n的$l！',
      ],
    },

    // ---------- 魔王 ----------
    'dongfang': {
      name: '東方不敗',
      title: '日月神教教主',
      ids: ['dongfang bubai', 'dongfang', '東方不敗', '東方', '教主'],
      desc: '身披緋雲錦袍、鬢簪紅花的絕世奇人，正端坐繡架前拈著一枚細若牛毛的繡花針。他修成《葵花寶典》天下無敵，身法如鬼魅流霞，舉手投足寂靜而致命，乃當世武林第一高手。',
      gender: 'male',
      level: 68,
      skills: { unarmed: 68, parry: 68, dodge: 85, force: 70 },
      weapon: 'soul-needle',
      wear: ['crimson-robe', 'peony-hairpin'],
      gold: [400, 1000],
      drops: [
        { item: 'soul-needle', chance: 0.3 },
        { item: 'crimson-robe', chance: 0.3 },
        { item: 'peony-hairpin', chance: 0.2 },
        { item: 'kuihua-manual', chance: 0.18 },
        { item: 'three-corpse-antidote', chance: 0.3 },
        { item: 'common/jindan-pill', chance: 0.4 },
        { item: 'common/comet-crystal', chance: 0.5 },
      ],
      flags: ['boss', 'aggressive', 'spar'],
      abilities: [
        { name: '葵花飛針', kind: 'damage', mult: 1.8, chance: 0.22,
          msg: '$N紅影一閃，繡花針已在$n身上穿了個來回，紅線沾血！' },
        { name: '萬點流霞', kind: 'aoe', mult: 1.5, chance: 0.12,
          msg: '$N衣袖輕拂，千百道繡針化作緋紅霞光席捲全場！' },
        { name: '一針斷魂', kind: 'damage', mult: 3.0, chance: 0.12, charge: true,
          warn: '$N忽然停住所有身形，兩指拈起繡花針對光穿線……四周風聲頓止！',
          msg: '一點寒星快得不見蹤影，$n胸口一涼，劇痛隨即炸開！' },
        { name: '葵花極速', kind: 'enrage', mult: 1.5, below: 0.3, once: true, chance: 1,
          msg: '$N輕嘆一聲，紅影化作狂風，葵花針光如暴雨傾瀉而下！' },
      ],
      chat: { chance: 0.02, lines: ['*低頭繡了一針，淡淡道：「日出東方，唯我不敗。」'] },
      attackMsgs: [
        '$N紅袖一揚，$w化作細不可見的銀線刺向$n的$l！',
        '$N身法快得只剩紅影，$w輕點$n的$l！',
        '$N指尖輕彈，繡花針嗤的一聲沒入$n的$l！',
      ],
    },

    // ---------- 五嶽劍派：嵩山、泰山、恆山、衡山、華山正氣堂人物 ----------
    'zuo-lengchan': {
      name: '左冷禪',
      title: '五嶽盟主・嵩山掌門',
      ids: ['zuo lengchan', 'zuo', '左冷禪', '左盟主', '盟主', '掌門'],
      desc: '年逾半百、身材高大、面容冷峻威嚴的嵩山派掌門，雙目炯炯有神，一襲無紋深灰長袍站於封禪台盟主座前，宛如釘入山岩的鐵柱。他乃五嶽劍派盟主，城府深沉、富於梟雄野心，苦心謀劃十餘年圖謀「五嶽併派」，自創陰寒徹骨的「寒冰真氣」，兼精「大嵩陽神掌」與十七路嵩山劍法。',
      gender: 'male',
      level: 94,
      skills: { sword: 94, parry: 94, dodge: 94, force: 94 },
      weapon: 'songyang-sword',
      wear: ['frost-robe-songshan', 'wuyue-banner'],
      gold: [270, 720],
      drops: [
        { item: 'songyang-sword', chance: 0.1 },
        { item: 'frost-robe-songshan', chance: 0.25 },
        { item: 'wuyue-banner', chance: 0.22 },
        { item: 'hanbing-manual', chance: 0.18 },
        { item: 'common/jindan-pill', chance: 0.3 },
        { item: 'common/comet-crystal', chance: 0.4 },
      ],
      flags: ['boss', 'aggressive', 'spar'],
      abilities: [
        { name: '寒冰封脈', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N指尖凝出一縷白霜，點在$n的穴道上，寒氣順著經脈直竄，$n的手腳一時僵得動彈不得！' },
        {
          name: '寒冰真氣',
          kind: 'damage',
          mult: 2.6,
          chance: 0.12,
          charge: true,
          warn: '$N將長劍往石台上一插，右掌緩緩抬起，掌心竟凝出一層白霜，四周的空氣驟然冷得刺骨……',
          msg: '$N一掌平平推出，陰寒徹骨的真氣直透$n經脈，$n渾身血液彷彿在一瞬間凍住！',
        },
        { name: '群峰壓頂', kind: 'aoe', mult: 1.5, chance: 0.1, msg: '$N長劍橫掄，一式「萬嶽朝宗」如連綿山嶺層層壓下，劍風掃過台上每一個人！' },
        {
          name: '盟主號令',
          kind: 'summon',
          npc: 'songshan-disciple',
          count: 2,
          once: true,
          below: 0.6,
          chance: 0.6,
          msg: '$N長嘯一聲，兩名嵩山派弟子應聲從石台下躍上，挺劍左右夾擊！',
        },
        {
          name: '霸主之怒',
          kind: 'enrage',
          mult: 1.45,
          below: 0.3,
          once: true,
          chance: 1,
          msg: '$N眼中寒光暴漲，周身白霜四溢，冷笑道：「黑得好！」劍招一變再變，再不留半分餘地！',
        },
      ],
      chat: {
        chance: 0.02,
        lines: [
          '*指尖輕敲盟主座椅扶手，冷然道：「日月神教勢大，五嶽劍派各自為戰必遭各個擊破，唯有五派合一，方能抗衡魔教。」',
          '*冷哼一聲：「誰要與左某爭這五嶽派掌門，便上台比劍，勝者為尊！」',
        ],
      },
      attackMsgs: ['$N劍勢森嚴如山，一式「疊翠浮嵐」$w自上而下壓向$n的$l！', '$N左手一記大嵩陽神掌拍出，掌風未到，右手$w已削向$n的$l！', '$N劍尖微微一顫，寒冰真氣透鋒而出點向$n的$l！'],
    },

    'lu-bai': {
      name: '陸柏',
      title: '仙鶴手・嵩山十三太保',
      ids: ['lu bai', 'lubai', '陸柏', '仙鶴手'],
      desc: '身材瘦削、臉帶狡獪陰沉之氣的中年漢子，一身灰袍，立著不動時活像一隻棲於水畔的陰鷺。他是左冷禪最倚重的心腹智囊、嵩山十三太保之一，外號「仙鶴手」，口舌犀利、工於威逼利誘，最擅持五嶽盟主令旗向各派施壓。',
      gender: 'male',
      level: 80,
      skills: { unarmed: 80, parry: 80, dodge: 80, force: 80 },
      wear: ['songshan-robe', 'crane-wristguards'],
      gold: [240, 640],
      drops: [
        { item: 'crane-wristguards', chance: 0.25 },
        { item: 'songshan-robe', chance: 0.2 },
        { item: 'wuyue-order-flag', chance: 0.3 },
        { item: 'common/neili-pill', chance: 0.3 },
      ],
      flags: ['elite', 'aggressive'],
      abilities: [
        {
          name: '仙鶴啄穴',
          kind: 'damage',
          mult: 2.3,
          chance: 0.15,
          msg: '$N單足一點，身形如鶴般拔起，五指併成鶴喙，居高臨下啄向$n的肩頭要穴！',
        },
        { name: '鶴翼鎖腕', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N兩臂舒展如鶴翼，左右一合，牢牢扣住$n的手腕，$n一時掙脫不得！' },
      ],
      chat: {
        chance: 0.02,
        lines: [
          '*雙手籠在袖中，冷笑一聲：「五嶽盟主令旗在此，各派均須聽命行事，誰敢違抗？」',
          '*陰沉地掃視台階：「閒雜人等一律不得上封禪台。」',
        ],
      },
      attackMsgs: ['$N長臂一探，鶴嘴般的手指啄向$n的$l！', '$N身形一晃，單掌如鶴翅般橫掃$n的$l！', '$N欺近一步，反手扣拿$n的$l！'],
    },

    'ding-mian': {
      name: '丁勉',
      title: '托塔手・嵩山十三太保',
      ids: ['ding mian', 'dingmian', '丁勉', '托塔手'],
      desc: '左冷禪的二師弟，身材高大魁梧、神態肅殺威猛，雙掌厚寬如蒲扇，掌心結滿硬繭。他在嵩山十三太保裡掌力最為雄渾剛猛，精擅「大嵩陽神掌」，江湖人稱「托塔手」。奉左冷禪之命坐鎮十八盤，對不肯服從嵩山號令的泰山派步步進逼。',
      gender: 'male',
      level: 76,
      skills: { unarmed: 76, parry: 76, dodge: 76, force: 76 },
      wear: ['songshan-robe', 'songyang-bracers'],
      gold: [228, 608],
      drops: [
        { item: 'songyang-bracers', chance: 0.25 },
        { item: 'songshan-robe', chance: 0.2 },
        { item: 'songyang-palm-manual', chance: 0.15 },
        { item: 'common/neili-pill', chance: 0.3 },
      ],
      flags: ['elite', 'aggressive'],
      abilities: [
        {
          name: '托塔掌',
          kind: 'damage',
          mult: 2.4,
          chance: 0.15,
          msg: '$N沉腰坐馬，雙掌由下往上猛然一托，大嵩陽神掌勁力如推石塔，重重撞在$n胸口！',
        },
        { name: '鐵掌壓肩', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N一掌按住$n的肩頭，掌力如山石壓落，$n雙膝一沉，半晌動彈不得！' },
      ],
      chat: {
        chance: 0.02,
        lines: [
          '*重拍身旁石欄，沉聲喝道：「五嶽盟主旗令在此，不相干人等莫要自誤性命！」',
          '*冷眼盯著山道：「泰山派的人，今天一個也別想下山報信。」',
        ],
      },
      attackMsgs: ['$N大步踏前，右掌沉沉推向$n的$l！', '$N雙掌一錯，掌風呼呼直撞$n的$l！', '$N掄起粗壯的手臂，一記橫掌掃向$n的$l！'],
    },

    'songshan-disciple': {
      name: '嵩山派弟子',
      ids: ['songshan disciple', 'disciple', '嵩山派弟子', '嵩山弟子', '弟子'],
      desc: '腰懸長劍、神情倨傲的年輕劍客，衣襟上繡著一座小小的山形記號。他們奉盟主之命分赴各派山頭，名為傳令，實為監視；遇上不肯低頭的人，便結成劍陣一擁而上。',
      gender: 'male',
      level: 62,
      skills: { sword: 62, parry: 62, dodge: 62, force: 62 },
      weapon: 'songshan-sword',
      wear: ['songshan-robe'],
      gold: [186, 496],
      drops: [
        { item: 'wuyue-order-flag', chance: 0.15 },
        { item: 'baiyun-pill', chance: 0.12 },
        { item: 'tianxiang-salve', chance: 0.08 },
        { item: 'common/salve', chance: 0.2 },
      ],
      flags: ['aggressive'],
      chat: { chance: 0.02, lines: ['*按著劍柄攔在路中：「奉五嶽盟主之命，來人先報上師門！」'] },
      attackMsgs: ['$N劍招大開大闔，$w直劈$n的$l！', '$N與同門一呼一應，$w從側面刺向$n的$l！', '$N腳步一錯，$w斜挑$n的$l！'],
    },

    tianmen: {
      name: '天門道長',
      title: '泰山派掌門',
      ids: ['tianmen', 'tian men', '天門道長', '天門', '道長', '掌門'],
      desc: '年逾半百、濃眉大眼、身形魁偉的威猛道人，長鬚飄胸，嗓音洪亮如鐘。他是泰山派掌門，性子剛直火爆、嫉惡如仇，極重祖師清譽與正邪之分，精擅泰山十八盤、五大夫劍與鎮派絕學「岱宗如何」。此刻他手按劍柄望著山下，鬍子氣得微微發抖。',
      gender: 'male',
      level: 160,
      weapon: 'taishan-sword',
      wear: ['taishan-crown', 'taishan-daopao'],
      flags: ['nokill', 'spar'],
      sparWin: '好！出手乾淨俐落，不拖泥帶水，貧道服氣。下山時替我多教訓兩個嵩山弟子！',
      sparLose: '腳下太浮了！泰山劍法一招一式都要像踩十八盤石階那樣踏實，心一急，空檔就全露出來了。',
      chat: {
        chance: 0.02,
        lines: [
          '*重重一跺腳，怒喝如鐘：「欺人太甚！泰山派數百年基業，絕不能毀在貧道手裡！」',
          '*望著山下冷哼道：「玉璣子這班老傢伙賣師求榮，泰山的門戶之事豈容外人指手畫腳！」',
        ],
      },
      ask: {
        '併派|五嶽|左冷禪': '併派？除非貧道先閉了眼！泰山派數百年基業絕不會改掛嵩山的旗號。只恨玉璣子、玉磬子幾位師叔收了左冷禪的金銀，竟要賣師求榮！左冷禪如今就坐在嵩山峻極禪院北邊的封禪台上，等著各派上去表態。你若要去會他，先收拾掉守在禪院裡的陸柏——那人是他的左右手，不先除掉，你連台階都踏不上去。',
        '泰山|泰山劍法|玉皇頂': '本派泰山劍法有「泰山十八盤」、「五大夫劍」、「七星落長空」，更有鎮派絕學「岱宗如何」，一招一式穩紮穩打，一步一階急不得也省不得。誰想上玉皇頂撒野，先問過貧道手上這把劍！',
        '丁勉|十八盤': '十八盤上坐著的是左冷禪的二師弟「托塔手」丁勉，帶著一群嵩山弟子攔路，說是傳令，其實是把泰山派困在山上。你下山時當心他那雙大嵩陽神掌，沉得很。',
        '收買|叛徒|長輩': '……家醜本不該外揚。玉璣子等幾位師叔年紀大了，竟把嵩山的金銀看得比祖師基業還重！貧道寧死不屈，必在祖師像前把這筆帳算個清楚。',
      },
    },

    dingxian: {
      name: '定閒師太',
      title: '恆山派掌門',
      ids: ['dingxian', 'ding xian', '定閒師太', '定閒', '師太', '掌門'],
      desc: '年約六十餘歲、慈眉善目的清瘦老尼，一襲灰布僧衣洗得乾乾淨淨，神態雍容安詳。她是恆山「三定」之首、恆山派掌門，外柔內剛、深明大義，佛法與「恆山劍法」「萬花劍法」同樣深湛；面對左冷禪步步逼迫併派，始終堅持佛門清修之志，半步不讓。',
      gender: 'female',
      level: 170,
      weapon: 'hengshan-sword',
      wear: ['hengshan-monk-robe', 'ebony-prayer-beads'],
      carry: ['baiyun-pill', 'tianxiang-salve'],
      flags: ['nokill', 'spar'],
      sparWin: '阿彌陀佛，施主劍下還留著餘地，這份分寸比贏了更難得。',
      sparLose: '出招時心裡掛著勝負，手上便多了三分躁氣。恆山劍法貴在圓轉守成，靜下來，對手的破綻自然看得清楚。',
      chat: {
        chance: 0.02,
        lines: [
          '*輕撥念珠低誦：「阿彌陀佛。看人莫拘泥外相與門戶之見，但看人心是否向善。」',
          '*溫聲對身旁弟子說：「慌什麼？恆山乃佛門清修之地，祖師規矩不可廢，天塌不下來。」',
        ],
      },
      ask: {
        '嵩山|併派|恆山': '阿彌陀佛。恆山乃佛門清修之地，向來不與人爭長短，祖師規矩不可廢，併派之事貧尼恕難從命。左盟主卻容不得我們說一個不字，派嵩山弟子埋伏在北邊的懸空寺，見到落單的恆山弟子便攔下逼問。貧尼身為出家人，不便先開殺戒；施主若肯走一趟，替我們把那些人趕下山去，恆山上下百餘女弟子感念不盡。',
        '懸空寺': '懸空寺是本派弟子參禪的清靜地，整座寺靠幾根木樑撐在峭壁上，棧道窄得只容一人。在那裡動手，腳下千萬要站穩。',
        '恆山劍法|劍法': '恆山劍法與萬花劍法看似綿密守成，實則守得住，才談得上後發制人。出家人用劍，是為了護生不傷人——包括自己，也包括對手。',
        '儀琳': '儀琳那孩子心地最純善，絕不打誑語。這些日子她總求菩薩保佑令狐少俠平平安安——令狐少俠外表放蕩，心性卻極是正派高潔，貧尼看在眼裡，也甚是感佩。',
      },
    },

    yilin: {
      name: '儀琳',
      title: '恆山派弟子',
      ids: ['yilin', 'yi lin', '儀琳', '小師父', '小尼姑'],
      desc: '十六七歲的清秀小尼姑，一襲灰布僧袍，容貌秀麗絕俗、雙目清澈如山澗泉水。她是恆山派年紀最小的弟子，天真純良、極度虔誠，從不打誑語，連踩到一隻螞蟻都要難過半天；心底默默掛念著令狐沖，卻只知雙手合十向菩薩祈求他一生平安歡喜。',
      gender: 'female',
      level: 60,
      weapon: 'hengshan-sword',
      wear: ['hengshan-monk-robe'],
      carry: ['baiyun-pill', 'tianxiang-salve'],
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*雙手合十，虔誠默禱：「阿彌陀佛，菩薩保佑令狐大哥平平安安，和他心愛的人開開心心在一起……」',
          '*紅著臉輕聲道：「出家人不打誑語，令狐大哥真的是天底下最好的好人。」',
        ],
      },
      ask: {
        '令狐沖|令狐大哥|令狐': '出家人不打誑語，令狐大哥真是天底下最好的人！當年他自己明明被田伯光傷得那麼重，還是拼命擋在我前面。你……你若在臨安春風樓見到他，請替我告訴他，我天天都求菩薩保佑他平平安安。',
        '懸空寺|嵩山': '懸空寺裡來了好多兇巴巴的嵩山派劍客，逼著我們恆山派在盟書上畫押。師姐們都不敢去打坐了，我……我其實也有點怕。',
        '師太|定閒|恆山': '定閒師太最慈悲、最沉得住氣了。可是這幾天她晚上都睡不安穩，我半夜起來，還看見她一個人在佛堂裡替我們大家念經。',
        '佛|菩薩|慈悲': '阿彌陀佛，出家人不打誑語，也要慈悲為懷。就算田伯光那樣的人，只要他肯信守賭約不害人，菩薩也會寬容的吧？',
      },
    },

    'mo-da': {
      name: '莫大先生',
      title: '瀟湘夜雨・衡山派掌門',
      ids: ['mo da', 'mo', '莫大先生', '莫大', '瀟湘夜雨', '莫掌門'],
      desc: '身材乾瘦矮小、面色灰黃帶幾分病容的老者，一身破舊青布長衫洗得發白，形貌宛如落魄賣藝的窮老頭，懷中總抱著一把舊胡琴。他是衡山派掌門，琴聲一起便如瀟湘夜雨淒清哀怨，人稱「瀟湘夜雨」；琴桿裡卻暗藏一柄極細薄的長劍，一手「百變千幻衡山雲霧十三式」琴中藏劍、劍發琴音，快得令人聞琴已斃。',
      gender: 'male',
      level: 165,
      weapon: 'huqin-sword',
      wear: ['worn-blue-gown', 'old-huqin'],
      flags: ['nokill', 'spar'],
      sparWin: '嗯，有點意思。不過勝了我這老頭子別急著高興，江湖上的人可不會先拉一段《瀟湘夜雨》再出手。',
      sparLose: '你只盯著我的劍，卻沒聽我的琴。百變千幻衡山雲霧十三式，琴聲一轉，劍路就跟著轉；聽不出來，就只能挨打。',
      chat: {
        chance: 0.02,
        lines: [
          '*低頭拉起胡琴，一曲淒清如泣的《瀟湘夜雨》在樓間細細流淌，鄰桌幾人不知不覺停了筷子。',
          '*端起冷茶抿了一口，淡淡自語：「他嫌我的琴太苦，我嫌他的簫太甜，師兄弟半輩子說不到一塊兒……」',
        ],
      },
      ask: {
        '胡琴|瀟湘夜雨|琴': '這把胡琴跟了我幾十年，拉來拉去總是《瀟湘夜雨》那幾段愁苦調子。世道本就不快活，琴聲何必裝得熱鬧？除非哪日真遇上一對值得祝賀的江湖神仙眷侶，老頭子說不定才破例拉一曲《鳳求凰》。',
        '衡山|衡山派|衡山劍法': '衡山劍法講究「一劍落九雁」、「百變千幻衡山雲霧十三式」，虛實難辨、快在出其不意。可惜門下多半只學到花架子，學不到那份沉得住氣的心性。',
        '劉正風|師弟|劉師弟': '你嫌我琴太苦，我嫌你簫太甜，師兄弟半輩子合不來。他要金盆洗手，我不攔，也不去喝這杯喜酒。只是費彬帶著嵩山的人堵在他家門口，他還指望賀客多就能平安無事……哼，真動起手來，我這把老骨頭豈能眼睜睜看著師弟受辱？',
      },
    },

    'liu-zhengfeng': {
      name: '劉正風',
      title: '衡山派・劉三爺',
      ids: ['liu zhengfeng', 'liu', '劉正風', '劉三爺'],
      desc: '年過半百的衡山派名宿，面容和善、氣質儒雅溫厚，捐有朝廷參將官銜，一身簇新禮袍透著喜氣，江湖尊稱「劉三爺」。他衡山劍法輕靈，更精於吹簫，與日月神教長老曲洋因音律結為超越正邪門戶之生死知己，合力譜成琴簫合奏曲《笑傲江湖》；這回廣發請帖欲金盆洗手退隱江湖，眼底卻難掩隱憂。',
      gender: 'male',
      level: 150,
      weapon: 'hengshan-south-sword',
      wear: ['canjiang-robe', 'purple-bamboo-xiao'],
      flags: ['nokill', 'spar'],
      sparWin: '好身手！我這把老骨頭果然該金盆洗手了，往後江湖上的風浪，就交給你們年輕人去闖吧。',
      sparLose: '你的劍太急，像一支只有高音的曲子。出招要有輕有重、有緩有急，正如吹簫換氣，對手才摸不清你的節拍。',
      chat: {
        chance: 0.02,
        lines: [
          '*從袖中取出一管紫竹簫輕撫，低嘆道：「他彈琴，我吹簫，音律之中哪分什麼魔教正派？」',
          '*朝門外望了一眼，隨即整衣笑道：「曲大哥是我平生唯一知己，便是粉身碎骨，劉某也萬萬不能加害於他。」',
        ],
      },
      ask: {
        '金盆洗手|嵩山|曲洋': '我這把年紀，只想金盆洗手，和曲大哥以琴簫合奏《笑傲江湖》安度餘生。哪知嵩山派陸柏、丁勉硬說我勾結魔教，逼我殺曲大哥明志，還派「大嵩陽手」費彬堵在我家大門大街上，不許賓客進門！少俠若能把費彬打發走，這盆水我才洗得下去。',
        '費彬|大嵩陽手': '費彬是嵩山十三太保之一，一雙大嵩陽神掌剛猛熾熱，為人心狠手辣。你別在大街上跟他硬拼掌力，先避開他正面掌風，再找他換氣的空檔。',
        '簫|音律|曲子|笑傲江湖': '曲大哥自古墓掘出嵇康《廣陵散》殘譜，我二人合力增補，改以琴簫合奏，取名《笑傲江湖》。他彈琴、我吹簫，此曲由殺伐轉為沖淡平和，全無正邪門戶之見，只盼有緣人傳諸後世，莫成絕響。',
        '莫大|莫大先生|師兄': '師兄他……唉，我們向來你嫌我簫太甜、我嫌他琴太苦，連今日洗手他也沒來，聽說獨自在西邊回雁樓拉琴喝冷茶。其實我心裡明白，他嘴上冷，暗地裡比誰都護短。',
      },
    },

    'qu-yang': {
      name: '曲洋',
      title: '日月神教長老',
      ids: ['qu yang', 'qu', '曲洋', '曲長老'],
      desc: '年逾六十、花白長鬚、面容清癯高雅的老者，身披樸素灰袍，膝上橫著一張古色七弦琴。他雖為日月神教十大長老之一，卻頗具魏晉名士高風，對教中權力傾軋早已心灰，平生唯醉心古琴，為尋嵇康《廣陵散》殘譜不惜發掘古墓，終與衡山派劉正風合譜出千古絕響《笑傲江湖》。',
      gender: 'male',
      level: 150,
      wear: ['quyang-gray-robe', 'seven-string-qin'],
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*指尖輕拂七弦，一縷沖淡平和的琴音流瀉而出：「《廣陵散》殺伐太重，唯有融入劉賢弟的簫聲，方成《笑傲江湖》。」',
          '*凝望窗外嘆道：「生前與劉賢弟共譜此曲，縱使死後黃泉路上再相伴吹彈，此生亦無遺憾。」',
        ],
      },
      ask: {
        '琴|音律|七弦琴|笑傲江湖': '老夫自古墓中掘得嵇康《廣陵散》殘譜，與劉賢弟合力補全，化戈矛殺伐為沖淡平和，改以琴簫合奏，名之曰《笑傲江湖》。此曲凝聚我二人畢生心血，但求傳給知音，免成絕響。',
        '劉正風|劉賢弟|知己': '我與劉賢弟因琴簫相知，誰也沒問過對方正邪出身。今日嵩山派卻拿我魔教身分作筏子，連累他滿門遭難，實在教老夫痛心疾首。',
        '日月神教|神教|東方不敗': '東方教主隱居黑木崖深處，教中盡由楊蓮亭把持。我早已厭倦爭權奪利，只願帶著孫女非煙與劉賢弟合奏曲子，誰知江湖仍不肯放過我們。',
        '正邪|魔教': '名門正派罵我們魔教妖人，神教裡罵他們偽君子，吵了幾百年！依老夫看，人品高下全看心腸與氣度，與門派招牌何干？',
      },
    },

    'fei-bin': {
      name: '費彬',
      title: '大嵩陽手・嵩山十三太保',
      ids: ['fei bin', 'fei', '費彬', '大嵩陽手'],
      desc: '四十餘歲、身材高大的紫膛臉漢子，雙掌厚實寬闊、掌心泛紅，乃是左冷禪師弟、嵩山十三太保之一的「大嵩陽手」。他精擅剛猛熾熱的「大嵩陽神掌」，行事趾高氣揚、嗜殺殘忍，連垂髫少女亦敢痛下毒手，奉盟主旗令守在劉府大街之外耀武揚威。',
      gender: 'male',
      level: 68,
      skills: { unarmed: 68, parry: 68, dodge: 68, force: 68 },
      wear: ['songshan-robe', 'songyang-bracers'],
      gold: [204, 544],
      drops: [
        { item: 'songshan-sword', chance: 0.2 },
        { item: 'songyang-bracers', chance: 0.2 },
        { item: 'wuyue-order-flag', chance: 0.25 },
        { item: 'common/neili-pill', chance: 0.3 },
      ],
      flags: ['elite', 'aggressive'],
      abilities: [
        {
          name: '大嵩陽手',
          kind: 'damage',
          mult: 2.4,
          chance: 0.15,
          msg: '$N深吸一口氣，雙掌由紅轉紫，一記大嵩陽神掌平平推出，熾熱掌風像一堵火牆撞在$n胸口！',
        },
        {
          name: '嵩陽扣脈',
          kind: 'busy',
          rounds: 2,
          chance: 0.12,
          msg: '$N左掌虛晃，右手五指倏地扣住$n的肩頭，一股灼熱內勁透骨而入，$n半邊身子頓時發麻，動彈不得！',
        },
      ],
      chat: {
        chance: 0.02,
        lines: [
          '*抱臂站在石獅旁，狂傲冷笑：「奉五嶽盟主旗令，劉正風勾結魔教，今日劉府上下一人也別想走脫！」',
          '*怒哼道：「敢替那老魔頭曲洋和小妖女求情的，一併嘗嘗費某的大嵩陽神掌！」',
        ],
      },
      attackMsgs: ['$N跨步沉肩，一掌平推，大嵩陽掌風熱烘烘撲向$n的$l！', '$N左掌封住來路，右掌自下而上斜托$n的$l！', '$N雙掌連環拍出，掌影層層疊疊罩住$n的$l！'],
    },

    'ning-zhongze': {
      name: '寧中則',
      title: '華山派掌門夫人',
      ids: ['ning zhongze', 'ning', '寧中則', '岳夫人', '師娘', '寧女俠'],
      desc: '四十餘歲、姿容端麗的華山掌門夫人，一身素色勁裝俐落非常，眉目間兼有俠女英氣與長輩慈愛，江湖尊稱「寧女俠」。她光明磊落、外柔內剛，精擅「玉女劍十九式」與危急中自創的「無雙無對，寧氏一劍」，待令狐沖視如己出；近來丈夫岳不群舉止日漸詭秘，令她獨坐時眉間常含隱憂。',
      gender: 'female',
      level: 160,
      weapon: 'yunv-sword',
      wear: ['huashan-plain-attire'],
      flags: ['nokill', 'spar'],
      sparWin: '好！這一劍來得乾脆俐落，連我的「無雙無對，寧氏一劍」也沒佔到便宜。江湖上有你這樣的後生，是好事。',
      sparLose: '出劍之前，先看清自己的退路。你攻得狠，卻把整個左肋都讓給了我，真遇上奸險小人，這一下就要了你的命。',
      chat: {
        chance: 0.02,
        lines: [
          '*輕拭劍鋒，神色凜然：「只要我寧中則還站得住，華山派便與祖師基業共存亡！」',
          '*望著蒼龍嶺方向輕嘆一聲：「沖兒是我一手帶大的，他絕非忘恩負義之輩……」',
        ],
      },
      master: {
        family: 'huashan', rank: 1,
        teaches: { force: 160, sword: 160, parry: 160, dodge: 140, literate: 100, 'zixia-shengong': 160 },
      },
      ask: {
        '拜師|入門|加入': '華山派以氣馭劍，首重根基。你若願入華山門下，向我拜師（bai）便是；入門後可學基本劍法、內功與華山鎮派《紫霞神功》。',
        '併派|五嶽|左冷禪': '左冷禪口口聲聲說五派合一才鬥得過神教，其實是想把五家掌門都變成他嵩山的堂主。華山的祖師牌位在這正氣堂裡供了幾百年，誰也別想憑一紙盟書就搬到嵩山去。只要我寧中則還站得住，華山便不會點這個頭。',
        '岳不群|師兄|掌門': '師兄他……近來常一個人上蒼龍嶺練劍，回來時臉色白得嚇人，連嗓音都變了些許。我們夫妻幾十年，從沒像現在這樣，覺得他心裡藏著我不認得的東西。',
        '令狐沖|沖兒': '沖兒是我一手帶大的，他愛喝酒、愛胡鬧，可心地最是光明正大，絕不會做偷雞摸狗、盜竊劍譜的事！聽說他在臨安春風樓落腳，你若見到他，叫他少喝兩碗，記得回華山看看師娘。',
        '玉女劍法|劍法|華山劍法|寧氏一劍': '本派玉女劍十九式輕靈奇巧，我當年又在藥王廟生死關頭悟出一式「無雙無對，寧氏一劍」，講究以巧破拙、以正克邪。女子使劍，更要守得住一身正氣。',
      },
    },

    'yue-lingshan': {
      name: '岳靈珊',
      title: '華山派弟子',
      ids: ['yue lingshan', 'lingshan', '岳靈珊', '靈珊', '小師妹'],
      desc: '十七八歲的嬌俏少女，眉眼靈動、著淡綠衣衫，手握長劍，乃是岳不群與寧中則的獨生愛女。她自幼在父母與眾師兄寵愛中長大，天真活潑又帶幾分嬌憨，昔年曾與大師哥令狐沖在華山合創「沖靈劍法」，近來卻常在林間低聲學唱新師弟林平之教她的福建山歌。',
      gender: 'female',
      level: 70,
      weapon: 'bishui-sword',
      wear: ['lingshan-green-dress'],
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*挽了個輕巧劍花，笑嘻嘻道：「這招『青梅如豆』，是我跟大師哥一起想出來的！」',
          '*坐在石階上輕輕哼起一首溫軟婉轉的福建山歌，神情既甜又帶著一絲茫然。',
        ],
      },
      ask: {
        '令狐沖|大師哥': '大師哥從前最會逗我開心了，我練劍練哭了，他就陪我在山腳捉蟋蟀、編沖靈劍法。只是他被罰上思過崖以後性子變了許多，老是愛喝酒胡鬧……娘說他在臨安，不知他過得好不好？',
        '沖靈劍法|劍法': '「沖」是大師哥的沖，「靈」是我的靈！我們還給每一招取了「青梅如豆」、「柳葉似眉」、「同生共死」這些好玩的名字。爹爹嫌它不成章法，可我一直都記得清清楚楚。',
        '岳不群|爹爹|爹': '爹爹這陣子好奇怪，整天待在蒼龍嶺上，連娘都不讓靠近。上回我偷偷上去送飯，遠遠看見他出劍快得像鬼影一樣，一點也不像華山劍法。',
        '林平之|小林子|師弟|山歌': '小林子是福州人，家裡遭了大禍，一個人孤零零的怪可憐。他練劍好刻苦，歇息時還會教我唱他家鄉的福建山歌，調子柔柔的，真好聽。',
      },
    },

    // ---------- 練功路線（Lv28–88）人物 ----------
    'tr-reed-otter': {
      id: 'tr-reed-otter',
      name: '偷網老獺',
      ids: ['reed otter', 'otter', '偷網老獺', '老獺', '水獺'],
      desc: '一隻體型肥碩的老水獺，油亮的褐毛上沾著蘆絮，鬍鬚已經花白。牠在這片蘆蕩裡活了不知多少年，專挑漁人的網子下手，咬破網眼叼走最肥的魚，被人追打也不慌不忙。',
      gender: 'male',
      level: 28,
      flags: ['animal'],
      skills: { unarmed: 28, dodge: 28, parry: 22 },
      chat: { chance: 0.02, lines: ['*叼著半條魚鑽進蘆葦，只露出一截濕漉漉的尾巴。', '*人立起來，鼻頭一抽一抽地嗅著你身上的味道。'] },
      attackMsgs: ['$N從泥灘上猛地竄起，一口咬住$n的$l！', '$N甩動粗壯的尾巴，重重抽在$n的$l上！', '$N貼地一滾，利爪撓向$n的$l！'],
    },

    'tr-tea-wildcat': {
      id: 'tr-tea-wildcat',
      name: '黃斑山貓',
      ids: ['spotted wildcat', 'wildcat', 'cat', '黃斑山貓', '山貓', '貓'],
      desc: '一隻比家貓大上兩圈的山貓，土黃色的皮毛上散著深褐斑點，耳尖豎著兩撮黑毛。牠把塌了的焙茶屋當成窩，白天蜷在茶樹叢裡打盹，一雙琥珀色的眼睛卻始終半睜著。',
      gender: 'female',
      level: 33,
      flags: ['animal'],
      skills: { unarmed: 33, dodge: 33, parry: 26 },
      chat: { chance: 0.02, lines: ['*在茶樹枝上磨了磨爪子，抖落一片乾枯的老葉。', '*伏低身子，尾巴尖一下一下地拍著地面。'] },
      attackMsgs: ['$N從茶叢裡無聲撲出，前爪抓向$n的$l！', '$N弓背一躍，尖牙咬向$n的$l！', '$N一個翻身，後爪狠狠蹬在$n的$l上！'],
    },

    'tr-road-cutpurse': {
      id: 'tr-road-cutpurse',
      name: '剪徑毛賊',
      ids: ['road bandit', 'bandit', '剪徑毛賊', '毛賊', '賊'],
      desc: '一個瘦得像竹竿的漢子，臉上抹著鍋灰，頭上胡亂纏著一條破布巾。他整天蹲在驛亭殘柱後頭，專等落單的行商路過，跳出來吆喝要買路錢，見對方不好惹便拔腿就跑。',
      gender: 'male',
      level: 38,
      flags: [],
      skills: { unarmed: 38, dodge: 38, parry: 30 },
      chat: { chance: 0.02, lines: ['*蹲在殘柱後頭，探出半個腦袋打量你的錢袋。', '*把破布巾往下拉了拉，粗著嗓子咳了一聲。'] },
      attackMsgs: ['$N從殘柱後頭跳出，一腳踹向$n的$l！', '$N抄起一把碎石，劈頭蓋臉砸向$n的$l！', '$N使個下三濫的絆子，趁勢一拳搗在$n的$l上！'],
      drops: [{ item: 'common/salve', chance: 0.2 }],
    },

    'tr-bamboo-viper': {
      id: 'tr-bamboo-viper',
      name: '竹節青蛇',
      ids: ['bamboo viper', 'viper', 'snake', '竹節青蛇', '青蛇', '蛇'],
      desc: '一條通體翠綠的長蛇，每隔數寸便有一圈淡白環紋，盤在竹竿上活像一截竹節，不湊近根本看不出來。牠的頭呈三角形，吐信時嘶嘶作響，牙尖上總掛著一滴淡黃的毒液。',
      gender: 'female',
      level: 43,
      flags: ['animal'],
      skills: { unarmed: 43, dodge: 43, parry: 34 },
      chat: { chance: 0.02, lines: ['*纏在竹竿上一動不動，只有蛇信偶爾吐出又縮回。', '*沿著竹竿緩緩滑下，鱗片擦過竹皮，沙沙輕響。'] },
      attackMsgs: ['$N猛地從竹枝上彈射而出，一口咬向$n的$l！', '$N身子一捲，纏住$n的$l狠狠收緊！', '$N昂首吐信，冷不防噬向$n的$l！'],
    },

    'tr-deserter': {
      id: 'tr-deserter',
      name: '逃營潰卒',
      ids: ['deserter', 'soldier', '逃營潰卒', '潰卒', '逃兵'],
      desc: '一個身穿破舊號衣的漢子，胸前的營號被他自己用刀刮掉了，鬍子拉碴，眼窩深陷。他從邊關一路逃回江南，不敢回鄉，只好躲進這座廢寨，聽見一點風吹草動就握緊拳頭跳起身來。',
      gender: 'male',
      level: 48,
      flags: [],
      skills: { unarmed: 48, dodge: 48, parry: 38 },
      chat: { chance: 0.02, lines: ['*蹲在灰燼旁烤著一個乾癟的山芋，不時警覺地抬頭四望。', '*低聲咒罵著什麼，把破號衣的領子拉得更高了些。'] },
      attackMsgs: ['$N使出軍中練就的蠻橫拳腳，一拳轟向$n的$l！', '$N低頭撞上前來，肩膀狠狠頂在$n的$l上！', '$N一把揪住$n，膝蓋猛頂$n的$l！'],
      drops: [{ item: 'common/salve', chance: 0.2 }],
    },

    'tr-maple-wolf': {
      id: 'tr-maple-wolf',
      name: '赤鬣孤狼',
      ids: ['red-maned wolf', 'wolf', '赤鬣孤狼', '孤狼', '狼'],
      desc: '一頭離群獨行的大狼，頸後一叢鬣毛帶著鐵鏽般的赤紅，和滿山楓葉一個顏色，伏在落葉裡幾乎看不見。牠左耳缺了一角，肋下留著一道舊疤，眼神冷靜得不像野獸，倒像在盤算什麼。',
      gender: 'male',
      level: 53,
      flags: ['animal'],
      skills: { unarmed: 53, dodge: 53, parry: 42 },
      chat: { chance: 0.02, lines: ['*伏在落葉堆裡，只有一雙黃眼睛在楓影間閃動。', '*仰頭朝遠山低嗥一聲，卻始終沒有同伴回應。'] },
      attackMsgs: ['$N從落葉中暴起，獠牙直取$n的$l！', '$N繞到$n身側，一口撕向$n的$l！', '$N前爪按地一撲，將全身重量壓向$n的$l！'],
    },

    'tr-moss-stone-sprite': {
      id: 'tr-moss-stone-sprite',
      name: '苔衣石精',
      ids: ['moss stone sprite', 'sprite', 'stone', '苔衣石精', '石精'],
      desc: '一塊半人高的溪石，渾身裹著墨綠苔衣，石面上天然生著兩個凹坑，像一對深陷的眼窩。它平時一動也不動，混在亂石堆裡，有人走近才會緩緩站起，石縫間不住滲出冰冷的溪水。',
      gender: 'none',
      level: 58,
      flags: [],
      skills: { unarmed: 58, dodge: 58, parry: 46 },
      chat: { chance: 0.02, lines: ['*石縫裡滴下一串水珠，發出空洞的滴答聲。', '*慢吞吞地轉過身來，身上的青苔簌簌抖落。'] },
      attackMsgs: ['$N掄起石塊般的手臂，沉沉砸向$n的$l！', '$N整個身子撞了過來，碾向$n的$l！', '$N石縫一張，噴出一股冰寒的溪水打在$n的$l上！'],
    },

    'tr-black-bear': {
      id: 'tr-black-bear',
      name: '黑鬃山熊',
      ids: ['black bear', 'bear', '黑鬃山熊', '山熊', '熊'],
      desc: '一頭站起來比人還高的大黑熊，背脊上一道鬃毛又粗又硬，胸口一彎月牙形的白毛。牠常在松樹上蹭癢、刨松脂吃，掌上黏滿松香，一掌拍在樹幹上就是一聲悶響，松針簌簌直落。',
      gender: 'male',
      level: 63,
      flags: ['animal'],
      skills: { unarmed: 63, dodge: 63, parry: 50 },
      chat: { chance: 0.02, lines: ['*抱著一棵老松使勁蹭背，蹭得整棵樹都在搖晃。', '*舔著掌上的松脂，鼻子裡發出滿足的呼嚕聲。'] },
      attackMsgs: ['$N人立而起，一掌拍向$n的$l！', '$N張開大口，狠狠咬向$n的$l！', '$N猛衝上前，一身蠻力撞向$n的$l！'],
    },

    'tr-shrine-witch': {
      id: 'tr-shrine-witch',
      name: '野廟妖巫',
      ids: ['shrine witch', 'witch', '野廟妖巫', '妖巫', '巫婆'],
      desc: '一個披頭散髮的婦人，身上裹著碎布拼成的法衣，脖子上掛滿獸牙與銅鈴。她自稱能通山鬼，在野廟裡設壇作法，哄騙山下村民送來雞鴨供品，一雙枯瘦的手上沾滿洗不掉的硃砂。',
      gender: 'female',
      level: 68,
      flags: [],
      skills: { unarmed: 68, dodge: 68, parry: 54 },
      chat: { chance: 0.02, lines: ['*搖著頸上的銅鈴，嘴裡念念有詞，聲音忽高忽低。', '*用指尖蘸了雞血，在牆上又添了一道歪斜的符紋。'] },
      attackMsgs: ['$N尖叫一聲，十根長指甲抓向$n的$l！', '$N揚起一把香灰迷住$n的眼，趁勢一掌拍在$n的$l上！', '$N搖響銅鈴，枯瘦的手肘狠狠撞向$n的$l！'],
      drops: [{ item: 'common/salve', chance: 0.2 }],
    },

    'tr-ridge-tiger': {
      id: 'tr-ridge-tiger',
      name: '斑斕山虎',
      ids: ['mountain tiger', 'tiger', '斑斕山虎', '山虎', '老虎', '虎'],
      desc: '一頭身長丈餘的猛虎，金黃的皮毛上綴滿墨黑條紋，額上的紋路擠成一團，像個歪斜的字。牠把整道山嶺當成自己的地盤，每日沿著亂石巡行一圈，所過之處，連山鴉都不敢出聲。',
      gender: 'male',
      level: 73,
      flags: ['animal'],
      skills: { unarmed: 73, dodge: 73, parry: 58 },
      chat: { chance: 0.02, lines: ['*趴在一塊大石上曬太陽，尾巴尖懶洋洋地甩動。', '*低頭嗅了嗅石縫裡的獸骨，喉嚨裡滾出一串悶雷似的低吼。'] },
      attackMsgs: ['$N一聲咆哮從石後撲出，巨掌拍向$n的$l！', '$N長尾橫掃，鋼鞭似地抽中$n的$l！', '$N張開血盆大口，咬向$n的$l！'],
    },

    'tr-pool-python': {
      id: 'tr-pool-python',
      name: '墨鱗潭蟒',
      ids: ['pool python', 'python', 'serpent', '墨鱗潭蟒', '潭蟒', '蟒'],
      desc: '一條水桶粗細的巨蟒，鱗片黑得發亮，盤在潭邊時一圈疊著一圈，看不出究竟有多長。牠常年泡在寒潭裡，身子冰涼如鐵，一雙眼睛泛著幽幽綠光，吐出的蛇信足有一尺來長。',
      gender: 'female',
      level: 78,
      flags: ['animal'],
      skills: { unarmed: 78, dodge: 78, parry: 62 },
      chat: { chance: 0.02, lines: ['*半截身子沉在潭水裡，水面只露出兩點綠光。', '*緩緩盤緊身軀，鱗片摩擦石壁，發出刺耳的沙沙聲。'] },
      attackMsgs: ['$N從潭中暴起，巨口咬向$n的$l！', '$N粗大的身軀一甩，重重砸在$n的$l上！', '$N一圈圈纏上$n，死命勒緊$n的$l！'],
    },

    'tr-one-leg-imp': {
      id: 'tr-one-leg-imp',
      name: '獨腳山魈',
      ids: ['mountain imp', 'imp', '獨腳山魈', '山魈'],
      desc: '一個佝僂的怪物，只生一條粗壯的腿，腳掌反著長，全身披著灰黑長毛，臉孔卻像個皺巴巴的老人。它能單腿在木樁間跳躍如飛，夜裡學人哭笑，引過路客回頭張望，再一把推下深淵。',
      gender: 'none',
      level: 83,
      flags: [],
      skills: { unarmed: 83, dodge: 83, parry: 66 },
      chat: { chance: 0.02, lines: ['*蹲在木樁頂上，學著人聲嘻嘻笑了兩聲。', '*單腿一蹬，輕飄飄地跳到另一根木樁上，回頭望著你。'] },
      attackMsgs: ['$N單腿一蹬撲了過來，長爪抓向$n的$l！', '$N怪笑一聲，反長的腳掌狠狠踹向$n的$l！', '$N借著崖風一躍而起，從頭頂撲落，撞向$n的$l！'],
    },

    'tr-snow-leopard': {
      id: 'tr-snow-leopard',
      name: '雪嶺白豹',
      ids: ['snow leopard', 'leopard', '雪嶺白豹', '白豹', '豹'],
      desc: '一頭毛色灰白的大豹，身上綴著煙灰色的環斑，長尾粗得像一條毛圍巾，伏在雪裡便與山岩融為一體。牠在這片絕頂上獨來獨往，從不浪費一分力氣，出手卻快得叫人來不及眨眼。',
      gender: 'female',
      level: 88,
      flags: ['animal'],
      skills: { unarmed: 88, dodge: 88, parry: 70 },
      chat: { chance: 0.02, lines: ['*把長尾圍在身前，伏在巨岩下靜靜地望著你。', '*抖了抖身上的積雪，無聲無息地換了一個位置。'] },
      attackMsgs: ['$N從雪中無聲躍起，利爪劃過$n的$l！', '$N身形一閃繞到$n背後，一口咬向$n的$l！', '$N在岩上一蹬，凌空撲落，壓向$n的$l！'],
    },

    'gate-guard': {
      name: '臨安城門兵',
      title: '臨安城門',
      ids: ['gate guard', 'linan guard', '臨安城門兵', '城門兵', '守門兵'],
      desc: '一名披著半舊皮甲、手持長槍的臨安城門兵，正倚著門洞曬太陽。他見慣了江湖人來人往，對每一個進城的佩劍客都要多看一眼。',
      gender: 'male',
      level: 28,
      flags: ['guard', 'nokill'],
      ask: {
        '臨安|告示': '城門上的告示寫著：臨安城內禁止鬥毆，違者送官。往北是臨安大街，往南出城是城隍廟亭；城東有條小路，通到江畔蘆蕩。',
        '黑木崖|東方不敗|江湖': '城裡都在傳黑木崖最近不太平。你要打聽消息，往北去春風樓或武林廣場，那裡人多口雜。',
      },
      chat: { chance: 0.02, lines: ['*把長槍往地上一頓。', '進城可以，兵器收好。', '臨安城好久沒這麼熱鬧了。'] },
    },

    'pastry-vendor': {
      name: '陳阿婆',
      title: '臨安糕點攤',
      ids: ['pastry vendor', 'vendor', '陳阿婆', '阿婆', '糕點攤', '糕點婆婆'],
      desc: '臨安大街轉角處擺著一副竹擔，擔上蒸籠層層疊疊，飄出桂花糕與肉包子的甜香。守攤的陳阿婆頭髮全白了，手腳卻利索，見人經過便笑咪咪地掀開籠蓋。',
      gender: 'female',
      level: 5,
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['common/dumpling', 'common/bread', 'common/waterskin'] },
      ask: {
        '臨安|大街|春風樓': '這條是臨安大街，北邊通武林廣場，南邊出城門，西邊是春風樓，東邊打鐵鋪。春風樓的店小二手藝好，我這老婆子只會蒸包子。',
        '糕點|包子|桂花糕': '桂花糕是今早現蒸的，還溫著呢。要走長路就多帶幾個包子，肚子飽了才有力氣。',
      },
      chat: { chance: 0.02, lines: ['*掀開蒸籠蓋子，一團白氣迎面冒起。', '熱包子、剛出籠的熱包子！', '年輕人，走路慢點，別撞翻了我的擔子。'] },
    },

    'meizhuang-steward': {
      name: '梅莊老僕 梅福', title: '梅莊・守門老僕', ids: ['mei fu', 'meizhuang steward', '梅福', '梅莊老僕'], gender: 'male', level: 120,
      desc: '在梅莊守了四十年的老僕，背有些駝，臉上總帶著和氣的笑。他認得每一位來訪的客人，也認得每一株老梅開花的時辰；問起莊中四位莊主，他只說「四位老爺各有各的雅興」。',
      flags: ['nokill'], skills: { unarmed: 120, force: 120, dodge: 100, parry: 100 }, enable: { unarmed: 'unarmed', force: 'force' },
      chat: { chance: 0.05, lines: ['四位莊主就在中庭東西兩側與北面迴廊，客人請隨意。', '湖底地牢年久失修，客人還是別往畫閣的暗門去。'] },
      ask: { '梅莊|江南四友|四位莊主': '四位莊主分別愛琴、棋、書、畫，分別住在琴室、棋軒、書齋與畫閣。客人若是為琴棋書畫而來，可得先拿出點真本事。' },
    },

    'meizhuang-maid': {
      name: '梅莊侍女 梅香', title: '梅莊・侍女', ids: ['mei xiang', 'meizhuang maid', '梅香', '梅莊侍女'], gender: 'female', level: 90,
      desc: '梳著雙環髻的小侍女，手中端著一只青瓷茶盤，見了客人便抿嘴一笑。她說莊中四位莊主脾氣各異，唯有對真正懂行的人才會放下架子。',
      flags: ['nokill'], skills: { unarmed: 90, force: 90, dodge: 85, parry: 80 }, enable: { unarmed: 'unarmed', force: 'force' },
      chat: { chance: 0.05, lines: ['客人請用茶，這是我家莊主最愛的明前龍井。', '琴室在東邊月洞門那頭，棋軒在西邊；書齋與畫閣要從北面迴廊過去。'] },
    },

    'huangzhonggong': {
      name: '黃鍾公', title: '梅莊・琴棋書畫・琴', ids: ['huang zhonggong', 'huangzhonggong', '黃鍾公', '琴癡'], gender: 'male', level: 210,
      desc: '枯瘦如竹的老者，雙目微闔，懷中抱一張烏黑古琴。他自稱「琴癡」，一生只奉琴為師，琴音可柔可剛，據說一曲《廣陵散》能令聽者氣血翻湧；談起琴理時眼神凌厲，半點不肯讓人。',
      flags: ['spar'], skills: { unarmed: 190, sword: 210, force: 210, dodge: 180, parry: 190 }, enable: { sword: 'sword', parry: 'sword', force: 'force' },
      chat: { chance: 0.04, lines: ['琴者，心也；心不正則音不正。', '莊主以琴會友，客人若只為探聽，便請回吧。'] },
      ask: { '琴|梅莊|書畫|四友': '老夫黃鍾公，梅莊四友之首。你若想見莊主，先過老夫這張琴；琴音一起，你可別被震出琴室去。' },
    },

    'heibaizi': {
      name: '黑白子', title: '梅莊・琴棋書畫・棋', ids: ['heibaizi', 'heibai zi', '黑白子', '棋癡'], gender: 'male', level: 215,
      desc: '面白無鬚的中年人，一雙眼睛黑白分明，像是永遠在盯棋盤。他常年穿一件黑白陰陽道袍，手指修長，指間總拈著一枚棋子轉個不停；據說他為了鑽研一局珍瓏，曾七日七夜不眠不休。',
      flags: ['spar'], skills: { unarmed: 200, sword: 215, force: 215, dodge: 185, parry: 200 }, enable: { sword: 'sword', parry: 'sword', force: 'force' },
      chat: { chance: 0.04, lines: ['一子錯，滿盤皆輸。', '世上沒有解不開的棋局，只有不肯多想的人。'] },
      ask: { '棋|梅莊|黑白子|棋局': '棋盤就在眼前，莊主若要考你，便看你能不能看見那片棄子裡的劫。你若能破這局，黑白子自當讓路。' },
    },

    'tubi-weng': {
      name: '禿筆翁', title: '梅莊・琴棋書畫・書', ids: ['tubi weng', 'tubiweng', '禿筆翁', '書癡'], gender: 'male', level: 205,
      desc: '身材矮胖的中年漢子，頭頂微禿，手指與衣袖上沾滿墨漬。他左手拎著一只大酒葫蘆，右手提一支比尋常毛筆大了三倍的禿筆，說起書法便眉飛色舞，寫到興起時連字帶人一起倒在酒罈裡。',
      flags: ['spar'], skills: { unarmed: 195, sword: 205, force: 205, dodge: 175, parry: 190 }, enable: { sword: 'sword', parry: 'sword', force: 'force' },
      chat: { chance: 0.04, lines: ['字如其人，筆正則心正；你瞧我這筆，禿是禿了點，氣勢可半點不禿！', '老禿我喝醉了寫的字，比清醒時還好看三分。'] },
      ask: { '書|梅莊|禿筆翁|字|琴棋書畫': '莊主留了一幅字在書齋，說要看得懂的人才配進畫閣。老禿我練了四十年，也只敢說看懂了一半；你若真有膽，便去書齋試試。' },
    },

    'danqing-sheng': {
      name: '丹青生', title: '梅莊・琴棋書畫・畫', ids: ['danqing sheng', 'danqingsheng', '丹青生', '畫癡'], gender: 'male', level: 200,
      desc: '白衣胜雪的年輕人，面如冠玉，腰間掛著一只裝滿朱砂與石青的錦囊。他最愛的便是畫，畫山水、畫花鳥、畫人，筆下無所不精；據說他曾為畫一幅《湖心樓閣圖》在梅莊湖上坐了三天三夜，只為等一場恰到好處的煙雨。',
      flags: ['spar'], skills: { unarmed: 190, sword: 200, force: 200, dodge: 185, parry: 185 }, enable: { sword: 'sword', parry: 'sword', force: 'force' },
      chat: { chance: 0.04, lines: ['畫畫最忌拘泥形似，要畫出那口氣、那股神。', '你瞧湖心那座樓閣，我畫了十遍，總覺得少了點什麼。'] },
      ask: { '畫|梅莊|丹青生|山水|琴棋書畫': '畫閣裡掛著我一幅舊作，畫中湖心樓閣沒有題名；莊主說，誰能看出那樓閣為何是朱砂色的，誰就能進湖底地牢。你若有這個眼力，不妨來瞧瞧。' },
    },

    'renwo-xing': {
      name: '任我行', title: '日月神教・前教主', ids: ['ren wo xing', 'renwoxing', '任我行', '任教主'], gender: 'male', level: 270,
      desc: '披頭散髮的高大老者，身上的衣衫破爛卻仍掩不住那股睥睨天下的氣勢。他被囚在梅莊湖底地牢多年，手腳雖有舊傷，雙掌卻依然厚實如鐵；說起「吸星大法」時，眼中會亮起一種令人心驚的光。',
      flags: ['spar'], skills: { unarmed: 270, force: 270, dodge: 235, parry: 250, sword: 220 }, enable: { unarmed: 'unarmed', parry: 'parry', force: 'force' },
      chat: { chance: 0.03, lines: ['任我行縱橫江湖數十年，從未服過誰！', '小子，你若能接我三掌，我便把這畢生所學傳你。'] },
      ask: { '任我行|梅莊|地牢|吸星大法|東方不敗': '東方不敗？那廝不過是撿了本殘缺的《葵花寶典》！老夫的吸星大法才是天下第一——你若能勝老夫一招半式，老夫便認你是個人物。' },
    },

    'xiangyang-neighbor': {
      name: '向陽巷老鄰 陳伯', title: '向陽巷・老鄰', ids: ['chen bo', 'xiangyang neighbor', '陳伯', '向陽巷老鄰'], gender: 'male', level: 80,
      desc: '在向陽巷住了一輩子的老漢，臉上的皺紋像巷口的石板一樣深。他每天都會在巷口坐上一會兒，看著那戶掛白燈籠的老宅發呆，偶爾嘆一口氣，像是在等一個不會回來的人。',
      flags: ['nokill'], skills: { unarmed: 80, force: 80, dodge: 70, parry: 70 }, enable: { unarmed: 'unarmed' },
      chat: { chance: 0.06, lines: ['那晚福威鏢局的血流了一整夜，巷口的石板洗了三天才洗出本色。', '林家的少鏢頭命大，可這老宅，怕是再也回不到從前了。'] },
      ask: { '福威|林家|向陽巷|林平之|秘譜': '福威鏢局林老爺一世英雄，卻為了一本辟邪劍譜落得滿門遭殃。少鏢頭就在巷尾老宅裡；你若能替他討回這個公道，陳伯給你磕頭。' },
    },

    'lin-pingzhi': {
      name: '福威少鏢頭 林平之', title: '福威鏢局・少鏢頭', ids: ['lin pingzhi', 'linpingzhi', '林平之', '福威少鏢頭'], gender: 'male', level: 120,
      desc: '身穿素白孝服的年輕人，面容清秀卻帶著一股與年紀不相稱的陰鬱。他腰間懸著一柄家傳的辟邪劍，指節因用力而微微發白；自林家遭劫後，他日日夜夜守在老宅裡，只等一個能替他主持公道的人。',
      flags: ['nokill', 'spar'], skills: { sword: 120, force: 120, dodge: 105, parry: 110 }, enable: { sword: 'sword', parry: 'sword', force: 'force' },
      chat: { chance: 0.03, lines: ['林家的血債，總有一天要有人來還。', '這柄辟邪劍是爹留下的，我不能讓它落在余滄海那種人手裡。'] },
      ask: { '辟邪|秘譜|林家|余滄海|向陽巷': '那夜青城派余滄海帶人闖進我家，逼問《辟邪劍譜》的下落。劍譜早已被爹藏在老宅一處暗格，余滄海不死心，至今還在附近徘徊……你若肯替我趕走他，林平之終生不忘。' },
    },

    'ping-yizhi': {
      name: '神醫 平一指', title: '黃河老祖・神醫', ids: ['ping yizhi', 'pingyizhi', '平一指', '神醫'], gender: 'male', level: 160,
      desc: '面色蠟黃的中年人，十根手指修長纖細，右手拇指與食指之間戴著一枚銅戒。他醫術通神，脾氣卻古怪得很，常說「醫一人，殺一人」，自稱醫好的人若沒殺夠，便是壞了自己的規矩；不過向陽巷一帶的窮苦百姓，倒不少受過他的恩惠。',
      flags: ['nokill'], skills: { unarmed: 160, force: 160, dodge: 130, parry: 140 }, enable: { unarmed: 'unarmed', force: 'force' },
      chat: { chance: 0.05, lines: ['你脈象還算平穩，就是氣血有點虧，少熬點夜。', '我這雙手只救人，不殺人——至少今天不殺。'] },
      ask: { '醫|傷|毒|治療|平一指': '受了傷就坐下來讓我看看。江湖上打打殺殺的事我懶得管，不過你若在向陽巷附近傷重難行，可以來找我。' },
    },

    'yu-canghai': {
      name: '青城掌門 余滄海', title: '青城派・掌門', ids: ['yu canghai', 'yucanghai', '余滄海', '青城掌門'], gender: 'male', level: 170,
      desc: '身材瘦小、面容陰鷙的中年人，穿著一襲洗得發亮的青城派道袍，腰間懸著一柄窄長的松紋劍。他笑起來嘴角只動一邊，眼神像兩條冰冷的蛇；據說他為了《辟邪劍譜》佈局多年，不惜血洗福威鏢局。',
      flags: ['spar'], skills: { sword: 170, force: 170, dodge: 140, parry: 150 }, enable: { sword: 'sword', parry: 'sword', force: 'force' },
      chat: { chance: 0.04, lines: ['青城派的松紋劍，可不是擺著好看的。', '林家那本辟邪劍譜，遲早是我余滄海的囊中之物。'] },
      ask: { '辟邪|福威|林平之|向陽巷': '哼，林平之那小子躲在老宅裡，以為我余滄海不敢進來？老夫只是不想被人說欺負晚輩。你若識相，就別插手青城派的事。' },
    },

    'tian-boguang': {
      name: '田伯光', title: '萬里獨行・採花賊', ids: ['tian boguang', 'tianboguang', '田伯光', '萬里獨行'], gender: 'male', level: 150,
      desc: '身形高大、濃眉闊口的漢子，背上負著一柄比普通單刀寬上許多的快刀，腰間卻掛著一只酒葫蘆與一枝折下的野花。他自稱「萬里獨行」，平生最愛兩件事：喝酒與快刀，嘴上沒個正經，刀卻快得驚人。',
      flags: ['spar'], skills: { blade: 150, force: 150, dodge: 130, parry: 135 }, enable: { blade: 'blade', parry: 'blade', force: 'force' },
      chat: { chance: 0.04, lines: ['刀快不如酒快，酒快不如我田伯光跑得快！', '五霸岡上風大，適合喝酒，也適合試刀。'] },
      ask: { '五霸岡|刀|田伯光|飲酒': '五霸岡的風景不錯，就是石頭上的刀痕太多，看得人手癢。你要不要陪田某過兩招？點到為止，輸了請我喝酒。' },
    },

    'mu-gaofeng': {
      name: '木高峰', title: '塞北明駝', ids: ['mu gaofeng', 'mugaofeng', '木高峰', '塞北明駝'], gender: 'male', level: 190,
      desc: '身材矮胖、背負一只巨大駝囊的怪人，走路時囊中發出叮叮噹噹的鐵器聲。他臉上總掛著一副熱絡的笑，袖中卻藏著一對喂了劇毒的寒鐵短刺；江湖人稱「塞北明駝」，最擅長的便是在人背後遞刀子。',
      flags: ['spar'], skills: { unarmed: 190, blade: 180, force: 190, dodge: 150, parry: 160 }, enable: { unarmed: 'unarmed', parry: 'parry', force: 'force' },
      chat: { chance: 0.04, lines: ['嘿嘿，小兄弟面生得很，要不要駝某替你算一卦？', '岡頂風大，站穩了，別被吹下去。'] },
      ask: { '五霸岡|辟邪|福威|木高峰': '余滄海那老小子想吃獨食，駝某可不答應。你說林家的劍譜？嘿嘿，誰先找到算誰的。' },
    },

    'vault-guard': {
      name: '密庫守衛 鐵面人', title: '皇城密庫・守衛', ids: ['tie mian ren', 'vault guard', '鐵面人', '密庫守衛'], gender: 'male', level: 200,
      desc: '臉覆一張生鐵面具的高大衛士，只露出一雙毫無感情的眼睛。他杵著一柄比人還高的斬馬刀立在甬道中央，呼吸沉穩得像一截石柱；據說他從不開口，只認令牌與命令。',
      flags: ['spar'], skills: { blade: 200, force: 200, dodge: 160, parry: 180 }, enable: { blade: 'blade', parry: 'blade', force: 'force' },
      chat: { chance: 0.03, lines: ['*鐵面具下傳來沉悶的一聲：「令牌。」', '*斬馬刀在地面輕輕一頓，石屑四濺。'] },
    },

    'vault-captain': {
      name: '密庫統領 鐵衣侯', title: '皇城密庫・統領', ids: ['tie yi hou', 'vault captain', '鐵衣侯', '密庫統領'], gender: 'male', level: 300,
      desc: '身披玄鐵重甲的統領，腰間掛著一枚皇城密庫的玄鐵令牌，眉目冷硬如刀削。他一手按著腰間長刀，一手負在身後，看著你的眼神像是在看一件已經被標好價的貨物；能在這藏寶密室守到今日，靠的從來不是運氣。',
      flags: ['spar'], skills: { blade: 300, sword: 280, force: 300, dodge: 240, parry: 270 }, enable: { blade: 'blade', parry: 'blade', force: 'force' },
      chat: { chance: 0.03, lines: ['密庫重地，擅入者死。', '候爺的客人，也得按規矩來。'] },
      ask: { '密庫|童貫|皇城|陰陽雙璧': '童貫童大人？他不在密庫裡；你若想找他，得往黑木崖崖頂去。密庫裡只有候爺守著，還有滿室的舊帳。' },
    },

  },

  items: {
    'wild-goose-sabre': {
      name: '雁翎刀',
      ids: ['wild goose sabre', 'sabre', 'blade', '雁翎刀', '刀'],
      unit: '把',
      desc: '刀身窄長微翹如雁翎，龍門鏢局打鐵鋪精工鍛造。',
      type: 'weapon',
      weapon: { skill: 'blade', damage: 19 },
      value: 1300,
      weight: 4,
    },
    'azure-steel-sword': {
      name: '青鋼劍',
      ids: ['azure steel sword', 'sword', '青鋼劍', '劍'],
      unit: '柄',
      desc: '九回淬火的青鋼長劍，彈之錚然有聲，名門弟子常佩之劍。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 22 },
      value: 2200,
      weight: 3,
    },
    'chain-mail': {
      name: '鎖子甲',
      ids: ['chain mail', 'mail', 'armor', '鎖子甲', '甲'],
      unit: '件',
      desc: '三千六百鐵環相扣編成的輕便護甲。',
      type: 'armor',
      armor: { slot: 'body', ac: 10 },
      value: 2000,
      weight: 7,
    },
    'ghost-sabre': {
      name: '鬼頭刀',
      ids: ['ghost sabre', 'sabre', 'blade', '鬼頭刀', '刀'],
      unit: '把',
      desc: '柄端鑄著鬼頭的厚背砍刀，日月神教教眾制式兵刃。',
      type: 'weapon',
      weapon: { skill: 'blade', damage: 16 },
      value: 500,
      weight: 5,
    },
    'blood-red-blade': {
      name: '血紅刀',
      ids: ['blood red blade', 'blade', 'sword', '血紅刀', '刀'],
      unit: '把',
      desc: '再戰江湖黑風寨二頭目李艷紅的成名兵器，刀身泛著暗紅血光，出招疾如狂風。',
      type: 'weapon',
      weapon: { skill: 'blade', damage: 24 },
      value: 2600,
      weight: 4,
    },
    'steel-whip': {
      name: '九節鋼鞭',
      ids: ['steel whip', 'whip', '九節鋼鞭', '鋼鞭', '鞭'],
      unit: '條',
      desc: '九節精鋼相連的長鞭，日月旗使佩兵。',
      type: 'weapon',
      weapon: { skill: 'whip', damage: 18 },
      value: 900,
      weight: 4,
    },
    'chief-sabre': {
      name: '虎頭金刀',
      ids: ['tiger head sabre', 'sabre', 'blade', '虎頭金刀', '金刀', '刀'],
      unit: '把',
      desc: '刀背鍍金、護手鑄虎頭的沉重長刀，楊蓮亭佩兵。',
      type: 'weapon',
      weapon: { skill: 'blade', damage: 24 },
      value: 2600,
      weight: 6,
    },
    'tiger-gauntlets': {
      name: '白虎鐵爪套',
      ids: ['tiger gauntlets', 'gauntlets', '白虎鐵爪套', '鐵爪套', '爪套'],
      unit: '副',
      desc: '精鐵指套，護手沉重堅固。',
      type: 'armor',
      armor: { slot: 'hands', ac: 4 },
      value: 1800,
      weight: 2,
    },
    'soul-needle': {
      name: '定魂繡針',
      ids: ['soul needle', 'needle', '定魂繡針', '繡針', '針'],
      unit: '枚',
      desc: '細若牛毛的繡花針，尾穿紅線，乃東方不敗以《葵花寶典》御使的天下第一利器。',
      type: 'weapon',
      weapon: { skill: 'unarmed', damage: 27 },
      value: 3900,
      weight: 1,
    },
    'crimson-robe': {
      name: '緋雲錦袍',
      ids: ['crimson robe', 'robe', '緋雲錦袍', '錦袍', '袍'],
      unit: '件',
      desc: '繡著並蒂牡丹的緋紅錦袍，內縫金縷，刀劍難傷。',
      type: 'armor',
      armor: { slot: 'body', ac: 13 },
      value: 3800,
      weight: 2,
    },
    'sun-moon-badge': {
      name: '日月令牌',
      ids: ['sun moon badge', 'badge', '日月令牌', '令牌'],
      unit: '面',
      desc: '鑄著紅日白月的黑鐵令牌。',
      type: 'misc',
      value: 150,
      weight: 1,
    },
    'secret-letter': {
      name: '神教密函',
      ids: ['secret letter', 'letter', '神教密函', '密函', '信'],
      unit: '封',
      desc: '壓著日月火漆的密函，詳列神教收買各派叛徒的名單，排在首位的赫然是華山掌門「岳不群」。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },
    'shaolin-token': {
      name: '少林羅漢令',
      ids: ['shaolin token', 'token', '少林羅漢令', '羅漢令', '令牌'],
      unit: '面',
      desc: '方證大師親授的古銅羅漢令，見令如見少林方丈。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },
    'huashan-token': {
      name: '華山劍令',
      ids: ['huashan token', 'token', '華山劍令', '劍令', '令牌'],
      unit: '面',
      desc: '青玉雕成的華山劍令，自岳不群身上奪回的華山信物。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },
    'bamboo-token': {
      name: '聖姑竹符',
      ids: ['bamboo token', 'token', '聖姑竹符', '竹符'],
      unit: '枚',
      desc: '任盈盈親手刻製的青竹符牌，日月神教上下見之皆遵聖姑號令。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },

    // ---------- 五嶽劍派：嵩山、泰山、恆山、衡山、華山正氣堂物品 ----------
    'songyang-sword': {
      name: '嵩陽劍',
      ids: ['songyang sword', 'sword', '嵩陽劍', '劍'],
      unit: '柄',
      desc: '劍身比尋常長劍寬上半指，劍脊鑄著一道起伏的山稜紋，揮動時沉而不滯。這是嵩山派掌門的佩劍，劍鋒常年帶著一股淡淡的寒意。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 30 },
      value: 6000,
      weight: 3,
    },

    'frost-robe-songshan': {
      name: '寒冰勁裝',
      ids: ['frost robe', 'robe', '寒冰勁裝', '勁裝'],
      unit: '件',
      desc: '深灰色的貼身勁裝，內襯縫進細密的冰蠶絲，摸上去微微發涼。運功時寒氣會沿著衣紋散開，替主人化去不少外來的勁力。',
      type: 'armor',
      armor: { slot: 'body', ac: 14 },
      value: 5500,
      weight: 3,
    },

    // ---------- 笑傲江湖原著人物兵器、服飾與道具 ----------
    'huashan-longsword': {
      name: '華山青鋼劍',
      ids: ['huashan longsword', 'sword', '華山青鋼劍', '長劍', '劍'],
      unit: '柄',
      desc: '華山派制式青鋼長劍，劍身輕靈修長、刃口寒光隱現。令狐沖浪跡江湖時常以此等尋常利劍使出獨孤九劍，破盡天下劍招。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 26 },
      value: 3200,
      weight: 3,
    },
    'huashan-blue-robe': {
      name: '華山青衫',
      ids: ['huashan robe', 'robe', '華山青衫', '青衫', '長袍'],
      unit: '件',
      desc: '青色細布縫製的儒雅長衫，衣袂輕盈、裁剪合身，乃華山門人行走江湖常著之服。',
      type: 'armor',
      armor: { slot: 'body', ac: 11 },
      value: 2400,
      weight: 2,
    },
    'linghu-gourd': {
      name: '朱紅酒葫蘆',
      ids: ['red wine gourd', 'gourd', '朱紅酒葫蘆', '酒葫蘆', '葫蘆'],
      unit: '個',
      desc: '漆成朱紅色的腰間大酒葫蘆，拔開軟木塞便飄出濃烈酒香，據說裝過春風樓燒刀子、關外白酒與五寶花蜜酒。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 4 },
      value: 2000,
      weight: 1,
    },
    'shenggu-shortsword': {
      name: '聖姑短劍',
      ids: ['shenggu shortsword', 'shortsword', 'sword', '聖姑短劍', '短劍', '劍'],
      unit: '柄',
      desc: '劍身僅二尺餘的精巧短劍，寒芒細膩、輕捷靈動，乃任盈盈上黑木崖及護身時慣用兵刃。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 25 },
      value: 3000,
      weight: 2,
    },
    'black-veil-hat': {
      name: '黑紗斗笠',
      ids: ['black veil hat', 'hat', '黑紗斗笠', '斗笠', '竹笠'],
      unit: '頂',
      desc: '細竹編就的輕巧斗笠，笠沿垂下一圈半透明黑紗，既遮風雨又掩芳容，正是聖姑行走江湖時的裝束。',
      type: 'armor',
      armor: { slot: 'head', ac: 4 },
      value: 2200,
      weight: 1,
    },
    'green-bamboo-dress': {
      name: '綠竹素衣',
      ids: ['green bamboo dress', 'dress', 'robe', '綠竹素衣', '素衣', '羅衫'],
      unit: '件',
      desc: '素雅清麗的淺色羅衫，布料輕柔如煙，領袖隱約透出淡雅竹香。',
      type: 'armor',
      armor: { slot: 'body', ac: 12 },
      value: 2800,
      weight: 2,
    },
    'seven-string-qin': {
      name: '七弦古琴',
      ids: ['seven string qin', 'qin', 'guqin', '七弦古琴', '古琴', '琴'],
      unit: '張',
      desc: '桐木漆成古褐的七弦瑤琴，弦音清越沖淡，可奏《清心普善咒》平息真氣，亦可與洞簫合奏《笑傲江湖》。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 5 },
      value: 3500,
      weight: 3,
    },
    'tianwang-sword': {
      name: '天王長劍',
      ids: ['tianwang sword', 'sword', '天王長劍', '長劍', '劍'],
      unit: '柄',
      desc: '劍身沉穩厚實的三尺精鋼長劍，劍柄纏著耐磨麻繩，向問天孤身涼亭血戰數十好手時便以此等長劍開路。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 27 },
      value: 3600,
      weight: 3,
    },
    'xiang-blue-robe': {
      name: '藍布長衫',
      ids: ['xiang blue robe', 'robe', '藍布長衫', '長衫', '藍衫'],
      unit: '件',
      desc: '耐磨厚實的深藍粗布長衫，下擺尚隱見幾處洗不淨的陳年血漬，透著天王老子桀驁不羈的豪氣。',
      type: 'armor',
      armor: { slot: 'body', ac: 12 },
      value: 2600,
      weight: 2,
    },
    'meizhuang-scroll': {
      name: '梅莊四寶錦囊',
      ids: ['meizhuang scroll', 'scroll', 'pouch', '梅莊四寶錦囊', '錦囊'],
      unit: '只',
      desc: '防水油布襯裡的錦囊，相傳向問天曾以《溪山行旅圖》、《率意帖》、《廣陵散》與《嘔血譜》四件稀世珍寶智破西湖梅莊。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 5 },
      value: 3400,
      weight: 1,
    },
    'shaolin-abbot-kasaya': {
      name: '少林方丈袈裟',
      ids: ['abbot kasaya', 'kasaya', 'robe', '少林方丈袈裟', '袈裟'],
      unit: '件',
      desc: '嵩山少林寺方丈所披的素雅錦邊袈裟，樸實端莊而佛光暗蘊，歷經數代高僧加持。',
      type: 'armor',
      armor: { slot: 'body', ac: 16 },
      value: 6800,
      weight: 3,
    },
    'ebony-prayer-beads': {
      name: '烏木念珠',
      ids: ['ebony prayer beads', 'beads', '烏木念珠', '念珠', '佛珠'],
      unit: '串',
      desc: '一百零八顆沉重溫潤的烏木佛珠，經高僧日夜摩挲已泛出幽光，佩於身畔可定心凝神。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 6 },
      value: 4200,
      weight: 1,
    },
    'shaolin-monk-robe': {
      name: '少林灰布僧袍',
      ids: ['shaolin monk robe', 'monk robe', 'robe', '少林灰布僧袍', '灰布僧袍', '僧袍'],
      unit: '件',
      desc: '粗麻灰布裁成的少林制式僧袍，袖口束緊便於演練拳腳，結實耐磨。',
      type: 'armor',
      armor: { slot: 'body', ac: 10 },
      value: 1800,
      weight: 2,
    },
    'shaolin-shoes': {
      name: '少林布僧鞋',
      ids: ['shaolin shoes', 'shoes', 'boots', '少林布僧鞋', '僧鞋', '布鞋'],
      unit: '雙',
      desc: '千層麻繩納底的灰布僧鞋，腳步踏實穩健，最宜站樁練拳。',
      type: 'armor',
      armor: { slot: 'feet', ac: 3 },
      value: 1000,
      weight: 1,
    },
    'dry-branch-sword': {
      name: '思過崖枯竹枝',
      ids: ['dry branch', 'branch', 'sword', '思過崖枯竹枝', '枯竹枝', '樹枝'],
      unit: '根',
      desc: '風清揚於華山思過崖隨手拾起的一截枯竹枝，看似尋常無奇，灌注劍意卻能詮釋「草木竹石均可為劍」的獨孤九劍至境。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 32 },
      value: 6500,
      weight: 1,
    },
    'jianzong-robe': {
      name: '華山舊青袍',
      ids: ['jianzong robe', 'robe', '華山舊青袍', '舊青袍', '青袍'],
      unit: '件',
      desc: '洗得微微發白的寬大舊青布袍，衣袂沾染華山雲氣，是劍宗前輩隱居思過崖數十載所著。',
      type: 'armor',
      armor: { slot: 'body', ac: 15 },
      value: 5800,
      weight: 2,
    },
    'shaodaozi-wine': {
      name: '春風樓燒刀子',
      ids: ['shaodaozi wine', 'shaodaozi', 'wine', '燒刀子', '酒'],
      unit: '壺',
      desc: '臨安春風樓的招牌烈酒，入口辛辣如刀、回甘滾燙，正是令狐沖最愛滿飲的江湖烈酒。',
      type: 'drink',
      drink: 55,
      uses: 6,
      value: 80,
      weight: 2,
    },
    'three-corpse-antidote': {
      name: '三屍腦神丹解藥',
      ids: ['three corpse antidote', 'antidote', 'pill', '三屍腦神丹解藥', '解藥'],
      unit: '粒',
      desc: '黑木崖每年端午配發的秘製解藥，氣味辛烈，能壓制屍蟲劇毒並迅速提振氣血。',
      type: 'pill',
      pill: { effect: 'hp', amount: 220 },
      value: 350,
      weight: 1,
    },
    'scholar-headscarf': {
      name: '儒生方巾',
      ids: ['scholar headscarf', 'headscarf', 'hat', '儒生方巾', '方巾'],
      unit: '頂',
      desc: '青縐紗裁成的四方儒巾，端莊文雅，正是岳不群平日作飽學宿儒裝扮所戴。',
      type: 'armor',
      armor: { slot: 'head', ac: 3 },
      value: 1400,
      weight: 1,
    },
    'zixia-manual': {
      name: '《紫霞秘笈》',
      ids: ['zixia manual', 'manual', 'book', '紫霞秘笈', '秘笈'],
      unit: '冊',
      desc: '華山派鎮派內功心法《紫霞秘笈》，扉頁題著「華山九功，紫霞第一」，研讀可練成紫霞神功。',
      type: 'book',
      book: { skill: 'zixia-shengong', max: 85 },
      value: 3200,
      weight: 1,
    },
    'bixie-kasaya': {
      name: '辟邪劍譜袈裟',
      ids: ['bixie kasaya', 'bixie', 'manual', '辟邪劍譜袈裟', '辟邪劍譜', '袈裟'],
      unit: '件',
      desc: '從福州向陽巷林家老宅尋出的破舊袈裟，內裡密密麻麻以蠅頭小楷寫滿七十二路《辟邪劍法》要訣，研讀可大幅精進劍法。',
      type: 'book',
      book: { skill: 'sword', max: 90 },
      value: 4500,
      weight: 1,
    },
    'zongguan-jade': {
      name: '總管錦玉佩',
      ids: ['zongguan jade', 'jade', '總管錦玉佩', '玉佩'],
      unit: '枚',
      desc: '成德殿總管楊蓮亭貼身佩戴的羊脂白玉佩，雕工奢華繁複，附帶著日月神教總壇權勢印記。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 4 },
      value: 2400,
      weight: 1,
    },
    'peony-hairpin': {
      name: '珠翠金釵',
      ids: ['peony hairpin', 'hairpin', '珠翠金釵', '金釵'],
      unit: '支',
      desc: '鑲嵌南珠與翡翠的赤金步搖金釵，原插於東方不敗髮髻之上，釵尖暗蘊鋒芒。',
      type: 'armor',
      armor: { slot: 'head', ac: 5 },
      value: 3600,
      weight: 1,
    },
    'kuihua-manual': {
      name: '《葵花寶典》殘卷',
      ids: ['kuihua manual', 'kuihua', 'manual', '葵花寶典', '殘卷'],
      unit: '卷',
      desc: '自黑木崖繡閣遺落的《葵花寶典》身法殘卷，字句玄奧詭奇，研讀可領悟鬼魅極速的輕功身法。',
      type: 'book',
      book: { skill: 'dodge', max: 105 },
      value: 5800,
      weight: 1,
    },
    'wuyue-banner': {
      name: '五嶽盟主令旗',
      ids: ['wuyue banner', 'banner', 'flag', '五嶽盟主令旗', '盟主令旗', '令旗'],
      unit: '面',
      desc: '黑緞金邊、繡著五座山嶽圖騰的五嶽劍派盟主令旗，見旗如見盟主親臨，旗桿以精鋼鍛造。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 6 },
      value: 5200,
      weight: 2,
    },
    'hanbing-manual': {
      name: '《寒冰真氣心訣》',
      ids: ['hanbing manual', 'manual', 'book', '寒冰真氣心訣', '寒冰真氣'],
      unit: '冊',
      desc: '左冷禪為克制吸星大法苦心創製的至陰至寒內功心訣，紙頁猶帶絲絲冷意。',
      type: 'book',
      book: { skill: 'hanbing-zhenqi', max: 115 },
      value: 6200,
      weight: 1,
    },
    'songshan-robe': {
      name: '嵩山灰布武袍',
      ids: ['songshan robe', 'robe', '嵩山灰布武袍', '灰布武袍', '武袍'],
      unit: '件',
      desc: '嵩山派門人常著的深灰武袍，胸襟繡著峻極峰山形紋飾，布料厚實耐刃。',
      type: 'armor',
      armor: { slot: 'body', ac: 12 },
      value: 3200,
      weight: 3,
    },
    'crane-wristguards': {
      name: '仙鶴護腕',
      ids: ['crane wristguards', 'wristguards', 'bracers', '仙鶴護腕', '護腕'],
      unit: '副',
      desc: '「仙鶴手」陸柏所戴的灰革暗鐵護腕，腕背嵌著薄鋼片，出爪啄穴時能護住脈門。',
      type: 'armor',
      armor: { slot: 'hands', ac: 5 },
      value: 3800,
      weight: 1,
    },
    'wuyue-order-flag': {
      name: '嵩山傳令小旗',
      ids: ['songshan flag', 'order flag', 'flag', '嵩山傳令小旗', '傳令旗', '令旗'],
      unit: '面',
      desc: '嵩山派太保與弟子赴四嶽傳達盟主號令所攜的山形小令旗。',
      type: 'misc',
      value: 280,
      weight: 1,
    },
    'songyang-bracers': {
      name: '大嵩陽鐵護手',
      ids: ['songyang bracers', 'bracers', 'gloves', '大嵩陽鐵護手', '鐵護手', '護手'],
      unit: '副',
      desc: '丁勉、費彬等嵩山太保演練大嵩陽神掌時配戴的厚革嵌鐵護手，沉穩剛猛。',
      type: 'armor',
      armor: { slot: 'hands', ac: 5 },
      value: 3600,
      weight: 2,
    },
    'songyang-palm-manual': {
      name: '《大嵩陽神掌圖譜》',
      ids: ['songyang palm manual', 'manual', 'book', '大嵩陽神掌圖譜', '掌譜'],
      unit: '冊',
      desc: '詳繪嵩山派鎮派掌法「大嵩陽神掌」運勁發力路線的圖譜，研讀可精進拳腳修為。',
      type: 'book',
      book: { skill: 'unarmed', max: 95 },
      value: 4600,
      weight: 1,
    },
    'songshan-sword': {
      name: '嵩山長劍',
      ids: ['songshan sword', 'sword', '嵩山長劍', '長劍', '劍'],
      unit: '柄',
      desc: '嵩山派配劍，劍身寬厚筆直、氣勢森嚴，極適大開大闔的十七路嵩山劍法。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 25 },
      value: 3000,
      weight: 4,
    },
    'baiyun-pill': {
      name: '白雲熊膽丸',
      ids: ['baiyun pill', 'pill', '白雲熊膽丸', '熊膽丸'],
      unit: '粒',
      desc: '恆山派鎮派療傷聖藥，內外重傷皆有奇效，儀琳曾以此丸救活重傷垂危的令狐沖。',
      type: 'pill',
      pill: { effect: 'hp', amount: 260 },
      value: 420,
      weight: 1,
    },
    'tianxiang-salve': {
      name: '天香斷續膠',
      ids: ['tianxiang salve', 'salve', '天香斷續膠', '斷續膠'],
      unit: '盒',
      desc: '恆山派秘煉的外傷接骨靈藥，異香撲鼻，敷於創口能迅速止血生肌。',
      type: 'pill',
      pill: { effect: 'hp', amount: 360 },
      value: 600,
      weight: 1,
    },
    'taishan-sword': {
      name: '泰山道劍',
      ids: ['taishan sword', 'sword', '泰山道劍', '道劍', '劍'],
      unit: '柄',
      desc: '泰山派掌門天門道長所佩的精鋼道劍，劍格鑄著七星紋，使出「岱宗如何」穩重如山。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 29 },
      value: 4800,
      weight: 4,
    },
    'taishan-crown': {
      name: '泰山青木道冠',
      ids: ['taishan crown', 'crown', 'hat', '泰山青木道冠', '道冠'],
      unit: '頂',
      desc: '老松木雕琢的樸素道冠，插著一根古舊木簪，乃泰山道長束髮所戴。',
      type: 'armor',
      armor: { slot: 'head', ac: 4 },
      value: 2000,
      weight: 1,
    },
    'taishan-daopao': {
      name: '泰山青布道袍',
      ids: ['taishan daopao', 'daopao', 'robe', '泰山青布道袍', '道袍'],
      unit: '件',
      desc: '泰山派掌門常著的青灰寬大道袍，耐山風寒露，衣襟潔淨整齊。',
      type: 'armor',
      armor: { slot: 'body', ac: 13 },
      value: 3600,
      weight: 2,
    },
    'hengshan-sword': {
      name: '恆山長劍',
      ids: ['hengshan sword', 'sword', '恆山長劍', '長劍', '劍'],
      unit: '柄',
      desc: '恆山派尼姑所佩的輕巧素劍，劍穗為灰麻編織，劍路綿密嚴謹、守中有攻。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 28 },
      value: 4200,
      weight: 3,
    },
    'hengshan-monk-robe': {
      name: '恆山灰布僧衣',
      ids: ['hengshan monk robe', 'robe', '恆山灰布僧衣', '僧衣', '緇衣'],
      unit: '件',
      desc: '見性峰恆山派女尼所著的灰布緇衣，洗得一塵不染，素淨莊嚴。',
      type: 'armor',
      armor: { slot: 'body', ac: 13 },
      value: 3400,
      weight: 2,
    },
    'huqin-sword': {
      name: '琴中細劍',
      ids: ['huqin sword', 'thin sword', 'sword', '琴中細劍', '細劍', '劍'],
      unit: '柄',
      desc: '藏於莫大先生破胡琴琴桿中的極薄細劍，劍身窄而韌、寒芒無聲，曾一劍刺斃大嵩陽手費彬。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 31 },
      value: 6200,
      weight: 2,
    },
    'worn-blue-gown': {
      name: '舊青布長衫',
      ids: ['worn blue gown', 'gown', 'robe', '舊青布長衫', '青布長衫'],
      unit: '件',
      desc: '洗得發白起毛邊的破舊青布長衫，穿在瀟湘夜雨莫大先生身上宛如落魄賣藝琴師。',
      type: 'armor',
      armor: { slot: 'body', ac: 11 },
      value: 2200,
      weight: 2,
    },
    'old-huqin': {
      name: '破舊胡琴',
      ids: ['old huqin', 'huqin', '破舊胡琴', '胡琴'],
      unit: '把',
      desc: '莫大先生寸步不離的舊胡琴，琴筒磨得發亮，拉出的《瀟湘夜雨》淒清哀怨，空心琴桿更暗藏殺機。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 5 },
      value: 4000,
      weight: 2,
    },
    'hengshan-south-sword': {
      name: '衡山輕靈長劍',
      ids: ['hengshan south sword', 'sword', '衡山輕靈長劍', '衡山劍', '劍'],
      unit: '柄',
      desc: '南嶽衡山派名宿劉正風之佩劍，劍身輕盈靈動，揮動間如迴雁盤旋。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 28 },
      value: 4400,
      weight: 3,
    },
    'canjiang-robe': {
      name: '參將錦禮袍',
      ids: ['canjiang robe', 'robe', '參將錦禮袍', '禮袍', '官服'],
      unit: '件',
      desc: '劉正風捐得朝廷參將官銜所備的簇新錦繡禮袍，原本只盼金盆洗手後安度餘生。',
      type: 'armor',
      armor: { slot: 'body', ac: 12 },
      value: 3200,
      weight: 3,
    },
    'purple-bamboo-xiao': {
      name: '紫竹洞簫',
      ids: ['purple bamboo xiao', 'xiao', 'flute', '紫竹洞簫', '洞簫', '簫'],
      unit: '管',
      desc: '劉正風珍藏的湘妃紫竹洞簫，音色清越溫潤，與曲洋七弦琴合奏出千古絕響《笑傲江湖》。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 5 },
      value: 3500,
      weight: 1,
    },
    'quyang-gray-robe': {
      name: '素灰名士長袍',
      ids: ['quyang gray robe', 'robe', '素灰名士長袍', '灰袍', '長袍'],
      unit: '件',
      desc: '寬袖樸素的青灰布袍，穿在日月神教長老曲洋身上全無戾氣，反具魏晉名士高風。',
      type: 'armor',
      armor: { slot: 'body', ac: 12 },
      value: 3000,
      weight: 2,
    },
    'yunv-sword': {
      name: '玉女長劍',
      ids: ['yunv sword', 'sword', '玉女長劍', '長劍', '劍'],
      unit: '柄',
      desc: '寧中則佩劍，劍刃如秋霜映雪，施展玉女劍十九式與「無雙無對，寧氏一劍」端嚴奇巧。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 28 },
      value: 4500,
      weight: 3,
    },
    'huashan-plain-attire': {
      name: '華山素色勁裝',
      ids: ['huashan plain attire', 'attire', 'robe', '華山素色勁裝', '素色勁裝', '勁裝'],
      unit: '件',
      desc: '端莊俐落的素雅女俠勁裝，不綴浮華金飾，正是寧女俠守正護門之裝束。',
      type: 'armor',
      armor: { slot: 'body', ac: 12 },
      value: 3200,
      weight: 2,
    },
    'bishui-sword': {
      name: '碧水劍',
      ids: ['bishui sword', 'sword', '碧水劍', '劍'],
      unit: '柄',
      desc: '岳不群、寧中則贈予愛女岳靈珊十六歲生辰的寶劍，劍身輕巧修長，刃口泛著一層澄澈碧光。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 24 },
      value: 2800,
      weight: 2,
    },
    'lingshan-green-dress': {
      name: '淡綠少女衣裙',
      ids: ['lingshan green dress', 'dress', '淡綠少女衣裙', '淡綠衣衫', '衣裙'],
      unit: '件',
      desc: '輕便活潑的淡綠羅衫短裙，裙擺隨步生風，便於在華山松林間演練沖靈劍法。',
      type: 'armor',
      armor: { slot: 'body', ac: 9 },
      value: 1800,
      weight: 1,
    },
  },

  story: {
    title: '臨安會盟・再戰黑木崖',
    giver: 'linghu',
    topic: '東方不敗|黑木崖',
    min: 30,
    levels: '30–65',
    intro: '臨安城人心惶惶：東方不敗重現黑木崖，各派又接連爆出叛師投敵之事。春風樓裡，令狐沖放下酒碗，目光清亮：「要上黑木崖，不能只憑一兩把劍。先揪出叛徒、拿到證據請少林方證大師出面，再清了華山內賊，方能集結各派共討東方不敗。你願陪我再戰江湖？」',
    steps: [
      {
        title: '揪出叛派',
        desc: '到臨安城北邊的長江北渡口與華山思過崖下，擊敗四名叛出師門投靠神教的叛派弟子，搜出密函證據。',
        goal: { type: 'kill', target: 'renegade', count: 4 },
        done: '最後一名叛派弟子倒下時，懷中掉落一封日月火漆密函，赫然寫著華山掌門岳不群與黑木崖勾結的內幕！快拿去嵩山少林給方證大師過目。',
        reward: { exp: 2000, pot: 700, gold: 500, items: ['secret-letter'] },
      },
      {
        title: '少林求援',
        desc: '從長江北渡口往西穿過嵩山少林山門進入方丈院，將「神教密函」交給方證大師（give 密函 to 方證大師）。',
        goal: { type: 'give', npc: 'fangzheng', item: 'secret-letter' },
        done: '方證大師覽畢長嘆：「阿彌陀佛，岳掌門竟已迷失本心至此。」他取出一面「少林羅漢令」交給你：「少林願為各派前驅，請先往華山蒼龍嶺清理門戶！」',
        reward: { exp: 3200, pot: 1100, gold: 800, items: ['shaolin-token'] },
      },
      {
        title: '蒼龍誅偽',
        desc: '從長江北渡口往西北到華山思過崖下，沿石階往上（up）登上蒼龍嶺，擊敗暗通魔教的「岳不群」。',
        goal: { type: 'duel', target: 'huashan-traitor', count: 1 },
        done: '岳不群長劍脫手，滿臉陰鷙終於化為灰敗。你拾起他身旁的「華山劍令」，回想起思過崖上風清揚前輩的嘆息，心中百感交集。',
        reward: { exp: 5400, pot: 1800, gold: 1350, items: ['huashan-token'] },
      },
      {
        title: '竹林請符',
        desc: '從長江北渡口往東北進入晚月莊・綠竹精舍，將「華山劍令」交給聖姑任盈盈（give 劍令 to 任盈盈）。',
        goal: { type: 'give', npc: 'renying', item: 'huashan-token' },
        done: '任盈盈琴聲一停，接過劍令頷首：「少林與華山既已歸心，該是了結崖上恩怨之時。」她遞出一枚「聖姑竹符」：「拿去黑木崖下找向叔叔，他會帶你登崖。」',
        reward: { exp: 4200, pot: 1400, gold: 1050, items: ['bamboo-token'] },
      },
      {
        title: '崖下接應',
        desc: '從長江北渡口往東前往黑木崖下，把「聖姑竹符」交給光明左使向問天（give 竹符 to 向問天）。',
        goal: { type: 'give', npc: 'xiang', item: 'bamboo-token' },
        done: '向問天見了竹符豪氣大笑：「好！風雷關由黑風寨煞星李艷紅把守，日月堂是楊蓮亭，崖頂便是東方不敗。我率舊部在外牽制，崖頂那場惡戰，就交給你與令狐兄弟了！」',
        reward: { exp: 4800, pot: 1600, gold: 1200 },
      },
      {
        title: '血戰風雷',
        desc: '從黑木崖下往上（up）攻入風雷關，擊敗手持血紅刀的煞星「李艷紅」。',
        goal: { type: 'kill', target: 'tiger-elder', count: 1 },
        done: '血紅刀噹啷落地，李艷紅負傷退下風雷關，通往日月堂的道路終於洞開！',
        reward: { exp: 6500, pot: 2200, gold: 1600 },
      },
      {
        title: '再戰東方',
        desc: '從風雷關往上經日月堂（小心楊蓮亭），再往上登上崖頂繡閣，擊敗天下第一高手「東方不敗」。當他拈針停手時立刻防禦或撤退！',
        goal: { type: 'duel', target: 'dongfang', count: 1 },
        done: '最後一縷紅霞散盡，東方不敗緩緩垂下捏針的手指，低頭望著那幅未竟的牡丹，留下一聲輕嘆。黑木崖頂重歸平靜，江湖浩劫終於告一段落。',
        reward: { exp: 46000, pot: 14000, gold: 11500, title: '笑傲俠客' },
      },
    ],
    finale: '臨安城鐘鼓齊鳴，春風樓裡群雄把酒言歡。藍止萍在臨安武林廣場的石碑上鄭重刻下你的大名；令狐沖與任盈盈琴劍相伴，舉杯遙敬。這場「再戰江湖」的傳奇，從此傳遍大江南北。',
    thanks: '令狐沖笑著替你斟滿燒刀子：「痛快！有你在，這江湖才算真正熱鬧！」',
  },

  stories: [
    {
      id: 'w-jianghu-wuyue',
      title: '五嶽併派・封禪台',
      giver: 'mo-da',
      topic: '五嶽|併派|左冷禪',
      min: 55,
      levels: '55–90',
      requires: ['w-jianghu'],
      locked: '莫大先生拉了兩下胡琴，頭也不抬：「黑木崖那邊的事還沒了結吧？先陪令狐沖把東方不敗的事辦完，再來聽老頭子嘮叨。」',
      intro: '莫大先生收起胡琴，嘆了一口氣：「左冷禪要在嵩山封禪台開大會，把五嶽劍派併成一派，由他一個人說了算。誰不肯，他就派人去『勸』。我師弟劉正風想金盆洗手退出江湖，嵩山的人已經堵在劉府門口了。老頭子一把年紀，跑不動了——你替我走一趟衡山、恆山、泰山，最後上封禪台，讓左冷禪知道五嶽不是他一個人的。」',
      steps: [
        {
          title: '金盆洗手',
          desc: '從回雁樓往東到衡山城大街，再往北進劉府，向「劉正風」打聽金盆洗手（ask 劉正風 about 金盆洗手）。',
          goal: { type: 'ask', npc: 'liu-zhengfeng', topic: '金盆洗手|嵩山|曲洋' },
          done: '劉正風望著廳中的金盆苦笑：「我只想和曲大哥安安靜靜地彈琴吹簫，偏偏嵩山派說我勾結魔教，派了大嵩陽手費彬守在外頭，誰出門就攔誰。」',
          reward: { exp: 6000, pot: 2000, gold: 2000 },
        },
        {
          title: '衡山城外',
          desc: '到衡山城大街擊敗守在劉府外的「費彬」。',
          goal: { type: 'kill', target: 'fei-bin', count: 1 },
          done: '費彬退開幾步，丟下一句「嵩山派不會善罷甘休」，帶著手下走了。劉府的大門終於敞開，賓客們鬆了一口氣。',
          reward: { exp: 18000, pot: 5000, gold: 5000 },
        },
        {
          title: '恆山告急',
          desc: '從臨安武林廣場往北到長江北渡口，再往北上泰山十八盤，往西到恆山見性峰，向「定閒師太」打聽嵩山派的事（ask 定閒師太 about 嵩山）。',
          goal: { type: 'ask', npc: 'dingxian', topic: '嵩山|併派|恆山' },
          done: '定閒師太雙手合十：「嵩山派的人埋伏在北邊懸空寺，恆山的弟子連下山挑水都不敢。施主若肯出手，貧尼感激不盡。」',
          reward: { exp: 6000, pot: 2000, gold: 2000 },
        },
        {
          title: '懸空寺',
          desc: '往北進恆山懸空寺，擊退四名「嵩山派弟子」（泰山十八盤、衡山城也有他們的人）。',
          goal: { type: 'kill', target: 'songshan-disciple', count: 4 },
          done: '懸空寺的棧道又恢復了清靜，儀琳小師父提著水桶走過，向你深深一揖。',
          reward: { exp: 15000, pot: 4000, gold: 4000 },
        },
        {
          title: '十八盤',
          desc: '回到泰山十八盤，擊敗在山道上攔人的嵩山十三太保「丁勉」。',
          goal: { type: 'kill', target: 'ding-mian', count: 1 },
          done: '丁勉一掌落空，被你逼退到石階邊上，終於撤下了山道上的崗哨。玉皇頂上傳來一聲渾厚的道號。',
          reward: { exp: 22000, pot: 6000, gold: 6000 },
        },
        {
          title: '玉皇頂',
          desc: '從十八盤往上到泰山玉皇頂，向「天門道長」打聽併派的事（ask 天門道長 about 併派）。',
          goal: { type: 'ask', npc: 'tianmen', topic: '併派|五嶽|左冷禪' },
          done: '天門道長拂袖而起：「泰山派絕不併入嵩山！左冷禪就在峻極禪院北邊的封禪台等著各派低頭，他身邊的仙鶴手陸柏是第一道關。」',
          reward: { exp: 6000, pot: 2000, gold: 2000 },
        },
        {
          title: '峻極禪院',
          desc: '從嵩山少林山門往西到峻極禪院，擊敗嵩山十三太保「陸柏」。',
          goal: { type: 'kill', target: 'lu-bai', count: 1 },
          done: '陸柏倒退著撞上禪院的石柱，再也擋不住你。往北的石階盡頭，封禪台上的旗幟在風裡獵獵作響。',
          reward: { exp: 25000, pot: 7000, gold: 7000 },
        },
        {
          title: '封禪台',
          desc: '從峻極禪院往北登上封禪台，擊敗五嶽劍派盟主「左冷禪」。他運起寒冰真氣時記得 defend，可以組隊。',
          goal: { type: 'duel', target: 'zuo-lengchan', count: 1 },
          done: '左冷禪的寒冰真氣一散，封禪台上的白霜也跟著化了。衡山、恆山、泰山、華山的人陸續登台，沒有人再提併派的事——五嶽還是五嶽。',
          reward: {
            exp: 80000,
            pot: 18000,
            gold: 25000,
            items: ['common/comet-crystal', 'common/comet-crystal'],
            title: '五嶽劍俠',
          },
        },
      ],
      finale: '回雁樓上，莫大先生又拉起了胡琴，這一回的曲子輕快得多。劉正風如願金盆洗手，和曲洋在衡山腳下隱居；恆山的晨鐘照常響起；泰山玉皇頂的雲海依舊。江湖上都說，封禪台那一天，五嶽劍派欠了一個外鄉人一份人情。',
      thanks: '莫大先生點點頭，胡琴聲裡帶了一點笑意：「五嶽劍俠，這名號你擔得起。」',
    },
    {
      id: 'w-jianghu-side-weapon',
      title: '風雷關奪刀',
      giver: 'smith',
      topic: '兵器情報|神兵',
      min: 52,
      levels: '52–67',
      intro: '薛慶年把一口雁翎刀擱回爐邊，搖頭道：「我打了半輩子刀，見過最邪的一口，是黑風寨李艷紅的血紅刀。刀身泛血光，出手快得看不清刀影。她如今替黑木崖守風雷關。想要一口真正的好刀，先去黑木崖下找向問天，關上的底細他摸得清。」',
      steps: [
        {
          title: '崖下問刀',
          desc: '從臨安武林廣場往北到長江北渡口，再往東到黑木崖下，向「向問天」打聽李艷紅的刀（ask 向問天 about 血紅刀）。',
          goal: { type: 'ask', npc: 'w-jianghu/xiang', topic: '血紅刀|李艷紅' },
          done: '向問天冷笑一聲：「那婆娘一出手就是十連斬，接不住就退半步，等她換氣。她還有一招刀風鎖人，被纏上別慌，熬過兩回合自然鬆開。從這裡往上攀就是風雷關。」',
          reward: { exp: 4560, pot: 1425, gold: 1425 },
        },
        {
          title: '血刀落地',
          desc: '從黑木崖下往上（up）攀上黑木崖・風雷關，擊敗把關的「李艷紅」。關前的黑木崖守衛也會出手，先清掉再戰。',
          goal: { type: 'kill', target: 'w-jianghu/tiger-elder', count: 1 },
          done: '李艷紅刀勢一滯，你搶進一步扣住她的手腕。血紅刀脫手插進石縫，刀身的暗紅光芒閃了幾下才慢慢黯淡。你拔起刀，掌心一陣微麻。',
          reward: { exp: 22800, pot: 5700, gold: 6840, items: ['w-jianghu/blood-red-blade'] },
        },
        {
          title: '鏢局回話',
          desc: '從長江北渡口往南回臨安武林廣場，再往南到臨安大街、往東進臨安打鐵鋪・龍門鏢局，向「薛慶年」回報（ask 薛慶年 about 回報）。',
          goal: { type: 'ask', npc: 'w-jianghu/smith', topic: '覆命|消息|回報' },
          done: '薛慶年對著爐火看了刃口又看刀脊：「好鋼，可惜跟錯了主人。這刀殺氣重，每回出手前先定住心神，別讓刀帶著你走。」說罷把刀鄭重還你。',
          reward: { exp: 4560, pot: 1425, gold: 1425 },
        },
      ],
      finale: '龍門鏢局走黑松林的鏢車終於敢上路了。薛慶年在牆上空出一格掛鉤，說是留給那口血紅刀，等你哪天想讓它歇歇。',
      thanks: '薛慶年拍拍你的肩：「那口刀若崩了缺口，拿回來，我親手替你回火。」',
    },
    {
      id: 'w-jianghu-side-armor',
      title: '衡山城鐵護手',
      giver: 'waiter',
      topic: '防具情報|寶甲',
      min: 63,
      levels: '63–78',
      intro: '店小二把抹布往肩上一甩，湊過來小聲說：「客官，昨晚幾位從衡山城回來的客人罵了一整夜。嵩山派的費彬守在劉府門口，誰的賀禮都要翻，他那對鐵護手一拍，整擔壽桃全成了泥。那護手可是好東西！劉府裡的曲老先生天天看著他，您先去問問。」',
      steps: [
        {
          title: '劉府問掌',
          desc: '從臨安武林廣場往西到衡山城・大街，再往北進衡山城・劉府，向屏風後的「曲洋」打聽費彬的護手（ask 曲洋 about 鐵護手）。',
          goal: { type: 'ask', npc: 'w-jianghu/qu-yang', topic: '鐵護手|費彬' },
          done: '曲洋睜開眼，指尖在琴弦上輕輕一按：「那人出掌前，護手上的鐵片會先響一聲，像琴弦繃得太緊。他左掌一晃，右手就要來扣你肩頭，聽見那聲就側身。人就在門外石獅旁，不必找。」',
          reward: { exp: 5440, pot: 1700, gold: 1700 },
        },
        {
          title: '石獅之側',
          desc: '從衡山城・劉府往南回到衡山城・大街，擊敗抱臂守在石獅旁的「費彬」。街口還有嵩山派弟子，別被圍住。',
          goal: { type: 'kill', target: 'w-jianghu/fei-bin', count: 1 },
          done: '費彬一掌拍空，被你從側面截住手腕，整個人撞上石獅滑坐在地。你解下他那對嵌鐵護手，街邊排隊的挑夫們這才敢把擔子挑進劉府。',
          reward: { exp: 27200, pot: 6800, gold: 8160, items: ['w-jianghu/songyang-bracers'] },
        },
        {
          title: '春風樓回報',
          desc: '從衡山城・大街往東回臨安武林廣場，往南到臨安大街再往西進春風樓，向「店小二」回報（ask 店小二 about 回報）。',
          goal: { type: 'ask', npc: 'w-jianghu/waiter', topic: '覆命|消息|回報' },
          done: '店小二一見那對護手，眼睛都直了，連忙替你倒滿一碗燒刀子：「這下樓上那幾位客人可有得說了！客官今天的酒錢，掌櫃說記在春風樓帳上。」',
          reward: { exp: 5440, pot: 1700, gold: 1700 },
        },
      ],
      finale: '衡山城的賀禮挑子一擔擔順利抬進了劉府。春風樓的客人說起這件事，總要補一句：那對鐵護手，如今戴在一個外鄉人手上。',
      thanks: '店小二笑嘻嘻地抹著桌子：「客官又來啦？今天樓上有新鮮八卦，邊喝邊聽！」',
    },
    {
      id: 'w-jianghu-side-book',
      title: '紫霞歸處',
      giver: 'historian',
      topic: '秘笈情報|武學秘笈',
      min: 47,
      levels: '47–62',
      intro: '藍止萍在石碑上添了一筆，眉頭微蹙：「華山掌門岳不群改練了一門陰狠的劍法，卻仍把本派的《紫霞秘笈》揣在懷裡，不肯放手。這等內功心法若跟著他一起沉淪，未免可惜。思過崖的風清揚老前輩看了他幾十年，你去問問他。」',
      steps: [
        {
          title: '思過崖問書',
          desc: '從臨安武林廣場往北到長江北渡口，往西北到華山思過崖下，再往西上華山・思過崖，向「風清揚」打聽紫霞秘笈（ask 風清揚 about 紫霞秘笈）。',
          goal: { type: 'ask', npc: 'w-jianghu/feng-qingyang', topic: '紫霞秘笈|紫霞|秘笈' },
          done: '風清揚望著雲海，淡淡道：「那本書他早就不練了，只是捨不得放手。人在蒼龍嶺上。他如今的劍快而偏，一劍會分成三道寒光，別去看劍，看他的肩；他身上紫氣一冒，就是要橫掃了。」',
          reward: { exp: 4160, pot: 1300, gold: 1300 },
        },
        {
          title: '蒼龍嶺上',
          desc: '從華山・思過崖往東回華山思過崖下，再往上（up）登上華山・蒼龍嶺，擊敗「岳不群」。他的劍氣會橫掃全場，組隊時要散開站。',
          goal: { type: 'duel', target: 'w-jianghu/huashan-traitor', count: 1 },
          done: '岳不群的劍尖在你眼前停住，再也遞不出去。他長嘆一聲，從懷中取出一冊舊書擲在巨石上。山風翻開書頁，扉頁的字跡端正，與他方才的劍路判若兩人。',
          reward: { exp: 20800, pot: 5200, gold: 6240, items: ['w-jianghu/zixia-manual'] },
        },
        {
          title: '廣場覆命',
          desc: '從華山思過崖下往東南回長江北渡口，再往南回臨安武林廣場，向「藍止萍」回報（ask 藍止萍 about 覆命）。',
          goal: { type: 'ask', npc: 'w-jianghu/historian', topic: '覆命|消息|回報' },
          done: '藍止萍翻了兩頁便闔上，推回給你：「這是華山的東西，我不看。你好好練，哪天正氣堂用得著，記得抄一份送回去。」說罷在叛師名冊上岳不群的名字旁，補了一行小字。',
          reward: { exp: 4160, pot: 1300, gold: 1300 },
        },
      ],
      finale: '華山正氣堂的燈又亮到深夜，蒼龍嶺上的詭異劍痕被山風慢慢磨平。你入定時，丹田裡隱隱升起一縷溫和的紫氣。',
      thanks: '藍止萍點頭道：「紫霞一路最忌心浮氣躁，你練得慢些，反倒快些。」',
    },

    {
      id: 'w-jianghu-meizhuang',
      title: '西湖梅莊・地牢脫困',
      giver: 'linghu',
      topic: '梅莊|地牢|任我行|江南四友',
      min: 150,
      levels: '150–260',
      intro: '春風樓裡，令狐沖壓低聲音道：「临安北郊西湖邊有座梅莊，莊中四位莊主琴棋書畫無一不精，卻把一位大人物囚在湖底地牢裡。那人自稱任我行，是日月神教的前教主。咱們若想對付東方不敗，得先把他請出來；可四位莊主脾氣古怪，你得一一過了他們的琴棋書畫四關。」',
      steps: [
        {
          title: '春風樓聽秘',
          desc: '在臨安春風樓向令狐沖打聽梅莊與任我行（ask 令狐沖 about 梅莊）。',
          goal: { type: 'ask', npc: 'linghu', topic: '梅莊|地牢|任我行' },
          done: '令狐沖把杯中酒一飲而盡：「出了春風樓往北，沿著梅堤走到湖岸石門就是梅莊。四位莊主各據一室，琴棋書畫你得逐一討教；他們若肯放行，湖底地牢的暗門才會為你打開。」',
          reward: { exp: 14000, pot: 4000, gold: 4000 },
        },
        {
          title: '琴室問琴',
          desc: '從梅莊中庭往西進琴室，向黃鍾公請教琴理（ask 黃鍾公 about 琴）。',
          goal: { type: 'ask', npc: 'huangzhonggong', topic: '琴|梅莊|四友' },
          done: '黃鍾公十指在琴弦上一拂，錚然一聲如金鐵交鳴：「琴者心也。你既聽得出我這一聲裡有殺伐之意，算是過了第一關。去問問黑白子那棋癡吧。」',
          reward: { exp: 18000, pot: 5000, gold: 5000 },
        },
        {
          title: '棋軒問棋',
          desc: '回中庭往東進棋軒，向黑白子請教棋局（ask 黑白子 about 棋）。',
          goal: { type: 'ask', npc: 'heibaizi', topic: '棋|梅莊|黑白子' },
          done: '黑白子拈起一枚白子，輕輕落在棋盤角落：「棄子爭先，捨小就大——你看出這步棋的用意，算是過了第二關。書齋裡那禿筆翁字醜人卻不醜，去會會他。」',
          reward: { exp: 18000, pot: 5000, gold: 5000 },
        },
        {
          title: '書齋問書',
          desc: '從中庭往北進書齋，向禿筆翁請教書法（ask 禿筆翁 about 書）。',
          goal: { type: 'ask', npc: 'tubi-weng', topic: '書|梅莊|禿筆翁' },
          done: '禿筆翁提起那支比他巴掌還大的禿筆，往紙上重重一揮：「『破局』二字，講究的是力道與膽氣！你既然識貨，書齋便不攔你。畫閣裡丹青生那小子正等著呢。」',
          reward: { exp: 18000, pot: 5000, gold: 5000 },
        },
        {
          title: '畫閣問畫',
          desc: '從書齋往東進畫閣，向丹青生請教山水畫中的奧妙（ask 丹青生 about 畫）。',
          goal: { type: 'ask', npc: 'danqing-sheng', topic: '畫|梅莊|丹青生' },
          done: '丹青生指著畫中那座朱砂色的湖心樓閣，眼睛發亮：「你瞧出來了！這樓閣不在山水之間，而在畫者的心裡——那是莊主留給來人的門。畫案下的暗門已開，往下便是湖底地牢。」',
          reward: { exp: 20000, pot: 6000, gold: 6000 },
        },
        {
          title: '湖底地牢',
          desc: '從畫閣暗門往下進梅莊湖底地牢，尋找任我行。',
          goal: { type: 'enter', room: 'w-jianghu/meizhuang-dungeon' },
          done: '石階盡頭的陰影裡，一個披頭散髮的人影緩緩抬起頭，鎖鏈嘩啦作響：「終於來了個不像莊丁的。小子，你是誰派來的？」',
          reward: { exp: 24000, pot: 7000, gold: 6000 },
        },
        {
          title: '地牢論掌',
          desc: '在湖底地牢與任我行切磋（fight 任我行 或 duel 任我行）；他會壓制功力與你相當，勝出即可帶他脫困。',
          goal: { type: 'duel', target: 'renwo-xing', count: 1 },
          done: '任我行收掌而立，仰天大笑：「好！好！老夫在這地牢裡住了這些年，總算遇到一個能接我三掌的後生。這枚七弦古琴是梅莊的鎮莊之寶，你拿走；待老夫養好舊傷，咱們再一同去會會東方不敗！」',
          reward: { exp: 160000, pot: 40000, gold: 30000, title: '梅莊破局', items: ['w-jianghu/seven-string-qin'] },
        },
      ],
      finale: '梅莊四位莊主在湖岸石門前並肩而立，目送任我行與你離去。琴聲、棋聲、書聲、畫意隨著湖風散開，西湖的霧氣裡，一場更大的風暴正在黑木崖上醞釀。',
      thanks: '令狐沖拍著你的肩膀笑道：「任教主肯出山，東方不敗那廝的麻煩可就大了。來，先喝一杯！」',
    },

    {
      id: 'w-jianghu-xiangyang',
      title: '向陽巷秘譜',
      giver: 'linghu',
      topic: '向陽巷|福威|林家|辟邪|秘譜',
      min: 90,
      levels: '90–160',
      intro: '令狐沖放下酒碗，神色少見地凝重：「福州福威鏢局林家，一夜之間滿門遭劫，只逃出少鏢頭林平之。有人說是青城派余滄海為了《辟邪劍譜》下的毒手。向陽巷那座老宅如今還掛著白燈籠，你若願意，替我去看看林平之，也替林家討個公道。」',
      steps: [
        {
          title: '春風樓受託',
          desc: '在臨安春風樓向令狐沖打聽向陽巷與福威鏢局（ask 令狐沖 about 向陽巷）。',
          goal: { type: 'ask', npc: 'linghu', topic: '向陽巷|福威|林家' },
          done: '令狐沖從懷裡摸出一塊碎銀推到你面前：「向陽巷在臨安大街東南，巷尾那戶掛白燈籠的老宅便是林家。余滄海那老賊多半還在那附近轉悠，你小心些。」',
          reward: { exp: 8000, pot: 2500, gold: 2500 },
        },
        {
          title: '向陽巷',
          desc: '從臨安大街往東南進向陽巷。',
          goal: { type: 'enter', room: 'w-jianghu/xiangyang-alley' },
          done: '巷口的木牌褪了色，石板路上那道發黑的血漬卻洗不掉。巷尾老宅的門虛掩著，兩盞白燈籠在風裡輕輕晃動。',
          reward: { exp: 10000, pot: 3000, gold: 2500 },
        },
        {
          title: '林家老宅',
          desc: '從向陽巷往北進福威鏢局向陽巷老宅。',
          goal: { type: 'enter', room: 'w-jianghu/fuwei-old-house' },
          done: '門楣上「福威鏢局」的匾額被人劈成兩半，院中老槐落葉滿地。廳裡一個素白孝服的年輕人正握著家傳辟邪劍，聽見腳步聲猛地轉過身來。',
          reward: { exp: 12000, pot: 3500, gold: 3000 },
        },
        {
          title: '少鏢頭的血債',
          desc: '在向陽巷老宅向林平之打聽林家遭劫的經過（ask 林平之 about 辟邪）。',
          goal: { type: 'ask', npc: 'lin-pingzhi', topic: '辟邪|秘譜|林家' },
          done: '林平之眼眶發紅，卻強忍著不讓淚落下來：「余滄海逼我爹交出劍譜，爹不肯，他們就……如今余滄海還在老宅外徘徊，說要斬草除根。你若能替我趕走他，林平之這條命就是你的。」',
          reward: { exp: 16000, pot: 4500, gold: 4000 },
        },
        {
          title: '青城松紋劍',
          desc: '在老宅與青城掌門余滄海交手（fight 余滄海 或 duel 余滄海）；他會壓制功力與你相當，勝出即可保住林家。',
          goal: { type: 'duel', target: 'yu-canghai', count: 1 },
          done: '余滄海手腕中劍，松紋劍噹的一聲落地。他捂著傷口倒退兩步，陰冷地笑道：「好，好！青城派記下這筆帳了！」說罷翻牆而去。林平之從懷中取出一本薄薄的劍譜抄本，雙手捧到你面前：「這是家父留下的《辟邪劍法》抄本，少俠若不嫌棄，請收下。」',
          reward: { exp: 90000, pot: 22000, gold: 16000, title: '向陽巷秘聞', items: ['w-jianghu/bixie-jianfa-manual'] },
        },
      ],
      finale: '向陽巷尾的白燈籠在夜風裡輕輕熄了一盞，另一盞卻亮得更久。林平之站在老宅門口，朝你離開的方向深深一揖；石板路上那道舊血漬，似乎也淡了一點。',
      thanks: '令狐沖看完劍譜抄本，沉默半晌，才嘆道：「辟邪劍法……快是快，可這世上有些東西，比快更重要。你守住了。」',
    },

    {
      id: 'w-jianghu-yinyang',
      title: '陰陽雙璧・皇城殘影',
      giver: 'linghu',
      topic: '皇城密庫|童貫|陰陽雙璧|陰陽',
      min: 350,
      levels: '350–427',
      intro: '令狐沖難得地收起了笑，將一只舊酒碗推到你面前：「臨安皇城底下有座密庫，是前朝留下的。近來有人在裡面翻出北宋年間的舊帳，還和一個叫童貫的人有關——傳說他是《辟邪劍譜》真正的原作者之一。那密庫的入口就在臨安武林廣場東邊的石階下；你若肯走一趟，或許能揭開陰陽雙璧的另一半真相。」',
      steps: [
        {
          title: '春風樓密談',
          desc: '在臨安春風樓向令狐沖打聽皇城密庫與童貫（ask 令狐沖 about 皇城密庫）。',
          goal: { type: 'ask', npc: 'linghu', topic: '皇城密庫|童貫|陰陽雙璧' },
          done: '令狐沖壓低聲音：「密庫甬道就在武林廣場東邊一道不起眼的石階下。裡面機關重重，還有個守庫的鐵衣侯；至於童貫，有人見他往黑木崖崖頂去了。你若要找他，得先活著走出密庫。」',
          reward: { exp: 50000, pot: 12000, gold: 16000 },
        },
        {
          title: '密庫甬道',
          desc: '從臨安武林廣場往東下石階，進入皇城密庫甬道。',
          goal: { type: 'enter', room: 'w-jianghu/royal-vault-entry' },
          done: '甬道裡長明燈幽暗，青磚上刻著細密的防滑紋路。一名臉覆生鐵面具的衛士杵著斬馬刀立在中央，只從面具後冷冷吐出兩個字：「令牌。」',
          reward: { exp: 60000, pot: 15000, gold: 18000 },
        },
        {
          title: '藏寶密室',
          desc: '從甬道往東進皇城密庫藏寶密室，查看紫檀木案上的舊畫。',
          goal: { type: 'enter', room: 'w-jianghu/royal-vault-hall' },
          done: '石室裡鐵架上的樟木箱封條層層疊疊，紫檀木案上攤著一幅未乾的水墨畫：畫的是臨安皇城飛簷斗拱，宮門處留了一點空白，旁邊朱筆批著四個小字——「陰陽雙璧」。',
          reward: { exp: 70000, pot: 18000, gold: 20000 },
        },
        {
          title: '黑木崖殘影',
          desc: '帶著密庫中的舊畫往黑木崖崖頂，找童貫對質（擊敗或切磋童貫）；他會全力出手，請做好準備。',
          goal: { type: 'duel', target: 'tong-guan', count: 1 },
          done: '童貫的身影在月光下漸漸淡去，只留一柄細長的「辟邪繡針劍」插在繡閣的地板上。劍鞘上刻著兩行小字：「九陰為經，辟邪為緯；陰陽雙璧，同歸大道。」密庫舊畫宮門空白處，竟不知何時多了一點朱砂——那是童貫最後留下的印記。',
          reward: { exp: 420000, pot: 100000, gold: 68000, title: '陰陽雙璧', items: ['w-jianghu/tongguan-sword'] },
        },
        {
          title: '回稟令狐沖',
          desc: '回臨安春風樓，向令狐沖回報黑木崖所見（ask 令狐沖 about 回報）。',
          goal: { type: 'ask', npc: 'linghu', topic: '回報|陰陽雙璧|童貫' },
          done: '令狐沖接過那柄辟邪繡針劍細細端詳，久久不語，最後把酒碗重重一放：「九陰為經，辟邪為緯……原來如此。這一趟你帶回的可不只是一柄劍，是把前朝和江湖連在一起的一段舊帳。來，喝完這碗，咱們慢慢說。」',
          reward: { exp: 80000, pot: 20000, gold: 24000 },
        },
      ],
      finale: '皇城密庫的長明燈在石壁上投下長長的影子，那幅水墨畫的宮門處已不再空白。黑木崖的月光照著崖頂的斷劍與殘譜，北宋年間的風雲，終於在數百年後有了另一個結局。',
      thanks: '令狐沖把酒碗舉得高高的，笑道：「陰陽雙璧，總算湊齊了一回。往後這江湖若再有人拿辟邪劍法作惡，咱們就知道該去哪裡翻舊帳了。」',
    },

  ],
};

applyRouteFixes('w-jianghu', zoneData);

// v79：任務去重＋尋寶支線多樣化（quest-dedupe-a：capital／w-eastern／w-dream／w-jianghu／w-xiake）
{
  const __P = {
  "items": {
    "red-blade-iron": {
      "name": "血紅刀鐵",
      "ids": [
        "red blade iron",
        "blood iron",
        "血紅刀鐵",
        "血刀鐵"
      ],
      "unit": "塊",
      "desc": "風雷關崖下偶得的暗紅礦鐵，通體遍佈血紋，觸手微溫。鑄刀師說，這種鐵只認血脈與刀意，尋常人拿它只會割傷自己。",
      "type": "misc",
      "value": 2300,
      "weight": 2
    },
    "songyang-bracer-shard": {
      "name": "嵩陽鐵掌片",
      "ids": [
        "songyang bracer shard",
        "songyang shard",
        "嵩陽鐵掌片",
        "鐵掌片"
      ],
      "unit": "片",
      "desc": "嵩山峻極禪院古佛座下散落的一片鐵掌碎片，掌紋中隱約可見梵文；這是舊日嵩陽鐵衛護手留下的殘片。",
      "type": "misc",
      "value": 2100,
      "weight": 1
    }
  },
  "npcs": {
    "songyang-iron-guard": {
      "name": "嵩陽鐵衛 關鐵山",
      "title": "嵩山峻極禪院・嵩陽鐵衛",
      "ids": [
        "songyang iron guard",
        "guard guan tieshan",
        "關鐵山",
        "嵩陽鐵衛",
        "嵩陽鐵衛 關鐵山"
      ],
      "gender": "male",
      "level": 135,
      "desc": "嵩山峻極禪院護法鐵衛，一雙鐵掌擊石成粉。他守著舊日嵩陽鐵衛留下的護手，也守著一條規矩：鐵掌護的是人，不是名聲。",
      "flags": [
        "spar"
      ],
      "skills": {
        "unarmed": 135,
        "sword": 135,
        "dodge": 125,
        "parry": 127,
        "force": 130
      },
      "abilities": [
        {
          "name": "鐵掌開碑",
          "kind": "damage",
          "mult": 2.6,
          "chance": 0.16,
          "msg": "$N沉肩坐馬，右掌挾著沉厚掌風拍出，直取$n的$l，掌未至而勁風先到！"
        },
        {
          "name": "嵩陽鎖脈",
          "kind": "busy",
          "rounds": 2,
          "chance": 0.1,
          "msg": "$N雙掌一合，一股沉厚內勁隔空一扣，$n只覺胸口一窒，招式慢了半拍！"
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
          "鐵掌練到最後，練的是收手的分寸。",
          "*雙掌相擊，聲如金石相鳴。",
          "站樁先站三年，再談出掌。"
        ]
      },
      "ask": {
        "嵩陽鐵衛|關鐵山|鐵掌|護手": "這雙鐵掌不是用來逞凶的。你若真想帶走嵩陽鐵護手，先讓我看看你的掌夠不夠穩、心夠不夠正。",
        "嵩山|峻極禪院|鐵掌片|試煉": "掌片落在峻極禪院的古佛座下；拾到它，再來找我。過了我的鐵掌，護手才配跟你下山。"
      }
    },
    "zixia-sword-warden": {
      "name": "紫霞劍衛 明塵",
      "title": "華山蒼龍嶺・紫霞劍衛",
      "ids": [
        "zixia sword warden",
        "warden mingchen",
        "明塵",
        "紫霞劍衛",
        "紫霞劍衛 明塵"
      ],
      "gender": "male",
      "level": 150,
      "desc": "華山蒼龍嶺上守護紫霞秘笈的劍衛，一身洗得發白的青衫，掌中長劍泛著一層淡淡紫氣。他守著紫霞歸處的舊碑，等待一位能讓紫霞重新亮起的人。",
      "flags": [
        "spar"
      ],
      "skills": {
        "unarmed": 150,
        "sword": 150,
        "dodge": 140,
        "parry": 142,
        "force": 145
      },
      "abilities": [
        {
          "name": "紫霞貫日",
          "kind": "damage",
          "mult": 2.7,
          "chance": 0.16,
          "msg": "$N長劍一振，劍身泛起紫霞，一道紫虹如貫日般破空刺向$n的$l！"
        },
        {
          "name": "雲台鎖劍",
          "kind": "busy",
          "rounds": 2,
          "chance": 0.11,
          "msg": "$N劍勢一轉，紫氣如雲台般層層收束，$n的招式被緊緊鎖住，一時遞不出去！"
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
          "紫霞起時，萬籟俱寂。",
          "*長劍斜指地面，一縷紫氣沿劍脊緩緩流動。",
          "劍招可以學，劍心只能自己養。"
        ]
      },
      "ask": {
        "紫霞劍衛|明塵|紫霞|紫霞神功": "紫霞不是紫氣，是日出前那一道最乾淨的光。想讀紫霞秘笈，先看你的劍心夠不夠明。",
        "蒼龍嶺|華山|思過崖|試煉": "蒼龍嶺的風最烈，也最能吹醒執念。碑後藏著舊日劍痕；你既來此，便與我對上三劍。"
      }
    }
  },
  "spawns": {
    "smithy": [
      {
        "item": "red-blade-iron",
        "max": 1
      }
    ],
    "xuankong-temple": [
      {
        "item": "songyang-bracer-shard",
        "max": 1
      }
    ],
    "songshan-temple": [
      {
        "npc": "songyang-iron-guard",
        "max": 1
      }
    ],
    "huashan-ridge": [
      {
        "npc": "zixia-sword-warden",
        "max": 1
      }
    ]
  },
  "lines": {
    "w-jianghu-side-weapon": {
      "finalItems": [
        "w-jianghu/blood-red-blade"
      ],
      "steps": {
        "1": {
          "title": "鐵鋪取血鐵",
          "desc": "到臨安打鐵鋪・龍門鏢局（smithy）一角拾取「血紅刀鐵」。",
          "goal": {
            "type": "collect",
            "item": "w-jianghu/red-blade-iron",
            "count": 1
          },
          "done": "你在打鐵鋪的舊鐵堆下摸到一塊暗紅礦鐵，鐵面血紋如活物般微微流動。"
        },
        "2": {
          "title": "龍門覆命",
          "desc": "把「血紅刀鐵」交給臨安打鐵鋪的薛慶年，請他開爐鑄造血紅刀。",
          "goal": {
            "type": "give",
            "npc": "w-jianghu/smith",
            "item": "w-jianghu/red-blade-iron"
          },
          "done": "薛慶年把血紅刀鐵投入爐火，火色由金轉赤；他掄錘百餘下，一柄血紅刀破爐而出，刀身映著爐火如流動的血。"
        }
      }
    },
    "w-jianghu-side-armor": {
      "finalItems": [
        "w-jianghu/songyang-bracers"
      ],
      "steps": {
        "1": {
          "title": "懸空寺取片",
          "desc": "到恆山懸空寺（xuankong-temple）的舊佛座下拾取「嵩陽鐵掌片」。",
          "goal": {
            "type": "collect",
            "item": "w-jianghu/songyang-bracer-shard",
            "count": 1
          },
          "done": "你在古佛座下的積塵中拾起一片鐵掌殘片，掌紋間梵文隱隱流轉。"
        },
        "2": {
          "title": "嵩陽鐵掌",
          "desc": "到嵩山峻極禪院（songshan-temple），與「嵩陽鐵衛 關鐵山」切磋，贏回完整的嵩陽鐵護手。",
          "goal": {
            "type": "duel",
            "target": "w-jianghu/songyang-iron-guard",
            "count": 1
          },
          "done": "關鐵山收掌後大笑，自佛龕後取出一副完整護手：「掌片認主了。這副嵩陽鐵護手，往後替你擋刀。」"
        }
      }
    },
    "w-jianghu-side-book": {
      "finalItems": [
        "w-jianghu/zixia-manual"
      ],
      "steps": {
        "1": {
          "title": "蒼龍嶺",
          "desc": "沿華山思過崖登上蒼龍嶺（huashan-ridge），追尋紫霞歸處的舊碑。",
          "goal": {
            "type": "enter",
            "room": "w-jianghu/huashan-ridge"
          },
          "done": "蒼龍嶺上風聲如濤，一位青衫劍客立在舊碑前，劍脊紫氣流轉，正靜靜候你。"
        },
        "2": {
          "title": "紫霞三劍",
          "desc": "在蒼龍嶺與「紫霞劍衛 明塵」切磋三劍，讓紫霞秘笈重見天日。",
          "goal": {
            "type": "duel",
            "target": "w-jianghu/zixia-sword-warden",
            "count": 1
          },
          "done": "明塵收劍入鞘，一掌拍開舊碑暗格，取出泛黃的《紫霞秘笈》：「紫霞歸處，不在碑下，在拿到它的人心裡。」"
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

applyJinyongExtras(zoneData);
export default zoneData;

import { applyEastDreamExtras } from './extra-east-dream.js';
// 第二行星「費摩爾帝國」：星團本體高階延伸區（設計書 §3 星團本體／fillmore）。
// 由星港碼頭搭星際航線（fly）抵達；城內以皇都廣場為樞紐，騎士館、競技場、紅岩高地與觀星台各自成環。
const zoneData = {
  id: 'fillmore',
  name: '費摩爾帝國・皇都',
  reset: 900,

  rooms: {
    'port': {
      name: '費摩爾皇都星港',
      desc: '皇都星港建在紅岩高原的邊緣，十二座白銀色泊位環成半圓，費摩爾帝國的旗艦在晨光中泛著冷藍色的金屬光澤。穿著銀甲的王室騎士在登艦橋前逐一查驗通行證，港務塔上的航班燈號一明一滅；廣場在東邊，技師工坊的鐵門在南邊。',
      exits: { east: 'plaza', south: 'workshop' },
      flags: ['outdoor', 'city', 'spaceport', 'hangar'],
      spawns: [{ npc: 'port-master', max: 1 }],
      details: {
        '泊位|旗艦|銀甲|騎士': '泊位上的旗艦船身刻著費摩爾王室的家徽，騎士們說那艘船曾載著先王征戰過星海；船腹的裝甲板上還留著幾道沒有修補的舊創。',
        '港務塔|航班|燈號': '燈牌上寫著「格利斯王都　定期航線」「拉特蘭港　不定期航線」；最下面一行是「費摩爾皇都　境內航線」。',
      },
    },
    'plaza': {
      name: '皇都廣場',
      desc: '廣場鋪著整齊的灰白石磚，正中央是一座高舉長劍的建國騎士雕像，四周圍著低矮的玫瑰園與販賣熱茶、烤餅的小攤。王都居民穿著厚重呢絨來來往往，廣場北面是觀星台，東面是諾耶・希爾提斯騎士館，南面通往市集，西面回到星港。',
      exits: { west: 'port', east: 'knight-hall', north: 'observatory', south: 'market' },
      flags: ['outdoor', 'city'],
      spawns: [{ npc: 'plaza-herald', max: 1 }],
      details: {
        '雕像|建國騎士|騎士像': '雕像的劍尖指向天際，底座刻著一句古費摩爾語；傳令官說那句話的意思是「王國不是土地，是承諾」。',
        '玫瑰園|攤|熱茶': '玫瑰園裡的花是從舊王宮移植來的，每年只有皇室成員與立下大功的騎士才能摘一朵。',
      },
    },
    'knight-hall': {
      name: '諾耶・希爾提斯騎士館',
      desc: '騎士館是一座有著尖拱窗與飛扶壁的古老石殿，走廊兩側掛滿歷代團長與陣亡騎士的畫像，盾牌與長劍在燭光下泛著微光。館內學徒正對著木人練盾陣，教習的喝令聲在穹頂下迴盪。西面是皇都廣場，東面通往帝國競技場，南面是斷劍酒館，北面是皇都大道。',
      exits: { west: 'plaza', east: 'arena', south: 'tavern', north: 'imperial-road' },
      flags: ['city'],
      spawns: [{ npc: 'knight-captain', max: 1 }],
      details: {
        '畫像|團長|盾牌|長劍': '最裡面那幅畫像沒有畫臉，只畫了一面佈滿裂痕的盾；底座的小字寫著「無名之盾，守至最後」。',
        '學徒|木人|盾陣': '兩名見習騎士正按照教習的節拍舉盾、轉身、並步，木人被撞得咚咚作響，盾陣卻始終沒有露出一絲縫隙。',
      },
    },
    'arena': {
      name: '帝國競技場',
      desc: '巨大的橢圓形競技場由紅砂岩砌成，看台上方懸著四面帝國家徽旗，沙地中央留著前一日比試的劍痕與盾牌碎片。此刻場中沒有觀眾，只有幾名競技場衛士在整理兵器架；西面是騎士館，北面是皇宮門前的御道，南面通往旅店。',
      exits: { west: 'knight-hall', north: 'palace-gate', south: 'inn' },
      flags: ['city'],
      spawns: [{ npc: 'arena-master', max: 1 }],
      details: {
        '沙地|劍痕|盾牌碎片': '沙地裡半埋著一塊刻有團徽的盾牌碎片，邊緣被斬得十分平整，看得出那一劍沒有半點猶豫。',
        '看台|家徽旗|兵器架': '看台上的家徽旗在風裡獵獵作響；兵器架上的練習劍都沒有開刃，卻被磨得發亮。',
      },
    },
    'palace-gate': {
      name: '王宮御道・白銀門',
      desc: '御道兩旁種著高大的白楊，盡頭是費摩爾王宮的白銀大門，門上浮雕著初代皇帝與十二騎士立誓的場景。衛士持戟分立兩側，不時有騎馬的信使從門內馳出。門前廣場向南直通競技場，西邊沿御道可回騎士館，御道盡頭是皇都大道。',
      exits: { south: 'arena', west: 'imperial-road' },
      flags: ['city'],
      spawns: [{ npc: 'palace-guard', max: 1 }],
      details: {
        '白銀門|浮雕|大門': '白銀門上的浮雕已經被歲月磨得有些模糊，但十二騎士舉劍立誓的姿勢仍清晰可辨。',
        '衛士|信使|白楊': '衛士的戟尖在日光下亮得刺眼；一名信使翻身下馬時，靴底還沾著紅岩高地的赤色塵土。',
      },
    },
    'imperial-road': {
      name: '皇都大道',
      desc: '一條筆直的石板大道從皇宮白銀門向西延伸，兩側是帝國各部院的官署與高聳的鐘塔。巡邏騎士的馬蹄聲在石板上清脆作響，幾名文官夾著卷宗匆匆走過。大道西端是觀星台，南面接騎士館，東面通往白銀門。',
      exits: { east: 'palace-gate', west: 'observatory', south: 'knight-hall' },
      flags: ['outdoor', 'city'],
      spawns: [{ npc: 'patrol-knight', max: 1 }],
      details: {
        '官署|鐘塔|卷宗': '官署門口的木牌寫著「軍務」「星航」「禮儀」；鐘塔的指針停在午後三刻，塔下有人正在校對帝國的標準時間。',
        '巡邏騎士|馬蹄|文官': '巡邏騎士的披風上繡著費摩爾的銀色鳶尾，經過官署時，文官們紛紛讓到路旁。',
      },
    },
    'observatory': {
      name: '費摩爾觀星台',
      desc: '觀星台建在皇都的最高處，穹頂的銅製星圖可以隨著齒輪轉動，望遠鏡的鏡筒斜指星空。牆上掛著歷代星象紀錄與一幅標滿航線的星圖，角落的書桌上攤著未完成的論文。南面是皇都廣場，東面沿皇都大道可回騎士館。',
      exits: { south: 'plaza', east: 'imperial-road' },
      flags: ['city'],
      spawns: [{ npc: 'observatory-sage', max: 1 }],
      details: {
        '星圖|望遠鏡|銅製星圖': '銅製星圖上有一顆星被特別圈了出來，旁邊的批註寫著「史坦德彗星，週期性回歸；其碎晶可助修士破境」。',
        '論文|書桌|紀錄': '書桌最上層的論文題目是《論紅岩高地之磁場與星港航線》，頁邊密密麻麻都是老觀星者的批註。',
      },
    },
    'workshop': {
      name: '星港技師工坊',
      desc: '工坊裡擺著半拆解的 MH 骨架與一座巨大的引擎測試台，油污的鐵桌上散落著扳手、焊槍與零件圖紙。風箱呼哧作響，火星從鍛爐裡濺出來，照得牆上的設計圖一片橘紅。北面是星港碼頭，東面是市集。',
      exits: { north: 'port', east: 'market' },
      flags: ['city'],
      spawns: [{ npc: 'engineer', max: 1 }],
      details: {
        'MH 骨架|引擎|測試台': '測試台上的引擎發出低沉的轟鳴，轉速表的指針在紅線邊緣顫抖；技師隨手一巴掌拍在機殼上，指針竟乖乖退了回去。',
        '圖紙|設計圖|零件': '牆上的設計圖畫著一套可以加裝在 MH 肩甲上的小型護盾，角落用紅筆寫著「原型・勿碰」。',
      },
    },
    'market': {
      name: '紅岩市集',
      desc: '市集沿著廣場南邊的斜坡展開，攤位上堆著紅岩高地特產的礦石、毛皮與藥草，也有從星港運來的異國香料與晶片。商販的吆喝聲此起彼落，幾個孩子在攤位間追逐。北面回皇都廣場，西面是技師工坊，東面是斷劍酒館。',
      exits: { north: 'plaza', west: 'workshop', east: 'tavern' },
      flags: ['outdoor', 'city'],
      spawns: [{ npc: 'merchant', max: 1 }],
      details: {
        '礦石|紅岩|晶片': '攤主拿起一塊赤紅色的礦石對著日光端詳：「紅岩高地深處挖出來的，拿在手裡會發熱，做成護符最好。」',
        '藥草|毛皮|香料': '一個滿頭銀髮的老婦把晒乾的藥草分門別類綁成小束，嘴裡念著每種藥草的性味與禁忌。',
      },
    },
    'tavern': {
      name: '斷劍酒館',
      desc: '酒館的招牌是一柄斷成兩截的長劍，據說是某位戰敗騎士留下的。厚重的橡木吧台後，老闆擦拭著一只刻著團徽的銀杯，牆上掛滿退役騎士的盾牌與泛黃的通緝令。爐火燒得正旺，酒客們低聲談著邊境與王位。北面是騎士館，西面是市集，東面是旅店。',
      exits: { north: 'knight-hall', west: 'market', east: 'inn' },
      flags: ['city'],
      spawns: [{ npc: 'tavern-keeper', max: 1 }],
      details: {
        '斷劍|招牌|銀杯': '斷劍的劍身上刻著一行小字：「劍可斷，誓不可折。」老闆說那是他祖父的劍。',
        '盾牌|通緝令|酒客': '通緝令上畫著一名戴著鐵面具的叛逃騎士，懸賞金額被改過好幾次，越改越高。',
      },
    },
    'inn': {
      name: '紅岩旅店',
      desc: '旅店的房間不多，但每一間都打掃得乾乾淨淨，床頭放著一壺熱茶與一小碟蜜餞。從窗戶望出去，能看見競技場的看台與遠處星港的燈光。掌櫃正在櫃檯後整理鑰匙，樓下酒館的談笑聲隱約傳來。北面是競技場，西面是酒館，東面通往紅岩高地。',
      exits: { north: 'arena', west: 'tavern', east: 'red-rock' },
      flags: ['inn', 'city'],
      spawns: [{ npc: 'innkeeper', max: 1 }],
      details: {
        '床|熱茶|蜜餞': '被褥帶著太陽曬過的味道，蜜餞是紅岩高地的野莓做的，酸中帶甜。',
        '窗|看台|燈光': '窗外競技場的看台在暮色中像一彎巨大的石月，再遠一點，星港的航燈已經亮起。',
      },
    },
    'red-rock': {
      name: '紅岩高地',
      desc: '皇都東面的紅岩高地寸草不生，赤紅色的岩層在風化下形成一道道奇特的石柱，夕照時整片高地像被火燒過一樣。風裡帶著礦物的腥味，遠處有幾隻棲在岩縫間的高原猛禽。高地邊緣立著一塊風化的界碑，西面沿石階可回紅岩旅店。',
      exits: { west: 'inn' },
      flags: ['outdoor', 'wild'],
      spawns: [{ npc: 'red-rock-sentinel', max: 1 }],
      details: {
        '石柱|岩層|紅岩': '石柱的斷面裡夾著一層層暗紅色的礦脈，在陽光下像凝固的火；哨兵說高地深處還有更古老的礦坑。',
        '猛禽|高原|界碑': '一隻猛禽落在界碑頂端，歪著頭打量來人。界碑上的字跡已模糊，只能勉強辨出「費摩爾」與「高地」幾個字。',
      },
    },
  },

  npcs: {
    'port-master': {
      name: '港務長 羅德', ids: ['rod', 'port master', '羅德', '港務長', '港務長 羅德'], gender: 'male', level: 140,
      desc: '羅德在費摩爾皇都星港當了三十年港務長，臉上的風霜比泊位上的漆還厚。他一手拿著航班簿，一手握著老式通訊器，對每一艘進出港口的船都記得清清楚楚。',
      flags: ['nokill'], skills: { unarmed: 140, force: 140, dodge: 110, parry: 120 }, enable: { unarmed: 'unarmed' },
      chat: { chance: 0.05, lines: ['星港的規矩不多：別擋登艦橋，別碰軍用泊位。', '要飛去哪兒？在碼頭輸入 fly 就行。'] },
      ask: { '星港|航線|費摩爾|船': '往格利斯王都的船定期開；往拉特蘭港的要看天氣。你們修士若想搭船，就在這座碼頭辦理。' },
    },
    'plaza-herald': {
      name: '皇都傳令 伊凡', ids: ['ivan', 'herald', '伊凡', '傳令', '皇都傳令'], gender: 'male', level: 110,
      desc: '伊凡穿著整潔的傳令官制服，腰間掛著一卷蓋了王室火漆的命令。他站在建國騎士雕像旁，替來往的行人指路，也替皇宮傳達一些不痛不癢的公告。',
      flags: ['nokill'], skills: { unarmed: 110, force: 110, dodge: 90, parry: 90 }, enable: { unarmed: 'unarmed' },
      chat: { chance: 0.05, lines: ['皇都廣場往北是觀星台，往東是騎士館，往南是市集。', '王宮今日沒有新的公告，諸位請勿在御道逗留。'] },
    },
    'knight-captain': {
      name: '費摩爾騎士團長 諾耶', ids: ['noe', 'knight captain', '諾耶', '騎士團長', '費摩爾騎士團長'], gender: 'male', level: 260,
      desc: '諾耶・希爾提斯家族的當代團長，銀灰色的短髮下是一雙沉靜的眼睛。他身上的銀甲沒有多餘裝飾，只有左肩一道舊劍痕；據說他曾在紅岩高地獨自擋下整隊叛軍。',
      flags: ['spar'], skills: { sword: 260, parry: 250, force: 260, dodge: 210, unarmed: 200 }, enable: { sword: 'sword', parry: 'sword', force: 'force' },
      chat: { chance: 0.04, lines: ['盾不是用來躲的，是用來替身後的人站著的。', '想練劍？競技場的沙地比這裡寬敞。'] },
      ask: { '騎士|騎士團|費摩爾|劍|盾': '費摩爾騎士團以守護為誓。你若想切磋，我可陪你過幾招；若只是問路，皇都大道往北再往東便是王宮。' },
    },
    'arena-master': {
      name: '競技場主 巴洛', ids: ['balo', 'arena master', '巴洛', '競技場主'], gender: 'male', level: 200,
      desc: '巴洛曾是帝國的幻象騎士候選，退役後接下競技場。他赤著雙臂站在沙地邊，胸口有一道從肩頭斜到腰際的舊疤，說起當年的對手仍兩眼發亮。',
      flags: ['spar'], skills: { blade: 200, unarmed: 200, force: 200, dodge: 170, parry: 180 }, enable: { blade: 'blade', parry: 'parry', force: 'force' },
      chat: { chance: 0.04, lines: ['沙地不會說謊，站上去的人才知道自己幾分斤兩。', '帝國的競技場沒有觀眾也照樣開門，想試試嗎？'] },
      ask: { '競技場|比試|競技|騎士': '想上場比試，得先問過我。規矩只有一條：點到為止，輸了別記恨。' },
    },
    'palace-guard': {
      name: '王宮衛士 蓋瑞', ids: ['gary', 'palace guard', '蓋瑞', '王宮衛士'], gender: 'male', level: 180,
      desc: '蓋瑞握著長戟站在白銀門前，銀色頭盔下露出一雙警覺的眼睛。他在王宮前守了十二年，從沒讓任何一個沒有通行證的人踏進門半步。',
      flags: ['guard'], skills: { blade: 180, force: 180, dodge: 150, parry: 160 }, enable: { blade: 'blade', parry: 'parry', force: 'force' },
      chat: { chance: 0.04, lines: ['白銀門後是王室重地，閒人止步。', '要見團長？他在騎士館，不在王宮。'] },
    },
    'patrol-knight': {
      name: '巡邏騎士 萊恩', ids: ['ryan', 'patrol knight', '萊恩', '巡邏騎士'], gender: 'male', level: 150,
      desc: '萊恩騎著一匹棗紅色的軍馬，銀色披風在風裡獵獵作響。他是騎士團裡最年輕的巡邏隊長，巡起街來一絲不苟，連攤販擺出界線半寸都要管。',
      flags: ['nokill'], skills: { sword: 150, force: 150, dodge: 130, parry: 140 }, enable: { sword: 'sword', parry: 'parry', force: 'force' },
      chat: { chance: 0.04, lines: ['皇都大道禁止奔跑，也禁止鬥毆。', '觀星台在這條路西邊，別走過頭了。'] },
    },
    'observatory-sage': {
      name: '觀星者 奧托', ids: ['otto', 'stargazer', '奧托', '觀星者', '觀星者 奧托'], gender: 'male', level: 220,
      desc: '奧托的鬍鬚像一團被星火燒過的亂草，長袍上沾滿墨漬與銅綠。他相信星辰的運行與修士的破境之間有一條看不見的線，花了四十年只為證明它。',
      flags: ['nokill'], skills: { spells: 220, force: 220, dodge: 150, parry: 140 }, enable: { spells: 'spells', parry: 'parry', force: 'force' },
      chat: { chance: 0.05, lines: ['星圖不會騙人，騙人的是看星的人。', '史坦德彗星快回來了，那代表又有人要破境了。'] },
      ask: { '星|星圖|觀星|破境|史坦德': '史坦德彗星的碎晶能助修士突破；它在星圖上的軌道每隔一段歲月便會回到這裡。你若到了煉虛、合體、大乘的門檻，或許該多留意星劫。' },
    },
    'engineer': {
      name: '技師 莫里', ids: ['mori', 'engineer', '莫里', '技師'], gender: 'male', level: 120,
      desc: '莫里整天埋在零件與油污裡，左手小指少了半截，據說是年輕時測試引擎留下的紀念。他對 MH 的熟悉程度遠超過對人的耐心。',
      flags: ['shopkeeper', 'nokill'], skills: { unarmed: 120, force: 120, dodge: 90, parry: 100 }, enable: { unarmed: 'unarmed' },
      shop: {
        sells: ['common/spad', 'common/knight-armor', 'common/steel-spear', 'common/steel-saber', 'common/helmet', 'common/boots', 'common/gloves', 'star-port-chip'],
      },
      chat: { chance: 0.04, lines: ['別碰那張圖紙！那是原型！', '引擎不是越吵越好，聽聲音就知道它舒不舒服。'] },
      ask: {
        '光劍|spad|兵器': '騎士光劍、騎士鎧、鋼槍鋼刀這裡都有現貨；星港晶片我也收，一枚兩千二。',
        '星港晶片|晶片': '星港的晶片裡存著航班與合約，商販莉娜也賣，不過我這兒的貨都是從技師工坊流出來的。',
        'MH|機甲|引擎': 'MH 的骨架與引擎我閉著眼都能拆；想改裝機體，去王都機庫找對的人。',
      },
    },
    'merchant': {
      name: '商販 莉娜', ids: ['lina', 'merchant', '莉娜', '商販'], gender: 'female', level: 100,
      desc: '莉娜的攤位是紅岩市集最熱鬧的一個，她總能從不知哪條航線弄來稀奇的貨物，也能把一塊普通礦石說成稀世珍寶。',
      flags: ['shopkeeper', 'nokill'], skills: { unarmed: 100, force: 100, dodge: 90, parry: 80 }, enable: { unarmed: 'unarmed' },
      shop: {
        sells: ['red-rock-jerky', 'star-port-chip', 'common/salve', 'common/jing-pill', 'common/neili-pill', 'common/zhuji-pill', 'common/jindan-pill', 'common/dry-ration', 'common/waterskin'],
      },
      chat: { chance: 0.05, lines: ['紅岩礦石、高原藥草、星港晶片，要什麼有什麼！', '這位客官眼光真好，這塊礦石可是從高地最深處挖出來的。'] },
      ask: {
        '丹藥|補給|買賣': '金創藥、養精丹、回氣丹、築基丹、凝金丹都有；紅岩肉乾與水袋也備著，出城前記得帶足。',
        '星港晶片|晶片|貨物': '星港晶片一枚兩千二，存著航班和商會合約；技師莫里也賣，但我的貨比他的新。',
        '紅岩高地|市集': '紅岩市集就在廣場南邊，往西是技師工坊，往東是斷劍酒館；高地深處的礦坑早就封了，別亂鑽。',
      },
    },
    'tavern-keeper': {
      name: '酒館老闆 老約', ids: ['old joe', 'tavern keeper', '老約', '酒館老闆'], gender: 'male', level: 90,
      desc: '老約的祖父曾是一名騎士，留下那柄掛在門口的斷劍。他繼承了酒館，也繼承了那柄劍的故事，只是他更擅長倒酒而不是揮劍。',
      flags: ['shopkeeper', 'nokill'], skills: { unarmed: 90, force: 90, dodge: 80, parry: 80 }, enable: { unarmed: 'unarmed' },
      shop: {
        sells: ['red-rock-ale', 'red-rock-jerky', 'common/bread', 'common/dumpling', 'common/dry-ration', 'common/waterskin'],
      },
      chat: { chance: 0.05, lines: ['來一杯紅岩麥酒？喝完就不怕高地的風了。', '那柄斷劍啊，劍可斷，誓不可折。'] },
      ask: {
        '酒|吃的|補給': '紅岩麥酒一壺三十，紅岩肉乾一包十八；麵包、包子、乾糧和水袋也都有。',
        '斷劍|騎士|老約': '那柄斷劍是我祖父留下的。他老人家說，劍可斷，誓不可折。',
        '皇都|競技場|旅店': '往北是騎士館，往東是紅岩旅店；競技場在騎士館東邊，貴族區從觀星台往北。',
      },
    },
    'innkeeper': {
      name: '旅店掌櫃 瑪莎', ids: ['martha', 'innkeeper', '瑪莎', '旅店掌櫃'], gender: 'female', level: 80,
      desc: '瑪莎把旅店打理得井井有條，房價公道，熱茶永遠是滾的。她常說旅人最需要的不是什麼山珍海味，而是一張能安心睡到天亮的床。',
      flags: ['shopkeeper', 'nokill'], skills: { unarmed: 80, force: 80, dodge: 70, parry: 70 }, enable: { unarmed: 'unarmed' },
      shop: { sells: ['red-rock-ale', 'red-rock-jerky', 'common/bread', 'common/waterskin'] },
      chat: { chance: 0.05, lines: ['樓上房間都收拾好了，熱茶在床頭。', '競技場往北走，紅岩高地從東邊的門出去。'] },
      ask: {
        '住店|休息|房錢': '樓上房間都收拾好了，輸入 rest 就能歇一晚；熱茶在床頭，紅岩麥酒和肉乾也備著。',
        '競技場|紅岩高地': '競技場往北走，紅岩高地從東邊的門出去；高地風大，記得多帶壺酒。',
        '費摩爾|皇都': '費摩爾皇都以皇都廣場為樞紐，星港在西邊，王宮在北邊，市集在南邊。',
      },
    },
    'red-rock-sentinel': {
      name: '紅岩哨兵 卡爾', ids: ['karl', 'sentinel', '卡爾', '紅岩哨兵'], gender: 'male', level: 160,
      desc: '卡爾裹著厚實的羊皮披風，臉被高原的風吹得通紅。他每天沿著紅岩高地的界碑走一圈，記錄猛禽的巢與礦脈的裂縫。',
      flags: ['nokill'], skills: { blade: 160, force: 160, dodge: 130, parry: 140 }, enable: { blade: 'blade', parry: 'parry', force: 'force' },
      chat: { chance: 0.05, lines: ['高地深處的礦坑早就封了，別往裂縫裡鑽。', '這些石柱在夕照下最漂亮，像一整片燒紅的劍。'] },
    },
  },
};

applyEastDreamExtras('fillmore', zoneData);

export default zoneData;

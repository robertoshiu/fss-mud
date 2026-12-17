// v89：韋小寶十大組織人物（御前侍衛／朝廷武職／平西王府／天地會青木堂／神龍教／沐王府／少林清涼寺／王屋派／鐵劍門／羅剎／台灣）
// 以及揚州麗春院外前哨、廈門渡口、台灣延平郡王府府門／偏廳與相關道具。
// 由 luding-extra.js 在 w-xiake 載入時呼叫；只新增／校正本模組內容，不覆蓋其他模組或故事。
const ORG_ROOMS = {
  'lichun-court': {
    name: '揚州・麗春院外安全前哨',
    desc: '麗春院燈火通明的後門外，是一條掛著紅燈籠的青石小巷。韋小寶在院裡招呼客人，外頭這片小院卻是他與朋友接頭、喘口氣的安全地方；南邊可進麗春院，北邊回揚州街市。',
    flags: ['safe', 'city'],
    exits: { north: 'lichun' },
    details: {
      '紅燈籠': '巷口兩盞紅燈籠是麗春院的招牌，燈下常年擺著一張小桌，供人歇腳、等人。',
      '韋小寶': '小寶常從後門溜出來透氣，若他不在院裡，多半就在這小巷附近。',
    },
    spawns: [{ npc: 'lichun-runner', max: 1 }],
  },
  'xiamen-ferry': {
    name: '廈門・東海渡口',
    desc: '廈門港的渡口擠滿了漁船與戰船，海風帶著鹹味。福建水師的旗幟在碼頭邊獵獵作響；往西北可回山海關，東邊的海路可通往台灣與通吃島。',
    flags: ['safe', 'outdoor'],
    exits: { northwest: 'shanhai-pass' },
    details: {
      '水師戰船': '碼頭邊停著福建水師的戰船，船身漆著「施」字大旗，砲門緊閉。',
      '渡口木牌': '木牌上寫著「廈門渡口：往台灣、通吃島、東海各島」，字跡被海風吹得發白。',
    },
    spawns: [{ npc: 'shi-lang', max: 1 }, { npc: 'wang-jinbao', max: 1 }, { npc: 'sun-sike', max: 1 }],
  },
  'yanping-gate': {
    name: '台灣・延平郡王府府門',
    desc: '延平郡王府的朱紅大門矗立在台南街頭，門前一對石獅子守著「延平郡王府」匾額。府門東面可入王府正殿，西面是偏廳；府內守衛森嚴，來往皆是台灣文武。',
    flags: ['safe', 'outdoor'],
    exits: { east: 'yanping-palace' },
    details: {
      '延平郡王府匾額': '金漆匾額上書「延平郡王府」五個大字，相傳是鄭成功時代留下的舊匾。',
      '府門石獅': '石獅子腳下刻著「東寧」二字，往日台灣百姓經過時都要放輕腳步。',
    },
    spawns: [{ npc: 'yanping-guard', max: 1 }],
  },
  'yanping-side-hall': {
    name: '台灣・延平郡王府偏廳',
    desc: '王府西側的偏廳比正殿清靜許多，茶几上擺著未收的兵書與銀票帳簿。二公子鄭克塽常在此會客；偏廳往西可回王府正殿，門外便是府門。',
    flags: ['indoor'],
    exits: { west: 'yanping-palace' },
    details: {
      '銀票帳簿': '帳簿上密密麻麻記著京城商號的銀票往來，有幾頁被撕去，只剩下半張欠條的存根。',
      '兵書': '案上攤著《練兵實紀》與台灣海圖，書頁邊角寫滿了批註。',
    },
    spawns: [{ npc: 'zheng-keshuang-2', max: 1 }],
  },
};

const ORG_ITEMS = {
  'wei-io-u': {
    name: '鄭克塽第一張銀票欠條', ids: ['wei iou', 'wei-io-u', '第一張欠條', '銀票欠條', '鄭克塽欠條'], unit: '張',
    desc: '鄭克塽親筆畫押的銀票欠條，墨跡尚新，金額後面還蓋著延平王府的小印；韋小寶說，這只是第一張。',
    type: 'misc', value: 8000, weight: 1,
  },
  'zheng-keshuang-jade': {
    name: '鄭克塽玉佩', ids: ['zheng keshuang jade', 'keshuang jade', '鄭克塽玉佩', '延平玉佩'], unit: '枚',
    desc: '延平王府二公子鄭克塽隨身玉佩，玉色溫潤，背面刻著「克塽」二字與延平郡王府家徽。',
    type: 'armor', armor: { slot: 'accessory', ac: 4 }, value: 9000, weight: 1,
  },
  'dongning-surrender': {
    name: '東寧降表', ids: ['dongning surrender', 'taiwan surrender', '東寧降表', '投降表'], unit: '卷',
    desc: '延平郡王鄭經請降的正式表文，鈐著延平郡王大印與東寧國璽，是台灣歸順的重要憑證。',
    type: 'misc', value: 30000, weight: 1,
  },
  'wei-io-u-2': {
    name: '鄭克塽連本帶利欠條', ids: ['wei iou 2', 'wei-io-u-2', '連本帶利欠條', '第二張欠條'], unit: '張',
    desc: '鄭克塽第二張銀票欠條，這回連本帶利都算得清清楚楚；韋小寶把它收在貼身衣袋裡，笑說比銀票還值錢。',
    type: 'misc', value: 20000, weight: 1,
  },
  'weilu-badge': {
    name: '十組織履歷金牌', ids: ['weilu badge', 'resume badge', '十組織履歷金牌', '履歷金牌'], unit: '面',
    desc: '一面刻著御前侍衛、朝廷、平西王府、天地會、神龍教、沐王府、少林、王屋派、鐵劍門、台灣等印記的金牌，像是韋小寶替自己攢下的「履歷」。',
    type: 'misc', value: 12000, weight: 1,
  },
  'qiluonuofu-rifle': {
    name: '羅剎火槍', ids: ['qiluonuofu rifle', 'russian rifle', '羅剎火槍', '火槍'], unit: '把',
    desc: '羅剎火槍親衛隊配備的火槍，槍管烏沉、槍托鑲著銅片，射程不算遠卻聲勢驚人；齊洛諾夫寶貝得很。',
    type: 'weapon', weapon: { skill: 'staff', damage: 32 }, value: 12000, weight: 3,
  },
  'qinwang-seal': {
    name: '康親王官印', ids: ['qinwang seal', 'kang prince seal', '康親王官印', '官印'], unit: '方',
    desc: '和碩康親王的官印，印紐雕著盤龍，印文是滿漢合璧的「康親王寶」；蓋在公文上，代表朝廷的顏面。',
    type: 'misc', value: 18000, weight: 2,
  },
  'shi-lang-badge': {
    name: '水師令牌', ids: ['shi lang badge', 'navy token', '水師令牌', '施琅令牌'], unit: '面',
    desc: '福建水師的調兵令牌，正面刻著「水師提督施」，背面是廈門港的潮汐圖；持此令可通行水師各營。',
    type: 'misc', value: 15000, weight: 1,
  },
};

function makeSkills(role, lv) {
  const l = Math.max(1, lv);
  if (role === 'unarmed') return { unarmed: l, force: l, parry: Math.max(1, l - 5), dodge: Math.max(1, l - 8), literate: Math.min(60, l) };
  if (role === 'staff') return { staff: l, parry: Math.max(1, l - 5), force: Math.max(1, l - 8), dodge: Math.max(1, l - 8) };
  if (role === 'blade') return { blade: l, parry: Math.max(1, l - 5), dodge: Math.max(1, l - 5), force: Math.max(1, l - 8) };
  return { sword: l, parry: Math.max(1, l - 5), dodge: Math.max(1, l - 5), force: Math.max(1, l - 8), literate: Math.min(60, l) };
}

function makeEnable(role) {
  if (role === 'unarmed') return { unarmed: 'unarmed', force: 'force', parry: 'unarmed', dodge: 'dodge' };
  if (role === 'staff') return { staff: 'staff', parry: 'staff', force: 'force', dodge: 'dodge' };
  if (role === 'blade') return { blade: 'blade', parry: 'blade', force: 'force', dodge: 'dodge' };
  return { sword: 'sword', parry: 'sword', force: 'force', dodge: 'dodge' };
}

function makeAbilities(spec) {
  const arts = spec.arts || [`${spec.name}拳`, `${spec.name}掌`];
  const useW = spec.weapon ? '$w' : '';
  return [
    { name: arts[0], kind: 'damage', mult: 2.15 + Math.min(0.55, (spec.level || 60) / 300), chance: 0.15,
      msg: `$N一招「${arts[0]}」，${useW}帶起一陣勁風，直取$n的$l！` },
    { name: arts[1], kind: 'aoe', mult: 1.65 + Math.min(0.3, (spec.level || 60) / 500), chance: 0.1,
      msg: `$N展開「${arts[1]}」，${useW}變化莫測，罩向四周！` },
  ];
}

function makeAsk(spec) {
  const ask = {};
  ask[`${spec.name}|${spec.alt || spec.title}|來歷|身份|${spec.org}`] = `${spec.name}，${spec.title}。${spec.desc}`;
  for (const [topic, answer] of spec.topics || []) ask[topic] = answer;
  ask[`${spec.alt || spec.name}|近況|江湖|鹿鼎記`] = spec.quip || `${spec.desc}`;
  return ask;
}

const ORG_NPCS = [
  // ---------- 御前侍衛 ----------
  { key: 'zhang-kangnian', name: '張康年', title: '御前侍衛・張大哥', level: 68, room: 'shangshu-room', org: '御前侍衛', role: 'blade', weapon: 'yangzhou-sabre', alt: '康年',
    desc: '御前侍衛之一，與趙齊賢同為康熙身邊的貼身護衛，辦事機警、嘴上總帶著幾分江湖氣。', arts: ['康年刀法', '侍衛合擊'], flags: ['spar'],
    topics: [['御前侍衛|皇宮|侍衛', '我們御前侍衛日夜輪值，守著皇上與上書房；別看官不大，宮裡宮外的事都得留個心眼。'], ['韋小寶|小桂子|皇上', '小桂子如今是皇上跟前紅人，我們這些侍衛也得賣他幾分面子；不過他鬼點子多，跟他打交道要留神。'], ['趙齊賢|多隆|同僚', '趙齊賢跟我搭檔多年，多隆總管更是御前侍衛的頭兒；上書房有什麼動靜，我們最清楚。']],
    quips: ['*按了按腰間佩刀，低聲道：「宮裡規矩多，走路可得看清楚。」', '小桂子又去上書房了？皇上等他呢。'] },
  { key: 'zhao-qixian', name: '趙齊賢', title: '御前侍衛・趙二哥', level: 68, room: 'shangshu-room', org: '御前侍衛', role: 'blade', weapon: 'yangzhou-sabre', alt: '齊賢',
    desc: '御前侍衛，為人謹慎，與張康年一同護駕；平日最怕多隆責罰，也怕一不小心得罪宮裡的貴人。', arts: ['齊賢刀法', '侍衛合擊'], flags: ['spar'],
    topics: [['御前侍衛|皇宮|侍衛', '我們輪值守著上書房與神武門，宮中規矩森嚴，半點馬虎不得。'], ['韋小寶|小桂子|皇上', '小桂子近來常往來上書房，皇上對他信任得緊，我們只當沒看見。'], ['張康年|多隆|同僚', '張大哥跟我一班的；多隆總管吩咐下來的事，我們只有照辦。']],
    quips: ['*打了個哈欠，連忙站直：「上書房重地，不得喧嘩！」', '這差事看著風光，其實一天站下來腿都僵了。'] },
  { key: 'wen-youdao', name: '溫有道', title: '御前侍衛・溫大哥', level: 35, room: 'zijin-gate', org: '御前侍衛', role: 'unarmed', weapon: 'chopper', alt: '有道',
    desc: '溫氏兄弟之一，名為御前侍衛，實則貪財怕事，常在宮門附近替人通風報信；若有銀子，什麼消息都賣。', arts: ['溫氏拳', '通風報信'], flags: ['spar'],
    topics: [['溫氏兄弟|通風報信|銀子', '我們兄弟在宮裡當差，消息最靈通；只要銀子夠，誰打聽什麼都能問。'], ['韋小寶|小桂子|皇上', '小桂子出手大方，我們替他傳過幾回話；皇上今天心情如何，我們也知道一點。'], ['御前侍衛|紫禁城|神武門', '神武門來往的人多，我們守在這裡，眼睛可沒閒著。']],
    quips: ['*搓了搓手，陪笑道：「這位爺，有話好說，有話好說。」', '這年頭，消息比銀子還值錢哪。'] },
  { key: 'wen-youfang', name: '溫有方', title: '御前侍衛・溫二哥', level: 35, room: 'zijin-gate', org: '御前侍衛', role: 'unarmed', weapon: 'chopper', alt: '有方',
    desc: '溫有道的兄弟，同為御前侍衛；膽子不大，卻很會看風向，遇到麻煩溜得比誰都快。', arts: ['溫氏拳', '溜之大吉'], flags: ['spar'],
    topics: [['溫氏兄弟|通風報信|銀子', '我大哥負責打聽，我負責傳話；風聲緊的時候，我們就裝作什麼都不知道。'], ['韋小寶|小桂子|皇上', '小桂子給的賞錢夠多，我們自然替他留心；不過有些話，可不能說得太明白。'], ['紫禁城|神武門|皇宮', '宮裡頭規矩大，我們兄弟只求平安當差，別惹上大人物。']],
    quips: ['*縮了縮脖子：「這、這事我可不知道。」', '有銀子嗎？有銀子好商量。'] },
  // ---------- 朝廷武職 ----------
  { key: 'kangqinwang-jieshu', name: '康親王傑書', title: '和碩康親王', level: 50, room: 'shangshu-room', org: '朝廷', role: 'sword', weapon: 'feather-fan', alt: '康親王', flags: ['spar', 'boss'], extraDrop: 'qinwang-seal',
    desc: '大清和碩康親王，主掌朝中軍政，言談舉止盡是官場歷練；對康熙忠心，也懂得在滿漢大臣之間周旋。', arts: ['王府劍法', '官場威儀'],
    topics: [['康親王|朝廷|王爺', '本王奉皇上之命總理朝中事務，凡涉及三藩、台灣與天地會的事，都要經過本王這裡。'], ['康熙|皇上|朝局', '皇上年少有為，朝中雖有權臣，卻也正一步步收回大權；本王只求大清江山穩固。'], ['三藩|吳三桂|平西王', '平西王吳三桂在三藩之中勢力最大，朝廷對他早有防備，只是時機未到。']],
    quips: ['*端起茶碗，不緊不慢地道：「年輕人，說話要留有餘地。」', '朝堂之上，最要緊的是知道什麼時候該開口。'] },
  { key: 'shi-lang', name: '施琅', title: '福建水師提督', level: 130, room: 'xiamen-ferry', org: '朝廷', role: 'staff', weapon: 'huatie-spear', alt: '施提督', flags: ['spar', 'boss'], extraDrop: 'shi-lang-badge',
    desc: '福建水師提督，熟悉海戰與台灣水道，治軍嚴明。他曾在鄭氏麾下效力，如今率水師駐守廈門，是朝廷平台灣的關鍵人物。', arts: ['水師槍法', '樓船破浪'],
    topics: [['水師|廈門|台灣', '福建水師駐防廈門，戰船百餘艘，只等朝廷一聲令下，便可渡海東征。'], ['鄭經|延平|東寧', '鄭經據守台灣，延平郡王府內政不修；台灣人心思定，正是水師用武之地。'], ['朝廷|康熙|征台', '皇上命我整備水師，待時機成熟便進兵澎湖、台灣；此事關係東南安危，不可輕舉妄動。']],
    quips: ['*望向海面，沉聲道：「海風一起，便是戰鼓響起之時。」', '水師的船，不是用來擺著看的。'] },
  { key: 'zhao-liangdong', name: '趙良棟', title: '寧夏提督・勇略將軍', level: 120, room: 'beijing-gate', org: '朝廷', role: 'blade', weapon: 'lubo-blade', alt: '趙提督', flags: ['spar'],
    desc: '綠營名將，治軍嚴整、善於攻堅；曾隨軍征討三藩，在西北一帶頗有威名。', arts: ['破陣刀法', '勇略一擊'],
    topics: [['寧夏|甘肅|綠營', '綠營兵遍布西北，我率寧夏兵馬多年，最重軍紀與補給。'], ['平西|吳三桂|三藩', '吳三桂盤踞雲貴，聲勢雖大，卻失了人心；朝廷用兵，勝在名正言順。'], ['張勇|王進寶|孫思克|同袍', '張勇、王進寶、孫思克都是西北名將，我們各守一方，彼此呼應。']],
    quips: ['*按刀而立：「打仗不是逞血氣，要看誰能撐到最後。」', '兵馬未動，糧草先行。'] },
  { key: 'zhang-yong', name: '張勇', title: '甘肅提督', level: 115, room: 'beijing-gate', org: '朝廷', role: 'sword', weapon: 'black-sword', alt: '張提督', flags: ['spar'],
    desc: '甘肅提督，鎮守西北邊陲，為人沉穩寡言，善用奇兵；對平西王吳三桂的動向格外留心。', arts: ['甘州劍法', '邊塞奇兵'],
    topics: [['甘肅|甘州|提督', '甘州地處邊塞，兵馬不多，卻扼守要道；吳三桂若起兵，必先圖甘肅。'], ['平西|吳三桂|王輔臣', '王輔臣在平涼首鼠兩端，我與趙良棟已暗中佈防，只等朝廷號令。'], ['趙良棟|孫思克|同袍', '西北四將之中，趙良棟勇猛，孫思克穩重，我們互相照應。']],
    quips: ['*沉默片刻：「邊關的風沙，比朝堂上的話更實在。」', '兵法云：以靜制動。'] },
  { key: 'wang-jinbao', name: '王進寶', title: '奮威將軍', level: 118, room: 'xiamen-ferry', org: '朝廷', role: 'blade', weapon: 'lubo-blade', alt: '王將軍', flags: ['spar'],
    desc: '綠營悍將，作戰勇猛，素有「奮威將軍」之名；如今隨水師調防廈門，準備渡海征台。', arts: ['奮威刀法', '破浪斬'],
    topics: [['廈門|水師|渡海', '廈門渡口船隻雲集，水師正在備戰；只等施提督下令，我們便渡海東征。'], ['平西|王輔臣|寶雞', '我曾在西北作戰，最擅長攻堅；王輔臣據平涼，終究擋不住朝廷大軍。'], ['施琅|水師|同袍', '施提督熟悉海路，我負責陸上接應；水陸並進，方有勝算。']],
    quips: ['*拍了拍刀鞘：「打仗嘛，就是比誰更不怕死。」', '這廈門的風，比西北的沙還濕。'] },
  { key: 'sun-sike', name: '孫思克', title: '甘州提督・鎮邊將軍', level: 125, room: 'xiamen-ferry', org: '朝廷', role: 'sword', weapon: 'huashan-sword', alt: '孫提督', flags: ['spar'],
    desc: '甘州提督，謹慎持重，善於守城與調度；此次奉調至廈門協防，對水師軍務也有一套見解。', arts: ['鎮邊劍法', '守正出奇'],
    topics: [['甘州|河西|邊防', '河西走廊是西北命脈，我守甘州多年，深知道路與水源比城池更重要。'], ['廈門|水師|台灣', '水師東征，最怕補給不繼；我奉調廈門，正是替施提督穩住後路。'], ['平西|吳三桂|三藩', '三藩聲勢雖盛，卻各自為政；朝廷只要穩住西北與東南，便能各個擊破。']],
    quips: ['*仔細看了看海圖：「潮汐不等人，打仗也一樣。」', '守得住，才談得上攻。'] },
  // ---------- 平西王府 ----------
  { key: 'yang-yizhi', name: '楊溢之', title: '平西王府副將・義士', level: 95, room: 'pingxi-mansion', org: '平西王府', role: 'unarmed', weapon: 'hunyuan-glove', flags: ['spar'],
    desc: '平西王府副將，為人重情重義、光明磊落，深得手下敬重；他雖在吳三桂麾下，心中卻自有是非，對韋小寶頗有結拜之情。', arts: ['義氣長拳', '平西擒拿'],
    topics: [['平西王府|吳三桂|王爺', '王爺待我不薄，可我楊溢之行事只求問心無愧；平西王府的事，我不會瞞朋友。'], ['韋小寶|朋友|結拜', '小寶兄弟是個重情的人，他若有事，我楊溢之赴湯蹈火，絕不皺一下眉頭。'], ['天地會|沐王府|反清', '天地會與沐王府都想反清復明，王爺卻想自立為帝；這些大事，不是我們做兄弟的能左右。']],
    quips: ['*拍了拍胸口：「朋友兩個字，比王爺的官職還重。」', '小寶兄弟，近來可好？'] },
  { key: 'xia-guoxiang', name: '夏國相', title: '平西王府謀士', level: 88, room: 'pingxi-mansion', org: '平西王府', role: 'sword', weapon: 'blood-blade', flags: ['spar'],
    desc: '平西王府的謀士，心思縝密、善於辭令，替吳三桂聯絡各方勢力；對王府的野心與暗流，比誰都清楚。', arts: ['王府劍法', '唇槍舌劍'],
    topics: [['平西王府|吳三桂|王爺', '王爺雄才大略，平西王府網羅天下英豪；只是這條路一旦踏出，便沒有回頭的餘地。'], ['三藩|反清|起兵', '三藩各有地盤，若同時起兵，朝廷未必能擋；可惜人心不齊，終究難成大事。'], ['楊溢之|副將|義氣', '楊溢之是條漢子，可惜太講義氣；在王爺眼中，義氣有時反而是弱點。']],
    quips: ['*搖了搖羽扇：「天下棋局，落子無悔。」', '王爺的心思，不是誰都能猜透的。'] },
  // ---------- 天地會青木堂 ----------
  { key: 'feng-jizhong', name: '風際中', title: '天地會青木堂・風大哥', level: 95, room: 'qingmu-hall', org: '天地會青木堂', role: 'sword', weapon: 'fuwei-sword', flags: ['spar'],
    desc: '天地會青木堂好漢，辦事幹練、人緣極佳，在堂中頗有威望；只是他心思深沉，有些事從不輕易與人說。', arts: ['青木劍法', '風雲際會'],
    topics: [['青木堂|天地會|香主', '青木堂是天地會十堂之一，韋香主年紀雖輕，卻是陳總舵主親自收的弟子；我們自然盡力輔佐。'], ['韋小寶|小桂子|香主', '韋香主機靈得很，皇帝身邊的消息常靠他打聽；不過他有些事也瞞著我們。'], ['叛徒|內奸|風際中', '天地會最恨內奸；倘若真有兄弟出賣手足，我風際中第一個不放過他。']],
    quips: ['*端起酒杯，笑了笑：「韋香主，這杯我敬你。」', '青木堂的兄弟，個個都是過命的交情。'] },
  { key: 'guan-anji', name: '關安基', title: '天地會青木堂好漢', level: 88, room: 'qingmu-hall', org: '天地會青木堂', role: 'blade', weapon: 'yangzhou-sabre', flags: ['spar'],
    desc: '青木堂老兄弟，性子直率、脾氣火爆；最重兄弟義氣，曾與沐王府的人起過衝突。', arts: ['青木刀法', '義氣當先'],
    topics: [['青木堂|天地會|反清', '我們青木堂在揚州一帶活動，專與清廷作對；只要是反清復明的事，關某從不退縮。'], ['韋小寶|香主|小寶', '韋香主年紀雖小，鬼主意最多；陳總舵主既然信他，我自然聽他的號令。'], ['沐王府|沐劍聲|衝突', '沐王府的人與我們青木堂有過節，都是為了反清大業，何必自己人打自己人？']],
    quips: ['*一拍桌子：「有話直說，別拐彎抹角！」', '老子這把刀，只砍清狗，不砍兄弟。'] },
  { key: 'qian-laoben', name: '錢老本', title: '天地會青木堂好漢・錢老闆', level: 80, room: 'qingmu-hall', org: '天地會青木堂', role: 'staff', weapon: 'green-bamboo-rod', flags: ['spar'],
    desc: '青木堂的老兄弟，表面是個精打細算的生意人，實則替天地會籌措錢糧、打點門路。', arts: ['錢莊棒法', '精打細算'],
    topics: [['青木堂|天地會|錢莊', '青木堂的銀子多半從我這間小錢莊走帳；反清復明也要吃飯，經費半點馬虎不得。'], ['韋小寶|香主|生意', '韋香主是做大生意的材料，腦筋轉得比我這算盤還快；只是他花錢也大手大腳。'], ['錢老本|本錢|買賣', '做買賣講的是信用，反清也一樣；說好的事，就不能反悔。']],
    quips: ['*撥了撥算盤：「這筆帳，怎麼算都虧。」', '有銀子好辦事，沒銀子寸步難行。'] },
  { key: 'fan-gang', name: '樊綱', title: '天地會青木堂好漢', level: 85, room: 'qingmu-hall', org: '天地會青木堂', role: 'blade', weapon: 'iron-fan', flags: ['spar'],
    desc: '青木堂好漢，使一柄鐵扇，身手靈活、消息靈通；在揚州茶樓酒肆之間，很少有他不知道的事。', arts: ['鐵扇點穴', '青木扇法'],
    topics: [['青木堂|天地會|揚州', '揚州城裡的消息，十件有八件逃不過我的耳朵；青木堂要打聽什麼，儘管開口。'], ['韋小寶|香主|小寶', '韋香主在麗春院長大，對揚州熟得很；有他帶路，我們辦事方便許多。'], ['鐵扇|武功|點穴', '我這柄鐵扇看似風雅，扇骨裡卻藏著點穴的功夫；要不要試試？']],
    quips: ['*唰的一聲展開鐵扇，笑道：「天熱，扇扇風。」', '茶樓裡的消息，可比衙門的公文快多了。'] },
  { key: 'gao-yanchao', name: '高彥超', title: '天地會青木堂好漢', level: 82, room: 'qingmu-hall', org: '天地會青木堂', role: 'sword', weapon: 'fuwei-sword', flags: ['spar'],
    desc: '青木堂年輕一輩的好漢，劍法俐落、性子爽直，對韋香主十分佩服，常搶著替堂裡跑腿。', arts: ['青木劍法', '快劍如風'],
    topics: [['青木堂|天地會|香主', '我跟著韋香主辦過幾回事，他腦筋轉得快，我們做兄弟的只管聽吩咐。'], ['韋小寶|小寶|佩服', '韋香主年紀比我們小，鬼點子卻比誰都多；我高彥超服他。'], ['反清復明|天地會|揚州', '天地會以反清復明為志，揚州青木堂是我們的地盤；清廷鷹犬休想在此放肆。']],
    quips: ['*挺了挺胸膛：「有事儘管吩咐，我高彥超跑得最快！」', '韋香主說往東，我絕不往西。'] },
  { key: 'xuanzhen-daoren', name: '玄貞道人', title: '天地會青木堂・玄貞道人', level: 92, room: 'qingmu-hall', org: '天地會青木堂', role: 'sword', weapon: 'huashan-sword', flags: ['spar'],
    desc: '青木堂中的道門好漢，身穿灰藍道袍，精通劍術與道家養氣；在堂中常替兄弟們療傷、觀氣。', arts: ['玄貞劍法', '青木道氣'],
    topics: [['青木堂|天地會|道人', '貧道雖入道門，卻也知忠義二字；天地會反清復明，貧道願以手中劍相助。'], ['韋小寶|香主|小寶', '韋香主古靈精怪，卻有幾分真性情；貧道看他，倒像個有福緣的人。'], ['道法|養氣|劍術', '道法自然，劍術亦然；心靜則劍穩，心亂則劍浮。']],
    quips: ['*拂塵一擺：「無量天尊。」', '貧道觀韋香主面相，近日必有奇遇。'] },
  // ---------- 神龍教 ----------
  { key: 'xu-xueting', name: '許雪亭', title: '神龍教青龍使', level: 96, room: 'tongchi-isle', org: '神龍教', role: 'staff', weapon: 'snake-staff', flags: ['spar', 'boss'],
    desc: '神龍教青龍使，位列五龍使之首，對教主洪安通忠心耿耿；為人陰沉多謀，在通吃島一帶替神龍教管束教眾。', arts: ['青龍杖法', '神龍擺尾'],
    topics: [['神龍教|青龍使|教主', '神龍教以教主洪安通為尊，五龍使各掌一方；我許雪亭忝為青龍使，絕不容外人欺辱本教。'], ['洪安通|教主|神龍島', '教主神功蓋世，只是近來脾氣越發難測；豹胎易筋丸的滋味，教中兄弟個個都怕。'], ['韋小寶|白龍使|香主', '韋小寶冒充白龍使混入神龍教，教主一時不察；這筆帳，總有一天要跟他算清楚。']],
    quips: ['*手中蛇杖一頓：「通吃島不是誰都能來的地方。」', '教主的命令，便是神龍教的規矩。'] },
  { key: 'zhang-danyue', name: '張淡月', title: '神龍教赤龍使', level: 95, room: 'tongchi-isle', org: '神龍教', role: 'blade', weapon: 'blood-blade', flags: ['spar', 'boss'],
    desc: '神龍教赤龍使，性子暴烈、出手狠辣；對教中權位向來眼紅，與青龍使許雪亭面和心不和。', arts: ['赤龍刀法', '血月斬'],
    topics: [['神龍教|赤龍使|教主', '赤龍使張淡月在此！神龍教的事，輪不到外人插手；識相的快快退去。'], ['許雪亭|青龍使|五龍使', '許雪亭那老兒仗著青龍使的身份壓我一頭；哼，總有一天教主會看清誰才是忠心的。'], ['洪安通|豹胎易筋丸|神龍島', '教主用豹胎易筋丸控制教眾，我們五龍使雖得重用，卻也同樣受制於人。']],
    quips: ['*冷笑一聲：「你以為通吃島是什麼地方？」', '神龍教五龍使，可不是擺設。'] },
  { key: 'wugen-daoren', name: '無根道人', title: '神龍教白龍使', level: 95, room: 'tongchi-isle', org: '神龍教', role: 'sword', weapon: 'jinshe-sword', flags: ['spar', 'boss'],
    desc: '神龍教白龍使，道袍飄逸、行蹤詭秘；白龍使一職曾被韋小寶冒名頂替，他對此耿耿於懷。', arts: ['白龍劍法', '無根無相'],
    topics: [['神龍教|白龍使|道長', '貧道無根道人，神龍教白龍使；韋小寶那廝冒充貧道，敗壞神龍教名聲，貧道豈能容他？'], ['韋小寶|冒充|白龍使', '韋小寶拿著白龍令招搖撞騙，教主竟一時信了；這個臉，貧道遲早要討回來。'], ['神龍教|洪安通|教主', '教主之命即神龍教之命；五龍使各司其職，貧道只管做好白龍使該做的事。']],
    quips: ['*拂塵輕揚：「無量天尊，施主請回。」', '白龍使只有一位，那便是貧道。'] },
  // ---------- 沐王府 ----------
  { key: 'wu-lishen', name: '吳立身', title: '沐王府護衛統領', level: 86, room: 'mu-yard', org: '沐王府', role: 'sword', weapon: 'mufu-sword', flags: ['spar'],
    desc: '沐王府護衛統領，弓術與劍法俱佳，對沐劍聲忠心不二；行事謹慎，常替王府打點北京別院的防務。', arts: ['沐家劍法', '穿楊箭'],
    topics: [['沐王府|沐劍聲|王爺', '沐王府世代鎮守雲南，忠於大明；小公爺沐劍聲雖年輕，卻有王爺的風範。'], ['劉一舟|師弟|行刺', '劉一舟是我師弟，性子急躁，才會做出行刺之事；只盼他日後能明白利害。'], ['天地會|青木堂|誤會', '天地會與沐王府同為反清同道，只因誤會才起衝突；若能坐下來談，何至刀兵相向？']],
    quips: ['*按住劍柄：「沐王府的地方，不容外人撒野。」', '小公爺的安危，就是吳某的職責。'] },
  { key: 'liu-yizhou', name: '劉一舟', title: '沐王府護衛', level: 72, room: 'mu-yard', org: '沐王府', role: 'blade', weapon: 'yangzhou-sabre', flags: ['spar'],
    desc: '沐王府年輕護衛，性情急躁、好勝心強；曾因行刺康熙之事被韋小寶拿住把柄，又與方怡有婚約，心中始終惴惴不安。', arts: ['沐家刀法', '急風快刀'],
    topics: [['劉一舟|沐王府|行刺', '我劉一舟行刺皇上，是為了大局；誰知事情敗露，被韋小寶那小子拿住了把柄。'], ['方怡|師妹|婚約', '方怡是我未過門的妻子，可她近來對我越來越冷淡；莫非是為了韋小寶？'], ['韋小寶|威脅|秘密', '韋小寶握著我的把柄，我不得不聽他的；總有一天，我要把這口氣討回來。']],
    quips: ['*咬了咬牙：「哼，韋小寶不過是個市井無賴。」', '方怡……她還好嗎？'] },
  // ---------- 少林／清涼寺 ----------
  { key: 'chengxin', name: '澄心', title: '少林寺澄字輩高僧', level: 115, room: 'banruo-hall', org: '少林寺', role: 'staff', weapon: 'dagou-stick', flags: ['spar'],
    desc: '少林寺澄字輩高僧，與澄觀同輩，精通少林長拳與刀法；性情溫和，常與澄觀一同研習武學。', arts: ['少林長拳', '澄心禪杖'],
    topics: [['少林|般若堂|澄觀', '澄觀師兄是般若堂首座，武學淵博；貧僧常與他一同參研少林七十二絕技。'], ['韋小寶|師侄|少林', '聽聞韋小寶師侄在寺中鬧出不少笑話，倒也是個有佛緣的人。'], ['少林七十二絕技|佛法|禪', '少林武學以禪入武，招式是末，心法是本；若心不清淨，再高的武功也只是傷人利器。']],
    quips: ['*雙手合十：「阿彌陀佛。」', '武功越高，越要懂得收斂。'] },
  { key: 'huicong', name: '晦聰方丈', title: '五台山清涼寺方丈', level: 128, room: 'qingliang-temple', org: '少林／清涼寺', role: 'unarmed', weapon: 'dagou-stick', flags: ['spar'], ids: ['huicong', '晦聰', '晦聰方丈', '清涼寺方丈'],
    desc: '五台山清涼寺方丈，佛法高深、武學不俗；奉順治之命照料清涼寺，對朝廷與江湖之事都秉持分寸。', arts: ['清涼掌', '禪心一指'],
    topics: [['清涼寺|五台山|方丈', '清涼寺位於五台山，香火清淨；老衲忝為方丈，只求護持佛法、安頓寺眾。'], ['順治|行癡|皇上', '順治皇上看破紅塵，在寺中出家為僧；老衲雖知他的來歷，卻從不向外人提起。'], ['康熙|皇上|少林', '康熙皇上曾到清涼寺進香，與小桂子一同上山；那是寺中難得的大事。']],
    quips: ['*合十微笑：「施主請用茶。」', '佛門清淨地，施主請留口德。'] },
  { key: 'shunzhi', name: '順治', title: '行癡和尚・大清世祖', level: 60, room: 'qingliang-temple', org: '少林／清涼寺', role: 'unarmed', weapon: 'dagou-stick', alt: '行癡和尚', flags: ['spar'], ids: ['shunzhi', '順治', '行癡和尚', '行癡', '福臨'],
    desc: '大清世祖順治皇帝，因董鄂妃之逝看破紅塵，在五台山清涼寺出家，法號行癡。他容顏清瘦、目光平和，言談間仍有帝王氣度。', arts: ['清涼掌', '帝王一怒'],
    topics: [['順治|行癡和尚|皇上', '貧僧行癡，昔年是大清世祖；如今只是一個掃地誦經的和尚，前塵往事，不必再提。'], ['董鄂妃|出家|清涼寺', '董鄂妃去後，朕心如死灰；青燈古佛，才是朕最後的歸處。'], ['康熙|兒子|皇帝', '玄燁是個好孩子，朕只盼他做個好皇帝，不要被權臣蒙蔽，也不要被帝王家的事困住。']],
    quips: ['*雙手合十，低聲道：「阿彌陀佛。」', '施主，這寺裡只有行癡，沒有順治。'] },
  // ---------- 王屋派 ----------
  { key: 'situ-bolei', name: '司徒伯雷', title: '王屋派掌門', level: 90, room: 'wangwu-path', org: '王屋派', role: 'sword', weapon: 'huashan-sword', flags: ['spar', 'boss'],
    desc: '王屋派掌門，為人豪爽、心懷故明；率領王屋弟子盤踞王屋山，暗中聯絡反清義士。', arts: ['王屋劍法', '伯雷一擊'],
    topics: [['王屋派|司徒伯雷|掌門', '王屋派雖小，卻個個是反清義士；我司徒伯雷以掌門之身，絕不向清廷低頭。'], ['反清|王屋山|義軍', '王屋山易守難攻，我們在此積蓄力量；若時機成熟，便下山共舉義旗。'], ['司徒鶴|兒子|弟子', '鶴兒是我的兒子，也是王屋派下一代掌門；只可惜年輕氣盛，還需磨練。']],
    quips: ['*一拍石桌：「好漢子，可是為反清而來？」', '王屋派的劍，從來只指向清廷。'] },
  { key: 'situ-he', name: '司徒鶴', title: '王屋派少俠', level: 80, room: 'wangwu-path', org: '王屋派', role: 'sword', weapon: 'huashan-sword', flags: ['spar'],
    desc: '司徒伯雷之子，王屋派少俠，劍法繼承家學，性子直爽好勝；與韋小寶一見如故。', arts: ['王屋劍法', '少俠快劍'],
    topics: [['王屋派|司徒鶴|少俠', '我司徒鶴是王屋派少俠，將來要接掌王屋；韋小寶那小子雖然油嘴滑舌，卻很講義氣。'], ['司徒伯雷|父親|掌門', '父親是我最敬佩的人，他教我的不只劍法，還有做人的骨氣。'], ['韋小寶|朋友|王屋山', '韋小寶上王屋山時，我跟他一見如故；他若有難，我司徒鶴絕不袖手旁觀。']],
    quips: ['*挺劍而立：「王屋山可不是好惹的！」', '韋兄，什麼時候再來王屋喝酒？'] },
  // ---------- 鐵劍門 ----------
  { key: 'a-qi', name: '阿琪', title: '鐵劍門弟子', level: 78, room: 'wutai-road', org: '鐵劍門', role: 'blade', weapon: 'willow-knife', gender: 'female', flags: ['spar'],
    desc: '九難師太的弟子、阿珂的師姐妹，出身鐵劍門；人長得清秀，心思卻機敏，常在五台山一帶替師父與師姐通風報信。', arts: ['鐵劍刀法', '輕身閃避'],
    topics: [['鐵劍門|阿琪|九難', '我師父是鐵劍門的九難師太，師姐是阿珂；我們師姐妹三人，在江湖上也有幾分名聲。'], ['九難|師父|阿珂', '師父面冷心熱，對師姐阿珂尤其疼愛；她教我們武功，也教我們勿忘故國。'], ['韋小寶|通風報信|皇宮', '韋小寶常在宮裡宮外打聽消息，我替師父傳過幾回話；這人油嘴滑舌，倒是個有本事的。']],
    quips: ['*提著柳葉刀，眨了眨眼：「你找阿珂師姐？她不在這兒。」', '五台山風大，走路當心。'] },
  // ---------- 羅剎 ----------
  { key: 'qiluonuofu', name: '齊洛諾夫', title: '羅剎火槍親衛隊長', level: 105, room: 'luosha-court', org: '羅剎', role: 'staff', weapon: 'qiluonuofu-rifle', alt: '火槍隊長', flags: ['spar', 'boss'], extraDrop: 'qiluonuofu-rifle',
    desc: '羅剎國火槍親衛隊隊長，身材高大、金髮碧眼，對蘇菲亞公主忠心耿耿；槍法精準，性情卻有些粗魯。', arts: ['火槍射擊', '親衛衝鋒'],
    topics: [['羅剎|火槍|親衛', '我是羅剎火槍親衛隊長齊洛諾夫；這支火槍親衛隊，只聽蘇菲亞公主號令。'], ['蘇菲亞|公主|羅剎', '蘇菲亞公主是羅剎國最尊貴的女子；誰敢對她不敬，我的火槍可不長眼。'], ['韋小寶|火槍|神龍', '韋小寶那小子滑頭得很，曾用火槍嚇退神龍教；不過他的槍法，還得跟我學學。']],
    quips: ['*舉起火槍瞄了瞄：「站住！你是誰？」', '羅剎的火槍，比你們中原的刀劍快多了。'] },
  // ---------- 台灣 ----------
  { key: 'zheng-jing', name: '鄭經', title: '延平郡王', level: 75, room: 'yanping-palace', org: '台灣', role: 'sword', weapon: 'yanping-silver-sword', alt: '延平郡王', flags: ['spar'], extraDrop: 'dongning-surrender',
    desc: '延平郡王鄭經，鄭成功之子，據守台灣；近年宮中多事、兵力漸衰，面對朝廷水師壓境，心中憂慮。', arts: ['延平劍法', '郡王威儀'],
    topics: [['延平|台灣|東寧', '台灣孤懸海外，自成東寧一隅；先王基業，我鄭經自當守住。'], ['鄭克塽|兒子|公子', '克塽是我的兒子，卻被馮錫範等人寵壞了；我擔心他撐不起延平王府。'], ['施琅|水師|廈門', '施琅原是我鄭家舊部，如今卻率清廷水師駐廈門；此人熟知海路，是台灣心腹大患。']],
    quips: ['*負手而立，望著窗外海面：「台灣的風雨，就要來了。」', '先王留下的基業，不能毀在我手裡。'] },
  { key: 'zheng-keshuang-2', name: '鄭克塽', title: '延平郡王二公子', level: 85, room: 'yanping-side-hall', org: '台灣', role: 'sword', weapon: 'yanping-silver-sword', alt: '延平郡王二公子', flags: ['spar', 'boss', 'subdue'], extraDrop: 'wei-io-u-2', ids: ['zheng keshuang 2', 'zheng-keshuang-2', '鄭克塽', '延平郡王二公子'],
    desc: '延平郡王鄭經次子，人稱二公子；養尊處優、好大喜功，凡事多聽馮錫範與侍衛們的主意，對韋小寶既忌憚又瞧不起。', arts: ['延平劍法', '公子脾氣'],
    topics: [['鄭克塽|延平|公子', '我乃延平郡王二公子鄭克塽；台灣是我鄭家的天下，誰也別想奪走。'], ['馮錫範|師父|一劍無血', '馮師父教了我許多功夫，凡事也替我出主意；有他在，我便不怕任何人。'], ['韋小寶|欠條|銀票', '韋小寶那無賴手裡握著我的銀票欠條，三番兩次來要脅；總有一天我要他連本帶利吐出來。']],
    quips: ['*拍案怒道：「韋小寶又來要錢？叫他滾！」', '本公子在台灣，要什麼有什麼。'] },
];

// 少量場景用的雜役 NPC（確保新房間有 spawn、可問路；不屬於十大組織主名單）
const MINOR_NPCS = [
  { key: 'lichun-runner', name: '麗春院小廝', title: '麗春院跑堂', level: 12, room: 'lichun-court', org: '揚州', role: 'unarmed', weapon: 'chopper', flags: ['nokill'],
    desc: '麗春院門外招呼客人的小廝，手腳勤快，對揚州城的大小消息都很靈通。', arts: ['跑堂拳', '腳底抹油'],
    topics: [['麗春院|揚州|小廝', '這裡是麗春院外的小院，院裡熱鬧，外頭清靜；客人若要找人，小的替您通報。'], ['韋小寶|小寶|麗春院', '小寶哥是我們麗春院的活招牌，他朋友多得數不清；若他不在，多半在院子裡或揚州街上。'], ['揚州|安全|前哨', '這座小院是麗春院後門外的安全前哨，南邊進麗春院，北邊回揚州街市。']],
    quips: ['*抹了抹桌子：「客官，裡頭請！」', '小寶哥的朋友，就是麗春院的朋友。'] },
  { key: 'yanping-guard', name: '延平王府侍衛', title: '延平郡王府門衛', level: 55, room: 'yanping-gate', org: '台灣', role: 'blade', weapon: 'yangzhou-sabre', flags: ['spar'],
    desc: '延平郡王府門前的侍衛，負責盤查往來人等；對王府忠心，對外人則十分警惕。', arts: ['王府刀法', '門衛守勢'],
    topics: [['延平郡王府|府門|侍衛', '這裡是延平郡王府府門，閒雜人等不得擅入；東面是王府正殿，西面是偏廳。'], ['鄭經|延平郡王|王爺', '王爺近來身體欠安，王府裡的事多半由二公子與馮先生打理；咱們做侍衛的只守好府門。'], ['台灣|東寧|鄭克塽', '台灣如今是鄭家的天下；二公子鄭克塽常在偏廳會客，若要求見，先報上名號。']],
    quips: ['*橫刀一攔：「站住！報上名來！」', '王府重地，閒人止步。'] },
];

const EXISTING_ASKS = {
  'xu-tianchuan': {
    '韋小寶|香主|青木堂': '韋小寶是青木堂香主，陳總舵主親自收的徒弟；他鬼點子多，卻也重義氣。',
    '天地會|反清復明|青木堂': '天地會以反清復明為志，青木堂在揚州一帶活動；老夫徐天川，江湖人稱八臂猿猴。',
  },
  'mu-jiansheng': {
    '天地會|青木堂|誤會': '天地會與沐王府之間有些誤會，說開了都是反清同道；小寶兄弟從中周旋，我沐劍聲記在心裡。',
    '韋小寶|朋友|沐王府': '韋小寶機靈重義，是沐王府的朋友；方怡與劉一舟的事，還得多謝他從中出力。',
  },
  'liu-dahong': {
    '沐王府|沐劍聲|小公爺': '小公爺沐劍聲是我沐王府未來的希望；柳大洪這條老命，早交給沐王府了。',
    '天地會|青木堂|衝突': '青木堂與沐王府雖有衝突，卻都是為了反清；只盼日後不再自相殘殺。',
  },
  'chengguan': {
    '韋小寶|師侄|少林': '韋小寶師侄曾到少林寺學藝，腦筋靈活，武功卻學得馬馬虎虎；不過他心地不壞。',
    '澄心|晦聰|師兄弟': '澄心師弟與我同輩，晦聰師叔是清涼寺方丈；少林一脈，各守清規。',
  },
};

export function applyLudingOrgs(zone) {
  if (!zone || typeof zone !== 'object' || zone.id !== 'w-xiake') return zone;
  zone.items ||= {};
  zone.npcs ||= {};
  zone.rooms ||= {};
  zone.stories ||= [];

  // 1) 物品（含每位新人物專屬信物）
  for (const [k, it] of Object.entries(ORG_ITEMS)) if (!zone.items[k]) zone.items[k] = it;
  const allSpecs = [...ORG_NPCS, ...MINOR_NPCS];
  for (const spec of allSpecs) {
    const tok = `luding-${spec.key}-token`;
    if (!zone.items[tok]) {
      zone.items[tok] = {
        name: `${spec.name}信物`, ids: [`${spec.key} token`, `luding ${spec.key} token`, `${spec.name}信物`, `${spec.name}的${spec.title || '信物'}`], unit: '件',
        desc: `${spec.name}（${spec.title}）的隨身信物，可作為結識或完成其事的憑證。`, type: 'misc', value: Math.max(200, (spec.level || 20) * 40), weight: 1,
      };
    }
  }
  // 2) 新 NPC
  const ORG_ROOM_OF = {
    'zhang-kangnian': 'shangshu-room', 'zhao-qixian': 'shangshu-room', 'wen-youdao': 'zijin-gate', 'wen-youfang': 'zijin-gate',
    'kangqinwang-jieshu': 'shangshu-room', 'shi-lang': 'xiamen-ferry', 'zhao-liangdong': 'beijing-gate', 'zhang-yong': 'beijing-gate',
    'wang-jinbao': 'xiamen-ferry', 'sun-sike': 'xiamen-ferry', 'yang-yizhi': 'pingxi-mansion', 'xia-guoxiang': 'pingxi-mansion',
    'feng-jizhong': 'qingmu-hall', 'guan-anji': 'qingmu-hall', 'qian-laoben': 'qingmu-hall', 'fan-gang': 'qingmu-hall', 'gao-yanchao': 'qingmu-hall', 'xuanzhen-daoren': 'qingmu-hall',
    'xu-xueting': 'tongchi-isle', 'zhang-danyue': 'tongchi-isle', 'wugen-daoren': 'tongchi-isle',
    'wu-lishen': 'mu-yard', 'liu-yizhou': 'mu-yard', 'chengxin': 'banruo-hall', 'huicong': 'qingliang-temple', 'shunzhi': 'qingliang-temple',
    'situ-bolei': 'wangwu-path', 'situ-he': 'wangwu-path', 'a-qi': 'wutai-road', 'qiluonuofu': 'luosha-court',
    'zheng-jing': 'yanping-palace', 'zheng-keshuang-2': 'yanping-side-hall',
    'lichun-runner': 'lichun-court', 'yanping-guard': 'yanping-gate',
  };
  for (const spec of allSpecs) {
    const key = spec.key;
    const room = ORG_ROOM_OF[key] || spec.room;
    if (!zone.npcs[key]) {
      const ids = spec.ids || [spec.name, key, ...(spec.alt ? [spec.alt] : [])];
      const flags = spec.flags || ['spar'];
      zone.npcs[key] = {
        name: spec.name, title: spec.title, ids, desc: spec.desc, gender: spec.gender || 'male', level: spec.level,
        skills: makeSkills(spec.role || 'sword', spec.level), enable: makeEnable(spec.role || 'sword'),
        abilities: makeAbilities(spec), weapon: spec.weapon, wear: spec.wear || [],
        drops: [{ item: `luding-${key}-token`, chance: 1 }, ...(spec.extraDrop ? [{ item: spec.extraDrop, chance: 1 }] : []), { item: 'common/neili-pill', chance: 0.25 }],
        flags, chat: { chance: 0.035, lines: spec.quips || [`*${spec.title}看了你一眼。`, spec.desc] }, ask: makeAsk(spec),
      };
    }
    if (spec.extraDrop && zone.items[spec.extraDrop] && !(zone.npcs[key].drops || []).some((d) => d.item === spec.extraDrop)) {
      sleepDrop(zone.npcs[key], spec.extraDrop);
    }
    // spawn（確保每間指定房有；不重複 push）
    addSpawn(zone, room, key);
  }

  // 3) 既有 NPC 等級／旗標校正＋補能力（不覆蓋 ask；不碰 wei-xiaobao）
  const adjust = {
    'xu-tianchuan': { level: 105 }, 'mu-jiansheng': { level: 92 }, 'liu-dahong': { level: 98 },
    'chengguan': { level: 130 }, 'feng-xifan': { level: 125 }, 'zheng-keshuang': { level: 75 },
  };
  for (const [k, adj] of Object.entries(adjust)) {
    const npc = zone.npcs[k];
    if (!npc) continue;
    npc.level = adj.level;
    if (k === 'feng-xifan') {
      npc.flags = [...new Set([...(npc.flags || []).filter((f) => f !== 'aggressive'), 'elite', 'spar', 'boss', 'subdue'])];
    }
    if (k === 'zheng-keshuang') {
      npc.flags = [...new Set([...(npc.flags || []), 'elite', 'spar', 'boss', 'subdue'])];
    }
  }
  // 補齊被調整但原本沒有 abilities／weapon 的既有角色（不覆蓋已有）
  const enrich = {
    'xu-tianchuan': { weapon: 'hunyuan-glove', abilities: [
      { name: '八臂猿拳', kind: 'damage', mult: 2.45, chance: 0.16, msg: '$N身形一晃，八臂猿拳連環而出，逼向$n的$l！' },
      { name: '鐵寶鼎', kind: 'aoe', mult: 1.75, chance: 0.1, msg: '$N低喝一聲，使出鐵寶鼎的功夫，沉雄勁力震向四周！' } ] },
    'mu-jiansheng': { abilities: [
      { name: '沐家劍法', kind: 'damage', mult: 2.35, chance: 0.15, msg: '$N$w一振，沐家劍法堂堂正正，直取$n的$l！' },
      { name: '小公爺威風', kind: 'aoe', mult: 1.7, chance: 0.1, msg: '$N劍勢一展，沐王府劍法如潮水般湧向四周！' } ] },
    'liu-dahong': { weapon: 'huatie-spear', abilities: [
      { name: '鐵背拳', kind: 'damage', mult: 2.5, chance: 0.16, msg: '$N一拳擊出，鐵背拳勁沉如山，直取$n的$l！' },
      { name: '蒼龍擺尾', kind: 'aoe', mult: 1.75, chance: 0.1, msg: '$N身隨拳轉，一式蒼龍擺尾，勁風掃向四周！' } ] },
    'chengguan': { abilities: [
      { name: '少林長拳', kind: 'damage', mult: 2.55, chance: 0.16, msg: '$N一拳一腳，少林長拳大開大闔，直取$n的$l！' },
      { name: '羅漢伏魔', kind: 'aoe', mult: 1.8, chance: 0.1, msg: '$N口誦佛號，羅漢伏魔功勁力四溢，罩向四周！' } ] },
    'zheng-keshuang': { abilities: [
      { name: '延平劍法', kind: 'damage', mult: 2.4, chance: 0.15, msg: '$N$w一展，延平劍法堂堂而出，直取$n的$l！' },
      { name: '公子劍勢', kind: 'aoe', mult: 1.7, chance: 0.1, msg: '$N劍光一轉，延平王府劍法綿密如網，罩向四周！' } ] },
  };
  for (const [k, e] of Object.entries(enrich)) {
    const npc = zone.npcs[k];
    if (!npc) continue;
    if (e.weapon && !npc.weapon) npc.weapon = e.weapon;
    if (!(npc.abilities || []).length && e.abilities) npc.abilities = e.abilities;
  }
  // 鄭克塽原本只有一招；補到兩招（第一戰用）。
  {
    const zk = zone.npcs['zheng-keshuang'];
    if (zk && (zk.abilities || []).length < 2) {
      zk.abilities ||= [];
      const have = new Set(zk.abilities.map((a) => a.name));
      for (const ab of enrich['zheng-keshuang'].abilities) {
        if (zk.abilities.length >= 2) break;
        if (!have.has(ab.name)) { zk.abilities.push(ab); have.add(ab.name); }
      }
    }
  }
  for (const [k, ask] of Object.entries(EXISTING_ASKS)) {
    const npc = zone.npcs[k];
    if (!npc) continue;
    npc.ask ||= {};
    for (const [topic, ans] of Object.entries(ask)) if (!(topic in npc.ask)) npc.ask[topic] = ans;
  }

  // 4) 新房間＋接線（不覆蓋既有 exits）
  for (const [k, r] of Object.entries(ORG_ROOMS)) {
    if (!zone.rooms[k]) zone.rooms[k] = JSON.parse(JSON.stringify(r));
  }
  // 確保雙向接線
  const addExit = (from, dir, to) => {
    const r = zone.rooms[from]; if (!r) return;
    r.exits ||= {};
    r.exits[dir] = to;
  };
  addExit('lichun', 'south', 'lichun-court');
  addExit('shanhai-pass', 'southeast', 'xiamen-ferry');
  addExit('yanping-palace', 'west', 'yanping-gate');
  addExit('yanping-palace', 'east', 'yanping-side-hall');
  // 若原本已有不同出口（例如其他模組佔用），保留原出口不覆蓋；本輪以上皆為空閒方向。
  // 房內 spawn 補齊
  addSpawn(zone, 'lichun', 'zheng-keshuang');
  addSpawn(zone, 'yanping-palace', 'zheng-jing');
  addSpawn(zone, 'yanping-side-hall', 'feng-xifan');
  addSpawn(zone, 'yanping-side-hall', 'zheng-keshuang-2');
  addSpawn(zone, 'yanping-gate', 'yanping-guard');
  addSpawn(zone, 'xiamen-ferry', 'shi-lang');
  addSpawn(zone, 'xiamen-ferry', 'wang-jinbao');
  addSpawn(zone, 'xiamen-ferry', 'sun-sike');
  addSpawn(zone, 'lichun-court', 'lichun-runner');

  // 依 lead 指示：鄭克塽第一戰在麗春院；避免 yanping-palace 重複 spawn 同一 proto。
  const palace = zone.rooms['yanping-palace'];
  if (palace && palace.spawns) {
    palace.spawns = palace.spawns.filter((s) => {
      const n = s && (s.npc || s.id || s);
      return n !== 'zheng-keshuang' && n !== 'w-xiake/zheng-keshuang';
    });
  }
  // 第二主線在延平郡王府偏廳對決馮錫範與鄭克塽二公子；兩人都在偏廳。
  addSpawn(zone, 'yanping-side-hall', 'feng-xifan');
  if (palace && palace.spawns) {
    palace.spawns = palace.spawns.filter((s) => {
      const n = s && (s.npc || s.id || s);
      return n !== 'feng-xifan' && n !== 'w-xiake/feng-xifan';
    });
  }
  // 房間 desc 補上新增出口方向（讓描述與實際一致）
  const appendDir = (roomKey, text) => {
    const r = zone.rooms[roomKey];
    if (r && !String(r.desc || '').includes(text)) r.desc = `${r.desc || ''}${text}`;
  };
  appendDir('lichun', '南面後門通往麗春院外安全前哨。');
  appendDir('shanhai-pass', '東南方向可至廈門・東海渡口。');
  appendDir('yanping-palace', '西面通往延平郡王府府門，東面通往偏廳。');
  return zone;
}

function addSpawn(zone, roomKey, npcKey) {
  const room = zone.rooms[roomKey];
  if (!room) return;
  room.spawns ||= [];
  const exists = room.spawns.some((s) => {
    const n = s && (s.npc || s.id || s);
    return n === npcKey || n === `w-xiake/${npcKey}`;
  });
  if (!exists) room.spawns.push({ npc: npcKey, max: 1 });
}

function sleepDrop(npc, item) {
  npc.drops ||= [];
  if (!npc.drops.some((d) => d.item === item)) npc.drops.unshift({ item, chance: 1 });
}

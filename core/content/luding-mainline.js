// 鹿鼎奇緣・兩次假公濟私調動全組織圍毆鄭克塽（v91）。
// 由 luding-extra.js 在 w-xiake 套用；只補兩條主線、旗標、spawn 與必要的 fallback（不覆蓋 orgs agent 已建內容）。
const LICHUN = 'w-xiake/lichun';
const LICHUN_COURT = 'w-xiake/lichun-court';
const XIAMEN = 'w-xiake/xiamen-ferry';
const YANPING_GATE = 'w-xiake/yanping-gate';
const YANPING_HALL = 'w-xiake/yanping-side-hall';
const YANPING_PALACE = 'w-xiake/yanping-palace';

const FALLBACK_ITEMS = {
  'wei-io-u': {
    name: '第一張銀票欠條', ids: ['wei iou', 'iou', '銀票欠條', '第一張銀票欠條', '欠條'], unit: '張',
    type: 'misc', value: 5000, weight: 1,
    desc: '鄭克塽在麗春院被八路好漢圍住、打得跪地求饒時親筆簽下的第一張銀票欠條；銀數驚人，還蓋著延平郡王府的印。',
  },
  'zheng-keshuang-jade': {
    name: '鄭克塽玉佩', ids: ['zheng keshuang jade', 'keshuang jade', '玉佩', '鄭克塽玉佩'], unit: '枚',
    type: 'misc', value: 8000, weight: 1,
    desc: '鄭克塽貼身佩戴的羊脂玉佩，上刻「延平」二字；被教訓後慌亂中遺落，成了他抱頭鼠竄的鐵證。',
  },
  'dongning-surrender': {
    name: '東寧降表', ids: ['dongning surrender', 'surrender', '東寧降表', '降表'], unit: '卷',
    type: 'misc', value: 20000, weight: 1,
    desc: '鄭克塽在延平郡王府偏廳被迫簽下的東寧降表，願獻台灣版圖、歸順大清；馮錫範的算計也隨著降表一同崩解。',
  },
  'wei-io-u-2': {
    name: '連本帶利欠條', ids: ['wei iou 2', 'iou 2', '連本帶利欠條', '第二張欠條'], unit: '張',
    type: 'misc', value: 12000, weight: 1,
    desc: '第二次圍毆鄭克塽時，韋小寶笑吟吟遞上的「連本帶利」欠條；本金、利息、精神損失與圍毆出場費全算在裡頭。',
  },
};

const FALLBACK_NPCS = {
  'kangqinwang-jieshu': { name: '康親王傑書', title: '大清議政王・征南大將軍', level: 50, gender: 'male', desc: '大清康親王傑書，奉旨總理征南軍務，手執官印可調福建水師。' },
  'shi-lang': { name: '施琅', title: '福建水師提督・靖海侯', level: 130, gender: 'male', desc: '福建水師提督施琅，熟悉海情，立志收復台灣、結束東寧割據。' },
  'yang-yizhi': { name: '楊溢之', title: '平西王府神策營統領', level: 95, gender: 'male', desc: '平西王府親信將領楊溢之，手持布防圖，對鄭克塽與馮錫範早有不满。' },
  'situ-bolei': { name: '司徒伯雷', title: '王屋派掌門', level: 90, gender: 'male', desc: '王屋派掌門司徒伯雷，性烈如火，願率弟子替韋小寶助拳。' },
  'qiluonuofu': { name: '齊洛諾夫', title: '羅剎國遠東總督', level: 105, gender: 'male', desc: '羅剎國遠東總督齊洛諾夫，掌管黑龍江一帶水陸兵馬，與蘇菲亞公主有聯絡。' },
  'a-qi': { name: '阿琪', title: '王屋派女弟子', level: 78, gender: 'female', desc: '王屋派女弟子阿琪，司徒伯雷的師姪女，劍法靈動。' },
  'zheng-jing': { name: '鄭經', title: '延平郡王・東寧之主', level: 75, gender: 'male', desc: '延平郡王鄭經，據守台灣，與馮錫範共同把持東寧軍政。' },
  'zheng-keshuang-2': { name: '鄭克塽', title: '延平郡王世子', level: 85, gender: 'male', desc: '鄭克塽，鄭經之子；第一次在麗春院被八路圍毆後仍不知收斂，這回又遇上連本帶利的第二次圍毆。' },
};

const FALLBACK_ROOMS = {
  'lichun-court': { name: '麗春院外・安全前哨', desc: '麗春院門外一處僻靜暗巷，八路好漢與韋小寶約好在此會合；這裡是安全前哨。南面進麗春院大廳。', exits: { south: 'w-xiake/lichun' }, flags: ['safe', 'indoor'], spawns: [], details: { '暗巷|前哨': '暗巷口掛著一盞紅燈，燈下有人壓低斗笠低聲數著人頭。', '八路|好漢': '宮廷侍衛、平西王府、天地會、神龍教、沐王府、少林、王屋、鐵劍門的人陸續到齊。' } },
  'xiamen-ferry': { name: '廈門渡口', desc: '福建廈門渡口，海浪拍岸，福建水師的船隻在此集結；北邊回揚州古渡星門。', exits: { north: 'w-xiake/entry' }, flags: ['safe', 'outdoor'], spawns: [], details: { '渡口|船隻': '渡口停著水師戰船，桅杆上旗幟獵獵。', '施琅|水師': '施琅提督在渡口檢閱水師，準備東寧之役。' } },
  'yanping-gate': { name: '延平郡王府府門', desc: '台灣延平郡王府府門，朱漆大門半掩，府內偏廳燈火通明。南邊進延平郡王府大廳，西邊往偏廳。', exits: { south: 'w-xiake/yanping-palace', west: 'w-xiake/yanping-side-hall' }, flags: ['safe', 'outdoor'], spawns: [], details: { '府門|王府': '府門前石獅子被海風吹得發白，守門家將神色慌張。', '偏廳|燈火': '府門西側偏廳透出燈光，隱約有人喝罵。' } },
  'yanping-side-hall': { name: '延平郡王府偏廳', desc: '延平郡王府偏廳，鄭克塽與馮錫範平日議事之處；東邊回府門。', exits: { east: 'w-xiake/yanping-gate' }, flags: ['indoor'], spawns: [], details: { '偏廳|議事': '偏廳正中掛著「延平」匾額，桌上攤著東寧軍報。', '馮錫範|鄭克塽': '馮錫範與鄭克塽常在偏廳密議，如今卻成了第二次圍毆的甕中之鱉。' } },
};

function ensureItem(zone, key, def) {
  zone.items ||= {};
  if (!zone.items[key] && !zone.items[`w-xiake/${key}`]) zone.items[key] = def;
}

function ensureSpawn(zone, roomKey, npcKey) {
  const r = zone.rooms?.[roomKey];
  if (!r) return false;
  r.spawns ||= [];
  if (r.spawns.some((s) => s && (s.npc === npcKey || s.npc === `w-xiake/${npcKey}` || s.id === `w-xiake/${npcKey}`))) return true;
  r.spawns.push({ npc: npcKey, max: 1 });
  return true;
}

function moveSpawn(zone, npcKey, roomKey) {
  if (!zone.rooms?.[roomKey]) return false;
  for (const [k, r] of Object.entries(zone.rooms)) {
    if (k === roomKey || !Array.isArray(r.spawns)) continue;
    r.spawns = r.spawns.filter((s) => s && s.npc !== npcKey && s.npc !== `w-xiake/${npcKey}` && s.id !== `w-xiake/${npcKey}`);
  }
  return ensureSpawn(zone, roomKey, npcKey);
}

function ensureRoom(zone, key, def) {
  if (zone.rooms[key]) return zone.rooms[key];
  zone.rooms[key] = def;
  return zone.rooms[key];
}

function ensureFallback(zone) {
  for (const [k, def] of Object.entries(FALLBACK_ITEMS)) ensureItem(zone, k, def);
  const createdRooms = new Set();
  for (const [k, def] of Object.entries(FALLBACK_ROOMS)) {
    if (!zone.rooms[k]) createdRooms.add(k);
    ensureRoom(zone, k, JSON.parse(JSON.stringify(def)));
  }
  // 只在真正由本模組建立的 fallback 房間時才補連線，避免改動 orgs agent 已建好的出口。
  const link = (a, dir, b, back) => {
    const ra = zone.rooms[a]; const rb = zone.rooms[b];
    if (!ra || !rb) return;
    ra.exits ||= {}; rb.exits ||= {};
    if (!ra.exits[dir]) ra.exits[dir] = b;
    if (!rb.exits[back]) rb.exits[back] = a;
  };
  if (createdRooms.has('lichun-court') && zone.rooms['lichun']) link('lichun-court', 'south', 'lichun', 'north');
  if (createdRooms.has('xiamen-ferry') && zone.rooms['entry']) link('xiamen-ferry', 'north', 'entry', 'north');
  if (createdRooms.has('yanping-gate') && zone.rooms['yanping-palace']) link('yanping-gate', 'south', 'yanping-palace', 'south');
  if (createdRooms.has('yanping-side-hall') && zone.rooms['yanping-gate']) link('yanping-side-hall', 'east', 'yanping-gate', 'west');
  // 只補缺的 NPC（orgs agent 若已建立就不覆蓋）。
  zone.npcs ||= {};
  for (const [k, def] of Object.entries(FALLBACK_NPCS)) {
    if (zone.npcs[k]) continue;
    zone.npcs[k] = {
      ...def, ids: [k, def.name], skills: { sword: 80, dodge: 75, parry: 75, force: 80 }, weapon: 'common/steel-sword',
      abilities: [{ name: `${def.name}絕招`, kind: 'damage', mult: 2.2, chance: 0.12, msg: `$N$w一閃，${def.name}絕招直取$n的$l！` }],
      drops: [{ item: 'common/neili-pill', chance: 0.3 }], flags: ['nokill'],
      ask: { 來歷: `${def.name}，${def.title}。`, 官印: '官印乃朝廷信物，調兵遣將全憑此印。', 東寧: '東寧之事，非三言兩語能盡；先辦成眼下的事要緊。', 調兵: '大人有令，末將自當調兵相助。' },
    };
  }
  return zone;
}

const STORY_1_STEPS = [
  { title: '韋爵爺的假公濟私', desc: '韋小寶在揚州麗春院外等你，先問清楚「教訓鄭克塽」的計畫（ask 韋小寶 about 教訓鄭克塽）。', goal: { type: 'ask', npc: 'wei-xiaobao', topic: '教訓鄭克塽|假公濟私|麗春院' }, done: '韋小寶擠眉弄眼：「這叫假公濟私！你替我去把八路人馬都調來，咱們在麗春院好好教訓教訓鄭克塽那小子！」' },
  { title: '御前侍衛・多隆', desc: '到北京找御前侍衛總管多隆，請他調一隊侍衛壯聲勢（ask 多隆 about 調兵）。', goal: { type: 'ask', npc: 'duolong', topic: '調兵|假公濟私|麗春院' }, done: '多隆拍胸脯道：「韋爵爺有令，御前侍衛換了便服就走！這就叫假公濟私，哈哈！」' },
  { title: '平西王府・楊溢之', desc: '找平西王府的楊溢之，請他帶神策營的兵馬來助陣（ask 楊溢之 about 調兵）。平西王府一帶有平西王府護衛等敵區守衛，前往時請備足丹藥或組隊。', goal: { type: 'ask', npc: 'yang-yizhi', topic: '調兵|假公濟私|鄭克塽' }, behindCombat: true, done: '楊溢之抱拳：「王府兵馬已在城外候命，定叫鄭克塽抱頭鼠竄！」' },
  { title: '天地會・徐天川', desc: '到天地會青木堂找徐天川，讓青木堂的弟兄一起來（ask 徐天川 about 調兵）。', goal: { type: 'ask', npc: 'xu-tianchuan', topic: '調兵|假公濟私|青木堂' }, done: '徐天川低聲道：「青木堂弟兄換上便裝，已在揚州城裡埋伏好了。」' },
  { title: '神龍教・陸高軒', desc: '找神龍教的陸高軒，讓他帶白龍門的人來湊這熱鬧（ask 陸高軒 about 調兵）。', goal: { type: 'ask', npc: 'lu-gaoxuan', topic: '調兵|假公濟私|神龍教' }, done: '陸高軒陰陽怪氣地笑：「韋爵爺相邀，白龍門豈敢不來？打人這種事，我們最擅長。」' },
  { title: '沐王府・沐劍聲', desc: '到雲南沐王府找沐劍聲，請沐王府的師兄弟一同出手（ask 沐劍聲 about 調兵）。', goal: { type: 'ask', npc: 'mu-jiansheng', topic: '調兵|假公濟私|沐王府' }, done: '沐劍聲大笑：「鄭克塽那廝平日仗著延平王府橫行，今日正好教訓他！」' },
  { title: '少林澄觀', desc: '找少林寺的澄觀和尚，請他帶少林弟子壓陣（ask 澄觀 about 調兵）。少林寺一帶有敵區守衛，前往時請備足丹藥或組隊。', goal: { type: 'ask', npc: 'chengguan', topic: '調兵|假公濟私|少林' }, behindCombat: true, done: '澄觀雙手合十：「阿彌陀佛，出家人本不該打人……但韋施主說只打鄭克塽一個，那便去吧。」' },
  { title: '王屋派・司徒伯雷', desc: '找王屋派掌門司徒伯雷，請王屋弟子助拳（ask 司徒伯雷 about 調兵）。', goal: { type: 'ask', npc: 'situ-bolei', topic: '調兵|假公濟私|王屋派' }, done: '司徒伯雷拂袖而起：「韋小寶對王屋有恩，今日他叫打誰，我王屋派就打誰！」' },
  { title: '鐵劍門・九難', desc: '找鐵劍門的九難師太，請她以鐵劍門絕學掠陣（ask 九難 about 調兵）。', goal: { type: 'ask', npc: 'jiunan', topic: '調兵|假公濟私|鐵劍門' }, done: '九難面色微沉，卻仍點頭：「既是假公濟私，貧尼便只看著，不讓人真的傷了性命。」' },
  { title: '麗春院外・八路會合', desc: '八路人馬已在麗春院外安全前哨會合；前往「麗春院外・安全前哨」（enter 麗春院外）。', goal: { type: 'enter', room: 'lichun-court' }, done: '八路人馬在麗春院外暗巷會齊，個個摩拳擦掌，只等韋小寶一聲令下。' },
  { title: '進麗春院大廳', desc: '走進揚州麗春院大廳，鄭克塽正在裡面；前往「揚州・麗春院」（enter 麗春院）。', goal: { type: 'enter', room: 'lichun' }, done: '麗春院大廳裡，鄭克塽還摟著酒杯高談闊論，渾然不知八路煞星已經上門。' },
  { title: '假公濟私八路暴打鄭克塽', desc: '對鄭克塽用 fight／duel 動手，打到 20% 血量即可制服（subdue 鄭克塽，hpPct 0.2；禁止用 kill 擊殺）。逼他跪下簽下第一張銀票欠條！', goal: { type: 'subdue', target: 'zheng-keshuang', hpPct: 0.2, count: 1 }, done: '鄭克塽起初還嘴硬，被八路好漢輪番上前招呼，直打得鼻青臉腫、跪地求饒，哭喪著臉在韋小寶遞來的銀票欠條上按了手印，最後抱頭鼠竄。' },
  { title: '阿珂看清鄭克塽', desc: '阿珂在麗春院裡親眼看見鄭克塽跪地求饒的醜態；問阿珂怎麼看（ask 阿珂 about 鄭克塽）。', goal: { type: 'ask', npc: 'a-ke', topic: '鄭克塽|欠條|求饒' }, done: '阿珂別過臉去，冷冷道：「原來鄭克塽是這樣沒骨氣的人。那張欠條……我親眼看著他簽的。」' },
  { title: '雙兒代傳少林背書', desc: '帶齊欠條與玉佩回麗春院外前哨找雙兒，由她代傳少林寺的背書（ask 雙兒 about 覆命）。', goal: { type: 'ask', npc: 'shuang-er', topic: '覆命|欠條|假公濟私' }, done: '雙兒抿嘴笑道：「少林寺的澄觀大師說，韋爵爺這回是『為民除害』，少林願作背書——從此你便是少林悔明大師了。」', reward: { exp: 8000, pot: 3000, gold: 3000, title: '悔明大師' } },
  { title: '向韋爵爺覆命', desc: '把第一張銀票欠條與鄭克塽玉佩交給韋小寶覆命（ask 韋小寶 about 覆命）。', goal: { type: 'ask', npc: 'wei-xiaobao', topic: '覆命|欠條|教訓鄭克塽' }, done: '韋小寶接過欠條與玉佩，樂得直拍大腿：「一等忠勇伯！這回咱們假公濟私，八路圍毆，打得鄭克塽那小子跪地求饒，還順手賺了一張欠條！」', reward: { exp: 30000, pot: 8000, gold: 10000, title: '一等忠勇伯', items: ['w-xiake/wei-io-u', 'w-xiake/zheng-keshuang-jade'] } },
];

const STORY_2_STEPS = [
  { title: '施琅提督的東寧大計', desc: '到廈門渡口找福建水師提督施琅，問他東寧降表的事（ask 施琅 about 東寧）。', goal: { type: 'ask', npc: 'shi-lang', topic: '東寧|降表|收復台灣|二度圍毆' }, done: '施琅展開海圖，沉聲道：「東寧不降，台灣難復。鄭克塽懦弱，馮錫範專權；只要再圍他一次，逼他簽下東寧降表，台灣便可歸順大清。」' },
  { title: '韋小寶總動員', desc: '找韋小寶，請他再次「假公濟私」動員所有人馬（ask 韋小寶 about 總動員）。', goal: { type: 'ask', npc: 'wei-xiaobao', topic: '總動員|二度圍毆|東寧' }, done: '韋小寶一躍三尺高：「上回打得不過癮，這回連本帶利，海陸空總動員，再打鄭克塽一次！」' },
  { title: '索額圖的官印', desc: '找索額圖，請他請出朝廷官印調動水師（ask 索額圖 about 官印）。', goal: { type: 'ask', npc: 'suo-etu', topic: '官印|東寧|總動員' }, done: '索額圖把官印往桌上一放：「官印在此，福建水師任你調遣；不過韋爵爺，這回可別再把事情鬧得太大。」' },
  { title: '康親王傑書', desc: '找康親王傑書，請他下令征南大軍配合（ask 康親王傑書 about 官印）。', goal: { type: 'ask', npc: 'kangqinwang-jieshu', topic: '官印|東寧|總動員' }, done: '康親王傑書蓋下大印：「征南大軍水陸並進，東寧若肯獻表歸降，本王保他鄭氏一門富貴。」' },
  { title: '九難問馮錫範', desc: '向九難打聽馮錫範的虛實（ask 九難 about 馮錫範）。', goal: { type: 'ask', npc: 'jiunan', topic: '馮錫範|東寧|總動員' }, done: '九難目光一寒：「馮錫範害死陳近南，又挾持鄭克塽專權。此人不除，東寧不寧。」' },
  { title: '齊洛諾夫封鎖後港', desc: '找羅剎國遠東總督齊洛諾夫，請他派兵封鎖東寧後港（ask 齊洛諾夫 about 封鎖後港）。', goal: { type: 'ask', npc: 'qiluonuofu', topic: '封鎖後港|東寧|總動員' }, done: '齊洛諾夫咧嘴一笑：「羅剎水兵會封住後港，連一隻小船也別想溜出去；韋爵爺的『連本帶利』，我喜歡。」' },
  { title: '楊溢之布防圖', desc: '向楊溢之要延平郡王府的布防圖（ask 楊溢之 about 布防圖）。平西王府一帶有敵區守衛，前往時請備足丹藥或組隊。', goal: { type: 'ask', npc: 'yang-yizhi', topic: '布防圖|東寧|總動員' }, behindCombat: true, done: '楊溢之攤開布防圖：「府門、偏廳、後港都標得清清楚楚；鄭克塽這回插翅難飛。」' },
  { title: '徐天川與陳近南', desc: '問徐天川陳近南的事（ask 徐天川 about 陳近南）。', goal: { type: 'ask', npc: 'xu-tianchuan', topic: '陳近南|東寧|總動員' }, done: '徐天川黯然道：「總舵主是被馮錫範害死的；天地會上下都等著這一天，要替總舵主討回公道。」' },
  { title: '陸高軒外圍', desc: '請陸高軒帶神龍教的人守在外圍（ask 陸高軒 about 外圍）。', goal: { type: 'ask', npc: 'lu-gaoxuan', topic: '外圍|東寧|總動員' }, done: '陸高軒嘿嘿笑道：「外圍交給我們，保管連一隻蒼蠅也飛不進延平王府。」' },
  { title: '延平郡王府府門', desc: '海陸空總動員已布置完畢，前往延平郡王府府門（enter 延平郡王府府門）。', goal: { type: 'enter', room: 'yanping-gate' }, done: '延平郡王府府門外，水師、侍衛、天地會、神龍教、沐王府、少林、王屋、鐵劍門與羅剎兵已將王府圍得水洩不通。' },
  { title: '進偏廳・堵住退路', desc: '進入延平郡王府偏廳（enter 延平郡王府偏廳），馮錫範與鄭克塽就在裡面。', goal: { type: 'enter', room: 'yanping-side-hall' }, done: '偏廳內，馮錫範正與鄭克塽密議，抬頭只見滿屋子殺氣騰騰的人馬，不由得大驚失色。' },
  { title: '擊敗馮錫範', desc: '與馮錫範對決（duel 馮錫範，L125）；他害死陳近南，今日就在偏廳做個了斷。', goal: { type: 'duel', target: 'feng-xifan', count: 1 }, done: '馮錫範的劍落在地上，他望著滿廳的人馬，慘笑道：「陳近南……原來是你贏了。」' },
  { title: '連本帶利二度暴打鄭克塽', desc: '對鄭克塽再用 fight／duel 動手，打到 20% 血量即可（subdue 鄭克塽・二度，hpPct 0.2；禁止擊殺），逼他簽下東寧降表與連本帶利欠條。', goal: { type: 'subdue', target: 'zheng-keshuang-2', hpPct: 0.2, count: 1 }, done: '鄭克塽這回連還手的力氣都沒有，被海陸空各路人馬再次圍毆，打得跪在地上連聲求饒，乖乖簽下東寧降表，又在韋小寶的「連本帶利欠條」上按了手印。' },
  { title: '康熙復旨', desc: '向康熙覆命，呈上東寧降表（ask 康熙 about 復旨）。', goal: { type: 'ask', npc: 'kangxi', topic: '復旨|降表|東寧' }, done: '康熙展開東寧降表，龍顏大悅：「台灣既歸版圖，韋小寶又立大功；傳旨，晉一等鹿鼎公！」' },
  { title: '七美團圓', desc: '回麗春院向韋小寶報喜，聽他說說七美團圓的熱鬧（ask 韋小寶 about 七美團圓）。', goal: { type: 'ask', npc: 'wei-xiaobao', topic: '七美團圓|大團圓|降表' }, done: '韋小寶把東寧降表與連本帶利欠條往懷裡一揣，笑得見牙不見眼：「七美團圓，一等鹿鼎公！這回連本帶利，打得鄭克塽這輩子都不敢再囂張！」', reward: { exp: 50000, pot: 15000, gold: 20000, title: '一等鹿鼎公', items: ['w-xiake/dongning-surrender', 'w-xiake/wei-io-u-2'] } },
];

const STORY_1 = {
  id: 'w-xiake-luding-1',
  title: '麗春院設局・假公濟私八路暴打鄭克塽',
  giver: 'wei-xiaobao',
  topic: '教訓鄭克塽|假公濟私|麗春院',
  min: 90,
  levels: '90–175',
  requires: ['w-xiake-qingmu', 'w-xiake-bailong'],
  intro: '韋小寶把你拉到麗春院外，壓低聲音笑道：「兄弟，鄭克塽那小子仗著延平王府的勢，處處給我難堪。這回咱們來個假公濟私——我調八路兵馬，宮廷侍衛、平西王府、天地會、神龍教、沐王府、少林、王屋、鐵劍門全到齊，把他在麗春院大廳裡圍起來痛打一頓，逼他簽下一張銀票欠條，叫他知道什麼叫抱頭鼠竄！」',
  steps: STORY_1_STEPS,
  finale: '麗春院這一夜雞飛狗跳。鄭克塽鼻青臉腫地從後門溜走，韋小寶晃著第一張銀票欠條，樂呵呵道：「假公濟私？這叫替天行道！八路兄弟人人有份，改日再請你喝酒！」',
  thanks: '韋小寶拍拍你的肩：「下次東寧那邊還有好戲，記得再來找我！」',
};

const STORY_2 = {
  id: 'w-xiake-luding-2',
  title: '東寧降表・海陸空總動員連本帶利二度暴打鄭克塽',
  giver: 'shi-lang',
  topic: '東寧|降表|收復台灣|二度圍毆',
  min: 130,
  levels: '130–250',
  requires: ['w-xiake-luding-1', 'w-xiake-yakesa'],
  intro: '廈門渡口海風獵獵，施琅展開海圖：「鄭克塽殺害陳近南後，與馮錫範把持東寧；馮錫範更暗中勾結外敵，意圖割據台灣。韋爵爺已說動朝廷、水師、天地會與羅剎國，這回海陸空總動員，連本帶利再圍鄭克塽一次，逼他簽下東寧降表！」',
  steps: STORY_2_STEPS,
  finale: '東寧降表送入京城，台灣自此歸入版圖。韋小寶站在麗春院門口，左手東寧降表、右手連本帶利欠條，身後七位夫人笑語盈盈；鄭克塽則被馮錫範的餘黨與各路好漢「護送」出府，再也不敢回頭。',
  thanks: '施琅在水師樓船上向你抱拳：「台灣既復，施某心願已了；韋爵爺的連本帶利，也算討得公道。」',
};

export function applyLudingMainline(zone) {
  if (!zone || typeof zone !== 'object') return zone;
  if (zone.id !== 'w-xiake') return zone;
  zone.stories ||= [];
  ensureFallback(zone);
  // 兩次圍毆目標：等級、旗標（orgs agent 若已建立，只補不足）。
  const zk = zone.npcs['zheng-keshuang'];
  if (zk) {
    zk.flags = [...new Set([...(zk.flags || []), 'spar', 'subdue'])];
    if (!zk.level || zk.level < 75) zk.level = 75;
  }
  const zk2 = zone.npcs['zheng-keshuang-2'];
  if (zk2) {
    zk2.flags = [...new Set([...(zk2.flags || []), 'spar', 'subdue'])];
    if (!zk2.level || zk2.level < 85) zk2.level = 85;
  }
  const fxf = zone.npcs['feng-xifan'];
  if (fxf) {
    // 馮錫範仍是 spar/boss 檢定對手（story 用 duel）；保留 orgs 既有的 subdue 旗標（v89 檢查），
    // sparThreshold 只認「進行中的 subdue 步驟」，因此這場 duel 仍以 50% 停手，不會誤用 20%。
    fxf.flags = [...new Set([...(fxf.flags || []), 'spar', 'subdue'])];
    fxf.level = 125;
  }
  // 目標須能在正確大廳被找到（只在缺少時補 spawn，不重複 max>1）。
  const yanpingRoom = zone.rooms['yanping-side-hall'] ? 'yanping-side-hall' : 'yanping-palace';
  moveSpawn(zone, 'zheng-keshuang', 'lichun');
  moveSpawn(zone, 'zheng-keshuang-2', yanpingRoom);
  // 第二主線：進偏廳後先 duel 馮錫範，因此把馮錫範固定在偏廳（避免與大廳重複 spawn）。
  moveSpawn(zone, 'feng-xifan', yanpingRoom);
  // 韋小寶 ask 履歷 fallback 文字（story.onAsk 已優先處理；直接資料層也保留）。
  const wxb = zone.npcs['wei-xiaobao'];
  if (wxb) {
    wxb.ask ||= {};
    if (!wxb.ask['履歷|履歷面板|職務|十組織|官職']) {
      wxb.ask['履歷|履歷面板|職務|十組織|官職'] = '韋爵爺的履歷？輸入 wei-titles（或 履歷／十組織／官職）就能看到十個組織的職務與解鎖狀態；你也可以 ask 韋小寶 about 履歷。';
    }
  }
  for (const st of [STORY_1, STORY_2]) if (!zone.stories.some((s) => s.id === st.id)) zone.stories.push(st);
  return zone;
}

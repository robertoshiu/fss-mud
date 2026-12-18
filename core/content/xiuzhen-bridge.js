// v98：《金庸修真錄》×《凡人修仙傳》丹武中轉、書中仙靈根／洗脈、w-pili 高武先天互通。
// 純 overlay：只補 w-xiuzhen／w-pili 的 ask、items、spawns、stories，不改房間數與既有故事。
// aura 由 aura.js 的 installAuras 指派；本檔不碰 world/rooms 結構。

const BOOK_ASKS = {
  '靈根|啟靈|蓬萊仙氣': '書中仙輕搖羽扇，指著醉仙亭石桌：「此亭以詩詞三問試靈根，三問全對者，我便以蓬萊仙氣為你啟靈；靈根純度 +10%，另贈一次免費重選異靈根之機。問我『靈根』即可。」',
  '洗脈|蓬萊洗脈': '書中仙道：「靈根既定，仍可於醉仙亭以蓬萊洗脈提純靈根 5%～8%；洗脈後可往雷鳴大陸・洗靈池再尋機緣。先 ask 書中仙 about 靈根，若尚未啟靈，便先啟靈再洗脈。」',
  '武道破虛|丹武中轉|轉修': '書中仙合上古卷：「武道與丹道本可互通。於醉仙亭習得丹武中轉之法，以武道內功折算真元抗性，便能以武破虛、轉修長生。問我『武道破虛』可接《武道破虛・丹武中轉》。」',
  '詩詞|詩仙|醉仙亭': '書中仙撫扇而笑：「醉仙亭前，以詩詞試靈根；三問全對，蓬萊仙氣自來。問我『靈根』可啟靈，問我『洗脈』可提純；若只想論詩，我這裡有『幽蘭』一闋。」',
  '佛道舍利|佛道': '書中仙合掌：「大雷音寺釋迦牟尼佛掌中佛道舍利，乃佛門與道門真意所凝。你若有緣，可往西方極樂一問；問我『佛道舍利』可接《大雷音寺・佛道舍利》。」',
};

const XIUZHEN_ITEMS = {
  'wudao-jindan': {
    name: '武道金丹', ids: ['wudao jindan', 'wudao-jindan', '武道金丹', '武道金丹印記', '武破虛金丹'], unit: '枚',
    type: 'misc', value: 50000, weight: 1,
    desc: '《武道破虛・丹武中轉》所凝的武道金丹印記：武學內功與丹道真元交融，飛昇靈界後化為永久印記「抗魔 +3%」。',
  },
  'fodao-sheli': {
    name: '佛道舍利', ids: ['fodao sheli', 'fodao-sheli', '佛道舍利', '佛道舍利印記', '舍利'], unit: '枚',
    type: 'misc', value: 60000, weight: 1,
    desc: '大雷音寺佛道舍利印記：佛門慈悲與道門清靜合一，飛昇靈界後化為永久印記「抗心魔 +3%」。',
  },
  'penglai-wash-clue': {
    name: '蓬萊洗脈引導', ids: ['penglai wash clue', 'penglai-wash-clue', '蓬萊洗脈引導', '洗脈引導', '洗靈池線索'], unit: '卷',
    type: 'misc', value: 12000, weight: 1,
    desc: '書中仙手書的洗脈引導：蓬萊洗脈可提純靈根，雷鳴大陸・洗靈池另有機緣。',
  },
  'wudao-poxu-token': {
    name: '武道破虛令', ids: ['wudao poxu token', 'wudao-poxu-token', '武道破虛令', '破虛令'], unit: '面',
    type: 'misc', value: 30000, weight: 1,
    desc: '《武道破虛・丹武中轉》的紀念令牌，記著書中仙、張三豐與酒劍仙三人的丹武印證。',
  },
};

const XIUZHEN_STORIES = [
  {
    id: 'w-xiuzhen-poxu',
    title: '武道破虛・丹武中轉',
    giver: 'book-immortal',
    topic: '武道破虛|丹武中轉|轉修|破虛',
    min: 350,
    levels: '350–459',
    intro: '書中仙合上古卷，羽扇輕點石桌：「武學練到絕頂，真氣已如金丹；若肯以丹武中轉之法調和，武道內功便能化為真元抗性，往凡人修仙的人界走得更遠。你先問張三豐真人的丹武心得，再聽酒劍仙說劍道如何破虛；最後回醉仙亭，取一枚武道金丹。」',
    steps: [
      {
        title: '醉仙亭問破虛',
        desc: '到蓬萊仙島・醉仙亭，向書中仙打聽「武道破虛」與丹武中轉（ask 書中仙 about 武道破虛）。',
        goal: { type: 'ask', npc: 'w-xiuzhen/book-immortal', topic: '武道破虛|丹武中轉|轉修' },
        done: '書中仙點頭：「丹武中轉，重在一個『中』字：不以武壓丹，也不以丹棄武。去問張三豐真人，他以太極丹道證過此理。」',
        reward: { exp: 12000, pot: 4000, gold: 4000 },
      },
      {
        title: '武當問丹武',
        desc: '到武當山・凌霄宮，向張三豐請教丹武中轉與太極丹道（ask 張三豐 about 丹武中轉）。',
        goal: { type: 'ask', npc: 'w-xiuzhen/zhang-sanfeng', topic: '丹武中轉|丹武|武道破虛' },
        done: '張三豐拂塵一擺：「太極者，動靜之機；丹武者，剛柔之濟。你既有內功根基，便以三成真元護住經脈，七成武道破敵。」',
        reward: { exp: 16000, pot: 5000, gold: 5000 },
      },
      {
        title: '蓬萊問劍道',
        desc: '回蓬萊仙島・醉仙亭，向酒劍仙請教劍道如何破虛（ask 酒劍仙 about 丹武中轉）。',
        goal: { type: 'ask', npc: 'w-xiuzhen/wine-sword-immortal', topic: '丹武中轉|劍道|武道破虛' },
        done: '酒劍仙灌下一口仙釀：「劍到極處，不在劍，在真元。你這一身內功，便是最醇的劍意。回醉仙亭，書中仙已替你備好武道金丹。」',
        reward: { exp: 18000, pot: 6000, gold: 6000 },
      },
      {
        title: '醉仙亭取丹',
        desc: '踏入蓬萊仙島・醉仙亭，取得書中仙所凝的武道金丹（enter 醉仙亭）。',
        goal: { type: 'enter', room: 'w-xiuzhen/penglai' },
        done: '醉仙亭中丹香撲面，一枚流轉金霞的武道金丹落進你掌心；亭外仙霧彷彿也被這股武道真意推開。',
        reward: { exp: 22000, pot: 7000, gold: 8000, items: ['w-xiuzhen/wudao-jindan', 'w-xiuzhen/penglai-wash-clue'] },
      },
      {
        title: '金丹入手',
        desc: '收下武道金丹（collect 武道金丹；背包中已取得會自動認列）。',
        goal: { type: 'collect', item: 'w-xiuzhen/wudao-jindan', count: 1 },
        done: '武道金丹在掌心溫熱如活物，經脈中的內功真氣與丹道靈力彼此呼應。',
        reward: { exp: 22000, pot: 7000, gold: 8000 },
      },
      {
        title: '醉仙亭覆命',
        desc: '帶著武道金丹回醉仙亭，向書中仙覆命（ask 書中仙 about 覆命）。',
        goal: { type: 'ask', npc: 'w-xiuzhen/book-immortal', topic: '覆命|武道破虛|丹武中轉' },
        done: '書中仙撫掌而笑：「武道破虛，丹武中轉——從此你以武入道，真元抗性自成。這枚武道金丹印記，將隨你飛昇靈界。」',
        reward: { exp: 30000, pot: 9000, gold: 12000, title: '武道破虛', items: ['w-xiuzhen/wudao-poxu-token'] },
      },
    ],
    finale: '醉仙亭的棋盤上多了一枚金色棋子，恰好落在天元。書中仙說，武與丹本無先後，能走到一處，便是大道。',
    thanks: '武道破虛，丹武中轉；此後以武入道，天地皆寬。',
  },
  {
    id: 'w-xiuzhen-fodao',
    title: '大雷音寺・佛道舍利',
    giver: 'shakyamuni',
    topic: '佛道舍利|佛道|舍利|大雷音寺',
    min: 860,
    levels: '860–1110',
    intro: '西方極樂・大雷音寺金蓮之上，釋迦牟尼垂目微笑：「佛道舍利非一門之寶，乃佛門慈悲與道門清靜所凝。你既能走到此處，便去問書中仙佛道相通之理，再回大雷音寺取舍利。」',
    steps: [
      {
        title: '雷音問舍利',
        desc: '到西方極樂・大雷音寺，向釋迦牟尼請教佛道舍利（ask 釋迦牟尼 about 佛道舍利）。',
        goal: { type: 'ask', npc: 'w-xiuzhen/shakyamuni', topic: '佛道舍利|佛道|舍利' },
        done: '釋迦牟尼掌心浮起一點溫潤佛光：「舍利不在求，在印證。去蓬萊問書中仙，他讀過三教經卷，最懂佛道相融。」',
        reward: { exp: 40000, pot: 12000, gold: 16000 },
      },
      {
        title: '蓬萊問佛道',
        desc: '到蓬萊仙島・醉仙亭，向書中仙請教佛道舍利與佛道相通之理（ask 書中仙 about 佛道舍利）。',
        goal: { type: 'ask', npc: 'w-xiuzhen/book-immortal', topic: '佛道舍利|佛道|舍利' },
        done: '書中仙合卷道：「佛道本是一家。你以武道真意入道，又以佛心護道，這枚佛道舍利自會認你。回大雷音寺，佛祖已為你備下。」',
        reward: { exp: 45000, pot: 13000, gold: 18000 },
      },
      {
        title: '重返大雷音寺',
        desc: '由蓬萊仙島回少林，再登崑崙鏡前往西方極樂・大雷音寺（enter 大雷音寺）。',
        goal: { type: 'enter', room: 'w-xiuzhen/western-heaven' },
        done: '大雷音寺梵音如潮，九品蓮台之上佛光垂落，一枚流轉佛道雙輝的舍利緩緩落向你掌心。',
        reward: { exp: 50000, pot: 14000, gold: 20000, items: ['w-xiuzhen/fodao-sheli'] },
      },
      {
        title: '舍利入手',
        desc: '收下佛道舍利（collect 佛道舍利；背包中已取得會自動認列）。',
        goal: { type: 'collect', item: 'w-xiuzhen/fodao-sheli', count: 1 },
        done: '佛道舍利入掌，心頭雜念如雪消融；佛光與道韻在經脈中流轉，竟與你的武道真元悄然合一。',
        reward: { exp: 50000, pot: 14000, gold: 20000 },
      },
      {
        title: '雷音覆命',
        desc: '帶著佛道舍利向釋迦牟尼覆命（ask 釋迦牟尼 about 覆命）。',
        goal: { type: 'ask', npc: 'w-xiuzhen/shakyamuni', topic: '覆命|佛道舍利|舍利' },
        done: '釋迦牟尼垂目：「佛道舍利已與你武道真意相合；飛昇靈界後，它將化為抗心魔之印。」說罷，金蓮微綻，梵音送行。',
        reward: { exp: 60000, pot: 18000, gold: 24000, title: '佛道舍利', items: ['w-xiuzhen/fodao-sheli'] },
      },
    ],
    finale: '大雷音寺的蓮池泛起一圈金色漣漪，佛道舍利的光與你身上的武道真元交相輝映。釋迦牟尼說，佛道本無別，能相容者，方能走得更遠。',
    thanks: '佛道同源，舍利印心；願你此去，道心不染。',
  },
];

function ensureAsk(npc, key, text) {
  if (!npc) return;
  if (!npc.ask || typeof npc.ask !== 'object') npc.ask = {};
  if (!npc.ask[key]) npc.ask[key] = text;
}

function ensureItem(zone, key, def) {
  if (!zone.items || typeof zone.items !== 'object') zone.items = {};
  if (!zone.items[key]) zone.items[key] = { ...def };
}

function ensureSpawn(room, itemKey) {
  if (!room) return;
  if (!Array.isArray(room.spawns)) room.spawns = [];
  if (!room.spawns.some((s) => s.item === itemKey || s.item === `w-xiuzhen/${itemKey}`)) room.spawns.push({ item: itemKey, max: 1 });
}

// 可傳 zone map（{ 'w-xiuzhen': zone, ... }）或單一 w-xiuzhen zone。
export function installXiuzhenBridge(zones) {
  const map = zones && typeof zones === 'object' && zones.id ? { [zones.id]: zones } : (zones || {});
  const zx = map['w-xiuzhen'];
  const zp = map['w-pili'];

  if (zx) {
    if (!zx.npcs) zx.npcs = {};
    if (!zx.items) zx.items = {};
    if (!Array.isArray(zx.stories)) zx.stories = [];

    // 1) 書中仙靜態 ask fallback（動態效果由 fanren.onAsk 優先處理）。
    const book = zx.npcs['book-immortal'];
    if (book) {
      for (const [k, v] of Object.entries(BOOK_ASKS)) ensureAsk(book, k, v);
    }

    // 2) 新 items 與房間 spawn（武道金丹／佛道舍利可 collect）。
    for (const [k, def] of Object.entries(XIUZHEN_ITEMS)) ensureItem(zx, k, def);
    const penglai = zx.rooms?.['penglai'];
    if (penglai) {
      if (!Array.isArray(penglai.flags)) penglai.flags = [];
      if (!penglai.flags.includes('safe')) penglai.flags.push('safe');
      ensureSpawn(penglai, 'wudao-jindan');
      ensureSpawn(penglai, 'penglai-wash-clue');
    }
    const western = zx.rooms?.['western-heaven'];
    if (western) {
      ensureSpawn(western, 'fodao-sheli');
    }

    // 3) 兩條新支線（不設 kill/duel 目標，不影響既有故事目標唯一性）。
    for (const story of XIUZHEN_STORIES) {
      if (!zx.stories.some((s) => s.id === story.id)) zx.stories.push({ ...story, steps: story.steps.map((st) => ({ ...st, goal: { ...st.goal }, reward: st.reward ? { ...st.reward, items: st.reward.items ? [...st.reward.items] : undefined } : undefined })) });
    }
  }

  if (zp) {
    const su = zp.npcs?.['su-huanzhen'];
    if (su) ensureAsk(su, '三教先天|先天互通|蓬萊書中仙', '三教先天功體與凡人修仙並非殊途：若得蓬萊書中仙以詩詞啟靈，便能將儒道釋先天真元轉入人界，衝擊化神；辟邪神雷對魔染目標更有 +40% 奇效。');
    const qitiandi = zp.npcs?.['qitiandi-true'];
    if (qitiandi && !qitiandi.flags?.includes?.('demon')) {
      // 僅加資料標記，不改等級／技能；供辟邪神雷判斷魔染目標。
      if (Array.isArray(qitiandi.flags) && !qitiandi.flags.includes('demon')) qitiandi.flags.push('demon');
    }
  }
  return map;
}

export default installXiuzhenBridge;

// 鹿鼎記周邊支線（v90）：羅剎女莫斯科宮廷政變、胡逸之三聖庵、韋家七美大團圓。
// 由 luding-extra.js 在 w-xiake 載入時呼叫；只新增／合併內容，不覆蓋既有故事步驟。
const ITEMS = {
  'moscow-scepter': {
    name: '莫斯科權杖', ids: ['moscow scepter', 'russian scepter', '莫斯科權杖', '沙皇權杖'], unit: '柄',
    desc: '克里姆林宮寶庫中的鎏金權杖，杖首嵌著一顆拇指大的紅寶石，杖身刻著雙頭鷹徽。蘇菲亞把它交給你時說：這不是沙皇的權杖，是攝政的承諾。',
    type: 'weapon', weapon: { skill: 'staff', damage: 32 }, value: 15000, weight: 3,
  },
  'qiluonuofu-rifle': {
    name: '齊洛諾夫火銃', ids: ['qiluonuofu rifle', 'russian rifle', '洛夫火銃', '齊洛諾夫步槍', '火銃'], unit: '枝',
    desc: '羅剎近衛隊配發的短銃，槍托以樺木削成，槍管上刻著齊洛諾夫的姓名縮寫。近衛隊長將它交給你時笑道：「火藥比刀劍誠實，至少不會在背後捅人。」',
    type: 'weapon', weapon: { skill: 'staff', damage: 28 }, value: 12000, weight: 4,
  },
  'huyizhi-saber': {
    name: '百勝刀', ids: ['huyizhi saber', 'baisheng blade', '百勝刀', '胡逸之百勝刀'], unit: '柄',
    desc: '胡逸之縱橫江湖數十年的佩刀，刀身狹長如秋水，刀柄纏著褪色的青布。刀鞘裡刻著一行小字：「百勝何足道，一敗悔終生。」',
    type: 'weapon', weapon: { skill: 'blade', damage: 27 }, value: 9000, weight: 2,
  },
  'baisheng-blade-manual': {
    name: '《百勝刀譜》', ids: ['baisheng manual', 'huyizhi manual', '百勝刀譜', '百勝刀法'], unit: '冊',
    desc: '百勝刀王胡逸之手書的刀法心得，扉頁畫著一個飲酒的孤寂人影，旁注「刀勝百人易，情勝一人難」。',
    type: 'book', book: { skill: 'blade', max: 140 }, value: 8500, weight: 1,
  },
  'qimei-reunion-scroll': {
    name: '韋府團圓畫卷', ids: ['qimei scroll', 'reunion scroll', '韋府團圓畫卷', '團圓畫卷'], unit: '卷',
    desc: '揚州畫師連夜趕工繪成的長卷：韋府張燈結彩，七位夫人圍坐一桌，韋小寶舉著酒杯笑得見牙不見眼。畫角題著「七美團圓」。',
    type: 'misc', value: 16000, weight: 1,
  },
  'qimei-family-portrait': {
    name: '七美全家福', ids: ['qimei portrait', 'family portrait', '七美全家福', '韋府全家福'], unit: '幅',
    desc: '韋小寶請人畫的全家福，七位夫人與他擠在同一個畫框裡；據說他每天睡前都要數一遍畫上的人，數完才肯熄燈。',
    type: 'misc', value: 12000, weight: 1,
  },
};

const HUYIZHI_ASKS = {
  '陳圓圓|阿珂|三聖庵': '我胡逸之這一生，最得意的不是百勝刀，是在三聖庵外見到陳姑娘的那一刻。我甘願為她掃地、挑水、守庵，只求能日日見她一面。',
  '百勝刀王|百勝刀|刀法': '江湖人叫我百勝刀王，可這世上哪有真正百勝的人？我的刀能勝百人，卻勝不過自己心裡那一道情字。',
  '吳三桂|平西王|昆明': '吳三桂負了陳姑娘一生，我若見到他，刀下絕不留情；可陳姑娘不願我再造殺孽，我便把刀收在庵外。',
  '韋小寶|結拜|朋友': '韋爵爺是個妙人，他懂我為什麼守在這裡；我替他看著三聖庵，他替我把陳姑娘的消息帶回來。',
  '三聖庵|守候|心事': '三聖庵的鐘聲一響，我便知道陳姑娘在誦經。刀客的心本該像刀一樣冷，我偏偏把它留在了這座尼庵外。',
};

const COUP_ASKS = {
  '莫斯科|政變|克里姆林宮': '莫斯科的雪一向比別處冷。彼得年幼、索菲亞公主攝政，近衛隊裡卻有人不服——伊凡那傢伙正趁著沙皇不在，想帶兵闖進克里姆林宮。',
  '親衛隊|齊洛諾夫|收編': '齊洛諾夫是近衛隊最忠心的隊長。只要他肯帶著親衛隊站到我們這邊，宮裡的守衛就是我們的兵；他若兩邊都不幫，這仗就難打了。',
  '雅克薩|和議|羅剎': '雅克薩才剛和議，前線的兵還沒回莫斯科，後方就有人想趁亂奪權。若我們能穩住宮廷，清俄兩邊才不必再為一個小城打下去。',
};

const COUP_LEADER_ASKS = {
  '伊凡|近衛統領|政變': '彼得不過是個孩子，憑什麼坐沙皇的位子？索菲亞公主才是羅剎真正的主子；你要是識相，就別插手莫斯科的事。',
  '索菲亞|攝政|克里姆林宮': '攝政？她連自己的近衛隊都管不住。等我帶兵進了克里姆林宮，看她還能不能坐在那個位子上。',
  '齊洛諾夫|親衛隊|近衛': '齊洛諾夫那個老頑固，寧可聽一個女人號令也不肯跟我——等事情成了，我第一個收拾他。',
};

const NPC_FALLBACKS = {
  huyizhi: {
    name: '胡逸之', title: '百勝刀王',
    ids: ['hu yizhi', 'huyizhi', '胡逸之', '百勝刀王', 'huyizhi-saber'], gender: 'male', level: 140,
    desc: '人稱百勝刀王，一柄百勝刀縱橫江湖數十年，刀法又快又穩。他身形清瘦，眉宇間卻帶著一股揮之不去的落寞；自從在三聖庵外見到陳圓圓，他便放下刀，甘願替她守庵掃地，不求回報，只求能日日見她一面。江湖上的人笑他痴，他卻只笑笑：「百勝何足道，一敗悔終生。」',
    flags: ['spar'], skills: { blade: 140, parry: 135, dodge: 130, force: 138, unarmed: 125, 'cloud-step': 128 },
    enable: { blade: 'blade', parry: 'blade', dodge: 'cloud-step', force: 'force' },
    weapon: 'huyizhi-saber', wear: ['w-jianghu/worn-blue-gown'],
    abilities: [
      { name: '百勝刀法', kind: 'damage', mult: 2.65, chance: 0.16, msg: '$N$w一振，刀光如匹練般展開，百勝刀法連綿而出，直取$n的$l！' },
      { name: '痴情一刀', kind: 'damage', mult: 3.1, chance: 0.09, charge: true, warn: '$N怔怔望著庵門方向，忽然歎了口氣，握刀的手卻慢慢收緊……', msg: '$N低聲道：「這一刀，我練了十年。」$w化作一道白虹，痴情一刀直取$n的$l！' },
    ],
    drops: [{ item: 'huyizhi-saber', chance: 1 }, { item: 'common/neili-pill', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.04 }],
    chat: { chance: 0.04, lines: ['百勝何足道，一敗悔終生。', '*看了一眼三聖庵的方向，輕輕拭了拭刀。', '陳姑娘今日的經聲，比昨日的更輕了些。'] },
    ask: { ...HUYIZHI_ASKS },
  },
  'luosha-coup-leader': {
    name: '伊凡', title: '羅剎近衛統領',
    ids: ['ivan', 'luosha coup leader', '伊凡', '羅剎近衛統領', '近衛統領伊凡'], gender: 'male', level: 120,
    desc: '羅剎近衛隊的統領伊凡，身材魁梧如熊，腰間掛著一柄彎刀，披風上繡著雙頭鷹徽。他趁著攝政蘇菲亞剛剛穩住局勢、前線親衛隊尚未回防，暗中聯絡不滿的貴族，打算帶兵衝進克里姆林宮逼宮；在他看來，羅剎的皇位不該由一個女人和孩子坐在上面。',
    flags: ['boss', 'spar'], skills: { blade: 120, unarmed: 118, force: 120, dodge: 110, parry: 118 },
    enable: { blade: 'blade', parry: 'blade', force: 'force' },
    weapon: 'common/steel-saber', wear: ['common/robe'],
    abilities: [
      { name: '近衛彎刀', kind: 'damage', mult: 2.45, chance: 0.16, msg: '$N彎刀一擺，近衛彎刀帶著雪原上的寒氣斜劈$n的$l！' },
      { name: '雙頭鷹撲', kind: 'aoe', mult: 1.65, chance: 0.11, msg: '$N披風猛然揚起，雙頭鷹徽在空中化作兩道刀影，罩向四周！' },
    ],
    drops: [{ item: 'common/neili-pill', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.05 }, { item: 'common/comet-core', chance: 0.05 }],
    chat: { chance: 0.05, lines: ['羅剎的沙皇位子，輪不到一個女人來坐。', '齊洛諾夫那老頑固，遲早會後悔的。'] },
    ask: { ...COUP_LEADER_ASKS },
  },
  'moscow-guard': {
    name: '羅剎近衛兵', title: '克里姆林宮近衛',
    ids: ['moscow guard', 'kremlin guard', '羅剎近衛兵', '克里姆林宮近衛'], gender: 'male', level: 70,
    desc: '克里姆林宮的普通近衛兵，披著厚重的熊皮大氅，手裡握著一桿火銃。他不太清楚宮裡那些大人物在爭什麼，只知道自己的職責是守好這道宮門，別讓陌生人闖進沙皇殿。',
    flags: [], skills: { blade: 70, parry: 68, force: 70, dodge: 65, unarmed: 66 },
    enable: { blade: 'blade', parry: 'blade', force: 'force' },
    weapon: 'common/steel-saber', wear: ['common/robe'],
    abilities: [
      { name: '近衛刺擊', kind: 'damage', mult: 2.0, chance: 0.12, msg: '$N$w一挺，近衛刺擊直取$n的$l！' },
      { name: '宮門攔截', kind: 'busy', rounds: 1, chance: 0.08, msg: '$N橫刀攔在宮門前，$n一時無法前進！' },
    ],
    drops: [{ item: 'common/neili-pill', chance: 0.25 }, { item: 'common/salve', chance: 0.3 }],
    chat: { chance: 0.03, lines: ['宮門重地，閒人止步。', '齊洛諾夫隊長說，今天誰也不能進沙皇殿。'] },
    ask: { '莫斯科|克里姆林宮|近衛': '我只是克里姆林宮的近衛兵。宮裡最近不太平，伊凡統領和齊洛諾夫隊長各執一詞，我們這些小兵只能守好自己的崗位。' },
  },
};

const QILUONUOFU_FALLBACK = {
  name: '齊洛諾夫', title: '羅剎近衛隊長',
  ids: ['qiluonuofu', 'qiluo nuofu', '齊洛諾夫', '羅剎近衛隊長', 'qiluonuofu-rifle'], gender: 'male', level: 105,
  desc: '羅剎近衛隊隊長齊洛諾夫，半生都在莫斯科的雪地裡守衛沙皇的宮門。他身材高大、話不多，卻極重信義；雅克薩和議之後，他奉命回防克里姆林宮，如今正面對著近衛統領伊凡的逼宮，只差一個值得他交託親衛隊的理由。',
  flags: ['spar'], skills: { blade: 105, parry: 105, force: 102, dodge: 98, unarmed: 100 },
  enable: { blade: 'blade', parry: 'blade', force: 'force' },
  weapon: 'qiluonuofu-rifle', wear: ['common/robe'],
  abilities: [
    { name: '近衛劈砍', kind: 'damage', mult: 2.3, chance: 0.15, msg: '$N$w橫劈而出，近衛隊的刀勢沉猛如雪崩，直取$n的$l！' },
    { name: '雪原盾陣', kind: 'busy', rounds: 1, chance: 0.1, msg: '$N$w一橫，身形如盾堵住去路，$n一時竟被逼得無法前進！' },
  ],
  drops: [{ item: 'qiluonuofu-rifle', chance: 1 }, { item: 'common/neili-pill', chance: 0.4 }],
  chat: { chance: 0.04, lines: ['莫斯科的雪，從來不問誰对誰錯。', '近衛隊的職責是守護沙皇，不是替野心家開門。'] },
  ask: { ...COUP_ASKS },
};

function mergeAsk(npc, map) {
  if (!npc) return;
  npc.ask ||= {};
  for (const [topic, ans] of Object.entries(map)) if (!(topic in npc.ask)) npc.ask[topic] = ans;
}

function hasSpawn(zone, key) {
  for (const r of Object.values(zone.rooms || {})) {
    if ((r.spawns || []).some((s) => s && (s.npc === key || s.id === `w-xiake/${key}` || s.npc === `w-xiake/${key}`))) return true;
  }
  return false;
}

function addSpawn(zone, roomKey, npcKey) {
  const r = zone.rooms?.[roomKey];
  if (!r) return;
  r.spawns ||= [];
  if (r.spawns.some((s) => s && (s.npc === npcKey || s.id === `w-xiake/${npcKey}` || s.npc === `w-xiake/${npcKey}`))) return;
  if (hasSpawn(zone, npcKey)) return;
  r.spawns.push({ npc: npcKey, max: 1 });
}

const STORIES = [
  {
    id: 'w-xiake-yakesa-coup',
    title: '莫斯科宮廷政變・協助蘇菲亞穩固攝政權',
    giver: 'w-xiake/sophia',
    topic: '莫斯科|政變|攝政|親衛',
    min: 85,
    levels: '85–120',
    requires: ['w-xiake-yakesa'],
    intro: '蘇菲亞在羅剎宮廷的長廊下壓低聲音：「雅克薩和議剛定，前線的親衛隊還沒回防，近衛統領伊凡就暗中聯絡不滿的貴族，想在克里姆林宮逼我交出攝政權。齊洛諾夫隊長還握著親衛隊，我需要你替我去問問他——只要他肯帶親衛隊站到我們這邊，我們就能穩住莫斯科的宮廷。」',
    steps: [
      {
        title: '攝政的難處', desc: '在羅剎宮廷向蘇菲亞問清楚莫斯科的局勢（ask 蘇菲亞 about 政變）。', goal: { type: 'ask', npc: 'w-xiake/sophia', topic: '政變|莫斯科|攝政' },
        done: '蘇菲亞指著宮牆外的雪原：「伊凡打著近衛統領的旗號，把不滿的貴族都聚在沙皇殿一帶。齊洛諾夫隊長還按兵不動；他肯不肯把親衛隊交到我們手上，關係到整個莫斯科的冬天。」',
        reward: { exp: 6000, pot: 2000, gold: 2000 },
      },
      {
        title: '近衛隊的忠心', desc: '到莫斯科・克里姆林宮找齊洛諾夫隊長，問他親衛隊的立場（ask 齊洛諾夫 about 親衛隊）。', goal: { type: 'ask', npc: 'w-xiake/qiluonuofu', topic: '親衛隊|親衛|收編' },
        done: '齊洛諾夫把火銃往肩上一扛：「近衛隊守的是沙皇的宮門，不是伊凡的野心。你要是能替攝政擋下宮裡那群叛黨，我齊洛諾夫就帶著親衛隊聽你的號令。」',
        reward: { exp: 7000, pot: 2200, gold: 2200 },
      },
      {
        title: '沙皇殿前', desc: '走進莫斯科・沙皇殿，面對羅剎近衛統領伊凡（enter 莫斯科・沙皇殿）。', goal: { type: 'enter', room: 'w-xiake/moscow-throne' },
        done: '沙皇殿的大門在身後合上，兩排燭火被穿堂風吹得向一邊倒。伊凡披著雙頭鷹披風立在御座前，彎刀已經出鞘半寸。',
        reward: { exp: 6000, pot: 2000, gold: 2000 },
      },
      {
        title: '宮廷政變', desc: '在沙皇殿與羅剎近衛統領伊凡切磋（duel 伊凡）；此戰為宮廷檢定，壓制真身後取勝即可，不必擊殺。', goal: { type: 'duel', target: 'w-xiake/luosha-coup-leader', count: 1 },
        done: '伊凡的彎刀落地，近衛統領的披風被自己的血濺了一角。他單膝跪在御座前，咬牙道：「近衛隊……不會聽一個外人號令。」殿外卻已響起齊洛諾夫的腳步聲。',
        reward: { exp: 20000, pot: 7000, gold: 7000 },
      },
      {
        title: '收編親衛隊', desc: '回克里姆林宮找齊洛諾夫，確認他率親衛隊歸入攝政麾下（ask 齊洛諾夫 about 收編）。', goal: { type: 'ask', npc: 'w-xiake/qiluonuofu', topic: '收編|親衛隊|效忠' },
        done: '齊洛諾夫單膝跪下，把火銃橫在膝前：「羅剎近衛隊從今日起，只聽攝政蘇菲亞與韋爵爺的朋友號令。莫斯科宮門，不會再對自己人關上。」',
        reward: { exp: 8000, pot: 2500, gold: 2500 },
      },
      {
        title: '攝政功臣', desc: '回羅剎宮廷向蘇菲亞覆命（ask 蘇菲亞 about 覆命）。', goal: { type: 'ask', npc: 'w-xiake/sophia', topic: '覆命|攝政|親衛' },
        done: '蘇菲亞親手把莫斯科權杖與齊洛諾夫的火銃交到你面前：「從今以後，莫斯科的攝政位子穩了。雅克薩和議既已定下，清俄兩國不必再為一座小城打仗；等前線的親衛隊回到東寧海口，我們還要再會一會那位鄭克塽。」',
        reward: { exp: 12000, pot: 4000, gold: 5000, title: '羅剎攝政功臣', items: ['w-xiake/moscow-scepter', 'w-xiake/qiluonuofu-rifle'] },
      },
    ],
    finale: '莫斯科的雪下了一夜。克里姆林宮的旗幟換成了攝政蘇菲亞的徽記，收編齊洛諾夫親衛隊之後，宮門終於穩了下來。雅克薩和議的消息傳回北京，清俄邊境暫時息了刀兵；而莫斯科宮廷的奏報裡，已在討論第二次圍毆鄭克塽、封鎖東寧海口的下一步。',
    thanks: '蘇菲亞端起一杯伏特加，向你遙遙一敬：「羅剎攝政功臣，這杯酒敬你。等東寧海口的事定了，莫斯科的宮門永遠為你開著。」',
  },
  {
    id: 'w-xiake-huyizhi',
    title: '百勝刀王・三聖庵',
    giver: 'w-xiake/huyizhi',
    topic: '陳圓圓|百勝刀王|三聖庵|刀法',
    min: 120,
    levels: '120–140',
    behindCombat: true,
    intro: '三聖庵外的石階上，一名清瘦刀客正低頭掃著落葉。他抬起頭，眼裡帶著幾分說不清的溫柔與苦澀：「在下胡逸之，江湖人抬舉，叫我一聲百勝刀王。我守在這三聖庵外多年，只為能日日見到陳姑娘一面。可她心裡裝著太多往事，我這柄刀能勝百人，卻不知怎樣才能讓她放下從前。你若肯替我走一趟，問問她對胡某人的心意——這百勝刀譜，便當是謝禮。」',
    steps: [
      {
        title: '刀客的心事', desc: '在三聖庵向胡逸之問他與陳圓圓的往事（ask 胡逸之 about 陳圓圓）。', goal: { type: 'ask', npc: 'w-xiake/huyizhi', topic: '陳圓圓|百勝刀王|三聖庵' },
        done: '胡逸之指了指三聖庵廊下的木匣，苦笑道：「《百勝刀譜》就放在那裡，你若要，便自己取去。我這半生只學會兩件事：把刀練快，把心放慢。你替我把話帶給陳姑娘，就說胡逸之別無所求，只希望她餘生能有一日真正開心。」',
        reward: { exp: 8000, pot: 2500, gold: 2500 },
      },
      {
        title: '三聖庵的舊事', desc: '在三聖庵問陳圓圓，她如何看待胡逸之這些年的守候（ask 陳圓圓 about 胡逸之）。', goal: { type: 'ask', npc: 'w-xiake/chen-yuanyuan', topic: '胡逸之|百勝刀王|三聖庵' },
        done: '陳圓圓輕輕轉著手裡的佛珠，眼神落在庵外的石階上：「胡大哥是好人，可這世上有些債，不是別人替我還得了的。你告訴他，不要再為我守著了；他若真要報答我，就好好活著，把百勝刀傳下去。」',
        reward: { exp: 7000, pot: 2200, gold: 2200 },
      },
      {
        title: '百勝刀譜', desc: '確認你帶著胡逸之交付的《百勝刀譜》（collect 百勝刀譜；若已習得，也可重新向胡逸之索取）。', goal: { type: 'collect', item: 'w-xiake/baisheng-blade-manual', count: 1 },
        done: '刀譜靜靜躺在你的行囊裡，封皮上還留著胡逸之掌心的溫度。庵外的落葉被風捲起，又輕輕落回石階。',
        reward: { exp: 3000, pot: 1000, gold: 1000 },
      },
      {
        title: '回到三聖庵', desc: '走進三聖庵，把陳圓圓的話帶回去（enter 三聖庵）。', goal: { type: 'enter', room: 'w-xiake/sansheng-an' },
        done: '三聖庵的鐘聲正好響了一聲。胡逸之站在廊下，聽見你的腳步，握刀的手慢慢鬆開。',
        reward: { exp: 3000, pot: 1000, gold: 1000 },
      },
      {
        title: '百勝刀王的試刀', desc: '胡逸之要與你切磋一場，確認你配得上這本百勝刀譜（duel 胡逸之；點到為止，壓制真身後取勝）。', goal: { type: 'duel', target: 'w-xiake/huyizhi', count: 1 },
        done: '胡逸之收刀入鞘，朗聲笑道：「好！百勝刀王這四個字，今日起我也算後繼有人。這柄百勝刀跟了我半生，如今交給你了。」',
        reward: { exp: 16000, pot: 5500, gold: 5500 },
      },
      {
        title: '三聖庵知交', desc: '向陳圓圓與胡逸之道別，完成三聖庵這一段心事（ask 陳圓圓 about 覆命）。', goal: { type: 'ask', npc: 'w-xiake/chen-yuanyuan', topic: '覆命|心願|百勝刀王' },
        done: '陳圓圓合掌一禮：「多謝你走這一趟。胡大哥若肯聽勸，往後這三聖庵的鐘聲，聽起來也會輕一些。」胡逸之把百勝刀解下來，鄭重放在你手中。',
        reward: { exp: 10000, pot: 3500, gold: 4000, title: '百勝刀王', items: ['w-xiake/huyizhi-saber', 'w-xiake/baisheng-blade-manual'] },
      },
    ],
    finale: '三聖庵的銀杏落了滿地金黃。胡逸之終於不再天天守在庵門外，他把百勝刀交給了你，說要帶著《百勝刀譜》去走一走陳圓圓口中那些「沒看過的風景」；臨走前，他在庵牆上刻了一行小字：「百勝何足道，一敗悔終生；今日放下刀，始知天地寬。」',
    thanks: '胡逸之提著半壺酒，向你舉了舉：「百勝刀王不過是江湖人的虛名，能交到你這個朋友，才是我胡逸之這輩子最得意的一場勝仗。」',
  },
  {
    id: 'w-xiake-qimei-reunion',
    title: '韋家七美・大團圓',
    giver: 'w-xiake/shuang-er',
    topic: '大團圓|七美團圓|團圓',
    min: 120,
    levels: '120–150',
    requires: ['w-xiake-luding-2'],
    intro: '雙兒提著一隻食盒走進院子，臉上帶著難得的笑：「相公從雲南回來後，嘴上不說，心裡卻一直惦著七位夫人。如今麗春院要擺一桌真正的團圓酒，我想請你替我跑一趟——把建寧、阿珂、方怡、沐劍屏、曾柔、蘇荃幾位都請齊，再請相公來坐主位。阿珂如今總算徹底看清了鄭克塽，一場大團圓，就差你這位貴客了。」',
    steps: [
      {
        title: '雙兒的心願', desc: '在莊家別院向雙兒問清楚團圓宴的打算（ask 雙兒 about 大團圓）。', goal: { type: 'ask', npc: 'w-xiake/shuang-er', topic: '大團圓|團圓' },
        done: '雙兒把食盒蓋子揭開一條縫，裡頭是剛蒸好的桂花糕：「七位夫人各有各的性子，有的害羞、有的嘴硬，可心裡都記掛著相公。你先去請建寧公主，她最愛熱鬧，一準頭一個答應。」',
        reward: { exp: 5000, pot: 1800, gold: 1800 },
      },
      {
        title: '建寧的熱鬧', desc: '到建寧公主居所，請建寧來麗春院吃團圓酒（ask 建寧 about 大團圓）。', goal: { type: 'ask', npc: 'w-xiake/jianning', topic: '大團圓|團圓' },
        done: '建寧公主把宮扇一合，眼睛亮亮的：「大團圓？好啊好啊！本公主非要把麗春院的屋頂掀了不可！你等著，我換身不打眼的衣裳就來。」',
        reward: { exp: 5000, pot: 1800, gold: 1800 },
      },
      {
        title: '阿珂的心結', desc: '到五台山道上找阿珂，請她放下鄭克塽的心結、來赴團圓宴（ask 阿珂 about 大團圓）。', goal: { type: 'ask', npc: 'w-xiake/a-ke', topic: '大團圓|團圓' },
        done: '阿珂沉默了一會兒，抬起頭時眼圈微紅：「鄭克塽……我總算徹底看清他了。從前是我糊塗，往後不會了。團圓酒我一定去，替我謝謝雙兒。」',
        reward: { exp: 5000, pot: 1800, gold: 1800 },
      },
      {
        title: '方怡與沐劍屏', desc: '到沐王府別院，請方怡與沐劍屏一起赴宴（ask 方怡 about 大團圓）。', goal: { type: 'ask', npc: 'w-xiake/fang-yi', topic: '大團圓|團圓' },
        done: '方怡掩嘴一笑：「小郡主早就念叨著要去揚州了。你放心，我看著她，不叫她路上惹事。」沐劍屏在裡頭探出半個頭，用力點了點頭。',
        reward: { exp: 5000, pot: 1800, gold: 1800 },
      },
      {
        title: '小郡主的點心', desc: '向沐劍屏確認她已準備好赴團圓宴（ask 沐劍屏 about 大團圓）。', goal: { type: 'ask', npc: 'w-xiake/mu-jianping', topic: '大團圓|團圓' },
        done: '沐劍屏抱著一盒酥餅，臉頰微紅：「我、我給小寶哥哥帶了點心……雙兒姐姐說要團圓，我聽了可高興了。」',
        reward: { exp: 5000, pot: 1800, gold: 1800 },
      },
      {
        title: '曾柔的琴音', desc: '到王屋山道請曾柔赴宴（ask 曾柔 about 大團圓）。', goal: { type: 'ask', npc: 'w-xiake/zeng-rou', topic: '大團圓|團圓' },
        done: '曾柔放下手中的藥鋤，抿嘴一笑：「我原以為這輩子再也見不到大家了。煩你回話，曾柔一定到；我還要給相公彈一曲新學的《團圓引》。」',
        reward: { exp: 5000, pot: 1800, gold: 1800 },
      },
      {
        title: '蘇荃的周全', desc: '到海路找蘇荃，請她替團圓宴張羅（ask 蘇荃 about 大團圓）。', goal: { type: 'ask', npc: 'w-xiake/su-quan', topic: '大團圓|團圓' },
        done: '蘇荃把藥囊收好，淡淡一笑：「七位夫人齊聚，可不能只吃一桌粗茶淡飯。你告訴雙兒，酒菜與船隻都由我來安排；這一回，誰也不許缺席。」',
        reward: { exp: 5000, pot: 1800, gold: 1800 },
      },
      {
        title: '韋小寶大團圓', desc: '回麗春院請韋小寶坐上團圓宴的主位（ask 韋小寶 about 大團圓）。', goal: { type: 'ask', npc: 'w-xiake/wei-xiaobao', topic: '大團圓|七美團圓|團圓' },
        done: '韋小寶搓著手在院子裡轉了三圈，忽然正色道：「七位夫人齊聚，我韋小寶要是還不滿足，那還算人嗎？你去告訴大家——這一回，誰也別想跑！團圓酒，我親自來倒！」',
        reward: { exp: 12000, pot: 4000, gold: 6000, title: '七美團圓', items: ['w-xiake/qimei-reunion-scroll', 'w-xiake/qimei-family-portrait'] },
      },
    ],
    finale: '麗春院張燈結彩，七位夫人與韋小寶團團坐了一桌。建寧吵著要划拳，方怡和沐劍屏在一旁偷笑，曾柔彈起了新學的曲子，蘇荃把酒菜一樣樣吩咐下去，阿珂安安靜靜坐在窗邊，眉眼間再也沒有鄭克塽留下的陰影。韋小寶舉起酒杯，破天荒地沒有說笑，只紅著眼眶道了一句：「這輩子，我韋小寶值了。」韋府大團圓，燈火一直亮到天明。',
    thanks: '雙兒替韋小寶斟滿一杯酒，輕聲道：「相公，往後不論你去哪裡，記得家裡總有一桌團圓飯等著你。」韋小寶吸了吸鼻子，把畫卷小心捲好，又數了一遍畫上的人——一個都沒有少。',
  },
];

export function applyLudingSide(zone) {
  if (!zone || typeof zone !== 'object' || zone.id !== 'w-xiake') return zone;
  zone.items ||= {};
  zone.npcs ||= {};
  zone.rooms ||= {};
  zone.stories ||= [];

  for (const [k, it] of Object.entries(ITEMS)) if (!zone.items[k]) zone.items[k] = it;

  // 齊洛諾夫：若 orgs 已建，沿用並只補缺失 ask；否則建立後備資料（L105）。
  if (!zone.npcs['qiluonuofu']) zone.npcs['qiluonuofu'] = QILUONUOFU_FALLBACK;
  mergeAsk(zone.npcs['qiluonuofu'], COUP_ASKS);
  if (Array.isArray(zone.npcs['qiluonuofu'].drops) && zone.items['qiluonuofu-rifle'] && !zone.npcs['qiluonuofu'].drops.some((d) => d.item === 'qiluonuofu-rifle')) {
    zone.npcs['qiluonuofu'].drops.push({ item: 'qiluonuofu-rifle', chance: 1 });
  }

  for (const [k, npc] of Object.entries(NPC_FALLBACKS)) if (!zone.npcs[k]) zone.npcs[k] = npc;
  mergeAsk(zone.npcs['huyizhi'], HUYIZHI_ASKS);
  mergeAsk(zone.npcs['luosha-coup-leader'], COUP_LEADER_ASKS);

  // 莫斯科・克里姆林宮 → 莫斯科・沙皇殿（接在羅剎宮廷北面；不覆蓋既有出口）。
  if (!zone.rooms['moscow-palace']) {
    zone.rooms['moscow-palace'] = {
      name: '莫斯科・克里姆林宮',
      desc: '克里姆林宮的紅牆在雪光裡泛著暗沉的光，洋蔥頂的教堂尖塔刺向灰白天空。宮門內兩排近衛兵持銃而立，齊洛諾夫隊長正站在廊下，肩上的火銃映著雪色。北面穿過拱門是沙皇殿；南邊出宮門回羅剎宮廷。',
      exits: { south: 'w-xiake/luosha-court', north: 'w-xiake/moscow-throne' },
      flags: ['indoor', 'safe'],
      spawns: [],
      details: {
        '紅牆|教堂|雪': '紅牆上的積雪被風掃出一道道痕，遠處教堂的鐘聲穿過雪幕傳來，一聲接一聲，像在替這座宮城數著心事。',
        '近衛|火銃|齊洛諾夫': '近衛兵們握著火銃站得筆直，火繩在風裡明明滅滅；齊洛諾夫隊長不時抬眼望向沙皇殿的方向，眉頭擰成一個結。',
      },
    };
  }
  if (!zone.rooms['moscow-throne']) {
    zone.rooms['moscow-throne'] = {
      name: '莫斯科・沙皇殿',
      desc: '沙皇殿寬闊而陰冷，穹頂垂下的巨大吊燈只點亮了一半燭火；御座前鋪著一張北極熊皮，雙頭鷹徽在燭影裡忽明忽暗。近衛統領伊凡披著繡金披風立在御座階前，彎刀已出鞘半寸；南邊退回克里姆林宮。',
      exits: { south: 'w-xiake/moscow-palace' },
      flags: ['indoor', 'nomh'],
      spawns: [],
      details: {
        '御座|雙頭鷹|燭火': '御座以黑檀木雕成，扶手雕著兩隻背向而立的雙頭鷹；燭火被穿堂風吹得東倒西歪，把鷹首的影子拉得忽長忽短。',
        '熊皮|披風|彎刀': '北極熊皮鋪在階前，長毛在寒氣裡根根豎起；伊凡的披風上繡著金線雙頭鷹，腰間彎刀的鞘口已被摩挲得發亮。',
      },
    };
  }
  // 確保新房間與羅剎宮廷的雙向連線存在（若其他模組已建，補上缺的出口）。
  const court = zone.rooms['luosha-court'];
  if (court) {
    court.exits ||= {};
    if (!court.exits.north) court.exits.north = 'w-xiake/moscow-palace';
    if (!court.exits.east && !court.exits.west) {
      // 不強改既有東／西出口；只確保北面連通。
    }
  }
  const palace = zone.rooms['moscow-palace'];
  if (palace) {
    palace.exits ||= {};
    if (!palace.exits.south) palace.exits.south = 'w-xiake/luosha-court';
    if (!palace.exits.north) palace.exits.north = 'w-xiake/moscow-throne';
  }
  const throne = zone.rooms['moscow-throne'];
  if (throne) {
    throne.exits ||= {};
    if (!throne.exits.south) throne.exits.south = 'w-xiake/moscow-palace';
  }

  // 守衛與 NPC spawn（若並行 agent 已放過，不重複放）。
  addSpawn(zone, 'moscow-palace', 'qiluonuofu');
  addSpawn(zone, 'moscow-palace', 'moscow-guard');
  addSpawn(zone, 'moscow-throne', 'luosha-coup-leader');
  addSpawn(zone, 'sansheng-an', 'huyizhi');
  const sansheng = zone.rooms['sansheng-an'];
  if (sansheng) {
    sansheng.spawns ||= [];
    if (!sansheng.spawns.some((s) => s && (s.item === 'baisheng-blade-manual' || s.item === 'w-xiake/baisheng-blade-manual'))) {
      sansheng.spawns.push({ item: 'baisheng-blade-manual', max: 1 });
    }
  }

  // 歸辛樹等級校正（bixue 建 L220 → 依本輪總表校正 L145）；原本能力／ask 若缺也補。
  if (zone.npcs['gui-xinshu']) {
    zone.npcs['gui-xinshu'].level = 145;
    if (!(zone.npcs['gui-xinshu'].ask && Object.keys(zone.npcs['gui-xinshu'].ask).length)) zone.npcs['gui-xinshu'].ask = { '歸辛樹|華山|神拳': '歸辛樹是華山派穆人清門下高徒，一雙神拳威震江湖；他性情剛直，最重師門規矩。' };
  }

  // 三條支線：以新 id 加入，不改既有 w-xiake-yakesa／w-xiake-qimei 的步驟。
  for (const st of STORIES) {
    if (!zone.stories.some((s) => s.id === st.id)) zone.stories.push(st);
  }
  return zone;
}

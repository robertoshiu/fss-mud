// 古龍線人物補完（v78）：花滿樓、阿飛、孫小紅＋既有西門吹雪／上官金虹／荊無命／葉孤城／李尋歡／天機老人／陸小鳳的問答、裝備與掉落。
// 只新增／合併內容，不覆蓋既有 NPC、房間或故事；由 w-fengyun.js 在 route-fixes 後套用。
export const GULONG_ITEMS = {
  'hua-fan': {
    name: '花滿樓的折扇', ids: ['hua fan', 'flower fan', '折扇', '花滿樓折扇', '花滿樓的折扇'], unit: '柄',
    desc: '江南花家七公子花滿樓常執的素面折扇，扇骨以沉水香木製成，扇面只題了四個小字：「花開滿樓」。看似風雅，扇骨卻能格開刀劍。',
    type: 'weapon', weapon: { skill: 'sword', damage: 26 }, value: 6000, weight: 1,
  },
  'afei-sword': {
    name: '阿飛的鐵劍', ids: ['afei sword', 'a fei sword', '鐵劍', '阿飛鐵劍', '阿飛的鐵劍'], unit: '柄',
    desc: '一柄再普通不過的鐵劍，劍鞘磨得發白，劍刃卻被主人日日擦拭得雪亮。阿飛的劍沒有名字，因為他的劍只問快慢，不問名號。',
    type: 'weapon', weapon: { skill: 'sword', damage: 34 }, value: 9000, weight: 2,
  },
  'sun-xiaohong-dao': {
    name: '孫小紅的短刀', ids: ['xiaohong blade', 'sun blade', '短刀', '孫小紅短刀', '孫小紅的短刀'], unit: '柄',
    desc: '天機老人孫女孫小紅貼身攜帶的短刀，刀身窄而薄，出刀時像一抹紅袖拂過，快得只看得見殘影。',
    type: 'weapon', weapon: { skill: 'blade', damage: 28 }, value: 5500, weight: 1,
  },
};

const HUA_ASKS = {
  '花滿樓|花家|花七童|流雲飛袖': '花家七童，自幼目盲，卻把聽覺、嗅覺與觸覺練得比誰都敏銳。我的流雲飛袖不是為了傷人，是為了在該出手時，替朋友攔下那一劍。',
  '陸小鳳|朋友': '小鳳是我最好的朋友，他愛管閒事，我替他聞風聽雨。他若有難，花某自然不會坐視。',
  '西門吹雪|劍神|劍': '西門吹雪的劍很冷，心卻不冷。他與葉孤城那一戰，不是為了勝負，是為了各自心中的劍道。',
  '阿飛|李尋歡|快劍': '阿飛的劍很快，快得像他從不回頭的脾氣；小李探花卻總替別人著想。兩個人能成為朋友，江湖才不至於太寂寞。',
  '眼睛|盲|花香': '我雖然看不見，卻能從花香、風聲與腳步聲裡認出一個人。這世上許多明眼人，反而看不清眼前的事。',
};
const AFEI_ASKS = {
  '阿飛|快劍|劍': '劍要快，心要靜。猶豫一瞬，劍就慢了一分；慢了一分，就再也追不上了。',
  '李尋歡|朋友|小李飛刀': '李尋歡是我唯一的朋友。他總說我的劍太快，會傷了自己；可他不知道，若沒有他，我的劍早就不知道該往哪裡去。',
  '荊無命|左手劍|西門吹雪': '荊無命的左手劍很快，西門吹雪的劍更冷。若真要分個高下，得看誰先露出那一絲破綻。',
  '林仙兒|林詩音|孫小紅': '有些名字我不願再提。江湖上的人說我無情，其實我只是把情都留給值得的人。',
};
const SUN_ASKS = {
  '孫小紅|天機老人|爺爺': '爺爺是天機老人，兵器譜就是他排的。他總說自己老了，其實心裡比誰都清楚江湖上誰的刀快、誰的劍慢。',
  '李尋歡|阿飛|朋友': '李尋歡大哥教會我許多事，阿飛雖然話少，卻總在最危險的時候站在朋友前面。',
  '快刀|短刀|刀': '我的刀不算最快，但我知道什麼時候該出刀。救人比殺人難，我還在學。',
  '上官金虹|荊無命|金錢幫': '金錢幫的雙環和左手劍都很可怕；但再可怕的兵器，也得看握在什麼樣的人手裡。',
};

const GULONG_ASKS = {
  'man-champ': {
    '西門吹雪|劍神|無劍|劍': '劍不是用來炫耀的。真正快的劍，出鞘時已分勝負；真正強的劍客，不必出劍也能讓人不敢妄動。',
    '葉孤城|紫禁之巔|決戰|月圓': '月圓之夜，紫禁之巔。葉孤城的天外飛仙值得我出劍；那一戰，無論生死，都是我此生最期待的對手。',
    '上官金虹|金錢幫|荊無命': '金錢幫的雙環與左手劍，都是為了權勢而練。為權勢出劍的人，劍上終究少了一分純粹。',
    '寒天吹血|萬梅山莊|梅花': '萬梅山莊的梅花開時，我會在梅下練劍。劍意如梅，越冷越清；寒天吹血，不過是旁人給它取的名字。',
    '花滿樓|陸小鳳|阿飛': '陸小鳳是個愛多管閒事的朋友，花滿樓的眼睛雖看不見，心卻比誰都明亮；阿飛的劍，倒讓我想起年輕時的自己。',
  },
  'heaven-champ': {
    '上官金虹|金錢幫|幫主': '金錢幫能號令半個江湖，靠的不是金錢，是每個人都知道：違背金錢幫的人，活不過第二天。',
    '龍鳳雙環|兵器譜|天機老人': '天機老人把我排在兵器譜第二。第一也好，第二也罷，只要雙環在手，這天下就沒有我鎖不住的兵器。',
    '荊無命|左手劍': '荊無命是我最鋒利的一柄劍。他的左手快，右手更狠；可惜劍太利，有時連握劍的人也會被割傷。',
    '李尋歡|小李飛刀': '小李飛刀例不虛發，我承認。但飛刀再快，也只有一刀；我的雙環，卻能鎖住天下所有刀。',
    '金錢密令|皇城|紫禁之巔|葉孤城': '葉孤城想要皇位，我想要的是整個江湖。金錢幫的密令、紫禁城的腰牌，都不過是棋盤上的幾枚子。',
  },
  'earth-champ': {
    '荊無命|左手劍|右手': '左手劍是給人看的；真正的殺招，藏在右手。上官幫主從不問我用哪隻手，他只問：對方還活著嗎？',
    '上官金虹|幫主|金錢幫': '幫主給了我一柄劍，也給了我一個活下去的理由。金錢幫的規矩很簡單：有用的人留下，沒用的人消失。',
    '西門吹雪|葉孤城|快劍': '西門吹雪的劍很冷，葉孤城的劍很傲。我的劍沒有他們那麼多名堂，只有快——快得讓對手來不及想起自己的名字。',
    '鐵劍|護臂|左手': '這柄鐵劍很普通，護臂卻是我自己打的。右手藏在護臂裡十年，不是不能出，是不值得為那些人出。',
  },
  'pass-lord': {
    '葉孤城|白雲城主|天外飛仙': '白雲城主葉孤城，一劍天外飛仙，足以令天下劍客黯然失色。我所求的從來不只是劍道，還有一座本該屬於我的江山。',
    '西門吹雪|紫禁之巔|月圓': '西門吹雪是唯一配得上與我一戰的人。月圓之夜，紫禁之巔，我會讓他看看：什麼才是真正的天外飛仙。',
    '上官金虹|金錢幫|皇城': '上官金虹有野心，也有本事；只可惜他以為自己在下棋，卻不知自己也是別人棋盤上的一枚子。',
    '墨子劍|白雲城|劍': '墨子劍是我從海外白雲城帶來的劍。劍身如月，劍意如霜；它不問對錯，只問出鞘之後，誰的劍更快。',
  },
  'ling-suqiu': {
    '花滿樓|花家|朋友': '花滿樓是我最好的朋友，他看不見，卻總能在我最需要的時候出現。他那一手流雲飛袖，我至今沒把握接下。',
    '阿飛|快劍|朋友': '阿飛的劍快得不像話，脾氣卻直得像一柄沒有彎過的劍。他若肯多笑一笑，江湖上大概會少許多麻煩。',
    '孫小紅|天機老人|兵器譜': '孫小紅是天機老人的孫女，快刀使得乾脆漂亮。她爺爺那本兵器譜，記的從來不只是兵器，還有握兵器的人。',
    '兵器譜|上官金虹|天機老人': '兵器譜上排名第一的是天機老人的天機棒，第二是上官金虹的龍鳳雙環，第三才是我這柄小李飛刀。排名這東西，信一半就好。',
  },
  'elder': {
    '花滿樓|阿飛|孫小紅': '花滿樓看不見卻心如明鏡，阿飛話少劍快，小紅那丫頭刀法像我年輕時。江湖代有人才，我這把老骨頭也該歇歇了。',
    '上官金虹|荊無命|金錢幫': '上官金虹的雙環鎖得住兵器，鎖不住人心；荊無命的左手劍再快，也快不過一個「情」字。',
    '兵器譜|排名|天機棒': '兵器譜不是死榜。誰的刀快、誰的劍慢，我這雙老眼還看得出來；但真正的高手，從不把排名放在心上。',
  },
  'duan': {
    '花滿樓|花家|朋友': '花滿樓是我最好的朋友。他眼睛看不見，卻總能比我先發現哪裡有花香、哪裡有殺氣；有他在，我管閒事都安心些。',
    '阿飛|快劍|李尋歡': '阿飛是李尋歡的朋友，劍快得像一陣風。他不太愛說話，可只要朋友有難，他總是第一個拔劍的人。',
    '孫小紅|天機老人|快刀': '小紅姑娘的刀快，性子也直。她爺爺天機老人排的兵器譜，她比誰都熟；有時我真懷疑她是不是偷偷背下來了。',
    '荊無命|上官金虹|金錢幫': '荊無命的左手劍是金錢幫最鋒利的刀；上官金虹的雙環更麻煩。要破他們，不能只靠武功，還得靠一點運氣和很多朋友。',
  },
};

const GULONG_NPCS = {
  'hua-manlou': {
    name: '花滿樓', title: '花家七童・流雲飛袖',
    ids: ['hua manlou', 'manlou', 'hua', '花滿樓', '花七童', '花家七童'], gender: 'male', level: 285,
    desc: '江南花家七公子，自幼目盲，卻生得眉目溫潤、氣質清雅。他總穿著一身素白衣衫，手中握著一柄素面折扇，笑起來像春風拂過花枝。他看不見這個世界，卻能從花香、風聲與腳步聲裡聽出一個人的喜怒；流雲飛袖與花家劍法在他手中，比許多明眼人的刀劍更快、更準。',
    flags: ['spar'], skills: { unarmed: 285, sword: 280, dodge: 295, parry: 280, force: 280, 'flying-sword': 280, 'cloud-step': 290 },
    enable: { unarmed: 'unarmed', sword: 'flying-sword', parry: 'flying-sword', dodge: 'cloud-step', force: 'force' },
    weapon: 'hua-fan', wear: ['cloud-vest'],
    abilities: [
      { name: '流雲飛袖', kind: 'damage', mult: 2.5, chance: 0.16, msg: '$N手腕一翻，$w斜掠而出，袖風如流雲般拂向$n的$l，看似輕柔卻暗藏鋒芒！' },
      { name: '花間聽雨', kind: 'busy', rounds: 2, chance: 0.1, msg: '$N側耳傾聽，折扇輕敲三下，$n只覺四周花香如潮、心頭一亂，竟忘了出招！' },
    ],
    drops: [{ item: 'hua-fan', chance: 1 }, { item: 'common/neili-pill', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.04 }],
    chat: { chance: 0.04, lines: ['花開滿樓，可惜我看不見；不過花香是不需要眼睛的。', '*側耳聽了聽風聲，微微一笑：「有朋友來了。」', '陸小鳳又去管閒事了吧？我替他留了一壺茶。'] },
    ask: { ...HUA_ASKS, ...GULONG_ASKS['hua-manlou'] },
  },
  'afei': {
    name: '阿飛', title: '快劍・無情劍客',
    ids: ['afei', 'a fei', '阿飛', '飛劍客', '快劍阿飛'], gender: 'male', level: 301,
    desc: '一個沉默寡言的年輕人，穿著洗得發白的粗布衣衫，腰間只佩一柄沒有名字的鐵劍。他的眼神像荒原上的孤狼，不輕易相信任何人；可一旦認定了朋友，便會把性命交出去。他的劍快到極處，沒有花巧的招式，只有一劍——不是敵人倒下，就是自己倒下。',
    flags: ['spar'], skills: { sword: 300, dodge: 295, parry: 285, force: 295, unarmed: 270, 'flying-sword': 300, 'cloud-step': 290 },
    enable: { sword: 'flying-sword', parry: 'flying-sword', dodge: 'cloud-step', force: 'force' },
    weapon: 'afei-sword', wear: ['cloud-vest'],
    abilities: [
      { name: '快劍無痕', kind: 'damage', mult: 2.9, chance: 0.18, msg: '$N身形一矮，手中$w已如電光般刺出——這一劍沒有花巧，只有快，快得連風聲都慢了半拍！' },
      { name: '無情一劍', kind: 'damage', mult: 3.5, chance: 0.09, charge: true, warn: '$N的眼神忽然變得像荒原上的狼，握劍的手卻穩如磐石……', msg: '$N踏前一步，$w化作一道白虹直貫$n的$l——無情一劍，出鞘便不留退路！' },
    ],
    drops: [{ item: 'afei-sword', chance: 1 }, { item: 'common/neili-pill', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.04 }],
    chat: { chance: 0.03, lines: ['……', '*低頭擦了擦鐵劍，沒有說話。', '李尋歡的朋友，就是我的朋友。'] },
    ask: { ...AFEI_ASKS },
  },
  'sun-xiaohong': {
    name: '孫小紅', title: '天機老人孫女・快刀',
    ids: ['sun xiaohong', 'xiaohong', 'sun', '孫小紅', '小紅'], gender: 'female', level: 230,
    desc: '天機老人的孫女，梳著利落的馬尾，腰間一柄窄而薄的短刀。她從小跟著爺爺走遍江湖，看過太多兵器與人心，卻仍保留著一雙清亮的眼睛。她出刀快、性子直，最看不慣以強凌弱；與李尋歡、阿飛結伴而行時，總是她第一個拔刀。',
    flags: ['spar'], skills: { blade: 230, dodge: 240, parry: 220, force: 225, unarmed: 210, 'cloud-step': 220 },
    enable: { blade: 'blade', parry: 'blade', dodge: 'cloud-step', force: 'force' },
    weapon: 'sun-xiaohong-dao', wear: ['cloud-vest'],
    abilities: [
      { name: '紅袖快刀', kind: 'damage', mult: 2.3, chance: 0.15, msg: '$N手腕輕抖，$w化作一抹紅影，貼著$n的$l一閃而過，快得只留下一道殘光！' },
      { name: '小紅三疊', kind: 'multi', hits: 3, mult: 0.9, chance: 0.12, msg: '$N嬌叱一聲，$w連揮三記，刀光如紅袖翻飛，從三個方向罩向$n的$l！' },
    ],
    drops: [{ item: 'sun-xiaohong-dao', chance: 1 }, { item: 'common/neili-pill', chance: 0.35 }, { item: 'common/jindan-pill', chance: 0.03 }],
    chat: { chance: 0.04, lines: ['爺爺又在排他的兵器譜了，我才不管第幾名呢。', '李大哥和阿飛又不知道跑哪兒去了……', '*按了按腰間短刀，眼睛亮亮的：「要不要比一比誰的刀快？」'] },
    ask: { ...SUN_ASKS },
  },
};

const GULONG_SPAWNS = {
  'stands': ['hua-manlou', 'sun-xiaohong'],
  'ring-man': ['afei'],
};

export function applyGulongExtras(zone) {
  if (!zone || typeof zone !== 'object') return zone;
  zone.items ||= {};
  for (const [k, it] of Object.entries(GULONG_ITEMS)) if (!zone.items[k]) zone.items[k] = it;
  zone.npcs ||= {};
  for (const [k, npc] of Object.entries(GULONG_NPCS)) if (!zone.npcs[k]) zone.npcs[k] = npc;
  for (const [roomKey, keys] of Object.entries(GULONG_SPAWNS)) {
    const room = zone.rooms?.[roomKey];
    if (!room) continue;
    room.spawns ||= [];
    for (const k of keys) {
      if (!room.spawns.some((s) => s && (s.npc === k || s.npc === `w-fengyun/${k}`))) room.spawns.push({ npc: k, max: 1 });
    }
  }
  for (const [k, asks] of Object.entries(GULONG_ASKS)) {
    const npc = zone.npcs[k];
    if (!npc) continue;
    npc.ask ||= {};
    for (const [topic, ans] of Object.entries(asks)) if (!(topic in npc.ask)) npc.ask[topic] = ans;
  }
  // 荊無命、上官金虹也納入主線檢定戰：真身保持完整等級，切磋時壓制。
  for (const k of ['earth-champ', 'heaven-champ']) {
    const npc = zone.npcs[k];
    if (!npc) continue;
    npc.flags ||= [];
    if (!npc.flags.includes('spar')) npc.flags.push('spar');
  }
  return zone;
}

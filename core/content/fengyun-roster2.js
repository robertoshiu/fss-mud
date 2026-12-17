// 風雲角色補遺（v92）：天下會天池十二煞、無雙城、生死門、拜劍山莊、東瀛／無神絕宮、天門與七武屠龍。
// 由 fengyun-extra2.js 在 w-fengyun 載入時呼叫；只新增／調整，不覆蓋既有房間、故事與 NPC。
export const ROSTER2_ITEMS = {
  'tianchi-bat-blades': { name: '蝙蝠雙刃', ids: ['bat blades', 'tianchi bat blades', '蝙蝠雙刃', '蝙蝠刃'], unit: '對', type: 'weapon', weapon: { skill: 'blade', damage: 28 }, value: 7200, weight: 2, desc: '天池十二煞蝙蝠的成名雙刃，刃身薄如蝠翼，出手時無聲無息，專走敵人的死角。' },
  'tianchi-snow-claws': { name: '雪狼利爪', ids: ['snow wolf claws', 'tianchi snow claws', '雪狼利爪', '雪狼爪'], unit: '副', type: 'weapon', weapon: { skill: 'unarmed', damage: 30 }, value: 7800, weight: 2, desc: '天池十二煞雪狼的鐵爪，爪鋒雪白如冰，一抓之下可撕開皮甲；爪柄纏著天山雪狼的毛皮。' },
  'tianchi-token': { name: '天池令牌', ids: ['tianchi token', 'tianchi camp token', '天池令牌', '天池令'], unit: '面', type: 'misc', value: 3600, weight: 1, desc: '天池殺手營的鐵令牌，正面鑄著一隻展翼夜蝠，背面刻著「十二煞」三個小字。' },
  'tianchi-shadow-blades': { name: '鬼影雙刺', ids: ['duzhu blades', 'spider blades', '鬼影雙刺', '毒蛛雙刺'], unit: '對', type: 'weapon', weapon: { skill: 'blade', damage: 26 }, value: 6800, weight: 1, desc: '天池十二煞毒蛛的雙刺，刺尖浸過蛛毒，出手時只見兩點幽綠細光。' },
  'rulai-staff': { name: '如來伏魔杖', ids: ['rulai staff', 'tathagata staff', '如來伏魔杖', '伏魔杖'], unit: '根', type: 'weapon', weapon: { skill: 'staff', damage: 32 }, value: 8600, weight: 3, desc: '釋武尊隨身所持的伏魔禪杖，杖頭鑄成蓮台，蓮瓣間隱現「如來」二字，沉重無比。' },
  'rulai-bead': { name: '如來念珠', ids: ['rulai beads', 'tathagata beads', '如來念珠', '念珠'], unit: '串', type: 'armor', armor: { slot: 'accessory', ac: 8 }, value: 8800, weight: 1, desc: '釋武尊頸間所掛的十八顆檀木念珠，珠上刻滿經文；持之可安神定氣，如來神掌真氣亦藏於其中。' },
  'modao-blade': { name: '邪皇魔刀', ids: ['modao blade', 'demon blade', '邪皇魔刀', '魔刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 42 }, value: 22000, weight: 5, desc: '第一邪皇所鑄的魔刀，刀身漆黑無光，刀背隱現血絲；魔刀創始人以畢生殺意養刀，刀鳴如鬼哭。' },
  'modao-token': { name: '魔刀令', ids: ['modao token', 'demon blade token', '魔刀令', '邪皇令'], unit: '面', type: 'misc', value: 12000, weight: 1, desc: '第一邪皇的魔刀令，黑鐵牌上刻著一道刀痕；持令者可見生死門中邪皇一脈的刀客。' },
  'zhuhuang-cleaver': { name: '創刀', ids: ['chuangdao', 'zhuhuang cleaver', '創刀', '豬皇創刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 35 }, value: 15000, weight: 4, desc: '豬皇所創的「創刀」，刀身闊厚、刀口鈍圓，看似笨拙卻能開創生機；刀柄纏著油亮的麻布。' },
  'daohuang-saber': { name: '斷情刀', ids: ['daohuang saber', 'duanqing blade', '斷情刀', '刀皇斷情刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 38 }, value: 18000, weight: 4, desc: '刀皇的護身寶刀，刀名「斷情」；刀光起時七情俱斷，據說第二夢幼時曾見父親以此刀斬落滿山紅葉。' },
  'wuer-sword': { name: '無二劍', ids: ['wuer sword', 'wuerjian', '無二劍', '萬劍歸宗劍'], unit: '柄', type: 'weapon', weapon: { skill: 'sword', damage: 31 }, value: 12000, weight: 2, desc: '無二守護萬劍歸宗時所佩的長劍，劍身樸素無華，劍脊卻刻滿歷代劍客留下的細微小字。' },
  'huaimie-iron-palm': { name: '鐵心掌套', ids: ['huaimie palm', 'iron palm gauntlets', '鐵心掌套', '懷滅鐵掌'], unit: '副', type: 'weapon', weapon: { skill: 'unarmed', damage: 29 }, value: 10000, weight: 3, desc: '懷滅慣用的玄鐵掌套，套背磨得發亮；他在鐵心島上苦練掌法，掌套裡層還留著海水浸出的白鹽。' },
  'jianmo-sword': { name: '劍魔凶劍', ids: ['jianmo sword', 'demon sword', '劍魔凶劍', '劍魔劍'], unit: '柄', type: 'weapon', weapon: { skill: 'sword', damage: 36 }, value: 16000, weight: 3, desc: '拜劍山莊劍魔所持的凶劍，劍身狹長如蛇，劍鋒泛著一層暗紅；傳聞此劍出鞘必見血。' },
  'yanying-dagger': { name: '顏盈短匕', ids: ['yanying dagger', 'yan ying dagger', '顏盈短匕', '顏盈匕首'], unit: '柄', type: 'weapon', weapon: { skill: 'sword', damage: 18 }, value: 5200, weight: 1, desc: '顏盈藏在袖中的短匕，匕身小巧，鞘上嵌著一朵風乾的雪蓮；當年她帶著它離開北飲刀廬。' },
  'xueyin-saber': { name: '雪飲刀鞘', ids: ['xueyin saber', 'snowdrink sheath', '雪飲刀鞘', '雪飲刀信物'], unit: '具', type: 'misc', value: 9000, weight: 1, desc: '聶人王雪飲刀的舊鞘，鞘身以寒鐵與雪狼皮製成，鞘口刻著「北飲」二字；刀雖不在，握著刀鞘仍能感到一絲寒意。' },
  'binghuang-crown': { name: '冰皇冠', ids: ['binghuang crown', 'ice emperor crown', '冰皇冠', '寒冰冠'], unit: '頂', type: 'armor', armor: { slot: 'accessory', ac: 9 }, value: 15000, weight: 1, desc: '天門護法冰皇的寒冰冠，以千年玄冰雕成，冠沿白霧繚繞，戴上後真氣自生寒意。' },
  'binghuang-ice-blade': { name: '冰皇寒刃', ids: ['binghuang blade', 'ice emperor blade', '冰皇寒刃', '寒冰刃'], unit: '柄', type: 'weapon', weapon: { skill: 'sword', damage: 33 }, value: 13500, weight: 2, desc: '冰皇所使的寒刃，刀身通體透明如冰，揮動時空中會留下細碎冰晶。' },
  'shenjiang-halberd': { name: '神將戰戟', ids: ['shenjiang halberd', 'heaven general halberd', '神將戰戟', '天門戰戟'], unit: '柄', type: 'weapon', weapon: { skill: 'staff', damage: 35 }, value: 14000, weight: 4, desc: '天門護法神將的長戟，戟刃沉重、戟桿刻滿天門符文；一戟揮出，風雷俱動。' },
  'jingji-saber': { name: '驚寂刀', ids: ['jingji saber', 'jingji blade', '驚寂刀', '皇影驚寂刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 41 }, value: 21000, weight: 4, desc: '皇影的驚寂刀，刀身漆黑、刀鋒卻亮如秋水；刀名「驚寂」，出刀時萬籟俱寂，只餘一道驚電。' },
};

const ITEM_KEYS_EXTRA = ['xueyin-blade', 'huolin-sword']; // 既有物品，不重複建立

const NEW_NPCS = [
  {
    key: 'bianfu', name: '蝙蝠', title: '天池十二煞・蝙蝠', level: 165, room: 'tianchi-camp', gender: 'male', flags: ['elite', 'spar'], weapon: 'tianchi-bat-blades',
    ids: ['bat', 'tianchi bat', '天池十二煞', '天池十二煞蝙蝠'], skills: { blade: 165, dodge: 175, parry: 160, force: 160 }, enable: { blade: 'blade', parry: 'blade', dodge: 'dodge', force: 'force' },
    desc: '天池十二煞之一，一身黑衣薄如蝠翼，雙刃藏於袖中。他行動時貼牆無聲、借樑飛掠，最擅夜間偷襲與圍殺；天池殺手營的殺手都叫他「蝙蝠」。',
    abilities: [
      { name: '蝠翼雙刃', kind: 'damage', mult: 2.55, chance: 0.16, msg: '$N雙袖一振，$w如蝙蝠展翼般自兩側襲向$n的$l，刃光幽冷無聲！' },
      { name: '夜行無聲', kind: 'busy', rounds: 2, chance: 0.11, msg: '$N身形一晃，貼著牆角滑到$n身後，$n只覺背後一寒，一時竟回不過氣來！' },
    ],
    drops: [{ item: 'tianchi-bat-blades', chance: 1 }, { item: 'tianchi-token', chance: 0.3 }, { item: 'common/neili-pill', chance: 0.3 }],
    lines: ['天池殺手營的規矩：收錢、辦事、不留活口。', '*袖中雙刃微微一響，又悄然沒入黑暗。', '雪狼那傢伙出手太重，我喜歡安靜一點。'],
    ask: [
      ['天池|十二煞|蝙蝠', '天池殺手營直屬天下會，我們十二煞各有絕技。蝙蝠在暗處出手，從不與人正面硬碰。'],
      ['天下會|雄霸|天池', '雄幫主供養天池殺手營，要的是「絕對聽話的刀」。不過刀握久了，也會有自己的想法。'],
      ['雪狼|十二煞|殺手', '雪狼的鐵爪比我雙刃更狠，也更急；他常笑我躲得太遠，可活下來的殺手，才有資格談規矩。'],
    ],
    linesChat: ['天池殺手營的規矩：收錢、辦事、不留活口。'],
  },
  {
    key: 'xuelang', name: '雪狼', title: '天池十二煞・雪狼', level: 185, room: 'tianchi-camp', gender: 'male', flags: ['boss', 'spar'], weapon: 'tianchi-snow-claws',
    ids: ['snow wolf', 'snow-wolf', 'xuelang', '天池十二煞', '天池十二煞雪狼'], skills: { unarmed: 185, dodge: 175, parry: 180, force: 190 }, enable: { unarmed: 'unarmed', parry: 'unarmed', dodge: 'dodge', force: 'force' },
    desc: '天池十二煞中脾氣最暴烈的一位，生得高大魁梧，雙手套著雪白鐵爪。他原是天山獵戶，被雄霸收進天池殺手營後，愈戰愈狂，最愛正面撕裂對手。',
    abilities: [
      { name: '雪狼裂爪', kind: 'damage', mult: 2.7, chance: 0.17, msg: '$N怒吼一聲，$w帶著寒風直抓$n的$l，爪風凌厲如雪狼撲食！' },
      { name: '狂暴撲殺', kind: 'aoe', mult: 1.75, chance: 0.1, msg: '$N雙臂一張，身形暴起，如雪狼般撲向四周，$w掃得眾人紛紛後退！' },
    ],
    drops: [{ item: 'tianchi-snow-claws', chance: 1 }, { item: 'tianchi-token', chance: 0.3 }, { item: 'common/neili-pill', chance: 0.35 }],
    lines: ['雪狼從不等人先出手。', '*鐵爪一錯，發出刺耳的金屬聲。', '蝙蝠那傢伙太慢了，打架還是得正面來！'],
    ask: [
      ['雪狼|天池|十二煞', '我是雪狼，天池十二煞裡最會打硬仗的。雄幫主讓我們守獵物，我就把獵物的退路全撕碎。'],
      ['天山|獵戶|天池', '我本是天山獵戶，冬天追狼，後來被雄幫主看中，說我這雙手比狼牙還狠，就把我帶到了天池。'],
      ['蝙蝠|十二煞|殺手', '蝙蝠只會躲暗處，真要見血還得靠我的爪。不過他眼睛尖、耳朵靈，出任務時倒也少不了他。'],
    ],
  },
  {
    key: 'duzhu', name: '毒蛛', title: '天池十二煞・毒蛛', level: 160, room: 'tianchi-camp', gender: 'female', flags: ['elite', 'spar'], weapon: 'tianchi-shadow-blades',
    ids: ['duzhu', 'poison spider', '天池十二煞', '天池十二煞毒蛛', '鬼影'], skills: { blade: 160, dodge: 168, parry: 155, force: 158 }, enable: { blade: 'blade', parry: 'blade', dodge: 'dodge', force: 'force' },
    desc: '天池十二煞中最擅用毒的女子，身形纖細，袖間藏著一對浸毒的雙刺。她笑起來像鄰家姑娘，出手時卻只求一擊封喉。',
    abilities: [
      { name: '蛛絲毒刺', kind: 'damage', mult: 2.45, chance: 0.16, msg: '$N手腕一翻，$w無聲無息地刺向$n的$l，刺尖幽綠一閃！' },
      { name: '天羅蛛網', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N袖中飛出一蓬銀絲般的細網，$n一時被纏得手腳遲滯！' },
    ],
    drops: [{ item: 'tianchi-shadow-blades', chance: 1 }, { item: 'tianchi-token', chance: 0.3 }, { item: 'common/jindan-pill', chance: 0.04 }],
    lines: ['別碰我的袖口，裡面的東西會咬人。', '*指尖轉著一枚幽綠細針，笑得甜甜的。', '天池十二煞不只會硬打，也會下毒、設局、收尾。'],
    ask: [
      ['毒蛛|天池|十二煞', '天池十二煞各有分工；我負責在敵人最放鬆的時候，遞上一點「見血封喉」的小禮物。'],
      ['毒|蛛網|暗器', '我這對雙刺浸過天山蛛毒，不算猛烈，卻能讓人在三個呼吸之間手腳發麻。'],
      ['蝙蝠|雪狼|殺手', '蝙蝠負責潛入，雪狼負責正面撕開；我呢，負責在他們得手後讓對方閉嘴。'],
    ],
  },
  {
    key: 'shiwuzun', name: '釋武尊', title: '無雙城護法高僧・如來神掌', level: 215, room: 'wushuang-tower', gender: 'male', flags: ['boss', 'spar'], weapon: 'rulai-staff',
    ids: ['shiwuzun', 'shi wuzun', '釋武尊', '無雙城護法', '如來神掌'], skills: { unarmed: 215, staff: 210, force: 215, parry: 205, dodge: 200 }, enable: { unarmed: 'unarmed', staff: 'staff', parry: 'unarmed', dodge: 'dodge', force: 'force' },
    desc: '無雙城如來塔的護法高僧，身形高大、面容慈悲，一雙手掌卻能打出剛猛無匹的如來神掌。他奉命守護塔中萬劍歸宗石刻，平日閉目誦經，出手時佛光與掌風齊至。',
    abilities: [
      { name: '如來神掌', kind: 'damage', mult: 2.95, chance: 0.17, msg: '$N雙掌合十再開，掌心佛光乍現，一式如來神掌直推$n的$l，掌風如須彌壓頂！' },
      { name: '佛光普照', kind: 'aoe', mult: 1.85, chance: 0.11, msg: '$N低誦佛號，周身金光一盞，$w往地上一頓，祥和佛光卻震得四周氣流翻湧！' },
    ],
    drops: [{ item: 'rulai-bead', chance: 1 }, { item: 'rulai-staff', chance: 1 }, { item: 'common/neili-pill', chance: 0.4 }],
    lines: ['佛門護法，不與人爭強，但塔中石刻不容有失。', '*合十低眉，口中誦經，掌心卻隱有金光流轉。', '萬劍歸宗不在招式繁複，在於一顆不亂的心。'],
    ask: [
      ['釋武尊|無雙城|護法', '老衲釋武尊，無雙城如來塔護法。塔中所藏乃萬劍歸宗石刻，城主命老衲守護，不容外人擅動。'],
      ['如來神掌|武功|佛門', '如來神掌有八式，重氣勢、重慈悲，也重一往無前的決心；若心中先怯，掌力便只剩三分。'],
      ['無二|萬劍歸宗|如來塔', '無二施主守在外塔，老衲守內塔；他守劍意，老衲守心念，二者缺一不可。'],
    ],
  },
  {
    key: 'xiehuang', name: '第一邪皇', title: '邪皇・魔刀創始人', level: 345, room: 'shengsi-gate', gender: 'male', flags: ['boss', 'spar'], weapon: 'modao-blade',
    ids: ['xiehuang', 'first evil emperor', '第一邪皇', '邪皇', '魔刀'], skills: { blade: 345, parry: 340, force: 350, dodge: 320 }, enable: { blade: 'blade', parry: 'blade', dodge: 'dodge', force: 'force' },
    desc: '生死門之主，魔刀創始人第一邪皇。他面容枯瘦、眼神狂烈，周身纏著若有若無的黑氣；一柄邪皇魔刀吸盡畢生殺意，刀未出鞘，生死門內已如寒冬。',
    abilities: [
      { name: '魔刀問天', kind: 'damage', mult: 3.25, chance: 0.18, charge: true, warn: '$N乾枯的手指緩緩握住$w，生死門內忽然狂風大作，連光線都被刀身吞了進去……', msg: '{HIR}$N狂嘯一聲，邪皇魔刀化作一道漆黑刀虹，一式「魔刀問天」劈向$n的$l，刀勢似要將天地劈成兩半！{NOR}' },
      { name: '萬念俱灰', kind: 'aoe', mult: 2.0, chance: 0.11, msg: '{HIR}$N魔刀一轉，週身黑氣如潮水般湧出，一式「萬念俱灰」掃向四周！{NOR}' },
    ],
    drops: [{ item: 'modao-blade', chance: 1 }, { item: 'modao-token', chance: 1 }, { item: 'common/jindan-pill', chance: 0.1 }],
    lines: ['魔刀不是兵器，是人心底最深的殺念。', '*枯指在刀鞘上輕輕一叩，聲若鬼哭。', '豬皇說我這條路走得太絕；可若不走絕路，又怎麼創得出魔刀？'],
    ask: [
      ['第一邪皇|邪皇|魔刀', '老夫第一邪皇，生死門之主。中原刀客號稱刀法正宗，卻無人敢直面心中殺意；魔刀，便是把這份殺意練到極處。'],
      ['生死門|刀皇|豬皇', '生死門中有三道刀關：創刀、斷情、魔刀。豬皇守創刀，刀皇守斷情，老夫守最後的魔刀。'],
      ['刀皇|第二夢|斷情', '刀皇那孩子死腦筋，把七情六慾都斬盡了，卻斬不斷對女兒的牽掛；這便是他的刀仍勝不了老夫的原因。'],
    ],
  },
  {
    key: 'zhuhuang', name: '豬皇', title: '創刀・豬皇', level: 280, room: 'shengsi-gate', gender: 'male', flags: ['spar'], weapon: 'zhuhuang-cleaver',
    ids: ['zhuhuang', 'pig emperor', '豬皇', '創刀'], skills: { blade: 280, parry: 275, force: 282, dodge: 265 }, enable: { blade: 'blade', parry: 'blade', dodge: 'dodge', force: 'force' },
    desc: '第一邪皇的師弟，生死門中守創刀一關的豬皇。他身材圓胖、笑口常開，腰間掛一柄闊厚鈍圓的創刀，看似廚刀，卻是從絕境中開出生路的刀法。',
    abilities: [
      { name: '創刀開路', kind: 'damage', mult: 2.85, chance: 0.16, msg: '$N笑嘻嘻地舉起$w，看似隨手一劈，刀勢卻自絕境中硬生生開出一條生路，直取$n的$l！' },
      { name: '生機一線', kind: 'busy', rounds: 1, chance: 0.11, msg: '$N$w一橫，說是要「留一線生機」，卻把$n的招式全數封死，$n一時進退不得！' },
    ],
    drops: [{ item: 'zhuhuang-cleaver', chance: 1 }, { item: 'common/neili-pill', chance: 0.45 }, { item: 'common/jindan-pill', chance: 0.06 }],
    lines: ['創刀不是殺人的刀，是給自己留一條活路的刀。', '*拍了拍圓滾滾的肚皮，笑呵呵地舉起創刀。', '師兄的魔刀太絕，刀皇的斷情太苦；還是我的創刀最有人味。'],
    ask: [
      ['豬皇|創刀|生死門', '老子豬皇，第一邪皇的師弟。師兄創魔刀，我創創刀；魔刀是殺盡一切，創刀是在沒有路的地方砍出一條路。'],
      ['第一邪皇|師兄|魔刀', '師兄天縱奇才，可惜把心也練成了刀；我勸過他很多回，他總說我不懂。也許吧，我只懂吃和活著。'],
      ['刀皇|第二夢|生死門', '刀皇那傢伙整天板著臉，練什麼斷情七絕，結果最放不下的還是第二夢那丫頭。哈哈，這就叫口是心非。'],
    ],
  },
  {
    key: 'daohuang', name: '刀皇', title: '斷情七絕・刀皇', level: 295, room: 'shengsi-gate', gender: 'male', flags: ['boss', 'spar'], weapon: 'daohuang-saber',
    ids: ['daohuang', 'blade emperor', '刀皇', '斷情七絕'], skills: { blade: 295, parry: 290, force: 298, dodge: 280 }, enable: { blade: 'blade', parry: 'blade', dodge: 'dodge', force: 'force' },
    desc: '生死門中守斷情一關的刀皇，第二夢之父。他面容冷峻、衣袍一塵不染，腰間斷情刀從不出鞘則已，出鞘便七情俱斷；他對女兒的掛念，卻是他唯一斬不斷的牽絆。',
    abilities: [
      { name: '斷情七絕', kind: 'damage', mult: 3.0, chance: 0.17, charge: true, warn: '$N眼神驟冷，$w在鞘中嗡嗡作響，生死門內七道寒光隱隱浮現……', msg: '{HIR}$N一刀劈出，$w化作七道寒光，一式「斷情七絕」斬向$n的$l，七情俱斷、不留餘地！{NOR}' },
      { name: '絕情刀幕', kind: 'aoe', mult: 1.9, chance: 0.11, msg: '{HIR}$N$w一旋，刀光如雪幕般鋪開，一式「絕情刀幕」逼得四周眾人連退數步！{NOR}' },
    ],
    drops: [{ item: 'daohuang-saber', chance: 1 }, { item: 'common/neili-pill', chance: 0.45 }, { item: 'common/jindan-pill', chance: 0.06 }],
    lines: ['刀若無情，方能無破綻。', '*握著刀柄的手指微微發白，目光望向遠方。', '第二夢……她若肯放下那個聶風，我這斷情刀便再無牽掛。'],
    ask: [
      ['刀皇|斷情七絕|生死門', '老夫刀皇，生死門中守斷情一關。斷情七絕要斬的，不是敵人，是自己心中的七情六慾；可惜老夫練了半生，仍斬不斷對女兒的牽掛。'],
      ['第二夢|女兒|斷情', '第二夢是老夫唯一的女兒。她母親早逝，老夫只顧練刀，虧欠她太多；她若真心喜歡聶風，老夫……唉，只要那小子待她好。'],
      ['第一邪皇|豬皇|生死門', '師兄的魔刀走的是極端，豬皇的創刀走的是生機；老夫的斷情居於二者之間，卻也最是磨人。'],
    ],
  },
  {
    key: 'wuer', name: '無二', title: '萬劍歸宗守護者', level: 210, room: 'wushuang-tower', gender: 'male', flags: ['spar'], weapon: 'wuer-sword',
    ids: ['wuer', 'wu er', '無二', '萬劍歸宗'], skills: { sword: 210, parry: 215, dodge: 210, force: 205 }, enable: { sword: 'sword', parry: 'sword', dodge: 'dodge', force: 'force' },
    desc: '無雙城如來塔外的白衣劍客，奉劍聖之命守護萬劍歸宗石刻。他話不多，劍法卻精純無比；一柄樸素的無二劍，據說已將塔中石刻的劍意看了千百遍。',
    abilities: [
      { name: '萬劍歸宗', kind: 'damage', mult: 2.8, chance: 0.16, msg: '$N$w一引，週身劍氣如百川歸海般匯於一劍，一式「萬劍歸宗」直刺$n的$l！' },
      { name: '無二劍意', kind: 'busy', rounds: 2, chance: 0.1, msg: '$N劍尖輕顫，一道樸素劍意無聲無息地逼向$n，$n心神一震，竟忘了出招！' },
    ],
    drops: [{ item: 'wuer-sword', chance: 1 }, { item: 'common/neili-pill', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.05 }],
    lines: ['劍到無二，便只剩一。', '*以指拂過劍脊，低頭不語。', '塔中石刻是劍聖前輩所留，我只不過替它守門罷了。'],
    ask: [
      ['無二|萬劍歸宗|如來塔', '我叫無二，奉劍聖之命守如來塔。萬劍歸宗不是一套劍招，而是將天下劍法收歸一處、再化為自己一劍的意境。'],
      ['劍聖|獨孤一方|無雙城', '劍聖前輩的劍意高深莫測；我守在塔外，每日看石刻一遍，便覺得自己還差得遠。'],
      ['釋武尊|如來塔|無雙城', '釋武尊大師守內塔，我守外塔；大師以佛門慈悲護石，我以手中之劍擋住不該進塔的人。'],
    ],
  },
  {
    key: 'huaimie', name: '懷滅', title: '鐵心島・懷滅', level: 235, room: 'wushuang-tower', gender: 'male', flags: ['boss', 'spar'], weapon: 'huaimie-iron-palm',
    ids: ['huaimie', 'huai mie', '懷滅', '鐵心島'], skills: { unarmed: 235, force: 238, parry: 230, dodge: 220 }, enable: { unarmed: 'unarmed', parry: 'unarmed', dodge: 'dodge', force: 'force' },
    desc: '鐵心島懷空之兄，性情剛烈、重情重義。他自鐵心島遠赴無雙城，欲尋失散的兄弟；一雙玄鐵掌套打遍島上，掌法剛猛處如火，沉穩處如山。',
    abilities: [
      { name: '鐵心烈焰掌', kind: 'damage', mult: 2.85, chance: 0.16, msg: '$N$w一錯，雙掌如火般拍向$n的$l，掌風灼熱，正是鐵心島的烈焰掌力！' },
      { name: '鐵心崩山', kind: 'aoe', mult: 1.8, chance: 0.1, msg: '$N雙掌往地上一按，$w震得地面開裂，一股雄渾勁力湧向四周！' },
    ],
    drops: [{ item: 'huaimie-iron-palm', chance: 1 }, { item: 'common/neili-pill', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.05 }],
    lines: ['懷空是我弟弟，我找了很久。', '*握緊鐵掌套，目光沉沉地望向遠方。', '鐵心島的掌法不花巧，一拳一掌都要能護住身後的人。'],
    ask: [
      ['懷滅|鐵心島|懷空', '我是懷滅，懷空的哥哥。我們兄弟自幼失散，我聽說他在中原出現，才一路找到無雙城來。'],
      ['懷空|弟弟|兄弟', '懷空那小子，小時候總跟在我身後；如今他長大了，我倒想看看他這些年學了什麼本事。'],
      ['掌法|鐵心島|武功', '鐵心島的掌法講究「心堅如鐵」，掌套只是外物，真正要在於一口不肯退的真氣。'],
    ],
  },
  {
    key: 'jianmo', name: '劍魔', title: '拜劍山莊・劍魔', level: 250, room: 'baijian-hall', gender: 'male', flags: ['boss', 'spar'], weapon: 'jianmo-sword',
    ids: ['jianmo', 'sword demon', '劍魔', '拜劍山莊劍魔'], skills: { sword: 250, parry: 248, dodge: 240, force: 245 }, enable: { sword: 'sword', parry: 'sword', dodge: 'dodge', force: 'force' },
    desc: '拜劍山莊中劍意最偏激的一位，人稱「劍魔」。他面容瘦削、眼神如刃，一柄劍魔凶劍出鞘必見血；為求「絕世出世」的一劍，他不惜以自身心血養劍。',
    abilities: [
      { name: '魔劍噬心', kind: 'damage', mult: 2.95, chance: 0.17, msg: '$N$w一抖，劍身暗紅血光一閃，一式「魔劍噬心」直取$n的$l，劍意狂烈得令人窒息！' },
      { name: '劍魔亂舞', kind: 'aoe', mult: 1.9, chance: 0.11, msg: '$N身形暴轉，$w化作滿天暗紅劍影，如癲如狂地罩向四周！' },
    ],
    drops: [{ item: 'jianmo-sword', chance: 1 }, { item: 'common/neili-pill', chance: 0.45 }, { item: 'common/jindan-pill', chance: 0.06 }],
    lines: ['劍若不能見血，練來何用？', '*以指撫過劍鋒，眼底掠過一抹狂熱。', '傲天莊主想以神兵開光鑄出絕世之劍；我只想用這柄劍，問一問天下的劍客。'],
    ask: [
      ['劍魔|拜劍山莊|劍', '我這柄凶劍，是莊主以寒鐵親手開光；可惜他總說劍意未足，我便以血養劍，等它真正「絕世出世」。'],
      ['傲天|莊主|神兵', '傲天莊主待我不薄，供我吃住、為我鑄劍；我只替他守住問劍正廳，敢來挑釁的，先問問我的劍。'],
      ['文醜醜|師妹|拜劍山莊', '文醜醜那丫頭機靈得很，莊主也寵她；她替我送過幾回升血藥，倒不像我這般只會使劍。'],
    ],
  },
  {
    key: 'yanying', name: '顏盈', title: '聶風生母・顏盈', level: 100, room: 'nie-house', gender: 'female', flags: ['spar'], weapon: 'yanying-dagger',
    ids: ['yanying', 'yan ying', '顏盈', '聶風母親'], skills: { sword: 100, dodge: 108, parry: 100, force: 102, 'cloud-step': 110 }, enable: { sword: 'sword', parry: 'sword', dodge: 'cloud-step', force: 'force' },
    desc: '聶風生母，昔年北飲狂刀聶人王之妻。她容顏清麗、眉宇間帶著風霜，袖中藏一柄短匕；在北飲刀廬的歲月裡，她既盼兒子平安，又怕他走上父輩的刀路。',
    abilities: [
      { name: '雪蓮匕', kind: 'damage', mult: 2.35, chance: 0.15, msg: '$N袖中$w一閃，身法輕盈如雪蓮隨風，直取$n的$l！' },
      { name: '冰心訣', kind: 'busy', rounds: 1, chance: 0.1, msg: '$N默運冰心訣，週身寒氣微凝，$n只覺心頭一靜，出手竟慢了一拍！' },
    ],
    drops: [{ item: 'yanying-dagger', chance: 1 }, { item: 'common/neili-pill', chance: 0.35 }, { item: 'common/jindan-pill', chance: 0.04 }],
    lines: ['風兒，娘只盼你一生平安。', '*握著那柄短匕，望向北飲刀廬外的雪路。', '人王……你當年若不執意爭那刀中之王，我們一家何至如此。'],
    ask: [
      ['顏盈|聶風|母親', '我是顏盈，聶風的母親。風兒自幼懂事，我卻沒能給他一個安穩的家；你若見到他，代我告訴他，娘一切安好。'],
      ['聶人王|北飲狂刀|丈夫', '人王是我的丈夫，一生只愛刀。他與斷帥並稱北飲狂刀、南麟劍首，兩人惺惺相惜，卻也因刀劍之名各走極端。'],
      ['絕無神|無神絕宮|東瀛', '絕無神……他與人王、斷帥的恩怨牽連太深。風兒若遇上無神絕宮的人，千萬要小心。'],
    ],
  },
  {
    key: 'nierengwang', name: '聶人王', title: '北飲狂刀・雪飲刀原主', level: 265, room: 'nie-house', gender: 'male', flags: ['boss', 'spar'], weapon: 'xueyin-blade',
    ids: ['nierengwang', 'nie renwang', '聶人王', '北飲狂刀', '雪飲刀'], skills: { blade: 265, parry: 260, force: 270, dodge: 255 }, enable: { blade: 'blade', parry: 'blade', dodge: 'dodge', force: 'force' },
    desc: '聶風之父，人稱「北飲狂刀」，雪飲刀原主。他身形偉岸、豪氣干雲，一柄雪飲刀曾與斷帥的火麟劍爭鋒天下；而今在刀廬之中，他仍每日飲酒磨刀，等一個了斷。',
    abilities: [
      { name: '北飲狂刀', kind: 'damage', mult: 3.05, chance: 0.17, charge: true, warn: '$N仰頭飲盡壺中烈酒，$w發出龍吟般的刀鳴，刀廬門外忽然飛雪漫天……', msg: '{HIY}$N狂笑一聲，$w裹著漫天風雪一斬而下，一式「北飲狂刀」直劈$n的$l！{NOR}' },
      { name: '雪飲寒鋒', kind: 'aoe', mult: 1.9, chance: 0.1, msg: '{HIC}$N$w橫掃，刀鋒寒氣爆散，如北國風雪般捲向四周！{NOR}' },
    ],
    drops: [{ item: 'xueyin-blade', chance: 1 }, { item: 'common/neili-pill', chance: 0.45 }, { item: 'common/jindan-pill', chance: 0.06 }],
    lines: ['好酒！好刀！若能與斷帥再戰一場，死也值得。', '*以指彈了彈刀身，雪飲刀嗡然作響。', '顏盈，這些年苦了妳；風兒若要走刀路，我會親自教他。'],
    ask: [
      ['聶人王|北飲狂刀|雪飲刀', '我聶人王，人稱北飲狂刀。這柄雪飲刀隨我半生，刀名來源不是因為它冷，而是因為它飲過太多高手的血。'],
      ['斷帥|南麟劍首|火麟劍', '斷帥的南麟劍首，與我的北飲狂刀齊名。我們曾是對手，也曾是朋友；後來各為其主，這一戰拖了太多年。'],
      ['顏盈|聶風|家人', '顏盈是我妻子，聶風是我兒子。我這一生對得起手中的刀，卻算不上對得起他們母子。'],
    ],
  },
  {
    key: 'duanshuai', name: '斷帥', title: '南麟劍首・火麟劍原主', level: 255, room: 'nie-house', gender: 'male', flags: ['boss', 'spar'], weapon: 'huolin-sword',
    ids: ['duanshuai', 'duan shuai', '斷帥', '南麟劍首', '火麟劍'], skills: { sword: 255, parry: 250, force: 260, dodge: 245 }, enable: { sword: 'sword', parry: 'sword', dodge: 'dodge', force: 'force' },
    desc: '斷浪之父，人稱「南麟劍首」，火麟劍原主。他面容威嚴、雙鬢微霜，手中火麟劍赤紅如燒；與聶人王齊名的他，一生為劍名所累，也為兒子斷浪操碎了心。',
    abilities: [
      { name: '火麟劍', kind: 'damage', mult: 2.95, chance: 0.17, msg: '$N$w斜指，劍身赤紅靈光一閃，一式「火麟劍」如麒麟吐火般刺向$n的$l！' },
      { name: '南麟劍幕', kind: 'aoe', mult: 1.85, chance: 0.1, msg: '$N$w一圈，赤紅劍氣如麟火鋪開，逼得四周眾人連退！' },
    ],
    drops: [{ item: 'huolin-sword', chance: 1 }, { item: 'common/neili-pill', chance: 0.45 }, { item: 'common/jindan-pill', chance: 0.06 }],
    lines: ['劍名火麟，卻燒不透人心。', '*以袖拭過劍鋒，赤光映在眉間。', '斷浪那孩子太急於成名，像我年輕時；但願他別走上我的老路。'],
    ask: [
      ['斷帥|南麟劍首|火麟劍', '我斷帥，人稱南麟劍首。這柄火麟劍與聶人王的雪飲刀齊名；劍是死的，名卻能困人一生。'],
      ['斷浪|兒子|斷家', '斷浪是我兒子，性子急躁、好勝心強。我總想讓他明白，劍道不是爭一時長短，可他聽不進去。'],
      ['聶人王|北飲狂刀|雪飲刀', '聶人王是我一生的對手，也是唯一懂我劍的人。若他肯再飲一壺酒、再比一場，我斷帥奉陪到底。'],
    ],
  },
  {
    key: 'shenjiang', name: '神將', title: '天門護法・神將', level: 240, room: 'tianmen-outer', gender: 'male', flags: ['boss', 'spar'], weapon: 'shenjiang-halberd',
    ids: ['shenjiang', 'heaven general', '神將', '天門神將'], skills: { staff: 240, force: 245, parry: 235, dodge: 225 }, enable: { staff: 'staff', parry: 'staff', dodge: 'dodge', force: 'force' },
    desc: '天門外關的護法神將，身披玄鐵重甲、手持神將戰戟，面如鐵鑄。他奉命鎮守天門咽喉，對帝釋天忠心耿耿；一戟之下，風雷俱起，萬夫莫開。',
    abilities: [
      { name: '神將破軍', kind: 'damage', mult: 2.95, chance: 0.16, msg: '$N$w猛然刺出，戟風呼嘯如雷，一式「神將破軍」直取$n的$l！' },
      { name: '天門戟陣', kind: 'aoe', mult: 1.85, chance: 0.1, msg: '$N$w橫掃一圈，戟影重重，如天門戟陣般罩向四周！' },
    ],
    drops: [{ item: 'shenjiang-halberd', chance: 1 }, { item: 'common/neili-pill', chance: 0.45 }, { item: 'common/jindan-pill', chance: 0.06 }],
    lines: ['天門外關，閒人止步。', '*戰戟往地上一頓，地面微微一震。', '帝釋天大人神功蓋世，我等能為天門護法，是畢生榮耀。'],
    ask: [
      ['神將|天門|護法', '我是天門外關守將。帝釋天大人命我鎮守此處，凡未得詔令者，一概不得入內。'],
      ['冰皇|天門|護法', '冰皇鎮守內關寒殿，我守外關；他性子冷，我性子直，倒是配合得還算默契。'],
      ['帝釋天|天門之主|聖心訣', '帝釋天大人已練成聖心訣，天門上下無人能及；我只需守好這道門，其餘不必多想。'],
    ],
  },
  {
    key: 'binghuang', name: '冰皇', title: '天門護法・冰皇', level: 235, room: 'tianmen-outer', gender: 'male', flags: ['boss', 'spar'], weapon: 'binghuang-ice-blade',
    ids: ['binghuang', 'ice emperor', '冰皇', '天門冰皇'], skills: { sword: 235, force: 240, parry: 230, dodge: 225 }, enable: { sword: 'sword', parry: 'sword', dodge: 'dodge', force: 'force' },
    desc: '天門護法冰皇，一身雪白長袍，頭戴寒冰冠，面容蒼白如冰。他內力陰寒，所使冰皇寒刃揮動時空中冰晶紛飛；雖在帝釋天麾下，卻總帶著幾分超然物外的冷淡。',
    abilities: [
      { name: '冰皇寒刃', kind: 'damage', mult: 2.85, chance: 0.16, msg: '$N$w一揮，一股刺骨寒氣隨劍氣直逼$n的$l，劍鋒過處冰晶紛落！' },
      { name: '冰封千里', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N寒冰冠白霧大盛，$w往地上一指，$n只覺雙腳似被寒冰凍住，動作頓時遲緩！' },
    ],
    drops: [{ item: 'binghuang-crown', chance: 1 }, { item: 'binghuang-ice-blade', chance: 1 }, { item: 'common/neili-pill', chance: 0.4 }],
    lines: ['冷嗎？習慣了，就不冷了。', '*呼出的氣息在唇邊結成一縷白霧。', '帝釋天大人想要的，是能凍住整個江湖的力量；我只是一柄比較冷的刀。'],
    ask: [
      ['冰皇|天門|護法', '我是冰皇，天門護法。帝釋天大人賜我寒冰冠與這柄寒刃，我便替他守住天門外關的寒氣。'],
      ['神將|天門|護法', '神將守外關，我守寒殿；他那一身蠻力，倒是挺適合擋在最前面。'],
      ['帝釋天|聖心訣|天門', '帝釋天的聖心訣已入化境，不過我對那些爭霸之事並無興趣；守好這片寒地，已是我的道。'],
    ],
  },
  {
    key: 'huangying', name: '皇影', title: '驚寂刀法・七武屠龍刀客', level: 285, room: 'jingji-cliff', gender: 'male', flags: ['boss', 'spar'], weapon: 'jingji-saber',
    ids: ['huangying', 'huang ying', '皇影', '驚寂刀', '七武屠龍'], skills: { blade: 285, parry: 280, force: 288, dodge: 270 }, enable: { blade: 'blade', parry: 'blade', dodge: 'dodge', force: 'force' },
    desc: '七武屠龍的核心刀客皇影，孤身立於驚寂崖上，手中驚寂刀漆黑如夜。他少言寡語，刀法卻快到極處；刀名「驚寂」，出刀時萬籟俱寂，只餘一道驚電。',
    abilities: [
      { name: '驚寂一刀', kind: 'damage', mult: 3.15, chance: 0.18, charge: true, warn: '$N緩緩拔刀，驚寂崖上風聲忽然全止，連鳥鳴都消失了……', msg: '{HIR}$N一刀劈出，$w劃破寂靜，一道驚電般的刀光直取$n的$l，正是一式「驚寂一刀」！{NOR}' },
      { name: '七武刀意', kind: 'aoe', mult: 1.95, chance: 0.11, msg: '{HIR}$N$w一轉，七道刀意自崖上散開，如七武齊至般罩向四周！{NOR}' },
    ],
    drops: [{ item: 'jingji-saber', chance: 1 }, { item: 'common/neili-pill', chance: 0.5 }, { item: 'common/jindan-pill', chance: 0.08 }],
    lines: ['刀快，不是為了殺人；是為了在該停的時候，停得下來。', '*望向驚寂崖下的雲海，久久不語。', '七武屠龍，屠的不是龍，是人心裡的貪念；可惜多數人只看見那條龍。'],
    ask: [
      ['皇影|驚寂刀|驚寂崖', '皇影，一介刀客。我的刀叫驚寂，出刀時萬籟俱寂，只餘一道驚電；能死在驚寂刀下的人，不算冤枉。'],
      ['七武屠龍|屠龍|天門', '七武屠龍是為了阻止帝釋天的野心；我與其他六位刀客各有所求，但至少這一戰，我們站在同一邊。'],
      ['帝釋天|天門|聖心訣', '帝釋天的聖心訣確實可怕，但他忘了：刀客的刀，不是靠權勢養出來的。'],
    ],
  },
];

const ROOMS = {
  'tianchi-camp': {
    name: '天池殺手營', desc: '長白山天池旁一處隱秘營寨，帳篷依山而建，四周插著繪有蝙蝠與狼頭的黑色旗幟。營中火把終日不熄，殺手們在暗影裡磨刀、擦爪，等著雄幫主的一紙密令。東邊山道通向天下會・風雲堂。',
    exits: { east: 'tianxia-hall' }, flags: ['nomh', 'outdoor'], spawns: ['bianfu', 'xuelang', 'duzhu'],
    details: { '天池|湖水|營寨': '營寨後方便是天池，湖水冷得發黑；殺手們說，任務失敗的人會被丟進湖裡，連屍骨都找不到。', '旗幟|蝙蝠|雪狼': '黑旗上繡著蝙蝠與雪狼，邊角用金線繡了十二道細紋；十二道紋，代表天池十二煞。' },
  },
  'shengsi-gate': {
    name: '生死門', desc: '凌雲窟深處一座孤絕的石門，門上刻著「生死」二字，字跡蒼勁如刀。門後是一條長長的青石甬道，兩壁插滿斷刀殘劍，風從石隙吹過，發出如泣如訴的刀鳴。西邊通往血菩提岩洞。',
    exits: { west: 'blood-bodhi' }, flags: ['nomh', 'outdoor'], spawns: ['xiehuang', 'zhuhuang', 'daohuang'],
    details: { '石門|生死|刀痕': '石門上的「生死」二字深入石中寸餘，像是有人以刀尖一筆一畫刻出來的；字縫裡凝著暗紅色的舊痕。', '甬道|斷刀|殘劍': '甬道兩壁插著數不清的斷刀殘劍，有些刀柄上還繫著褪色的布條；每一柄，都曾屬於一位挑戰生死門的刀客。' },
  },
  'wushuang-tower': {
    name: '無雙城・如來塔', desc: '無雙城深處一座古樸高塔，塔身以青磚砌成，飛簷下懸著銅鈴。塔門兩側刻著佛經與劍痕，一半慈悲、一半鋒銳；塔中隱隱傳出誦經聲與劍氣破空之聲。南邊回無雙城・劍聖殿。',
    exits: { south: 'wushuang-hall' }, flags: ['nomh'], spawns: ['shiwuzun', 'wuer', 'huaimie'],
    details: { '如來塔|佛經|劍痕': '塔門左側刻著《金剛經》，右側卻是一道道深淺不一的劍痕；經文與劍痕並列，竟說不出的和諧。', '銅鈴|塔頂': '塔頂銅鈴在山風中輕輕作響，鈴聲不疾不徐，像在替塔中守護者數著每一次呼吸。' },
  },
  'tianmen-outer': {
    name: '天門外關', desc: '天門外圍的一道險關，兩側懸崖如削，關前豎著一柄巨大的玄鐵戟，戟桿上結著薄霜。關後便是天門・天極殿；寒風自冰封神殿方向吹來，夾著細碎的冰雪。東邊通往天門・天極殿。',
    exits: { east: 'tianmen' }, flags: ['nomh', 'outdoor'], spawns: ['shenjiang', 'binghuang'],
    details: { '玄鐵戟|關門|寒霜': '關前玄鐵戟高逾兩人，戟刃上結著一層薄霜；神將說，那是冰皇的寒氣留下的。', '懸崖|冰雪|外關': '兩側懸崖深不見底，寒風自谷底盤旋而上；尋常高手若想從崖壁潛入，只會落入冰皇布下的寒氣之中。' },
  },
  'jingji-cliff': {
    name: '驚寂崖', desc: '天下會後山一座孤峭的懸崖，崖上寸草不生，只有風與石。崖邊一塊青石被刀氣削得光滑如鏡，皇影時常負手立於石上，望向遠方雲海。南邊回天下會・議事三堂。',
    exits: { south: 'three-halls' }, flags: ['nomh', 'outdoor'], spawns: ['huangying'],
    details: { '驚寂|青石|刀痕': '崖邊青石光滑如鏡，石面卻有一道細如髮絲的刀痕，深入石中不知幾許；據說那是皇影試刀時留下的。', '雲海|懸崖': '崖下雲海翻湧，看久了會讓人心神動搖；皇影卻說，刀客的心要靜，才能聽見雲海底下最細微的風聲。' },
  },
  'nie-house': {
    name: '北飲刀廬', desc: '雪嶺荒祠旁一間孤零零的木屋，屋簷下掛著「北飲」兩個斑駁的大字，門前石桌上擺著兩只酒碗。屋內刀架空空，只剩一張磨得發亮的刀砧；雪地上腳印深深，一直延伸到雪嶺盡頭。東邊回雪嶺荒祠。',
    exits: { east: 'train-78' }, flags: ['nomh', 'outdoor'], spawns: ['nierengwang', 'yanying', 'duanshuai'],
    details: { '北飲|酒碗|刀廬': '門前石桌上的兩只酒碗，一只刻著「聶」，一只刻著「斷」；碗底都磨得發亮，想來曾有兩個人對飲過無數回。', '刀架|磨刀石|雪地': '屋內刀架空空如也，旁邊卻有一方磨刀石，石面凹下去一道淺淺的刀形；雪地上的腳印一深一淺，像是有人日日在此等候。' },
  },
};

const OLD_ADJUST = {
  'wen-chouchou': { level: 85, weapon: 'common/steel-sword', ask: [
    ['文醜醜|拜劍山莊|密函', '我是文醜醜，拜劍山莊的弟子。莊主傲天待我很好，可山莊裡的事我也不敢多嘴；你若想打聽什麼，先說來聽聽。'],
    ['劍魔|師兄|劍', '劍魔師兄整日只顧練劍，劍意越來越偏；莊主說，他再這樣下去，總有一天會被自己的劍反噬。'],
    ['神兵|開光|絕世出世', '拜劍山莊百年來都在等一柄「絕世出世」的神兵。莊主和夫人把全部心血都放在開光鑄劍上，連做夢都想著那一天的劍鳴。'],
  ] },
  'ni-pusa': { level: 95, weapon: 'common/wooden-sword', ask: [
    ['泥菩薩|批言|神算', '我這雙眼睛看不見，卻看得見人心；你想問前程，我得先瞧瞧你的心。'],
    ['火麒麟|血菩提|凌雲窟', '凌雲窟深處有一條火麒麟，牠守著血菩提；那東西能救人，也能害人，全看使用的人心術如何。'],
  ] },
  'ao-tian': { level: 180, weapon: 'common/steel-sword', ask: [
    ['劍魔|拜劍山莊|凶劍', '劍魔是我山莊最鋒利的一柄劍，可惜劍意太偏；總有一天，他會明白「絕世出世」不是只靠殺氣。'],
    ['傲夫人|鑄劍|夫妻', '夫人鑄劍的手藝遠勝於我；拜劍山莊能有今日，一半靠她的爐火，一半靠我這張老臉。'],
  ] },
  'ao-furen': { level: 160, weapon: 'common/steel-sword', ask: [
    ['傲夫人|劍塚|鑄劍', '劍塚裡埋的都是拜劍山莊歷代鑄劍師未成的劍；每一柄都差一口氣，差的那口氣，就是鑄劍人的命。'],
    ['文醜醜|徒弟|山莊', '醜醜這丫頭聰明，學鑄劍也快；只是山莊這幾年人心浮動，我總怕她學了手藝，卻守不住心。'],
  ] },
  'wu-wudi': { level: 365, weapon: 'common/steel-sword', ask: [
    ['十強武道|石壁|十強', '十強武道石壁上刻著歷代十強高手留下的武道感悟；你能看懂多少，就能拿走多少。'],
  ] },
  'huo-qilin': { level: 290, flagsKeep: ['animal', 'boss', 'aggressive'] },
};

function addAsk(npc, list) {
  if (!npc) return;
  npc.ask ||= {};
  for (const [topic, ans] of list || []) if (!(topic in npc.ask)) npc.ask[topic] = ans;
}

function makeNpc(spec) {
  const ids = [...new Set([spec.key, ...(spec.ids || []), spec.name])];
  const ask = {};
  for (const [topic, ans] of spec.ask || []) ask[topic] = ans;
  return {
    name: spec.name, title: spec.title, ids, desc: spec.desc, gender: spec.gender, level: spec.level,
    skills: spec.skills, enable: spec.enable, weapon: spec.weapon,
    abilities: spec.abilities, drops: spec.drops, flags: spec.flags,
    chat: { chance: 0.04, lines: spec.lines || ['……'] }, ask,
  };
}

export function applyFengyunRoster2(zone) {
  if (!zone || typeof zone !== 'object') return zone;
  if (zone.id && zone.id !== 'w-fengyun') return zone;
  zone.items ||= {};
  for (const [k, it] of Object.entries(ROSTER2_ITEMS)) if (!zone.items[k]) zone.items[k] = it;
  zone.npcs ||= {};
  for (const spec of NEW_NPCS) if (!zone.npcs[spec.key]) zone.npcs[spec.key] = makeNpc(spec);

  // 既有角色等級與資料校正（本模組在 w-fengyun 載入末段執行；level-rebalance 無這些 id 的覆寫）。
  const adjust = {
    'wen-chouchou': 85, 'ni-pusa': 95, 'ao-tian': 180, 'ao-furen': 160, 'huo-qilin': 290, 'wu-wudi': 365,
  };
  for (const [k, lv] of Object.entries(adjust)) {
    const npc = zone.npcs[k];
    if (!npc) continue;
    npc.level = lv;
    if (k === 'huo-qilin') {
      npc.flags ||= [];
      for (const f of ['animal', 'boss', 'aggressive']) if (!npc.flags.includes(f)) npc.flags.push(f);
    }
    const adv = OLD_ADJUST[k];
    if (adv) {
      if (adv.weapon && !npc.weapon) npc.weapon = adv.weapon;
      addAsk(npc, adv.ask);
      if (!(npc.abilities || []).length) {
        const abs = {
          'wen-chouchou': [
            { name: '醜劍刺', kind: 'damage', mult: 2.2, chance: 0.14, msg: '$N$w一顫，劍尖抖出一點寒星，直刺$n的$l！' },
            { name: '劍莊秘步', kind: 'busy', rounds: 1, chance: 0.1, msg: '$N足尖一點，身形滑向$n側後，$n一時竟失了她的蹤影！' },
          ],
          'ni-pusa': [
            { name: '天機指', kind: 'damage', mult: 2.1, chance: 0.14, msg: '$N枯瘦手指一彈，一道指風無聲無息地點向$n的$l！' },
            { name: '批言惑心', kind: 'busy', rounds: 1, chance: 0.11, msg: '$N低聲念了一句批言，$n心頭一震，招式竟慢了半拍！' },
          ],
          'ao-tian': [
            { name: '傲劍開光', kind: 'damage', mult: 2.5, chance: 0.15, msg: '$N$w一舉，劍身彷彿吸盡爐火之光，一式「傲劍開光」直取$n的$l！' },
            { name: '莊主劍令', kind: 'busy', rounds: 1, chance: 0.1, msg: '$N劍尖一擺，拜劍山莊的劍令如山，$n一時竟不敢妄動！' },
          ],
          'ao-furen': [
            { name: '爐火劍', kind: 'damage', mult: 2.3, chance: 0.14, msg: '$N$w斜挑，劍身帶著鑄爐餘溫，直削$n的$l！' },
            { name: '淬火一擊', kind: 'busy', rounds: 1, chance: 0.1, msg: '$N手腕一抖，$w震出一串火星，$n眼前一花，攻勢頓緩！' },
          ],
          'wu-wudi': [
            { name: '十強武道', kind: 'damage', mult: 3.2, chance: 0.17, msg: '$N一拳轟出，十強武道石壁上的拳意彷彿隨之湧現，直取$n的$l！' },
            { name: '武道天壁', kind: 'aoe', mult: 2.0, chance: 0.1, msg: '$N雙臂一振，一股浩瀚拳風如石壁壓落，罩向四周！' },
          ],
        };
        if (abs[k]) npc.abilities = abs[k];
      }
    }
  }

  zone.rooms ||= {};
  for (const [key, r] of Object.entries(ROOMS)) {
    const id = `w-fengyun/${key}`;
    if (!zone.rooms[key]) {
      zone.rooms[key] = {
        name: r.name, desc: r.desc, exits: { ...r.exits }, flags: r.flags, spawns: [],
        details: r.details,
      };
    }
    const room = zone.rooms[key];
    room.spawns ||= [];
    for (const k of r.spawns) if (!room.spawns.some((s) => (s.npc || s) === k)) room.spawns.push({ npc: k, max: 1 });
    // 互逆出口（只在空閒方向補，不覆蓋既有出口）。
    for (const [dir, to] of Object.entries(r.exits)) {
      const targetKey = to.replace(/^w-fengyun\//, '');
      if (zone.rooms[targetKey] && !zone.rooms[targetKey].exits?.[OPP[dir]]) {
        zone.rooms[targetKey].exits ||= {};
        zone.rooms[targetKey].exits[OPP[dir]] = id;
      }
    }
  }
  // 劍魔屬拜劍山莊，本輪新房間不含拜劍山莊；在既有問劍正廳加 spawn（不搬走既有角色）。
  const bjHall = zone.rooms['baijian-hall'];
  if (bjHall) {
    bjHall.spawns ||= [];
    if (!bjHall.spawns.some((s) => (s.npc || s) === 'jianmo')) bjHall.spawns.push({ npc: 'jianmo', max: 1 });
  }
  // 既有接點房補上通往新房的方位描述（v56 檢查每個出口方向都要寫在描述中）。
  const anchorDesc = {
    'tianxia-hall': '西邊山道通往天池殺手營。',
    'blood-bodhi': '東邊石隙通向生死門。',
    'tianmen': '西邊險道通往天門外關。',
    'three-halls': '北邊山道通往驚寂崖。',
    'train-78': '西邊小徑通往北飲刀廬。',
  };
  for (const [k, txt] of Object.entries(anchorDesc)) {
    const r = zone.rooms[k];
    if (r && typeof r.desc === 'string' && !r.desc.includes(txt)) r.desc = r.desc.replace(/[。\s]*$/, '。') + txt;
  }
  // 火麒麟：保留既有掉落（血菩提 100%）、aggressive 與 animal；補 ask 與 abilities 以配合補遺體檢。
  const qilin = zone.npcs['huo-qilin'];
  if (qilin) {
    addAsk(qilin, [
      ['血菩提|火麒麟|凌雲窟', '火麒麟守著血菩提，那是凌雲窟最深處的靈物；牠一身赤鱗如火，尋常高手近不得身。'],
      ['火麒麟|麒麟|異獸', '傳說火麒麟是上古異獸，刀槍不入、口吐烈焰；牠守護血菩提，也守護著凌雲窟不為人知的秘密。'],
      ['血菩提|靈藥|功效', '血菩提能增益功力、療癒重傷，但必須以火麒麟之血澆灌；若無緣強求，反會被牠的烈焰所傷。'],
    ]);
    if (!(qilin.abilities || []).length) {
      qilin.abilities = [
        { name: '火麒麟焰', kind: 'damage', mult: 3.0, chance: 0.17, msg: '$N張口噴出一團赤紅烈焰，$w裹著灼熱火舌直撲$n的$l！' },
        { name: '血菩提護體', kind: 'aoe', mult: 1.9, chance: 0.1, msg: '$N週身赤鱗一亮，火勢如潮水般向四周蔓延，逼得眾人連退數步！' },
      ];
    }
  }
  return zone;
}

const OPP = { north: 'south', south: 'north', east: 'west', west: 'east', up: 'down', down: 'up', northeast: 'southwest', southwest: 'northeast', northwest: 'southeast', southeast: 'northwest' };

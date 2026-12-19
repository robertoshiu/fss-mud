// 金庸補遺：倚天屠龍記、天龍八部（v84）。由 jinyong-extra.js 套用。
// 只新增／校正 w-xiake 的倚天、天龍人物、裝備、6 間特色房與 2 條支線；不覆蓋既有房間、NPC、故事。
// 註：既有 w-xiake/cheng-kun（成昆 L100）直接校正為成崑 L260；不另造第二位成崑／成昆。

const ITEMS = {
  // ---------- 倚天：兵器與信物 ----------
  'wudang-soft-sword': {
    name: '武當清風劍', ids: ['wudang sword', 'qingfeng sword', '武當清風劍', '清風劍'], unit: '柄',
    desc: '武當山紫霄宮世代相傳的清風長劍，劍身薄而韌，出鞘時如松風掠過山崗；宋遠橋以此劍演太極劍意，重意不重招。',
    type: 'weapon', weapon: { skill: 'sword', damage: 32 }, value: 9000, weight: 2,
  },
  'bai-mei-claw': {
    name: '白眉鷹爪', ids: ['white brow claw', 'bai mei claw', '白眉鷹爪', '鷹爪'], unit: '副',
    desc: '白眉鷹王殷天正所鑄的鐵指鷹爪，五指彎如鷹鉤，套在掌上既能擒拿鎖脈，亦能硬抓刀劍；爪背刻著一隻展翅白鷹。',
    type: 'weapon', weapon: { skill: 'unarmed', damage: 36 }, value: 9500, weight: 2,
  },
  'qianzhu-claw': {
    name: '千蛛毒爪', ids: ['qianzhu claw', 'spider claw', '千蛛毒爪', '蛛爪'], unit: '副',
    desc: '殷離練千蛛萬毒手時所戴的烏金指爪，爪尖細如蛛足，淬過蛛毒；她說這雙爪不是用來殺人，是用來記住那些負心人。',
    type: 'weapon', weapon: { skill: 'unarmed', damage: 27 }, value: 6000, weight: 1,
  },
  'xuanming-claw': {
    name: '玄冥寒爪', ids: ['xuanming claw', 'frost claw', '玄冥寒爪', '寒爪'], unit: '副',
    desc: '玄冥二老以寒玉與北海玄鐵合鑄的掌爪，爪身常年覆著一層薄霜；玄冥神掌的寒毒順著爪尖透入經脈，中者如墜冰窖。',
    type: 'weapon', weapon: { skill: 'unarmed', damage: 39 }, value: 11000, weight: 2,
  },
  'chenyouliang-dagger': {
    name: '陳友諒的短刀', ids: ['chen youliang dagger', 'chen dagger', '陳友諒短刀', '短刀'], unit: '柄',
    desc: '陳友諒隨身所藏的烏鞘短刀，刀身窄薄、出手陰狠，柄上纏著丐幫慣用的舊麻繩；刀鞘裡還塞著一張成崑親筆寫的密條。',
    type: 'weapon', weapon: { skill: 'blade', damage: 26 }, value: 5200, weight: 1,
  },
  'zhaomin-hairpin': {
    name: '趙敏的珠花', ids: ['zhaomin hairpin', 'pearl hairpin', '趙敏珠花', '珠花'], unit: '枚',
    desc: '汝陽王府郡主趙敏鬢邊的珍珠金釵，釵頭綴著七顆東海明珠；她說這珠花是父王所贈，到了江湖才知它也能當暗器。',
    type: 'armor', armor: { slot: 'accessory', ac: 6 }, value: 6500, weight: 1,
  },
  'zhouzhiruo-ribbon': {
    name: '周芷若的峨嵋絲帶', ids: ['zhou zhiruo ribbon', 'emei ribbon', '周芷若絲帶', '峨嵋絲帶'], unit: '條',
    desc: '一條洗得發白的峨嵋素色絲帶，原本束在周芷若的長髮上；她在金頂清修多年，絲帶上猶帶著淡淡松香。',
    type: 'armor', armor: { slot: 'accessory', ac: 6 }, value: 5600, weight: 1,
  },
  'xiaozhao-veil': {
    name: '小昭的波斯面紗', ids: ['xiaozhao veil', 'persian veil', '小昭面紗', '波斯面紗'], unit: '幅',
    desc: '小昭從波斯帶來的銀線面紗，薄如蟬翼，紗上繡著聖火與星辰紋樣；戴上它，連崑崙的風沙也吹不進眼裡。',
    type: 'armor', armor: { slot: 'accessory', ac: 5 }, value: 6200, weight: 1,
  },
  'yinli-butterfly': {
    name: '殷離的蛛紋銀釵', ids: ['yinli hairpin', 'spider hairpin', '殷離銀釵', '蛛紋銀釵'], unit: '枚',
    desc: '殷離藏在袖中的銀釵，釵身細如蛛絲，釵頭鏤著一朵蛛網狀的花；她說這是娘留給她的，誰也別想搶走。',
    type: 'armor', armor: { slot: 'accessory', ac: 5 }, value: 5400, weight: 1,
  },
  'daijisi-scale': {
    name: '紫衫龍王鱗甲片', ids: ['daiqisi scale', 'purple dragon scale', '紫衫龍王鱗', '龍王鱗'], unit: '片',
    desc: '黛綺絲蛻下的護身鱗甲片，通體紫黑、觸手冰涼，邊緣泛著水光；據說入水不沉，刀劍難傷。',
    type: 'armor', armor: { slot: 'accessory', ac: 7 }, value: 7600, weight: 1,
  },
  'chengkun-token': {
    name: '混元密令', ids: ['chengkun token', 'hunyuan token', '混元密令', '成崑密令'], unit: '面',
    desc: '成崑藏在僧袍夾層中的混元密令，青銅牌面刻著「圓真」二字，背面卻刻著少林、峨嵋、崑崙、崆峒並列的暗記；這是他挑動六大派圍攻光明頂的鐵證。',
    type: 'misc', value: 12000, weight: 2,
  },
  'xuanming-token': {
    name: '玄冥令', ids: ['xuanming token', 'dark frost token', '玄冥令'], unit: '面',
    desc: '玄冥二老行走王府時所持的玄鐵令，正面是鹿、鶴交頸的圖樣，背面刻著「汝陽」二字；見令如見王府親臨。',
    type: 'misc', value: 10000, weight: 1,
  },
  'zixiao-token': {
    name: '紫霄宮掌門令', ids: ['zixiao token', 'wudang token', '紫霄宮掌門令', '紫霄令'], unit: '面',
    desc: '武當紫霄宮掌門令牌，以沉香木嵌白玉製成，上刻「太極」二字；宋遠橋說見令如見武當山門。',
    type: 'misc', value: 8000, weight: 1,
  },
  'yintianzheng-token': {
    name: '白眉鷹王令', ids: ['white brow token', 'eagle token', '白眉鷹王令', '鷹王令'], unit: '面',
    desc: '天鷹教主的白眉鷹王令，黑鐵牌上鑄著展翅白鷹；殷天正縱橫江湖數十年，這面令旗所到之處，天鷹教眾無不聽命。',
    type: 'misc', value: 7000, weight: 1,
  },
  'yitian-secret-order': {
    name: '倚天密函', ids: ['yitian order', 'yitian secret order', '倚天密函', '密函'], unit: '封',
    desc: '趙敏在光明頂總壇交給你的密函，封口壓著汝陽王府的火漆，裡面記著成崑與玄冥二老暗通的消息，以及六大派圍攻光明頂的真正時辰。',
    type: 'misc', value: 1800, weight: 1,
  },

  // ---------- 天龍：兵器、信物與面具 ----------
  'yuyan-fan': {
    name: '語嫣的素心扇', ids: ['yuyan fan', 'plain fan', '語嫣素心扇', '素心扇'], unit: '柄',
    desc: '王語嫣隨身所執的素白摺扇，扇面題著「琅嬛玉洞」四字小楷；她手無縛雞之力，卻能一眼從扇骨起落間看穿對手招式。',
    type: 'weapon', weapon: { skill: 'sword', damage: 16 }, value: 3000, weight: 1,
  },
  'wangyuyan-bookmark': {
    name: '語嫣的書籤', ids: ['yuyan bookmark', 'bookmark', '語嫣書籤', '琅嬛書籤'], unit: '枚',
    desc: '王語嫣夾在《琅嬛玉洞》武學札記中的象牙書籤，籤上密密麻麻寫著各派招式要訣；她說只要看過一遍，就再也忘不掉。',
    type: 'armor', armor: { slot: 'accessory', ac: 3 }, value: 4200, weight: 1,
  },
  'azhu-mask': {
    name: '阿朱的易容面具', ids: ['azhu mask', 'disguise mask', '阿朱面具', '易容面具'], unit: '張',
    desc: '阿朱以薄如蟬翼的藥物與人皮精心製成的易容面具，眉眼口鼻無不栩栩如生；她笑說戴上面具，連最親近的人也認不出來。',
    type: 'armor', armor: { slot: 'accessory', ac: 4 }, value: 6000, weight: 1,
  },
  'you-iron-mask': {
    name: '游坦之的鐵面具', ids: ['you iron mask', 'iron mask', '游坦之鐵面具', '鐵面具'], unit: '具',
    desc: '聚賢莊一役後套在游坦之臉上的黑鐵面具，邊緣已磨得圓滑，內襯沾著乾涸的藥漬；他戴著它練成冰蠶毒掌，也戴著它忘掉自己的名字。',
    type: 'armor', armor: { slot: 'accessory', ac: 7 }, value: 7200, weight: 3,
  },
  'you-iron-claw': {
    name: '游坦之的鐵爪', ids: ['you iron claw', 'iron claw', '游坦之鐵爪', '鐵爪'], unit: '副',
    desc: '游坦之套在掌上的粗鐵指爪，做工粗糙卻沉重異常，爪上凝著一層不化的寒霜；冰蠶寒毒順著鐵爪透入敵人穴道。',
    type: 'weapon', weapon: { skill: 'unarmed', damage: 38 }, value: 10000, weight: 3,
  },
  'muwanqing-dart': {
    name: '木婉清的袖箭', ids: ['mu wanqing dart', 'sleeve arrow', '木婉清袖箭', '袖箭'], unit: '筒',
    desc: '木婉清藏在黑紗衣袖中的連珠袖箭筒，機括小巧、箭頭淬毒；她說誰敢揭她的面紗，就先問過這筒箭。',
    type: 'misc', value: 2600, weight: 1,
  },
  'zhongling-bell': {
    name: '鍾靈的閃電貂鈴', ids: ['zhongling bell', 'marten bell', '鍾靈貂鈴', '閃電貂鈴'], unit: '枚',
    desc: '鍾靈拴在閃電貂頸上的小銀鈴，鈴聲清脆；那隻靈貂來去如電，只要聽見鈴響，下一個眨眼牠已撲到眼前。',
    type: 'armor', armor: { slot: 'accessory', ac: 4 }, value: 4400, weight: 1,
  },
  'duan-wang-pendant': {
    name: '鎮南王玉佩', ids: ['duan wang pendant', 'dali pendant', '鎮南王玉佩', '大理玉佩'], unit: '枚',
    desc: '大理鎮南王段正淳的貼身玉佩，溫潤通透，上雕大理蒼山洱海圖樣；他常說皇室玉佩可贈有緣人，卻赠不出一個「情」字。',
    type: 'armor', armor: { slot: 'accessory', ac: 7 }, value: 7000, weight: 1,
  },
  'azi-bell': {
    name: '阿紫的星宿毒鈴', ids: ['azi bell', 'xingxiu bell', '阿紫毒鈴', '星宿毒鈴'], unit: '枚',
    desc: '阿紫腰間掛的星宿派小銅鈴，鈴舌上淬著碧綠毒粉；她每走一步，鈴聲便輕輕一響，像是提醒旁人：紫衣阿紫來了。',
    type: 'misc', value: 4800, weight: 1,
  },
  'juxian-invitation': {
    name: '聚賢帖', ids: ['juxian invitation', 'hero invitation', '聚賢帖', '英雄帖'], unit: '封',
    desc: '聚賢莊廣發江湖的英雄帖，燙金帖面寫著「聚賢莊英雄宴」；帖背卻用朱筆添了一行小字：凡與蕭峰有舊者，皆在受邀之列。',
    type: 'misc', value: 1500, weight: 1,
  },
};

const NPCS = {
  // ================= 倚天屠龍記 10 位 =================
  'zhao-min': {
    name: '趙敏', title: '汝陽王府郡主・紹敏郡主',
    ids: ['zhao min', 'zhaomin', '趙敏', '敏敏特穆爾', '郡主', '紹敏郡主'], gender: 'female', level: 140,
    desc: '汝陽王府的郡主，本名敏敏特穆爾，漢名趙敏。她身穿一襲鵝黃勁裝，容色明豔、眉目間帶著三分英氣與七分狡黠，手裡常把玩一柄珠花或一卷兵書。她心思機敏、敢愛敢恨，為替父王收服中原武林，不惜親身涉險；雖是女兒身，手下卻網羅了玄冥二老等奇人異士。她曾言：「我偏要勉強。」',
    flags: ['spar'],
    skills: { sword: 140, parry: 138, dodge: 145, force: 135, 'emei-jianfa': 132, 'qiankun-danuoyi': 125, 'jiuyang-shengong': 130 },
    enable: { sword: 'emei-jianfa', parry: 'emei-jianfa', force: 'jiuyang-shengong' },
    weapon: 'yitian-sword', wear: ['emei-robe', 'zhaomin-hairpin'],
    abilities: [
      { name: '倚天劍勢', kind: 'damage', mult: 2.45, chance: 0.14, msg: '$N手中$w一振，倚天劍芒如秋水橫空，一式「倚天劍勢」直削$n的$l！' },
      { name: '郡主機變', kind: 'busy', rounds: 2, chance: 0.11, msg: '$N眼波流轉，忽然朝$n左肩一指，口中笑道：「破綻在這兒！」$n心神一分，招式頓時慢了半拍！' },
    ],
    drops: [
      { item: 'yitian-sword', chance: 1 }, { item: 'zhaomin-hairpin', chance: 1 },
      { item: 'common/neili-pill', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.04 },
    ],
    chat: { chance: 0.04, lines: ['我偏要勉強——這句話，你記住了。', '*指尖輕撫珠花，似笑非笑：「六大派都道明教是魔教，我倒想親自看看。」', '張無忌那傻子，武功雖高，卻總是不懂得拒絕別人。'] },
    ask: {
      '趙敏|紹敏郡主|郡主|敏敏特穆爾': '我乃汝陽王府郡主敏敏特穆爾，漢名趙敏。父王命我收服中原武林，我便親自來光明頂走一遭——怎麼，你看我像只會躲在王府裡繡花的人麼？',
      '成崑|成昆|圓真|密約': '成崑這老和尚，表面幫六大派，暗地裡卻把所有人當棋子。他與玄冥二老暗通消息，想借六大派之手毀了明教，再趁亂取倚天劍與屠龍刀。我這有一封密函，你拿去給武當宋大俠看。',
      '玄冥二老|鹿杖客|鶴筆翁': '玄冥二老是我王府座上客，一個好酒好色，一個貪財怕死；他们的玄冥神掌陰毒無比，掌心帶著寒冰真氣，交手時千萬別讓掌風沾上。',
      '倚天劍|屠龍刀|倚天屠龍': '倚天劍在我手裡，屠龍刀嘛……江湖傳言「倚天不出，誰與爭鋒；寶刀屠龍，號令天下」，可我覺得，刀劍再利，也利不過人心。',
      '張無忌|明教|光明頂': '張無忌那個人，武功高得不像話，心卻軟得像豆腐。我原本要找他麻煩，後來卻……哼，這些事不用你管。',
      '周芷若|峨嵋': '周芷若姑娘外柔內剛，峨嵋派掌門之位壓在她肩上，著實不輕。她若肯放下一些執念，或許會快活許多。',
    },
  },
  'zhou-zhiruo': {
    name: '周芷若', title: '峨嵋派掌門・峨嵋女俠',
    ids: ['zhou zhiruo', 'zhiruo', '周芷若', '芷若', '周掌門', '峨嵋掌門'], gender: 'female', level: 205,
    desc: '峨嵋派掌門弟子，後繼承滅絕師太衣缽。她容貌清麗絕俗，舉止溫婉有禮，宛如空谷幽蘭；然而師門重託、情愛糾葛與九陰真經的誘惑，在她眼底藏了一絲無人看穿的執念。她手中清霜劍使的是峨嵋劍法，袖底卻還藏著九陰白骨爪與螺旋九影的凌厲殺招。',
    flags: ['spar'],
    skills: { sword: 205, parry: 200, dodge: 198, force: 195, unarmed: 192, 'emei-jianfa': 205, 'jiuyin-baiguzhao': 195, 'luoxuan-jiuying': 190, 'jiuyin-zhenjing': 190 },
    enable: { sword: 'emei-jianfa', parry: 'emei-jianfa', unarmed: 'jiuyin-baiguzhao', dodge: 'luoxuan-jiuying', force: 'jiuyin-zhenjing' },
    weapon: 'emei-weapon', wear: ['emei-robe', 'emei-iron-ring', 'zhouzhiruo-ribbon'],
    abilities: [
      { name: '滅劍絕劍', kind: 'damage', mult: 2.8, chance: 0.15, msg: '$N清霜劍一抖，峨嵋「滅劍」與「絕劍」合而為一，劍光如霜雪崩落，直刺$n的$l！' },
      { name: '九陰白骨爪', kind: 'damage', mult: 3.1, chance: 0.12, charge: true, warn: '$N垂首不語，雪白指尖卻慢慢泛起一層青黑之氣……', msg: '$N五指陡張，九陰白骨爪破空而至，五道青黑指風狠狠抓向$n的$l！' },
      { name: '螺旋九影', kind: 'busy', rounds: 2, chance: 0.1, msg: '$N身法忽變，九道白影同時自九個方位閃過，$n眼花繚亂，一時竟尋不著她的真身！' },
    ],
    drops: [
      { item: 'emei-weapon', chance: 1 }, { item: 'zhouzhiruo-ribbon', chance: 1 },
      { item: 'w-xiake/emeijianfa-manual', chance: 0.2 }, { item: 'common/neili-pill', chance: 0.4 },
    ],
    chat: { chance: 0.04, lines: ['*立在金頂雲海之前，指尖輕輕拂過劍鞘。', '師傅，芷若沒有忘記您臨終所託……', '若人生只如初見，該有多好。'] },
    ask: {
      '周芷若|芷若|峨嵋掌門|峨嵋': '我自幼在峨嵋金頂長大，師傅將掌門之位傳給我，我便要守好峨嵋。你若上金頂來，便是客，請勿輕犯清規。',
      '成崑|成昆|圓真': '成崑？那位少林圓真大師……師傅生前曾說他心機極深，六大派圍攻光明頂之事，背後似有他的影子。光明頂南面石階下去，便是明教總壇。',
      '滅絕師太|師傅|峨嵋劍法': '師傅教我峨嵋劍法，要我斬斷情絲、光大峨嵋；可她沒教我，若情絲斬不斷時該怎麼辦。滅劍、絕劍，皆在這一念之間。',
      '九陰白骨爪|九陰真經|倚天劍': '九陰白骨爪本不該是我峨嵋武功……我練它，是為了守住師門，不叫旁人輕看。劍也好、爪也好，只要心正，便不算邪道。',
      '張無忌|趙敏|光明頂': '光明頂上那個人，我欠他許多；趙姑娘卻又那樣聰明敢為。他們的事，我不願多說。',
    },
  },
  'xiao-zhao': {
    name: '小昭', title: '波斯明教總教聖女・紫衫侍婢',
    ids: ['xiao zhao', 'xiaozhao', '小昭', '小昭姑娘', '聖女', '波斯聖女'], gender: 'female', level: 105,
    desc: '一張清秀的瓜子臉，眉目間帶著江南女子的溫柔，卻又藏著幾分異域風情。她原是紫衫龍王黛綺絲之女，潛入光明頂尋找波斯明教總教聖火令；她對張無忌一片癡心，唱得一手好曲，也懂得乾坤大挪移心法口訣。後來她返回波斯接任總教聖女，臨別時只留下一條波斯面紗。',
    flags: ['spar'],
    skills: { sword: 105, parry: 105, dodge: 112, force: 108, unarmed: 106, 'shenghuo-ling': 110, 'qiankun-danuoyi': 106 },
    enable: { unarmed: 'shenghuo-ling', parry: 'qiankun-danuoyi', force: 'force' },
    weapon: 'shenghuo-ling', wear: ['mingjiao-white-robe', 'xiaozhao-veil'],
    abilities: [
      { name: '聖火令訣', kind: 'damage', mult: 2.35, chance: 0.14, msg: '$N手中$w一轉，聖火令上波斯經文映著火光，一式「聖火令訣」點向$n的$l！' },
      { name: '波斯挪移', kind: 'busy', rounds: 2, chance: 0.11, msg: '$N足下輕移，身子如波斯舞姬般一旋，$n的攻勢全落了空，自己反倒門戶大開！' },
    ],
    drops: [
      { item: 'shenghuo-ling', chance: 1 }, { item: 'xiaozhao-veil', chance: 1 },
      { item: 'common/jing-pill', chance: 0.4 }, { item: 'common/neili-pill', chance: 0.35 },
    ],
    chat: { chance: 0.04, lines: ['*輕輕哼著波斯小調，聲音溫柔得像江南春水。', '公子，小昭只願你平安。', '總教的聖火令，每一枚都刻著不同的經文……'] },
    ask: {
      '小昭|波斯|總教|聖女': '小昭本是紫衫龍王的女兒，奉母命潛入光明頂尋找聖火令。波斯明教總教派使者來接我回去接任聖女，可小昭心裡……其實更想留在公子身邊。',
      '張無忌|公子|教主': '公子待人最是溫柔，從不因小昭是侍婢就看輕我。他練乾坤大挪移時，我替他念了口訣；他受傷時，我替他煎藥……這些小事，小昭都記得。',
      '黛綺絲|紫衫龍王|金花婆婆': '娘親她……脾氣雖古怪，心裡卻極苦。她為守住聖火令，在靈蛇島扮了十幾年金花婆婆；你若見她，別叫她婆婆，叫她紫衫龍王。',
      '聖火令|乾坤大挪移|明教': '聖火令上有波斯武功，乾坤大挪移則是明教鎮教心法；小昭只懂得皮毛，可若你要問口訣，小昭可以慢慢說給你聽。',
      '成崑|六大派|光明頂': '成崑那老和尚最會騙人，連少林高僧都被他瞞過。他躲在秘道裡，公子千萬要小心他的幻陰指。',
    },
  },
  'yin-li': {
    name: '殷離', title: '千蛛萬毒手・蛛兒',
    ids: ['yin li', 'yinli', '殷離', '蛛兒', '蛛兒姑娘', '千蛛萬毒手'], gender: 'female', level: 145,
    desc: '殷天正的孫女，練有一身千蛛萬毒手。她本是個清秀俏麗的姑娘，卻因練功導致臉上浮現蛛紋，自此以黑紗遮面，自稱「蛛兒」。她性子執拗、愛恨分明，一心記著年少時那個咬了她一口的「曾阿牛」，卻不知那正是張無忌。她袖中藏著一對蛛紋銀釵，腰間軟鞭如蛛絲般難纏。',
    flags: ['spar'],
    skills: { unarmed: 145, parry: 140, dodge: 150, force: 140, 'wudu-shenzhang': 145 },
    enable: { unarmed: 'wudu-shenzhang', parry: 'wudu-shenzhang', force: 'force' },
    weapon: 'qianzhu-claw', wear: ['mingjiao-white-robe', 'yinli-butterfly'],
    abilities: [
      { name: '千蛛萬毒手', kind: 'damage', mult: 2.5, chance: 0.15, msg: '$N五指張開，掌心蛛紋隱現，千蛛萬毒手的陰毒掌力直印$n的$l！' },
      { name: '蛛絲纏繞', kind: 'busy', rounds: 2, chance: 0.11, msg: '$N手腕一抖，袖中蛛絲般的銀絲激射而出，$n手腳一滯，竟被纏得動彈不得！' },
    ],
    drops: [
      { item: 'qianzhu-claw', chance: 0.5 }, { item: 'yinli-butterfly', chance: 1 },
      { item: 'common/salve', chance: 0.45 }, { item: 'common/neili-pill', chance: 0.35 },
    ],
    chat: { chance: 0.04, lines: ['*隔著黑紗冷冷瞪你一眼：「看什麼？沒見過蛛兒嗎？」', '曾阿牛……你究竟在哪裡？', '我這張臉，都是練千蛛萬毒手練壞的；可我不後悔。'] },
    ask: {
      '殷離|蛛兒|千蛛萬毒手|黑紗': '我叫殷離，爺爺是白眉鷹王殷天正。你叫我蛛兒也行——不過可別揭我的面紗，否則我這雙千蛛萬毒手可不留情。',
      '殷天正|爺爺|天鷹教': '爺爺最疼我，他是天鷹教教主，一條白眉鷹爪打遍江南無敵手。他雖惱我練千蛛萬毒手，卻從沒真正罵過我。',
      '曾阿牛|張無忌|咬': '小時候有個叫曾阿牛的傻小子咬了我一口，我記了他好多年。後來才知道，原來他就是張無忌……可那時候已經太遲了。',
      '周芷若|趙敏|張無忌': '張無忌身邊的姑娘一個比一個好看。周芷若像畫裡的人，趙敏像一團火；我蛛兒嘛，只是一個見不得人的怪胎。',
      '明教|光明頂|秘道': '光明頂是爺爺和明教的地方，南面石階下去是總壇。至於秘道裡那位成崑大師……哼，一聽就不是好東西。',
    },
  },
  'yin-tianzheng': {
    name: '殷天正', title: '白眉鷹王・天鷹教教主',
    ids: ['yin tianzheng', 'tianzheng', '殷天正', '白眉鷹王', '鷹王', '天鷹教主'], gender: 'male', level: 235,
    desc: '明教四大法王之一，天鷹教教主。他鬚眉皆白，一雙白眉斜飛入鬢，目光如鷹隼般銳利；雖已年過花甲，身板仍挺拔如松。他性情剛烈豪邁、護短重義，一手鷹爪擒拿手與天鷹教白眉鷹爪功名震江南。六大派圍攻光明頂時，他獨守總壇不退半步；孫女殷離是他心頭最軟的一塊。',
    flags: ['boss', 'spar'],
    skills: { unarmed: 235, parry: 232, dodge: 225, force: 230, 'shenghuo-ling': 225, 'qishang-quan': 220 },
    enable: { unarmed: 'shenghuo-ling', parry: 'shenghuo-ling', force: 'force' },
    weapon: 'bai-mei-claw', wear: ['mingjiao-white-robe', 'mingjiao-gloves-b'],
    abilities: [
      { name: '白眉鷹爪', kind: 'damage', mult: 3.0, chance: 0.15, msg: '$N白眉一軒，右掌五指如鷹爪般扣向$n的$l，鷹爪勁破空發出尖嘯！' },
      { name: '鷹嘯九天', kind: 'aoe', mult: 1.75, chance: 0.1, msg: '$N仰天長嘯，聲如鷹唳穿雲，雙掌掃出一圈凌厲勁風，逼得四周$n一樣的人物連連後退！' },
      { name: '老當益壯', kind: 'enrage', mult: 1.35, below: 0.35, once: true, chance: 1, msg: '$N白眉倒豎，哈哈大笑：「老夫縱橫江湖數十年，豈會倒在這裏！」出手更見凌厲！' },
    ],
    drops: [
      { item: 'bai-mei-claw', chance: 1 }, { item: 'yintianzheng-token', chance: 1 },
      { item: 'common/neili-pill', chance: 0.45 }, { item: 'common/jindan-pill', chance: 0.05 },
    ],
    chat: { chance: 0.04, lines: ['*白眉一皺：「六大派要動我明教，先問過老夫這雙鷹爪！」', '離兒那丫頭，又跑到哪兒去了？', '天鷹教與明教同氣連枝，老夫生是明教的人，死是明教的鬼。'] },
    ask: {
      '殷天正|白眉鷹王|鷹王|天鷹教': '老夫殷天正，人稱白眉鷹王，天鷹教教主、明教四大法王之一。你既上了光明頂，便該知道：我天鷹教不惹事，但也從不怕事。',
      '明教|光明頂|六大派': '明教自唐朝以來便行善除惡，只是行事隱秘，被世人誤叫魔教。六大派受人挑撥圍攻光明頂，老夫便是拼了這條老命，也要守住聖火。',
      '殷離|蛛兒|孫女': '離兒那丫頭從小命苦，練千蛛萬毒手把一張臉練花了，自此戴著黑紗不肯見人。她嘴上凶，心卻軟；你若見她，替我多照看兩分。',
      '成崑|成昆|圓真|秘道': '成崑那老賊！他躲在聖火廳底下的秘道裡興風作浪，老夫早想下去將他碎屍萬段——只是總壇不能無人鎮守。你若下秘道，務必小心他的幻陰指。',
      '張無忌|教主|九陽神功': '張教主年紀輕輕，卻身負九陽神功與乾坤大挪移，更難得的是宅心仁厚。老夫活了大半輩子，頭一回服一個後生。',
    },
  },
  'dai-qisi': {
    name: '黛綺絲', title: '紫衫龍王・金花婆婆',
    ids: ['dai qisi', 'daiqisi', '黛綺絲', '紫衫龍王', '金花婆婆', '金花'], gender: 'female', level: 225,
    desc: '明教四大法王之首「紫衫龍王」，原是波斯明教總教聖女，後嫁銀葉先生韓千葉，隱居靈蛇島。她容貌絕美、膚色如雪，一襲紫衫更襯得眉眼深邃；為避仇家，曾以金花婆婆之名行走江湖。她性情冷傲、行事果決，一手金花暗器與紫衫寒氣曾令無數高手飲恨，唯有談起女兒小昭時，眼底才會露出溫柔。',
    flags: ['boss', 'spar'],
    skills: { sword: 225, parry: 225, dodge: 230, force: 225, unarmed: 220, 'shenghuo-ling': 225 },
    enable: { unarmed: 'shenghuo-ling', parry: 'shenghuo-ling', force: 'force' },
    weapon: 'shenghuo-ling', wear: ['mingjiao-flame-robe', 'daijisi-scale'],
    abilities: [
      { name: '金花暗器', kind: 'multi', hits: 3, mult: 0.95, chance: 0.14, msg: '$N指尖一彈，三朵金花成品字形激射而出，帶著破空輕嘯分襲$n的$l！' },
      { name: '紫衫寒氣', kind: 'damage', mult: 3.0, chance: 0.13, msg: '$N紫袖一拂，一股深寒真氣如潮水般湧向$n的$l，寒意直透骨髓！' },
      { name: '金花婆婆的怒火', kind: 'enrage', mult: 1.35, below: 0.3, once: true, chance: 1, msg: '$N冷冷一笑：「老身隱姓埋名這麼多年，倒叫人忘了紫衫龍王的手段！」紫衫無風自動，殺意驟盛！' },
    ],
    drops: [
      { item: 'daijisi-scale', chance: 1 }, { item: 'shenghuo-ling', chance: 0.4 },
      { item: 'common/neili-pill', chance: 0.45 }, { item: 'common/jindan-pill', chance: 0.05 },
    ],
    chat: { chance: 0.04, lines: ['*紫衫飄動，冷冷掃你一眼：「金花婆婆也好，紫衫龍王也罷，都不是你能招惹的人。」', '小昭……你可千萬別像我一樣，一輩子困在聖火令裡。', '韓千葉，你若還在，該多好。'] },
    ask: {
      '黛綺絲|紫衫龍王|金花婆婆': '我本波斯明教總教聖女，後來嫁與銀葉先生韓千葉，才成了明教四大法王之首的紫衫龍王。金花婆婆這個名號，不過是為了避仇。',
      '小昭|女兒|聖女': '小昭是我跟千葉的女兒。我命她潛入光明頂尋回聖火令，本是想讓她繼承總教；可她……竟對張無忌那小子動了真情。做娘的，也不知該惱還是該疼。',
      '聖火令|波斯明教|靈蛇島': '靈蛇島上藏著波斯明教失落多年的聖火令，總教使者尋了十幾年。聖火令武功詭奇莫測，與中原武學大不相同。',
      '韓千葉|銀葉先生|靈蛇島': '千葉他……已經不在了。靈蛇島的每一朵金花，都是我替他守著的。',
      '成崑|光明頂|六大派': '成崑此人陰險至極，連我都不願與他打交道。六大派圍攻光明頂，他躲在暗處偷笑；哼，老身倒要看看他能得意到幾時。',
    },
  },
  'song-yuanqiao': {
    name: '宋遠橋', title: '武當七俠之首・紫霄宮掌門',
    ids: ['song yuanqiao', 'yuanqiao', '宋遠橋', '宋大俠', '宋掌門', '武當掌門'], gender: 'male', level: 210,
    desc: '武當七俠之首，張三丰座下大弟子。他面容清癯、氣度沉穩，一身青灰道袍洗得整整齊齊；性情寬厚穩重，深得張三丰太極劍與太極拳真傳。雖已年過半百，舉手投足仍見名家風範。他對兒子宋青書寄予厚望，卻也為其誤入歧途而痛心。',
    flags: ['spar'],
    skills: { sword: 210, parry: 210, dodge: 200, force: 205, unarmed: 205, 'taiji-jian': 210, 'taiji-quan': 205, 'taiji-xinfa': 205 },
    enable: { sword: 'taiji-jian', parry: 'taiji-jian', unarmed: 'taiji-quan', force: 'taiji-xinfa' },
    weapon: 'wudang-soft-sword', wear: ['mingjiao-white-robe'],
    abilities: [
      { name: '太極劍意', kind: 'damage', mult: 2.6, chance: 0.14, msg: '$N$w劃出一個圓弧，太極劍意綿綿不絕，$n只覺劍光如環，怎麼也尋不著破綻！' },
      { name: '繞指柔劍', kind: 'busy', rounds: 2, chance: 0.11, msg: '$N劍尖輕顫，$w化作千百道柔韌劍絲，將$n的兵刃纏得動彈不得！' },
    ],
    drops: [
      { item: 'wudang-soft-sword', chance: 1 }, { item: 'zixiao-token', chance: 1 },
      { item: 'common/neili-pill', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.04 },
    ],
    chat: { chance: 0.04, lines: ['*負手立於紫霄宮前，望著雲海輕嘆。', '太極者，無極而生，動靜之機，陰陽之母也。', '青書那孩子……但願他終有回頭一日。'] },
    ask: {
      '宋遠橋|武當|紫霄宮|掌門': '貧道宋遠橋，武當七俠之首。家師張三丰創太極劍、太極拳，貧道不過得其皮毛；你若上武當，便該知道太極重在以柔克剛、後發制人。',
      '光明頂|六大派|圍攻': '六大派圍攻光明頂，貧道本不欲多造殺孽；只是各派掌門都道明教作惡多端。如今想來，其中似有蹊蹺，恐是有人暗中挑撥。',
      '成崑|成昆|圓真': '成崑？此人俗名成昆，化名少林圓真，與明教謝遜有血海深仇。貧道曾覺他言語間處處挑撥，卻苦無證據；你若得著他的密令，務必拿來給我看。',
      '張三丰|師傅|太極劍': '家師張三丰年逾百歲，悟性卻如少年。他常說：「忘掉招式，方能得劍意。」貧道練了半生，仍不敢說盡得真傳。',
      '宋青書|兒子|武當七俠': '青書是貧道獨子，自幼聰慧，只是心高氣傲，近來又與峨嵋、丐幫中人來往……貧道實在放心不下。',
    },
  },
  'chen-youliang': {
    name: '陳友諒', title: '丐幫八袋長老・成崑之徒',
    ids: ['chen youliang', 'youliang', '陳友諒', '陳長老'], gender: 'male', level: 150,
    desc: '丐幫八袋長老，看似豪爽講義氣，實則城府極深、野心勃勃。他暗拜成崑為師，替其聯絡玄冥二老與各派奸細，在丐幫中拉攏黨羽；一件百結丐衣下藏著一把烏鞘短刀，笑裡藏刀、翻臉無情。',
    flags: ['spar'],
    skills: { blade: 150, parry: 145, dodge: 148, force: 145, unarmed: 140, staff: 140 },
    enable: { blade: 'blade', parry: 'blade', force: 'force' },
    weapon: 'chenyouliang-dagger', wear: ['dali-robe', 'xingxiu-garb'],
    abilities: [
      { name: '笑裡藏刀', kind: 'damage', mult: 2.4, chance: 0.15, msg: '$N笑呵呵地拱手，袖底$w卻冷不防斜刺而出，直取$n的$l！' },
      { name: '丐幫棒法', kind: 'busy', rounds: 2, chance: 0.1, msg: '$N手中短刀忽然當棍使，一招「撥狗朝天」挑向$n手腕，逼得$n招式一滯！' },
    ],
    drops: [
      { item: 'chenyouliang-dagger', chance: 1 }, { item: 'common/neili-pill', chance: 0.4 },
    ],
    chat: { chance: 0.04, lines: ['*笑嘻嘻地抱拳：「兄弟在丐幫不過混口飯吃。」', '成師傅說，成大事者不拘小節。', '蕭峰那契丹人佔著幫主之位，總有一天……哼。'] },
    ask: {
      '陳友諒|丐幫|長老': '在下陳友諒，丐幫八袋長老。江湖人都說丐幫弟子豪爽，其實嘛……豪爽也要看對誰。',
      '成崑|師傅|圓真': '成師傅是少林圓真大師，在下不過受過他幾句指點，哪敢高攀什麼師徒名分？至於六大派圍攻光明頂……在下可什麼都不知道。',
      '玄冥二老|王府|密約': '玄冥二老？在下只聽說過他們是汝陽王府的高手，行蹤向來神秘。',
      '丐幫|蕭峰|幫主': '蕭峰？一個契丹人佔著丐幫幫主之位，眾兄弟心裡不服的多了去了。',
    },
  },
  'xuanming-erlao': {
    name: '玄冥二老', title: '汝陽王府高手・鹿杖客與鶴筆翁',
    ids: ['xuanming', 'xuanming erlao', '玄冥二老', '鹿杖客', '鶴筆翁', '玄冥神掌'], gender: 'male', level: 255,
    desc: '汝陽王府供奉的兩位絕頂高手，一高一矮、一胖一瘦：鹿杖客好酒好色，鶴筆翁貪財好利，兩人同以玄冥神掌與玄冥寒爪稱雄。掌力陰寒至極，中者寒毒入體、經脈凝滯；二人聯手更是天衣無縫，是趙敏此行中原最得力的臂助。',
    flags: ['boss', 'spar'],
    skills: { unarmed: 255, parry: 250, dodge: 245, force: 255, 'hanbing-zhenqi': 250, 'shenghuo-ling': 240 },
    enable: { unarmed: 'shenghuo-ling', parry: 'shenghuo-ling', force: 'hanbing-zhenqi' },
    weapon: 'xuanming-claw', wear: ['mingjiao-flame-robe'],
    abilities: [
      { name: '玄冥神掌', kind: 'damage', mult: 3.15, chance: 0.15, charge: true, warn: '$N雙掌緩緩抬起，掌心竟浮現一層青白寒霜，四周空氣陡然冷了下來……', msg: '$N雙掌齊出，玄冥神掌的陰寒掌力如冰河倒灌，狠狠拍在$n的$l！' },
      { name: '玄冥寒爪', kind: 'damage', mult: 2.75, chance: 0.14, msg: '$N$w一揮，五道寒芒帶著冰屑抓向$n的$l，爪風過處連空氣都結了一層薄霜！' },
      { name: '鹿鶴雙形', kind: 'busy', rounds: 2, chance: 0.11, msg: '$N一高一矮兩道身影交錯而過，一抓肩、一拍膝，$n只覺寒氣自腳底直衝頂門，一時動彈不得！' },
    ],
    drops: [
      { item: 'xuanming-claw', chance: 0.5 }, { item: 'xuanming-token', chance: 1 },
      { item: 'common/neili-pill', chance: 0.45 }, { item: 'common/jindan-pill', chance: 0.05 },
    ],
    chat: { chance: 0.04, lines: ['*鹿杖客打了個酒嗝：「小娃娃，玄冥神掌的寒毒，可不好受吧？」', '*鶴筆翁捻著鬍鬚冷笑：「王爺有令，凡阻礙郡主大事者，殺無赦。」', '玄冥二老聯手，當世能接下的沒幾個。'] },
    ask: {
      '玄冥二老|鹿杖客|鶴筆翁|玄冥神掌': '我們兄弟二人，一個姓鹿、一個姓鶴，江湖人合稱玄冥二老。玄冥神掌的寒毒，中者經脈凝冰，沒有我們獨門解藥，這輩子都別想好。',
      '成崑|密約|王府': '成崑那老和尚與王爺暗通書信，要我們在光明頂之亂中聽他調度。哼，他以為自己是誰？不過是王爺棋盤上另一枚棋子。',
      '趙敏|郡主|汝陽王府': '郡主聰明絕頂，比王爺帳下那些男人強多了。我們兄弟拿王府的俸祿，自然替郡主辦事。',
      '光明頂|六大派|明教': '光明頂上那群明教教眾，在我們玄冥二老眼裡不過是一群烏合之眾；真正要小心的，是張無忌那小子的九陽神功。',
    },
  },

  // ================= 天龍八部 7 位 =================
  'wang-yuyan': {
    name: '王語嫣', title: '曼陀山莊小姐・武學活字典',
    ids: ['wang yuyan', 'yuyan', '王語嫣', '語嫣', '神仙姊姊', '王姑娘'], gender: 'female', level: 80,
    desc: '曼陀山莊的千金小姐，段正淳與王夫人之女。她容貌清麗絕塵，一襲白衣如姑射仙人，卻半點武功也不會；然而她自幼熟讀琅嬛玉洞所藏天下武學典籍，對各門各派招式破綻倒背如流，是名副其實的「武學活字典」。她性情溫柔癡情，一心戀著表哥慕容復，直到看透他的執念方肯回頭。',
    flags: ['nokill'],
    skills: { literate: 100, dodge: 80, parry: 70, force: 60, sword: 65, unarmed: 60 },
    enable: { force: 'force', dodge: 'dodge' },
    weapon: 'yuyan-fan', wear: ['white-silk-veil', 'wangyuyan-bookmark'],
    abilities: [
      { name: '指點破招', kind: 'busy', rounds: 2, chance: 0.22, msg: '$N纖指一點，輕聲道：「你這招左肩會露破綻！」$n心頭一震，招式果然一滯！' },
      { name: '琅嬛博識', kind: 'heal', amount: 0.12, below: 0.5, chance: 0.16, msg: '$N細細說起對方武功的家數與短處，$n聽得心頭一明，緊繃的經脈竟鬆快了些。' },
    ],
    drops: [
      { item: 'yuyan-fan', chance: 1 }, { item: 'wangyuyan-bookmark', chance: 1 },
      { item: 'common/jing-pill', chance: 0.4 },
    ],
    chat: { chance: 0.04, lines: ['*望著莊外的茶花，輕輕嘆了口氣。', '表哥……不，慕容公子，他心裡只有他的大燕復國夢。', '這一招若是從這裡出手，便破了；可惜我半點力氣也沒有。'] },
    ask: {
      '王語嫣|語嫣|曼陀山莊|王姑娘': '我自幼在曼陀山莊長大，母親不許我學武，只許我讀書。莊中藏書樓裡有不少武林典籍，我看著看著，便把各家招式都記下了。',
      '武學|破招|指點|武功': '武功再高，也有破綻。像降龍十八掌至剛至猛，卻怕剛極而折；六脈神劍無形無跡，可使用者內力不足便難以持久。你若出手時留心對方肩肘，便可看出下一招走向。',
      '慕容復|表哥|大燕': '表哥他……文武雙全，一心只想恢復大燕。他待我很好，可他的好，更像在掂量我這部活字典有多少用處。',
      '阿朱|阿紫|段正淳|段王爺': '阿朱和我最是要好，她總陪我說話、帶我看花；阿紫的性子卻太野，動不動就用毒。段王爺……他是我娘親的舊識，也是我和阿朱的父親，這話說來實在難為情。',
      '聚賢莊|蕭峰|喬峰': '聚賢莊的英雄帖發遍了江湖，人人都說蕭峰是契丹胡虜。可他到底是怎樣的人，我沒見過；我只知道，他的降龍十八掌使得堂堂正正，不像傳言裡那樣。',
      '琅嬛玉洞|武學活字典|書': '琅嬛玉洞裡藏著逍遙派與天下各家的武學；我不過是記性好，看過一遍便忘不了。可惜這些書上道理，我自個兒一點也練不來。',
    },
  },
  'a-zhu': {
    name: '阿朱', title: '慕容家侍女・易容千面',
    ids: ['a zhu', 'azhu', '阿朱', '阿朱姑娘', '易容'], gender: 'female', level: 70,
    desc: '慕容復家中侍女，實為段正淳與阮星竹之女。她容貌俏麗、笑語嫣然，一雙眼睛靈動狡黠；最擅易容之術，能以藥物與巧手裝扮成任何人，連聲音舉止都學得惟妙惟肖。她性情機靈善良，深愛蕭峰，最終為化解蕭峰與段家的仇怨，甘願捨身。',
    flags: ['nokill'],
    skills: { dodge: 90, force: 75, sword: 75, parry: 70, literate: 85, unarmed: 70 },
    enable: { force: 'force', dodge: 'dodge' },
    weapon: 'shuanger-dagger', wear: ['white-silk-veil', 'azhu-mask'],
    abilities: [
      { name: '易容千面', kind: 'busy', rounds: 2, chance: 0.18, msg: '$N身形一晃，竟換了一張面孔，$n心頭一凜，一時間竟分不清眼前是敵是友！' },
      { name: '燕子三抄水', kind: 'heal', amount: 0.12, below: 0.5, chance: 0.16, msg: '$N足尖輕點，像燕子掠水般繞了一圈，避開要害，氣息也穩住了。' },
    ],
    drops: [
      { item: 'azhu-mask', chance: 1 }, { item: 'shuanger-dagger', chance: 0.5 },
      { item: 'common/salve', chance: 0.45 },
    ],
    chat: { chance: 0.04, lines: ['*笑嘻嘻地扮了個鬼臉：「你猜我現在是誰？」', '易容之術，最難的不是換皮，是換心。', '蕭大哥若是不嫌棄，阿朱這輩子就跟著他。'] },
    ask: {
      '阿朱|易容|阿朱姑娘': '我叫阿朱，從小在慕容家長大。易容術是跟一位高人學的——戴上人皮面具，再學對方的語氣神態，就算是親人也未必認得出來。',
      '蕭峰|喬峰|蕭大哥': '蕭大哥是個頂天立地的大英雄，可江湖上的人都誤會他。他越是不肯為自己辯解，我心裡就越疼。',
      '聚賢莊|英雄帖|英雄宴': '聚賢莊廣發英雄帖，要天下人群起圍攻蕭大哥。我本想易容成別人混進去，可那裡高手如雲，只怕瞞不過去。',
      '阿紫|妹妹|段正淳': '阿紫是我妹妹，性子卻跟我完全不同；她從小在星宿派長大，學了一身毒功，也吃了不少苦。段王爺是我們的親爹，可他這輩子辜負的人太多了。',
      '慕容復|公子|表哥': '公子他待我恩重如山，可他的心裡只有大燕。我這條命是慕容家養大的，卻不能再替他做違心的事了。',
    },
  },
  'you-tanzhi': {
    name: '游坦之', title: '鐵面人・冰蠶毒掌',
    ids: ['you tanzhi', 'tanzhi', '游坦之', '鐵面人', '莊聚賢', '聚賢莊主'], gender: 'male', level: 260,
    desc: '聚賢莊游氏之後，昔日錦衣玉食的少爺。家破人亡後，他對阿紫又愛又懼，甘願戴上鐵面具受其驅使；後在無意間以冰蠶奇毒練成一身陰寒掌力，又習得《易筋經》，武功突飛猛進。他臉覆黑鐵面具，性情在癡情、自卑與狠戾之間擺盪；掌風所至，寒氣透骨，中者如墜冰窟。',
    flags: ['boss', 'spar'],
    skills: { unarmed: 260, parry: 255, dodge: 250, force: 260, 'bingcan-duzhang': 260, 'yijin-jing': 255 },
    enable: { unarmed: 'bingcan-duzhang', force: 'yijin-jing' },
    weapon: 'you-iron-claw', wear: ['you-iron-mask', 'dali-robe'],
    abilities: [
      { name: '冰蠶寒掌', kind: 'damage', mult: 3.1, chance: 0.15, charge: true, warn: '$N鐵面下發出低沉急促的喘息，雙掌之間慢慢凝起一層青白寒霜，地面竟結出細碎冰紋……', msg: '$N雙掌推出，冰蠶寒毒如冰河決堤般湧向$n的$l，寒氣所過，連經脈都像要被凍住！' },
      { name: '寒毒噬心', kind: 'aoe', mult: 1.9, chance: 0.11, msg: '$N周身寒氣暴漲，一聲嘶吼，冰蠶掌力向四周狂捲，逼得所有人不得不運功相抗！' },
      { name: '鐵面崩裂', kind: 'enrage', mult: 1.3, below: 0.3, once: true, chance: 1, msg: '$N鐵面下兩眼通紅，嘶聲道：「阿紫……阿紫！」冰蠶寒毒再無保留，猛然暴發！' },
    ],
    drops: [
      { item: 'bingcan-manual', chance: 1 }, { item: 'you-iron-mask', chance: 1 }, { item: 'you-iron-claw', chance: 0.4 },
      { item: 'common/neili-pill', chance: 0.45 }, { item: 'common/jindan-pill', chance: 0.05 },
    ],
    chat: { chance: 0.04, lines: ['*鐵面下傳來壓抑的喘息，半晌才擠出一句：「阿紫……你在哪……」', '我變成這副模樣，都是為了她。', '冰蠶咬過的痛，一輩子都忘不了。'] },
    ask: {
      '游坦之|鐵面人|莊聚賢|鐵面具': '我叫游坦之……不，現在大家都叫我鐵面人、莊聚賢。這張鐵面具是阿紫給我戴上的，摘不下來了。',
      '冰蠶毒掌|冰蠶|寒毒': '冰蠶是天下至寒至毒之物，被它咬過的人本該經脈盡斷而亡；可我不知怎的，竟把這股寒毒化入掌力，變成冰蠶毒掌。出掌時寒氣透骨，中者如墜冰窟。',
      '阿紫|星宿|聚賢莊': '阿紫她……待我很壞，可我這條命是她救的。她要我做什麼，我便做什麼；就算她要我殺人，我也認了。',
      '易筋經|少林|神足經': '我在少林寺偷學了一點《易筋經》的法門，又得高人指點，才把冰蠶寒毒壓住。這門內功博大精深，我練得似是而非，可力氣卻大了許多。',
      '聚賢莊|蕭峰|英雄宴': '聚賢莊是我家，卻被蕭峰鬧得家破人亡。英雄帖發出去那天，我站在莊門前，看著一個又一個豪傑進來——後來，我連自己是誰都記不清了。',
    },
  },
  'mu-wanqing': {
    name: '木婉清', title: '香藥叉・黑紗少女',
    ids: ['mu wanqing', 'wanqing', '木婉清', '婉清', '香藥叉', '黑紗少女'], gender: 'female', level: 155,
    desc: '「修羅刀」秦紅棉之女，實為段正淳之女。她自幼隨母隱居幽谷，以黑紗蒙面，養成一張冷若冰霜的性子；她發誓第一個揭開她面紗的男子，她不是殺了他，便是嫁給他。她騎黑玫瑰、使袖箭與短劍，出手潑辣果決，人稱「香藥叉」。',
    flags: ['spar'],
    skills: { sword: 155, dodge: 160, force: 150, parry: 150, unarmed: 150, blade: 150 },
    enable: { sword: 'sword', parry: 'sword', force: 'force', dodge: 'dodge' },
    weapon: 'crystal-dagger', wear: ['xingxiu-garb', 'yuanshan-black-mask'],
    abilities: [
      { name: '袖箭連珠', kind: 'multi', hits: 3, mult: 0.9, chance: 0.14, msg: '$N手腕一翻，袖中連珠箭激射而出，三點寒星成品字形直奔$n的$l！' },
      { name: '修羅刀法', kind: 'damage', mult: 2.5, chance: 0.14, msg: '$N$w斜削而出，刀勢凌厲如修羅夜叉，逼得$n連退數步！' },
    ],
    drops: [
      { item: 'muwanqing-dart', chance: 1 }, { item: 'crystal-dagger', chance: 0.5 },
      { item: 'common/neili-pill', chance: 0.35 }, { item: 'common/salve', chance: 0.4 },
    ],
    chat: { chance: 0.04, lines: ['*黑紗下露出一雙冷冽的眼睛：「再看，挖了你的眼珠子。」', '第一個見我容貌的男人，不是死，就是我的丈夫。', '娘親說，天下男人沒一個好東西。'] },
    ask: {
      '木婉清|婉清|香藥叉|黑紗': '我叫木婉清，人稱香藥叉。我娘教我，女子在外不可輕信男子；第一個揭開我面紗的人，我一輩子都不會放過他。',
      '段正淳|爹|王夫人|秦紅棉': '段正淳……他是我娘念念不忘的人，也是我爹。可他一生處處留情，傷了多少女子的心？我木婉清不稀罕這樣的爹。',
      '段譽|段公子|鍾靈': '段譽那獃子傻裡傻氣，身為大理世子卻半點架子也沒有。他看我的眼神與旁人不同，可我……我還沒想明白。',
      '袖箭|修羅刀|武功': '我的袖箭淬了毒，見血封喉；修羅刀法是娘親教我的，出手就要取人性命。你若與我切磋，可別怪我刀下無情。',
      '曼陀山莊|王語嫣|聚賢莊': '曼陀山莊那個王姑娘，生得倒像個神仙，只可惜心裡只有她表哥。聚賢莊最近廣發英雄帖，江湖上怕是要出大事。',
    },
  },
  'zhong-ling': {
    name: '鍾靈', title: '萬劫谷大小姐・閃電貂主人',
    ids: ['zhong ling', 'zhongling', '鍾靈', '靈兒', '萬劫谷', '閃電貂'], gender: 'female', level: 110,
    desc: '萬劫谷谷主鍾萬仇與「俏藥叉」甘寶寶之女，實為段正淳之女。她十四五歲模樣，生得天真爛漫、笑語如鈴，最愛帶著寵物「閃電貂」四處玩耍。那隻小貂來去如電、牙帶劇毒，是她最好的玩伴；她自個兒武功不高，卻機靈膽大，誰也捨不得真傷她。',
    flags: ['spar'],
    skills: { dodge: 118, unarmed: 112, force: 108, parry: 108, 'wudu-force': 110, sword: 105 },
    enable: { unarmed: 'unarmed', parry: 'unarmed', force: 'wudu-force', dodge: 'dodge' },
    weapon: 'shuanger-dagger', wear: ['xingxiu-garb', 'zhongling-bell'],
    abilities: [
      { name: '閃電貂襲', kind: 'damage', mult: 2.3, chance: 0.16, msg: '$N一聲呼哨，一道白影如閃電般自她袖中竄出，$n只覺肩頭一痛，閃電貂已咬了一口！' },
      { name: '鍾靈毓秀', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N笑嘻嘻地一閃，$n的攻勢落了空，耳邊還響著她清脆的笑聲：「大笨牛，抓不到我！」' },
    ],
    drops: [
      { item: 'zhongling-bell', chance: 1 }, { item: 'shuanger-dagger', chance: 0.5 },
      { item: 'common/salve', chance: 0.45 }, { item: 'common/neili-pill', chance: 0.3 },
    ],
    chat: { chance: 0.04, lines: ['*笑嘻嘻地逗著肩上的閃電貂：「閃電，別咬他，他還沒請我們吃糖呢！」', '娘親說不許我跑太遠，可是萬劫谷外面好好玩！', '段譽哥哥跑到哪裡去了？他一走，都沒人陪我說話了。'] },
    ask: {
      '鍾靈|靈兒|閃電貂|萬劫谷': '我叫鍾靈，這裡是萬劫谷，我爹爹是谷主鍾萬仇！這隻小貂叫閃電，最聽我的話，你別看牠小小一隻，牙上可帶毒呢。',
      '段譽|段公子|哥哥': '段譽哥哥傻呼呼的，可是人很好，他陪我玩、給我講故事。他後來被壞人抓走了，我正想找人去救他呢。',
      '甘寶寶|娘親|鍾萬仇|段正淳': '娘親最疼我，爹爹卻整天凶巴巴的。娘親偶爾會對著一朵茶花發呆，嘴裡唸著「段正淳」三個字；那個段王爺，是不是就是段譽哥哥的爹爹？',
      '聚賢莊|英雄帖|阿紫': '最近江湖上都在傳聚賢莊的英雄帖，聽說連阿紫姐姐也要去。阿紫姐姐用毒好厲害，我可不敢惹她。',
    },
  },
  'duan-zhengchun': {
    name: '段正淳', title: '大理鎮南王・五羅輕煙',
    ids: ['duan zhengchun', 'zhengchun', '段正淳', '鎮南王', '段王爺', '大理王爺'], gender: 'male', level: 200,
    desc: '大理國皇帝段正明之弟，封鎮南王。他面容俊雅、風度翩翩，一身錦袍佩玉，言談間溫文多情；他一生處處留情，對每一個女子都是真心，卻也因此負了許多人。他武功得自家傳一陽指，指力雄渾純正，又自創「五羅輕煙」掌法，飄忽如煙、專攻要害。',
    flags: ['boss', 'spar'],
    skills: { unarmed: 200, parry: 200, force: 200, dodge: 195, 'yiyang-zhi': 200 },
    enable: { unarmed: 'yiyang-zhi', parry: 'yiyang-zhi', force: 'force' },
    weapon: 'dali-weapon', wear: ['dali-robe', 'duan-wang-pendant'],
    abilities: [
      { name: '一陽指', kind: 'damage', mult: 2.9, chance: 0.15, msg: '$N食指一伸，一陽指力如日初升，一道溫醇卻雄渾的指風破空點向$n的$l！' },
      { name: '五羅輕煙', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N掌影飄忽如煙，五道掌風似有若無地罩向$n周身大穴，$n一時竟不知該防哪一處！' },
      { name: '鎮南王威儀', kind: 'enrage', mult: 1.25, below: 0.35, once: true, chance: 1, msg: '$N理了理錦袍，神色轉肅：「本王無意傷人，但若逼到這一步，休怪一陽指無情！」' },
    ],
    drops: [
      { item: 'duan-wang-pendant', chance: 1 }, { item: 'yiyang-zhi-manual', chance: 0.3 },
      { item: 'common/neili-pill', chance: 0.45 }, { item: 'common/jindan-pill', chance: 0.05 },
    ],
    chat: { chance: 0.04, lines: ['*輕撫腰間玉佩，目光溫柔而悠遠：「寶寶、紅棉、星竹……你們都還好嗎？」', '譽兒，為父這一生最對不起的，便是你娘。', '一陽指功夫，須得心存正氣，方能發揮威力。'] },
    ask: {
      '段正淳|鎮南王|段王爺|大理': '本王段正淳，大理鎮南王。皇兄治理大理，我打理王府與江湖上的事；你若有難，報上大理的名號，總有人照應。',
      '一陽指|五羅輕煙|大理段氏': '一陽指是大理段氏家傳絕學，指力雄渾純正，既可克敵，亦可療傷；五羅輕煙則是我自創的掌法，重在飄忽不定，攻其不備。',
      '王語嫣|王夫人|曼陀山莊': '語嫣那孩子……是我與阿蘿的女兒。我虧欠她們母女太多，她不肯認我，也是應該的。她在曼陀山莊過得好，我便安心了。',
      '阿朱|阿紫|阮星竹': '阿朱、阿紫，都是星竹替我生的女兒。阿朱懂事貼心，阿紫卻在星宿派學了一身邪氣……我這做父親的，實在無顏見她們。',
      '木婉清|秦紅棉|鍾靈|甘寶寶': '紅棉的脾氣最烈，寶寶卻最溫柔；婉清像她娘，鍾靈那丫頭卻半點不像。唉，情之一字，誤了我半生，也誤了她們。',
      '聚賢莊|蕭峰|英雄宴': '聚賢莊的英雄帖發到大理，我也收到了。蕭峰是不是契丹人，我不在乎；我只在乎他是不是條光明磊落的漢子。',
    },
  },
  'a-zi': {
    name: '阿紫', title: '星宿派弟子・紫衣毒女',
    ids: ['a zi', 'azi', '阿紫', '紫衣', '阿紫姑娘'], gender: 'female', level: 110,
    desc: '段正淳與阮星竹之女，阿朱之妹。她自幼流落星宿派，拜丁春秋為師，學了一身用毒與化功大法的邪門功夫；一張俏臉明艷動人，心腸卻刁鑽狠辣，喜怒無常。她對姊姊阿朱又妒又羨，對游坦之呼來喝去，卻又在不知不覺間把這個戴著鐵面具的傻子放在了心上。腰間掛著一串星宿毒鈴，走路時叮叮作響。',
    flags: ['spar'],
    skills: { unarmed: 112, parry: 108, dodge: 115, force: 110, 'wudu-force': 110, 'xingxiu-fushi-zhang': 110, 'huagong-dafa': 105 },
    enable: { unarmed: 'xingxiu-fushi-zhang', parry: 'xingxiu-fushi-zhang', force: 'wudu-force' },
    weapon: 'xingxiu-weapon', wear: ['xingxiu-poison-robe'],
    abilities: [
      { name: '腐屍毒掌', kind: 'damage', mult: 2.35, chance: 0.15, msg: '$N掌心泛起一層碧綠毒氣，星宿「腐屍毒掌」拍向$n的$l，掌風未至已腥臭刺鼻！' },
      { name: '毒砂迷目', kind: 'busy', rounds: 2, chance: 0.13, msg: '$N手腕一揚，一把星宿毒砂劈面撒出，$n眼前一花、呼吸一窒，招式頓時亂了！' },
      { name: '化功大法', kind: 'aoe', mult: 1.55, chance: 0.09, msg: '$N五指虛張，化功大法順著掌風散出，四周$n只覺真氣一洩，說不出的難受！' },
    ],
    drops: [
      { item: 'azi-bell', chance: 1 }, { item: 'xingxiu-weapon', chance: 0.5 },
      { item: 'w-xiake/xingxiu-manual', chance: 0.2 }, { item: 'common/salve', chance: 0.4 },
    ],
    chat: { chance: 0.04, lines: ['*晃了晃腰間毒鈴，甜甜一笑：「你猜這鈴上淬的是什麼毒？」', '姊姊什麼都比我好，連蕭峰那樣的大英雄都只喜歡她。', '游坦之那傻子，叫他往東他不敢往西；哼，可他若真死了，我……我才不在乎呢。'] },
    ask: {
      '阿紫|星宿派|紫衣': '我叫阿紫，是星宿老仙丁春秋的弟子。星宿派的規矩嘛，誰的本事大誰就當師兄；毒藥、暗器、化功大法，我可樣樣都學了個全。',
      '阿朱|姊姊|蕭峰': '阿朱是我姊姊，從小我們就分開了。她運氣好，人人都疼她；連蕭峰那樣的大英雄，心裡也只有她一個。哼，我有哪點比不上她？',
      '游坦之|鐵面人|傻子': '游坦之？那個戴著鐵面具的傻子，我說什麼他就做什麼。我讓他往東他不敢往西，讓他跳崖他也不會猶豫……可他有時候看著我的眼神，怪讓人心煩的。',
      '段正淳|爹爹|阮星竹': '段正淳是我爹爹？他這輩子認的女兒可多了，輪到我的時候，怕是連名字都記不住。娘親還傻傻地等著他，我才不稀罕。',
      '聚賢莊|英雄帖|毒': '聚賢莊的英雄帖？我當然要去湊熱鬧。那莊子裡的人個個自稱英雄，我讓閃電貂……哦不，讓我的毒粉試試他們的斤兩。',
    },
  },
};

const ROOMS = {
  'guangming-altar': {
    name: '光明頂・明教總壇',
    desc: '穿過聖火廳南面的石階，眼前豁然開朗：一座依山而建的議事總壇立在雲海之上，正中火壇燃著不滅聖火，兩側石壁刻滿歷代明教教主與法王的名諱。壇前群雄肅立，白眉鷹王殷天正、紫衫龍王黛綺絲、郡主趙敏、小昭、殷離與丐幫陳友諒各據一方；汝陽王府的玄冥二老鹿杖客、鶴筆翁奉郡主之命抱臂立於壇側，空氣中既有聖火的暖意，也有一股山雨欲來的緊張。北面回聖火廳，西面山道通往武當山紫霄宮。',
    exits: { north: 'guangming-top', west: 'wudang-zixiao' },
    flags: ['safe', 'outdoor'],
    spawns: [
      { npc: 'yin-tianzheng', max: 1 }, { npc: 'zhao-min', max: 1 }, { npc: 'xiao-zhao', max: 1 },
      { npc: 'yin-li', max: 1 }, { npc: 'dai-qisi', max: 1 }, { npc: 'chen-youliang', max: 1 },
      { npc: 'xuanming-erlao', max: 1 },
    ],
    details: {
      '聖火|火壇|不滅聖火': '火壇中的火焰不知燒了多少年，風吹不熄、雨澆不滅；壇邊石壁上刻著「生亦何歡，死亦何苦」八個古篆。',
      '議事|石壁|名諱|明教': '兩側石壁刻著明教歷代教主與四大法王之名，歲月侵蝕了些筆畫，卻仍看得出當年的鋒芒。',
    },
  },
  'wudang-zixiao': {
    name: '武當山・紫霄宮',
    desc: '武當山紫霄峰上，紫霄宮的灰瓦飛簷掩映在蒼松翠柏之間，山風送來隱隱鐘聲。宮前石階潔淨無塵，殿內真武神像垂目而坐，香爐青煙筆直上升。宋遠橋一身青灰道袍負手立在殿前，神色沉穩；他身後是太極劍意流轉的青石廣場。東面山道回光明頂總壇，南面下行通往峨嵋金頂。',
    exits: { east: 'guangming-altar', south: 'emei-summit' },
    flags: ['safe', 'outdoor'],
    spawns: [{ npc: 'song-yuanqiao', max: 1 }],
    details: {
      '紫霄|真武|太極': '紫霄宮供奉真武大帝，殿前地面以黑白石子排出太極圖樣；據說張三丰當年便是在這廣場上演練出太極劍。',
      '松柏|解劍岩|山門': '宮外松柏蒼翠，山門旁立著一塊「解劍岩」，凡上武當者皆須在此解下兵刃，以表對真武大帝的敬意。',
    },
  },
  'emei-summit': {
    name: '峨嵋金頂・清修台',
    desc: '峨嵋山金頂高出雲表，四面八方皆是翻湧的雲海，遠處佛光時隱時現。金頂上一座古樸的峨嵋殿宇靜靜矗立，殿前石台被歲月磨得光滑如鏡；周芷若一襲素色峨嵋戰袍立在崖邊，手中清霜劍映著天光。山風吹動她的衣袂，也吹散了崖邊的薄霧。北面山道回武當山紫霄宮。',
    exits: { north: 'wudang-zixiao' },
    flags: ['safe', 'outdoor'],
    spawns: [{ npc: 'zhou-zhiruo', max: 1 }],
    details: {
      '金頂|佛光|雲海': '金頂日出時，雲海翻湧如金色波濤；若機緣巧合，還能在崖邊看見一圈七彩佛光將人影映在雲幕之上。',
      '峨嵋|清修|劍陣': '殿前石台刻著峨嵋劍陣的步位，據說是郭襄女俠所留；石縫中還生著幾株峨嵋特產的雪參。',
    },
  },
  'mantuo-villa': {
    name: '曼陀山莊',
    desc: '曼陀山莊隱在雲霧繚繞的山坳裡，白牆黛瓦、曲徑通幽，莊前莊後開滿了各色茶花，紅白相間如雲霞落地。莊內隱約可見一間藏書樓，樓前石階上立著一位白衣少女王語嫣，正對著一株茶花出神；鎮南王段正淳與黑紗蒙面的木婉清也在此間。東北面山徑回大理城，南面小徑通往燕子塢。',
    exits: { northeast: 'dali-city', south: 'yanziwu' },
    flags: ['safe', 'outdoor'],
    spawns: [{ npc: 'wang-yuyan', max: 1 }, { npc: 'duan-zhengchun', max: 1 }, { npc: 'mu-wanqing', max: 1 }],
    details: {
      '茶花|曼陀羅|花圃': '莊前花圃種著上百株茶花，其中一株同一枝上開出紅白兩色，花瓣層層疊疊，正是王夫人最心愛的「十八學士」。',
      '玉像|琅嬛|藏書樓': '藏書樓深處供著一尊與王語嫣容貌相似的玉像，樓中書架上堆滿了各派武學典籍，正是琅嬛玉洞的抄本。',
    },
  },
  'yanziwu': {
    name: '燕子塢',
    desc: '幾間水榭錯落搭在碧波之上，正是慕容家的「燕子塢」。水面上荷葉田田，微風過處送来陣陣荷香；水榭欄杆上繫著一葉扁舟，岸邊柳枝低垂如簾。阿朱正坐在水榭裡整理易容藥物，鍾靈帶著閃電貂在岸邊追逐蜻蜓；水榭中隱約傳來琴聲。北面小徑通往曼陀山莊，東面石橋通往聚賢莊。',
    exits: { north: 'mantuo-villa', east: 'juxian-zhuang' },
    flags: ['safe', 'outdoor'],
    spawns: [{ npc: 'a-zhu', max: 1 }, { npc: 'zhong-ling', max: 1 }],
    details: {
      '聽香水榭|水榭|琴韻': '水榭中擺著一張古琴，琴弦上還留著餘音；據說慕容復常在這裡撫琴，阿朱便在一旁靜靜聽著。',
      '易容|面具|藥箱': '阿朱的藥箱裡整齊放著許多人皮面具與瓶瓶罐罐，每一張面具都做得栩栩如生，連眉梢的痣都一模一樣。',
    },
  },
  'juxian-zhuang': {
    name: '聚賢莊',
    desc: '聚賢莊的朱漆大門敞開，門前石獅子威風凜凜，門楣上「聚賢莊」三個金字在日光下閃閃發亮。莊內大廳寬闊，牆上掛滿了各門各派的賀匾；大廳中央一口大鍋正冒著熱氣，四周卻隱隱透著劍拔弩張之氣。鐵面人游坦之默然立在廳角，阿紫把玩著腰間毒鈴，笑吟吟地打量來客。西面石橋回燕子塢。',
    exits: { west: 'yanziwu' },
    flags: ['safe', 'outdoor'],
    spawns: [{ npc: 'you-tanzhi', max: 1 }, { npc: 'a-zi', max: 1 }],
    details: {
      '英雄帖|聚賢|廳堂': '大廳供桌上堆著一疊燙金英雄帖，帖上墨跡猶新；牆邊兵器架上插滿了各路豪傑留下的兵刃。',
      '冰蠶|寒氣|鐵面': '廳角石柱旁凝著一層薄薄白霜，靠近便覺寒氣刺骨；游坦之的鐵面具在燈下泛著幽光，面具下不時傳出壓抑的喘息。',
    },
  },
};

// 接在既有房間的新出口：[parent, parentDir, child, childDir, parentDescAppend]
const LINKS = [
  ['guangming-top', 'south', 'guangming-altar', 'north', '南面石階通往明教總壇。'],
  ['dali-city', 'southwest', 'mantuo-villa', 'northeast', '西南的茶花山徑通往曼陀山莊。'],
];

const STORIES = [
  {
    id: 'w-xiake-yitian', title: '倚天屠龍記・光明頂之約', giver: 'w-xiake/song-yuanqiao',
    topic: '光明頂|六大派|成崑|倚天', min: 120, levels: '120–280',
    intro: '宋遠橋負手立於紫霄宮前，神色凝重：「六大派圍攻光明頂，貧道越想越覺不對勁。峨嵋周姑娘傳來消息，說幕後有人挑撥，與少林圓真——也就是成崑——脫不了干係。你先去峨嵋金頂問問周姑娘，再下光明頂總壇查探；那裡的玄冥二老與丐幫陳友諒，恐怕都不是善類。」',
    steps: [
      {
        title: '金頂問故', desc: '從武當山・紫霄宮往南到峨嵋金頂，向「周芷若」打聽六大派圍攻光明頂與成崑的內情（ask 周芷若 about 成崑）。',
        goal: { type: 'ask', npc: 'w-xiake/zhou-zhiruo', topic: '成崑|光明頂|峨嵋' },
        done: '周芷若秀眉微蹙：「成崑武功高深，心機更深。他化名圓真，挑動六大派與明教相爭，想從中取利。你往光明頂總壇去，趙敏郡主或許知道他的密約。」',
        reward: { exp: 18000, pot: 6000, gold: 5000 },
      },
      {
        title: '總壇查探', desc: '從峨嵋金頂往北回武當，再往東經光明頂總壇的議事廳；進入「光明頂・明教總壇」（enter 光明頂總壇），查看六大派與明教對峙的實情。',
        goal: { type: 'enter', room: 'w-xiake/guangming-altar' },
        done: '總壇上聖火獵獵，殷天正白眉緊鎖，黛綺絲冷眼旁觀；趙敏卻含笑望向你，手中轉著一柄珠花，似早有話要說。',
        reward: { exp: 20000, pot: 6000, gold: 5000 },
      },
      {
        title: '郡主密函', desc: '在光明頂總壇向「趙敏」詢問成崑與玄冥二老的密約（ask 趙敏 about 成崑）。她會交給你一封「倚天密函」。',
        goal: { type: 'ask', npc: 'w-xiake/zhao-min', topic: '成崑|密約|玄冥二老|倚天劍' },
        done: '趙敏將一封壓著王府火漆的密函塞進你手裡，似笑非笑：「拿去給宋大俠。至於玄冥二老……你若能過他們那一關，再來跟我說謝謝。」',
        reward: { exp: 22000, pot: 7000, gold: 6000, items: ['w-xiake/yitian-secret-order'] },
      },
      {
        title: '密函在手', desc: '確認「倚天密函」已在身上（collect 倚天密函）；若沒有，回到總壇再向趙敏問一次。',
        goal: { type: 'collect', item: 'w-xiake/yitian-secret-order', count: 1 },
        done: '密函封口的火漆完好無損，上面壓著汝陽王府的鷹紋；裡面除了成崑與玄冥二老的書信，還有一張光明頂的布防圖。',
        reward: { exp: 8000, pot: 3000, gold: 2000 },
      },
      {
        title: '玄冥攔路', desc: '在光明頂總壇與玄冥二老（鹿杖客、鶴筆翁）切磋，擊敗他們的玄冥神掌（duel 玄冥二老／fight 玄冥二老；切磋檢定，不必殺人）。',
        goal: { type: 'duel', target: 'w-xiake/xuanming-erlao', count: 1 },
        done: '玄冥二老寒掌被破，雙雙退開數步。鹿杖客抹了把冷汗：「好小子……罷了，今日算我們兄弟栽了！」',
        reward: { exp: 45000, pot: 15000, gold: 12000 },
      },
      {
        title: '紫霄覆命', desc: '帶著倚天密函從光明頂總壇往西到武當山・紫霄宮，把密函交給「宋遠橋」（give 倚天密函 to 宋遠橋）。',
        goal: { type: 'give', npc: 'w-xiake/song-yuanqiao', item: 'w-xiake/yitian-secret-order' },
        done: '宋遠橋展開密函細讀，長嘆一聲：「成崑好深的算計！有了這封密函，六大派便不至於再被蒙蔽。少俠，武當欠你一份人情。」',
        reward: { exp: 60000, pot: 20000, gold: 18000, title: '光明頂之約', items: ['w-xiake/jiuyang-sutra', 'w-xiake/zhaomin-hairpin'] },
      },
    ],
    finale: '武當紫霄宮的鐘聲在山間迴盪，六大派與明教的誤會終於有了轉圜的餘地。光明頂上聖火仍舊不滅，而那個躲在少林僧袍底下的成崑，也該為自己的算計付出代價了。',
    thanks: '宋遠橋將密函收入袖中，對你深深一揖：「武當山門，永遠為少俠敞開。」',
  },
  {
    id: 'w-xiake-tianlong', title: '天龍八部・聚賢莊風雲', giver: 'w-xiake/wang-yuyan',
    topic: '聚賢莊|蕭峰|天龍|阿朱', min: 100, levels: '100–280',
    intro: '曼陀山莊的茶花樹下，王語嫣輕聲開口：「聚賢莊廣發英雄帖，天下英雄都要去圍攻蕭峰。可我聽說，蕭峰的結義兄弟游坦之也在莊中，還練成了冰蠶毒掌。阿朱姐姐最清楚聚賢莊的布置，你先去燕子塢問問她；若能化解這場干戈，或許能少死許多人。」',
    steps: [
      {
        title: '燕子塢問易容', desc: '從曼陀山莊往南到燕子塢，向「阿朱」打聽聚賢莊英雄帖與蕭峰的事（ask 阿朱 about 聚賢莊）。',
        goal: { type: 'ask', npc: 'w-xiake/a-zhu', topic: '聚賢莊|蕭峰|易容' },
        done: '阿朱放下手中的人皮面具，嘆道：「聚賢莊的請帖是我親眼見到的。莊裡如今最厲害的不是那些所謂英雄，而是戴上鐵面具的游坦之；他練了冰蠶毒掌，寒毒入骨。還有我妹妹阿紫，也在莊裡。」',
        reward: { exp: 16000, pot: 5000, gold: 4000 },
      },
      {
        title: '聚賢莊赴宴', desc: '從燕子塢往東過石橋，進入「聚賢莊」（enter 聚賢莊）；大廳裡人聲鼎沸，暗藏殺機。',
        goal: { type: 'enter', room: 'w-xiake/juxian-zhuang' },
        done: '聚賢莊大廳裡，各路豪傑按刀而坐，人人臉上都寫著「除魔衛道」四個字；角落裡，一張黑鐵面具在燈影下泛著幽光。',
        reward: { exp: 18000, pot: 5000, gold: 4000 },
      },
      {
        title: '紫衣毒女', desc: '在聚賢莊向「阿紫」打聽游坦之與冰蠶毒掌的弱點（ask 阿紫 about 游坦之）。她會把一張「聚賢帖」丟給你。',
        goal: { type: 'ask', npc: 'w-xiake/a-zi', topic: '游坦之|冰蠶|聚賢莊' },
        done: '阿紫晃了晃腰間毒鈴，笑得狡黠：「游坦之那傻子，最怕別人說他面具下的臉見不得人；他一發怒，寒氣就亂。這張聚賢帖你拿去，待會兒可別忘了替我教訓他。」',
        reward: { exp: 20000, pot: 6000, gold: 5000, items: ['w-xiake/juxian-invitation'] },
      },
      {
        title: '英雄帖', desc: '確認「聚賢帖」已在身上（collect 聚賢帖）；若沒有，再向阿紫要一次。',
        goal: { type: 'collect', item: 'w-xiake/juxian-invitation', count: 1 },
        done: '聚賢帖上燙金的大字在燈下發亮，帖背那行朱筆小字卻寫得觸目驚心：凡與蕭峰有舊者，皆在受邀之列。',
        reward: { exp: 8000, pot: 2500, gold: 2000 },
      },
      {
        title: '鐵面冰蠶', desc: '在聚賢莊與鐵面人「游坦之」切磋，破他的冰蠶毒掌（duel 游坦之／fight 游坦之；切磋檢定，不必殺人）。',
        goal: { type: 'duel', target: 'w-xiake/you-tanzhi', count: 1 },
        done: '游坦之的鐵面具下傳來急促喘息，雙掌寒氣漸散。他退到廳角，喃喃道：「阿紫……我輸了……」',
        reward: { exp: 50000, pot: 16000, gold: 12000 },
      },
      {
        title: '曼陀覆命', desc: '帶著聚賢帖從聚賢莊往西到燕子塢，再往北回曼陀山莊，把聚賢帖交給「王語嫣」（give 聚賢帖 to 王語嫣）。',
        goal: { type: 'give', npc: 'w-xiake/wang-yuyan', item: 'w-xiake/juxian-invitation' },
        done: '王語嫣接過聚賢帖，輕聲道：「多謝你。游坦之的冰蠶毒掌被你破去，聚賢莊這場血戰或許能少流些血。這部《冰蠶毒掌秘笈》，你留著吧；也算物歸原主。」',
        reward: { exp: 60000, pot: 20000, gold: 18000, title: '聚賢破局', items: ['w-xiake/bingcan-manual', 'w-xiake/duan-wang-pendant'] },
      },
    ],
    finale: '聚賢莊的英雄宴終究沒有釀成血海。游坦之抱著鐵面具坐在門檻上，阿紫難得沒有笑他；燕子塢的荷風吹過水榭，阿朱輕輕把一張新的人皮面具收進藥箱。',
    thanks: '王語嫣將聚賢帖夾進琅嬛札記，輕聲道：「這江湖上的武功，若都用來護人而不是殺人，該多好。」',
  },
];

const CHENGKUN_ASKS = {
  '成崑|成昆|圓真|混元霹靂手|老僧': '老衲圓真，俗名成昆，江湖人稱混元霹靂手。你既尋到這秘道裡來，想必已猜到六大派圍攻光明頂的真正推手是誰。',
  '光明頂|六大派|圍攻|明教': '明教並非魔教，可它勢力太大、教主太強，六大派早就忌憚。老衲不過在他們耳邊輕輕說了幾句話，便叫他們心甘情願替我火中取栗。',
  '謝遜|滅門|空見|血仇': '謝遜殺我妻兒、滅我滿門，此仇不共戴天！空見那老禿驢妄想以慈悲化解，卻不知有些仇，只有血才能洗清。',
  '九陽神功|乾坤大挪移|秘道': '張無忌那小子在秘道裡得了乾坤大挪移，又練成九陽神功，倒壞了老衲不少算計。可惜他宅心仁厚，終究成不了大事。',
  '趙敏|玄冥二老|王府': '汝陽王府的趙敏郡主是個聰明人，玄冥二老是她臂助。老衲與他們不過各取所需：她要中原武林，我要明教與謝遜的命。',
};

const ZHANGWUJI_ASK = {
  '成崑|成昆|圓真|混元霹靂手': '成崑化名圓真躲在聖火廳底下的秘道裡，他才是挑動六大派圍攻光明頂的幕後黑手。此人混元霹靂手與幻陰指都極陰毒，你若下秘道，務必小心。',
};

function addLink(zone, parent, pdir, child, cdir, descAppend) {
  const pr = zone.rooms[parent];
  const cr = zone.rooms[child];
  if (!pr || !cr) return;
  pr.exits ||= {};
  cr.exits ||= {};
  if (!pr.exits[pdir]) pr.exits[pdir] = child;
  if (!cr.exits[cdir]) cr.exits[cdir] = parent;
  if (descAppend && typeof pr.desc === 'string' && !pr.desc.includes(descAppend)) pr.desc += descAppend;
}

export function applyJinyongYitian(zone) {
  if (!zone || typeof zone !== 'object') return zone;
  // jinyong-extra 也會在 w-jianghu 載入；本模組的倚天／天龍內容只屬於 w-xiake。
  if (zone.id !== 'w-xiake') return zone;
  zone.items ||= {};
  zone.npcs ||= {};
  zone.rooms ||= {};
  zone.stories ||= [];

  // 1. 新物品（只加不覆蓋；既有 yitian-sword／shenghuo-ling 等沿用以避免重複）
  for (const [k, it] of Object.entries(ITEMS)) if (!zone.items[k]) zone.items[k] = it;

  // 2. 新人物（全部 w-xiake/<key>；只加不覆蓋）
  for (const [k, npc] of Object.entries(NPCS)) if (!zone.npcs[k]) zone.npcs[k] = npc;

  // 3. 6 間新房間（光明頂總壇、武當紫霄宮、峨嵋金頂・清修台、曼陀山莊、燕子塢、聚賢莊）
  for (const [k, r] of Object.entries(ROOMS)) if (!zone.rooms[k]) zone.rooms[k] = r;

  // 4. 新出口（接在既有 guangming-top／dali-city；不覆蓋既有出口）
  for (const [parent, pdir, child, cdir, descAppend] of LINKS) addLink(zone, parent, pdir, child, cdir, descAppend);

  // 5. 校正既有成昆 → 成崑 L260（id 不變，v6 的 kill('cheng-kun') 仍可完成）
  const ck = zone.npcs['cheng-kun'];
  if (ck) {
    ck.name = '成崑';
    ck.title = '混元霹靂手・化名圓真';
    ck.ids = [...new Set([...(ck.ids || []), '成昆', '成崑', '圓真', '混元霹靂手', '老僧'])];
    ck.level = 260;
    ck.skills ||= {};
    for (const k of Object.keys(ck.skills)) ck.skills[k] = 260;
    ck.flags = [...new Set([...(ck.flags || []), 'boss', 'spar'])];
    ck.abilities ||= [];
    if (!ck.abilities.some((a) => a.name === '混元一氣')) {
      ck.abilities.push({
        name: '混元一氣', kind: 'damage', mult: 3.2, chance: 0.12, charge: true,
        warn: '$N雙手合十，周身僧袍無風自鼓，一股混元真氣在掌心缓缓凝聚，秘道石壁竟震落陣陣灰塵……',
        msg: '$N雙掌一分，混元一氣如雷霆炸響，磅礡掌力直轟$n的$l！',
      });
    }
    ck.drops ||= [];
    if (!ck.drops.some((d) => d.item === 'chengkun-token')) ck.drops.unshift({ item: 'chengkun-token', chance: 1 });
    if (!ck.drops.some((d) => d.item === 'shenghuo-ling')) ck.drops.push({ item: 'shenghuo-ling', chance: 0.2 });
    ck.ask = { ...CHENGKUN_ASKS, ...(ck.ask || {}) };
    if (!ck.gold) ck.gold = [800, 2000];
  }
  // 張無忌的 ask 補上「成崑」別名，避免玩家用新字問不到。
  const zwj = zone.npcs['zhang-wuji'];
  if (zwj) {
    zwj.ask ||= {};
    for (const [topic, ans] of Object.entries(ZHANGWUJI_ASK)) if (!(topic in zwj.ask)) zwj.ask[topic] = ans;
  }

  // 6. 兩條新支線（目標全故事唯一：玄冥二老、游坦之）
  for (const st of STORIES) {
    if (!zone.stories.some((s) => s && s.id === st.id)) zone.stories.push(st);
  }

  // 成崑（既有成昆）補上武器與絕招，讓 T6 幕後反派有完整戰鬥資料。
  const chengkun = zone.npcs['cheng-kun'];
  if (chengkun) {
    if (!chengkun.weapon) chengkun.weapon = 'common/steel-sword';
    if (!(chengkun.abilities || []).length) {
      chengkun.abilities = [
        { name: '混元霹靂掌', kind: 'damage', mult: 2.85, chance: 0.16, msg: '$N掌心泛起一層紫黑氣勁，混元霹靂掌帶著雷鳴般的破空聲直取$n的$l！' },
        { name: '幻陰指', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N指風陰寒無聲，一式幻陰指點向$n的$l，$n只覺經脈一麻，一時提不起氣力！' },
      ];
    }
  }
  return zone;
}

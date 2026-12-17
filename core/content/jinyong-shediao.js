// 金庸補遺：射鵰英雄傳／神鵰俠侶／笑傲江湖（v86）。
// 由 jinyong-extra.js 在 w-xiake 與 w-jianghu 載入時呼叫；只新增內容與校正既有 NPC，
// 不改既有 exits／stories 的目標。所有新房間、道具、NPC、故事皆以 zone 前綴定義。

const XIAKE_ITEMS = {
  'yangjia-qiang': {
    name: '楊家槍', ids: ['yangjia spear', 'yang family spear', '楊家槍', '楊家槍法'], unit: '桿',
    desc: '楊鐵心家傳的鐵槍，槍身烏沉、槍尖一點寒星。槍桿上刻著「楊家將」三個小字，握在手裡便覺一股忠烈之氣直透掌心。',
    type: 'weapon', weapon: { skill: 'staff', damage: 26 }, value: 6500, weight: 3,
  },
  'mu-nianci-sword': {
    name: '穆念慈的短劍', ids: ['mu nianci sword', 'nianci sword', '念慈短劍', '穆念慈短劍', '穆念慈的短劍'], unit: '柄',
    desc: '穆念慈行走江湖時貼身攜帶的短劍，劍鞘上繡著一枝紅梅。劍身不長，卻輕盈鋒利，正合她靈巧的劍路。',
    type: 'weapon', weapon: { skill: 'sword', damage: 20 }, value: 3600, weight: 1,
  },
  'ke-zhene-staff': {
    name: '柯鎮惡鐵杖', ids: ['ke zhene staff', 'blind staff', '柯鎮惡鐵杖', '伏魔杖'], unit: '根',
    desc: '柯鎮惡賴以縱橫江湖的鑌鐵短杖，杖身傷痕累累，杖頭卻被磨得油亮。江南七怪的「飛天蝙蝠」，便是以這根鐵杖與手中的毒菱成名。',
    type: 'weapon', weapon: { skill: 'staff', damage: 25 }, value: 5200, weight: 3,
  },
  'wanyan-saber': {
    name: '金國王刀', ids: ['wanyan saber', 'jin saber', '金國王刀', '完顏刀'], unit: '柄',
    desc: '金國王爺儀仗佩刀，刀鞘嵌著一圈赤金雲紋，刀身狹長鋒利。它跟隨完顏洪烈南來北往，刀上沾過牛家村十八年前的血。',
    type: 'weapon', weapon: { skill: 'blade', damage: 22 }, value: 4800, weight: 2,
  },
  'emei-sword': {
    name: '峨嵋劍', ids: ['emei sword', 'emei jian', '峨嵋劍', '峨嵋寶劍'], unit: '柄',
    desc: '峨嵋派祖師郭襄所傳的門派寶劍，劍身清亮如峨嵋山頂的晨光，劍柄纏著淡青色絲絛。持劍者出招時，劍光如金頂佛光般溫和，卻又凌厲難擋。',
    type: 'weapon', weapon: { skill: 'sword', damage: 28 }, value: 8200, weight: 2,
  },
  'cheng-ying-flute': {
    name: '程英玉簫', ids: ['cheng ying flute', 'jade flute', '程英玉簫', '玉簫'], unit: '管',
    desc: '程英隨身不離的玉簫，簫身溫潤如脂，音色清越。她既能以簫聲寄情，也能將簫當劍，使出一套瀟灑的玉簫劍法。',
    type: 'weapon', weapon: { skill: 'sword', damage: 24 }, value: 5600, weight: 1,
  },
  'lu-wushuang-dao': {
    name: '陸無雙銀狐刀', ids: ['lu wushuang blade', 'silver fox blade', '陸無雙銀狐刀', '銀狐刀'], unit: '柄',
    desc: '陸無雙自小帶在身邊的短刀，刀柄雕著一隻回首的銀狐。她跛了一足，刀法卻又狠又準，一如這柄刀在月光下閃出的冷芒。',
    type: 'weapon', weapon: { skill: 'blade', damage: 22 }, value: 4600, weight: 1,
  },
  'hong-lingbo-sword': {
    name: '洪凌波赤練劍', ids: ['hong lingbo sword', 'chilian sword', '洪凌波赤練劍', '赤練劍'], unit: '柄',
    desc: '赤練仙子李莫愁賜給徒弟洪凌波的寶劍，劍身隱泛赤紅，出鞘時帶著一絲五毒真氣的腥甜。劍光如練，一如主人急躁凌厲的性子。',
    type: 'weapon', weapon: { skill: 'sword', damage: 23 }, value: 5000, weight: 2,
  },
  'yangjia-qiangpu': {
    name: '《楊家槍譜》', ids: ['yangjia qiangpu', 'yang family spear manual', '楊家槍譜', '楊家槍譜殘卷'], unit: '冊',
    desc: '楊鐵心夫婦留下的槍譜，紙頁泛黃，上面以朱砂批註著楊家槍的起手、變招與回馬槍訣。首頁寫著：「槍可斷，志不可屈。」研讀可精熟棍杖基礎。',
    type: 'book', book: { skill: 'staff', max: 150 }, value: 3200, weight: 1,
  },
  'emei-jianfa-manual': {
    name: '《峨嵋劍法》秘笈', ids: ['emei swordsmanship manual', 'emei jianfa manual', '峨嵋劍法秘笈', '峨嵋劍法'], unit: '冊',
    desc: '峨嵋派開山祖師郭襄所傳劍法，以「金頂佛光」「峨嵋刺」等招式聞名，劍勢綿長、柔中帶剛。研讀可習得峨嵋劍法。',
    type: 'book', book: { skill: 'emei-jianfa', max: 150 }, value: 4800, weight: 1,
  },
  'dugu-jiujian-canpian': {
    name: '《獨孤九劍》殘篇', ids: ['dugu jiujian fragment', 'dugu nine swords', '獨孤九劍殘篇', '獨孤九劍'], unit: '冊',
    desc: '劍塚石壁上拓下的獨孤九劍殘篇，紙面滿是凌厲劍痕與「破劍式」「破刀式」等批註。雖非全本，卻足以讓劍客們窺見無招勝有招的門徑。',
    type: 'book', book: { skill: 'dugu-jiujian', max: 200 }, value: 6500, weight: 1,
  },
  'jinguo-secret-order': {
    name: '金國密令', ids: ['jin secret order', 'jinguo order', '金國密令', '密令'], unit: '封',
    desc: '完顏洪烈與楊康暗通金國、圖謀南侵的密令，蠟封上蓋著金國王印，內文寫著十八年前牛家村血案的始末。',
    type: 'misc', flags: ['quest'], value: 400, weight: 1,
  },
  'duanchang-hua': {
    name: '斷腸花', ids: ['duanchang flower', 'heartbreak flower', '斷腸花', '情花'], unit: '朵',
    desc: '斷腸崖邊生長的情花，花瓣殷紅如血，花刺細密。程英說，這花入口先甜後苦，像極了世間的情愛；帶在身上，也好提醒自己莫要為情所困。',
    type: 'misc', value: 300, weight: 1,
  },
};

const XIAKE_NPCS = {
  'yang-kang': {
    name: '楊康', title: '金國小王爺・楊家槍傳人',
    ids: ['yang kang', 'yangkang', 'yang', '楊康', '完顏康', '小王爺'], gender: 'male', level: 150, flags: ['spar'],
    desc: '十八歲的少年王爺，容貌俊美、衣飾華貴，眉宇間卻藏著一抹陰鬱。他是楊鐵心與包惜弱的遺腹子，卻在金國王府中長大，認完顏洪烈為義父。他一面留戀小王爺的榮華，一面又在穆念慈與楊家槍譜前心神不寧；一手楊家槍使得不錯，為人卻常在情義與權勢之間搖擺。',
    skills: { staff: 150, sword: 140, force: 145, dodge: 140, parry: 145, 'quanzhen-jianfa': 140 },
    enable: { staff: 'staff', sword: 'quanzhen-jianfa', parry: 'quanzhen-jianfa', force: 'force', dodge: 'dodge' },
    weapon: 'yangjia-qiang',
    abilities: [
      { name: '楊家槍法', kind: 'damage', mult: 2.35, chance: 0.16, msg: '$N手腕一抖，$w槍尖抖出三點寒星，直刺$n的$l，正是楊家槍法的「三點頭」！' },
      { name: '全真劍意', kind: 'damage', mult: 2.1, chance: 0.13, msg: '$N棄槍拔劍，劍光如一線清泉，帶著全真教的玄門劍意斜削$n的$l！' },
    ],
    drops: [{ item: 'yangjia-qiang', chance: 1 }, { item: 'yangjia-qiangpu', chance: 0.5 }, { item: 'common/neili-pill', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.04 }],
    chat: { chance: 0.05, lines: ['我是金國小王爺，也是楊家的血脈……這兩個身份，我究竟該選哪一個？', '*握緊槍桿，又鬆開手，神色複雜。', '念慈……她為什麼總是不肯原諒我？'] },
    ask: {
      '楊康|小王爺|金國': '完顏洪烈是我義父，金國小王爺是我活了十八年的身份。可當我知道親生父親楊鐵心死在牛家村，這身錦衣突然重得讓我喘不過氣。',
      '穆念慈|比武招親|感情': '穆念慈在比武招親上撞見我，我原只想逗她，誰知她竟拼著性命替我擋了一刀。她越是不肯放手，我越是不知該怎麼面對她。',
      '楊家槍|楊鐵心|身世': '這桿楊家槍是義父交給我的，他說楊家槍法應該由我傳承。可我後來才知道，楊鐵心才是我的親生父親……槍在手上，我卻不敢問自己配不配。',
      '完顏洪烈|義父|十八年': '義父養了我十八年，教我讀書騎射，從來沒讓我受半點委屈。牛家村的事……我知道他瞞了我很多，可我終究叫了他十八年爹。',
      '全真教|丘處機|武功': '丘道長教過我全真劍法，也教我做人要堂堂正正。我學了他的劍，卻沒學到他的道；這大概是我最對不起他的地方。',
    },
  },
  'mu-nianci': {
    name: '穆念慈', title: '楊家槍女・痴心俠女',
    ids: ['mu nianci', 'nianci', 'mu', '穆念慈', '念慈'], gender: 'female', level: 115, flags: ['spar'],
    desc: '楊鐵心的養女，武藝由養父與義父洪七公點撥。她身世飄零，卻生得外柔內剛、傲骨錚錚，一柄短劍使得輕靈利落。那年她在嘉興比武招親，遇上風流俊美的楊康；自此一顆心便繫在他身上，即使知道他是金國小王爺、即使被他辜負，也始終不肯放下。',
    skills: { sword: 115, force: 112, dodge: 118, parry: 115, unarmed: 105 },
    enable: { sword: 'sword', parry: 'sword', force: 'force', dodge: 'dodge' },
    weapon: 'mu-nianci-sword',
    abilities: [
      { name: '念慈劍法', kind: 'damage', mult: 2.15, chance: 0.15, msg: '$N身形輕盈一轉，$w如柳葉般斜削$n的$l，劍勢溫柔中藏著決絕。' },
      { name: '回眸一劍', kind: 'busy', rounds: 1, chance: 0.1, msg: '$N假意退讓，忽然回身一劍點向$n$l的穴道，$n只覺手腕一麻，招式慢了半拍！' },
    ],
    drops: [{ item: 'mu-nianci-sword', chance: 1 }, { item: 'common/neili-pill', chance: 0.35 }, { item: 'common/jindan-pill', chance: 0.03 }],
    chat: { chance: 0.05, lines: ['康哥……他其實本性不壞，只是被小王爺的身份迷了眼。', '*低頭撫著劍鞘上的紅梅，輕輕嘆息。', '我答應過義父，楊家槍的骨氣不能丟。'] },
    ask: {
      '穆念慈|身世|比武招親': '我自小跟著義父楊鐵心流浪江湖，嘉興比武招親那日，本想替義父爭一口氣，卻偏偏遇見了楊康。這一遇，便是一生的牽掛。',
      '楊康|小王爺|感情': '楊康他風度翩翩、又肯替我出頭，我原以為遇上了良人。後來才知道他是金國小王爺，可我肚子裡已經有了他的孩子……我能怨誰呢？只盼他有一天能想通。',
      '楊鐵心|義父|楊家槍': '義父教我做人的道理，也把楊家槍法傳給我。他總說槍可以斷，人的志氣不能斷；又說郭楊兩家的恩情，比天還大。',
      '牛家村|風雪|故人': '十八年前牛家村那場風雪，改變了兩家人的命運。義父常對著風雪沉默，我知道他心裡一直記著郭大哥與那段血仇。',
      '完顏洪烈|仇恨|金國': '完顏王爺是康哥的義父，卻也是害得楊家家破人亡的仇人。我恨他，可我更恨自己，為什麼偏偏愛上了他的義子。',
    },
  },
  'ke-zhene': {
    name: '柯鎮惡', title: '飛天蝙蝠・江南七怪',
    ids: ['ke zhene', 'kezhen', 'kexia', '柯鎮惡', '飛天蝙蝠', '柯瞎子'], gender: 'male', level: 165, flags: ['spar'],
    desc: '江南七怪之首，雙目失明，耳力卻冠絕江南。他脾氣火爆、恩怨分明，一柄鐵杖與一手毒菱打遍江南；為了一句承諾，帶著六位兄弟萬里尋訪郭靖，在嘉興醉仙樓一帶等了十八年。提到完顏洪烈與牛家村血案，他總把鐵杖握得咯咯作響。',
    skills: { staff: 165, force: 160, parry: 165, dodge: 150, unarmed: 150 },
    enable: { staff: 'staff', parry: 'staff', force: 'force', dodge: 'dodge' },
    weapon: 'ke-zhene-staff',
    abilities: [
      { name: '伏魔杖法', kind: 'damage', mult: 2.55, chance: 0.17, msg: '$N聽風辨位，$w挾著一股剛猛勁風劈向$n的$l，杖風呼嘯，聲勢驚人！' },
      { name: '無形毒菱', kind: 'busy', rounds: 2, chance: 0.11, msg: '$N左手一揚，數枚毒菱無聲無息地射向$n腳下，$n一個踉蹌，只覺腿上一麻！' },
    ],
    drops: [{ item: 'ke-zhene-staff', chance: 1 }, { item: 'common/neili-pill', chance: 0.35 }, { item: 'common/jindan-pill', chance: 0.04 }],
    chat: { chance: 0.05, lines: ['老夫眼睛看不見，耳朵可不聾！有什麼動靜，瞞不過我。', '*用鐵杖重重頓了頓地：「完顏洪烈那狗賊，遲早要還牛家村的血債！」', '靖兒那孩子，總算沒辜負我們七怪一番苦心。'] },
    ask: {
      '柯鎮惡|飛天蝙蝠|江南七怪': '老夫柯鎮惡，江湖人稱「飛天蝙蝠」。眼睛雖瞎，手底下一根鐵杖、一把毒菱，還不把那些宵小放在眼裡；江南七怪同進同退，從不拋下兄弟。',
      '牛家村|風雪|十八年': '十八年前那場風雪，郭大哥與楊兄弟在牛家村遭了毒手。我帶著六怪兄弟走遍大江南北，找了郭家遺孤十八年，這筆帳，我一日也不敢忘。',
      '楊康|穆念慈|故人': '楊康那小子是楊兄弟的骨血，卻認賊作父，在金國王府裡錦衣玉食；穆念慈姑娘倒是有骨氣，只可嘆一片痴心錯付了人。',
      '完顏洪烈|金國|仇恨': '完顏洪烈！他害死牛家村多少人命，老夫瞎了眼睛也認得他那身金國王爺的腥味。有朝一日撞在老夫手裡，定要打斷他的狗腿！',
      '郭靖|徒弟|楊過': '靖兒是老漢看著長大的，笨是笨了些，心卻正。如今他的兒子楊過都成了神鵰大俠，唉，我們七怪也算對得起郭大哥了。',
    },
  },
  'wanyan-honglie': {
    name: '完顏洪烈', title: '金國趙王・牛家村血案主謀',
    ids: ['wanyan honglie', 'honglie', 'wanyan', '完顏洪烈', '金國王爺', '趙王'], gender: 'male', level: 110, flags: ['boss', 'spar'],
    desc: '金國六王爺，封號趙王，表面溫文儒雅，實則城府極深。十八年前他為奪包惜弱，勾結南宋官吏，在牛家村製造血案；此後又收養楊康為義子，暗中經營南侵之計。他腰佩金刀，身邊死士環伺，尋常江湖人輕易近不得身。',
    skills: { blade: 110, force: 112, parry: 108, dodge: 100, unarmed: 100 },
    enable: { blade: 'blade', parry: 'blade', force: 'force', dodge: 'dodge' },
    weapon: 'wanyan-saber',
    abilities: [
      { name: '金國刀法', kind: 'damage', mult: 2.2, chance: 0.16, msg: '$N眼中寒光一閃，$w劃出一道金色刀弧，直取$n的$l，刀勢沉猛狠辣！' },
      { name: '王爺親衛', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N一聲低喝，身旁親衛挺刀逼上，$n被幾道刀光纏住手腳，一時難以脫身！' },
    ],
    drops: [{ item: 'wanyan-saber', chance: 1 }, { item: 'common/neili-pill', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.05 }],
    chat: { chance: 0.05, lines: ['識時務者為俊傑，這天下的未來，終究是金國的。', '*輕撫腰間金刀，眼中閃過一絲陰冷。', '康兒終究是我的兒子，他會明白我的苦心。'] },
    ask: {
      '完顏洪烈|金國|王爺': '本王完顏洪烈，金國趙王。南朝的江山錦繡，卻配不上一群苟且偷安的君臣；總有一日，金國的旗幟會插遍這片土地。',
      '牛家村|十八年|血債': '牛家村那點小事，不過是十八年前的一場風雪。包惜弱那樣的美人，本就不該跟著一個鄉下武夫受苦；至於那些死掉的人……要怪就怪他們生錯了時代。',
      '楊康|義子|養育': '康兒是我一手帶大的，我教他讀書、騎射、權謀，給他錦衣玉食。只要他肯認清自己的身份，未來金國的天下，遲早也有他一份。',
      '穆念慈|楊鐵心|包惜弱': '穆念慈？不過是楊鐵心撿來的孤女。至於楊鐵心，一個死鬼罷了；惜弱心裡始終有我，否則她也不會在王府裡住了十八年。',
    },
  },
  'guo-xiang': {
    name: '郭襄', title: '峨嵋開山祖師・小東邪',
    ids: ['guo xiang', 'guoxiang', 'xiang', '郭襄', '小東邪', '峨嵋祖師'], gender: 'female', level: 215, flags: ['spar'],
    desc: '郭靖與黃蓉的次女，襄陽城破前夕生於戰火，故名「襄」。她天性豁達爽朗，外號「小東邪」，小時在風陵渡聽人說神鵰大俠楊過的故事，便一心嚮往那位大哥哥。四十歲後看破紅塵，於峨嵋山金頂創立峨嵋派，成為一代開山祖師；一柄峨嵋劍與峨嵋九陽功，威震西南。',
    skills: { sword: 215, force: 215, parry: 210, dodge: 210, unarmed: 205, 'emei-jianfa': 215, 'emei-force': 210, 'luoying-zhang': 205, 'tanzhi-shentong': 200 },
    enable: { sword: 'emei-jianfa', parry: 'emei-jianfa', force: 'emei-force', unarmed: 'luoying-zhang', dodge: 'dodge' },
    weapon: 'emei-sword',
    abilities: [
      { name: '峨嵋劍法', kind: 'damage', mult: 2.65, chance: 0.17, msg: '$N劍訣一引，$w化作一道清亮劍光，如峨嵋金頂的旭日直射$n的$l！' },
      { name: '金頂佛光', kind: 'heal', amount: 0.16, below: 0.55, chance: 0.14, msg: '$N結跏趺坐，峨嵋九陽真氣流轉周身，金頂佛光乍現，$N的傷勢癒合了幾分！' },
    ],
    drops: [{ item: 'emei-sword', chance: 1 }, { item: 'emei-jianfa-manual', chance: 1 }, { item: 'common/neili-pill', chance: 0.45 }, { item: 'common/jindan-pill', chance: 0.05 }],
    chat: { chance: 0.05, lines: ['峨嵋山頂的日出，看了四十年也看不厭。', '大哥哥……你與小龍女姐姐，還好嗎？', '峨嵋派不收庸人，但若你真心向道，金頂的門永遠為你開著。'] },
    ask: {
      '郭襄|峨嵋|開山祖師': '我四十歲後大徹大悟，在峨嵋山金頂剃度出家，創立峨嵋派。峨嵋以劍法與九陽功傳世，門下弟子須以慈悲為本、以劍護道，不可仗勢欺人。',
      '峨嵋|金頂|倚天劍': '峨嵋金頂終年雲霧繚繞，日出時金光萬丈。祖師留下的峨嵋劍與秘笈，只傳給心性純良的弟子；你若想習峨嵋劍法，先要有濟世之心。',
      '楊過|大哥哥|襄陽': '那年風陵渡口，我聽人說起神鵰大俠楊過，便盼著能見他一面。後來襄陽城外生離死別，他與小龍女姐姐情深似海，我這聲「大哥哥」，終究只能藏在心裡。',
      '郭靖|黃蓉|父母': '爹爹郭靖一生為國為民，娘親黃蓉聰明絕頂，卻都把襄陽看得比性命還重。我自幼在戰火裡長大，總想著有朝一日，能用自己的方式守住這片山河。',
      '峨嵋劍法|滅絕|傳承': '峨嵋劍法以柔韌綿長著稱，後世傳給滅絕師太一脈，雖變得凌厲了些，仍是峨嵋的根。你若有緣，可持我門下秘笈好好研習。',
    },
  },
  'cheng-ying': {
    name: '程英', title: '東邪門下・玉簫才女',
    ids: ['cheng ying', 'chengying', '程英', '玉簫'], gender: 'female', level: 165, flags: ['spar'],
    desc: '黃藥師晚年所收的關門弟子，江南程家之女，陸無雙的表姐。她溫婉嫻靜、知書達禮，一張玉簫不離手，既嫻於音律，又習得東邪的玉簫劍法、落英神劍掌與彈指神通。少年時與楊過、陸無雙在絕情谷相識，此後默默將關懷藏在簫聲裡；岳陽樓上題下「既見君子，雲胡不喜」八字，便是她一生的心事。',
    skills: { sword: 165, force: 165, parry: 165, dodge: 170, unarmed: 165, 'yuxiao-jianfa': 165, 'luoying-zhang': 160, 'tanzhi-shentong': 160 },
    enable: { sword: 'yuxiao-jianfa', parry: 'yuxiao-jianfa', force: 'force', unarmed: 'luoying-zhang', dodge: 'dodge' },
    weapon: 'cheng-ying-flute',
    abilities: [
      { name: '玉簫劍法', kind: 'damage', mult: 2.4, chance: 0.16, msg: '$N玉簫輕轉，簫聲未落，一道清靈劍意已自$w透出，斜點$n的$l，瀟灑如行雲流水。' },
      { name: '彈指神通', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N中指一屈，指風破空而至，正彈在$n$l的穴道上，$n身形一滯，竟覺半邊身子發麻！' },
    ],
    drops: [{ item: 'cheng-ying-flute', chance: 1 }, { item: 'common/neili-pill', chance: 0.38 }, { item: 'common/jindan-pill', chance: 0.04 }],
    chat: { chance: 0.05, lines: ['簫聲本無意，只是聽的人有心。', '*低頭輕撫玉簫，微微一笑。', '表妹性子急，我得多看著她些。'] },
    ask: {
      '程英|玉簫|東邪': '我自幼愛吹簫，後來蒙黃島主收為關門弟子，學了玉簫劍法與落英神劍掌。簫聲能靜心，也能凝氣；心不亂，簫聲自清。',
      '陸無雙|表妹|斷腸崖': '無雙表妹命苦，小時候被李莫愁擄去，摔壞了一條腿，卻從此養成她潑辣倔強的性子。她嘴上不饒人，心裡其實比誰都重情。',
      '楊過|襄陽|十六年': '楊大哥心裡只有小龍女姐姐。我替他高興，卻也忍不住……在岳陽樓上題下那八個字。可那又如何？只要他平安，我便心安。',
      '玉簫劍法|落英神劍掌|武功': '玉簫劍法以簫為劍，重在「輕、靈、巧」三字；落英神劍掌則脫胎於桃花島武學，掌影如落英繽紛。你若有心，我可以慢慢說給你聽。',
      '絕情谷|斷腸崖|情花': '絕情谷的斷腸崖上，楊大哥與小龍女姐姐分別十六年。崖邊的情花開了又謝，那十六年的相思，卻比情花毒更長。',
    },
  },
  'lu-wushuang': {
    name: '陸無雙', title: '銀狐刀・陸家孤女',
    ids: ['lu wushuang', 'wushuang', 'lu', '陸無雙', '無雙'], gender: 'female', level: 150, flags: ['spar'],
    desc: '陸家莊的遺孤，程英的表妹。幼時被赤練仙子李莫愁擄走，被迫拜她為師，一次逃亡中摔斷了腿，從此跛了一足。她生得明豔俏麗，性子卻潑辣火爆、口角不饒人，一柄銀狐短刀使得又快又刁。雖然常與程英拌嘴，心裡卻最依賴這位表姐；對楊過，則藏著一份不曾說出口的情意。',
    skills: { blade: 150, force: 150, dodge: 158, parry: 148, unarmed: 145, 'yunv-xinjing': 145 },
    enable: { blade: 'blade', parry: 'blade', force: 'yunv-xinjing', dodge: 'dodge' },
    weapon: 'lu-wushuang-dao',
    abilities: [
      { name: '銀狐刀法', kind: 'damage', mult: 2.3, chance: 0.16, msg: '$N身形一晃，$w如同一隻矯健的銀狐，自刁鑽角度疾削$n的$l，刀光迅捷狠辣！' },
      { name: '玉女心經', kind: 'heal', amount: 0.12, below: 0.5, chance: 0.12, msg: '$N深吸一口氣，玉女心經的內息流轉，$n的攻勢竟被$N護體真氣化去幾分！' },
    ],
    drops: [{ item: 'lu-wushuang-dao', chance: 1 }, { item: 'common/neili-pill', chance: 0.36 }, { item: 'common/jindan-pill', chance: 0.03 }],
    chat: { chance: 0.05, lines: ['哼，你瞧不起跛腳的姑娘嗎？我的刀可不會留情！', '表姐，你別老是管我！', '*握著銀狐刀，別過頭去不看人。'] },
    ask: {
      '陸無雙|跛足|銀狐': '我這條腿，是當年從李莫愁手裡逃出來時摔斷的。跛了又怎樣？我照樣練刀，照樣活得比誰都好。',
      '程英|表姐|嘉興': '表姐程英溫柔、聰明，什麼都讓著我。可我偏不愛聽她教訓；她越要我穩重，我越要耍性子。其實……有她在，我心裡才踏實。',
      '楊過|斷腸崖|十六年': '楊大哥那時扮成「傻蛋」，逗得我又氣又笑。他心裡只有小龍女姐姐，我知道；可我這輩子，大概都忘不了斷腸崖上的那十六年。',
      '洪凌波|李莫愁|赤練': '洪凌波是我師姐，平日裡總板著臉教訓我；她跟李莫愁一樣，把赤練劍法看得比什麼都重。哼，我可不怕她！',
      '絕情谷|斷腸崖|情花': '斷腸崖下就是絕情谷底，小龍女姐姐在那裡住了十六年。情花之毒能叫人痛不欲生，可我瞧那些為情所困的人，倒比中了情花還苦。',
    },
  },
  'hong-lingbo': {
    name: '洪凌波', title: '赤練仙子首徒・赤練劍',
    ids: ['hong lingbo', 'lingbo', 'hong', '洪凌波', '赤練劍'], gender: 'female', level: 145, flags: ['boss', 'spar'],
    desc: '赤練仙子李莫愁的大弟子，自幼隨師父習五毒神掌、冰魄銀針與玉女心經，對師父又敬又怕。她容貌清麗、性子急躁，一柄赤練劍使起來潑辣凌厲，卻總少了幾分師父的老辣。奉命到絕情谷追查玉女心經與師妹下落，對陸無雙、程英更是又妒又恨。',
    skills: { sword: 145, force: 145, dodge: 150, parry: 145, unarmed: 145, 'wudu-shenzhang': 145, 'xiewei-bianfa': 140, 'bingpo-yinzhen': 140 },
    enable: { sword: 'sword', parry: 'sword', force: 'force', unarmed: 'wudu-shenzhang', dodge: 'dodge' },
    weapon: 'hong-lingbo-sword',
    abilities: [
      { name: '五毒神掌', kind: 'damage', mult: 2.35, chance: 0.16, msg: '$N掌心泛起一層淡淡青氣，一掌拍向$n的$l，五毒真氣隨著掌力鑽入經脈，陰寒刺骨！' },
      { name: '冰魄銀針', kind: 'busy', rounds: 2, chance: 0.11, msg: '$N左手一揚，幾點寒星無聲射出，冰魄銀針釘向$n的$l，$n只覺半身一麻，動作頓時遲滯！' },
    ],
    drops: [{ item: 'hong-lingbo-sword', chance: 1 }, { item: 'common/neili-pill', chance: 0.36 }, { item: 'common/jindan-pill', chance: 0.04 }],
    chat: { chance: 0.05, lines: ['師父說過，玉女心經是古墓派的東西，誰也不能拿走！', '哼，陸無雙那個叛徒，就躲在斷腸崖下吧？', '*冷冷擦拭著赤練劍，眼中閃過一絲急切。'] },
    ask: {
      '洪凌波|赤練仙子|徒弟': '我師父是赤練仙子李莫愁。我自小跟著她練武，五毒神掌、冰魄銀針、玉女心經，沒有一樣敢偷懶。師父雖然嚴厲，卻也真把我當徒弟看。',
      '李莫愁|師父|五毒': '師父總說天下男子皆負心，又說古墓派的玉女心經本該傳給她。她收了我和陸無雙兩個徒弟，卻從沒真正信過我們誰。',
      '斷腸崖|情花|絕情谷': '斷腸崖下是絕情谷，谷裡的情花碰不得。我奉師父之命來此打探小龍女與玉女心經的下落，陸無雙和程英那兩個丫頭也在此處。',
      '陸無雙|程英|對手': '陸無雙那個丫頭，小時跌跛了腿，脾氣倒更倔了；程英裝得溫溫柔柔，其實心眼多得很。她們若擋我的路，休怪我的赤練劍不認師姐妹。',
      '古墓|小龍女|玉女心經': '古墓派的玉女心經是師父心心念念的東西；小龍女失蹤多年，聽說她就在絕情谷一帶。師父要我找到她，可那兩位姑娘又豈會乖乖交出心經？',
    },
  },
};

const JIANGHU_ITEMS = {
  'qin-xin-an': {
    name: '琴心脈案', ids: ['qinxin case', 'qin heart record', '琴心脈案', '琴心案'], unit: '卷',
    desc: '神醫平一指為黃鍾公診治時留下的脈案，紙上寫著黃鍾公因長年以琴音灌注內力、心脈勞損的診斷，末頁還有一行小字：「心病還需心藥醫，琴心之結，不在藥石。」',
    type: 'misc', flags: ['quest'], value: 500, weight: 1,
  },
  'qin-xin-jianpu': {
    name: '《琴心譜》', ids: ['qinxin score', '琴心譜', '琴心譜秘笈'], unit: '冊',
    desc: '黃鍾公與平一指合參而成的琴心譜，以琴音調息、以內力御弦，既可養心脈，也可將內勁化入梅莊心法。研讀可精進梅莊心法。',
    type: 'book', book: { skill: 'meizhuang-force', max: 150 }, value: 4200, weight: 1,
  },
  'qin-xin-sword': {
    name: '琴心劍', ids: ['qinxin sword', '琴心劍'], unit: '柄',
    desc: '梅莊護琴人世代相傳的細劍，劍身狹長如琴弦，出鞘時隱有清越龍吟。劍柄末端繫著一枚古琴徽，象徵梅莊四友「琴棋書畫」之首。',
    type: 'weapon', weapon: { skill: 'sword', damage: 26 }, value: 7400, weight: 2,
  },
};

const JIANGHU_NPCS = {
  'qingcheng-rank2': {
    name: '青城長老', title: '青城派掌門・余滄海',
    ids: ['qingcheng elder', '青城長老', '青城長老玄真'], gender: 'male', level: 195,
    desc: '青城派掌門余滄海，松風劍法與摧心掌名震巴蜀。他為奪福威鏢局的辟邪劍譜，不惜遣青城四秀遠赴福建；為人陰沉狠辣，卻也是一派宗師，武功與心計皆不容小覷。',
    skills: { sword: 195, force: 190, parry: 190, dodge: 180, unarmed: 185, 'songfeng-jianfa': 195, 'cuixin-zhang': 190 },
    enable: { sword: 'songfeng-jianfa', parry: 'songfeng-jianfa', force: 'force', unarmed: 'cuixin-zhang', dodge: 'dodge' },
    abilities: [
      { name: '松風劍法', kind: 'damage', mult: 2.55, chance: 0.16, msg: '$N劍勢一展，$w如松濤陣陣、風過山岡，劍光層層疊疊削向$n的$l！' },
      { name: '摧心掌', kind: 'damage', mult: 2.2, chance: 0.13, msg: '$N左掌一翻，掌力陰狠地印向$n的$l，摧心掌勁直透內腑！' },
    ],
    drops: [{ item: 'common/neili-pill', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.04 }],
    chat: { chance: 0.04, lines: ['青城派的劍法，可不是用來給人看熱鬧的。', '辟邪劍譜……總有一天，會落到我余滄海手裡。'] },
    ask: {
      '余滄海|松風劍法|青城': '我余滄海執掌青城派數十年，松風劍法與摧心掌名震巴蜀。青城弟子行走江湖，靠的是真本事，可不是什麼花拳繡腿。',
      '青城|掌門|松風': '青城山在蜀中，我派劍法講究輕靈迅捷；掌門之位，向來由劍法最強的人來坐。你若想見識松風劍法，儘管放馬過來。',
      '辟邪|福威|林平之': '福威鏢局的辟邪劍譜，本來就該歸我青城。林震南那老匹夫不識抬舉，林平之那小子又跑得比兔子還快；哼，總有找到的一天。',
    },
  },
  'meizhuang-qin-guard': {
    name: '琴心劍僕', title: '梅莊護琴人・琴心劍',
    ids: ['qin guard', 'qinxin guard', '琴心劍僕', '護琴人'], gender: 'male', level: 190, flags: ['boss', 'spar'],
    desc: '梅莊湖底琴室的守護者，自稱「琴心劍僕」，原是黃鍾公的琴童，數十年來守在琴室與地牢之間。他面容枯瘦、寡言少語，一柄琴心劍卻使得又穩又狠；凡未得黃鍾公允許而擅入琴室深處者，都會聽見他冷冷一句：「琴心已亂，請回吧。」',
    skills: { sword: 190, force: 188, parry: 190, dodge: 185, unarmed: 180, 'meizhuang-force': 185 },
    enable: { sword: 'sword', parry: 'sword', force: 'meizhuang-force', dodge: 'dodge' },
    weapon: 'qin-xin-sword',
    abilities: [
      { name: '琴心劍', kind: 'damage', mult: 2.6, chance: 0.17, msg: '$N手腕輕振，$w如琴弦顫動，劍光化作七道細芒，偕著清越劍鳴直取$n的$l！' },
      { name: '斷弦', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N屈指一彈劍脊，一聲錚然斷弦之音震得$n耳中轟鳴，$n一時心神失守，招式頓亂！' },
    ],
    drops: [{ item: 'qin-xin-sword', chance: 1 }, { item: 'qin-xin-jianpu', chance: 1 }, { item: 'common/neili-pill', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.05 }],
    chat: { chance: 0.05, lines: ['琴心已亂，請回吧。', '*閉目輕撫劍身，像是在聽琴弦的餘音。', '老爺的琴聲，已經很多年沒有真正開懷過了。'] },
    ask: {
      '琴心|護琴|梅莊': '我守護的不只是這間琴室，還有老爺數十年的琴心。琴聲一起一落，都牽著他的經脈；外人若無故驚擾，就別怪我的琴心劍無情。',
      '黃鍾公|平一指|琴心': '老爺的琴心之結，源自當年一段舊事；平神醫說藥石只能治標，要解心結，得有人替他把那首未完的曲子續完。',
      '梅莊|地牢|任我行': '湖底地牢裡關著一位不得了的客人；老爺與三位莊主輪流看守，我則守著通往地牢的琴室暗道，不讓閒雜人等靠近。',
      '笑傲江湖|曲譜|廣陵散': '江湖人只知梅莊有四友，卻不知這琴室裡藏著的曲譜，比什麼劍譜刀譜都要緊；有些曲子，彈給懂的人聽，便是知音。',
    },
  },
};

const ASK_ADD = {
  'w-jianghu/huangzhonggong': {
    '平一指|藥方|心脈': '平神醫說我這心脈之疾，是幾十年用琴音灌注內力所積下的舊傷，吃藥只能壓住一時；真正的病根，在心裡那首沒彈完的曲子。',
    '任我行|地牢|吸星大法': '任我行被關在湖底地牢十多年，一身吸星大法仍是霸道絕倫。我們四友以琴棋書畫鎮著地牢，不是怕他逃，是怕他出來以後，江湖再無寧日。',
    '笑傲江湖|曲譜|廣陵散': '廣陵散早已失傳，梅莊琴室裡藏的也不過是殘譜。可懂琴的人聽的不是音符，是彈琴人的心事；你若有心，不妨坐下聽我彈一曲。',
  },
  'w-jianghu/ping-yizhi': {
    '梅莊|琴心|舊疾': '黃鍾公的心脈舊疾，是常年以琴音灌注真氣、又鬱結於心所致。藥方我已經開好，但心病還需心藥；你若要幫他，得替他把那首未完的曲子續上。',
    '殺人名醫|規矩|三不治': '江湖人叫我「殺人名醫」，因為我醫人只憑心情與規矩：不治不義之人、不治不誠之人、不治已死之人。規矩雖冷，可這年頭，沒有規矩的醫生比殺人犯更可怕。',
    '回春|療傷|診金': '我的醫術雖不敢說能起死回生，卻也少有治不好的內傷。診金嘛，看你是什麼人；若是令狐沖那種不要命的酒鬼，我分文不取，還要倒貼兩罈好酒。',
  },
  'w-jianghu/yu-canghai': {
    '青城|松風劍法|掌門': '我余滄海執掌青城派數十年，松風劍法與摧心掌名震巴蜀。青城弟子行走江湖，靠的是真本事，可不是什麼花拳繡腿。',
    '余滄海|劍法|青城四秀': '青城四秀是我門下最有出息的弟子，侯人英、洪人雄、于人豪、羅人傑，個個學了我的松風劍法。只可惜，他們學到了劍招，卻還沒學到我這份狠勁。',
    '華山|岳不群|五嶽': '岳不群那個偽君子，滿口仁義道德，暗地裡還不是覬覦辟邪劍譜？五嶽劍派？哼，說到底，誰的拳頭硬，誰說了算。',
  },
  'w-jianghu/tian-boguang': {
    '輕功|萬里獨行|快刀': '我田伯光外號「萬里獨行」，輕功與刀法都是一等一。天下能追上我的人不多，能接下我快刀的更少；你若不信，大可以試上一試。',
    '儀琳|恆山|不戒': '恆山派那個小尼姑儀琳，純得像一張白紙；她爹不戒和尚更是個妙人。嘿嘿，我可沒欺負她，是她自己心善，願意聽我說話。',
    '令狐沖|華山|朋友': '令狐沖那小子，酒量好、劍法也怪，我原想教訓教訓他，結果倒跟他喝成了朋友。他那人看起來吊兒郎當，其實比誰都重情義。',
  },
  'w-jianghu/renwo-xing': {
    '任我行|日月神教|教主': '老夫任我行，日月神教前教主。東方不敗那個篡位的奸賊，把老夫關在西湖梅莊湖底十多年；如今老夫出來了，這筆帳自然要連本帶利地討回來。',
    '吸星大法|內力|反噬': '吸星大法能吸人內力為己用，威力無窮；但吸來的真氣若不能融合，便會反噬自身。老夫縱橫一生，豈會不知這其中的凶險？',
    '任盈盈|女兒|親情': '盈盈那孩子，從小就懂事，卻也倔得很。她為了救我，甘願被東方不敗軟禁在黑木崖；老夫這輩子最對不起的，就是她。',
    '令狐沖|獨孤九劍|華山': '令狐沖那小子，劍法倒有幾分門道；老夫原想拉他入教，他卻寧可當個浪子。嘿嘿，年輕人，總比老夫當年瀟灑。',
  },
  'w-jianghu/qingcheng-rank2': {
    '余滄海|松風劍法|青城': '老夫余滄海，青城派掌門。松風劍法講究輕靈迅捷，一招「松風拂面」便可取人性命；你若想入青城門下，先得過我這一關。',
  },
};

function addAsk(npc, map) {
  if (!npc) return;
  npc.ask ||= {};
  for (const [topic, ans] of Object.entries(map)) if (!(topic in npc.ask)) npc.ask[topic] = ans;
}

function addSpawn(zone, roomKey, npcKey) {
  const room = zone.rooms?.[roomKey];
  if (!room) return;
  room.spawns ||= [];
  if (!room.spawns.some((s) => s && (s.npc === npcKey || s.npc === `${zone.id}/${npcKey}`))) room.spawns.push({ npc: npcKey, max: 1 });
}

function addExit(zone, from, dir, to, sentence) {
  const room = zone.rooms?.[from];
  if (!room) return;
  room.exits ||= {};
  if (!room.exits[dir]) room.exits[dir] = to;
  if (sentence && room.desc && !room.desc.includes(sentence)) room.desc += sentence;
}

function makeRoom(def) {
  return {
    name: def.name,
    desc: def.desc,
    exits: { ...def.exits },
    flags: [...(def.flags || [])],
    spawns: [],
    details: { ...def.details },
  };
}

const XIAKE_ROOMS = {
  'niujiacun': {
    name: '臨安・牛家村',
    desc: '嘉興城西十來里，一座不過幾十戶人家的小村莊靜靜臥在運河支流旁。村口老槐樹下立著一塊風剝雨蝕的石碑，刻著「牛家村」三字；村後幾間茅屋的牆上，還留著十八年前刀劍砍出的深痕。穆念慈正在村口打掃落雪，金國王爺完顏洪烈帶著親衛立在祠堂前，神色陰沉。西邊石橋通向揚州醉仙樓，東邊酒旗招展處便是嘉興醉仙樓。',
    exits: { west: 'tavern', east: 'jiaxing-tavern' }, flags: ['outdoor'],
    details: {
      '牛家村|石碑|老槐樹': '石碑上的「牛家村」三字被風雨磨得模糊，碑腳卻壓著一束早已乾枯的野花。村中老人說，那是給十八年前死在風雪裡的人留的。',
      '風雪|茅屋|槍痕': '村後茅屋的門板上有一道深深的槍痕，旁邊還留著幾道爪印似的刀痕。有人說，那是楊鐵心當年在此死戰留下的。',
    },
    spawns: [{ npc: 'mu-nianci', max: 1 }, { npc: 'wanyan-honglie', max: 1 }],
  },
  'jiaxing-tavern': {
    name: '嘉興・醉仙樓',
    desc: '嘉興南湖邊最熱鬧的酒樓，樓前一面「醉仙樓」酒旗迎風招展，樓下坐滿了南來北往的客商與江湖人。二樓臨窗的雅座上，盲眼的柯鎮惡拄著鐵杖側耳聽風；另一邊，錦衣華服的楊康正慢條斯理地轉著酒杯，眉宇間若有所思。西邊官道通往臨安牛家村。',
    exits: { west: 'niujiacun' }, flags: ['safe', 'city'],
    details: {
      '醉仙樓|酒旗|嘉興': '「醉仙樓」三字據說是蘇學士親筆，酒旗一角已被湖風吹得發白。樓下掌櫃說，當年穆念慈就是在這裡擺下比武招親的擂台。',
      '比武招親|擂台|楊康': '樓前青石空地上還留著一圈淺淺的台基，那是當年比武招親搭台之處。說書人講到楊康上臺、穆念慈一見傾心時，總要拍一下醒木。',
    },
    spawns: [{ npc: 'ke-zhene', max: 1 }, { npc: 'yang-kang', max: 1 }],
  },
  'emei-jinding': {
    name: '峨嵋・金頂',
    desc: '從大理城向東北入蜀，沿著陡峭石階一路攀登，雲海在腳下翻湧，峨嵋金頂的銅殿在朝陽裡泛出萬丈金光。崖邊一株古松斜伸入雲，松下一塊青石上坐著一位身穿淡青衫子的女子，正是峨嵋開山祖師郭襄；她身旁，程英正橫簫輕吹，簫聲清越，引來幾隻山鶴。西南下山回大理城。',
    exits: { southwest: 'dali-city' }, flags: ['outdoor', 'safe'],
    details: {
      '金頂|佛光|雲海': '峨嵋金頂的日出是蜀中一絕：雲海翻湧，金光自雲隙間射出，據說有緣人能在佛光中看見自己的前世今生。',
      '峨嵋派|倚天劍|掌門': '青石旁立著一塊石碑，上書「峨嵋」二字，碑陰刻著歷代掌門之名。郭襄說，峨嵋派以劍法與九陽功傳世，劍為護道，不為逞強。',
    },
    spawns: [{ npc: 'guo-xiang', max: 1 }, { npc: 'cheng-ying', max: 1 }],
  },
  'duanchang-cliff': {
    name: '絕情谷・斷腸崖',
    desc: '絕情谷東面的一道萬丈絕壁，崖頂只有幾尺見方，一塊石碑上刻著「斷腸崖」三個血紅大字。崖邊情花叢生，山風嗚咽，彷彿還迴盪著十六年前那句「十六年後，在此重會」。陸無雙拄著銀狐刀站在崖邊遠眺，洪凌波卻按著赤練劍從花叢後轉出，神色不善。西邊下山回情花坡。',
    exits: { west: 'jueqing-gate' }, flags: ['outdoor'],
    details: {
      '斷腸崖|絕壁|十六年': '崖頂的石碑被山風磨得發亮，碑上「斷腸崖」三字相傳是楊過以指力所刻。石縫裡還夾著半截早已腐朽的紅繩。',
      '情花|斷腸|石碑': '崖邊的情花開得如火如荼，花刺細密；據說被刺中的人，只要心中想著心上人，便會痛得肝腸寸斷。',
    },
    spawns: [{ npc: 'lu-wushuang', max: 1 }, { npc: 'hong-lingbo', max: 1 }],
  },
};

const XIAKE_STORIES = [
  {
    id: 'w-xiake-shediao',
    title: '射鵰英雄傳・牛家村風雪',
    giver: 'ke-zhene', topic: '牛家村|風雪|楊鐵心', min: 100, levels: '100–150',
    intro: '柯鎮惡把鐵杖往地上一頓，盲眼朝著北方，聲音沙啞卻如金石相擊：「十八年前牛家村那場風雪，楊鐵心與郭嘯天兩位兄弟，被金國狗賊害得家破人亡。如今我在嘉興醉仙樓，竟又聽見完顏洪烈那狗賊的馬蹄聲！小兄弟，你替老夫去牛家村看一看穆念慈姑娘，再問問楊康那小子，他到底還認不認自己的親爹！」',
    steps: [
      {
        title: '牛家村問念慈', desc: '西出嘉興醉仙樓，到臨安牛家村的村口找穆念慈，問她楊康與牛家村的往事（ask 穆念慈 about 楊康）。',
        goal: { type: 'ask', npc: 'w-xiake/mu-nianci', topic: '楊康|比武招親|牛家村' },
        done: '穆念慈握緊短劍，眼圈微紅：「康哥他……心裡其實一直很苦。他嘴上說自己是金國小王爺，可每次聽見牛家村三個字，手都會發抖。」',
        reward: { exp: 9000, pot: 3000, gold: 3000 },
      },
      {
        title: '醉仙樓問楊康', desc: '回嘉興醉仙樓二樓，問楊康關於穆念慈與自己的身世（ask 楊康 about 穆念慈）。',
        goal: { type: 'ask', npc: 'w-xiake/yang-kang', topic: '穆念慈|比武招親|認親' },
        done: '楊康垂著眼，把一枚蠟封密令悄悄塞進你手裡：「這是義父與金國往來的密令……你拿去吧。別問我為什麼，就當我楊康還有一點良心。」',
        reward: { exp: 9000, pot: 3000, gold: 3000, items: ['w-xiake/jinguo-secret-order'] },
      },
      {
        title: '查驗金國密令', desc: '查看剛剛取得的「金國密令」，確認完顏洪烈南侵與牛家村血案的證據（確保身上帶著金國密令，collect）。',
        goal: { type: 'collect', item: 'w-xiake/jinguo-secret-order', count: 1 },
        done: '密令上金國王印赫然在目，十八年前牛家村血案的始末寫得明明白白：完顏洪烈為奪包惜弱，買通官府，夜襲郭楊兩家。',
        reward: { exp: 6000, pot: 2000, gold: 2000 },
      },
      {
        title: '重返牛家村', desc: '帶著密令從嘉興醉仙樓往西回到臨安牛家村，當面質問完顏洪烈（enter 牛家村）。',
        goal: { type: 'enter', room: 'w-xiake/niujiacun' },
        done: '祠堂前的完顏洪烈緩緩轉過身，看見你手中的密令，臉色一下子沉了下來：「不知死活的東西，真以為憑你也能動本王？」',
        reward: { exp: 6000, pot: 2000, gold: 2000 },
      },
      {
        title: '牛家村決戰', desc: '在牛家村祠堂前與完顏洪烈交手；他是金國王爺，身邊親衛環伺，請以切磋檢定（duel 完顏洪烈）挫其銳氣，不要傷及無辜村民。',
        goal: { type: 'duel', target: 'w-xiake/wanyan-honglie', count: 1 },
        done: '完顏洪烈的金刀脫手落地，親衛們見王爺受制，紛紛退開。他咬牙盯著你：「這筆帳，本王記下了！」說罷翻身上馬，狼狽而去。',
        reward: { exp: 12000, pot: 4000, gold: 4000 },
      },
      {
        title: '醉仙樓覆命', desc: '回嘉興醉仙樓，把金國密令交給柯鎮惡，讓他知道牛家村血案終於有了證據（give 金國密令 to 柯鎮惡）。',
        goal: { type: 'give', npc: 'w-xiake/ke-zhene', item: 'w-xiake/jinguo-secret-order', count: 1 },
        done: '柯鎮惡接過密令，盲眼似有淚光：「好！好！十八年了，總算有人替楊兄弟討回一點公道。這卷楊家槍譜是楊家留下的，你拿去，別讓楊家槍法斷了傳承。」',
        reward: { exp: 30000, pot: 12000, gold: 12000, title: '牛家村義士', items: ['w-xiake/yangjia-qiangpu', 'w-xiake/hujia-daofa-manual'] },
      },
    ],
    finale: '牛家村的風雪停了，祠堂前的血跡卻彷彿還在。楊康站在醉仙樓欄杆邊，望著穆念慈離去的背影，手裡那杯酒許久沒有喝。柯鎮惡把鐵杖重重一頓：「楊家的槍，總算沒斷在這一輩手裡。」',
    thanks: '柯鎮惡拍了拍你的肩：「小兄弟，牛家村欠你一份情。往後若遇上金國狗賊，報老夫的名號——飛天蝙蝠柯鎮惡！」',
  },
  {
    id: 'w-xiake-shendiao',
    title: '神鵰俠侶・峨嵋初陽',
    giver: 'guo-xiang', topic: '峨嵋|初陽|大哥哥', min: 145, levels: '145–215',
    intro: '郭襄立在峨嵋金頂的朝陽裡，衣袂隨山風輕揚，眼裡卻有一絲說不出的悵然：「我常聽人說起絕情谷的斷腸崖，說楊大哥與小龍女姐姐曾在那裡許下十六年之約。程英姐姐與陸無雙姑娘也去了崖邊，聽聞赤練仙子的弟子洪凌波正四處尋事。你若有空，替我去斷腸崖走一遭，看看她們可還安好。」',
    steps: [
      {
        title: '金頂問程英', desc: '在峨嵋金頂問程英，關於楊過與斷腸崖的往事（ask 程英 about 楊過）。',
        goal: { type: 'ask', npc: 'w-xiake/cheng-ying', topic: '楊過|襄陽|十六年' },
        done: '程英放下玉簫，輕聲道：「楊大哥與小龍女姐姐的十六年之約，就刻在斷腸崖上。這朵斷腸花是我在崖邊拾的，你帶上它；無雙表妹性子急，我正擔心她與洪凌波起了衝突。」',
        reward: { exp: 12000, pot: 4000, gold: 4000, items: ['w-xiake/duanchang-hua'] },
      },
      {
        title: '拾取斷腸花', desc: '查看程英交給你的斷腸花，帶著它前往斷腸崖（collect 斷腸花）。',
        goal: { type: 'collect', item: 'w-xiake/duanchang-hua', count: 1 },
        done: '斷腸花的花瓣殷紅如血，花刺細密。程英說，情花入口先甜後苦，像極了世間情愛；帶在身上，也算一份念想。',
        reward: { exp: 7000, pot: 2500, gold: 2500 },
      },
      {
        title: '前往斷腸崖', desc: '從峨嵋金頂往西南下山，經絕情谷情花坡東行，登上斷腸崖（enter 斷腸崖）。',
        goal: { type: 'enter', room: 'w-xiake/duanchang-cliff' },
        done: '崖頂山風獵獵，石碑上「斷腸崖」三個血紅大字刺目驚心。崖邊情花叢中，陸無雙與洪凌波正劍拔弩張。',
        reward: { exp: 9000, pot: 3000, gold: 3000 },
      },
      {
        title: '問陸無雙', desc: '在斷腸崖問陸無雙，關於楊過與十六年之約（ask 陸無雙 about 楊過）。',
        goal: { type: 'ask', npc: 'w-xiake/lu-wushuang', topic: '楊過|斷腸崖|十六年' },
        done: '陸無雙哼了一聲，眼眶卻有些紅：「楊大哥心裡只有小龍女姐姐，我早就知道。可洪凌波那女人憑什麼來斷腸崖撒野？她師父李莫愁當年害了多少人！」',
        reward: { exp: 9000, pot: 3000, gold: 3000 },
      },
      {
        title: '斷腸崖比劍', desc: '洪凌波按著赤練劍從情花叢後轉出，冷笑著要拿陸無雙；與她在斷腸崖切磋（duel 洪凌波），她身懷五毒神掌與冰魄銀針，小心應對。',
        goal: { type: 'duel', target: 'w-xiake/hong-lingbo', count: 1 },
        done: '洪凌波的赤練劍被你震落在地，她捂著發麻的手腕退後兩步，恨恨道：「你等著！我這就回去稟報師父！」說罷展開輕功，下山而去。',
        reward: { exp: 16000, pot: 5000, gold: 5000 },
      },
      {
        title: '回金頂覆命', desc: '回峨嵋金頂，向郭襄覆命（ask 郭襄 about 覆命）。',
        goal: { type: 'ask', npc: 'w-xiake/guo-xiang', topic: '覆命|金頂|掌門' },
        done: '郭襄聽完，雙手合十，望著東方初升的朝陽微微一笑：「無雙姑娘無恙就好。峨嵋初陽，今日總算沒有白照。這卷《峨嵋劍法》與獨孤九劍殘篇，便贈予有緣人吧。」',
        reward: { exp: 48000, pot: 16000, gold: 16000, title: '峨嵋初陽', items: ['w-xiake/emei-jianfa-manual', 'w-xiake/dugu-jiujian-canpian'] },
      },
    ],
    finale: '峨嵋金頂的朝陽躍出雲海，萬丈金光灑在銅殿之上。程英的簫聲悠悠響起，陸無雙靠著石碑，低頭不知在想什麼；遠處山道上，洪凌波的身影已消失在茫茫霧氣裡。郭襄合掌輕誦佛號，目光卻长久地望向襄陽的方向。',
    thanks: '郭襄微笑合十：「峨嵋初陽，照見本心。往後金頂的門，永遠為你敞開。」',
  },
];

const JIANGHU_STORIES = [
  {
    id: 'w-jianghu-meizhuang-qin',
    title: '笑傲江湖・梅莊琴心',
    giver: 'huangzhonggong', topic: '平一指|藥方|心脈', min: 140, levels: '140–225',
    intro: '黃鍾公坐在梅莊琴室的古琴前，指下琴音斷斷續續，末了竟「錚」的一聲斷了一根弦。他苦笑一聲：「老朽這心脈舊疾，連平一指都說藥石難醫。聽說神醫近日在福州向陽巷老宅一帶看診，你替我去問問他，那張藥方究竟還缺什麼；若他問起，就說我這琴心，已經亂了十幾年。」',
    steps: [
      {
        title: '客棧問神醫', desc: '前往福州・向陽巷老宅，向神醫平一指詢問黃鍾公的藥方與心脈舊疾（ask 平一指 about 梅莊）。',
        goal: { type: 'ask', npc: 'w-jianghu/ping-yizhi', topic: '梅莊|琴心|舊疾' },
        done: '平一指放下毛筆，把一張墨跡未乾的脈案遞給你：「黃鍾公這病，一半是琴音傷脈，一半是心病。這是他的脈案，你拿去瞧瞧；地牢裡那位『任教主』近日可不安分，梅莊琴室深處也得小心。」',
        reward: { exp: 11000, pot: 4000, gold: 4000, items: ['w-jianghu/qin-xin-an'] },
      },
      {
        title: '細讀琴心脈案', desc: '查看平一指交給你的「琴心脈案」（collect 琴心脈案）。',
        goal: { type: 'collect', item: 'w-jianghu/qin-xin-an', count: 1 },
        done: '脈案末頁寫著一行小字：「心病還需心藥醫，琴心之結，不在藥石，而在梅莊琴室深處那首未完的舊曲。」',
        reward: { exp: 7000, pot: 2500, gold: 2500 },
      },
      {
        title: '深入梅莊地牢', desc: '從梅莊湖底地牢的入口進入地牢深處，查看琴心守護的那首舊曲（enter 梅莊地牢）。',
        goal: { type: 'enter', room: 'w-jianghu/meizhuang-dungeon' },
        done: '地牢深處寒氣逼人，琴室的餘音卻隱隱從石壁間滲來。一名面目枯瘦的劍僕緩步走出，手中琴心劍泛起幽光：「琴心已亂，請回吧。」',
        reward: { exp: 7000, pot: 2500, gold: 2500 },
      },
      {
        title: '琴心問劍', desc: '與梅莊護琴人「琴心劍僕」切磋（duel 琴心劍僕）；他以琴心劍法鎮守地牢，擊敗他即可取得琴心譜。',
        goal: { type: 'duel', target: 'w-jianghu/meizhuang-qin-guard', count: 1 },
        done: '琴心劍僕的長劍被你震開，他怔怔望著劍柄上的琴徽，忽然長嘆一聲：「這麼多年，總算有人肯聽完這首曲子了。這卷《琴心譜》，你帶去給老爺吧。」',
        reward: { exp: 14000, pot: 4500, gold: 4500 },
      },
      {
        title: '琴室覆命', desc: '返回梅莊琴室，把琴心譜交給黃鍾公，聽他續完那首舊曲（ask 黃鍾公 about 餘韻）。',
        goal: { type: 'ask', npc: 'w-jianghu/huangzhonggong', topic: '餘韻|舊曲|心結' },
        done: '黃鍾公接過琴心譜，指尖微顫，重新撥動琴弦。琴音由澀轉暢，如清泉流過松石，末了餘韻裊裊，久久不散。他長長吐出一口氣：「多年心結，今日總算了了。這卷琴心譜與平神醫的醫書，你收下吧。」',
        reward: { exp: 42000, pot: 14000, gold: 14000, title: '梅莊琴心', items: ['w-jianghu/qin-xin-jianpu', 'w-xiake/yaowang-dujing'] },
      },
    ],
    finale: '梅莊琴室的燈亮了一夜。黃鍾公重新換上一根新弦，把未完的曲子從頭到尾彈了一遍。琴聲穿過湖面，驚起幾隻夜鷺；湖底地牢深處，連任我行都難得沉默了片刻。',
    thanks: '黃鍾公撫著琴弦，臉上露出多年未見的笑意：「知音難遇。往後你來梅莊，不必通報，直接到琴室喝茶聽琴便是。」',
  },
];

export function applyJinyongShediao(zone) {
  if (!zone || typeof zone !== 'object') return zone;
  zone.items ||= {};
  zone.npcs ||= {};
  zone.rooms ||= {};
  zone.stories ||= [];

  if (zone.id === 'w-xiake') {
    for (const [k, it] of Object.entries(XIAKE_ITEMS)) if (!zone.items[k]) zone.items[k] = it;
    for (const [k, npc] of Object.entries(XIAKE_NPCS)) if (!zone.npcs[k]) zone.npcs[k] = npc;
    for (const [k, room] of Object.entries(XIAKE_ROOMS)) {
      if (!zone.rooms[k]) {
        zone.rooms[k] = makeRoom(room);
      } else {
        // 其他補遺模組可能已先建立同名房間（例如峨嵋金頂）；只補不足，不覆寫既有內容。
        const r = zone.rooms[k];
        r.details ||= {};
        for (const [dk, dv] of Object.entries(room.details || {})) if (!(dk in r.details)) r.details[dk] = dv;
        r.spawns ||= [];
      }
    }

    addExit(zone, 'tavern', 'east', 'niujiacun', '東邊石橋通向臨安牛家村。');
    addExit(zone, 'dali-city', 'northeast', 'emei-jinding', '東北入蜀山道通往峨嵋金頂。');
    addExit(zone, 'emei-jinding', 'southwest', 'dali-city', '西南下山回大理城。');
    addExit(zone, 'jueqing-gate', 'east', 'duanchang-cliff', '東邊絕壁之上便是斷腸崖。');

    addSpawn(zone, 'niujiacun', 'mu-nianci');
    addSpawn(zone, 'niujiacun', 'wanyan-honglie');
    addSpawn(zone, 'jiaxing-tavern', 'ke-zhene');
    addSpawn(zone, 'jiaxing-tavern', 'yang-kang');
    addSpawn(zone, 'emei-jinding', 'guo-xiang');
    addSpawn(zone, 'emei-jinding', 'cheng-ying');
    addSpawn(zone, 'duanchang-cliff', 'lu-wushuang');
    addSpawn(zone, 'duanchang-cliff', 'hong-lingbo');

    for (const st of XIAKE_STORIES) if (!zone.stories.some((s) => s.id === st.id)) zone.stories.push(st);
  } else if (zone.id === 'w-jianghu') {
    for (const [k, it] of Object.entries(JIANGHU_ITEMS)) if (!zone.items[k]) zone.items[k] = it;
    for (const [k, npc] of Object.entries(JIANGHU_NPCS)) if (!zone.npcs[k]) zone.npcs[k] = npc;
    addSpawn(zone, 'meizhuang-dungeon', 'meizhuang-qin-guard');

    // 笑傲既有角色等級校正（level-rebalance.js 沒有覆寫這些 id）。
    const levels = { 'yu-canghai': 195, 'qingcheng-rank2': 195, 'tian-boguang': 165, 'ping-yizhi': 140, 'huangzhonggong': 225, 'renwo-xing': 270 };
    for (const [k, lv] of Object.entries(levels)) if (zone.npcs[k]) zone.npcs[k].level = lv;
    // 二階掌門與主線余滄海同名會令 ally 目標歧義：保留主 NPC 為「余滄海」，二階掌門顯示為「青城長老」。
    if (zone.npcs['qingcheng-rank2']) {
      zone.npcs['qingcheng-rank2'].name = '青城長老';
      zone.npcs['qingcheng-rank2'].title = '青城派掌門・余滄海';
      zone.npcs['qingcheng-rank2'].ids = ['qingcheng elder', '青城長老', '青城長老玄真'];
    }
    for (const [id, map] of Object.entries(ASK_ADD)) {
      const key = id.replace(/^w-jianghu\//, '');
      addAsk(zone.npcs[key], map);
    }
    for (const st of JIANGHU_STORIES) if (!zone.stories.some((s) => s.id === st.id)) zone.stories.push(st);
    // 補齊既有笑傲人物的兵器與絕招（原資料僅有技能與掉落）。
    const extraAbilities = {
      'renwo-xing': [
        { name: '吸星大法', kind: 'damage', mult: 2.9, chance: 0.16, msg: '$N五指一張，吸星大法猛然催動，$n只覺內力如江河決堤般湧向$N掌心，$l劇痛難當！' },
        { name: '日月同輝', kind: 'aoe', mult: 1.85, chance: 0.1, msg: '$N袖袍一揮，日月神教絕學如日月同輝般罩向四周！' },
      ],
      'tian-boguang': [
        { name: '狂風快刀', kind: 'damage', mult: 2.5, chance: 0.16, msg: '$N$w一抖，狂風快刀連綿不絕，刀光如暴風般捲向$n的$l！' },
        { name: '萬里獨行', kind: 'busy', rounds: 1, chance: 0.1, msg: '$N身法一晃，萬里獨行步快如鬼魅，$n一時竟捉不住他的身影！' },
      ],
      'huangzhonggong': [
        { name: '七弦無形劍', kind: 'damage', mult: 2.6, chance: 0.15, msg: '$N指尖在琴弦上一撥，七弦無形劍氣破空而出，直刺$n的$l！' },
        { name: '琴音攝魂', kind: 'busy', rounds: 2, chance: 0.11, msg: '$N琴音忽轉低沉，如泣如訴，$n心神一震，竟忘了出招！' },
      ],
    };
    const extraWeapons = { 'renwo-xing': 'common/steel-sword', 'tian-boguang': 'common/steel-saber', 'huangzhonggong': 'common/steel-sword' };
    for (const [k, abs] of Object.entries(extraAbilities)) {
      const npc = zone.npcs[k];
      if (!npc) continue;
      if (!(npc.abilities || []).length) npc.abilities = abs;
      if (!npc.weapon) npc.weapon = extraWeapons[k];
    }
  }
  return zone;
}

// 金庸補遺 v84：《飛狐外傳》／《雪山飛狐》、《書劍恩仇錄》、《白馬嘯西風》、《鴛鴦刀》。
// 由 jinyong-extra.js 在 w-xiake 載入時呼叫；本模組只新增 w-xiake 的 rooms／npcs／items／stories，
// 不覆蓋既有內容、不改其他世界。為避免與既有 NPC／物品衝突，所有 local key 均加作品前綴。

const Z = 'w-xiake';
const W = (key) => `${Z}/${key}`;

// ---------- 新增物品（武器／防具／信物／秘笈由 jinyong-arts.js 提供） ----------
const ITEMS = {
  // 飛狐／雪山
  'feihu-hujia-blade': { name: '胡家刀', ids: ['hujia blade', 'hu family blade', '胡家刀', '胡家寶刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 155 }, value: 68000, weight: 4, desc: '遼東胡家世代相傳的厚背鋼刀，刀身沉黑無光，刀背鑄有「雪山」二字。胡一刀憑此刀與苗人鳳大戰雪谷，刀法至樸至剛，後人稱「胡家刀法」。' },
  'feihu-miaojia-sword': { name: '苗家劍', ids: ['miaojia sword', 'miao family sword', '苗家劍', '打遍天下無敵手'], unit: '柄', type: 'weapon', weapon: { skill: 'sword', damage: 150 }, value: 66000, weight: 3, desc: '「打遍天下無敵手」苗人鳳的佩劍，劍身細長如秋水，出鞘時寒光一線。苗家劍法堂堂正正，大開大闔，一招「提撩劍白鶴舒翅」名震天下。' },
  'feihu-saber': { name: '飛狐快刀', ids: ['feihu saber', 'hu fei saber', '飛狐快刀', '胡斐佩刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 120 }, value: 42000, weight: 3, desc: '胡斐行走江湖所用的鋼刀，柄上纏著舊布，刀鞘磨得發亮。刀法雖承胡家，卻多了幾分少年人的凌厲與急智。' },
  'yaowang-needle': { name: '藥王神針', ids: ['yaowang needle', 'medicine king needle', '藥王神針', '藥王針'], unit: '支', type: 'weapon', weapon: { skill: 'unarmed', damage: 45 }, value: 18000, weight: 1, desc: '程靈素隨身攜帶的細長金針，針囊中分門別類插著解藥與毒藥；既可救人於垂死，也可在一瞬間封住敵人的穴道。' },
  'ziyi-whip': { name: '紫衣軟鞭', ids: ['ziyi whip', 'purple whip', '紫衣軟鞭', '紫衣鞭'], unit: '條', type: 'weapon', weapon: { skill: 'whip', damage: 85 }, value: 26000, weight: 2, desc: '袁紫衣慣用的紫綢軟鞭，鞭身柔韌如蛇，舞動時紫影翻飛；她雖為女流，鞭法卻盡得名師真傳。' },
  'ruolan-pipa': { name: '若蘭琵琶', ids: ['ruolan pipa', 'pipa', '若蘭琵琶', '苗若蘭琵琶'], unit: '把', type: 'weapon', weapon: { skill: 'unarmed', damage: 25 }, value: 9000, weight: 3, desc: '苗若蘭撫琴所用的紫檀琵琶，音色清越；她從不以此傷人，但琴音起時，雪谷中的風雪也似為之一靜。' },
  'tian-blade': { name: '田家刀', ids: ['tian blade', 'tian family blade', '田家刀', '田歸農佩刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 95 }, value: 32000, weight: 3, desc: '田歸農行走官府與江湖之間的佩刀，刀鞘鑲銀，刀身卻隱隱透著一層寒氣；此人慣以笑臉藏刀。' },
  'fukang-fan': { name: '福康安折扇', ids: ['fukang fan', 'fukang an fan', '福康安折扇', '福大帥折扇'], unit: '柄', type: 'weapon', weapon: { skill: 'sword', damage: 65 }, value: 22000, weight: 1, desc: '乾隆朝權臣福康安手中時常搖著的泥金折扇，扇骨暗藏鋒刃；大內侍衛的功夫，多半藏在這柄扇子之後。' },
  'yanji-saber': { name: '閻基刀', ids: ['yanji saber', 'yan ji saber', '閻基刀', '閻基佩刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 55 }, value: 16000, weight: 2, desc: '閻基從遼東鏢隊裡順手摸來的舊刀，刀口有幾處崩缺，卻被他當作寶貝一般磨了又磨。' },

  // 書劍
  'shujian-chen-fan': { name: '陳家洛摺扇', ids: ['chen fan', 'chen jialuo fan', '陳家洛摺扇', '紅花會摺扇'], unit: '柄', type: 'weapon', weapon: { skill: 'unarmed', damage: 115 }, value: 46000, weight: 1, desc: '紅花會總舵主陳家洛的素面摺扇，扇面題著「敬請光臨」，看似溫文，扇骨與拳招配合卻能打出百花錯拳的精髓。' },
  'shujian-huo-sword': { name: '翠羽劍', ids: ['cuiyu sword', 'huo qingtong sword', '翠羽劍', '霍青桐佩劍'], unit: '柄', type: 'weapon', weapon: { skill: 'sword', damage: 110 }, value: 44000, weight: 2, desc: '天山雙鷹傳給霍青桐的寶劍，劍柄繫著一支翠綠羽毛；劍法輕靈矯健，宛如天山上的雪蓮迎風。' },
  'kasi-li-ribbon': { name: '香香公主綾帶', ids: ['kasi li ribbon', 'xiangxiang ribbon', '香香公主綾帶', '喀絲麗綾帶'], unit: '條', type: 'weapon', weapon: { skill: 'whip', damage: 22 }, value: 8000, weight: 1, desc: '喀絲麗身上所繫的雪白綾帶，帶著回疆冰山的清冷香氣；她不會武功，卻能以此在沙漠中遮陽引路。' },
  'qianlong-fan': { name: '乾隆玉扇', ids: ['qianlong fan', 'emperor fan', '乾隆玉扇', '乾隆折扇'], unit: '柄', type: 'weapon', weapon: { skill: 'sword', damage: 65 }, value: 28000, weight: 1, desc: '乾隆帝微服江南時所執的玉骨折扇，扇墜是一枚羊脂白玉；扇法雖是玩票，卻也有大內高手的水準。' },
  'wentailai-saber': { name: '奔雷刀', ids: ['wentailai saber', 'thunder saber', '奔雷刀', '文泰來佩刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 125 }, value: 48000, weight: 4, desc: '紅花會四當家「奔雷手」文泰來的厚背大刀，刀勢如雷，一擊之威足以裂石開碑。' },
  'lufeiqing-sword': { name: '綿裡針劍', ids: ['lufeiqing sword', 'lu feiqing sword', '綿裡針劍', '陸菲青佩劍'], unit: '柄', type: 'weapon', weapon: { skill: 'sword', damage: 120 }, value: 45000, weight: 2, desc: '武當名宿陸菲青的佩劍，劍身細軟如綿，卻能於無聲處刺出致命一擊；人稱「綿裡針」，劍如其人。' },
  'zhangzhaozhong-sword': { name: '凝碧劍', ids: ['zhangzhaozhong sword', 'ningbi sword', '凝碧劍', '張召重佩劍'], unit: '柄', type: 'weapon', weapon: { skill: 'sword', damage: 130 }, value: 52000, weight: 3, desc: '火手判官張召重的佩劍，劍身泛著幽碧寒光；他為清廷效力，劍法狠辣，與武當同門的綿柔劍意截然不同。' },
  'wuchen-sword': { name: '追風劍', ids: ['wuchen sword', 'zhui feng sword', '追風劍', '無塵佩劍'], unit: '柄', type: 'weapon', weapon: { skill: 'sword', damage: 125 }, value: 48000, weight: 2, desc: '紅花會二當家「追風劍」無塵道長的佩劍，快劍如風；他雖是道人打扮，性烈如火，劍下從不容情。' },
  'yuyutong-flute': { name: '金笛', ids: ['yuyutong flute', 'golden flute', '金笛', '余魚同金笛'], unit: '支', type: 'weapon', weapon: { skill: 'sword', damage: 70 }, value: 24000, weight: 1, desc: '紅花會十四當家「金笛秀才」余魚同的兵器，以純金鑄成，笛聲可傳情，笛身亦可作劍；笛中暗藏幾枚喂毒細針。' },

  // 白馬
  'baima-wenxiu-sword': { name: '白馬劍', ids: ['baima sword', 'li wenxiu sword', '白馬劍', '李文秀佩劍'], unit: '柄', type: 'weapon', weapon: { skill: 'sword', damage: 55 }, value: 18000, weight: 2, desc: '李文秀自中原帶到哈薩克的短劍，劍鞘上刻著一隻奔馬；她憑這柄劍在大漠中走出自己的路。' },
  'supu-knife': { name: '蘇普獵刀', ids: ['supu knife', 'hunter knife', '蘇普獵刀', '哈薩克獵刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 35 }, value: 9000, weight: 2, desc: '哈薩克少年蘇普用來剝皮、切肉、防身的彎刀，刀柄裹著羊皮；草原上的刀法不講究好看，只求快與準。' },
  'aman-whip': { name: '阿曼馬鞭', ids: ['aman whip', 'horse whip', '阿曼馬鞭', '草原馬鞭'], unit: '條', type: 'weapon', weapon: { skill: 'whip', damage: 30 }, value: 8500, weight: 1, desc: '哈薩克姑娘阿曼的皮馬鞭，平日用來趕羊，偶爾也甩向不懷好意的陌生人。' },
  'jigrandpa-staff': { name: '計老人木杖', ids: ['jigrandpa staff', 'ji staff', '計老人木杖', '計爺爺木杖'], unit: '根', type: 'weapon', weapon: { skill: 'staff', damage: 95 }, value: 26000, weight: 3, desc: '計爺爺趕羊用的老木杖，杖身被手掌磨得油亮；看似普通，握在他手裡卻比許多名門兵器更穩。' },
  'waerlazi-saber': { name: '瓦爾拉齊彎刀', ids: ['waerlazi saber', 'war lord saber', '瓦爾拉齊彎刀', '大漠彎刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 105 }, value: 38000, weight: 3, desc: '大漠豪強瓦爾拉齊的厚刃彎刀，刀面刻著狼頭；他帶著手下橫行商道，死在這柄刀下的旅人不知凡幾。' },

  // 鴛鴦刀
  'yuanyang-xiao-sabre': { name: '蕭中慧短刀', ids: ['xiaozhonghui sabre', 'xiao sabre', '蕭中慧短刀', '中慧短刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 65 }, value: 22000, weight: 2, desc: '蕭中慧貼身所用的短刀，刀鞘上繡著一對鴛鴦；她性子爽朗，出刀乾脆，頗有乃父蕭半和之風。' },
  'yuanyang-yuan-sword': { name: '袁冠南佩劍', ids: ['yuanguannan sword', 'yuan sword', '袁冠南佩劍', '冠南劍'], unit: '柄', type: 'weapon', weapon: { skill: 'sword', damage: 65 }, value: 22000, weight: 2, desc: '書生袁冠南的佩劍，劍穗是蕭中慧所贈的紅繩；他原本手無縛雞之力，卻在客棧風波中學會了擔當。' },
  'linyulong-blade': { name: '林玉龍刀', ids: ['linyulong blade', 'lin blade', '林玉龍刀', '玉龍刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 100 }, value: 36000, weight: 3, desc: '林玉龍的隨身鋼刀，刀柄纏著任飛燕親手織的紅布；夫妻二人以「夫妻刀法」聞名江湖。' },
  'renfeiyan-blade': { name: '任飛燕刀', ids: ['renfeiyan blade', 'ren blade', '任飛燕刀', '飛燕刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 100 }, value: 36000, weight: 3, desc: '任飛燕的細長柳葉刀，刀光起落如飛燕掠水；夫妻刀法一剛一柔，她的刀正是其中輕靈的那一路。' },
  'zhuotianxiong-saber': { name: '卓天雄大刀', ids: ['zhuotianxiong saber', 'zhuo saber', '卓天雄大刀', '大內大刀'], unit: '柄', type: 'weapon', weapon: { skill: 'blade', damage: 110 }, value: 40000, weight: 5, desc: '大內高手卓天雄的厚背大刀，刀身沉重，劈砍時帶起呼呼風聲；他奉朝廷之命爭奪鴛鴦刀。' },
  'yuanyang-blade': { name: '鴛鴦刀', ids: ['yuanyang blade', 'mandarin duck blade', '鴛鴦刀', '鴛鴦雙刀'], unit: '對', type: 'weapon', weapon: { skill: 'blade', damage: 80 }, value: 32000, weight: 2, desc: '江湖傳聞「仁者無敵」的鴛鴦雙刀，刀身一長一短，刀柄各刻半隻鴛鴦；兩刀合璧，才是真正的鴛鴦刀法。' },

  // 防具／飾品
  'feihu-snow-cloak': { name: '雪山飛狐裘', ids: ['snow fox cloak', 'feihu cloak', '雪山飛狐裘', '飛狐裘'], unit: '件', type: 'armor', armor: { slot: 'body', ac: 18 }, value: 52000, weight: 4, desc: '以遼東雪狐皮縫成的白色大裘，輕軟保暖，雪地裡幾乎與風雪融為一色；衣襟內側繡著一隻奔躍的雪狐。' },
  'baima-snow-cloak': { name: '白馬雪裘', ids: ['white horse cloak', 'baima cloak', '白馬雪裘', '高昌雪裘'], unit: '件', type: 'armor', armor: { slot: 'body', ac: 14 }, value: 28000, weight: 3, desc: '哈薩克牧民所製的羊皮雪裘，領口綴著白馬毛；穿著它走過高昌迷宮外的風雪，能擋住刺骨寒氣。' },
  'shujian-jade': { name: '紅花會玉珮', ids: ['honghua jade', 'red flower jade', '紅花會玉珮', '紅花玉珮'], unit: '枚', type: 'armor', armor: { slot: 'accessory', ac: 8 }, value: 36000, weight: 1, desc: '紅花會頭目所用的白玉佩，正面刻牡丹，背面刻「為民請命」四字；見佩如見總舵主。' },

  // 任務信物／寶藏
  'liaodong-blade-letter': { name: '遼東刀約密函', ids: ['liaodong letter', 'blade letter', '遼東刀約密函', '刀約密函'], unit: '封', type: 'misc', value: 6000, weight: 1, desc: '苗人鳳珍藏的舊信，信紙已泛黃，末尾是胡一刀與苗人鳳當年的刀約：待雪停之日，再於雪谷一決。信中還提到田歸農暗中勾結官府的蛛絲馬跡。' },
  'honghua-token': { name: '紅花會信物', ids: ['honghua token', 'red flower token', '紅花會信物', '紅花令'], unit: '枚', type: 'misc', value: 6000, weight: 1, desc: '紅花會聯絡用的銅製令牌，一面刻紅花，一面刻「義」字；文泰來被囚六和塔前，將它交給了可靠之人。' },
  'gaochang-map': { name: '高昌迷宮地圖', ids: ['gaochang map', 'maze map', '高昌迷宮地圖', '高昌地圖'], unit: '卷', type: 'misc', value: 6000, weight: 1, desc: '計爺爺珍藏的羊皮地圖，以回疆文字標出高昌迷宮的入口、暗道與寶庫方位；紙角沾著大漠的細沙。' },
  'gaochang-treasure': { name: '高昌寶藏', ids: ['gaochang treasure', 'gaochang jewels', '高昌寶藏', '高昌珍寶'], unit: '箱', type: 'misc', value: 88000, weight: 6, desc: '高昌迷宮寶庫中的寶物：金銀器皿、西域寶石與一冊漢回對照的古老典籍。李文秀說，最珍貴的不是金銀，而是典籍裡記載的故鄉往事。' },
  'yuanyang-blade-token': { name: '鴛鴦刀信物', ids: ['yuanyang token', 'mandarin duck token', '鴛鴦刀信物', '鴛鴦信物'], unit: '枚', type: 'misc', value: 6000, weight: 1, desc: '刻著半隻鴛鴦的銅牌，據說是蕭半和留下的信物；任飛燕將它交給前來相助的人，作為引見卓天雄的憑證。' },
};

// ---------- 戰鬥招式小工具 ----------
const dmg = (name, mult, chance = 0.16) => ({ name, kind: 'damage', mult, chance, msg: `$N使出「${name}」，$w帶起一道勁風，直取$n的$l！` });
const aoe = (name, mult = 1.7, chance = 0.1) => ({ name, kind: 'aoe', mult, chance, msg: `$N身形一轉，使出「${name}」，勁風如浪掃向四周，逼得$n連退數步！` });
const busy = (name, rounds = 1, chance = 0.1) => ({ name, kind: 'busy', rounds, chance, msg: `$N使出「${name}」，$n只覺心神一震，一時間竟忘了回招！` });
const heal = (name, amount = 0.12, chance = 0.18) => ({ name, kind: 'heal', amount, chance, msg: `$N運起「${name}」，真氣流轉周身，傷勢稍緩。` });

// 技能表：預設四項基本武功；有特殊武學者另外加入並設為主要武學。
const sk = (main, level, art = null) => {
  const s = { [main]: level, force: level - 5, dodge: level - 8, parry: level - 4 };
  if (art) { s[art] = level; s[main] = level; }
  return s;
};
const en = (main, art = null) => (art ? { [main]: art, parry: art } : { [main]: main, parry: main });

// ---------- 26 位（＋補余魚同共 28 位）金庸補遺人物 ----------
const NPCS = {
  // ===== 飛狐外傳／雪山飛狐（9） =====
  'hu-yidao': {
    name: '胡一刀', title: '遼東刀王・雪山飛狐', ids: ['hu yidao', 'yidao', 'hu', '胡一刀', '遼東刀王'], gender: 'male', level: 285,
    desc: '遼東雪原上最負盛名的刀客，身材魁梧，濃眉大眼，笑起來豪氣干雲。他承胡家刀法，刀勢厚重大開大闔，為人光明磊落，平生只服苗人鳳一個對手。每年雪停之時，便與苗人鳳在雪谷赴那場未了的刀約。',
    flags: ['spar'], skills: sk('blade', 285, 'hujia-daofa'), enable: en('blade', 'hujia-daofa'), weapon: 'feihu-hujia-blade',
    abilities: [dmg('胡家快刀', 2.9, 0.18), aoe('雪谷刀罡', 1.9, 0.1)],
    drops: [{ item: 'feihu-hujia-blade', chance: 1 }, { item: 'hujia-daofa-manual', chance: 1 }],
    chat: { chance: 0.03, lines: ['*拍了拍刀背，豪邁笑道：「苗兄，今年的雪停得早，咱們的刀約也該續上了。」', '胡家刀法沒有花巧，講的就是一個「正」字。'] },
    ask: {
      '遼東刀約|雪山飛狐|胡家刀法': '我與苗人鳳每年雪停之日必在雪谷一戰，這是胡苗兩家的刀約，也是我這輩子最痛快的事。今年田歸農那廝在商家堡鬼鬼祟祟，我怕刀約要生出變故。',
      '苗人鳳|苗家劍法|決戰': '苗人鳳號稱「打遍天下無敵手」，他的苗家劍法確實配得上這五個字。我倆交手十餘年，誰也沒能真正勝過誰。',
      '田歸農|閻基|商家堡': '田歸農表面上是商家堡的莊主，跟官府走得極近；閻基那大夫更不是好東西，我的刀譜殘頁就是被他偷走的。',
      '胡斐|兒子|胡家': '胡斐那孩子性子像我，急躁了些，卻有一副好心腸。若我不在，他可要學會自己拿主意。',
    },
  },
  'miao-renfeng': {
    name: '苗人鳳', title: '打遍天下無敵手・金面佛', ids: ['miao renfeng', 'renfeng', 'miao', '苗人鳳', '金面佛', '打遍天下無敵手'], gender: 'male', level: 280,
    desc: '身材瘦長、面色蠟黃的冷面劍客，人稱「金面佛」。他寡言少語，劍法卻堂皇正大，一招「提撩劍白鶴舒翅」威震江湖。他與胡一刀惺惺相惜，卻因田歸農的挑撥與胡家刀約結下難解的心結。',
    flags: ['spar'], skills: sk('sword', 280, 'miaojia-jianfa'), enable: en('sword', 'miaojia-jianfa'), weapon: 'feihu-miaojia-sword',
    abilities: [dmg('苗家劍法', 2.8, 0.17), busy('白虹舒臂', 2, 0.1)],
    drops: [{ item: 'feihu-miaojia-sword', chance: 1 }, { item: 'miaojia-jianfa-manual', chance: 1 }],
    chat: { chance: 0.03, lines: ['*冷冷看了你一眼：「你的刀，還不夠穩。」', '苗家劍法只求堂堂正正，不屑偷襲。'] },
    ask: {
      '苗家劍法|苗人鳳|打遍天下無敵手': '打遍天下無敵手不是狂妄，是提醒自己：學無止境，天下總有更高明的劍。苗家劍法每一招都光明磊落，敗也要敗得明白。',
      '胡一刀|胡家刀法|決戰': '胡一刀是我此生唯一敬重的對手。田歸農卻說他使詐……不可能，胡一刀不是那種人。',
      '苗若蘭|女兒|若蘭': '若蘭自小在雪谷長大，膽子小，心卻細。我這輩子最放不下的就是她。',
      '田歸農|閻基|商家堡': '田歸農此人笑裡藏刀，我已派人查他；閻基偷了胡家刀譜，遲早要付出代價。',
      '遼東刀約|雪山飛狐|苗家劍法': '今年的刀約，我本不想再等。既然你來了，就先替我查清胡一刀當年的死因。',
    },
  },
  'hu-fei': {
    name: '胡斐', title: '飛狐・胡家刀傳人', ids: ['hu fei', 'afei hu', '胡斐', '飛狐', '雪山飛狐'], gender: 'male', level: 235,
    desc: '二十歲出頭的年輕刀客，濃眉大眼，性子爽朗而帶三分任性。他繼承了胡一刀的胡家刀法，也繼承了父親那副俠義心腸。為查明父親死因，他孤身踏遍遼東、商家堡與江湖各路。',
    flags: ['spar'], skills: sk('blade', 235, 'hujia-daofa'), enable: en('blade', 'hujia-daofa'), weapon: 'feihu-saber',
    abilities: [dmg('胡家刀法', 2.5, 0.17), aoe('飛狐快刀', 1.7, 0.1)],
    drops: [{ item: 'feihu-saber', chance: 1 }, { item: 'common/neili-pill', chance: 0.35 }],
    chat: { chance: 0.04, lines: ['*拍了拍腰間鋼刀：「我爹的刀法，我總有一天要練到他那樣。」', '程姑娘說她懂醫毒，其實她比我聰明多了。'] },
    ask: {
      '遼東刀約|雪山飛狐|胡家刀法|胡一刀': '我爹胡一刀每年雪停都去雪谷赴苗人鳳的刀約，今年卻有人從中作梗。你若肯陪我走一趟商家堡，我便把胡家刀法的來龍去脈說給你聽。',
      '胡一刀|父親|胡家刀法': '我爹的胡家刀法，刀勢厚得像遼東的雪；他常說，刀可以殺人，也可以護人，看握刀的人怎麼選。',
      '苗人鳳|苗若蘭|苗家': '苗人鳳是爹生平最敬重的對手，若蘭姑娘……唉，我答應過要照看她。',
      '程靈素|藥王谷|袁紫衣': '程姑娘在藥王谷長大，醫毒雙絕；袁姑娘脾氣古靈精怪，可本事也不小。她們都幫過我。',
      '田歸農|福康安|商家堡': '田歸農表面客氣，眼神卻像毒蛇；福康安是朝廷的權貴，商家堡裡藏著不少官府的人。',
    },
  },
  'cheng-lingsu': {
    name: '程靈素', title: '藥王谷傳人・毒手藥王', ids: ['cheng lingsu', 'lingsu', 'cheng', '程靈素', '藥王谷'], gender: 'female', level: 140,
    desc: '身材瘦小、面容清秀的少女，一雙眼睛亮得驚人。她是毒手藥王的關門弟子，自幼在藥王谷與毒草為伴，醫術與用毒之術皆臻化境。她看似柔弱，行事卻極為果決，隨身藥囊中既有救命的靈藥，也有殺人於無形的奇毒。',
    flags: ['nokill', 'spar'], skills: sk('unarmed', 140, 'yaowang-shenpian'), enable: en('unarmed', 'yaowang-shenpian'), weapon: 'yaowang-needle',
    abilities: [dmg('藥王神針', 2.4, 0.16), heal('藥王真氣', 0.16, 0.2)],
    drops: [{ item: 'yaowang-needle', chance: 1 }, { item: 'yaowang-dujing', chance: 1 }],
    chat: { chance: 0.04, lines: ['*低頭整理藥囊：「這味藥有毒，你別碰。」', '胡大哥的傷口已無大礙，只是他總不愛惜自己。'] },
    ask: {
      '藥王谷|藥王神篇|毒經|醫毒': '藥王谷的規矩是：藥可救人，毒亦可殺人；用毒之人，要先學會敬畏生命。這部《藥王神篇・毒經》是我師父留下的心血。',
      '胡斐|大哥|胡家': '胡大哥為人直率，有時候像個沒長大的孩子。可他心裡裝著別人，這在江湖上很難得。',
      '袁紫衣|師姐|紫衣': '紫衣姐姐性子比我活潑，也比我任性；她總說我太悶，其實我只是不知道該怎麼跟人說笑。',
      '苗人鳳|眼睛|醫治': '苗大俠的眼睛被毒物所傷，尋常大夫是治不好的。我翻遍藥經，還缺一味七心海棠。',
      '毒|解毒|七心海棠': '七心海棠是天下奇毒，也是解毒聖藥；以毒攻毒四個字說來容易，真正下手時，半分劑量也錯不得。',
    },
  },
  'yuan-ziyi': {
    name: '袁紫衣', title: '紫衣女俠・峨嵋門下', ids: ['yuan ziyi', 'ziyi', '袁紫衣', '紫衣'], gender: 'female', level: 165,
    desc: '一身紫衣、腰繫軟鞭的年輕女俠，容貌明豔，行事卻帶幾分古靈精怪。她自稱峨嵋弟子，對胡斐時而捉弄、時而相助；其身世與福康安、商家堡之間似有許多不能明言的牽連。',
    flags: ['spar'], skills: sk('whip', 165), enable: en('whip'), weapon: 'ziyi-whip',
    abilities: [dmg('紫衣軟鞭', 2.4, 0.16), busy('峨嵋幻步', 1, 0.1)],
    drops: [{ item: 'ziyi-whip', chance: 1 }, { item: 'common/neili-pill', chance: 0.3 }],
    chat: { chance: 0.04, lines: ['*把玩著鞭梢，笑嘻嘻道：「你猜我為什麼穿紫衣？」', '有些事情，不是我不想說，是說了也沒人信。'] },
    ask: {
      '袁紫衣|身世|師傅': '我的身世？你問得可真直接。反正我從小在峨嵋長大，紫衣是我自己挑的顏色。',
      '胡斐|程靈素|藥王谷': '胡斐那個傻瓜，身邊有個程靈素還不知道珍惜。程姑娘醫術好，人也好，就是太不愛說話。',
      '福康安|商家堡|馬春花': '商家堡的事，你最好少打聽。福康安是朝廷的人，他想要的東西，從來不擇手段。',
      '紫衣|尼姑|峨嵋': '我雖在峨嵋學武，卻不是你想的那種清心寡慾的尼姑。吃喝玩樂，我樣樣都來。',
    },
  },
  'miao-ruolan': {
    name: '苗若蘭', title: '雪谷琴心・苗家千金', ids: ['miao ruolan', 'ruolan', '苗若蘭', '若蘭'], gender: 'female', level: 80,
    desc: '苗人鳳的獨生女兒，自幼在雪谷長大，不諳世事卻心思澄澈。她生得秀麗溫柔，琴彈得極好，一頭長髮如瀑；面對陌生少年時會臉紅低頭，卻在關鍵時刻比誰都勇敢。',
    flags: ['nokill', 'spar'], skills: { unarmed: 55, parry: 55, dodge: 80, force: 60 }, enable: en('unarmed'), weapon: 'ruolan-pipa',
    abilities: [busy('清音撫琴', 1, 0.08), heal('蘭心自守', 0.1, 0.15)],
    drops: [{ item: 'ruolan-pipa', chance: 1 }, { item: 'common/salve', chance: 0.4 }],
    chat: { chance: 0.04, lines: ['*抱起琵琶，輕聲問道：「你是爹的朋友嗎？」', '雪谷的冬天很長，可是有爹在，我從不覺得冷。'] },
    ask: {
      '苗若蘭|苗人鳳|女兒': '爹爹總說外面的人心險惡，可我覺得，只要自己以誠待人，別人自然也會以誠待我。',
      '胡斐|雪山|少年': '那位胡大哥在雪地裡救過我，他的刀很快，人卻笨笨的，連話都說不好。',
      '雪山飛狐|遼東|雪谷': '雪谷深處有一間胡家舊居，爹說那裡住過一位很了不起的刀客。每到大雪封山，我就在窗口彈琴。',
      '琴|琵琶|花': '這首曲子是娘教我的。她說，琴聲可以傳到很遠的地方，傳給想念的人聽。',
    },
  },
  'tian-guinong': {
    name: '田歸農', title: '商家堡主・笑面藏刀', ids: ['tian guinong', 'guinong', '田歸農', '田家', '商家堡主'], gender: 'male', level: 175,
    desc: '商家堡莊主，衣著體面、談吐斯文，見人總是帶著三分笑。然而他野心極大，暗中勾結福康安與官府，算計胡一刀、苗人鳳，甚至不惜利用身邊的每一個人。他雖非絕頂高手，卻最擅長在背後捅刀。',
    flags: ['boss', 'spar'], skills: sk('blade', 175), enable: en('blade'), weapon: 'tian-blade',
    abilities: [dmg('田家刀法', 2.5, 0.17), busy('笑裡藏刀', 2, 0.12)],
    drops: [{ item: 'tian-blade', chance: 1 }, { item: 'common/neili-pill', chance: 0.35 }],
    chat: { chance: 0.04, lines: ['*笑吟吟地拱手：「遠道而來，不如先喝杯茶？」', '江湖上的事，何必打打殺殺？坐下來談，總有辦法的。'] },
    ask: {
      '田歸農|商家堡|田家': '田某不過是商家堡一介莊主，平日管管田產、招呼過路朋友。這位少俠問這些，莫非懷疑田某？',
      '胡一刀|苗人鳳|遼東': '胡一刀脾氣暴躁，苗人鳳又自負得很，這兩人的刀約不過是意氣之爭。田某只是替他們惋惜。',
      '福康安|官府|馬春花': '福大帥是朝廷重臣，田某與他有些生意往來，也是為了商家堡上下數十口人著想。',
      '閻基|刀譜|毒計': '閻基？那個江湖郎中……他偷過什麼刀譜，田某一概不知。你別聽人胡說。',
      '遼東刀約|雪山飛狐': '今年的刀約？田某勸你少摻和。雪谷寒氣重，凍死了人，可沒人收屍。',
    },
  },
  'fu-kangan': {
    name: '福康安', title: '朝廷權貴・福大帥', ids: ['fu kangan', 'fukangan', '福康安', '福大帥', '福大人'], gender: 'male', level: 130,
    desc: '乾隆朝炙手可熱的權臣，年紀雖輕，官威卻重。他南巡江南，隨行高手如雲，暗中覬覦江湖上的刀譜與寶藏。他表面風流儒雅，骨子裡卻心狠手辣，視人命如草芥。',
    flags: ['boss', 'spar'], skills: sk('sword', 130), enable: en('sword'), weapon: 'fukang-fan',
    abilities: [dmg('福家扇法', 2.3, 0.15), aoe('大內威風', 1.6, 0.1)],
    drops: [{ item: 'fukang-fan', chance: 1 }, { item: 'common/jindan-pill', chance: 0.1 }],
    chat: { chance: 0.04, lines: ['*用折扇遮住半張臉，冷冷道：「你知道本官是誰嗎？」', '江湖草莽，也配跟朝廷談條件？'] },
    ask: {
      '福康安|乾隆|福大帥': '本官奉皇命巡視江南，順道處理一些江湖上的不穩定之事。你最好認清自己的身分。',
      '商家堡|田歸農|馬春花': '田歸農是個識時務的人，他替本官辦事，自然少不了好處。至於其他人的死活……與本官何干？',
      '胡一刀|苗人鳳|遼東': '遼東的兩個草莽刀客，也值得本官費心？若不是他們手裡那部刀譜有些用處，本官連看都不會看一眼。',
      '官府|侍衛|朝廷': '大內高手如雲，你這點三腳貓功夫，在本官眼裡連侍衛都算不上。',
    },
  },
  'yan-ji': {
    name: '閻基', title: '遼東郎中・盜譜之人', ids: ['yan ji', 'yanji', '閻基', '閻大夫'], gender: 'male', level: 100,
    desc: '昔日行走遼東的江湖郎中，面色蠟黃、眼神閃爍，背著一隻半舊藥箱。他醫術平常，偷雞摸狗的本事卻不小；胡家刀譜的兩頁殘譜便是他趁亂盜走，後來又賣給了田歸農。',
    flags: ['spar'], skills: sk('blade', 100), enable: en('blade'), weapon: 'yanji-saber',
    abilities: [dmg('閻基刀法', 2.2, 0.15), busy('郎中吹煙', 1, 0.1)],
    drops: [{ item: 'yanji-saber', chance: 1 }, { item: 'common/salve', chance: 0.35 }],
    chat: { chance: 0.04, lines: ['*陪笑道：「這位爺，您要不要買點金創藥？祖傳秘方！」', '我閻基不過是個走江湖的郎中，什麼刀譜不刀譜的……'] },
    ask: {
      '閻基|大夫|跌打': '閻基，遼東有名的跌打郎中！您要是扭了腳、閃了腰，找我準沒錯。',
      '胡家刀法|刀譜|胡一刀': '胡家的刀譜……咳，我是見過兩頁殘紙，可那是從路邊撿來的！後來被田大爺高價買走，跟我可沒關係。',
      '田歸農|苗人鳳|商家堡': '田大爺出手闊綽，對我們這些跑腿的也算客氣；苗人鳳那種冷臉，我見了就怕。',
      '遼東|雪原|商隊': '遼東雪原地廣人稀，走鏢的、採參的、逃命的，什麼人都有；夜裡可別亂走，狼比人還多。',
    },
  },

  // ===== 書劍恩仇錄（9；含余魚同） =====
  'chen-jialuo': {
    name: '陳家洛', title: '紅花會總舵主・天池怪俠傳人', ids: ['chen jialuo', 'jialuo', 'chen', '陳家洛', '紅花會總舵主'], gender: 'male', level: 220,
    desc: '紅花會第十四任總舵主，面容俊朗、氣質溫文，卻有一身驚世武功。他師從天池怪俠與「磨劍山莊」舊主，融會百家拳法創出百花錯拳；為反清復明奔走江湖，在兒女情長與家國大義之間左右為難。',
    flags: ['spar'], skills: sk('unarmed', 220, 'baohua-cuoquan'), enable: en('unarmed', 'baohua-cuoquan'), weapon: 'shujian-chen-fan',
    abilities: [dmg('百花錯拳', 2.7, 0.17), aoe('紅花綿掌', 1.8, 0.1)],
    drops: [{ item: 'shujian-chen-fan', chance: 1 }, { item: 'baohua-cuoquan-manual', chance: 1 }],
    chat: { chance: 0.03, lines: ['*展開摺扇，緩緩道：「興亡千古繁華夢，詩眼倦天涯。」', '紅花會做事，為的是天下百姓，不是一己私仇。'] },
    ask: {
      '紅花會|書劍恩仇錄|百花錯拳': '紅花會以反清復明為志，卻不濫殺無辜。你若有心，先去西湖分舵問問陸四哥，看文泰來四哥的下落。',
      '陳家洛|總舵主|紅花會': '這總舵主之位，不是榮耀，是責任。十四萬紅花會弟兄的身家性命，都在這兩個字上。',
      '霍青桐|喀絲麗|回疆': '霍青桐姑娘是回部女中豪傑，翠羽黃衫，智勇雙全；喀絲麗……她像天山上的雪蓮，不該被牽進這場紛爭。',
      '乾隆|乾隆身世|胞兄': '乾隆與我……有些事情，我寧願從來不知道。江山與親情，終究只能選一邊。',
      '張召重|六和塔|文泰來': '張召重是武當叛徒、清廷鷹犬；文泰來四哥被囚在六和塔，我們必須把他救出來。',
    },
  },
  'huo-qingtong': {
    name: '霍青桐', title: '翠羽黃衫・回部女帥', ids: ['huo qingtong', 'qingtong', '霍青桐', '翠羽黃衫'], gender: 'female', level: 180,
    desc: '回部首領之女，人稱「翠羽黃衫」。她容貌清麗而英氣逼人，智計過人，指揮回部兵馬與清軍周旋。她與陳家洛一見傾心，卻因妹妹喀絲麗的緣故而把情意藏在心底。',
    flags: ['spar'], skills: sk('sword', 180), enable: en('sword'), weapon: 'shujian-huo-sword',
    abilities: [dmg('翠羽劍法', 2.5, 0.16), aoe('回部劍陣', 1.7, 0.1)],
    drops: [{ item: 'shujian-huo-sword', chance: 1 }, { item: 'common/neili-pill', chance: 0.35 }],
    chat: { chance: 0.04, lines: ['*握緊劍柄，望向遠方沙丘：「回部的兒女，從不向強權低頭。」', '喀絲麗是我妹妹，她的幸福比什麼都重要。'] },
    ask: {
      '霍青桐|回部|天山雙鷹': '我自幼隨天山雙鷹習武，學的不只是劍，還有怎麼在絕境裡替族人找一條活路。',
      '喀絲麗|香香公主|妹妹': '喀絲麗是我妹妹，她心思單純，不該被捲進清廷與回部的爭鬥。若有人敢傷她，我絕不饒恕。',
      '陳家洛|紅花會|回疆': '陳總舵主胸懷天下，是難得的英雄。只是他的心裡裝了太多事，有時連自己都忘了疼。',
      '張召重|清兵|回部': '張召重率清兵犯我回部，殺我族人；我霍青桐就算拼上這條命，也要討回這筆血債。',
      '天山雙鷹|師父|翠羽': '天山雙鷹是我的啟蒙恩師，他們教我的第一課就是：馬背上的民族，靠的是團結，不是眼淚。',
    },
  },
  'ka-si-li': {
    name: '喀絲麗', title: '香香公主・回部明珠', ids: ['kasi li', 'kasili', '喀絲麗', '香香公主', '香香'], gender: 'female', level: 60,
    desc: '回部首領的小女兒，容色絕世，身上帶著天生的幽香，人稱「香香公主」。她天真善良，不懂江湖險惡，卻有一顆純淨得能讓冰川融化的心。她在沙漠中與陳家洛相遇，從此命運與紅花會緊緊相連。',
    flags: ['nokill', 'spar'], skills: { unarmed: 45, parry: 45, dodge: 65, force: 50 }, enable: en('unarmed'), weapon: 'kasi-li-ribbon',
    abilities: [busy('回疆花舞', 1, 0.08), heal('雪蓮清香', 0.1, 0.15)],
    drops: [{ item: 'kasi-li-ribbon', chance: 1 }, { item: 'common/salve', chance: 0.4 }],
    chat: { chance: 0.04, lines: ['*赤腳踩在沙上，回頭嫣然一笑：「你見過天山的雪蓮嗎？」', '陳大哥說，江南的湖水是綠的，不像回疆只有黃沙。'] },
    ask: {
      '喀絲麗|香香公主|回部': '我叫喀絲麗，姐姐叫我香香。大家都說我身上有香味，其實那是天山雪蓮的味道呀。',
      '霍青桐|姐姐|天山': '姐姐很厲害，會帶兵打仗，也會替我擋住壞人。可是我更希望她能多笑一笑。',
      '陳家洛|紅花會|江南': '陳大哥是從江南來的，他會說很多我聽不懂的話；可他看我的時候，眼睛裡沒有害怕。',
      '乾隆|皇帝|清真寺': '那位自稱「乾隆」的公子，帶了很多人來清真寺；姐姐說他是皇帝，讓我要小心。',
      '回疆|沙漠|家鄉': '回疆的沙漠白天像火，晚上像冰。可是站在山丘上看日落，整個天都是金色的，好美。',
    },
  },
  'qianlong': {
    name: '乾隆', title: '大清皇帝・風流天子', ids: ['qianlong', 'emperor', '乾隆', '乾隆帝', '寶親王'], gender: 'male', level: 110,
    desc: '大清第六位皇帝，年號乾隆。他文采風流，喜好江南山水，微服南巡時自稱「高天賜」。他雄才大略，卻也深諳帝王心術；與紅花會、陳家洛之間，更有著不足為外人道的血緣與政治糾葛。',
    flags: ['boss', 'spar'], skills: sk('sword', 110), enable: en('sword'), weapon: 'qianlong-fan',
    abilities: [dmg('乾隆玉扇', 2.3, 0.15), aoe('帝王之威', 1.6, 0.1)],
    drops: [{ item: 'qianlong-fan', chance: 1 }, { item: 'common/jindan-pill', chance: 0.1 }],
    chat: { chance: 0.04, lines: ['*合起玉扇，淡淡道：「普天之下，莫非王土。」', '朕倒想聽聽，你們這些江湖人，心裡究竟怎麼看朕。'] },
    ask: {
      '乾隆|皇帝|大清': '朕自登基以來，平定準噶爾、修《四庫全書》，文治武功，史書自有公論。你是來問罪，還是來朝見？',
      '陳家洛|身世|胞兄': '陳家洛……這名字，朕不想再提。有些事，知道的人越少越好。',
      '紅花會|六和塔|張召重': '紅花會反朕，朕可以剿；但若他們能為朕所用，朕也不吝封賞。六和塔那個文泰來，不過是一枚棋子。',
      '喀絲麗|香香公主|回部': '香香公主是朕見過最純淨的女子；可她偏偏是回部的人，又是陳家洛的朋友。你說，朕該如何處置？',
      '江南|西湖|六和塔': '江南好，風景舊曾諳。西湖的煙雨，比紫禁城的紅牆綠瓦自在多了。朕微服到此，你別張揚。',
    },
  },
  'wen-tailai': {
    name: '文泰來', title: '紅花會四當家・奔雷手', ids: ['wen tailai', 'tailai', 'wen', '文泰來', '奔雷手'], gender: 'male', level: 210,
    desc: '紅花會四當家，外號「奔雷手」，掌上功夫與刀法俱是一絕。他豪爽仗義，為了紅花會的大業甘願赴湯蹈火；被張召重擒住囚於六和塔，仍舊鐵骨錚錚，不肯吐露半點機密。',
    flags: ['spar'], skills: sk('blade', 210), enable: en('blade'), weapon: 'wentailai-saber',
    abilities: [dmg('奔雷刀', 2.6, 0.16), aoe('雷霆一擊', 1.7, 0.1)],
    drops: [{ item: 'wentailai-saber', chance: 1 }, { item: 'common/neili-pill', chance: 0.35 }],
    chat: { chance: 0.04, lines: ['*抱拳道：「紅花會四當家文泰來，多謝相救！」', '張召重那狗官，休想從我口中問出一個字！'] },
    ask: {
      '文泰來|奔雷手|紅花會': '紅花會四當家文泰來，這隻手只打該打之人。總舵主有令，赴湯蹈火，在所不辭。',
      '駱冰|妻子|紅花會': '駱冰是我妻子，也是紅花會十一當家；她輕功了得，人又機靈，我這輩子最幸運就是娶了她。',
      '張召重|六和塔|被擒': '張召重把我囚在六和塔，逼問紅花會名冊；我文泰來就算死，也不會出賣弟兄。',
      '陳家洛|總舵主|紅花會': '總舵主年紀雖輕，胸襟與武功卻讓我心服。紅花會上下一心，都是為了這個「義」字。',
    },
  },
  'lu-feiqing': {
    name: '陸菲青', title: '武當名宿・綿裡針', ids: ['lu feiqing', 'feiqing', 'lu', '陸菲青', '綿裡針'], gender: 'male', level: 205,
    desc: '武當派高手，外號「綿裡針」。他當年在江湖上名頭極響，晚年隱居教書，性情溫和卻不失錚錚風骨。因張召重叛出武當、投靠清廷，他不得不再入江湖，與紅花會並肩作戰。',
    flags: ['spar'], skills: sk('sword', 205), enable: en('sword'), weapon: 'lufeiqing-sword',
    abilities: [dmg('綿裡針', 2.6, 0.16), busy('太極劍意', 2, 0.1)],
    drops: [{ item: 'lufeiqing-sword', chance: 1 }, { item: 'common/neili-pill', chance: 0.35 }],
    chat: { chance: 0.04, lines: ['*捋鬚微笑道：「年輕人，劍要練得綿密，心卻要放得寬。」', '張召重是我武當之恥，老夫總有一天要清理門戶。'] },
    ask: {
      '陸菲青|綿裡針|武當': '綿裡針不是說劍軟，是說內勁藏得深。武當武功講究以柔克剛，不是一味爭強好勝。',
      '紅花會|陳家洛|西湖': '紅花會雖是江湖幫會，行事卻有俠義之風。陳總舵主待人誠懇，老夫願意助他一臂之力。',
      '張召重|師兄|武當': '張召重論輩分是我師兄，論武功也稱得上武當翹楚；可惜他貪圖富貴，投靠清廷，武當已不認他這個弟子。',
      '文泰來|六和塔|營救': '文泰來被囚在六和塔，張召重親自看守；要救人，得先摸清塔裡機關與守衛。',
    },
  },
  'zhang-zhaozhong': {
    name: '張召重', title: '火手判官・武當叛徒', ids: ['zhang zhaozhong', 'zhaozhong', 'zhang', '張召重', '火手判官'], gender: 'male', level: 215,
    desc: '武當派叛徒，投靠清廷，官拜御前侍衛。他面容陰沉，右手掌力帶如火灼，人稱「火手判官」。他擒文泰來、囚於六和塔，為朝廷鎮壓紅花會；武功雖高，卻為同道所不齒。',
    flags: ['boss', 'spar'], skills: sk('sword', 215), enable: en('sword'), weapon: 'zhangzhaozhong-sword',
    abilities: [dmg('凝碧劍法', 2.7, 0.17), aoe('火手判官', 1.8, 0.11)],
    drops: [{ item: 'zhangzhaozhong-sword', chance: 1 }, { item: 'common/neili-pill', chance: 0.4 }],
    chat: { chance: 0.04, lines: ['*皮笑肉不笑地道：「陸師叔，別來無恙？」', '識時務者為俊傑，跟著朝廷，才有享不盡的榮華富貴。'] },
    ask: {
      '張召重|火手判官|武當': '火手判官張召重，如今是御前侍衛。武當那些死腦筋的規矩，早就該改改了。',
      '陳家洛|紅花會|六和塔': '陳家洛？不過是個乳臭未乾的書生，帶著一群烏合之眾也想反清復明？笑話。',
      '文泰來|囚禁|六和塔': '文泰來關在六和塔頂，鑰匙在我手上。你們若想救他，先問問我的凝碧劍答不答應。',
      '乾隆|朝廷|福康安': '皇上雄才大略，福大帥更是我的知遇恩人；跟著他們，才有我的前程。',
      '書劍恩仇錄|紅花會': '書劍江湖，恩仇何必分明？勝者為王，敗者為寇，自古如此。',
    },
  },
  'wuchen-daozhang': {
    name: '無塵道長', title: '追風劍・紅花會二當家', ids: ['wuchen', 'wuchen daozhang', '無塵', '無塵道長', '追風劍'], gender: 'male', level: 205,
    desc: '紅花會二當家，道號無塵，人稱「追風劍」。他雖做道人打扮，性情卻火爆剛烈，一手快劍似疾風驟雨。早年因情傷遁入道門，卻仍放不下世間不平，成為紅花會最鋒利的一柄劍。',
    flags: ['spar'], skills: sk('sword', 205), enable: en('sword'), weapon: 'wuchen-sword',
    abilities: [dmg('追風劍', 2.7, 0.17), aoe('無塵快劍', 1.8, 0.1)],
    drops: [{ item: 'wuchen-sword', chance: 1 }, { item: 'common/neili-pill', chance: 0.35 }],
    chat: { chance: 0.04, lines: ['*長劍一抖：「誰敢欺負紅花會弟兄，先問過貧道手中這柄劍！」', '道士也好，俗人也罷，看不慣的事，我無塵照樣要管。'] },
    ask: {
      '無塵道長|無塵|追風劍|紅花會': '貧道無塵，紅花會二當家。這柄追風劍快是快，卻快不過人心裡的算計。',
      '陳家洛|總舵主|紅花會': '總舵主以德服人，貧道佩服；但若有人想動紅花會弟兄，貧道這柄劍可不講道理。',
      '武當|張召重|劍法': '張召重那叛徒，學了武當劍法卻助紂為虐；貧道早想替陸師叔清理門戶。',
      '六和塔|營救|文泰來': '六和塔守衛森嚴，張召重又親自坐鎮；要救四當家，得智取，不能硬闖。',
    },
  },
  'yu-yutong': {
    name: '余魚同', title: '金笛秀才・紅花會十四當家', ids: ['yu yutong', 'yutong', '余魚同', '金笛秀才'], gender: 'male', level: 125,
    desc: '紅花會十四當家，外號「金笛秀才」。他本是個溫文書生，自幼癡迷音律，一支金笛既可奏曲，也可作兵刃。他對駱冰一往情深，卻只能把情意藏在笛聲裡；關鍵時刻，仍是個重情重義的漢子。',
    flags: ['spar'], skills: sk('sword', 125), enable: en('sword'), weapon: 'yuyutong-flute',
    abilities: [dmg('金笛劍法', 2.3, 0.15), busy('笛聲醉月', 2, 0.1)],
    drops: [{ item: 'yuyutong-flute', chance: 1 }, { item: 'common/neili-pill', chance: 0.3 }],
    chat: { chance: 0.04, lines: ['*橫笛唇邊，吹了一段清越的曲子。', '這金笛，吹的是心聲，不是殺伐。'] },
    ask: {
      '余魚同|金笛秀才|紅花會': '在下余魚同，紅花會十四當家。人稱金笛秀才，書讀得不多，笛倒是吹得還可以。',
      '駱冰|文泰來|紅花會': '十一當家駱冰……她是四當家文泰來的妻子。我對她只有敬重，萬萬沒有別的念想。',
      '陳家洛|總舵主|金笛': '總舵主待我如兄長，紅花會就是我的家。只要能救四當家，吹笛引開守衛這種事，我最在行。',
      '六和塔|張召重|西湖': '六和塔瀕臨錢塘江，夜裡潮聲很大；我們可以借潮聲掩護，摸進塔裡。',
    },
  },

  // ===== 白馬嘯西風（5） =====
  'li-wenxiu': {
    name: '李文秀', title: '白馬嘯西風・高昌尋夢', ids: ['li wenxiu', 'wenxiu', 'li', '李文秀', '白馬'], gender: 'female', level: 90,
    desc: '自幼流落哈薩克的漢人少女，騎著一匹白馬，帶著一本漢人書冊與滿腹心事。她在計爺爺的牧場長大，與蘇普、阿曼一同放牧；偶然得知高昌迷宮的秘密，從此被捲入寶藏與人心的爭奪。',
    flags: ['spar'], skills: sk('sword', 90), enable: en('sword'), weapon: 'baima-wenxiu-sword',
    abilities: [dmg('白馬劍法', 2.3, 0.15), busy('流星一劍', 1, 0.1)],
    drops: [{ item: 'baima-wenxiu-sword', chance: 1 }, { item: 'common/neili-pill', chance: 0.3 }],
    chat: { chance: 0.04, lines: ['*摸了摸白馬的鬃毛，輕聲道：「牠叫白馬，是我最好的朋友。」', '高昌迷宮裡藏著的，不只是金銀財寶。'] },
    ask: {
      '白馬嘯西風|高昌迷宮|李文秀': '我叫李文秀，自小跟著計爺爺在草原上長大。高昌迷宮裡有我娘留下的東西，你能陪我去找嗎？',
      '李文秀|漢人|中原': '我是漢人，可是在哈薩克長大；有時候我也不知道，自己到底屬於哪裡。',
      '計爺爺|蘇普|阿曼': '計爺爺把我當親孫女一樣養大；蘇普和阿曼是我最好的朋友，蘇普的笛子吹得可好聽了。',
      '瓦爾拉齊|高昌|寶藏': '瓦爾拉齊是草原上的惡霸，他帶著一群強盜四處搶掠；他也想得到高昌迷宮裡的寶藏。',
      '高昌迷宮|迷宮|地圖': '計爺爺有一張高昌迷宮的地圖，標著入口、暗道和寶庫；只要找到地圖，就能少走許多冤枉路。',
    },
  },
  'su-pu': {
    name: '蘇普', title: '哈薩克少年・牧笛手', ids: ['su pu', 'supu', '蘇普', '哈薩克少年'], gender: 'male', level: 70,
    desc: '哈薩克族少年，皮膚黝黑，笑容爽朗。他擅長騎馬、放牧與吹笛，笛聲清亮得能傳過整片草原。他與李文秀一同長大，把她當作最親近的妹妹，卻不知李文秀心裡藏著怎樣的感情。',
    flags: ['spar'], skills: sk('blade', 70), enable: en('blade'), weapon: 'supu-knife',
    abilities: [dmg('哈薩克刀法', 2.1, 0.15), busy('獵鷹撲', 1, 0.1)],
    drops: [{ item: 'supu-knife', chance: 1 }, { item: 'common/salve', chance: 0.35 }],
    chat: { chance: 0.04, lines: ['*把橫笛別到腰間，笑道：「文秀，今天羊群跑得可遠了！」', '等牛羊吃飽了，我吹笛子給你聽。'] },
    ask: {
      '蘇普|哈薩克|李文秀': '我是哈薩克人，從小在草原上長大。李文秀是漢人姑娘，可她騎馬比我還穩呢。',
      '阿曼|妹妹|哈薩克': '阿曼是我妹妹，脾氣有點倔；她總說我老是往李文秀那邊跑，哈哈。',
      '李文秀|中原|姑娘': '文秀小的時候不愛說話，總是一個人看著遠方。她說她在等一本漢人的書。',
      '計爺爺|牧場|雪': '計爺爺的牧場在雪山腳下，他年紀大了，可眼神還很亮；他教了我們很多草原上的規矩。',
    },
  },
  'a-man': {
    name: '阿曼', title: '哈薩克少女・草原明珠', ids: ['a man', 'aman', '阿曼', '哈薩克姑娘'], gender: 'female', level: 65,
    desc: '蘇普的妹妹，哈薩克族少女。她梳著許多細辮，笑起來眼睛彎彎的，騎馬、趕羊、甩鞭子樣樣在行。她性子直率，對李文秀既好奇又親近，卻也隱約察覺到哥哥與文秀之間微妙的情愫。',
    flags: ['spar'], skills: sk('whip', 65), enable: en('whip'), weapon: 'aman-whip',
    abilities: [dmg('草原鞭', 2.0, 0.15), busy('牧歌', 1, 0.1)],
    drops: [{ item: 'aman-whip', chance: 1 }, { item: 'common/salve', chance: 0.35 }],
    chat: { chance: 0.04, lines: ['*甩了一下馬鞭，咯咯笑道：「你騎過馬嗎？草原上的馬，跑起來像風一樣！」', '文秀姐姐的漢語說得真好聽。'] },
    ask: {
      '阿曼|哈薩克|蘇普': '我叫阿曼，蘇普是我哥哥！我們家的羊群是整個牧場最多的。',
      '李文秀|蘇普|朋友': '文秀姐姐人很好，她會講很多中原的故事；可是我哥哥一看到她，就笑得像個傻瓜。',
      '高昌迷宮|寶藏|瓦爾拉齊': '高昌迷宮在沙漠深處，村裡的老人說裡面有妖怪；瓦爾拉齊那個壞蛋一直想找它。',
      '計爺爺|牧場|家': '計爺爺的牧場就是我們的家；他常說，草原上的人，要像雪水一樣乾淨。',
    },
  },
  'ji-yeye': {
    name: '計爺爺', title: '高昌守候者・李文秀養祖父', ids: ['ji yeye', 'ji grandpa', '計爺爺', '計老人'], gender: 'male', level: 150,
    desc: '在草原上經營牧場的漢人老人，頭髮花白、背微駝，目光卻仍然清亮。他收養了孤苦無依的李文秀，視如親孫女；年輕時曾進過高昌迷宮，知道其中不少秘密，卻從不貪圖寶藏。',
    flags: ['spar'], skills: sk('staff', 150), enable: en('staff'), weapon: 'jigrandpa-staff',
    abilities: [dmg('計家杖', 2.4, 0.16), busy('老當益壯', 2, 0.1)],
    drops: [{ item: 'jigrandpa-staff', chance: 1 }, { item: 'common/neili-pill', chance: 0.3 }],
    chat: { chance: 0.04, lines: ['*坐在氈房前，慢慢磨著木杖：「草原上的風，吹了多少年了啊……」', '文秀這孩子，命苦，卻比我這老頭子堅強。'] },
    ask: {
      '計爺爺|計老人|李文秀': '文秀是我撿回來的孩子，從小跟著我在牧場長大；她雖然是漢人，可我早把她當親孫女了。',
      '高昌迷宮|高昌|寶藏': '高昌迷宮不是普通寶庫。裡頭有漢人與回疆先民留下的典籍、金銀，也有許多為財而死的人。',
      '瓦爾拉齊|強盜|哈薩克': '瓦爾拉齊那夥強盜，專挑商隊下手；他也在找高昌迷宮，怕是已經得了些線索。',
      '李文秀|收養|中原': '文秀的娘臨終前托我照顧她；我這把老骨頭，能護她一天是一天。',
      '白馬嘯西風|大漠|白馬': '那匹白馬是文秀的娘留下的，通人性的很；牠載著文秀，走過這片大漠的風風雪雪。',
    },
  },
  'waerlazi': {
    name: '瓦爾拉齊', title: '大漠惡霸・狼頭彎刀', ids: ['waerlazi', 'wa er la qi', '瓦爾拉齊', '大漠惡霸'], gender: 'male', level: 165,
    desc: '統領一群大漠強盜的悍匪，虎背熊腰，滿臉橫肉，腰間一柄刻著狼頭的厚背彎刀。他盤踞高昌迷宮附近，劫掠往來商隊，做夢都想找到失落的寶藏，是個為財不惜殺人滅口的狠角色。',
    flags: ['boss', 'spar'], skills: sk('blade', 165), enable: en('blade'), weapon: 'waerlazi-saber',
    abilities: [dmg('彎刀狂斬', 2.5, 0.17), aoe('沙暴刀', 1.7, 0.1)],
    drops: [{ item: 'waerlazi-saber', chance: 1 }, { item: 'common/neili-pill', chance: 0.35 }],
    chat: { chance: 0.04, lines: ['*吐了一口唾沫：「高昌迷宮裡的寶藏，都是老子的！」', '識相的繳出地圖，老子讓你死得痛快點。'] },
    ask: {
      '瓦爾拉齊|強盜|高昌': '老子瓦爾拉齊，這片大漠上誰不知道老子的名號？識相的就留下買路財。',
      '高昌迷宮|寶藏|寶庫': '高昌迷宮的寶藏，老子找了三年！誰敢跟老子搶，彎刀底下見真章。',
      '李文秀|計爺爺|哈薩克': '那個漢人老頭和丫頭片子，不過是運氣好先得了地圖；老子總有一天要搶過來。',
      '蘇普|阿曼|大漠': '哈薩克的小子丫頭，別讓老子碰上，否則連人帶羊一起宰了。',
      '白馬嘯西風|高昌': '什麼白馬黑馬，老子只要金子！',
    },
  },

  // ===== 鴛鴦刀（5） =====
  'xiao-zhonghui': {
    name: '蕭中慧', title: '蕭家千金・鴛鴦刀女俠', ids: ['xiao zhonghui', 'zhonghui', 'xiao', '蕭中慧', '中慧'], gender: 'female', level: 100,
    desc: '「仁者無敵」蕭半和的女兒，模樣俏麗，性子爽朗。她自幼習刀，使一柄短刀，身手靈活；因緣際會離家出走，在鴛鴦客棧遇見書生袁冠南，兩人一同被捲入鴛鴦刀與大內高手的爭奪。',
    flags: ['spar'], skills: sk('blade', 100), enable: en('blade'), weapon: 'yuanyang-xiao-sabre',
    abilities: [dmg('蕭家刀法', 2.3, 0.15), busy('鴛鴦雙飛', 1, 0.1)],
    drops: [{ item: 'yuanyang-xiao-sabre', chance: 1 }, { item: 'common/neili-pill', chance: 0.3 }],
    chat: { chance: 0.04, lines: ['*把短刀往桌上一拍：「誰說女子就不能闖江湖？」', '袁冠南那個書呆子，關鍵時候倒還挺有擔當。'] },
    ask: {
      '鴛鴦刀|仁者無敵|蕭中慧|蕭半和': '我爹蕭半和號稱「仁者無敵」，他常說練刀先練心；這次客棧裡來了許多搶鴛鴦刀的人，我想查清楚他們的來歷。',
      '蕭中慧|蕭半和|女兒': '我爹的刀法叫仁者無敵，不是說他的刀多厲害，是說他從不濫殺無辜。這一點，我還在學。',
      '袁冠南|書生|婚約': '袁冠南？一個手無縛雞之力的書呆子！不過……他膽子倒不小。',
      '卓天雄|清兵|鴛鴦刀': '卓天雄是大內高手，帶著一群侍衛追查鴛鴦刀的下落；他們可不是來喝酒的。',
      '仁者無敵|刀法|夫妻刀法': '夫妻刀法是林玉龍、任飛燕夫婦的絕學，二人合使，威力倍增；聽說鴛鴦刀裡就藏著這套刀法的口訣。',
    },
  },
  'yuan-guannan': {
    name: '袁冠南', title: '書生劍客・仁者之劍', ids: ['yuan guannan', 'guannan', '袁冠南', '袁公子'], gender: 'male', level: 100,
    desc: '赴京趕考的年輕書生，面白斯文，起初手無縛雞之力。他在鴛鴦客棧結識蕭中慧，因一場誤會與她同行；雖不會半點武功，卻憑機智與膽識，一次次化解危機，最後更與蕭中慧同參夫妻刀法。',
    flags: ['spar'], skills: sk('sword', 100), enable: en('sword'), weapon: 'yuanyang-yuan-sword',
    abilities: [dmg('書生劍', 2.2, 0.15), busy('仁者之劍', 2, 0.1)],
    drops: [{ item: 'yuanyang-yuan-sword', chance: 1 }, { item: 'common/neili-pill', chance: 0.3 }],
    chat: { chance: 0.04, lines: ['*拱手道：「在下袁冠南，赴京趕考，路經此地。」', '讀書人手無縛雞之力，可道理還是要講的。'] },
    ask: {
      '袁冠南|書生|袁家': '在下袁冠南，寒窗十年，只為進京趕考。不料在客棧碰上這許多江湖事。',
      '蕭中慧|蕭半和|婚約': '蕭姑娘脾氣直爽，在下……在下與她並無婚約，只是同行而已。',
      '夫妻刀法|鴛鴦刀|刀法': '夫妻刀法講究二人同心，一攻一守；我雖是書生，看過兩遍口訣，倒也記得七七八八。',
      '卓天雄|清兵|客棧': '卓天雄帶著大內侍衛包圍客棧，為的是逼問鴛鴦刀的下落；我們得想辦法脫身。',
    },
  },
  'lin-yulong': {
    name: '林玉龍', title: '夫妻刀法・玉龍刀', ids: ['lin yulong', 'yulong', '林玉龍', '玉龍刀'], gender: 'male', level: 150,
    desc: '江湖上成名已久的刀客，與妻子任飛燕合創「夫妻刀法」。他身材高大，性情沉穩，對妻子極為疼愛；夫妻二人隱居鴛鴦橋附近，卻因鴛鴦刀重現江湖而被卓天雄盯上。',
    flags: ['spar'], skills: sk('blade', 150, 'fuqi-daofa'), enable: en('blade', 'fuqi-daofa'), weapon: 'linyulong-blade',
    abilities: [dmg('夫妻刀法', 2.5, 0.16), aoe('玉龍刀', 1.7, 0.1)],
    drops: [{ item: 'linyulong-blade', chance: 1 }, { item: 'fuqi-daofa-manual', chance: 1 }],
    chat: { chance: 0.04, lines: ['*溫柔地看了妻子一眼：「飛燕，這一刀你守得真好。」', '夫妻刀法不是一個人練的；少了另一半，刀就沒了魂。'] },
    ask: {
      '林玉龍|夫妻刀法|任飛燕': '夫妻刀法是我們夫婦二人多年琢磨出來的；她攻我守，我攻她守，刀光裡都是彼此的信任。',
      '任飛燕|妻子|夫妻刀法': '飛燕的刀比我快，脾氣也比我急；可沒有她，就沒有夫妻刀法。',
      '卓天雄|清兵|鴛鴦刀': '卓天雄帶兵占了鴛鴦橋，逼我們交出刀譜；他背後是朝廷，我們不過是普通江湖人。',
      '蕭中慧|蕭半和|仁者無敵': '蕭半和是真正的仁者，他的「仁者無敵」四個字，不是說武功天下第一，是說心懷仁義，便無所畏懼。',
    },
  },
  'ren-feiyan': {
    name: '任飛燕', title: '夫妻刀法・飛燕刀', ids: ['ren feiyan', 'feiyan', '任飛燕', '飛燕刀'], gender: 'female', level: 150,
    desc: '林玉龍的妻子，容顏秀麗、性情爽利。她的柳葉刀輕靈迅捷，與丈夫的厚重刀法相輔相成，合稱「夫妻刀法」。她最恨以多欺少、以強凌弱，面對清廷鷹犬毫不退縮。',
    flags: ['spar'], skills: sk('blade', 150, 'fuqi-daofa'), enable: en('blade', 'fuqi-daofa'), weapon: 'renfeiyan-blade',
    abilities: [dmg('夫妻刀法', 2.5, 0.16), aoe('飛燕刀', 1.7, 0.1)],
    drops: [{ item: 'renfeiyan-blade', chance: 1 }, { item: 'fuqi-daofa-manual', chance: 1 }],
    chat: { chance: 0.04, lines: ['*柳眉一挑：「想動我夫君，先問過我這柄刀！」', '夫妻刀法攻守相濟，可不是你們這些鷹犬能破的。'] },
    ask: {
      '任飛燕|夫妻刀法|林玉龍': '夫妻刀法最要緊的是信任；我和玉龍併肩作戰這麼多年，一個眼神就知道對方要出哪一招。',
      '林玉龍|丈夫|夫妻刀法': '玉龍那個人，嘴上不說，心裡比誰都在意我；夫妻刀法裡最重的那一刀，是他替我擋的。',
      '卓天雄|清兵|鴛鴦橋': '卓天雄佔了鴛鴦橋，我們夫婦才被困在此地；他想要鴛鴦刀口訣，休想！',
      '蕭中慧|袁冠南|仁者無敵': '蕭半和的女兒和那個書生倒是天生一對；夫妻刀法跟鴛鴦刀有緣，也許該由他們傳下去。',
    },
  },
  'zhuo-tianxiong': {
    name: '卓天雄', title: '大內高手・天雄大刀', ids: ['zhuo tianxiong', 'tianxiong', 'zhuo', '卓天雄', '大內高手'], gender: 'male', level: 160,
    desc: '清廷大內侍衛中的高手，身材魁梧，面帶煞氣，一柄厚背大刀威猛絕倫。他奉朝廷之命追查鴛鴦刀與「仁者無敵」的秘密，帶兵包圍鴛鴦客棧與鴛鴦橋，行事霸道，為達目的不擇手段。',
    flags: ['boss', 'spar'], skills: sk('blade', 160), enable: en('blade'), weapon: 'zhuotianxiong-saber',
    abilities: [dmg('大內刀法', 2.5, 0.17), aoe('天雄刀', 1.8, 0.11)],
    drops: [{ item: 'zhuotianxiong-saber', chance: 1 }, { item: 'common/neili-pill', chance: 0.4 }],
    chat: { chance: 0.04, lines: ['*橫刀當胸，冷笑道：「交出鴛鴦刀，本官留你們全屍。」', '大內的高手，可不是江湖上那些花拳繡腿。'] },
    ask: {
      '卓天雄|清兵|大內': '卓天雄，大內御前侍衛。奉旨追查鴛鴦刀，阻礙公務者，一概格殺勿論。',
      '鴛鴦刀|仁者無敵|刀法': '鴛鴦刀裡藏著「仁者無敵」的刀法口訣，那是朝廷要的東西；識相的立刻交出來。',
      '蕭中慧|袁冠南|客棧': '蕭家那丫頭和姓袁的書生，不過是兩個不知天高地厚的年輕人；等本官拿下他們，看你還嘴硬。',
      '林玉龍|任飛燕|夫妻刀法': '夫妻刀法？哼，在本官的刀下，也不過是兩隻稍微麻煩些的螞蟻。',
    },
  },
};

// ---------- 新增 15 間房 ----------
const ROOMS = {
  // 飛狐／雪山（5）
  'liaodong-snowfield': {
    name: '遼東雪原',
    desc: '關外遼東的茫茫雪原，北風捲著細雪掠過枯葦，遠處松林像一排沉默的哨兵。西邊一條被足跡踩出的雪徑通往雪嶺絕壁；北面隱約可見商家堡的飛簷，東面則是苗人鳳隱居的雪谷。',
    exits: { west: 'train-88', north: 'shangjia-fort', east: 'miao-snow-valley' },
    flags: ['outdoor', 'safe'],
    spawns: [{ npc: 'yan-ji', max: 1 }],
    details: {
      '雪原|遼東|雪徑': '雪原上的雪有半尺深，踩下去咯吱作響；雪徑盡頭有幾行凌亂的腳印，一路往商家堡的方向去了。',
      '松林|飛狐|白狐': '松林邊偶爾閃過一團白影，似是一隻雪狐。獵戶說，見了雪狐的人，這一年都會走好運。',
    },
  },
  'shangjia-fort': {
    name: '商家堡',
    desc: '遼東雪原上的一座青磚大堡，院牆高厚，堡門懸著「商」字燈籠。表面上商號買賣做得極大，暗中卻有官府與大內侍衛出入。堡內正廳燈火通明，南邊可回遼東雪原，北邊通往藥王谷的小徑。',
    exits: { south: 'liaodong-snowfield', north: 'yao-valley' },
    flags: ['safe'],
    spawns: [{ npc: 'tian-guinong', max: 1 }, { npc: 'fu-kangan', max: 1 }, { item: 'liaodong-blade-letter', max: 1 }],
    details: {
      '商家堡|商號|燈籠': '商家堡的商號招牌擦得鋥亮，貨棧裡堆滿了關外皮貨與關內茶葉；夥計們卻個個低著頭，不敢多話。',
      '密函|刀約|信': '正廳角落的書案上壓著一封沒有署名的密函，火漆上印著一枚小小的「田」字。',
    },
  },
  'yao-valley': {
    name: '藥王谷',
    desc: '商家堡北面一處避風的山谷，谷中氣候濕潤，遍地奇花異草，空氣中飄著苦澀的藥香。谷口立著一塊石碑，刻著「藥王」二字；谷中木屋簡樸，竹籬上晾滿了各色藥材。南面可回商家堡。',
    exits: { south: 'shangjia-fort' },
    flags: ['safe'],
    spawns: [{ npc: 'cheng-lingsu', max: 1 }, { npc: 'yuan-ziyi', max: 1 }],
    details: {
      '藥草|藥王|七心海棠': '藥圃裡種著上百種草藥，其中一株葉片泛著紫紅的七心海棠最為醒目，旁邊插著一塊小木牌：「劇毒，勿近。」',
      '木屋|藥囊|藥經': '木屋的桌上攤著一本藥經，字跡娟秀，頁邊密密麻麻記著用藥心得；屋角還掛著一隻洗得發白的藥囊。',
    },
  },
  'miao-snow-valley': {
    name: '苗人鳳居所・雪谷',
    desc: '雪谷深處有一座竹籬小院，院中幾株老梅在雪中開得正好。屋前石桌上刻著一道深深的劍痕，據說是苗人鳳練劍所留。西面小徑回遼東雪原，北面通向胡家舊居的刀廬。',
    exits: { west: 'liaodong-snowfield', north: 'hujia-cottage' },
    flags: ['safe'],
    spawns: [{ npc: 'miao-renfeng', max: 1 }, { npc: 'miao-ruolan', max: 1 }],
    details: {
      '梅樹|劍痕|雪谷': '院中的老梅枝幹如鐵，花瓣落在雪地上像一灘灘胭脂；石桌上的劍痕入石三分，足見主人劍力。',
      '小院|竹籬|琴聲': '竹籬上掛著一串風鈴，風過時叮噹作響；屋內隱約傳來琵琶聲，彈的是一首江南小調。',
    },
  },
  'hujia-cottage': {
    name: '胡家舊居・刀廬',
    desc: '雪谷北面一座獨立的木屋，屋頂積著厚厚的雪，門楣上掛著一塊發黑的木匾，上書「刀廬」。屋內陳設簡單，牆上掛著一柄厚背鋼刀，火爐裡炭火正旺。南面可回苗人鳳雪谷。',
    exits: { south: 'miao-snow-valley' },
    flags: ['safe'],
    spawns: [{ npc: 'hu-yidao', max: 1 }, { npc: 'hu-fei', max: 1 }],
    details: {
      '刀廬|木匾|鋼刀': '木匾上的字已被煙火熏得模糊，仍能看出「刀廬」二字的筋骨；牆上鋼刀的刀鞘上有幾道新舊不一的磨痕。',
      '火爐|酒壺|雪': '火爐上的酒壺咕嘟作響，滿屋都是燒刀子酒的烈香；窗外風雪敲打著木屋，屋內卻暖得讓人不想走。',
    },
  },

  // 書劍（4）
  'hangzhou-westlake': {
    name: '杭州西湖・紅花會分舵',
    desc: '西湖畔一處不起眼的茶莊，白牆黛瓦，門前垂柳依依，湖面浮著三兩畫舫。表面是做茶葉生意的「清風茶莊」，實為紅花會江南分舵；莊後暗門直通湖邊密道。西面小路通往天橋說書茶館，北面沿湖堤可至六和塔。',
    exits: { west: 'tianqiao', north: 'liuhe-pagoda' },
    flags: ['outdoor', 'safe'],
    spawns: [{ npc: 'chen-jialuo', max: 1 }, { npc: 'wen-tailai', max: 1 }, { npc: 'lu-feiqing', max: 1 }, { npc: 'wuchen-daozhang', max: 1 }, { npc: 'yu-yutong', max: 1 }, { item: 'honghua-token', max: 1 }],
    details: {
      '西湖|茶莊|紅花會': '茶莊的櫃檯後掛著一幅水墨西湖圖，圖中孤山腳下畫了一朵極小的紅花；熟客都知道，那是紅花會江南分舵的暗號。',
      '畫舫|湖堤|柳': '湖面春水如鏡，幾艘畫舫載著遊人緩緩划過；船娘唱著江南小調，歌聲隨風飄到湖堤上。',
    },
  },
  'liuhe-pagoda': {
    name: '六和塔',
    desc: '錢塘江畔的六和塔巍然聳立，塔身十三層，飛簷掛著鐵馬風鈴。塔內光線幽暗，樓梯盤旋而上；近來塔中多了許多清廷侍衛與大內高手，氣氛格外凝重。南面沿湖堤可回紅花會分舵。',
    exits: { south: 'hangzhou-westlake' },
    flags: ['safe'],
    spawns: [{ npc: 'qianlong', max: 1 }, { npc: 'zhang-zhaozhong', max: 1 }],
    details: {
      '六和塔|塔門|侍衛': '塔門兩側站著幾名帶刀侍衛，衣著與江南武林人士不同，腰牌上刻著大內的印記。',
      '樓梯|囚室|潮聲': '塔內樓梯狹窄而陡，越往上潮聲越響；最高層的一間石室門上掛著鐵鎖，似是用來囚人。',
    },
  },
  'huijiang-desert': {
    name: '回疆沙漠',
    desc: '天山南麓的無垠沙漠，白日裡黃沙滾燙，入夜後寒風刺骨。沙丘之間散落著胡楊枯木與幾座哈薩克氈房，遠處可見天山的雪線。西北方向有一條駝道通往崑崙山道，南面越過沙丘便是天山雙鷹居。',
    exits: { northwest: 'kunlun-pass', south: 'tianshan-shuangying' },
    flags: ['outdoor', 'safe'],
    spawns: [{ npc: 'ka-si-li', max: 1 }],
    details: {
      '沙漠|沙丘|氈房': '幾座哈薩克氈房搭在避風的沙丘下，帳前晾著奶疙瘩與羊毛；一隻牧羊犬懶洋洋地趴在沙地上。',
      '胡楊|駝道|日落': '枯死的胡楊在風沙中發出嗚嗚的共鳴，駝道上的蹄印被風一夜之間就能抹平。',
    },
  },
  'tianshan-shuangying': {
    name: '天山雙鷹居',
    desc: '天山半山腰的一處石屋，屋前立著兩根石柱，柱上各雕一隻展翅蒼鷹。石屋簡樸而堅固，屋內掛著天山雙鷹的舊劍與回部地圖。北面下山可重回疆沙漠。',
    exits: { north: 'huijiang-desert' },
    flags: ['safe'],
    spawns: [{ npc: 'huo-qingtong', max: 1 }],
    details: {
      '石柱|蒼鷹|雙鷹': '兩根石柱上雕的蒼鷹一斂翅、一展翼，相映成趣；石柱下刻著「天山雙鷹」四個大字，筆力遒勁。',
      '石屋|舊劍|回部地圖': '屋內牆上掛著兩柄舊劍，劍鞘已磨得發亮；牆角木架上攤著一張回部地圖，上面用朱砂圈出了幾個部落的駐地。',
    },
  },

  // 白馬（3）
  'gaochang-maze-gate': {
    name: '高昌迷宮・入口',
    desc: '大漠深處的一片雅丹地貌中，一座半埋在沙裡的古城入口隱約可見。入口兩側是風蝕的土牆，門楣上殘存著高昌古國的符文；風從門洞裡灌出，帶著一股陳舊的土腥味。西南方可回天山縹緲峰下，北面通往迷宮深處。',
    exits: { southwest: 'tianshan-foot', north: 'gaochang-maze-deep' },
    flags: ['outdoor', 'safe'],
    spawns: [{ npc: 'li-wenxiu', max: 1 }, { npc: 'ji-yeye', max: 1 }, { item: 'gaochang-map', max: 1 }],
    details: {
      '古城|符文|入口': '門楣上的符文似漢似回，已被風沙磨去大半；地上散落著幾塊彩陶碎片，證明這裡曾有過繁華的文明。',
      '白馬|沙丘|駝鈴': '一匹白馬拴在入口外的枯樹旁，毛色雪白，見人便輕嘶一聲；遠處偶有駝鈴聲傳來。',
    },
  },
  'gaochang-maze-deep': {
    name: '高昌迷宮・深處',
    desc: '進入古城後，甬道在黑暗中分岔又匯合，石壁上刻著回疆先民的壁畫與早已失傳的文字。空氣越來越冷，腳下不時踩到碎裂的陶片與白骨；岔路左側似有風聲，右側透著微光。南面回入口，北面通往寶庫。',
    exits: { south: 'gaochang-maze-gate', north: 'gaochang-treasure' },
    flags: ['safe'],
    spawns: [{ npc: 'su-pu', max: 1 }, { npc: 'a-man', max: 1 }],
    details: {
      '壁畫|回疆|文字': '壁畫上畫著一群牽著駱駝的人，從東方的綠洲遷徙到這片沙漠；畫旁的朋友文字彎曲如河，無人能識。',
      '岔路|白骨|風聲': '甬道裡的白骨旁散落著生鏽的刀劍，看衣著似是數十年前的尋寶人；風聲從深處傳來，像有人在低聲嘆息。',
    },
  },
  'gaochang-treasure': {
    name: '高昌迷宮・寶庫',
    desc: '迷宮最深處的石室，石門半開，室內堆著蒙塵的金銀器皿、西域寶石與一只烏木箱。石壁上嵌著一顆夜明珠，幽幽青光照亮了滿室的塵埃。南面可回迷宮深處。',
    exits: { south: 'gaochang-maze-deep' },
    flags: ['safe'],
    spawns: [{ npc: 'waerlazi', max: 1 }, { item: 'gaochang-treasure', max: 1 }],
    details: {
      '金銀|寶石|烏木箱': '幾隻鐵箱裡裝滿了金幣與紅藍寶石，角落裡的烏木箱上刻著漢回兩種文字，似乎是高昌王族的藏書箱。',
      '夜明珠|壁畫|塵埃': '夜明珠嵌在石壁正中，珠光柔和；它照亮了壁上一幅褪色的畫：一位漢人女子牽著白馬，站在古城門前。',
    },
  },

  // 鴛鴦刀（3）
  'yuanyang-inn': {
    name: '鴛鴦客棧',
    desc: '官道旁一間兩層樓的客棧，門前掛著「鴛鴦客棧」的舊布幌子，院裡拴著幾匹行商的騾馬。客棧大堂裡人聲嘈雜，跑堂夥計端著酒菜穿梭；近來多了不少帶刀配劍的江湖客，氣氛有些異樣。西南方大路回山海關，東面過小橋可往鴛鴦橋。',
    exits: { southwest: 'shanhai-pass', east: 'yuanyang-bridge' },
    flags: ['inn', 'safe'],
    spawns: [{ npc: 'xiao-zhonghui', max: 1 }, { npc: 'yuan-guannan', max: 1 }, { item: 'yuanyang-blade-token', max: 1 }],
    details: {
      '客棧|夥計|酒菜': '夥計肩上搭著抹布，笑臉迎客；櫃檯後的掌櫃卻不時偷眼打量樓上的幾間上房。',
      '鴛鴦|幌子|布': '門前布幌上繡著一對鴛鴦，顏色已經褪了，仍看得出做工精細；聽說這客棧原是蕭半和的一位故人所開。',
    },
  },
  'yuanyang-bridge': {
    name: '鴛鴦橋',
    desc: '一座橫跨小河的石拱橋，橋欄上雕著鴛鴦戲水的圖案。橋下流水潺潺，兩岸蘆葦叢生；橋頭有幾名帶刀大漢守著，似乎在等人。西面過橋回鴛鴦客棧，北面沿小路可往仁者無敵堂。',
    exits: { west: 'yuanyang-inn', north: 'renzhe-hall' },
    flags: ['outdoor', 'safe'],
    spawns: [{ npc: 'ren-feiyan', max: 1 }, { npc: 'zhuo-tianxiong', max: 1 }],
    details: {
      '石橋|欄杆|鴛鴦': '橋欄上的石雕鴛鴦一隻引頸、一隻回首，雕工生動；橋面石板上留着不少刀劍砍出的白痕。',
      '流水|蘆葦|守衛': '河水清澈見底，幾尾小魚在蘆葦根間穿梭；橋頭守衛腰間佩刀，目光警惕地盯著來路。',
    },
  },
  'renzhe-hall': {
    name: '仁者無敵堂',
    desc: '鴛鴦橋北面一座青石小堂，堂前匾額上書「仁者無敵」四個大字，筆力雄渾。堂內供著蕭半和的畫像，兩壁掛著「仁」「義」二字；後院有一間靜室，似是用來傳授刀法。南面小路回鴛鴦橋。',
    exits: { south: 'yuanyang-bridge' },
    flags: ['safe'],
    spawns: [{ npc: 'lin-yulong', max: 1 }],
    details: {
      '匾額|仁者無敵|畫像': '匾額上的字跡遒勁，落款是「蕭半和」；畫像中的中年人面帶微笑，手持一柄無鋒木刀。',
      '靜室|刀譜|夫妻刀法': '後院靜室的木架上放著一卷手抄刀譜，封皮寫著「夫妻刀法」；旁邊還有一柄練習用的木刀。',
    },
  },
};

// ---------- 四條新劇情 ----------
const STORIES = [
  {
    id: 'w-xiake-feihu',
    title: '雪山飛狐・遼東刀約',
    giver: W('hu-fei'),
    topic: '遼東刀約|雪山飛狐|胡家刀法',
    min: 200,
    levels: '200–285',
    intro: '胡斐指著雪谷方向，神色凝重：「我爹胡一刀與苗人鳳每年雪停必有刀約，今年商家堡卻來了田歸農和朝廷的人。我懷疑有人要借刀殺人。你肯替我走一趟嗎？先問問我爹，再去商家堡見見那位『笑面藏刀』的田莊主。」',
    steps: [
      {
        title: '雪廬問刀',
        desc: '到遼東雪原・胡家舊居刀廬，向「胡一刀」問明今年的遼東刀約（ask 胡一刀 about 遼東刀約）。',
        goal: { type: 'ask', npc: W('hu-yidao'), topic: '遼東刀約|胡家刀法|雪山飛狐' },
        done: '胡一刀拍了拍刀背：「田歸農那廝近日往來商家堡與官府之間，恐怕對我與苗兄的刀約另有算計。你去商家堡瞧瞧，若有異動，立刻回報！」',
        reward: { exp: 28000, pot: 7000, gold: 6000 },
      },
      {
        title: '商家堡赴約',
        desc: '從胡家舊居往南回苗人鳳雪谷，再往西、北經遼東雪原進入「商家堡」，看看堡中究竟藏著什麼人。',
        goal: { type: 'enter', room: W('shangjia-fort') },
        done: '商家堡正廳燈火通明，田歸農笑臉相迎，福康安卻端坐主位；案上壓著一封沒有署名的密函，火漆上印著「田」字。',
        reward: { exp: 30000, pot: 7500, gold: 6500 },
      },
      {
        title: '苗家劍約',
        desc: '從商家堡往北進入藥王谷，再往南、東回苗人鳳居所・雪谷，向「苗人鳳」求證當年的刀約（ask 苗人鳳 about 遼東刀約）。',
        goal: { type: 'ask', npc: W('miao-renfeng'), topic: '遼東刀約|苗家劍法|胡一刀' },
        done: '苗人鳳沉默良久，從懷中取出一封泛黃的舊信：「這是胡兄當年的刀約。田歸農近來頻頻試探，你拿去，或許能從信裡看出破綻。」',
        reward: { exp: 32000, pot: 8000, gold: 7000, items: [W('liaodong-blade-letter')] },
      },
      {
        title: '雪夜密函',
        desc: '帶著「遼東刀約密函」，在商家堡或苗人鳳雪谷細讀信中內容，找出田歸農勾結官府的證據。',
        goal: { type: 'collect', item: W('liaodong-blade-letter'), count: 1 },
        done: '信末果然寫著：田歸農許諾替福康安取得胡家刀譜，條件是協助官府在刀約之日埋伏雪谷。字跡雖淡，卻清清楚楚。',
        reward: { exp: 34000, pot: 8500, gold: 7500 },
      },
      {
        title: '當面對質',
        desc: '回到商家堡，把「遼東刀約密函」摔在田歸農面前（give 遼東刀約密函 to 田歸農），逼他承認暗中勾結官府。',
        goal: { type: 'give', npc: W('tian-guinong'), item: W('liaodong-blade-letter') },
        done: '田歸農看清信末自己的簽押，臉色驟變，一把將密函撕成兩半：「你……你從哪裡得來的！」他猛地抽出佩刀，殺機畢露。',
        reward: { exp: 36000, pot: 9000, gold: 8000 },
      },
      {
        title: '田家刀決',
        desc: '田歸農圖窮匕見，拔刀相向——用 duel／fight 擊敗他（打掉半數氣血即可），逼他吐出幕後真相。',
        goal: { type: 'duel', target: W('tian-guinong'), count: 1 },
        done: '田歸農的刀落地，笑臉終於裂開：「是福大帥……是他要胡家刀譜！我田歸農不過是替他辦事……」你拾起胡苗兩家的刀譜，雪谷的風雪彷彿也在為這場遲來的對質作證。',
        reward: { exp: 180000, pot: 40000, gold: 30000, title: '雪山飛狐', items: [W('hujia-daofa-manual'), W('miaojia-jianfa-manual'), W('feihu-snow-cloak')] },
      },
    ],
    finale: '遼東的雪停了。胡一刀與苗人鳳並肩站在雪谷中，看著遠方商家堡的燈火一盞盞熄滅；胡斐握緊手中鋼刀，第一次覺得自己離父親的背影近了一些。',
    thanks: '胡斐用力拍了拍你的肩：「這一趟多虧了你！胡家刀法和苗家劍法，你拿去好好練；往後江湖再見，咱們再喝一杯！」',
  },
  {
    id: 'w-xiake-shujian',
    title: '書劍恩仇錄・西湖紅花會',
    giver: W('chen-jialuo'),
    topic: '紅花會|書劍恩仇錄|百花錯拳',
    min: 180,
    levels: '180–225',
    intro: '陳家洛展開摺扇，眉宇間帶著憂色：「文泰來四哥為朝廷鷹犬張召重所擒，囚在六和塔。張召重武功高強，又有大內高手相助；我紅花會弟兄正在設法營救。你若有心，先去請教陸菲青陸四哥，再探六和塔。」',
    steps: [
      {
        title: '綿裡針問計',
        desc: '在杭州西湖・紅花會分舵，向「陸菲青」請教營救文泰來的計畫（ask 陸菲青 about 紅花會）。',
        goal: { type: 'ask', npc: W('lu-feiqing'), topic: '紅花會|六和塔|營救' },
        done: '陸菲青捋鬚道：「六和塔守衛森嚴，張召重親自坐鎮。文四當家被關在塔頂，我們得先取得他身上的紅花會信物，才能聯絡塔中內應。你先上塔見見四當家。」',
        reward: { exp: 26000, pot: 6500, gold: 6000 },
      },
      {
        title: '夜探六和塔',
        desc: '從紅花會分舵往北沿湖堤走到「六和塔」，設法登上塔樓。',
        goal: { type: 'enter', room: W('liuhe-pagoda') },
        done: '六和塔內燈火昏暗，塔梯盤旋而上；幾名大內侍衛守在暗處，塔頂石室的鐵鎖在夜風中輕輕作響。',
        reward: { exp: 28000, pot: 7000, gold: 6500 },
      },
      {
        title: '奔雷手託付',
        desc: '在六和塔見到被囚的「文泰來」，向他表明來意（ask 文泰來 about 紅花會）。',
        goal: { type: 'ask', npc: W('wen-tailai'), topic: '紅花會|張召重|六和塔' },
        done: '文泰來壓低聲音：「張召重把那柄凝碧劍看得比命還重，他絕不會想到有人敢上塔。這枚紅花會信物你拿著，見信物如見總舵主；快走，別讓侍衛發現！」',
        reward: { exp: 30000, pot: 7500, gold: 7000, items: [W('honghua-token')] },
      },
      {
        title: '紅花信物',
        desc: '帶著「紅花會信物」，在六和塔或分舵與同伴會合，商議如何對付張召重。',
        goal: { type: 'collect', item: W('honghua-token'), count: 1 },
        done: '銅製信物在掌心沉甸甸的，正面紅花、背面「義」字，彷彿在提醒你：這一趟不只為陳家洛，也為紅花會上上下下的兄弟。',
        reward: { exp: 32000, pot: 8000, gold: 7500 },
      },
      {
        title: '火手判官',
        desc: '在六和塔頂與「張召重」對決。他武功高強、掌力如火——用 duel／fight 擊敗他（打掉半數氣血即可）。',
        goal: { type: 'duel', target: W('zhang-zhaozhong'), count: 1 },
        done: '張召重的凝碧劍哐啷落地，他捂著手腕後退兩步，滿臉不可置信：「怎麼可能……你們紅花會……」塔頂的鐵鎖應聲而開，文泰來走了出來。',
        reward: { exp: 150000, pot: 34000, gold: 26000, items: [W('common/neili-pill')] },
      },
      {
        title: '紅花覆命',
        desc: '回到杭州西湖・紅花會分舵，向「陳家洛」覆命（ask 陳家洛 about 覆命）。',
        goal: { type: 'ask', npc: W('chen-jialuo'), topic: '覆命|紅花會|總舵主' },
        done: '陳家洛合上摺扇，深深一揖：「文四哥平安歸來，全仗少俠相助。這部《百花錯拳》與這枚紅花玉珮，權作紅花會的一點心意。他日江湖再會，紅花會必不相忘。」',
        reward: { exp: 200000, pot: 44000, gold: 32000, title: '紅花會義士', items: [W('baohua-cuoquan-manual'), W('shujian-jade')] },
      },
    ],
    finale: '錢塘江潮聲如雷，六和塔的燈火在夜色中重新亮起。紅花會分舵的茶莊裡，眾人舉杯相賀；陳家洛望著西湖水面，輕輕吟了一句：「書劍恩仇，終有還時。」',
    thanks: '陳家洛微笑道：「少俠高義，紅花會上下銘記於心。他日若遇難處，只需持此玉珮到任何一處紅花會分舵，自有人相助。」',
  },
  {
    id: 'w-xiake-baima',
    title: '白馬嘯西風・高昌迷宮',
    giver: W('li-wenxiu'),
    topic: '白馬嘯西風|高昌迷宮|李文秀',
    min: 80,
    levels: '80–170',
    intro: '李文秀牽著白馬，望著大漠深處的古城遺跡：「高昌迷宮裡有我娘留下的東西，可瓦爾拉齊那幫強盜也在找它。計爺爺說，迷宮裡機關重重；你願意陪我走一趟嗎？先問問計爺爺，他年輕時進過迷宮。」',
    steps: [
      {
        title: '計爺爺的地圖',
        desc: '在「高昌迷宮・入口」外，向「計爺爺」詢問迷宮的走法與寶藏傳說（ask 計爺爺 about 高昌迷宮）。',
        goal: { type: 'ask', npc: W('ji-yeye'), topic: '高昌迷宮|高昌|寶藏' },
        done: '計爺爺從懷裡摸出一卷發黃的羊皮：「這是迷宮的地圖。入口往北是深處，深處再往北才是寶庫。瓦爾拉齊那幫人虎視眈眈，你們千萬小心。」',
        reward: { exp: 12000, pot: 3000, gold: 3000, items: [W('gaochang-map')] },
      },
      {
        title: '深入高昌',
        desc: '從入口往北進入「高昌迷宮・深處」，在黑暗中尋找通往寶庫的路。',
        goal: { type: 'enter', room: W('gaochang-maze-deep') },
        done: '甬道兩側的壁畫在火把照耀下忽明忽暗，畫上的駱駝商隊與古城樓閣栩栩如生；遠處隱約傳來爭執聲。',
        reward: { exp: 14000, pot: 3500, gold: 3500 },
      },
      {
        title: '阿曼的指引',
        desc: '在迷宮深處找到「阿曼」，向她打聽寶庫入口與瓦爾拉齊的動向（ask 阿曼 about 高昌迷宮）。',
        goal: { type: 'ask', npc: W('a-man'), topic: '高昌迷宮|寶藏|瓦爾拉齊' },
        done: '阿曼指著壁畫後一道隱秘的石門：「蘇普說瓦爾拉齊已經帶人進去了！姐姐，文秀姐姐，你們快點，別讓壞人把寶藏搶走！」',
        reward: { exp: 16000, pot: 4000, gold: 4000 },
      },
      {
        title: '高昌地圖',
        desc: '拿出「高昌迷宮地圖」，對照壁畫找出石門後的暗道機關。',
        goal: { type: 'collect', item: W('gaochang-map'), count: 1 },
        done: '地圖上以朱砂標出的暗道與壁畫上的飛鳥圖案完全吻合；你按下壁畫中那隻飛鳥的眼睛，石門轟然向兩側滑開。',
        reward: { exp: 18000, pot: 4500, gold: 4500 },
      },
      {
        title: '寶庫之戰',
        desc: '進入「高昌迷宮・寶庫」，與盤踞其中的「瓦爾拉齊」對決——用 duel／fight 擊敗他（打掉半數氣血即可）。',
        goal: { type: 'duel', target: W('waerlazi'), count: 1 },
        done: '瓦爾拉齊的彎刀被震飛，他狼狽地退到寶庫門口：「你……你們等著！老子還會回來的！」說著領著手下逃入風沙之中。寶庫中的夜明珠照亮了一整室的寶藏。',
        reward: { exp: 60000, pot: 15000, gold: 12000, items: [W('gaochang-treasure')] },
      },
      {
        title: '白馬嘯西風',
        desc: '帶著高昌寶藏回到入口，向「李文秀」覆命（ask 李文秀 about 覆命）。',
        goal: { type: 'ask', npc: W('li-wenxiu'), topic: '覆命|白馬嘯西風|高昌' },
        done: '李文秀接過烏木箱裡那冊古書，眼眶微紅：「這是我娘留下的書……她說，故鄉不在中原，也不在哈薩克，而在心裡。」她把那件雪裘披在你肩上，白馬在夕陽下長嘶一聲。',
        reward: { exp: 90000, pot: 22000, gold: 18000, title: '高昌尋夢', items: [W('baima-snow-cloak'), W('gaochang-treasure')] },
      },
    ],
    finale: '大漠的風捲起細沙，高昌古城的輪廓在夕陽中漸漸模糊。李文秀牽著白馬走向沙丘；她回過頭，朝你揮了揮手，白馬的鬃毛在風中像一面旗。',
    thanks: '李文秀微微一笑：「謝謝你陪我走完這一趟。以後你來哈薩克，我和計爺爺、蘇普、阿曼一起請你喝馬奶酒。」',
  },
  {
    id: 'w-xiake-yuanyang',
    title: '鴛鴦刀・仁者無敵',
    giver: W('xiao-zhonghui'),
    topic: '鴛鴦刀|仁者無敵|夫妻刀法',
    min: 95,
    levels: '95–165',
    intro: '蕭中慧把短刀往桌上一放，低聲道：「這客棧裡住了好多帶刀的人，都是衝著鴛鴦刀來的！我爹說，鴛鴦刀裡藏著『仁者無敵』的刀法口訣，絕不能落入清廷手中。那個書呆子袁冠南說他看過口訣，你幫我查查！」',
    steps: [
      {
        title: '書生之言',
        desc: '在鴛鴦客棧向「袁冠南」問問他對鴛鴦刀與夫妻刀法的瞭解（ask 袁冠南 about 夫妻刀法）。',
        goal: { type: 'ask', npc: W('yuan-guannan'), topic: '夫妻刀法|鴛鴦刀|刀法' },
        done: '袁冠南推了推鼻樑上的書生巾：「我在客棧聽人說，鴛鴦刀的口訣與夫妻刀法有關；那對刀法名家林玉龍、任飛燕，就住在鴛鴦橋附近。要去橋上，得先過卓天雄那關。」',
        reward: { exp: 13000, pot: 3200, gold: 3200 },
      },
      {
        title: '鴛鴦橋上',
        desc: '從客棧往東走上「鴛鴦橋」，看看橋上究竟是誰在把守。',
        goal: { type: 'enter', room: W('yuanyang-bridge') },
        done: '鴛鴦橋上守著幾名帶刀大漢，為首的正是大內高手卓天雄；橋頭蘆葦叢中，一位身形輕盈的女子正與他們對峙。',
        reward: { exp: 15000, pot: 3600, gold: 3600 },
      },
      {
        title: '飛燕傳刀',
        desc: '在鴛鴦橋向「任飛燕」詢問夫妻刀法與卓天雄的來意（ask 任飛燕 about 夫妻刀法）。',
        goal: { type: 'ask', npc: W('ren-feiyan'), topic: '夫妻刀法|鴛鴦刀|卓天雄' },
        done: '任飛燕柳眉一挑：「卓天雄想奪鴛鴦刀的口訣，好回去向朝廷邀功！這枚鴛鴦信物你拿著；若你能打退他，我們夫婦便將夫妻刀法傳給你和蕭姑娘。」',
        reward: { exp: 17000, pot: 4200, gold: 4200, items: [W('yuanyang-blade-token')] },
      },
      {
        title: '鴛鴦信物',
        desc: '帶著「鴛鴦刀信物」，在鴛鴦橋或客棧與眾人會合，準備迎戰卓天雄。',
        goal: { type: 'collect', item: W('yuanyang-blade-token'), count: 1 },
        done: '銅牌上的半隻鴛鴦在陽光下泛著微光，像是缺了另一半；任飛燕說，另外半隻在蕭半和手中——只有仁者，才能讓鴛鴦合璧。',
        reward: { exp: 19000, pot: 4600, gold: 4600 },
      },
      {
        title: '大內天雄',
        desc: '在鴛鴦橋與「卓天雄」對決——用 duel／fight 擊敗他（打掉半數氣血即可）。',
        goal: { type: 'duel', target: W('zhuo-tianxiong'), count: 1 },
        done: '卓天雄的大刀劈入橋欄，拔不出來；他咬牙道：「朝廷……不會放過你們……」帶著殘兵退走。橋那頭，林玉龍與任飛燕相視一笑。',
        reward: { exp: 62000, pot: 15000, gold: 12000, items: [W('common/neili-pill')] },
      },
      {
        title: '仁者無敵',
        desc: '回到鴛鴦客棧，向「蕭中慧」覆命（ask 蕭中慧 about 覆命）。',
        goal: { type: 'ask', npc: W('xiao-zhonghui'), topic: '覆命|鴛鴦刀|仁者無敵' },
        done: '蕭中慧與袁冠南並肩走來，林玉龍將《夫妻刀法》與鴛鴦刀交到你手中：「爹常說，仁者無敵，不是刀法無敵，是心無敵。這套刀法與鴛鴦刀，就托付給你了。」',
        reward: { exp: 95000, pot: 22000, gold: 18000, title: '仁者無敵', items: [W('fuqi-daofa-manual'), W('yuanyang-blade')] },
      },
    ],
    finale: '鴛鴦橋下的流水映著晚霞，蕭中慧與袁冠南並肩站在橋頭，林玉龍、任飛燕相視而笑。你把鴛鴦刀收入刀鞘時，彷彿聽見蕭半和那句「仁者無敵」，在風中迴響不絕。',
    thanks: '蕭中慧笑嘻嘻地遞過一壺酒：「這趟多虧你！往後誰敢欺負你，報我蕭中慧的名號——當然，先報我爹的名號比較有用，哈哈！」',
  },
];

// ---------- 套用 ----------
export function applyJinyongBlank(zone) {
  if (!zone || typeof zone !== 'object' || zone.id !== 'w-xiake') return zone;
  zone.rooms ||= {};
  zone.npcs ||= {};
  zone.items ||= {};
  zone.stories ||= [];

  for (const [key, item] of Object.entries(ITEMS)) {
    if (!zone.items[key]) zone.items[key] = item;
  }
  for (const [key, npc] of Object.entries(NPCS)) {
    if (!zone.npcs[key]) zone.npcs[key] = npc;
  }
  for (const [key, room] of Object.entries(ROOMS)) {
    if (!zone.rooms[key]) zone.rooms[key] = room;
  }

  // 接上既有 w-xiake 房間；只在該方向空著時才接，不覆蓋既有 exits。
  const links = [
    ['train-88', 'east', 'liaodong-snowfield'],
    ['tianqiao', 'east', 'hangzhou-westlake'],
    ['kunlun-pass', 'southeast', 'huijiang-desert'],
    ['tianshan-foot', 'northeast', 'gaochang-maze-gate'],
    ['shanhai-pass', 'northeast', 'yuanyang-inn'],
  ];
  for (const [anchor, dir, to] of links) {
    const room = zone.rooms[anchor];
    if (!room) continue;
    room.exits ||= {};
    if (!room.exits[dir]) room.exits[dir] = to;
  }

  for (const story of STORIES) {
    if (!zone.stories.some((s) => s && s.id === story.id)) zone.stories.push(story);
  }
  return zone;
}

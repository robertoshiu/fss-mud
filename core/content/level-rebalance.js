// 原作戰力重構（§1）：以執行期 overlay 調整既有 NPC 等級、同步技能與師父教學上限，
// 並補上兩位 T8 傳奇（黃裳、童貫）與棄天帝本體（另以 qitiandi 為神州化身）。
// 不在這裡改任何 zone 原始檔；installLevelRebalance 必須在 installLevelLoot 之前、
// world.load 之前呼叫（core/content/index.js），這樣掉落分級與 world.validate 都看到新等級。

import { SECT_ERRANDS } from './quests.js';

export const LEVEL_CAP = 1110;

// 以 protoId 對應（同名角色以 id 精準分派）：
// - 劍聖只取 w-fengyun/jian-sheng，不取 tower/g15「劍聖幻影」。
// - 無名只取 w-fengyun/wu-ming；蒼只取 w-pili/cang，不取朱聞蒼日／玄凌蒼／蒼星虎。
// - 天門取 w-jianghu/tianmen 天門道長；天機老人取 w-fengyun/elder（不是天跡）。
// - 玄慈取 w-xiuzhen/xiuzhen-shaolin-rank1（少林方丈），不取其他同名／相似名。
// - 岳不群、左冷禪、東方不敗等已是 rank2／既有師父，升等後 master.teaches 與 skills 會同步上調。
export const LEVEL_OVERRIDES = Object.freeze({
  // ===== T9／四絕頂（L459 凡人上限之上；v94 階梯） =====
  'capital/amaterasu': 920, // 天照帝
  'w-xiuzhen/shakyamuni': 910, // 釋迦牟尼
  'w-pili/qitiandi-true': 900, // 棄天帝本體（NEW_LEGENDS 建立）
  'capital/lachesis': 890, // 拉克西絲
  'w-xiake/xiaoyaozi': 475, // 逍遙子
  'capital/atropos': 445, // 阿特洛玻絲
  'capital/clotho': 445, // 克羅索
  'w-xiake/huang-shang': 468, // 黃裳（NEW_LEGENDS 建立）
  'w-xiuzhen/dugu-qiubai': 464, // 獨孤求敗
  'w-jianghu/tong-guan': 460, // 童貫（NEW_LEGENDS 建立）
  'w-xiuzhen/sweeping-monk': 425, // 掃地僧
  'w-pili/wuji-tianzi': 420, // 無忌天子
  'w-pili/yiyeshu': 415, // 一頁書
  'w-pili/su-huanzhen': 410, // 素還真
  'w-pili/qitiandi': 405, // 棄天帝神州化身（原 w-pili/qitiandi）
  'w-pili/cang': 405, // 蒼
  'w-pili/fengzhihen': 405, // 風之痕
  'w-pili/yiqiunian': 404, // 憶秋年
  'w-pili/daozun': 403, // 道尊
  'w-pili/laofo': 402, // 老佛
  'w-pili/shengfuzi': 401, // 聖夫子
  'w-pili/fojian': 400, // 佛劍分說（三先天）
  'w-pili/jianzi': 400, // 劍子仙跡（三先天）
  'w-pili/longsu': 400, // 疏樓龍宿（三先天）
  'w-fengyun/di-shitian': 400, // 帝釋天
  'w-xiuzhen/zhang-sanfeng': 385, // 張三豐
  'w-xiuzhen/wang-chongyang': 380, // 王重陽
  'w-xiake/wuyazi': 375, // 無崖子
  'w-pili/tiance-zhenlong': 375, // 天策真龍
  'w-pili/tan-wuyu': 372, // 談無慾
  'w-fengyun/wu-ming': 370, // 無名
  'w-pili/aoxiao': 370, // 傲笑紅塵
  'w-pili/heibai': 368, // 黑白郎君
  'w-pili/kuangdao': 365, // 亂世狂刀
  'w-pili/tianji': 360, // 天跡
  'w-pili/jun-fengtian': 358, // 君奉天
  'w-fengyun/jue-wushen': 355, // 絕無神
  'w-jianghu/dongfang': 350, // 東方不敗
  'w-jianghu/feng-qingyang': 348, // 風清揚

  // ===== T8 / 五絕與天龍、射鵰神鵰倚天 =====
  'w-xiake/xiao-feng': 345, // 蕭峰（喬峰）
  'w-xiake/duan-yu': 342, // 段譽
  'w-xiake/zhang-wuji': 342, // 張無忌
  'w-xiake/guojing': 340, // 郭靖
  'w-xiake/yang-guo': 340, // 楊過
  'w-xiake/xu-zhu': 340, // 虛竹
  'w-xiake/huang-yaoshi': 342, // 黃藥師（高於曾受其指點的楊過 340）
  'w-xiake/hong-qigong': 340, // 洪七公（與郭靖同級，師徒不倒掛）
  'w-xiake/tianshan-tonglao': 342, // 天山童姥（高於徒弟虛竹 340）
  'w-xiake/yideng': 336, // 一燈大師
  'w-xiake/ouyang-feng': 342, // 歐陽鋒（高於義子楊過 340）
  'w-xiake/zhou-botong': 342, // 周伯通（高於郭靖 340）
  'w-xiake/murong-bo': 335, // 慕容博
  'w-xiake/xiao-yuanshan': 335, // 蕭遠山
  'w-xiake/xiao-longnv': 342, // 小龍女（高於楊過 340）
  'w-xiake/jiumozhi': 325, // 鳩摩智
  'w-xiake/shi-potian': 315, // 石破天
  'w-xiake/li-qiushui': 310, // 李秋水
  'w-xiake/long-islandlord': 310, // 龍島主
  'w-xiake/mu-islandlord': 310, // 木島主
  'w-fengyun/ling-suqiu': 305, // 李尋歡
  'w-fengyun/elder': 310, // 天機老人
  'w-fengyun/pass-lord': 300, // 葉孤城
  'w-fengyun/man-champ': 305, // 西門吹雪
  'w-fengyun/heaven-champ': 295, // 上官金虹
  'w-fengyun/earth-champ': 265, // 荊無命
  'w-fengyun/xiongba': 300, // 雄霸
  'w-fengyun/jian-sheng': 298, // 劍聖
  'w-fengyun/duan': 285, // 陸小鳳
  'capital/knight-master': 290, // 艾夏・寇丹特
  'capital/mage-master': 289, // 諾克斯・塞維林
  'mountains/taiyi-master': 288, // 玄微真人
  'mountains/liuyun-master': 287, // 凌素秋
  'w-lost/crownless-king': 285, // 黑暗邪神
  'w-kok/landa': 275, // 黑暗之龍・藍達

  // ===== T7 / 笑傲、倚天、天龍中堅 =====
  'w-jianghu/linghu': 275, // 令狐沖（低於師父岳不群 280）
  'w-jianghu/zuo-lengchan': 278, // 左冷禪
  'w-jianghu/huashan-traitor': 280, // 岳不群（華山掌門，高於令狐沖 275／寧中則 225）
  'w-xiake/duan-yanqing': 260, // 段延慶
  'w-xiake/ding-chunqiu': 258, // 丁春秋
  'w-xiake/huangrong': 240, // 黃蓉
  'w-xiake/xie-xun': 230, // 謝遜
  'w-xiake/qiu-chuji': 230, // 丘處機
  'w-xiake/he-tieshou': 235, // 何鐵手（設計區間 215–235；原 240 微降至上緣）
  'w-jianghu/mo-da': 230, // 莫大先生
  'w-jianghu/dingxian': 228, // 定閒師太
  'w-jianghu/tianmen': 225, // 天門道長
  'w-jianghu/ning-zhongze': 225, // 寧中則
  'w-fengyun/nie-feng': 240, // 聶風
  'w-fengyun/bu-jingyun': 242, // 步驚雲
  'w-fengyun/duanlang': 232, // 斷浪
  'w-fengyun/huai-kong': 230, // 懷空
  'w-dream/qingming': 240, // 晴明
  'peak/hermit': 230, // 葛無涯
  'w-dream/craftsman': 220, // 張天師
  'w-kok/selphysis': 220, // 賽佛西絲
  'w-lost/chronicler': 225, // 凱瑞納
  'w-lost/rotar': 220, // 羅塔
  'w-lost/louie': 215, // 路易
  'w-xiake/bandit-chief': 215, // 慕容復
  'w-xiake/hong-antong': 185, // 洪安通
  'w-xiake/wei-yixiao': 180, // 韋一笑
  'w-xiake/li-mochou': 175, // 李莫愁
  'w-xiake/ouyang-ke': 155, // 歐陽克
  'w-eastern/sage': 180, // 於蘭兼毅
  'w-eastern/adventurer': 160, // 安惜迩
  'w-jianghu/renying': 180, // 任盈盈
  'w-jianghu/xiang': 175, // 向問天
  'w-fengyun/kongci': 170, // 孔慈
  'w-fengyun/youruo': 165, // 幽若
  'w-fengyun/di-er-meng': 162, // 第二夢
  'peak/peak-elder': 175, // 守峰古修殘魂
  'abyss/arc-guardian': 150, // 超帝國守護神阿爾卡

  // ===== 天龍八部其餘現有角色（至少升一階；未逐名列出的天龍人物） =====
  'w-xiake/su-xinghe': 230, // 蘇星河（原 160；無崖子徒弟、丁春秋師兄）
  'w-xiake/wu-laoda': 160, // 烏老大（原 90；洞島群豪之首）
  'w-xiuzhen/xiuzhen-shaolin-rank1': 215, // 玄慈（原 180；少林方丈，天龍角色）
});

// v94 新階梯的八位「四絕頂／T9」：對外公開，供測試、UI 與後續 fanren 內容共用。
// 注意這八位是覆蓋既有 proto 的等級（不是新角色）；L459 以上屬凡修三境（結丹／元嬰／化神）。
export const FANREN_TOP_LEVELS = Object.freeze({
  'capital/amaterasu': 920,
  'w-xiuzhen/shakyamuni': 910,
  'w-pili/qitiandi-true': 900,
  'capital/lachesis': 890,
  'w-xiake/xiaoyaozi': 475,
  'w-xiake/huang-shang': 468,
  'w-xiuzhen/dugu-qiubai': 464,
  'w-jianghu/tong-guan': 460,
});

// 設計表提到、但目前世界內容沒有對應 NPC 的名字（不憑空建立；回報時列出）。
// 這些名字在 core/content 無可調整的 proto；其中阿紫只有模擬玩家 sim/xingxiu-m2，不列入 NPC 重構。
export const ABSENT_TARGETS = Object.freeze([
  '武無敵', '游坦之', '任我行', '殷天正', '黛綺絲',
  '葉二娘', '岳老三', '雲中鶴',
  '段正淳', '段正明', '枯榮', '玄苦', '汪劍通', '馬大元', '白世鏡', '全冠清',
  '游駒', '譚公', '譚婆', '趙錢孫', '單正', '徐長老', '智光大師', '慧輪', '神山上人',
  '波羅星', '哲羅星', '保定帝',
  '包不同', '風波惡', '阿朱', '王語嫣', '木婉清', '鍾靈',
]);

// 天龍八部現有角色（供測試與回報核對）：全部都已在上面明列目標等級。
export const TIANLONG_CAST = Object.freeze({
  'w-xiake/xiao-feng': ['蕭峰（喬峰）', 345],
  'w-xiake/duan-yu': ['段譽', 342],
  'w-xiake/xu-zhu': ['虛竹', 340],
  'w-xiake/wuyazi': ['無崖子', 375],
  'w-xiake/tianshan-tonglao': ['天山童姥', 342],
  'w-xiake/li-qiushui': ['李秋水', 310],
  'w-xiake/murong-bo': ['慕容博', 335],
  'w-xiake/xiao-yuanshan': ['蕭遠山', 335],
  'w-xiake/jiumozhi': ['鳩摩智', 325],
  'w-xiake/duan-yanqing': ['段延慶', 260],
  'w-xiake/ding-chunqiu': ['丁春秋', 258],
  'w-xiake/bandit-chief': ['慕容復', 215],
  'w-xiake/su-xinghe': ['蘇星河', 230],
  'w-xiake/wu-laoda': ['烏老大', 160],
  'w-xiuzhen/xiuzhen-shaolin-rank1': ['玄慈', 215],
  'w-xiuzhen/sweeping-monk': ['掃地僧', 425],
});

// 黃裳／童貫／棄天帝本體的新增特殊技能（只加在 overlay，不動 skills.js）。
// 沒有 performs：避免改變現有 252 招的全域名稱表；主要靠 abilities 出招。
export const NEW_SKILLS = Object.freeze({
  'jiuyin-baiguzhao': {
    name: '九陰白骨爪',
    type: 'special',
    cats: ['unarmed', 'parry'],
    desc: '黃裳從《九陰真經》下卷悟出的凌厲爪法，五指如鉤、專攻要害；經梅超風、周芷若等人流傳，威名與陰寒並存。',
    actions: [
      '$N五指成鉤，身法如一縷陰風欺近$n，爪影森寒，直取$n的$l。',
      '$N手腕一翻，指尖泛起青黑寒氣，一招「九陰白骨爪」抓向$n的$l。',
      '$N足尖輕點，身形忽左忽右，五道爪風同時罩向$n周身要害。',
    ],
    parryMsgs: [
      '$n雙臂一振，以「九陰白骨爪」的陰寒指風化開$N這一擊。',
      '$n手腕翻轉，五指如鉤扣住來勢，以「九陰白骨爪」的巧勁卸開了這一招。',
    ],
  },
  'luoxuan-jiuying': {
    name: '螺旋九影',
    type: 'special',
    cats: ['dodge'],
    desc: '《九陰真經》所載的上乘輕功身法，身形一動便分化出九重螺旋殘影，令對手難辨虛實。',
    dodgeMsgs: [
      '$n身形忽然一分為九，如螺旋般交錯盤旋，$N這一擊只掠過一道殘影。',
      '$n足下玄奧一轉，施展「螺旋九影」接連變換方位，讓$N的攻勢盡數落空。',
    ],
  },
});

// 兩位 T8 傳奇與棄天帝本體的 proto 設定；由 installer 寫入既有 zone 的 npcs／items／room.spawns。
export const NEW_LEGENDS = Object.freeze({
  'w-xiake/huang-shang': {
    zone: 'w-xiake', key: 'huang-shang', room: 'w-xiake/peach-cave',
    name: '黃裳', title: '九陰真經作者・大內文官', gender: 'male', level: 468,
    ids: ['huang shang', 'huangshang', '黃裳', '九陰真經', '黃裳真人', '九陰祖師'],
    flags: ['spar'],
    desc: '北宋徽宗朝的大內文官，奉旨雕版校刊《道藏》五千四百八十一卷，於其中遍覽天下道門武學，無師自通而悟出《九陰真經》全本。後因明教方臘之亂，滿門盡遭屠戮，他孤身尋仇、閉關四十餘年，將仇家武學盡數破解並融會成經；出關時仇人已老死殆盡，只餘一部《九陰真經》藏於桃花島石洞深處。他一身青布文士袍，指節卻有練爪留下的薄繭，目光洞徹陰陽，談吐間盡是道藏義理。',
    poem: ['道藏五千卷，', '一卷九陰照江湖。'],
    weapon: 'w-xiake/huangshang-claw',
    wear: ['w-xiake/huangshang-robe', 'w-xiake/huangshang-charm'],
    drops: [
      { item: 'w-xiake/jiuyin-page', chance: 1 },
      { item: 'common/comet-core', chance: 0.5 },
    ],
    skills: {
      force: 468, unarmed: 468, parry: 468, dodge: 468, literate: 100,
      'jiuyin-zhenjing': 468, 'cuixin-zhang': 468,
      'jiuyin-baiguzhao': 468, 'luoxuan-jiuying': 468,
    },
    enable: {
      force: 'jiuyin-zhenjing', unarmed: 'jiuyin-baiguzhao',
      parry: 'cuixin-zhang', dodge: 'luoxuan-jiuying',
    },
    abilities: [
      { name: '九陰白骨爪', kind: 'damage', mult: 2.6, chance: 0.2, msg: '$N五指如鉤，青黑寒氣自指尖暴漲，一式「九陰白骨爪」直貫$n的$l！' },
      { name: '摧心掌', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N身形一晃欺近，掌心貼上$n胸口輕輕一按，九陰「摧心掌」的陰勁直透心脈，$n一時動彈不得！' },
      { name: '螺旋九影', kind: 'enrage', mult: 1.5, below: 0.3, once: true, chance: 1, msg: '$N身影忽然一分為九，施展「螺旋九影」交錯盤旋，九陰真氣如潮湧出，攻勢再無保留！' },
    ],
    chat: { chance: 0.02, lines: ['*合上手中道藏殘卷，目光似已看透陰陽。', '天之道，損有餘而補不足。', '這世上最難破的，從來不是武功，是人心。'] },
    ask: {
      '九陰真經|九陰|九陰白骨爪|九陰真氣': '《九陰真經》分上下兩卷：上卷載內功心法與輕功，下卷載諸般武學。老夫校書時遍覽道藏，又與明教高手周旋四十餘年，才將仇家招式一一破解，寫成這部經。經中武學本為破敵而設，心術若偏，便成白骨爪、摧心掌這般陰狠殺招。',
      '華山論劍|五絕|王重陽|射鵰': '華山論劍已是老夫身後之事了。王重陽、黃藥師、歐陽鋒、洪七公、一燈……這些名字，老夫只從後來訪客口中聽過。若他們也練過《九陰真經》，想來又會多出幾段江湖恩怨。',
      '道藏|校書|大內|北宋': '老夫本是一介文官，奉旨校刊《道藏》。若非明教起事、滿門罹難，也不會棄筆習武，更不會有這部惹得江湖百年腥風血雨的經書。',
    },
    customItems: {
      'huangshang-claw': {
        name: '九陰玄鐵爪', ids: ['jiuyin claw', 'nine yin claw', '九陰玄鐵爪', '玄鐵爪', '九陰爪'], unit: '副', type: 'weapon',
        weapon: { skill: 'unarmed', damage: 62 }, value: 60000, weight: 2,
        desc: '黃裳閉關時以玄鐵鑄成的指虎，五指如鉤、內刻九陰行氣路線；戴上後指尖透出青黑寒氣，九陰白骨爪的勁力盡在其中。',
      },
      'huangshang-robe': {
        name: '九陰道藏袍', ids: ['jiuyin robe', 'daozang robe', '九陰道藏袍', '九陰袍'], unit: '件', type: 'armor',
        armor: { slot: 'body', ac: 34 }, value: 52000, weight: 2,
        desc: '黃裳校書時所穿的青布文士袍，經四十餘年九陰真氣浸潤，布面暗泛玄光，尋常兵刃難傷。',
      },
      'huangshang-charm': {
        name: '九陰玄玉', ids: ['jiuyin jade', 'nine yin jade', '九陰玄玉', '九陰護符'], unit: '枚', type: 'armor',
        armor: { slot: 'accessory', ac: 14 }, value: 38000, weight: 1,
        desc: '一枚以道藏古玉雕成的玄玉，玉中天然紋路恰似九陰經文；佩之心神澄定，陰寒真氣自生。',
      },
    },
  },
  'w-jianghu/tong-guan': {
    zone: 'w-jianghu', key: 'tong-guan', room: 'w-jianghu/cliff-top',
    name: '童貫', title: '北宋六賊・媼相', gender: 'male', level: 460,
    ids: ['tong guan', 'tongguan', '童貫', '童太師', '媼相', '童樞密'],
    flags: ['spar'],
    desc: '北宋權宦，人稱「媼相」，官至樞密使、太師，掌兵權二十餘年。身形高大、面白無鬚，眉宇間卻有沙場征戰的悍氣；一手辟邪劍法與葵花身法已至化境，繡花針藏於袖中，出手時只見寒星一閃便封人穴道。他借皇命網羅江湖秘籍，妄想練成葵花寶典所載的長生不滅；此刻盤踞黑木崖繡閣，靜待八方高手送上門來。',
    poem: ['紫禁深宮藏一劍，', '葵花影裡笑公卿。'],
    weapon: 'w-jianghu/tongguan-sword',
    wear: ['w-jianghu/tongguan-robe', 'w-jianghu/tongguan-charm'],
    drops: [
      { item: 'w-jianghu/kuihua-manual', chance: 1 },
      { item: 'common/comet-core', chance: 0.5 },
    ],
    skills: {
      force: 460, sword: 460, unarmed: 460, parry: 460, dodge: 460,
      'xixing-dafa': 460, 'bixie-jianfa': 460, 'kuihua-shenfa': 460, 'xiuhua-zhen': 460,
    },
    enable: {
      force: 'xixing-dafa', sword: 'bixie-jianfa', parry: 'bixie-jianfa',
      unarmed: 'xiuhua-zhen', dodge: 'kuihua-shenfa',
    },
    abilities: [
      { name: '辟邪劍法', kind: 'damage', mult: 2.6, chance: 0.2, msg: '$N身法如鬼魅般一閃，手中長劍化作數十道寒芒，「辟邪劍法」已封死$n周身要害！' },
      { name: '繡花針', kind: 'damage', mult: 2.2, chance: 0.15, msg: '$N袖口微抬，一點寒星無聲射出，繡花針直取$n要穴！' },
      { name: '葵花身法', kind: 'enrage', mult: 1.5, below: 0.3, once: true, chance: 1, msg: '$N低笑一聲，身形忽然化作一道緋紅殘影，施展「葵花身法」在繡閣中來去如電，出手再無保留！' },
    ],
    chat: { chance: 0.02, lines: ['*以指尖輕輕撫過袖中繡花針。', '皇權富貴，不過一針之距。', '辟邪、葵花，天下武學盡在咱家袖中。'] },
    ask: {
      '辟邪劍法|辟邪|辟邪劍譜|福威鏢局': '辟邪劍法出自莆田少林渡元禪師之手，後為福威鏢局林家的鎮局之寶。劍法雖快，卻要先自宮斷欲、清心絕念，才能練成那一往無回的劍勢。咱家這柄劍，便是以此法練成。',
      '葵花身法|葵花寶典|葵花|繡花針': '葵花寶典所載，以輕身快劍為上；身法練到深處，人如一縷緋煙，繡花針也能勝過刀劍。至於寶典全本……咱家還在找。',
      '童貫|童太師|媼相|北宋|皇陵|秦陵': '咱家掌北宋兵權二十餘年，征西夏、平方臘，何等風光。如今在這秦皇陵地宮與黑木崖繡閣之間來去，不過是為尋那長生秘法。你若有本事，便來領教辟邪劍法。',
    },
    customItems: {
      'tongguan-sword': {
        name: '辟邪繡針劍', ids: ['bixie sword', 'tongguan sword', '辟邪繡針劍', '繡針劍'], unit: '柄', type: 'weapon',
        weapon: { skill: 'sword', damage: 60 }, value: 58000, weight: 2,
        desc: '童貫命宮中匠人以隕鐵混金絲鑄成的細劍，劍身狹長如針，出鞘無聲；劍脊暗藏細槽，可同時彈射繡花針。',
      },
      'tongguan-robe': {
        name: '紫禁錦蟒袍', ids: ['tongguan robe', 'imperial robe', '紫禁錦蟒袍', '蟒袍'], unit: '件', type: 'armor',
        armor: { slot: 'body', ac: 32 }, value: 50000, weight: 2,
        desc: '北宋內廷所賜的大紅錦蟒袍，金線繡蟒、白玉束帶；看似華貴，內裡卻縫著一層細密金絲軟甲。',
      },
      'tongguan-charm': {
        name: '葵花金印', ids: ['kuihua seal', 'golden seal', '葵花金印', '童貫金印'], unit: '枚', type: 'armor',
        armor: { slot: 'accessory', ac: 13 }, value: 36000, weight: 1,
        desc: '童貫以皇命私鑄的金印，印鈕雕作葵花；掌心握之，辟邪與葵花兩門真氣便如潮相生。',
      },
    },
  },
  'w-pili/qitiandi-true': {
    zone: 'w-pili', key: 'qitiandi-true', room: 'w-pili/end-wilds',
    name: '棄天帝本體', title: '六天之界毀滅之神・本體', gender: 'male', level: 900,
    ids: ['qitiandi true', 'qitiandi-true', '棄天帝本體', '棄天帝真身', '六天之界', '毀滅之神本體'],
    flags: ['boss', 'aggressive', 'spar'],
    desc: '六天之界深處的真正本體，並非降臨神州的神性化身。祂白衣黑翼、金冠垂光，周身環繞著足以令星辰熄滅的毀滅神威；神州磐隱神宮的化身不過是祂投向人間的一縷神念，而此處天荒之境盡頭，才是六天毀滅之神親臨的真相。祂俯視人間，無喜無悲，只道萬物終歸虛無。',
    poem: ['六天之上神光冷，', '一念人間萬劫灰。'],
    copyFrom: 'w-pili/qitiandi',
    skills: { unarmed: 900, spells: 900, force: 900, dodge: 900, parry: 900, 'yidu-moyan': 900, 'zhuhuang-baodian': 900 },
    enable: { spells: 'yidu-moyan', parry: 'yidu-moyan', force: 'zhuhuang-baodian' },
    flagsCopy: true,
    drops: [
      { item: 'fallen-god-blade', chance: 1 },
      { item: 'qitian-robe', chance: 1 },
      { item: 'six-black-wings', chance: 1 },
      { item: 'common/comet-core', chance: 1 },
    ],
    chat: { chance: 0.02, lines: ['*六天之界的神光在祂身後緩緩流轉。', '人間，又污穢了。', '化身不過神念，本體方為真實。'] },
  },
});

function scaleMap(map, ratio, { literateCap = false } = {}) {
  if (!map || typeof map !== 'object') return;
  for (const [k, v] of Object.entries(map)) {
    if (typeof v !== 'number' || !Number.isFinite(v) || v <= 0) continue;
    let nv = Math.max(1, Math.round(v * ratio));
    if (literateCap && k === 'literate') nv = Math.min(100, nv);
    map[k] = nv;
  }
}

function ensureProto(zone, key, data) {
  if (!zone) throw new Error(`installLevelRebalance: 找不到區域 ${data.zone}`);
  if (!zone.npcs || typeof zone.npcs !== 'object') zone.npcs = {};
  if (!zone.npcs[key]) zone.npcs[key] = { ...data, zone: undefined, id: undefined, kind: undefined };
}

function ensureItem(zone, key, data) {
  if (!zone.items || typeof zone.items !== 'object') zone.items = {};
  if (!zone.items[key]) zone.items[key] = { ...data };
}

// 把新增的 T8／T9 傳奇、技能、自建裝備與生怪寫進既有 zone（idempotent）。
function installNewLegends(zones, skills) {
  for (const [id, d] of Object.entries(NEW_SKILLS)) if (!skills[id]) skills[id] = d;
  const all = { ...zones };
  for (const [fullId, d] of Object.entries(NEW_LEGENDS)) {
    const zone = all[d.zone];
    if (!zone) throw new Error(`installLevelRebalance: 找不到區域 ${d.zone}`);
    // 自建裝備（只加在 overlay；勿改 sect-items.js）。
    for (const [key, item] of Object.entries(d.customItems || {})) ensureItem(zone, key, item);
    // 建立 NPC proto。
    if (!zone.npcs[d.key]) {
      if (d.copyFrom) {
        const [zid, nkey] = d.copyFrom.split('/');
        const src = all[zid]?.npcs?.[nkey];
        if (!src) throw new Error(`installLevelRebalance: 找不到 copyFrom ${d.copyFrom}`);
        const copy = JSON.parse(JSON.stringify(src));
        // 清除任何 installation 標記；覆寫本體資料。
        delete copy._levelBase;
        for (const k of ['name', 'title', 'ids', 'desc', 'gender', 'level', 'weapon', 'wear', 'carry', 'skills', 'enable', 'abilities', 'flags', 'chat', 'poem', 'ask', 'drops']) {
          if (d[k] !== undefined) copy[k] = JSON.parse(JSON.stringify(d[k]));
        }
        zone.npcs[d.key] = copy;
      } else {
        const p = {
          name: d.name, title: d.title, ids: [...d.ids], desc: d.desc, gender: d.gender || 'male',
          level: d.level, flags: [...(d.flags || [])], weapon: d.weapon, wear: [...(d.wear || [])],
          skills: { ...d.skills }, enable: { ...(d.enable || {}) }, abilities: JSON.parse(JSON.stringify(d.abilities || [])),
          drops: JSON.parse(JSON.stringify(d.drops || [])), chat: JSON.parse(JSON.stringify(d.chat || {})),
          ask: { ...(d.ask || {}) }, poem: [...(d.poem || [])],
        };
        if (d.carry?.length) p.carry = [...d.carry];
        zone.npcs[d.key] = p;
      }
    }
    // 房間生怪（若房間已有同 NPC 就不重複加）。
    const [rz, rkey] = d.room.split('/');
    const room = all[rz]?.rooms?.[rkey];
    if (!room) throw new Error(`installLevelRebalance: 找不到房間 ${d.room}`);
    if (!Array.isArray(room.spawns)) room.spawns = [];
    if (!room.spawns.some((s) => s.npc === d.key || s.npc === fullId || s.id === fullId)) room.spawns.push({ npc: d.key, max: 1 });
    // 舊存檔／重複安裝：確保 flagship 技能物件存在（若 skills 尚未被合併）。
    for (const sid of Object.keys(d.skills || {})) if (!skills[sid] && zones.skills?.[sid]) skills[sid] = zones.skills[sid];
  }
}

// 依 protoId 精準改等；同時把 skills、master.teaches 依新舊等級比例同步（literate 上限 100）。
// 只調整 LEVEL_OVERRIDES 列出的角色與三隻新傳奇；其他 NPC 維持原樣（設計表未列名）。
export function installLevelRebalance(zones, skills = {}) {
  if (!zones || typeof zones !== 'object') throw new Error('installLevelRebalance: 需要 zones 物件');
  installNewLegends(zones, skills);
  for (const zone of Object.values(zones)) {
    if (!zone || typeof zone !== 'object' || !zone.npcs) continue;
    if (zone.id === 'sim' || zone === zones.sim) continue; // 模擬玩家由 sim 系統管理，不參與
    for (const [key, proto] of Object.entries(zone.npcs)) {
      if (!proto || typeof proto !== 'object') continue;
      const fullId = key.includes('/') ? key : (zone.id ? `${zone.id}/${key}` : key);
      // 以 zone.id 或原始 key 查表；index 傳入的 zones 是 zone 內容（有 id）。
      let target = LEVEL_OVERRIDES[fullId];
      if (target === undefined) {
        // 兼容以本地 key 查表（例如測試傳入 'w-xiake' 物件時 zone.id 可能不存在）。
        const candidates = Object.entries(LEVEL_OVERRIDES).filter(([id]) => id.endsWith(`/${key}`) || id === key);
        if (candidates.length === 1 && (zone.id === undefined || candidates[0][0].startsWith(`${zone.id}/`))) target = candidates[0][1];
      }
      // NEW_LEGENDS 已在上面建立，這裡也以 full id 查表。
      if (target === undefined) continue;
      target = Math.min(LEVEL_CAP, Math.max(1, Math.round(target)));
      const oldLevel = proto._levelBase || proto.level || 0;
      proto._levelBase = oldLevel || target;
      const ratio = oldLevel > 0 ? target / oldLevel : 1;
      // 重複呼叫 installer 時不重複縮放技能／教學上限（以 _levelApplied 記錄已套用的目標）。
      if (oldLevel > 0 && proto._levelApplied !== target) {
        scaleMap(proto.skills, ratio, { literateCap: true });
        if (proto.master?.teaches) scaleMap(proto.master.teaches, ratio, { literateCap: true });
      }
      proto._levelApplied = target;
      proto.level = target;
      // 原 w-pili/qitiandi 是降臨神州磐隱神宮的化身；本體由 qitiandi-true 另立。
      if (fullId === 'w-pili/qitiandi') proto.title = '毀滅之神・神州化身';
      // 清掉可能殘留的非法 nokill（高階人物可被擊殺）；保留其他 flags。
      if (Array.isArray(proto.flags)) proto.flags = proto.flags.filter((f) => f !== 'nokill');
    }
  }
  // 最終保險：全服不得有 >1110；模擬玩家不列入（sim 由 daemon 管理，本來也不會超過）。
  for (const zone of Object.values(zones)) {
    if (!zone || typeof zone !== 'object' || !zone.npcs || zone.id === 'sim') continue;
    for (const proto of Object.values(zone.npcs)) {
      if (proto && typeof proto === 'object' && typeof proto.level === 'number' && proto.level > LEVEL_CAP) proto.level = LEVEL_CAP;
    }
  }
  // 師門差事「凝金丹」的提示 NPC：厲族戰士（L130）在掉落帶重構後可能只抽到其他消耗品；
  // 明確補上凝金丹掉落，確保 hintNpc 一定掉得出任務物（v61 檢查、玩家也找得到）。
  const liWarrior = zones['w-pili']?.npcs?.['li-warrior'];
  if (liWarrior) {
    liWarrior.drops ||= [];
    if (!liWarrior.drops.some((d) => d && (d.item === 'common/jindan-pill' || String(d.item).endsWith('/jindan-pill')))) {
      liWarrior.drops.push({ item: 'common/jindan-pill', chance: 0.45 });
    }
  }
  // 所有 collect 師門差事的提示怪都保證掉任務物（掉落帶抽籤會隨內容增加而變動，不能靠運氣）。
  for (const e of SECT_ERRANDS) {
    if (!e || e.kind !== 'collect' || !e.hintNpc || !e.item) continue;
    const [zid, key] = e.hintNpc.split('/');
    const npc = zones[zid]?.npcs?.[key];
    if (!npc) continue;
    npc.drops ||= [];
    if (!npc.drops.some((d) => d && (d.item === e.item || String(d.item).endsWith(`/${e.item.split('/').pop()}`)))) {
      npc.drops.push({ item: e.item, chance: 0.45 });
    }
  }
  return zones;
}

// 依 name 查目標（給人看／測試用；真正套用一律以 protoId 精準對應，避免同名誤調）。
export const LEVEL_TARGETS_BY_NAME = Object.freeze({
  '天照帝': 920, '釋迦牟尼': 910, '棄天帝本體': 900, '拉克西絲': 890, '逍遙子': 475,
  '阿特洛玻絲': 445, '克羅索': 445, '黃裳': 468, '獨孤求敗': 464, '童貫': 460,
  '掃地僧': 425, '無忌天子': 420, '一頁書': 415, '素還真': 410,
  '棄天帝神州化身': 405, '棄天帝（神州化身）': 405, '棄天帝': 405,
  '佛劍分說': 400, '劍子仙跡': 400, '疏樓龍宿': 400, '蒼': 405, '風之痕': 405,
  '憶秋年': 404, '道尊': 403, '老佛': 402, '聖夫子': 401, '帝釋天': 400,
  '張三豐': 385, '王重陽': 380, '無崖子': 375, '天策真龍': 375, '談無慾': 372,
  '無名': 370, '傲笑紅塵': 370, '黑白郎君': 368, '亂世狂刀': 365, '天跡': 360,
  '君奉天': 358, '絕無神': 355, '東方不敗': 350, '風清揚': 348,
  '蕭峰': 345, '喬峰': 345, '段譽': 342, '張無忌': 342, '郭靖': 340, '楊過': 340, '虛竹': 340,
  '黃藥師': 342, '洪七公': 340, '天山童姥': 342, '一燈大師': 336, '歐陽鋒': 342,
  '周伯通': 342, '慕容博': 335, '蕭遠山': 335, '小龍女': 342, '鳩摩智': 325, '石破天': 315,
  '李秋水': 310, '龍島主': 310, '木島主': 310, '李尋歡': 305, '天機老人': 310,
  '葉孤城': 300, '西門吹雪': 305, '上官金虹': 295, '阿飛': 260, '荊無命': 265, '雄霸': 300, '劍聖': 298, '陸小鳳': 285, '花滿樓': 255, '孫小紅': 230,
  '郭嵩陽': 240, '林仙兒': 135, '龍嘯雲': 175, '司空摘星': 220, '宮九': 290, '木道人': 275, '老實和尚': 275, '霍休': 265,
  '楚留香': 295, '胡鐵花': 240, '水母宮主': 310, '水母陰姬': 310, '石觀音': 285, '原隨雲': 270, '燕南天': 335, '邀月': 315, '憐星': 295,
  '小魚兒': 235, '花無缺': 245, '孟星魂': 220,
  '艾夏・寇丹特': 290, '諾克斯・塞維林': 289, '玄微真人': 288, '凌素秋': 287,
  '黑暗邪神': 285, '黑暗之龍・藍達': 275, '令狐沖': 275, '左冷禪': 278, '岳不群': 280,
  '段延慶': 260, '丁春秋': 258, '黃蓉': 240, '謝遜': 230, '丘處機': 230, '何鐵手': 235,
  '莫大先生': 230, '定閒師太': 228, '天門道長': 225, '寧中則': 225, '聶風': 240,
  '步驚雲': 242, '斷浪': 232, '懷空': 230, '晴明': 240, '葛無涯': 230, '張天師': 220,
  '賽佛西絲': 220, '凱瑞納': 225, '羅塔': 220, '路易': 215, '慕容復': 215,
  '洪安通': 185, '韋一笑': 180, '李莫愁': 175, '歐陽克': 155, '於蘭兼毅': 180,
  '安惜迩': 160, '任盈盈': 180, '向問天': 175, '孔慈': 170, '幽若': 165, '第二夢': 162,
  '守峰古修殘魂': 175, '超帝國守護神「阿爾卡」': 150, '蘇星河': 230, '烏老大': 160, '玄慈': 215,
});

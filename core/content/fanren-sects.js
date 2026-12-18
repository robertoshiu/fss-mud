// 《凡人修仙傳・人界篇》19 個可拜師門派、19 位掌門、54 位模擬玩家（v94）。
// 本檔只放資料，不 import 其他 content，避免 realms ↔ sects 的循環 import。
// 由 realms.js 併入 FAMILIES、sects.js 併入 SECT_FAMILIES／SECT_MASTERS、sims.js 併入 SIM_SECTS。

const WORLD = '凡人修仙・人界篇';

export const FANREN_SECT_FAMILIES = {
  'fr-huangfeng': {
    name: '黃楓谷', world: WORLD, force: 'fr-huangfeng-force', home: 'w-fanren-human/huangfeng-hall',
    roots: ['不限', '偽靈根'], feature: '鎮派青元劍訣與辟邪神雷，正道劍修大宗，最重靈根與心性。',
    ranks: ['黃楓谷記名弟子', '黃楓谷外門弟子', '黃楓谷內門弟子', '黃楓谷築基修士', '黃楓谷金丹真人', '黃楓谷元嬰長老'],
  },
  'fr-yanyue': {
    name: '掩月宗', world: WORLD, force: 'fr-yanyue-force', home: 'w-fanren-human/yanyue-gate',
    roots: ['水', '木'], feature: '素女輪迴功為鎮派根本，水木雙靈根女修居多，門規清冷。',
    ranks: ['掩月宗記名弟子', '掩月宗外門弟子', '掩月宗內門弟子', '掩月宗築基修士', '掩月宗金丹真人', '掩月宗元嬰長老'],
  },
  'fr-lingshou': {
    name: '靈獸山', world: WORLD, force: 'fr-lingshou-force', home: 'w-fanren-human/tainan-market',
    roots: ['木', '土'], feature: '御靈驅獸訣御使靈獸，與太南小會坊市關係深厚。',
    ranks: ['靈獸山記名弟子', '靈獸山外門弟子', '靈獸山內門弟子', '靈獸山築基修士', '靈獸山金丹真人', '靈獸山元嬰長老'],
  },
  'fr-luoyun': {
    name: '落雲宗', world: WORLD, force: 'fr-luoyun-force', home: 'w-fanren-human/luoyun-gate',
    roots: ['不限'], feature: '百脈煉寶訣以自身經脈煉寶，落雲宗弟子多兼修器道。',
    ranks: ['落雲宗記名弟子', '落雲宗外門弟子', '落雲宗內門弟子', '落雲宗築基修士', '落雲宗金丹真人', '落雲宗元嬰長老'],
  },
  'fr-huayi': {
    name: '化意門', world: WORLD, force: 'fr-huayi-force', home: 'w-fanren-human/zhenmo-hall',
    roots: ['金', '土'], feature: '化意神功化萬法為己意，天南正魔盟的中堅門派。',
    ranks: ['化意門記名弟子', '化意門外門弟子', '化意門內門弟子', '化意門築基修士', '化意門金丹真人', '化意門元嬰長老'],
  },
  'fr-gujian': {
    name: '古劍門', world: WORLD, force: 'fr-gujian-force', home: 'w-fanren-human/kunwu-forge',
    roots: ['金', '風'], feature: '萬劍歸一與大庚劍陣，古劍門以劍意馭萬劍，亦擅鍊器。',
    ranks: ['古劍門記名弟子', '古劍門外門弟子', '古劍門內門弟子', '古劍門築基修士', '古劍門金丹真人', '古劍門元嬰長老'],
  },
  'fr-hehuan': {
    name: '合歡宗', world: WORLD, force: 'fr-hehuan-force', home: 'w-fanren-human/zhenmo-hall',
    roots: ['暗', '水'], feature: '紅粉骷髏訣陰柔詭異，合歡宗在正魔盟中亦正亦邪。',
    ranks: ['合歡宗記名弟子', '合歡宗外門弟子', '合歡宗內門弟子', '合歡宗築基修士', '合歡宗金丹真人', '合歡宗元嬰長老'],
  },
  'fr-guiling': {
    name: '鬼靈門', world: WORLD, force: 'fr-guiling-force', home: 'w-fanren-human/yinluo-altar',
    roots: ['暗', '火'], feature: '血靈大法煉血養魂，鬼靈門行事陰狠，與陰羅宗往來密切。',
    ranks: ['鬼靈門記名弟子', '鬼靈門外門弟子', '鬼靈門內門弟子', '鬼靈門築基修士', '鬼靈門金丹真人', '鬼靈門元嬰長老'],
  },
  'fr-moyan': {
    name: '魔焰門', world: WORLD, force: 'fr-moyan-force', home: 'w-fanren-human/zhenmo-hall',
    roots: ['火', '暗'], feature: '魔焰真火焚盡萬物，魔焰門修士脾氣火爆、出手狠辣。',
    ranks: ['魔焰門記名弟子', '魔焰門外門弟子', '魔焰門內門弟子', '魔焰門築基修士', '魔焰門金丹真人', '魔焰門元嬰長老'],
  },
  'fr-yuling': {
    name: '御靈宗', world: WORLD, force: 'fr-yuling-force', home: 'w-fanren-human/blood-woods',
    roots: ['木', '暗'], feature: '靈蟲培育術與御靈驅獸，御靈宗修士常以靈蟲、妖獸為戰侶。',
    ranks: ['御靈宗記名弟子', '御靈宗外門弟子', '御靈宗內門弟子', '御靈宗築基修士', '御靈宗金丹真人', '御靈宗元嬰長老'],
  },
  'fr-taiyi': {
    name: '太一門', world: WORLD, force: 'fr-taiyi-force', home: 'w-fanren-human/zhenmo-hall',
    roots: ['火', '金'], feature: '太一純陽訣至剛至陽，太一門為天南正道領袖之一。',
    ranks: ['太一門記名弟子', '太一門外門弟子', '太一門內門弟子', '太一門築基修士', '太一門金丹真人', '太一門元嬰長老'],
  },
  'fr-wanfa': {
    name: '天道盟（萬法門）', world: WORLD, force: 'fr-wanfa-force', home: 'w-fanren-human/zhenmo-hall',
    roots: ['真靈根'], feature: '五行萬法決統御五行法術，天道盟以真靈根修士為核心。',
    ranks: ['天道盟記名弟子', '天道盟外門弟子', '天道盟內門弟子', '天道盟築基修士', '天道盟金丹真人', '天道盟元嬰長老'],
  },
  'fr-tianxing': {
    name: '天星宮', world: WORLD, force: 'fr-tianxing-force', home: 'w-fanren-human/shengshan-foot',
    roots: ['五行均衡'], feature: '元磁神光借星辰元磁之力，天星宮盤踞聖山，五行均衡者最宜入門。',
    ranks: ['天星宮記名弟子', '天星宮外門弟子', '天星宮內門弟子', '天星宮築基修士', '天星宮金丹真人', '天星宮元嬰長老'],
  },
  'fr-nixing': {
    name: '逆星盟（六道魔門）', world: WORLD, force: 'fr-nixing-force', home: 'w-fanren-human/nixing-camp',
    roots: ['暗', '火'], feature: '六極真魔功逆亂星力，逆星盟暗樁遍布亂星海，行事莫測。',
    ranks: ['逆星盟記名弟子', '逆星盟外門弟子', '逆星盟內門弟子', '逆星盟築基修士', '逆星盟金丹真人', '逆星盟元嬰長老'],
  },
  'fr-miaoyin': {
    name: '妙音門', world: WORLD, force: 'fr-miaoyin-force', home: 'w-fanren-human/miaoyin-post',
    roots: ['水', '風'], feature: '音律神識以樂音迷魂懾魄，妙音門女修風姿綽約、聲名遠播。',
    ranks: ['妙音門記名弟子', '妙音門外門弟子', '妙音門內門弟子', '妙音門築基修士', '妙音門金丹真人', '妙音門元嬰長老'],
  },
  'fr-yinluo': {
    name: '陰羅宗', world: WORLD, force: 'fr-yinluo-force', home: 'w-fanren-human/yinluo-altar',
    roots: ['暗'], feature: '五子同心魔以五魔同修、同命同魂，陰羅宗是魔道中最難纏的一脈。',
    ranks: ['陰羅宗記名弟子', '陰羅宗外門弟子', '陰羅宗內門弟子', '陰羅宗築基修士', '陰羅宗金丹真人', '陰羅宗元嬰長老'],
  },
  'fr-xiaoji': {
    name: '小極宮', world: WORLD, force: 'fr-xiaoji-force', home: 'w-fanren-human/hanli-hall',
    roots: ['冰', '水'], feature: '寒髓玄冰訣凝極寒靈力，小極宮寒驪大殿終年冰雪不融。',
    ranks: ['小極宮記名弟子', '小極宮外門弟子', '小極宮內門弟子', '小極宮築基修士', '小極宮金丹真人', '小極宮元嬰長老'],
  },
  'fr-dayan': {
    name: '大衍宗（千竹教）', world: WORLD, force: 'fr-dayan-force', home: 'w-fanren-human/kunwu-forge',
    roots: ['不限'], feature: '大衍決推演天機、煉製傀儡，大衍宗與千竹教淵源極深。',
    ranks: ['大衍宗記名弟子', '大衍宗外門弟子', '大衍宗內門弟子', '大衍宗築基修士', '大衍宗金丹真人', '大衍宗元嬰長老'],
  },
  'fr-tianmo': {
    name: '大晉天魔宗', world: WORLD, force: 'fr-tianmo-force', home: 'w-fanren-human/dajin-market',
    roots: ['暗', '火'], feature: '梵聖真魔功為大晉魔道第一大法，天魔宗威壓大晉皇城。',
    ranks: ['天魔宗記名弟子', '天魔宗外門弟子', '天魔宗內門弟子', '天魔宗築基修士', '天魔宗金丹真人', '天魔宗元嬰長老'],
  },
};

// 19 位入門師父（rank 1）：{ family, npc, room, level, cat, extraTeaches }。
// installSects 會自動把 force／cat／parry／dodge／literate 與 extraTeaches 寫入 master.teaches。
export const FANREN_SECT_MASTERS = [
  { family: 'fr-huangfeng', npc: 'w-fanren-human/li-huayuan', room: 'w-fanren-human/huangfeng-hall', level: 520, cat: 'sword', extraTeaches: { 'qingyuan-jianjue': 520, 'bixie-shenlei': 520, 'dageng-jianzhen': 520 } },
  { family: 'fr-yanyue', npc: 'w-fanren-human/nangong-wan', room: 'w-fanren-human/yanyue-gate', level: 860, cat: 'sword', extraTeaches: { 'sunv-lunhui': 860 } },
  { family: 'fr-lingshou', npc: 'w-fanren-human/zhongwu-zhanglao', room: 'w-fanren-human/tainan-market', level: 510, cat: 'unarmed', extraTeaches: { 'yuling-qushou': 510 } },
  { family: 'fr-luoyun', npc: 'w-fanren-human/lv-luo', room: 'w-fanren-human/luoyun-gate', level: 730, cat: 'sword', extraTeaches: { 'baimai-lianbao': 730 } },
  { family: 'fr-huayi', npc: 'w-fanren-human/wei-wuya', room: 'w-fanren-human/zhenmo-hall', level: 920, cat: 'unarmed', extraTeaches: { 'huayi-shengong': 920 } },
  { family: 'fr-gujian', npc: 'w-fanren-human/jianyuan-zhanglao', room: 'w-fanren-human/kunwu-forge', level: 710, cat: 'sword', extraTeaches: { 'wanjian-guiyi': 710, 'dageng-jianzhen': 710 } },
  { family: 'fr-hehuan', npc: 'w-fanren-human/hehuan-laomo', room: 'w-fanren-human/zhenmo-hall', level: 920, cat: 'unarmed', extraTeaches: { 'hongfen-kulou': 920 } },
  { family: 'fr-guiling', npc: 'w-fanren-human/wang-tiangu', room: 'w-fanren-human/yinluo-altar', level: 740, cat: 'spells', extraTeaches: { 'xueling-dafa': 740 } },
  { family: 'fr-moyan', npc: 'w-fanren-human/moyan-zhanglao', room: 'w-fanren-human/zhenmo-hall', level: 730, cat: 'spells', extraTeaches: { 'moyan-zhenhuo': 730 } },
  { family: 'fr-yuling', npc: 'w-fanren-human/dongmen-tu', room: 'w-fanren-human/blood-woods', level: 750, cat: 'unarmed', extraTeaches: { 'lingchong-peiyu': 750 } },
  { family: 'fr-taiyi', npc: 'w-fanren-human/zhiyang-shangren', room: 'w-fanren-human/zhenmo-hall', level: 920, cat: 'unarmed', extraTeaches: { 'taiyi-chunyang': 920 } },
  { family: 'fr-wanfa', npc: 'w-fanren-human/wanfa-zhanglao', room: 'w-fanren-human/zhenmo-hall', level: 720, cat: 'spells', extraTeaches: { 'wuxing-wanfa': 720 } },
  { family: 'fr-tianxing', npc: 'w-fanren-human/tianxing-shuangsheng', room: 'w-fanren-human/shengshan-foot', level: 930, cat: 'sword', extraTeaches: { 'yuanci-shenguang': 930 } },
  { family: 'fr-nixing', npc: 'w-fanren-human/liudao-jisheng', room: 'w-fanren-human/nixing-camp', level: 940, cat: 'spells', extraTeaches: { 'liuji-zhenmo': 940 } },
  { family: 'fr-miaoyin', npc: 'w-fanren-human/ziling-xianzi', room: 'w-fanren-human/miaoyin-post', level: 840, cat: 'spells', extraTeaches: { 'yinlv-shenshi': 840 } },
  { family: 'fr-yinluo', npc: 'w-fanren-human/qian-laomo', room: 'w-fanren-human/yinluo-altar', level: 925, cat: 'spells', extraTeaches: { 'wuzi-tongxinmo': 925 } },
  { family: 'fr-xiaoji', npc: 'w-fanren-human/hanli-shangren', room: 'w-fanren-human/hanli-hall', level: 945, cat: 'sword', extraTeaches: { 'hansui-xuanbing': 945 } },
  { family: 'fr-dayan', npc: 'w-fanren-human/dayan-canhun', room: 'w-fanren-human/kunwu-forge', level: 880, cat: 'spells', extraTeaches: { 'dayan-jue': 880 } },
  { family: 'fr-tianmo', npc: 'w-fanren-human/hulaoguai', room: 'w-fanren-human/dajin-market', level: 1035, cat: 'spells', extraTeaches: { 'fansheng-zhenmo': 1035 } },
];

// installSectItems 對每位 rank1 入門師父要求 MASTER_GEAR；由 fanren-world.js 併入 sect-items 的 MASTER_GEAR（不另改 sect-items.js）。
export const FANREN_MASTER_GEAR = Object.fromEntries(FANREN_SECT_MASTERS.map((m) => [
  m.npc, { carry: [`fr-${m.npc.split('/')[1]}-token`] },
]));

// 凡人修仙各掌門駐地與主要安全房的休息處（併入 SECT_LODGES，讓 v18／v36 的「師父房間兩步內有休息處」成立）。
export const FANREN_SECT_LODGES = {
  'w-fanren-human/qixuan-back': { kind: 'sect', place: '七玄門後山的石亭' },
  'w-fanren-human/huangfeng-hall': { kind: 'sect', place: '黃楓谷執事堂的廂房' },
  'w-fanren-human/tainan-market': { kind: 'sect', place: '太南小會坊市的客棧' },
  'w-fanren-human/yanyue-gate': { kind: 'sect', place: '掩月宗山門的靜室' },
  'w-fanren-human/luoyun-gate': { kind: 'sect', place: '落雲宗山門的客舍' },
  'w-fanren-human/zhenmo-hall': { kind: 'sect', place: '天南正魔盟議事廳的偏院' },
  'w-fanren-human/kunwu-forge': { kind: 'sect', place: '崑吾山鑄靈堂的休息石室' },
  'w-fanren-human/yinluo-altar': { kind: 'sect', place: '陰羅宗分壇的暗室' },
  'w-fanren-human/blood-woods': { kind: 'sect', place: '血色禁地外圍的獵人棚' },
  'w-fanren-human/shengshan-foot': { kind: 'sect', place: '聖山腳的迎客亭' },
  'w-fanren-human/nixing-camp': { kind: 'sect', place: '逆星盟暗樁的石室' },
  'w-fanren-human/miaoyin-post': { kind: 'sect', place: '妙音門畫舫的客艙' },
  'w-fanren-human/hanli-hall': { kind: 'sect', place: '小極宮寒驪大殿的暖閣' },
  'w-fanren-human/dajin-market': { kind: 'sect', place: '大晉皇城坊市的客棧' },
  'w-fanren-human/kuixing-isle': { kind: 'sect', place: '魁星島坊市的客棧' },
  'w-fanren-human/tianxing-city': { kind: 'sect', place: '天星城的客棧' },
  'w-fanren-human/feisheng-rift': { kind: 'sect', place: '飛昇台旁的靜室' },
};

// 54 位新模擬玩家：16 派 ×3 人＋小極宮／大衍宗／大晉天魔宗 ×2 人 = 54。
const SIM_MEMBERS = {
  'fr-huangfeng': ['宋青崖', '顧長風', '葉知秋'],
  'fr-yanyue': ['蘇淺雪', '白露霜', '柳含煙'],
  'fr-lingshou': ['熊百川', '花翎兒', '石破山'],
  'fr-luoyun': ['程望舒', '段雲飛', '江晚照'],
  'fr-huayi': ['厲無咎', '墨千機', '唐九淵'],
  'fr-gujian': ['劍無塵', '葉孤鳴', '秦照雪'],
  'fr-hehuan': ['舞傾城', '花弄影', '柳如眉'],
  'fr-guiling': ['陰九幽', '鬼七煞', '冥無常'],
  'fr-moyan': ['炎赤霄', '火修羅', '赤練兒'],
  'fr-yuling': ['靈狐兒', '萬獸生', '莫敢當'],
  'fr-taiyi': ['陽無極', '玄真子', '火玲瓏'],
  'fr-wanfa': ['法無邊', '司空玄', '公孫明'],
  'fr-tianxing': ['星垂野', '月流霜', '南宮星'],
  'fr-nixing': ['逆天行', '六道子', '暗夜行者'],
  'fr-miaoyin': ['水清音', '琴無弦', '笛生煙'],
  'fr-yinluo': ['夜羅剎', '血無痕', '陰無常'],
  'fr-xiaoji': ['寒江雪', '冰琉璃'],
  'fr-dayan': ['衍天道', '千竹生'],
  'fr-tianmo': ['玄魔子', '厲血衣'],
};

// family → 主修攻擊類別、對應鎮派武學（sim.extra 與 manual 用）。
const SIM_ART = {
  'fr-huangfeng': ['sword', 'qingyuan-jianjue', 'common/steel-sword'],
  'fr-yanyue': ['sword', 'sunv-lunhui', 'common/steel-sword'],
  'fr-lingshou': ['unarmed', 'yuling-qushou', 'common/knuckles'],
  'fr-luoyun': ['sword', 'baimai-lianbao', 'common/steel-sword'],
  'fr-huayi': ['unarmed', 'huayi-shengong', 'common/knuckles'],
  'fr-gujian': ['sword', 'wanjian-guiyi', 'common/steel-sword'],
  'fr-hehuan': ['unarmed', 'hongfen-kulou', 'common/knuckles'],
  'fr-guiling': ['spells', 'xueling-dafa', 'common/wand'],
  'fr-moyan': ['spells', 'moyan-zhenhuo', 'common/wand'],
  'fr-yuling': ['unarmed', 'lingchong-peiyu', 'common/knuckles'],
  'fr-taiyi': ['unarmed', 'taiyi-chunyang', 'common/knuckles'],
  'fr-wanfa': ['spells', 'wuxing-wanfa', 'common/wand'],
  'fr-tianxing': ['sword', 'yuanci-shenguang', 'common/steel-sword'],
  'fr-nixing': ['spells', 'liuji-zhenmo', 'common/wand'],
  'fr-miaoyin': ['spells', 'yinlv-shenshi', 'common/wand'],
  'fr-yinluo': ['spells', 'wuzi-tongxinmo', 'common/wand'],
  'fr-xiaoji': ['sword', 'hansui-xuanbing', 'common/steel-sword'],
  'fr-dayan': ['spells', 'dayan-jue', 'common/wand'],
  'fr-tianmo': ['spells', 'fansheng-zhenmo', 'common/wand'],
};

const GENDERS = {};

export const FANREN_SIM_SECTS = Object.entries(SIM_MEMBERS).map(([family, names]) => {
  const f = FANREN_SECT_FAMILIES[family];
  const [cat, art, weapon] = SIM_ART[family];
  const [bookSkill, bookId] = family === 'fr-huangfeng'
    ? [art, `${art}-manual`]
    : [art, `${art}-manual`];
  return {
    id: family,
    zone: 'w-fanren-human',
    zones: ['w-fanren-human'],
    levels: [180, 1080],
    name: f.name,
    force: f.force,
    cat,
    weapon,
    wear: ['common/robe'],
    manual: `w-fanren-human/${bookId}`,
    bonusDrops: [{ item: `w-fanren-human/${family}-token`, chance: 0.15 }],
    extra: { [cat]: art, parry: art },
    members: names.map((name, i) => ({
      key: `m${i + 1}`, name, eng: `${family.replace(/^fr-/, '')}${i + 1}`.replace(/-/g, ''),
      gender: (/\u5973|兒|娘|雪|霜|煙|影|眉|城|雨|星|花|月|音|弦|璃|雪|衣|羅|剎|狐|玲瓏|淺|含|晚|照|清|無塵|孤鳴|照雪|青崖|長風|知秋|百川|破山|望舒|雲飛|九淵|無咎|千機|七煞|無常|赤霄|修羅|練兒|獸生|敢當|無極|真子|無邊|司空|公孫|垂野|流霜|天行|道子|夜梟|無痕|江雪|天道|竹生|魔子|血衣/.test(name)) ? 'female' : 'male',
    })),
  };
});

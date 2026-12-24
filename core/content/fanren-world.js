// 《凡人修仙傳・人界篇》世界（v94）：30 房、47 位核心／掌門／妖獸、2 位場景執事。
// 房間設計成由七玄門後山出發的三板塊樹狀路網（天南 10、亂星海 11、天南大局與大晉 9），
// 全部互逆、可達、無單向卡路；entry = qixuan-back（portal/safe，aura mortal_thin）。
import { installFanrenArts, FANREN_ARTS, FANREN_BOOKS } from './fanren-arts.js';
import { applyFanrenStories } from './fanren-stories.js';
import { FANREN_CORE_ITEMS } from './fanren-items.js';
import { installFanrenLairs } from './fanren-lairs.js';
import { MASTER_GEAR } from './sect-items.js';
import { FANREN_MASTER_GEAR, FANREN_SECT_FAMILIES, FANREN_SECT_MASTERS } from './fanren-sects.js';
import { FAMILY_DESC, SECT_LORE } from './sect-lore.js';
import { SECT_ARTS, MASTER_ARTS } from './sect-arts.js';
import { EXTRA_FAMILY_DESC } from './extra-sects.js';

// 19 位凡人掌門的師父裝備覆蓋：補上 sect-items.js 的 MASTER_GEAR 檢查（只相加、不改既有）。
Object.assign(MASTER_GEAR, FANREN_MASTER_GEAR);

// 每位掌門第二門鎮派特殊武學：讓 master.teaches 至少有 2 門非心法特殊功夫（v40），
// 同時把 19 派特色問答／簡介／詩號補上（v39），不改 sect-lore.js／sect-arts.js 原檔。
const SECOND_ART = {
  'fr-huangfeng': 'bixie-shenlei', 'fr-yanyue': 'bixie-shenlei', 'fr-lingshou': 'bixie-shenlei',
  'fr-luoyun': 'bixie-shenlei', 'fr-huayi': 'dageng-jianzhen', 'fr-gujian': 'dageng-jianzhen',
  'fr-hehuan': 'bixie-shenlei', 'fr-guiling': 'bixie-shenlei', 'fr-moyan': 'bixie-shenlei',
  'fr-yuling': 'bixie-shenlei', 'fr-taiyi': 'bixie-shenlei', 'fr-wanfa': 'dageng-jianzhen',
  'fr-tianxing': 'dageng-jianzhen', 'fr-nixing': 'bixie-shenlei', 'fr-miaoyin': 'bixie-shenlei',
  'fr-yinluo': 'bixie-shenlei', 'fr-xiaoji': 'dageng-jianzhen', 'fr-dayan': 'bixie-shenlei',
  'fr-tianmo': 'bixie-shenlei',
};
for (const [family, f] of Object.entries(FANREN_SECT_FAMILIES)) {
  if (!FAMILY_DESC[family]) FAMILY_DESC[family] = `${f.name}：${f.feature}`;
  if (!EXTRA_FAMILY_DESC[family]) EXTRA_FAMILY_DESC[family] = `${f.name}：${f.feature}`;
  if (!SECT_LORE[family]) SECT_LORE[family] = {
    ask: {
      '鎮派特色|門派特色': `本派鎮派武學為「${FANREN_ARTS[Object.keys(FANREN_SECT_MASTERS.find((m) => m.family === family).extraTeaches)[0]]?.name || f.name}」，${f.feature}`,
      '入門須知|門規': `${f.name}收徒看重靈根：${f.roots.join('、')}；入門後先修本派內功，再依師父指點學習鎮派武學。`,
    },
    chat: [`*${f.name}弟子低聲議論：「近來亂星海與虛天殿異動頻頻，掌門正為此事費心。」`],
  };
}
for (const [id, def] of Object.entries(FANREN_ARTS)) {
  if (!SECT_ARTS[id] && !def.cats?.includes('force')) SECT_ARTS[id] = def;
}
for (const spec of FANREN_SECT_MASTERS) {
  const forceId = `${spec.family}-force`;
  const primary = Object.keys(spec.extraTeaches)[0];
  const second = SECOND_ART[spec.family];
  MASTER_ARTS[spec.npc] = [forceId, primary, ...(second && second !== primary ? [second] : [])];
}

const POEMS = {
  'li-huayuan': ['青元一劍開黃楓，笑看風雲過嶺東。', '劍在人在，黃楓不倒。'],
  'nangong-wan': ['素月輪迴照寒潭，白衣一劍問情關。', '月有陰晴，劍有圓缺。'],
  'zhongwu-zhanglao': ['靈獸山中百獸鳴，驅獸一訣定風雲。', '畜生尚知恩義，人何以堪？'],
  'lv-luo': ['落雲峰下雲如瀑，百脈煉寶見真章。', '一諾千金，劍心如鐵。'],
  'wei-wuya': ['化意無形掌乾坤，正魔盟裡看浮沉。', '意到掌到，萬法歸一。'],
  'jianyuan-zhanglao': ['古劍長河一線天，萬劍歸一破萬山。', '劍在，古劍門就在。'],
  'hehuan-laomo': ['紅粉骷髏一夢間，合歡帳裡銷人魂。', '英雄難過美人關。'],
  'wang-tiangu': ['血靈過處鬼神驚，鬼靈門下夜無聲。', '陰煞入魂，萬骨成枯。'],
  'moyan-zhanglao': ['魔焰焚天赤地焦，真火一怒照九霄。', '燒得掉的，都不是真東西。'],
  'dongmen-tu': ['千蟲萬獸聽號令，御靈一脈傲天南。', '靈蟲所至，寸草不生。'],
  'zhiyang-shangren': ['太一純陽照大千，浩然正氣鎮邪魔。', '邪不勝正，陽長陰消。'],
  'wanfa-zhanglao': ['五行萬法決陰陽，真靈根下悟天機。', '萬法歸宗，天道酬勤。'],
  'tianxing-shuangsheng': ['元磁神光映星辰，天星雙聖鎮聖山。', '星垂平野，光耀九州。'],
  'liudao-jisheng': ['六極真魔亂星海，六道魔光覆蒼穹。', '逆天而行，方為極聖。'],
  'ziling-xianzi': ['紫衣抱琶一曲斜，音律神識攝魂花。', '曲終人不見，江上數峰青。'],
  'qian-laomo': ['五子同心魔共魂，陰羅一脈鬼門尊。', '五魔同心，其利斷金。'],
  'hanli-shangren': ['寒髓玄冰封萬里，小極宮中雪不融。', '冰封千里，心冷如霜。'],
  'dayan-canhun': ['大衍天機算不盡，千竹傀儡演乾坤。', '一魂不滅，天機猶存。'],
  'hulaoguai': ['梵聖真魔壓大晉，天魔一怒萬城寒。', '順我者昌，逆我者亡。'],
};

const WORLD = { key: 'fanren', name: '凡人修仙・人界篇', levels: '180–1110', homage: '凡人修仙傳・人界篇', entry: 'w-fanren-human/qixuan-back' };

// 座標僅用來產生地圖方位；路網以 EDGES 為準（樹狀，無環、無重複邊）。
const ROOM_SPECS = [
  // 天南起點（10）
  ['qixuan-back', '七玄門後山', 0, 0, '天南越國鏡州七玄門後山，青石小徑蜿蜒入林，山腰雲霧繚繞。一座古樸的星門立在崖邊，門上流轉著淡淡的星輝；山腳溪水潺潺，幾間茅屋藏在竹影之後。此地靈氣稀薄，凡人與練氣修士混居，卻也正是韓立修仙之路的起點。'],
  ['shenshou-valley', '神手谷', 1, 0, '神手谷藏在七玄門後山深處，谷中藥香濃郁，石壁上鑿出一間間密室。墨居仁在此煉藥、授徒，谷底一池寒潭泛著幽光，石桌石凳上還擺著未收的藥碾與丹爐。谷口薄霧常年不散，尋常弟子不得擅入。'],
  ['tainan-market', '太南小會坊市', 2, 0, '太南小會是越國散修最熱鬧的交易坊市，沿著山谷鋪開數百個攤位：靈草靈礦、丹藥法器、妖丹材料應有盡有，吆喝聲此起彼落。坊市中央設著一座測靈根壇，青玉碑面映著五色靈光，不少少年排隊等候測試。此地有修士巡邏，嚴禁動手。'],
  ['huangfeng-hall', '黃楓谷執事堂', 2, 1, '黃楓谷山門內的執事堂，青瓦飛簷隱在漫山黃楓之間。堂中案牘堆積，掌門李化元常坐於上首，調度谷中大小事務；牆上掛著青元劍訣的入門總綱，窗外劍坪上不時傳來弟子練劍的破空聲。'],
  ['baicao-garden', '百藥園', 3, 1, '黃楓谷的百藥園依山而建，靈田分成九畦，種著各色靈草：紫芝、赤參、靈蘭、玉髓草，株株都是藥童多年心血。園中靈霧氤氳，藥香沁人心脾，田埂上放著催熟用的聚靈陣盤與玉瓶。'],
  ['yuelu-hall', '岳麓殿', 4, 1, '岳麓殿坐落於黃楓谷東側山腰，殿宇恢弘，是谷中議事、傳功與接待外客之所。殿內供奉黃楓谷歷代祖師畫像，兩側書架上堆滿玉簡；常有他派修士來此作客，與黃楓谷長老論道。'],
  ['yanyue-gate', '掩月宗山門', 5, 1, '掩月宗山門建在月牙形的山坳中，兩座白玉石坊相對而立，坊上刻著「掩月」二字。山門之後是一片竹林，月色下竹影如梳，清冷的水氣撲面而來；南宮婉常在此靜修，門下女修御劍來去，衣袂飄飄。'],
  ['blood-woods', '血色禁地外圍林地', 6, 1, '血色禁地外圍是一片昏暗的密林，樹皮烏黑、葉片暗紅，連日光都透不進來。林中妖獸出沒，地面散落著被啃食的獸骨與毒蛟蛻下的鱗片；御靈宗弟子在此試煉，四周彌漫著危險而誘人的妖氣。'],
  ['blood-palace', '血色禁地中心石殿', 7, 1, '禁地中心藏著一座不知何年留下的石殿，牆面刻滿古怪符文，殿中血腥氣與靈氣交織。石殿深處有一座血池，池畔伏著妖獸的身影；殿頂懸著凝血的石鐘乳，滴落時發出清脆聲響。'],
  ['luoyun-gate', '落雲宗山門', 8, 1, '落雲宗的山門立在落雲峰下，雲霧從峰腰傾瀉而下，如瀑布般托起九級石階。門柱以整塊青玉雕成，上刻「落雲」二字；山門後是演武場與煉器爐，叮噹打鐵聲與劍鳴交織，弟子來往不絕。'],

  // 亂星海（11）
  ['kuixing-isle', '魁星島坊市', 1, -1, '魁星島是亂星海西邊最大的坊市島，沿著港口停滿大小靈舟，島上酒肆、藥鋪、法器鋪鱗次櫛比。街道用海島黑石鋪成，鹹濕海風裡混著烤魚與靈藥的香氣；島中央的拍賣台前永遠圍著一群散修。'],
  ['miaoyin-post', '妙音門駐地', 2, -1, '妙音門的駐地是一艘擱淺在崖邊的巨大畫舫，船身漆成朱紅，舷窗垂著珠簾。微風拂過，畫舫上懸著的各式樂器發出清越和鳴；居住在此的妙音門女修以音律入道，常有人慕名而來聽一曲。'],
  ['tianxing-city', '天星城', 3, -1, '天星城是亂星海第一雄城，城池依巨型島嶼而建，城牆高達數十丈，城內樓閣林立、靈光沖天。中央廣場有一座星輝台，日夜映著周天星辰；四方商旅、海外散修與各派修士都在此交換消息，也是前往外星海的必經之地。'],
  ['tianxing-teleport', '天星城・外星海傳送廳', 3, 0, '天星城地下深處的傳送廳，以整塊元磁玄鐵鋪成地面，八座古老傳送陣按八卦方位排列，陣中靈石閃著幽藍光芒。執事手持玉牌核對每一位前往外星海的修士，廳中瀰漫著空間擠壓的嗡鳴。'],
  ['shengshan-foot', '聖山腳', 4, 0, '聖山腳下是通往天星宮的必經山路，石階兩旁古松參天，山風中帶著淡淡星輝。抬頭望去，聖山直插雲霄，峰頂終年被銀色雲霧環繞；天星宮弟子在石階入口設有崗哨，尋常散修只能到此止步。'],
  ['yuancishan-hall', '元磁山秘殿', 5, 0, '元磁山深處的秘殿，整座大殿由天然元磁巨石雕成，殿內磁光流轉、令人法寶微微一沉。殿心懸著一面巨大的元磁神光鏡，鏡面映出周天星斗；天星雙聖之一的另一位常在此閉關。'],
  ['nixing-camp', '逆星盟暗樁', 6, 0, '逆星盟設在亂星海深處的暗樁，外表是一座不起眼的黑石礦場，內裡卻別有洞天。石壁上刻著六道魔紋，暗處藏著陣法與伏兵；六道極聖坐鎮於此，盟中修士來去匆匆，個個面帶煞氣。'],
  ['outer-sea', '外星海深淵', 7, 0, '外星海深淵是亂星海最危險的海域，海水烏黑如墨，海面下暗流洶湧，隱約可見巨大妖獸的黑影巡遊。海風帶著腥甜的妖氣，遠處海天交界處雷雲翻滾；據說這裡的妖丹品質極高，引得無數修士鋌而走險。'],
  ['fengxi-cave', '風希洞府', 8, 0, '風希洞府藏在海邊懸崖的夾縫中，洞口被一層旋轉的風障遮掩，呼嘯風聲隔絕了外界。洞內別有洞天，石室中擺著風雷翅的煉製圖譜與各種妖獸羽毛；風希在此潛修多年，性情乖戾。'],
  ['xutian-mist', '虛天殿鬼霧通道', 9, 0, '通往虛天殿的必經通道，被終年不散的灰白鬼霧籠罩。霧中不時傳來若有若無的哭嚎，石階上結著一層薄霜；兩側石壁刻著上古符文，越往深處靈壓越重，讓人神魂發顫。'],
  ['xutian-treasure', '虛天殿內殿・寶光閣', 10, 0, '虛天殿內殿的寶光閣，四周珠光寶氣、靈壓驚人。殿中一座巨大的虛天鼎矗立於白玉台基上，鼎身刻滿上古符文，鼎口隱隱透出乾藍冰焰；兩側石架上放著各色玉簡、妖丹與古寶，引得各方強者暗中覬覦。'],

  // 天南大局與大晉（9）
  ['zhenmo-hall', '天南正魔盟議事廳', 3, -2, '天南正魔盟的議事廳建在九國盟約之地，大殿宏偉莊嚴，正中懸著「正魔同盟」四個大字。殿內兩側分坐正、魔兩道各大門派長老，案上擺著盟約玉簡與各派令旗；每逢亂星海異動，盟中便在此商議對策。'],
  ['zhuimo-woods', '墜魔谷靈燭果林', 4, -2, '墜魔谷外圍是一片廣袤的靈燭果林，枝頭掛滿拳頭大的朱紅果實，夜間如千萬支蠟燭自身發光。林中妖獸盤踞，地面泥濘，腐葉下藏著劇毒蟲蟻；越往深處，空氣越潮熱，靈燭果也越發鮮豔誘人。'],
  ['zhuimo-array', '墜魔谷上古傳送陣', 5, -2, '墜魔谷深處的凹地中央，一座巨大的上古傳送陣靜靜躺在石台上，陣紋早已殘缺，卻仍不時閃過微弱靈光。四周石柱上刻著上古文字，陣眼處堆著散落的靈石碎塊；天煞魔屍常在陣中陰氣最重的地方徘徊。'],
  ['dajin-market', '大晉皇城坊市', 6, -2, '大晉皇城外的坊市繁華得令人眼花繚亂：九層高的靈寶樓、人潮洶湧的丹藥街、掛滿旗幡的拍賣行。這裡能買到整個天南都難見的珍稀靈藥與古寶，也是各方勢力交換情報的暗流匯聚之地；守衛森嚴，鬧市嚴禁鬥法。'],
  ['yinluo-altar', '陰羅宗分壇', 7, -2, '陰羅宗分壇藏在大晉皇城外的荒宅下，入口是一口枯井，井壁刻著陰森魔紋。壇中燈火幽綠，供著五子同心魔的牌位；空氣又冷又濕，隱約傳來嬰兒啼哭般的魔音，讓人不寒而慄。'],
  ['kunwu-forge', '崑吾山鑄靈堂', 8, -2, '崑吾山的鑄靈堂依山而築，數十座地火熔爐日夜不熄，爐火映得石壁通紅。堂中擺滿靈礦、器胚與未完成的古寶，鐵鎚敲擊聲震耳欲聾；古劍門與大衍宗的修士常在此切磋鍊器之術。'],
  ['kunwu-tower', '崑吾山封魔塔頂', 8, -1, '崑吾山封魔塔頂，狂風猛烈，塔簷上的鎖魔鐵鍊嘩啦作響。塔頂有一座封魔台，台面刻著鎮魔符文，四周散落著妖獸骨骸；金背妖螂與紫紋蠍在此盤踞，塔下便是萬丈深淵。'],
  ['hanli-hall', '小極宮寒驪大殿', 9, -1, '小極宮的寒驪大殿通體由寒玉砌成，殿內呵氣成冰，四壁掛著晶瑩冰稜。殿中一張白玉寒床，寒驪上人閉目靜坐其上；兩側冰柱封著各色妖獸的殘魂，寒光流轉間，連法力都像要凍結。'],
  ['feisheng-rift', '小極宮空間裂隙飛昇通道', 10, -1, '小極宮最深處的空間裂隙，一道丈許寬的銀白裂縫懸在虛空中，裂縫內星光點點，彷彿連著另一個世界。裂隙下方是一座古老的飛昇台，台上鑲著飛昇玉簡；傳聞穿過裂隙便可離開人界，但空間亂流足以撕碎任何疏忽大意的修士。'],
];

const ROOM_BY_ID = Object.fromEntries(ROOM_SPECS.map(([id, name, x, y, desc]) => [id, { id, name, x, y, desc }]));
const ROOM_SPAWNS = {
  'qixuan-back': ['han-li'],
  'shenshou-valley': ['mo-juren', 'qu-hun'],
  'tainan-market': ['zhongwu-zhanglao'],
  'huangfeng-hall': ['li-huayuan', 'linghu-laozu'],
  'baicao-garden': ['baicao-tongzi'],
  'yuelu-hall': ['wen-tianren'],
  'yanyue-gate': ['nangong-wan'],
  'blood-woods': ['dongmen-tu', 'dujiao'],
  'blood-palace': ['shuangtou-yinlang'],
  'luoyun-gate': ['lv-luo', 'cheng-tiankun'],
  'kuixing-isle': ['ling-yuling'],
  'miaoyin-post': ['ziling-xianzi'],
  'tianxing-city': ['ling-yuling'],
  'tianxing-teleport': ['tianxing-zhishi'],
  'shengshan-foot': ['tianxing-shuangsheng', 'ling-yuling'],
  'yuancishan-hall': ['tianxing-shuangsheng'],
  'nixing-camp': ['liudao-jisheng'],
  'outer-sea': ['guiyao', 'yinchi-yecha', 'qingjiao-wang', 'che-laoyao'],
  'fengxi-cave': ['feng-xi'],
  'xutian-mist': ['jiyin-zushi', 'wan-tianming', 'man-huzi', 'xuan-gu'],
  'xutian-treasure': ['wuse-kongque', 'bing-feng'],
  'zhenmo-hall': ['wei-wuya', 'hehuan-laomo', 'moyan-zhanglao', 'zhiyang-shangren', 'wanfa-zhanglao'],
  'zhuimo-woods': ['huochan-shou', 'biyan-jiaojiao'],
  'zhuimo-array': ['tiansha-moshi'],
  'dajin-market': ['hulaoguai', 'feng-laoguai', 'che-laoyao'],
  'yinluo-altar': ['wang-tiangu', 'qian-laomo', 'wang-chan'],
  'kunwu-forge': ['jianyuan-zhanglao', 'dayan-canhun'],
  'kunwu-tower': ['jinbei-yaolang', 'ziwen-xie'],
  'hanli-hall': ['hanli-shangren', 'xiang-zhili'],
  'feisheng-rift': ['han-li', 'feng-laoguai', 'xiang-zhili', 'bing-feng'],
};
const ROOM_ITEM_SPAWNS = {
  'qixuan-back': ['bottle-liquid'],
  'shenshou-valley': ['lingcao-100'],
  'baicao-garden': ['lingcao', 'lingcao', 'matured-herb'],
  'kuixing-isle': ['lingcao-100'],
  'xutian-treasure': ['xu-tian-ding', 'ganlan-bingyan', 'lingcao-1000', 'yuanci-shenguang-jade'],
  'feisheng-rift': ['feisheng-jade'],
};
// 樹狀路網（座標方向自動決定 north/south/east/west）；每條邊雙向。
const EDGES = [
  ['qixuan-back', 'shenshou-valley'], ['shenshou-valley', 'tainan-market'], ['tainan-market', 'huangfeng-hall'],
  ['huangfeng-hall', 'baicao-garden'], ['baicao-garden', 'yuelu-hall'], ['yuelu-hall', 'yanyue-gate'],
  ['yanyue-gate', 'blood-woods'], ['blood-woods', 'blood-palace'], ['blood-palace', 'luoyun-gate'],
  ['shenshou-valley', 'kuixing-isle'], ['kuixing-isle', 'miaoyin-post'], ['miaoyin-post', 'tianxing-city'],
  ['tianxing-city', 'tianxing-teleport'], ['tianxing-teleport', 'shengshan-foot'], ['shengshan-foot', 'yuancishan-hall'],
  ['yuancishan-hall', 'nixing-camp'], ['nixing-camp', 'outer-sea'], ['outer-sea', 'fengxi-cave'],
  ['fengxi-cave', 'xutian-mist'], ['xutian-mist', 'xutian-treasure'],
  ['tianxing-city', 'zhenmo-hall'], ['zhenmo-hall', 'zhuimo-woods'], ['zhuimo-woods', 'zhuimo-array'],
  ['zhuimo-array', 'dajin-market'], ['dajin-market', 'yinluo-altar'], ['yinluo-altar', 'kunwu-forge'],
  ['kunwu-forge', 'kunwu-tower'], ['kunwu-tower', 'hanli-hall'], ['hanli-hall', 'feisheng-rift'],
];
const DIR_CN = { north: '北面', south: '南面', east: '東面', west: '西面' };
const OPP = { north: 'south', south: 'north', east: 'west', west: 'east' };
const dirOf = (a, b) => {
  const A = ROOM_BY_ID[a], B = ROOM_BY_ID[b];
  if (!A || !B) throw new Error(`fanren-world: 未知房間 ${a} / ${b}`);
  if (B.x === A.x + 1 && B.y === A.y) return 'east';
  if (B.x === A.x - 1 && B.y === A.y) return 'west';
  if (B.y === A.y + 1 && B.x === A.x) return 'north';
  if (B.y === A.y - 1 && B.x === A.x) return 'south';
  throw new Error(`fanren-world: 非相鄰房間 ${a} → ${b}`);
};
const EXITS = Object.fromEntries(ROOM_SPECS.map(([id]) => [id, {}]));
for (const [a, b] of EDGES) {
  const d = dirOf(a, b);
  EXITS[a][d] = `w-fanren-human/${b}`;
  EXITS[b][OPP[d]] = `w-fanren-human/${a}`;
}

// 每間房的兩項以上可查細節（key 可含 | 別名）。
const ROOM_DETAILS = {
  'qixuan-back': [['星門|portal', '崖邊星門上的紋路在夜裡泛著微光，輸入 portal home 可返回萬界星門。'], ['茅屋|溪水', '山腳茅屋門上掛著「七玄門」的木牌，溪邊石頭上還留著少年們練功時踩出的腳印。']],
  'shenshou-valley': [['藥爐|丹爐', '石室中央的丹爐餘溫未散，爐底壓著幾張墨跡未乾的丹方。'], ['寒潭|石桌', '谷底寒潭水色如墨，石桌上擺著藥碾與半卷《長春功》殘篇。']],
  'tainan-market': [['測靈根壇|靈根壇', '青玉壇面刻著金木水火土五行紋路，手掌按上去便會亮起相應靈光。'], ['攤位|靈草', '坊市攤位上擺著各色靈草、妖丹與低階法器，攤主們熱情地招呼過往散修。']],
  'huangfeng-hall': [['青元劍訣|劍訣', '牆上掛著青元劍訣入門總綱，字跡蒼勁，末尾註明「非靈根契合者慎修」。'], ['案牘|令旗', '案上堆著各峰事務玉簡與黃楓谷令旗，紙角被山風吹得微微翻動。']],
  'baicao-garden': [['靈田|靈草', '九畦靈田依五行方位排布，紫芝、赤參、靈蘭各自舒展葉片，靈霧在田間緩慢流動。'], ['聚靈陣|玉瓶', '田埂上嵌著催熟靈草的聚靈陣盤，石桌上放著幾隻玉瓶，瓶底還殘留碧綠液痕。']],
  'yuelu-hall': [['祖師畫像|畫像', '殿內供奉歷代祖師畫像，香爐青煙裊裊；畫像下方刻著「黃楓一脈，劍心不滅」。'], ['玉簡|書架', '兩側書架堆滿玉簡，從入門吐納到金丹心得應有盡有，是黃楓谷弟子最常來的地方。']],
  'yanyue-gate': [['白玉石坊|石坊', '兩座白玉石坊相對而立，坊上「掩月」二字在月光下泛著冷輝。'], ['竹林|月華', '山門後竹林深處有一方月牙形水潭，水面終年映著月影，是掩月宗弟子靜修之所。']],
  'blood-woods': [['血葉|密林', '樹葉暗紅如凝血，林間瀰漫著淡淡血腥氣，地上散落著被妖獸啃食的獸骨。'], ['毒蛟鱗|鱗片', '一棵老樹根旁散落著幾片烏黑鱗甲，入手冰涼，正是毒蛟蛻下的舊鱗。']],
  'blood-palace': [['血池|血殿', '石殿深處的血池泛著暗紅微光，池面不時冒起細小氣泡，腥甜氣息令人心悸。'], ['符文|石壁', '石壁上的上古符文排列古怪，似乎是某種封印陣法，越靠近血池靈壓越強。']],
  'luoyun-gate': [['九級石階|石階', '九級青玉階被雲霧托著，階上隱約可見落雲宗弟子御劍而過的殘影。'], ['煉器爐|演武場', '山門後演武場上劍光縱橫，另一側煉器爐火光沖天，叮噹打鐵聲不絕於耳。']],
  'kuixing-isle': [['港口|靈舟', '港口停滿大小靈舟，船頭掛著各色避水旗；鹹濕海風裡混著烤魚與靈藥香。'], ['拍賣台|坊市', '島中央的拍賣台前圍著一群散修，台上正展示一枚拳頭大的妖丹，叫價聲此起彼落。']],
  'miaoyin-post': [['畫舫|朱紅', '擱淺在崖邊的朱紅畫舫是妙音門駐地，舷窗垂著珠簾，微風一過便叮咚作響。'], ['樂器|音律', '船舷上懸著琵琶、玉笛與編鐘，無風自鳴；尋常修士聽上一曲便覺神識舒暢。']],
  'tianxing-city': [['星輝台|中央廣場', '中央廣場的星輝台日夜映著周天星辰，台邊總有修士仰頭觀星、交換海外消息。'], ['城牆|樓閣', '數十丈高的城牆由黑曜石砌成，樓閣靈光沖天，四方商旅在城門前排成長龍。']],
  'tianxing-teleport': [['傳送陣|八卦', '八座古老傳送陣按八卦方位排列，陣中靈石閃著幽藍光芒，空間嗡鳴聲不絕於耳。'], ['執事|玉牌', '傳送執事手持玉牌逐一核對修士身份，沒有足夠靈石與通關玉牌者一律不得靠近。']],
  'shengshan-foot': [['石階|古松', '通往聖山的石階兩旁古松參天，松針上凝著點點星輝，山風拂過帶來陣陣涼意。'], ['崗哨|星輝', '石階入口設有兩座崗哨，天星宮弟子身著銀袍，手中星盤不時閃動微光。']],
  'yuancishan-hall': [['元磁神光鏡|神光鏡', '殿心懸著一面巨大的元磁神光鏡，鏡面映出周天星斗，靠近時法寶會微微下沉。'], ['磁石|玄鐵', '大殿四壁由天然元磁巨石雕成，石面紋路如流動的星軌，觸之微麻。']],
  'nixing-camp': [['黑石礦場|暗樁', '外表是一座不起眼的黑石礦場，礦車後面卻藏著通往地下的石門。'], ['六道魔紋|魔紋', '石壁上的六道魔紋泛著暗紅微光，似有活物在紋路中緩緩游動。']],
  'outer-sea': [['深淵|暗流', '海水烏黑如墨，海面下暗流洶湧，隱約可見巨大妖獸的黑影在深處巡遊。'], ['妖氣|雷雲', '海風帶著腥甜妖氣，遠處海天交界處雷雲翻滾，偶有電光劈落海面。']],
  'fengxi-cave': [['風障|洞口', '洞口被一層旋轉風障遮掩，呼嘯風聲隔絕內外，尋常修士根本無法靠近。'], ['風雷翅圖譜|煉器', '石室牆上掛著風雷翅煉製圖譜，案上擺著各種妖獸羽毛與未完成的翅骨。']],
  'xutian-mist': [['鬼霧|灰白', '終年不散的灰白鬼霧籠罩通道，霧中不時傳來若有若無的哭嚎。'], ['石階|符文', '石階結著一層薄霜，兩側石壁刻著上古符文，越往深處靈壓越重。']],
  'xutian-treasure': [['虛天鼎|xu-tian-ding', '白玉台基上的虛天鼎刻滿上古符文，鼎口隱隱透出乾藍冰焰；鼎身留著歲月侵蝕的斑駁痕跡。'], ['寶光閣|石架', '兩側石架放著玉簡、妖丹與古寶，寶光閣的禁制已殘破，仍隱隱透出令人心悸的靈壓。']],
  'zhenmo-hall': [['正魔同盟|匾額', '大殿正中懸著「正魔同盟」巨匾，金漆斑駁，見證天南正魔兩道多年的明爭暗鬥。'], ['盟約玉簡|令旗', '案上擺著盟約玉簡與各派令旗，一旁的地圖標記著亂星海與墜魔谷的近況。']],
  'zhuimo-woods': [['靈燭果|果林', '枝頭掛滿拳頭大的朱紅果實，夜間如千萬支蠟燭自發光，果香中卻帶著一絲腥甜。'], ['腐葉|毒蟲', '地面泥濘，腐葉下藏著劇毒蟲蟻，稍一不慎便被叮咬得奇癢難忍。']],
  'zhuimo-array': [['上古傳送陣|陣紋', '凹地中央的傳送陣龐大古樸，陣紋殘缺卻仍不時閃過微弱靈光。'], ['石柱|靈石', '四周石柱刻著上古文字，陣眼處散落著靈石碎塊，陰氣在陣中久久不散。']],
  'dajin-market': [['靈寶樓|丹藥街', '九層高的靈寶樓與人潮洶湧的丹藥街相連，旗幡招展、叫賣聲不絕。'], ['拍賣行|守衛', '拍賣行門前掛著「價高者得」的金牌，守衛來回巡視，鬧市之中無人敢鬥法。']],
  'yinluo-altar': [['枯井|入口', '荒宅後院的一口枯井是分壇入口，井壁刻著陰森魔紋，向下望去深不見底。'], ['五子同心魔|牌位', '壇中幽綠燈火下供著五子同心魔牌位，空氣又冷又濕，隱約傳來嬰兒啼哭般的魔音。']],
  'kunwu-forge': [['地火熔爐|熔爐', '數十座地火熔爐日夜不熄，爐火映得石壁通紅，熱浪撲面而來。'], ['器胚|靈礦', '堂中擺滿靈礦、器胚與未完成的古寶，鐵鎚敲擊聲震耳欲聾。']],
  'kunwu-tower': [['封魔台|塔頂', '塔頂封魔台刻著鎮魔符文，台面散落著妖獸骨骸，四周鎖魔鐵鍊嘩啦作響。'], ['妖獸骨骸|深淵', '塔下便是萬丈深淵，風聲如鬼哭；金背妖螂與紫紋蠍就盤踞在塔簷陰影裡。']],
  'hanli-hall': [['寒玉|白玉寒床', '整座大殿由寒玉砌成，白玉寒床寒氣逼人，寒驪上人閉目靜坐其上。'], ['冰柱|殘魂', '兩側冰柱封著各色妖獸殘魂，寒光流轉間連法力都像要凍結。']],
  'feisheng-rift': [['空間裂隙|裂隙', '丈許寬的銀白裂縫懸在虛空中，裂縫內星光點點，彷彿連著另一個世界。'], ['飛昇台|玉簡', '裂隙下方的古老飛昇台鑲著飛昇玉簡，空間亂流不時掠過台面，發出輕微的撕裂聲。']],
};

// 核心／掌門／妖獸：[key, name, level, title, cat, family, art, gender, flags, desc, specificAsk]
const NPC_SPECS = [
  // ---- 19 位掌門（同時是 SECT_MASTERS） ----
  ['li-huayuan', '李化元', 520, '黃楓谷掌門', 'sword', 'fr-huangfeng', 'qingyuan-jianjue', 'male', ['spar'], '黃楓谷掌門，面容清癯、雙鬢微霜，一襲青袍洗得發白；平日笑呵呵像個教書先生，出劍時卻凌厲無匹，最護短自家弟子。', ['青元劍訣|青元|劍訣', '黃楓谷弟子|門下|收徒', '辟邪神雷|雷法|神雷']],
  ['nangong-wan', '南宮婉', 860, '掩月宗宗主', 'sword', 'fr-yanyue', 'sunv-lunhui', 'female', ['spar'], '掩月宗宗主，容顏清冷如月、白衣勝雪，一雙眸子卻藏著說不盡的溫柔；素女輪迴功已臻化境，與韓立有一段難解的道侶之緣。', ['素女輪迴功|輪迴|素女', '韓立|道侶|南宮', '掩月宗|月華|女修']],
  ['zhongwu-zhanglao', '鍾吾長老', 510, '靈獸山掌門', 'unarmed', 'fr-lingshou', 'yuling-qushou', 'male', ['spar'], '靈獸山掌門，身材矮胖、笑面常開，腰間掛著七八個靈獸袋；看似和氣，御使靈獸時卻半點不含糊。', ['御靈驅獸訣|御獸|靈獸', '靈獸山|太南小會|坊市', '靈獸袋|妖獸|馴獸']],
  ['lv-luo', '呂洛', 730, '落雲宗宗主', 'sword', 'fr-luoyun', 'baimai-lianbao', 'male', ['spar'], '落雲宗宗主，面容方正、身板厚實，背後總背著一口以自身經脈溫養多年的本命小劍；說話直來直去，最重承諾。', ['百脈煉寶訣|百脈|煉寶', '落雲宗|落雲|宗門', '本命法寶|法寶|飛劍']],
  ['wei-wuya', '魏無涯', 920, '化意門門主', 'unarmed', 'fr-huayi', 'huayi-shengong', 'male', ['spar'], '化意門門主，身形修長、氣度儼然，一雙手掌白皙如玉；化意神功已練至隨心所欲，是天南正魔盟中最難看透的人物之一。', ['化意神功|化意|神功', '化意門|天南|正魔盟', '天南大局|正魔|盟約']],
  ['jianyuan-zhanglao', '劍元長老', 710, '古劍門掌門', 'sword', 'fr-gujian', 'wanjian-guiyi', 'male', ['spar'], '古劍門掌門，鬚髮如銀、脊背挺直如劍，雙目開闔間似有劍芒吞吐；平日沉默寡言，談起劍道卻能三日不歇。', ['萬劍歸一|萬劍|劍道', '大庚劍陣|劍陣|古劍', '古劍門|崑吾山|鑄靈堂']],
  ['hehuan-laomo', '合歡老魔', 920, '合歡宗宗主', 'unarmed', 'fr-hehuan', 'hongfen-kulou', 'male', ['boss', 'spar'], '合歡宗宗主，外表是風度翩翩的中年文士，眼角卻藏著說不出的邪氣；紅粉骷髏訣殺人於無形，正道修士聞其名無不皺眉。', ['紅粉骷髏訣|紅粉|骷髏', '合歡宗|合歡|雙修', '正魔盟|天南|魔道']],
  ['wang-tiangu', '王天古', 740, '鬼靈門門主', 'spells', 'fr-guiling', 'xueling-dafa', 'male', ['boss', 'spar'], '鬼靈門門主，面色青白、眼窩深陷，身周總繞著一層若有若無的黑氣；血靈大法陰毒異常，門下弟子多著黑袍。', ['血靈大法|血靈|血道', '鬼靈門|鬼靈|魔道', '陰羅宗|陰羅|魔道']],
  ['moyan-zhanglao', '魔焰長老', 730, '魔焰門門主', 'spells', 'fr-moyan', 'moyan-zhenhuo', 'male', ['boss', 'spar'], '魔焰門門主，滿頭赤髮、皮膚泛著暗紅火光，脾氣火爆得像他的魔焰真火；一言不合便要以真火焚人。', ['魔焰真火|魔焰|真火', '魔焰門|魔焰|火修', '正魔盟|天南|盟約']],
  ['dongmen-tu', '東門圖', 750, '御靈宗宗主', 'unarmed', 'fr-yuling', 'lingchong-peiyu', 'male', ['boss', 'spar'], '御靈宗宗主，身材乾瘦、目光陰沉，袖中不時傳出細碎的爬動聲；靈蟲培育術已至化境，一身靈蟲令人防不勝防。', ['靈蟲培育術|靈蟲|靈蟲培育', '御靈宗|御靈|靈蟲', '血色禁地|血禁|妖獸']],
  ['zhiyang-shangren', '至陽上人', 920, '太一門門主', 'unarmed', 'fr-taiyi', 'taiyi-chunyang', 'male', ['spar'], '太一門門主，滿面紅光、聲若洪鐘，一身純陽真氣如烈日當空；為人剛正，最看不慣魔道修士的陰損手段。', ['太一純陽訣|純陽|太一', '太一門|太一|正道', '正魔盟|天南|盟約']],
  ['wanfa-zhanglao', '萬法長老', 720, '天道盟（萬法門）盟主', 'spells', 'fr-wanfa', 'wuxing-wanfa', 'male', ['spar'], '天道盟盟主，面容儒雅、手執一柄玉如意，舉手投足間五行靈光流轉；五行萬法決變化無窮，是盟中公認的智囊。', ['五行萬法決|五行|萬法', '天道盟|萬法門|真靈根', '盟主|正魔盟|天南']],
  ['tianxing-shuangsheng', '天星雙聖', 930, '天星宮宮主', 'sword', 'fr-tianxing', 'yuanci-shenguang', 'male', ['boss', 'spar'], '天星宮宮主，天星雙聖向來形影不離，此行由兄長坐鎮聖山；一身星輝長袍，舉手投足間似有星辰流轉。', ['元磁神光|元磁|神光', '天星宮|天星|聖山', '天星雙聖|雙聖|宮主']],
  ['liudao-jisheng', '六道極聖', 940, '逆星盟盟主', 'spells', 'fr-nixing', 'liuji-zhenmo', 'male', ['boss', 'spar'], '逆星盟盟主，面容隱在六道魔光之後，聲音似從四面八方同時傳來；六極真魔功深不可測，連天星宮也不敢輕攖其鋒。', ['六極真魔功|六極|真魔', '逆星盟|六道魔門|魔道', '亂星海|外星海|天星城']],
  ['ziling-xianzi', '紫靈仙子', 840, '妙音門門主', 'spells', 'fr-miaoyin', 'yinlv-shenshi', 'female', ['spar'], '妙音門門主，一襲紫衣、顏容絕世，懷中抱一把通體瑩白的玉琵琶；音律神識可懾魂奪魄，一曲方能殺人於無形。', ['音律神識|音律|神識', '妙音門|妙音|音律', '紫靈|琵琶|仙子']],
  ['qian-laomo', '乾老魔', 925, '陰羅宗宗主', 'spells', 'fr-yinluo', 'wuzi-tongxinmo', 'male', ['boss', 'spar'], '陰羅宗宗主，身形枯瘦、指甲烏黑，臉上總掛著一絲詭異笑意；五子同心魔已煉至五魔同魂，是魔道中最難纏的老怪之一。', ['五子同心魔|五子|同心魔', '陰羅宗|陰羅|魔道', '魔道|天南|大晉']],
  ['hanli-shangren', '寒驪上人', 945, '小極宮宮主', 'sword', 'fr-xiaoji', 'hansui-xuanbing', 'male', ['boss', 'spar'], '小極宮宮主，白髮白眉、面色如冰，端坐寒玉床上時周身寒氣凝成白霧；寒髓玄冰訣一出，連空氣都化作冰刃。', ['寒髓玄冰訣|寒髓|玄冰', '小極宮|寒驪|寒玉', '飛昇|空間裂隙|飛昇通道']],
  ['dayan-canhun', '大衍神君殘魂', 880, '大衍宗（千竹教）教主', 'spells', 'fr-dayan', 'dayan-jue', 'male', ['boss', 'spar'], '大衍神君的一縷殘魂，寄於一具機關傀儡之中，聲音蒼老而飄忽；大衍決推演天機、算無遺策，對機關傀儡之術更是宗師。', ['大衍決|大衍|天機', '大衍宗|千竹教|傀儡', '韓立|掌天瓶|大衍神君']],
  ['hulaoguai', '呼老怪', 1035, '大晉天魔宗宗主', 'spells', 'fr-tianmo', 'fansheng-zhenmo', 'male', ['boss', 'spar'], '大晉天魔宗宗主，鷹鉤鼻、深眼窩，一身黑袍繡著暗金天魔紋；梵聖真魔功威壓大晉，連皇城守衛都不敢靠近天魔宗半步。', ['梵聖真魔功|梵聖|真魔', '大晉天魔宗|天魔宗|大晉', '大晉|皇城|天魔宗']],

  // ---- 其他核心人物 ----
  ['mo-juren', '墨居仁', 360, '七玄門神手谷主', 'unarmed', 'fr-huangfeng', 'baimai-lianbao', 'male', ['spar'], '神手谷谷主，表面是七玄門的墨大夫，醫術精湛、待人和氣；實則城府極深，一身長春功修為遠超尋常練氣修士，對靈根與長生之道執念極重。', ['靈根|資質|測試', '長春功|墨大夫|神手谷', '七玄門|山門|後山']],
  ['qu-hun', '曲魂', 430, '墨居仁傀儡護衛', 'unarmed', 'fr-huangfeng', 'bixie-shenlei', 'male', ['spar'], '墨居仁以秘法煉成的傀儡護衛，身形魁梧、面無表情，眼珠轉動時才透出一點詭異神采；力大無窮，對墨居仁唯命是從。', ['墨居仁|墨大夫|神手谷', '傀儡|曲魂|護衛', '靈根|長春功|七玄門']],
  ['linghu-laozu', '令狐老祖', 760, '黃楓谷太上長老', 'sword', 'fr-huangfeng', 'qingyuan-jianjue', 'male', ['boss', 'spar', 'ying'], '黃楓谷太上長老，白鬚垂胸、面容枯瘦，一雙眼睛卻亮得懾人；修煉青元劍訣數百年，是黃楓谷壓箱底的底牌。', ['青元劍訣|青元|劍訣', '黃楓谷|令狐|太上長老', '元嬰|境界|修為']],
  ['cheng-tiankun', '程天坤', 730, '落雲宗長老', 'sword', 'fr-luoyun', 'baimai-lianbao', 'male', ['spar'], '落雲宗長老，面容和藹、愛穿一身洗得發白的灰袍；百脈煉寶訣已臻大成，性情隨和，樂意指點後輩煉器。', ['百脈煉寶訣|百脈|煉寶', '落雲宗|呂洛|宗門', '落雲|雲霧|山門']],
  ['wang-chan', '王蟬', 540, '鬼靈門少主', 'spells', 'fr-guiling', 'xueling-dafa', 'male', ['boss', 'spar'], '鬼靈門少主，面容俊朗卻透著陰冷，腰間纏著一條如活蛇般的黑氣；行事狠辣，與陰羅宗往來密切。', ['血靈大法|血靈|血道', '鬼靈門|王天古|少主', '陰羅宗|陰羅|魔道']],
  ['wen-tianren', '溫天仁', 620, '妙音門長老', 'spells', 'fr-miaoyin', 'yinlv-shenshi', 'male', ['spar'], '妙音門長老，面容清雅、手持一支玉簫；音律神識已略有小成，此行來岳麓殿作客，順道探聽天南局勢。', ['音律神識|音律|神識', '妙音門|紫靈|音律', '岳麓殿|黃楓谷|作客']],
  ['ling-yuling', '凌玉靈', 590, '天星宮弟子', 'spells', 'fr-tianxing', 'yuanci-shenguang', 'female', ['spar'], '天星宮弟子，容貌明豔、性情爽利，常年在魁星島與天星城之間走動，對亂星海的門路極熟；元磁神光雖未大成，已不容小覷。', ['元磁神光|元磁|神光', '天星宮|聖山|天星城', '魁星島|亂星海|坊市']],
  ['jiyin-zushi', '極陰祖師', 740, '極陰宗祖師', 'spells', 'fr-yinluo', 'wuzi-tongxinmo', 'male', ['boss', 'spar'], '極陰宗祖師，面色蠟黃、皮膚乾枯，一身陰寒靈力濃得化不開；在虛天殿中潛修多年，對虛天鼎志在必得。', ['虛天殿|虛天鼎|虛天', '極陰|陰羅宗|魔道', '鬼霧|虛天殿|寶光閣']],
  ['wan-tianming', '萬天明', 770, '天星宮太上長老', 'sword', 'fr-tianxing', 'yuanci-shenguang', 'male', ['boss', 'spar'], '天星宮太上長老，滿頭銀髮、面容威嚴，元磁神光已練至收發由心；與天星雙聖同氣連枝，對虛天殿寶物亦有圖謀。', ['元磁神光|元磁|神光', '天星宮|天星雙聖|聖山', '虛天殿|寶光閣|虛天鼎']],
  ['man-huzi', '蠻鬍子', 775, '魔道散修', 'blade', 'fr-moyan', 'moyan-zhenhuo', 'male', ['boss', 'spar'], '魔道散修蠻鬍子，滿臉虯髯、虎背熊腰，手持一柄門板似的赤銅大刀；脾氣暴躁、刀法狂猛，在亂星海一帶惡名昭彰。', ['魔焰真火|魔焰|真火', '散修|魔道|亂星海', '虛天殿|虛天鼎|寶光閣']],
  ['xuan-gu', '玄骨上人', 790, '玄骨門上人', 'spells', 'fr-guiling', 'xueling-dafa', 'male', ['boss', 'spar'], '玄骨上人，身形藏在寬大黑袍中，只露出一截蒼白指骨；一身骨道魔功陰森詭異，與極陰祖師眉來眼去，似乎在密謀虛天殿之事。', ['血靈大法|血靈|骨道', '玄骨|魔道|散修', '虛天殿|虛天鼎|鬼霧']],
  ['feng-xi', '風希', 820, '風雷翅煉製宗師', 'spells', 'fr-nixing', 'liuji-zhenmo', 'male', ['boss', 'spar'], '風希，亂星海有名的煉器宗師，脾性乖戾、喜怒無常；畢生鑽研風雷翅煉製，洞府中藏著無數妖獸羽毛與風雷翅圖譜。', ['風雷翅|風雷|煉器', '風希洞府|洞府|風障', '妖獸羽毛|裂風獸|雷鵬']],
  ['feng-laoguai', '風老怪', 1030, '大晉天魔宗太上長老', 'spells', 'fr-tianmo', 'fansheng-zhenmo', 'male', ['boss', 'spar'], '大晉天魔宗太上長老，身形乾瘦如竹、面皮皺得像老樹皮；梵聖真魔功深不可測，連呼老怪也要禮讓三分。', ['梵聖真魔功|梵聖|真魔', '天魔宗|呼老怪|大晉', '飛昇|空間裂隙|飛昇通道']],
  ['xiang-zhili', '向之禮', 1050, '大晉魔道巨擘', 'sword', 'fr-tianmo', 'fansheng-zhenmo', 'male', ['boss', 'spar'], '向之禮，大晉魔道巨擘，面容清瘦、舉止儒雅，像個教書先生；一柄本命飛劍卻狠辣至極，已隱隱觸及化神門檻。', ['梵聖真魔功|真魔|魔道', '飛昇|空間裂隙|飛昇通道', '呼老怪|天魔宗|大晉']],
  ['han-li', '韓立', 1080, '韓天尊', 'sword', 'fr-huangfeng', 'qingyuan-jianjue', 'male', ['spar'], '韓立，一個從七玄門走出來的普通少年，靠著掌天瓶與過人的謹慎一步步登上人界之巔；面容普通、皮膚微黑，眼神卻沉靜得可怕。', ['掌天瓶|小瓶|綠液', '南宮婉|道侶|南宮', '靈根|長春功|黃楓谷']],
  ['bing-feng', '冰鳳', 1020, '十級妖獸冰鳳', 'spells', 'fr-xiaoji', 'hansui-xuanbing', 'female', ['boss', 'spar'], '十級妖獸冰鳳，已化人形，容貌冷豔、身後隱約可見冰藍鳳羽；寒髓玄冰訣天賦神通，吐息可凍結山河。', ['冰鳳|冰凰|妖獸', '寒髓玄冰訣|寒髓|玄冰', '真靈古羽|精血|妖丹']],
  ['che-laoyao', '車老妖', 975, '亂星海老妖', 'spells', 'fr-tianmo', 'fansheng-zhenmo', 'male', ['boss', 'spar'], '車老妖，亂星海成名已久的妖修，愛乘一輛由妖獸拉著的破舊靈車四處遊蕩；看似邋遢，一身妖法卻著實可怕。', ['車老妖|妖修|靈車', '亂星海|外星海|妖丹', '大晉|天魔宗|妖修']],
  ['yinchi-yecha', '銀翅夜叉', 840, '亂星海妖修', 'unarmed', 'fr-tianmo', 'fansheng-zhenmo', 'female', ['boss', 'spar'], '銀翅夜叉，背生一對銀色肉翅，面容妖異、十指如鉤；夜間出沒於外星海，速度奇快，爪風帶有劇毒。', ['銀翅夜叉|夜叉|銀翅', '外星海|妖修|妖丹', '亂星海|妖獸|深淵']],
  ['qingjiao-wang', '青蛟王', 860, '亂星海妖王', 'blade', 'fr-tianmo', 'fansheng-zhenmo', 'male', ['boss', 'spar'], '青蛟王，本體是一條修行千年的青蛟，化形後仍是滿身鱗甲與一對龍角；脾氣暴烈，在水域中幾乎無敵。', ['青蛟王|青蛟|蛟王', '外星海|水域|妖王', '妖丹|妖修|亂星海']],
  ['dujiao', '毒蛟', 680, '血色禁地妖獸', 'unarmed', 'fr-yuling', 'yuling-qushou', 'male', ['boss'], '血色禁地中的毒蛟，身長數丈、遍體烏黑毒鱗，口中噴出的毒霧連靈石都能腐蝕；雖然凶悍，妖丹與毒蛟筋卻是煉器煉丹的上好材料。', ['毒蛟|毒蛟筋|毒鱗', '血色禁地|血禁|妖獸', '妖丹|毒霧|妖獸']],
  ['guiyao', '龜妖', 690, '外星海妖獸', 'unarmed', 'fr-yuling', 'yuling-qushou', 'male', ['boss'], '外星海的老龜妖，背甲如山、行動遲緩，防禦卻厚得驚人；玄龜甲是煉製防禦法寶的極品材料。', ['龜妖|玄龜甲|龜甲', '外星海|妖獸|妖丹', '防禦|法寶|妖獸']],
  ['huochan-shou', '火蟾獸', 675, '墜魔谷妖獸', 'unarmed', 'fr-moyan', 'moyan-zhenhuo', 'male', ['boss'], '墜魔谷靈燭果林中的火蟾獸，滿身赤紅疙瘩、口吐毒火；喜歡潛伏在果樹下偷食靈燭果，妖丹火毒極重。', ['火蟾獸|火蟾|妖獸', '靈燭果|墜魔谷|妖獸', '妖丹|毒火|妖獸']],
  ['shuangtou-yinlang', '雙頭銀狼', 690, '血色禁地妖獸', 'unarmed', 'fr-yuling', 'yuling-qushou', 'male', ['boss'], '血色禁地深處的雙頭銀狼，兩顆狼首一左一右、心意相通，銀毛似雪、利齒如刀；群狼之首，凶殘狡猾。', ['雙頭銀狼|銀狼|雙頭', '血色禁地|血殿|妖獸', '妖丹|狼牙|妖獸']],
  ['biyan-jiaojiao', '碧焰酒蛟', 705, '墜魔谷妖獸', 'unarmed', 'fr-moyan', 'moyan-zhenhuo', 'male', ['boss'], '碧焰酒蛟，喜歡潛在靈燭果林深處的寒潭中，噴出的碧色火焰帶著酒香；看似醉醺醺，凶性發作時卻能焚山煮海。', ['碧焰酒蛟|酒蛟|碧焰', '靈燭果|墜魔谷|妖獸', '妖丹|碧焰|妖獸']],
  ['jinbei-yaolang', '金背妖螂', 715, '崑吾山妖獸', 'unarmed', 'fr-yuling', 'yuling-qushou', 'male', ['boss'], '金背妖螂，兩丈長的巨型螳螂，背甲金光閃閃、前肢如兩把鐮刀；速度奇快，封魔塔頂是牠的地盤。', ['金背妖螂|妖螂|金背', '封魔塔|崑吾山|妖獸', '妖丹|鐮刀|妖獸']],
  ['ziwen-xie', '紫紋蠍', 710, '崑吾山妖獸', 'unarmed', 'fr-yuling', 'yuling-qushou', 'male', ['boss'], '紫紋蠍，通體烏黑、背生紫色妖紋，尾鉤上的毒液見血封喉；平日蟄伏在封魔塔頂的石縫中，一有動靜便暴起傷人。', ['紫紋蠍|蠍子|紫紋', '封魔塔|崑吾山|妖獸', '妖丹|毒鉤|妖獸']],
  ['tiansha-moshi', '天煞魔屍', 750, '墜魔谷魔屍', 'unarmed', 'fr-guiling', 'xueling-dafa', 'male', ['boss', 'spar'], '墜魔谷上古傳送陣中徘徊的天煞魔屍，身穿早已腐爛的古修士袍，周身陰煞之氣凝成黑霧；似是上古修士屍身異變而成，神智全無。', ['天煞魔屍|魔屍|天煞', '墜魔谷|上古傳送陣|傳送陣', '天煞魔屍核心|魔屍核心|陰煞']],
  ['wuse-kongque', '五色孔雀', 850, '虛天殿妖獸', 'spells', 'fr-tianmo', 'fansheng-zhenmo', 'female', ['boss', 'spar'], '五色孔雀，傳說中擁有真靈血脈的十級妖獸，尾羽展開時五色神光流轉、美得令人窒息；五色神光可刷落萬物，連法寶也難逃一刷。', ['五色孔雀|孔雀|五色', '真靈血脈|真血|真靈', '虛天殿|寶光閣|妖獸']],
  // 場景執事（讓每間房都有生人氣息）
  ['baicao-tongzi', '百藥園藥童', 220, '黃楓谷藥童', 'unarmed', 'fr-huangfeng', 'baimai-lianbao', 'male', ['spar'], '百藥園裡打雜的藥童，圓臉、手上沾著泥，說起靈草種類卻如數家珍；平日最怕藥圃裡的靈蟲偷吃靈草。', ['靈草|藥圃|靈田', '百藥園|黃楓谷|藥童', '催熟|聚靈陣|玉瓶']],
  ['tianxing-zhishi', '天星城傳送執事', 400, '天星城傳送廳執事', 'spells', 'fr-tianxing', 'yuanci-shenguang', 'male', ['spar'], '天星城傳送廳的執事，青衣小帽、手持玉牌，終日守在傳送陣旁核對過往修士；看似不起眼，修為卻有築基後期。', ['傳送陣|外星海|傳送廳', '天星城|聖山|天星宮', '靈石|玉牌|通關']],

  // ---- L500–699 過渡帶（元嬰前後）：天南、亂星海到虛天殿一帶的長老、散修與妖獸，補足跨入元嬰期前後的可打目標 ----
  ['chimei-sanren', '赤眉散人', 502, '太南小會散修', 'spells', 'fr-moyan', 'moyan-zhenhuo', 'male', ['spar'], '太南小會坊市裡有名的散修，一雙赤眉下眼神銳利；一手魔焰真火已修出幾分火候，最愛在坊市攤位間與人論道比試。', ['魔焰真火|魔焰|真火', '散修|太南小會|坊市', '元嬰|結丹|瓶頸']],
  ['bai-zhi', '白芷', 514, '百藥園藥修', 'sword', 'fr-huangfeng', 'qingyuan-jianjue', 'female', ['spar'], '百藥園裡專司靈草培育的女修，衣袖上總沾著藥露；青元劍訣雖非主修，護園驅獸卻足夠凌厲。', ['靈草|靈田|藥圃', '百藥園|黃楓谷|藥修', '青元劍訣|青元|劍訣']],
  ['qin-song', '秦松', 526, '黃楓谷傳功長老', 'sword', 'fr-huangfeng', 'qingyuan-jianjue', 'male', ['spar'], '黃楓谷傳功長老，面容清瘦、背脊挺直，教導後輩時極有耐心；青元劍訣在他手中已臻純熟。', ['青元劍訣|傳功|劍道', '黃楓谷|後輩|門規', '結丹|元嬰|突破']],
  ['liu-mei', '柳眉', 538, '掩月宗元嬰長老', 'sword', 'fr-yanyue', 'sunv-lunhui', 'female', ['spar'], '掩月宗的元嬰長老，一身素白衣裙在月光下泛著清輝；素女輪迴功已至大成，性情清冷，最重宗門規矩。', ['素女輪迴功|輪迴|素女', '掩月宗|月華|南宮婉', '元嬰|心境|修行']],
  ['gusong-daoren', '古松道人', 548, '岳麓殿客卿', 'unarmed', 'fr-taiyi', 'taiyi-chunyang', 'male', ['spar'], '在岳麓殿作客的老道人，須髮皆白、面色卻紅潤如嬰；太一純陽訣至陽至剛，最佩服太一門的行事光明。', ['太一純陽訣|純陽|太一', '岳麓殿|客卿|黃楓谷', '正魔盟|天南|盟約']],
  ['shi-jian', '石堅', 552, '落雲宗煉器長老', 'sword', 'fr-luoyun', 'baimai-lianbao', 'male', ['spar'], '落雲宗專司煉器的長老，雙手粗糙、指節有力；百脈煉寶訣溫養本命法寶數十年，對各種靈礦如數家珍。', ['百脈煉寶訣|煉器|本命法寶', '落雲宗|靈礦|法器', '結丹|元嬰|修為']],
  ['bingjing-yaomang', '冰晶妖蟒', 566, '血色禁地妖蟒', 'unarmed', 'fr-yuling', 'yuling-qushou', 'none', ['animal'], '血色禁地深處盤踞的冰晶妖蟒，通體半透明、鱗甲泛著寒光；吐息成霜，最喜蟄伏在血池旁的陰冷石縫中。', ['冰晶妖蟒|妖蟒|妖獸', '血色禁地|血池|禁地', '妖丹|寒毒|材料']],
  ['tieyu-yaoying', '鐵羽妖鷹', 576, '血色禁地妖禽', 'unarmed', 'fr-yuling', 'yuling-qushou', 'none', ['animal'], '血色禁地中心石殿頂盤旋的鐵羽妖鷹，雙翼展開如兩柄鋼刀，羽片鏗鏘有聲；俯衝時快得只留下一道黑影。', ['鐵羽妖鷹|妖禽|妖獸', '血色禁地|石殿|盤旋', '妖丹|妖羽|材料']],
  ['heishui-yaoshe', '黑水妖蛇', 586, '墜魔谷妖蛇', 'unarmed', 'fr-yuling', 'yuling-qushou', 'none', ['animal'], '墜魔谷靈燭果林深處的黑水妖蛇，身軀烏黑發亮、游走無聲；常藏在泥濘腐葉下，一有動靜便暴起噬咬。', ['黑水妖蛇|妖蛇|妖獸', '墜魔谷|靈燭果|果林', '妖丹|毒液|材料']],
  ['chiyan-yaoshi', '赤焰妖獅', 596, '墜魔谷妖獸', 'unarmed', 'fr-yuling', 'yuling-qushou', 'none', ['animal'], '墜魔谷上古傳送陣旁徘徊的赤焰妖獅，鬃毛如燃燒的火焰，腳下石台被灼得發燙；吼聲震得陣紋微微顫動。', ['赤焰妖獅|妖獅|妖獸', '墜魔谷|傳送陣|上古', '妖丹|火焰|材料']],
  ['hai-dongqing', '海東青', 604, '魁星島散修', 'spells', 'fr-tianxing', 'yuanci-shenguang', 'male', ['spar'], '常年在魁星島一帶漂泊的散修，皮膚黝黑、嗓門洪亮；元磁神光雖只練成三分，卻足以在亂星海自保。', ['元磁神光|元磁|神光', '魁星島|亂星海|散修', '拍賣台|妖丹|海市']],
  ['liu-ruyan', '柳如煙', 624, '妙音門執事', 'spells', 'fr-miaoyin', 'yinlv-shenshi', 'female', ['spar'], '妙音門執事，懷抱一具焦尾古琴，指下弦音可亂人心神；她待人和氣，撫琴時卻有種不容打擾的沉靜。', ['音律神識|音律|神識', '妙音門|古琴|弦音', '亂星海|天星城|妙音']],
  ['yun-he', '雲鶴', 634, '聖山執事', 'spells', 'fr-tianxing', 'yuanci-shenguang', 'male', ['spar'], '聖山腳下執事的道人，肩頭停著一隻通靈白鶴；元磁神光已修至能夠凝氣成形，負責篩查求見天星宮的修士。', ['元磁神光|神光|凝氣', '聖山|天星宮|執事', '求見|雙聖|規矩']],
  ['shi-gandang', '石敢當', 644, '元磁山衛士', 'unarmed', 'fr-tianxing', 'yuanci-shenguang', 'male', ['spar'], '元磁山秘殿的守衛，身材魁梧、沉默寡言；在元磁巨石旁修行多年，拳掌間也帶著一股沉重磁力。', ['元磁山|秘殿|衛士', '元磁神光|磁力|拳掌', '逆星盟|外星海|天星宮']],
  ['xue-sha', '血煞', 654, '逆星盟執事', 'spells', 'fr-nixing', 'liuji-zhenmo', 'male', ['boss', 'spar'], '逆星盟安插在亂星海的執事，面色蒼白、眼帶血絲；六極真魔功陰狠詭譎，談笑間便能取人性命。', ['六極真魔功|六極|真魔', '逆星盟|暗樁|亂星海', '六道極聖|魔道|盟主']],
  ['leilin-haishou', '雷鱗妖獸', 664, '外星海妖獸', 'unarmed', 'fr-yuling', 'yuling-qushou', 'none', ['animal'], '外星海深淵中游弋的雷鱗妖獸，鱗片間躍動著細碎電弧；牠一出水，海面便泛起一片紫藍雷光。', ['雷鱗妖獸|海獸|妖獸', '外星海|深淵|海域', '妖丹|雷電|材料']],
  ['fengyi-yaopeng', '風翼妖鵬', 674, '風希洞府妖禽', 'unarmed', 'fr-yuling', 'yuling-qushou', 'none', ['animal'], '風希洞府外盤旋的風翼妖鵬，雙翼張開幾乎遮住洞口；翎羽天生御風，速度奇快，是煉製風雷翅的好材料。', ['風翼妖鵬|妖鵬|妖禽', '風希洞府|風障|洞府', '妖丹|翎羽|風雷翅']],
  ['guiwu-yaozhu', '鬼霧妖蛛', 686, '虛天殿妖蛛', 'unarmed', 'fr-yuling', 'yuling-qushou', 'none', ['animal'], '虛天殿鬼霧通道中的鬼霧妖蛛，通體灰白、八足細長，蛛絲在霧中幾乎看不見；獵物一旦沾上便再難脫身。', ['鬼霧妖蛛|妖蛛|妖獸', '虛天迷霧|鬼霧|通道', '妖丹|蛛絲|材料']],
  ['mo-yang', '墨陽', 694, '虛天殿散修', 'sword', 'fr-guiling', 'xueling-dafa', 'male', ['spar'], '在虛天殿外圍遊走的散修，一襲黑袍、腰懸短劍；血靈大法雖屬魔道，他卻只取其中養氣之法，行事亦正亦邪。', ['血靈大法|血靈|魔道', '虛天殿|散修|鬼霧', '虛天鼎|寶光閣|爭奪']],
  ['xutian-shoudian', '虛天守殿妖獸', 696, '虛天殿妖獸', 'unarmed', 'fr-yuling', 'yuling-qushou', 'none', ['animal', 'boss'], '虛天殿寶光閣外守護的妖獸，皮毛如鐵、雙目泛著幽藍靈光；牠似乎認得殿中寶物的氣息，對靠近石架的修士格外戒備。', ['虛天守殿妖獸|守殿|妖獸', '虛天殿|寶光閣|石架', '虛天鼎|妖丹|材料']],
];

const EXTRA_SPAWNS = {
  'ziling-xianzi': ['miaoyin-post', 'kuixing-isle'],
  'ling-yuling': ['kuixing-isle', 'tianxing-city', 'shengshan-foot'],
  'tianxing-shuangsheng': ['shengshan-foot', 'yuancishan-hall'],
  'han-li': ['qixuan-back', 'feisheng-rift'],
  'hulaoguai': ['dajin-market', 'feisheng-rift', 'hanli-hall'],
  'feng-laoguai': ['dajin-market', 'feisheng-rift'],
  'xiang-zhili': ['hanli-hall', 'feisheng-rift'],
  'che-laoyao': ['outer-sea', 'dajin-market'],
  'qu-hun': ['shenshou-valley', 'qixuan-back'],
  'jiyin-zushi': ['xutian-mist', 'xutian-treasure'],
  'wan-tianming': ['xutian-mist', 'xutian-treasure'],
  'man-huzi': ['xutian-mist', 'xutian-treasure'],
  'xuan-gu': ['xutian-mist', 'xutian-treasure'],
  // L500–699 過渡帶新 NPC 的棲息房
  'chimei-sanren': ['tainan-market'],
  'bai-zhi': ['baicao-garden'],
  'qin-song': ['huangfeng-hall'],
  'liu-mei': ['yanyue-gate'],
  'gusong-daoren': ['yuelu-hall'],
  'shi-jian': ['luoyun-gate'],
  'bingjing-yaomang': ['blood-woods'],
  'tieyu-yaoying': ['blood-palace'],
  'heishui-yaoshe': ['zhuimo-woods'],
  'chiyan-yaoshi': ['zhuimo-array'],
  'hai-dongqing': ['kuixing-isle'],
  'liu-ruyan': ['miaoyin-post'],
  'yun-he': ['shengshan-foot'],
  'shi-gandang': ['yuancishan-hall'],
  'xue-sha': ['nixing-camp'],
  'leilin-haishou': ['outer-sea'],
  'fengyi-yaopeng': ['fengxi-cave'],
  'guiwu-yaozhu': ['xutian-mist'],
  'mo-yang': ['xutian-treasure'],
  'xutian-shoudian': ['xutian-treasure'],
};

const ITEM_SPECS = {
  // 通用修煉資源
  lingcao: ['未催熟靈草', 'misc', '一株尚未完全成熟的靈草，葉片嫩綠、靈氣微弱，可作為培育高階靈草的種苗。'],
  'lingcao-100': ['百年靈草', 'misc', '百年藥齡的靈草，藥香濃郁、靈氣充盈，是煉製築基丹與多種丹藥的主材。'],
  'lingcao-1000': ['千年靈草', 'misc', '千年藥齡的靈草，葉脈間靈光流轉，藥力磅礴，對元嬰修士亦有莫大助益。'],
  'matured-herb': ['成熟靈草', 'misc', '百藥園中自然成熟的靈草，藥性溫和，最適合入門修士煉製丹藥。'],
  'bottle-liquid': ['掌天瓶綠液', 'misc', '從掌天瓶凝聚出的神秘綠液，一滴便可催熟靈草、洗滌靈根，是韓立最大的秘密。'],
  'zhuji-dan': ['築基丹', 'pill', '凝聚靈氣、助練氣大圓滿修士突破築基的靈丹，丹香清冽。', { effect: 'realm', realm: 'zhuji' }],
  'jiangchen-dan': ['降塵丹', 'pill', '洗滌雜質、穩固金丹的珍貴丹藥，對金丹修士大有裨益。', { effect: 'neili', amount: 8000 }],
  'butian-dan': ['補天丹', 'pill', '傳說能補全受損靈根、修復經脈的無上靈丹，價值連城。', { effect: 'neili', amount: 12000 }],
  'xu-tian-ding': ['虛天鼎', 'misc', '上古傳承的煉寶神鼎，鼎身刻滿古老符文，能煉製化神級別的古寶。'],
  'ganlan-bingyan': ['乾藍冰焰', 'misc', '虛天鼎中孕育的奇異冰焰，色作乾藍，既能煉器又能傷敵。'],
  'fenglei-chi': ['風雷翅', 'misc', '以風雷獸與雷鵬羽毛煉製的飛行靈寶，展開時風雷齊鳴、遁速倍增。'],
  'fenglei-chi-zhu-yu': ['風雷翅主羽', 'misc', '風雷翅最核心的主羽，隱隱泛著雷光，是煉製風雷翅的關鍵材料。'],
  'liefeng-shou-yaoyu': ['裂風獸妖羽', 'misc', '裂風獸身上的妖羽，輕若無物卻能破風而行，可用於煉製飛行法器。'],
  'shangguleipeng-jingyu': ['上古雷鵬精羽', 'misc', '上古雷鵬遺留的一根精羽，蘊含浩瀚雷力，是煉製風雷翅的極品材料。'],
  'yuanci-shenguang-jade': ['元磁神光玉簡', 'book', '天星宮記載元磁神光修練法門的玉簡，入手微沉，內蘊星辰磁力。', { skill: 'yuanci-shenguang', max: 930 }],
  'wuxing-zhibao': ['五行至寶', 'misc', '匯聚五行本源之力的至寶，靈光五色流轉，是天道盟鎮盟之寶。'],
  'wuse-kongque-xue': ['五色孔雀真血殘片', 'misc', '五色孔雀真靈血脈凝成的血晶殘片，五色神光隱隱流轉，價值不可估量。'],
  'feisheng-jade': ['飛昇玉簡', 'book', '小極宮飛昇台上遺留的玉簡，記載著穿越空間裂隙的要訣與上古秘聞。', { skill: 'dayan-jue', max: 950 }],
  'zhenling-gu-yu': ['真靈古羽', 'misc', '傳說中真靈遺留的古羽，靈光內斂，似乎蘊藏著一絲真靈血脈的奧秘。'],
  'jingxue-canpian': ['精血殘片', 'misc', '高階妖獸精血凝成的暗紅殘片，藥力狂暴，可煉丹亦可煉器。'],
  'tiansha-moshi-core': ['天煞魔屍核心', 'misc', '天煞魔屍體內的陰煞核心，烏黑冰冷，蘊含精純的屍道陰氣。'],
  // 妖丹與妖獸材料
  'dujiao-yaodan': ['毒蛟妖丹', 'misc', '毒蛟的妖丹，烏黑中透著幽綠毒光，是煉製毒丹與毒系法寶的上佳材料。'],
  'dujiao-sinew': ['毒蛟筋', 'misc', '毒蛟身上最堅韌的一條筋，浸過毒液後韌性驚人，可製鞭索或弓弦。'],
  'guiyao-yaodan': ['龜妖妖丹', 'misc', '龜妖的妖丹，溫潤厚重，藥性平和，適合煉製防禦類丹藥。'],
  'xuangui-jia': ['玄龜甲', 'misc', '龜妖褪下的玄色龜甲，堅逾精鋼，是煉製防禦法寶的極品材料。'],
  'huochan-yaodan': ['火蟾妖丹', 'misc', '火蟾獸的妖丹，赤紅如火，蘊含霸道火毒。'],
  'yinlang-yaodan': ['雙頭銀狼妖丹', 'misc', '雙頭銀狼的妖丹，銀光流轉，兩股妖力交纏，十分罕見。'],
  'biyan-yaodan': ['碧焰酒蛟妖丹', 'misc', '碧焰酒蛟的妖丹，碧綠如玉，隱有酒香與火焰之力。'],
  'jinbei-yaodan': ['金背妖螂妖丹', 'misc', '金背妖螂的妖丹，金芒湛然，鋒銳之氣逼人。'],
  'ziwen-yaodan': ['紫紋蠍妖丹', 'misc', '紫紋蠍的妖丹，紫光幽幽，蘊含劇毒與精純妖力。'],
  'fengxi-yaodan': ['風希妖丹', 'misc', '風希的妖丹，青碧色，風雷之力在其中呼嘯。'],
  'bingfeng-yaodan': ['冰鳳妖丹', 'misc', '冰鳳的妖丹，寒光四射，蘊含精純的冰系真靈之力。'],
  'chelaoyao-yaodan': ['車老妖妖丹', 'misc', '車老妖的妖丹，土黃色，妖力雄渾厚實。'],
};

export function applyFanrenStoriesBridge(zone) {
  try { applyFanrenStories(zone); } catch (e) { /* stories 模組尚在建時不阻斷世界載入 */ }
}

function buildItems() {
  const items = {};
  for (const [id, [name, type, desc, extra]] of Object.entries(ITEM_SPECS)) {
    items[id] = {
      name, ids: [id, name], unit: type === 'pill' ? '顆' : (type === 'book' ? '枚' : '件'), type,
      value: 200 + (id.includes('1000') ? 120000 : id.includes('100') ? 18000 : 3000), weight: 1, desc,
      ...(extra ? (type === 'book' ? { book: extra } : { pill: extra }) : {}),
    };
  }
  // 跨模組共用的核心物品（法寶、真靈材料、基礎資源、丹藥、鎮派秘笈）以 fanren-items.js 為單一定義。
  for (const [id, def] of Object.entries(FANREN_CORE_ITEMS)) {
    const prev = items[id];
    items[id] = { ...(prev || {}), ...def, ids: [...new Set([...(def.ids || []), id, ...(prev?.ids || [])])] };
  }
  // 19 派模擬玩家的 bonusDrops 信物（fr-<family>-token）。
  for (const [fid, f] of Object.entries(FANREN_SECT_FAMILIES)) {
    const id = `${fid}-token`;
    if (!items[id]) items[id] = {
      name: `${f.name}弟子信物`, ids: [id, `${f.name}信物`], unit: '面', type: 'misc',
      value: 1800, weight: 1, desc: `${f.name}弟子隨身攜帶的門派信物，正面刻著「${f.name}」四字，可作身分憑證。`,
    };
  }
  return items;
}

function buildNpcs(items) {
  const npcs = {};
  for (const spec of NPC_SPECS) {
    const [key, name, level, title, cat, family, art, gender, flags, desc, specificAsk] = spec;
    const isBeast = /妖|蛟|狼|蠍|蟾|孔雀|夜叉|魔屍/.test(title) && !/上人|宗主|掌門|門主|教主|宮主|盟主|長老|老祖|祖師|道人/.test(title);
    const forceId = `${family}-force`;
    const artDef = FANREN_ARTS[art];
    const artName = artDef?.name || art;
    const move1 = artDef?.performs?.p1?.name || '絕招';
    const move2 = artDef?.performs?.p2?.name || '絕招';
    const weaponId = `fr-${key}-weapon`;
    const tokenId = `fr-${key}-token`;
    const tokenName = isBeast ? `${name}妖丹` : `${name}信物`;
    const weaponName = isBeast ? `${name}爪牙` : `${name}的${cat === 'sword' ? '飛劍' : cat === 'blade' ? '長刀' : cat === 'spells' ? '法器' : '拳套'}`;
    items[weaponId] = {
      name: weaponName, ids: [weaponId, weaponName], unit: '件', type: 'weapon',
      weapon: { skill: isBeast ? 'unarmed' : cat, damage: Math.max(18, Math.round(14 + level * 0.13)) },
      value: Math.round(1200 + level * 30), weight: 2, desc: `跟隨${name}多年的${isBeast ? '爪牙' : '本命兵器'}，靈光內斂，尋常修士難以駕馭。`,
    };
    items[tokenId] = {
      name: tokenName, ids: [tokenId, tokenName, name], unit: '件', type: 'misc',
      value: Math.round(600 + level * 14), weight: 1,
      desc: isBeast ? `${name}體內的妖丹，晶瑩剔透、妖力流轉，是煉丹煉器的上好材料。` : `${name}的貼身信物，可作身分憑證，亦是其畢生修行的紀念。`,
    };
    // 妖獸專屬材料（100% 掉落；部分由妖獸本身掉落，方便收集）
    const EXTRA_DROPS = {
      dujiao: ['dujiao-yaodan', 'dujiao-sinew'], guiyao: ['guiyao-yaodan', 'xuangui-jia'],
      'huochan-shou': ['huochan-yaodan'], 'shuangtou-yinlang': ['yinlang-yaodan'],
      'biyan-jiaojiao': ['biyan-yaodan'], 'jinbei-yaolang': ['jinbei-yaodan'],
      'ziwen-xie': ['ziwen-yaodan'], 'feng-xi': ['fengxi-yaodan', 'fenglei-chi', 'fenglei-chi-zhu-yu', 'shangguleipeng-jingyu', 'liefeng-shou-yaoyu'],
      'bing-feng': ['bingfeng-yaodan', 'zhenling-gu-yu'], 'che-laoyao': ['chelaoyao-yaodan', 'jingxue-canpian'],
      'tiansha-moshi': ['tiansha-moshi-core'], 'wuse-kongque': ['wuse-kongque-xue', 'zhenling-gu-yu', 'jingxue-canpian'],
      'tianxing-shuangsheng': ['yuanci-shenguang-jade'], 'wanfa-zhanglao': ['wuxing-zhibao'],
      'dayan-canhun': ['dayan-jue'], 'hanli-shangren': ['hansui-xuanbing'],
    };
    const drops = [{ item: tokenId, chance: 1 }];
    for (const extra of EXTRA_DROPS[key] || []) {
      if (!items[extra] && !FANREN_BOOKS[extra]) continue;
      drops.push({ item: extra, chance: extra === 'zhenling-gu-yu' ? 0.35 : 1 });
    }
    drops.push({ item: 'common/neili-pill', chance: 0.25 }, { item: 'common/salve', chance: 0.2 });
    // 讓每本鎮派秘笈都能從對應掌門／妖獸身上取得（100% 之外再加 25% 掉落）
    const bookId = `${art}-manual`;
    if (FANREN_BOOKS[bookId] && !drops.some((d) => d.item === bookId)) drops.push({ item: bookId, chance: 0.25 });
    const skillsObj = isBeast
      ? { force: level, [forceId]: level, unarmed: level, dodge: level, parry: level, [art]: level }
      : { force: level, [forceId]: level, [art]: level, [cat]: level, dodge: level, parry: level, literate: Math.min(100, Math.max(40, Math.round(level / 20))) };
    const enableObj = isBeast
      ? { force: forceId, unarmed: art || 'unarmed', parry: art || 'parry' }
      : { force: forceId, [cat]: art, parry: art };
    const abilities = isBeast
      ? [
          { name: `${name}·妖丹噴吐`, kind: 'damage', mult: 2.3, chance: 0.16, msg: `$N張口噴出一團妖光，絕招「${name}·妖丹噴吐」直取$n的$l！` },
          { name: `${name}·利爪撕咬`, kind: 'busy', rounds: 2, chance: 0.13, msg: `$N猛然撲上，「${name}·利爪撕咬」封住$n的退路，$n一時難以閃避！` },
        ]
      : [
          { name: `${artName}·${move1}`, kind: 'damage', mult: 2.35, chance: 0.15, msg: `$N催動「${artName}」，絕招「${move1}」破空而出，直取$n的$l！` },
          { name: `${artName}·${move2}`, kind: 'busy', rounds: 2, chance: 0.12, msg: `$N周身靈光大盛，「${artName}」的絕招「${move2}」壓向$n，$n一時竟難動彈！` },
        ];
    const w = cat === 'sword' ? '$w' : cat === 'blade' ? '$w' : '';
    const attackMsgs = w
      ? [`$N手中${w}一振，使出「${artName}」的「${move1}」，劍光直取$n的$l！`, `$N身形一錯，${w}斜斜一引，「${artName}」的「${move2}」罩向$n的$l！`, `$N低喝一聲，${w}帶著「${artName}」之勢，自側面削向$n的$l！`]
      : [`$N掌心凝起靈光，使出「${artName}」的「${move1}」，直取$n的$l！`, `$N身形一晃，「${artName}」的「${move2}」後發先至，重重擊向$n的$l！`, `$N低喝一聲，「${artName}」之勢鋪天蓋地，罩向$n的$l！`];
    const genericAsk = {
      '來歷|身世': `${name}是${title}，在凡人修仙的人界中各有來歷；與修士論道時，總能道出幾分滄桑。`,
      '修為|境界': `${name}的修為約在${level}級，相當於${level >= 987 ? '化神' : level >= 666 ? '元嬰' : level >= 459 ? '結丹' : level >= 230 ? '築基' : '練氣'}境界，舉手投足皆有靈壓。`,
      '門派|師門': `${name}所屬${FAMILY_NAME[family] || '散修'}，與天南、亂星海各大勢力都有千絲萬縷的關聯。`,
      '靈根|資質': `修仙資質以靈根為要；${name}對靈根測試、五行靈根與偽靈根之說都有自己的見解。`,
      ...(specificAsk ? Object.fromEntries(specificAsk.map((topic) => {
        const first = String(topic).split('|')[0];
        return [topic, `${name}沉吟片刻，談起「${first}」的種種緣由，娓娓道來，似有無盡感慨。`];
      })) : {}),
    };
    npcs[key] = {
      name, title, ids: [key, name, ...(specificAsk ? specificAsk.flatMap((x) => String(x).split('|')).slice(0, 5) : [])],
      desc, gender, level,
      skills: skillsObj, enable: enableObj,
      weapon: weaponId, abilities, attackMsgs,
      drops, flags: [...flags],
      ask: genericAsk,
      ...(POEMS[key] ? { poem: POEMS[key] } : {}),
      chat: { chance: 0.03, lines: [`*${name}瞥了你一眼，淡淡道：「修仙界弱肉強食，無事莫要在此逗留。」`] },
    };
  }
  return npcs;
}

const FAMILY_NAME = {
  'fr-huangfeng': '黃楓谷', 'fr-yanyue': '掩月宗', 'fr-lingshou': '靈獸山', 'fr-luoyun': '落雲宗', 'fr-huayi': '化意門',
  'fr-gujian': '古劍門', 'fr-hehuan': '合歡宗', 'fr-guiling': '鬼靈門', 'fr-moyan': '魔焰門', 'fr-yuling': '御靈宗',
  'fr-taiyi': '太一門', 'fr-wanfa': '天道盟（萬法門）', 'fr-tianxing': '天星宮', 'fr-nixing': '逆星盟（六道魔門）',
  'fr-miaoyin': '妙音門', 'fr-yinluo': '陰羅宗', 'fr-xiaoji': '小極宮', 'fr-dayan': '大衍宗（千竹教）', 'fr-tianmo': '大晉天魔宗',
};

const zoneData = {
  id: 'w-fanren-human',
  name: '凡人修仙・人界篇',
  reset: 900,
  aura: 'mortal_thin',
  world: WORLD,
  rooms: {},
  npcs: {},
  items: buildItems(),
  stories: [],
};

for (const [id, name, x, y, baseDesc] of ROOM_SPECS) {
  const exits = EXITS[id];
  const exitText = Object.entries(exits).map(([d, to]) => `${DIR_CN[d]}通往「${ROOM_BY_ID[to.slice('w-fanren-human/'.length)].name}」`).join('，');
  const flags = new Set(['mortal_thin']);
  if (id === 'qixuan-back') { flags.add('portal'); flags.add('safe'); }
  if (['tainan-market', 'kuixing-isle', 'tianxing-city', 'zhenmo-hall', 'dajin-market', 'hanli-hall', 'feisheng-rift', 'luoyun-gate', 'yanyue-gate', 'miaoyin-post'].includes(id)) flags.add('safe');
  if (['tainan-market', 'kuixing-isle', 'tianxing-city', 'dajin-market'].includes(id)) flags.add('city');
  if (['blood-woods', 'outer-sea', 'zhuimo-woods', 'shengshan-foot'].includes(id)) flags.add('outdoor');
  const detail = Object.fromEntries(ROOM_DETAILS[id] || [['景致', baseDesc]]);
  const spawns = (ROOM_SPAWNS[id] || []).map((npc) => ({ npc, max: 1 }));
  for (const [extraKey, rooms] of Object.entries(EXTRA_SPAWNS)) {
    if (!rooms.includes(id)) continue;
    if (!spawns.some((s) => s.npc === extraKey)) spawns.push({ npc: extraKey, max: 1 });
  }
  for (const item of ROOM_ITEM_SPAWNS[id] || []) spawns.push({ item, max: 1 });
  zoneData.rooms[`${id}`] = {
    name,
    desc: `${baseDesc}${exitText}。`,
    exits: { ...exits },
    flags: [...flags],
    spawns,
    details: detail,
  };
}

zoneData.npcs = buildNpcs(zoneData.items);

// 坊市商販：讓太南小會、魁星島、天星城、大晉皇城的攤位真的能買補給（原本整個凡人世界 0 商店）。
// 掌櫃等級 ≤ 50 並帶 nokill，世界載入後仍受清靜保護；模擬玩家與 hunt 也不會把他們當練功目標。
const SHOP_NPCS = {
  'tainan-shopkeeper': {
    name: '坊市攤主 柳三娘', title: '太南小會靈草攤', ids: ['liu-sanniang', 'tainan-shopkeeper', '柳三娘', '坊市攤主'],
    desc: '太南小會坊市裡賣了三十年靈草的婦人，頭上包著藍布巾，指縫裡總沾著洗不掉的藥草汁；待人熱絡，價錢卻半點不讓。',
    gender: 'female', level: 40, flags: ['shopkeeper', 'nokill'],
    skills: { unarmed: 40, force: 40, dodge: 30, parry: 30 },
    shop: { sells: ['lingcao', 'common/salve', 'common/jing-pill', 'common/neili-pill', 'common/bread', 'common/waterskin'] },
    chat: { chance: 0.03, lines: ['靈草一棵三塊靈石，童叟無欺！', '測完靈根記得帶包金創藥走。'] },
    ask: {
      '靈草|攤位|買賣': '未催熟靈草、金創藥、養精丹、回氣丹我這裡都有；往亂星海去之前多備些，海上可沒處買。',
      '測靈根|靈根壇': '坊市中央那座青玉靈根壇，手掌按上去便知五行靈根；測完再來我這兒配點丹藥。',
      '太南小會|坊市': '太南小會是越國散修最熱鬧的交易坊市，靈草靈礦、丹藥法器應有盡有，就是別在坊市裡動手。',
    },
  },
  'tainan-smith': {
    name: '法器鋪掌櫃 石老六', title: '太南小會法器鋪', ids: ['shi-laoliu', 'tainan-smith', '石老六', '法器鋪掌櫃'],
    desc: '石老六的鋪子擺滿了尋常法器：鐵劍、鋼刀、牛皮鞭、齊眉棍一應俱全，牆上還掛著一柄從拍賣會上流出來的騎士光劍。',
    gender: 'male', level: 45, flags: ['shopkeeper', 'nokill'],
    skills: { unarmed: 45, force: 45, dodge: 35, parry: 35 },
    shop: {
      sells: [
        'common/iron-sword', 'common/iron-blade', 'common/leather-whip', 'common/quarterstaff', 'common/steel-spear',
        'common/knuckles', 'common/wand', 'common/spad', 'common/leather-armor', 'common/robe',
        'common/boots', 'common/helmet', 'common/gloves',
      ],
    },
    chat: { chance: 0.03, lines: ['法器這東西，順手比貴重要緊。', '光劍貴是貴，可砍起來真利索。'] },
    ask: {
      '法器|兵器|裝備': '鐵劍、鋼刀、牛皮鞭、齊眉棍、鋼槍、指虎、魔導杖都有；皮甲、道袍、靴子、鐵盔、手套也齊。',
      '光劍|spad': '那柄騎士光劍是從星港流過來的稀罕貨，價錢不便宜，可威力實打實。',
      '拍賣|靈石': '太南小會拍賣台上常有好東西，不過散修們口袋深淺不一，量力而為。',
    },
  },
  'kuixing-shopkeeper': {
    name: '魁星島掌櫃 余四海', title: '魁星島坊市藥鋪', ids: ['yu-sihai', 'kuixing-shopkeeper', '余四海', '魁星島掌櫃'],
    desc: '余四海在魁星島港口邊開了間藥鋪，鬍子被海風吹得花白，說起亂星海的妖獸與丹藥卻頭頭是道。',
    gender: 'male', level: 48, flags: ['shopkeeper', 'nokill'],
    skills: { unarmed: 48, force: 48, dodge: 36, parry: 36 },
    shop: { sells: ['lingcao', 'lingcao-100', 'common/zhuji-pill', 'common/salve', 'common/jing-pill', 'common/neili-pill', 'common/dry-ration', 'common/waterskin'] },
    chat: { chance: 0.03, lines: ['海口風大，靈草要趁新鮮用。', '百年靈草配築基丹，亂星海散修的老規矩了。'] },
    ask: {
      '丹藥|藥鋪|買賣': '築基丹、百年靈草、金創藥、養精丹、回氣丹、乾糧與水袋都有；出海前記得備齊。',
      '亂星海|外星海': '魁星島是亂星海西邊最大的坊市島；往東可去妙音門與天星城，往北經神手谷回太南小會。',
      '妖丹|妖獸': '外星海妖獸的妖丹品質極高，可也最要命；沒點修為就別往深處去。',
    },
  },
  'tianxing-shopkeeper': {
    name: '天星城掌櫃 沈萬通', title: '天星城星輝閣', ids: ['shen-wantong', 'tianxing-shopkeeper', '沈萬通', '天星城掌櫃'],
    desc: '沈萬通在天星城開了間星輝閣，賣的是百年千年靈草與各階突破丹藥；櫃檯後擺著一面星盤，據說他背後有星宮的門路。',
    gender: 'male', level: 49, flags: ['shopkeeper', 'nokill'],
    skills: { unarmed: 49, force: 49, dodge: 38, parry: 38 },
    shop: { sells: ['lingcao-100', 'lingcao-1000', 'common/zhuji-pill', 'common/jindan-pill', 'common/salve', 'common/neili-pill', 'common/jing-pill'] },
    chat: { chance: 0.03, lines: ['星輝閣的靈草，都是掌天瓶綠液催熟的上品。', '突破之前備好丹藥，別在關口上冒險。'] },
    ask: {
      '靈草|丹藥|買賣': '百年、千年靈草，築基丹、凝金丹與療傷丹藥都有；價錢不便宜，可貨真價實。',
      '天星宮|聖山': '天星宮就在聖山之上，天星雙聖難得一見；你若想求見，先問問凌玉靈道友。',
      '虛天殿|外星海': '虛天殿在外星海深處，鬼霧重重；沒有結丹以上的修為，最好別去湊熱鬧。',
    },
  },
  'dajin-shopkeeper': {
    name: '大晉坊市掌櫃 晉三爺', title: '大晉皇城丹藥街', ids: ['jin-sanye', 'dajin-shopkeeper', '晉三爺', '大晉坊市掌櫃'],
    desc: '晉三爺站在大晉皇城丹藥街最大的鋪面裡，一身華服、指上戴著三枚儲物戒；據說他連陰羅宗的生意都敢做。',
    gender: 'male', level: 49, flags: ['shopkeeper', 'nokill'],
    skills: { unarmed: 49, force: 49, dodge: 40, parry: 40 },
    shop: { sells: ['lingcao-100', 'lingcao-1000', 'common/zhuji-pill', 'common/jindan-pill', 'common/yuanying-fruit', 'common/salve', 'common/neili-pill'] },
    chat: { chance: 0.03, lines: ['大晉皇城坊市，只有你想不到的，沒有買不到的。', '元嬰果？有眼光，一顆可不便宜。'] },
    ask: {
      '丹藥|丹藥街|買賣': '靈草、築基丹、凝金丹、元嬰果、療傷丹藥應有盡有，只要有靈石，什麼都好說。',
      '大晉|皇城': '大晉皇城比天南繁華百倍，可暗地裡陰羅宗與天魔宗的眼線也不少，錢財別露白。',
      '墜魔谷|崑吾山': '墜魔谷靈燭果林往西可去，崑吾山鑄靈堂在陰羅宗分壇東邊；那裡的妖獸可不是練氣修士能碰的。',
    },
  },
};
Object.assign(zoneData.npcs, SHOP_NPCS);
for (const [roomId, npcIds] of Object.entries({
  'tainan-market': ['tainan-shopkeeper', 'tainan-smith'],
  'kuixing-isle': ['kuixing-shopkeeper'],
  'tianxing-city': ['tianxing-shopkeeper'],
  'dajin-market': ['dajin-shopkeeper'],
})) {
  for (const npc of npcIds) zoneData.rooms[roomId].spawns.push({ npc, max: 1 });
}

// 每個 5 級區間都有一隻不主動攻擊、可練功的普通妖獸（v21 世界練功帶檢查）。
// 依原著板塊分區棲息在非安全區房間（天南 L180–350、亂星海 L355–700、大晉 L705–1110），
// 不再全塞進入口 safe 房；各板塊有對應的妖獸名稱與材料掉落。
const TRAIN_REGIONS = [
  {
    from: 180, to: 350,
    rooms: ['shenshou-valley', 'huangfeng-hall', 'baicao-garden', 'yuelu-hall', 'blood-woods', 'blood-palace'],
    beasts: ['灰毛妖兔', '赤睛妖狼', '血玉蜘蛛', '鐵背妖豬', '青鱗毒蟒', '金背妖螂'],
    drops: [
      { item: 'lingcao', chance: 0.35 }, { item: 'matured-herb', chance: 0.1 },
      { item: 'common/salve', chance: 0.15 }, { item: 'common/neili-pill', chance: 0.08 },
    ],
  },
  {
    from: 355, to: 700,
    rooms: ['tianxing-teleport', 'shengshan-foot', 'yuancishan-hall', 'nixing-camp', 'outer-sea', 'fengxi-cave', 'xutian-mist', 'xutian-treasure'],
    beasts: ['黑鱗海獸', '雷紋電鰻', '玄甲海龜', '寒潭冰蟾', '妖丹海蛇', '魔音水母', '碧眼海猴', '鐵甲蟹將'],
    drops: [
      { item: 'lingcao', chance: 0.25 }, { item: 'matured-herb', chance: 0.25 }, { item: 'lingcao-100', chance: 0.05 },
      { item: 'common/salve', chance: 0.1 }, { item: 'common/neili-pill', chance: 0.15 },
    ],
  },
  {
    from: 705, to: 1110,
    rooms: ['zhuimo-woods', 'zhuimo-array', 'yinluo-altar', 'kunwu-forge', 'kunwu-tower'],
    beasts: ['陰風魔狼', '金背妖螂', '紫紋毒蠍', '鐵甲魔猿', '妖蛟', '上古妖獸'],
    drops: [
      { item: 'matured-herb', chance: 0.3 }, { item: 'lingcao-100', chance: 0.15 }, { item: 'lingcao-1000', chance: 0.02 },
      { item: 'common/salve', chance: 0.1 }, { item: 'common/neili-pill', chance: 0.2 },
    ],
  },
];

function addTrainingMonsters(zone) {
  for (const region of TRAIN_REGIONS) {
    const levels = [];
    for (let level = region.from; level <= region.to; level += 5) levels.push(level);
    // 連續 5 級帶平均分給板塊內的房間：每間房棲息一段連續等級，玩家隨等級往板塊深處走。
    const perRoom = Math.ceil(levels.length / region.rooms.length);
    levels.forEach((level, i) => {
      const room = zone.rooms[region.rooms[Math.min(region.rooms.length - 1, Math.floor(i / perRoom))]];
      if (!room) return;
      const beast = region.beasts[i % region.beasts.length];
      const key = `wild-${level}`;
      zone.npcs[key] = {
        name: `靈獸·${beast}·${level}`, gender: 'none', level, kind: 'npc', flags: ['animal'],
        desc: `棲息於「${room.name}」一帶的${beast}，修為約 ${level} 級；性情溫馴、不主動傷人，適合練功。`,
        skills: { force: level, unarmed: level, dodge: level, parry: level },
        abilities: [
          { name: `靈獸撲擊·${level}`, kind: 'damage', mult: 2.1, chance: 0.15, msg: `$N低吼一聲，一記「靈獸撲擊」直取$n的$l！` },
          { name: `靈獸威壓·${level}`, kind: 'busy', rounds: 2, chance: 0.1, msg: `$N周身妖氣一放，「靈獸威壓」逼得$n一時難以動彈！` },
        ],
        attackMsgs: [`$N猛撲而上，利爪抓向$n的$l！`, `$N張口噴出一道妖光，直取$n的$l！`, `$N甩尾橫掃，擊向$n的$l！`],
        drops: region.drops.map((d) => ({ ...d })),
        chat: { chance: 0.004, lines: [`*${beast}低鳴一聲，似乎在打量來人。`] },
      };
      (room.spawns ||= []).push({ npc: key, max: 1 });
    });
  }
}
addTrainingMonsters(zoneData);
installFanrenLairs(zoneData);

installFanrenArts(zoneData);
// 補足故事／系統可能用到的藥草別名與數量型物品（item spawn 同 id 會自動疊加）。
zoneData.items['lingcao'] ||= { name: '未催熟靈草', ids: ['lingcao', '未催熟靈草'], unit: '株', type: 'misc', value: 300, weight: 1, desc: '一株尚未成熟的靈草。' };
zoneData.items['matured-herb'] ||= { name: '成熟靈草', ids: ['matured-herb', '成熟靈草'], unit: '株', type: 'misc', value: 1200, weight: 1, desc: '自然成熟的靈草。' };

// 把 zone 的房間掛到門派 home；門派／掌門／模擬玩家資料見 fanren-sects.js。
applyFanrenStoriesBridge(zoneData);

export default zoneData;

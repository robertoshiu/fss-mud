// 凡人修仙・人界篇的靈獸棲地：原本練功靈獸全擠在主線房間裡（一間最多 20 個角色），
// 這裡在主線房間的上下層各開一間棲地，把多出來的靈獸移過去，主線房間最多留 8 個角色。
// 下層的亂星海一線、墜魔谷與陰羅宗兩側彼此相通，練功時不必回主線房間繞路。

export const MAX_RESIDENTS = 8;

// [母房間, 方向, 本地 id, 名稱, 描述, { 細節 }]
const LAIRS = [
  ['huangfeng-hall', 'up', 'hf-ridge', '黃楓谷・後山獸欄', '執事堂後的山腰圍著一圈舊木欄，是外門弟子看管靈獸的地方。木欄早就關不住牠們了，欄外的草地被踩得平平整整，幾隻靈獸懶洋洋地曬著太陽，看見來人也只是抬一抬眼皮。', { '木欄|草地': '木欄上刻著輪值弟子的名字，最後一個名字後面寫著「跑了」。' }],
  ['blood-woods', 'down', 'blood-hollow', '血色禁地・腐葉窪', '林地低處積著厚厚一層暗紅腐葉，踩下去會滲出帶鐵鏽味的水。樹根盤成一個個天然的窩，窩裡鋪著細軟的獸毛，還帶著體溫，四周卻聽不見半點聲響。', { '腐葉|樹根': '樹根上有一排整齊的抓痕，是在磨爪子。' }],
  ['tianxing-teleport', 'down', 'sea-1', '傳送廳下・潮汐水廊', '傳送廳底下是一條浸在海水裡的石廊，潮水按時漲落，牆上留著一圈圈鹽白的水線。幽藍的光從廊外透進來，照出幾道緩緩游過的影子。', { '水線|石廊': '最高的那道水線比你的頭頂還高。' }],
  ['shengshan-foot', 'down', 'sea-2', '聖山地脈海穴', '聖山的根部直插海底，在這裡空出一座巨大的海穴。靈氣從石縫裡滲出來，聚成一顆顆氣泡往上浮，海獸們便守在氣泡旁邊，一口一口地吞食。', { '氣泡|石縫': '氣泡破開時有淡淡的檀香味，和聖山上的香火是同一種。' }],
  ['yuancishan-hall', 'down', 'sea-3', '元磁海溝', '元磁之力在海溝裡格外紊亂，沙粒懸在水中排成一條條弧線，指南的法器到這裡只會不停打轉。溝底散落著被吸下來的飛劍，劍尖全都指著同一處。', { '飛劍|沙粒': '飛劍的主人大概都是御劍經過時，忽然往下掉的。' }],
  ['nixing-camp', 'down', 'sea-4', '暗樁水牢', '逆星盟在暗樁底下挖了一座水牢，鐵柵已經鏽斷，關的人早就不在了。海獸從缺口游進來安了家，牢房的石床成了牠們打盹的地方。', { '鐵柵|石床': '石床邊的牆上刻著計日的正字，刻到第三十七個就停了。' }],
  ['outer-sea', 'down', 'sea-5', '外星海・無光層', '沉到這個深度，海水黑得像墨，只有海獸身上的磷光偶爾劃過。水壓讓人胸口發悶，遠處傳來一聲長長的低鳴，整片海都跟著震了一下。', { '磷光|低鳴': '磷光排成一線時，是有東西正張開嘴。' }],
  ['fengxi-cave', 'down', 'sea-6', '風希洞府・妖丹池', '洞府底下有一方溫熱的池子，池水泛著金光，是歷年妖修吐納殘留的丹氣所化。海獸輪流下池浸泡，彼此之間倒也守著先來後到的規矩。', { '池水|金光': '伸手入池，指尖一陣酥麻，像被很小的雷輕輕咬了一下。' }],
  ['xutian-mist', 'down', 'sea-7', '虛天殿・鬼霧下層', '霧氣在這裡濃得像水，上下左右都分不清。偶爾能摸到殿基的石柱，柱身刻著勸人回頭的古篆，下面卻疊著許多後來人的劍痕，沒有一個人聽勸。', { '古篆|石柱': '古篆寫的是：「再往前，寶物看你，不是你看寶物。」' }],
  ['xutian-treasure', 'down', 'sea-8', '虛天殿・藏寶地宮', '寶光閣下還有一層地宮，寶箱東倒西歪，蓋子全開著，裡面空空如也。守殿的妖獸在空箱之間築了窩，拿金絲錦緞墊著睡，看起來比寶物的主人過得還好。', { '寶箱|錦緞': '其中一個寶箱的底板是新的，敲起來也是實心的。' }],
  ['zhuimo-woods', 'down', 'demon-d1', '墜魔谷・靈燭根窟', '靈燭果樹的根在地下織成一座迷宮，根鬚末端結著米粒大的光點，把洞窟照得像點滿了燈。妖獸順著根道來去，對這裡的每個轉彎都比你熟。', { '根鬚|光點': '光點是還沒長成的果實，摘下來就滅了。' }],
  ['zhuimo-woods', 'up', 'demon-u1', '墜魔谷・枯枝巢', '高處的枯枝被妖獸折來搭成一座座巨巢，層層疊疊地架在樹冠間。谷風吹過時整片樹冠一起搖晃，腳下的枝條吱呀作響，像踩在一艘很老的船上。', { '巨巢|枯枝': '巢裡墊著道袍碎片，不同宗門的都有。' }],
  ['zhuimo-array', 'down', 'demon-d2', '墜魔谷・陣基裂窟', '上古傳送陣的陣基從中裂開，露出底下的空洞。殘存的陣紋每隔一陣就亮一次，把洞裡的妖獸照得忽隱忽現，有幾隻看上去並不屬於這個時代。', { '陣紋|陣基': '陣紋亮起時，有一瞬間能看見另一頭的天空。' }],
  ['zhuimo-array', 'up', 'demon-u2', '墜魔谷・斷崖風口', '傳送陣上方是一處迎風的斷崖，谷裡的魔氣到這裡被吹散，難得能看見一線天光。妖獸喜歡趴在崖邊吹風，尾巴垂在崖外，一搖一晃。', { '天光|斷崖': '崖邊的石頭被磨得又圓又亮，都是趴出來的。' }],
  ['yinluo-altar', 'down', 'yin-d1', '陰羅宗・養屍地窖', '分壇底下的地窖排滿豎立的石棺，棺蓋半掩，裡頭卻空著。陰羅宗的人撤走之後，妖獸循著陰氣搬了進來，一獸一棺，睡得十分安穩。', { '石棺|棺蓋': '有一具棺材的蓋子是從裡面推開的。' }],
  ['yinluo-altar', 'up', 'yin-u1', '陰羅宗・招魂塔台', '塔台上豎著一圈招魂幡，幡面破破爛爛，仍在無風的時候自己飄動。從這裡望出去，整座坊市的燈火像一盤散落的棋子，妖獸蹲在幡下，影子拉得很長。', { '招魂幡|燈火': '幡上的名字被劃掉了大半，剩下的幾個還很新。' }],
  ['kunwu-forge', 'down', 'yin-d2', '崑吾山・廢爐坑', '鑄靈堂燒廢的爐渣都倒在這個坑裡，積了幾千年，堆成一座黑色的小山。渣堆深處還有餘溫，妖獸刨開表層鑽進去取暖，只露出一雙雙發亮的眼睛。', { '爐渣|小山': '爐渣裡嵌著一小截劍胎，已經長出了自己的紋路。' }],
  ['kunwu-forge', 'up', 'yin-u2', '崑吾山・試劍崖', '鑄好的靈劍都要拿到這裡試鋒，崖壁被削得一層一層，像翻開的書頁。如今再沒有新劍可試，妖獸把崖上的平台一格一格地分了，各據一層。', { '崖壁|書頁': '最平整的一面上刻著劍的名字，每一把都只留下名字。' }],
  ['kunwu-tower', 'up', 'yin-u3', '封魔塔外・雲海台', '封魔塔頂之外懸著一座白玉雲台，欄杆斷了幾處，雲海在腳下緩緩流動。塔裡封著的東西偶爾翻一個身，整座雲台便輕輕一沉，妖獸們早已見怪不怪。', { '雲海|欄杆': '斷掉的欄杆是從外面撞斷的。' }],
];

// 棲地之間的通道：[甲, 方向, 乙]
const LINKS = [
  ['sea-1', 'east', 'sea-2'], ['sea-2', 'east', 'sea-3'], ['sea-3', 'east', 'sea-4'], ['sea-4', 'east', 'sea-5'],
  ['sea-5', 'east', 'sea-6'], ['sea-6', 'east', 'sea-7'], ['sea-7', 'east', 'sea-8'],
  ['demon-d1', 'east', 'demon-d2'], ['demon-u1', 'east', 'demon-u2'],
  ['yin-d1', 'east', 'yin-d2'], ['yin-u1', 'east', 'yin-u2'], ['yin-u2', 'north', 'yin-u3'],
];
const OPP = { up: 'down', down: 'up', east: 'west', north: 'south' };

export function installFanrenLairs(zone) {
  if (zone.rooms['sea-1']) return;
  const byParent = new Map();
  for (const [parent, dir, id, name, desc, details] of LAIRS) {
    const room = zone.rooms[parent];
    room.exits = { ...room.exits, [dir]: id };
    zone.rooms[id] = { name, desc, details, exits: { [OPP[dir]]: parent }, flags: ['mortal_thin', 'nomh', 'training'], spawns: [] };
    if (!byParent.has(parent)) byParent.set(parent, []);
    byParent.get(parent).push(id);
  }
  for (const [a, dir, b] of LINKS) {
    zone.rooms[a].exits[dir] = b;
    zone.rooms[b].exits[OPP[dir]] = a;
  }
  for (const [parent, lairs] of byParent) {
    const room = zone.rooms[parent];
    const isWild = (s) => /^wild-\d+$/.test(s.npc || '');
    const wild = room.spawns.filter(isWild);
    const others = room.spawns.filter((s) => !isWild(s));
    const residents = others.filter((s) => s.npc).reduce((n, s) => n + (s.max || 1), 0);
    const keep = Math.max(0, MAX_RESIDENTS - residents);
    // 封魔塔頂留最強的幾隻（通往飛昇的最後一段），其他房間留最弱的，越深入越強
    const stay = parent === 'kunwu-tower' ? wild.slice(wild.length - keep) : wild.slice(0, keep);
    const move = wild.filter((s) => !stay.includes(s));
    room.spawns = [...others, ...stay];
    const per = Math.ceil(move.length / lairs.length);
    lairs.forEach((id, i) => { zone.rooms[id].spawns = move.slice(i * per, (i + 1) * per); });
  }
}

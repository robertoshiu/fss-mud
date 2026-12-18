// 《凡人修仙傳・人界篇》三大主線＋《小極宮空間裂隙》終章（v97）。由 fanren-world.js 末尾套用。
// 只補缺失物品與故事；不覆蓋 A 已建 NPC／房間／物品定義。

const FALLBACK_ITEMS = {
  'xu-tian-ding': {
    name: '虛天鼎', ids: ['xu tian ding', 'xutian ding', '虛天鼎'], unit: '尊', type: 'misc', value: 260000, weight: 30,
    desc: '昔年虛天真人遺留的通天靈寶，鼎身古樸、內蘊虛天火；能煉丹、能困敵，亦能鎮壓空間裂隙。爭奪虛天鼎，是外星海與天南修士翻臉的開端。',
  },
  'ganlan-bingyan': {
    name: '乾藍冰焰', ids: ['ganlan bingyan', 'dry blue ice flame', '乾藍冰焰', '乾藍冰燄'], unit: '縷', type: 'misc', value: 200000, weight: 1,
    desc: '虛天鼎中孕育的極寒靈焰，色作深藍，觸物成冰；對陰寒功法與煉器皆有莫大助益。',
  },
  'fenglei-chi': {
    name: '風雷翅', ids: ['fenglei chi', 'wind thunder wings', '風雷翅'], unit: '對', type: 'misc', value: 220000, weight: 2,
    desc: '風希妖王以本命翎羽煉成的飛行法寶，展翅時風雷齊鳴，瞬息千里；雖被奪來，翎羽上仍殘留妖王的桀驁氣息。',
  },
  'yuanci-shenguang-jade': {
    name: '元磁神光玉簡', ids: ['yuanci jade', 'yuanci shenguang jade', '元磁神光玉簡', '元磁玉簡'], unit: '枚', type: 'misc', value: 240000, weight: 1,
    desc: '記載元磁神光修練法門的玉簡，玉質沉重、隱泛五色磁光；須以五行靈物輔助，方可化解五行反噬。',
  },
  'wuxing-zhibao': {
    name: '五行至寶', ids: ['wuxing zhibao', 'five element treasures', '五行至寶'], unit: '份', type: 'misc', value: 210000, weight: 3,
    desc: '金、木、水、火、土五行靈物匯聚而成的至寶，靈氣彼此牽引；是修成元磁神光、穩住星宮空間的關鍵。',
  },
  'wuse-kongque-xue': {
    name: '五色孔雀真血殘片', ids: ['wuse kongque xue', 'five color peacock blood', '五色孔雀真血殘片', '孔雀真血'], unit: '片', type: 'misc', value: 190000, weight: 1,
    desc: '五色孔雀隕落後留下的真血殘片，五色靈光流轉不息；傳聞能洗鍊五行靈根、壓制元磁反噬。',
  },
  'feisheng-jade': {
    name: '飛昇玉簡', ids: ['feisheng jade', 'ascension jade', '飛昇玉簡', '飛升玉簡'], unit: '枚', type: 'misc', value: 300000, weight: 1,
    desc: '小極宮空間裂隙中流出的飛昇玉簡，內含通往靈界的空間座標與破界之法；持此玉簡者，方有資格踏入化神之後的飛昇之路。',
  },
  'zhenling-gu-yu': {
    name: '真靈古羽', ids: ['zhenling feather', 'true spirit feather', '真靈古羽'], unit: '根', type: 'misc', value: 180000, weight: 1,
    desc: '真靈級妖獸遺落的古羽，羽色黯淡卻蘊著一絲真靈血脈；可用於煉器、煉丹，亦是天南三大修士爭相收藏的奇物。',
  },
  'jingxue-canpian': {
    name: '精血殘片', ids: ['jingxue canpian', 'blood essence fragment', '精血殘片'], unit: '片', type: 'misc', value: 170000, weight: 1,
    desc: '古修士精血凝成的殘片，其中殘存著些許化神層次的威壓；煉化得當，可助突破瓶頸。',
  },
  'tiansha-moshi-core': {
    name: '天煞魔屍核心', ids: ['tiansha moshi core', 'tiansha core', '天煞魔屍核心', '天煞核心'], unit: '枚', type: 'misc', value: 250000, weight: 2,
    desc: '天煞魔屍體內凝成的核心，煞氣與電光交織；乾老魔曾想藉此煉成第二元嬰，如今反成眾修士爭奪的凶物。',
  },
};

export function applyFanrenStories(zone) {
  if (!zone || typeof zone !== 'object') return zone;
  zone.items ||= {};
  for (const [k, it] of Object.entries(FALLBACK_ITEMS)) if (!zone.items[k]) zone.items[k] = it;
  zone.stories ||= [];

  const has = (id) => zone.stories.some((s) => s && s.id === id);
  const add = (st) => { if (!has(st.id)) zone.stories.push(st); };

  add({
    id: 'w-fanren-xutian',
    title: '爭奪虛天鼎・外星海奪翅',
    giver: 'w-fanren-human/ziling-xianzi',
    topic: '虛天鼎|外星海|奪翅|魁星島',
    min: 550,
    levels: '550–840',
    requires: [],
    intro: '紫靈仙子立於魁星島海崖，海風拂動素白衣袂：「虛天鼎現世，天南與外星海各路人馬都盯上了它。虛天殿中極陰祖師、玄骨上人、萬天明與蠻鬍子各懷鬼胎；你若肯助我奪鼎，日後外星海奪翅、甚至飛昇之路，我都記你一份人情。」',
    steps: [
      {
        title: '魁星島結盟', desc: '在魁星島向紫靈仙子詢問虛天鼎與結盟之事（ask 紫靈仙子 about 虛天鼎）。',
        goal: { type: 'ask', npc: 'w-fanren-human/ziling-xianzi', topic: '魁星島|結盟|虛天鼎' },
        done: '紫靈仙子微微頷首：「虛天殿開啟在即。你先去天星城內殿，尋凌玉靈道友問明情報；她在星宮與外星海之間人脈最廣。」',
        reward: { exp: 260000, pot: 60000, gold: 80000 },
      },
      {
        title: '天星城內殿情報', desc: '前往天星城內殿，向凌玉靈打聽虛天殿與外星海的情報。',
        goal: { type: 'ask', npc: 'w-fanren-human/ling-yuling', topic: '天星城|內殿|情報|虛天鼎' },
        done: '凌玉靈將一枚玉簡推到你面前：「虛天殿外有虛天迷霧，殿中四老各據一方；他們表面上合作，暗地裡都想獨吞虛天鼎與乾藍冰焰。你千萬小心。」',
        reward: { exp: 260000, pot: 60000, gold: 80000 },
      },
      {
        title: '闖入虛天迷霧', desc: '前往虛天迷霧，穿過迷霧進入虛天殿。',
        goal: { type: 'enter', room: 'w-fanren-human/xutian-mist' },
        done: '虛天迷霧翻湧如海，尋常修士一入其中便會迷失方位；你依著凌玉靈的指引，終於看見霧中那座懸浮的虛天殿。',
        reward: { exp: 180000, pot: 40000, gold: 50000 },
      },
      {
        title: '踏入虛天殿', desc: '穿過虛天迷霧，踏入虛天殿寶庫深處。',
        goal: { type: 'enter', room: 'w-fanren-human/xutian-treasure' },
        done: '殿門轟然洞開，虛天鼎的威壓撲面而來。四道強橫氣息自殿內四角升起：極陰祖師、玄骨上人、萬天明、蠻鬍子，個個都是活了數百年的老怪物。',
        reward: { exp: 180000, pot: 40000, gold: 50000 },
      },
      {
        title: '極陰祖師的寒焰', desc: '在虛天殿中擊退極陰祖師的攔阻（duel 或 fight）。',
        goal: { type: 'duel', target: 'w-fanren-human/jiyin-zushi', count: 1 },
        done: '極陰祖師的寒焰被生生打散，他怪笑一聲退入暗處：「小輩，虛天鼎可沒那麼好拿！」',
        reward: { exp: 320000, pot: 70000, gold: 90000 },
      },
      {
        title: '玄骨上人的傀儡', desc: '擊退玄骨上人與其傀儡。',
        goal: { type: 'duel', target: 'w-fanren-human/xuan-gu', count: 1 },
        done: '玄骨上人的骨傀儡碎了一地，他面色鐵青地收手：「老夫記住你了。」',
        reward: { exp: 320000, pot: 70000, gold: 90000 },
      },
      {
        title: '萬天明的算計', desc: '擊退萬天明。',
        goal: { type: 'duel', target: 'w-fanren-human/wan-tianming', count: 1 },
        done: '萬天明拂袖後退，眼中閃過一絲陰狠；他的算計落空，虛天鼎已近在咫尺。',
        reward: { exp: 320000, pot: 70000, gold: 90000 },
      },
      {
        title: '蠻鬍子的蠻力', desc: '擊退蠻鬍子。',
        goal: { type: 'duel', target: 'w-fanren-human/man-huzi', count: 1 },
        done: '蠻鬍子罵罵咧咧地退開，卻也不敢再上前；虛天殿中再無人能阻你取鼎。',
        reward: { exp: 340000, pot: 80000, gold: 100000 },
      },
      {
        title: '收取虛天鼎', desc: '取得虛天鼎（collect 虛天鼎）。',
        goal: { type: 'collect', item: 'w-fanren-human/xu-tian-ding', count: 1 },
        done: '虛天鼎落入掌心，鼎身微微一震，虛天火自鼎口一閃而逝；這件通天靈寶，終於認了你為主。',
        reward: { exp: 260000, pot: 60000, gold: 80000 },
      },
      {
        title: '收取乾藍冰焰', desc: '收取虛天鼎中孕育的乾藍冰焰。',
        goal: { type: 'collect', item: 'w-fanren-human/ganlan-bingyan', count: 1 },
        done: '一縷深藍冰焰自鼎腹升起，被你收入玉瓶；寒氣透瓶而出，連虛天殿的石壁都結了一層薄霜。',
        reward: { exp: 260000, pot: 60000, gold: 80000 },
      },
      {
        title: '遠赴外星海', desc: '前往外星海，追尋風雷翅的下落。',
        goal: { type: 'enter', room: 'w-fanren-human/outer-sea' },
        done: '外星海一望無際，海風中帶著腥鹹與妖氣。紫靈仙子說過，風雷翅在風希妖王手中；而海面之下，還有毒蛟與龜妖盤踞。',
        reward: { exp: 180000, pot: 40000, gold: 50000 },
      },
      {
        title: '斬毒蛟', desc: '在外星海斬殺攔路的毒蛟。',
        goal: { type: 'kill', target: 'w-fanren-human/dujiao', count: 1 },
        done: '毒蛟的毒霧被海風吹散，龐大身軀沉入海底；海面翻湧的血色久久不散。',
        reward: { exp: 300000, pot: 70000, gold: 85000 },
      },
      {
        title: '斬龜妖', desc: '斬殺盤踞外星海的龜妖。',
        goal: { type: 'kill', target: 'w-fanren-human/guiyao', count: 1 },
        done: '龜妖的甲殼碎成數塊，妖丹滾落水中；你順手收起妖丹，繼續向風希妖王的洞府前行。',
        reward: { exp: 300000, pot: 70000, gold: 85000 },
      },
      {
        title: '風希妖王', desc: '與風希妖王交手，奪取風雷翅。',
        goal: { type: 'duel', target: 'w-fanren-human/feng-xi', count: 1 },
        done: '風希妖王振翅後退，翎羽紛落：「風雷翅便讓你帶走，可別忘了，這是本王的東西！」',
        reward: { exp: 380000, pot: 90000, gold: 110000 },
      },
      {
        title: '收取風雷翅', desc: '取得風雷翅。',
        goal: { type: 'collect', item: 'w-fanren-human/fenglei-chi', count: 1 },
        done: '風雷翅入手，翎羽上殘存的風雷之力一震，似要帶你破空而去；你連忙以真氣壓住，將其收入儲物袋。',
        reward: { exp: 260000, pot: 60000, gold: 80000 },
      },
      {
        title: '向紫靈仙子覆命', desc: '回魁星島向紫靈仙子覆命（ask 紫靈仙子 about 覆命）。',
        goal: { type: 'ask', npc: 'w-fanren-human/ziling-xianzi', topic: '覆命|奪鼎|虛天鼎' },
        done: '紫靈仙子接過虛天鼎，眼中閃過一絲驚異與讚許：「虛天鼎、乾藍冰焰、風雷翅都齊了。這份人情，我記下了。」',
        reward: { exp: 300000, pot: 80000, gold: 100000 },
      },
      {
        title: '向凌玉靈覆命', desc: '向凌玉靈說明外星海奪翅的結果（ask 凌玉靈 about 覆命）。',
        goal: { type: 'ask', npc: 'w-fanren-human/ling-yuling', topic: '覆命|奪翅|外星海' },
        done: '凌玉靈聽完，輕輕拍手：「虛天鼎主，果然是你。星宮那邊也該準備下一步了——元磁神光，你可有興趣？」',
        reward: { exp: 320000, pot: 80000, gold: 100000, title: '虛天奪鼎', items: ['w-fanren-human/zhenling-gu-yu', 'w-fanren-human/jingxue-canpian'] },
      },
    ],
    finale: '虛天鼎的威壓漸漸收斂，外星海重歸平靜。紫靈仙子與凌玉靈並肩立於魁星島崖上，望著遠方星宮的方向；一場更大的風暴，正在星海深處醞釀。',
    thanks: '紫靈仙子將一枚真靈古羽放入你掌心：「往後的路，比虛天殿更凶險；可別死在半路上。」',
  });

  add({
    id: 'w-fanren-yuanci',
    title: '修煉元磁神光・星宮逆星大戰',
    giver: 'w-fanren-human/ling-yuling',
    topic: '元磁神光|星宮|逆星|六道極聖',
    min: 750,
    levels: '750–990',
    requires: ['w-fanren-xutian'],
    intro: '凌玉靈在星宮外殿等候多時，神色凝重：「元磁神光乃星宮不傳之秘，欲修此功，須以五行至寶為引。六道極聖已率眾逼上聖山，逆星大戰一觸即發；你若能助星宮渡過此劫，我便將元磁神光玉簡交給你。」',
    steps: [
      {
        title: '星宮之約', desc: '向凌玉靈詢問元磁神光與星宮逆星大戰。',
        goal: { type: 'ask', npc: 'w-fanren-human/ling-yuling', topic: '元磁神光|星宮|逆星' },
        done: '凌玉靈道：「天星雙聖鎮守聖山，六道極聖已至山腳。你先去見兩位聖者，聽他們安排。」',
        reward: { exp: 360000, pot: 90000, gold: 110000 },
      },
      {
        title: '天星雙聖', desc: '向天星雙聖請教元磁神光與聖山戰局。',
        goal: { type: 'ask', npc: 'w-fanren-human/tianxing-shuangsheng', topic: '星宮|逆星|元磁神光' },
        done: '天星雙聖一高一矮，齊聲道：「六道極聖修的是逆星之力，正克制星宮功法。你若要修元磁神光，須先集五行至寶，再以五色孔雀真血化解反噬。」',
        reward: { exp: 360000, pot: 90000, gold: 110000 },
      },
      {
        title: '聖山腳下', desc: '向凌玉靈問明聖山腳下的戰況。',
        goal: { type: 'ask', npc: 'w-fanren-human/ling-yuling', topic: '聖山|星宮|逆星' },
        done: '凌玉靈指向聖山腳下那片黑雲：「六道極聖就在那裡。你此去務必小心，天星雙聖會在山頂為你壓陣。」',
        reward: { exp: 360000, pot: 90000, gold: 110000 },
      },
      {
        title: '抵達聖山腳', desc: '趕赴聖山腳下，直面六道極聖。',
        goal: { type: 'enter', room: 'w-fanren-human/shengshan-foot' },
        done: '聖山腳下靈氣紊亂，六道極聖周身逆星之力如潮水般翻湧；他一見你來，冷笑出聲：「星宮沒人了嗎？竟派你這樣的小輩來送死。」',
        reward: { exp: 220000, pot: 50000, gold: 70000 },
      },
      {
        title: '逆星之戰', desc: '與六道極聖一戰，擊退逆星之力。',
        goal: { type: 'duel', target: 'w-fanren-human/liudao-jisheng', count: 1 },
        done: '六道極聖的逆星之力被你硬生生震散，他踉蹌後退，眼中滿是不可置信：「元磁神光……你竟真的練成了？」',
        reward: { exp: 520000, pot: 130000, gold: 160000 },
      },
      {
        title: '取得元磁神光玉簡', desc: '取得元磁神光玉簡。',
        goal: { type: 'collect', item: 'w-fanren-human/yuanci-shenguang-jade', count: 1 },
        done: '元磁神光玉簡落入手中，沉重異常，隱泛五色磁光；玉簡中記載的法門晦澀深奧，卻與你體內真氣隱隱呼應。',
        reward: { exp: 320000, pot: 80000, gold: 100000 },
      },
      {
        title: '集齊五行至寶', desc: '取得五行至寶。',
        goal: { type: 'collect', item: 'w-fanren-human/wuxing-zhibao', count: 1 },
        done: '金木水火土五行靈物在你掌中流轉，彼此牽引，化作一團五色靈光；元磁神光的修練，終於有了根基。',
        reward: { exp: 320000, pot: 80000, gold: 100000 },
      },
      {
        title: '五色孔雀真血', desc: '取得五色孔雀真血殘片。',
        goal: { type: 'collect', item: 'w-fanren-human/wuse-kongque-xue', count: 1 },
        done: '五色孔雀真血殘片入手，五色靈光自碎片中溢出，與五行至寶相互呼應；有了它，五行反噬便不再是死局。',
        reward: { exp: 320000, pot: 80000, gold: 100000 },
      },
      {
        title: '化解五行反噬', desc: '向天星雙聖請教化解五行反噬之法。',
        goal: { type: 'ask', npc: 'w-fanren-human/tianxing-shuangsheng', topic: '五行反噬|化解|元磁' },
        done: '天星雙聖並指點在你眉心：「以五色孔雀真血為引，五行至寶為輔，元磁神光自可大成。記住，元磁之力貴在『衡』，不在『強』。」',
        reward: { exp: 360000, pot: 90000, gold: 110000 },
      },
      {
        title: '向凌玉靈覆命', desc: '向凌玉靈說明星宮之戰的結果。',
        goal: { type: 'ask', npc: 'w-fanren-human/ling-yuling', topic: '覆命|星宮|元磁' },
        done: '凌玉靈看著你周身流轉的元磁神光，微微笑道：「從今日起，你便是我星宮客卿。天南三大修士那邊，或許也該去會一會了。」',
        reward: { exp: 380000, pot: 100000, gold: 120000 },
      },
      {
        title: '向紫靈仙子覆命', desc: '向紫靈仙子報平安，並請教下一步。',
        goal: { type: 'ask', npc: 'w-fanren-human/ziling-xianzi', topic: '覆命|星宮|元磁' },
        done: '紫靈仙子聽完，沉吟道：「天南三大修士——至陽上人、合歡老魔、魏無涯——個個都不好惹；尤其是那呼老怪與乾老魔，據說已盯上了小極宮的飛昇玉簡。你若要去，務必先尋至陽上人。」',
        reward: { exp: 380000, pot: 100000, gold: 120000, title: '元磁星宮客卿', items: ['w-fanren-human/wuxing-zhibao'] },
      },
    ],
    finale: '逆星之戰落幕，星宮重歸安寧。元磁神光在你經脈中流轉不息，五行靈光相生相衡；天南的風雲，卻已悄然壓向小極宮。',
    thanks: '凌玉靈送你到星宮門外：「客卿之位，星宮永遠為你留著。若有一日你飛昇靈界，別忘了回頭看看這片星海。」',
  });

  add({
    id: 'w-fanren-hulaoguai',
    title: '天南三大修士・乾老魔五子同心魔・呼老怪與小極宮飛昇',
    giver: 'w-fanren-human/zhiyang-shangren',
    topic: '天南三大修士|乾老魔|呼老怪|小極宮|五子同心魔',
    min: 850,
    levels: '850–1040',
    requires: ['w-fanren-yuanci'],
    intro: '至陽上人撫鬚而立，神情少見地嚴肅：「天南三大修士，如今只剩你我這幾把老骨頭還撐著場面。乾老魔煉五子同心魔，把主意打到了天煞魔屍與小極宮上；呼老怪更已入小極宮深處。你若能與我們聯手除魔，飛昇之事，便算你一份。」',
    steps: [
      {
        title: '至陽上人問計', desc: '向至陽上人詢問天南三大修士與小極宮之事。',
        goal: { type: 'ask', npc: 'w-fanren-human/zhiyang-shangren', topic: '天南三大修士|小極宮|五子同心魔' },
        done: '至陽上人指向遠處魔氣翻騰的山林：「先去找合歡老魔與魏無涯。三大修士齊心，才能鎮住乾老魔的五子同心魔。」',
        reward: { exp: 400000, pot: 100000, gold: 120000 },
      },
      {
        title: '合歡老魔', desc: '向合歡老魔說明聯手除魔之事。',
        goal: { type: 'ask', npc: 'w-fanren-human/hehuan-laomo', topic: '天南三大修士|小極宮|合歡' },
        done: '合歡老魔掩口一笑：「五子同心魔？乾老魔那點手段，老娘早就看不順眼了。走，去會會魏無涯那老東西。」',
        reward: { exp: 400000, pot: 100000, gold: 120000 },
      },
      {
        title: '魏無涯的條件', desc: '與魏無涯商議圍攻乾老魔之事。',
        goal: { type: 'ask', npc: 'w-fanren-human/wei-wuya', topic: '天南三大修士|小極宮|魏無涯' },
        done: '魏無涯瞇眼笑道：「要老夫出手，好說；可天煞魔屍核心與乾老魔的寶物，事後得有我一份。」',
        reward: { exp: 400000, pot: 100000, gold: 120000 },
      },
      {
        title: '潛入誅魔森林', desc: '前往誅魔森林，尋找天煞魔屍。',
        goal: { type: 'enter', room: 'w-fanren-human/zhuimo-woods' },
        done: '誅魔森林中煞氣沖天，草木盡枯；遠處隱約傳來陣法運轉的低鳴。',
        reward: { exp: 240000, pot: 60000, gold: 80000 },
      },
      {
        title: '闖入誅魔大陣', desc: '踏入誅魔大陣。',
        goal: { type: 'enter', room: 'w-fanren-human/zhuimo-array' },
        done: '大陣之中電光亂竄，天煞魔屍遭乾老魔以秘法操控，正一步步朝你逼來。',
        reward: { exp: 240000, pot: 60000, gold: 80000 },
      },
      {
        title: '斬天煞魔屍', desc: '斬殺天煞魔屍，取出其核心。',
        goal: { type: 'kill', target: 'w-fanren-human/tiansha-moshi', count: 1 },
        done: '天煞魔屍轟然倒地，胸腔中一枚煞氣與電光交織的核心滾落出來；你將其拾起，只覺一股陰寒直透掌心。',
        reward: { exp: 540000, pot: 140000, gold: 180000 },
      },
      {
        title: '收取天煞魔屍核心', desc: '取得天煞魔屍核心。',
        goal: { type: 'collect', item: 'w-fanren-human/tiansha-moshi-core', count: 1 },
        done: '天煞魔屍核心被你收入玉盒；乾老魔想藉它煉第二元嬰，如今卻落在了你手裡。',
        reward: { exp: 360000, pot: 90000, gold: 110000 },
      },
      {
        title: '登上昆吾塔', desc: '前往昆吾塔，尋找乾老魔。',
        goal: { type: 'enter', room: 'w-fanren-human/kunwu-tower' },
        done: '昆吾塔高聳入雲，塔身金石之氣森然；塔頂隱隱傳來乾老魔陰冷的笑聲。',
        reward: { exp: 240000, pot: 60000, gold: 80000 },
      },
      {
        title: '迎戰乾老魔', desc: '在昆吾塔迎戰乾老魔，為天南除害。',
        goal: { type: 'kill', target: 'w-fanren-human/qian-laomo', count: 1 },
        done: '乾老魔的五子同心魔被你逐一破去，他一身魔功散盡，獰笑道：「呼老怪……他早去了小極宮……」話未說完，便已氣絕。',
        reward: { exp: 560000, pot: 150000, gold: 190000 },
      },
      {
        title: '詢問呼老怪下落', desc: '向呼老怪追問小極宮的下落。',
        goal: { type: 'ask', npc: 'w-fanren-human/hulaoguai', topic: '小極宮|五子同心魔|飛昇' },
        done: '呼老怪嘿嘿一笑：「小極宮的空間裂隙就在飛昇崖；老夫在那裡等著你呢。你若敢來，老夫倒要看看你有沒有飛昇的命。」',
        reward: { exp: 440000, pot: 110000, gold: 130000 },
      },
      {
        title: '解救紫靈仙子', desc: '向紫靈仙子詢問小極宮的情況，並設法解救。',
        goal: { type: 'ask', npc: 'w-fanren-human/ziling-xianzi', topic: '解救|小極宮|呼老怪' },
        done: '紫靈仙子臉色微白，卻仍舊鎮定：「我被呼老怪的禁制困了一陣；如今禁制已鬆，你不必管我，快去寒驪上人那裡。寒驪上人知道小極宮的入口。」',
        reward: { exp: 440000, pot: 110000, gold: 130000 },
      },
      {
        title: '寒驪殿', desc: '前往寒驪殿，尋找寒驪上人。',
        goal: { type: 'enter', room: 'w-fanren-human/hanli-hall' },
        done: '寒驪殿中寒意逼人，藍光幽幽；寒驪上人負手而立，背對著你道：「小極宮的空間裂隙即將穩定，你若想飛昇，得先過我這一關。」',
        reward: { exp: 240000, pot: 60000, gold: 80000 },
      },
      {
        title: '寒驪上人的考驗', desc: '與寒驪上人交手，證明自己的資格。',
        goal: { type: 'duel', target: 'w-fanren-human/hanli-shangren', count: 1 },
        done: '寒驪上人收手而立，冷冷道：「勉強夠格。去吧，向之禮在飛昇崖等你。」',
        reward: { exp: 500000, pot: 130000, gold: 160000 },
      },
      {
        title: '向之禮指路', desc: '向向之禮請教小極宮與空間裂隙之事。',
        goal: { type: 'ask', npc: 'w-fanren-human/xiang-zhili', topic: '小極宮|飛昇|寒驪' },
        done: '向之禮望向遠處天邊：「飛昇崖就在前面；但小極宮的空間裂隙另有一處門戶，需以飛昇玉簡方能感應。呼老怪就在那裡等著，你務必小心。」',
        reward: { exp: 480000, pot: 120000, gold: 150000 },
      },
      {
        title: '飛昇崖', desc: '前往飛昇崖，直面小極宮的入口。',
        goal: { type: 'enter', room: 'w-fanren-human/feisheng-rift' },
        done: '飛昇崖上雲海翻湧，一道若有若無的空間裂隙懸於天際；裂隙另一頭，隱隱有靈界氣息傳來。',
        reward: { exp: 260000, pot: 70000, gold: 90000, title: '飛昇候選', items: ['w-fanren-human/zhenling-gu-yu', 'w-fanren-human/jingxue-canpian'] },
      },
    ],
    finale: '乾老魔伏誅，五子同心魔散盡。天南三大修士各自收兵，而小極宮的飛昇玉簡之謎，已近在眼前。',
    thanks: '至陽上人難得露出一絲笑意：「天南有你這樣的人物，倒也不算後繼無人。去吧，飛昇崖的路，我們替你守著。」',
  });

  add({
    id: 'w-fanren-jixiao',
    title: '小極宮空間裂隙',
    giver: 'w-fanren-human/han-li',
    topic: '空間裂隙|小極宮|飛昇|玉簡',
    min: 987,
    levels: '987–1110',
    requires: ['w-fanren-hulaoguai'],
    intro: '韓立站在飛昇崖邊，衣袍被罡風吹得獵獵作響。他望著天際那道幽暗的空間裂隙：「你已達 L987 化神初期，有資格一探小極宮的空間裂隙。此處是化神封頂 L1110 前最後一關；裂隙中飛昇玉簡現世，呼老怪與風老怪都在等它——也在等你。」',
    steps: [
      {
        title: '韓立指路', desc: '向韓立詢問小極宮空間裂隙與飛昇玉簡。',
        goal: { type: 'ask', npc: 'w-fanren-human/han-li', topic: '空間裂隙|小極宮|飛昇|玉簡' },
        done: '韓立道：「空間裂隙不穩，需先向向之禮確認時機，再向風老怪問清飛昇玉簡的禁制。記住，切勿貪快。」',
        reward: { exp: 540000, pot: 140000, gold: 180000 },
      },
      {
        title: '向之禮的叮囑', desc: '向向之禮請教空間裂隙的入口與時機。',
        goal: { type: 'ask', npc: 'w-fanren-human/xiang-zhili', topic: '空間裂隙|玉簡|小極宮' },
        done: '向之禮抬頭看天：「裂隙每甲子穩定一瞬。此刻風老怪正以禁制穩住入口；你現在過去，他不會攔你。」',
        reward: { exp: 540000, pot: 140000, gold: 180000 },
      },
      {
        title: '風老怪的禁制', desc: '向風老怪問明飛昇玉簡的禁制與空間裂隙。',
        goal: { type: 'ask', npc: 'w-fanren-human/feng-laoguai', topic: '空間裂隙|飛昇|玉簡' },
        done: '風老怪哼了一聲：「禁制我已撤了大半；玉簡能不能認你為主，就看你的造化。」',
        reward: { exp: 540000, pot: 140000, gold: 180000 },
      },
      {
        title: '踏入飛昇裂隙', desc: '前往飛昇裂隙，進入小極宮的空間裂隙。',
        goal: { type: 'enter', room: 'w-fanren-human/feisheng-rift' },
        done: '空間裂隙在你面前展開，幽藍色的空間之力如潮水般湧來；你深吸一口氣，一步踏入其中。',
        reward: { exp: 320000, pot: 80000, gold: 100000 },
      },
      {
        title: '取得飛昇玉簡', desc: '在空間裂隙中取得飛昇玉簡。',
        goal: { type: 'collect', item: 'w-fanren-human/feisheng-jade', count: 1 },
        done: '飛昇玉簡自空間亂流中飛出，穩穩落入你掌中；玉簡上靈光流轉，映出靈界的座標與破界之法。',
        reward: { exp: 600000, pot: 160000, gold: 200000 },
      },
      {
        title: '向韓立覆命', desc: '帶著飛昇玉簡向韓立覆命。',
        goal: { type: 'ask', npc: 'w-fanren-human/han-li', topic: '覆命|飛昇|玉簡' },
        done: '韓立接過飛昇玉簡看了一眼，又還給你：「飛昇玉簡已認你為主。小極宮的空間裂隙，從此為你而開；化神封頂 L1110 之後，便是靈界。」',
        reward: { exp: 600000, pot: 160000, gold: 200000, title: '飛昇玉簡持有人', items: ['w-fanren-human/feisheng-jade', 'w-fanren-human/zhenling-gu-yu'] },
      },
    ],
    finale: '空間裂隙緩緩閉合，飛昇玉簡在你掌心微微發燙。韓立負手而立，望向遠方天際：「凡人修仙，步步荊棘；能走到這裡的，萬中無一。往後的路，便看你自己了。」',
    thanks: '韓立微微頷首：「飛昇之路，凶險莫測；但你既有此心，便不要回頭。若有朝一日你踏入靈界，記得凡人界還有人等著你的消息。」',
  });

  // 與既有 story schema 的 desc 相容，同時提供 text／hint 別名，方便任務面板與外部查核讀取。
  for (const st of zone.stories) {
    if (!st || !String(st.id || '').startsWith('w-fanren-')) continue;
    for (const step of st.steps || []) {
      if (!step.text) step.text = step.desc;
      if (!step.hint) step.hint = step.desc;
    }
  }

  return zone;
}

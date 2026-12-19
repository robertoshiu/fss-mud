// 星團本土六個外圍區域（mountains／wilds／ruins／eastwood／abyss／peak）的支線劇情與獎勵物品。
// 這六區原本只有練功怪物、0 條劇情；本模組由 content/index.js 在世界內容組裝完成後套用。
// 劇情動線遵守 quest-route.test.js 的規則：giver／ask 在非主動怪房、擊殺目標在後段、建議等級上限涵蓋必經敵人。
// ruins 全區房間都有主動守衛，該線標記 behindCombat:true（須先清出空地才能問話）。

const OUTER_ITEMS = {
  mountains: {
    'star-chart-fragment': {
      name: '星圖殘卷', ids: ['star chart fragment', 'star-chart-fragment', '星圖殘卷', '星圖'], unit: '卷',
      type: 'misc', value: 4800, weight: 1,
      desc: '守盤道人以星盤重新校定後抄下的星圖殘卷，墨線間隱約可見史坦德彗星回歸的軌跡，對修士推演破境時機頗有助益。',
    },
  },
  wilds: {
    'bandit-warlord-seal': {
      name: '赤鬣盜印', ids: ['red mane seal', 'bandit-warlord-seal', '赤鬣盜印', '盜印'], unit: '方',
      type: 'misc', value: 5200, weight: 1,
      desc: '北境盜賊頭目「赤鬣」的銅印，印面刻著一頭昂首的赤鬣凶獸；憑此印可號令荒野上殘存的盜賊嘍囉，也是他們覆滅的證明。',
    },
  },
  ruins: {
    'empire-core-key': {
      name: '超帝國中樞鑰', ids: ['empire core key', 'empire-core-key', '超帝國中樞鑰', '中樞鑰'], unit: '枚',
      type: 'misc', value: 6800, weight: 1,
      desc: '古代超帝國用來啟動星核中樞的幾何金屬鑰，表面流轉著黯淡的星紋；據說只要插入中樞核心，沉睡千年的遺跡系統便會重新回應。',
    },
  },
  eastwood: {
    'star-heart-amber': {
      name: '沉星琥珀', ids: ['star heart amber', 'star-heart-amber', '沉星琥珀', '琥珀'], unit: '塊',
      type: 'misc', value: 4200, weight: 1,
      desc: '沉星林深處古樹凝成的琥珀，內封著一縷自天外墜落的星輝，夜裡會透出淡淡的銀光；獵人說這是森林之心留下的眼淚。',
    },
  },
  abyss: {
    'reactor-blueprint': {
      name: '反應爐藍圖', ids: ['reactor blueprint', 'reactor-blueprint', '反應爐藍圖', '藍圖'], unit: '卷',
      type: 'misc', value: 12000, weight: 1,
      desc: '以超帝國符號繪製的重力反應爐設計藍圖，紙質非絲非帛、千年不腐；上面的能量迴路仍值得當代技師與修士細細研究。',
    },
  },
  peak: {
    'tribulation-ember': {
      name: '渡劫雷燼', ids: ['tribulation ember', 'tribulation-ember', '渡劫雷燼', '雷燼'], unit: '撮',
      type: 'misc', value: 16000, weight: 1,
      desc: '雷劫落盡後在琉璃台上凝下的一撮銀白灰燼，握在手心仍能感到細微電芒；對準備渡劫或修煉雷法的修士而言，是極珍貴的引子。',
    },
  },
};

const OUTER_STORIES = {
  mountains: [
    {
      id: 'mountains-yunlu',
      title: '星隱山・觀星臺異動',
      giver: 'star-keeper',
      topic: '星盤|異動|觀星臺',
      min: 20,
      levels: '8–45',
      intro: '守盤道人撫著星盤，眉頭緊鎖：「近日星盤上的星辰軌跡比往常亂了三分，山門外又有山賊趁亂盤踞鷹嘴崖。你去問問太一宗與流雲門兩位掌門，再替我把鷹嘴崖那夥山賊趕走，星盤才能重新定下來。」',
      steps: [
        {
          title: '請教太一宗', desc: '前往太一宗正殿，向玄微真人詢問星盤異動（ask 玄微真人 about 星盤）。',
          goal: { type: 'ask', npc: 'taiyi-master', topic: '星盤|觀星台|異動' },
          done: '玄微真人拂塵一擺：「星盤異動確與山間殺氣有關。鷹嘴崖的山賊近日劫掠樵夫，你去掃了他們的巢穴，星象自會清朗。」',
          reward: { exp: 900, pot: 220, gold: 140 },
        },
        {
          title: '請教流雲門', desc: '前往流雲門大堂，向凌素秋掌門請教（ask 凌素秋 about 流雲門）。',
          goal: { type: 'ask', npc: 'liuyun-master', topic: '流雲門|流雲|異動' },
          done: '凌素秋微微頷首：「流雲門弟子也回報過，山賊近來常趁夜上山。你既要替守盤道人清理門戶，流雲門願助一臂之力。」',
          reward: { exp: 1000, pot: 240, gold: 160 },
        },
        {
          title: '清剿鷹嘴崖', desc: '到鷹嘴崖擊敗盤踞的山賊（kill 山賊）。',
          goal: { type: 'kill', target: 'mountain-bandit', count: 1 },
          done: '山賊丟下兵器跪地求饒：「好漢饒命！我們這就下山，再也不敢在星隱山劫道了！」',
          reward: { exp: 2600, pot: 650, gold: 480 },
        },
        {
          title: '回報守盤道人', desc: '回觀星台向守盤道人覆命（ask 守盤道人 about 星盤）。',
          goal: { type: 'ask', npc: 'star-keeper', topic: '星盤|覆命|異動' },
          done: '守盤道人將星盤重新擺正，長長吐出一口氣：「殺氣散了，星軌也順了。這卷星圖你帶著，往後夜裡觀星，或能看懂三分天機。」',
          reward: { exp: 3600, pot: 900, gold: 700, title: '守盤客卿', items: ['star-chart-fragment'] },
        },
      ],
      finale: '星隱山夜風拂過觀星台，星盤上的刻紋一點一點亮起，與天上真正的星辰對上了位置。守盤道人負手而立，望著山道上最後一縷炊煙在暮色中散開。',
      thanks: '守盤道人頭也不回地擺了擺手：「星象這東西，看得懂是緣分，看不懂也是福氣。去吧，山路上小心腳下。」',
    },
  ],
  wilds: [
    {
      id: 'wilds-redbeard',
      title: '北境荒野・赤鬣盜患',
      giver: 'scavenger',
      topic: '盜賊|頭目|赤鬣',
      min: 22,
      levels: '12–45',
      intro: '拾荒者柯坦把一枚彈殼在指間轉了半圈：「北境盜賊的老巢就在前方廢棄哨塔一帶，頭目『赤鬣』帶著一台 MH 到處劫掠商隊。你要有本事，就替荒野上的人除掉這條禍根。」',
      steps: [
        {
          title: '問逃兵內情', desc: '到碎石古道向逃兵打聽盜賊前哨的佈防（ask 逃兵 about 盜賊）。',
          goal: { type: 'ask', npc: 'deserter', topic: '盜賊|前哨|頭目' },
          done: '逃兵壓低聲音：「我原是王國衛兵，被盜賊俘了才逃出來。他們把補給藏在廢棄晶礦場的地道裡，最近一頭晶礦掘地蟲盤踞礦道，倒替他們把住了入口。先除掉那頭蟲，前哨的盜賊就成了沒糧的老虎。」',
          reward: { exp: 1300, pot: 300, gold: 220 },
        },
        {
          title: '清出礦道', desc: '到廢棄晶礦場擊敗盤踞礦道的晶礦掘地蟲（kill 晶礦掘地蟲）。',
          goal: { type: 'kill', target: 'quarry-borer', count: 1 },
          done: '晶礦掘地蟲翻著甲殼倒在礦道口，尖牙上還掛著半截盜賊的補給繩；通往盜賊前哨的補給線就此斷了。',
          reward: { exp: 2300, pot: 550, gold: 380 },
        },
        {
          title: '討伐赤鬣', desc: '到盜賊前哨擊敗盜賊頭目 MH「赤鬣」（kill 盜賊頭目 MH）。',
          goal: { type: 'kill', target: 'bandit-leader-mh', count: 1 },
          done: '赤鬣的 MH 冒著黑煙跪倒在碎石間，座艙蓋彈開，露出一張滿是風霜的臉：「沒想到……荒野上還有你這樣的人。」',
          reward: { exp: 5200, pot: 1200, gold: 900 },
        },
        {
          title: '回報拾荒者', desc: '回殘骸溝向柯坦覆命（ask 柯坦 about 荒野）。',
          goal: { type: 'ask', npc: 'scavenger', topic: '荒野|覆命|北境' },
          done: '柯坦掂了掂你遞來的赤鬣盜印，咧嘴一笑：「好傢伙，這下商隊能安穩過荒野了。這印你收著，往後在這片荒原上，有人認得它。」',
          reward: { exp: 4800, pot: 1100, gold: 820, title: '荒野清道夫', items: ['bandit-warlord-seal'] },
        },
      ],
      finale: '風從北境荒野盡頭吹來，捲起舊戰場上的細沙。盜賊的旗號被扯下扔進火堆，遠處商隊的車燈在暮色中一盞盞亮起，沿著碎石古道緩緩駛過。',
      thanks: '柯坦把撿來的金屬零件扔進背簍：「往後要是在荒野上撿到好東西，記得先拿來給我看看價錢。滾吧，我還要清點今天的收穫。」',
    },
  ],
  ruins: [
    {
      id: 'ruins-reliquary',
      title: '古代超帝國遺跡・中樞重啟',
      giver: 'ruins-seeker',
      topic: '遺跡|探索|中樞',
      min: 25,
      levels: '28–45',
      behindCombat: true,
      intro: '老秦蹲在遺跡入口的碎石旁，手中終端螢幕一閃一閃：「小兄弟，這座超帝國遺跡深處有一座星核中樞，我研究了半輩子就等這一刻。機庫裡失控的維修機、星紋長廊上的晶化傀儡、還有星核之間的守衛機兵……你若能清出一條路，中樞鑰就歸你。」',
      steps: [
        {
          title: '清理失控維修機', desc: '深入機庫，擊敗在維修軌道間滑行的失控維修機（kill 失控維修機）。',
          goal: { type: 'kill', target: 'repair-unit', count: 1 },
          done: '失控維修機噴出一串電火花停了下來，機庫裡總算安靜了。老秦在終端那頭的聲音有些發抖：「好身手！往星紋長廊去，那裡還有傀儡擋路。」',
          reward: { exp: 2200, pot: 520, gold: 420 },
        },
        {
          title: '清除晶化傀儡', desc: '穿過能源井，在星紋長廊一帶擊敗晶化傀儡（kill 晶化傀儡）。',
          goal: { type: 'kill', target: 'crystal-golem', count: 1 },
          done: '晶化傀儡嘩啦一聲碎成一地晶片，長廊盡頭的圓門隨著震動緩緩鬆開一道縫。',
          reward: { exp: 3400, pot: 800, gold: 620 },
        },
        {
          title: '擊敗守衛機兵', desc: '前往星核之間，擊敗守護核心的遺跡守衛機兵（kill 遺跡守衛機兵）。',
          goal: { type: 'kill', target: 'guardian-boss', count: 1 },
          done: '守衛機兵單膝跪倒，胸口的核心光芒由紅轉藍；星核之間響起低沉而平穩的運行聲，千年的沉睡終於結束。',
          reward: { exp: 6200, pot: 1500, gold: 1100 },
        },
        {
          title: '回報老秦', desc: '回到遺跡入口向老秦覆命（ask 老秦 about 遺跡）。',
          goal: { type: 'ask', npc: 'ruins-seeker', topic: '覆命|中樞|遺跡' },
          done: '老秦接過終端上彈出的座標，眼眶有些發紅：「成了……真的成了。這枚中樞鑰是我半生心血換來的，如今該交給能守住它的人。」',
          reward: { exp: 5200, pot: 1300, gold: 980, title: '遺跡探勘者', items: ['empire-core-key'] },
        },
      ],
      finale: '星核之間重新亮起柔和的藍光，古老的全像投影在迴廊間一一浮現，映出超帝國昔日的街市與星圖。老秦站在投影下久久不語，最後只是把終端收進懷裡，輕輕說了一句：「原來它們真的存在過。」',
      thanks: '老秦擺了擺手，眼睛還盯著終端：「去吧去吧，我還得把今天的發現整理成報告。往後再來遺跡，記得先跟我打聲招呼，別把我要研究的東西拆了。」',
    },
  ],
  eastwood: [
    {
      id: 'eastwood-starheart',
      title: '沉星林・狼王與隕鐵樹精',
      giver: 'hunter',
      topic: '沉星林|異動|隕鐵樹精',
      min: 15,
      levels: '15–34',
      intro: '獵人榛叔把煙斗在鞋底敲了敲：「林子近來不太平。隕鐵狼王帶著狼群在狼王岩一帶遊蕩，藤隱小徑那頭隕鐵樹精也躁動得厲害。你要真想去深處見識，先替我壓下這兩頭禍害。」',
      steps: [
        {
          title: '請教榛叔', desc: '向獵人小屋的榛叔詢問狼王的習性（ask 榛叔 about 狼王）。',
          goal: { type: 'ask', npc: 'hunter', topic: '狼王|狼|習性' },
          done: '榛叔吐出一口煙：「狼王那畜生左前腿受過傷，撲人的時候會先偏半分。牠一偏，你就往牠傷腿那側搶攻。」',
          reward: { exp: 900, pot: 220, gold: 160 },
        },
        {
          title: '獵狼王', desc: '前往狼王岩擊敗隕鐵狼王（kill 隕鐵狼王）。',
          goal: { type: 'kill', target: 'alpha-wolf', count: 1 },
          done: '隕鐵狼王低吼一聲倒在岩石間，狼群嗚咽著退入密林。岩石上留下幾枚暗沉的隕鐵齒。',
          reward: { exp: 2200, pot: 520, gold: 380 },
        },
        {
          title: '斬除隕鐵樹精', desc: '深入沉星林，在藤隱小徑擊敗隕鐵樹精（kill 隕鐵樹精）。',
          goal: { type: 'kill', target: 'iron-sapling', count: 1 },
          done: '隕鐵樹精的枝幹發出枯木斷裂的脆響，纏繞古木的暗影散開，一縷柔和的星輝從樹心透出，落在你腳邊。',
          reward: { exp: 4600, pot: 1100, gold: 820 },
        },
        {
          title: '回報榛叔', desc: '回獵人小屋向榛叔覆命（ask 榛叔 about 隕鐵樹精）。',
          goal: { type: 'ask', npc: 'hunter', topic: '隕鐵樹精|覆命|深處' },
          done: '榛叔接過你帶回的星輝琥珀，對著光看了半晌：「沉星林安靜下來了。這塊琥珀是森林留給你的謝禮，收好。」',
          reward: { exp: 4200, pot: 1000, gold: 760, title: '沉星守林人', items: ['star-heart-amber'] },
        },
      ],
      finale: '沉星林的螢蕈在夜色中一盞盞亮起，影狐從樹影間探出頭來，好奇地看著狼王岩上安靜下來的巨石。獵人小屋的燈還亮著，煙囪裡飄出一縷帶著松脂香的白煙。',
      thanks: '榛叔重新點上煙斗，咧嘴笑道：「往後在林子裡迷路，就喊我一聲。不過先說好，帶路的價錢可不便宜。」',
    },
  ],
  abyss: [
    {
      id: 'abyss-reactor',
      title: '超帝國遺跡・深層・反應爐之影',
      giver: 'fatima-record',
      topic: '反應爐|重力|路|前廳',
      min: 60,
      levels: '52–150',
      intro: '原型記錄體「緹芙」的螢光在記憶聖所裡靜靜流轉：「重力反應爐仍然在運轉。那些失控的兵器會一直湧出來，直到有人抵達反應爐心。你若願意，我可以為你指路——但請記得，王座上的阿爾卡不會輕易放行。」',
      steps: [
        {
          title: '前往反應爐心', desc: '穿過深層迴廊，進入重力反應爐心（enter 重力反應爐心）。',
          goal: { type: 'enter', room: 'reactor-core' },
          done: '反應爐心的熱浪撲面而來，巨大的爐心裡幽藍光芒一明一滅，像一顆沉睡的心臟。',
          reward: { exp: 5200, pot: 1300, gold: 1100 },
        },
        {
          title: '斬除殘響騎士', desc: '清除盤踞騎士墓廊的殘響騎士（kill 殘響騎士）。',
          goal: { type: 'kill', target: 'echo-knight', count: 1 },
          done: '殘響騎士的甲冑嘩然散落，手中的劍卻仍直直插在原地；深層的警報聲開始一聲聲轉弱。',
          reward: { exp: 9200, pot: 2300, gold: 1700 },
        },
        {
          title: '王座前的試煉', desc: '前往超帝國王座，與守護神「阿爾卡」切磋（duel 阿爾卡）。',
          goal: { type: 'duel', target: 'arc-guardian', count: 1 },
          done: '阿爾卡收起武器，銀色面甲上映出你的身影：「你有資格站在這裡。帶著這份記錄離開吧，讓外面的人知道，超帝國曾經存在過。」',
          reward: { exp: 13000, pot: 3200, gold: 2400 },
        },
        {
          title: '回報緹芙', desc: '回記憶聖所向緹芙覆命（ask 緹芙 about 阿爾卡）。',
          goal: { type: 'ask', npc: 'fatima-record', topic: '阿爾卡|覆命|王座' },
          done: '緹芙的螢光輕輕亮了一下：「謝謝你。反應爐的運轉記錄已經穩定了，這份藍圖……或許有一天，能讓深層重新亮起燈火。」',
          reward: { exp: 12000, pot: 3000, gold: 2200, title: '深層潛行者', items: ['reactor-blueprint'] },
        },
      ],
      finale: '深層的警報燈一盞盞轉為平穩的藍色，重力升降井的轟鳴也變得規律。緹芙在記憶聖所裡輕輕哼起一段沒有歌詞的旋律，那是超帝國孩子們曾經唱過的搖籃曲。',
      thanks: '緹芙的投影微微躬身：「往後若還想往下走，記得先來記憶聖所。我會把記得的東西，都告訴你。」',
    },
  ],
  peak: [
    {
      id: 'peak-tribulation',
      title: '雷劫峰・渡劫坪之約',
      giver: 'hermit',
      topic: '渡劫|天劫|劫',
      min: 70,
      levels: '70–175',
      intro: '半山閉關的葛無涯推開石門，白眉上還沾著雷雨後的濕氣：「渡劫坪上的雷劫越來越古怪，守峰的古老殘魂也躁動起來。你若真想見識天劫的模樣，先去渡劫坪走一遭；能活著回來，我們再談。」',
      steps: [
        {
          title: '踏足渡劫坪', desc: '登上雷劫峰的渡劫坪（enter 渡劫坪）。',
          goal: { type: 'enter', room: 'tribulation-field' },
          done: '渡劫坪的地面焦黑龜裂，殘存的雷電在石縫間跳躍，空氣裡滿是焦味與臭氧氣息。',
          reward: { exp: 8200, pot: 2000, gold: 1800 },
        },
        {
          title: '驅逐雷紋巨猿', desc: '擊敗盤踞山道的雷紋巨猿（kill 雷紋巨猿）。',
          goal: { type: 'kill', target: 'thunder-ape', count: 1 },
          done: '雷紋巨猿拍著胸口倒下，身上躍動的電弧一點點散去，露出了山道原本的石階。',
          reward: { exp: 16000, pot: 4000, gold: 3200 },
        },
        {
          title: '守峰古修殘魂', desc: '登上琉璃台，與守峰古修殘魂切磋（duel 守峰古修殘魂）。',
          goal: { type: 'duel', target: 'peak-elder', count: 1 },
          done: '守峰古修殘魂的身影在雷光中漸漸淡去，臨散前只留下一聲長長的嘆息：「後生可畏……這一關，你過了。」',
          reward: { exp: 24000, pot: 6000, gold: 4800 },
        },
        {
          title: '回報葛無涯', desc: '回古修洞府向葛無涯覆命（ask 葛無涯 about 峰頂）。',
          goal: { type: 'ask', npc: 'hermit', topic: '峰頂|覆命|守峰' },
          done: '葛無涯接過那一撮渡劫雷燼，仔細端詳許久：「果然是天劫留下的東西。你已見過雷劫的脾氣，往後真要渡劫，記得先問問自己的心。」',
          reward: { exp: 22000, pot: 5500, gold: 4200, title: '渡劫見證者', items: ['tribulation-ember'] },
        },
      ],
      finale: '雷雲在雷劫峰頂緩緩散去，一縷天光穿過雲隙落在琉璃台上。葛無涯站在古修洞府門口，望著那道光，像是看見了許多年前獨自閉關的自己。',
      thanks: '葛無涯把石門推開一條縫：「洞府裡的丹藥與茶水自取。往後渡劫前若心慌，就上來坐坐，這裡的雷聲聽久了，心也就定了。」',
    },
  ],
};

// 遺跡入口的友善 NPC：ruins 全區房間都有主動守衛，玩家需先清出空地才能問話（behindCombat）。
const RUINS_SEEKER = {
  name: '遺跡尋寶人 老秦', title: '超帝國遺跡探勘者', ids: ['lao-qin', 'ruins-seeker', '老秦', '遺跡尋寶人'],
  gender: 'male', level: 40,
  desc: '老秦半輩子都在研究古代超帝國的遺跡，背著一只改裝過的終端機與一袋拆解工具，說起星核中樞時眼睛會發亮；他不懂武藝，卻對遺跡的每一道機關門兒清。',
  flags: ['nokill'],
  skills: { unarmed: 40, force: 40, dodge: 30, parry: 30 },
  enable: { unarmed: 'unarmed' },
  chat: { chance: 0.03, lines: ['別踩那道發光的地磚！那底下是舊時代的壓力陷阱。', '超帝國的星紋和現在的文字不一樣，要對照著看才明白。'] },
  ask: {
    '遺跡|探索|中樞': '這座超帝國遺跡深處有一座星核中樞，星核之間由守衛機兵把守。你若肯清理機庫的失控維修機與星紋長廊的晶化傀儡，再擊敗守衛機兵，中樞鑰就交給你。',
    '無人機|幽影|傀儡|維修機|巡邏機': '遺跡裡的鏽蝕巡邏機、晶化傀儡與失控維修機都還在執行千年前的命令，看到活人就會攻擊，千萬別大意。',
    '覆命|中樞|遺跡': '你真的做到了？這枚超帝國中樞鑰是我半生心血換來的，如今交給能守住它的人，我也算對得起這趟探勘。',
  },
};

/** 把六區支線、獎勵物品與遺跡友善 NPC 套用到世界內容的 zone 物件上。 */
export function applyOuterStories(zones) {
  for (const [zid, zone] of Object.entries(zones || {})) {
    if (!zone) continue;
    if (OUTER_ITEMS[zid]) {
      zone.items ||= {};
      for (const [key, item] of Object.entries(OUTER_ITEMS[zid])) if (!zone.items[key]) zone.items[key] = item;
    }
    if (OUTER_STORIES[zid]) {
      zone.stories ||= [];
      for (const st of OUTER_STORIES[zid]) {
        if (!zone.stories.some((s) => s && s.id === st.id)) zone.stories.push(st);
      }
    }
  }
  const ruins = zones?.ruins;
  if (ruins) {
    ruins.npcs ||= {};
    if (!ruins.npcs['ruins-seeker']) ruins.npcs['ruins-seeker'] = { ...RUINS_SEEKER, ids: [...RUINS_SEEKER.ids] };
    const entrance = ruins.rooms?.entrance;
    if (entrance) {
      entrance.spawns ||= [];
      if (!entrance.spawns.some((s) => s.npc === 'ruins-seeker')) entrance.spawns.push({ npc: 'ruins-seeker', max: 1 });
    }
  }
  return zones;
}

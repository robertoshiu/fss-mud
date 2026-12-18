// 地標、區域等級表、星港航線、行星劃分（travel、areas、fly 指令用）。

// travel 〈地標〉：名稱 → 房間
export const LANDMARKS = [
  ['星墜村', 'village/square'], ['村中診所', 'village/clinic'], ['練武場', 'village/training-ground'],
  ['星辰小廟', 'village/temple'], ['墜落地點', 'village/crash-site'], ['雜貨鋪', 'village/store'],
  ['王都', 'capital/plaza'], ['王都廣場', 'capital/plaza'], ['法提瑪工房', 'capital/fatima-workshop'],
  ['機庫', 'capital/hangar'], ['騎士團', 'capital/training-yard'], ['騎士團長', 'capital/knight-hall'],
  ['魔導院', 'capital/mage-tower'], ['魔導院長', 'capital/mage-library'], ['星辰神殿', 'capital/temple'], ['王宮', 'capital/palace-court'],
  ['酒館', 'capital/tavern'], ['藥鋪', 'capital/apothecary'], ['錢莊', 'capital/bank'], ['當鋪', 'capital/pawnshop'],
  ['武器店', 'capital/smithy'], ['防具店', 'capital/armory'], ['星港', 'starport/dock'], ['試煉塔', 'tower/hall'], ['萬界星門', 'gate/hall'], ['星門', 'gate/hall'],
  ['太一宗', 'mountains/taiyi-gate'], ['太一宗掌門', 'mountains/taiyi-hall'], ['流雲門', 'mountains/practice-ground'],
  ['流雲門掌門', 'mountains/liuyun-hall'], ['觀星台', 'mountains/star-dial'],
  ['荒野', 'wilds/plain'], ['舊戰場', 'wilds/battlefield'], ['盜賊前哨', 'wilds/outpost'], ['裂谷', 'wilds/canyon'],
  ['遺跡', 'ruins/entrance'], ['星核之間', 'ruins/core'],
  ['沉星林', 'eastwood/edge'], ['遺跡深層', 'abyss/gate'], ['雷劫峰', 'peak/foot'],
  ['獵人小屋', 'eastwood/hunter-cabin'], ['沉星林之心', 'eastwood/star-heart'],
  ['原型記錄體', 'abyss/memory-vault'], ['古修洞府', 'peak/hermit-cave'], ['雷劫峰頂', 'peak/summit'],
  ['拉特蘭港', 'hasuha/port'], ['傭兵公會', 'hasuha/guild'], ['拉特蘭神殿', 'hasuha/temple'], ['拉特蘭旅店', 'hasuha/inn'],
];

// areas 指令：建議等級（和怪物 level、玩家實力同一把尺：大約是你主要武功的等級）
export const AREAS = [
  { zone: 'village', levels: '1–10', how: '出生地' },
  { zone: 'eastwood', levels: '12–34', how: '星墜村後山坡往北' },
  { zone: 'mountains', levels: '8–25', how: '王都西門往西' },
  { zone: 'wilds', levels: '15–45', how: '王都北門往北' },
  { zone: 'ruins', levels: '25–45', how: '荒野裂谷往北' },
  { zone: 'hasuha', levels: '40–72', how: '王都星港搭航線（fly）' },
  { zone: 'abyss', levels: '50–85', how: '遺跡星核之間往下' },
  { zone: 'peak', levels: '70–115', how: '星隱山觀星台往上' },
  { zone: 'tower', levels: '16–450', how: '王都西市集往北；四十五層，每層擊敗守關者才能上樓' },
  { zone: 'fillmore', levels: '80–260', how: '王都星港搭航線（fly）到費摩爾皇都星港' },
];

// 星港航線：出發的房間 → 可以去的地方
export const ROUTES = {
  'starport/dock': [
    { key: 'hasuha', name: '哈斯哈聯合共和國・拉特蘭港', to: 'hasuha/port', cost: 200 },
    { key: 'fillmore', name: '費摩爾帝國・皇都星港', to: 'fillmore/port', cost: 400 },
  ],
  'hasuha/port': [{ key: 'grees', name: '德爾塔・貝倫・格利斯王都星港', to: 'starport/dock', cost: 200 }],
  'fillmore/port': [{ key: 'grees', name: '德爾塔・貝倫・格利斯王都星港', to: 'starport/dock', cost: 400 }],
};

// 不在德爾塔・貝倫的區域
export const PLANET_OF_ZONE = { hasuha: 'hasuha', fillmore: 'fillmore' };
export const PLANET_NAMES = { delta: '德爾塔・貝倫', hasuha: '哈斯哈', fillmore: '費摩爾' };
export const PORT_OF_PLANET = { delta: 'starport/dock', hasuha: 'hasuha/port', fillmore: 'fillmore/port' };

// 九個異界的主要城鎮、門派駐地、客棧、商店與名勝（依 map-audit 逐筆驗證 room id；國度/星團客棧待建）。
// 第三欄 { alias: true } 是別名：resolve/travel 可用，但 travel 清單只列主名，避免清單被別名灌滿。
export const WORLD_LANDMARKS = [
  [
    "雪亭鎮",
    "w-eastern/ferry"
  ],
  [
    "老榕樹廣場",
    "w-eastern/ferry",
    {
      "alias": true
    }
  ],
  [
    "雪亭鎮廣場",
    "w-eastern/ferry",
    {
      "alias": true
    }
  ],
  [
    "諾達尼亞城",
    "w-eastern/castle-yard"
  ],
  [
    "諾達尼亞城前庭",
    "w-eastern/castle-yard",
    {
      "alias": true
    }
  ],
  [
    "聖騎士大廳",
    "w-eastern/castle-hall"
  ],
  [
    "喬陰縣",
    "w-eastern/east-town"
  ],
  [
    "喬陰縣街",
    "w-eastern/east-town",
    {
      "alias": true
    }
  ],
  [
    "天朝喬陰縣",
    "w-eastern/east-town",
    {
      "alias": true
    }
  ],
  [
    "封山劍廬",
    "w-eastern/east-temple"
  ],
  [
    "白象禪院",
    "w-eastern/east-temple",
    {
      "alias": true
    }
  ],
  [
    "雪吟莊",
    "w-eastern/east-peak"
  ],
  [
    "天邪殿",
    "w-eastern/east-peak",
    {
      "alias": true
    }
  ],
  [
    "謫仙島",
    "w-eastern/isle-pier"
  ],
  [
    "謫仙島渡口",
    "w-eastern/isle-pier",
    {
      "alias": true
    }
  ],
  [
    "靈雲道觀",
    "w-eastern/isle-shrine"
  ],
  [
    "地氣塔",
    "w-eastern/nether-abyss"
  ],
  [
    "地獄地氣塔",
    "w-eastern/nether-abyss",
    {
      "alias": true
    }
  ],
  [
    "混沌封印殿",
    "w-eastern/demon-hall"
  ],
  [
    "江津武館",
    "w-dream/plaza"
  ],
  [
    "武館前院",
    "w-dream/plaza",
    {
      "alias": true
    }
  ],
  [
    "江津武館前院",
    "w-dream/plaza",
    {
      "alias": true
    }
  ],
  [
    "天劍派",
    "w-dream/castle-hall"
  ],
  [
    "劍心堂",
    "w-dream/castle-hall",
    {
      "alias": true
    }
  ],
  [
    "天劍派劍心堂",
    "w-dream/castle-hall",
    {
      "alias": true
    }
  ],
  [
    "天劍靜室",
    "w-dream/bedchamber"
  ],
  [
    "御法宗",
    "w-dream/clock-tower"
  ],
  [
    "御法宗總壇",
    "w-dream/clock-tower",
    {
      "alias": true
    }
  ],
  [
    "御法宗外門鎮",
    "w-dream/clock-town"
  ],
  [
    "外門鎮",
    "w-dream/clock-town",
    {
      "alias": true
    }
  ],
  [
    "皇極藏書閣",
    "w-dream/library-gate"
  ],
  [
    "藏書閣",
    "w-dream/library-gate",
    {
      "alias": true
    }
  ],
  [
    "影魔塔",
    "w-dream/star-desert"
  ],
  [
    "影魔塔下",
    "w-dream/star-desert",
    {
      "alias": true
    }
  ],
  [
    "絕刀殿",
    "w-dream/hourglass"
  ],
  [
    "影魔塔絕刀殿",
    "w-dream/hourglass",
    {
      "alias": true
    }
  ],
  [
    "封印之地",
    "w-dream/rift-edge"
  ],
  [
    "魔界之門",
    "w-dream/rift-edge",
    {
      "alias": true
    }
  ],
  [
    "魔道深淵",
    "w-dream/throne"
  ],
  [
    "封印之地魔道深淵",
    "w-dream/throne",
    {
      "alias": true
    }
  ],
  [
    "臨安城門",
    "w-jianghu/town-gate"
  ],
  [
    "臨安城",
    "w-jianghu/town-gate",
    {
      "alias": true
    }
  ],
  [
    "春風樓",
    "w-jianghu/inn"
  ],
  [
    "臨安打鐵鋪",
    "w-jianghu/smithy"
  ],
  [
    "龍門鏢局",
    "w-jianghu/smithy",
    {
      "alias": true
    }
  ],
  [
    "臨安武林廣場",
    "w-jianghu/plaza"
  ],
  [
    "武林廣場",
    "w-jianghu/plaza",
    {
      "alias": true
    }
  ],
  [
    "長江北渡口",
    "w-jianghu/crossroads"
  ],
  [
    "長江渡口",
    "w-jianghu/crossroads",
    {
      "alias": true
    }
  ],
  [
    "北渡口",
    "w-jianghu/crossroads",
    {
      "alias": true
    }
  ],
  [
    "華山思過崖",
    "w-jianghu/siguo-cliff"
  ],
  [
    "思過崖",
    "w-jianghu/siguo-cliff",
    {
      "alias": true
    }
  ],
  [
    "華山・蒼龍嶺",
    "w-jianghu/huashan-ridge"
  ],
  [
    "蒼龍嶺",
    "w-jianghu/huashan-ridge",
    {
      "alias": true
    }
  ],
  [
    "少林方丈院",
    "w-jianghu/shaolin-hall"
  ],
  [
    "少林寺",
    "w-jianghu/shaolin-hall",
    {
      "alias": true
    }
  ],
  [
    "黑木崖日月堂",
    "w-jianghu/cliff-hall"
  ],
  [
    "黑木崖",
    "w-jianghu/cliff-hall",
    {
      "alias": true
    }
  ],
  [
    "日月堂",
    "w-jianghu/cliff-hall",
    {
      "alias": true
    }
  ],
  [
    "泰山玉皇頂",
    "w-jianghu/taishan-summit"
  ],
  [
    "玉皇頂",
    "w-jianghu/taishan-summit",
    {
      "alias": true
    }
  ],
  [
    "揚州中央廣場",
    "w-xiake/east-street"
  ],
  [
    "揚州",
    "w-xiake/east-street",
    {
      "alias": true
    }
  ],
  [
    "中央廣場",
    "w-xiake/east-street",
    {
      "alias": true
    }
  ],
  [
    "大榕樹",
    "w-xiake/east-street",
    {
      "alias": true
    }
  ],
  [
    "醉仙樓",
    "w-xiake/tavern"
  ],
  [
    "揚州醉仙樓",
    "w-xiake/tavern",
    {
      "alias": true
    }
  ],
  [
    "榮寶齋",
    "w-xiake/shop"
  ],
  [
    "揚州當鋪",
    "w-xiake/shop",
    {
      "alias": true
    }
  ],
  [
    "榮寶齋當鋪",
    "w-xiake/shop",
    {
      "alias": true
    }
  ],
  [
    "揚州西門",
    "w-xiake/west-gate"
  ],
  [
    "西門",
    "w-xiake/west-gate",
    {
      "alias": true
    }
  ],
  [
    "襄陽古渡口",
    "w-xiake/ferry"
  ],
  [
    "襄陽",
    "w-xiake/ferry",
    {
      "alias": true
    }
  ],
  [
    "古渡口",
    "w-xiake/ferry",
    {
      "alias": true
    }
  ],
  [
    "大理城",
    "w-xiake/dali-city"
  ],
  [
    "五華樓",
    "w-xiake/dali-city",
    {
      "alias": true
    }
  ],
  [
    "大理",
    "w-xiake/dali-city",
    {
      "alias": true
    }
  ],
  [
    "光明頂",
    "w-xiake/guangming-top"
  ],
  [
    "聖火廳",
    "w-xiake/guangming-top",
    {
      "alias": true
    }
  ],
  [
    "全真教重陽宮",
    "w-xiake/chongyang-palace"
  ],
  [
    "重陽宮",
    "w-xiake/chongyang-palace",
    {
      "alias": true
    }
  ],
  [
    "全真教",
    "w-xiake/chongyang-palace",
    {
      "alias": true
    }
  ],
  [
    "少林寺山門",
    "w-xiake/shaolin-gate"
  ],
  [
    "少林寺",
    "w-xiake/shaolin-gate",
    {
      "alias": true
    }
  ],
  [
    "少林山門",
    "w-xiake/shaolin-gate",
    {
      "alias": true
    }
  ],
  [
    "華山・蒼龍嶺",
    "w-xiake/huashan-path"
  ],
  [
    "蒼龍嶺",
    "w-xiake/huashan-path",
    {
      "alias": true
    }
  ],
  [
    "天下會風雲堂",
    "w-fengyun/tianxia-hall"
  ],
  [
    "天下會",
    "w-fengyun/tianxia-hall",
    {
      "alias": true
    }
  ],
  [
    "風雲堂",
    "w-fengyun/tianxia-hall",
    {
      "alias": true
    }
  ],
  [
    "金獅鏢局千金肆",
    "w-fengyun/tea-pavilion"
  ],
  [
    "千金肆",
    "w-fengyun/tea-pavilion",
    {
      "alias": true
    }
  ],
  [
    "金獅鏢局",
    "w-fengyun/tea-pavilion",
    {
      "alias": true
    }
  ],
  [
    "風雲城中心廣場",
    "w-fengyun/gate-plaza"
  ],
  [
    "中心廣場",
    "w-fengyun/gate-plaza",
    {
      "alias": true
    }
  ],
  [
    "天機閣",
    "w-fengyun/rite-hall"
  ],
  [
    "風雲閣",
    "w-fengyun/stands"
  ],
  [
    "無雙城劍聖殿",
    "w-fengyun/wushuang-hall"
  ],
  [
    "無雙城",
    "w-fengyun/wushuang-hall",
    {
      "alias": true
    }
  ],
  [
    "劍聖殿",
    "w-fengyun/wushuang-hall",
    {
      "alias": true
    }
  ],
  [
    "中華閣無名居",
    "w-fengyun/zhonghua-pavilion"
  ],
  [
    "中華閣",
    "w-fengyun/zhonghua-pavilion",
    {
      "alias": true
    }
  ],
  [
    "無名居",
    "w-fengyun/zhonghua-pavilion",
    {
      "alias": true
    }
  ],
  [
    "無神絕宮絕神殿",
    "w-fengyun/wushen-palace"
  ],
  [
    "無神絕宮",
    "w-fengyun/wushen-palace",
    {
      "alias": true
    }
  ],
  [
    "絕神殿",
    "w-fengyun/wushen-palace",
    {
      "alias": true
    }
  ],
  [
    "天門天極殿",
    "w-fengyun/tianmen"
  ],
  [
    "天門",
    "w-fengyun/tianmen",
    {
      "alias": true
    }
  ],
  [
    "天極殿",
    "w-fengyun/tianmen",
    {
      "alias": true
    }
  ],
  [
    "紫禁之巔",
    "w-fengyun/summit"
  ],
  [
    "紫禁巔",
    "w-fengyun/summit",
    {
      "alias": true
    }
  ],
  [
    "愚人鎮渡口",
    "w-lost/entry"
  ],
  [
    "愚人鎮",
    "w-lost/entry",
    {
      "alias": true
    }
  ],
  [
    "新手渡口",
    "w-lost/entry",
    {
      "alias": true
    }
  ],
  [
    "迪納鎮",
    "w-lost/peddler-camp"
  ],
  [
    "摩里斯貨棧",
    "w-lost/peddler-camp",
    {
      "alias": true
    }
  ],
  [
    "迪納鎮摩里斯貨棧",
    "w-lost/peddler-camp",
    {
      "alias": true
    }
  ],
  [
    "沉沒的坎德斯城門",
    "w-lost/sunken-gate"
  ],
  [
    "坎德斯城門",
    "w-lost/sunken-gate",
    {
      "alias": true
    }
  ],
  [
    "沉沒的坎德斯",
    "w-lost/sunken-gate",
    {
      "alias": true
    }
  ],
  [
    "坎德斯王道",
    "w-lost/kings-road"
  ],
  [
    "王道",
    "w-lost/kings-road",
    {
      "alias": true
    }
  ],
  [
    "拜瑞爾聖堂遺跡",
    "w-lost/cathedral-nave"
  ],
  [
    "拜瑞爾聖堂",
    "w-lost/cathedral-nave",
    {
      "alias": true
    }
  ],
  [
    "聖堂遺跡",
    "w-lost/cathedral-nave",
    {
      "alias": true
    }
  ],
  [
    "牧師聖鐘樓",
    "w-lost/bell-tower"
  ],
  [
    "聖鐘樓",
    "w-lost/bell-tower",
    {
      "alias": true
    }
  ],
  [
    "光明聖殿密室",
    "w-lost/archive"
  ],
  [
    "光明聖殿",
    "w-lost/archive",
    {
      "alias": true
    }
  ],
  [
    "索丹魔塔",
    "w-lost/mage-spire"
  ],
  [
    "星象頂層",
    "w-lost/mage-spire",
    {
      "alias": true
    }
  ],
  [
    "索丹魔塔星象頂層",
    "w-lost/mage-spire",
    {
      "alias": true
    }
  ],
  [
    "邪神要塞黑暗王座",
    "w-lost/throne-hall"
  ],
  [
    "黑暗王座",
    "w-lost/throne-hall",
    {
      "alias": true
    }
  ],
  [
    "邪神要塞",
    "w-lost/throne-hall",
    {
      "alias": true
    }
  ],
  [
    "索丹法師書殿",
    "w-lost/royal-library"
  ],
  [
    "索丹書殿",
    "w-lost/royal-library",
    {
      "alias": true
    }
  ],
  [
    "半駝廢小屋",
    "w-pili/teahouse"
  ],
  [
    "半駝廢",
    "w-pili/teahouse",
    {
      "alias": true
    }
  ],
  [
    "琉璃仙境",
    "w-pili/liuli"
  ],
  [
    "雲渡山",
    "w-pili/yundu-top"
  ],
  [
    "佛蓮台",
    "w-pili/yundu-top",
    {
      "alias": true
    }
  ],
  [
    "雲渡山佛蓮台",
    "w-pili/yundu-top",
    {
      "alias": true
    }
  ],
  [
    "萬聖巖",
    "w-pili/wansheng"
  ],
  [
    "大日殿",
    "w-pili/wansheng",
    {
      "alias": true
    }
  ],
  [
    "萬聖巖大日殿",
    "w-pili/wansheng",
    {
      "alias": true
    }
  ],
  [
    "苦境群俠台",
    "w-pili/sect-square"
  ],
  [
    "群俠台",
    "w-pili/sect-square",
    {
      "alias": true
    }
  ],
  [
    "玄宗高坡",
    "w-pili/xuanzong-camp"
  ],
  [
    "玄宗",
    "w-pili/xuanzong-camp",
    {
      "alias": true
    }
  ],
  [
    "昊法修堂",
    "w-pili/haofa-hall"
  ],
  [
    "菩提學院",
    "w-pili/bodhi-academy"
  ],
  [
    "萬堺朝城",
    "w-pili/wanjie-court"
  ],
  [
    "天都武君殿",
    "w-pili/tiandu-hall"
  ],
  [
    "天都",
    "w-pili/tiandu-hall",
    {
      "alias": true
    }
  ],
  [
    "武君殿",
    "w-pili/tiandu-hall",
    {
      "alias": true
    }
  ],
  [
    "史坎布雷冒險者之家",
    "w-kok/adv-house"
  ],
  [
    "冒險者之家",
    "w-kok/adv-house",
    {
      "alias": true
    }
  ],
  [
    "史坎布雷",
    "w-kok/adv-house",
    {
      "alias": true
    }
  ],
  [
    "綠色矮人酒吧",
    "w-kok/tavern"
  ],
  [
    "矮人酒吧",
    "w-kok/tavern",
    {
      "alias": true
    }
  ],
  [
    "紅石城凱亞神殿",
    "w-kok/redstone-gate"
  ],
  [
    "紅石城",
    "w-kok/redstone-gate",
    {
      "alias": true
    }
  ],
  [
    "凱亞神殿",
    "w-kok/redstone-gate",
    {
      "alias": true
    }
  ],
  [
    "魔法塔閣樓",
    "w-kok/magic-tower"
  ],
  [
    "魔法塔",
    "w-kok/magic-tower",
    {
      "alias": true
    }
  ],
  [
    "史坎布雷下水道",
    "w-kok/sewer"
  ],
  [
    "下水道",
    "w-kok/sewer",
    {
      "alias": true
    }
  ],
  [
    "坦格拉美亞大道",
    "w-kok/north-gate"
  ],
  [
    "坦格拉美亞",
    "w-kok/north-gate",
    {
      "alias": true
    }
  ],
  [
    "北門大道",
    "w-kok/north-gate",
    {
      "alias": true
    }
  ],
  [
    "摩亞達廢墟",
    "w-kok/moata-ruins"
  ],
  [
    "摩亞達之塔",
    "w-kok/moata-ruins",
    {
      "alias": true
    }
  ],
  [
    "摩亞達",
    "w-kok/moata-ruins",
    {
      "alias": true
    }
  ],
  [
    "浮冰港寒冰島",
    "w-kok/ice-port"
  ],
  [
    "浮冰港",
    "w-kok/ice-port",
    {
      "alias": true
    }
  ],
  [
    "寒冰島",
    "w-kok/ice-port",
    {
      "alias": true
    }
  ],
  [
    "米羅西亞火焰泉",
    "w-kok/fire-spring"
  ],
  [
    "火焰泉",
    "w-kok/fire-spring",
    {
      "alias": true
    }
  ],
  [
    "米羅西亞",
    "w-kok/fire-spring",
    {
      "alias": true
    }
  ],
  [
    "無門塔瘋神神殿",
    "w-kok/gateless-tower"
  ],
  [
    "無門塔",
    "w-kok/gateless-tower",
    {
      "alias": true
    }
  ],
  [
    "瘋神神殿",
    "w-kok/gateless-tower",
    {
      "alias": true
    }
  ],
  [
    "生命之谷新手學堂",
    "w-xiuzhen/entry"
  ],
  [
    "生命之谷",
    "w-xiuzhen/entry",
    {
      "alias": true
    }
  ],
  [
    "新手學堂",
    "w-xiuzhen/entry",
    {
      "alias": true
    }
  ],
  [
    "揚州武廟",
    "w-xiuzhen/wumiao"
  ],
  [
    "南賢閣",
    "w-xiuzhen/wumiao",
    {
      "alias": true
    }
  ],
  [
    "揚州武廟南賢閣",
    "w-xiuzhen/wumiao",
    {
      "alias": true
    }
  ],
  [
    "蘇州劍池",
    "w-xiuzhen/sword-pool"
  ],
  [
    "干將爐",
    "w-xiuzhen/sword-pool",
    {
      "alias": true
    }
  ],
  [
    "干將莫邪",
    "w-xiuzhen/sword-pool",
    {
      "alias": true
    }
  ],
  [
    "武當山凌霄宮",
    "w-xiuzhen/wudang"
  ],
  [
    "武當山",
    "w-xiuzhen/wudang",
    {
      "alias": true
    }
  ],
  [
    "凌霄宮",
    "w-xiuzhen/wudang",
    {
      "alias": true
    }
  ],
  [
    "終南山重陽宮",
    "w-xiuzhen/zhongnan"
  ],
  [
    "終南山",
    "w-xiuzhen/zhongnan",
    {
      "alias": true
    }
  ],
  [
    "重陽宮",
    "w-xiuzhen/zhongnan",
    {
      "alias": true
    }
  ],
  [
    "獨孤劍塚",
    "w-xiuzhen/sword-tomb"
  ],
  [
    "劍塚",
    "w-xiuzhen/sword-tomb",
    {
      "alias": true
    }
  ],
  [
    "深谷獨孤劍塚",
    "w-xiuzhen/sword-tomb",
    {
      "alias": true
    }
  ],
  [
    "嵩山少林藏經閣",
    "w-xiuzhen/shaolin"
  ],
  [
    "少林寺",
    "w-xiuzhen/shaolin",
    {
      "alias": true
    }
  ],
  [
    "藏經閣",
    "w-xiuzhen/shaolin",
    {
      "alias": true
    }
  ],
  [
    "蓬萊仙島",
    "w-xiuzhen/penglai"
  ],
  [
    "醉仙亭",
    "w-xiuzhen/penglai",
    {
      "alias": true
    }
  ],
  [
    "蓬萊仙島醉仙亭",
    "w-xiuzhen/penglai",
    {
      "alias": true
    }
  ],
  [
    "西方極樂大雷音寺",
    "w-xiuzhen/western-heaven"
  ],
  [
    "西方極樂",
    "w-xiuzhen/western-heaven",
    {
      "alias": true
    }
  ],
  [
    "大雷音寺",
    "w-xiuzhen/western-heaven",
    {
      "alias": true
    }
  ],
  [
    "崑崙之巔崑崙鏡",
    "w-xiuzhen/kunlun-mirror"
  ],
  [
    "崑崙鏡",
    "w-xiuzhen/kunlun-mirror",
    {
      "alias": true
    }
  ],
  [
    "崑崙之巔",
    "w-xiuzhen/kunlun-mirror",
    {
      "alias": true
    }
  ],
  [
    "白駝山莊",
    "w-xiake/villa-gate"
  ],
  [
    "白駝山",
    "w-xiake/villa-gate",
    {
      "alias": true
    }
  ],
  [
    "桃花島",
    "w-xiake/peach-pavilion"
  ],
  [
    "積翠亭",
    "w-xiake/peach-pavilion",
    {
      "alias": true
    }
  ],
  [
    "俠客島",
    "w-xiake/xiake-isle"
  ],
  [
    "俠客島碼頭",
    "w-xiake/xiake-isle",
    {
      "alias": true
    }
  ],
  [
    "北京正陽門",
    "w-xiake/beijing-gate"
  ],
  [
    "北京",
    "w-xiake/beijing-gate",
    {
      "alias": true
    }
  ],
  [
    "正陽門",
    "w-xiake/beijing-gate",
    {
      "alias": true
    }
  ],
  [
    "靈鷲宮",
    "w-xiake/lingjiu-hall"
  ],
  [
    "靈鷲宮大殿",
    "w-xiake/lingjiu-hall",
    {
      "alias": true
    }
  ],
  [
    "古墓",
    "w-xiake/tomb-hall"
  ],
  [
    "活死人墓",
    "w-xiake/tomb-hall",
    {
      "alias": true
    }
  ],
  [
    "寒玉床",
    "w-xiake/tomb-hall",
    {
      "alias": true
    }
  ],
  [
    "天龍寺",
    "w-xiake/tianlong-temple"
  ],
  [
    "牟尼堂",
    "w-xiake/tianlong-temple",
    {
      "alias": true
    }
  ],
  [
    "五毒教祭壇",
    "w-xiake/wudu-altar"
  ],
  [
    "五毒教",
    "w-xiake/wudu-altar",
    {
      "alias": true
    }
  ],
  [
    "公開亭",
    "w-pili/entry"
  ],
  [
    "時間城",
    "w-pili/time-city"
  ],
  [
    "時間樹",
    "w-pili/time-city",
    {
      "alias": true
    }
  ],
  [
    "涼心居",
    "w-pili/liangxin-house"
  ],
  [
    "封劍塔",
    "w-pili/fengjian-tower"
  ],
  [
    "騰龍殿",
    "w-pili/tenglong-hall"
  ],
  [
    "磐隱神宮",
    "w-pili/heaven-altar"
  ],
  [
    "第四神柱",
    "w-pili/heaven-altar",
    {
      "alias": true
    }
  ],
  [
    "火焰魔城",
    "w-pili/ash-pass"
  ],
  [
    "魔界玄都",
    "w-pili/xuandu-gate"
  ],
  [
    "玄都",
    "w-pili/xuandu-gate",
    {
      "alias": true
    }
  ],
  [
    "風雲城南城門",
    "w-fengyun/entry"
  ],
  [
    "南城門",
    "w-fengyun/entry",
    {
      "alias": true
    }
  ],
  [
    "紫禁皇城",
    "w-fengyun/wind-eye"
  ],
  [
    "太和殿階",
    "w-fengyun/wind-eye",
    {
      "alias": true
    }
  ],
  [
    "興雲莊",
    "w-fengyun/sutra-pavilion"
  ],
  [
    "梅園書閣",
    "w-fengyun/sutra-pavilion",
    {
      "alias": true
    }
  ],
  [
    "黃金塔",
    "w-fengyun/ring-heaven"
  ],
  [
    "五嶽祭壇",
    "w-xiuzhen/taishan-altar"
  ],
  [
    "泰山幻境",
    "w-xiuzhen/taishan-altar",
    {
      "alias": true
    }
  ],
  [
    "秦皇陵紫禁地宮",
    "w-xiuzhen/qin-tomb"
  ],
  [
    "秦皇陵",
    "w-xiuzhen/qin-tomb",
    {
      "alias": true
    }
  ],
  [
    "同福客棧",
    "w-xiuzhen/inn"
  ],
  [
    "同福棧",
    "w-xiuzhen/inn",
    {
      "alias": true
    }
  ],
  [
    "金庸修真錄客棧",
    "w-xiuzhen/inn",
    {
      "alias": true
    }
  ],
  [
    "松風客棧",
    "mountains/cloud-inn"
  ],
  [
    "星隱山客棧",
    "mountains/cloud-inn",
    {
      "alias": true
    }
  ],
  [
    "松風棧",
    "mountains/cloud-inn",
    {
      "alias": true
    }
  ]
];
LANDMARKS.push(...WORLD_LANDMARKS);
// 第二行星費摩爾帝國（fillmore）的地標。
LANDMARKS.push(
  ['費摩爾皇都星港', 'fillmore/port'],
  ['皇都廣場', 'fillmore/plaza'],
  ['諾耶・希爾提斯騎士館', 'fillmore/knight-hall'],
  ['帝國競技場', 'fillmore/arena'],
  ['王宮白銀門', 'fillmore/palace-gate'],
  ['費摩爾觀星台', 'fillmore/observatory'],
  ['紅岩高地', 'fillmore/red-rock'],
  ['紅岩旅店', 'fillmore/inn'],
  ['斷劍酒館', 'fillmore/tavern'],
);
// 藍圖中已規劃但尚未獨立成房的高階地點：先以別名指向現有對應場景，讓 travel／path 可直達。
LANDMARKS.push(
  ['萬壽道藏', 'w-xiake/wanshou-cave', { alias: true }],
  ['百花谷', 'w-xiake/baihua-valley', { alias: true }],
  ['絕情谷底', 'w-xiake/jueqing-bottom', { alias: true }],
  ['皇城密庫', 'w-jianghu/royal-vault-entry', { alias: true }],
  ['梅莊', 'w-jianghu/meizhuang-gate', { alias: true }],
  ['福威鏢局', 'w-xiake/escort', { alias: true }],
  ['鎖妖塔', 'w-xiuzhen/lock-tower-1', { alias: true }],
  ['天界・南天門', 'w-xiuzhen/south-heaven-gate', { alias: true }],
  ['凌霄寶殿', 'w-xiuzhen/lingxiao-hall', { alias: true }],
  ['六天之界', 'w-pili/six-heavens-rift', { alias: true }],
  ['凌雲窟', 'w-fengyun/lingyun-cave', { alias: true }],
  ['拜劍山莊', 'w-fengyun/baijian-courtyard', { alias: true }],
  ['金錢幫', 'w-fengyun/tea-pavilion', { alias: true }],
  ['精靈月光城', 'w-kok/moonlit-gate', { alias: true }],
  ['死靈塔', 'w-kok/necro-tower', { alias: true }],
  ['月光村', 'w-lost/moon-village', { alias: true }],
  ['沉沒王宮', 'w-lost/sunken-palace-throne', { alias: true }],
  ['平安京', 'w-dream/suzaku-gate', { alias: true }],
  ['天朝京城', 'w-eastern/imperial-gate', { alias: true }],
  ['諾頓王國', 'w-eastern/norton-bastion', { alias: true }],
  ['AP 騎士團駐地', 'hasuha/ap-barracks', { alias: true }],
  ['費摩爾皇都', 'fillmore/port', { alias: true }],
);
// 藍圖後續階段新地圖的地標。
LANDMARKS.push(
  ['蜀山鎖妖塔・鎮門', 'w-xiuzhen/lock-tower-1'],
  ['鎖妖塔第七層・鎮獄殿', 'w-xiuzhen/lock-tower-7'],
  ['蓬萊仙市', 'w-xiuzhen/penglai-market'],
  ['靈泉客棧', 'w-xiuzhen/lingquan-inn'],
  ['東海龍宮', 'w-xiuzhen/east-sea-gate'],
  ['水晶龍王殿', 'w-xiuzhen/dragon-king-hall'],
  ['月華宮', 'w-kok/moonlit-palace'],
  ['銀葉庭', 'w-kok/silverleaf-garden'],
  ['矮人鐵爐堡', 'w-kok/dwarf-gate'],
  ['鍛造王座', 'w-kok/dwarf-king-hall'],
  ['地心熔爐', 'w-kok/dwarf-forge'],
  ['聖光騎士堡', 'w-kok/holy-gate'],
  ['大聖堂', 'w-kok/holy-cathedral'],
  ['龍骨關', 'w-kok/dragon-gate'],
  ['龍焰谷地', 'w-kok/dragon-valley'],
  ['公會試煉場', 'w-kok/trial-ground'],
  ['月光酒館', 'w-lost/moon-tavern'],
  ['重整公會營地', 'w-lost/moon-camp'],
  ['遺詔密室', 'w-lost/sunken-palace-vault'],
  ['古神封印祭壇', 'w-lost/ancient-altar'],
  ['封印核心', 'w-lost/ancient-altar-heart'],
  ['百花谷茅屋', 'w-xiake/baihua-hut'],
  ['蝶泉', 'w-xiake/baihua-spring'],
  ['絕情谷底寒潭', 'w-xiake/jueqing-coldpool'],
  ['萬壽道藏藏經廊', 'w-xiake/wanshou-library'],
  ['萬壽道藏悟道石室', 'w-xiake/wanshou-altar'],
  ['血刀門總壇', 'w-xiake/xuedao-mainhall'],
  ['血刀門地牢', 'w-xiake/xuedao-cell'],
  ['梅莊琴室', 'w-jianghu/meizhuang-qin'],
  ['梅莊棋軒', 'w-jianghu/meizhuang-qi'],
  ['梅莊書齋', 'w-jianghu/meizhuang-shu'],
  ['梅莊畫閣', 'w-jianghu/meizhuang-hua'],
  ['梅莊湖底地牢', 'w-jianghu/meizhuang-dungeon'],
  ['向陽巷', 'w-jianghu/xiangyang-alley'],
  ['福威鏢局老宅', 'w-jianghu/fuwei-old-house'],
  ['五霸岡', 'w-jianghu/wubagang-top'],
  ['皇城密庫大殿', 'w-jianghu/royal-vault-hall'],
  ['血菩提岩洞', 'w-fengyun/blood-bodhi'],
  ['十強武道石壁', 'w-fengyun/ten-walls'],
  ['火麒麟巢穴', 'w-fengyun/qilin-nest'],
  ['拜劍山莊問劍正廳', 'w-fengyun/baijian-hall'],
  ['三分校場', 'w-fengyun/sanfen-ground'],
  ['議事三堂', 'w-fengyun/three-halls'],
  ['冰封神殿', 'w-fengyun/ice-palace'],
  ['龍元密壇', 'w-fengyun/dragon-altar'],
  ['六天古殿', 'w-pili/six-heavens-temple'],
  ['棄天帝降臨之巔', 'w-pili/six-heavens-altar'],
  ['死國魖族深淵', 'w-pili/youdu-abyss'],
  ['死國王座', 'w-pili/youdu-throne'],
  ['萬堺朝城外環', 'w-pili/wanjie-outer'],
  ['皇城南門', 'w-eastern/imperial-gate'],
  ['六扇門衙門', 'w-eastern/six-doors'],
  ['太學書院', 'w-eastern/academy'],
  ['御花園', 'w-eastern/garden'],
  ['天朝鑄造坊', 'w-eastern/tianchao-forge'],
  ['聖殿騎士堡', 'w-eastern/norton-bastion'],
  ['龍骨荒原', 'w-eastern/dragonbone-waste'],
  ['精靈泉', 'w-eastern/spirit-spring'],
  ['幽冥鬼市', 'w-eastern/ghost-market'],
  ['幽冥鬼市深層', 'w-eastern/ghost-market-deep'],
  ['朱雀門', 'w-dream/suzaku-gate'],
  ['御靈大道', 'w-dream/onmyo-avenue'],
  ['百鬼夜行街', 'w-dream/hyakki-street'],
  ['羅生門', 'w-dream/rashomon'],
  ['大江山妖巢', 'w-dream/oeyama-nest'],
  ['皇極禁宮內殿', 'w-dream/huangji-inner'],
  ['皇極禁宮寶庫', 'w-dream/huangji-vault'],
  ['王都魔導前線', 'capital/magi-trench'],
  ['王都地下避難所', 'capital/bunker'],
  ['AP 騎士團駐地營房', 'hasuha/ap-barracks'],
  ['魔導大戰前線壕溝', 'hasuha/arcane-trench'],
  ['拉特蘭地下掩體', 'hasuha/lateran-bunker'],
  ['費摩爾貴族區', 'fillmore/noble-quarter'],
  ['帝國競技場地下', 'fillmore/arena-undercroft'],
);
// v81 古龍線新場景地標。
LANDMARKS.push(
  ['興雲莊內堂', 'w-fengyun/xingyun-hall'],
  ['東海畫舫', 'w-fengyun/hua-fang'],
  ['移花宮', 'w-fengyun/yihua-palace'],
  ['蝙蝠島內殿', 'w-fengyun/bat-island-hall'],
  ['神水宮', 'w-fengyun/shenshui-palace'],
  ['大漠魔宮', 'w-fengyun/damo-palace'],
  ['太平王府', 'w-fengyun/taiping-mansion'],
  ['金鵬王朝別院', 'w-fengyun/jinpeng-hall'],
);
// v84–v87 金庸補遺新場景地標。
LANDMARKS.push(
  ['遼東雪原', 'w-xiake/liaodong-snowfield'],
  ['商家堡', 'w-xiake/shangjia-fort'],
  ['藥王谷', 'w-xiake/yao-valley'],
  ['苗人鳳居所・雪谷', 'w-xiake/miao-snow-valley'],
  ['胡家舊居・刀廬', 'w-xiake/hujia-cottage'],
  ['杭州西湖・紅花會分舵', 'w-xiake/hangzhou-westlake'],
  ['六和塔', 'w-xiake/liuhe-pagoda'],
  ['回疆沙漠', 'w-xiake/huijiang-desert'],
  ['天山雙鷹居', 'w-xiake/tianshan-shuangying'],
  ['高昌迷宮・入口', 'w-xiake/gaochang-maze-gate'],
  ['高昌迷宮・深處', 'w-xiake/gaochang-maze-deep'],
  ['高昌迷宮・寶庫', 'w-xiake/gaochang-treasure'],
  ['鴛鴦客棧', 'w-xiake/yuanyang-inn'],
  ['鴛鴦橋', 'w-xiake/yuanyang-bridge'],
  ['仁者無敵堂', 'w-xiake/renzhe-hall'],
  ['光明頂・明教總壇', 'w-xiake/guangming-altar'],
  ['武當山・紫霄宮', 'w-xiake/wudang-zixiao'],
  ['峨嵋金頂・清修台', 'w-xiake/emei-summit'],
  ['曼陀山莊', 'w-xiake/mantuo-villa'],
  ['燕子塢', 'w-xiake/yanziwu'],
  ['聚賢莊', 'w-xiake/juxian-zhuang'],
  ['臨安・牛家村', 'w-xiake/niujiacun'],
  ['嘉興・醉仙樓', 'w-xiake/jiaxing-tavern'],
  ['峨嵋金頂', 'w-xiake/emei-jinding'],
  ['絕情谷・斷腸崖', 'w-xiake/duanchang-cliff'],
  ['華山・劍廬', 'w-xiake/huashan-jianlu'],
  ['華山・思過崖', 'w-xiake/huashan-siguo'],
  ['金蛇洞', 'w-xiake/jinshe-cave'],
  ['溫家堡', 'w-xiake/wenjia-bao'],
  ['雪山派・凌霄城', 'w-xiake/snow-mountain'],
  ['摩天崖', 'w-xiake/moti-ya'],
  ['荊州大牢', 'w-xiake/jingzhou-prison'],
  ['天寧寺', 'w-xiake/tianning-temple'],
);
// v89–v91 鹿鼎記新場景地標。
LANDMARKS.push(
  ['揚州・麗春院外安全前哨', 'w-xiake/lichun-court'],
  ['廈門・東海渡口', 'w-xiake/xiamen-ferry'],
  ['台灣・延平郡王府府門', 'w-xiake/yanping-gate'],
  ['台灣・延平郡王府偏廳', 'w-xiake/yanping-side-hall'],
  ['莫斯科・克里姆林宮', 'w-xiake/moscow-palace'],
  ['莫斯科・沙皇殿', 'w-xiake/moscow-throne'],
  ['三聖庵', 'w-xiake/sansheng-an'],
  ['延平郡王府', 'w-xiake/yanping-palace'],
  ['麗春院', 'w-xiake/lichun'],
);
// v92–v93 風雲補遺新場景地標。
LANDMARKS.push(
  ['天池殺手營', 'w-fengyun/tianchi-camp'],
  ['生死門', 'w-fengyun/shengsi-gate'],
  ['無雙城・如來塔', 'w-fengyun/wushuang-tower'],
  ['天門外關', 'w-fengyun/tianmen-outer'],
  ['驚寂崖', 'w-fengyun/jingji-cliff'],
  ['北飲刀廬', 'w-fengyun/nie-house'],
);
// v94 凡人修仙傳・人界篇新場景地標與區域。
LANDMARKS.push(
  ['七玄門後山', 'w-fanren-human/qixuan-back'],
  ['神手谷', 'w-fanren-human/shenshou-valley'],
  ['太南小會坊市', 'w-fanren-human/tainan-market'],
  ['黃楓谷執事堂', 'w-fanren-human/huangfeng-hall'],
  ['百藥園', 'w-fanren-human/baicao-garden'],
  ['岳麓殿', 'w-fanren-human/yuelu-hall'],
  ['掩月宗山門', 'w-fanren-human/yanyue-gate'],
  ['血色禁地外圍林地', 'w-fanren-human/blood-woods'],
  ['血色禁地中心石殿', 'w-fanren-human/blood-palace'],
  ['落雲宗山門', 'w-fanren-human/luoyun-gate'],
  ['魁星島坊市', 'w-fanren-human/kuixing-isle'],
  ['妙音門駐地', 'w-fanren-human/miaoyin-post'],
  ['天星城', 'w-fanren-human/tianxing-city'],
  ['天星城・外星海傳送廳', 'w-fanren-human/tianxing-teleport'],
  ['聖山腳', 'w-fanren-human/shengshan-foot'],
  ['元磁山秘殿', 'w-fanren-human/yuancishan-hall'],
  ['逆星盟暗樁', 'w-fanren-human/nixing-camp'],
  ['外星海深淵', 'w-fanren-human/outer-sea'],
  ['風希洞府', 'w-fanren-human/fengxi-cave'],
  ['虛天殿鬼霧通道', 'w-fanren-human/xutian-mist'],
  ['虛天殿內殿・寶光閣', 'w-fanren-human/xutian-treasure'],
  ['天南正魔盟議事廳', 'w-fanren-human/zhenmo-hall'],
  ['墜魔谷靈燭果林', 'w-fanren-human/zhuimo-woods'],
  ['墜魔谷上古傳送陣', 'w-fanren-human/zhuimo-array'],
  ['大晉皇城坊市', 'w-fanren-human/dajin-market'],
  ['陰羅宗分壇', 'w-fanren-human/yinluo-altar'],
  ['崑吾山鑄靈堂', 'w-fanren-human/kunwu-forge'],
  ['崑吾山封魔塔頂', 'w-fanren-human/kunwu-tower'],
  ['小極宮寒驪大殿', 'w-fanren-human/hanli-hall'],
  ['小極宮空間裂隙飛昇通道', 'w-fanren-human/feisheng-rift'],
);
AREAS.push({ zone: 'w-fanren-human', levels: '180–1110', how: '萬界星門 portal fanren' });

// 藍圖後續階段：東方故事（w-eastern）、異想世界（w-dream）與星團本體（capital／hasuha／fillmore）
// 的新房間、NPC、物品與劇情。只新增既有區域名下的內容；既有房間僅新增出口，不改原有 exit／spawn／story。
// 由各 zone 檔尾端呼叫 applyEastDreamExtras(zoneId, zone)。

const npcBase = (o) => ({
  name: o.name,
  ids: o.ids,
  gender: o.gender || 'male',
  level: o.level,
  desc: o.desc,
  flags: o.flags || [],
  skills: {
    unarmed: o.level, force: o.level, dodge: Math.round(o.level * 0.82), parry: o.level,
    literate: Math.min(100, Math.max(20, Math.round(o.level / 4))),
  },
  enable: { unarmed: 'unarmed', parry: 'unarmed', force: 'force' },
  drops: o.drops || [],
  ask: o.ask || {},
  chat: o.chat || { chance: 0.03, lines: ['……'] },
});

const DATA = {
  'w-eastern': {
    exits: {
      'east-town': { north: 'imperial-gate', south: 'ghost-market' },
      'west-road': { north: 'norton-bastion' },
    },
    items: {
      'imperial-ledger': {
        name: '皇城密帳', ids: ['imperial ledger', 'secret ledger', '皇城密帳', '密帳', '暗帳'], unit: '冊',
        type: 'misc', value: 2500, weight: 1,
        desc: '以黑綾封面的密帳，記著皇城暗衛與幽冥鬼市之間見不得光的銀錢往來；翻開最後一頁，朱筆圈著一個模糊的官印。',
      },
      'dragonbone-shard': {
        name: '龍骨結晶', ids: ['dragonbone shard', 'dragon bone', '龍骨結晶', '龍骨', '結晶'], unit: '塊',
        type: 'misc', value: 3200, weight: 1,
        desc: '從龍骨荒原骨龍眉心取出的蒼白結晶，入手冰涼，仔細聽能聽見低沉的龍吟在骨節間迴盪。',
      },
      'imperial-command-token': {
        name: '皇城密令', ids: ['imperial command token', 'command token', '皇城密令', '密令'], unit: '面',
        type: 'misc', value: 6000, weight: 1,
        desc: '六扇門指揮使親手蓋印的密令，憑此可調動京城各坊眼線；日後江湖若有暗潮，這面密令或許還能派上用場。',
      },
    },
    rooms: {
      'imperial-gate': {
        name: '天朝京城・皇城南門',
        desc: '朱紅城牆高聳入雲，重簷城樓上懸著「天朝」金匾，城門兩側各立四名甲士。門內是一條筆直的青石御道，東側六扇門衙門的銅獅在日光下泛著冷光，西側太學的讀書聲隨風飄出；北面御花園的梅枝越過牆頭，南面回到喬陰縣街。',
        exits: { south: 'east-town', east: 'six-doors', west: 'academy', north: 'garden' },
        flags: ['outdoor', 'city'],
        spawns: [{ npc: 'imperial-guard', max: 1 }],
        details: {
          '城門|金匾|甲士': '城門甲士的甲片擦得雪亮，領頭那名侍衛腰間掛著一枚六扇門的銅牌，目光掃過每個進城的人。',
          '御道|青石|梅枝': '御道的青石被馬車碾出兩道淺淺的車轍；牆頭探出的梅枝上，幾朵早開的白梅還沾著晨露。',
        },
      },
      'six-doors': {
        name: '六扇門衙門',
        desc: '衙門前立著一對張口的銅獅，門楣上「六扇門」三字漆色深沉。堂內兩壁掛滿海捕文書與山川輿圖，桌上堆著一疊疊卷宗；指揮使陸懷安負手站在案後，正與一名捕快低聲交代密令。西面是皇城南門，東面是鑄造坊。',
        exits: { west: 'imperial-gate', east: 'tianchao-forge' },
        flags: ['city'],
        spawns: [{ npc: 'six-doors-captain', max: 1 }],
        details: {
          '銅獅|衙門': '銅獅的爪下各按著一枚石球，球面被往來百姓摸得發亮；捕快說那是求「六扇門明鏡高懸」的彩頭。',
          '輿圖|卷宗|海捕文書': '牆上最大那幅輿圖用朱砂圈出了幽冥鬼市與皇城之間的一條暗線，旁邊批註著「暗衛往來，慎查」。',
        },
      },
      'academy': {
        name: '太學書院',
        desc: '書院的青瓦白牆圍著一座講堂與藏書樓，庭中老槐樹下擺著幾張石桌，幾名太學生正低頭抄錄經義。廊下墨香被風送來，混著紙頁翻動的細響；東面出書院便是皇城南門。',
        exits: { east: 'imperial-gate' },
        flags: ['city'],
        spawns: [{ npc: 'academy-scholar', max: 1 }],
        details: {
          '老槐|石桌|太學生': '老槐的樹蔭下壓著一塊鎮紙石，石上刻著歷屆狀元的名字，最舊的字跡已被風雨磨平。',
          '藏書樓|經義|紙頁': '藏書樓的門半掩著，隱約能看見架上整齊排著《天朝實錄》與各地州志，其中一冊被人抽出半截。',
        },
      },
      'garden': {
        name: '御花園',
        desc: '御花園裡假山疊石、曲水穿橋，早梅與晚菊竟在同一座園中並放。花徑深處有一座涼亭，亭柱上刻著前朝詩人的題句；園丁正低頭修剪梅枝，一個穿夜行衣的暗衛悄無聲息地立在假山後。南面回到皇城南門。',
        exits: { south: 'imperial-gate' },
        flags: ['outdoor', 'city'],
        spawns: [{ npc: 'garden-keeper', max: 1 }, { npc: 'chao-assassin', max: 1 }],
        details: {
          '假山|涼亭|曲水': '假山的洞窟裡藏著一個被油布包住的包裹，打開只有幾枚制式相同的暗鏢，鏢身刻著一個「內」字。',
          '梅枝|菊花|花徑': '梅枝的切口十分齊整，園丁說那是夜裡有人翻牆留下的；花徑盡頭的石板上，還能看見一枚沾泥的靴印。',
        },
      },
      'tianchao-forge': {
        name: '天朝鑄造坊',
        desc: '鑄造坊內爐火燒得通紅，風箱拉動時發出低沉呼嘯，牆上掛著一排排劍坯與槍頭。這裡專門為禁軍與六扇門打造兵器，爐台後的鑄劍師歐冶青正用鐵鉗夾出一柄燒紅的短刀。西面回到六扇門衙門。',
        exits: { west: 'six-doors' },
        flags: ['city'],
        spawns: [{ npc: 'tianchao-smith', max: 1 }],
        details: {
          '爐火|風箱|劍坯': '風箱的皮囊上補了好幾塊補丁，每拉一下便發出像老人喘息般的聲響；爐火映得整面牆上的劍坯一片血紅。',
          '鐵鉗|短刀|槍頭': '鐵鉗夾著的短刀刀身上，已隱隱浮現一層水波似的花紋；歐冶青說那是「百鍊紋」，要反覆折打百次才會出現。',
        },
      },
      'norton-bastion': {
        name: '諾頓王國・聖殿騎士堡',
        desc: '城堡以灰白巨石壘成，塔樓上飄著繡有聖光劍紋的白色旗幟，城垛間架著保衛王國的弩砲。穿銀白鎧甲的聖騎士在庭院中巡行，演武場上傳來整齊的長槍頓地聲；南面沿著諾頓大陸大道可回雪亭鎮，東面是龍骨荒原。',
        exits: { south: 'west-road', east: 'dragonbone-waste' },
        flags: ['outdoor', 'city'],
        spawns: [{ npc: 'norton-captain', max: 1 }],
        details: {
          '塔樓|旗幟|弩砲': '旗幟在風裡展開，聖光劍紋被夕照鍍上一層金邊；弩砲的弦上搭著三支箭，鏈條卻繞得有幾處不自然。',
          '演武場|騎士|長槍': '演武場邊豎著一面新漆的木牌：「近日荒原有異聲，夜間不得單身出堡。」漆色還未乾透。',
        },
      },
      'dragonbone-waste': {
        name: '諾頓王國・龍骨荒原',
        desc: '荒原上散落著巨大的蒼白骨架，半截龍頭骨斜插在風化的岩層中，眼眶深處長滿苔蘚。灼熱的風穿過肋骨間的空隙，發出低沉如龍吟的呼嘯；一頭骨龍伏在龍首骨前，眼眶裡閃著幽綠的光。西面是聖殿騎士堡，北面通往精靈泉。',
        exits: { west: 'norton-bastion', north: 'spirit-spring' },
        flags: ['outdoor', 'wild'],
        spawns: [{ npc: 'bone-drake', max: 1 }],
        details: {
          '龍骨|骨架|龍頭骨': '龍頭骨上有著刀劍劈砍的舊痕，最深的幾道一直裂到鼻腔；骨縫裡卡著一截已經鏽成黑鐵的矛尖。',
          '苔蘚|岩層|風': '背陰處的苔蘚厚得像一層綠絨，手按上去卻乾燥得發脆；荒原的風裡帶著鐵鏽與硫磺的味道。',
        },
      },
      'spirit-spring': {
        name: '諾頓王國・精靈泉',
        desc: '一汪碧綠泉水從古樹根系間湧出，水面浮著細碎的銀光，四周的草木比別處高出一截，連岩縫裡的花都開得格外精神。守護者立在泉眼旁，掌心托著一顆映著水光的晶石；南面順著枯骨小徑可回龍骨荒原。',
        exits: { south: 'dragonbone-waste' },
        flags: ['outdoor'],
        spawns: [{ npc: 'spring-guardian', max: 1 }],
        details: {
          '泉水|泉眼|銀光': '泉水清澈得能看見水底每一枚卵石，偶爾有細小的銀魚從指縫間游過；喝一口，胸中煩悶頓時消散。',
          '古樹|根系|晶石': '古樹的根鬚像蟠龍般盤住泉眼；守護者說這棵樹在諾頓王國建國之前便已存在，從未枯過一季。',
        },
      },
      'ghost-market': {
        name: '幽冥鬼市',
        desc: '鬼市藏在一條終年不見日光的長巷裡，兩側燈籠燃著幽綠的火，攤位上擺著紙錢、冥器、不知從哪座古墓掘出的銅鏡與玉器。戴著斗笠的鬼市商人敲著算盤，幾道半透明的影子在攤前徘徊；北面回到喬陰縣街，西面通往鬼市深層。',
        exits: { north: 'east-town', west: 'ghost-market-deep' },
        flags: ['city'],
        spawns: [{ npc: 'ghost-merchant', max: 1 }],
        details: {
          '燈籠|幽綠|長巷': '燈籠的骨架是用細竹紮的，糊紙上畫著從未見過的符紋；火光跳動時，那些符紋像在紙面上慢慢游走。',
          '銅鏡|玉器|冥器': '一面銅鏡的鏡背鑄著「幽冥」二字，鏡面卻照不出人影，只映出一條通往更深處的石階。',
        },
      },
      'ghost-market-deep': {
        name: '幽冥鬼市深層',
        desc: '石階往下盤旋了三折，空氣驟然變冷，牆壁上的水珠凝成薄霜。最深處只有一間石室，桌上攤著幾本泛黃的帳冊，鬼差鎖魂拿著鐵鏈守在門邊，背後是一扇緊閉的玄鐵門；東面沿石階可回鬼市。',
        exits: { east: 'ghost-market' },
        flags: [],
        spawns: [{ npc: 'ghost-bailiff', max: 1 }],
        details: {
          '石階|薄霜|石室': '石階上有一行濕腳印，走到一半便突兀地消失，像是來人突然被什麼帶走了一般。',
          '帳冊|玄鐵門|鐵鏈': '最近一本帳冊的封皮上寫著「天朝某年某月，暗衛支銀三千」，字跡與皇城密帳上的批註如出一轍。',
        },
      },
    },
    npcs: {
      'imperial-guard': npcBase({
        name: '皇城南門侍衛 秦武', ids: ['qin wu', 'imperial guard', '秦武', '皇城南門侍衛'], level: 90,
        desc: '秦武守了皇城南門九年，甲冑上的每一道刮痕都記得來歷。他話不多，眼睛卻極尖，能從人群裡一眼看出誰的腰牌是偽造的。',
        ask: { '皇城|暗潮|密帳': '近來城內不太平，六扇門的陸指揮使正在查一樁暗帳。你要問詳情，進城往東去六扇門衙門找他。' },
        chat: { chance: 0.04, lines: ['入城請出示腰牌。', '皇城南門酉時落鎖，別誤了時辰。'] },
        drops: [{ item: 'common/jing-pill', chance: 0.25 }],
      }),
      'six-doors-captain': npcBase({
        name: '六扇門指揮使 陸懷安', ids: ['lu huaian', 'six doors captain', '陸懷安', '六扇門指揮使'], level: 110,
        desc: '陸懷安年約四十，面容清瘦，一襲玄色官袍洗得發白。他手邊總擱著一盞冷掉的茶，卻能在半夜第一個聽見衙門外的腳步聲；京城的暗流，都逃不過他這雙眼睛。',
        flags: ['boss'],
        ask: {
          '皇城|暗潮|密令|密帳': '近來皇城暗衛與幽冥鬼市勾連，帳目全被記在一本密帳上。太學的孔博士曾見過抄本，你去問問他；查到什麼，立刻回報。',
          '覆命|暗潮|皇城': '密帳追回來了？好——暗衛的根比想像中深，這面密令你收著，往後查案可調動各坊眼線。',
        },
        chat: { chance: 0.04, lines: ['六扇門辦案，憑的是證據。', '京城的水很深，別只看見表面那一層。'] },
        drops: [{ item: 'common/jindan-pill', chance: 0.25 }],
      }),
      'academy-scholar': npcBase({
        name: '太學博士 孔明遠', ids: ['kong mingyuan', 'academy scholar', '孔明遠', '太學博士'], level: 50,
        desc: '孔明遠教了三十年經義，最近卻總在課上走神。他袖中藏著一冊從藏書樓抄出的密帳副本，已經連著三夜沒睡好，眼下掛著兩圈青黑。',
        ask: { '密帳|太學|暗潮': '那本密帳是有人塞進藏書樓的。我抄了一份，裡頭記著皇城暗衛的銀兩去向，最後一頁還蓋著御花園的印……你千萬小心。' },
        chat: { chance: 0.04, lines: ['讀書人並非只會空談。', '藏書樓的書，有時比刀劍更危險。'] },
        drops: [{ item: 'common/jing-pill', chance: 0.3 }],
      }),
      'garden-keeper': npcBase({
        name: '御花園老園丁 周伯', ids: ['old zhou', 'garden keeper', '周伯', '老園丁', '御花園老園丁'], level: 40,
        desc: '周伯在御花園修了四十年花木，認得每一株梅樹的脾氣。他看見了不該看的夜行人，卻只把剪刀磨得更亮，把秘密藏在花徑的落葉底下。',
        ask: { '密帳|御花園|暗潮': '夜裡確實有人翻牆，踩壞了我三株白梅。他們腰間都掛著一枚銅牌，往假山後的涼亭去了；你若查帳，別忘了問問東邊鑄造坊的歐冶青，暗衛的兵器都是他打的。' },
        chat: { chance: 0.04, lines: ['花要修，人也得修。', '昨晚風大，梅枝又斷了一截。'] },
        drops: [{ item: 'common/jing-pill', chance: 0.35 }],
      }),
      'chao-assassin': npcBase({
        name: '皇城暗衛 影七', ids: ['ying qi', 'imperial shadow', '影七', '皇城暗衛'], level: 110,
        desc: '影七穿著與夜色同色的窄袖勁裝，面巾下只露出一雙沒有溫度的眼睛。他是皇城暗衛中最擅長藏身的一個，此刻卻像在等人找上門。',
        flags: ['elite'],
        ask: { '暗衛|密帳|皇城': '……你找到這裡，是陸懷安給你的膽子？密帳就在我身上，有本事自己來拿。' },
        chat: { chance: 0.03, lines: ['……', '夜深了，不該來的地方就別來。'] },
        drops: [
          { item: 'w-eastern/imperial-ledger', chance: 1 },
          { item: 'common/salve', chance: 0.3 },
          { item: 'w-eastern/side-earthvein-record', chance: 0.1 },
        ],
      }),
      'norton-captain': npcBase({
        name: '諾頓聖騎士團長 加雷斯', ids: ['gareth', 'norton captain', '加雷斯', '諾頓聖騎士團長'], level: 130,
        desc: '加雷斯披著綴有聖光劍紋的白色披風，腰間長槍的槍尖在一次抵禦荒原魔物的戰役中崩了一角，他卻始終沒有換掉。他的聲音沉穩，像聖殿的鐘聲。',
        flags: ['boss'],
        ask: {
          '聖騎士|榮耀|諾頓': '龍骨荒原近來有骨龍甦醒，精靈泉的水也開始發冷。你若想證明諾頓的騎士之道，先去問問精靈泉的守護者，再替我取回龍骨結晶。',
          '覆命|榮耀|諾頓': '龍骨結晶……你果然沒有辜負這份榮耀。諾頓的旗幟會記得你的名字；這枚聖騎士信物，你當得起。',
        },
        chat: { chance: 0.04, lines: ['以聖光為誓，護此一方安寧。', '騎士的榮耀不在鎧甲上，而在背後的百姓身上。'] },
        drops: [{ item: 'common/jindan-pill', chance: 0.3 }],
      }),
      'spring-guardian': npcBase({
        name: '精靈泉守護者 瑟薇婭', ids: ['sevia', 'spring guardian', '瑟薇婭', '精靈泉守護者'], level: 145,
        desc: '瑟薇婭在泉邊守了三個世紀，銀色長髮間別著一片不會枯萎的綠葉。她的眼睛像泉水一樣清澈，能看見謊言在水面漾起的漣漪。',
        flags: ['boss'],
        ask: {
          '聖泉|精靈泉|龍骨|骨龍': '骨龍本是古戰場的守墓獸，被荒原深處的魔氣喚醒了。它眉心那塊龍骨結晶是泉水的靈源，只有取回結晶，泉水才能恢復溫暖。',
          '覆命|聖泉|龍骨': '水溫已經回來了。你把結晶交給騎士堡的加雷斯吧，他等著用這份證明重振諾頓的士氣。',
        },
        chat: { chance: 0.04, lines: ['泉水記得每一個來過的人。', '別讓荒原的風，吹熄了心裡的光。'] },
        drops: [{ item: 'common/yuanying-fruit', chance: 0.15 }],
      }),
      'bone-drake': npcBase({
        name: '荒原骨龍', ids: ['bone drake', 'dragonbone drake', '荒原骨龍', '骨龍'], level: 135,
        desc: '骨龍伏在龍首骨前，空洞的眼眶裡亮著幽綠的魂火。它的鱗肉早已風化殆盡，只剩下泛著玉色的骨架，每一根肋骨都像一柄彎刀。',
        flags: ['elite', 'animal'],
        ask: { '龍骨|骨龍|荒原': '（骨龍的魂火微微一晃，似乎在打量你；它沒有開口，只有低沉的骨鳴從胸腔裡傳出。）' },
        chat: { chance: 0.03, lines: ['*骨龍的魂火明滅了一下，發出低沉的骨鳴。', '荒原的風穿過它的肋骨，呜咽如笛。'] },
        drops: [
          { item: 'w-eastern/dragonbone-shard', chance: 1 },
          { item: 'common/rare-hide', chance: 0.25 },
          { item: 'common/jindan-pill', chance: 0.3 },
        ],
      }),
      'ghost-merchant': npcBase({
        name: '鬼市商人 黑三', ids: ['hei san', 'ghost merchant', '黑三', '鬼市商人'], level: 120,
        desc: '黑三常年戴著一頂壓低眉眼的大斗笠，十根手指上戴了七枚成色各異的戒指。鬼市裡沒有他弄不到的東西，前提是你別問來路。',
        ask: { '鬼市|幽冥|暗帳|密帳': '鬼市的帳不給活人看，不過……你若替我把深層那扇玄鐵門後的帳冊帶出來，我倒是可以指點你找誰問。' },
        chat: { chance: 0.04, lines: ['紙錢、冥器、古墓銅鏡，樣樣都有。', '鬼市的規矩：買定離手，不問來路。'] },
        drops: [{ item: 'common/jing-pill', chance: 0.3 }, { item: 'common/comet-crystal', chance: 0.08 }],
      }),
      'ghost-bailiff': npcBase({
        name: '鬼差 鎖魂', ids: ['suo hun', 'ghost bailiff', '鎖魂', '鬼差'], level: 160,
        desc: '鎖魂披著一件看不出年代的皂衣，手中鐵鏈每一節都刻著細密的符文。他守在玄鐵門前，似乎在等一個能看懂帳冊的人——或者等一個不該來的人。',
        flags: ['elite'],
        ask: { '帳冊|玄鐵門|鬼市': '這扇門後的帳，記的可不是鬼市的生意。你若真要看，得先問過我手裡的鎖鏈。' },
        chat: { chance: 0.04, lines: ['活人莫入深層。', '鎖住的不是門，是門後的東西。'] },
        drops: [{ item: 'common/jindan-pill', chance: 0.35 }, { item: 'common/comet-crystal', chance: 0.12 }],
      }),
      'tianchao-smith': npcBase({
        name: '天朝鑄劍師 歐冶青', ids: ['ouye qing', 'imperial smith', '歐冶青', '天朝鑄劍師'], level: 100,
        desc: '歐冶青出身鑄劍世家，掌中老繭厚得像一層鐵。他為六扇門打過不少暗衛的短刃，也為禁軍鑄過百鍊長槍，說起兵器便停不下來。',
        ask: { '暗衛|密帳|兵器|鑄造': '暗衛的兵器都是我打的，統一是薄刃短鏢，鏢身陰刻一個「內」字。近來有人多訂了三十套，訂單上的印記卻是御花園的……你自己斟酌。' },
        chat: { chance: 0.04, lines: ['好鋼要百鍊，好人也一樣。', '暗衛的鏢，我可不願再打了。'] },
        drops: [{ item: 'common/jing-pill', chance: 0.3 }],
      }),
    },
    stories: [
      {
        id: 'w-eastern-imperial-tide', title: '天朝皇城暗潮', giver: 'six-doors-captain', topic: '皇城|暗潮|密帳',
        min: 60, levels: '60–120',
        intro: '天朝京城表面歌舞昇平，暗地裡卻有一股暗衛勢力與幽冥鬼市勾連，帳目不明、銀錢暗流。六扇門指揮使陸懷安在衙門裡等你，要你循著一本密帳，把這股暗潮翻出水面。',
        steps: [
          {
            title: '密令', desc: '到天朝京城・六扇門衙門向指揮使陸懷安打聽「皇城暗潮」，接下查帳密令。',
            goal: { type: 'ask', npc: 'w-eastern/six-doors-captain', topic: '皇城|暗潮|密令' },
            done: '陸懷安將一紙密令推到你面前：「太學孔博士曾見過密帳抄本，你去問問他；暗衛在城裡的眼線不少，凡事小心。」',
            reward: { exp: 4000, pot: 1000, gold: 1500 },
          },
          {
            title: '太學訪卷', desc: '到皇城南門西側的太學書院，向孔明遠博士詢問「密帳」的來歷。',
            goal: { type: 'ask', npc: 'w-eastern/academy-scholar', topic: '密帳|太學|暗潮' },
            done: '孔明遠壓低聲音：「密帳抄本上記的銀兩，最後都流進御花園。夜裡有人在假山後接頭，我瞧見那人袖口繡著暗紋。」',
            reward: { exp: 5000, pot: 1200, gold: 1800 },
          },
          {
            title: '暗衛現形', desc: '到皇城北面的御花園，擊敗藏在假山後的皇城暗衛影七。',
            goal: { type: 'kill', target: 'w-eastern/chao-assassin', count: 1 },
            done: '影七的兵刃落地，面巾下露出一張毫無表情的臉：「密帳……就在我懷裡。你以為拿走它，就能動得了皇城暗衛的根？」',
            reward: { exp: 7000, pot: 1800, gold: 2500 },
          },
          {
            title: '取得密帳', desc: '從影七身上取得「皇城密帳」，再回御花園找老園丁周伯核對夜行道。',
            goal: { type: 'collect', item: 'w-eastern/imperial-ledger', count: 1 },
            done: '密帳最後一頁蓋著一枚模糊的御花園印，旁邊批著「銀三千，付鬼市」。周伯看了一眼，默默指向東邊的鑄造坊。',
            reward: { exp: 4000, pot: 1200, gold: 1500 },
          },
          {
            title: '御園對質', desc: '在御花園向老園丁周伯詢問「密帳」與夜行人的去向。',
            goal: { type: 'ask', npc: 'w-eastern/garden-keeper', topic: '密帳|御花園|暗潮' },
            done: '周伯把剪刀往腰間一別：「暗衛的兵器是東邊鑄造坊打的，歐冶青那老頭多半也被蒙在鼓裡。你去問問他，再回衙門吧。」',
            reward: { exp: 5000, pot: 1200, gold: 1800 },
          },
          {
            title: '回衙覆命', desc: '回到六扇門衙門，向陸懷安回報「覆命」與密帳真相。',
            goal: { type: 'ask', npc: 'w-eastern/six-doors-captain', topic: '覆命|暗潮|皇城' },
            done: '陸懷安翻完密帳，眼中寒光一閃：「好一個暗衛！」他當場簽發皇城密令交給你：「往後京城若有暗潮，這面密令可調動各坊眼線。」',
            reward: { exp: 12000, pot: 3000, gold: 6000, title: '皇城暗潮', items: ['w-eastern/imperial-command-token'] },
          },
        ],
        finale: '密帳既出，暗衛在京城布下的銀錢網被六扇門連夜查封。御花園的白梅落了幾瓣在青石板上，皇城的夜還是一樣深，只是從此多了一雙替你留意的眼睛。',
        thanks: '陸懷安把冷茶換成熱的，推到你面前：「六扇門欠你一個人情。往後在皇城走動，報我的名字。」',
      },
      {
        id: 'w-eastern-norton-glory', title: '諾頓聖騎士榮耀', giver: 'norton-captain', topic: '諾頓|聖騎士|榮耀',
        min: 80, levels: '80–150',
        intro: '諾頓王國的聖殿騎士堡外，龍骨荒原的骨龍甦醒，精靈泉的水溫驟降。聖騎士團長加雷斯要你沿著古老誓言走一趟：問守護者、取龍骨結晶，證明什麼才是諾頓的騎士榮耀。',
        steps: [
          {
            title: '聖殿受命', desc: '到諾頓王國・聖殿騎士堡，向聖騎士團長加雷斯打聽「聖騎士榮耀」。',
            goal: { type: 'ask', npc: 'w-eastern/norton-captain', topic: '聖騎士|榮耀|諾頓' },
            done: '加雷斯將一枚舊槍尖放在你掌心：「荒原的骨龍醒了。先去精靈泉問問瑟薇婭，她知道龍骨結晶的意義。」',
            reward: { exp: 6000, pot: 1600, gold: 2200 },
          },
          {
            title: '精靈泉問', desc: '經龍骨荒原往北到精靈泉，向守護者瑟薇婭詢問「龍骨」與泉水的異狀。',
            goal: { type: 'ask', npc: 'w-eastern/spring-guardian', topic: '聖泉|精靈泉|龍骨|骨龍' },
            done: '瑟薇婭捧起一掬冰涼的泉水：「骨龍眉心的龍骨結晶是泉眼的靈源。取回它，荒原的風才會停。」',
            reward: { exp: 7000, pot: 1800, gold: 2500 },
          },
          {
            title: '荒原骨龍', desc: '回到龍骨荒原，擊敗守在龍首骨前的荒原骨龍。',
            goal: { type: 'kill', target: 'w-eastern/bone-drake', count: 1 },
            done: '骨龍的魂火在骨鳴中熄滅，巨大的骨架緩緩伏回荒原。它眉心那塊蒼白的結晶滾落到你腳邊。',
            reward: { exp: 10000, pot: 2600, gold: 3200 },
          },
          {
            title: '龍骨結晶', desc: '取得「龍骨結晶」，帶回精靈泉給瑟薇婭看看。',
            goal: { type: 'collect', item: 'w-eastern/dragonbone-shard', count: 1 },
            done: '龍骨結晶回到泉邊，水面上的銀光重新亮起；瑟薇婭點頭：「泉眼暖了。拿去給加雷斯吧，他等著這份證明。」',
            reward: { exp: 5000, pot: 1500, gold: 2000 },
          },
          {
            title: '騎士榮耀', desc: '回到聖殿騎士堡，把龍骨結晶交給加雷斯，領受諾頓的榮耀。',
            goal: { type: 'ask', npc: 'w-eastern/norton-captain', topic: '覆命|榮耀|諾頓' },
            done: '加雷斯接過結晶，親手將一枚刻著聖光劍紋的信物別在你胸前：「你證明了騎士的榮耀不在鎧甲，而在願意為他人走進荒原的那一步。」',
            reward: { exp: 16000, pot: 4000, gold: 8000, title: '諾頓榮耀', items: ['w-eastern/norton-paladins-token'] },
          },
        ],
        finale: '精靈泉重新冒出溫熱的水氣，龍骨荒原的風聲也柔和下來。諾頓王國的白色旗幟在暮色中獵獵作響，像是在向遠道而來的騎士致意。',
        thanks: '加雷斯拍了拍你的肩：「諾頓王國記得你。若有一天荒原再起風，騎士堡的大門永遠為你開著。」',
      },
    ],
  },

  'w-dream': {
    exits: {
      'entry': { east: 'suzaku-gate' },
      'clock-town': { east: 'huangji-inner' },
    },
    items: {
      'huangji-blood-jade': {
        name: '皇極血玉', ids: ['huangji blood jade', 'blood jade', '皇極血玉', '血玉'], unit: '枚',
        type: 'misc', value: 4200, weight: 1,
        desc: '通體暗紅的玉珮，內部隱約有金絲般的血脈紋路流動；握在掌心時，能感到一股與皇極龍訣同源的炙熱脈動。',
      },
      'onmyo-talisman': {
        name: '陰陽封符', ids: ['onmyo talisman', 'sealing talisman', '陰陽封符', '封符'], unit: '張',
        type: 'misc', value: 2200, weight: 1,
        desc: '晴明親手書寫的封妖符，朱砂中混著金粉，符紙邊角有陰陽魚的暗紋。貼在門楣上，能令百鬼暫退。',
      },
    },
    rooms: {
      'suzaku-gate': {
        name: '平安京・朱雀門',
        desc: '朱紅的朱雀門矗立在異界裂隙的盡頭，門柱上纏著注連繩與白色紙垂，風一吹便沙沙作響。門後是一條被燈火照得發青的大道，隱約能聽見百鬼的低語；西面回到新手村，東面是御靈大道，北面則通往百鬼夜行街。',
        exits: { west: 'entry', east: 'onmyo-avenue', north: 'hyakki-street' },
        flags: ['outdoor', 'city'],
        spawns: [{ npc: 'mo-jianming', max: 1 }],
        details: {
          '朱雀門|注連繩|紙垂': '門柱上的朱漆有些斑駁，卻在注連繩的遮護下透著一股莊嚴之氣；紙垂隨風翻飛，像在驅趕什麼看不見的東西。',
          '裂隙|燈火|平安京': '門後的世界像是被一層薄霧隔開，燈火的顏色偏青，連腳步聲都比現世輕了幾分。',
        },
      },
      'onmyo-avenue': {
        name: '平安京・御靈大道',
        desc: '大道兩側林立著紙燈籠與陰陽師的符牌，賣式神符的攤位前排著幾個戴烏帽子的行人。空氣裡有線香與舊紙的味道，遠處傳來踏盤的鈴聲；西面是朱雀門，北面通往羅生門。',
        exits: { west: 'suzaku-gate', north: 'rashomon' },
        flags: ['outdoor', 'city'],
        spawns: [{ npc: 'onmyo-disciple', max: 1 }],
        details: {
          '紙燈籠|符牌|攤位': '一盞燈籠上畫著白狐，旁邊的符牌寫著「晴明神社・封符」；攤主正把一疊朱砂符小心收進木匣。',
          '線香|鈴聲|行人': '鈴聲從大道盡頭的羅生門方向傳來，時緊時緩，像是在為誰引路。',
        },
      },
      'hyakki-street': {
        name: '平安京・百鬼夜行街',
        desc: '街上的燈火忽明忽暗，戴著面具的妖怪與提燈的幽影擦肩而過，卻沒有人真正看清彼此的臉。一間掛著狐狸招牌的茶屋前，玉藻前倚著欄杆，笑意盈盈地望向你；南面是朱雀門，東面通往羅生門。',
        exits: { south: 'suzaku-gate', east: 'rashomon' },
        flags: ['city'],
        spawns: [{ npc: 'tamamo', max: 1 }],
        details: {
          '狐狸招牌|茶屋|面具': '茶屋的布簾上繡著九條尾巴的狐狸，簾後飄出甜膩的香氣；坐在門邊的妖怪摘下面具，面具下卻是一張沒有五官的臉。',
          '燈火|幽影|旅客': '燈火映在濕漉漉的石板上，把每個走過的人影拉得很長；有個提著紙燈籠的孩子跑過，轉眼便消失在街角。',
        },
      },
      'rashomon': {
        name: '平安京・羅生門',
        desc: '巨大的羅生門立在平安京的北端，門樓上棲著一隻展翼遮天的黑羽天狗，金眸在夜色中亮得像兩盞燈。門下堆著被風吹落的符紙與枯葉；西面是百鬼夜行街，南面是御靈大道，北面通往大江山妖巢。',
        exits: { west: 'hyakki-street', south: 'onmyo-avenue', north: 'oeyama-nest' },
        flags: ['outdoor'],
        spawns: [{ npc: 'tengu', max: 1 }],
        details: {
          '門樓|天狗|黑羽': '門樓的瓦片上留著幾道深深的爪痕，天狗的羽翼輕輕一振，便有幾片黑羽打著旋落在你腳邊。',
          '符紙|枯葉|門下': '地上的符紙大多已經被雨打濕，朱砂卻沒有暈開；其中一張寫著「封」字，邊角還染著暗紅。',
        },
      },
      'oeyama-nest': {
        name: '大江山・妖巢',
        desc: '山腹深處的洞窟裡燃著幽藍的鬼火，石壁上嵌著無數張扭曲的面孔，像是被妖氣封在岩中。洞窟中央的石座上，酒吞童子拎著一隻巨大的酒葫蘆，半闔的眼裡滿是醉意與危險；南面路口通往羅生門。',
        exits: { south: 'rashomon' },
        flags: ['cave'],
        spawns: [{ npc: 'shuten', max: 1 }],
        details: {
          '鬼火|石壁|面孔': '幽藍的火焰沒有溫度，照亮石壁上那些似哭似笑的面孔；湊近看，每一張的面容竟都有些像活人。',
          '酒葫蘆|石座|妖氣': '酒葫蘆上繫著一條斷掉的紅繩，葫蘆口飄出的酒香濃烈得讓人頭暈；石座下壓著半截古老封印。',
        },
      },
      'huangji-inner': {
        name: '皇極禁宮內殿',
        desc: '殿內沒有窗，四壁嵌著夜明珠，照得滿室清冷。龍紋金柱之間，皇極大長老玄冥盤坐在玉臺上，面前擺著一局未下完的棋；東面書架上全是皇極門的舊典，北面一扇青銅門通往寶庫。西面回到御法宗外門鎮。',
        exits: { west: 'clock-town', north: 'huangji-vault' },
        flags: ['city'],
        spawns: [{ npc: 'huangji-elder', max: 1 }],
        details: {
          '夜明珠|金柱|棋局': '棋局上黑白子廝殺正烈，黑子大龍被圍，卻在角落留了一手劫材；玄冥說這局棋下了三十年，還沒有人能解。',
          '青銅門|書架|舊典': '書架最上層的《皇極血脈錄》書脊已被翻得發白，夾著一枚暗紅色的玉珮拓片，與銅門上的花紋一模一樣。',
        },
      },
      'huangji-vault': {
        name: '皇極禁宮・寶庫',
        desc: '青銅門後是一間不大的石室，架上陳著歷代皇極門主留下的玉器與兵器，空氣裡滿是乾燥的沉香。皇極禁衛統領玄鐵抱臂立在石室中央，腰間懸著一枚與眾不同的暗紅玉珮；南面回到內殿。',
        exits: { south: 'huangji-inner' },
        flags: ['city'],
        spawns: [{ npc: 'huangji-warden', max: 1 }],
        details: {
          '玉器|兵器|沉香': '架上的兵器大多沒有開刃，只作儀仗之用；其中一柄古劍的劍格上刻著「玄」字，護手處磨得十分光滑。',
          '暗紅玉珮|石室|玄鐵': '玄鐵腰間的那枚血玉與拓片上的紋路相同，玉中血絲隱隱流轉；他說這是歷代禁衛統領的信物。',
        },
      },
    },
    npcs: {
      'mo-jianming': npcBase({
        name: '天劍派大師兄 莫劍明', ids: ['mo jianming', 'jianming', '莫劍明', '天劍派大師兄'], level: 150,
        desc: '莫劍明一身洗得發白的青衫，腰間懸著一柄沒有劍穗的長劍。他追查平安京的妖氣一路到此，劍眉間帶著幾分風塵，卻仍站得筆直。',
        flags: ['boss'],
        ask: {
          '百鬼|平安京|封妖': '平安京的陰陽界裂隙鬆動，百鬼夜行街的妖怪開始往現世滲透。我追查至此，卻被羅生門的天狗擋住；你若肯出手，先去問問街上的玉藻前，她知道妖巢的入口。',
          '覆命|平安京|百鬼': '大天狗與酒吞童子都已伏誅，裂隙也穩住了。天劍派欠你一份人情，這枚晴明留下的封符你收著，往後遇上妖邪或許有用。',
        },
        chat: { chance: 0.04, lines: ['劍不在快，在心定。', '這平安京的妖氣，比我在中原遇到的都濃。'] },
        drops: [{ item: 'common/jindan-pill', chance: 0.3 }],
      }),
      'onmyo-disciple': npcBase({
        name: '陰陽師學徒 土御門晴', ids: ['tsuchimikado haru', 'onmyo disciple', '土御門晴', '陰陽師學徒'], level: 120,
        desc: '年輕的陰陽師學徒抱著一卷比自己還高的符紙，烏帽子戴得歪歪的。他正照著晴明留下的符譜練習，腳邊已經燒壞了三張符。',
        ask: { '陰陽|平安京|封符|百鬼': '晴明大人說，羅生門上的天狗與大江山裡的酒吞童子是一夥的。若要封妖，得先過天狗那一關；大江山的妖巢，從羅生門往北走就是。' },
        chat: { chance: 0.04, lines: ['這張符的筆順好像又錯了……', '晴明大人說，陰陽之道，貴在平衡。'] },
        drops: [{ item: 'common/jing-pill', chance: 0.3 }],
      }),
      'tamamo': npcBase({
        name: '玉藻前', ids: ['tamamo', 'tamamo-no-mae', '玉藻前', '九尾狐'], level: 215,
        desc: '玉藻前倚在茶屋欄杆前，九條雪白的狐尾在身後輕輕搖曳，一雙金眸彎成月牙。她身上甜膩的香氣讓人心神微漾，笑容裡卻藏著千年道行的審視。',
        flags: ['boss'],
        ask: {
          '妖氣|百鬼|玉藻': '哎呀，天劍派的劍客終於找了幫手？羅生門上的大天狗最愛把守要道，酒吞童子則躲在大江山的妖巢裡——你若要封妖，可得先把這兩位「老朋友」請走。',
          '封印|妖巢|玉藻': '妖巢的封印在酒吞童子的石座底下，你得先讓他醒不過來；拿回封印，再回到朱雀門找莫劍明，這平安京的夜才能安靜。',
        },
        chat: { chance: 0.04, lines: ['公子，要喝杯茶嗎？', '這平安京的月色，千年來都沒變過呢。'] },
        drops: [{ item: 'common/jindan-pill', chance: 0.4 }],
      }),
      'tengu': npcBase({
        name: '大天狗', ids: ['tengu', 'daitengu', '大天狗', '黑羽天狗'], level: 200,
        desc: '大天狗展開雙翼立在羅生門上，漆黑的羽毛邊緣泛著鐵青的光，金眸俯視著來人。它手持羽團扇，每扇一下，便有風刃割裂空氣。',
        flags: ['boss'],
        ask: { '天狗|羅生門|百鬼': '凡人，退下。羅生門不是你能踏足的地方；若執意要過，便拿你的劍來說話。' },
        chat: { chance: 0.03, lines: ['*大天狗振了振雙翼，幾片黑羽落在門樓上。', '區區凡人，也敢闖平安京？'] },
        drops: [{ item: 'w-dream/onmyo-talisman', chance: 0.4 }, { item: 'common/jindan-pill', chance: 0.35 }],
      }),
      'shuten': npcBase({
        name: '酒吞童子', ids: ['shuten', 'shuten-doji', '酒吞童子', '大江山之主'], level: 225,
        desc: '酒吞童子半躺在妖巢石座上，一手支著頭，一手晃著酒葫蘆，葫蘆裡倒出的酒液竟是暗紅色。他醉眼朦朧，周身妖氣卻濃得讓洞窟裡的鬼火都矮了三分。',
        flags: ['boss'],
        ask: { '酒吞|妖巢|封印': '哈……人類也敢闖我的酒宴？石座下的封印？那種東西，早就該爛在土裡了。來，讓我看看你的骨頭夠不夠硬。' },
        chat: { chance: 0.03, lines: ['*酒吞童子仰頭灌了一口酒，暗紅的酒液順著下巴滴落。', '再來一壺！'] },
        drops: [{ item: 'w-dream/onmyo-talisman', chance: 1 }, { item: 'common/jindan-pill', chance: 0.4 }],
      }),
      'huangji-elder': npcBase({
        name: '皇極大長老 玄冥', ids: ['xuanming', 'huangji elder', '玄冥', '皇極大長老'], level: 230,
        desc: '玄冥的鬚髮皆白，穿著一襲沒有紋飾的墨色長袍，坐在玉臺上像一尊不動的古鐘。他面前的棋局下了三十年，皇極門的血脈與秘密都藏在他那一雙看透世情的眼裡。',
        flags: ['boss'],
        ask: {
          '皇極|血脈|血玉': '皇極門的血脈之謎，不在血統，而在那枚歷代相傳的血玉。禁衛統領玄鐵守著寶庫裡的玉珮，卻不知自己也只是棋盤上的一子；你去問問他吧。',
          '覆命|血脈|皇極': '血玉歸位，皇極門的舊賬總算有了交代。玄冥將玉珮收回匣中，輕嘆：「血脈會斷，道統不能斷。往後皇極的事，還要仰仗你。」',
        },
        chat: { chance: 0.04, lines: ['棋局未終，何必急著落子。', '皇極之道，在強，更在能馭強。'] },
        drops: [{ item: 'common/jindan-pill', chance: 0.4 }],
      }),
      'huangji-warden': npcBase({
        name: '皇極禁衛統領 玄鐵', ids: ['xuantie', 'huangji warden', '玄鐵', '皇極禁衛統領'], level: 170,
        desc: '玄鐵生于皇極門旁支，自幼被選入禁衛，一身橫練功夫配上那柄古劍，未嘗一敗。他腰間懸著一枚暗紅玉珮，眼神如鐵，只認門規、不認人情。',
        flags: ['elite'],
        ask: { '禁宮|血玉|皇極': '寶庫重地，閒人止步。血玉是皇極歷代門主信物，玄冥長老若叫你來取，也得先問過我手中的劍。' },
        chat: { chance: 0.03, lines: ['禁宮之內，不得喧嘩。', '玄鐵只認門規。'] },
        drops: [
          { item: 'w-dream/huangji-blood-jade', chance: 1 },
          { item: 'common/jindan-pill', chance: 0.35 },
        ],
      }),
    },
    stories: [
      {
        id: 'w-dream-hyakki-night', title: '百鬼夜行・平安京封妖', giver: 'mo-jianming', topic: '百鬼|平安京|封妖',
        min: 140, levels: '140–240',
        intro: '異界裂隙的鬆動讓平安京的百鬼夜行重現人間。天劍派大師兄莫劍明追查妖氣而至，卻被羅生門的天狗擋住去路；他請你問明玉藻前的口風，穿過羅生門、直搗大江山妖巢，把裂隙重新封上。',
        steps: [
          {
            title: '朱雀門問劍', desc: '到異想世界新手村東側的平安京・朱雀門，向天劍派大師兄莫劍明打聽「百鬼夜行」。',
            goal: { type: 'ask', npc: 'w-dream/mo-jianming', topic: '百鬼|平安京|封妖' },
            done: '莫劍明收劍入鞘：「羅生門上的大天狗把守著去路，大江山妖巢裡還有一個酒吞童子。你先去百鬼夜行街問問玉藻前，她曉得妖巢的底細。」',
            reward: { exp: 9000, pot: 2400, gold: 3200 },
          },
          {
            title: '妖街問狐', desc: '經羅生門前的百鬼夜行街，向玉藻前打聽「妖氣」與百鬼的來歷。',
            goal: { type: 'ask', npc: 'w-dream/tamamo', topic: '妖氣|百鬼|玉藻' },
            done: '玉藻前掩唇一笑：「大天狗守著羅生門，酒吞童子躲在大江山。公子若想封妖，可得先把這兩位『老朋友』請走呢。」',
            reward: { exp: 10000, pot: 2600, gold: 3600 },
          },
          {
            title: '羅生門天狗', desc: '登上羅生門，擊敗展翼遮天的黑羽大天狗。',
            goal: { type: 'kill', target: 'w-dream/tengu', count: 1 },
            done: '大天狗的黑羽紛落如雨，金眸中的光芒漸漸黯淡。羅生門上的妖風一滯，通往大江山的山道終於顯露出來。',
            reward: { exp: 15000, pot: 3800, gold: 5000 },
          },
          {
            title: '大江山妖巢', desc: '穿過羅生門往北進入大江山妖巢，擊敗酒吞童子。',
            goal: { type: 'kill', target: 'w-dream/shuten', count: 1 },
            done: '酒吞童子的酒葫蘆滾落在地，暗紅的酒液滲進石縫。妖巢深處的封印重新亮起微光，洞窟裡的鬼火一盞盞熄滅。',
            reward: { exp: 22000, pot: 5500, gold: 7000 },
          },
          {
            title: '妖巢封印', desc: '回到百鬼夜行街，向玉藻前確認「封印」是否穩固。',
            goal: { type: 'ask', npc: 'w-dream/tamamo', topic: '封印|妖巢|玉藻' },
            done: '玉藻前瞇起金眸：「封印穩了。你回朱雀門告訴莫劍明吧，就說平安京的夜，今宵可以安睡了。」',
            reward: { exp: 10000, pot: 2600, gold: 3600 },
          },
          {
            title: '覆命平安', desc: '回到平安京・朱雀門，向莫劍明回報「平安京」百鬼已封。',
            goal: { type: 'ask', npc: 'w-dream/mo-jianming', topic: '覆命|平安京|百鬼' },
            done: '莫劍明望向恢復清朗的朱雀門：「妖氣散了，裂隙也穩住了。這枚晴明留下的封符你帶著，往後平安京再有事，天劍派與你同往。」',
            reward: { exp: 32000, pot: 8000, gold: 10000, title: '百鬼封妖', items: ['w-dream/onmyo-talisman'] },
          },
        ],
        finale: '平安京的紙燈籠一盞盞亮回正常的暖黃色，百鬼夜行街的幽影散入夜色，羅生門上只剩幾片黑羽在風裡打轉。朱雀門的注連繩輕輕晃動，像在向歸人點頭。',
        thanks: '莫劍明朝你抱拳：「劍道一途，最難的是知道何時該出劍。你做得很好。」',
      },
      {
        id: 'w-dream-huangji-blood', title: '皇極血脈之謎', giver: 'huangji-elder', topic: '皇極|血脈|血玉',
        min: 100, levels: '100–190',
        intro: '皇極門的寶庫深處藏著一枚歷代相傳的血玉，內殿長老玄冥卻始終不願讓它重見天日。禁衛統領玄鐵守在青銅門後，一場關於血脈與道統的舊賬，正要從這枚玉珮開始翻起。',
        steps: [
          {
            title: '內殿問玉', desc: '從御法宗外門鎮往東進入皇極禁宮內殿，向大長老玄冥打聽「皇極血脈」。',
            goal: { type: 'ask', npc: 'w-dream/huangji-elder', topic: '皇極|血脈|血玉' },
            done: '玄冥落下一子：「血脈之謎在寶庫的血玉上。玄鐵守著它，卻只認門規；你去問問他，看那枚玉珮究竟藏著什麼。」',
            reward: { exp: 7000, pot: 1800, gold: 2500 },
          },
          {
            title: '寶庫問鐵', desc: '經北面青銅門進入皇極禁宮・寶庫，向禁衛統領玄鐵詢問「血玉」。',
            goal: { type: 'ask', npc: 'w-dream/huangji-warden', topic: '禁宮|血玉|皇極' },
            done: '玄鐵按住腰間玉珮：「血玉只認皇極門主。長老的命令，恕玄鐵不能從——你若真有本事，便來拿。」',
            reward: { exp: 8000, pot: 2000, gold: 2800 },
          },
          {
            title: '禁衛之劍', desc: '在皇極禁宮寶庫中擊敗皇極禁衛統領玄鐵。',
            goal: { type: 'kill', target: 'w-dream/huangji-warden', count: 1 },
            done: '玄鐵的古劍落地，他卻沒有倒下，只是單膝跪地：「好身手……血玉，你拿去吧。希望長老沒有看錯人。」',
            reward: { exp: 12000, pot: 3000, gold: 4000 },
          },
          {
            title: '血玉歸匣', desc: '取得玄鐵身上的「皇極血玉」，帶回內殿。',
            goal: { type: 'collect', item: 'w-dream/huangji-blood-jade', count: 1 },
            done: '血玉入手，內部金絲般的血脈紋路亮了一亮；石室裡沉積多年的沉香氣息忽然濃了幾分。',
            reward: { exp: 6000, pot: 1800, gold: 2200 },
          },
          {
            title: '道統之託', desc: '回到皇極禁宮內殿，將血玉交給玄冥，聽他說完皇極的舊賬。',
            goal: { type: 'ask', npc: 'w-dream/huangji-elder', topic: '覆命|血脈|皇極' },
            done: '玄冥接過血玉，將它放回匣中：「血脈會斷，道統不能斷。往後皇極的事，還要仰仗你。」',
            reward: { exp: 18000, pot: 4500, gold: 8000, title: '皇極血脈', items: ['w-dream/onmyo-talisman'] },
          },
        ],
        finale: '寶庫的青銅門重新合上，夜明珠的光落在棋盤上，那局下了三十年的棋終於有人落下了最後一子。皇極門的舊賬，隨著血玉歸匣而暫告一段落。',
        thanks: '玄冥難得露出一絲笑意：「棋局可以重來，道統卻要有人接著走。你願意的話，皇極內殿的門隨時為你開著。」',
      },
    ],
  },

  capital: {
    exits: {
      'north-gate': { east: 'magi-trench' },
    },
    items: {
      'ancient-cultivator-shard': {
        name: '古修殘晶', ids: ['ancient cultivator shard', 'cultivator shard', '古修殘晶', '殘晶'], unit: '枚',
        type: 'misc', value: 5200, weight: 1,
        desc: '古修殘影消散後留下的半透明晶片，內部封著一縷不曾散去的劍意；對著光看，能瞧見一座雲海間的山峰。',
      },
    },
    rooms: {
      'magi-trench': {
        name: '王都外環・魔導前線',
        desc: '王都北門外的土坡被改成一條曲折的壕溝，溝壁嵌著魔導結界符石，微微泛著藍光。幾名身穿法袍的魔導士正在校準一具星圖儀，遠處是荒蕪平原；西面回到王都北門，北面通往地下避難所。',
        exits: { west: 'north-gate', north: 'bunker' },
        flags: ['outdoor'],
        spawns: [{ npc: 'front-mage-cap', max: 1 }],
        details: {
          '壕溝|結界符石|星圖儀': '結界符石上的經緯線正隨星圖儀轉動；一名魔導士拿粉筆在符石上補了一筆，藍光頓時穩了幾分。',
          '荒蕪平原|法袍|藍光': '平原上偶爾閃過一兩道殘留的魔導餘燼，像是很久以前大戰留下的螢火；法袍的下擺都沾著夜露。',
        },
      },
      'bunker': {
        name: '王都地下避難所',
        desc: '避難所是王都改建時挖出的石室，穹頂很低，牆上掛著舊式油燈與應急乾糧。角落的書架上堆放著各地古修的殘卷，一位老管理者正低頭修補一本被蟲蛀穿的冊子；南面沿石階可回魔導前線。',
        exits: { south: 'magi-trench' },
        flags: [],
        spawns: [{ npc: 'bunker-keeper', max: 1 }, { npc: 'ruin-echo', max: 1 }],
        details: {
          '油燈|乾糧|石室': '油燈的燈芯剪得很短，火光穩定；架上乾糧用油紙包著，每一包都寫了日期與數量。',
          '殘卷|書架|冊子': '那本被蟲蛀的冊子封面上寫著「古修殘夢錄」，翻開來尽是些看不懂的星圖與經脈批註；其中一頁夾著一枚半透明的晶片拓樣。',
        },
      },
    },
    npcs: {
      'front-mage-cap': npcBase({
        name: '王都前線魔導士 伊莉雅', ids: ['ilya', 'front mage', '伊莉雅', '王都前線魔導士'], level: 165,
        desc: '伊莉雅的法袍上繡著星詠塔的銀線，腰間別著一支用慣了的魔杖。她在王都外環守了三年，總愛在換班時抬頭看星星，說那是古修留下的路標。',
        flags: ['boss'],
        ask: {
          '古修|殘夢|星核': '近來王都外環總有人夢見同一座雲海山峰，醒來後說不記得細節。避難所的老陶收著一本《古修殘夢錄》，你去問問他，說不定和上古修士的殘念有關。',
          '覆命|古修|星核': '原來是古修執念未散……你已經幫他把執念放下了。這本《星曆》送你，往後在星團行走，多少能看懂些天象。',
        },
        chat: { chance: 0.04, lines: ['今晚的星象很穩，適合校準結界。', '古修留下的路標，可不是每個人都看得懂的。'] },
        drops: [{ item: 'common/jindan-pill', chance: 0.3 }],
      }),
      'bunker-keeper': npcBase({
        name: '避難所管理者 老陶', ids: ['old tao', 'bunker keeper', '老陶', '避難所管理者'], level: 75,
        desc: '老陶原本是王都圖書館的雜役，避難所改建後便留下來看管那些沒人願意搬走的舊卷。他對每本書放在哪一格都記得清清楚楚，只是眼睛越來越花了。',
        ask: { '古修|星核|殘夢': '那本《古修殘夢錄》我收在架頂，這幾夜書頁總自己翻動。昨晚避難所深處還多了一道影子，穿著古修士的袍子，嘴裡念著「星核未歸」……你若要查，可得小心。' },
        chat: { chance: 0.04, lines: ['這些舊卷啊，比我還老。', '夜深了，避難所的光可不能熄。'] },
        drops: [{ item: 'common/jing-pill', chance: 0.3 }],
      }),
      'ruin-echo': npcBase({
        name: '古修殘影', ids: ['ruin echo', 'ancient echo', '古修殘影', '殘影'], level: 210,
        desc: '那道影子穿著樣式古樸的長袍，身形時濃時淡，面容被一層薄霧遮著。它手中握著一柄半透明的劍，腳下踏著星圖般的紋路，週身流轉著不屬於這個時代的靈壓。',
        flags: ['boss'],
        ask: { '星核|古修|殘夢|殘影': '（古修殘影緩緩抬眼，聲音像從很遠的地方傳來）星核……未歸……你身上……有通往山巔的氣息……' },
        chat: { chance: 0.03, lines: ['*古修殘影的袍角無風自動，星圖紋路忽明忽暗。', '山巔……星核……'] },
        drops: [
          { item: 'capital/ancient-cultivator-shard', chance: 1 },
          { item: 'common/jindan-pill', chance: 0.35 },
        ],
      }),
    },
    stories: [
      {
        id: 'capital-ancient-dream', title: '星團問道・古修殘夢', giver: 'front-mage-cap', topic: '古修|殘夢|星核',
        min: 170, levels: '170–240',
        intro: '王都地下避難所近來有不屬於這個時代的靈壓出沒，值守的魔導士與老管理者都做了同一個夢。王都外環的魔導士伊莉雅請你循著《古修殘夢錄》的線索，查明那位執念未散的古修究竟在等什麼。',
        steps: [
          {
            title: '前線異夢', desc: '到王都北門外的魔導前線，向魔導士伊莉雅打聽「古修殘夢」。',
            goal: { type: 'ask', npc: 'capital/front-mage-cap', topic: '古修|殘夢|星核' },
            done: '伊莉雅收起星圖儀：「避難所的老陶收著《古修殘夢錄》，這幾夜避難所深處也多了道影子。你先去問問他，我替你守著前線。」',
            reward: { exp: 10000, pot: 2600, gold: 3600 },
          },
          {
            title: '殘夢舊卷', desc: '經北面石階進入王都地下避難所，向老陶詢問「古修」與「星核」的事。',
            goal: { type: 'ask', npc: 'capital/bunker-keeper', topic: '古修|星核|殘夢' },
            done: '老陶指了指避難所深處：「那影子嘴裡一直念著『星核未歸』，每到子時就對著東牆發呆。我可不敢靠近，年輕人，你小心些。」',
            reward: { exp: 12000, pot: 3000, gold: 4200 },
          },
          {
            title: '殘影問劍', desc: '在避難所深處面對古修殘影，接下它遲滯了千年的劍意。',
            goal: { type: 'kill', target: 'capital/ruin-echo', count: 1 },
            done: '古修殘影的劍光散成漫天星屑，那道影子漸漸清晰了一瞬，像一位站在雲海山巔的劍客，對你微微頷首。',
            reward: { exp: 22000, pot: 5500, gold: 7000 },
          },
          {
            title: '古修殘晶', desc: '拾取古修殘影留下的「古修殘晶」，帶回前線給伊莉雅。',
            goal: { type: 'collect', item: 'capital/ancient-cultivator-shard', count: 1 },
            done: '殘晶入手微涼，裡面的山峰劍意安靜下來；避難所的舊卷不再自己翻動，油燈的火苗也穩了。',
            reward: { exp: 12000, pot: 3000, gold: 4000 },
          },
          {
            title: '星團問道', desc: '回到王都外環・魔導前線，向伊莉雅回報「覆命」，問明古修執念的來處。',
            goal: { type: 'ask', npc: 'capital/front-mage-cap', topic: '覆命|古修|星核' },
            done: '伊莉雅接過殘晶，對著星圖儀照了許久：「他不是在等星核，是在等一個能接下他劍意的人。如今殘念已散，這本《星曆》你收著吧。」',
            reward: { exp: 36000, pot: 9000, gold: 12000, title: '星團問道', items: ['capital/star-almanac'] },
          },
        ],
        finale: '古修殘影消散後，避難所的舊卷恢復了平靜；伊莉雅把星圖儀重新對準夜空，發現那顆困擾王都多日的異星，終於回到了它應有的軌道上。',
        thanks: '伊莉雅攏了攏被夜風吹亂的髮：「古修的劍意有了傳人，這比什麼星核都重要。往後前線的星圖，記得幫我多看兩眼。」',
      },
    ],
  },

  hasuha: {
    exits: {
      'guild': { east: 'ap-barracks', down: 'lateran-bunker' },
      'canyon-mouth': { south: 'arcane-trench' },
    },
    rooms: {
      'ap-barracks': {
        name: 'AP 騎士團駐地',
        desc: '駐地設在一座舊倉庫改建的石樓裡，牆上掛著 AP 騎士團的星環徽章與一排制式長劍，演武用的木樁被劈得滿是刀痕。代理團長莉瑟正在案前整理出勤名冊；西面回到傭兵公會。',
        exits: { west: 'guild' },
        flags: ['city'],
        spawns: [{ npc: 'ap-commander', max: 1 }],
        details: {
          '星環徽章|長劍|木樁': '徽章下的長劍每一柄都磨得雪亮，劍柄纏著全新皮繩；木樁上的刀痕深淺不一，像是許多年輕騎士練手的痕跡。',
          '名冊|出勤|石樓': '名冊最新一頁寫著「拉特蘭圍城・巡防第三隊」，旁邊有人用紅筆添了「波斯亞斯福特餘黨」幾個小字。',
        },
      },
      'arcane-trench': {
        name: '魔導大戰前線壕溝',
        desc: '壕溝從紅岩峽谷口一路挖到焦土邊緣，溝壁被魔力轟得焦黑，每隔數步便立著一面半透明的魔導護盾。前線魔導師賽琳正扶著護盾基座調整魔力迴路，空氣裡滿是臭氧與焦土的味道；北面回到紅岩峽谷口。',
        exits: { north: 'canyon-mouth' },
        flags: ['outdoor'],
        spawns: [{ npc: 'front-mage', max: 1 }],
        details: {
          '壕溝|焦黑|護盾': '護盾表面浮現出細小的裂痕，又在魔力補充下慢慢癒合；壕溝底部積著一層細碎的魔力結晶砂。',
          '魔力迴路|基座|賽琳': '基座上的迴路用不知名的金屬蝕刻而成，其中一格被人用刀尖撬開，露出裡面的備用核心。',
        },
      },
      'lateran-bunker': {
        name: '拉特蘭地下掩體',
        desc: '掩體由舊時代的地下管廊加固而成，鐵門厚重，牆上掛著應急燈與拉特蘭各區的簡圖。管理員漢克正對照簿冊清點繃帶與壓縮口糧，角落的通訊器不時響起沙沙的電流聲；上樓回到傭兵公會。',
        exits: { up: 'guild' },
        flags: [],
        spawns: [{ npc: 'bunker-archivist', max: 1 }],
        details: {
          '鐵門|應急燈|簡圖': '簡圖上用紅筆圈出了焦土大道與焚城要塞，旁邊寫著「波斯亞斯福特座機出沒」。',
          '簿冊|繃帶|通訊器': '通訊器旁壓著一張未發出的電文：「圍城有三路，北路佯攻，南路藏有座機。」',
        },
      },
    },
    npcs: {
      'ap-commander': npcBase({
        name: 'AP 騎士團代理團長 莉瑟', ids: ['lise', 'ap commander', '莉瑟', 'AP 騎士團代理團長'], level: 180,
        desc: '莉瑟年紀輕輕便接了 AP 騎士團的代理團長，星環徽章別在左胸，右腰懸著一柄慣用的騎士劍。她的嗓音清亮，處理起公務來卻比老騎士還要果斷。',
        flags: ['boss'],
        ask: {
          '圍城|波斯亞斯福特|拉特蘭': '拉特蘭港最近不太平。波斯亞斯福特的殘黨在焦土一帶集結，前線的魔導師賽琳與地下掩體的漢克都說看見了可疑的座機訊號。你先去問問他們，再幫我們把這幫人趕出拉特蘭。',
          '覆命|圍城|拉特蘭': '狄克斯與波斯亞斯福特座機都已被擊毀，拉特蘭的圍城之危解了。AP 騎士團欠你一份大人情，往後拉特蘭港的駐地，你隨時可以來。',
        },
        chat: { chance: 0.04, lines: ['星環不滅，騎士之誓長存。', '拉特蘭的夜，由我們來守。'] },
        drops: [{ item: 'common/jindan-pill', chance: 0.3 }],
      }),
      'front-mage': npcBase({
        name: '前線魔導師 賽琳', ids: ['serin', 'front mage', '賽琳', '前線魔導師'], level: 190,
        desc: '賽琳的魔導護盾比別人厚上一倍，代價是雙手總帶著魔力灼傷的紅痕。她在最前線守了半年，對壕溝裡每一塊結晶砂的來歷都如數家珍。',
        ask: { '前線|魔導|圍城': '波斯亞斯福特的座機每次出現前，壕溝裡的魔力都會先亂上一陣。昨晚我看見它的訊號從焦土大道往焚城要塞去了，那方向正是舊戰區的深處。' },
        chat: { chance: 0.04, lines: ['護盾撐得住，但要有人站在後面。', '魔力迴路又不穩了……'] },
        drops: [{ item: 'common/jindan-pill', chance: 0.3 }],
      }),
      'bunker-archivist': npcBase({
        name: '地下掩體管理員 漢克', ids: ['hank', 'bunker archivist', '漢克', '地下掩體管理員'], level: 100,
        desc: '漢克原是拉特蘭港的倉庫管理員，地下掩體改建後便留下看管物資。他對每一箱繃帶、每一匣子彈的位置都記得清清楚楚，就是耳朵有些背。',
        ask: { '地下|陰謀|拉特蘭': '我這兒的簿冊上記著，近來有人偷偷領走大批燃料與維修零件，簽收的名字卻是已經失蹤的運輸隊長。那些零件若裝到座機上，足夠讓它硬闖拉特蘭港。' },
        chat: { chance: 0.04, lines: ['小聲點，我耳朵不太好。', '物資清單還沒盤完呢。'] },
        drops: [{ item: 'common/jing-pill', chance: 0.3 }],
      }),
    },
    stories: [
      {
        id: 'hasuha-lateran-siege', title: '拉特蘭圍城・波斯亞斯福特陰謀', giver: 'ap-commander', topic: '圍城|波斯亞斯福特|拉特蘭',
        min: 90, levels: '90–140',
        intro: '拉特蘭港外，波斯亞斯福特的殘黨正在集結。AP 騎士團代理團長莉瑟請你前往前線與地下掩體打聽消息，再與騎士團合力擊毀狄克斯與波斯亞斯福特座機，解除拉特蘭的圍城之危。',
        steps: [
          {
            title: '騎士團受命', desc: '到拉特蘭港・AP 騎士團駐地，向代理團長莉瑟打聽「拉特蘭圍城」。',
            goal: { type: 'ask', npc: 'hasuha/ap-commander', topic: '圍城|波斯亞斯福特|拉特蘭' },
            done: '莉瑟攤開拉特蘭防務圖：「前線的賽琳與地下掩體的漢克都發現了異狀。你去問問他們，我們需要知道那台座機躲在什麼地方。」',
            reward: { exp: 6000, pot: 1600, gold: 2400 },
          },
          {
            title: '前線問訊', desc: '到紅岩峽谷口南側的魔導大戰前線壕溝，向魔導師賽琳詢問「圍城」的情報。',
            goal: { type: 'ask', npc: 'hasuha/front-mage', topic: '前線|魔導|圍城' },
            done: '賽琳指著壕溝外的焦土：「座機每次出動前魔力都會先亂，昨晚的訊號就是往焚城要塞的方向去的。」',
            reward: { exp: 7000, pot: 1800, gold: 2800 },
          },
          {
            title: '掩體查帳', desc: '回拉特蘭港經傭兵公會下樓到地下掩體，向管理員漢克詢問「陰謀」的線索。',
            goal: { type: 'ask', npc: 'hasuha/bunker-archivist', topic: '地下|陰謀|拉特蘭' },
            done: '漢克翻出領料簿：「有人冒用失蹤隊長的名字領走大批燃料與維修零件，足夠讓那台座機硬闖拉特蘭港！」',
            reward: { exp: 8000, pot: 2000, gold: 3200 },
          },
          {
            title: '焦土黑騎士', desc: '到焦土大道一帶，擊敗率領殘黨的狄克斯・懷茲梅爾。',
            goal: { type: 'kill', target: 'hasuha/black-knight', count: 1 },
            done: '狄克斯的座機重重摔在焦土上，面甲裂開：「你們……擋不住……波斯亞斯福特……」',
            reward: { exp: 12000, pot: 3000, gold: 4500 },
          },
          {
            title: '焚城要塞', desc: '深入焚城要塞，擊毀波斯亞斯福特座機。',
            goal: { type: 'kill', target: 'hasuha/warlord-mh', count: 1 },
            done: '座機的引擎在轟鳴中熄滅，巨大的殘骸倒進要塞深處。通訊器裡傳來莉瑟的聲音：「座機訊號消失了——拉特蘭的圍城解了！」',
            reward: { exp: 18000, pot: 4500, gold: 7000 },
          },
          {
            title: '拉特蘭守護', desc: '回拉特蘭港・AP 騎士團駐地，向莉瑟回報「覆命」與圍城之危已解。',
            goal: { type: 'ask', npc: 'hasuha/ap-commander', topic: '覆命|圍城|拉特蘭' },
            done: '莉瑟將一枚星環徽章按在你掌心：「拉特蘭欠你一場勝利。往後這座港的夜色，你我一起守。」',
            reward: { exp: 22000, pot: 5500, gold: 9000, title: '拉特蘭守護', items: ['hasuha/mh-alloy'] },
          },
        ],
        finale: '焚城要塞的濃煙在海風裡散開，拉特蘭港的警報燈一盞盞轉回平穩的藍色。AP 騎士團的星環旗在港區重新升起，來往的商船又可以安心靠泊了。',
        thanks: '莉瑟朝著港外吹了聲口哨：「聽見了嗎？那是船笛聲。拉特蘭又活過來了。」',
      },
    ],
  },

  fillmore: {
    exits: {
      'observatory': { north: 'noble-quarter' },
      'arena': { down: 'arena-undercroft' },
    },
    items: {
      'imperial-accolade': {
        name: '帝國騎士勳章', ids: ['imperial accolade', 'knight medal', '帝國騎士勳章', '騎士勳章'], unit: '枚',
        type: 'misc', value: 6800, weight: 1,
        desc: '費摩爾王室親授的銀質勳章，正面是十二騎士舉劍立誓的浮雕，背面刻著受勳者的名字與一行古費摩爾文：「守護即榮耀」。',
      },
      'red-rock-ale': {
        name: '紅岩麥酒', ids: ['red rock ale', 'red-rock-ale', '紅岩麥酒', '麥酒'], unit: '壺',
        type: 'drink', drink: 35, uses: 3, value: 30, weight: 1,
        desc: '紅岩高地的大麥釀成的烈性麥酒，酒液呈琥珀色，入口帶著高原礦物的微鹹；旅店老闆說喝完就不怕高地的風了。',
      },
      'red-rock-jerky': {
        name: '紅岩肉乾', ids: ['red rock jerky', 'red-rock-jerky', '紅岩肉乾', '肉乾'], unit: '包',
        type: 'food', food: 90, value: 18, weight: 1,
        desc: '高地猛禽與高原羊的肉風乾後用紅岩鹽醃過，嚼勁十足、久放不壞，是皇都旅人與哨兵隨身必備的乾糧。',
      },
      'star-port-chip': {
        name: '星港晶片', ids: ['star port chip', 'star-port-chip', '星港晶片', '晶片'], unit: '枚',
        type: 'misc', value: 2200, weight: 1,
        desc: '費摩爾星港流通的記憶晶片，裡面存著航班時刻、泊位編號與商會合約；技師與商販都收，也是一些人拿來炫耀的稀罕玩意。',
      },
    },
    rooms: {
      'noble-quarter': {
        name: '費摩爾皇都・貴族區',
        desc: '貴族區的街道鋪著平整的白石，兩側宅邸的鐵門上鑄著各家族的家徽，窗前掛著厚重的天鵝絨帷幔。貴族貝爾正在自家門廊下餵著白鴿，幾個僕役低聲議論著王室近來的試煉；南面回到觀星台。',
        exits: { south: 'observatory' },
        flags: ['outdoor', 'city'],
        spawns: [{ npc: 'noble-lord', max: 1 }],
        details: {
          '家徽|鐵門|帷幔': '其中一扇鐵門的家徽是斷裂的長劍，貝爾說那是百年前一位戰死於紅岩高地的先祖留下的家徽。',
          '白鴿|門廊|僕役': '白鴿落在貝爾肩上，啄著他掌心的麵包屑；僕役們見了生人，立刻壓低了交談的聲音。',
        },
      },
      'arena-undercroft': {
        name: '帝國競技場地下',
        desc: '競技場地下的石廊比看台更冷，牆上掛著歷代衛冕者的姓名銘牌，火把的光在石壁上晃出長長的影子。衛冕者霍克靠著鐵門擦拭頭盔，挑戰者沃夫岡正在對面活動筋骨；上樓可回競技場沙地。',
        exits: { up: 'arena' },
        flags: ['city'],
        spawns: [{ npc: 'arena-champion', max: 1 }, { npc: 'arena-challenger', max: 1 }],
        details: {
          '銘牌|石廊|火把': '最新一塊銘牌上刻著「霍克・九連勝」，旁邊留著一塊空白的位置，等著下一位衛冕者刻名。',
          '鐵門|頭盔|沃夫岡': '沃夫岡的護腕上纏著新布條，布條邊緣還滲著淡淡的藥草味；他說這一場等了三年。',
        },
      },
    },
    npcs: {
      'noble-lord': npcBase({
        name: '費摩爾貴族 貝爾', ids: ['bell', 'noble lord', '貝爾', '費摩爾貴族'], level: 190,
        desc: '貝爾是費摩爾舊貴族之後，宅邸裡收藏著歷代王室授予的騎士勳章。他雖不再上戰場，卻對騎士的禮儀與試煉規矩如數家珍，說起話來慢條斯理。',
        flags: ['boss'],
        ask: {
          '王室|試煉|費摩爾': '帝國的騎士試煉向來由競技場衛冕者主持，挑戰者必須在沙地上贏得三場。你若有心，去競技場地下問問衛冕者霍克；王室只承認真正守得住榮耀的人。',
          '族徽|王室|試煉': '我們貝爾家的族徽是一柄斷劍，先祖在紅岩高地守到最後一刻。騎士的榮耀從不在勝負，而在敢不敢站在需要你的人身前。',
        },
        chat: { chance: 0.04, lines: ['白鴿只親近心裡安靜的人。', '王室的規矩，可不能只學表面。'] },
        drops: [{ item: 'common/jindan-pill', chance: 0.3 }],
      }),
      'arena-champion': npcBase({
        name: '競技場衛冕者 霍克', ids: ['hawk', 'arena champion', '霍克', '競技場衛冕者'], level: 245,
        desc: '霍克連續九次守住了帝國競技場的衛冕之位，鎧甲左肩留著一道被長槍貫穿的舊痕。他擦頭盔時動作很慢，像是在回想每一場對手的招式，也在等一個能讓他認真的挑戰者。',
        flags: ['boss'],
        ask: {
          '騎士試煉|費摩爾|王家': '騎士試煉不是走過場。先讓貴族區的貝爾大人知道你的來意，再來地下找我；規矩是：點到為止，輸了別記恨。',
          '覆命|試煉|競技': '沃夫岡的槍比三年前更快了，你居然能贏他……不錯。去跟貝爾大人說一聲，他會替你向王室請一枚騎士勳章。',
          '封號|騎士|試煉': '衛冕者的位置，只有能守住它的人才配坐。你通過了試煉，從今天起，費摩爾競技場的沙地上有你的名字。',
        },
        chat: { chance: 0.04, lines: ['沙地不會說謊。', '九連勝不是終點，只是還沒遇到值得的對手。'] },
        drops: [{ item: 'common/jindan-pill', chance: 0.35 }],
      }),
      'arena-challenger': npcBase({
        name: '競技場挑戰者 沃夫岡', ids: ['wolfgang', 'arena challenger', '沃夫岡', '競技場挑戰者'], level: 255,
        desc: '沃夫岡三年前敗在霍克槍下，左臂至今留著一條從肩到肘的疤。他在紅岩高地磨了三年槍，今日重返地下石廊，只為再向衛冕者討教一場。',
        flags: ['elite'],
        ask: { '試煉|挑戰|霍克|騎士': '我來這裡只為一件事：贏回三年前輸掉的那一槍。你若也想爭衛冕者的位置，先過我這一關。' },
        chat: { chance: 0.03, lines: ['這一槍，我練了三年。', '霍克，等著我。'] },
        drops: [{ item: 'common/jindan-pill', chance: 0.35 }],
      }),
    },
    stories: [
      {
        id: 'fillmore-knight-trial', title: '費摩爾騎士試煉', giver: 'arena-champion', topic: '騎士試煉|費摩爾|王家',
        min: 180, levels: '180–280',
        intro: '費摩爾帝國的騎士試煉向來只認實力與榮耀。競技場衛冕者霍克在地下的石廊等你，貴族貝爾則在貴族區等著見證：你得先問明試煉規矩，再擊敗磨槍三年的挑戰者沃夫岡，最後由王室見證封號。',
        steps: [
          {
            title: '衛冕者之約', desc: '到費摩爾皇都・帝國競技場地下，向衛冕者霍克打聽「騎士試煉」。',
            goal: { type: 'ask', npc: 'fillmore/arena-champion', topic: '騎士試煉|費摩爾|王家' },
            done: '霍克放下頭盔：「先讓貴族區的貝爾大人知道你的來意，再回來。規矩只有一條：點到為止，輸了別記恨。」',
            reward: { exp: 12000, pot: 3000, gold: 4200 },
          },
          {
            title: '貴族見證', desc: '經觀星台往北到費摩爾皇都・貴族區，向貴族貝爾說明來意。',
            goal: { type: 'ask', npc: 'fillmore/noble-lord', topic: '王室|試煉|費摩爾' },
            done: '貝爾放下手中的麵包屑：「王室只承認真正守得住榮耀的人。你去擊敗挑戰者沃夫岡，我會在競技場的看台上看著。」',
            reward: { exp: 14000, pot: 3500, gold: 4800 },
          },
          {
            title: '三年之槍', desc: '回到帝國競技場地下，擊敗磨槍三年的挑戰者沃夫岡。',
            goal: { type: 'kill', target: 'fillmore/arena-challenger', count: 1 },
            done: '沃夫岡的長槍脫手，他卻笑了：「三年……還是差你半招。霍克，這次你可得認真守著衛冕者的位置。」',
            reward: { exp: 26000, pot: 6500, gold: 8500 },
          },
          {
            title: '衛冕者覆命', desc: '向衛冕者霍克回報「覆命」，確認試煉結果。',
            goal: { type: 'ask', npc: 'fillmore/arena-champion', topic: '覆命|試煉|競技' },
            done: '霍克點點頭：「不錯。去跟貝爾大人說一聲，他會替你向王室請一枚騎士勳章。」',
            reward: { exp: 14000, pot: 3500, gold: 4800 },
          },
          {
            title: '族徽見證', desc: '到貴族區向貝爾回報試煉結果，請他見證「族徽」與騎士榮耀。',
            goal: { type: 'ask', npc: 'fillmore/noble-lord', topic: '族徽|王室|試煉' },
            done: '貝爾望向宅邸門上的斷劍族徽：「先祖若在，也會為你高興。回競技場地下吧，霍克會親手把封號交給你。」',
            reward: { exp: 14000, pot: 3500, gold: 4800 },
          },
          {
            title: '費摩爾騎士', desc: '回到帝國競技場地下，接受霍克授予「封號」與騎士勳章。',
            goal: { type: 'ask', npc: 'fillmore/arena-champion', topic: '封號|騎士|試煉' },
            done: '霍克把一枚銀質勳章別在你胸前：「從今天起，費摩爾競技場的沙地上有你的名字。守護即榮耀，別忘了這四個字。」',
            reward: { exp: 36000, pot: 9000, gold: 12000, title: '費摩爾騎士', items: ['fillmore/imperial-accolade'] },
          },
        ],
        finale: '競技場地下的火把映著新刻的名字，看台上的貝爾起身鼓掌。沙地還是那片沙地，只是從此多了一位被費摩爾王室承認的騎士。',
        thanks: '霍克把擦好的頭盔重新戴上：「下次再來，我可不會留手。衛冕者的位置，等著你來搶。」',
      },
    ],
  },
};

export function applyEastDreamExtras(zoneId, zone) {
  const data = DATA[zoneId];
  if (!data || !zone) return zone;
  for (const [roomKey, extraExits] of Object.entries(data.exits || {})) {
    const room = zone.rooms?.[roomKey];
    if (!room) throw new Error(`extra-east-dream: room not found ${zoneId}/${roomKey}`);
    room.exits ||= {};
    for (const [dir, to] of Object.entries(extraExits)) {
      if (room.exits[dir] && room.exits[dir] !== to) throw new Error(`extra-east-dream: exit already exists ${zoneId}/${roomKey}.${dir}`);
      room.exits[dir] = to;
    }
  }
  for (const [key, room] of Object.entries(data.rooms || {})) {
    if (zone.rooms?.[key]) throw new Error(`extra-east-dream: room key collision ${zoneId}/${key}`);
    (zone.rooms ||= {})[key] = room;
  }
  for (const [key, npc] of Object.entries(data.npcs || {})) {
    if (zone.npcs?.[key]) throw new Error(`extra-east-dream: npc key collision ${zoneId}/${key}`);
    (zone.npcs ||= {})[key] = npc;
  }
  for (const [key, item] of Object.entries(data.items || {})) {
    if (zone.items?.[key]) throw new Error(`extra-east-dream: item key collision ${zoneId}/${key}`);
    (zone.items ||= {})[key] = item;
  }
  for (const story of data.stories || []) {
    zone.stories ||= [];
    if (zone.stories.some((s) => s.id === story.id)) throw new Error(`extra-east-dream: story id collision ${story.id}`);
    zone.stories.push(story);
  }
  return zone;
}

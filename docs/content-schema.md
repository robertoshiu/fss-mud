# 世界內容資料格式（content schema）

世界內容是純資料的 ES 模組，放在 `core/content/zones/<區域>.js`。引擎讀這些檔案建房間、NPC、物品原型。
**不要寫函式、不要 import 任何東西**：每個檔案只有一個 `export default { ... }`。

## 通用規則

- 編碼 UTF-8，繁體中文。描述文字全部原創，不引用《五星物語》原作台詞。
- 原型 id 寫法：同區域內用「本地 id」（`'square'`），跨區域用「完整 id」（`'capital/south-gate'`）。完整 id = `區域id/本地id`。
- 本地 id 只用小寫英文、數字與連字號。
- 色碼：`{HIR}` 亮紅、`{RED}` 紅、`{HIG}` 亮綠、`{GRN}` 綠、`{HIY}` 亮黃、`{YEL}` 黃、`{HIB}` 亮藍、`{BLU}` 藍、`{HIM}` 亮紫、`{MAG}` 紫、`{HIC}` 亮青、`{CYN}` 青、`{HIW}` 亮白、`{WHT}` 白、`{NOR}` 還原。用了色碼一定要用 `{NOR}` 收尾。描述文字盡量少用色碼。
- 房間描述 60–160 字，分段可用 `\n`。要有畫面感：光線、聲音、氣味、人。

## 區域檔骨架

```js
export default {
  id: 'capital',            // 區域 id，等於檔名
  name: '格利斯王都',
  reset: 600,               // 幾秒重生一次 NPC 與物品
  rooms: { /* 本地id: 房間 */ },
  npcs:  { /* 本地id: NPC 原型 */ },
  items: { /* 本地id: 物品原型 */ },
};
```

## 房間

```js
'south-gate': {
  name: '王都南門',
  desc: '高聳的城門……',
  exits: { north: 'main-street', south: 'village/north-road' },
  flags: ['outdoor', 'city'],
  spawns: [ { npc: 'guard', max: 2 }, { item: 'common/bread', max: 1 } ],
  details: { '城門|門': '城門上刻著……' },   // look 城門 時顯示；用 | 分隔同義詞
},
```

- **exits 的方向鍵**只能用：`north south east west up down northeast northwest southeast southwest enter out`。出口要雙向，自己對好。
- **flags**：
  - `outdoor`：戶外，有天氣日夜，MH 能進。沒寫就是室內。
  - `nomh`：戶外但 MH 進不去，例如窄巷、山道。
  - `city`：城內，衛兵會執法，不能 PK。
  - `safe`：完全不能戰鬥。
  - `recall`：神殿類，玩家來過後成為復活點。
  - `hangar`：機庫，可以 board 搭乘 MH。
  - `claimable`：無主據點，國家可 claim。
  - `war`：戰區，可 PK，可合法使用破壞發射器。
  - `bank`：錢莊。
  - `dark`：黑暗。
- **spawns**：區域 reset 時，房間裡這個原型的數量若少於 max，就補到 max。

## NPC

```js
'guard': {
  name: '王都衛兵',
  ids: ['guard', '衛兵', '王都衛兵'],     // 第一個必須是英文，會顯示成 王都衛兵(Guard)
  desc: '身穿藍色制服的衛兵……',
  gender: 'male',            // male | female | none
  level: 25,                 // 決定經驗、氣血、技能等級，見下方「等級參考」
  title: '格利斯王國',        // 可省略，顯示在名字前
  skills: { sword: 30, parry: 30, dodge: 25, 'starlight-sword': 25 },  // 可省略，省略時依 level 自動配基本功
  enable: { sword: 'starlight-sword', parry: 'starlight-sword' },     // 可省略
  weapon: 'common/iron-sword',        // 可省略，出生時拿在手上
  wear: ['common/leather-armor'],     // 可省略
  carry: ['common/bread'],            // 可省略，放在身上，死後掉在屍體裡
  gold: [5, 20],                      // 可省略，身上的星團幣範圍
  drops: [ { item: 'crystal-shard', chance: 0.3 } ],   // 可省略
  flags: ['guard'],
  chat: { chance: 0.03, lines: ['今天城裡挺安靜的。', '*打了個呵欠。'] },  // 每 2 秒的發言機率；* 開頭是動作
  ask: { '王都|格利斯': '……', '天照': '……' },          // ask 衛兵 about 王都；| 分隔同義詞
  attackMsgs: ['$N揮舞長劍朝$n的$l砍去！'],              // 可省略；$N=攻擊者 $n=目標 $w=武器 $l=部位
},
```

**flags**：

- `aggressive`：看到玩家就攻擊。
- `wander`：在本區域內隨機走動，不會走出 `city`／`safe` 的界線之外。
- `nokill`：不能攻擊的保護標記。載入時只對 **50 級以下且非師父** 的一般 NPC 生效（村民、低階商人、說書人）；**師父與 50 級以上高階對手** 的 `nokill` 會被拿掉，可挑戰、可擊殺。**擊殺公告**：`combat.isAnnounceTarget` = 目標等級 ≥80（80 級以下一律不公告）；`combat.isPluralTarget` 判定**複數型**對手：召喚手下（`summoned`）；或非 Boss／菁英／主線（`main`）／師父／試煉塔（`tower`）／切磋名人物（`spar`），且是主動怪（`aggressive`）或非人形（`animal`／`machine`／無性別）的被動怪；也可在 NPC 上用 `plural`／`unique`（或 `singular`）旗標明確覆寫。其餘（人物角色、師門師父、名門正派與切磋人物、Boss、菁英、試煉塔守關者、非主動人形角色）為**非複數型**。`combat.isAlwaysAnnounceTarget` = 80 級以上且非複數型。**複數型對手**只有**比玩家高 10 級以上（弱勝強，`S.power` 差距 >10）**被擊殺才公告（即使 90 級以上、只要比玩家低或差距 ≤10 就不公告）；**80 級以上非複數型對手一律公告**，即使比玩家低。例：56 級金錢幫死士、79 級對手、60 級查猛不公告；81 級 Boss、95 級嗔怒（試煉塔）、85 級令狐沖（切磋人物）、90 級秦霜（師父）公告；90 級神龍教教眾（一般主動怪，複數型）不公告；78 級玩家殺 88 級雪嶺白羆（高 10 級）不公告、殺 89 級（高 11 級）才走弱勝強公告。公告標籤：師父→「師門師父」、野獸→「高階野獸」、其餘→「高階高手」；弱勝強公告寫「擊敗了比自己高 N 級」。戰鬥判定統一走 `combat.isProtected`（動態克隆的高級 NPC 也適用）。**清靜之地（`safe` 房間）**只對低階與玩家維持禁止打鬥；`combat.isUnlockedInSafe` 會解鎖 **等級 >50 的 NPC 與師傅**（`canAttack` 據此放行 `kill`／`hit`／`fight`），50 級以下一般 NPC 仍受安全區保護。原始內容的 `nokill` 保留給 `items.sourceLevels` 排除裝備來源用。**模擬玩家**另有更嚴的限制：不挑戰 50 級以上非師傅（含高階劇情人物、商人）；師傅可挑戰，但只在模擬玩家等級低於師傅時（見 `sim.pickPrey`／`sim.huntable`／`sim.allyCheck`）。
- `guard`：會攻擊被通緝的玩家。
- `shopkeeper`：商人，搭配 `shop` 欄位。
- `banker`：錢莊。
- `pawn`：當鋪，收購任何物品。
- `bounty`：懸賞榜，酒館老闆。
- `mhdealer`：機甲商，搭配 `mhSale`。
- `priest`：婚禮主持。
- `meister`：法提瑪大師，負責披露會。
- `animal`：野獸，不會說話、沒有武器。
- `machine`：機械。
- `boss`：首領。

**商人**：`shop: { sells: ['common/bread', 'iron-sword'] }`，價格取自物品的 `value`。

**師父**：

```js
master: {
  family: 'knight',          // 對應 core/realms.js 的 FAMILIES：星團四派＋九個異界依規模的多個當地門派（56 派）
  rank: 1,                   // 1 = 入門師父（收新人入門），2 = 掌門（只收本門、exp ≥ minExp 的弟子）
  minExp: 5000,              // rank 2 用
  teaches: { force: 60, sword: 60, 'knight-force': 60, 'starlight-sword': 60, 'knight-step': 60, pilot: 60 },  // 技能: 最高教到幾級
},
```

`family` 必須存在於 `FAMILIES`；`teaches` 裡的技能 id 必須存在於 `core/content/skills.js`。異界門派的內功通常用 `school:`（與 `FAMILIES` 的同名 id 對應），這樣 `learn` 不會因 `family` 欄位被擋，同門派內功加成也照樣生效。

玩家可同時拜不同區域的門派：存檔 `families[familyId] = { region, family, master, contrib }`（舊版 `families[區域]` 與只有 `family/master/contrib` 的存檔由 `ensureSects()` 自動遷移）。每個區域通常只能拜一位師父；**苦境武林、俠客古道、風雲城、凡人修仙・人界篇**因門派規模較大，各可多拜一位（每區最多兩位，`sectLimit(region)`；`EXTRA_SECT_WORLDS`）；不同區域可同時拜師，最多同時保有 **15 門師門（11 個區域＋4 個加拜名額）**。`sectList()` 列出全部、`sectsInRegion(region)` 列出該區全部、`sectInRegion(region)` 回傳該區最近拜入的一門；`betray 區域 yes` 叛出該區全部、`betray 門派 yes` 只叛出一門。`FAMILIES[id].world` 是該門派所屬的區域名（`星團`、`東方故事`、`異想世界`、`再戰江湖`、`俠客古道`、`風雲城`、`坦格拉美亞`、`失落的國度`、`金庸修真錄`、`苦境武林`、`凡人修仙・人界篇`），`home` 是入門師父所在地。

新增的 43 個異界門派集中在 `core/content/sects.js`：`SECT_FAMILIES`（門派與六個稱號；風雲城六派另有 `alignment`：正派 中華閣、無雙城；反派 天下會、無神絕宮、天門；中立 金獅鏢局）、`SECT_MASTERS`（43 筆新門派的 rank1 入門師父 spec；rank2 擴充後部分 P 類門派換上新的 rank1）、`RANK2_PLAN`（`core/content/rank2-plan.js`，52 派的最終 rank1／rank2 計畫，含新 NPC 與 A 類既有角色）、`SECT_LODGES`（26 處房間休息點，含 5 間二階掌門房）；`core/content/index.js` 於載入時把休息點併入 `LODGES` 並呼叫 `installSects(zones)` 掛上 `master` 與拜師問答，再呼叫 `installSectArts(zones)` 補上每位師父的特殊功夫、`installRelatedArts(zones)` 補上相關既有 NPC 的武功。`installSects` 會把全部 112 位師父（56 位 rank1＋56 位 rank2）的 `nokill` 拿掉；`world.load` 也會把 50 級以上 NPC 的 `nokill` 拿掉（50 級以下的一般 NPC 仍保留），見 `combat.isProtected` 與 `tests/v43.test.js`。`tests/v36.test.js` 會檢查 56 派的數量、師父、內功與休息處。

師門與掉落的擴充資料分成七個模組：

- `core/content/sect-lore.js`：`FAMILY_DESC`（56 派門派簡介）、`SECT_LORE`（43 派師門問答與對白）、`NEW_NPC_LORE`（11 位新師父的描述／對白／問答）；`installSects` 會把 desc、chat、ask 補進師父，既有內容只補缺不覆蓋，`FAMILIES[id].desc` 由 `index.js` 寫入。
- `core/content/sect-items.js`：`SECT_ITEMS`（43 個新門派各 4 件：兵器／法器、防裝、內功秘笈、信物，另補舊 13 派 30 件招牌裝備、秘笈與信物，再加 `sect-gear.js` 的 340 件手套／靴子／配飾，共 560 件）與 `MASTER_GEAR`（108 位師父的兵器、防裝、隨身物，涵蓋全部 rank1 與多數 rank2；既有 canonical 裝備只補缺不覆蓋）；`installSectItems(zones)` 注入物品與裝備，可重複呼叫。`tests/v38.test.js` 會檢查物品、師父裝備與掉落。
- `core/content/sect-gear.js`：`SECT_GEAR`（340 件防具：68 個模擬玩家團體 × 2 雙護手／2 雙靴／1 件配飾；每件有 `dropLevel` 供掉落分級）與 `SIM_GEAR`（每團配甲／乙兩套護手、靴子與共用配飾）；`sect-items.js` 把 `SECT_GEAR` 併入 `SECT_ITEMS`，`sims.js` 依 `SIM_GEAR` 配給兩名模擬玩家（`wear`／`wear2`），陣亡時全部留在屍體可撿。防具總數：衣服 318（含天下會主袍、無名劍袍、劍聖戰袍、無神戰甲、天門帝袍、中華閣青衫、無神絕宮重甲、天門星紋戰袍）、手套 159、靴子 162、配飾 189，三者都嚴格超過衣服的三成（95.4）。`tests/v46.test.js` 會檢查比例、68 團 136 名裝備與屍體掉落。
- `core/content/sect-arts.js`：`SECT_ARTS`（各派新特殊功夫的定義，格式同 `skills.js` 的 `type:'special'`；有 `performs`、`actions`、`parryMsgs`／`dodgeMsgs` 等）與 `MASTER_ARTS`（112 位師父各教哪些特殊功夫，含 56 位 rank1 與 56 位 rank2，至少 2 門非 force；`installSectArts` 把它們併入 `skills` 並以師父等級寫入 `master.teaches`，同時把功夫寫進師父自己的 `skills`／`enable`，切磋時真的使出）。跨派共用的功夫（全真劍法、太極拳／劍、逍遙折梅手／六陽掌）用 `school` 而非 `family`，兩個門派的弟子都能學。`tests/v39.test.js` 與 `tests/v40.test.js` 會檢查每位師父至少 2 門非 force 特殊功夫、洪七公的降龍十八掌／打狗棒法，以及新功夫格式。
- `core/content/related-arts.js`：`RELATED_ARTS`（18 門相關人士／跨派新功夫：獨孤九劍、辟邪劍法、黯然銷魂掌、一陽指、六脈神劍、蛤蟆功、冰魄銀針、葵花身法、繡花針、天外飛仙、小李飛刀、靈犀一指、鐵掌功、峨嵋劍法、金頂綿掌、空明拳、華山劍法、七傷拳）、`RELATED_BOOKS`／`RELATED_ITEMS`（18 本《……》名家秘笈，由原著擁有者 100% 掉落，識字足夠可 `study` 學會，已併入 `SECT_ITEMS`）與 `NPC_ARTS`（78 位相關人士各會哪些功夫；部分在 rank2 擴充後成為掌門，其招牌功夫已併入 `MASTER_ARTS`）；`installRelatedManuals(zones)` 會把秘笈加入擁有者掉落。`installRelatedArts` 把功夫寫進他們的 `skills`／`enable`（既有 skills／enable 保留，但 mapping 指定的類別優先成為主招式）。例如黃蓉會打狗棒法＋落英神劍掌／彈指神通／玉簫劍法、郭靖降龍十八掌＋九陰真經、楊過玉女素心劍＋黯然銷魂掌、令狐沖獨孤九劍＋華山劍法；`skills 〈相關人士〉` 可直接查看他們會的武功。`tests/v44.test.js` 會檢查全部 mapping、師父自身技能與黃蓉／郭靖／洪七公的實戰敘述。
- `core/content/sims.js`：68 個模擬玩家門派、136 名；56 個可拜師門派都有一對一的模擬玩家。**全部 68 團都裝備兵器、身體防具、手套、靴子與配飾**（同團兩人穿甲／乙兩套護手與靴子，配飾共用）；新門派的模擬玩家穿門派兵器和防裝，掉落本派秘笈（20%）與信物（15%）＋本派兵器／防裝／手套／靴子／配飾（屍體可撿）；新補的 14 個門派（封山、白象寺、江津武館、俠客全真、金獅鏢局、中華閣、無神絕宮、天門、牧師公會、坦格拉美亞盜賊公會、失落戰士／騎士／法師公會、金庸少林）也在其中。玩家可用 `give 〈兵器／防具〉 to 〈模擬玩家〉` 贈裝：`sim.giveGear` 只在空槽或新裝備較好時替換（`items.gearScore`：先比 tier 1–5，同級再比實際傷害／護甲），舊裝備收進模擬玩家包袱。**模擬玩家等級限制已放開**（生成依路線等級、打怪可升級，不再因玩家在場壓到玩家 +3 以內）；**不挑戰 50 級以上非師傅（含高階劇情人物、商人）**；可挑戰師傅但只在模擬玩家等級低於師傅時。**136 名名字彼此不重複且不與任何現有 NPC 同名**（撞名的傑特→傑諾、歐陽克→歐陽燁、方怡→方綺、梅劍→梅霜）。`tests/v27.test.js`、`tests/v28.test.js`、`tests/v33.test.js`、`tests/v38.test.js`、`tests/v41.test.js`、`tests/v45.test.js`、`tests/v46.test.js` 會檢查。
- `core/content/level-loot.js`：依敵人等級分配掉落：`isKillable` 篩出所有可擊殺角色（非 nokill 低階居民；含野獸、NPC、師父、高階劇情人物與商人、136 名模擬玩家），`bandOf` 分成 <40／40–79／80–119／120–159／160+ 五個等級帶；`gearLevel` 依 `dropLevel`／`req.realm`／兵器傷害／護甲換算裝備等級。`installLevelLoot` 為每個可擊殺角色追加：新防具（`SECT_GEAR`，340 件在等級帶內輪替平均分配，全部都有可擊殺來源）、既有兵器／防具（全部既有裝備也都有來源）、該帶的消耗品／材料；原本的 `drops` 保留，低階 `nokill` 居民不列入。`tests/v48.test.js` 會檢查全體覆蓋、等級帶、高階野獸不再只掉獸皮與實際屍體掉落。

再戰江湖：`w-jianghu/huashan-traitor`（岳不群）為 170 級（原 52），`related-arts.js` 依其等級把華山劍法、紫霞神功、辟邪劍法設為 170。地圖方向：泰山十八盤北接恆山（`north`↔`south`）、西接嵩山少林山門（`west`↔`east`）；少林山門東南回長江北渡口、西到峻極禪院；長江北渡口西北赴少林山門、西赴華山、北通泰山；華山往東回長江北渡口。`tests/v50.test.js` 會檢查岳不群等級、雙向出口與擊殺公告過濾。

全地圖方向：`tests/v52.test.js` 逐一走訪 22 區 601 房（同福客棧、松風客棧），檢查同區出口互逆與同層出口的 `ui.zoneMap` 排版方向。異想世界修正：御法宗外門鎮在江津武館**東北**（原誤為正東；`plaza.northeast`↔`clock-town.southwest`），相關描述與任務提示同步改為東北／西南；其餘影魔塔下、劍心堂、龍泉湖、封印之地方位不變。深淵（abyss）`tomb-gallery`↔`reactor-ring` 是 z 相差 1 的跨樓層 3D 通道，依原文保留東／西向。

風雲主要正反派：`w-fengyun` 新增四個房間與 10 名角色；天下會「風雲堂」有雄霸（160 級 Boss，三分歸元氣、排雲掌、天霜拳、風神腿；天下會主袍、雄霸拳套）、聶風（120 級，風神腿、傲寒六訣、冰心訣；雪飲刀、風神靴）、步驚雲（120 級，排雲掌、霍家劍法、麒麟臂；絕世好劍、麒麟臂甲）、斷浪（120 級，蝕日劍法；火麟劍）、孔慈（100）、幽若（110）；秦霜為天霜堂堂主（90）。無雙城・劍聖殿：劍聖（120 級 Boss，聖靈劍法、劍二十三；聖靈劍、劍聖戰袍）、第二夢（100 級）、獨孤鳴（100 級）。中華閣・無名居：無名（200 級，萬劍歸宗、莫名劍法；英雄劍、無名劍袍）、劍晨（110 級）、懷空（110 級）。無神絕宮・絕神殿：絕無神（180 級 Boss，無神絕功、不滅金身；無神拳套、無神戰甲）、絕心（120 級）。天門・天極殿：帝釋天（220 級 Boss，聖心訣、天極劍法；天極劍、天門帝袍）、破軍（120 級，破軍劍法；破軍劍）。新武功 `paiyun-zhang`／`fengshen-tui`／`bingxin-jue`／`aohan-liujue`／`huojia-jianfa`／`qilin-bi`／`shiri-jianfa`／`wanjian-guizong`／`moming-jianfa`／`shengling-jianfa`／`wushen-juegong`／`bumie-jinshen`／`shengxin-jue`／`tianji-jianfa`／`pojun-jianfa`／`zhonghua-force`（中華劍心）／`juexin-jianfa`（絕心劍法）與秘笈、裝備定義在 `skills.js`、`w-fengyun.js`；`tests/v53.test.js` 檢查公告（80 門檻、複數型弱勝強／非複數型一律公告）、`tests/v54.test.js` 與 `v55.test.js` 檢查角色／招式／裝備／掉落／秘笈／實戰。風雲城六派已依正反派組成可拜師門：正派 中華閣（無名）、無雙城（獨孤一方）；反派 天下會（秦霜）、無神絕宮（絕無神）、天門（帝釋天）；中立 金獅鏢局（查猛）；`tests/v58.test.js` 檢查六派入門、加拜名額與叛師規則。主要角色（`main`）與 Boss 穿戴裝備必掉、菁英 50%、一般 25%（`combat.makeCorpse`）。模擬玩家撞名全面修正：天霸（原雄霸天）、慈心（原孔慈兒）、鳴風（原獨孤鳴兒），另修既有岫雲（原雲岫）、段慶（原段延）、青葉（原葉青）；`tests/v45.test.js` 檢查模擬玩家與 NPC 名字不得互為包含。風雲城連接：興雲莊・梅園書閣由中心廣場往西北進出，風雲閣不再直通興雲莊；白雲島往東回紫禁皇城、紫禁皇城往東通無神絕宮、往北通天門；`tests/v56.test.js` 覆蓋全 22 區 601 房的出口存在、互逆、可達性與風雲城描述方向一致性。

北冥神功／吸星大法：`skills.js` 的北冥 `absorb: 5.4, absorbMax: 8.1, grow: true, absorbGrow: 1.8, absorbGrowMax: 2.7`；吸星 `absorb: 1.8, absorbMax: 2.7`。`cultivate.absorbRate` 算戰鬥吸取效率（北冥是吸星的 3 倍：540%～810%；吸星 180%～270%）；`growRate` 算拓寬丹田效率（北冥＝吸星 180%～270%）。`absorb` 以 `growTake = take × growRate / rate` 計拓寬量，所以北冥總吸取是 3 倍，但提升內力上限只算「吸星效率」那部分；多出的只補內力、溢出散掉。`tests/v51.test.js` 檢查。

**敵方 MH**：`mh: { name: '盜賊 MH「鐵鴉」', power: 40, armor: 10, hp: 600 }`。有這個欄位的 NPC 一出生就在機甲裡，flags 加 `machine`。

**等級參考**：level 等於該 NPC 的技能等級。

| level | 用途 |
| --- | --- |
| 1–5 | 小動物、村民 |
| 8–15 | 新手區野獸 |
| 20–30 | 衛兵、盜賊 |
| 35–50 | 遺跡怪、首領 |
| 60–100 | 師兄 |
| 150–200 | 掌門 |
| 160–300 | 原作人物（如雄霸 160、無名 200、帝釋天 220）；50 級以上不再 nokill（可挑戰、可擊殺）；擊殺公告：80 級以下不公告；複數型（一般主動怪／野獸／召喚手下）只在高於玩家 10 級以上時以弱勝強公告；80 級以上非複數型（人物、師父、Boss、菁英、試煉塔守關等）一律公告（`isAnnounceTarget` ≥80、`isPluralTarget`、`isAlwaysAnnounceTarget`）；清靜之地也解鎖 |

## 修真境界加成

`core/realms.js` 的 `REALMS` 每階有 `attrBonus`、`basicBonus`、`mult`：

| 境界 | attrBonus（所有屬性） | basicBonus（基本功夫） | mult（技能上限倍率） |
| --- | --- | --- | --- |
| 凡人 | 0 | 0 | 1.00 |
| 練氣 | +20% | +10% | 1.10 |
| 築基 | +30% | +15% | 1.15 |
| 金丹 | +50% | +25% | 1.25 |
| 元嬰 | +70% | +35% | 1.35 |
| 化神 | +90% | +45% | 1.45 |
| 煉虛 | +110% | +55% | 1.55 |
| 合體 | +130% | +65% | 1.65 |
| 大乘 | +160% | +80% | 1.80 |

只套玩家（NPC 維持以等級為準的平衡）；`attrs` 仍存基礎值，`Living.attr(k)`／`effAttrs()` 即時換算有效屬性，`score` 會顯示加成。**所有屬性**包含五維以及氣血、精神、內力、食物、飲水：`Living.realmFactor` = 1 + `attrBonus`，`maxHp`／`maxJing`／`maxFood`／`maxWater` 以凡人基準（基礎五維、基礎內功有效等級、`bonusHp`／`bonusJing`、裝備氣血詞綴；不再加上 `REALMS[realm].hp/jing`）乘 `realmFactor`；`maxNeili` 以基礎丹田上限 `maxNeiliBase` 乘 `realmFactor`（`maxNeili` 是有效上限，`maxNeiliBase` 是打坐與存檔用的基礎值；存檔的 `maxNeili` 存基礎值，避免讀檔重複加成）。**主等級成長（v104）**：`p.level` 為有限數字時（`null` 完全沿用舊公式），`attr(k)` 另加等級成長——膂力／悟性／根骨／身法每 25 級 +1、福緣每 50 級 +1（`floor((L-1)/step)`，不寫回 `attrs`）；`maxHp` 凡人基準再加 `(L-1)*8`、`maxJing` 再加 `(L-1)*3`（同乘 `realmFactor`）；`leveling.syncVitalsToLevel(p, level, prevMax)` 於 `setLevel`、`onEnemyDefeated` 跳級、`advanceRealmPercent`、`onRealmBreakthrough`／`onBreakthrough` 與登入（`login.enter`，僅 `isActive` 玩家）呼叫，把 `maxNeiliBase` 保底到 `level*10` 並把上限差額補進 `hp`／`jing`／`neili`；`score` 五維列表已含福緣。突破成功會補滿氣血、精神、內力、食物、飲水。基本功夫加成作用在 `skills.basicEff`（有效等級的基本功部分），特殊功夫不乘；`cap()` 用有效悟性與 `mult`。`tests/v42.test.js` 與 `tests/v47.test.js` 會檢查。

**459 級重構（九階）**：`REALMS` 由 6 階擴為 9 階；煉虛（exp 2,500,000、mult 1.55）、合體（5,000,000、1.65）、大乘（9,000,000、1.80）的 `basicBonus` 仍為 `mult - 1`，`attrBonus` 依既有「兩倍 basicBonus」趨勢為 1.10／1.30／1.60。`cap()` 與 `power()` 公式不變；`cbrt(exp*10+1000)` 的 raw 459 級參考 exp 約 9,670,257（大乘門檻 9,000,000 的 raw 約 448）。新三階沿用 `huashen`（彗星核晶）與 `common/star-tribulation`（星劫），因此突破流程不需新增物品或天劫；NPC 的境界換算在 `core/entity.js` 依等級 292／368／448 對應煉虛／合體／大乘。師門稱號在六個原有 ranks 之上由 `core/daemons/rank.js` 的 `HIGH_REALM_RANKS` 補煉虛宗師／合體至尊／大乘仙人；無門無派 `NO_FAMILY_RANKS` 直接列九階。

## 459 級重構的共通底層

- **試煉塔 45 層**：`core/content/zones/tower.js` 的 `TIERS` 由 6 主題擴為 9 主題（新增煉虛／合體／大乘，各 5 層），`f1`–`f45`＋`hall` 共 46 房、`g1`–`g45`＋`keeper` 共 46 位 NPC。守關者等級 `round(16 + (n-1)*(450-16)/44)`：第 1 層 L16、第 30 層 L302、第 45 層 L450（相鄰約 +10）。`core/daemons/tower.js` 的 `MILESTONES` 新增 35／40／45 層（彗星核晶 2／3／5），`n < 45` 才提示往上石階，登頂（45 層）才發「登塔者」稱號。
- **掉落 tier 6／7**：`core/content/level-loot.js` 的 `BAND_COUNT` 7、`LOOT_TIERS` 7 帶（0:<40、1:40–79、2:80–119、3:120–159、4:160–299、5:300–399 傳說、6:400+ 神話）；`bandOf` 回傳 0-based、`tierOf` 回傳 1-based tier。沿用既有 `SECT_GEAR` 不改檔：把 8 件原 band 3 防具的 `gearLevel` 調到 170–240（band 4）、20 件原 band 2 調到 310–386（band 5）、15 件原 band 2 調到 410–452（band 6），以名稱對照覆蓋 clone；`CONSUMABLES` 另補 band 5／6 的高階藥材。靜態建議等級仍可由 `gearLevel(it)` 取得。
- **高階任務池**：`core/content/quests.js` 的 `SECT_TARGETS` 139 筆、`BOUNTIES` 106 筆；L180–449 每 30 級帶（min 落在帶內計）兩者各 5 個可選目標（4–6 範圍）。新增 30 個師門目標（既有 210–300 高手＋L312–450 的 15 位塔守關者 g31–g45＋5 位 300 級高手放在 420 帶），新增 33 張懸賞。高階目標 count 1、unit 名、verb 擊敗；師門與懸賞 pool 仍排除玩家自己門派的師父（含 rank2），不派殺自己掌門。`tests/v63.test.js` 覆蓋九階、45 層塔、tier 6/7 與 180–449 任務池。

## 物品

```js
'iron-sword': {
  name: '鐵劍',
  ids: ['iron sword', 'sword', '鐵劍', '劍'],   // 第一個必須是英文
  unit: '把',
  desc: '一把普通的鐵劍。',
  type: 'weapon',            // weapon | armor | food | drink | book | pill | misc
  weapon: { skill: 'sword', damage: 8 },          // skill: sword | unarmed | spells
  armor: { slot: 'body', ac: 3 },                 // slot: head | body | hands | feet | accessory（飾品欄有兩格：裝備後的 equipped 會是 accessory 或 accessory2）；ac 須為有限數字、slot 為非空字串，禁止使用廢棄欄位 armor.defense（world.validate() 會報錯）
  food: 40,                  // type=food：吃下去補多少
  drink: 40, uses: 5,        // type=drink：每口補多少，能喝幾口
  book: { skill: 'literate', max: 30 },           // type=book：study 最多讀到幾級
  pill: { effect: 'hp', amount: 80 },             // effect: hp | jing | neili | realm（突破材料，見下）
  value: 80,                 // 售價（星團幣）
  weight: 4,
  flags: ['quest'],          // quest：任務物品，不能賣不能丟；noget：撿不起來（布告欄、雕像）
},
```

突破材料：`pill: { effect: 'realm', realm: 'zhuji' }`。realm 可以是 `zhuji`（築基丹）、`jindan`（凝金丹）、`yuanying`（元嬰果）、`huashen`（彗星核晶）。

## 技能 id（NPC 的 skills、師父的 teaches 只能用這些）

| 類型 | 技能 id |
| --- | --- |
| 基本功 | `force` 基本內功、`sword` 基本劍法、`unarmed` 基本拳腳、`dodge` 基本輕功、`parry` 基本招架、`spells` 基本魔導、`pilot` 機甲駕駛、`literate` 讀書識字 |
| 格利斯騎士團 knight | `knight-force` 騎士心法、`starlight-sword` 星光劍法、`knight-step` 騎士步法 |
| 王立魔導院 mage | `mage-force` 魔導心法、`star-thunder` 星雷魔導、`void-step` 虛空步 |
| 太一宗 taiyi | `taiyi-force` 太一玄功、`flying-sword` 御劍術、`shrink-earth` 縮地成寸 |
| 流雲門 liuyun | `liuyun-force` 流雲心經、`liuyun-palm` 流雲掌、`cloud-step` 踏雲步 |
| NPC 專用 | `beast-claw` 獸爪（unarmed）、`machine-strike` 機兵打擊（unarmed）、`wild-fist` 野路拳（unarmed） |

## 跨區連接點（固定，不可改 id）

| 這一端 | 方向 | 另一端 |
| --- | --- | --- |
| `village/north-road` | north | `capital/south-gate` |
| `capital/south-gate` | south | `village/north-road` |
| `capital/west-gate` | west | `mountains/trail` |
| `mountains/trail` | east | `capital/west-gate` |
| `capital/north-gate` | north | `wilds/plain` |
| `wilds/plain` | south | `capital/north-gate` |
| `wilds/canyon` | north | `ruins/entrance` |
| `ruins/entrance` | south | `wilds/canyon` |

## 共用物品（在 `common` 區，可直接引用）

| 類別 | id |
| --- | --- |
| 武器 | `common/wooden-sword` 木劍、`common/iron-sword` 鐵劍、`common/steel-sword` 精鋼劍、`common/spad` 騎士光劍、`common/knuckles` 鐵指虎、`common/wand` 魔導杖 |
| 防具 | `common/cloth` 布衣、`common/leather-armor` 皮甲、`common/knight-armor` 騎士鎧、`common/robe` 道袍、`common/boots` 皮靴、`common/helmet` 鐵盔、`common/gloves` 手套 |
| 食物與飲水 | `common/bread` 麵包、`common/dumpling` 包子、`common/waterskin` 水袋 |
| 丹藥 | `common/salve` 金創藥、`common/jing-pill` 養精丹、`common/neili-pill` 回氣丹 |
| 突破材料 | `common/zhuji-pill` 築基丹、`common/jindan-pill` 凝金丹、`common/yuanying-fruit` 元嬰果、`common/comet-crystal` 彗星碎晶、`common/comet-core` 彗星核晶 |
| 書籍 | `common/primer` 識字課本、`common/sword-manual` 劍譜殘卷、`common/force-manual` 吐納圖 |

## 菁英與首領技能（第二版新增）

**flags**：
- `elite`：菁英怪。氣血 ×1.3、傷害 ×1.2、經驗 ×1.5，掉落較好。
- `boss`：首領。氣血 ×1.6、經驗 ×2，會使用 abilities。

**abilities**（菁英與首領的特殊招式，每回合依 chance 擲骰）：

```js
abilities: [
  { name: '雷霆重擊', kind: 'damage', mult: 2.5, chance: 0.15, charge: true,
    warn: '$N高高舉起巨錘，錘頭開始迸出電光……',      // charge: true 時先蓄力一回合，給玩家 flee 或防禦的機會
    msg: '$N的巨錘挾著雷光砸向$n！' },
  { name: '震地波', kind: 'aoe', mult: 1.5, chance: 0.12, msg: '$N一腳踏地，衝擊波掃過四周！' },
  { name: '束縛', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N射出光鎖纏住$n！' },
  { name: '自我修復', kind: 'heal', amount: 0.15, below: 0.5, chance: 0.2, msg: '$N身上的裂痕緩緩癒合。' },
  { name: '呼叫援軍', kind: 'summon', npc: 'minion', count: 2, once: true, below: 0.6, chance: 0.5, msg: '$N發出尖嘯，同伴從暗處湧出！' },
  { name: '狂暴', kind: 'enrage', mult: 1.5, below: 0.3, once: true, chance: 1, msg: '$N雙眼赤紅，攻勢變得瘋狂！' },
]
```

- `kind`：
  - `damage`：對目標造成 mult 倍傷害
  - `aoe`：對所有敵人造成 mult 倍傷害
  - `busy`：目標停手 rounds 回合
  - `heal`：回復 amount 比例的氣血
  - `summon`：召喚 npc（本區本地 id）count 隻
  - `enrage`：之後的傷害都乘以 mult
- `below`：只在自身氣血低於這個比例時才會用。
- `once`：一場戰鬥只用一次。
- `msg`、`warn`：用 $N（施放者）、$n（目標）。

**裝備強度參考**（依區域等級）：

| 區域等級 | 武器 damage | 身體 ac | 其他部位 ac | value |
| --- | --- | --- | --- | --- |
| 10–30 | 10–16 | 4–8 | 1–3 | 100–800 |
| 40–70 | 18–28 | 8–14 | 2–5 | 800–4000 |
| 70–110 | 26–38 | 12–18 | 3–7 | 3000–12000 |

## 第二版跨區連接點（固定）

| 這一端 | 方向 | 另一端 | 備註 |
| --- | --- | --- | --- |
| `village/hill` | north | `eastwood/edge` | |
| `eastwood/edge` | south | `village/hill` | |
| `ruins/core` | down | `abyss/gate` | |
| `abyss/gate` | up | `ruins/core` | |
| `mountains/star-dial` | up | `peak/foot` | |
| `peak/foot` | down | `mountains/star-dial` | |
| `hasuha/port` | — | — | 只能搭星港航線到達。flags 加 `spaceport` |

## 異界、劇情線與詩號（第三版新增）

異界是從王都「萬界星門」（中央廣場往下）用 `portal <代號>` 傳送過去的獨立區域。異界和星團的地圖不相連；入口房間用 `portal home` 回到星門。

### 區域檔頂層欄位

```js
export default {
  id: 'w-eastern',                 // 異界區域 id 一律以 w- 開頭
  name: '異界・四洲異聞',
  reset: 900,
  world: { key: 'eastern', name: '四洲異聞', levels: '15–45', homage: '東方故事' },  // portal 清單用；homage 是致敬的作品名
  rooms: { entry: { ..., flags: ['portal', 'safe'] }, ... },   // 入口一律叫 entry，flags 含 portal 與 safe
  npcs: { ... },
  items: { ... },
  story: { ... },                  // 劇情線，見下
};
```

### 劇情線 story

```js
story: {
  title: '四印封魔',                      // 劇情線名稱
  giver: 'elder',                          // 本區 NPC 本地 id，玩家 ask 他就開始
  topic: '封印|魔王',                      // 開始用的話題（另外「劇情」「任務」「委託」也都能開始）
  min: 15,                                 // 建議實力（太低會提醒，但不阻止）
  intro: '開場敘述……',
  steps: [
    { title: '第一步標題', desc: '玩家要做什麼（寫清楚去哪、找誰、打什麼）',
      goal: { type: 'kill', target: 'local-npc-id', count: 1 },
      done: '完成時的敘述', reward: { exp: 800, pot: 300, gold: 200, items: ['local-item-id'] } },
    ...
  ],
  finale: '整條劇情結束的尾聲敘述',
  thanks: '完成後再問 giver 時他說的話',
}
```

goal.type 可用：
- `ask`：`{ type: 'ask', npc, topic }`，ask 某 NPC 某話題（topic 可用 | 分隔同義詞）
- `kill`：`{ type: 'kill', target, count }`
- `give`：`{ type: 'give', npc, item }`，把物品交給 NPC（物品會被收走）
- `enter`：`{ type: 'enter', room }`，走進某房間
- `collect`：`{ type: 'collect', item, count }`，身上有 count 個某物品（不收走）

id 都寫本地 id，跨區才寫完整 id。最後一步的 reward 可以給 `title: '稱號'`。

**獎勵參考**：每步 exp 約為「該步敵人等級² × 2」，最後一步約 ×5；gold 約等於 exp 的四分之一。

### 詩號 poem（布袋戲風格的出場詩，任何 NPC 都可以有）

```js
poem: ['第一句七言', '第二句七言', '第三句七言', '第四句七言'],   // 四句五言或七言，原創
```

玩家第一次走進有這個 NPC 的房間時，會先顯示詩號（同一個 NPC 每位玩家五分鐘最多看到一次）；look 這個 NPC 時也會顯示。

### 小王與魔王

- 小王：flags 加 `elite`（或很強的加 `boss`），1–2 個 abilities。
- 魔王：flags 加 `boss`，3–4 個 abilities，至少一個 charge 蓄力招。

### 原作人物與原創規則（重要）

- **可以使用原作人物的名字**當 NPC、小王、魔王，例如金庸小說人物（洪七公、令狐沖、東方不敗……）、霹靂布袋戲人物（素還真、一頁書、葉小釵……）。武功名稱、真實地名（華山、襄陽）也可以當作招式敘述或背景提到。
- **不整段轉錄原作**：人物描述與對白以原作設定為本重寫，不照抄長篇小說、劇本或遊戲原文；詩號、代表性名句可用原作短句（1–3 行，來源可查），沒有官方詩號或原創角色則寫同風格的新詩。人物個性、關係與定位要符合原作，讓熟悉原作的人認得出來。若要把長篇原文放進遊戲，請先確認授權。
- **不能照搬那些 MUD 遊戲本身的地圖、關卡、任務流程**：異界的地圖結構與劇情線都要原創，只借題材與氛圍。
- 敬重原作人物：可以讓他們當盟友、導師、對手或魔王，但不惡搞、不醜化。

## 裝備（第四版）

- `weapon.skill`：`sword` 劍、`blade` 刀、`whip` 鞭、`staff` 杖棍槍戟、`unarmed` 拳套、`spells` 法杖。
- `req: { realm: 'zhuji' }`：自訂裝備需求境界（`mortal` `lianqi` `zhuji` `jindan` `yuanying` …，或數字索引）。
  沒寫的話依強度自動計算：武器傷害 ≤14 無需求、≤22 練氣、≤30 築基、≤38 金丹、更高元嬰；
  身體護甲 ≤6／11／15／19，其他部位 ≤2／4／6／8。
- `weight`：重量，影響負重（玩家上限 40 + 膂力 × 4）。沒寫當 0。
- 掉落的兵器護具會依怪物階級隨機帶品質與詞綴，不必在內容檔設定。
- `flags: ['quest']` 的物品如果是異界劇情 `collect`／`give` 步驟的目標，劇情結束時會自動回收。

## 多條劇情（第五版）

- 區域檔除了 `story`，還可以有 `stories: [ … ]` 陣列放支線，格式和 `story` 一樣，但每條都要寫 `id`（例如 `'w-xiake-huashan'`）。
- `requires: ['w-xiake']`：要先完成哪些劇情線（第一條劇情的 id 就是區域 id）。沒完成時找發起人只會聽到 `locked` 的回答。
- `levels: '75–105'`：這條劇情自己的建議等級，`stories` 指令與 next 推薦會用它。

## 本次擴充（二階掌門、區域稱號、招式改名、師門差事、世界補完）

- **二階掌門**：`core/content/rank2-plan.js` 的 `RANK2_PLAN` 有 52 筆（原缺 rank2 的門派）；P 類由原 rank1 掌門升 rank2、rank1 換成新大弟子或既有師兄；A 類由既有角色任 rank2；N 類新增掌門。風雲城是秦霜→雄霸、獨孤一方→劍聖、劍晨→無名、絕心→絕無神、破軍→帝釋天、查猛→查雄。`installSects(zones)` 先處理 rank1，再呼叫 `installRank2Plan(zones)`；rank2 的 `master` 多了 `minContrib: 20`、`minExp: 5000`，`bai` 會先檢查師門貢獻再升親傳弟子（不扣貢獻）。總計 56 位 rank1＋56 位 rank2＝112 位非 public 師父；`SECT_MASTERS` 仍 43 筆（新門派的 rank1 spec），`MASTER_ARTS` 112 筆、`MASTER_GEAR` 108 筆。
- **區域稱號威懾**：`core/daemons/rank.js` 的 `regionOfZone`、`titlesOfRegion`、`titleCountInRegion`、`aggroTitleGap` 收集該區師門數＋落在該區的劇情稱號（`titles`／`title`）＋`contribute` 換到的「〈門派〉薪火傳人」；`core/daemons/life.js` 的 `pickVictim` 對 `aggressive && combat.isPluralTarget(npc)` 且 `0 < gap <= total*10` 的敵人跳過主動攻擊。`score` 會顯示所在區域的稱號數與威懾級距；`help family` 末尾有動態名單與說明。
- **師門貢獻**：`core/commands/skill.js` 的 `contribute`（別名 `contrib`／`貢獻`）可看各門貢獻；在本門師父面前 `contribute exchange` 兌換本派秘笈 12、信物 8、彗星碎晶 6、專屬稱號 30（`SECT_CONTRIB`）。師門任務完成、`ask 師父 about 任務` 接任都會用 `addSectContrib` 累積到對應 family/region。
- **招式名稱去重**：`core/content/perform-renames.js` 的 `PERFORM_PATCHES` 是 105 個撞名絕招的新名＋同步後的 `msg`／`actions`／`parryMsgs`／`dodgeMsgs`；`sect-arts.js`、`related-arts.js`、`skills.js` 載入時呼叫 `applyPerformRenames`。招式代號（`perform` 的 key／legacyKey）不變；252 個 perform 名稱全域唯一、不與武功／物品／秘笈同名。`tests/v59.test.js` 已改用新名。
- **怪物武功**：`skills.js` 的 `beast-claw`／`machine-strike`／`wild-fist` 各補 2 個 `performs`；`installMonsterPerforms(zones)` 依 `enable.unarmed` 把他們轉成低頻 `abilities`（chance 0.10–0.12），約 61 位野獸／機兵／嘍囉受惠。
- **高階師門任務／懸賞與差事**：`core/content/quests.js` 的 `SECT_TARGETS` 109 筆（新增 17 筆 180–300 級，180 以上每等級帶至少 3 個）、`BOUNTIES` 73 筆（新增 13 筆，218–300 級有 5–8 個）；`SECT_ERRANDS` 5 筆（4 種 collect：獸皮×3、上等獸皮×3、奇獸皮×3、凝金丹×2；1 種 deliver：`common/sect-letter` 師門密函→`SECT_CONTACTS` 指定同門或同 family 另一位師父→回原師父）。`quest.js` 新增 `startSectErrand`、`deliverContact`、`collectSect`、`onGive`／`onGet`、`dropSectErrandItems`、`cancelSect`；`ask 師父 about 任務` 有 30% 接差事；`onKill` 只認擊殺型；pool 排除自己門派的師父（含 rank2）；fallback 取 `min<=power` 中 min 最大者。`quest`／網頁任務面板顯示收集與送信；`quest cancel`／`betray` 收回密函；`nav.questRoom` 會導向收件人／收集提示房／師父。
- **世界地圖**：`core/content/atlas.js` 的 `LANDMARKS` 由 49 增至 309 筆（163 個主名＋146 個別名；九個異界各 10 個主要地標、22 個 optional、2 間新客棧）；`nav.js` 的 `resolve` 先比對當前世界的同名地標／房間，`listLandmarks` 只列主名。新增 `w-xiuzhen/inn` 同福客棧、`mountains/cloud-inn` 松風客棧（`inn`＋`safe`＋`shopkeeper`），揚州榮寶齋、苦境半駝廢小屋有恆星錢莊分號（`bank`＋banker）；全圖 601 房、22 個有房區域；183 間缺 details 全部補完（`tests/v62.test.js`）。w-fengyun 新增 `w-fengyun-zhengyi`、`w-fengyun-tianmen` 兩條正邪劇情（共 6 條），w-eastern／w-dream／w-lost／w-kok／w-xiuzhen 各 4 條。
- **小地圖**：`ui.zoneMap(zone)` 每房多回傳 `safe`、`hasMaster`、`hasShop`、`hasQuest`；`web/client.js` 的 `roomNode` 以「師／店／任／安／宿」徽章與 tooltip 顯示，`web/client.css` 加 `.m-badges` 樣式。
- **測試**：新增 `tests/v60.test.js`（區域稱號、貢獻兌換、rank2 全 56 派與風雲城流程）、`tests/v61.test.js`（高階目標／懸賞、差事 deliver／collect、pool 排除與 fallback）、`tests/v62.test.js`（601 房、details、生活機能、w-fengyun 劇情）。全量 311 pass。

## 459 級重構、78 門派／168 模擬玩家與任務路線修正（feat/fengyun-sects-extra 第三波）

- **NPC 等級上限 459／九階戰力**：`core/content/level-rebalance.js` 以 protoId overlay 重構原作戰力；天照帝 459、釋迦牟尼 458、棄天帝本體 457、拉克西絲 457、逍遙子 456、阿特洛玻絲／克羅索 445、黃裳 437、獨孤求敗 432、童貫 427、掃地僧 425、無忌天子 420、一頁書 415、素還真 410、三先天 400、帝釋天 400、張三豐 385、王重陽 380、無崖子 375、無名 370、東方不敗 350、風清揚 348、歐陽鋒 342、洪七公 340、喬峰（蕭峰）345、段譽 342、虛竹 340、天山童姥 342、慕容博／蕭遠山 335、鳩摩智 325、石破天 315、李秋水 310、雄霸 300、劍聖 298、葉孤城 305、令狐沖 275、左冷禪 278、岳不群 280……等；天龍角色全線升階，新增 **黃裳（L437，w-xiake/huang-shang）**、**童貫（L427，w-jianghu/tong-guan）** 與 **棄天帝本體（L457，w-pili/qitiandi-true）**，神州主線的棄天帝化身為 L405。`world.validate()` 乾淨，全服無 >459。
- **九階境界／45 層試煉塔／tier 6–7 掉落**：`REALMS` 新增煉虛（250 萬）、合體（500 萬）、大乘（900 萬），倍率 1.55／1.65／1.80；試煉塔 30→45 層（L16–L450），登頂發「登塔者」；`level-loot.js` 新增 tier 6 傳說（L300+）／tier 7 神話（L400+）；`SECT_TARGETS` 139、`BOUNTIES` 106，L180–449 每 30 級帶各 5 個目標。
- **78 個可拜師門派**：原 56 派＋7 個俠客 sim 轉正（峨嵋、崆峒、白駝山、星宿、神龍、大理段氏、雪山）＋15 個新派（AP 騎士團、費摩爾騎士團、諾頓聖騎士團、雪吟莊、絕刀盟、福威鏢局、江南梅莊、慕容世家、拜劍山莊、金錢幫、精靈遊俠團、死靈議會、暗影議會、崑崙派、天都）。全部 78 派各有 rank1 入門師父＋rank2 掌門（共 156 位）、至少 2 門特殊功夫、專屬兵器／防裝／秘笈／信物、師門問答與詩號。
- **168 名模擬玩家（84 團）**：78 派各 1 團＋6 個星團非拜師勢力團（原 5 團＋星際賞金獵人團 `bountyhunter`）；新增 16 團 32 名，命名通過不互含檢查；`SECT_GEAR` 420、`SECT_ITEMS` 728。
- **任務路線倒置根治**：`life.js` 支援 `aggressiveWhen` 條件式敵對；`story.js` 新增 10 分鐘近期擊殺快取 `p._recentKills`，新 kill／collect 步驟自動回溯認列；修正五嶽／衡山／神龍島／靈鷲宮／五毒教／苦境主幹道／失落／風雲城／異想／修真等處；新增 `tests/quest-route.test.js` 9 條 CI 規則（同房衝突、安全問話 BFS、動線倒置、等級梯度等）。
- **第二行星費摩爾（fillmore）**：新增 `core/content/zones/fillmore.js` 12 房（皇都星港、皇都廣場、諾耶・希爾提斯騎士館、帝國競技場、王宮白銀門、皇都大道、觀星台、技師工坊、紅岩市集、斷劍酒館、紅岩旅店、紅岩高地）與 12 位 NPC；`starport/dock ↔ fillmore/port` 航線（fly）、地標、`PLANET_OF_ZONE`／`PORT_OF_PLANET` 與 `AREAS` 已接入；全圖 **823 房／24 有房區**（後續階段累計新增 195 房）。
- **公開決鬥**：`fight` 新增 `duel`／`決鬥`／`公證決鬥` 別名（不觸發通緝）。
- **測試**：新增 `tests/quest-route.test.js`（9）、`tests/v63.test.js`（5）、`tests/v64.test.js`、`tests/v65.test.js`；全量 **335 tests / 335 pass**；`node tools/bundle.mjs` 後 bundle 測試 2/2 pass。

## 星團系統：MH 改裝（refit）與法提瑪同步共鳴（resonance）

- **MH 改裝 `refit`／`改裝`／`tuneup`**：需在機庫（`room.has('hangar')`：王都機庫、星港、拉特蘭港、費摩爾皇都星港）且已 `board` 搭乘 MH。部位：引擎（每階火力 +8%）、裝甲（每階裝甲 +12%／耐久 +10%）、光劍（每階機甲傷害 +10%，實劍→雷射劍→高周波雷射劍→雙重聖劍）；各 0–3 階，永久保留、不可重置。
- 費用（`REFIT_COSTS`）：Lv1 1,000 星團幣＋彗星碎晶×2；Lv2 2,500 星團幣＋彗星碎晶×4＋彗星核晶×1；Lv3 6,000 星團幣＋彗星碎晶×6＋彗星核晶×2。全部足夠才扣，失敗不損失；`refit` 不加部位會顯示現況與下一階費用（`refit engine|armor|sword` 或 `refit 引擎|裝甲|光劍`）。
- 改裝等級存於 `p.mhTune[model] = { engine, armor, sword }`，`Player` 建構與 `toJSON`／`fromJSON` 保留；重新 `board`、登出登入、不同機型各自保留；上機由 `mecha.applyTune` 套用。光劍加成已計入 `mecha.attack`。
- **法提瑪同步共鳴 `resonance`／`共鳴`／`sync burst`（另支援 `syncburst` 別名）**：需在 MH 上、法提瑪在身邊、`mecha.sync(p) ≥ 0.9`（同步率 90% 以上）、法提瑪能量 ≥30。每次消耗 30 能量、冷卻 600 pulses（2.5 分鐘）、每場戰鬥一次（`combat.startFight` 在新戰鬥重置）；`resonance status` 查狀態。
- 預設 `resonance` 蓄勢**攻擊共鳴**：下一次 MH 攻擊必中，且傷害乘性格倍率（冷靜 2.2×、溫柔 1.9×、嚴厲 2.3×、活潑 2.0×、高貴 2.05×、寡言 2.0×）。`resonance guard`／`防禦` 蓄勢**代償防禦**：抵銷下一次足以擊毀座機（或直接令玩家氣血歸零）的致命傷，座機留 1 耐久，玩家保留原氣血並回復性格比例（15%–28%，溫柔最高），之後消耗共鳴。常數與性格效果見 `core/daemons/mecha.js` 的 `RESONANCE`／`RESONANCE_PROFILES`。
- 配套：`core/entity.js` 存取 `mhTune`；`core/daemons/combat.js` 新戰鬥重置共鳴使用紀錄、`receiveDamage` 增加直接致命氣血傷害的共鳴防禦入口；`fatima` 狀態顯示能量與冷卻；`tests/v70.test.js` 9 個測試覆蓋改裝／共鳴／持久化。

## 陰陽師式神與六扇門緝捕（v68）

- **式神系統**：`core/daemons/shikigami.js`＋`core/commands/shikigami.js`。指令 `shikigami`（別名 `式神`／`seal`／`封符`／`收服`）：`seal 〈低階靈怪〉` 收服（或 `shikigami seal ...`）、`shikigami summon 〈名稱或編號〉` 召喚上場、`shikigami recall` 收回、`shikigami release 〈名稱〉` 放生、`shikigami buy [n]` 在 w-dream 晴明／張天師附近以 200 星團幣／張買封靈符。第一次使用式神系統贈 3 張封靈符；沒有符時可消耗 40 內力或 100 星團幣代替。收服限制：不可高於玩家 `skills.power`、非 Boss／菁英／師父／商店／守衛／切磋／試煉／任務人物（含 story giver／ask／kill 目標）；最多 3 隻，不重複收服同一 protoId。每筆記錄在 `p.shikigami`（存檔持久化）：`{ protoId, name, level, kind, energy, capturedAt }`；`kind` 依靈怪類型分 `attack`（強攻）、`guard`（護盾）、`heal`（治療）、`curse`（咒縛）。召喚消耗 10 靈力，最多 1 隻在場；機甲狀態不可召喚，召喚後登機或收回／切換有 30 秒冷卻，式神被擊倒或靈力耗盡會回到槽中養傷（60 秒冷卻），不會永久死亡、不留屍體；式神最後一擊的獎勵算回主人（經驗／擊殺／任務），護盾減傷 25%，治療每回合回復 6% 氣血，咒縛每回合對敵人造成 4% 最大氣血傷害，強攻由式神在 combat.round 出手。封靈符是 runtime 注入的 `common/seal-charm`（不修改 zone 原檔）。`p.shikigami`、`p.shikigamiActive`、`p.shikigamiCooldown`、`p.shikigamiStarter` 均已加入 Player 存讀檔。
- **六扇門緝捕**：`core/daemons/track.js`＋`core/commands/track.js`。指令 `track`（別名 `追蹤`／`海捕文書`）：到東方故事「天朝・喬陰縣街」（`w-eastern/east-town`）的六扇門招領處，直接 `track` 或 `track accept` 接取海捕文書（其他 w-eastern 房也可接；非 w-eastern 會提示前往）；`track status` 查看線索與足跡方向；`track go` 循路前往；`track capture` 逮捕；`track report` 回報領賞（在 east-town 無參數 `track` 亦可直接回報）；`track abandon` 放棄。每次隨機 3 個線索房（依序走訪，不能跳關），線索齊全後在指定房生成專屬江洋大盜（等級依玩家 power，`w-eastern/track-bandit` 任務 NPC 原型 runtime 注入），擊敗（`kill 大盜`／`kill 江洋大盜`）或 `track capture` 逮捕後回 east-town 找六扇門總捕頭沈鐵衣覆命，取得賞金／聲望／經驗；完成後冷卻 1200 pulses（5 遊戲分鐘），放棄後冷卻 600 pulses，不能重複刷；不同玩家各自 `p.track`／`p.trackCooldown`／`p.trackDone`（存檔持久化）互不污染。`ui.quest(p)` 會追加 `wanted` 條目，顯示線索進度與下一步；六扇門總捕頭（L50、nokill、spar）是 runtime 注入且列入 east-town spawn 表（不會重複生成、不算可擊殺掉落覆蓋）。`tests/v68.test.js` 9 tests 覆蓋。

## 遺跡開鎖、百曉生兵器譜與單機 JSON 存檔（v69 擴充）

- **開鎖／偵測陷阱／遺跡寶箱**：`core/daemons/treasure.js` 以 runtime installer 在既有房間注入 6 個不同寶箱（不修改任何 `core/content/zones/*.js`）：`ruins/sanctum` 星紋鐵箱（普通鎖）、`ruins/archive` 資料庫暗格箱（電弧陷阱）、`w-lost/sunken-gate` 坎德斯潮汐寶箱（機關鎖）、`w-kok/sewer-deep` 巫妖墓室毒霧箱（毒霧陷阱）、`w-xiuzhen/lock-tower-7` 鎮獄寶箱（機關＋符陣陷阱）、`w-pili/mokui-tomb` 魔魁陪葬寶箱（機關鎖）。指令：`search [寶箱]` 發現／提示陷阱、`disarm [寶箱]` 拆陷阱、`picklock [寶箱]` 開鎖（別名 `open`／`unlock`）。`look` 也會看到寶箱。
- **獎勵與風險**：每個寶箱全服一次性（狀態存於 `w.state.treasure`，重複 picklock 只會看到已開啟）；成功獲星團幣、經驗、丹藥／材料或高階裝備（如 `w-xiuzhen/lingxiao-robe`）。失敗扣氣血；陷阱未解除時失敗會額外觸發陷阱（毒霧／電弧／符陣反噬）；`disarm` 失敗同樣扣血。盜賊公會（`thieves`／`kok-thieves`）、精靈遊俠團（`elf-rangers`）、暗影議會（`shadow-council`）與高 `dex`／`dodge` 有加成。`common/lockpick`（開鎖工具）每次 picklock 消耗一件並提高成功率；可於王都當鋪（`capital/pawnbroker`）、村莊雜貨鋪（`village/shopkeeper`）、荒野貨攤（`wilds/scavenger`）、東林獵人（`eastwood/hunter`）購買，不改變鐵匠／防具店／藥鋪原有收購分類。
- **百曉生兵器譜**：新指令 `ranking`（別名 `兵器譜`／`百曉生兵器譜`／`實力榜`）依 `w.d.skills.power` 排行線上玩家＋全部活著的模擬玩家（168 名），顯示前 10 名的稱號、玩家／模擬玩家、門派、等級與實力，並顯示自己的名次。前 10 名玩家取得即時且會存檔的「兵器譜第一」～「兵器譜第十」稱號；離開前十會移除舊兵器譜稱號（保留其他故事／師門稱號）。`top` 保留原本的經驗／境界／財富／名望／試煉塔排行榜。
- **單機版 JSON 存檔匯出／匯入**：純格式／校驗在 `web/save-transfer.js`（`buildSavePackage`、`buildSaveJson`、`validateSavePackage`、`parseSavePackage`、`importSaveEntries`、`mergeSaveEntries`、`checksumOf`）；`web/local.js` 提供 `exportSave()`、`exportSaveJson()`、`importSave(json, { reload })`、`importSaveJson`、`downloadSaveFile()` 並掛在 `window.FSS_LOCAL`。封包含 `app:'fss-mud'`、`kind:'single-player-save'`、`version:1`、`exportedAt`、`payload.prefix='fss-mud:'`、`payload.entries`、FNV-1a `checksum`；匯出角色 `fss-mud:p:*`、世界 `fss-mud:state`、上次角色 `fss-mud:last`，不帶 UI 偏好；匯入先完整驗證格式、角色／state JSON、last 與 checksum，全部通過才覆寫，失敗時既有 localStorage 完全不動，且保留 `fss-mud:ui:*`。單機版頁首新增「匯出存檔／匯入存檔」按鈕（多人 WebSocket 版不顯示）；匯入成功預設重新載入。`web/save-transfer.js` 可在 Node 直接測試。
- **測試**：`tests/v69.test.js`（8 tests）：寶箱／商店注入、search→disarm→picklock 獎勵與一次性、陷阱失敗扣血、盜賊／工具加成與消耗、ranking 排序／168 模擬玩家／稱號／top 保留、存檔 roundtrip、壞資料拒絕且不覆蓋、實際 localStorage 匯入匯出。`node --test tests/v69.test.js` 8/8 pass。

## 坦格拉美亞二轉職業樹、武器附魔與陣法合招（v71）

- **KOK 二階轉職樹（`core/daemons/jobtree.js`、`core/commands/kok.js`）**：4 基礎職業 → 12 進階：warrior→paladin 聖騎士／berserker 狂戰士／dragon-knight 龍騎士；mage→archmage 大法師／necromancer 死靈法師／sage 大賢者；priest→bishop 大主教／cleric 祭司／druid 德魯伊；thief→assassin 暗殺者／ranger 遊俠／bard 吟遊詩人。玩家在 w-kok 對應公會（warrior 蓋茲、arcane 克隆德維、priest 羅得斯、kok-thieves 夜梟；elf-rangers→thief、necro-council→mage）拜師、等級 L120+（`skills.power` 或 exp 換算）後，於 w-kok 任何房間（冒險者之家 w-kok/adv-house 為公會導師所在）輸入 `jobtree`、`二轉`、`advance`、`jobtree advance <職業 id／名稱>` 或 `jobtree <職業>` 二轉；非 KOK 基礎、等級不足、職業不符、已二轉、非 w-kok 都會拒絕。二轉存入 `p.advClass`（Player 建構子／`toJSON`／`fromJSON` 持久化），`score` 顯示職業與被動。12 個被動皆接入實際戰鬥／數值：聖騎士減傷 15%＋氣血 10%；狂戰士增傷 18%（半血再 +10%）；龍騎士氣血 25%＋減傷 5%；大法師內力 30%＋法術傷害 20%；死靈法師 15% 吸血；大賢者學習效率＋25%＋內力 15%；大主教治療＋30%＋氣血 10%；祭司同房全隊增傷 10%＋減傷 8%；德魯伊心跳回春 3%＋內力 15%；暗殺者暴擊率 +15%／暴傷 +25%；遊俠閃避 +12%＋減傷 4%；吟遊詩人同房全隊增傷 8%＋減傷 6%。hook 位於 `core/entity.js`（maxHp／maxNeili）、`core/daemons/combat.js`（傷害、暴擊、閃避、減傷、吸血）、`core/daemons/skills.js`（學習）、`core/daemons/life.js`（回春）、`core/daemons/cultivate.js`（治療）。
- **武器附魔 `enchant`／`附魔`（`core/daemons/enchant.js`）**：在 w-kok 或鍛造處（含 `common` 以外的 smith／forge 房）對目前裝備的武器附上火／冰／雷／聖光，費用 1,200 星團幣＋彗星碎晶×1（可用彗星核晶×1 代替）；可重複覆蓋，`enchant remove`／`enchant 解除` 免費解除。火：武器傷害 +8%、命中追加 10% 火傷並點燃（2 次心跳，每次 5%）；冰：傷害 +4%、25% 凍緩目標一回合；雷：傷害 +4%、追加 8% 雷傷、25% 麻痺一回合；聖光：傷害 +4%、對不死／邪惡（含棄天帝）追加 25%，否則回復傷害 5% 氣血。`it.enchant = { key, element, name, title, ... }` 存在武器上，`items.toJSON/fromJSON` 用 `en` 欄位持久化，`items.weaponDamage` 計入附魔倍率，`items.stats` 顯示附魔；`items.rename` 在名稱前加【火／冰／雷／聖光】。燃燒由 `life.heartBeat` 結算。
- **陣法合招 `formation`／`陣法`（`core/daemons/formation.js`）**：`formation` 列出可佈陣法；`formation start 天罡伏神陣`（2–3 人，減傷 25%、每人下一次攻擊 +35%、每 10 秒合招一擊、對 Boss +50%；持續 60 秒、冷卻 90 秒、內力 40）或 `formation start 三先天合招`（2–3 人，減傷 20%、下一擊 +50%、每 8 秒合招、Boss +80%；持續 45 秒、冷卻 75 秒、內力 60）。有隊伍時由隊長開啟、只收同房隊員＋盟友；無隊伍時集合同房玩家；盟友模擬玩家（`l.ally.leader === p`）可加入。`formation status`／`formation stop`；參與者離房、死亡、戰鬥結束或時間到即解除，解除後全體進入冷卻。效果由 `combat.attack`（`formation.attackDamage`：下一擊增傷、Boss 加成）、`combat.receiveDamage`（`formation.reduceDamage`：減傷罩）、`combat.startFight`／`stopFight`／`die`、`core/daemons/move.js`（離房）與 `formation.tick` 計時合招（`receiveDamage(..., { formation: true })`）實際套用；`combat.receiveDamage` 先套用職業／陣法減傷。
- **測試**：`tests/v71.test.js` 8 tests（12 職業資料與被動、選職拒絕與持久化、全部被動、附魔保存與元素效果、2 人／3 人陣法、Boss 合招、離房／死亡／時間到／冷卻、減傷實際作用）全數通過。

## 俠客古道三系統：押鏢 escort、左右互搏 hubo、奇經八脈 meridian（v67）

> 本章節由 `escort-hubo` 子代理追加；不改 `core/content/zones/*.js`，runtime 收件人／劫鏢賊由 daemon installer 注入，直接寫入既有房間。

- **押鏢 `escort`**（`core/daemons/escort.js`、`core/commands/wuxia.js`；別名 `押鏢`／`護鏢`／`保鏢`）：
  - 到揚州・福威鏢局（`w-xiake/escort`）輸入 `escort` 看路線，`escort accept 襄陽`／`蘇州`／`京師` 接鏢（省略路線預設襄陽；可用 `ask 林平之 about 襄陽` 接鏢）。
  - 三條路線：`xiangyang` 襄陽護鏢（`w-xiake/ferry`，收件人郭靖，2 波，1600 星團幣／2200 經驗／30 潛能）；`suzhou` 蘇州護鏢（`w-xiake/mansion-wall`，runtime 掌櫃沈萬三，1 波，2000／2800／36）；`beijing` 京師護鏢（`w-xiake/tianqiao`，收件人徐天川，2 波，2400／3400／44）。
  - 狀態存在 `p.escort = { route, stage, nextWave, wavesTotal, mobs, mobRoom, startedAt, startedFrom }`；`stage` 為 `escort`／`ambush`／`arrived`。進入路線埋伏房（或直接抵達目的地）觸發 1–3 波 `w-xiake/escort-bandit-...` 劫鏢賊（等級依玩家功力與路線基準換算，8–180）；每波清完才可繼續。
  - 抵達目的地找收件人：`escort report`、`escort`（在目的地）或 `ask <收件人> about 交差` 交差；成功扣冷卻 `ESCORT_COOLDOWN = 1200 pulses`（5 分鐘），`p.escortDone` 累計。`escort abandon` 放棄、清掉埋伏並冷卻 `ABANDON_COOLDOWN = 600 pulses`；下線（`login.quit`）或陣亡（`death.playerDie`）及登入時仍留有未完成押鏢，皆視同失敗並進入冷卻；冷卻中不能重接，杜絕無限刷。
  - `travel quest` 透過包裝 `nav.questRoom` 會帶往下一埋伏房／目的地；`ui.quest()` 會追加 `kind:'escort'` 條目並設定 `canTravel`。`escort go` 可直接開始帶路。
  - 蘇州收件人「蘇州茶館掌櫃 沈萬三」（`w-xiake/suzhou-host`，L50、`nokill`）由 runtime 注入 `w-xiake/mansion-wall` 並加入該房 spawns，讓 `nav.spawnRoomOf` 也能找到；不列入可擊殺掉落檢查。
  - 存檔：`p.escort`、`p.escortCooldown`、`p.escortDone` 走 `core/wuxia-state.js` 的存取器，實際落地在 `p.quests.wuxia`（隨 `Player.toJSON` 的 quests 保存，並額外同步到 toJSON 頂層欄位）；舊存檔自動補預設值。
- **左右互搏 `hubo`**（`core/daemons/wuxia.js`；別名 `左右互搏`／`互搏`）：
  - 到桃花島石洞（`w-xiake/peach-cave`）`ask 周伯通 about 左右互搏`，或與周伯通切磋取勝（`combat.endSpar` 包裝）即可學會；設定 `p.hubo = true`、`p.huboLearned = true`。重複詢問只提醒不重複給。
  - `hubo` 查看；`hubo on`／`hubo off`／`hubo toggle` 開關（關閉只停用，不忘記已學會）。開啟時 `combat.round` 包裝在該回合原攻勢後，以 `HUBO_CHANCE = 0.18`（`w.rng.chance`）額外追擊一次；不影響原有 dex／裝備追擊、切磋、法提瑪共鳴或 boss 檢定戰。`hubo learn` 可在周伯通面前直接請教。
- **奇經八脈 `meridian`**（`core/daemons/wuxia.js`；別名 `經脈`／`chongxue`／`奇經八脈`）：
  - 八脈（`MERIDIANS`）：任脈（根骨 +2）、督脈（悟性 +2）、衝脈（內力上限 +40）、帶脈（根骨 +1、福緣 +1）、陰維（悟性 +1、福緣 +1）、陽維（膂力 +2）、陰蹺（身法 +2）、陽蹺（福緣 +2）。`meridian`／`chongxue` 查看；`meridian open 任脈` 或 `chongxue 任脈` 打通；任何一脈可先通。
  - 成本以潛能＋星團幣計（`cost.pot` 20→90、`cost.gold` 300→1350，依序遞增）；資源不足不扣任何資源；重複打通只提示、不重扣不重加。打通後直接寫入 `p.attrs`／`p.maxNeiliBase`（因此立即反映到 `maxHp`／`maxJing`／`maxNeili`／傷害／閃避／突破率），並補足新增的上限差額；狀態存 `p.meridians = { ren:true, ... }`，可跨存讀檔且不會二次套用。
  - 透過 `core/wuxia-state.js` 在 `Player.prototype` 定義 `p.hubo`／`p.huboLearned`／`p.meridians`／`p.escort`／`p.escortCooldown`／`p.escortDone` 存取器，實際狀態存於 `p.quests.wuxia` 並同步到 `toJSON` 頂層欄位；`Player.fromJSON` 後完整保留。
- 註冊：`core/index.js` 只加入 `wuxia`、`escort` daemon 與 `commands/wuxia.js` 指令清單；`core/daemons/escort.js` 對 `world.load` 注入 runtime 收件人，並薄包裝 `quest.onEnter/onKill/onAsk/onLogin`、`ui.quest`、`nav.questRoom`、`death.playerDie`、`login.quit`；`wuxia.js` 包裝 `combat.round/endSpar` 與 `quest.onAsk`，不修改其他 daemon 原始碼。
- **測試**：`tests/v67.test.js` 8 tests（路線與接鏢／導航 UI、襄陽全程獎勵冷卻、蘇州 ask 收件、放棄下線死亡冷卻、hubo 學習開關存檔、切磋與 18% 追擊、meridian 不足／打通加成、八脈全開與存讀檔）；`node --test tests/v67.test.js` 8/8 pass，`v45`／`v48` 等相關測試亦通過。

## 藍圖後續階段：各世界新地圖、主線 duel 解耦與系統復刻（v66–v77）

### 主線檢定戰（duel／survive）
- `core/daemons/story.js` 新增 `goal.type = 'duel'`（在對方壓制功力下切磋勝利即推進）與 `'survive'`（撐過 `goal.rounds` 回合）；`combat.endSpar` 玩家勝利呼叫 `story.onSparWin`，`combat.round` 支援 survive 回合累積；`life.canAggro` 在玩家有對應劇情時不讓 `spar` 真身主動攻擊。
- **25 個原主線／支線步驟（22 位 Boss）改為 duel**：東方不敗、岳不群、左冷禪、歐陽克、歐陽鋒、洪安通、烏老大、鳩摩智、丁春秋、西門吹雪、葉孤城、破軍、絕無神、帝釋天、吞佛童子、棄天帝化身、望天涯、獨孤求敗、黑暗邪神、黑暗之龍・藍達、阿爾卡、守峰古修殘魂；全部加上 `spar`，`beginSpar` 會壓制真身武功／神兵／能力與氣血倍率，打完完整還原。`onKill` 仍相容（真身被殺也能推進）。真身等級維持 350／305／405／432 等不變。`tests/v66.test.js` 7 tests。

### 新地圖與劇情（本階段新增 112 房；當時全圖 740 房／23 有房區、87 條 story、44 個 duel 步驟）
- **w-xiake**（+10 房）：百花谷／茅屋／蝶泉、絕情谷底／寒潭、萬壽道藏／藏經廊／悟道石室、血刀門總壇／地牢；《百花谷・左右互搏》《絕情谷底・十六年之約》《萬壽道藏・九陰真經本源》（duel 黃裳 L437）。
- **w-jianghu**（+13 房）：梅莊七房（琴／棋／書／畫／湖底地牢）、向陽巷老宅、五霸岡、皇城密庫；《西湖梅莊・地牢脫困》（duel 任我行）《向陽巷秘譜》《陰陽雙璧・皇城殘影》（duel 童貫 L427）。
- **w-fengyun**（+14 房）：凌雲窟（血菩提／十強石壁／火麒麟巢穴）、拜劍山莊（問劍庭／鑄劍坊／劍塚）、天下會三分校場／三堂、天門冰封神殿／龍元密壇；《風雲合璧・決戰三分校場》《拜劍山莊・絕世出世》《七武屠龍・抗天門》《凌雲窟・火麒麟》。
- **w-pili**（+10 房）：六天之界裂隙／古殿／降臨之巔、死國魖族深淵（幽都／阿修羅王座）、萬堺朝城外環；《神州終戰・降臨之劫》（duel 棄天帝化身 405 → 本體 457）《死國魖族・深淵之約》《萬堺朝城・外環烽火》。
- **w-xiuzhen**（+14 房）：蜀山鎖妖塔 1–7 層、蓬萊仙市／靈泉客棧、東海龍宮、天界南天門／凌霄寶殿；《鎖妖塔鎮魔》《九重天劫・問道凌霄》。
- **w-kok**（+16 房）：精靈月光城、矮人鐵爐堡、聖光騎士堡、幽暗沼澤死靈塔、龍之谷、公會試煉場；《三族盟約・龍谷討伐》與四公會二轉試煉（戰士／法師／牧師／盜賊）。
- **w-lost**（+11 房）：月光村（哨塔／酒館／營地）、沉沒王宮（潮汐入口／遺詔王座／密室）、古神封印祭壇；《月光村防衛戰》《沉沒王宮的遺詔》。
- **w-eastern**（+10 房）：天朝京城（皇城南門／六扇門／太學／御花園／鑄造坊）、諾頓王國（聖殿騎士堡／龍骨荒原／精靈泉）、幽冥鬼市深層；《天朝皇城暗潮》《諾頓聖騎士榮耀》。
- **w-dream**（+7 房）：平安京（朱雀門／御靈大道／百鬼夜行街／羅生門／大江山妖巢）、皇極禁宮內殿／寶庫；《百鬼夜行・平安京封妖》《皇極血脈之謎》。
- **capital／hasuha／fillmore**（+7 房）：王都魔導前線／地下避難所、AP 騎士團駐地／魔導前線壕溝／拉特蘭地下掩體、費摩爾貴族區／競技場地下；《星團問道・古修殘夢》《拉特蘭圍城・波斯亞斯福特陰謀》《費摩爾騎士試煉》。
- 所有新房間有 details 與 spawn、出口互逆／方向一致／可達；`world.validate() == []`；新 NPC 全部通過不與模擬玩家互含。`atlas.js` 已補上 74 個新地標並把舊藍圖別名改指真實新房間。

### 系統復刻
- **押鏢 escort／左右互搏 hubo／奇經八脈 meridian**（`core/daemons/escort.js`、`wuxia.js`、`core/wuxia-state.js`、`core/commands/wuxia.js`）：福威鏢局三條押鏢路線（襄陽／蘇州／京師）與劫鏢波次；周伯通教左右互搏（18% 追擊）；八脈打通加五維／內力上限並持久化。`tests/v67.test.js` 8 tests。
- **式神 shikigami／seal／式神 與六扇門 track 緝捕**（`core/daemons/shikigami.js`、`track.js` 與 commands）：收服最多 3 隻式神、召喚 1 隻參戰（強攻／護盾／治療／咒縛），不覆蓋 wiz 的 `summon`；六扇門海捕文書 3 線索→江洋大盜→回報，冷卻與多玩家隔離。`tests/v68.test.js` 9 tests。
- **開鎖 search／disarm／picklock、百曉生兵器譜 ranking、單機 JSON 存檔匯出匯入**（`core/daemons/treasure.js`、`core/commands/ranking.js`、`web/save-transfer.js`、`web/local.js`）：六個一次性寶箱（普通鎖／機關鎖／陷阱箱）、盜賊與工具加成；兵器譜依 `skills.power` 排行玩家＋168 模擬玩家、前十稱號；單機版頁首「匯出存檔／匯入存檔」與 `window.FSS_LOCAL` API（checksum、驗證後才覆寫）。`tests/v69.test.js` 8 tests。
- **MH 改裝 refit／tuneup 與 Fatima 同步共鳴 resonance**（`core/daemons/mecha.js`、`fatima.js`、`core/commands/world.js`）：引擎／裝甲／光劍各 3 階，花費星團幣＋彗星碎晶／核晶，`p.mhTune` 持久化；同步率 ≥90% 可攻擊共鳴（必中＋1.9–2.3 倍）或代償防禦（擋一次致命傷並回復）。`tests/v70.test.js` 9 tests。
- **KOK 二轉職業樹、武器附魔、陣法合招**（`core/daemons/jobtree.js`、`enchant.js`、`formation.js`、`core/commands/kok.js`）：4 基礎→12 進階職業與被動；火／冰／雷／聖光附魔；天罡伏神陣／三先天合招（2–3 人、減傷、定時合招、Boss 加成、冷卻）。`tests/v71.test.js` 8 tests。
- **公開決鬥**：`fight` 的 `duel`／`決鬥`／`公證決鬥` 別名（先前階段）。

### 驗證
- 當時 `node --test tests/*.test.js` → **425 tests / 425 pass / 0 fail**（新增 v66–v77）。
- `world.validate() == []`；`git diff --check` 乾淨。
- 藍圖尚未完整實作部分：部分支線地圖（如蓬萊以外的鎖妖塔深層 Boss 機制、KOK 國戰、古神試煉、更多主線 survive 橋段）與少數系統細節仍可再擴充；本階段已交付以上 112 房、87 條 story、44 個 duel 與 10 套系統。

## 古龍線人物與苦境缺 ask 補完（v78）

### 古龍線人物
- **新增三人**（`core/content/gulong-extra.js`，`w-fengyun.js` 套用）：
  - **花滿樓**（`w-fengyun/hua-manlou`，L285，風雲閣）：江南花家七童，目盲但聽覺／嗅覺敏銳；流雲飛袖、花間聽雨；兵器「花滿樓的折扇」（`w-fengyun/hua-fan`）。
  - **阿飛**（`w-fengyun/afei`，L301，梅林劍台）：沉默的快劍客；快劍無痕、無情一劍；兵器「阿飛的鐵劍」（`w-fengyun/afei-sword`）。
  - **孫小紅**（`w-fengyun/sun-xiaohong`，L230，風雲閣）：天機老人孫女，快刀；紅袖快刀、小紅三疊；兵器「孫小紅的短刀」（`w-fengyun/sun-xiaohong-dao`）。
- **補完既有古龍人物**：
  - 西門吹雪 L302→**305**、上官金虹 L80→**299**、荊無命 L66→**298**；葉孤城 305、李尋歡 310、天機老人 308、陸小鳳 285 維持。
  - 全部補上 `ask` 問答（西門吹雪、上官金虹、荊無命、葉孤城、李尋歡、天機老人、陸小鳳），並補上花滿樓／阿飛／孫小紅的詩號（`poems.js`）。
  - 上官金虹／荊無命加 `spar`；`w-fengyun` 主線第 1–3 步（荊無命→西門吹雪→上官金虹）與「黃衣室護臂」「金塔秘譜」支線的對應擊殺步驟改為 `duel`，真身等級不變，切磋勝利可推進（`onKill` 仍相容）；全劇情 duel 步驟 44→**48**。
- 新增測試 `tests/v78.test.js`（6 tests）覆蓋新人物、等級、房間、武功、兵器掉落、ask 指令、主線 duel 推進與 `world.validate()`。

### 苦境缺 ask 人物
- 新增 `core/content/pili-asks.js`（`w-pili.js` 套用）：為 `w-pili` **全部非動物人形／角色 NPC** 補上 `ask`；原本 67 位缺 ask 的人形角色全部補齊，**缺 ask 數 0**（動物靈獸維持不加 ask）。
- 主要角色有專屬問答：棄天帝（化身／本體）、羅喉、黃泉、天之厲、魑嶽、厲族戰士、地冥、吞佛童子、赦生童子、伏嬰師、銀鍠黥武、補劍缺、九禍、襲滅天來、炎熇兵燹、玉天璣、歐陽上智、非凡公子、關足天、圓流、血靈魔尊、七重冥王、鬼王棺、山濤君、雲岫君、魔魁、誅心、蘅佛子、魑魔、飛疆、星野殘紅、哀三聲、藏鏡人、魔佛波旬、佛業雙身、神愆、啻非天、太學主、夜雨滄神、六天毀滅殘影、寒淵幽魄等；其餘以角色稱號／描述生成「來歷／身份／此地」問答。
- 只補缺失的 `ask`，既有 NPC 的原問答、故事 ask 主題與 `onAsk` 流程不受影響。

### 驗證
- `node --test tests/*.test.js` → **431 tests / 431 pass / 0 fail**（v78 6/6）。
- `world.validate() == []`；`v45`／`v64` 命名不互含通過；`v62`／`v65`／`v66`／`v74`／`v75`／`v77` 等相關測試全過。

## MAIN 第三章「萬界歸一」#13–#18 與懸賞池分流（v82）

### MAIN 12 → 18 步
`core/content/quests.js` 的 `MAIN` 新增第三章；原 12 步不變，`MAIN.length === 18`。

| # | id | 標題 | goal／完成條件 | 獎勵重點 |
|---|---|---|---|---|
| 13 | `fillmore-restart` | 星團再啟 | `chapter:'fillmore-restart'`：到費摩爾，MH 改裝至少一階（`refit engine／armor／sword`），並在 `fillmore/arena` 與競技場主巴洛切磋勝利（`onSparWin` 或殘留 `p.sparCd['fillmore/arena-master']`）；`quest` 即時確認 | 180k exp、50k 潛能、60k 星團幣、2×彗星核 |
| 14 | `sect-legacy` | 師門真傳 | `chapter:'sect-legacy'`：任一師門貢獻 ≥50，且（拜入二階掌門／`onSectRank2`／`progress.rank2`）或（本派 `*-token` 信物／`onSectExchange`／`progress.exchange`） | 200k exp、60k 潛能、80k 星團幣 |
| 15 | `scholars` | 名家論道 | `lines`＋`onlyWorlds:true`：`p.quests.linesDone` 中異界故事 ≥10 條且涵蓋 ≥4 個 world key（`storyWorldOf` 依 story line 的 zone→zone.world，容許 `w-xxx` 前綴） | 220k exp、70k 潛能、90k 星團幣 |
| 16 | `realm-ascend` | 境界破關 | `realm`：`p.realm >= 7`（合體）**或**完成 `w-xiuzhen-heaven-trial`《九重天劫・問道凌霄》 | 260k exp、90k 潛能、110k 星團幣 |
| 17 | `grandmaster` | 宗師之證 | `trial`：`p.tower >= 30`（試煉塔 30 層）**或**完成 `w-fengyun`／`w-xiuzhen-heaven-trial`／`w-pili-shenzhou-finale` 任一宗師檢定劇情；只認對應稱號（凌霄問道者／六天終焉／登塔者），舊「萬界行者」不算 | 320k exp、120k 潛能、150k 星團幣 |
| 18 | `peak` | 萬界巔峰 | `kill`：`fillmore/comet-overlord`「彗星本源・超維星影」L420（`fillmore/red-rock`）；獎勵終極稱號「星海傳說」＋星海遺冠 | 500k exp、150k 潛能、200k 星團幣、星海遺冠、3×彗星核 |

- `core/daemons/quest.js`：新增 `isCheckGoal`／`goalMet`／`chapterReady`／`storyProgress`／`storyWorldOf`／`checkMain`，`current(p)` 會先檢查可即時判定的 goal（章節／境界／宗師／lines／join／fatima／world）；`complete()` 後立即呼叫 `checkMain` 接續下一步。新增 hooks：`onRefit`、`onRealm`、`onTower`、`onSectExchange`、`onSectRank2`、`onSparWin`；`onLogin`／`onEnter`／`onKill`／`onGet`／`onJoin`／`onFatima`／`onLineDone` 亦會檢查。`lines` goal 新增 `worlds`／`onlyWorlds` 判定；`onLineDone` 會顯示「N/10 條、M/4 個世界」。
- 終盤 Boss 與 4 位高階副將由 `core/content/main-expansion.js` 的 `installMainExpansion(world)` 在 `world.load` 後注入（`quest.init` 包一層 load；不改任何 zone 原檔）：Boss `fillmore/comet-overlord` L420 生成於 `fillmore/red-rock`；副將 `comet-herald` L420、`comet-warden` L390、`comet-stalker` L301、`comet-beast` L230 生成於 `fillmore/red-rock`／`fillmore/arena-undercroft`。Boss 100% 掉 `fillmore/star-sea-crown`（星海遺冠）、`fillmore/comet-source`（彗星本源）、`fillmore/comet-blade`（彗星殘刃）、`common/comet-core`；副將依 v48 掉落規範配置新防具＋既有防具＋材料。

### 懸賞池分流
- **靜態去重**：`BOUNTIES` 原 106 筆，依全故事 `kill`／`duel`／`survive` 掃描移除 25 筆重疊目標（含阿爾卡、守峰古修、上官金虹、闇黑騎士、莫多拉、秦廣王、望天涯、費彬、丁勉、陸柏、歐陽克、烏老大、瘦頭陀、`hasuha/warlord-mh`、`w-fengyun/jue-wushen`、`w-fengyun/di-shitian` 等；完整名單見 `STORY_ONLY_BOUNTY_TARGETS`）。106→81 筆後再加 4 筆替補 = **85 筆**。新增 4 筆非故事高階替補：`fillmore/comet-beast`、`fillmore/comet-stalker`、`fillmore/comet-warden`、`fillmore/comet-herald`；L180–449 每 30 級帶維持 4–6 個目標（180 帶 4 個，210／300／390／420 帶各 6 個，其餘 5 個）。
- **動態排除**：`activeStoryTargets(p)` 掃 `p.quests.lines` 目前步驟的 `kill`／`duel`／`survive` target（含主線與支線、數字 step 亦支援），`bounty()` 抽籤時把這些目標與既有「自己門派師父」一併排除。測試以暫時塞入的葉孤城懸賞驗證 active 排除、非 active 可抽中。
- 新增 `tests/v82.test.js`（9 tests）：MAIN 18 步與欄位、#13–#18 各自正反例／hooks、Boss L420 可擊敗與獎勵、BOUNTIES 零重疊／帶寬、activeStoryTargets 與 bounty 抽籤排除、`world.validate()`。
- 更新 `tests/v61.test.js`（HIGH_BOUNTIES 13→11、總數 106→85、懸賞高階反派示例改 `fillmore/comet-beast`）與 `tests/v5.test.js`（source 後改接第三章，不再把 12 當總長）。

## 任務去重、MAIN 第三章、導引總覽與古龍群俠（v79–v83）

### 一、任務重複盤點與去重（v79／v80）
- **重複擊殺目標由 21 個降為 0**：除原盤點的 16 個 side-* 重複外，一併清掉新舊故事互撞（w-fengyun 絕無神／帝釋天、w-lost 黑暗邪神、w-pili 棄天帝、w-kok 藍達、w-xiake 洪安通），全故事 kill／duel／survive 目標掃描 **0 重複**。
- **27 條尋寶支線全面改版**（9 區 × 3；保留原武器／防具／秘笈獎勵與最終稱號）：
  - 武器線：`ask → collect 材料 → give 鐵匠／發放者`（不再擊殺主線 Boss）。
  - 防具線：`ask → collect 秘寶 → duel 新機關守衛`（新守護者 L110–220，全部 spar、唯一目標）。
  - 秘笈線：`ask → enter 隱密地標 → duel 新守護者`。
  - 新守護者例：鐵狼衛 沃坦、雷篆書靈、深淵守誓衛 奧德里克、地氣塔護錄衛 葛溫、封門紫綬衛 玄衣、驚蟄拳衛 雷七、嵩陽鐵衛 關鐵山、紫霞劍衛 明塵、魔殿鐵衛 骨鐸、星象守衛 黯星、天都衛將 玄戈、永夜守衛 幽燈、魔法塔守衛 星塵、白骨王座守衛 骸骨、森羅判官 鬼筆、石觀音、宮九、神龍教護法 黑龍使、古神守衛 寂淵、棄天帝・初影 L160、黑龍守護者 冥淵等。
  - 武器材料與防具秘寶多為新物品，放在既有房間 `spawns` 或 ask 步驟獎勵；全部可在不新增房間下走完，v79／v80 以 walker 實走全部 27 條。
- **重複 giver 分流**：《韋家七美》改由 **雙兒**（`w-xiake/shuang-er`）發放，韋小寶保留《四十二章經》；《學海無涯》改由 **曲懷殤**（`w-pili/qu-huai-shang`）發放，素還真保留《神州天罪》／《神州終戰》。
- **懸賞池分流**（`quest.js`／`quests.js`）：BOUNTIES 由 106 筆移除 25 筆故事唯一目標（`STORY_ONLY_BOUNTY_TARGETS`），補 4 筆非故事高階副將（彗星系列）後為 **85 筆**；`activeStoryTargets(p)` 在 `bounty()` 抽籤時排除玩家目前 `p.quests.lines` 的 kill／duel／survive 目標。BOUNTIES 與全故事目標重疊 **0**；L180–449 每 30 級帶維持 4–6 個目標。
- 新增 `tests/v79.test.js`（6 tests）、`tests/v80.test.js`（7 tests）。

### 二、MAIN 第三章「萬界歸一」#13–#18（v82）
- `MAIN` 12 → **18 步**：13 星團再啟（費摩爾 MH 改裝＋競技場檢定）、14 師門真傳（貢獻 ≥50＋二階掌門／本派信物）、15 名家論道（10 條異界劇情、≥4 世界）、16 境界破關（合體以上或完成九重天劫）、17 宗師之證（試煉塔 30 層或 T7/T8 宗師檢定）、18 萬界巔峰（擊敗 **彗星本源・超維星影** L420，`fillmore/red-rock`；終極稱號 **星海傳說**）。
- `quest.js` 新增 `chapter`／`realm`／`trial`／`lines(worlds)` 等 goal 判定、`checkMain`、`activeStoryTargets`、hooks（onRefit／onSparWin／onRealm／onTower／onSectExchange／onSectRank2）；`main-expansion.js` 以 runtime installer 注入終盤 Boss、4 位彗星副將與星海遺冠／彗星本源等掉落，不改 zone 原檔。
- 新增 `tests/v82.test.js`（9 tests）；v61／v63 懸賞計數已同步。

### 三、任務四欄導引與原版復刻系統導覽（v83）
- **四欄任務卡**（`require.js`／`ui.js`／CLI `quest`／網頁任務分頁）：位置與導航（房間＋世界＋`travel`／`portal`）、建議實力與隊伍（目標等級／玩家實力／差距 >15 提示／behindCombat 敵區）、執行指令（ask／give／kill／duel／collect／enter 等精確指令）、前置與替代解（師門貢獻、MH、Fatima、正邪值、duel／survive「切磋檢定：打掉 30% 血量／撐過 N 回合，非擊殺真身」）。`ui.quest()` 每筆 entry 增加 `guide:{location,level,command,prerequisite}`，escort／track／wanted 亦自動補齊。
- **NPC 即時標記**：`ui.npcMarks(p, room)`＋look：黃色 `!` 可接新劇情、綠色 `?` 可覆命／下一步 ask／師門達標。
- **小地圖圖示**：`zoneMap(zone, p)` 支援 `safe`／`hasMaster`／`hasShop`／`hasQuest` 與動態 `questTarget`（目前任務目標房）；web 小地圖加「師／店／任／安／宿」badge 與圖例。
- **`next` 智慧升級**：固定三項—① 主線下一步 ② 最適合目前等級的未解支線 ③ 下一個可解鎖／未體驗的原版復刻系統（依 power 門檻）。
- **`features`（功能／系統總覽／feature）**：已解鎖／未解鎖／規劃中三分類，附入口指令、`travel` 地點與 `features <代號>` 詳情；`help guide`／`help features` 專頁與目錄；`web` 頂部「系統」「攻略總覽」按鈕。
- **HINTS 首次提示**：`guide.js` 擴充 18 條可觸發提示（features、duel、sectContrib、forge、escort、hubo、meridian、shikigami、track、treasure、jobtree、enchant、refit、formation、resonance、ranking、gulong、poem），另列規劃中系統（exam／alchemy／kaiguang／demonize／pray／build／promote／avatar／play／arts／alignment／mine）；`tick`／`enter`／`onCommand` 首次觸發一次，`set hints off` 可關。
- 新增 `tests/v83.test.js`（9 tests）。

### 四、古龍群俠補完（v81）
- **古龍線共 29 位**：既有 7 位＋花滿樓／阿飛／孫小紅，新增 18 位：郭嵩陽 240、林仙兒 135、龍嘯雲 175、司空摘星 220、宮九 290、木道人 275、老實和尚 275、霍休 265、楚留香 295、胡鐵花 240、水母宮主（水母陰姬）310、石觀音 285、原隨雲 270、燕南天 335、邀月 315、憐星 295、小魚兒 235、花無缺 245、孟星魂 220；全部有專屬武功／2 招以上能力／兵器／掉落／ask／詩號／spawn。
- **等級校正**：天機老人 310、李尋歡 305、上官金虹 295、荊無命 265、西門吹雪 305、葉孤城 300、陸小鳳 285、花滿樓 255、阿飛 260、孫小紅 230。
- **新增 8 間特色房**（w-fengyun 30→52 房；全圖 **823 房／24 有房區**）：興雲莊內堂、東海畫舫、移花宮、蝙蝠島內殿、神水宮、大漠魔宮、太平王府、金鵬王朝別院；全部 details／spawn／互逆／可達；`atlas.js` 補 8 個地標。
- **新增 3 條古龍劇情**（stories 87→**90**）：《小李飛刀・興雲莊迷局》（李尋歡，6 步，終戰龍嘯雲）、《四條眉毛・金鵬王朝》（陸小鳳，6 步，終戰霍休）、《蝙蝠島・香帥夜航》（楚留香，5 步，終戰原隨雲）。
- **新武學／秘笈**：`gulong-arts.js` 注入嫁衣神功（`jiayi-shengong`）、明玉功（`mingyu-gong`）、移花接玉（`yihua-jieyu`）與對應秘笈；沿用《小李飛刀》《天外飛仙》《靈犀一指》並補對應手冊。可 study／enable／perform。
- **w-fengyun side 去重＋多樣化**：武器線「萬梅寒鐵」ask→collect→give、防具線「神水寶甲」ask→collect→duel 石觀音、秘笈線「太平王府秘譜」ask→enter→duel 宮九；不再重複荊無命／西門吹雪／上官金虹；主線仍為荊無命 265→西門吹雪 305→上官金虹 295→葉孤城 300。
- 全故事 duel 步驟 **62**；全故事擊殺／檢定目標 **0 重複**。
- 新增 `tests/v81.test.js`（8 tests）；v62／v65／v66／v75／v78 等相關斷言已同步。

### 五、目前總覽與驗證
- 全圖 **823 房／24 有房區、118 條 story、91 個 duel 步驟、MAIN 18 步、BOUNTIES 84 筆、642 tests**。
- `node --test tests/*.test.js` → **642 tests / 642 pass / 0 fail**（新增 v79–v83、v84–v88、v89–v91）。
- `world.validate() == []`；`git diff --check` 乾淨；bundle `dist/fss-mud.html` 重建。
- 尚未深化：部分規劃中系統（科舉、煉丹、入魔／開光、祈禱、建城、化身、雅藝、正邪值等）仍列 features 規劃中；其他未點名的重複 giver（如令狐沖、無名等）保留原有故事發放。

## 金庸十四部人物補遺：四部空白作品與缺漏主角／女主角／反派（v84–v88）

### 一、補遺人物（79 個查核名稱；新增／校正 82 位以上，含別名）
- **《飛狐外傳》／《雪山飛狐》**（9）：胡一刀 285、苗人鳳 280、胡斐 235、程靈素 140（藥王神篇・毒經）、袁紫衣 165、苗若蘭 80、田歸農 175、福康安 130、閻基 100；掛接 `w-xiake` 遼東雪原、商家堡、藥王谷、苗人鳳居所・雪谷、胡家舊居・刀廬。
- **《書劍恩仇錄》**（9＋余魚同）：陳家洛 220、霍青桐 180、喀絲麗 60（title／ids 含香香公主）、乾隆 110、文泰來 210、陸菲青 205、張召重 215（boss）、無塵道長 205、余魚同 125；掛接杭州西湖・紅花會分舵、六和塔、回疆沙漠、天山雙鷹居。
- **《白馬嘯西風》**（5）：李文秀 90、蘇普 70、阿曼 65、計爺爺 150、瓦爾拉齊 165；掛接高昌迷宮入口／深處／寶庫。
- **《鴛鴦刀》**（5）：蕭中慧 100、袁冠南 100、林玉龍 150、任飛燕 150、卓天雄 160；掛接鴛鴦客棧、鴛鴦橋、仁者無敵堂。
- **《倚天屠龍記》**（10）：趙敏 140、周芷若 205、小昭 105、殷離 145（蛛兒）、殷天正 235、黛綺絲 225、**成崑 260**（既有 `w-xiake/cheng-kun` 校正：name 成崑、ids 含成昆、boss+spar、混元霹靂掌／幻陰指）、宋遠橋 210、陳友諒 150、玄冥二老 255（支線終戰 Boss）；掛接光明頂・明教總壇、武當山・紫霄宮、峨嵋金頂・清修台。
- **《天龍八部》**（7）：王語嫣 80（武學活字典）、阿朱 70（易容）、游坦之 260（冰蠶毒掌）、木婉清 155、鍾靈 110、段正淳 200、**阿紫 110**（正式 NPC；原 sim 改名「紫兒」）；掛接曼陀山莊、燕子塢、聚賢莊。蕭峰／段譽／虛竹沿用既有，不重複建。
- **《碧血劍》**（8）：袁承志 245、溫青青 155、金蛇郎君夏雪宜 265（boss；100% 掉金蛇秘笈）、木桑道長 215、穆人清 275、歸辛樹 220、崇禎 70、阿九 130（長平公主；原 sim 改名「陳九」）；掛接華山・劍廬、華山・思過崖、金蛇洞、溫家堡。
- **《射鵰英雄傳》**（4）：楊康 150、穆念慈 115、柯鎮惡 165、完顏洪烈 110；掛接臨安・牛家村、嘉興・醉仙樓。
- **《神鵰俠侶》**（4）：郭襄 215（峨嵋開山祖師）、程英 165、陸無雙 150、洪凌波 145；掛接峨嵋金頂、絕情谷・斷腸崖。
- **《笑傲江湖》**（校正）：任我行 270；余滄海 195（`yu-canghai` 與二階掌門 `qingcheng-rank2` 同年級；二階掌門改名「青城長老」以免 ally 同名歧義）、田伯光 165、平一指 140、黃鍾公 225；補齊兵器與絕招（吸星大法、狂風快刀、七弦無形劍等）。
- **《俠客行》**（7＋丁璫）：白自在 225、謝煙客 235（玄鐵令）、丁不三 210、丁不四 210、阿繡 70、史小翠 205、石清 185、丁璫 80；掛接雪山派・凌霄城、摩天崖。
- **《連城訣》**（4）：丁典 235（神照經）、萬震山 160、戚長發 170、梅念笙 220；掛接荊州大牢、天寧寺。
- 全員有 name／title／ids／desc／skills／≥2 abilities／兵器／掉落／ask（新補人物 ≥3 主題）／chat；命名不與 168 模擬玩家互含（sim 宋遠→宋遠山、木婉→木婉兒、阿紫→紫兒、陳阿九→陳九）。

### 二、新房間與地標
- 新增 **33 間**（w-xiake 120→153；全圖 748→**823 房／24 有房區**）：飛狐 5、書劍 4、白馬 3、鴛鴦刀 3、倚天 3、天龍 3、射鵰 2、神鵰 2、碧血 4、俠客行 2、連城 2；全部 details ≥2、spawn、互逆、可達、方向一致。
- `atlas.js` 補 **33 個地標**（商家堡、高昌迷宮・入口、杭州西湖・紅花會分舵、光明頂・明教總壇、臨安・牛家村、華山・劍廬、摩天崖、荊州大牢、金蛇洞、峨嵋金頂等），`travel` 可直達。

### 三、新劇情與武學
- 新增 **12 條金庸支線**（stories 90→**102**）：`w-xiake-feihu`《雪山飛狐・遼東刀約》、`w-xiake-shujian`《書劍恩仇錄・西湖紅花會》、`w-xiake-baima`《白馬嘯西風・高昌迷宮》、`w-xiake-yuanyang`《鴛鴦刀・仁者無敵》、`w-xiake-yitian`《倚天屠龍記・光明頂之約》、`w-xiake-tianlong`《天龍八部・聚賢莊風雲》、`w-xiake-shediao`《射鵰英雄傳・牛家村風雪》、`w-xiake-shendiao`《神鵰俠侶・峨嵋初陽》、`w-jianghu-meizhuang-qin`《笑傲江湖・梅莊琴心》、`w-xiake-bixue`《碧血劍・金蛇秘笈》、`w-xiake-xiakexing`《俠客行・摩天崖玄鐵令》、`w-xiake-liancheng`《連城訣・神照經》；全部含 ask／enter／collect／give／duel，實走可完成；全故事 kill／duel／survive 目標 **0 重複**，duel 步驟 62→**74**。
- 新武學（`jinyong-arts.js`）：金蛇劍法、藥王神篇、冰蠶毒掌、神照經、夫妻刀法、胡家刀法、苗家劍法、百花錯拳（各有 2 絕招）；新秘笈《金蛇秘笈》《藥王神篇・毒經》《冰蠶毒掌秘笈》《神照經》《夫妻刀法》《胡家刀法》《苗家劍法》《百花錯拳》；可 study／enable／perform。
- 相關測試：`v84`（8）、`v85`（9）、`v86`（8）、`v87`（9）、`v88` 總驗收（5）。

### 四、目前總覽與驗證
- **823 房／24 有房區、118 條 story、91 個 duel 步驟、MAIN 18 步、BOUNTIES 84 筆、642 tests**。
- `node --test tests/*.test.js` → **642 tests / 642 pass / 0 fail**（新增 v84–v88、v89–v91）。
- `world.validate() == []`；全故事擊殺／檢定目標 0 重複；`atlas.js` 全部地標指向存在房間。

## 鹿鼎奇緣：韋小寶十大組織、履歷面板與兩次「假公濟私」圍毆鄭克塽（v89–v91）

### 一、十大組織人物補齊（v89）
- **御前侍衛**：張康年 68、趙齊賢 68、溫有道 35、溫有方 35（既有 多隆 85）。
- **朝廷武職**：康親王傑書 50、施琅 130、趙良棟 120、張勇 115、王進寶 118、孫思克 125（既有 索額圖 40）。
- **平西王府**：楊溢之 95、夏國相 88（既有 吳應熊 82）。
- **天地會青木堂**：徐天川 105、風際中 95、關安基 88、錢老本 80、樊綱 85、高彥超 82、玄貞道人 92。
- **神龍教白龍門**：陸高軒 90、胖頭陀 92、瘦頭陀 94（既有）、許雪亭 96、張淡月 95、無根道人 95。
- **雲南沐王府**：沐劍聲 92、柳大洪 98、吳立身 86、劉一舟 72。
- **少林／清涼寺**：澄觀 130、澄心 115、晦聰方丈 128、順治 60（行癡和尚；既有 行癡 110 保留）、悔明大師稱號。
- **王屋派**：司徒伯雷 90、司徒鶴 80。
- **鐵劍門**：九難 135（既有）、阿琪 78。
- **羅剎國**：蘇菲亞 40（既有）、齊洛諾夫 105。
- **周邊**：鄭經 75、鄭克塽 75（第一次）／鄭克塽（延平郡王二公子）85（第二次，id `zheng-keshuang-2`）、馮錫範 125（spar/boss/subdue）、歸辛樹 145、胡逸之 140（百勝刀王，三聖庵）。
- 全部新人物有 ask、技能、≥2 abilities、兵器、100% 掉落、chat；命名不與模擬玩家互含（sim 許雪亭→許雪娘）。

### 二、新房間與道具
- 新增 6 房（全圖 781→**823 房／24 有房區**）：揚州・麗春院外安全前哨（safe）、廈門・東海渡口（safe）、台灣・延平郡王府府門（safe）、延平郡王府偏廳、莫斯科・克里姆林宮、莫斯科・沙皇殿；`atlas.js` 補 9 個地標（含三聖庵、延平郡王府、麗春院）。
- 新物品：鄭克塽第一張銀票欠條、鄭克塽玉佩、東寧降表、連本帶利欠條、十組織履歷金牌、羅剎火槍、康親王官印、水師令牌、百勝刀、百勝刀譜、韋府團圓畫卷、七美全家福等。

### 三、兩次主線圍毆（v91）
- **`w-xiake-luding-1`《麗春院設局・假公濟私八路暴打鄭克塽》**：giver 韋小寶；`requires: ['w-xiake-qingmu','w-xiake-bailong']`；15 步：韋小寶領命→多隆／楊溢之／徐天川／陸高軒／沐劍聲／澄觀／司徒伯雷／九難八路調兵→進麗春院外哨與大廳→**subdue 鄭克塽 L75（20% 血量）**→阿珂／雙兒／韋小寶覆命；獎勵 **一等忠勇伯**、**悔明大師**、欠條、玉佩。
- **`w-xiake-luding-2`《東寧降表・海陸空總動員連本帶利二度暴打鄭克塽》**：giver 施琅；`requires: ['w-xiake-luding-1','w-xiake-yakesa']`；15 步：施琅→韋小寶→索額圖／康親王官印→九難→齊洛諾夫→楊溢之／徐天川／陸高軒→延平郡王府府門／偏廳→**duel 馮錫範 L125**→**subdue 鄭克塽（二公子）L85（20% 血量）**→康熙復旨→韋小寶七美團圓；獎勵 **一等鹿鼎公**、東寧降表、連本帶利欠條。
- **`subdue` 新 goal type**：`fight`／`duel` 切磋壓制；目標 50% 不停手、**20% 血量**（`goal.hpPct`）觸發停手並推進；`kill` 被禁止（`canAttack` 回「只可切磋制服」）；`die` 有保險不讓 subdue 目標死亡；`onKill` 不推進；`stepHint`／`goalRoom` 支援；共 2 個 subdue 步驟。
- **履歷面板**：`wei-titles`（別名 `履歷`／`韋小寶履歷`／`履歷面板`／`十組織`／`官職`）與 `ask 韋小寶 about 履歷` 顯示十大組織、韋小寶職務、目前解鎖 0–10 組織、代表 NPC、解鎖條件；依 `p.titles`＋`p.quests.linesDone` 動態判定。

### 四、周邊支線（v90）
- **`w-xiake-yakesa-coup`《莫斯科宮廷政變・協助蘇菲亞穩固攝政權》**：requires 雅克薩；ask 蘇菲亞→齊洛諾夫→莫斯科沙皇殿→duel 羅剎近衛統領 伊凡 120→收編親衛→覆命；獎勵 **羅剎攝政功臣**、莫斯科權杖、齊洛諾夫火銃；為第二次圍毆封鎖東寧海口伏筆。
- **`w-xiake-huyizhi`《百勝刀王・三聖庵》**：胡逸之 140（spar）、陳圓圓、百勝刀譜；獎勵 **百勝刀王**、百勝刀、百勝刀譜。
- **`w-xiake-qimei-reunion`《韋家七美・大團圓》**：requires `w-xiake-luding-2`；雙兒→建寧→阿珂→方怡→沐劍屏→曾柔→蘇荃→韋小寶；獎勵 **七美團圓**、韋府團圓畫卷、七美全家福。
- stories 102→**107**；duel 步驟 74→**77**；BOUNTIES 85→**84**（`w-xiake/feng-xifan` 移出懸賞，全故事目標 0 重複）。

### 五、驗證
- 新增 `tests/v89.test.js`（7）、`tests/v90.test.js`（8）、`tests/v91.test.js`（8）。
- `node --test tests/*.test.js` → **642 tests / 642 pass / 0 fail**。
- 全圖 **823 房／24 有房區、118 條 story、91 個 duel 步驟（另有 2 個 subdue）、MAIN 18 步、BOUNTIES 84 筆**；`world.validate() == []`；`git diff --check` 乾淨。

## 風雲補遺：天下會、無雙城、生死門、東瀛與天門（v92–v93）

### 一、角色補齊（16 位新人物＋5 位既有校正）
- **天下會／天池十二煞**：文醜醜 220→**85**（大總管；情報、密函、三分校場線索）、蝙蝠 165、雪狼 185、毒蛛 160（天池殺手營；T4）。
- **無雙城／正派傳說**：釋武尊 215（如來神掌；無雙城護法高僧）、泥菩薩 240→**95**（神算子；批言與凌雲窟主線）、第一邪皇 345（T7；魔刀創始人；生死門）、豬皇 280（創刀）、刀皇 295（斷情七絕；第二夢之父）、無二 210（萬劍歸宗守護者）、懷滅 235（鐵心島；懷空之兄）。
- **拜劍山莊**：傲天 260→**180**、傲夫人 240→**160**、劍魔 250（新增；拜劍山莊劍魔）。
- **東瀛／無神絕宮**：顏盈 100（聶風生母）、聶人王 265（北飲狂刀；雪飲刀原主）、斷帥 255（南麟劍首；火麟劍原主；斷浪之父）。
- **凌雲窟**：火麒麟 260→**290**（保留 aggressive；血菩提 100% 掉落）。
- **天門／七武屠龍**：武無敵 365（既有；補十強武道 ask／兵器／絕招）、神將 240、冰皇 235（天門外關護法）、皇影 285（驚寂刀法；七武屠龍核心刀客）。
- 全部新人物有 ask≥3、技能≥4、≥2 abilities、兵器、100% 掉落、chat；命名不與模擬玩家互含。

### 二、新房間與道具
- 新增 6 房（w-fengyun 52→**58**；全圖 787→**823 房／24 有房區**）：天池殺手營、生死門、無雙城・如來塔、天門外關、驚寂崖、北飲刀廬；全部 details≥2、spawn、互逆、可達；`atlas.js` 補 6 個地標。
- 新物品：天池雙刃／雪狼利爪／毒蛛雙刺、如來念珠／伏魔杖、邪皇魔刀／魔刀令、創刀、斷情刀、無二劍、鐵心掌套、劍魔凶劍、顏盈短匕、雪飲刀鞘、火麟劍、神將戰戟、冰皇冠／寒刃、驚寂刀等。

### 三、五條新支線與新武學（v93）
- **`w-fengyun-tianchi`《天下會・天池殺手》**（文醜醜；kill 蝙蝠 165／雪狼 185；獎勵 天池除害、天池令牌）。
- **`w-fengyun-shengsi`《生死門・邪皇魔刀》**（刀皇；豬皇／刀皇／第一邪皇；duel 第一邪皇 345；獎勵 魔刀傳人、魔刀秘笈、斷情七絕刀譜）。
- **`w-fengyun-nanlin`《凌雲窟・南麟北飲》**（聶人王；顏盈／斷帥；duel 斷帥 255；獎勵 南麟北飲、雪飲刀、火麟劍、創刀刀譜）。
- **`w-fengyun-tianmen-outer`《天門外關・神將冰皇》**（皇影；神將 240／冰皇 235／皇影 285；獎勵 天門破關、驚寂刀法秘笈、驚寂刀）。
- **`w-fengyun-rulai`《無雙城・如來神掌》**（釋武尊；無二／懷滅；duel 釋武尊 215／懷滅 235；獎勵 如來傳人、如來神掌秘笈、如來念珠）。
- 新武學 `fengyun-arts2.js`：**如來神掌**、**魔刀**、**創刀**、**斷情七絕**、**驚寂刀法**（各 2 絕招）；5 本秘笈可 study／enable／perform；v30 特殊功夫檢查通過。
- stories 107→**112**（w-fengyun 13→18）；duel 77→**84**；全故事 kill／duel／survive 目標 0 重複。

### 四、驗證
- 新增 `tests/v92.test.js`（9）、`tests/v93.test.js`（9）。
- `node --test tests/*.test.js` → **642 tests / 642 pass / 0 fail**。
- 全圖 **823 房／24 有房區、118 條 story、91 個 duel 步驟（另有 2 個 subdue）、MAIN 18 步、BOUNTIES 84 筆**；`world.validate() == []`；`git diff --check` 乾淨。

## 《凡人修仙傳・人界篇》整合定案（v94–v97）

### 一、等級階梯與 T9／四絕頂對標
- **L1–L458 既有武俠人物 100% 不動**；本傳封頂提升至 **L1110（化神圓滿）**。新階梯：**L459 結丹初期、L666 元嬰初期、L987 化神初期**；`core/fanren-realms.js` 提供 `FANREN_REALMS`／`FANREN_LADDER`／`fanrenRealmOf`／`fanrenStageOf`／`FANREN_LEVEL_CAP`（並自 `core/realms.js` 再匯出）。
- **四絕頂晉升**：逍遙子 **475**、黃裳 **468**、獨孤求敗 **464**、童貫 **460**（皆結丹初期級）。
- **T9 神話／星團／霹靂頂層**：天照帝 **920**、釋迦牟尼 **910**、棄天帝本體 **900**、拉克西絲 **890**（元嬰級）；`atropos`／`clotho` 445 不動。
- **L459–L1110 對照**：虛天殿群雄 740–790、紫靈 840、南宮婉 860、大衍殘魂 880、天南三修士 920、乾老魔 925、天星雙聖 930、六道極聖 940、寒驪上人 945、車老妖 975、冰鳳 1020、風老怪 1030、呼老怪 1035、向之禮 1050、韓立 1080；野外靈獸至 1110。最高 NPC 為 `w-fanren-human/wild-1110`（L1110）；`world.validate()` 確認全服無 >1110。
- **戰鬥公式**：`combat.js` `LEVEL_DIFF_CLAMP=45`、`levelFactor`／`realmSuppression`／`damageFactor`；同大境界相對等級差 clamp ±45，跨結丹／元嬰／化神乘大境界壓制係數（1.18／1.42／1.72，跨兩境平方），整體夾 0.25–2.2；L1–458 雙方維持舊係數 1；`receiveDamage` 夾為有限整數、`MAX_HIT_DAMAGE=1e9`，459–1110 不溢位。既有 legacy `REALMS` 九階突破表保留作舊存檔相容（不改 v42/v47/v63）。
- **防重名校驗**：`world.validate()` 強制 `sim.all()` 恰為 **222** 名、名稱彼此唯一、與全庫非 sim NPC **精確同名／互含皆 0**、所有 level 有限且 ≤1110。舊 168 名全部保留，新增 54 名（19 新派 2–3 人）。

### 二、w-fanren-human（凡人修仙・人界篇）
- 新異界 `w-fanren-human`：**30 房／3 板塊（10＋11＋9）**，`portal fanren` 進入 `qixuan-back`；zone `aura:'mortal_thin'`、`world.key:'fanren'`、`levels:'180–1110'`；`core/content/fanren-world.js`。`world.zones.get('w-fanren-human').aura === 'mortal_thin'`。
  - **天南起點 10 房**：qixuan-back 七玄門後山、shenshou-valley 神手谷、tainan-market 太南小會坊市（測靈根壇）、huangfeng-hall 黃楓谷執事堂、baicao-garden 百藥園、yuelu-hall 岳麓殿、yanyue-gate 掩月宗山門、blood-woods 血色禁地外圍林地、blood-palace 血色禁地中心石殿、luoyun-gate 落雲宗山門。
  - **亂星海 11 房**：kuixing-isle 魁星島坊市、miaoyin-post 妙音門駐地、tianxing-city 天星城、tianxing-teleport 外星海傳送廳、shengshan-foot 聖山腳、yuancishan-hall 元磁山秘殿、nixing-camp 逆星盟暗樁、outer-sea 外星海深淵、fengxi-cave 風希洞府、xutian-mist 虛天殿鬼霧通道、xutian-treasure 虛天殿內殿・寶光閣／虛天鼎台。
  - **天南大局與大晉 9 房**：zhenmo-hall 天南正魔盟議事廳、zhuimo-woods 墜魔谷靈燭果林、zhuimo-array 上古傳送陣、dajin-market 大晉皇城坊市、yinluo-altar 陰羅宗分壇、kunwu-forge 崑吾山鑄靈堂、kunwu-tower 封魔塔頂、hanli-hall 小極宮寒驪大殿、feisheng-rift 空間裂隙飛昇通道。
  - 全部 details≥2、spawn、互逆、可達；`atlas.js` 補 30 地標與 AREAS；`safe` 詢問點、Boss 以 spar／條件敵對避免卡路。
- **19 新可拜師門派**（`fr-*`；`SECT_FAMILIES` 65→84；全服 `FAMILIES` 78→**97**）：黃楓谷、掩月宗、靈獸山、落雲宗、化意門、古劍門、合歡宗、鬼靈門、魔焰門、御靈宗、太一門、天道盟（萬法門）、天星宮、逆星盟（六道魔門）、妙音門、陰羅宗、小極宮、大衍宗（千竹教）、大晉天魔宗；各派有六個稱號、`roots` 推薦靈根、鎮派特色。
- **19 位入門師父**（另有 19 位既有/新增代表）：李化元 520、令狐老祖 760、南宮婉 860、鍾吾長老 510、呂洛／程天坤 730、魏無涯 920、劍元長老 710、合歡老魔 920、王天古 740／王蟬 540、魔焰長老 730、東門圖 750、至陽上人 920、萬法長老 720、天星雙聖 930／凌玉靈 590、六道極聖 940／溫天仁 620、紫靈仙子 840、乾老魔 925、寒驪上人 945、大衍神君殘魂 880、呼老怪 1035。
- **19 新派內功＋20 門鎮派武學**（`fanren-arts.js`）：青元劍訣、素女輪迴功、御靈驅獸訣、百脈煉寶訣、化意神功、萬劍歸一、紅粉骷髏訣、血靈大法、魔焰真火、靈蟲培育術、太一純陽訣、五行萬法決、元磁神光、六極真魔功、音律神識、五子同心魔、寒髓玄冰訣、大衍決、梵聖真魔功＋辟邪神雷、大庚劍陣；各配秘笈、可 study／enable／perform；`fanren-stories.js` 及 fallback 物品補齊。
- **人界角色（節錄）**：墨居仁 360、曲魂 430、極陰祖師 740、令狐老祖 760、萬天明 770、蠻鬍子 775、玄骨上人 790、風希 820、銀翅夜叉 840、青蛟王 860、風老怪 1030、向之禮 1050、韓立 1080、冰鳳 1020、車老妖 975、天煞魔屍 750、五色孔雀 850；八～十級妖獸：毒蛟 680、龜妖 690、火蟾獸 675、雙頭銀狼 690、碧焰酒蛟 705、金背妖螂 715、紫紋蠍 710、風希 820、車老妖 975、冰鳳 1020。全部有 ask／技能／abilities／掉落／chat；命名與 222 sim 零重疊。

### 三、四大主線（`core/content/fanren-stories.js`）
- **`w-fanren-xutian`《爭奪虛天鼎・外星海奪翅》**：紫靈仙子；min 550；17 步：魁星島結盟→凌玉靈內殿情報→虛天殿鬼霧／寶光閣→duel 極陰祖師 740／玄骨上人 790／萬天明 770／蠻鬍子 775→collect 虛天鼎／乾藍冰焰→外星海 kill 毒蛟 680／龜妖 690→duel 風希 820→collect 風雷翅→覆命；獎勵 **虛天奪鼎**、真靈古羽、精血殘片。
- **`w-fanren-yuanci`《修煉元磁神光・星宮逆星大戰》**：凌玉靈；min 750；requires xutian；11 步：聖山→duel 六道極聖 940→collect 元磁神光玉簡／五行至寶／五色孔雀真血殘片→化解五行反噬→覆命；獎勵 **元磁星宮客卿**、五行至寶。
- **`w-fanren-hulaoguai`《天南三大修士・乾老魔五子同心魔・呼老怪與小極宮飛昇》**：至陽上人；min 850；requires yuanci；15 步：三修士→墜魔谷→kill 天煞魔屍 750→collect 天煞魔屍核心→封魔塔頂 kill 乾老魔 925→呼老怪→解救紫靈→寒驪大殿 duel 寒驪上人 945→向之禮→飛昇通道；獎勵 **飛昇候選**、真靈古羽、精血殘片。
- **`w-fanren-jixiao`《小極宮空間裂隙》**：韓立；min 987；requires hulaoguai；6 步：韓立→向之禮→風老怪→enter feisheng-rift→collect 飛昇玉簡→韓立；獎勵 **飛昇玉簡持有人**、飛昇玉簡、真靈古羽。
- 全故事 kill／duel／survive 目標 0 重複；duel 目標全部有 spar；BOUNTIES 84 筆無重疊。

### 四、修仙專屬系統（`core/daemons/fanren.js`＋`core/commands/fanren.js`）
- **靈根 `linggen`**：太南小會 `tainan-market` 測靈根（或 `linggen test <root>`）；偽靈根 0.65x、真靈根 1.1x、天靈根 2.0x、風 1.6x、雷 1.7x、冰 1.6x、暗 1.6x；已測不可覆蓋。
- **掌天瓶 `bottle`**：每 240 pulses 凝 1 滴綠液（上限 120）；`bottle drip 100|1000` 消耗 1 滴＋未催熟靈草 → 百年／千年靈草；`alchemy zhuji-dan|jiangchen-dan|butian-dan` 煉製並可服用；`alchemy` 列丹方。
- **化身傀儡 `deploy`／`slots`**：3 槽獨立血條（天煞魔屍 6000、五子同心魔 5200、大衍古傀 4200、銀罡傀儡 7000）；嚴格唯一（同 unit 不可佔兩槽；五子為單一實體）；`deploy recall <1|2|3|all>`。
- **靈獸 `pet`**：出戰 1（噬金蟲群／啼魂獸／豹麟獸）＋神識海 2（養魂木殘靈、青竹劍靈雛形、辛如音陣道靈印、曲魂神識印記、大衍神君神念碎片、玄骨殘魂、銀月）；active／sea 不混，第 3 位被拒；`passive(p)` 回傳被動加成。
- **法寶 `fabao`**：本命青竹蜂雲劍 72 口（溫養 0–5；3 解鎖大庚劍陣、5 解鎖辟邪神雷；對魔修／五子 +40%）；靈寶輪盤 6 格：虛天鼎、風雷翅、元磁神山、乾藍冰焰、山河珠、平天尺；依境界同時御使 1／2／3 件；`fabao auto on|off`。
- **飛昇玉簡 `ascend`**：純 JS SHA-256／HMAC（`format:'fss-fanren-ascend-jade'`）；需 `levelOf(p)≥987` 且完成 `w-fanren-jixiao`；payload 白名單：level／realm／linggen／bottle／natalSword／treasures／puppets／pets／spiritItems／keptTitle（優先一等鹿鼎公、星宮客卿）／legacyPassive「下界武道真意」；武俠招式／裝備／銀兩僅以 `filtered` 計數、不進 payload；`ascend verify`／`verifyJade` 可驗 HMAC，竄改即 FAIL。
- **人界限制**：`canJingzheTransform(p) === false`；《驚蟄十二變》完整變身不可在人界啟動；真靈古羽／精血殘片留背包，飛昇獨立靈界後解鎖。

### 五、驗證
- 新增 `tests/v94.test.js`（10）、`tests/v95.test.js`（10）、`tests/v96.test.js`（13）、`tests/v97.test.js`（11），共 44 tests。
- `node --test tests/*.test.js` → **642 tests / 642 pass / 0 fail**；`world.validate() == []`；`sim.all()==222`；最高 L1110。
- 全圖 **823 房／24 有房區、118 條 story、91 個 duel 步驟、BOUNTIES 84 筆**；`w-fanren-human` 30 房；`FAMILIES` 97 派；`SECT_FAMILIES` 84。
- 舊有 78 派／84 團／168 模擬玩家脈絡測試保留原基線（以既有 78 派／84 團過濾；新 19 派／54 名由 v94 驗收）；`v24`／`v65`／`v66`／`v77`／`v80` 已同步新等級；bundle `dist/fss-mud.html` 重建約 3.8 MB。

## 金庸修真錄丹武中轉、苦境高武先天與越級跳級（v98–v99）

### 一、三級靈氣標記（aura）與跨界權限
- `core/content/aura.js` 定義五種 aura：`mortal_wuxia`（純武俠；關閉修仙系統）、`xiuzhen_hybrid`（丹武中轉／高武先天；全面互通）、`pili_high_martial`（苦境高武先天；全面互通、保留儒道釋）、`mortal_thin`（凡人人界；完整修仙、驚蟄十二變完整變身不可用）、`spirit_rich`（獨立靈界續作；全開）。
- 指派：`w-xiake`／`w-jianghu`／`w-fengyun`／`w-eastern`／`w-dream`／`w-kok`／`w-lost` → **`mortal_wuxia`**；**`w-xiuzhen` → `xiuzhen_hybrid`**；**`w-pili` → `pili_high_martial`**；`w-fanren-human` → `mortal_thin`；星團等已安裝區域 → `xiuzhen_hybrid`。`world.zones.get(zone).aura` 與 room 所在 zone 一致。
- `fanren.auraOf(p)`／`canUseSystems(p)`／`systemGuard(p)`：純武俠諸界中 `linggen`／`bottle`／`alchemy`／`deploy`／`slots`／`pet`／`fabao` 被擋（訊息提示往 `w-xiuzhen`、`w-pili` 或 `w-fanren-human`）；`w-xiuzhen`／`w-pili`／`w-fanren-human` 可用；`fanren` 狀態仍可看、`ascend` 不擋。`canJingzheTransform(p)` 僅 `spirit_rich` 為 true。
- `w-pili` 保留三教先天門派與苦境文化，不強塞凡人 19 派；`su-huanzhen` 補「三教先天／先天互通／蓬萊書中仙」ask；`qitiandi-true` 加 `demon` flag；`BIXIE_TARGETS` 含 `w-pili/qitiandi-true`、`w-pili/qitiandi`、`w-fanren-human/wuzi-tongxinmo`、`w-fanren-human/tiansha-moshi` 及 flags `demon`／`yidu`／`moyu` 等。

### 二、w-xiuzhen 丹武中轉（`core/content/xiuzhen-bridge.js`）
- 保留既有 w-xiuzhen 全部 44 房與原劇情（本輪未縮成 29 房）；`w-xiuzhen-poxu`／`w-xiuzhen-fodao` 兩條新支線；w-xiuzhen 故事 6→**8**。
- **丹武折算**：`fanren.martialResistance(p)` = 既有內功總修為 × **15%**；`hybridDamageReduction(p)` = `min(0.35, resistance/1000)`；玩家在 `w-xiuzhen`（aura `xiuzhen_hybrid`）受到傷害時由 `combat.receiveDamage` 套用減免（`min 1`），降低武道轉修初期斷層。
- **蓬萊仙島・書中仙（醉仙亭）**：
  - `ask 書中仙 about 靈根`：尚未測靈根者走「醉仙亭詩詞試煉」，詩詞全對→**蓬萊仙氣啟靈**，直接覺醒五行或非五行異靈根（免跑太南小會），**純度 110%（+10%）**、獲 **1 次免費重選**（`p.fanren.reroll=1`；再問可重選一次）。
  - `ask 書中仙 about 洗脈`：已有靈根者觸發 **蓬萊洗脈**，純度 **+5%～+8%**（`5 + pulses%4`），寫入 `washPulse`／`leimingClue`，提示雷鳴大陸・洗靈池前置線索；無靈根先拒。
  - `ask 書中仙 about 詩詞` 回試煉說明；不搶「劍魂殘卷」等既有 ask。
- **新故事**：
  - **`w-xiuzhen-poxu`《武道破虛・丹武中轉》**：書中仙；min 350；6 步（書中仙→張三豐→酒劍仙→醉仙亭→collect 武道金丹→書中仙）；獎勵稱號 **武道破虛**、`w-xiuzhen/wudao-jindan`、`wudao-poxu-token`。
  - **`w-xiuzhen-fodao`《大雷音寺・佛道舍利》**：釋迦牟尼；min 860；5 步（釋迦牟尼→書中仙→大雷音寺→collect 佛道舍利→釋迦牟尼）；獎勵稱號 **佛道舍利**、`w-xiuzhen/fodao-sheli`。
  - 新物品：`wudao-jindan` 武道金丹、`fodao-sheli` 佛道舍利、`penglai-wash-clue` 蓬萊洗脈引導、`wudao-poxu-token`；`penglai` 加 safe；`western-heaven` spawn 佛道舍利。
- **飛昇白名單**：`fanren.exportJade` 的 `spiritItems` 加入武道金丹／佛道舍利，payload 新增 `legacyMarks`（`{id,name,title,passive}`）：武道金丹→「抗魔 +3%」、佛道舍利→「抗心魔 +3%」；HMAC 照舊、`verifyJade` 可驗；未持有時不列入，v96 舊 payload 仍相容。

### 三、苦境辟邪神雷 +40%
- `combat.bixieMultiplier(a,t)`：玩家已學／啟用 `bixie-shenlei`（或 `dageng-jianzhen`／本命法寶解鎖辟邪）時，對 `w-pili/qitiandi-true`（棄天帝本體 L900）、`w-pili/qitiandi`、flags `demon`／`yidu`／`moyu`、名稱含棄天帝／異度魔界等目標 → **1.4x**；普通目標 1；`attack` 最終傷害套用；`fanren.isBixieTarget`／`bixieBonus` 同步。

### 四、越級跳級與大境界瓶頸（`core/daemons/leveling.js`＋`core/leveling.js` 相容入口）
- **境界 cap 表**（`REALM_CAPS`／`getCurrentRealmCap`）：煉氣～築基 1–458→459；結丹 459–665→666；元嬰 666–986→987；化神 987–1110→1111；煉虛 1111–1368→1369；合體 1369–1687→1688；大乘 1688–4599→4600。
- **越級跳級 `onEnemyDefeated(player, enemy, damageShare=1, opts)`**：
  - 條件：`diff = enemy.level - player.level >= 10`、`damageShare >= 0.30`、同境界同 `protoId` 未認領。
  - `rawJump = min(9, max(1, floor(diff * 0.3 * damageShare)))`；`target = player.level + rawJump`。
  - **瓶頸鎖頂**：若 target ≥ 當前境界 cap → `player.level = cap`、`overflow = targetRaw - cap`、`player.breakthroughBonus = min(35, +overflow*2)`；不跨大境界；否則直接 `player.level = target`。
  - `player.leapfrogClaimed[realmKey]` 記錄 `protoId`（同具名同境界只跳 1 次；換境界可再）；回傳 `{leaped, rawJump, target, capped, overflow, realmKey, share, diff, ...}`；訊息含「越級斬殺…連升 N 級」／「修為直抵當前境界大圓滿…溢出底蘊轉為破境契機」。
  - `player.level` 預設 `null`（舊玩家不受影響）；`leveling.ensure`／`setLevel` 可啟用；`combat.die` 僅對 `isActive`（已明設 `p.level`）的玩家自動觸發，並以 `t.damageBy[player.id] / t.damageTotal` 計傷害占比（玩家 0 傷害→1；<0.30 不跳）。
- **小幅越級經驗**：`smallGapMultiplier`：diff 3→1.5、6→2.0、9→2.5、10→1；`combat.reward` 對 active 玩家套用；`onEnemyDefeated` 直接呼叫時亦計常規經驗。
- **百分比推進**：`advanceRealmPercent(p, percent)` 依當前境界 span（cap-min）推進 15%–30%，受 cap 鎖頂；`onStoryComplete`：`w-fanren-xutian` 20%、`w-fanren-yuanci` 25%、`w-fanren-hulaoguai` 30%；`onPill`：結金丹／`zhuji-dan` 15%、降塵丹／`jiangchen-dan` 20%、化神丹／補天丹 25%；已接 `alchemy use`／`eat` 與 story.advance。
- **破境靈氣灌體**：`onRealmBreakthrough` 於跨大境界成功後 +5 級（例如 666→671，受 cap 保護）；`cultivate.breakthrough` 成功率加 `breakthroughBonus`（≤35%），成功後清空；`p.breakthroughBonus`／`p.leapfrogClaimed`／`p.level` 已寫入 Player 持久化。
- 指令 `leveling`（aliases `境界進度`／`跳級`）顯示等級、境界、cap、next、breakthroughBonus、已認領跳級名單。

### 五、驗證
- 新增 `tests/v98.test.js`（10）、`tests/v99.test.js`（21）；`tests/v96` setup 改至 `w-fanren-human/tainan-market`（純武俠關閉修仙系統）。
- `node --test tests/*.test.js` → **642 tests / 642 pass / 0 fail**；`world.validate() == []`；`sim.all()==222`；最高 L1110。
- 全圖 **823 房／24 有房區、118 條 story、91 個 duel 步驟、BOUNTIES 84 筆**；`w-xiuzhen` 8 條 story；`w-pili` aura `pili_high_martial`。
- `w-xiuzhen` 房數維持既有 44 房（規格書所述 29 房為舊值；本輪未刪房）；bundle 重建約 3.8 MB。

## 整合新功能導引：guide／help 主題、首次情境提示與防呆文案（v100）

### 一、guide／help 主題（`core/daemons/guide.js`、`core/commands/world.js`、`core/content/help.js`）
- `guide xiuxian`（總覽）與 8 大主題：`guide linggen`、`guide bottle`、`guide fabao`、`guide deploy`、`guide pet`（別名 `spirit`）、`guide aura`、`guide realm`、`guide ascend`；`help <同名主題>` 同文；`help` 目錄加入 `help xiuxian` 提示；`guide` 無參仍輸出舊攻略；未知主題 fallback 舊攻略並提示 `guide xiuxian`。
- 內容涵蓋：靈根（太南小會／書中仙詩詞啟靈、純度 110%、免費重選、蓬萊洗脈 +5～8%、雷鳴大陸洗靈池）；掌天瓶（每 240 pulses 凝綠液、`bottle drip <靈草>`、`alchemy` 丹方）；法寶（本命青竹蜂雲劍 72 口、溫養 3／5 解鎖、6 格輪盤、結丹 1／元嬰 2／化神 3、辟邪神雷對棄天帝 +40%）；3 槽化身（天煞魔屍／五子同心魔／大衍古傀／銀罡傀儡、嚴格唯一、`avatar mode`）；靈獸（出戰 1＋神識海 2、`pet summon`、`spirit bind`）；三級 aura 表與權限；越級跳級公式、cap、`breakthroughBonus`、+5 緩衝、百分比推進、小越級倍率；`ascend check/export/verify`、L987＋小極宮空間裂隙、HMAC、白名單、legacyMarks。

### 二、新指令形式（向後相容）
- `realm`／`境界`：等級、凡人境界、大境界、cap、next、`breakthroughBonus`、已認領跳級摘要、破境提示；`realm aura`：目前 aura、`canUseSystems`、`canJingzheTransform`、權限與 `guide aura`。
- `ascend check`＝`ascend status`；未達資格 `ascend export` 改用【飛昇資格未滿】完整文案。
- `pet summon <靈獸>`＝`pet <靈獸>`；`spirit`（`神識海`／`殘靈`）：`spirit bind <1|2> <殘靈>`、`spirit unbind <1|2|all>`，與 `pet sea` 共用 `p.fanren.pets.sea`；第 3 位／出戰寵放入被拒。
- `avatar mode <攻伐|替劫>`（`deploy mode` 亦可；預設 攻伐）；`avatar` 顯示 3 槽＋模式。
- `fabao equip [1-6] <法寶>`：可指定槽位放入／替換、不重複同一法寶；`fabao equip <法寶>` 仍自動找空槽；未持有時提示取得地點與 `guide fabao`；`fabao auto on|off` 或 `fabao auto 虛天鼎,風雷翅`／`1,2,3` 設定 `autoOrder`；`fabao` 顯示 autoOrder。
- `bottle drip <靈草>` 自動選未催熟靈草→百年；`bottle drip 千年`→千年；保留 `drip 100/1000`。
- `jingzhe`／`驚蟄十二變`、`fanren jingzhe`：呼叫 `fanren.tryJingzhe(p)`。

### 三、首次情境提示（一次性；`guide`／`help` 可重看）
- 新增 HINTS：`xiuxian_linggen`（首次踏入 `tainan-market` 或 `w-xiuzhen/penglai`）、`xiuxian_bottle`（首次踏入人界）、`xiuxian_fabao`（首次成功 `fabao equip`／`temper`／解鎖法寶）、`xiuxian_deploy`（首次成功 deploy）、`xiuxian_pet`（首次 `spirit bind`／`pet`）、`xiuxian_realm`（首次達 L450 或首次跳級）、`xiuxian_ascend`（達 L987 或完成 `w-fanren-jixiao`）。
- `guide.checkHints(p)` 依房間／等級／story／狀態補發；`guide.hint` 仍受 `p.settings.hints` 與 `p.hintsSeen` 控制；`guide`/`help` 重看不重推。
- **aura 跨界橫幅（每次跨入不同 aura，非一次性）**：`move.js` 成功移動後呼叫 `guide.onEnterRoom`；`p.lastAura` 改變才顯示並更新；首次進異界亦顯示，同 aura 不同 zone 不重複：
  - `mortal_wuxia`：「【此界靈氣微弱】修仙法寶輪盤與化身傀儡暫時封印，回歸純武俠招式對決。」
  - `xiuzhen_hybrid`／`pili_high_martial`：「【丹武／高武靈氣界】武學、先天神通與修仙法寶、3 槽化身傀儡全面互通！」（pili 版標「苦境高武先天」）。
  - `mortal_thin`：「【凡人修仙人界】開放靈根、掌天瓶、法寶輪盤與化神飛昇；完整《驚蟄十二變》須飛昇靈界方能啟用。」
  - `spirit_rich`：靈界全開文案。

### 四、防呆錯誤導引（原因＋下一步）
- **純武俠界祭法寶／放傀儡**：`此界（{zoneName}）天地元氣稀薄，無法驅動法寶輪盤與高階傀儡；請前往「金庸修真錄」「苦境武林」或「凡人人界」施展（輸入 guide aura 查看各界權限）。`（`systemGuard`；覆蓋 fabao／deploy／linggen／bottle 等）。
- **3 槽重複部署**：`【槽位衝突】槽位 {slot} 已部署「{unitName}」。化身與傀儡 3 槽須各自獨立且不可重複相同單位，請改派其他型號（如天煞魔屍、五子同心魔或銀罡傀儡）。`
- **越級擊殺傷害占比 <30%**：`【未觸發越級頓悟】你對 {enemyName} 的傷害佔比為 {pct}%（須達 30% 以上方可觸發越級跳級），本次僅結算常規戰鬥經驗。`（`reason:'low_share'`，不跳級）。
- **大境界瓶頸鎖頂**：越級與 `advanceRealmPercent` 鎖頂訊息含 `【大境界瓶頸鎖頂】你已達當前境界大圓滿（L{cap}），溢出的越級頓悟已轉存為破境底蘊（+{bonus}%）。請輸入 realm 查看破境條件，備齊丹藥或完成試煉後輸入 breakthrough 突破！`
- **未達 L987 嘗試 ascend export**：`【飛昇資格未滿】空間風暴極為狂暴，須達化神初期（L987+）並完成《小極宮空間裂隙》方能偷渡靈界。輸入 ascend check 查看目前缺漏條件。`
- **人界嘗試驚蟄十二變**：`【靈氣不足】人界元氣稀薄，無法支撐完整《驚蟄十二變》真靈法相；你目前收集的真靈古羽／精血已安全保存，待飛昇獨立靈界續作後將自動解鎖變身。`（`fanren.tryJingzhe`／`jingzhe`；僅 `spirit_rich` 可啟動）。

### 五、驗證
- 新增 `tests/v100.test.js`（17）；`node --test tests/*.test.js` → **642 tests / 642 pass / 0 fail**；`world.validate() == []`。
- 全圖 **823 房／24 有房區、124 條 story、93 個 duel 步驟、BOUNTIES 84 筆**；`sim.all()==222`；最高 L1110。
- `node tools/bundle.mjs` → `dist/fss-mud.html`（約 3737 KB）；bundle 2/2 pass；README／`docs/content-schema.md` 已補本章節。

## 練功區與棲地（2026-12）

- 房間旗標 `training`：每 120 秒自己補怪（`world.resetTraining`），不等整區重生。
- `core/content/training-grounds.js`：`GROUNDS` 每筆是一個四房環狀練功區，欄位有 `zone`、`attach`（接在哪間既有死路）、`dir`（從死路往哪走）、`turn`（環的轉向）、`from`（起始等級）、`step`（每房跨幾級，預設 20）、`lore`、`loot`。每房依序是名稱、描述、細節、不主動的怪、主動的強敵；方向說明、問答與等級由安裝程式補上。
- 換方向後要跑 `tests/v52.test.js`，確認地圖排版沒有和既有房間重疊。
- 裝備需求等級由威力換算（`items.js` 的 `POWER_LEVEL`），需要例外時在原型寫 `req: { level }`。

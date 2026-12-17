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

玩家可同時拜不同區域的門派：存檔 `families[familyId] = { region, family, master, contrib }`（舊版 `families[區域]` 與只有 `family/master/contrib` 的存檔由 `ensureSects()` 自動遷移）。每個區域通常只能拜一位師父；**苦境武林、俠客古道、風雲城**因門派規模較大，各可多拜一位（每區最多兩位，`sectLimit(region)`；`EXTRA_SECT_WORLDS`）；不同區域可同時拜師，最多同時保有 **13 門師門（10 個區域＋3 個加拜名額）**。`sectList()` 列出全部、`sectsInRegion(region)` 列出該區全部、`sectInRegion(region)` 回傳該區最近拜入的一門；`betray 區域 yes` 叛出該區全部、`betray 門派 yes` 只叛出一門。`FAMILIES[id].world` 是該門派所屬的區域名（`星團`、`東方故事`、`異想世界`、`再戰江湖`、`俠客古道`、`風雲城`、`坦格拉美亞`、`失落的國度`、`金庸修真錄`、`苦境武林`），`home` 是入門師父所在地。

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

只套玩家（NPC 維持以等級為準的平衡）；`attrs` 仍存基礎值，`Living.attr(k)`／`effAttrs()` 即時換算有效屬性，`score` 會顯示加成。**所有屬性**包含五維以及氣血、精神、內力、食物、飲水：`Living.realmFactor` = 1 + `attrBonus`，`maxHp`／`maxJing`／`maxFood`／`maxWater` 以凡人基準（基礎五維、基礎內功有效等級、`bonusHp`／`bonusJing`、裝備氣血詞綴；不再加上 `REALMS[realm].hp/jing`）乘 `realmFactor`；`maxNeili` 以基礎丹田上限 `maxNeiliBase` 乘 `realmFactor`（`maxNeili` 是有效上限，`maxNeiliBase` 是打坐與存檔用的基礎值；存檔的 `maxNeili` 存基礎值，避免讀檔重複加成）。突破成功會補滿氣血、精神、內力、食物、飲水。基本功夫加成作用在 `skills.basicEff`（有效等級的基本功部分），特殊功夫不乘；`cap()` 用有效悟性與 `mult`。`tests/v42.test.js` 與 `tests/v47.test.js` 會檢查。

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
  armor: { slot: 'body', ac: 3 },                 // slot: head | body | hands | feet | accessory（飾品欄有兩格：裝備後的 equipped 會是 accessory 或 accessory2）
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
- **第二行星費摩爾（fillmore）**：新增 `core/content/zones/fillmore.js` 12 房（皇都星港、皇都廣場、諾耶・希爾提斯騎士館、帝國競技場、王宮白銀門、皇都大道、觀星台、技師工坊、紅岩市集、斷劍酒館、紅岩旅店、紅岩高地）與 12 位 NPC；`starport/dock ↔ fillmore/port` 航線（fly）、地標、`PLANET_OF_ZONE`／`PORT_OF_PLANET` 與 `AREAS` 已接入；全圖 **628 房／23 有房區**。
- **公開決鬥**：`fight` 新增 `duel`／`決鬥`／`公證決鬥` 別名（不觸發通緝）。
- **測試**：新增 `tests/quest-route.test.js`（9）、`tests/v63.test.js`（5）、`tests/v64.test.js`、`tests/v65.test.js`；全量 **335 tests / 335 pass**；`node tools/bundle.mjs` 後 bundle 測試 2/2 pass。

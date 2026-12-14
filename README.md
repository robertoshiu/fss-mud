# 星團群俠錄（FSS MUD）

以《五星物語》的究加太陽星團為故事主體，揉合金庸式門派武功、修真境界與《萬王之王》社交建國的繁體中文文字 MUD。
同一套零相依的遊戲核心，可以跑成 **多人伺服器**（網頁客戶端 + telnet），也可以打包成 **單機 HTML**。

另有 **圖形版**：同一套遊戲核心配上棋盤地圖、人物棋子與戰鬥畫面的單一 HTML 單機遊戲——[線上玩](https://robertoshiu.github.io/fss-mud-graphic/)／[原始碼](https://github.com/robertoshiu/fss-mud-graphic)。

> 個人同人練習作品。描述文字皆為原創，原作專有名詞只作背景；公開散布前請自行評估智慧財產權風險。

## 怎麼玩

**多人伺服器**（Node.js 18 以上，不需要 npm install）：

```powershell
node server/main.js
```

- 網頁客戶端：http://localhost:8080/
- telnet／MUD 客戶端（Mudlet、MUSHclient、zMUD）：`127.0.0.1` 埠 `4000`，UTF-8 編碼，支援 GMCP（Char.Vitals、Room.Info 含數字房號與出口，地圖客戶端可以自動畫圖）
- 讓區網玩家連線：把 `config.json` 的 `host` 改成 `0.0.0.0`
- 指定管理員：把角色代號加進 `config.json` 的 `admins`，該角色建立時就是天神等級（可用巫師指令）
- 環境變數可覆寫設定：`FSS_HOST`、`FSS_HTTP_PORT`（或 `PORT`）、`FSS_TELNET_PORT`、`FSS_DATA`
- 存檔在 `data/`。玩家檔是 `data/players/<代號>.json`，世界狀態是 `data/world.json`

**線上單機版（GitHub Pages）**：https://robertoshiu.github.io/fss-mud/

**線上圖形版**：https://robertoshiu.github.io/fss-mud-graphic/ （同一個網域，標題畫面可以直接「匯入文字版角色」）

手機、平板、電腦都能玩，進度存在各自瀏覽器的 localStorage。手機上可以「加入主畫面」，當成 App 開啟。推到 `main` 分支時，GitHub Actions 會自動跑測試、打包並重新部署（`.github/workflows/pages.yml`）。

**自己打包單機版**：

```powershell
node tools/bundle.mjs
```

會產生 `dist/fss-mud.html`（單一檔案，直接用瀏覽器開啟即可）與 `dist/site/`（部署到 Pages 用的網站目錄）。

**測試**：

```powershell
node --test tests/*.test.js
```

## 手機與平板

- 手機（寬度 640 以下）：單欄版面，上方有氣血、精神、內力迷你條，下方是可左右滑的快捷指令列；「☰ 面板」從下方拉起完整狀態、羅盤與常用指令。
- 平板：窄側欄加快捷指令列；觸控裝置的按鈕都加大到容易點的尺寸。
- 房間裡的出口可以直接點；點人物或物品會跳出動作選單（看、打聽、切磋、殺、拜師、學、撿起……），需要補字的動作會先填進輸入框。
- 右上角 A−／A＋ 調整字體大小，設定會記住；輸入框是 16px，iPhone 不會自動放大。
- 客戶端會回報螢幕寬度，窄螢幕的小地圖自動縮成半徑 1。telnet 客戶端則透過 NAWS 回報寬度。

### 全點擊面板

- 側欄（手機上是從下方拉起的面板）分成「背包」「武功」「任務」「商店」「地圖」分頁，內容隨遊戲即時更新。
- 背包：點物品就能持握、穿上、吃喝、細看、丟掉、賣掉、存倉庫、強化；稀有以上的裝備丟掉或賣掉前會先確認。
- 武功：同房間的師父能教什麼、學 10 次、練 10 次、激發與取消激發、施展絕招。
- 任務：主線、師門、懸賞、異界劇情的進度，一鍵導航到目標，附上「下一步」建議。
- 地圖：整個區域的圖，拖曳移動、縮放，點房間自動走過去；多樓層、跨區出口都畫得出來。
- 螢幕閱讀器模式（`set screenreader on`）：省略血條圖形與框線，地圖改成文字清單。

## 匯集了哪些經典 MUD 的特色

| 來源 | 本作的對應 |
| --- | --- |
| 北大俠客行（XKX 系） | 先天天賦（膂力／悟性／根骨／身法，總和 80）、exp 與潛能、技能上限 ∛(exp×10)、基本功與特殊功、enable、perform 絕招、learn／practice／study、打坐提升內力上限、拜師與叛師懲罰、師門任務、鬼門關 |
| ES2 東方故事 mudlib | blueprint／clone 物件模型、heart_beat 2 秒、zone reset、daemon 分層（COMBAT_D、CHANNEL_D、NATURE_D…）、巫師等級 (player)→(admin)、頻道與表情、UTF-8 |
| DikuMUD／CircleMUD | 區域重生的 max-existing 上限、原型與實例分離、裝備部位、商店與錢莊 |
| Achaea | GMCP 狀態列資料 |
| 萬王之王 | 玩家建國、國王／大臣／將軍／國民、國庫、據點占領、結婚、結拜 |
| 修真小說 | 凡人→練氣→築基→金丹→元嬰→化神、丹藥、天劫、走火入魔 |
| 五星物語 | 騎士、法提瑪披露會（由法提瑪選主）、MH 需騎士與法提瑪協作（無法提瑪只有五成性能）、光劍、破壞發射器與星團法、史坦德彗星事件 |

設計細節見 [docs/specs/2026-12-14-fss-mud-design.md](docs/specs/2026-12-14-fss-mud-design.md)，世界資料格式見 [docs/content-schema.md](docs/content-schema.md)。

## 世界

| 區域 | 建議等級 | 怎麼去 |
| --- | --- | --- |
| 星墜村 | 1–10 | 出生地 |
| 沉星林 | 12–34 | 星墜村後山坡往北 |
| 星隱山（太一宗、流雲門） | 8–25 | 王都西門往西 |
| 北境荒野 | 15–45 | 王都北門往北（MH 戰場、6 個國家據點） |
| 超帝國遺跡 | 25–45 | 荒野裂谷往北 |
| 哈斯哈・拉特蘭港 | 40–72 | 王都懸浮大道往上到星港，fly 搭航線 |
| 遺跡深層 | 50–85 | 遺跡星核之間往下 |
| 雷劫峰 | 70–115 | 星隱山觀星台往上 |
| 星辰試煉塔 | 16–190 | 王都西市集往北，三十層 |
| 格利斯王都 | — | 門派、法提瑪工房、機庫、商店、星港 |

### 萬界星門與異界

王都中央廣場往下是「萬界星門」，用 `portal 〈代號〉` 前往九個致敬經典中文 MUD 的異界。每個異界都有自己的劇情線、角色、小王與魔王：

| 異界 | 代號 | 建議等級 | 致敬 |
| --- | --- | --- | --- |
| 東方故事 | `eastern` | 15–45 | 東方故事 |
| 異想世界 | `dream` | 20–60 | 異想世界 |
| 再戰江湖 | `jianghu` | 30–65 | 再戰江湖 |
| 俠客古道 | `xiake` | 35–75（魔王歐陽鋒建議 85 以上） | 北大俠客行 |
| 風雲城 | `fengyun` | 45–85 | 風雲再起 |
| 坦格拉美亞 | `kok` | 50–95 | 萬王之王 |
| 失落的國度 | `lost` | 60–100 | 失落的國度 |
| 金庸修真錄 | `xiuzhen` | 70–130 | 金庸修真錄 |
| 苦境武林 | `pili` | 80–150 | 霹靂爭雄錄 |

- `stories` 列出劇情線與進度；`quest` 顯示目前步驟；`travel quest` 會帶你去下一個目標。
- 在異界入口用 `portal home` 回到星門（異界裡不能 `recall`）。
- 星門大廳有錢莊分號（存款與倉庫和王都相通）與懸賞榜（`ask teller about 懸賞`）。
- 異界的菁英與首領會掉彗星碎晶，強化裝備不必回星團。
- 異界拿到的裝備，境界需求依「在哪裡拿到」計算：商店貨、首領掉寶與劇情獎勵，在那個異界的等級都穿得上。
- 師門任務與懸賞榜也會派你去異界（實力 30 以上）。
- 原作人物的詩號由使用者自行填入 `core/content/poems.js`（也可以用 `node tools/import-poems.mjs` 從純文字匯入），出場時顯示。

遊戲裡輸入 `areas` 也能看到這張表，`next` 會依你的實力推薦還沒走過的異界。

### 主線「星墜之子」

- 第一章（星團）：醒來 → 流星之謎 → 往王都 → 拜師學藝 → 遺跡深處 → 披露會 → 荒野之戰。
- 第二章（萬界星門）：星門異動 → 初入異界 → 異界的回聲（完成三條異界劇情）→ 萬界行旅（累計六條）→ 彗星之源（星門深處的首領「彗星之影」，建議實力 100 以上，可以組隊）。
- 完成後得到稱號「萬界行者」與傳說飾品「彗心星環」。

## 戰鬥與操作

- **菁英與首領**：名字前標《菁英》《首領》。首領會蓄力放大招（畫面出現「⚠ 蓄力」，可以 `defend` 減半傷害或 `flee`）、範圍攻擊、控場、自我修復、召喚手下、低血狂暴。
- **難度顏色**：房間裡的怪物依難度上色，亮綠最輕鬆，紫色最危險。
- **戰鬥指令**：
  - `kill`／`k` 不加對象會自動挑怪。
  - `defend` 防禦兩回合。
  - 絕招有冷卻時間。
  - `exert recover` 療傷的內力耗費會隨內功提升，戰鬥中使用要花一回合。
- **個人設定（`set`）**：
  - `wimpy` 低血自動逃跑。
  - `autoloot` 自動撿屍。
  - `combat brief` 精簡戰鬥訊息。
  - `numbers` 顯示傷害數字。
  - `hpline` 每回合顯示敵我血量。
- **網頁版的戰鬥畫面**：上方出現敵人血條；下方換成戰鬥快捷列，有逃跑、防禦、療傷和可用的絕招（含冷卻秒數）。
- **導航**：
  - `travel <地標>` 自動走過去。
  - `travel quest` 直接前往任務地點。
  - `path` 只看路線。
  - `recall` 回到復活點，有冷卻時間。
  - 打錯指令時會提示最接近的指令。
- **組隊**：`team invite/join/leave`，隊員自動跟隨隊長，同房間的隊友分享擊殺經驗；`tsay` 是隊伍頻道。
- **試煉塔**：每層擊敗守關者才能上樓。首次通關給獎勵，每五層另有寶物，登頂得到稱號「登塔者」；`top tower` 看排行。

## 目錄

```
core/      同構遊戲核心（Node 與瀏覽器共用，零相依）
  world.js entity.js parser.js session.js text.js
  daemons/   combat skills life death move login rank channel emote nature cultivate quest fatima mecha nation social
  commands/  std usr skill world wiz
  content/   zones/*.js（世界資料）skills.js quests.js emotes.js help.js mecha.js
server/    Node 外殼：telnet、HTTP + 自寫 WebSocket、檔案存檔（scrypt 密碼）
web/       網頁客戶端；local.js 是單機外殼
tools/     bundle.mjs：自寫打包器，產生 dist/fss-mud.html
tests/     node:test 測試
```

## 裝備與社交

- **兵器分門**：劍、刀、鞭、杖（杖棍槍戟）、拳套、法杖各用自己的基本功；騎士團、太一宗、流雲門各有一門槍、刀、鞭的專精。
- **境界需求**：強力的兵器護具要練氣、築基、金丹……才駕馭得了。
- **品質與詞綴**：怪物掉的裝備可能是精良、稀有、傳說，帶傷害、暴擊、吸血、連擊、破甲、護甲、氣血、閃避、減傷等詞綴；首領最常掉好東西。
- **強化**：找鐵匠 `enhance`，最多 +10，+4 起要彗星碎晶，失敗不會壞。
- **負重與倉庫**：能帶的重量看膂力；錢莊可以 `store`／`retrieve` 寄存 40 件物品。
- **劇情物品回收**：異界劇情結束後，收集與交付用的劇情物品會自動收走。
- **好友名單**：`friend add`，好友上下線會通知。
- **新手引導**：重要時機跳出一次性提示（`set hints off` 關閉）；`next` 給下一步建議。

## 擴充內容

新增區域只要在 `core/content/zones/` 加一個資料檔，照 [docs/content-schema.md](docs/content-schema.md) 的格式寫房間、NPC 和物品，再加進 `core/content/index.js`。寫完用 `node tools/check-world.mjs` 檢查所有參照、單向出口與劇情線。
`tests/core.test.js` 的「世界載入」測試會檢查出口、spawn、技能與物品參照是否都解析得到。

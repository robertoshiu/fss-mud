# 網頁客戶端資料協定（面板與地圖）

伺服器透過 `conn.data(type, obj)` 送出結構化資料。WebSocket 版的訊息是 `{ t: type, d: obj }`，單機版也是同一個物件。
客戶端收到 `t === 'out'` 是文字輸出，其餘都是資料。

既有的資料：`vitals`、`room`、`echo`（見 web/client.js）。以下是第四版新增的面板資料。
伺服器會在內容改變時自動推送（例如背包變了就送 `inv`）。客戶端也可以送出隱藏指令 `ui <inv|skills|quest|shop|map>` 要求立刻重送，這個指令不會產生文字輸出。

## 指向特定物件：`@uid`

所有需要指定物品或 NPC 的指令，都可以用 `@<uid>` 代替關鍵字，例如 `wear @1234`、`learn @88 sword 10`。客戶端的按鈕一律用這種寫法，才不會指錯同名物品。

## inv：背包與裝備

```js
{
  gold: 120, bank: 300,
  weight: 23, maxWeight: 120,                 // 負重
  canSell: true,                               // 房間裡有當鋪
  canStore: false,                             // 房間是錢莊（可以 store／retrieve）
  items: [{
    key: '@1234',                              // 指令用的指向
    name: '+2 鋒利的鐵劍',                     // 已含強化等級與詞綴
    quality: 'fine',                           // common | fine | rare | legend（顏色：白、綠、藍、金）
    type: 'weapon',                            // weapon armor food drink book pill misc corpse
    slot: 'weapon',                            // weapon | offhand | head | body | hands | feet | accessory | accessory2 | null（飾品可同時裝備 accessory 與 accessory2）
    equipped: true,
    count: 1,                                  // 同種疊在一起時的數量（key 指向第一個）
    value: 80,
    weight: 4,
    quest: false,                              // 劇情物品（不能丟、不能賣）
    req: '築基',                               // 裝備需求（沒有就 null）；reqOk: 目前是否符合
    reqOk: true,
    stats: '傷害 9（刀法）・鋒利：傷害 +15%',  // 一行摘要
    actions: ['remove', 'look', 'drop', 'sell', 'store', 'give', 'enhance'],
  }],
  storage: [ { key: '#3', name: '皮甲', quality: 'common', stats: '護甲 4' } ] | null,   // 只有在錢莊時才有；key 給 retrieve 用
}
```

actions 與對應指令（客戶端照這張表組指令）：

| action | 指令 | 說明 |
| --- | --- | --- |
| wield | `wield @uid` | 持武器 |
| wear | `wear @uid` | 穿防具 |
| remove | `remove @uid` | 卸下 |
| eat | `eat @uid` | 吃／服丹藥 |
| drink | `drink @uid` | 喝 |
| study | `study @uid 10` | 讀書 |
| look | `look @uid` | 細看 |
| drop | `drop @uid` | 丟掉 |
| sell | `sell @uid` | 賣給當鋪 |
| store | `store @uid` | 存進錢莊倉庫 |
| give | （填入輸入框）`give @uid to ` | 交給別人 |
| enhance | `enhance @uid` | 在鐵匠舖強化（房間有鐵匠時才會出現） |

倉庫取出：`retrieve <key>`（例如 `retrieve #3`）。

## skills：武功

```js
{
  cap: 33,                                     // 目前技能上限
  pot: 120, jing: 90, maxJing: 110,
  skills: [{
    id: 'starlight-sword', name: '星光劍法', type: 'special',  // basic | special
    level: 25, pct: 40,                        // 到下一級的進度百分比
    cats: ['sword', 'parry'],                  // 特殊功可以激發成的類別
    enabledAs: ['sword'],                      // 目前激發在哪些類別
    canPractice: true,                         // 已激發、基本功夠高
  }],
  masters: [{                                  // 這個房間裡你可以學的師父（沒有就空陣列）
    key: '@88', name: '卡蜜拉',
    teaches: [{ id: 'sword', name: '基本劍法', max: 80, level: 25, canLearn: true }],
  }],
  performs: [{
    key: 'sword.holy-knight-sword.p1', // 施展代號；撞號時為「類別.武功.代號」，沒有撞號時是「類別.代號」
    legacyKey: 'sword.p1',             // 舊格式；沒有撞號時等於 key
    id: 'sword.holy-knight-sword.p1',  // 永遠唯一的代號（類別.武功.代號）
    skill: 'holy-knight-sword', cat: 'sword', name: '聖者之劍', cost: 60, wait: 0, ok: true,
  }],
}
```

`perform` 與網頁版武功面板／戰鬥快捷列請一律使用 `key`（撞號時為唯一的「類別.武功.代號」），不要用武功內的原始 `p1`／`p2`，否則不同武功會施展成彼此。冷卻也以這個唯一代號各自計算；舊的 `legacyKey`（如 `unarmed.p1`）仍可輸入，但在撞號時只會指向最後學的那一門。

指令：學 `learn @<師父uid> <技能id> 10`、練 `practice <技能id> 10`、激發 `enable <類別> <技能id>`、取消 `enable <類別> none`。

## quest：任務

```js
{
  entries: [{
    kind: 'main' | 'sect' | 'bounty' | 'story' | 'side', // story：已接的劇情線；side：還沒接的可接劇情／支線
    world: '星團' | '東方故事' | '再戰江湖' | …,          // 任務屬於哪個世界（星團本土統稱「星團」）
    title: '流星之謎', step: 2, total: 7,      // 沒有步數的任務（師門、懸賞、side）step/total 為 null
    desc: '到村東的墜落地點……',
    progress: '1/3' | null,
  }],
  done: [{ kind: 'done', world: '東方故事', title: '…', desc: '…' }], // 已完成的主線各步與劇情線
  worlds: ['星團', '東方故事', '再戰江湖', …], // 所有有劇情的世界（頁籤用；就算該世界目前沒有 entries 也要留著）
  here: '東方故事',                            // 玩家目前所在世界；客戶端「進行中」只列這裡的 side 與各世界已接的任務
  canTravel: true,                             // 有可導航的目標（送 travel quest）
  next: '你可以到練武場跟教頭學基本劍法。',     // 「下一步」建議（同 next 指令），可能為 null
}
```

網頁版任務分頁有「進行中」、每個世界、與「已完成」頁籤。世界頁籤依 `worlds` 全部列出（不會因為某個世界暫時沒有進行中／可接任務就整格消失），並同時列出該世界已完成的劇情；主線各步只收在「已完成」。切換世界時客戶端會把頁籤切回「進行中」，避免停留在他世界的頁籤而看不到已接的任務。

## shop：商店

房間裡有商人時送出；離開後送 `null`。

```js
{ keeper: '蘿絲', items: [{ ref: 'bread', name: '麵包', price: 5, stats: '食物 40' }] }
```

指令：`buy <ref>`、`buy <ref> 5`。

## map：區域地圖

換區域時送一次，之後只靠 `room.id` 更新目前位置。

```js
{
  zone: 'village', name: '星墜村',
  rooms: [{ id: 'village/square', name: '村中廣場', x: 0, y: 0, z: 0, exits: { north: 'village/lane', ... } }],
}
```

- 座標以格子為單位：x 往東、y 往南、z 往上（up 為 z+1）。同一格可能有兩間房，畫的時候錯開一點。
- 跨區出口的目標不在 rooms 裡，畫成往外的短箭頭。
- 點房間就送 `travel <房間id>`（自動走過去）。

## 其他

- `room` 資料多了 `id`（原本就有）。
- 玩家設定 `screenreader`（`set screenreader on`）開啟時，伺服器會送 `{ t: 'mode', d: { screenreader: true } }`。客戶端應該把裝飾性的元素加上 `aria-hidden`，並讓新的輸出逐段朗讀。

## 情境按鈕用的欄位（2026-12）

- `room.can`：這個房間能做的事，`rest`／`work`／`fill`／`portal` 的陣列。
- `vitals.ghost`：玩家是不是魂魄狀態。
- 手機主快捷列固定五顆：面板、任務、打怪（`hunt go`）、情境鈕、更多。情境鈕依序看：魂魄（復生）→ 有商人（商店）→ 受傷且可休息（休息）→ 看。

## here：所在（房間卡）

走路、有人進出、時辰天氣改變時推送；`ui here` 可要求重送。由 `core/daemons/here.js` 產生。

```js
{
  id: 'liuxi/square', name: '老柳樹下', zone: '柳溪鎮', desc: '……',
  outdoor: true, hour: 9, weather: '晴朗', when: '酉時，晴朗',   // hour 0–11，子時起算
  scene: { terrain: '城街', prop: '柳', style: 'east' }, // 房景：九種地貌、擺設、建築風格（east | west | star）
  tags: ['安全'],
  exits: [{ dir: 'north', name: '石板街', danger: null, level: 0 }], // danger：null | risky | deadly
  people: [{
    key: '@543', name: '柳里正', title: '柳溪鎮里正', glyph: '柳',   // glyph：代表字，資料可用 proto.glyph 指定
    kind: 'folk',                 // folk | foe | beast | boss | sim | player
    count: 1, level: 0, diff: 'HIG', // diff：勝算顏色，沒有就空字串
    mark: '?', state: '',         // ! 有事相求　? 任務要找他
    quest: { label: '問「劫鏢」', cmd: 'ask @543 about 劫鏢', title: '劫後餘生' } | null,
    can: ['talk', 'shop', 'bai', 'skills', 'learn', 'fight', 'consider', 'kill'],
  }],
  things: [{ key: '@545', name: '布告', quality: 'common', count: 1, kind: 'item', fixed: true }],
  can: ['rest', 'work', 'fill', 'portal'], restCost: 0,
}
```

客戶端送出隱藏指令 `ui card on` 之後，走路時文字紀錄只印「▸ 房名」與危險警告；`look` 仍印完整內容。報讀模式會送 `ui card off`。沒送過的客戶端（telnet、Mudlet）行為不變。

`inv` 的每樣東西多一個 `icon`：sword、blade、whip、staff、unarmed、armor、boots、pill、food、water、book、token、bag。

## map：等角地圖用的欄位

`map.rooms[]` 每間房另外帶 `terrain`、`prop`、`style`（與 `here.scene` 相同）和 `alt`（高度，0 是平地，最高 1.6，水邊略低於 0）。客戶端不認得時可以忽略，仍可用 `x`、`y`、`z`、`exits` 畫平面地圖。

## battle：戰況（網頁客戶端的對戰場）

戰鬥中每個脈衝（0.25 秒）整理一次，有變才送；下指令後也會馬上送一次。

```
{ me, foes: [單位], allies: [單位], more, fx: [出招] }
{ over: true, fx: [出招] }                       戰鬥結束，只送一次
```

- 單位：`key`（`@編號`，可直接當指令對象）、`name`、`glyph`、`kind`（`me` `player` `sim` `folk` `foe` `beast` `boss`）、`rank`、`hp`、`maxHp`、`guard`、`busy`、`down`、`charging`。`foes[0]` 是目前主要對手；一邊最多 8 個，其餘人數在 `more`。
- `charging`：`{ name, id, left, total }`。`left` 是送出當下距離出手的毫秒數，`total` 是整段蓄力的長度；同一次蓄力 `id` 不變。被定住時 `id` 與 `left` 會更新；昏迷中說不準何時出手，`left` 是 `null`。
- 出招：`{ kind, from, to, dmg?, crit?, guard?, special? }`，`kind` 是 `hit` `dodge` `parry` `heal` `down`。`dmg` 是實際扣掉的氣血；`special` 表示特殊招式（包括蓄力後的那一擊）。

## moment：值得停一下的時刻

`{ kind, glyph, name, tier? }`，只送網頁客戶端，報讀模式不送。`kind` 是 `realm`（突破成功，`tier` 是新的階數）或 `token`（主線步驟的 `moment` 欄位指定，武俠版的令牌合一）。文字紀錄照常送出，客戶端不認得可以忽略。

## worlds：選世界的羅盤

在驛站（星門）輸入 `portal` 不加代號時，除了文字清單，另外送 `{ warn, level, list: [{ key, name, levels, fit }] }`。`fit` 是 `ok` `hard` `easy` `danger`。選了太危險的世界時，伺服器只警告、不放行，並再送一次清單，`warn` 是那個世界的 `key`；一分鐘內再送一次 `portal 〈key〉` 才會出發。

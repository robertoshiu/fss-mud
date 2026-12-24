// 武俠版主線《鐵牌記》。格式同 core/content/quests.js 的 MAIN；goal.navRoom 指定 travel quest 要去哪裡。
export const MAIN_WUXIA = [
  {
    id: 'wake', title: '劫後餘生',
    desc: '你跟著遠安鏢局的鏢隊路過柳溪鎮，遇上劫鏢，醒來時躺在回春堂，手裡攥著半枚鐵牌。出門往北，到老柳樹下找柳里正問問「劫鏢」的事（ask 里正 about 劫鏢）。',
    goal: { type: 'ask', npc: 'liuxi/elder', topic: '劫鏢|鏢隊|鐵牌' },
    done: '柳里正收起蒲扇，壓低聲音：「一隊人就活了你一個。那夥人在山上來來回回找了三天，像是丟了什麼要緊東西……你手裡那塊鐵牌，先別讓人看見。拿著這把劍防身，去武館學兩手再說。」',
    reward: { exp: 200, pot: 100, gold: 50, items: ['common/wooden-sword'] },
  },
  {
    id: 'scout', title: '竹林血跡',
    desc: '先到石板街西邊的武館跟嚴館主學點基本功（learn trainer sword 10、learn trainer parry 10），把木劍拿起來（wield 木劍），再往鎮東後山的半山竹林，解決一直在附近打轉的「黑風探子」（kill 探子）。',
    goal: { type: 'kill', target: 'liuxi/scout', count: 1 },
    done: '探子倒地前死死盯著你的手：「鐵牌……寨主說，找不到就別回去……」他懷裡掉出一張畫著鐵牌的紙，畫的是另外半邊。',
    reward: { exp: 800, pot: 500, gold: 200, items: ['common/salve', 'common/salve'] },
  },
  {
    id: 'token', title: '館主的手指',
    desc: '把半枚鐵牌拿給武館的嚴館主看看（give 鐵牌 to 館主）。',
    goal: { type: 'give', npc: 'liuxi/trainer', item: 'liuxi/iron-token' },
    done: '嚴館主接過鐵牌，看了很久，少了兩根指頭的左手微微發抖：「我年輕時為了一塊假的，丟了兩根手指。沒想到真的在這裡。」他把鐵牌收進懷裡：「另一半在黑風寨。這東西不能落在他們手上。」',
    reward: { exp: 1600, pot: 800, gold: 300 },
  },
  {
    id: 'kiln', title: '廢窯木箱',
    desc: '黑風寨的人把劫來的箱子藏在後山東邊的廢棄磚窯。到那裡清掉三名「窯洞毛賊」（kill 毛賊）。實力大約要 10 級，不夠就先在後山練練（hunt go）。',
    goal: { type: 'kill', target: 'liuxi/thief', count: 3 },
    done: '箱子裡的布匹藥材原封不動，每一只的夾層卻都被撬開了。最後一只箱底壓著半張信紙：「……牌分兩半，合則現字。上頭等不了太久。」黑風寨上頭，還有人。',
    reward: { exp: 2400, pot: 1500, gold: 400 },
  },
  {
    id: 'chief', title: '夜上黑風寨',
    desc: '穿過黑風嶺北邊的寨門到聚義廳，擊敗「黑風寨主」，拿到另外半枚鐵牌，帶回來交給嚴館主（give 寨主鐵牌 to 館主）。寨主約 17 級，蓄力時記得 defend；建議練到 16 級、換上雜貨舖的好兵器再去。',
    goal: { type: 'give', npc: 'liuxi/trainer', item: 'liuxi/token-half' },
    done: '兩半鐵牌一合，斷口竟嚴絲合縫地咬在一起，背面浮出一行小字：「持此令者，見天下不平，當管一管。」嚴館主把令牌推回你面前：「這是壬申羅盤令。發令的人三十年前就不見了，想知道他是誰，你得自己走進江湖。」',
    reward: { exp: 3000, pot: 1000, gold: 1000, items: ['liuxi/whole-token'], title: '持令人' },
    moment: 'token', momentName: '壬申羅盤令', // 畫面上演兩半鐵牌合一（ui.js 的 moment）
  },
  {
    id: 'road', title: '走進江湖',
    desc: '到鎮北的驛站（travel 驛站），輸入 portal 看各地適不適合你，搭上車馬離開柳溪鎮（portal 〈代號〉）。第一次出門建議先去天朝（portal eastern）。',
    goal: { type: 'world' },
    done: '車輪碾過石子，柳溪鎮的老柳樹越來越小。懷裡的壬申羅盤令輕輕硌著你的胸口，像是在提醒你：路才剛開始。',
    reward: { exp: 2000, pot: 800, gold: 500 },
  },
  {
    id: 'join', title: '投師學藝',
    desc: '在江湖上找一個門派拜師（bai 〈師父〉）。輸入 sect 看所有門派與路線；look 師父、ask 師父 about 拜師 可以先打聽。',
    goal: { type: 'join' },
    done: '你叩首起身，從此有了師門。師父看見你腰間的壬申羅盤令，沉默了一會兒，只說：「戴著它的人，沒有一個過得安穩。」頓了頓，又說：「也沒有一個後悔。」',
    reward: { exp: 3000, pot: 1200, gold: 800 },
  },
  {
    id: 'first', title: '管一管',
    desc: '壬申羅盤令上寫著「見天下不平，當管一管」。完成任何一條江湖故事（stories 看可以接的故事；到了各地，名字旁有 ! 的人物就有事相求）。',
    goal: { type: 'lines', count: 1 },
    done: '事情了結的那晚，壬申羅盤令背面又多浮出一個字。原來它記的不是發令的人，而是持令人做過的事。',
    reward: { exp: 8000, pot: 3000, gold: 3000, items: ['common/comet-crystal'] },
  },
  {
    id: 'five', title: '行路人',
    desc: '再走遠一點：累計完成五條江湖故事。',
    goal: { type: 'lines', count: 5 },
    done: '令牌背面的字已經有了一小段。你開始認得那種筆意——每一個字的收筆都微微上挑，像一個人說完話，習慣性地笑了一下。',
    reward: { exp: 40000, pot: 12000, gold: 15000, items: ['common/comet-crystal', 'common/comet-crystal'] },
  },
  {
    id: 'legend', title: '令出誰手',
    desc: '累計完成十二條江湖故事，走過至少四個地方，讓壬申羅盤令寫完最後一個字。',
    goal: { type: 'lines', count: 12, worlds: 4, onlyWorlds: true },
    done: '最後一個字浮現時，你終於看懂了：這三十年來根本沒有什麼發令人。每一任持令人做完自己的事，就把令牌劈成兩半，託給不相干的人帶走，等下一個肯管閒事的人撿到。你把令牌握在手裡，想了一夜，沒有急著把它劈開。',
    reward: { exp: 160000, pot: 40000, gold: 60000, items: ['common/comet-core'], title: '一代大俠' },
  },
];

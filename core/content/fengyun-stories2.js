// 風雲補遺（v93）：天下會天池殺手、生死門邪皇魔刀、凌雲窟南麟北飲、天門外關神將冰皇、無雙城如來神掌五條支線，
// 以及如來神掌／魔刀／創刀／斷情七絕／驚寂刀法五門新武學與秘笈。由 fengyun-extra2.js 在 w-fengyun 載入時套用。
import { installFengyunArts2 } from './fengyun-arts2.js';

const ITEMS2 = {
  'tianchi-token': {
    name: '天池令牌', ids: ['tianchi token', 'tianchi badge', '天池令牌', '天池令'], unit: '面',
    type: 'misc', value: 9000, weight: 1,
    desc: '天池殺手營的黑色鐵牌，牌面刻著一朵雪蓮與「天池」二字；文醜醜說，憑此牌可向天下會領一份除害賞金。',
  },
  'modao-token': {
    name: '魔刀令', ids: ['modao token', 'demon blade token', '魔刀令', '魔刀令牌'], unit: '面',
    type: 'misc', value: 18000, weight: 1,
    desc: '刀皇與第一邪皇共同煉製的暗紅鐵令，牌身隱隱透出血光；持有此令，便算得到魔刀一脈的承認。',
  },
  'xueyin-saber': {
    name: '雪飲刀', ids: ['xueyin sabre', 'snow drink saber', '雪飲刀', '雪飲'], unit: '柄',
    type: 'weapon', weapon: { skill: 'blade', damage: 35 }, value: 16000, weight: 3,
    desc: '北飲狂刀聶人王的佩刀，刀身冰寒如雪、刀光冷冽如月；刀名「雪飲」，飲的是敵人血，也是持刀人的寂寞。',
  },
  'huolin-sword': {
    name: '火麟劍', ids: ['huolin sword', 'fire qilin sword', '火麟劍', '火麟'], unit: '柄',
    type: 'weapon', weapon: { skill: 'sword', damage: 34 }, value: 15500, weight: 3,
    desc: '南麟劍首斷帥的佩劍，劍身赤紅如麒麟鱗，出鞘時熱浪逼人；與雪飲刀並稱「南麟北飲」。',
  },
  'jingji-saber': {
    name: '驚寂刀', ids: ['jingji saber', 'silent cliff saber', '驚寂刀', '驚寂'], unit: '柄',
    type: 'weapon', weapon: { skill: 'blade', damage: 32 }, value: 14000, weight: 2,
    desc: '驚寂崖上流傳的長刀，刀身烏沉、出鞘無聲；刀名「驚寂」，取的是寂靜之中忽然而至的驚雷。',
  },
  'rulai-bead': {
    name: '如來佛珠', ids: ['rulai beads', 'buddha beads', '如來佛珠', '佛珠'], unit: '串',
    type: 'armor', armor: { slot: 'accessory', ac: 7 }, value: 12000, weight: 1,
    desc: '無雙城護法高僧所持的一串沉香佛珠，每顆珠子都刻著一尊小佛；據說持之誦經，心神安定、外邪難侵。',
  },
};

const STORIES = [
  {
    id: 'w-fengyun-tianchi',
    title: '天下會・天池殺手',
    giver: 'wen-chouchou',
    topic: '天池|密函|殺手|十二煞',
    min: 85,
    levels: '85–185',
    intro: '文醜醜把一張沾著雪水的密函拍在桌上，壓低聲音：「這是從三分校場流出來的密函，天下會暗地裡養了一批天池殺手，領頭的叫蝙蝠，還有個像雪地裡餓狼一樣的雪狼。他們專替雄霸做見不得光的買賣，也替十二煞打探消息。你陪我去天池走一趟，把這兩個禍害除掉，我替你向幫主請功。」',
    steps: [
      { title: '天池密函', desc: '在拜劍山莊問文醜醜天池密函的來歷（ask 文醜醜 about 密函）。', goal: { type: 'ask', npc: 'w-fengyun/wen-chouchou', topic: '密函|天池' },
        done: '文醜醜指著密函上的雪蓮印記：「蝙蝠就在天池殺手營，雪狼守著後山雪道。他們認牌不認人，但見了生面孔會先問話；你照我教的話答，先把來歷問清楚。」', reward: { exp: 12000, pot: 5000, gold: 4000 } },
      { title: '蝙蝠問路', desc: '到天池殺手營找蝙蝠打聽天池十二煞的行蹤（ask 蝙蝠 about 天池）。', goal: { type: 'ask', npc: 'w-fengyun/bianfu', topic: '天池|十二煞' },
        done: '蝙蝠咧開嘴，露出一口白牙：「十二煞輪流值班，最近輪到我和雪狼守這座天池；你若想活著下山，最好別多問。」', reward: { exp: 12000, pot: 5000, gold: 4000 } },
      { title: '雪狼盤問', desc: '到天池後山雪道問雪狼，套出他與蝙蝠的暗號（ask 雪狼 about 天池）。', goal: { type: 'ask', npc: 'w-fengyun/xuelang', topic: '天池|暗號' },
        done: '雪狼冷冷道：「今晚暗號是『雪落天池』。你記住了，也別忘了——知道太多的人，通常活不長。」', reward: { exp: 12000, pot: 5000, gold: 4000 } },
      { title: '除蝙蝠', desc: '與文醜醜合力擊殺天池殺手蝙蝠（L165）。', goal: { type: 'kill', target: 'w-fengyun/bianfu', count: 1 },
        done: '蝙蝠倒在雪地裡，那張總是帶笑的臉終於僵住。文醜醜喘著氣道：「還有雪狼，他比蝙蝠更難纏，小心他的雪地伏擊。」', reward: { exp: 26000, pot: 8000, gold: 7000 } },
      { title: '除雪狼', desc: '追殺天池殺手雪狼（L185），為天池除去最後一害。', goal: { type: 'kill', target: 'w-fengyun/xuelang', count: 1 },
        done: '雪狼悶哼一聲倒在雪中，手中還攥著一枚刻有十二煞印記的銅哨。天池的風雪一下子靜了。', reward: { exp: 32000, pot: 10000, gold: 9000 } },
      { title: '天池覆命', desc: '帶著天池令牌回拜劍山莊向文醜醜覆命（ask 文醜醜 about 覆命）。', goal: { type: 'ask', npc: 'w-fengyun/wen-chouchou', topic: '覆命|消息|回報' },
        done: '文醜醜接過令牌，眼中閃過一絲快意：「天池十二煞少了一個暗樁，三分校場的密函也該斷了。幫主那邊，我會替你美言幾句。」', reward: { exp: 14000, pot: 6000, gold: 5000, title: '天池除害', items: ['w-fengyun/tianchi-token'] } },
    ],
    finale: '天池的雪又落了一夜，掩住了殺手營的腳印。回程路上，文醜醜把天池令牌塞給你：「留著吧，往後走江湖，天下會的人見了這塊牌，多少要給你三分面子。」',
    thanks: '文醜醜拱手：「多謝你替天池除害；下回天下會有什麼風吹草動，我先給你遞消息。」',
    reward: { title: '天池除害', items: ['w-fengyun/tianchi-token'] },
  },
  {
    id: 'w-fengyun-shengsi',
    title: '生死門・邪皇魔刀',
    giver: 'daohuang',
    topic: '生死門|魔刀|邪皇|第一邪皇',
    min: 250,
    levels: '250–345',
    intro: '刀皇站在生死門前，手中長刀斜指石壁：「第一邪皇是我師兄，也是魔刀的創始人。他為練魔刀走入歧途，如今在生死門後閉關，見人就問『魔刀何在』。你若想得魔刀真傳，先過我這關，再去見他——不過別怪老夫沒提醒你：他的刀，已經不完全屬於他自己了。」',
    steps: [
      { title: '豬皇引路', desc: '向豬皇打聽第一邪皇與生死門的往事（ask 豬皇 about 魔刀）。', goal: { type: 'ask', npc: 'w-fengyun/zhuhuang', topic: '魔刀|邪皇' },
        done: '豬皇啃著手中的肉骨頭，含糊道：「師兄當年練魔刀練到走火入魔，刀皇勸不住，只能守在生死門外。你要進去，得先讓刀皇點頭。」', reward: { exp: 40000, pot: 15000, gold: 15000 } },
      { title: '刀皇問心', desc: '向刀皇表明求取魔刀的決心（ask 刀皇 about 邪皇）。', goal: { type: 'ask', npc: 'w-fengyun/daohuang', topic: '邪皇|魔刀' },
        done: '刀皇盯著你看了半晌：「第一邪皇的魔刀，以魔心馭刀；若你心有牽掛，刀意便會反噬。去吧，生死門就在後面。」', reward: { exp: 40000, pot: 15000, gold: 15000 } },
      { title: '邪皇試刀', desc: '進入生死門，向第一邪皇請教魔刀（ask 第一邪皇 about 魔刀）。', goal: { type: 'ask', npc: 'w-fengyun/xiehuang', topic: '魔刀|生死門' },
        done: '第一邪皇抬起頭，眼中血光一閃：「要學魔刀？先接我三刀。接得住，魔刀秘笈歸你；接不住，把命留下。」', reward: { exp: 40000, pot: 15000, gold: 15000 } },
      { title: '生死門前', desc: '踏進生死門，直面第一邪皇的魔刀（enter 生死門）。', goal: { type: 'enter', room: 'w-fengyun/shengsi-gate' },
        done: '生死門內寒氣逼人，石壁上盡是刀痕；第一邪皇的魔刀已出鞘，暗紅刀光映得滿室血影。', reward: { exp: 30000, pot: 12000, gold: 12000 } },
      { title: '邪皇魔刀', desc: '以切磋方式接下第一邪皇的魔刀（L345，fight／duel，壓制功力；取勝即可）。', goal: { type: 'duel', target: 'w-fengyun/xiehuang', count: 1 },
        done: '第一邪皇收刀而立，眼中血光漸退：「好，你接住了。魔刀不在招式，在於能否守住本心。這本秘笈，你拿去。」', reward: { exp: 90000, pot: 30000, gold: 30000, items: ['w-fengyun/modao-manual'] } },
      { title: '魔刀入手', desc: '翻開第一邪皇所贈的《魔刀》秘笈（collect 魔刀秘笈）。', goal: { type: 'collect', item: 'w-fengyun/modao-manual', count: 1 },
        done: '秘笈入手，紙頁上暗紅字跡彷彿仍在流動；刀皇在門外咳了一聲：「得了魔刀，別忘了魔刀一脈的規矩。」', reward: { exp: 20000, pot: 8000, gold: 8000 } },
      { title: '刀皇覆命', desc: '回到生死門外，向刀皇覆命（ask 刀皇 about 覆命）。', goal: { type: 'ask', npc: 'w-fengyun/daohuang', topic: '覆命|消息|回報' },
        done: '刀皇接過魔刀令，長長吐出一口氣：「師兄總算肯把魔刀交出來了。這門刀法霸道，你日後行走江湖，切記莫讓刀意反客為主。」', reward: { exp: 40000, pot: 15000, gold: 15000, title: '魔刀傳人', items: ['w-fengyun/modao-token', 'w-fengyun/duanqing-qijue-manual'] } },
    ],
    finale: '生死門緩緩合上，門內的血色刀光卻在你心頭久久不散。刀皇將《斷情七絕》刀譜交到你手中：「魔刀之後，更要知道何時收刀；這套斷情七絕，或許能幫你守住那一線清明。」',
    thanks: '刀皇負手而立：「魔刀傳人，往後這條路不好走；但願你再回生死門時，還認得自己。」',
    reward: { title: '魔刀傳人', items: ['w-fengyun/modao-token', 'w-fengyun/duanqing-qijue-manual'] },
  },
  {
    id: 'w-fengyun-nanlin',
    title: '凌雲窟・南麟北飲',
    giver: 'nierengwang',
    topic: '南麟北飲|雪飲刀|火麟劍|斷帥',
    min: 240,
    levels: '240–290',
    intro: '聶人王抱著那柄冰冷的雪飲刀，望著凌雲窟深處：「南麟劍首斷帥，北飲狂刀聶人王——當年我與他齊名，後來他入了凌雲窟，我也退隱北飲刀廬。如今火麒麟異動，火麟劍與雪飲刀原主的舊帳，也該做個了結。你若願意，替我走一趟。」',
    steps: [
      { title: '顏盈敘舊', desc: '向顏盈打聽南麟北飲的往事（ask 顏盈 about 南麟北飲）。', goal: { type: 'ask', npc: 'w-fengyun/yanying', topic: '南麟北飲|斷帥' },
        done: '顏盈輕嘆：「南麟北飲，當年是何等風光；斷帥的劍、聶人王的刀，一個如烈火，一個如寒冰。他們之間的事，不是外人能說清的。」', reward: { exp: 35000, pot: 13000, gold: 13000 } },
      { title: '斷帥問劍', desc: '向斷帥表明來意，請他重提南麟北飲之約（ask 斷帥 about 聶人王）。', goal: { type: 'ask', npc: 'w-fengyun/duanshuai', topic: '聶人王|斷帥' },
        done: '斷帥撫著火麟劍，眼中燃起一線火光：「聶人王還記得我？好，就讓後輩看看，究竟是南麟的火麟劍利，還是北飲的雪飲刀快。」', reward: { exp: 35000, pot: 13000, gold: 13000 } },
      { title: '北飲刀廬', desc: '與聶人王一同前往北飲刀廬（ask 聶人王 about 刀廬）。', goal: { type: 'ask', npc: 'w-fengyun/nierengwang', topic: '刀廬|雪飲刀' },
        done: '聶人王推開刀廬木門，屋內陳設簡樸，牆上只掛著一柄空刀鞘：「雪飲刀隨我半生，如今也該讓它再飲一次熱血了。」', reward: { exp: 35000, pot: 13000, gold: 13000 } },
      { title: '踏入刀廬', desc: '進入北飲刀廬（enter 北飲刀廬）。', goal: { type: 'enter', room: 'w-fengyun/nie-house' },
        done: '刀廬內光線昏暗，牆角一柄火麟劍與一柄雪飲刀並列而懸，南麟北飲的舊約彷彿就在眼前。', reward: { exp: 25000, pot: 10000, gold: 10000 } },
      { title: '南麟北飲', desc: '與斷帥切磋，了結南麟北飲的舊約（L255，fight／duel，壓制功力；取勝即可）。', goal: { type: 'duel', target: 'w-fengyun/duanshuai', count: 1 },
        done: '斷帥收劍大笑：「好！後輩之中總算有人接得下南麟北飲！火麟劍、雪飲刀，就交給你帶回刀廬，也算全了當年的情分。」', reward: { exp: 85000, pot: 28000, gold: 28000, items: ['w-fengyun/xueyin-saber', 'w-fengyun/huolin-sword'] } },
      { title: '雪飲火麟', desc: '帶回雪飲刀與火麟劍（collect 雪飲刀）。', goal: { type: 'collect', item: 'w-fengyun/xueyin-saber', count: 1 },
        done: '雪飲刀入手冰寒刺骨，火麟劍卻在另一手微微發燙；一冷一熱，正是南麟北飲的寫照。', reward: { exp: 20000, pot: 8000, gold: 8000 } },
      { title: '刀廬覆命', desc: '回北飲刀廬向聶人王覆命（ask 聶人王 about 覆命）。', goal: { type: 'ask', npc: 'w-fengyun/nierengwang', topic: '覆命|消息|回報' },
        done: '聶人王接過雪飲刀，手指在刀身上輕輕一抹：「老朋友，好久不見。這回你跟著新主人，可別再讓它蒙塵。」', reward: { exp: 40000, pot: 15000, gold: 15000, title: '南麟北飲', items: ['w-fengyun/chuangdao-manual'] } },
    ],
    finale: '北飲刀廬外的雪落了又停。聶人王將一冊《創刀》刀譜交給你：「斷帥的刀意是破而後立，我的刀意是守而後發；這冊創刀，是我們二人的一點心得。往後你握刀時，別忘了刀可以是冷的，人心卻不能冷。」',
    thanks: '聶人王拍了拍你的肩：「南麟北飲，今日總算後繼有人。日後凌雲窟若有異動，還望你再來。」',
    reward: { title: '南麟北飲', items: ['w-fengyun/chuangdao-manual'] },
  },
  {
    id: 'w-fengyun-tianmen-outer',
    title: '天門外關・神將冰皇',
    giver: 'huangying',
    topic: '天門外關|神將|冰皇|天門',
    min: 260,
    levels: '260–350',
    intro: '皇影按著腰間長刀，立在天門外關的石階前：「帝釋天麾下護法神將、冰皇，一個比一個難纏。他們替帝釋天守著外關，也替七武屠龍之局擋住外來的刀。你若真想破天門，先過我這一關，再過他們——只是別忘了，天門的刀，從來不只一把。」',
    steps: [
      { title: '皇影問刀', desc: '向皇影打聽天門外關的守備（ask 皇影 about 天門外關）。', goal: { type: 'ask', npc: 'w-fengyun/huangying', topic: '天門外關|神將' },
        done: '皇影道：「神將守前關，冰皇守後關；兩人都是帝釋天麾下護法，刀法一剛一寒，正好互補。你要破關，得先把他們各自的刀路問清楚。」', reward: { exp: 45000, pot: 16000, gold: 16000 } },
      { title: '神將問路', desc: '向神將打聽冰皇的刀法（ask 神將 about 冰皇）。', goal: { type: 'ask', npc: 'w-fengyun/shenjiang', topic: '冰皇|天門' },
        done: '神將聲如洪鐘：「冰皇的刀冷，我的刀重；你若能接住我的刀，再去見他也不遲。」', reward: { exp: 45000, pot: 16000, gold: 16000 } },
      { title: '冰皇問心', desc: '向冰皇打聽天門外關的虛實（ask 冰皇 about 天門）。', goal: { type: 'ask', npc: 'w-fengyun/binghuang', topic: '天門|外關' },
        done: '冰皇淡淡道：「帝釋天的天門，不是誰都能進；你若真要破關，先問過我們三人手中的刀。」', reward: { exp: 45000, pot: 16000, gold: 16000 } },
      { title: '踏入外關', desc: '踏進天門外關（enter 天門外關）。', goal: { type: 'enter', room: 'w-fengyun/tianmen-outer' },
        done: '天門外關寒霧繚繞，石階兩旁立著兩尊持刀石像；神將與冰皇一左一右守在山門前，皇影立於階上。', reward: { exp: 30000, pot: 12000, gold: 12000 } },
      { title: '神將試刀', desc: '與天門護法神將切磋（L240，fight／duel，壓制功力；取勝即可）。', goal: { type: 'duel', target: 'w-fengyun/shenjiang', count: 1 },
        done: '神將收刀大笑：「好！接得住我這一刀，你有資格再往前走。」', reward: { exp: 55000, pot: 20000, gold: 20000 } },
      { title: '冰皇試刀', desc: '與天門護法冰皇切磋（L235，fight／duel，壓制功力；取勝即可）。', goal: { type: 'duel', target: 'w-fengyun/binghuang', count: 1 },
        done: '冰皇收刀退開一步：「你的刀比我想的更穩；外關的門，現在為你開著。」', reward: { exp: 55000, pot: 20000, gold: 20000 } },
      { title: '皇影斷後', desc: '與天門護法皇影切磋（L285，fight／duel，壓制功力；取勝即可）。', goal: { type: 'duel', target: 'w-fengyun/huangying', count: 1 },
        done: '皇影長刀歸鞘，微微頷首：「三關已過。帝釋天麾下護法，也不過如此——至少今日是如此。」', reward: { exp: 65000, pot: 24000, gold: 24000, items: ['w-fengyun/jingji-daofa-manual'] } },
      { title: '天門覆命', desc: '向皇影（或無名）覆命，回報天門外關已破（ask 皇影 about 覆命）。', goal: { type: 'ask', npc: 'w-fengyun/huangying', topic: '覆命|消息|回報' },
        done: '皇影將一柄驚寂刀遞給你：「外關既破，驚寂刀與這套刀法，該由破關之人帶走。往後面對帝釋天與七武屠龍之局，你若還記得今日三刀，便不會輕易敗了。」', reward: { exp: 45000, pot: 16000, gold: 16000, title: '天門破關', items: ['w-fengyun/jingji-saber'] } },
    ],
    finale: '天門外關的石階上，寒霧漸漸散去。皇影、神將與冰皇並肩而立，目送你走下石階；皇影朗聲道：「天門破關，往後七武屠龍，少不了你一份。」',
    thanks: '皇影抱刀一禮：「驚寂刀法重在寂靜；希望下次再見，你已能讓帝釋天也聽見那一刀。」',
    reward: { title: '天門破關', items: ['w-fengyun/jingji-saber'] },
  },
  {
    id: 'w-fengyun-rulai',
    title: '無雙城・如來神掌',
    giver: 'shiwuzun',
    topic: '如來神掌|無雙城|鐵心島|萬劍歸宗',
    min: 190,
    levels: '190–235',
    intro: '釋武尊雙手合十，緩緩道：「無雙城後山有一座如來塔，塔中藏著本寺歷代護法相傳的如來神掌。近來無雙城與天下會摩擦漸起，劍聖前輩又閉關不出；老衲想請你護送我到塔前，與鐵心島來的懷滅施主印證武學。若能以慈悲心化去他的戾氣，如來神掌也該找一位新傳人了。」',
    steps: [
      { title: '釋武尊說法', desc: '向釋武尊請教如來神掌的淵源（ask 釋武尊 about 如來神掌）。', goal: { type: 'ask', npc: 'w-fengyun/shiwuzun', topic: '如來神掌|無雙城' },
        done: '釋武尊指著塔頂：「如來神掌共有九式，本寺所傳以佛光初現為始、萬佛朝宗為終。學掌之前，先學慈悲；若心存殺念，掌力再強也只是魔道。」', reward: { exp: 30000, pot: 11000, gold: 11000 } },
      { title: '無二引見', desc: '向無二詢問釋武尊的近況（ask 無二 about 釋武尊）。', goal: { type: 'ask', npc: 'w-fengyun/wuer', topic: '釋武尊|如來神掌' },
        done: '無二笑道：「釋武尊那個老和尚，平日裡最愛說佛法，動起手來掌力可不含糊。你要學如來神掌，先得讓他看到你的誠心。」', reward: { exp: 30000, pot: 11000, gold: 11000 } },
      { title: '懷滅問路', desc: '向懷滅打聽鐵心島與如來塔的舊事（ask 懷滅 about 鐵心島）。', goal: { type: 'ask', npc: 'w-fengyun/huaimie', topic: '鐵心島|如來塔' },
        done: '懷滅冷聲道：「鐵心島武學與無雙城本就不是一路；我來此只為印證刀掌，不為傷人。若你接得下我的刀，我自然心服。」', reward: { exp: 30000, pot: 11000, gold: 11000 } },
      { title: '如來塔前', desc: '前往無雙城如來塔（enter 如來塔）。', goal: { type: 'enter', room: 'w-fengyun/wushuang-tower' },
        done: '如來塔矗立在無雙城後山，塔身古樸、石階生苔；釋武尊緩步登塔，懷滅已在塔前等候。', reward: { exp: 22000, pot: 9000, gold: 9000 } },
      { title: '神掌印證', desc: '與釋武尊切磋如來神掌（L215，fight／duel，壓制功力；取勝即可）。', goal: { type: 'duel', target: 'w-fengyun/shiwuzun', count: 1 },
        done: '釋武尊雙掌合十，笑意溫和：「施主心中雖有爭勝之念，掌風卻不帶殺意；如來神掌，正該由這樣的人傳承。」', reward: { exp: 50000, pot: 18000, gold: 18000 } },
      { title: '懷滅印證', desc: '與鐵心島懷滅切磋（L235，fight／duel，壓制功力；取勝即可）。', goal: { type: 'duel', target: 'w-fengyun/huaimie', count: 1 },
        done: '懷滅收刀，眼中戾氣漸消：「我輸了。鐵心島的刀終究少了幾分從容；這枚佛珠與如來神掌秘笈，該由你帶走。」', reward: { exp: 60000, pot: 22000, gold: 22000, items: ['w-fengyun/rulai-shenzhang-manual'] } },
      { title: '如來覆命', desc: '向釋武尊（或無二）覆命，完成如來神掌傳承（ask 釋武尊 about 覆命）。', goal: { type: 'ask', npc: 'w-fengyun/shiwuzun', topic: '覆命|消息|回報' },
        done: '釋武尊合十微笑：「如來神掌傳人，今日總算有了著落。往後無雙城與天下會若有爭端，還望你多以慈悲為念。」', reward: { exp: 30000, pot: 11000, gold: 11000, title: '如來傳人', items: ['w-fengyun/rulai-bead'] } },
    ],
    finale: '無雙城後山的鐘聲響了三下，如來塔前的石階被夕陽染成金色。釋武尊立在塔門前，望著你手中的秘笈與佛珠：「佛光初現，照見本心；萬佛朝宗，普度眾生。施主，後會有期。」',
    thanks: '釋武尊雙手合十：「如來傳人，他日江湖再會，老衲再為你講一段佛法。」',
    reward: { title: '如來傳人', items: ['w-fengyun/rulai-bead'] },
  },
];

const SPAR_TARGETS = ['w-fengyun/xiehuang', 'w-fengyun/duanshuai', 'w-fengyun/shenjiang', 'w-fengyun/binghuang', 'w-fengyun/huangying', 'w-fengyun/shiwuzun', 'w-fengyun/huaimie'];

// 後備：若並行的 fengyun-roster2 尚未建立人物／房間（或部分缺漏），在 stories2 載入時補上最小可玩資料。
// roster2 先套用，因此其完整資料不會被覆蓋；本段只補缺。
const OPP = { north: 'south', south: 'north', east: 'west', west: 'east', northeast: 'southwest', southwest: 'northeast', northwest: 'southeast', southeast: 'northwest', up: 'down', down: 'up' };
const FB_ROOMS = [
  ['tianchi-camp', '天池・殺手營', 'baijian-courtyard', ['outdoor'], '天池山腰的殺手營，帳篷、火盆與雪地腳印散落各處；這裡平日不許外人靠近。', ['帳篷|火盆', '營帳間的雪地被踩得結實，火盆裡埋著半截沒燒完的密函封蠟。', '殺手|雪蓮', '營旗上繡著雪蓮與十二煞的暗紋。']],
  ['wushuang-tower', '無雙城・如來塔', 'wushuang-hall', ['indoor'], '無雙城後山的古塔，石階生苔、塔門厚重，塔中供著一尊拈花佛像。', ['佛像|佛珠', '佛像掌心托著一串沉香佛珠，香氣淡而不散。', '石階|塔門', '石階上留著長年掃地的痕跡，塔門一側刻著如來神掌的招式名。']],
  ['tianmen-outer', '天門・外關', 'tianmen', ['outdoor'], '天門山門之外的石階與關隘，寒霧繚繞，兩旁立著持刀石像。', ['石像|石階', '石像刀鋒向內，像是把整條山道都守死了。', '寒霧|關隘', '寒霧深處傳來金屬摩擦聲，似有神將與冰皇把守。']],
  ['jingji-cliff', '驚寂崖', 'three-halls', ['outdoor'], '天下會後山的斷崖，崖風呼嘯，石壁上刻滿刀痕，崖邊有一座半掩的石門。', ['刀痕|石壁', '石壁上的刀痕深淺不一，最新的一道還帶著暗紅血光。', '石門|生死門', '石門之後寒氣更重，正是生死門所在。']],
  ['shengsi-gate', '生死門', 'jingji-cliff', ['indoor', 'dark'], '驚寂崖後的石門，門後是一間空曠石室，石壁上盡是魔刀留下的血痕。', ['血痕|刀痕', '血痕縱橫交錯，像有人在此練了千百次同一刀。', '石門|石室', '石門沉重，門軸早已被血鏽住。']],
  ['nie-house', '北飲刀廬', 'lingyun-cave', ['indoor'], '凌雲窟旁的木屋，屋內陳設簡樸，牆上掛著空刀鞘，角落放著一柄火麟劍。', ['刀鞘|雪飲刀', '空刀鞘上刻著「北飲」二字，鞘口磨得發亮。', '火麟劍|劍架', '火麟劍斜靠在劍架上，劍身赤紅如麒麟鱗。']],
];
const FB_NPCS = [
  ['bianfu', '蝙蝠', '天池殺手・暗影', 165, 'tianchi-camp', 'common/steel-sword', [], ['天池|十二煞', '天池殺手營的殺手，身形瘦削、笑聲尖利，夜裡能循著血腥味找到目標。'], ['天池|十二煞', '暗號|蝙蝠'] ],
  ['xuelang', '雪狼', '天池殺手・雪道', 185, 'tianchi-camp', 'common/steel-saber', [], ['天池|暗號', '天池後山雪道的守衛，耐寒如狼、下手狠辣。'], ['天池|暗號', '雪狼|後山'] ],
  ['shiwuzun', '釋武尊', '無雙城護法高僧', 215, 'wushuang-tower', 'common/steel-staff', ['spar'], ['無雙城護法高僧，修習如來神掌，性情慈悲，常說「掌力越強，越要懂得收斂」。'], ['如來神掌|無雙城', '懷滅|鐵心島'] ],
  ['xiehuang', '第一邪皇', '生死門・魔刀之祖', 345, 'shengsi-gate', 'common/steel-saber', ['spar', 'boss'], ['魔刀創始人，閉關生死門多年，刀意與魔心糾纏，眼中常帶血光。'], ['魔刀|生死門', '刀皇|師弟'] ],
  ['zhuhuang', '豬皇', '生死門・刀皇師兄', 280, 'jingji-cliff', 'common/steel-saber', [], ['第一邪皇與刀皇的師兄，嗜吃好飲，看似肥胖遲鈍，刀法卻自成一格。'], ['魔刀|邪皇', '刀皇|師弟'] ],
  ['daohuang', '刀皇', '生死門・刀道宗師', 295, 'jingji-cliff', 'common/steel-saber', ['spar'], ['第一邪皇的師弟，自創創刀與斷情七絕，守在生死門外，等著師兄把魔刀交出。'], ['邪皇|魔刀', '創刀|斷情七絕'] ],
  ['wuer', '無二', '無雙城護法', 210, 'wushuang-tower', 'common/steel-sword', ['spar'], ['無雙城護法之一，性情爽朗，與釋武尊相交多年。'], ['釋武尊|如來神掌', '如來塔|無雙城'] ],
  ['huaimie', '懷滅', '鐵心島刀客', 235, 'wushuang-tower', 'common/steel-saber', ['spar'], ['來自鐵心島的刀客，刀法凌厲，此行專為與無雙城印證武學。'], ['鐵心島|如來塔', '釋武尊|刀法'] ],
  ['jianmo', '劍魔', '天門外關・劍道魔客', 250, 'tianmen-outer', 'common/steel-sword', ['spar'], ['天門外關的劍道高手，劍走偏鋒，人稱劍魔。'], ['天門|外關', '帝釋天|護法'] ],
  ['yanying', '顏盈', '凌雲窟・故人', 100, 'nie-house', 'common/steel-sword', [], ['聶人王當年的故人，溫柔沉靜，對南麟北飲的往事知之甚深。'], ['南麟北飲|斷帥', '聶人王|雪飲刀'] ],
  ['nierengwang', '聶人王', '北飲狂刀', 265, 'nie-house', 'common/steel-saber', ['spar'], ['北飲狂刀，雪飲刀原主；半生縱橫江湖，如今在凌雲窟旁刀廬隱居。'], ['南麟北飲|雪飲刀', '斷帥|火麟劍'] ],
  ['duanshuai', '斷帥', '南麟劍首', 255, 'nie-house', 'common/steel-sword', ['spar'], ['南麟劍首，火麟劍原主；剑勢如烈火，與聶人王的雪飲刀齊名。'], ['南麟北飲|火麟劍', '聶人王|斷帥'] ],
  ['shenjiang', '神將', '天門護法・外關神將', 240, 'tianmen-outer', 'common/steel-saber', ['spar'], ['帝釋天麾下護法，守天門外關前階，刀勢沉重如岳。'], ['冰皇|天門', '天門外關|帝釋天'] ],
  ['binghuang', '冰皇', '天門護法・寒冰刀皇', 235, 'tianmen-outer', 'common/steel-saber', ['spar'], ['帝釋天麾下護法，刀意冷冽如冰，與神將一剛一寒共守外關。'], ['神將|天門', '天門外關|帝釋天'] ],
  ['huangying', '皇影', '天門護法・驚寂刀客', 285, 'tianmen-outer', 'common/steel-saber', ['spar', 'boss'], ['帝釋天麾下護法，修習驚寂刀法，刀出無聲；對天門與七武屠龍之局另有心思。'], ['天門外關|神將', '驚寂刀法|七武屠龍'] ],
];

function fbAddAsk(npc, topics) {
  npc.ask ||= {};
  for (const [topic, ans] of topics) if (!(topic in npc.ask)) npc.ask[topic] = ans;
}

function ensureFengyunFallback(zone) {
  zone.rooms ||= {};
  zone.npcs ||= {};
  const createdRooms = new Set();
  const link = (key, anchor, dir) => {
    const r = zone.rooms[key];
    const a = zone.rooms[anchor];
    if (!r || !a) return;
    a.exits ||= {};
    r.exits ||= {};
    if (Object.values(a.exits).includes(key) || Object.values(r.exits).includes(anchor)) return;
    const free = dir || ['north', 'south', 'east', 'west', 'northeast', 'northwest', 'southeast', 'southwest', 'up', 'down'].find((d) => !a.exits[d] && !r.exits[OPP[d]]);
    if (!free) return;
    a.exits[free] = key;
    r.exits[OPP[free]] = anchor;
  };
  // 只在房間不存在時才建立 fallback 並連線；roster2 已建的房間／出口完全不动。
  for (const [key, name, anchor, flags, desc, dets] of FB_ROOMS) {
    if (zone.rooms[key]) continue;
    const room = { name, desc, exits: {}, flags, spawns: [], details: {} };
    for (let i = 0; i < dets.length; i += 2) room.details[dets[i]] = dets[i + 1];
    zone.rooms[key] = room;
    createdRooms.add(key);
    link(key, anchor);
  }
  const addSpawn = (roomKey, k) => {
    const room = zone.rooms[roomKey];
    if (!room) return;
    room.spawns ||= [];
    if (!room.spawns.some((s) => s && String(s.npc).replace(/^w-fengyun\//, '') === k)) room.spawns.push({ npc: k, max: 1 });
  };
  // 只在 NPC 不存在時才建立 fallback 人物與 spawn；roster2 已建的人物不改等級、不加 spawn。
  for (const [key, [name, title, lv, room, weapon, flags, desc, ask]] of FB_NPCS) {
    if (zone.npcs[key]) continue;
    const skills = { sword: lv, blade: lv, unarmed: Math.round(lv * 0.85), dodge: Math.round(lv * 0.9), parry: Math.round(lv * 0.9), force: Math.round(lv * 0.9) };
    zone.npcs[key] = {
      name, title, ids: [key, name], gender: name === '顏盈' ? 'female' : 'male', level: lv,
      desc: desc[2] || desc[0],
      skills,
      enable: { sword: 'sword', blade: 'blade', unarmed: 'unarmed', dodge: 'dodge', parry: 'parry', force: 'force' },
      weapon,
      abilities: [
        { name: `${name}・一擊`, kind: 'damage', mult: 2.6, chance: 0.15, msg: `$N$w一閃，${name}的攻勢直取$n的$l！` },
        { name: `${name}・連環`, kind: 'aoe', mult: 1.7, chance: 0.09, msg: `$N身形一展，${name}的招式連環而出，罩向四周！` },
      ],
      drops: [{ item: 'common/salve', chance: 0.4 }, { item: 'common/neili-pill', chance: 0.2 }],
      flags: [...new Set(flags || [])],
      chat: { chance: 0.03, lines: [desc[2] || `${name}看了你一眼。`] },
      ask: {},
    };
    fbAddAsk(zone.npcs[key], [[ask[0], desc[2] || `${name}是風雲城中的一名人物。`], [ask[1], desc[1] || desc[2] || `${name}知道一些江湖舊事。`], ['來歷|身份|此地', desc[0] || `${name}在風雲城一帶頗有名號。`]]);
    if (ask[0].includes('|')) { /* 主題已含多個關鍵字 */ }
    for (const [key2, name2, title2, lv2, room2, weapon2, flags2, desc2, ask2] of FB_NPCS) {
      if (key2 === key) continue;
      if (desc2[0] && (ask[0].split('|').some((w) => w && desc2[0].includes(w)) || (desc[0] && desc[0].includes(name2)))) {
        // 追加對其他角色的指路
        const t = `${name2}|${title2}`;
        if (!(t in zone.npcs[key].ask)) zone.npcs[key].ask[t] = desc2[2] || `${name2}在「${zone.rooms[room2]?.name || room2}」。`;
      }
    }
    zone.npcs[key].ask = { ...zone.npcs[key].ask };
    addSpawn(room, key);
  }
  // 單獨載入（roster2 不在）時，文醜醜仍是舊資料；此時才校正為 L85 並補天池 ask。
  // roster2 有載入時（tianchi-camp 已由其建立）完全不動其人物與 spawn。
  if (createdRooms.has('tianchi-camp')) {
    const wcc = zone.npcs['wen-chouchou'];
    if (wcc) {
      wcc.level = 85;
      wcc.name = '文醜醜';
      wcc.flags = (wcc.flags || []).filter((f) => f !== 'aggressive');
      fbAddAsk(wcc, [['密函|天池', '這是從三分校場流出來的密函，天池殺手營最近動作頻頻；蝙蝠、雪狼兩人最是棘手。'], ['天池|十二煞', '天池十二煞替天下會做暗事；蝙蝠消息最靈，雪狼守著後山雪道。'], ['覆命|消息|回報', '天池的事辦妥了，就來找我，我替你向幫主請功。']]);
    }
    addSpawn('baijian-hall', 'wen-chouchou');
  }
}

export function applyFengyunStories2(zone) {
  if (!zone || typeof zone !== 'object') return zone;
  if (zone.id !== 'w-fengyun') return zone;
  installFengyunArts2(zone);
  ensureFengyunFallback(zone);
  zone.items ||= {};
  for (const [k, it] of Object.entries(ITEMS2)) if (!zone.items[k]) zone.items[k] = it;
  zone.npcs ||= {};
  // 劇情切磋目標：可切磋、不主動偷襲；天池殺手在問話完成後才動手（避免卡 ask）。
  for (const id of SPAR_TARGETS) {
    const key = id.replace(/^w-fengyun\//, '');
    const npc = zone.npcs[key];
    if (!npc) continue;
    npc.flags = Array.from(new Set([...(npc.flags || []), 'spar']));
    npc.flags = npc.flags.filter((f) => f !== 'aggressive');
  }
  for (const key of ['bianfu', 'xuelang']) {
    const npc = zone.npcs[key];
    if (!npc) continue;
    npc.flags = (npc.flags || []).filter((f) => f !== 'aggressive');
  }
  zone.stories ||= [];
  for (const st of STORIES) if (!zone.stories.some((s) => s.id === st.id)) zone.stories.push(st);
  return zone;
}

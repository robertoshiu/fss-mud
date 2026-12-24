// 版本定義：同一套引擎與內容，組成不同的遊戲。
// - full：星團群俠錄（原版），全部內容。
// - wuxia：武俠版，只留六個武俠世界，加上自己的新手鎮、主線與用語。
//
// 每個欄位的意思見 full；其他版本沒寫的欄位沿用 full。內容怎麼裁切見 core/content/build.js，
// daemon 一律透過 world.ed 讀取（world.ed.main、world.ed.families……），不直接 import 全域清單。

import { FAMILIES, ORIGINS, EXTRA_SECT_WORLDS, SECT_TOTAL_SLOTS } from './realms.js';
import { MAIN, SECT_TARGETS, BOUNTIES, SECT_ERRANDS, SECT_CONTACTS } from './content/quests.js';
import { MAIN_WUXIA } from './content/wuxia/main.js';
import { LIUXI_JOBS } from './content/wuxia/liuxi.js';
import { LANDMARKS, AREAS } from './content/atlas.js';
import { SIM_SECTS } from './content/sims.js';
import { WUXIA_TERMS, WUXIA_STAGES, WUXIA_HINTS, WUXIA_FEATURES, WUXIA_COMMAND_HELP, WUXIA_PATCHES } from './content/wuxia/terms.js';

const full = {
  id: 'full',
  title: '星團群俠錄',
  subtitle: '究加太陽星團・星團曆 2988',
  tagline: '五星物語 × 金庸武俠 × 修真 × 萬王之王',
  opening: `史坦德彗星再度劃過夜空，古代超帝國的遺跡在星光下甦醒。
  騎士與法提瑪、劍俠與修士，都在這片星團上尋找自己的道。`,
  zones: null, // null＝全部
  startRoom: 'village/clinic',
  recallRoom: 'village/temple',
  startZone: 'village',
  startZoneHint: '先在星墜村附近練練：村東的野豬、墜落地點的晶化野獸，再到練武場 learn trainer 學基本功',
  gateRoom: 'gate/hall', // 通往各世界的樞紐
  gateHint: '', // 空＝用原版的星門說明
  gateTravel: 'travel 星門',
  sectTitle: '星團與九大異界師門總覽',
  startZoneMax: 10, // 實力到這裡之後就不再推薦留在起始區
  origins: ORIGINS,
  jobs: {}, // 這個版本多出來的打工地點
  weathers: null,
  calendar: (y) => `星團曆 ${y} 年`,
  disabledHints: [],
  homePlanet: '德爾塔・貝倫',
  whoTitle: '究加太陽星團',
  commandHelp: {}, // 覆寫個別指令的 usage／help
  homeName: '星團', // 起始地所在世界的名字（任務、師門面板分組用）
  mainTitle: '星墜之子',
  mainDone: '史坦德彗星漸漸遠去，萬界星門的九重光環卻依然亮著。主線「星墜之子」全部完成——往後的路，由你自己決定。',
  main: MAIN,
  starterItems: ['common/cloth', 'common/bread', 'common/bread', 'common/waterskin', 'village/crystal-shard'],
  wakeText: `你在一陣刺鼻的焦味中醒來。記憶的最後一幕，是運輸船的警報聲，以及舷窗外那道越來越亮的彗星尾光。
史坦德彗星的碎片擊中了船身，你搭乘的救生艙一路燃燒著墜向德爾塔・貝倫的大地。
你的手心緊緊握著一枚發著微光的晶片碎片——你不記得它是從哪裡來的。`,
  welcome: '歡迎回到究加太陽星團',
  goodbye: '歡迎下次再來究加太陽星團。',
  newcomer: (p) => `新人 ${p.name}(${p.id}) 墜落在德爾塔・貝倫，大家多多照顧！`,
  portal: {
    list: (n) => `{HIM}萬界星門映出 ${n} 個異界的光影{NOR}`,
    wrongRoom: '只有在萬界星門才能開啟通往異界的門。',
    noWave: '這裡感覺不到星門的波動。',
    unknown: '星門裡沒有這個異界。輸入 portal 看清單。',
    go: '{HIM}你踏進星門，四周的景物化作流動的光，耳邊響起另一個世界的風聲……{NOR}',
    leave: (p) => `${p.name}踏入星門，消失在光芒裡。`,
    arrive: (p) => `空間裂開一道光門，${p.name}從另一個世界走了進來。`,
    backLeave: (p) => `${p.name}踏入光門，身影漸漸淡去。`,
    backArrive: (p) => `星門泛起漣漪，${p.name}從光中走了出來。`,
    fighting: '戰鬥中無法穩住心神穿越星門！',
  },
  comet: true, // 彗星事件
  sims: true,
  disabledCommands: [],
  disabledChannels: [],
  disabledFeatures: [],
  realmNames: null, // cultivation 為 false 時，狀態列顯示的境界名（依 player.realm）
  cultivation: true, // 修仙系統（靈根、法寶、化身……）
  terms: [], // 輸出前的用語替換：[正則或字串, 新用語]
  stages: null,
  hints: {},
  features: {},
  bodyClass: '',
};

const wuxia = {
  ...full,
  id: 'wuxia',
  title: '壬申羅盤令', // 改這裡，網頁標題、首頁、主畫面圖示名稱都會跟著變
  subtitle: '一枚令牌・五湖四海',
  tagline: '東方故事 × 再戰江湖 × 俠客古道 × 風雲城 × 武林神話 × 苦境武林',
  opening: `三十年沒有現世的壬申羅盤令，斷成兩半，出現在一個不起眼的小鎮。
  持此令者，見天下不平，當管一管。`,
  zones: ['common', 'ghost', 'liuxi', 'w-eastern', 'w-jianghu', 'w-xiake', 'w-fengyun', 'w-xiuzhen', 'w-pili', 'sim'],
  startRoom: 'liuxi/clinic',
  recallRoom: 'liuxi/inn',
  startZone: 'liuxi',
  startZoneHint: (power) => (power < 9 ? '先在柳溪鎮附近練練：鎮西麥田的母雞、溪邊的野兔、後山的野豬，再到武館 learn trainer 學基本功'
    : '柳溪鎮東邊的廢窯、山神廟舊道、黑風嶺正適合你（hunt go 直接過去開打）'),
  gateRoom: 'liuxi/station',
  gateHint: '驛站車馬：柳溪驛站（柳溪鎮北，輸入 travel 驛站 可自動帶路）',
  gateTravel: 'travel 驛站',
  sectTitle: '江湖各地師門總覽',
  startZoneMax: 18,
  jobs: LIUXI_JOBS,
  origins: {
    noble: { name: '沒落世家', desc: '祖上做過官，留下一點家底（多 500 兩）。' },
    commoner: { name: '尋常人家', desc: '平凡人家長大，自小跟著長輩練過吐納（基本內功 +5）。' },
    drifter: { name: '江湖兒女', desc: '從小跟著走江湖的人四處跑，身手靈活（基本輕功 +5）。' },
  },
  weathers: { 0: { day: '天空萬里無雲，日頭正好。', night: '夜空清澈，一輪明月照得地上像鋪了霜。' } },
  calendar: (y) => `靖安${y - 2987 === 1 ? '元' : y - 2987}年`,
  disabledHints: ['shikigami', 'jobtree', 'enchant', 'refit', 'resonance', 'alchemy', 'capital', 'comet', 'fatima', 'mh', 'planned', 'exam'],
  client: {
    art: 'luopan', // 羅盤的樣式（web/compass.js）
    money: '銀兩', gate: '驛站', gateOpen: '看各地車馬', gateBack: '搭車回柳溪',
    description: '一枚斷成兩半的壬申羅盤令，五十五個門派，六個武俠世界的中文文字 MUD',
    search: '繁體中文武俠文字泥巴（MUD）遊戲。玩家輸入文字指令，或點選出口、人物與面板上的按鈕來探索、拜師學武、戰鬥、闖蕩江湖。深色終端機風格畫面，側欄（手機上是可拉起的面板）有背包、武功、任務、商店與圖形地圖分頁。',
  },
  homePlanet: '柳溪鎮',
  whoTitle: '壬申羅盤令',
  commandHelp: WUXIA_COMMAND_HELP,
  patches: WUXIA_PATCHES,
  homeName: '柳溪',
  mainTitle: '鐵牌記',
  mainDone: '壬申羅盤令靜靜躺在你掌心，背面的字已經寫滿。主線「鐵牌記」全部完成——要不要把它劈成兩半，由你自己決定。',
  main: MAIN_WUXIA,
  starterItems: ['common/cloth', 'common/bread', 'common/bread', 'common/waterskin', 'liuxi/iron-token'],
  wakeText: `你在一股濃重的藥味中醒來。記憶的最後一幕，是夜裡忽然亮起的火把、鏢師的喊聲，還有一隻把你推進草叢的手。
遠安鏢局的鏢隊在柳溪鎮外遇劫，十幾個人，只有你活了下來。
你的手心緊緊攥著半枚冰冷的鐵牌——你不記得是誰塞給你的。`,
  welcome: '江湖路遠，歡迎回來',
  goodbye: '青山不改，綠水長流，後會有期。',
  newcomer: (p) => `新人 ${p.name}(${p.id}) 在柳溪鎮踏進江湖，諸位多多照應！`,
  portal: {
    list: (n) => `{HIM}驛站牆上的輿圖標著 ${n} 個去處{NOR}`,
    wrongRoom: '要到驛站才有車馬可搭。',
    noWave: '這裡等不到驛站的車馬。',
    unknown: '車夫搖搖頭：「沒聽過這個地方。」輸入 portal 看輿圖。',
    go: '{HIM}你跳上馬車，車夫一聲吆喝，官道兩旁的樹影飛快地往後退去……{NOR}',
    leave: (p) => `${p.name}跳上馬車，揚起一路塵土。`,
    arrive: (p) => `一輛馬車在路邊停下，${p.name}跳了下來。`,
    backLeave: (p) => `${p.name}搭上驛站的馬車離開了。`,
    backArrive: (p) => `馬車緩緩停在驛站前，${p.name}風塵僕僕地下了車。`,
    fighting: '戰鬥中哪有工夫搭車！',
  },
  comet: false,
  disabledCommands: ['fatima', 'attend', 'board', 'disembark', 'fire', 'mhbuy', 'refit', 'resonance', 'nation', 'claim', 'fly',
    'jobtree', 'enchant', 'shikigami', 'fanren', 'linggen', 'bottle', 'alchemy', 'deploy', 'slots', 'pet', 'fabao', 'ascend',
    'spirit', 'avatar', 'jingzhe', 'comet'],
  disabledChannels: ['nation'],
  disabledFeatures: ['jobtree', 'enchant', 'refit', 'resonance', 'shikigami', 'alchemy', 'avatar'],
  cultivation: false,
  realmNames: ['未入流', '後天', '先天', '宗師', '大宗師', '天人', '破碎', '合道', '神話'],
  terms: WUXIA_TERMS,
  stages: WUXIA_STAGES,
  hints: WUXIA_HINTS,
  features: WUXIA_FEATURES,
};

export const EDITIONS = { full, wuxia };
export const DEFAULT_EDITION = 'full';

export function editionDef(id) {
  const e = EDITIONS[id || DEFAULT_EDITION];
  if (!e) throw new Error(`沒有這個版本：${id}（可用：${Object.keys(EDITIONS).join('、')}）`);
  return e;
}

// 把用語替換套到一段文字；物件則遞迴處理每個字串（面板資料用）
export function applyTerms(ed, v) {
  if (!ed?.terms?.length || v == null) return v;
  if (typeof v === 'string') {
    if (/^[\w-]*$/.test(v)) return v; // 單獨一個代號（房間旗標、類別）是給程式看的
    let s = v;
    for (const [from, to] of ed.terms) s = typeof from === 'string' ? s.split(from).join(to) : s.replace(from, to);
    return s;
  }
  if (Array.isArray(v)) return v.map((x) => applyTerms(ed, x));
  if (typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, applyTerms(ed, x)]));
  return v;
}

const zoneOf = (id) => String(id || '').split('/')[0];

// 依版本把全域清單篩成這個版本用得到的部分，掛在 world.ed 上
export function resolveEdition(id) {
  const def = editionDef(id);
  if (!def.zones) {
    return { ...def, families: FAMILIES, sectTargets: SECT_TARGETS, bounties: BOUNTIES, sectErrands: SECT_ERRANDS, sectContacts: SECT_CONTACTS, landmarks: LANDMARKS, areas: AREAS, simSects: SIM_SECTS, extraSectWorlds: EXTRA_SECT_WORLDS, totalSlots: SECT_TOTAL_SLOTS };
  }
  const has = new Set(def.zones);
  const ok = (ref) => has.has(zoneOf(ref));
  const families = Object.fromEntries(Object.entries(FAMILIES).filter(([, f]) => ok(f.home)));
  const regions = new Set(Object.values(families).map((f) => f.world));
  const extraSectWorlds = EXTRA_SECT_WORLDS.filter((x) => regions.has(x));
  return {
    ...def,
    families,
    extraSectWorlds,
    totalSlots: regions.size + extraSectWorlds.length,
    sectTargets: SECT_TARGETS.filter((t) => ok(t.target)).concat(def.extraSectTargets || []),
    bounties: BOUNTIES.filter((b) => ok(b.target)),
    sectErrands: SECT_ERRANDS.filter((e) => ok(e.item) && (!e.hintRoom || ok(e.hintRoom)) && (!e.hintNpc || ok(e.hintNpc))),
    sectContacts: Object.fromEntries(Object.entries(SECT_CONTACTS).filter(([f, npc]) => families[f] && ok(npc))),
    landmarks: [...LIUXI_LANDMARKS, ...LANDMARKS].filter(([, room]) => ok(room)),
    areas: [{ zone: 'liuxi', levels: '1–20', how: '出生地' }],
    simSects: SIM_SECTS.filter((s) => (s.zones || [s.zone]).every((z) => has.has(z)) && has.has(s.zone)),
  };
}

const LIUXI_LANDMARKS = [
  ['老柳樹', 'liuxi/square'], ['武館', 'liuxi/dojo'], ['柳溪客棧', 'liuxi/inn'], ['雜貨舖', 'liuxi/store'], ['驛站', 'liuxi/station'],
  ['回春堂', 'liuxi/clinic'], ['麥田', 'liuxi/field'], ['竹林', 'liuxi/bamboo'], ['廢窯', 'liuxi/kiln'], ['黑風寨', 'liuxi/stockade'],
];

// 世界內容總表：所有區域、武功、表情、說明。

import common from './zones/common.js';
import village from './zones/village.js';
import capital from './zones/capital.js';
import mountains from './zones/mountains.js';
import wilds from './zones/wilds.js';
import ruins from './zones/ruins.js';
import ghost from './zones/ghost.js';
import starport from './zones/starport.js';
import tower from './zones/tower.js';
import eastwood from './zones/eastwood.js';
import abyss from './zones/abyss.js';
import peak from './zones/peak.js';
import hasuha from './zones/hasuha.js';
import fillmore from './zones/fillmore.js';
import gate from './zones/gate.js';
import wPili from './zones/w-pili.js';
import wEastern from './zones/w-eastern.js';
import wDream from './zones/w-dream.js';
import wJianghu from './zones/w-jianghu.js';
import wXiake from './zones/w-xiake.js';
import wFengyun from './zones/w-fengyun.js';
import wLost from './zones/w-lost.js';
import wKok from './zones/w-kok.js';
import wXiuzhen from './zones/w-xiuzhen.js';
import fanrenWorld from './fanren-world.js';
import sims from './sims.js';
import skills from './skills.js';
import emotes from './emotes.js';
import help from './help.js';
import poems from './poems.js';
import LODGES from './lodges.js';
import { SECT_LODGES, installSects, installSectArts, installRelatedArts, installMonsterPerforms } from './sects.js';
import { installRelatedManuals } from './related-arts.js';
import { FAMILY_DESC } from './sect-lore.js';
import { installSectItems } from './sect-items.js';
import { installLevelLoot } from './level-loot.js';
import { installLevelRebalance } from './level-rebalance.js';
import { FAMILIES } from '../realms.js';
import { installFanrenArts } from './fanren-arts.js';
import { installAuras } from './aura.js';
import { installXiuzhenBridge } from './xiuzhen-bridge.js';
import { applyAllPerformRenames } from './perform-renames.js';
import { applyOuterStories } from './outer-stories.js';
import { installWeaponSchools } from './weapon-schools.js';
import { installTrainingGrounds, GROUND_ITEMS } from './training-grounds.js';
import { SECT_ITEMS } from './sect-items.js';
import liuxi from './wuxia/liuxi.js';
import wuxiaHelp from './wuxia/help.js';
import { applyTerms, editionDef, resolveEdition } from '../editions.js';

// 原始區域（鍵＝區域 id）。原版直接裝在這些物件上；其他版本先複製一份再裝。
const RAW = {
  common, village, capital, mountains, wilds, ruins, ghost, starport, tower, eastwood, abyss, peak, hasuha, fillmore, gate,
  'w-eastern': wEastern, 'w-dream': wDream, 'w-jianghu': wJianghu, 'w-xiake': wXiake, 'w-fengyun': wFengyun, 'w-lost': wLost,
  'w-pili': wPili, 'w-kok': wKok, 'w-xiuzhen': wXiuzhen, 'w-fanren-human': fanrenWorld, sim: sims,
};
// 只有特定版本才有的區域
const EXTRA = { liuxi };
// 門派師父、物品要掛進去的區域
const SECT_ZONE_IDS = ['capital', 'mountains', 'w-eastern', 'w-dream', 'w-jianghu', 'w-xiake', 'w-fengyun', 'w-kok', 'w-lost', 'w-xiuzhen', 'w-pili', 'w-fanren-human',
  // 模擬玩家的手套／靴子／配飾也要注入這幾個基礎區域（遺跡獵人、星際流浪者、機甲學院）。
  'ruins', 'wilds', 'hasuha', 'fillmore'];
const pickZones = (Z, ids) => Object.fromEntries(ids.map((id) => [id, Z[id]]));

// 第一次安裝之前的乾淨複本：安裝程式會直接改寫區域物件，其他版本要從這裡開始
let pristine = null;
const clone = (v) => {
  if (Array.isArray(v)) return v.map(clone);
  if (v && Object.getPrototypeOf(v) === Object.prototype) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clone(x)]));
  return v;
};
const snapshot = () => (pristine ||= clone(RAW));

// 複製後，區域裡原本就引用 SECT_ITEMS 的物品變成另一個物件；接回同一份定義，installSectItems 才不會當成撞名
function relinkSectItems(Z) {
  for (const [full, def] of Object.entries(SECT_ITEMS)) {
    const cut = full.indexOf('/');
    const items = Z[full.slice(0, cut)]?.items;
    if (items?.[full.slice(cut + 1)]) items[full.slice(cut + 1)] = def;
  }
}

// 依序套用全部安裝程式。only：掉落分級只看這些區域（null＝全部）
function install(Z, only) {
  // 《凡人修仙傳・人界篇》19 派內功／21 門鎮派武學（v94）：在 installSects 之前注入 skills。
  installFanrenArts(skills);
  // 新門派的休息處合併進 LODGES（同一個物件，service 與測試都看得到）。
  Object.assign(LODGES, SECT_LODGES);

  // 把新門派的入門師父掛到既有 NPC、新師父放進房間生怪。
  const sectZones = pickZones(Z, SECT_ZONE_IDS);
  // v98：全本傳三級 aura 與《金庸修真錄》丹武中轉／書中仙 overlay（在 installSects 前套用，不改既有 install 順序）。
  installAuras(sectZones);
  installXiuzhenBridge(sectZones);
  installSects(sectZones);
  installSectArts(sectZones);
  installRelatedArts(sectZones);
  installMonsterPerforms(pickZones(Z, ['eastwood', 'abyss', 'peak', 'hasuha', 'fillmore', 'ruins', 'wilds', 'village', 'gate', 'ghost', 'starport', 'capital', 'mountains',
    'w-eastern', 'w-dream', 'w-jianghu', 'w-xiake', 'w-fengyun', 'w-kok', 'w-lost', 'w-xiuzhen', 'w-pili', 'sim']));
  installSectItems(sectZones);
  installRelatedManuals(sectZones);
  // 原作戰力重構（等級上限 459、二階掌門與高階人物上調、T8 黃裳／童貫、棄天帝本體）：
  // 必須在掉落分級之前套用，讓 installLevelLoot 與 world.validate 都看到新等級與新 NPC。
  const ALL = ['common', 'village', 'capital', 'mountains', 'wilds', 'ruins', 'ghost', 'starport', 'tower', 'eastwood',
    'abyss', 'peak', 'hasuha', 'fillmore', 'gate', 'w-eastern', 'w-dream', 'w-jianghu', 'w-xiake', 'w-fengyun', 'w-kok', 'w-lost',
    'w-xiuzhen', 'w-pili', 'sim', 'w-fanren-human'];
  installLevelRebalance(pickZones(Z, ALL), skills);
  // 所有武功檔（含 extra-sects、jinyong-arts、fengyun-arts2、gulong-arts、fanren-arts）合併完畢後統一套用更名補丁。
  applyAllPerformRenames(skills);
  // L100–459 練功地：接在既有死路後面的 14 個環狀練功區（56 房）與銜接等級空窗的兵器。
  // 放在戰力重構之後、掉落分級之前：等級照這裡寫的，掉落和其他怪物一樣依等級帶分配。
  installTrainingGrounds(pickZones(Z, ['capital', 'w-xiake', 'w-jianghu', 'w-eastern', 'w-fengyun', 'w-xiuzhen', 'w-pili']));
  // 所有可擊殺角色（含野獸、NPC、師父、模擬玩家）依等級帶平均分配新防具與既有裝備掉落。
  installLevelLoot(only ? pickZones(Z, only) : pickZones(Z, ALL), only ? { allow: (id) => only.includes(id.split('/')[0]) } : undefined);
  // 星團本土六個外圍區域（mountains／wilds／ruins／eastwood／abyss／peak）支線、獎勵物品與遺跡友善 NPC：
  // 在所有 install 流程之後套用，避免新 NPC／物品被戰力重構或掉落分級改寫。
  applyOuterStories(pickZones(Z, ['mountains', 'wilds', 'ruins', 'eastwood', 'abyss', 'peak']));
  // 弱勢武器流派擴充（鞭／杖槍／法寶／光劍）：新武功與各坊市商店的學習秘笈。
  installWeaponSchools(skills, pickZones(Z, ['w-fanren-human', 'fillmore']));
  // 門派簡介（help family 會顯示）；舊 13 派與新 40 派都補。
  for (const [id, desc] of Object.entries(FAMILY_DESC)) if (FAMILIES[id] && desc) FAMILIES[id].desc = desc;
}

// 清掉指向不屬於這個版本的物品與人物；回傳清掉的筆數（給測試看，掉落以外應該都是 0）
export function pruneZones(zones) {
  const ids = new Set(zones.flatMap((z) => [...Object.keys(z.npcs || {}), ...Object.keys(z.items || {})].map((k) => `${z.id}/${k}`)));
  const has = (z, ref) => ids.has(String(ref).includes('/') ? String(ref) : `${z.id}/${ref}`);
  const cut = { drops: 0, weapon: 0, wear: 0, carry: 0, sells: 0, spawns: 0 };
  const keep = (list, key, ok) => {
    const out = list.filter(ok);
    cut[key] += list.length - out.length;
    return out;
  };
  for (const z of zones) {
    for (const n of Object.values(z.npcs || {})) {
      if (n.drops) n.drops = keep(n.drops, 'drops', (d) => has(z, d.item));
      if (n.weapon && !has(z, n.weapon)) { delete n.weapon; cut.weapon++; }
      for (const k of ['wear', 'carry']) if (n[k]) n[k] = keep(n[k], k, (x) => has(z, x));
      if (n.shop?.sells) n.shop.sells = keep(n.shop.sells, 'sells', (x) => has(z, x));
    }
    for (const r of Object.values(z.rooms || {})) if (r.spawns) r.spawns = keep(r.spawns, 'spawns', (s) => has(z, s.npc || s.item));
  }
  return cut;
}

function buildFull() {
  snapshot();
  install(RAW, null);
  return {
    edition: 'full',
    zones: [common, village, capital, mountains, wilds, ruins, ghost, starport, tower, eastwood, abyss, peak, hasuha, fillmore, gate, wEastern, wDream, wJianghu, wXiake, wFengyun, wLost, wPili, wKok, wXiuzhen, fanrenWorld, sims],
    skills, emotes, help, poems,
  };
}

// 把版本用語套進區域資料，玩家才能用新名字操作（eat 先天丹）；ids 保留舊稱。world.name 是門派分區的鍵，不能改。
function localize(ed, zone) {
  if (!zone) return null;
  const terms = { terms: ed.terms.filter(([from]) => !(from instanceof RegExp && from.source.includes('portal'))) };
  const walk = (v, key) => {
    if (typeof v === 'string') return key === 'item' || key === 'npc' ? v : applyTerms(terms, v);
    if (Array.isArray(v)) return key === 'ids' ? [...new Set([...v, ...v.map((x) => applyTerms(terms, x))])] : v.map((x) => walk(x));
    if (v && Object.getPrototypeOf(v) === Object.prototype) {
      for (const [k, x] of Object.entries(v)) {
        const k2 = applyTerms(terms, k);
        const y = walk(x, k);
        if (k2 !== k) delete v[k];
        v[k2] = y;
      }
      return v;
    }
    return v;
  };
  const worldName = zone.world?.name;
  walk(zone);
  if (worldName) zone.world.name = worldName;
  return zone;
}

function buildSubset(id) {
  const def = editionDef(id);
  const ed = resolveEdition(id);
  const Z = clone(snapshot());
  relinkSectItems(Z);
  // 不屬於這個版本的模擬玩家先拿掉，掉落分級才不會把裝備分給他們
  const simIds = new Set(ed.simSects.map((s) => s.id));
  for (const [key, n] of Object.entries(Z.sim.npcs)) if (!simIds.has(n.sim?.sect)) delete Z.sim.npcs[key];
  for (const x of Object.keys(EXTRA)) if (def.zones.includes(x)) Z[x] = clone(EXTRA[x]);
  // 練功區原本放在王都兵器舖賣的銜接兵器，改由新手鎮的雜貨舖賣
  if (Z.liuxi) Object.assign(Z.liuxi.items, clone(GROUND_ITEMS.capital));
  install(Z, def.zones.filter((x) => Z[x]));
  const zones = def.zones.map((x) => localize(ed, Z[x])).filter(Boolean);
  // 復生之後走回這個版本的起點
  const ghostGate = zones.find((z) => z.id === 'ghost')?.rooms?.gate;
  if (ghostGate) ghostGate.exits.out = def.recallRoom;
  for (const [ref, patch] of Object.entries(def.patches || {})) {
    const [zid, group, key] = ref.split(':');
    const target = zones.find((z) => z.id === zid)?.[group]?.[key];
    if (!target) throw new Error(`版本 ${id} 的 patches 找不到 ${ref}`);
    Object.assign(target, patch);
  }
  const pruned = pruneZones(zones);
  const ids = new Set(zones.flatMap((z) => Object.keys(z.npcs || {}).map((k) => `${z.id}/${k}`)));
  return {
    edition: id, zones, skills, emotes, help: id === 'wuxia' ? wuxiaHelp : help,
    poems: Object.fromEntries(Object.entries(poems).filter(([k]) => ids.has(k))),
    pruned,
  };
}

const built = new Map();
export function getContent(id = 'full') {
  if (!built.has(id)) built.set(id, editionDef(id).zones ? buildSubset(id) : buildFull());
  return built.get(id);
}

// 測試用：不論建置順序，重新從乾淨複本組一次原版，拿來和 getContent('full') 比對
export function rebuildFullForTest() {
  const Z = clone(snapshot());
  relinkSectItems(Z);
  install(Z, null);
  return Object.values(Z);
}

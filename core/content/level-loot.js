// 依敵人等級分配掉落：所有可擊殺角色（怪物、野獸、NPC、師父、模擬玩家）都會拿到
// 符合自身等級帶的「新防具」（手套／靴子／配飾）、既有兵器防具與消耗品／材料掉落。
// 新防具與既有裝備在各等級帶內以輪替方式平均分配，確保每一件都至少有一個可擊殺來源。
// 原本 NPC 的 drops（秘笈、信物、專屬材料）保留，只在後面追加；低階 nokill 居民不列入。

import { SECT_GEAR } from './sect-gear.js';

export const BAND_SIZE = 40;
export const BAND_COUNT = 5; // 0:<40、1:40-79、2:80-119、3:120-159、4:160+
export const NEW_GEAR_CHANCE = 0.35;
export const EXISTING_GEAR_CHANCE = 0.3;
export const CONSUMABLE_CHANCE = 0.45;

export function bandOf(level) {
  return Math.max(0, Math.min(BAND_COUNT - 1, Math.floor((Math.max(1, Number(level) || 1)) / BAND_SIZE)));
}

const REQ_LEVEL = { mortal: 0, lianqi: 20, zhuji: 50, jindan: 85, yuanying: 120, huashen: 160 };

function statLevel(it) {
  if (it.weapon) return Math.min(180, Math.max(5, Math.round((it.weapon.damage || 5) * 3.2)));
  if (it.armor) return Math.min(180, Math.max(5, Math.round((it.armor.ac || 1) * 18)));
  return 10;
}

// 裝備的建議等級：新防具用生成時標好的 dropLevel；既有裝備依 req.realm、兵器傷害／防具護甲換算。
export function gearLevel(it) {
  if (Number.isFinite(it?.dropLevel)) return it.dropLevel;
  const req = REQ_LEVEL[it?.req?.realm];
  return Math.max(req || 0, statLevel(it || {}));
}

export function isKillable(p) {
  if (!p) return false;
  if (p.master) return true;
  if ((p.level || 0) > 50) return true;
  return !(p.flags || []).includes('nokill');
}

// 各等級帶的消耗品／材料池（全部是既有 common 物品）。
const CONSUMABLES = {
  0: ['common/salve', 'common/dry-ration', 'common/beast-hide'],
  1: ['common/salve', 'common/neili-pill', 'common/jing-pill', 'common/fine-hide', 'common/dry-ration'],
  2: ['common/neili-pill', 'common/jing-pill', 'common/fine-hide', 'common/salve'],
  3: ['common/jindan-pill', 'common/neili-pill', 'common/jing-pill', 'common/rare-hide'],
  4: ['common/yuanying-fruit', 'common/comet-core', 'common/jindan-pill', 'common/rare-hide', 'common/neili-pill'],
};

const fullRef = (zoneId, ref) => (String(ref).includes('/') ? String(ref) : `${zoneId}/${ref}`);

function nearestBand(list, band, has) {
  const order = [...Array(BAND_COUNT).keys()].sort((a, b) => {
    const da = Math.abs(a - band);
    const db = Math.abs(b - band);
    if (da !== db) return da - db;
    // 低等級往較高的帶借、高等級往較低的帶借
    return band < BAND_COUNT / 2 ? b - a : a - b;
  });
  for (const b of order) if (has(list[b])) return b;
  return null;
}

// 依敵人等級分配掉落；可重複呼叫（NPC 以 _levelLoot 標記，不重複追加）。
export function installLevelLoot(zones) {
  if (!zones || typeof zones !== 'object') throw new Error('installLevelLoot: 需要 zones 物件');
  const killables = [];
  const existingGear = [];
  const seenItems = new Set();

  for (const [key, zone] of Object.entries(zones)) {
    const zoneId = zone?.id || key;
    for (const [localKey, p] of Object.entries(zone?.npcs || {})) {
      if (isKillable(p) && !p._levelLoot) killables.push({ zoneId, localKey, p });
    }
    for (const [localKey, it] of Object.entries(zone?.items || {})) {
      if (!it || !(it.weapon || it.armor)) continue;
      const id = `${zoneId}/${localKey}`;
      if (SECT_GEAR[id] || seenItems.has(id)) continue;
      seenItems.add(id);
      existingGear.push({ id, it, band: bandOf(gearLevel(it)) });
    }
  }
  if (!killables.length) return { killables: 0, newGear: 0, existingGear: 0 };

  // 將可擊殺角色依等級分帶。
  const npcsByBand = Array.from({ length: BAND_COUNT }, () => []);
  for (const n of killables) npcsByBand[bandOf(n.p.level || 1)].push(n);
  for (const list of npcsByBand) list.sort((a, b) => a.zoneId.localeCompare(b.zoneId) || a.localKey.localeCompare(b.localKey) || 0);

  // 新防具（325 件手套／靴子／配飾）與既有裝備依建議等級分帶。
  const newByBand = Array.from({ length: BAND_COUNT }, () => []);
  for (const [id, it] of Object.entries(SECT_GEAR)) newByBand[bandOf(gearLevel(it))].push({ id, it });
  const existingByBand = Array.from({ length: BAND_COUNT }, () => []);
  for (const e of existingGear) existingByBand[e.band].push(e);
  for (const list of [...newByBand, ...existingByBand]) list.sort((a, b) => a.id.localeCompare(b.id));

  // 若某個帶沒有可擊殺角色，把該帶的裝備併到最近的可用帶，避免裝備永遠沒人掉。
  for (const groups of [newByBand, existingByBand]) {
    for (let b = 0; b < BAND_COUNT; b++) {
      if (!groups[b].length || npcsByBand[b].length) continue;
      const target = nearestBand(npcsByBand, b, (x) => x.length > 0);
      if (target != null) {
        groups[target].push(...groups[b]);
        groups[b] = [];
      }
    }
  }

  // 每個 NPC 目前已有的 drop 參照（包含原有 drops，避免重複追加）。
  const have = new Map(killables.map((n) => [n.p, new Set((n.p.drops || []).map((d) => fullRef(n.zoneId, d.item)))]));
  const addedNew = new Set();
  const addedExisting = new Set();
  const addDrop = (npc, id, chance, mark) => {
    const set = have.get(npc.p);
    if (set.has(id)) return;
    set.add(id);
    if (!Array.isArray(npc.p.drops)) npc.p.drops = [];
    npc.p.drops.push({ item: id, chance });
    mark?.(id);
  };
  const assignRoundRobin = (npcs, items, chance, mark) => {
    if (!npcs.length || !items.length) return;
    const n = Math.max(npcs.length, items.length);
    for (let i = 0; i < n; i++) addDrop(npcs[i % npcs.length], items[i % items.length].id, chance, mark);
  };

  for (let band = 0; band < BAND_COUNT; band++) {
    const npcs = npcsByBand[band];
    if (!npcs.length) continue;
    // 新防具：依等級帶平均分配；此帶若沒有新防具，就往最近的帶借（例如 <40 級借 40-79 級的低階護具）。
    const newBand = newByBand[band].length ? band : nearestBand(newByBand, band, (x) => x.length > 0);
    if (newBand != null) assignRoundRobin(npcs, newByBand[newBand], NEW_GEAR_CHANCE, (id) => addedNew.add(id));
    // 既有兵器／防具：同帶平均分配，讓所有既有裝備也有可擊殺來源。
    const exBand = existingByBand[band].length ? band : nearestBand(existingByBand, band, (x) => x.length > 0);
    if (exBand != null) assignRoundRobin(npcs, existingByBand[exBand], EXISTING_GEAR_CHANCE, (id) => addedExisting.add(id));
    // 消耗品／材料：野獸也至少會多一件非獸皮物品。
    const cons = CONSUMABLES[band] || CONSUMABLES[0];
    assignRoundRobin(npcs, cons.map((id) => ({ id })), CONSUMABLE_CHANCE);
  }

  // 平均補齊：確保 325 件新防具與所有既有裝備都至少出現在某個可擊殺角色的 drops 裡。
  const assignEvery = (items, added, chance) => {
    for (const it of items) {
      if (added.has(it.id)) continue;
      const band = bandOf(gearLevel(it.it));
      let targets = killables.filter((n) => bandOf(n.p.level || 1) === band);
      if (!targets.length) targets = killables.filter((n) => bandOf(n.p.level || 1) === nearestBand(npcsByBand, band, (x) => x.length > 0));
      if (!targets.length) continue;
      const n = targets[(it.id.length + band) % targets.length];
      addDrop(n, it.id, chance);
      added.add(it.id);
    }
  };
  assignEvery(Object.entries(SECT_GEAR).map(([id, it]) => ({ id, it })), addedNew, NEW_GEAR_CHANCE);
  assignEvery(existingGear.map((e) => ({ id: e.id, it: e.it })), addedExisting, EXISTING_GEAR_CHANCE);

  for (const n of killables) n.p._levelLoot = true;
  return { killables: killables.length, newGear: addedNew.size, existingGear: addedExisting.size };
}

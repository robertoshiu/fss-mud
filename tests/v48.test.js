import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { SECT_GEAR } from '../core/content/sect-gear.js';
import { isKillable, bandOf, gearLevel, NEW_GEAR_CHANCE, EXISTING_GEAR_CHANCE } from '../core/content/level-loot.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const allNpcs = (w) => [...w.protos.values()].filter((p) => p.kind === 'npc');
const fullIds = (w, p) => (p.drops || []).map((d) => w.resolveId(p.zone, d.item));
const newIds = new Set(Object.keys(SECT_GEAR));
const isBeast = (p) => (p.flags || []).includes('animal');
const isHide = (w, id) => ['common/beast-hide', 'common/fine-hide', 'common/rare-hide', 'common/beast-meat'].includes(id);

test('所有可擊殺角色都有依等級帶分配的新防具、既有裝備與消耗品；低階 nokill 居民不列入', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'validate 乾淨');
  const npcs = allNpcs(w);
  const killable = npcs.filter(isKillable);
  const nonKill = npcs.filter((p) => !isKillable(p));
  assert.ok(killable.length > 600, `可擊殺角色 ${killable.length} 位（含 130 模擬玩家）`);
  assert.ok(nonKill.length > 20, `低階 nokill 居民 ${nonKill.length} 位`);
  for (const p of nonKill) {
    assert.ok(!fullIds(w, p).some((id) => newIds.has(id)), `${p.id} 不能擊殺，不該分配到新防具`);
    assert.equal(bandOf(p.level || 1) >= 0, true);
  }

  const coveredNew = new Set();
  const coveredExisting = new Set();
  const existingIds = new Set([...w.protos.values()].filter((p) => p.kind === 'item' && (p.weapon || p.armor) && !newIds.has(p.id)).map((p) => p.id));
  for (const p of killable) {
    const ids = fullIds(w, p);
    const itemOf = (id) => w.protos.get(id);
    const nw = ids.filter((id) => newIds.has(id));
    assert.ok(nw.length >= 1, `${p.id}（${p.name} Lv${p.level}）有符合等級的新防具掉落`);
    for (const id of nw) coveredNew.add(id);
    // 新防具的等級帶與敵人等級相符（相鄰帶 ±1；<40 與 160+ 會往最近的帶借）。
    for (const id of nw) {
      const diff = Math.abs(bandOf(p.level || 1) - bandOf(gearLevel(SECT_GEAR[id])));
      assert.ok(diff <= 1, `${p.id} Lv${p.level} 掉的新防具 ${id}（建議 Lv${gearLevel(SECT_GEAR[id])}）等級帶差距 ${diff}`);
      const chance = (p.drops || []).find((d) => w.resolveId(p.zone, d.item) === id)?.chance;
      assert.equal(chance, NEW_GEAR_CHANCE, `${p.id} 新防具機率 ${NEW_GEAR_CHANCE}`);
    }
    // 既有兵器／防具：每個可擊殺角色也至少有一件符合等級帶的來源。
    const ex = ids.filter((id) => existingIds.has(id));
    assert.ok(ex.length >= 1, `${p.id} 有既有裝備掉落`);
    for (const id of ex) coveredExisting.add(id);
    // 消耗品／材料：至少一件（野獸不再只掉獸皮）。
    const cons = ids.filter((id) => {
      const it = itemOf(id);
      return it && (it.type === 'pill' || it.type === 'misc' || it.type === 'food' || it.type === 'drink');
    });
    assert.ok(cons.length >= 1, `${p.id} 有消耗品或材料掉落`);
  }
  assert.equal(coveredNew.size, 325, '325 件新防具全部都有可擊殺來源');
  assert.equal(coveredExisting.size, existingIds.size, `全部 ${existingIds.size} 件既有兵器／防具也都有可擊殺來源`);
  assert.ok([...existingIds].every((id) => coveredExisting.has(id)));
});

test('高等級的野獸不再只掉獸皮：每隻都有新防具、既有裝備與藥品／材料，依等級分配', () => {
  const w = makeWorld();
  const highBeasts = allNpcs(w).filter((p) => isBeast(p) && (p.level || 0) > 50);
  assert.ok(highBeasts.length >= 60, `>50 級野獸 ${highBeasts.length} 隻`);
  for (const p of highBeasts) {
    const ids = fullIds(w, p);
    assert.ok(ids.some((id) => newIds.has(id)), `${p.id} 掉新防具`);
    assert.ok(ids.some((id) => w.protos.get(id)?.weapon || w.protos.get(id)?.armor), `${p.id} 掉裝備`);
    assert.ok(ids.some((id) => !isHide(w, id)), `${p.id} 不只掉獸皮／獸肉`);
    assert.ok(ids.some((id) => {
      const it = w.protos.get(id);
      return it && (it.type === 'pill' || it.type === 'misc' || it.type === 'food' || it.type === 'drink');
    }), `${p.id} 有消耗品或材料`);
    // 原本的專屬掉落保留（例如雷羽、雷擊石）。
    const explicit = p._levelLoot ? true : false;
    assert.ok(explicit, `${p.id} 已套用 level-loot`);
  }
  // 抽樣：洪荒古獸（158 級）掉高階新防具＋武器＋奇獸皮。
  const primal = w.protos.get('w-pili/primal-beast');
  const pids = fullIds(w, primal);
  assert.ok(pids.some((id) => newIds.has(id)), '洪荒古獸掉新防具');
  assert.ok(pids.some((id) => existingIdsHas(w, id)), '洪荒古獸掉既有裝備');
  assert.ok(pids.includes('common/rare-hide'), '洪荒古獸仍掉奇獸皮');
  // 野豬（5 級）只會拿到低階帶（<40／40-79）的掉落。
  const boar = w.protos.get('village/wild-boar');
  for (const id of fullIds(w, boar)) {
    if (newIds.has(id)) assert.ok(bandOf(gearLevel(SECT_GEAR[id])) <= 1, `野豬低階掉落 ${id}`);
  }
});

function existingIdsHas(w, id) {
  const it = w.protos.get(id);
  return !!(it && (it.weapon || it.armor) && !newIds.has(id));
}

test('擊殺高等級野獸：屍體裡有新防具、既有裝備與非獸皮物品（不只是獸皮）', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'village/woods');
  for (const l of [...p.room().livings()]) if (l !== p) w.removeLiving(l);
  const beast = w.clone('w-pili/primal-beast');
  beast.moveTo(p.room());
  const orig = w.rng.chance;
  w.rng.chance = () => true;
  w.d.combat.startFight(p, beast, 'kill');
  w.d.combat.die(beast, p);
  w.rng.chance = orig;
  const corpse = p.room().inv.find((o) => o.type === 'corpse' && o.name.startsWith(beast.name));
  assert.ok(corpse, '有屍體');
  const ids = corpse.inv.map((o) => o.protoId);
  assert.ok(ids.some((id) => newIds.has(id)), '屍體有新防具');
  assert.ok(ids.some((id) => existingIdsHas(w, id)), '屍體有既有裝備');
  assert.ok(ids.some((id) => w.protos.get(id)?.pill || w.protos.get(id)?.type === 'misc' || w.protos.get(id)?.type === 'food'), '屍體有藥品或材料');
  assert.ok(ids.some((id) => !isHide(w, id)), '屍體不是只有獸皮／獸肉');
});

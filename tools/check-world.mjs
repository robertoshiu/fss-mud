// 區域檔驗證：node tools/check-world.mjs [--edition=wuxia] [額外的區域檔 ...]
// 會載入整個世界（加上還沒放進 core/content/index.js 的區域檔），檢查出口、spawn、物品、技能、劇情線的參照，
// 以及區域內出口是否雙向、異界入口是否有 portal 旗標。沒有問題時輸出 OK 並以 0 結束。

import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const edition = args.find((a) => a.startsWith('--edition='))?.slice(10) || 'full';
const { getContent } = await import(pathToFileURL(path.join(ROOT, 'core/content/build.js')).href);
const content = getContent(edition);
const { createWorld } = await import(pathToFileURL(path.join(ROOT, 'core/index.js')).href);
const { MemoryStorage } = await import(pathToFileURL(path.join(ROOT, 'core/storage-memory.js')).href);

const extra = [];
for (const f of args.filter((a) => !a.startsWith('--'))) {
  const m = (await import(pathToFileURL(path.resolve(f)).href)).default;
  if (!content.zones.some((z) => z.id === m.id)) extra.push(m);
}
const zones = [...content.zones, ...extra];
const w = createWorld({ edition, storage: new MemoryStorage(), content: { ...content, zones }, logger: (...a) => console.log('[載入]', ...a) });
const problems = w.validate();

// 劇情目標（NPC 對話／交付／擊殺／切磋／制服）必須真的生成在至少一個房間，
// 否則玩家永遠無法完成該步。
const spawnedNpcs = new Set();
for (const room of w.rooms.values()) {
  for (const s of room.spawns || []) if ((s.kind || 'npc') === 'npc') spawnedNpcs.add(s.id);
}
const GOAL_TYPES = ['ask', 'kill', 'give', 'enter', 'collect', 'duel', 'subdue', 'survive'];
const NPC_GOAL_TYPES = ['ask', 'give', 'kill', 'duel', 'subdue', 'survive'];

for (const z of zones) {
  for (const [lid, r] of Object.entries(z.rooms || {})) {
    const id = `${z.id}/${lid}`;
    for (const [dir, to] of Object.entries(r.exits || {})) {
      const full = w.resolveId(z.id, to);
      const back = w.room(full);
      if (back && back.zone === z.id && !Object.values(back.exits).includes(id)) problems.push(`${id} 往 ${dir} 到 ${full} 是單向的`);
    }
  }
  if (z.world) {
    const entry = z.world.entry || `${z.id}/entry`;
    if (!w.room(entry)) problems.push(`${z.id} 沒有入口房間 ${entry}`);
    else if (!w.room(entry).has('portal')) problems.push(`${entry} 缺少 portal 旗標`);
    if (!z.world.key) problems.push(`${z.id} 的 world 沒有 key`);
  }
  for (const [lid, n] of Object.entries(z.npcs || {})) {
    for (const a of n.abilities || []) {
      if (a.kind === 'summon' && !w.protos.has(w.resolveId(z.id, a.npc))) problems.push(`${z.id}/${lid} 召喚的 ${a.npc} 不存在`);
    }
    if (n.poem && (!Array.isArray(n.poem) || n.poem.length < 2)) problems.push(`${z.id}/${lid} 的 poem 要是至少兩句的陣列`);
  }
}

for (const line of w.d.story.lines.values()) {
  if (!w.protos.has(line.giver)) problems.push(`劇情 ${line.id} 的 giver ${line.giver} 不存在`);
  if (!line.steps.length) problems.push(`劇情 ${line.id} 沒有任何步驟`);
  line.steps.forEach((s, i) => {
    const g = s.goal || {};
    if (!GOAL_TYPES.includes(g.type)) problems.push(`劇情 ${line.id} 第 ${i + 1} 步的 goal.type「${g.type}」不支援`);
    for (const k of ['npc', 'target', 'item']) if (g[k] && !w.protos.has(g[k])) problems.push(`劇情 ${line.id} 第 ${i + 1} 步的 ${k} ${g[k]} 不存在`);
    if (NPC_GOAL_TYPES.includes(g.type)) {
      const who = g.npc || g.target;
      if (who && w.protos.has(who) && !spawnedNpcs.has(who)) problems.push(`劇情 ${line.id} 第 ${i + 1} 步的目標 ${who} 沒有生成在任何房間`);
    }
    if (g.room && !w.room(g.room)) problems.push(`劇情 ${line.id} 第 ${i + 1} 步的房間 ${g.room} 不存在`);
    if (g.type === 'ask' && !g.topic) problems.push(`劇情 ${line.id} 第 ${i + 1} 步缺少 topic`);
    for (const it of s.reward?.items || []) if (!w.protos.has(it)) problems.push(`劇情 ${line.id} 第 ${i + 1} 步的獎勵物品 ${it} 不存在`);
  });
}

const count = (z) => `${Object.keys(z.rooms || {}).length} 房 ${Object.keys(z.npcs || {}).length} NPC ${Object.keys(z.items || {}).length} 物品${[z.story, ...(z.stories || [])].filter(Boolean).map((s) => `，劇情「${s.title}」${s.steps.length} 步`).join('')}`;
for (const z of extra) console.log(`${z.id}：${count(z)}`);
if (problems.length) {
  console.log(`發現 ${problems.length} 個問題：`);
  for (const p of problems) console.log('  ' + p);
  process.exit(1);
}
console.log(`OK（${w.rooms.size} 個房間）`);

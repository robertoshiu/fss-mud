// 標題楷體要包含哪些字：node tools/font-chars.mjs [版本] → 印出不重複的字。
// 只收楷體真的會出現的地方：房名、區域名、人名、武功、絕招、門派、任務標題與方位。
// 物品名與內文用黑體，不收，字型才不會太大。tools/font.py 用它產生子集。

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createWorld } from '../core/index.js';
import { MemoryStorage } from '../core/storage-memory.js';
import { applyTerms } from '../core/editions.js';

export function fontChars(edition) {
  const w = createWorld({ edition, storage: new MemoryStorage(), logger() {} });
  const set = new Set('0123456789・「」《》〈〉（），。、：；！？—…％／');
  const add = (s) => { for (const c of applyTerms(w.ed, String(s ?? '')).replace(/\{[A-Z]{3}\}/g, '')) if (c > ' ') set.add(c); };
  for (const r of w.rooms.values()) add(r.name);
  for (const p of w.protos.values()) { if (p.kind === 'npc') add(p.name); for (const a of p.abilities || []) add(a.name); }
  for (const z of w.zones.values()) add(z.name);
  for (const s of Object.values(w.content.skills)) { if (s.family && !w.ed.families[s.family]) continue; add(s.name); for (const f of Object.values(s.performs || {})) add(f.name); }
  for (const f of Object.values(w.ed.families)) add(f.name);
  for (const m of w.ed.main) add(m.title);
  for (const l of w.d.story.lines.values()) { add(l.title); for (const s of l.steps) add(s.title); }
  add(w.ed.title);
  add('北東南西看上下進出狀態背包武功任務師門商店地圖');
  add('子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬坎離震兌境界突破合一搭車前往去處'); // 羅盤與時刻
  return [...set].sort().join('');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.stdout.write(fontChars(process.argv[2] || 'wuxia'));

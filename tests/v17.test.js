import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => t.replace(/\{[A-Z]+\}/g, '');

test('固定人物不會因為新手區加生怪而重複：教頭、農夫、師父、會說話的人物只有一個', () => {
  const w = makeWorld();
  for (const r of w.rooms.values()) {
    const count = {};
    for (const l of r.livings()) if (l.protoId) count[l.protoId] = (count[l.protoId] || 0) + 1;
    for (const [id, n] of Object.entries(count)) {
      const p = w.protos.get(id);
      if (!(p.master || p.shop || p.ask || (p.flags || []).includes('tower'))) continue;
      const max = Math.max(0, ...r.spawns.filter((s) => s.id === id).map((s) => s.max));
      assert.ok(n <= max, `${r.id} 的${p.name}有 ${n} 個`);
    }
  }
  assert.equal(w.extraSpawn('village/wild-boar', w.zones.get('village')), 1, '野獸照樣多一隻');
});

test('什麼店收什麼：武器鋪收武器、防具鋪收防具、藥舖收丹藥，不收的會說明', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const at = (id) => [...w.rooms.values()].find((r) => r.livings().some((l) => l.protoId === id)).id;
  goto(w, p, at('capital/smith'));
  w.clone('common/iron-sword').moveTo(p);
  w.clone('common/beast-hide').moveTo(p);
  const g0 = p.gold;
  assert.match(strip(await c.cmd('sell 鐵劍')), /賣給霍鐵匠/);
  assert.ok(p.gold > g0);
  assert.match(strip(await c.cmd('sell 獸皮')), /不收/);
  goto(w, p, at('capital/armorer'));
  w.clone('common/cloth').moveTo(p);
  assert.match(strip(await c.cmd('sell cloth')), /賣給莫琳/, '有穿一件、背包一件時，賣掉沒穿的那件');
  assert.match(strip(await c.cmd('value 獸皮')), /不收/);
  goto(w, p, at('capital/apothecary'));
  w.clone('common/salve').moveTo(p);
  assert.match(strip(await c.cmd('sell salve')), /賣給白大夫/);
});

test('阿契努斯：在魔界玄都東北的裂隙後面，是首領', () => {
  const w = makeWorld();
  assert.equal(w.room('w-pili/xuandu-gate').exits.northeast, 'w-pili/dongli-rift');
  const a = w.protos.get('w-pili/achinus');
  assert.equal(a.name, '阿契努斯');
  assert.ok(a.flags.includes('boss'));
  assert.ok(w.room('w-pili/dongli-rift').livings().some((l) => l.protoId === 'w-pili/achinus'));
});

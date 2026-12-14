import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import LODGES from '../core/content/lodges.js';

const strip = (t) => t.replace(/\{[A-Z]+\}/g, '');

test('門派、寺廟、王宮附近都有休息處', () => {
  const w = makeWorld();
  const S = w.d.service;
  for (const id of Object.keys(LODGES)) {
    assert.ok(w.room(id), `${id} 存在`);
    assert.ok(S.canRestHere(w.room(id)), `${id} 可以休息`);
  }
  // 有師父坐鎮、沒有主動怪的房間，兩步內一定找得到休息處
  const near = (r) => {
    const seen = new Set([r.id]);
    let q = [r];
    for (let d = 0; d <= 2; d++) {
      if (q.some((x) => S.canRestHere(x))) return true;
      const n = [];
      for (const x of q) for (const to of Object.values(x.exits)) { const y = w.room(to); if (y && y.zone === r.zone && !seen.has(to)) seen.add(to), n.push(y); }
      q = n;
    }
    return false;
  };
  for (const r of w.rooms.values()) {
    const spawns = r.spawns || [];
    if (spawns.some((s) => (w.protos.get(s.id)?.flags || []).includes('aggressive'))) continue;
    if (!spawns.some((s) => w.protos.get(s.id)?.master)) continue;
    assert.ok(near(r), `${r.id} ${r.name} 附近沒有休息處`);
  }
});

test('在寺廟掛單：說法不同、照樣補滿', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-xiake/shaolin-gate');
  p.hp = 1;
  p.jing = 1;
  const t = strip(await c.cmd('rest'));
  assert.match(t, /少林寺山門旁的客堂/);
  assert.equal(p.hp, p.maxHp);
  assert.match(strip(await c.cmd('look')), /這裡可以：rest/);
});

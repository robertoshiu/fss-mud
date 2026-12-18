import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld } from './helpers.js';
import { DIR_VEC } from '../core/text.js';

const OPP = {
  north: 'south', south: 'north', east: 'west', west: 'east', up: 'down', down: 'up',
  northeast: 'southwest', southwest: 'northeast', northwest: 'southeast', southeast: 'northwest',
  enter: 'out', out: 'enter',
};

test('全地圖方向檢核：所有區域的出口雙向互逆、同層房間方向與地圖排版一致', () => {
  const w = makeWorld();
  const zones = [...w.zones.values()].filter((z) => z.rooms?.length);
  assert.equal(zones.length, 24, '24 個有房間的區域全部納入檢核（含費摩爾 fillmore、凡人修仙・人界篇）');
  const rooms = [...w.rooms.values()];
  assert.equal(rooms.length, 823, '823 個房間全部納入檢核（含全部新地圖、金庸補遺與凡人修仙人界篇）');

  // 1. 同一區域內的出口必須雙向互逆（方向相反、目標指回來）。
  // 2. 同樓層（z 相同）的出口，在地圖排版上的實際位移必須符合該方向。
  //    up/down 與跨樓層連結不在此限；因房間重疊而偏移的小數格（<1）允許。
  const badRecip = [];
  const badLayout = [];
  let checked = 0;
  for (const zone of zones) {
    const map = w.d.ui.zoneMap(zone.id);
    const by = new Map(map.rooms.map((r) => [r.id, r]));
    for (const r of rooms.filter((x) => x.zone === zone.id)) {
      for (const [dir, to] of Object.entries(r.exits || {})) {
        const t = w.room(to);
        assert.ok(t, `${r.id} 的 ${dir} 出口指向存在的房間 ${to}`);
        if (t.zone !== zone.id) continue;
        if (t.exits?.[OPP[dir]] !== r.id) {
          badRecip.push(`${r.id} --${dir}--> ${to}，但 ${to}.${OPP[dir]} = ${t.exits?.[OPP[dir]] || '(無)'}`);
        }
        const v = DIR_VEC[dir];
        const a = by.get(r.id);
        const b = by.get(to);
        if (!v || !a || !b || b.z !== a.z) continue;
        checked++;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const ok =
          (v[0] !== 0 ? Math.sign(dx) === Math.sign(v[0]) : Math.abs(dx) < 1) &&
          (v[1] !== 0 ? Math.sign(dy) === Math.sign(v[1]) : Math.abs(dy) < 1);
        if (!ok) badLayout.push(`${r.id} --${dir}--> ${to}：地圖位移 (${dx.toFixed(2)}, ${dy.toFixed(2)})，應往 ${dir}`);
      }
    }
  }
  assert.deepEqual(badRecip, [], '所有同區出口雙向互逆');
  assert.deepEqual(badLayout, [], '所有同層出口的方向與地圖排版一致');
  assert.ok(checked > 900, `已檢核 ${checked} 條同層方向`);
});

test('再戰江湖以外的地圖修正：異想世界御法宗外門鎮在武館東北（原誤為正東，導致影魔塔／封印之地連線全斜）', () => {
  const w = makeWorld();
  const p = w.room('w-dream/plaza');
  const c = w.room('w-dream/clock-town');
  const g = w.room('w-dream/castle-gate');
  const h = w.room('w-dream/castle-hall');
  const s = w.room('w-dream/star-desert');
  const r = w.room('w-dream/rift-edge');
  const m = w.room('w-dream/moon-lake');

  assert.equal(p.exits.northeast, 'w-dream/clock-town', '武館往東北到御法宗外門鎮');
  assert.equal(c.exits.southwest, 'w-dream/plaza', '外門鎮往西南回江津武館');
  assert.equal(p.exits.east, undefined, '武館不再誤把外門鎮放在正東');
  assert.equal(c.exits.west, undefined, '外門鎮不再誤把武館放在正西');
  assert.equal(p.desc.includes('東北邊為御法宗外門鎮'), true);
  assert.equal(c.desc.includes('武館東北邊'), true);
  assert.equal(c.desc.includes('西南回江津武館'), true);

  // 外門鎮往北到影魔塔下、往南到皇極藏書閣；影魔塔下往西回劍心堂、往南回外門鎮、往西北到封印之地。
  assert.equal(c.exits.north, 'w-dream/star-desert');
  assert.equal(c.exits.south, 'w-dream/library-gate');
  assert.equal(s.exits.west, 'w-dream/castle-hall');
  assert.equal(s.exits.south, 'w-dream/clock-town');
  assert.equal(s.exits.northwest, 'w-dream/rift-edge');
  assert.equal(h.exits.east, 'w-dream/star-desert');
  assert.equal(h.exits.south, 'w-dream/castle-gate');
  assert.equal(g.exits.north, 'w-dream/castle-hall');
  assert.equal(m.exits.east, 'w-dream/castle-hall');
  assert.equal(m.exits.northeast, 'w-dream/rift-edge');
  assert.equal(r.exits.southwest, 'w-dream/moon-lake');
  assert.equal(r.exits.southeast, 'w-dream/star-desert');

  // 任務提示的文字方向同步修正（往東北經外門鎮、往西南回武館）。
  const text = JSON.stringify([...w.d.story.lines.values()].map((l) => l.steps));
  assert.ok(text.includes('往東北經外門鎮'), '劇情提示已改為往東北經外門鎮');
  assert.ok(text.includes('往東北到御法宗') || text.includes('往西南回到江津武館前院'), '劇情提示仍保留正確的御法宗方向');
});

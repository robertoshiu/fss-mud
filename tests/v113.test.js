// v113：介面升級第四步——等角地圖。資料欄位、高度、投影與畫法、平面切換保留。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { makeWorld, newChar } from './helpers.js';
import { TERRAINS } from '../core/content/terrain.js';

const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const js = read('web/client.js');

// 假的 canvas：記下畫了什麼，順便抓壞值
function engine() {
  const calls = { image: 0, fill: 0, canvases: 0 };
  const bad = (a) => a.some((n) => typeof n === 'number' && !Number.isFinite(n));
  const ctx = () => new Proxy({}, {
    get: (t, k) => t[k] ?? ((...a) => {
      if (bad(a)) throw new Error(`${String(k)} 收到壞值 ${a}`);
      if (k === 'drawImage') calls.image++;
      if (k === 'fill') calls.fill++;
    }),
    set: (t, k, v) => { if (/undefined|NaN/.test(String(v))) throw new Error(`${String(k)}=${v}`); t[k] = v; return true; },
  });
  const canvas = () => { calls.canvases++; const g = ctx(); return { width: 0, height: 0, getContext: () => g }; };
  const box = { window: { devicePixelRatio: 2 }, document: { createElement: canvas } };
  vm.runInNewContext(read('web/isomap.js'), box);
  return { ISO: box.window.FSS_ISO, calls, canvas };
}
const sceneOfZone = (ISO, m, z = 0) => ISO.prepare(
  m.rooms.map((r) => ({ id: r.id, gx: r.x, gy: r.y, alt: r.alt, k: 1, terrain: r.terrain, prop: r.prop, style: r.style, faint: r.z !== z, lift: (r.z - z) * 1.9 })),
  m.rooms.flatMap((r) => Object.values(r.exits).filter((to) => r.id < to).map((to) => ({ a: r.id, b: to, dash: false }))),
);

test('v113：兩個版本每個區域的地圖資料都有地貌、風格與高度，原有欄位不變', () => {
  for (const edition of ['full', 'wuxia']) {
    const w = makeWorld({ edition });
    for (const z of w.zones.values()) {
      if (!z.rooms.length) continue;
      for (const r of w.d.ui.zoneMap(z.id).rooms) {
        assert.ok(TERRAINS.includes(r.terrain) && r.style && Number.isFinite(r.alt), r.id);
        assert.ok(r.alt >= -0.1 && r.alt <= 1.6, `${r.id} ${r.alt}`);
        for (const k of ['id', 'name', 'x', 'y', 'z', 'exits', 'danger', 'inn', 'safe', 'portal', 'hasShop']) assert.ok(k in r, k);
      }
    }
  }
});

test('v113：越往山裡越高，鎮上是平的，溪邊最低', () => {
  const w = makeWorld({ edition: 'wuxia' });
  const alt = Object.fromEntries(w.d.ui.zoneMap('liuxi').rooms.map((r) => [r.id.split('/')[1], r.alt]));
  for (const id of ['square', 'street', 'inn', 'station', 'field']) assert.equal(alt[id], 0, id);
  assert.ok(alt.creek < 0);
  assert.ok(alt.hill > 0 && alt.ridge > 0);
  assert.ok(alt.stockade > alt.gatehouse && alt.gatehouse > alt.ridge, JSON.stringify(alt));
});

test('v113：每個區域都畫得出來，沒有壞值；同一種地塊共用小圖', () => {
  const { ISO, calls, canvas } = engine();
  const w = makeWorld();
  assert.deepEqual([...ISO.terrains].sort(), [...TERRAINS].sort());
  const cv = canvas();
  for (const z of w.zones.values()) {
    if (!z.rooms.length) continue;
    const m = w.d.ui.zoneMap(z.id);
    for (const night of [false, true]) {
      calls.image = 0;
      const n = ISO.draw(cv, sceneOfZone(ISO, m, m.rooms[0].z), { cx: 0, cy: 0, scale: 0.05, w: 1000, h: 1000, night });
      assert.equal(n, m.rooms.length, z.id);
      assert.equal(calls.image, m.rooms.length, z.id);
    }
  }
  assert.ok(calls.canvases < 400, `小圖 ${calls.canvases} 張`);
  // 看不到的地塊不畫
  calls.image = 0;
  const big = sceneOfZone(ISO, w.d.ui.zoneMap('w-xiake'));
  ISO.draw(cv, big, { cx: 0, cy: 0, scale: 1.5, w: 360, h: 300, night: false });
  assert.ok(calls.image < 60, `只畫看得到的：${calls.image}`);
});

test('v113：投影與菱形點選範圍', () => {
  const { ISO } = engine();
  const P = (...a) => [...ISO.project(...a)];
  assert.deepEqual(P(0, 0), [0, 0]);
  const [ex, ey] = P(1, 0);
  const [nx, ny] = P(0, -1);
  assert.ok(ex > 0 && ey > 0 && nx > 0 && ny < 0, '東往右下、北往右上');
  assert.ok(P(0, 0, 1)[1] < 0, '越高越上面');
  // 相鄰地塊的菱形不重疊
  const a = [...ISO.diamond(0, 0)].map((p) => [...p]);
  assert.ok(a[1][0] * 2 < ex * 2 && a[2][1] * 2 < ey * 2);
});

test('v113：可以切回平面，點房間自動前往沿用原本的流程；拖曳只平移；兩個版本都打包進去', async () => {
  assert.match(js, /\['flat', 'solid'\]\.includes\(store\.get\('mapmode'\)\) \? store\.get\('mapmode'\) : 'iso'/); // 預設等角
  assert.match(js, /flat: '平面'/);
  assert.match(js, /act\(`travel \$\{id\}`, true\)/);
  assert.match(js, /translate3d\(\$\{tx/);
  for (const f of ['dist/fss-mud.html', 'dist/wuxia.html']) assert.ok(read(f).includes('window.FSS_ISO = {'), f);
  assert.match(read('server/http.js'), /'\/isomap\.js'/);
  const w = makeWorld({ edition: 'wuxia' });
  const c = await newChar(w);
  c.s.rateLimited = () => false;
  await c.cmd('travel liuxi/creek');
  for (let i = 0; i < 80 && c.player.travelling; i++) w.pulse();
  assert.equal(c.player.room().id, 'liuxi/creek');
});

// v112：介面升級第三步——2.5D 房景。每間房都有地貌、同一間房每次相同、不外連圖檔、可關閉。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { makeWorld, newChar } from './helpers.js';
import { TERRAINS, sceneOf } from '../core/content/terrain.js';

const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
function engine() {
  const box = { window: {} };
  vm.runInNewContext(read('web/scene.js'), box);
  return box.window.FSS_SCENE;
}
const noId = (s) => s.replace(/sky\d+/g, 'sky');

test('v112：兩個版本的每間房都有地貌，室外不會畫成屋內', () => {
  for (const edition of ['full', 'wuxia']) {
    const w = makeWorld({ edition });
    const count = {};
    for (const r of w.rooms.values()) {
      const s = sceneOf(r, w.zones.get(r.zone));
      assert.ok(TERRAINS.includes(s.terrain), `${r.id} ${s.terrain}`);
      assert.ok(['east', 'west', 'star'].includes(s.style), r.id);
      count[s.terrain] = (count[s.terrain] || 0) + 1;
    }
    assert.equal(Object.keys(count).length, TERRAINS.length, `${edition} 九種地貌都用得到：${JSON.stringify(count)}`);
  }
});

test('v112：容易判錯的房名', () => {
  const w = makeWorld();
  const x = makeWorld({ edition: 'wuxia' });
  const of = (world, name) => { const r = [...world.rooms.values()].find((q) => q.name === name); assert.ok(r, name); return sceneOf(r, world.zones.get(r.zone)).terrain; };
  for (const [name, t] of [['雲海斷崖', '山嶺'], ['晶石丘陵', '原野'], ['雪亭鎮・老榕樹廣場', '城街'], ['臨安武林廣場', '城街'], ['嵩山少林山門', '城街'], ['竹海迷徑', '竹林'], ['揚州・東關碼頭', '水畔'], ['騎士團機庫', '屋內'], ['萬界星門', '異域']]) assert.equal(of(w, name), t, name);
  for (const [name, t] of [['老柳樹下', '城街'], ['鎮東土路', '原野'], ['鎮西麥田', '原野'], ['柳溪邊', '水畔'], ['半山竹林', '竹林'], ['廢棄磚窯', '洞窟'], ['後山坡', '山嶺'], ['回春堂', '屋內']]) assert.equal(of(x, name), t, name);
});

test('v112：同一間房每次畫出來都一樣，不同房不一樣，內容沒有壞值或外部資源', () => {
  const S = engine();
  const w = makeWorld();
  const seen = new Map();
  const rooms = [...w.rooms.values()];
  rooms.forEach((r, i) => {
    const spec = { ...sceneOf(r, w.zones.get(r.zone)), hour: i % 12, weather: ['晴朗', '微風', '多雲', '細雨', '雷雨', '起霧'][i % 6], seed: r.id, lite: i % 5 === 0 };
    const a = noId(S.flat(spec, i % 2 === 0));
    assert.equal(a, noId(S.flat(spec, i % 2 === 0)), `${r.id} 兩次不同`);
    assert.doesNotMatch(a, /NaN|undefined|Infinity|null/, r.id);
    assert.doesNotMatch(a, /https?:|<image|<script|url\((?!#)/, r.id);
    assert.ok(a.length < 90_000, `${r.id} ${a.length}`);
    const key = JSON.stringify([spec.terrain, spec.prop, spec.style]);
    if (!seen.has(key)) seen.set(key, new Set());
    seen.get(key).add(noId(S.flat({ ...spec, hour: 6, weather: '晴朗', lite: false })));
  });
  // 同類的房至少九成五長得不一樣
  const total = [...seen.values()].reduce((n, s) => n + s.size, 0);
  assert.ok(total / rooms.length > 0.95, `${total}/${rooms.length}`);
});

test('v112：十二時辰、六種天氣、分層位移都有作用；每張圖的漸層代號不重複', () => {
  const S = engine();
  const base = { terrain: '山嶺', prop: '', style: 'east', weather: '晴朗', seed: 'x' };
  assert.ok(new Set(Array.from({ length: 12 }, (_, hour) => noId(S.flat({ ...base, hour })))).size === 12);
  assert.ok(new Set(['晴朗', '多雲', '細雨', '雷雨', '起霧'].map((weather) => noId(S.flat({ ...base, hour: 6, weather })))).size === 5);
  const depths = S.layers({ ...base, hour: 6 }).map(([, d]) => d);
  assert.ok(depths.length >= 4 && depths[0] === 0 && depths.every((d, i) => !i || d >= depths[i - 1]), depths.join());
  assert.notEqual(S.flat({ ...base, hour: 6 }).match(/id="(sky\d+)"/)[1], S.flat({ ...base, hour: 6 }).match(/id="(sky\d+)"/)[1]);
  const len = (o) => S.flat({ ...base, terrain: '竹林', prop: '竹', hour: 6, ...o }).length;
  assert.ok(len({ lite: true }) < len({ lite: false }) * 0.7, '精簡版要明顯變小');
});

test('v112：房間卡帶著地貌；客戶端可關閉、報讀模式不畫、太慢會自動精簡；兩個版本都打包進去', async () => {
  const w = makeWorld({ edition: 'wuxia' });
  const c = await newChar(w);
  assert.deepEqual(w.d.here.build(c.player).scene, { terrain: '屋內', prop: '店', style: 'east' });
  const js = read('web/client.js');
  assert.match(js, /sceneSet === 'off' \|\| S\.sr/);
  assert.match(js, /房景：關/);
  assert.match(js, /connection\?\.saveData/);
  assert.match(js, /> 33\.4/);
  for (const f of ['dist/fss-mud.html', 'dist/wuxia.html']) assert.ok(read(f).includes('window.FSS_SCENE = {'), f);
  assert.match(read('server/http.js'), /'\/scene\.js'/);
  assert.ok(fs.statSync(new URL('../web/scene.js', import.meta.url)).size < 48 * 1024);
});

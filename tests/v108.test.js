// v108：L140–459 練功區、凡人界靈獸棲地、練功房快速重生、等級帶內容密度。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto, until } from './helpers.js';
import { strip } from '../core/text.js';
import { GROUNDS, GROUND_ITEMS, GROUND_RESET, groundsFor } from '../core/content/training-grounds.js';
import { MAX_RESIDENTS } from '../core/content/fanren-lairs.js';

const WUXIA = ['w-eastern', 'w-jianghu', 'w-xiake', 'w-fengyun', 'w-xiuzhen'];
const roomsOf = (w, g) => [1, 2, 3, 4].map((i) => w.room(`${g.zone}/${g.key}-${i}`));

test('L100–459 每 20 級至少 12 隻練功怪、分在兩個以上世界；武俠世界自己就夠兩處', () => {
  const w = makeWorld();
  for (let lo = 100; lo < 460; lo += 20) {
    const mobs = [];
    for (const g of GROUNDS) for (const r of roomsOf(w, g)) for (const s of r.spawns) {
      const p = w.protos.get(s.id);
      if (p.level >= lo && p.level < lo + 20) mobs.push({ zone: r.zone, n: s.max, room: r.id });
    }
    assert.ok(mobs.reduce((a, m) => a + m.n, 0) >= 12, `L${lo}`);
    assert.ok(new Set(mobs.map((m) => m.zone)).size >= 2, `L${lo} 分在兩個以上世界`);
    assert.ok(new Set(mobs.filter((m) => WUXIA.includes(m.zone)).map((m) => m.room)).size >= 2, `L${lo} 武俠世界至少兩處`);
  }
});

test('練功區：接在既有死路後成環、描述寫出方向、細節可看、怪物名字不重複', () => {
  const w = makeWorld();
  const names = new Set();
  const all = [...w.protos.values()].filter((p) => p.kind === 'npc');
  for (const g of GROUNDS) {
    const rs = roomsOf(w, g);
    assert.ok(Object.values(w.room(`${g.zone}/${g.attach}`).exits).includes(rs[0].id), `${g.title} 接在 ${g.attach}`);
    assert.ok(w.room(`${g.zone}/${g.attach}`).desc.includes(g.rooms[0][0]), '原本的房間描述提到新路');
    rs.forEach((r, i) => {
      assert.ok(Object.keys(r.exits).length >= 2, `${r.name} 不是死路`);
      assert.ok(Object.values(r.exits).includes(rs[(i + 1) % 4].id), '四房成環');
      assert.ok(r.desc.length >= 60 && Object.keys(r.details).length >= 1);
      for (const s of r.spawns) {
        const p = w.protos.get(s.id);
        assert.ok(!names.has(p.name), p.name);
        names.add(p.name);
        assert.equal(all.filter((x) => x.name === p.name).length, 1, `${p.name} 全域唯一`);
      }
    });
  }
  assert.equal(names.size, 112);
});

test('練功房兩分鐘重生；打光後 hunt 會說還要多久，並指出其他世界同等級的練功區', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  for (const k of ['unarmed', 'dodge', 'parry', 'force']) p.skills[k] = 435; // 實力 150
  const room = w.room('w-xiake/wangwu-back-1');
  goto(w, p, room.id);
  assert.match(strip(await c.cmd('look')), /練功地，怪物兩分鐘/);
  for (const l of room.livings()) if (l !== p) w.removeLiving(l);
  assert.ok(w.respawnIn(room) <= GROUND_RESET);
  assert.ok(until(w, () => room.livings().filter((l) => l !== p && !l.sim).length >= 4, GROUND_RESET + 5), '兩分鐘內補滿');
  const t = strip(await c.cmd('hunt'));
  assert.match(t, /王屋後山獵場（140–219 級，就在這個世界/);
  assert.match(t, /風雪北麓（140–219 級，portal jianghu/);
  assert.ok(w.d.nav.resolve(p, '北麓・背風坡'), '可以 travel 房名');
});

test('groundsFor 指向等級相符的房間', () => {
  const w = makeWorld();
  for (const L of [100, 139, 140, 199, 260, 333, 459]) {
    const list = groundsFor(L);
    assert.ok(list.length >= (L < 140 ? 2 : 3), `L${L}`);
    for (const { room } of list) {
      const lv = w.room(room).spawns.map((s) => w.protos.get(s.id).level);
      assert.ok(Math.min(...lv) <= L + 6 && Math.max(...lv) >= L - 10, `${room} ${lv} vs ${L}`);
    }
  }
  assert.equal(groundsFor(50).length, 0);
});

test('銜接兵器：鞭、杖、法器、拳套在練氣期不再有超過 45 級的空窗；王都兵器舖買得到低階的', () => {
  const w = makeWorld();
  const I = w.d.items;
  for (const [z, items] of Object.entries(GROUND_ITEMS)) for (const id of Object.keys(items)) assert.ok(w.protos.has(`${z}/${id}`));
  for (const skill of ['whip', 'staff', 'spells', 'unarmed']) {
    const lv = [...w.protos.values()].filter((x) => x.kind === 'item' && x.weapon?.skill === skill).map((x) => I.reqLevel(w.clone(x.id))).filter((x) => x <= 230).sort((a, b) => a - b);
    for (let i = 1; i < lv.length; i++) assert.ok(lv[i] - lv[i - 1] <= 45, `${skill} ${lv[i - 1]}→${lv[i]}`);
  }
  const smith = [...w.protos.values()].find((p) => p.name === '霍鐵匠');
  for (const id of Object.keys(GROUND_ITEMS.capital)) assert.ok(smith.shop.sells.includes(id));
});

test('凡人界：每間房常駐角色不超過 8 個，棲地彼此相通，練功靈獸一隻都沒少', () => {
  const w = makeWorld();
  const rooms = w.zones.get('w-fanren-human').rooms;
  let wild = 0;
  for (const r of rooms) {
    const n = r.spawns.filter((s) => s.kind === 'npc').reduce((a, s) => a + s.max, 0);
    assert.ok(n <= MAX_RESIDENTS, `${r.name} 有 ${n} 個`);
    wild += r.spawns.filter((s) => /\/wild-\d+$/.test(s.id)).length;
  }
  assert.equal(wild, [...w.protos.keys()].filter((k) => /^w-fanren-human\/wild-\d+$/.test(k)).length);
  assert.equal(w.room('w-fanren-human/sea-1').exits.east, 'w-fanren-human/sea-2');
});

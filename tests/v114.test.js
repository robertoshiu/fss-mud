// v114：介面升級第五步——棋子與戰鬥。戰況面板只旁聽、不改規則；蓄力環和出手對得上。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { makeWorld, newChar } from './helpers.js';
import { PULSE_MS } from '../core/world.js';

const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const js = read('web/client.js');

async function arena(room, { panels = true, hp = 4000, edition = 'wuxia', seed } = {}) {
  const w = makeWorld({ edition, seed });
  const c = await newChar(w);
  c.s.rateLimited = () => false;
  c.conn.panels = panels;
  const p = c.player;
  p.moveTo(w.room(room));
  p.bonusHp = (p.bonusHp || 0) + hp;
  p.hp = p.maxHp;
  c.data.length = 0;
  const battles = () => c.data.filter((d) => d.type === 'battle').map((d) => d.obj);
  return { w, c, p, battles, last: () => battles().at(-1) };
}

test('v114：有沒有畫面，同一場戰鬥一字不差——戰況面板不影響規則與亂數', async () => {
  const run = async (panels) => {
    const { w, c, p } = await arena('liuxi/stockade', { panels, seed: 7 });
    c.clear();
    let text = await c.cmd('kill chief');
    for (let i = 0; i < 400; i++) {
      if (i % 40 === 5) text += await c.cmd('defend');
      c.clear();
      w.pulse();
      text += c.text();
    }
    return { text, hp: p.hp, exp: p.exp, foe: w.livings.size, next: w.rng.random() };
  };
  const [a, b] = [await run(true), await run(false)];
  assert.match(a.text, /蓄力|顫音/);
  assert.deepEqual(a, b);
});

test('v114：蓄力環的終點就是出手的那個脈衝，差距不超過 0.25 秒；被定住會往後延', async () => {
  let strikes = 0;
  let held = 0;
  for (let seed = 1; seed <= 6; seed++) {
    const { w, c, p } = await arena('liuxi/stockade', { seed, hp: 20000 });
    const boss = p.room().livings().find((l) => l.rank === 'boss');
    boss.hpMult = 900; // 打不完，才看得到很多次蓄力
    boss.hp = boss.maxHp;
    await c.cmd('kill chief');
    let due = null;
    for (let i = 0; i < 800; i++) {
      if (!p.isFighting()) break;
      const was = boss.charging;
      c.data.length = 0;
      w.pulse();
      const d = c.data.filter((x) => x.type === 'battle').at(-1)?.obj;
      const u = d?.foes?.[0]?.charging;
      if (was && !boss.charging) {
        assert.ok(Math.abs(w.pulses - due) * PULSE_MS <= 250, `差 ${w.pulses - due} 個脈衝`);
        assert.ok(d.fx.some((f) => f.special && f.to === `@${p.uid}`), '那一擊有標記');
        strikes++;
        due = null;
      } else if (boss.charging) {
        assert.ok(u || due, '開始蓄力就有環');
        if (u) due = w.pulses + u.left / PULSE_MS;
        if (!was && strikes % 3 === 2) { boss.busy = 3; held++; }
      }
    }
  }
  assert.ok(strikes >= 6 && held >= 1, `${strikes} 次出手、${held} 次被定住`);
});

test('v114：傷害數字等於真正扣掉的氣血；架起防禦有標記', async () => {
  const { w, c, p, last, battles } = await arena('liuxi/stockade', { hp: 9000 });
  await c.cmd('kill chief');
  assert.equal(last().me.kind, 'me');
  assert.equal(last().foes[0].kind, 'boss');
  let seen = 0;
  let guarded = 0;
  for (let i = 0; i < 300; i++) {
    if (i % 8 === 4) await c.cmd('defend');
    const before = p.hp;
    c.data.length = 0;
    w.pulse();
    const hits = battles().flatMap((d) => d.fx).filter((f) => f.kind === 'hit' && f.to === `@${p.uid}`);
    if (!hits.length) continue;
    seen++;
    if (hits.some((f) => f.guard)) guarded++;
    assert.equal(before - p.hp, hits.reduce((s, f) => s + f.dmg, 0));
  }
  assert.ok(seen > 5 && guarded > 0, `${seen}/${guarded}`);
});

test('v114：打倒對手與被打倒都會收場，狀態不會停在戰鬥中', async () => {
  const win = await arena('liuxi/stockade');
  const boss = win.p.room().livings().find((l) => l.rank === 'boss');
  await win.c.cmd('kill chief');
  boss.hp = 1;
  for (let i = 0; i < 200 && !boss.dead; i++) win.w.pulse();
  win.w.pulse();
  assert.equal(win.last().over, true);
  assert.ok(win.battles().some((d) => d.fx.some((f) => f.kind === 'down' && f.to === `@${boss.uid}`)));
  const lose = await arena('liuxi/stockade', { hp: 0 });
  await lose.c.cmd('kill chief');
  for (let i = 0; i < 400 && lose.p.isFighting(); i++) { lose.p.hp = Math.min(lose.p.hp, 1); lose.w.pulse(); }
  lose.w.pulse();
  assert.equal(lose.last().over, true);
  assert.equal(lose.c.data.filter((d) => d.type === 'vitals').at(-1).obj.fighting, false);
  const n = lose.battles().length;
  for (let i = 0; i < 20; i++) lose.w.pulse();
  assert.equal(lose.battles().length, n, '收場後不再送');
});

test('v114：沒有畫面的連線不送；同房的旁觀者收不到別人的戰鬥', async () => {
  const t = await arena('liuxi/stockade', { panels: false });
  await t.c.cmd('kill chief');
  for (let i = 0; i < 40; i++) t.w.pulse();
  assert.equal(t.battles().length, 0);
  const a = await arena('liuxi/stockade');
  const b = await newChar(a.w, 'watcher');
  b.conn.panels = true;
  b.player.moveTo(a.p.room());
  b.data.length = 0;
  await a.c.cmd('kill chief');
  for (let i = 0; i < 24; i++) a.w.pulse();
  assert.ok(a.battles().length > 1);
  assert.equal(b.data.filter((d) => d.type === 'battle').length, b.player.isFighting() ? 1 : 0);
});

test('v114：棋子畫得出每一種人，特殊字元有跳脫；兩個版本都打包進去', () => {
  const box = { window: {} };
  vm.runInNewContext(read('web/piece.js'), box);
  const P = box.window.FSS_PIECE;
  for (const k of ['me', 'folk', 'foe', 'beast', 'boss', 'player', 'sim']) {
    assert.ok(P.kinds.includes(k), k);
    assert.ok(!/undefined|NaN/.test(P.draw('寨', k)));
  }
  assert.match(P.draw('狼', 'beast'), /<polygon/);
  assert.ok(!P.draw('<', 'foe').includes('><<'));
  for (const f of ['dist/fss-mud.html', 'dist/wuxia.html']) assert.ok(read(f).includes('window.FSS_PIECE = {'), f);
  assert.match(read('server/http.js'), /'\/piece\.js'/);
  assert.match(js, /CALM\.matches \|\| !el\.animate/); // 減少動態時不晃動
  assert.match(read('web/client.css'), /steps\(8\)/); // 蓄力是資訊，減少動態時改成八格
});

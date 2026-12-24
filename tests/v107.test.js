// v107：P1 體檢修正——新手護持、公告分級、提示分階段、練功導航、裝備需求、勝算、星門門檻、名稱與管理工具、快捷列。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { makeWorld, newChar, makeClient, goto, until } from './helpers.js';
import { strip } from '../core/text.js';
import { GIFT_PRESETS } from '../core/session.js';
import { SIM_SECTS } from '../core/content/sims.js';
import { FAMILIES } from '../core/realms.js';

const mobIn = (w, p, id) => { const m = w.clone(id); m.moveTo(p.room()); return m; };

test('主線第一戰：四個預設配點與三組極端配點，依提示準備後都打得過', async () => {
  const gifts = [...GIFT_PRESETS.map((g) => g.gift.join(' ')), '30 10 30 10', '10 30 10 30', '10 10 30 30'];
  for (const g of GIFT_PRESETS) assert.equal(g.gift.reduce((a, b) => a + b, 0), 80);
  for (const gift of gifts) {
    let win = 0;
    for (let seed = 1; seed <= 5; seed++) {
      const w = makeWorld({ seed });
      const c = await newChar(w, 'tester', '測試者', gift);
      const p = c.player;
      goto(w, p, 'village/square');
      await c.cmd('ask 村長 about 墜落');
      await c.cmd('wield 劍');
      Object.assign(p.skills, { sword: 14, dodge: 8, parry: 6 });
      p.hp = p.maxHp;
      goto(w, p, 'village/crash-site');
      await c.cmd('kill beast');
      until(w, () => p.kills > 0 || p.deaths > 0, 180);
      if (p.kills > 0) win++;
    }
    assert.ok(win >= 4, `${gift}：5 場贏 ${win} 場`);
  }
});

test('新手護持只在星墜村、低經驗、面對低等怪時有效', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const C = w.d.combat;
  goto(w, p, 'village/woods');
  const boar = mobIn(w, p, 'village/wild-boar');
  assert.ok(C.noviceGuard(p, boar));
  const hp = p.hp;
  C.receiveDamage(p, 20, boar);
  assert.equal(p.hp, hp - 10, '傷害減半');
  p.exp = 1000;
  assert.ok(!C.noviceGuard(p, boar), '經驗滿 1000 就沒有了');
  p.exp = 0;
  goto(w, p, 'mountains/trail');
  assert.ok(!C.noviceGuard(p, mobIn(w, p, 'village/wild-boar')), '出了村子就沒有');
});

test('建角可以直接選預設；20 級前可免費重配一次天賦', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'preset', '預設客', '2');
  assert.deepEqual([c.player.attrs.str, c.player.attrs.int, c.player.attrs.con, c.player.attrs.dex], GIFT_PRESETS[1].gift);
  assert.match(await c.cmd('respec 30 30 30 30'), /用法/);
  assert.match(await c.cmd('respec 10 30 20 20'), /悟性 30/);
  assert.equal(c.player.attrs.int, 30);
  assert.match(await c.cmd('respec 20 20 20 20'), /只有一次/);
  const d = await newChar(w, 'veteran', '老江湖');
  for (const k of ['unarmed', 'dodge', 'parry', 'force']) d.player.skills[k] = 90;
  assert.match(await d.cmd('respec 20 20 20 20'), /只限 20 級以前/);
});

test('公告分級：模擬玩家陣亡預設不打擾，紀錄查得到；all／off 可調；戰鬥中收著、打完補報', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const s = w.d.sim.all()[0];
  const die = () => w.d.sim.onDeath(s, null, s.room());
  c.clear();
  die();
  assert.doesNotMatch(strip(c.text()), /江湖/);
  assert.match(strip(await c.cmd('news')), new RegExp(s.name), '紀錄留著');
  await c.cmd('set news all');
  c.clear();
  die();
  assert.match(strip(c.text()), new RegExp(`【江湖】.*${s.name}`));
  await c.cmd('set news off');
  c.clear();
  w.d.channel.news('別人的大事');
  assert.equal(c.text(), '');
  await c.cmd('set news important');
  // 戰鬥中收著
  goto(w, p, 'village/woods');
  const boar = mobIn(w, p, 'village/wild-boar');
  w.d.combat.startFight(p, boar);
  c.clear();
  w.d.channel.news('別人的大事');
  assert.doesNotMatch(strip(c.text()), /別人的大事/);
  w.d.channel.news(`${p.name}做了件大事`);
  assert.match(strip(c.text()), /做了件大事/, '自己的事立刻顯示');
  w.d.combat.stopAll(p);
  w.removeLiving(boar);
  w.advance(2);
  assert.match(strip(c.text()), /另有 1 則動態/);
  // 每分鐘最多三則
  c.clear();
  for (let i = 0; i < 6; i++) w.d.channel.news(`路人事件${i}`);
  assert.equal((strip(c.text()).match(/路人事件/g) || []).length, 3);
});

test('新手閒置 10 分鐘：看不到模擬玩家洗版，也沒有進階系統提示', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  assert.doesNotMatch(strip(c.text()), /系統總覽|靈氣/);
  c.clear();
  for (let i = 0; i < 10; i++) w.advance(60);
  const t = strip(c.text());
  assert.ok((t.match(/【江湖】/g) || []).length <= 3, t.slice(0, 300));
  assert.doesNotMatch(t, /【提示】【系統總覽】/);
});

test('系統介紹提示一次只說一則，其餘隔一分鐘再說', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  for (const k of ['unarmed', 'dodge', 'parry', 'force']) p.skills[k] = 200;
  c.clear();
  w.d.guide.tick(p);
  assert.equal((strip(c.text()).match(/【提示】/g) || []).length, 1);
  assert.ok(p.hintQueue.length >= 3);
  c.clear();
  w.advance(62);
  assert.equal((strip(c.text()).match(/【提示】/g) || []).length, 1);
});

test('練功導航：不會停在打光的房間；hunt go 走過去直接開打；全打光時說明多久重生', async () => {
  const w = makeWorld({ seed: 1 });
  const c = await newChar(w);
  const p = c.player;
  c.s.rateLimited = () => false;
  for (const k of ['sword', 'unarmed', 'dodge', 'parry', 'force']) p.skills[k] = 24;
  p.exp = 30000;
  goto(w, p, 'village/square');
  for (let i = 0; i < 8; i++) {
    p.hp = p.maxHp;
    const before = p.kills;
    await c.cmd('hunt go');
    until(w, () => p.kills > before || p.deaths > 0, 90);
    assert.equal(p.deaths, 0);
    assert.equal(p.kills, before + 1, `第 ${i + 1} 次有打到怪`);
    until(w, () => !p.isFighting(), 30);
  }
  // 把整顆星球適合的怪都清掉
  for (const l of [...w.livings]) if (l.protoId && !l.sim && !l.isPlayer && w.d.service.trainable(l.proto)) w.removeLiving(l);
  assert.match(strip(await c.cmd('travel 練功')), /打光了.*後重生/);
  goto(w, p, 'village/store');
  assert.match(strip(await c.cmd('kill')), /hunt go/);
});

test('裝備需求隨威力單調上升；練氣期每 30 級內都有更強的劍可換', () => {
  const w = makeWorld();
  const I = w.d.items;
  const swords = [...w.protos.values()].filter((x) => x.kind === 'item' && x.weapon?.skill === 'sword' && !x.req)
    .map((x) => ({ d: x.weapon.damage, lv: I.reqLevel(w.clone(x.id)), realm: I.reqRealm(w.clone(x.id)) })).sort((a, b) => a.d - b.d);
  for (let i = 1; i < swords.length; i++) assert.ok(swords[i].lv >= swords[i - 1].lv);
  for (const s of swords) if (s.lv < 230) assert.ok(s.realm <= 1, `${s.d} 傷害、${s.lv} 級的劍不該要築基`);
  let last = 0;
  for (let L = 20; L <= 228; L += 30) {
    const best = Math.max(...swords.filter((s) => s.lv <= L && s.realm <= (L < 28 ? 0 : 1)).map((s) => s.d));
    assert.ok(best > last, `L${L} 最佳劍 ${best} 要比前一階 ${last} 強`);
    last = best;
  }
});

test('勝算：沒裝備沒招式與整備完善差很多，且和實際對戰一致', async () => {
  const w = makeWorld({ seed: 9 });
  const c = await newChar(w);
  const p = c.player;
  const C = w.d.combat;
  const S = w.d.skills;
  goto(w, p, 'village/lane');
  const setup = (geared) => {
    for (const it of [...p.inv]) it.moveTo(null);
    p.equip = {};
    p.enabled = {};
    p.enabledSet = {};
    p.realm = 1;
    p.maxNeiliBase = 800;
    const sk = geared ? 60 : 180; // 兩種配法的等級都是 65，差別在有沒有裝備、門派武功與絕招
    p.skills = { force: sk, dodge: sk, parry: sk, sword: sk, unarmed: sk };
    if (geared) {
      for (const [id, d] of Object.entries(S.defs).filter(([, x]) => x.family === 'knight')) for (const cat of d.cats) if (['force', 'dodge', 'parry', 'sword'].includes(cat)) { p.skills[id] = sk; S.enableAdd(p, cat, id); }
      const fit = [...w.protos.values()].filter((x) => x.kind === 'item' && (x.weapon?.skill === 'sword' || x.armor) && w.d.items.reqLevel(w.clone(x.id)) <= 80);
      for (const slot of ['weapon', 'head', 'body', 'hands', 'feet', 'accessory']) {
        const best = fit.filter((x) => (slot === 'weapon' ? x.weapon : x.armor?.slot === slot)).sort((a, b) => (slot === 'weapon' ? b.weapon.damage - a.weapon.damage : b.armor.ac - a.armor.ac))[0];
        const it = w.clone(best.id);
        it.moveTo(p);
        it.equipped = slot;
        p.equip[slot] = it;
      }
    }
  };
  const fight = () => {
    let win = 0;
    for (let i = 0; i < 12; i++) {
      Object.assign(p, { hp: p.maxHp, neili: p.maxNeili, unconscious: 0, busy: 0, ghost: false, rematch: {}, lostTo: {}, cooldowns: {}, level: null });
      if (p.room().id !== 'village/lane') p.moveTo(w.room('village/lane'));
      const m = mobIn(w, p, 'abyss/nanite-swarm');
      C.startFight(p, m, 'kill');
      for (let r = 0; r < 120 && !m.dead && !p.ghost; r++) {
        w.pulses += 8;
        w.d.life.heartBeat(p);
        if (!m.dead) w.d.life.heartBeat(m);
      }
      if (m.dead) win++;
      else w.removeLiving(m);
    }
    return win / 12;
  };
  assert.ok(w.protos.has('abyss/nanite-swarm'));
  setup(false);
  const bare = C.winChance(p, w.d.service.huntDummy(w.protos.get('abyss/nanite-swarm')));
  const real = fight();
  assert.ok(Math.abs(bare - real) < 0.4, `裸裝估 ${bare.toFixed(2)}、實際 ${real.toFixed(2)}`);
  setup(true);
  Object.assign(p, { ghost: false, hp: p.maxHp, neili: p.maxNeili });
  p.moveTo(w.room('village/lane'));
  const geared = C.winChance(p, w.d.service.huntDummy(w.protos.get('abyss/nanite-swarm')));
  assert.ok(geared > 0.85 && fight() > 0.8, `整備估 ${geared.toFixed(2)}`);
  assert.ok(geared - bare > 0.3, '裝備與武功會反映在勝算上');
  assert.match(C.winText(p, w.d.service.huntDummy(w.protos.get('abyss/nanite-swarm'))), /必勝|有利/);
});

test('估計勝算不會動到世界亂數', async () => {
  const w = makeWorld({ seed: 4 });
  const c = await newChar(w);
  const v = makeWorld({ seed: 4 });
  await newChar(v);
  for (const m of [...w.livings].filter((l) => l.level && !l.isPlayer).slice(0, 30)) w.d.combat.winChance(c.player, m);
  assert.equal(w.rng.random(), v.rng.random());
});

test('星門：清單依實力標示並附高階區間；實力差太多要輸入兩次', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  goto(w, c.player, 'gate/hall');
  const list = strip(await c.cmd('portal'));
  assert.match(list, /fengyun.*主線 45–85，高階 \d+–\d+（\d+ 位）/);
  assert.match(list, /危險.*fanren/);
  assert.match(strip(await c.cmd('portal kok')), /⚠.*建議 50–95 級/);
  assert.equal(c.player.room().id, 'gate/hall');
  await c.cmd('portal kok');
  assert.equal(c.player.room().zone, 'w-kok');
});

test('名字：不能和其他玩家（含離線）或 NPC、模擬玩家同名', async () => {
  const w = makeWorld();
  const a = await newChar(w, 'first', '阿寬');
  await w.d.login.quit(a.player);
  const c = makeClient(w);
  for (const l of ['second', 'y', 'abcde', 'abcde']) await c.cmd(l);
  assert.match(await c.cmd('韓立'), /人物的名字/);
  assert.match(await c.cmd(w.d.sim.all()[0].name), /人物的名字/);
  assert.match(await c.cmd('阿寬'), /已經有人用了/);
  assert.match(await c.cmd('阿寬二'), /性別/);
});

test('封鎖、限流、檢舉、禁言、踢出、停權', async () => {
  const w = makeWorld();
  const a = await newChar(w, 'alice', '阿一');
  const b = await newChar(w, 'bobby', '阿二');
  const z = await newChar(w, 'wizard', '阿三');
  z.player.wiz = 5;
  await b.cmd('ignore alice');
  b.clear();
  assert.match(await a.cmd('tell bobby 你好'), /不想收到/);
  await a.cmd('chat 大家好');
  assert.equal(b.text(), '');
  assert.match(z.text(), /大家好/);
  assert.match(await a.cmd('chat 大家好'), /剛剛才說過/);
  for (let i = 0; i < 4; i++) await a.cmd(`chat 訊息${i}`);
  assert.match(await a.cmd('chat 再一則'), /說得太快/);
  assert.match(await b.cmd('report alice 洗版'), /記錄下來/);
  assert.match(await z.cmd('reports'), /bobby → alice/);
  assert.match(await z.cmd('mute alice 10 洗版'), /禁言 10 分鐘/);
  w.advance(60);
  assert.match(strip(await a.cmd('chat 放我出去')), /禁言中/);
  await z.cmd('unmute alice');
  assert.doesNotMatch(strip(await a.cmd('chat 放我出去')), /禁言中/);
  assert.equal(await b.cmd('kick alice 不順眼'), strip(await b.cmd('nosuchcmd')).slice(0, 0) || '什麼？\n', '一般玩家用不了');
  assert.match(await z.cmd('ban alice 60 屢勸不聽'), /停權 60 分鐘/);
  assert.ok(!w.players.has('alice'), '停權會請離');
  const again = makeClient(w);
  assert.match(strip(await again.cmd('alice')), /停權中/);
  assert.match(await z.cmd('audit'), /ban/);
  assert.match(await z.cmd('ban wizard 5 測試'), /對象不正確/);
});

test('登入失敗：同一來源連錯五次開始延遲，不影響別的來源', async () => {
  const w = makeWorld();
  const a = await newChar(w, 'target', '目標人');
  await w.d.login.quit(a.player);
  const tryLogin = async (ip, pw) => { const c = makeClient(w); c.conn.ip = ip; await c.cmd('target'); return strip(await c.cmd(pw)); };
  for (let i = 0; i < 5; i++) assert.match(await tryLogin('1.1.1.1', 'wrong'), /密碼錯誤/);
  assert.match(await tryLogin('1.1.1.1', 'abcde'), /請 \d+ 秒後再試/);
  assert.match(await tryLogin('2.2.2.2', 'abcde'), /歡迎回到/);
});

test('說明與實作一致：死亡、境界等級、門派與模擬玩家數量、已開放的系統', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const H = w.content.help;
  assert.match(H.combat, /死亡沒有懲罰/);
  assert.match(H.realm, /築基：等級 229/);
  assert.match(H.family, new RegExp(`${Object.keys(FAMILIES).length} 個師門`));
  assert.match(H.index, new RegExp(`${Object.keys(FAMILIES).length} 個師門`));
  const sims = SIM_SECTS.reduce((n, s) => n + s.members.length, 0);
  assert.ok(w.d.guide.hints.ranking.includes(`${sims} 模擬玩家`));
  // 標示「尚未開放」的系統不能有同名指令
  for (const f of w.d.guide.plannedFeatures) assert.ok(!w.cmds.has(f.id) || w.cmds.get(f.id).level > 0, `${f.id} 已經有指令，不該標成尚未開放`);
  assert.doesNotMatch(strip(await c.cmd('features alchemy')), /尚未開放/);
});

test('手機主快捷列只有五顆，情境欄位由伺服器提供', async () => {
  const html = fs.readFileSync(new URL('../web/client.html', import.meta.url), 'utf8');
  const nav = html.slice(html.indexOf('id="chips"'), html.indexOf('</nav>', html.indexOf('id="chips"')));
  assert.equal((nav.match(/<button/g) || []).length, 5);
  const w = makeWorld();
  const c = await newChar(w);
  const room = c.data.filter((d) => d.type === 'room').at(-1).obj;
  assert.ok(room.can.includes('rest'));
  assert.equal(c.data.filter((d) => d.type === 'vitals').at(-1).obj.ghost, false);
});

test('WebSocket：定期 ping；有回應就保持，三個週期沒動靜就斷線', async () => {
  const net = await import('node:net');
  const { wrapSocket, encodeMaskedFrame } = await import('../server/ws.js');
  const closed = [];
  let n = 0;
  const server = net.createServer((s) => { const id = n++; wrapSocket(s, { pingMs: 30, onClose: () => closed.push(id) }); });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();
  const connect = () => new Promise((r) => { const s = net.connect(port, '127.0.0.1', () => r(s)); s.on('error', () => {}); });
  const alive = await connect();
  let pings = 0;
  alive.on('data', (b) => { if (b[0] === 0x89) { pings++; alive.write(encodeMaskedFrame('', 0xa)); } });
  await new Promise((r) => setTimeout(r, 20));
  const silent = await connect();
  silent.resume();
  await new Promise((r) => setTimeout(r, 300));
  assert.deepEqual(closed, [1], '只有不回應的那條被斷線');
  assert.ok(pings >= 3);
  alive.destroy();
  silent.destroy();
  await new Promise((r) => server.close(r));
});

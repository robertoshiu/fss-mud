// v105：稽核修復（玄冥二老生成點、任務道具保護、獎勵物品前綴、heal 指令、onBreakthrough 同步、http 防呆、前端適配）。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import net from 'node:net';
import { makeWorld, newChar, goto } from './helpers.js';
import { strip } from '../core/text.js';
import { startHttp } from '../server/http.js';

const makeFatimaPlayer = async (w, id, name) => {
  const c = await newChar(w, id, name);
  const p = c.player;
  p.fatima = { template: 'iris', name: '依絲特', affinity: 10, level: 1, exp: 0, energy: 100, code: 'V105' };
  w.d.fatima.spawn(p);
  return { c, p };
};

function rawRequest(port, text) {
  return new Promise((resolve, reject) => {
    const s = net.connect(port, '127.0.0.1', () => s.write(text));
    let buf = '';
    s.on('data', (d) => { buf += d.toString('utf8'); });
    s.on('end', () => resolve(buf));
    s.on('error', reject);
    setTimeout(() => { s.destroy(); resolve(buf); }, 1500).unref();
  });
}

test('倚天主線第 5 步：玄冥二老生成在光明頂總壇，切磋可推進劇情', async () => {
  const w = makeWorld();
  const room = w.room('w-xiake/guangming-altar');
  assert.ok(room.spawns.some((s) => s.id === 'w-xiake/xuanming-erlao'), '總壇 spawn 玄冥二老');
  assert.equal(w.d.nav.spawnRoomOf('w-xiake/xuanming-erlao'), 'w-xiake/guangming-altar', '導航找得到玄冥二老');
  const line = w.d.story.lines.get('w-xiake-yitian');
  const step = line.steps[4];
  assert.equal(step.goal.type, 'duel');
  assert.equal(step.goal.target, 'w-xiake/xuanming-erlao');
  assert.deepEqual(w.validate(), []);

  const c = await newChar(w, 'vyitian', '倚天測試');
  const p = c.player;
  p.quests.lines['w-xiake-yitian'] = { step: 4, n: 0 };
  const npc = w.clone('w-xiake/xuanming-erlao');
  npc.moveTo(p.room());
  assert.equal(w.d.story.onSparWin(p, npc), true, '切磋勝利推進第 5 步');
  assert.ok((p.quests.lines['w-xiake-yitian'].step || 0) > 4 || p.quests.lines['w-xiake-yitian'].n >= 1, '玄冥二老步驟已推進');
});

test('任務道具保護：不能當法提瑪禮物、模擬玩家不收、不能轉交其他玩家', async () => {
  const w = makeWorld();
  const { p } = await makeFatimaPlayer(w, 'vqprotect', '任務道具');
  const questItem = [...w.protos.values()].find((x) => x.flags?.includes('quest') && !x.weapon && !x.armor && x.kind === 'item');
  assert.ok(questItem, '有任務道具原型');
  const it = w.clone(questItem.id);
  it.moveTo(p);
  const text = [];
  p.tell = (t) => text.push(t);
  const affinity0 = p.fatima.affinity;
  w.d.fatima.gift(p, it);
  assert.equal(it.env, p, '任務道具沒有被法提瑪吃掉');
  assert.equal(p.fatima.affinity, affinity0, '好感度未增加');
  assert.ok(text.some((t) => t.includes('任務物品')), '提示任務物品不能送人');

  // 模擬玩家：帶 quest 旗標的裝備不收
  const questGear = w.clone('w-fengyun/sword-tassel');
  assert.ok(questGear.has('quest'), '測試物品有 quest 旗標');
  questGear.moveTo(p);
  const sim = w.d.sim.all()[0];
  assert.ok(sim, '有模擬玩家');
  assert.equal(w.d.sim.giveGear(p, sim, questGear), false, '模擬玩家拒收任務裝備');
  assert.equal(questGear.env, p, '任務裝備仍在玩家身上');

  // 其他玩家：give 被擋下
  const c1 = await newChar(w, 'vgiver', '送禮者');
  const c2 = await newChar(w, 'vtaker', '收禮者');
  const p1 = c1.player;
  const p2 = c2.player;
  goto(w, p1, 'w-xiake/hangzhou-westlake');
  goto(w, p2, 'w-xiake/hangzhou-westlake');
  const q2 = w.clone(questItem.id);
  q2.moveTo(p1);
  const out = strip(await c1.cmd(`give ${q2.name} to ${p2.name}`));
  assert.match(out, /任務物品，不能交給別人/);
  assert.equal(q2.env, p1, '任務道具仍在原玩家身上');
  assert.ok(!p2.inv.includes(q2));
});

test('書劍恩仇錄／鴛鴦刀第 5 步獎勵不再雙重前綴，全部獎勵物品存在', () => {
  const w = makeWorld();
  for (const id of ['w-xiake-shujian', 'w-xiake-yuanyang']) {
    const line = w.d.story.lines.get(id);
    assert.ok(line, `${id} 存在`);
    const step = line.steps[4];
    assert.ok(step.reward.items.includes('common/neili-pill'), `${id} 第 5 步獎勵含 common/neili-pill`);
    for (const it of step.reward.items) assert.ok(w.protos.has(it), `${id} 第 5 步獎勵 ${it} 存在`);
  }
});

test('eat best：自動服下背包中療傷效果最好的丹藥', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vheal', '療傷測試');
  const p = c.player;
  p.hp = Math.max(1, Math.floor(p.maxHp / 4));
  const salve = w.clone('common/salve');
  const strong = w.clone('w-xiake/jiuhua-pill');
  assert.ok(salve.pill?.amount < strong.pill?.amount, '九花玉露丸比金創藥有效');
  salve.moveTo(p);
  strong.moveTo(p);
  const hpBefore = p.hp;
  const out = strip(await c.cmd('eat best'));
  assert.match(out, /九花玉露丸/);
  assert.equal(p.hp, Math.min(p.maxHp, hpBefore + strong.pill.amount), '服下較強丹藥');
  assert.equal(salve.env, p, '較弱的金創藥保留');
  assert.equal(strong.env, null, '較強丹藥已服用');

  salve.moveTo(null);
  p.hp = Math.max(1, p.hp - 20);
  c.clear();
  assert.match(strip(await c.cmd('eat best')), /沒有療傷丹藥/);
  salve.moveTo(p);
  c.clear();
  p.hp = p.maxHp;
  assert.match(strip(await c.cmd('eat best')), /氣血已經滿了/);
  assert.equal(salve.env, p, '滿血時不浪費丹藥');
});

test('onBreakthrough：補齊經驗、推播狀態面板', () => {
  const w = makeWorld();
  const L = w.d.leveling;
  const p = { isPlayer: true, world: w, id: 'vbt', skills: {}, exp: 0, level: 1108, tell() {} };
  L.ensure(p);
  let sent = 0;
  const orig = w.d.login.sendVitals;
  w.d.login.sendVitals = () => { sent++; };
  try {
    const r = L.onBreakthrough(p);
    assert.equal(r.to, 1110);
    assert.equal(p.level, 1110);
    assert.ok(p.exp >= L.expForCap(p, 1110), `經驗補齊至 L1110（${p.exp}）`);
    assert.equal(sent, 1, '推送狀態面板');
  } finally {
    w.d.login.sendVitals = orig;
  }
});

test('單機 BrowserStorage：localStorage 配額不足時給出友善錯誤訊息', async () => {
  const { BrowserStorage } = await import('../web/local.js');
  const store = new BrowserStorage();
  store.persistent = true;
  const prev = globalThis.localStorage;
  globalThis.localStorage = {
    getItem: () => null,
    setItem: () => { const e = new Error('quota'); e.name = 'QuotaExceededError'; throw e; },
    removeItem: () => {},
  };
  try {
    await assert.rejects(() => store.savePlayer('quota-test', { id: 'quota-test' }), /儲存空間不足/);
    await assert.rejects(() => store.saveState({ epoch: 1 }), /儲存空間不足/);
  } finally {
    if (prev === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = prev;
  }
});

test('http：畸形請求路徑回 400 不崩潰；正常靜態頁可取得', async () => {
  const w = makeWorld();
  const srv = startHttp(w, { port: 0, host: '127.0.0.1' }, () => {});
  await new Promise((res) => srv.once('listening', res));
  const port = srv.address().port;
  try {
    const bad = await rawRequest(port, 'GET //[ HTTP/1.1\r\nHost: x\r\nConnection: close\r\n\r\n');
    assert.match(bad, /400/);
    const ok = await rawRequest(port, 'GET / HTTP/1.1\r\nHost: x\r\nConnection: close\r\n\r\n');
    assert.match(ok, /200/);
    assert.match(ok, /星團群俠錄/);
  } finally {
    await new Promise((res) => srv.close(res));
  }
});

test('前端適配：戰鬥療傷按鈕改走 heal、頂欄存檔鈕縮短、快捷列有滑動漸層提示', () => {
  const root = new URL('../', import.meta.url);
  const html = fs.readFileSync(new URL('web/client.html', root), 'utf8');
  const css = fs.readFileSync(new URL('web/client.css', root), 'utf8');
  const js = fs.readFileSync(new URL('web/client.js', root), 'utf8');
  assert.match(html, /data-cmd="eat best"/);
  assert.ok(!/data-cmd="eat salve"/.test(html), '不再寫死 eat salve');
  assert.match(html, /id="save-export"[^>]*>匯出<\/button>/);
  assert.match(html, /id="save-import"[^>]*>匯入<\/button>/);
  assert.match(css, /\.chips\.fade-r/);
  assert.match(css, /\.chips\.fade-l\.fade-r/);
  assert.match(js, /function updateChipsFade/);
  assert.match(js, /box\.innerHTML = shown\.map/, '招式列只在招式清單變動時重建');
  assert.ok(!/key = `\$\{performCat\}\|\$\{JSON\.stringify\(performs\)\}/.test(js), '不再用每秒變動的冷卻秒數當快取鍵');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, makeClient, newChar, goto, until } from './helpers.js';
import { cnum, width, toAnsi, pad, strip } from '../core/text.js';
import { expandAlias } from '../core/parser.js';

test('文字工具：中文數字、寬度、色碼', () => {
  assert.equal(cnum(0), '零');
  assert.equal(cnum(15), '十五');
  assert.equal(cnum(2988), '二千九百八十八');
  assert.equal(cnum(105), '一百零五');
  assert.equal(cnum(10000), '一萬');
  assert.equal(width('星團abc'), 7);
  assert.equal(width('{HIR}紅{NOR}'), 2);
  assert.equal(pad('星', 4) + '|', '星  |');
  assert.equal(toAnsi('{HIR}x{NOR}'), '\x1b[0;1;31mx\x1b[0m');
  assert.equal(strip('{HIY}金{NOR}色'), '金色');
});

test('世界載入：所有參照都解析得到', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), []);
  assert.ok(w.rooms.size >= 70, `房間數 ${w.rooms.size}`);
  for (const id of ['village/clinic', 'village/temple', 'capital/fatima-workshop', 'capital/hangar', 'wilds/battlefield', 'ruins/core', 'ghost/gate']) {
    assert.ok(w.room(id), `缺少 ${id}`);
  }
});

test('建角：天賦、出身、初始物品、出生在診所', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  assert.ok(p, '角色建立失敗');
  assert.equal(p.name, '測試者');
  assert.deepEqual([p.attrs.str, p.attrs.int, p.attrs.con, p.attrs.dex], [20, 20, 20, 20]);
  assert.equal(p.skills.force, 5);
  assert.equal(p.room().id, 'village/clinic');
  assert.ok(p.inv.some((o) => o.protoId === 'village/crystal-shard'));
  assert.equal(p.equip.body?.protoId, 'common/cloth');
  assert.ok(await w.storage.loadPlayer('tester'));
});

test('建角拒絕不合法的天賦', async () => {
  const w = makeWorld();
  const c = makeClient(w);
  await c.cmd('bad');
  await c.cmd('y');
  await c.cmd('abcde');
  await c.cmd('abcde');
  await c.cmd('壞人');
  await c.cmd('1');
  const t = await c.cmd('30 30 30 30');
  assert.match(t, /格式不對/);
});

test('移動、觀察、別名、地圖', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  let t = await c.cmd('n');
  assert.match(t, /村中廣場/);
  t = await c.cmd('look 井');
  assert.match(t, /井水/);
  await c.cmd('alias gg go $1');
  t = await c.cmd('gg north');
  assert.match(t, /村北石板路/);
  assert.deepEqual(expandAlias({ aliases: { k: 'kill $1;say 看招' } }, 'k boar'), ['kill boar', 'say 看招']);
  t = await c.cmd('map');
  assert.match(t, /附近地圖/);
  t = await c.cmd('xyzzy');
  assert.match(t, /什麼/);
});

test('主線第 1 步：問村長墜落的事', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  await c.cmd('n');
  const t = await c.cmd('ask elder about 墜落');
  assert.match(t, /主線任務「醒來」完成/);
  assert.equal(c.player.quests.main.step, 1);
  assert.ok(c.player.inv.some((o) => o.protoId === 'common/wooden-sword'));
  assert.equal(c.player.exp, 200);
});

test('學習基本功：消耗潛能與精神，等級上升', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.pot = 50;
  goto(w, p, 'village/training-ground');
  const t = await c.cmd('learn trainer sword 10');
  assert.match(t, /請教了 \d+ 次/);
  assert.ok(p.skills.sword >= 5, `劍法 ${p.skills.sword}`);
  assert.ok(p.pot < 50);
  assert.ok(p.skills.sword <= w.d.skills.cap(p));
});

test('技能上限公式', () => {
  const w = makeWorld();
  const S = w.d.skills;
  const fake = { exp: 0, attrs: { int: 20 }, realm: 0 };
  assert.equal(S.cap(fake), 10);
  fake.exp = 2700;
  assert.equal(S.cap(fake), 30);
  fake.attrs.int = 30;
  assert.equal(S.cap(fake), 33);
});

test('打坐提升內力上限，且不超過內功有效等級×10', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.skills.force = 20;
  p.hp = p.maxHp;
  await c.cmd('dazuo 60');
  w.advance(5);
  assert.ok(p.maxNeili > 0, '內力上限沒有提升');
  assert.ok(p.maxNeili <= 100);
  p.maxNeili = 100;
  p.neili = 100;
  p.hp = p.maxHp;
  await c.cmd('dazuo 60');
  w.advance(5);
  assert.equal(p.maxNeili, 100);
});

test('戰鬥判定比例合理（固定種子）', () => {
  const w = makeWorld({ seed: 7 });
  const a = w.clone('village/wild-boar');
  const b = w.clone('village/wild-boar');
  const room = w.room('village/woods');
  a.moveTo(room);
  b.moveTo(room);
  const count = { hit: 0, dodge: 0, parry: 0 };
  for (let i = 0; i < 2000; i++) {
    b.hp = 99999;
    const r = w.d.combat.attack(a, b);
    count[r.result]++;
  }
  const hitRate = count.hit / 2000;
  assert.ok(hitRate > 0.4 && hitRate < 0.8, `命中率 ${hitRate}`);
  assert.ok(count.dodge > 0 && count.parry > 0);
});

test('主線第 2 步：擊倒晶化野獸', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.quests.main.step = 1;
  p.skills.sword = 40;
  p.skills.dodge = 30;
  p.skills.parry = 30;
  const sw = w.clone('common/iron-sword');
  sw.moveTo(p);
  await c.cmd('wield sword');
  assert.equal(p.equip.weapon, sw);
  goto(w, p, 'village/crash-site');
  const beast = p.room().livings().find((l) => l.protoId === 'village/crystal-beast');
  assert.ok(beast, '墜落地點沒有晶化野獸');
  await c.cmd('kill beast');
  assert.ok(until(w, () => beast.dead || p.ghost, 300), '戰鬥沒有結束');
  assert.ok(beast.dead, '玩家打輸了');
  assert.equal(p.quests.main.step, 2);
  assert.ok(p.room().inv.some((o) => o.type === 'corpse'));
  const t = await c.cmd('get all from corpse');
  assert.match(t, /晶塊|星團幣|沒有東西/);
});

test('死亡、虛數迴廊、復活：不扣東西反而補償', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.exp = 500;
  goto(w, p, 'village/woods');
  w.d.combat.die(p, null);
  assert.ok(p.ghost);
  assert.equal(p.room().id, 'ghost/entry');
  assert.equal(p.exp, 510, '死亡不扣經驗，反而加上原本會扣的 2%');
  await c.cmd('n');
  await c.cmd('n');
  await c.cmd('n');
  assert.equal(p.room().id, 'ghost/gate');
  await c.cmd('out');
  assert.equal(p.ghost, false);
  assert.equal(p.room().id, 'village/temple');
  assert.equal(p.hp, p.maxHp, '復活時氣血全滿');
  p.exp = 10000;
  w.d.combat.die(p, null);
  assert.equal(p.exp, 10200);
});

test('存檔往返：登出再登入資料一致', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.exp = 1234;
  p.skills.sword = 12;
  p.gold = 777;
  goto(w, p, 'village/square');
  await c.cmd('quit');
  assert.equal(w.players.size, 0);
  const c2 = makeClient(w);
  await c2.cmd('tester');
  await c2.cmd('abcde');
  const q = c2.player;
  assert.ok(q, '登入失敗');
  assert.equal(q.exp, 1234);
  assert.equal(q.skills.sword, 12);
  assert.equal(q.gold, 777);
  assert.equal(q.room().id, 'village/square');
  assert.ok(q.inv.some((o) => o.protoId === 'village/crystal-shard'));
});

test('密碼錯誤三次斷線', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  await c.cmd('quit');
  const c2 = makeClient(w);
  await c2.cmd('tester');
  await c2.cmd('wrong1');
  await c2.cmd('wrong2');
  await c2.cmd('wrong3');
  assert.ok(c2.conn.closed);
});

test('重複登入會接管原角色', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const c2 = makeClient(w);
  await c2.cmd('tester');
  await c2.cmd('abcde');
  assert.equal(c2.player, p);
  assert.equal(p.session, c2.s);
  assert.ok(c.conn.closed);
  assert.equal(w.players.size, 1);
});

test('買賣與錢莊', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'village/store');
  const gold = p.gold;
  let t = await c.cmd('buy bread 2');
  assert.match(t, /買下/);
  assert.equal(p.gold, gold - 10);
  t = await c.cmd('list');
  assert.match(t, /麵包/);
  goto(w, p, 'capital/bank');
  await c.cmd('deposit 50');
  assert.equal(p.bank, 50);
  await c.cmd('withdraw 20');
  assert.equal(p.bank, 30);
});

test('emote 與頻道', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const c2 = await newChar(w, 'friend', '好友');
  goto(w, c2.player, 'village/clinic');
  let t = await c.cmd('smile friend');
  assert.match(t, /你對著好友微微一笑/);
  assert.match(c2.text(), /測試者對著你微微一笑/);
  c2.clear();
  await c.cmd('chat 大家好');
  assert.match(c2.text(), /【閒聊】測試者\(tester\)：大家好/);
  c2.clear();
  await c.cmd('rumor 天照陛下其實很溫柔');
  assert.match(c2.text(), /【謠言】某人：/);
  assert.doesNotMatch(c2.text(), /測試者/);
});

test('可點擊連結：房間裡的出口與人物、玩家輸入不能夾帶連結', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'village/square');
  c.clear();
  w.d.move.look(p);
  const raw = c.out.join('');
  assert.match(raw, /\{LINK=north\|dir\}north\{\/LINK\}/);
  assert.match(raw, /\{LINK=look elder\|npc\}穆爾\(Elder\)\{\/LINK\}/);
  assert.match(raw, /\{LINK=look @\d+\|item\}/);
  assert.doesNotMatch(toAnsi(raw), /LINK/);
  const c2 = await newChar(w, 'friend', '好友');
  goto(w, c2.player, 'village/square');
  c2.clear();
  await c.cmd('say {LINK=quit|dir}點我{/LINK}');
  assert.doesNotMatch(c2.out.join(''), /LINK/);
  assert.match(c2.text(), /點我/);
});

test('小地圖依客戶端寬度縮放', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  goto(w, c.player, 'village/square');
  const wide = await c.cmd('map');
  c.conn.cols = 36;
  const narrow = await c.cmd('map');
  assert.match(wide, /林間空地/);
  assert.doesNotMatch(narrow, /林間空地/, '窄螢幕應該只畫半徑 1');
  assert.match(narrow, /村東小路/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { strip } from '../core/text.js';

const give = (w, p, id) => {
  const it = w.clone(id);
  it.moveTo(p);
  return it;
};

test('兵器分門：刀、鞭、長兵器各用自己的基本功，門派各有一門', async () => {
  const w = makeWorld();
  const S = w.d.skills;
  for (const id of ['blade', 'whip', 'staff']) assert.equal(S.def(id)?.type, 'basic', id);
  assert.deepEqual(S.def('knight-lance').cats, ['staff', 'parry']);
  assert.deepEqual(S.def('taiyi-blade').cats, ['blade', 'parry']);
  assert.deepEqual(S.def('cloud-whip').cats, ['whip', 'parry']);
  assert.equal(w.protos.get('w-jianghu/steel-whip').weapon.skill, 'whip');
  assert.equal(w.protos.get('w-xiake/yangzhou-sabre').weapon.skill, 'blade');
  assert.equal(w.protos.get('w-pili/langyan-halberd').weapon.skill, 'staff');
  // 刀拿在手上，攻擊類別就是刀法
  const c = await newChar(w);
  const p = c.player;
  give(w, p, 'common/iron-blade');
  await c.cmd('wield blade');
  assert.equal(S.attackCat(p), 'blade');
  // 練武場教頭教得了三種新基本功
  goto(w, c.player, 'village/training-ground');
  p.pot = 50;
  const t = await c.cmd('learn trainer whip 5');
  assert.match(t, /基本鞭法/);
  assert.ok(p.skills.whip > 0 || p.pts.whip > 0);
});

test('裝備需求：強力兵器要有足夠境界，NPC 不受限制', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const I = w.d.items;
  const sword = give(w, p, 'w-pili/yinfeng-blade');
  const need = I.reqRealm(sword);
  const lv = I.reqLevel(sword);
  assert.ok(need >= 1 && lv > 50 && lv < 230, `需求境界 ${need}、等級 ${lv}`);
  assert.match(await c.cmd(`wield @${sword.uid}`), /修為還不足/);
  assert.ok(!sword.equipped);
  assert.match(await c.cmd(`look @${sword.uid}`), /需要.+境界、\d+ 級才能使用/);
  p.realm = need;
  assert.match(await c.cmd(`wield @${sword.uid}`), /等級還不足/);
  assert.ok(!sword.equipped);
  p.level = lv;
  await c.cmd(`wield @${sword.uid}`);
  assert.equal(sword.equipped, 'weapon');
  // 便宜的兵器沒有需求
  assert.equal(I.reqRealm(w.clone('common/iron-sword')), 0);
});

test('隨機詞綴：品質、名字、數值、存檔都對', async () => {
  const w = makeWorld();
  const I = w.d.items;
  const it = I.applyQuality(w.clone('common/steel-sword'), 'rare');
  assert.equal(it.quality, 'rare');
  assert.equal(Object.keys(it.mods).length, 2);
  assert.notEqual(it.name, '精鋼劍');
  assert.ok(it.value > w.protos.get('common/steel-sword').value);
  const back = I.fromJSON(it.toJSON());
  assert.equal(back.name, it.name);
  assert.deepEqual(back.mods, it.mods);
  // 首領掉的東西大多有品質
  let good = 0;
  for (let i = 0; i < 200; i++) if (I.rollQuality('boss') !== 'common') good++;
  assert.ok(good > 120, `首領好裝比例 ${good}/200`);
  let normal = 0;
  for (let i = 0; i < 200; i++) if (I.rollQuality(null) !== 'common') normal++;
  assert.ok(normal < 60, `普通怪好裝比例 ${normal}/200`);
});

test('詞綴效果：傷害加成與護甲加成真的算進去', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const I = w.d.items;
  const armor = give(w, p, 'common/helmet');
  armor.mods = { ac: 3, hp: 50 };
  const hp0 = p.maxHp;
  const ac0 = p.ac;
  await c.cmd(`wear @${armor.uid}`);
  assert.equal(p.ac, ac0 + armor.armor.ac + 3);
  assert.equal(p.maxHp, hp0 + 50);
  const sword = w.clone('common/iron-sword');
  const d0 = I.weaponDamage(sword);
  sword.mods = { dmgPct: 50 };
  sword.plus = 2;
  assert.ok(I.weaponDamage(sword) > d0 * 1.5);
});

test('強化：在鐵匠舖花錢強化，名字與數值跟著變；不在鐵匠舖不行', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const sword = give(w, p, 'common/iron-sword');
  p.gold = 100000;
  assert.match(await c.cmd(`enhance @${sword.uid}`), /沒有鐵匠/);
  goto(w, c.player, 'village/store');
  assert.match(await c.cmd(`enhance @${sword.uid}`), /沒有鐵匠/, '雜貨鋪不能強化');
  goto(w, c.player, 'capital/smithy');
  const before = w.d.items.weaponDamage(sword);
  for (let i = 0; i < 3; i++) await c.cmd(`enhance @${sword.uid}`);
  assert.equal(sword.plus, 3, '+1 到 +3 必定成功');
  assert.match(sword.name, /^\+3 /);
  assert.ok(w.d.items.weaponDamage(sword) > before);
  // +4 起需要彗星碎晶
  const t = await c.cmd(`enhance @${sword.uid}`);
  assert.match(t, /彗星碎晶/);
  assert.equal(sword.plus, 3);
});

test('負重與倉庫：太重拿不動；錢莊存取，存檔後還在', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const I = w.d.items;
  assert.ok(I.maxWeight(p) > 50);
  const rock = w.clone('common/iron-sword');
  rock.weight = I.maxWeight(p) + 1;
  rock.moveTo(p.room());
  assert.match(await c.cmd(`get @${rock.uid}`), /太重/);
  assert.equal(rock.env, p.room());
  // 倉庫
  const sword = give(w, p, 'common/iron-sword');
  assert.match(await c.cmd(`store @${sword.uid}`), /錢莊/);
  goto(w, c.player, 'capital/bank');
  await c.cmd(`store @${sword.uid}`);
  assert.ok(!p.inv.includes(sword));
  assert.equal(p.storage.length, 1);
  assert.match(await c.cmd('storage'), /鐵劍/);
  const saved = JSON.parse(JSON.stringify(p.toJSON()));
  assert.equal(saved.storage.length, 1);
  await c.cmd('retrieve #1');
  assert.equal(p.storage.length, 0);
  assert.ok(p.inv.some((o) => o.protoId === 'common/iron-sword'));
});

test('好友名單：加好友、上下線通知', async () => {
  const w = makeWorld();
  const a = await newChar(w, 'alice', '阿麗絲');
  const b = await newChar(w, 'bobby', '鮑比');
  await a.cmd('friend add bobby');
  assert.deepEqual(a.player.friends, ['bobby']);
  assert.match(b.text(), /把你加為好友/);
  assert.match(await a.cmd('friend'), /鮑比\(bobby\)/);
  a.clear();
  await b.cmd('quit');
  assert.match(a.text(), /鮑比\(bobby\) 下線了/);
  await a.cmd('friend remove bobby');
  assert.deepEqual(a.player.friends, []);
});

test('新手提示只出現一次，可以關掉；next 給建議', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const G = w.d.guide;
  p.tell = ((orig) => (s) => orig.call(p, s))(p.tell);
  c.clear();
  G.hint(p, 'hungry');
  assert.match(c.text(), /【提示】/);
  c.clear();
  G.hint(p, 'hungry');
  assert.equal(c.text(), '');
  await c.cmd('set hints off');
  G.hint(p, 'pot');
  assert.ok(!p.hintsSeen.includes('pot'));
  const t = await c.cmd('next');
  assert.match(t, /下一步建議/);
  assert.match(t, /1\. /);
});

test('螢幕閱讀器模式：去掉圖形符號，地圖改文字', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  await c.cmd('set screenreader on');
  assert.ok(c.data.some((d) => d.type === 'mode' && d.obj.screenreader));
  const sc = await c.cmd('score');
  assert.ok(!/[■□]/.test(sc), '沒有方塊血條');
  assert.match(sc, /\d+%/);
  const m = await c.cmd('map');
  assert.match(m, /往.+（\w+）是/);
  assert.ok(!/[─│┌]/.test(m));
});

test('面板資料：網頁連線在指令後推送背包、武功、任務、地圖', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  c.conn.panels = true;
  c.data.length = 0;
  await c.cmd('ui');
  const types = new Set(c.data.map((d) => d.type));
  for (const t of ['inv', 'skills', 'quest', 'map']) assert.ok(types.has(t), t);
  const inv = c.data.find((d) => d.type === 'inv').obj;
  assert.ok(inv.items.every((x) => x.key.startsWith('@') && Array.isArray(x.actions)));
  const map = c.data.find((d) => d.type === 'map').obj;
  assert.equal(map.zone, 'village');
  assert.ok(map.rooms.length > 5);
  const ids = new Set(map.rooms.map((r) => r.id));
  assert.ok(ids.has(c.player.room().id));
  // 沒變就不重送；撿東西後背包重送
  c.data.length = 0;
  await c.cmd('look');
  assert.ok(!c.data.some((d) => d.type === 'inv'));
  give(w, c.player, 'common/bread');
  await c.cmd('look');
  assert.ok(c.data.some((d) => d.type === 'inv'));
  // 練武場有師父
  goto(w, c.player, 'village/training-ground');
  c.data.length = 0;
  await c.cmd('ui skills');
  const sk = c.data.find((d) => d.type === 'skills').obj;
  assert.ok(sk.masters.length >= 1);
  assert.ok(sk.masters[0].teaches.some((t) => t.id === 'blade'));
  // 文字輸出沒有多出東西
  assert.equal(strip(c.out.join('')).trim(), '');
});

test('劇情物品回收：劇情結束後收走該劇情要收集或交付的物品', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const I = w.d.items;
  const quest = [...w.protos.values()].find((x) => x.flags?.includes('quest') && x.id.startsWith('w-'));
  assert.ok(quest, '找得到異界劇情物品');
  give(w, p, quest.id);
  p.storage.push({ p: quest.id });
  I.recallQuestItems(p, new Set([quest.id]));
  assert.ok(!p.inv.some((o) => o.protoId === quest.id));
  assert.equal(p.storage.length, 0);
  assert.match(c.text(), /功成身退/);
});

test('travel 接受房間 id（網頁地圖點房間）', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'village/square');
  const t = await c.cmd('travel village/training-ground');
  assert.match(t, /動身前往/);
  for (let i = 0; i < 200 && p.room().id !== 'village/training-ground'; i++) w.pulse();
  assert.equal(p.room().id, 'village/training-ground');
  assert.match(await c.cmd('travel ghost/hall'), /找不到/);
  assert.match(await c.cmd('travel nowhere/room'), /找不到/);
});

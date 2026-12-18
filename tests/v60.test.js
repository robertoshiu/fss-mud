import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { FAMILIES } from '../core/realms.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

test('區域稱號威懾：1 個稱號讓複數型主動怪高出 10 級以內不主動出手，2 個到 20 級；非複數型不受影響', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'titleaggro', '稱號測試');
  const p = c.player;
  const S = w.d.skills;
  const L = w.d.life;
  const C = w.d.combat;
  for (const k of ['force', 'unarmed', 'sword', 'parry', 'dodge']) p.skills[k] = 100;

  const spec = w.protos.get('w-fengyun/cloud-harpy');
  const room = w.room(w.d.nav.spawnRoomOf(spec.id));
  goto(w, p, room.id);
  for (const o of room.livings()) if (o !== p && o.protoId !== spec.id) w.removeLiving(o);
  const npc = room.livings().find((l) => l.protoId === spec.id);
  assert.ok(npc && C.isPluralTarget(npc), '狼山悍匪是複數型主動怪');
  const reset = () => {
    C.stopAll(npc); C.stopAll(p);
    npc.targets = []; p.targets = []; npc.busy = 0; p.busy = 0; npc.cooldowns = {}; p.cooldowns = {};
  };
  const at = (gap) => {
    npc.level = S.power(p) + gap;
    reset();
    L.npcAct(npc);
    return npc.targets.includes(p);
  };

  // 0 個稱號：高 10 級照常主動出手。
  assert.equal(w.d.rank.titleCountInRegion(p, '風雲城').total, 0);
  assert.equal(at(10), true, '沒有稱號時，高 10 級照常撲上來');

  // 拜入 1 門（1 個區域稱號）：高 10 級不主動；高 11 級才出手。
  goto(w, p, 'w-fengyun/entry');
  await c.cmd('bai 秦霜');
  goto(w, p, room.id);
  assert.equal(w.d.rank.titleCountInRegion(p, '風雲城').total, 1);
  assert.equal(at(10), false, '1 個稱號：高 10 級不主動出手');
  assert.equal(at(11), true, '1 個稱號：高 11 級仍會出手');

  // 再拜同區第二門（2 個區域稱號）：高 20 級不主動；高 21 級才出手。
  goto(w, p, 'w-fengyun/zhonghua-pavilion');
  await c.cmd('bai 劍晨');
  goto(w, p, room.id);
  assert.equal(w.d.rank.titleCountInRegion(p, '風雲城').total, 2);
  assert.equal(at(20), false, '2 個稱號：高 20 級不主動出手');
  assert.equal(at(21), true, '2 個稱號：高 21 級仍會出手');

  // 非複數型（Boss 葉孤城）不受稱號威懾：即使只有高 10 級也會主動出手。
  const bossProto = w.protos.get('w-fengyun/pass-lord');
  const bossRoom = w.room(w.d.nav.spawnRoomOf(bossProto.id));
  goto(w, p, bossRoom.id);
  for (const o of bossRoom.livings()) if (o !== p && o.protoId !== bossProto.id) w.removeLiving(o);
  const boss = bossRoom.livings().find((l) => l.protoId === bossProto.id);
  assert.ok(boss && !C.isPluralTarget(boss), '葉孤城是非複數型 Boss');
  boss.level = S.power(p) + 10;
  C.stopAll(boss); C.stopAll(p); boss.targets = []; p.targets = []; boss.busy = 0; p.busy = 0;
  L.npcAct(boss);
  assert.ok(boss.targets.includes(p), '非複數型 Boss 不受區域稱號影響');
  C.stopAll(boss); C.stopAll(p);

  // 劇情稱號也依地區計入：星墜之子、萬界行者屬於星團；在風雲城不算。
  p.titles = ['星墜之子', '萬界行者'];
  p.title = '萬界行者';
  assert.deepEqual(w.d.rank.titleCountInRegion(p, '星團'), { sect: 0, story: 2, total: 2 });
  assert.equal(w.d.rank.titleCountInRegion(p, '風雲城').total, 2, '風雲城只算風雲城的師門稱號，不把星團稱號算進來');
});

test('師門貢獻有實質用途：二階掌門門檻 20 點，可兌換本派秘笈／信物／彗星碎晶／專屬稱號', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'contribuse', '貢獻測試');
  const p = c.player;
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));
  const cmd = async (line) => { await pause(80); return c.cmd(line); };
  p.exp = 6000;

  // 先拜入騎士團（rank 1），還沒貢獻時不能拜掌門（rank 2）。
  goto(w, p, 'capital/training-yard');
  await cmd('bai 懷園');
  assert.equal(p.sectForFamily('knight')?.family, 'knight');
  await cmd('contribute');
  const summary = strip(c.text());
  assert.match(summary, /師門貢獻/);
  assert.match(summary, /騎士團/);
  assert.match(summary, /二階掌門.*20/);
  assert.match(summary, /contribute exchange/);

  await cmd('contribute exchange');
  const catalog = strip(c.text());
  assert.match(catalog, /本派秘笈/);
  assert.match(catalog, /本派信物/);
  assert.match(catalog, /彗星碎晶/);
  assert.match(catalog, /專屬稱號/);
  assert.match(catalog, /《騎士心法》/);

  // 貢獻 19：經驗已夠仍不能拜掌門。
  p.addSectContrib('knight', 19);
  goto(w, p, 'capital/knight-hall');
  const denied = strip(await cmd('bai 艾夏'));
  assert.match(denied, /師門貢獻還不夠.*19.*20/);
  assert.equal(p.sectForFamily('knight').master, 'capital/knight-senior');

  // 貢獻 20：成為親傳弟子（rank 2 master），並可學習掌門的高階武功。
  p.addSectContrib('knight', 1);
  const promoted = strip(await cmd('bai 艾夏'));
  assert.match(promoted, /親傳弟子|磕了四個響頭/);
  assert.equal(p.sectForFamily('knight').master, 'capital/knight-master');
  assert.equal(p.sectForFamily('knight').contrib, 20, '收徒門檻是資格，不扣掉貢獻');
  const master = w.protos.get('capital/knight-master');
  assert.equal(master.master.rank, 2);
  assert.ok(master.master.teaches['knight-lance'] > 0, '二階掌門教 knight-lance 高階武功');

  // 累積貢獻，逐一兌換四種東西。
  p.addSectContrib('knight', 60);
  const beforeBook = p.inv.filter((i) => i.book).length;
  assert.match(strip(await cmd('contribute exchange manual')), /兌換了《騎士心法》/);
  assert.equal(p.inv.filter((i) => i.book).length, beforeBook + 1, '拿到本派秘笈');
  assert.equal(p.sectForFamily('knight').contrib, 68);

  const beforeMisc = p.inv.filter((i) => i.type === 'misc').length;
  assert.match(strip(await cmd('contribute exchange token')), /兌換了/);
  assert.equal(p.inv.filter((i) => i.type === 'misc').length, beforeMisc + 1, '拿到本派信物');
  assert.equal(p.sectForFamily('knight').contrib, 60);

  const beforeComet = p.inv.filter((i) => i.protoId === 'common/comet-crystal').length;
  assert.match(strip(await cmd('contribute exchange 碎晶')), /兌換了彗星碎晶/);
  assert.equal(p.inv.filter((i) => i.protoId === 'common/comet-crystal').length, beforeComet + 1, '拿到彗星碎晶');
  assert.equal(p.sectForFamily('knight').contrib, 54);

  assert.match(strip(await cmd('contribute exchange 稱號')), /薪火傳人/);
  assert.ok(p.titles.includes('格利斯騎士團薪火傳人'), '取得專屬稱號');
  assert.ok(p.title.includes('格利斯騎士團薪火傳人'));
  assert.equal(p.sectForFamily('knight').contrib, 24);

  // 貢獻不足時不能兌換；抓空也不扣貢獻。
  const low = strip(await cmd('contribute exchange 稱號'));
  assert.match(low, /沒有.*稱號|貢獻/);
  assert.equal(p.sectForFamily('knight').contrib, 24);

  // 交換只會使用目前師父那門的貢獻（不是主要門派）；
  // 先到風雲城拜入中華閣與天下會，再在中華閣用中華閣的貢獻換秘笈。
  goto(w, p, 'w-fengyun/entry');
  await cmd('bai 秦霜');
  goto(w, p, 'w-fengyun/zhonghua-pavilion');
  await cmd('bai 劍晨');
  p.addSectContrib('zhonghua', 12);
  const tianxiaBefore = p.sectForFamily('tianxia').contrib;
  const zhonghuaBefore = p.sectForFamily('zhonghua').contrib;
  const zBooksBefore = p.inv.filter((i) => i.book).length;
  assert.match(strip(await cmd('contribute exchange manual')), /《中華劍心》/);
  assert.equal(p.inv.filter((i) => i.book).length, zBooksBefore + 1, '換到中華閣的秘笈');
  assert.equal(p.sectForFamily('zhonghua').contrib, zhonghuaBefore - 12);
  assert.equal(p.sectForFamily('tianxia').contrib, tianxiaBefore, '同區另一門貢獻不變');
});

test('二階掌門全面補齊：78 派各有一位 rank1 入門師父與一位 rank2 掌門；風雲城秦霜→雄霸、劍晨→無名', async () => {
  const w = makeWorld();
  const masters = [...w.protos.values()].filter((p) => p.master && !p.master.public && FAMILIES[p.master.family]?.world !== '凡人修仙・人界篇');
  const r1 = masters.filter((p) => p.master.rank === 1);
  const r2 = masters.filter((p) => p.master.rank === 2);
  assert.equal(r1.length, 78, '78 派各一位 rank1 入門師父');
  assert.equal(r2.length, 78, '78 派各一位 rank2 二階掌門');
  const byFam = new Map();
  for (const m of masters) {
    const e = byFam.get(m.master.family) || {};
    e[m.master.rank] = m;
    byFam.set(m.master.family, e);
  }
  assert.equal(byFam.size, 78);
  for (const [family, e] of byFam) {
    assert.ok(e[1], `${family} 有 rank1 入門師父`);
    assert.ok(e[2], `${family} 有 rank2 掌門`);
    assert.equal(e[2].master.minContrib, 20, `${family} 二階掌門要師門貢獻 20`);
    assert.equal(e[2].master.minExp, 5000, `${family} 二階掌門要經驗 5000`);
    assert.ok(!e[2].master.public, `${family} 二階掌門不是 public 教練`);
  }

  // 風雲城：秦霜 → 雄霸、劍晨 → 無名（先拜 rank1，貢獻 20 再拜 rank2）。
  const c = await newChar(w, 'ranktwo', '二階測試');
  const p = c.player;
  p.exp = 6000;
  goto(w, p, 'w-fengyun/entry');
  assert.match(strip(await c.cmd('bai 秦霜')), /天下會|弟子/);
  assert.equal(p.sectForFamily('tianxia').master, 'w-fengyun/tianxia-senior');
  goto(w, p, 'w-fengyun/tianxia-hall');
  assert.match(strip(await c.cmd('bai 雄霸')), /師門貢獻還不夠/);
  p.addSectContrib('tianxia', 20);
  assert.match(strip(await c.cmd('bai 雄霸')), /親傳弟子|磕了四個響頭/);
  assert.equal(p.sectForFamily('tianxia').master, 'w-fengyun/xiongba');
  assert.equal(p.sectForFamily('tianxia').contrib, 20);

  goto(w, p, 'w-fengyun/zhonghua-pavilion');
  assert.match(strip(await c.cmd('bai 劍晨')), /中華閣|弟子/);
  p.addSectContrib('zhonghua', 20);
  assert.match(strip(await c.cmd('bai 無名')), /親傳弟子|磕了四個響頭/);
  assert.equal(p.sectForFamily('zhonghua').master, 'w-fengyun/wu-ming');
  assert.equal(p.sectForFamily('zhonghua').master, w.protos.get('w-fengyun/wu-ming').id);

  // 入門後可向二階掌門學高階武功，且掌門自身真的會。
  p.pot = 50;
  p.jing = p.maxJing;
  p.skills.force = 120;
  p.skills.sword = 120;
  const learned = strip(await c.cmd('learn 無名 zhonghua-force 1'));
  assert.ok((p.skills['zhonghua-force'] || 0) > 0 || (p.pts?.['zhonghua-force'] || 0) > 0, learned);
  assert.ok(w.protos.get('w-fengyun/wu-ming').skills['wanjian-guizong'] > 0);
});

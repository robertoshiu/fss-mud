// v71：坦格拉美亞（KOK）二階轉職樹、武器附魔 enchant、陣法合招 formation。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { Player } from '../core/entity.js';
import { BASE_CLASSES, ADV_CLASSES, resolveAdv, KOK_MIN_LEVEL } from '../core/daemons/jobtree.js';
import { FORMATIONS, resolveFormation } from '../core/daemons/formation.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const KOK_ROOM = 'w-kok/adv-house';

async function kokChar(w, id, name, base) {
  const c = await newChar(w, id, name);
  const p = c.player;
  if (base === 'warrior') { goto(w, p, KOK_ROOM); await c.cmd('bai 蓋茲'); }
  else if (base === 'mage') { goto(w, p, KOK_ROOM); await c.cmd('bai 克隆德維'); }
  else if (base === 'priest') { goto(w, p, KOK_ROOM); await c.cmd('bai 羅得斯'); }
  else if (base === 'thief') { goto(w, p, 'w-kok/tavern'); await c.cmd('bai 夜梟'); goto(w, p, KOK_ROOM); }
  return c;
}

async function enoughPower(p) {
  // 用經驗曲線直接到 L120+（jobtree.levelOf 取 power/exp 換算較高者），並拉高戰鬥技能方便實戰測試。
  p.exp = 3_000_000;
  p.skills.force = 500; p.skills.dodge = 500; p.skills.parry = 500;
  p.skills.sword = 500; p.skills.spells = 500; p.skills.unarmed = 500;
  p.enabled = { ...(p.enabled || {}), sword: 'sword', spells: 'spells', unarmed: 'unarmed' };
}

function addWeapon(w, p) {
  const sw = w.clone('common/iron-sword');
  sw.moveTo(p);
  sw.equipped = 'weapon';
  p.equip.weapon = sw;
  return sw;
}

async function formPair(w, ids = ['formone', 'formtwo'], names = ['陣甲', '陣乙']) {
  const c1 = await newChar(w, ids[0], names[0]);
  const c2 = await newChar(w, ids[1], names[1]);
  const p1 = c1.player, p2 = c2.player;
  goto(w, p1, 'village/square'); goto(w, p2, 'village/square');
  return { c1, c2, p1, p2 };
}

test('KOK 二階轉職樹資料：4 基礎 × 3 進階＝12，名稱與被動齊全', () => {
  assert.deepEqual(Object.keys(BASE_CLASSES), ['warrior', 'mage', 'priest', 'thief']);
  assert.deepEqual(Object.keys(ADV_CLASSES).sort(), [
    'archmage', 'assassin', 'bard', 'berserker', 'bishop', 'cleric',
    'dragon-knight', 'druid', 'necromancer', 'paladin', 'ranger', 'sage',
  ]);
  const expected = {
    warrior: ['聖騎士', '狂戰士', '龍騎士'],
    mage: ['大法師', '死靈法師', '大賢者'],
    priest: ['大主教', '祭司', '德魯伊'],
    thief: ['暗殺者', '遊俠', '吟遊詩人'],
  };
  for (const [base, names] of Object.entries(BASE_CLASSES)) {
    assert.equal(names.adv.length, 3, `${base.id} 有三條進階`);
    assert.deepEqual(names.adv.map((id) => ADV_CLASSES[id].name), expected[base]);
    for (const aid of names.adv) {
      const a = ADV_CLASSES[aid];
      assert.equal(a.base, base);
      assert.ok(a.passive && a.passive.length >= 2, `${aid} 有名稱被動`);
      assert.ok(a.desc && a.desc.length >= 6, `${aid} 有被動說明`);
    }
  }
  assert.equal(resolveAdv('聖騎士'), 'paladin');
  assert.equal(resolveAdv('dragon-knight'), 'dragon-knight');
  assert.equal(resolveFormation('天罡伏神陣'), 'tiangang');
  assert.equal(resolveFormation('三先天合招'), 'sanxian');
  assert.equal(KOK_MIN_LEVEL, 120);
});

test('jobtree 選職：非 KOK／等級不足／職業不符／重複二轉皆拒絕；成功後 score 顯示並持久化', async () => {
  const w = makeWorld();
  const wj = w.d.jobtree;
  // 非 KOK 玩家
  const c0 = await newChar(w, 'plainone', '無門測');
  const p0 = c0.player;
  goto(w, p0, KOK_ROOM);
  let out = strip(await c0.cmd('jobtree advance paladin'));
  assert.match(out, /還沒有坦格拉美亞的基礎職業/);
  assert.equal(p0.advClass, null);

  // KOK 戰士，但等級不足
  const c1 = await kokChar(w, 'kokwarrior', '戰士甲', 'warrior');
  const p1 = c1.player;
  assert.ok(p1.sectForFamily('warrior'));
  out = strip(await c1.cmd('jobtree'));
  assert.match(out, /聖騎士/); assert.match(out, /大法師/); assert.match(out, /吟遊詩人/);
  out = strip(await c1.cmd('jobtree advance paladin'));
  assert.match(out, /等級不足/);
  assert.equal(p1.advClass, null);

  await enoughPower(p1);
  // 職業不符：戰士不能轉大法師
  out = strip(await c1.cmd('jobtree advance 大法師'));
  assert.match(out, /職業不符/);
  assert.equal(p1.advClass, null);
  // 成功二轉（使用中文名稱）
  const baseHp = p1.maxHp;
  out = strip(await c1.cmd('jobtree advance 聖騎士'));
  assert.match(out, /二轉成功/);
  assert.equal(p1.advClass, 'paladin');
  assert.ok(p1.maxHp > baseHp, '聖騎士氣血上限 +10% 生效');
  assert.match(strip(await c1.cmd('score')), /聖騎士/);
  // 重複二轉
  out = strip(await c1.cmd('jobtree advance berserker'));
  assert.match(out, /不能再/);
  assert.equal(p1.advClass, 'paladin');
  // 存檔欄位與 fromJSON
  const raw = p1.toJSON();
  assert.equal(raw.advClass, 'paladin');
  const restored = Player.fromJSON(w, raw);
  assert.equal(restored.advClass, 'paladin');
  // 不在 KOK 不能二轉
  const c2 = await kokChar(w, 'kokmage', '法師甲', 'mage');
  await enoughPower(c2.player);
  goto(w, c2.player, 'village/square');
  out = strip(await c2.cmd('advance archmage'));
  assert.match(out, /需在坦格拉美亞/);
  assert.equal(c2.player.advClass, null);
  goto(w, c2.player, KOK_ROOM);
  out = strip(await c2.cmd('advance 大法師'));
  assert.match(out, /二轉成功/);
  assert.equal(c2.player.advClass, 'archmage');
  // 牧師／盜賊基礎也能用 二轉 別名
  const c3 = await kokChar(w, 'kokpriest', '牧師甲', 'priest');
  await enoughPower(c3.player);
  out = strip(await c3.cmd('二轉 大主教'));
  assert.match(out, /二轉成功/);
  assert.equal(c3.player.advClass, 'bishop');
  const c4 = await kokChar(w, 'kokthief', '盜賊甲', 'thief');
  await enoughPower(c4.player);
  out = strip(await c4.cmd('jobtree 暗殺者'));
  assert.match(out, /二轉成功/);
  assert.equal(c4.player.advClass, 'assassin');
});

test('12 個進階被動在數值／戰鬥掛鉤生效', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'passiveman', '被動測');
  const p = c.player;
  const J = w.d.jobtree;
  // 準備一個木樁
  const dummy = w.clone('village/wild-boar');
  dummy.level = 30; dummy.hp = 5000; dummy.busy = 99999; dummy.moveTo(p.room());
  const set = (adv) => { p.advClass = adv; };
  // 聖騎士
  set('paladin');
  assert.ok(J.maxHpMult(p) === 1.1 && J.incomingMult(p) === 0.85);
  // 狂戰士
  set('berserker');
  p.hp = p.maxHp;
  assert.ok(J.damageMult(p, 'sword') > 1.1);
  p.hp = Math.floor(p.maxHp * 0.4);
  assert.ok(J.damageMult(p, 'sword') > 1.2, '低血狂怒再增傷');
  // 龍騎士
  set('dragon-knight');
  assert.ok(J.maxHpMult(p) === 1.25 && J.incomingMult(p) === 0.95);
  // 大法師
  set('archmage');
  assert.ok(J.maxNeiliMult(p) === 1.3);
  assert.ok(J.damageMult(p, 'spells') > J.damageMult(p, 'sword'));
  // 死靈法師：吸血
  set('necromancer');
  p.hp = 50;
  const healed = J.onDealDamage(p, dummy, 100);
  assert.equal(healed, 15);
  assert.equal(p.hp, 65);
  // 大賢者：學習加成（實際提升）
  set('sage');
  assert.ok(J.learnMult(p) === 1.25);
  const pts0 = { ...p.pts };
  p.skills.sword = 1; p.pts.sword = 0;
  w.d.skills.improve(p, 'sword', 1000);
  assert.ok(p.skills.sword > 1 || p.pts.sword > 0, '大賢者經 skills.improve 實際獲得學習加成');
  p.pts = pts0;
  // 大主教：治療 +30%
  set('bishop');
  assert.ok(J.healMult(p) === 1.3);
  p.hp = 1; p.maxNeiliBase = 1000; p.neili = 1000; p.skills.force = 100;
  w.d.cultivate.recover(p);
  assert.ok(p.hp > 70, '大主教治療量高於基礎');
  // 祭司：全隊增傷與減傷
  set('cleric');
  assert.ok(J.damageMult(p, 'sword') > 1 && J.incomingMult(p) < 1);
  // 德魯伊：心跳回春 + 內力上限
  set('druid');
  assert.ok(J.maxNeiliMult(p) === 1.15);
  p.hp = p.maxHp - 100;
  const regen = J.roundRegen(p);
  assert.ok(regen >= 3 && p.hp > p.maxHp - 100);
  // 暗殺者：暴擊率／暴傷
  set('assassin');
  assert.ok(J.critChance(p) === 0.15 && J.critMult(p) === 1.25);
  // 遊俠：閃避、減傷
  set('ranger');
  assert.ok(J.dodgeBonus(p) === 0.12 && J.incomingMult(p) === 0.96);
  // 吟遊詩人：全隊增傷／減傷
  set('bard');
  assert.ok(J.damageMult(p, 'sword') > 1 && J.incomingMult(p) < 1);
});

test('enchant：w-kok 鐵劍附火、持久化、覆蓋冰、解除與材料檢查', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'enchanted', '附魔甲');
  const p = c.player;
  goto(w, p, KOK_ROOM);
  const sw = addWeapon(w, p);
  p.gold = 5000;
  w.clone('common/comet-crystal').moveTo(p);
  w.clone('common/comet-crystal').moveTo(p);
  const beforeDmg = w.d.items.weaponDamage(sw);
  let out = strip(await c.cmd('enchant 火'));
  assert.match(out, /附魔成功/);
  assert.equal(sw.enchant.key, 'fire');
  assert.equal(sw.enchant.name, '火');
  assert.match(sw.name, /火/);
  assert.ok(w.d.items.weaponDamage(sw) > beforeDmg, '火附魔提高武器傷害');
  assert.match(strip(w.d.items.stats(sw)), /烈焰/);
  assert.equal(p.gold, 5000 - 1200);
  assert.equal(p.inv.filter((o) => o.protoId === 'common/comet-crystal').length, 1);
  // 物品序列化保留附魔
  const saved = sw.toJSON();
  assert.ok(saved.en, 'toJSON 帶附魔');
  const restored = w.d.items.fromJSON(saved);
  assert.equal(restored.enchant.key, 'fire');
  assert.match(restored.name, /火/);
  // 玩家存檔也保留武器附魔
  const pj = p.toJSON();
  assert.ok(pj.inventory.some((x) => x.en));
  // 覆蓋成冰
  out = strip(await c.cmd('enchant 冰'));
  assert.match(out, /附魔成功/);
  assert.equal(sw.enchant.key, 'ice');
  assert.match(sw.name, /【冰】/);
  assert.equal(p.inv.filter((o) => o.protoId === 'common/comet-crystal').length, 0);
  // 材料不足 → 拒絕且不扣款
  const goldNow = p.gold;
  out = strip(await c.cmd('enchant 雷'));
  assert.match(out, /材料不足/);
  assert.equal(sw.enchant.key, 'ice');
  assert.equal(p.gold, goldNow);
  // 解除
  out = strip(await c.cmd('enchant remove'));
  assert.match(out, /已解除/);
  assert.equal(sw.enchant, undefined);
  assert.doesNotMatch(sw.name, /【/);
  // 非 w-kok 拒絕
  goto(w, p, 'village/square');
  p.gold = 5000; w.clone('common/comet-crystal').moveTo(p);
  out = strip(await c.cmd('附魔 火'));
  assert.match(out, /需在坦格拉美亞/);
  assert.equal(sw.enchant, undefined);
});

test('enchant 元素效果：火燃燒、冰凍緩、雷麻痺、聖光剋邪／治療', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'encheff', '效果測');
  const p = c.player;
  goto(w, p, KOK_ROOM);
  const sw = addWeapon(w, p);
  const t = w.clone('village/wild-boar');
  t.level = 30; t.hp = 5000; t.busy = 99999; t.moveTo(p.room());
  // 火：命中追加傷害＋燃燒
  w.d.enchant.apply(sw, 'fire');
  const hp0 = t.hp;
  w.d.enchant.onHit(p, t, 100);
  assert.ok(t.hp <= hp0 - 10, '火：額外火焰傷害');
  assert.ok(t.burn && t.burn.rounds >= 1, '火：點燃');
  const hp1 = t.hp;
  w.d.life.heartBeat(t);
  assert.ok(t.hp < hp1, '火：燃燒心跳扣血');
  // 聖光：邪惡目標追加 25%
  w.d.enchant.apply(sw, 'holy');
  const evil = w.clone('village/wild-boar');
  evil.name = '亡靈'; evil.ids = ['亡靈']; evil.level = 30; evil.hp = 5000; evil.busy = 99999; evil.moveTo(p.room());
  assert.equal(w.d.enchant.isEvil(evil), true);
  const eh0 = evil.hp;
  w.d.enchant.onHit(p, evil, 100);
  assert.ok(evil.hp <= eh0 - 25, '聖光：對邪惡追加 25%');
  // 聖光：非邪惡治療自己
  p.hp = 20;
  const good = w.clone('village/wild-boar'); good.level = 30; good.hp = 5000; good.moveTo(p.room());
  w.d.enchant.onHit(p, good, 100);
  assert.ok(p.hp > 20, '聖光：非邪惡回復 5% 氣血');
  // 冰／雷：以固定 rng 檢驗凍緩／麻痺
  w.rng.chance = () => true;
  w.d.enchant.apply(sw, 'ice');
  const ice = w.clone('village/wild-boar'); ice.level = 30; ice.hp = 5000; ice.busy = 0; ice.moveTo(p.room());
  w.d.enchant.onHit(p, ice, 100);
  assert.ok(ice.busy >= 1, '冰：凍緩');
  w.d.enchant.apply(sw, 'thunder');
  const th = w.clone('village/wild-boar'); th.level = 30; th.hp = 5000; th.busy = 0; th.moveTo(p.room());
  w.d.enchant.onHit(p, th, 100);
  assert.ok(th.busy >= 1, '雷：麻痺');
});

test('formation：人數不足／非隊長拒絕；2 人成功開啟、減傷與攻擊加成生效、Boss 合招', async () => {
  const w = makeWorld();
  const c1 = await newChar(w, 'formone', '陣甲');
  const p1 = c1.player;
  goto(w, p1, 'village/square');
  let out = strip(await c1.cmd('formation'));
  assert.match(out, /天罡伏神陣/); assert.match(out, /三先天合招/);
  // 1 人不足
  out = strip(await c1.cmd('formation start 天罡伏神陣'));
  assert.match(out, /需要 2–3|目前只有 1 人/);
  assert.equal(w.d.formation.active.size, 0);
  // 第二位玩家進房後自動集合同房玩家；先組隊測非隊長拒絕
  const c2 = await newChar(w, 'formtwo', '陣乙');
  const p2 = c2.player;
  goto(w, p2, 'village/square');
  // 組隊；非隊長不能開
  await c1.cmd('team invite ' + c2.player.id);
  await c2.cmd('team join ' + p1.id);
  out = strip(await c2.cmd('formation start 天罡伏神陣'));
  assert.match(out, /只有隊長/);
  assert.equal(w.d.formation.active.size, 0);
  // 隊長開啟
  out = strip(await c1.cmd('formation start 天罡伏神陣'));
  assert.match(out, /開啟了天罡伏神陣/);
  assert.equal(w.d.formation.active.size, 1);
  const f = [...w.d.formation.active.values()][0];
  assert.equal(f.members.length, 2);
  assert.ok(f.members.includes(p1) && f.members.includes(p2));
  assert.match(strip(await c1.cmd('formation status')), /天罡伏神陣.*2\/3/);
  // 減傷 25%
  assert.equal(w.d.formation.reduceDamage(p1, 100), 75);
  // 下一次攻擊 +35%、對 Boss 再 +50%
  const boss = w.clone('w-pili/qitiandi-true');
  boss.level = 10; boss.busy = 99999; boss.hp = 50000; boss.moveTo(p1.room());
  const bossHit = w.d.formation.attackDamage(p1, boss, 100);
  assert.ok(bossHit.dmg > 135, `Boss 攻擊加成：${bossHit.dmg}`);
  const dummy = w.clone('village/wild-boar'); dummy.level = 10; dummy.busy = 99999; dummy.hp = 50000; dummy.moveTo(p1.room());
  const normalHit = w.d.formation.attackDamage(p2, dummy, 100);
  assert.ok(normalHit.dmg > 100 && normalHit.dmg < bossHit.dmg, 'Boss 加成高於一般敵人');
  // 實戰：合招定時對 Boss 造成傷害；戰鬥結束即解除
  w.d.combat.startFight(p1, boss, 'fight');
  const before = boss.hp;
  const r = w.d.combat.attack(p1, boss, { noDefense: true });
  assert.ok(r.dmg > 0);
  w.advance(11);
  assert.ok(boss.hp < before - r.dmg, '11 秒後合招追加傷害');
  assert.ok([...w.d.formation.active.values()][0].combos >= 1);
  assert.match(strip(await c1.cmd('formation status')), /已合招/);
  w.d.combat.stopFight(p1, boss);
  assert.equal(w.d.formation.active.size, 0, '戰鬥結束解除');
  assert.ok(p1._formationCd > w.pulses, '解除後進入冷卻');
  out = strip(await c1.cmd('formation start 天罡伏神陣'));
  assert.match(out, /冷卻/);
  out = strip(await c1.cmd('formation status'));
  assert.match(out, /冷卻/);
});

test('formation：3 人三先天合招、離開／死亡／時間到解除與冷卻後可重開', async () => {
  const w = makeWorld();
  const c1 = await newChar(w, 'tripleone', '陣一');
  const c2 = await newChar(w, 'tripletwo', '陣二');
  const c3 = await newChar(w, 'triplethree', '陣三');
  const p1 = c1.player, p2 = c2.player, p3 = c3.player;
  for (const p of [p1, p2, p3]) goto(w, p, 'village/square');
  let out = strip(await c1.cmd('formation start 三先天合招'));
  assert.match(out, /開啟了三先天合招/);
  let f = [...w.d.formation.active.values()][0];
  assert.equal(f.members.length, 3);
  assert.equal(w.d.formation.reduceDamage(p1, 100), 80);
  // 離開房間 → 解除
  goto(w, p2, 'village/clinic');
  out = strip(await c1.cmd('formation status'));
  assert.match(out, /沒有進行中的陣法/);
  assert.equal(w.d.formation.active.size, 0);
  // 冷卻後重開；死亡 → 解除
  w.advance(80);
  out = strip(await c1.cmd('formation start 三先天合招'));
  assert.match(out, /開啟了三先天合招/);
  p3.hp = 0;
  out = strip(await c1.cmd('formation status'));
  assert.match(out, /沒有進行中的陣法/);
  assert.equal(w.d.formation.active.size, 0);
  // 時間到解除
  w.advance(80);
  out = strip(await c1.cmd('formation start 天罡伏神陣'));
  assert.match(out, /開啟了天罡伏神陣/);
  assert.equal(w.d.formation.active.size, 1);
  w.advance(61);
  assert.equal(w.d.formation.active.size, 0, '60 秒後時間到解除');
});

test('formation 減傷實際作用於 combat.receiveDamage，且可手動 stop', async () => {
  const w = makeWorld();
  const { c1, p1, p2 } = await formPair(w, ['mitone', 'mittwo'], ['減傷甲', '減傷乙']);
  await c1.cmd('formation start 天罡伏神陣');
  const before = p1.hp;
  w.d.combat.receiveDamage(p1, 100, null);
  assert.equal(before - p1.hp, 75, '100 傷害經 25% 減傷罩後扣 75');
  const out = strip(await c1.cmd('formation stop'));
  assert.match(out, /已解除|散去|解除/);
  assert.equal(w.d.formation.active.size, 0);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { SIM_SECTS } from '../core/content/sims.js';

const strip = (t) => t.replace(/\{[A-Z]+\}/g, '');

async function hero(w, lv = 80) {
  const c = await newChar(w);
  const p = c.player;
  p.exp = 500000;
  for (const k of ['sword', 'blade', 'dodge', 'parry', 'force', 'unarmed']) p.skills[k] = lv;
  return { c, p };
}

function snakeRoom(w) {
  return [...w.rooms.values()].find((r) => r.livings().some((l) => l.protoId === 'mountains/bamboo-viper'));
}

test('ally targets：同區域的師傅不限距離都列出；50 級以上非師傅與別的區域不列；隔壁有警示但敵人不在時會說明', async () => {
  const w = makeWorld();
  const { c, p } = await hero(w, 10);
  const D = w.d.sim;
  const S = w.d.skills;
  // 俠客古道很大：在一頭，把敵人放到最遠的房間
  goto(w, p, 'w-xiake/train-33');
  const dist = D.distances(p);
  const far = w.zones.get('w-xiake').rooms.filter((r) => !r.has('safe')).sort((a, b) => (dist.get(b.id) ?? -1) - (dist.get(a.id) ?? -1))[0];
  assert.ok((dist.get(far.id) ?? 0) > 10, `最遠的房間 ${dist.get(far.id)} 步`);
  // 師傅可以挑戰（模擬玩家等級低於師傅）；50 級以上非師傅不行。
  const foe = w.clone('w-xiake/hong-qigong');
  foe.moveTo(far);
  assert.ok(S.power(foe) >= S.power(p) + 5);
  await c.cmd('ally targets');
  assert.ok((p.allyTargets || []).includes(foe), '同區域的遠處師傅也列出（不限距離）');
  const blocked = w.clone('w-xiake/shenlong-follower');
  blocked.moveTo(far);
  assert.ok(blocked.level > 50, '這是一般 >50 級對手');
  assert.ok(!D.candidates(p).includes(blocked), '50 級以上非師傅不能由模擬玩家挑戰');
  // 別的區域的不列
  const other = w.clone('w-xiake/hong-qigong');
  other.moveTo(w.room('w-jianghu/train-48'));
  assert.ok(!D.candidates(p).includes(other), '別的區域不列');
  assert.ok(D.candidates(p).every((l) => l.room().zone === 'w-xiake'));
  // 警示房間的敵人不在：說明
  const danger = [...w.rooms.values()].find((r) => Object.values(r.exits).some((x) => w.room(x)?.zone === r.zone && w.d.service.dangerOf(x) > S.power(p) + 15) && !r.has('safe'));
  goto(w, p, danger.id);
  for (const x of Object.values(danger.exits)) for (const l of w.room(x)?.livings() || []) if (!l.isPlayer && l.has('aggressive')) w.removeLiving(l);
  assert.match(strip(await c.cmd('ally targets')), /現在不在那裡——可能剛被打倒或走開了/);
});
test('模擬玩家 222 名，王國本土（王都與周邊）也遇得到；每個門派最多 3 名', () => {
  const w = makeWorld();
  const D = w.d.sim;
  const all = D.all();
  assert.equal(all.length, 222);
  const per = {};
  for (const s of all) per[s.sim.sect] = (per[s.sim.sect] || 0) + 1;
  assert.ok(Object.values(per).every((n) => n <= 3));
  const HOME = ['village', 'capital', 'mountains', 'wilds', 'eastwood', 'ruins', 'hasuha', 'abyss', 'peak'];
  const home = all.filter((s) => HOME.includes(s.room().zone));
  assert.ok(home.length >= 18, `王國本土 ${home.length} 名`);
  assert.ok(all.filter((s) => s.room().zone === 'capital').length >= 6, '王都一開服就有好幾位');
  assert.equal(new Set(all.map((s) => s.name)).size, 222, '名字不重複');
  // 沒有內功的門派也能正常生成與出招
  const noForce = SIM_SECTS.find((s) => !s.force);
  const sim = all.find((s) => s.sim.sect === noForce.id);
  assert.ok(sim && !sim.enabled.force);
  assert.ok(sim.attackMsgs?.length && sim.attackMsgs.every((m) => /「[^」]+」/.test(m)));
});

test('你先出手的主動攻擊敵人：打倒就直接死，不會先昏倒；牠先撲向你的才會先昏倒', async () => {
  const w = makeWorld();
  const { p } = await hero(w, 120);
  const C = w.d.combat;
  const room = snakeRoom(w);
  goto(w, p, room.id);
  for (const o of room.livings()) if (o !== p && o.protoId !== 'mountains/bamboo-viper') w.removeLiving(o);
  const [snake, other] = room.livings().filter((l) => l.protoId === 'mountains/bamboo-viper');
  // 你先出手
  C.startFight(p, snake, 'kill');
  C.receiveDamage(snake, snake.hp + 10, p);
  assert.ok(snake.dead, '直接死');
  // 牠先撲向你
  const s2 = other || w.clone('mountains/bamboo-viper');
  if (!other) s2.moveTo(room);
  w.d.life.AGGRO_GAP = Infinity;
  w.d.life.npcAct(s2);
  assert.ok(s2.targets.includes(p));
  C.receiveDamage(s2, s2.hp + 10, p);
  assert.ok(!s2.dead && s2.unconscious > 0, '伏擊你的先昏倒');
});

test('拿著兵器也能施展拳腳的絕招（空手打，不算兵器傷害）', async () => {
  const w = makeWorld();
  const { c, p } = await hero(w, 120);
  Object.assign(p.skills, { 'liuyun-palm': 60 });
  w.clone('common/steel-sword').moveTo(p);
  await c.cmd('wield 精鋼劍');
  await c.cmd('enable unarmed liuyun-palm');
  const list = strip(await c.cmd('perform'));
  assert.match(list, /雲濤拍岸/);
  assert.ok(w.d.skills.performStatus(p).some((x) => x.key === 'unarmed.paiyun'));
  goto(w, p, 'village/woods');
  for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
  const foe = w.clone('village/wild-boar');
  foe.moveTo(p.room());
  foe.hp = 99999;
  p.neili = 9999;
  const out = strip(await c.cmd('perform unarmed.paiyun boar'));
  assert.match(out, /雲濤拍岸/);
  assert.doesNotMatch(out, /施展雲濤拍岸要/);
  assert.ok(w.d.combat.baseDamage(p, 'unarmed', true) < w.d.combat.baseDamage(p, 'unarmed'), '空手打不算兵器傷害');
});

test('背包資料：左手的兵器回報 offhand，網頁版用來分頁與標示左右手', async () => {
  const w = makeWorld();
  const { c, p } = await hero(w);
  w.clone('common/steel-sword').moveTo(p);
  w.clone('common/steel-saber').moveTo(p);
  await c.cmd('wield 精鋼劍');
  await c.cmd('wield 精鋼刀');
  const inv = w.d.ui.inv(p);
  assert.equal(inv.items.find((x) => x.name === '精鋼劍').slot, 'weapon');
  assert.equal(inv.items.find((x) => x.name === '精鋼刀').slot, 'offhand');
  assert.ok(inv.items.every((x) => x.type), '每樣東西都有種類（分頁用）');
});

test('同區域隔壁房間有危險警示、而且敵人就在那裡時，ally targets 一定列得出來（全世界每個警示都檢查，包括剛好高 5 級的）', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const S = w.d.skills;
  const D = w.d.sim;
  const Sv = w.d.service;
  const missing = [];
  let checked = 0;
  let edge = 0;
  for (const lv of [10, 40, 80, 120]) {
    for (const k of ['sword', 'dodge', 'parry', 'force', 'unarmed']) p.skills[k] = lv;
    const P = S.power(p);
    for (const room of w.rooms.values()) {
      if (room.has('safe')) continue;
      for (const to of Object.values(room.exits)) {
        const r = w.room(to);
        if (!r || r.zone !== room.zone || !Sv.dangerFor(p, to)) continue;
        const foes = r.livings().filter((l) => !l.isPlayer && l.has('aggressive') && S.power(l) >= P + 5 && D.huntable(l));
        if (!foes.length) continue;
        goto(w, p, room.id);
        const list = D.candidates(p, 999);
        checked++;
        for (const f of foes) {
          if (S.power(f) - P === 5) edge++;
          if (!list.includes(f)) missing.push(`實力 ${P} 在「${room.name}」：${f.name}（${S.power(f)} 級）在「${r.name}」`);
        }
      }
    }
  }
  assert.ok(checked > 100, `檢查了 ${checked} 個情境`);
  assert.ok(edge > 0, '有涵蓋剛好高 5 級的情況');
  assert.deepEqual(missing, []);
  // 剛好高 5 級的可以結盟
  const foe = w.clone('w-xiake/shenlong-follower');
  for (const k of ['sword', 'dodge', 'parry', 'force', 'unarmed']) p.skills[k] = 60;
  foe.level = S.power(p) + 5;
  const sim = D.all()[0];
  sim.moveTo(p.room());
  foe.moveTo(p.room());
  assert.equal(D.allyCheck(p, sim, foe), null, '高 5 級（含）就能結盟討伐');
});

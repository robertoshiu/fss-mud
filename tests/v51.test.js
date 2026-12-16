import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

test('北冥神功：戰鬥吸取效率是吸星的 3 倍，但提升內力上限的吸取效率等同吸星大法', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const Cu = w.d.cultivate;
  const S = w.d.skills;
  const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, `${msg}: ${a} vs ${b}`);

  // 效率：吸星 1.8～2.7；北冥 = 3 倍吸星 = 5.4～8.1；北冥拓寬丹田效率 = 吸星效率（1.8～2.7）。
  for (const lv of [0, 100, 200]) {
    p.skills['xixing-dafa'] = lv;
    p.skills['beiming-shengong'] = lv;
    const xRate = 1.8 + 0.9 * (lv / 200);
    near(Cu.absorbRate(p, 'xixing-dafa'), xRate, `${lv} 級吸星效率`);
    near(Cu.absorbRate(p, 'beiming-shengong'), 3 * xRate, `${lv} 級北冥戰鬥效率＝3 倍吸星`);
    near(Cu.absorbRate(p, 'beiming-shengong'), 5.4 + 2.7 * (lv / 200), `${lv} 級北冥效率 540%～810%`);
    near(Cu.growRate(p, 'beiming-shengong'), xRate, `${lv} 級北冥拓寬效率＝吸星`);
    assert.equal(Cu.growRate(p, 'xixing-dafa'), 0, '吸星不拓寬丹田');
  }

  // 同時激發：北冥（3 倍）效率較高，取北冥。
  p.skills['xixing-dafa'] = 100;
  p.skills['beiming-shengong'] = 100;
  p.enabledSet = { force: ['xixing-dafa', 'beiming-shengong'] };
  assert.equal(S.forceWith(p, 'absorb'), 'beiming-shengong');

  // 實戰吸取：100 級北冥，雙方等級差決定基礎比例（一成／三成／半成）。
  w.d.combat.procChance = () => 1;
  p.exp = 500000;
  for (const k of ['force', 'sword', 'dodge', 'parry', 'unarmed']) p.skills[k] = 100;
  p.enabledSet = { force: ['beiming-shengong'] };
  p.enabled.force = 'beiming-shengong';
  goto(w, p, 'village/woods');
  for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
  const foe = w.clone('w-xiake/shenlong-follower');
  foe.moveTo(p.room());
  foe.maxNeili = 1000;
  foe.neili = 1000;
  const gap = S.power(p) - S.power(foe);
  const base = gap > 5 ? 0.3 : gap < -5 ? 0.05 : 0.1;
  const rate = Cu.absorbRate(p, 'beiming-shengong');
  const gRate = Cu.growRate(p, 'beiming-shengong');
  const take = Math.min(Math.round(1000 * base * rate), 900);
  // 拓寬只計「吸星效率」那部分：growTake = take × (gRate / rate) = take / 3。
  const growTake = take * (gRate / rate);
  const overGrow = 100 + growTake - 100;
  const up = Math.max(1, Math.floor(overGrow / 10));
  assert.ok(up < Math.floor(take / 10), `拓寬只算吸星效率，不是把 3 倍吸取全算進去（up=${up}, full=${Math.floor(take / 10)}）`);

  p.maxNeili = 100;
  p.neili = 100;
  Cu.absorb(p, foe);
  assert.equal(foe.neili, 1000 - take, '對方減少北冥 3 倍效率的內力');
  assert.equal(p.maxNeiliBase, 100 + up, '丹田基礎上限依「吸星效率」那部分拓寬');
  assert.equal(p.maxNeili, 100 + up);
  assert.equal(p.neili, p.maxNeili, '溢出後補到新上限');

  // 吸星同時狀態只吸 1/3 的量（北冥是 3 倍）；且吸星不拓寬。
  p.enabledSet = { force: ['xixing-dafa'] };
  p.enabled.force = 'xixing-dafa';
  p.maxNeili = 100000;
  p.neili = 0;
  w.pulses += 8;
  foe.neili = 1000;
  Cu.absorb(p, foe);
  const xTake = Math.min(Math.round(1000 * base * 2.25), 900);
  assert.equal(p.neili, xTake, '吸星補進自身內力（100 級 225%）');
  assert.ok(Math.abs(take - 3 * xTake) <= 2, `北冥吸取量約為吸星 3 倍（${take} vs ${xTake}）`);
  assert.equal(p.maxNeiliBase, 100000, '吸星不會拓寬丹田');
});

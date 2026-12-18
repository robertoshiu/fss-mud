import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

let seq = 0;

// 建立指定總實力的玩家（S.power：skills 150→55、200→72、220→78、300→105）。
async function fighter(w, lv = 300) {
  const ch = String.fromCharCode(0x7532 + seq);
  const c = await newChar(w, `fighter${String.fromCharCode(97 + seq)}`, `測試者${ch}`);
  seq++;
  const p = c.player;
  p.exp = 5_000_000;
  if (lv > 0) for (const k of ['force', 'sword', 'dodge', 'parry', 'unarmed']) p.skills[k] = lv;
  goto(w, p, 'village/woods');
  for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
  return { c, p };
}

function spawn(w, p, id, level) {
  const l = w.clone(id);
  l.moveTo(p.room());
  if (level !== undefined) l.level = level;
  return l;
}

test('擊殺公告：80 級門檻與複數型（一般怪）——只有比玩家高 10 級以上（弱勝強）才公告', async () => {
  const w = makeWorld();
  const C = w.d.combat;

  // 56 級金錢幫死士只是例子：80 級以下一律不公告，即使比玩家高 10 級以上。
  {
    const { c, p } = await fighter(w, 170); // 約 62 級
    goto(w, p, 'w-fengyun/gate-plaza');
    for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
    const foe = spawn(w, p, 'w-fengyun/lost-challenger');
    assert.equal(foe.level, 56);
    c.clear();
    C.die(foe, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '56 級一般人物被擊殺不公告');
  }
  {
    const { c, p } = await fighter(w, 150); // S.power 55
    for (const [id, lv, what] of [
      ['w-jianghu/linghu', 79, '79 級人物'],
      ['w-xiake/tr-ridge-bear', 79, '79 級野獸'],
      ['tower/g10', 79, '79 級 Boss'],
    ]) {
      const foe = spawn(w, p, id, lv);
      c.clear();
      C.die(foe, p);
      assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, `${what} 未達 80 級，以弱勝強也不公告`);
    }
  }
  {
    const { c, p } = await fighter(w, 300); // S.power 105
    const master = spawn(w, p, 'w-fengyun/porter'); // 查猛 60 級，門派師父
    assert.equal(master.level, 60);
    c.clear();
    C.die(master, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '60 級師門師父未達 80 級，不公告');
  }

  // 複數型（一般主動怪／野獸）：80 級以上只有比玩家高 10 級以上才公告。
  for (const [id, lv, name, gap] of [
    ['w-xiake/shenlong-follower', 80, '神龍教教眾', 25],
    ['w-xiake/tr-ridge-bear', 88, '雪嶺白羆', 33],
  ]) {
    const { c, p } = await fighter(w, 150); // S.power 55
    const foe = spawn(w, p, id, lv);
    c.clear();
    C.die(foe, p);
    assert.match(strip(c.text()), new RegExp(`【江湖】測試者.*擊敗了比自己高 ${gap} 級的${name}（${lv} 級）`), `${name}（${lv} 級）比玩家高 ${gap} 級 → 弱勝強公告`);
  }
  {
    const { c, p } = await fighter(w, 220); // S.power 78
    for (const [id, lv, what] of [
      ['w-xiake/tr-ridge-bear', 88, '88 級野獸（剛好高 10 級）'],
      ['w-xiake/shenlong-follower', 88, '88 級一般人物（高 10 級）'],
    ]) {
      const foe = spawn(w, p, id, lv);
      c.clear();
      C.die(foe, p);
      assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, `${what} 未超過 10 級，不公告`);
    }
    const { c: c1, p: p1 } = await fighter(w, 220); // S.power 78（前兩隻 88 級剛好 diff=10 會跳級至 83，需另起角）
    const b89 = spawn(w, p1, 'w-xiake/tr-ridge-bear', 89);
    c1.clear();
    C.die(b89, p1);
    assert.match(strip(c1.text()), /【江湖】測試者.*擊敗了比自己高 11 級的雪嶺白羆（89 級）/, '高 11 級 → 弱勝強公告');
    // 90 級以上的複數型也一樣：用未跳級的 78 級玩家測高 12 級弱勝強。
    const { c: c2, p: p2 } = await fighter(w, 220); // S.power 78
    const h90 = spawn(w, p2, 'w-xiake/shenlong-follower', 90);
    c2.clear();
    C.die(h90, p2);
    assert.match(strip(c2.text()), /【江湖】測試者.*擊敗了比自己高 12 級的神龍教教眾（90 級）/, '複數型 90 級、高 12 級 → 弱勝強公告');
  }
  {
    const { c, p } = await fighter(w, 300); // S.power 105
    // 複數型對手即使 90 級以上，比玩家低也不公告。
    for (const [id, lv, what] of [
      ['w-xiake/shenlong-follower', 85, '85 級神龍教教眾'],
      ['w-xiake/shenlong-follower', 90, '90 級神龍教教眾'],
      ['w-xiake/tr-ridge-bear', 90, '90 級雪嶺白羆'],
      ['w-pili/primal-beast', 90, '90 級洪荒古獸'],
      ['w-pili/mirror-shade', 90, '90 級鏡中幻影'],
    ]) {
      const foe = spawn(w, p, id, lv);
      c.clear();
      C.die(foe, p);
      assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, `${what} 是複數型且比玩家低，不公告`);
    }
    // 召喚出來的手下也算複數型：比玩家低不公告。
    const add = spawn(w, p, 'w-xiake/shenlong-follower', 90);
    add.summoned = true;
    c.clear();
    C.die(add, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '召喚手下（複數型）比玩家低，不公告');
  }
  {
    // 召喚手下若比玩家高 10 級以上，仍可以走弱勝強公告。
    const { c, p } = await fighter(w, 220); // S.power 78
    const add = spawn(w, p, 'w-xiake/shenlong-follower', 90);
    add.summoned = true;
    c.clear();
    C.die(add, p);
    assert.match(strip(c.text()), /【江湖】測試者.*擊敗了比自己高 12 級的神龍教教眾（90 級）/, '召喚手下比玩家高 12 級 → 弱勝強公告');
  }
});

test('擊殺公告：80 級以上非複數型（人物、Boss、菁英、試煉塔守關、師門師父）一律公告；非人物一般怪不在此列', async () => {
  const w = makeWorld();
  const C = w.d.combat;
  const { c, p } = await fighter(w, 300); // S.power 105

  // 80 級以上非複數型，即使比玩家低也一律公告。
  for (const [id, lv, name, re] of [
    ['tower/g10', 81, '蒼星虎', /擊殺了高階高手蒼星虎（81 級）/],
    ['tower/g10', 85, '蒼星虎', /擊殺了高階高手蒼星虎（85 級）/],
    ['tower/g15', 100, '劍聖幻影', /擊殺了高階高手劍聖幻影（100 級）/],
    ['tower/g22', 95, '嗔怒', /擊殺了高階高手嗔怒（95 級）/],
    ['w-jianghu/linghu', 85, '令狐沖', /擊殺了高階高手令狐沖（85 級）/],
    ['w-jianghu/linghu', 90, '令狐沖', /擊殺了高階高手令狐沖（90 級）/],
    ['w-fengyun/tianxia-senior', 90, '秦霜', /擊殺了師門師父秦霜（90 級）/],
  ]) {
    const foe = spawn(w, p, id, lv);
    c.clear();
    C.die(foe, p);
    assert.match(strip(c.text()), re, `${name}（${lv} 級）是非複數型且 80 級以上，即使比玩家低也要公告`);
  }

  // 非複數型且比玩家高 10 級以上：仍走弱勝強公告。
  {
    const { c: c2, p: p2 } = await fighter(w, 220); // S.power 78
    const h = spawn(w, p2, 'w-jianghu/linghu', 90);
    c2.clear();
    C.die(h, p2);
    assert.match(strip(c2.text()), /【江湖】測試者.*擊敗了比自己高 12 級的令狐沖（90 級）/, '非複數型高 12 級 → 弱勝強公告');
  }

  // 對照：80 級以上複數型一般怪，比玩家低時不公告（即使 90 級以上）。
  for (const [id, lv, what] of [
    ['w-xiake/shenlong-follower', 86, '86 級一般教眾'],
    ['w-xiake/shenlong-follower', 95, '95 級一般教眾'],
  ]) {
    const foe = spawn(w, p, id, lv);
    c.clear();
    C.die(foe, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, `${what} 是複數型且比玩家低，不公告`);
  }

  // 分水嶺：80 級以下即使非複數型也不公告。
  for (const [id, lv, what] of [
    ['w-jianghu/linghu', 79, '79 級人物'],
    ['w-xiake/tr-ridge-bear', 79, '79 級野獸'],
  ]) {
    const foe = spawn(w, p, id, lv);
    c.clear();
    C.die(foe, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, `${what} 未達 80 級，不公告`);
  }

  // 直接檢查三種判定。
  for (const [id, lv, target, plural, always] of [
    ['w-fengyun/lost-challenger', 56, false, true, false],
    ['w-xiake/shenlong-follower', 80, true, true, false],
    ['w-xiake/tr-ridge-bear', 88, true, true, false],
    ['w-pili/primal-beast', 158, true, true, false],
    ['w-pili/mirror-shade', 134, true, true, false],
    ['abyss/nanite-swarm', 90, true, true, false],
    ['w-jianghu/linghu', 79, false, false, false],
    ['w-jianghu/linghu', 80, true, false, true],
    ['tower/g10', 79, false, false, false],
    ['tower/g10', 80, true, false, true],
    ['tower/g15', 100, true, false, true],
    ['tower/g22', 95, true, false, true],
    ['w-fengyun/tianxia-senior', 90, true, false, true],
    ['w-fengyun/porter', 60, false, false, false],
    ['w-xiake/hong-qigong', 200, true, false, true],
    ['w-xiake/guojing', 200, true, false, true],
    ['w-fengyun/xiongba', 160, true, false, true],
  ]) {
    const l = w.clone(id);
    l.level = lv;
    assert.equal(C.isAnnounceTarget(l), target, `${id} Lv${lv} 是否達公告門檻`);
    assert.equal(C.isPluralTarget(l), plural, `${id} Lv${lv} 是否複數型`);
    assert.equal(C.isAlwaysAnnounceTarget(l), always, `${id} Lv${lv} 是否 80+ 非複數型一律公告`);
  }
  {
    const add = w.clone('w-xiake/tr-ridge-bear');
    add.level = 90;
    add.summoned = true;
    assert.equal(C.isPluralTarget(add), true, '召喚手下視為複數型');
    assert.equal(C.isAlwaysAnnounceTarget(add), false, '召喚手下不走一律公告');
  }
  {
    assert.equal(C.isPluralTarget({ flags: ['unique', 'aggressive'], level: 90, gender: 'male' }), false, 'unique 可覆寫成非複數型');
    assert.equal(C.isPluralTarget({ flags: ['plural'], level: 90, gender: 'female' }), true, 'plural 可覆寫成複數型');
  }
});

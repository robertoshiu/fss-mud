import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

let seq = 0;

// 建立指定總實力的玩家（S.power：skills 220→78、250→88、300→105；新角色技能低 → 5）。
async function fighter(w, lv = 300) {
  const ch = String.fromCharCode(0x7532 + seq); // 甲、乙、丙……
  const c = await newChar(w, `fighter${String.fromCharCode(97 + seq)}`, `測試者${ch}`);
  seq++;
  const p = c.player;
  p.exp = 5_000_000;
  if (lv > 0) for (const k of ['force', 'sword', 'dodge', 'parry', 'unarmed']) p.skills[k] = lv;
  goto(w, p, 'village/woods');
  for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
  return { c, p };
}

function spawn(w, p, id) {
  const l = w.clone(id);
  l.moveTo(p.room());
  return l;
}

test('擊殺公告：只發給高階存在，且「比玩家等級低的一般擊殺」不公告（Boss／師門師父例外）', async () => {
  const w = makeWorld();
  const C = w.d.combat;

  // 使用者舉例：約 61 級玩家擊殺 56 級金錢幫死士 → 不公告。
  {
    const { c, p } = await fighter(w, 170); // 約 62 級
    goto(w, p, 'w-fengyun/gate-plaza');
    for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
    const foe = w.clone('w-fengyun/lost-challenger');
    assert.equal(foe.name, '金錢幫死士');
    assert.equal(foe.level, 56);
    foe.moveTo(p.room());
    c.clear();
    C.die(foe, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '56 級一般人物被擊殺不公告');
  }

  // 80 級門檻：79 不公告；80、81 公告（玩家總實力 78，目標不是「比玩家低」的一般擊殺）。
  {
    const { c, p } = await fighter(w, 220); // S.power 78
    const h79 = spawn(w, p, 'w-jianghu/linghu');
    h79.level = 79;
    c.clear();
    C.die(h79, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '79 級人物不公告');

    for (const lv of [80, 81]) {
      const h = spawn(w, p, 'w-jianghu/linghu');
      h.level = lv;
      c.clear();
      C.die(h, p);
      assert.match(strip(c.text()), new RegExp(`【江湖】.*擊殺了高階高手令狐沖（${lv} 級）`), `${lv} 級人物要公告`);
    }
  }

  // 比玩家等級低的一般擊殺：80 級人物、90 級野獸、100 級人物，即使達到門檻也不公告。
  {
    const { c, p } = await fighter(w, 300); // S.power 105
    for (const [id, lv, what] of [
      ['w-jianghu/linghu', 80, '80 級人物'],
      ['w-jianghu/linghu', 100, '100 級人物'],
      ['w-xiake/tr-ridge-bear', 90, '90 級野獸'],
    ]) {
      const foe = spawn(w, p, id);
      foe.level = lv;
      c.clear();
      C.die(foe, p);
      assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, `${what} 比玩家（105 級）低，不公告`);
    }

    // 同等級（不低於玩家）的 105 級人物與野獸 → 公告。
    for (const [id, re] of [
      ['w-jianghu/linghu', /擊殺了高階高手令狐沖（105 級）/],
      ['w-xiake/tr-ridge-bear', /擊殺了高階野獸雪嶺白羆（105 級）/],
    ]) {
      const foe = spawn(w, p, id);
      foe.level = 105;
      c.clear();
      C.die(foe, p);
      assert.match(strip(c.text()), re, '同等級人物／野獸要公告');
    }
  }

  // 90 級野獸門檻：89 不公告；90、91 公告（玩家 88 級，目標比玩家高）。
  {
    const { c, p } = await fighter(w, 250); // S.power 88
    const b89 = spawn(w, p, 'w-xiake/tr-ridge-bear');
    b89.level = 89;
    c.clear();
    C.die(b89, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '89 級野獸不公告');

    for (const lv of [90, 91]) {
      const b = spawn(w, p, 'w-xiake/tr-ridge-bear');
      b.level = lv;
      c.clear();
      C.die(b, p);
      assert.match(strip(c.text()), new RegExp(`【江湖】.*擊殺了高階野獸雪嶺白羆（${lv} 級）`), `${lv} 級野獸要公告`);
    }
  }

  // 低階玩家以弱勝強：80 級以上人物、90 級以上野獸要公告；56 級一般人物不公告。
  {
    const { c, p } = await fighter(w, 0); // 剛出生，S.power 約 5
    const human80 = spawn(w, p, 'w-jianghu/linghu');
    human80.level = 80;
    c.clear();
    C.die(human80, p);
    assert.match(strip(c.text()), /【江湖】.*擊敗了比自己高.*令狐沖/, '以弱勝強打 80 級以上人物要公告');

    const beast = spawn(w, p, 'w-pili/primal-beast');
    c.clear();
    C.die(beast, p);
    assert.match(strip(c.text()), /【江湖】.*擊敗了比自己高.*洪荒古獸/, '以弱勝強打 90 級以上野獸要公告');

    const low = spawn(w, p, 'w-fengyun/lost-challenger');
    low.level = 56;
    c.clear();
    C.die(low, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '以弱勝強打 56 級一般人物也不公告');
  }

  // Boss 例外：非人物 Boss 超過 80 級仍公告，即使比玩家低；80 級整不公告。
  {
    const { c, p } = await fighter(w, 300); // S.power 105
    const b80 = spawn(w, p, 'tower/g10');
    b80.level = 80;
    c.clear();
    C.die(b80, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '80 級整的非人物 Boss 不公告');

    const b81 = spawn(w, p, 'tower/g10');
    b81.level = 81;
    c.clear();
    C.die(b81, p);
    assert.match(strip(c.text()), /【江湖】.*(擊敗了比自己高|擊殺了高階高手).*蒼星虎/, '81 級 Boss 即使比玩家低也公告');

    const b100 = spawn(w, p, 'tower/g15');
    c.clear();
    C.die(b100, p);
    assert.match(strip(c.text()), /【江湖】.*(擊敗了比自己高|擊殺了高階高手).*劍聖幻影/, '100 級 Boss 低於玩家也公告');

    const tribulation = spawn(w, p, 'common/star-tribulation');
    c.clear();
    C.die(tribulation, p);
    assert.match(strip(c.text()), /【江湖】.*(擊敗了比自己高|擊殺了高階高手).*星劫/, '180 級天劫 Boss 要公告');
  }

  // 師門師父例外：低於玩家的 60 級洪七公仍公告（沿用先前規則）。
  {
    const { c, p } = await fighter(w, 300);
    const master = spawn(w, p, 'w-xiake/hong-qigong');
    master.level = 60;
    c.clear();
    C.die(master, p);
    assert.match(strip(c.text()), /【江湖】.*擊殺了師門師父洪七公（60 級）/, '師門師父低於玩家仍公告');
  }

  // 非野獸、非人物、非 Boss 的高階怪物（例如塔裡 142 級嗔怒）不公告。
  {
    const { c, p } = await fighter(w, 300);
    const monster = spawn(w, p, 'tower/g22');
    c.clear();
    C.die(monster, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '非 Boss 的高階怪物不公告');
  }

  // 直接檢查目標門檻（isAnnounceTarget）與相對等級判斷（isLowerLevelKill）。
  for (const [id, lv, expected] of [
    ['w-fengyun/lost-challenger', 56, false],
    ['w-jianghu/linghu', 79, false],
    ['w-jianghu/linghu', 80, true],
    ['w-xiake/tr-ridge-bear', 89, false],
    ['w-xiake/tr-ridge-bear', 90, true],
    ['tower/g10', 80, false],
    ['tower/g10', 81, true],
    ['w-xiake/hong-qigong', 60, true],
  ]) {
    const l = w.clone(id);
    l.level = lv;
    assert.equal(C.isAnnounceTarget(l), expected, `${id} Lv${lv} 公告對象`);
  }
  {
    const { p } = await fighter(w, 300); // 105
    const lower = w.clone('w-jianghu/linghu');
    lower.level = 80;
    assert.equal(C.isLowerLevelKill(lower, p), true, '80 級人物低於 105 級玩家');
    const equal = w.clone('w-jianghu/linghu');
    equal.level = 105;
    assert.equal(C.isLowerLevelKill(equal, p), false, '同等級不算低');
    const boss = w.clone('tower/g15');
    assert.equal(C.isLowerLevelKill(boss, p), false, 'Boss 不受相對等級限制');
    const master = w.clone('w-xiake/hong-qigong');
    master.level = 60;
    assert.equal(C.isLowerLevelKill(master, p), false, '師門師父不受相對等級限制');
  }
});

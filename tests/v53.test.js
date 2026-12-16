import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

let seq = 0;

// 建立指定總實力的玩家（S.power：skills 150→55、220→78、230→82、240→85、300→105；新角色技能低 → 5）。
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

test('擊殺公告：80 級是分水嶺；80–89 一般對手只有高於玩家 10 級以上（弱勝強）才公告；90 級以上高階對手一律公告', async () => {
  const w = makeWorld();
  const C = w.d.combat;

  // 56 級金錢幫死士只是例子：任何低於 80 級的一般擊殺都不公告，即使比玩家低很多或高很多。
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

  // 80 級以下：即使目標比玩家高 10 級以上（弱勝強），也不公告；師門師父、Boss 也一樣。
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
    const master = spawn(w, p, 'w-xiake/hong-qigong', 60);
    c.clear();
    C.die(master, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '60 級師門師父未達 80 級，不公告（不再有師父例外）');
  }

  // 80–89 級一般對手：只有比玩家高 10 級以上（弱勝強）才公告；目標低於或差距不到 10 級不公告。
  {
    const { c, p } = await fighter(w, 150); // S.power 55
    for (const [id, lv, name, gap] of [
      ['w-jianghu/linghu', 80, '令狐沖', 25],
      ['w-jianghu/linghu', 81, '令狐沖', 26],
      ['w-xiake/tr-ridge-bear', 88, '雪嶺白羆', 33],
      ['tower/g10', 85, '蒼星虎', 30],
    ]) {
      const foe = spawn(w, p, id, lv);
      c.clear();
      C.die(foe, p);
      assert.match(strip(c.text()), new RegExp(`【江湖】測試者.*擊敗了比自己高 ${gap} 級的${name}（${lv} 級）`), `${lv} 級${name} 比玩家高 ${gap} 級，以弱勝強要公告`);
    }
  }
  {
    const { c, p } = await fighter(w, 220); // S.power 78
    for (const [id, lv, what] of [
      ['w-jianghu/linghu', 80, '80 級人物（差 2 級）'],
      ['w-xiake/tr-ridge-bear', 85, '85 級野獸（差 7 級）'],
      ['w-xiake/tr-ridge-bear', 88, '88 級野獸（剛好差 10 級）'],
      ['tower/g10', 85, '85 級 Boss（差 7 級）'],
    ]) {
      const foe = spawn(w, p, id, lv);
      c.clear();
      C.die(foe, p);
      assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, `${what} 未高於玩家 10 級，不公告`);
    }
    // 差 11 級 → 以弱勝強公告（89 級仍在 80–89 一般對手範圍）。
    const b89 = spawn(w, p, 'w-xiake/tr-ridge-bear', 89);
    c.clear();
    C.die(b89, p);
    assert.match(strip(c.text()), /【江湖】測試者.*擊敗了比自己高 11 級的雪嶺白羆（89 級）/);
  }
  {
    const { c, p } = await fighter(w, 0); // 剛出生，S.power 約 5
    const h80 = spawn(w, p, 'w-jianghu/linghu', 80);
    c.clear();
    C.die(h80, p);
    assert.match(strip(c.text()), /【江湖】測試者.*擊敗了比自己高 75 級的令狐沖（80 級）/);
    const low = spawn(w, p, 'w-jianghu/linghu', 79);
    c.clear();
    C.die(low, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '79 級仍不公告（80 是分水嶺）');
    const b90 = spawn(w, p, 'w-xiake/tr-ridge-bear', 90);
    c.clear();
    C.die(b90, p);
    assert.match(strip(c.text()), /【江湖】測試者.*擊敗了比自己高 85 級的雪嶺白羆（90 級）/);
  }

  // 80–89 級對手：低於玩家的擊殺不公告（Boss、師父亦同）；90 級以上高階對手不論高低都公告。
  {
    const { c, p } = await fighter(w, 300); // S.power 105
    for (const [id, lv, what] of [
      ['w-jianghu/linghu', 85, '85 級人物'],
      ['w-xiake/tr-ridge-bear', 85, '85 級野獸'],
      ['tower/g10', 85, '85 級 Boss'],
      ['tower/g10', 81, '81 級 Boss'],
    ]) {
      const foe = spawn(w, p, id, lv);
      c.clear();
      C.die(foe, p);
      assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, `${what} 低於玩家且未達 90 級，不公告`);
    }

    // 90 級以上：人物、野獸、Boss、師父、非野獸怪物，即使比玩家低也一律公告。
    for (const [id, lv, name, re] of [
      ['w-jianghu/linghu', 90, '令狐沖', /擊殺了高階高手令狐沖（90 級）/],
      ['w-xiake/tr-ridge-bear', 90, '雪嶺白羆', /擊殺了高階野獸雪嶺白羆（90 級）/],
      ['w-jianghu/linghu', 100, '令狐沖', /擊殺了高階高手令狐沖（100 級）/],
      ['tower/g15', 100, '劍聖幻影', /擊殺了高階高手劍聖幻影（100 級）/],
      ['tower/g22', 95, '嗔怒', /擊殺了高階高手嗔怒（95 級）/],
      ['w-xiake/hong-qigong', 93, '洪七公', /擊殺了師門師父洪七公（93 級）/],
    ]) {
      const foe = spawn(w, p, id, lv);
      c.clear();
      C.die(foe, p);
      assert.match(strip(c.text()), re, `${name}（${lv} 級）是 90 級以上高階對手，即使比玩家低也要公告`);
    }
  }

  // 90 級以上：玩家比目標低時，差距 >10 走「弱勝強」；差距 ≤10 或同級走「高階對手」公告。
  {
    const { c, p } = await fighter(w, 220); // S.power 78
    const h90 = spawn(w, p, 'w-jianghu/linghu', 90);
    c.clear();
    C.die(h90, p);
    assert.match(strip(c.text()), /【江湖】測試者.*擊敗了比自己高 12 級的令狐沖（90 級）/, '90 級且高 12 級 → 以弱勝強公告');
    const b90 = spawn(w, p, 'w-xiake/tr-ridge-bear', 90);
    c.clear();
    C.die(b90, p);
    assert.match(strip(c.text()), /【江湖】測試者.*擊敗了比自己高 12 級的雪嶺白羆（90 級）/);
  }
  {
    const { c, p } = await fighter(w, 240); // S.power 85
    const h90 = spawn(w, p, 'w-jianghu/linghu', 90);
    c.clear();
    C.die(h90, p);
    assert.match(strip(c.text()), /【江湖】.*擊殺了高階高手令狐沖（90 級）/, '90 級且高 5 級 → 高階對手公告');
    const b90 = spawn(w, p, 'w-xiake/tr-ridge-bear', 90);
    c.clear();
    C.die(b90, p);
    assert.match(strip(c.text()), /【江湖】.*擊殺了高階野獸雪嶺白羆（90 級）/);
  }

  // 直接檢查分水嶺與高階門檻。
  for (const [id, lv, target, high] of [
    ['w-fengyun/lost-challenger', 56, false, false],
    ['w-jianghu/linghu', 79, false, false],
    ['w-jianghu/linghu', 80, true, false],
    ['w-xiake/tr-ridge-bear', 89, true, false],
    ['w-xiake/tr-ridge-bear', 90, true, true],
    ['tower/g10', 81, true, false],
    ['tower/g10', 90, true, true],
    ['w-xiake/hong-qigong', 60, false, false],
    ['w-xiake/hong-qigong', 93, true, true],
    ['tower/g22', 142, true, true],
  ]) {
    const l = w.clone(id);
    l.level = lv;
    assert.equal(C.isAnnounceTarget(l), target, `${id} Lv${lv} 是否過 80 分水嶺`);
    assert.equal(C.isHighTierTarget(l), high, `${id} Lv${lv} 是否 90 級以上高階對手`);
  }
});

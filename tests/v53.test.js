import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

const STRONG_IDS = ['stronga', 'strongb', 'strongc', 'strongd', 'stronge', 'strongf', 'strongg', 'strongh', 'strongi', 'strongj'];
const STRONG_NAMES = ['強者甲', '強者乙', '強者丙', '強者丁', '強者戊', '強者己', '強者庚', '強者辛', '強者壬', '強者癸'];
const WEAK_IDS = ['weaka', 'weakb', 'weakc', 'weakd'];
const WEAK_NAMES = ['弱者甲', '弱者乙', '弱者丙', '弱者丁'];
let strongSeq = 0;
let weakSeq = 0;

async function strong(w, lv = 300) {
  const i = strongSeq++;
  const c = await newChar(w, STRONG_IDS[i], STRONG_NAMES[i]);
  const p = c.player;
  p.exp = 5_000_000;
  for (const k of ['force', 'sword', 'dodge', 'parry', 'unarmed']) p.skills[k] = lv;
  goto(w, p, 'village/woods');
  for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
  return { c, p };
}

async function weak(w) {
  const i = weakSeq++;
  const c = await newChar(w, WEAK_IDS[i], WEAK_NAMES[i]);
  const p = c.player;
  goto(w, p, 'village/woods');
  for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
  return { c, p };
}

test('擊殺公告門檻：80 級以上人物與 90 級以上野獸才公告；56 級金錢幫死士不公告', async () => {
  const w = makeWorld();
  // 使用者回報的案例：61 級玩家在風雲城・中心廣場擊殺 56 級金錢幫死士，不應公告。
  {
    const c = await newChar(w, 'testera', '測試者甲');
    const p = c.player;
    p.exp = 500_000;
    for (const k of ['force', 'sword', 'dodge', 'parry', 'unarmed']) p.skills[k] = 170; // 約 61 級
    goto(w, p, 'w-fengyun/gate-plaza');
    for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
    const foe = w.clone('w-fengyun/lost-challenger');
    assert.equal(foe.name, '金錢幫死士');
    assert.equal(foe.level, 56);
    foe.moveTo(p.room());
    c.clear();
    w.d.combat.die(foe, p);
    const out = strip(c.text());
    assert.doesNotMatch(out, /【江湖】|擊殺了|擊敗了/, '56 級人物被擊殺不公告');
  }

  // 80 級以下人物：即使對方比玩家弱（或是以弱勝強）也不公告。
  {
    const { c, p } = await strong(w);
    const human = w.clone('w-jianghu/linghu');
    human.level = 79;
    human.moveTo(p.room());
    c.clear();
    w.d.combat.die(human, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '79 級人物不公告');
  }
  {
    const { c, p } = await weak(w);
    const foe = w.clone('w-fengyun/lost-challenger');
    foe.level = 56;
    foe.moveTo(p.room());
    c.clear();
    w.d.combat.die(foe, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '低階玩家以弱勝強打 56 級人物也不公告');
  }

  // 80 級以上人物：80 級整與 81 級都公告（強玩家擊殺，走「高階高手」格式）。
  for (const lv of [80, 81]) {
    const { c, p } = await strong(w);
    const human = w.clone('w-jianghu/linghu');
    human.level = lv;
    human.moveTo(p.room());
    c.clear();
    w.d.combat.die(human, p);
    assert.match(strip(c.text()), new RegExp(`【江湖】.*擊殺了高階高手令狐沖（${lv} 級）`), `${lv} 級人物要公告`);
  }

  // 低階玩家以弱勝強打 80 級以上人物：公告。
  {
    const { c, p } = await weak(w);
    const foe = w.clone('w-jianghu/linghu');
    foe.level = 80;
    foe.moveTo(p.room());
    c.clear();
    w.d.combat.die(foe, p);
    assert.match(strip(c.text()), /【江湖】.*擊敗了比自己高.*令狐沖/, '以弱勝強打 80 級以上人物要公告');
  }

  // 野獸：89 級不公告；90、91 級公告（強玩家擊殺，走「高階野獸」格式）。
  {
    const { c, p } = await strong(w);
    const beast = w.clone('w-xiake/tr-ridge-bear');
    beast.level = 89;
    beast.moveTo(p.room());
    c.clear();
    w.d.combat.die(beast, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '89 級野獸不公告');
  }
  for (const lv of [90, 91]) {
    const { c, p } = await strong(w);
    const beast = w.clone('w-xiake/tr-ridge-bear');
    beast.level = lv;
    beast.moveTo(p.room());
    c.clear();
    w.d.combat.die(beast, p);
    assert.match(strip(c.text()), new RegExp(`【江湖】.*擊殺了高階野獸雪嶺白羆（${lv} 級）`), `${lv} 級野獸要公告`);
  }

  // 低階玩家以弱勝強打 90 級以上野獸：公告。
  {
    const { c, p } = await weak(w);
    const beast = w.clone('w-pili/primal-beast');
    beast.moveTo(p.room());
    c.clear();
    w.d.combat.die(beast, p);
    assert.match(strip(c.text()), /【江湖】.*擊敗了比自己高.*洪荒古獸/, '以弱勝強打 90 級以上野獸要公告');
  }

  // 非野獸、非人物的高階怪物（非 Boss，例如塔裡 142 級嗔怒）不公告；Boss 仍以 >80 為準。
  {
    const { c, p } = await strong(w);
    const monster = w.clone('tower/g22');
    monster.moveTo(p.room());
    c.clear();
    w.d.combat.die(monster, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '非 Boss 的高階怪物不公告');
  }
  {
    const { c, p } = await strong(w);
    const lowBoss = w.clone('tower/g10');
    lowBoss.level = 80;
    lowBoss.moveTo(p.room());
    c.clear();
    w.d.combat.die(lowBoss, p);
    assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '80 級整的非人物 Boss 不公告（Boss 門檻為超過 80）');

    const highBoss = w.clone('tower/g10');
    highBoss.level = 81;
    highBoss.moveTo(p.room());
    c.clear();
    w.d.combat.die(highBoss, p);
    assert.match(strip(c.text()), /【江湖】.*(擊敗了比自己高|擊殺了高階高手).*蒼星虎/, '81 級非人物 Boss 要公告');
  }

  // 公告門檻以實際 level 判斷，與等級壓縮後的 S.power 無關。
  for (const [id, lv, expected] of [
    ['w-fengyun/lost-challenger', 56, false],
    ['w-jianghu/linghu', 79, false],
    ['w-jianghu/linghu', 80, true],
    ['w-xiake/tr-ridge-bear', 89, false],
    ['w-xiake/tr-ridge-bear', 90, true],
    ['tower/g10', 80, false],
    ['tower/g10', 81, true],
  ]) {
    const l = w.clone(id);
    l.level = lv;
    assert.equal(w.d.combat.isAnnounceTarget(l), expected, `${id} Lv${lv} 公告對象`);
  }
});

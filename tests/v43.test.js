import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { FAMILIES } from '../core/realms.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

async function hero(w, lv = 90) {
  const c = await newChar(w);
  const p = c.player;
  p.exp = 500000;
  for (const k of ['sword', 'dodge', 'parry', 'force', 'unarmed']) p.skills[k] = lv;
  return { c, p };
}

test('全部師父（含二階掌門）都沒有 nokill；可以動手、可以擊殺', async () => {
  const w = makeWorld();
  const masters = [...w.protos.values()].filter((p) => p.master && !p.master.public && FAMILIES[p.master.family]?.world !== '凡人修仙・人界篇');
  // sects78 擴充後為 78 派 ×（rank1＋rank2）＝156 位；以實際門派數動態核對，不再硬寫 112。
  const famCount = new Set(masters.map((m) => m.master.family)).size;
  assert.equal(famCount, 78, '78 個可拜師門派');
  assert.equal(masters.length, famCount * 2, '每派 rank1＋rank2 兩位師父');
  for (const m of masters) assert.ok(!(m.flags || []).includes('nokill'), `${m.id} 沒有 nokill`);

  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'village/woods');
  const hong = w.clone('w-xiake/hong-qigong');
  hong.moveTo(p.room());
  assert.ok(!hong.has('nokill'), '洪七公可以動手');
  assert.equal(w.d.combat.canAttack(p, hong, 'kill'), null, '洪七公不是 nokill 對象');
  const out = strip(await c.cmd('kill 洪七公'));
  assert.match(out, /納命來/);
  assert.ok(p.targets.includes(hong), '可以對洪七公發起死鬥');
});

test('非複數型的師門師父與人物 80 級以上一律公告；80 級以下不公告見 v50/v53', async () => {
  const w = makeWorld();
  const { c, p } = await hero(w, 240);
  const S = w.d.skills;
  goto(w, p, 'village/woods');

  // 師父：秦霜 90 級（非複數型），比玩家 85 級高 5 級（不會觸發「以弱勝強」公告），走一般高階公告。
  const master = w.clone('w-fengyun/tianxia-senior');
  master.moveTo(p.room());
  c.clear();
  w.d.combat.die(master, p);
  assert.match(strip(c.text()), new RegExp(`【江湖】${p.name}（${S.power(p)} 級）在「[^」]+」擊殺了師門師父秦霜（${master.level} 級）！`));

  // 一般高階對手（80 級以上），也走同一則公告。
  const foe = w.clone('w-jianghu/linghu');
  assert.ok(foe.level > 50);
  assert.ok(!foe.has('nokill'), '50 級以上對手載入後就沒有 nokill');
  foe.moveTo(p.room());
  foe.level = S.power(p) + 5;
  c.clear();
  w.d.combat.die(foe, p);
  assert.match(strip(c.text()), new RegExp(`【江湖】${p.name}（${S.power(p)} 級）在「[^」]+」擊殺了高階高手令狐沖（${foe.level} 級）！`));
});

test('50 級以下的一般 NPC 仍保留 nokill；不能殺、也不會被公告', async () => {
  const w = makeWorld();
  const { c, p } = await hero(w);
  goto(w, p, 'village/woods');
  assert.equal(w.protos.get('village/elder').level <= 50, true);
  assert.ok(w.protos.get('village/elder').flags.includes('nokill'), '低階 NPC 仍保留 nokill');
  const elder = w.clone('village/elder');
  elder.moveTo(p.room());
  assert.equal(w.d.combat.isProtected(elder), true);
  assert.match(w.d.combat.canAttack(p, elder, 'kill'), /不是你能動手的對象/);
  c.clear();
  const out = strip(await c.cmd(`kill ${elder.name}`));
  assert.match(out, /不是你能動手的對象/);
  assert.ok(!elder.dead, '低階 NPC 沒有被打死');
  assert.doesNotMatch(strip(c.text()), /擊殺了/);
});

test('超過 50 級的既有 spar 對手不再是 nokill，但切磋仍可用', async () => {
  const w = makeWorld();
  for (const id of ['w-pili/yiqixing', 'w-pili/qingyangzi', 'w-pili/tianji']) {
    const p = w.protos.get(id);
    assert.ok(p.flags.includes('spar'), `${id} 可以切磋`);
    assert.ok(!p.flags.includes('nokill'), `${id} 不再是 nokill`);
    assert.equal(w.d.combat.isProtected(p), false, `${id} 可被擊殺`);
  }
});

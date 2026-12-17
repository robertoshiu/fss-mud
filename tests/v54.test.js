import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

const MAIN = [
  ['w-fengyun/xiongba', '雄霸', 300],
  ['w-fengyun/nie-feng', '聶風', 240],
  ['w-fengyun/bu-jingyun', '步驚雲', 242],
  ['w-fengyun/kongci', '孔慈', 170],
  ['w-fengyun/duanlang', '斷浪', 232],
  ['w-fengyun/youruo', '幽若', 165],
];

test('天下會主要角色：雄霸、聶風、步驚雲等加入風雲城，招式、裝備與風雲堂齊備', () => {
  const w = makeWorld();
  const S = w.d.skills;
  assert.deepEqual(w.validate(), [], '世界驗證乾淨');

  // 人物與等級（原作戰力重構）：天下會由雄霸（300）領軍，聶風 240／步驚雲 242／斷浪 232，秦霜仍在南城門接引。
  for (const [id, name, level] of MAIN) {
    const p = w.protos.get(id);
    assert.ok(p, `${name}存在`);
    assert.equal(p.name, name);
    assert.equal(p.kind, 'npc');
    assert.equal(p.level, level, `${name} 等級 ${level}`);
    assert.ok(p.gender === 'male' || p.gender === 'female');
    if (id === 'w-fengyun/xiongba') assert.equal(p.master?.family, 'tianxia', '雄霸是天下會入門師父');
    else assert.ok(!p.master, `${name} 不是入門師父（秦霜、獨孤一方等入門師父除外）`);
  }
  assert.equal(w.protos.get('w-fengyun/tianxia-senior').name, '秦霜');
  assert.equal(w.protos.get('w-fengyun/tianxia-senior').master.family, 'tianxia');
  assert.equal(w.protos.get('w-fengyun/tianxia-senior').title, '天霜堂堂主');
  assert.ok(w.protos.get('w-fengyun/xiongba').level > w.protos.get('w-fengyun/nie-feng').level);
  assert.ok(w.protos.get('w-fengyun/xiongba').level > w.protos.get('w-fengyun/bu-jingyun').level);

  // 雄霸：三分歸元氣＋三絕（排雲掌、天霜拳、風神腿）。
  const xb = w.protos.get('w-fengyun/xiongba');
  for (const art of ['sanfen-guiyuan', 'paiyun-zhang', 'tianshuang-quan', 'fengshen-tui']) {
    assert.ok(S.def(art), `${S.name(art)} 定義存在`);
    assert.equal(xb.skills[art], 300, `雄霸會 ${S.name(art)}`);
  }
  assert.deepEqual(xb.enable, { force: 'sanfen-guiyuan', unarmed: 'paiyun-zhang', parry: 'paiyun-zhang', dodge: 'fengshen-tui' });
  assert.deepEqual(xb.abilities.map((a) => a.name), ['排雲掌', '天霜拳', '風神腿', '三分歸元氣']);
  assert.equal(xb.weapon, 'xiongba-gauntlets');
  assert.deepEqual(xb.wear, ['xiongba-robe']);
  assert.ok(xb.carry.includes('tianxia-token'));

  // 聶風：風神腿、傲寒六訣、冰心訣；雪飲刀、風神靴。
  const nf = w.protos.get('w-fengyun/nie-feng');
  for (const art of ['fengshen-tui', 'aohan-liujue', 'bingxin-jue', 'sanfen-guiyuan']) assert.ok(nf.skills[art] > 0, `聶風會 ${S.name(art)}`);
  assert.equal(nf.enable.force, 'bingxin-jue');
  assert.equal(nf.enable.unarmed, 'fengshen-tui');
  assert.equal(nf.enable.blade, 'aohan-liujue');
  assert.deepEqual(nf.abilities.map((a) => a.name), ['風神腿', '傲寒六訣', '風捲殘雲', '冰心訣']);
  assert.equal(nf.weapon, 'xueyin-blade');
  assert.deepEqual(nf.wear, ['fengshen-boots', 'tianxia-robe']);
  assert.equal(S.pick(w.clone('w-fengyun/nie-feng'), 'blade'), 'aohan-liujue');
  assert.equal(S.pick(w.clone('w-fengyun/nie-feng'), 'force'), 'bingxin-jue');

  // 步驚雲：排雲掌、霍家劍法、麒麟臂；絕世好劍、麒麟臂甲。
  const bj = w.protos.get('w-fengyun/bu-jingyun');
  for (const art of ['paiyun-zhang', 'huojia-jianfa', 'qilin-bi', 'sanfen-guiyuan']) assert.ok(bj.skills[art] > 0, `步驚雲會 ${S.name(art)}`);
  assert.equal(bj.enable.sword, 'huojia-jianfa');
  assert.equal(bj.enable.unarmed, 'paiyun-zhang');
  assert.deepEqual(bj.abilities.map((a) => a.name), ['排雲掌', '霍家劍法', '麒麟臂', '麒麟烈焰']);
  assert.equal(bj.weapon, 'jueshi-sword');
  assert.deepEqual(bj.wear, ['qilin-armguard', 'tianxia-robe']);
  assert.equal(S.pick(w.clone('w-fengyun/bu-jingyun'), 'unarmed'), 'paiyun-zhang');

  // 其他主要角色：孔慈、斷浪、幽若也有技能與裝備；斷浪會蝕日劍法、火麟劍。
  const dl = w.protos.get('w-fengyun/duanlang');
  assert.ok(dl.skills['shiri-jianfa'] >= 120);
  assert.equal(dl.weapon, 'huolin-sword');
  assert.ok(dl.abilities.some((a) => a.name === '蝕日劍法'));
  assert.ok(w.protos.get('w-fengyun/kongci').skills['sanfen-guiyuan'] > 0);
  assert.ok(w.protos.get('w-fengyun/youruo').skills['paiyun-zhang'] > 0);

  // 新武功定義與招式：名稱、類別、絕招、秘笈對應。
  const ARTS = {
    'paiyun-zhang': ['排雲掌', ['unarmed', 'parry']],
    'fengshen-tui': ['風神腿', ['unarmed', 'dodge']],
    'bingxin-jue': ['冰心訣', ['force']],
    'aohan-liujue': ['傲寒六訣', ['blade', 'parry']],
    'huojia-jianfa': ['霍家劍法', ['sword', 'parry']],
    'qilin-bi': ['麒麟臂', ['unarmed', 'parry']],
    'shiri-jianfa': ['蝕日劍法', ['sword', 'parry']],
  };
  for (const [id, [name, cats]] of Object.entries(ARTS)) {
    const d = S.def(id);
    assert.equal(d.name, name);
    assert.deepEqual(d.cats, cats);
    assert.equal(d.school, 'tianxia');
    if (id !== 'bingxin-jue') {
      assert.ok(d.actions?.length >= 3, `${name} 有出招敘述`);
      assert.ok(Object.keys(d.performs || {}).length >= 2, `${name} 有絕招`);
    }
  }
  for (const [id, art] of Object.entries({
    'paiyun-manual': 'paiyun-zhang', 'fengshen-manual': 'fengshen-tui', 'aohan-manual': 'aohan-liujue',
    'bingxin-manual': 'bingxin-jue', 'huojia-manual': 'huojia-jianfa', 'qilin-manual': 'qilin-bi', 'shiri-manual': 'shiri-jianfa',
  })) {
    const it = w.protos.get(`w-fengyun/${id}`);
    assert.ok(it, `${id} 存在`);
    assert.equal(it.book.skill, art, `${it.name} 教 ${S.name(art)}`);
  }

  // 裝備：數值、需求與對應角色。
  const GEAR = {
    'xiongba-robe': ['armor', 'body', 18],
    'xiongba-gauntlets': ['weapon', 'unarmed', 44],
    'xueyin-blade': ['weapon', 'blade', 50],
    'fengshen-boots': ['armor', 'feet', 9],
    'jueshi-sword': ['weapon', 'sword', 52],
    'qilin-armguard': ['armor', 'hands', 10],
    'huolin-sword': ['weapon', 'sword', 44],
  };
  for (const [id, [type, key, value]] of Object.entries(GEAR)) {
    const it = w.protos.get(`w-fengyun/${id}`);
    assert.equal(it.type, type);
    if (type === 'weapon') {
      assert.equal(it.weapon.skill, key);
      assert.equal(it.weapon.damage, value);
    } else {
      assert.equal(it.armor.slot, key);
      assert.equal(it.armor.ac, value);
    }
    assert.ok(it.req?.realm, `${id} 有境界需求`);
  }

  // 風雲堂：南城門西側，六名角色都在；地圖雙向；詩號已掛上。
  assert.equal(w.room('w-fengyun/entry').exits.west, 'w-fengyun/tianxia-hall');
  assert.equal(w.room('w-fengyun/tianxia-hall').exits.east, 'w-fengyun/entry');
  const hall = w.room('w-fengyun/tianxia-hall');
  const names = hall.spawns.map((s) => String(s.id || s.npc).replace('w-fengyun/', ''));
  for (const id of ['xiongba', 'nie-feng', 'bu-jingyun', 'kongci', 'duanlang', 'youruo']) assert.ok(names.includes(id), `風雲堂刷 ${id}`);
  const lv = w.zones.get('w-fengyun').world.levels;
  assert.equal(lv, '45–85');
  for (const id of ['xiongba', 'nie-feng', 'bu-jingyun']) {
    const p = w.protos.get(`w-fengyun/${id}`);
    assert.ok(Array.isArray(p.poem) && p.poem.length >= 2, `${p.name} 有詩號`);
  }

  // 裝備/秘笈都有可擊殺來源；新角色可被擊殺（無 nokill）。
  for (const [id] of MAIN) {
    const p = w.protos.get(id);
    assert.ok(!(p.flags || []).includes('nokill'), `${p.name} 可被擊殺`);
    assert.ok(w.d.combat.isAnnounceTarget(w.clone(id)), `${p.name} 是擊殺公告對象（人物 80+）`);
  }

  // 模擬玩家不與新角色撞名：原本的模擬玩家「孔慈」改名「慈心」，不能再含「孔慈」字樣。
  const simNames = w.d.sim.all().map((s) => s.name);
  assert.ok(!simNames.some((n) => n.includes('孔慈')), '模擬玩家不與新 NPC 孔慈撞名（含包含關係）');
  assert.ok(simNames.includes('慈心'));
});

test('天下會新角色實戰：招式會施展、屍體有專屬裝備、秘笈可研讀', async () => {
  const w = makeWorld();
  const C = w.d.combat;
  const S = w.d.skills;
  const c = await newChar(w);
  const p = c.player;
  p.exp = 5_000_000;
  for (const k of ['force', 'sword', 'blade', 'unarmed', 'parry', 'dodge']) p.skills[k] = 350;
  p.skills.literate = 100;
  goto(w, p, 'w-fengyun/tianxia-hall');
  for (const o of [...p.room().livings()]) if (o !== p) w.removeLiving(o);

  // 雄霸：被殺會公告，屍體有主袍、拳套、令牌。
  const xb = w.clone('w-fengyun/xiongba');
  xb.moveTo(p.room());
  c.clear();
  C.die(xb, p);
  assert.match(strip(c.text()), /【江湖】.*(擊敗了比自己高|擊殺了高階高手).*雄霸/, '雄霸被殺要公告');
  const corpse = p.room().inv.find((o) => o.name === '雄霸的屍體');
  assert.ok(corpse, '雄霸留下屍體');
  const corpseIds = corpse.inv.map((i) => i.protoId);
  for (const id of ['w-fengyun/xiongba-robe', 'w-fengyun/xiongba-gauntlets', 'w-fengyun/tianxia-token']) {
    assert.ok(corpseIds.includes(id), `雄霸屍體有 ${id}`);
  }

  // 聶風：實戰會用風神腿／傲寒六訣／冰心訣等招式；屍體有雪飲刀、風神靴。
  const nf = w.clone('w-fengyun/nie-feng');
  nf.moveTo(p.room());
  p.hp = 9_999_999;
  c.clear();
  for (let i = 0; i < 20; i++) C.attack(nf, p, { noDefense: true });
  const nfOut = strip(c.text());
  assert.ok(/風神腿|傲寒六訣|風捲殘雲|冰心訣/.test(nfOut), '聶風實戰會使出招牌招式');
  c.clear();
  nf.hp = 126;
  C.die(nf, p);
  const nfCorpse = p.room().inv.find((o) => o.name === '聶風的屍體');
  assert.ok(nfCorpse, '聶風留下屍體');
  const nfIds = nfCorpse.inv.map((i) => i.protoId);
  for (const id of ['w-fengyun/xueyin-blade', 'w-fengyun/fengshen-boots', 'w-fengyun/tianxia-robe']) {
    assert.ok(nfIds.includes(id), `聶風屍體有 ${id}`);
  }
  assert.ok(Object.values(nf.drops || {}).length || nf.drops.length >= 1);

  // 步驚雲：實戰會用排雲掌／霍家劍法／麒麟臂。
  const bj = w.clone('w-fengyun/bu-jingyun');
  bj.moveTo(p.room());
  p.hp = 9_999_999;
  c.clear();
  for (let i = 0; i < 20; i++) C.attack(bj, p, { noDefense: true });
  const bjOut = strip(c.text());
  assert.ok(/排雲掌|霍家劍法|麒麟臂|麒麟烈焰/.test(bjOut), '步驚雲實戰會使出招牌招式');
  c.clear();
  bj.hp = 126;
  C.die(bj, p);
  const bjCorpse = p.room().inv.find((o) => o.name === '步驚雲的屍體');
  assert.ok(bjCorpse, '步驚雲留下屍體');
  const bjIds = bjCorpse.inv.map((i) => i.protoId);
  for (const id of ['w-fengyun/jueshi-sword', 'w-fengyun/qilin-armguard', 'w-fengyun/tianxia-robe']) {
    assert.ok(bjIds.includes(id), `步驚雲屍體有 ${id}`);
  }

  // 秘笈可研讀：排雲掌秘笈需要基本拳腳火候；讀了會累積排雲掌。
  const manual = w.clone('w-fengyun/paiyun-manual');
  manual.moveTo(p);
  p.jing = 99999;
  p.skills.unarmed = 350;
  delete p.skills['paiyun-zhang'];
  await c.cmd('study 排雲掌秘笈 3');
  assert.ok((p.skills['paiyun-zhang'] || 0) > 0 || (p.pts?.['paiyun-zhang'] || 0) > 0, '排雲掌秘笈可讀出排雲掌');
  assert.ok(S.def('paiyun-zhang'));
});

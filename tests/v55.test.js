import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

const ROSTER = {
  'wu-ming': ['無名', 370, ['elite', 'main']],
  'jian-sheng': ['劍聖', 298, ['boss', 'main']],
  'jue-wushen': ['絕無神', 355, ['boss', 'main', 'spar']],
  'di-shitian': ['帝釋天', 400, ['boss', 'main', 'spar']],
  'di-er-meng': ['第二夢', 162, ['main']],
  'dugu-ming': ['獨孤鳴', 100, ['main']],
  'jian-chen': ['劍晨', 110, ['elite', 'main']],
  'huai-kong': ['懷空', 230, ['elite', 'main']],
  'jue-xin': ['絕心', 120, ['elite', 'main']],
  'po-jun': ['破軍', 120, ['elite', 'main', 'spar']],
};

test('風雲正反派擴充：無名200、雄霸160、聶風／步驚雲／劍聖／斷浪120，角色、招式、裝備、秘笈與地圖齊備', () => {
  const w = makeWorld();
  const S = w.d.skills;
  const C = w.d.combat;
  assert.deepEqual(w.validate(), [], '世界驗證乾淨');

  // 指名等級。
  // 依 level-rebalance（原作戰力重構）：無名 370、雄霸 300、聶風 240、步驚雲 242、劍聖 298、斷浪 232。
  const levels = { 'wu-ming': 370, xiongba: 300, 'nie-feng': 240, 'bu-jingyun': 242, 'jian-sheng': 298, duanlang: 232 };
  for (const [id, lv] of Object.entries(levels)) {
    const p = w.protos.get(`w-fengyun/${id}`);
    assert.ok(p, `${id} 存在`);
    assert.equal(p.level, lv, `${p.name} 等級 ${lv}`);
  }
  assert.ok(w.protos.get('w-fengyun/wu-ming').level > w.protos.get('w-fengyun/xiongba').level, '無名 370 高於雄霸 300');
  assert.equal(w.protos.get('w-fengyun/xiongba').level, 300);
  // 風雲城已依正反派組成可拜師門：無名（中華閣）、絕無神（無神絕宮）、帝釋天（天門）、劍聖（無雙城）現在都是二階掌門；
  // 其入門師父分別是劍晨、絕心、破軍、獨孤一方（見 v58/v61）；其餘正反派角色仍可挑戰、可擊殺。
  const MASTER_FAMILY = {
    'wu-ming': ['zhonghua', 2], 'jue-wushen': ['wushen', 2], 'di-shitian': ['tianmen', 2], 'jian-sheng': ['wushuang', 2],
    'jian-chen': ['zhonghua', 1], 'jue-xin': ['wushen', 1], 'po-jun': ['tianmen', 1],
  };
  for (const [id, [name, lv, flags]] of Object.entries(ROSTER)) {
    const p = w.protos.get(`w-fengyun/${id}`);
    assert.ok(p, `${name} 存在`);
    assert.equal(p.name, name);
    assert.equal(p.level, lv, `${name} 等級`);
    if (MASTER_FAMILY[id]) {
      const [fam, rank] = MASTER_FAMILY[id];
      assert.equal(p.master?.family, fam, `${name} 是 ${fam} 的${rank === 2 ? '二階掌門' : '入門師父'}`);
      assert.equal(p.master.rank, rank);
      if (rank === 2) assert.equal(p.master.minContrib, 20, `${name} 需要師門貢獻 20`);
    } else {
      assert.ok(!p.master, `${name} 不是入門師父`);
    }
    assert.deepEqual(p.flags, flags, `${name} flags`);
    assert.ok(!(p.flags || []).includes('nokill'), `${name} 可被擊殺`);
    assert.equal(C.isAnnounceTarget(w.clone(`w-fengyun/${id}`)), true, `${name} 是公告對象`);
  }

  // 無名：萬劍歸宗、莫名劍法；英雄劍、無名劍袍。
  const wm = w.protos.get('w-fengyun/wu-ming');
  for (const art of ['wanjian-guizong', 'moming-jianfa']) assert.ok(wm.skills[art] > 0, `無名會 ${S.name(art)}`);
  assert.equal(wm.enable.sword, 'wanjian-guizong');
  assert.deepEqual(wm.abilities.map((a) => a.name), ['莫名劍法', '無名劍氣', '萬劍歸宗']);
  assert.equal(wm.weapon, 'yingxiong-sword');
  assert.deepEqual(wm.wear, ['wuming-robe']);

  // 劍聖：聖靈劍法、劍二十三；聖靈劍、劍聖戰袍。
  const js = w.protos.get('w-fengyun/jian-sheng');
  assert.ok(js.skills['shengling-jianfa'] > 0);
  assert.deepEqual(js.abilities.map((a) => a.name), ['聖靈劍法', '聖靈劍氣', '劍二十三']);
  assert.ok(js.abilities.find((a) => a.name === '劍二十三').once);
  assert.equal(js.weapon, 'shengling-sword');
  assert.deepEqual(js.wear, ['jiansheng-robe']);

  // 絕無神：無神絕功、不滅金身；無神拳套、無神戰甲。
  const jws = w.protos.get('w-fengyun/jue-wushen');
  for (const art of ['wushen-juegong', 'bumie-jinshen']) assert.ok(jws.skills[art] > 0, `絕無神會 ${S.name(art)}`);
  assert.equal(jws.enable.force, 'bumie-jinshen');
  assert.ok(jws.abilities.some((a) => a.name === '不滅金身' && a.kind === 'heal'));
  assert.equal(jws.weapon, 'wushen-gauntlets');
  assert.deepEqual(jws.wear, ['wushen-robe']);

  // 帝釋天：聖心訣、天極劍法；天極劍、天門帝袍。
  const dst = w.protos.get('w-fengyun/di-shitian');
  for (const art of ['shengxin-jue', 'tianji-jianfa']) assert.ok(dst.skills[art] > 0, `帝釋天會 ${S.name(art)}`);
  assert.equal(dst.enable.force, 'shengxin-jue');
  assert.deepEqual(dst.abilities.map((a) => a.name), ['天極劍法', '地極劍氣', '聖心訣', '天極滅世']);
  assert.equal(dst.weapon, 'tianji-sword');
  assert.deepEqual(dst.wear, ['dishi-robe']);

  // 其他角色：第二夢／獨孤鳴（無雙劍法）、劍晨／懷空（莫名劍法）、絕心（無神絕功）、破軍（破軍劍法）。
  assert.ok(w.protos.get('w-fengyun/di-er-meng').skills['wushuang-jianfa'] > 0);
  assert.ok(w.protos.get('w-fengyun/dugu-ming').skills['wushuang-jianfa'] > 0);
  for (const id of ['jian-chen', 'huai-kong']) {
    const p = w.protos.get(`w-fengyun/${id}`);
    assert.ok(p.skills['moming-jianfa'] > 0);
    assert.equal(p.weapon, 'moming-sword');
  }
  assert.ok(w.protos.get('w-fengyun/jue-xin').skills['wushen-juegong'] > 0);
  assert.equal(w.protos.get('w-fengyun/jue-xin').weapon, 'juexin-sword');
  assert.ok(w.protos.get('w-fengyun/po-jun').skills['pojun-jianfa'] > 0);
  assert.equal(w.protos.get('w-fengyun/po-jun').weapon, 'pojun-sword');

  // 八門新武功：定義、類別、絕招、學校。
  const ARTS = {
    'wanjian-guizong': ['萬劍歸宗', ['sword', 'parry'], 'wuming'],
    'moming-jianfa': ['莫名劍法', ['sword', 'parry'], 'wuming'],
    'shengling-jianfa': ['聖靈劍法', ['sword', 'parry'], 'jianzong'],
    'wushen-juegong': ['無神絕功', ['unarmed', 'parry'], 'wushen'],
    'bumie-jinshen': ['不滅金身', ['force'], 'wushen'],
    'shengxin-jue': ['聖心訣', ['force'], 'tianmen'],
    'tianji-jianfa': ['天極劍法', ['sword', 'parry'], 'tianmen'],
    'pojun-jianfa': ['破軍劍法', ['sword', 'parry'], 'jianzong'],
  };
  for (const [id, [name, cats, school]] of Object.entries(ARTS)) {
    const d = S.def(id);
    assert.ok(d, `${id} 定義存在`);
    assert.equal(d.name, name);
    assert.deepEqual(d.cats, cats);
    assert.equal(d.school, school);
    if (cats.includes('force')) {
      assert.ok(d.breakthrough > 0, `${name} 有突破加成`);
    } else {
      assert.ok(d.actions?.length >= 3, `${name} 有出招敘述`);
      assert.ok(Object.keys(d.performs || {}).length >= 2, `${name} 有絕招`);
    }
  }
  assert.ok(S.def('shengling-jianfa').performs.jian23, '聖靈劍法有劍二十三');

  // 裝備：英雄劍、無名劍袍、聖靈劍、劍聖戰袍、無神拳套、無神戰甲、絕心劍、破軍劍、莫名劍、天極劍、天門帝袍。
  const GEAR = {
    'yingxiong-sword': ['weapon', 'sword', 54],
    'wuming-robe': ['armor', 'body', 20],
    'shengling-sword': ['weapon', 'sword', 48],
    'jiansheng-robe': ['armor', 'body', 16],
    'wushen-gauntlets': ['weapon', 'unarmed', 46],
    'wushen-robe': ['armor', 'body', 20],
    'juexin-sword': ['weapon', 'sword', 44],
    'pojun-sword': ['weapon', 'sword', 46],
    'moming-sword': ['weapon', 'sword', 42],
    'tianji-sword': ['weapon', 'sword', 56],
    'dishi-robe': ['armor', 'body', 21],
  };
  for (const [id, [type, key, value]] of Object.entries(GEAR)) {
    const it = w.protos.get(`w-fengyun/${id}`);
    assert.ok(it, `${id} 存在`);
    assert.equal(it.type, type);
    if (type === 'weapon') {
      assert.equal(it.weapon.skill, key);
      assert.equal(it.weapon.damage, value);
    } else {
      assert.equal(it.armor.slot, key);
      assert.equal(it.armor.ac, value);
    }
    assert.ok(it.req?.realm, `${id} 有境界需求`);
    assert.ok(w.d.items.reqRealm(w.clone(`w-fengyun/${id}`)) <= w.d.items.tier(w.clone(`w-fengyun/${id}`)) - 1, `${id} 需求不超過強度`);
  }

  // 八本秘笈對應新武功。
  for (const [id, art] of Object.entries({
    'wanjian-manual': 'wanjian-guizong', 'moming-manual': 'moming-jianfa', 'shengling-manual': 'shengling-jianfa',
    'wushen-manual': 'wushen-juegong', 'bumie-manual': 'bumie-jinshen', 'shengxin-manual': 'shengxin-jue',
    'tianji-manual': 'tianji-jianfa', 'pojun-manual': 'pojun-jianfa',
  })) {
    const it = w.protos.get(`w-fengyun/${id}`);
    assert.ok(it, `${id} 存在`);
    assert.equal(it.book.skill, art, `${it.name} 教 ${S.name(art)}`);
  }

  // 四個新房間與出口。
  const exits = (id) => w.room(`w-fengyun/${id}`).exits;
  // 興雲莊不再與風雲閣相連：改由中心廣場往西北進出；風雲閣北邊不再通往興雲莊。
  assert.equal(exits('gate-plaza').northwest, 'w-fengyun/sutra-pavilion');
  assert.equal(exits('sutra-pavilion').southeast, 'w-fengyun/gate-plaza');
  assert.equal(exits('stands').north, 'w-fengyun/baijian-courtyard');
  assert.equal(exits('sutra-pavilion').south, undefined);
  assert.equal(exits('stands').west, 'w-fengyun/wushuang-hall');
  assert.equal(exits('wushuang-hall').east, 'w-fengyun/stands');
  assert.equal(exits('sutra-pavilion').east, 'w-fengyun/zhonghua-pavilion');
  assert.equal(exits('zhonghua-pavilion').west, 'w-fengyun/sutra-pavilion');
  assert.equal(exits('thunder-pool').east, 'w-fengyun/wind-eye');
  assert.equal(exits('wind-eye').west, 'w-fengyun/thunder-pool');
  assert.equal(exits('wind-eye').east, 'w-fengyun/wushen-palace');
  assert.equal(exits('wushen-palace').west, 'w-fengyun/wind-eye');
  assert.equal(exits('wind-eye').north, 'w-fengyun/tianmen');
  assert.equal(exits('tianmen').south, 'w-fengyun/wind-eye');
  for (const [room, npcs] of Object.entries({
    'wushuang-hall': ['jian-sheng', 'di-er-meng', 'dugu-ming'],
    'zhonghua-pavilion': ['wu-ming', 'jian-chen', 'huai-kong'],
    'wushen-palace': ['jue-wushen', 'jue-xin'],
    tianmen: ['di-shitian', 'po-jun'],
  })) {
    const ids = w.room(`w-fengyun/${room}`).spawns.map((s) => String(s.id || s.npc).replace('w-fengyun/', ''));
    for (const id of npcs) assert.ok(ids.includes(id), `${room} 刷 ${id}`);
  }

  // 模擬玩家不與新 NPC 撞名：原本的「獨孤鳴」改名「鳴風」，不能再含「獨孤鳴」字樣。
  const simNames = w.d.sim.all().map((s) => s.name);
  assert.ok(!simNames.some((n) => n.includes('獨孤鳴')), '模擬玩家不與 NPC 獨孤鳴撞名（含包含關係）');
  assert.ok(simNames.includes('鳴風'));
  assert.ok(!simNames.some((n) => n.includes('雄霸')), '模擬玩家不與 NPC 雄霸撞名（含包含關係）');
  assert.ok(simNames.includes('天霸'));
  for (const [id, [name]] of Object.entries(ROSTER)) assert.ok(Array.isArray(w.protos.get(`w-fengyun/${id}`).poem), `${name} 有詩號`);
});

test('風雲新角色實戰與掉落：招式會施展、main 角色裝備必掉、公告依相對等級判斷', async () => {
  const w = makeWorld();
  const C = w.d.combat;
  const c = await newChar(w, 'expander', '測試者甲');
  const p = c.player;
  p.exp = 5_000_000;
  for (const k of ['force', 'sword', 'blade', 'unarmed', 'parry', 'dodge']) p.skills[k] = 350; // S.power 122
  p.skills.literate = 100;
  goto(w, p, 'village/woods');
  for (const o of [...p.room().livings()]) if (o !== p) w.removeLiving(o);

  // 無名（200，非 Boss）高於 122 級玩家：以弱勝強公告；屍體有英雄劍、無名劍袍。
  const wm = w.clone('w-fengyun/wu-ming');
  wm.moveTo(p.room());
  c.clear();
  C.die(wm, p);
  assert.match(strip(c.text()), /【江湖】.*擊敗了比自己高.*無名/, '以弱勝強擊殺無名要公告');
  const wmCorpse = p.room().inv.find((o) => o.name === '無名的屍體');
  assert.ok(wmCorpse, '無名留下屍體');
  for (const id of ['w-fengyun/yingxiong-sword', 'w-fengyun/wuming-robe']) {
    assert.ok(wmCorpse.inv.some((i) => i.protoId === id), `無名屍體有 ${id}`);
  }

  // 劍聖（120，Boss／無雙城入門師父）低於玩家：非複數型 80+ 仍公告；屍體有聖靈劍、劍聖戰袍。
  const js = w.clone('w-fengyun/jian-sheng');
  js.moveTo(p.room());
  c.clear();
  C.die(js, p);
  assert.match(strip(c.text()), /【江湖】.*(擊敗了比自己高|擊殺了師門師父|擊殺了高階高手).*劍聖/, '劍聖低於玩家仍公告');
  const jsCorpse = p.room().inv.find((o) => o.name === '劍聖的屍體');
  assert.ok(jsCorpse, '劍聖留下屍體');
  for (const id of ['w-fengyun/shengling-sword', 'w-fengyun/jiansheng-robe']) {
    assert.ok(jsCorpse.inv.some((i) => i.protoId === id), `劍聖屍體有 ${id}`);
  }

  // 絕無神（180，Boss）與帝釋天（220，Boss）：高於玩家，以弱勝強公告；屍體有專屬裝備。
  for (const [id, name, gear] of [
    ['jue-wushen', '絕無神', ['w-fengyun/wushen-gauntlets', 'w-fengyun/wushen-robe']],
    ['di-shitian', '帝釋天', ['w-fengyun/tianji-sword', 'w-fengyun/dishi-robe']],
  ]) {
    const foe = w.clone(`w-fengyun/${id}`);
    foe.moveTo(p.room());
    c.clear();
    C.die(foe, p);
    assert.match(strip(c.text()), new RegExp(`【江湖】.*(擊敗了比自己高|擊殺了高階高手).*${name}`), `${name} 要公告`);
    const corpse = p.room().inv.find((o) => o.name === `${name}的屍體`);
    assert.ok(corpse, `${name} 留下屍體`);
    for (const g of gear) assert.ok(corpse.inv.some((i) => i.protoId === g), `${name} 屍體有 ${g}`);
  }

  // 實戰招式：劍聖、無名、絕無神、帝釋天會使出招牌招式（用 useAbility 強制觸發第一招）。
  const oldChance = w.rng.chance;
  w.rng.chance = () => true;
  try {
    for (const [id, re] of [
      ['jian-sheng', /聖靈劍法|聖靈劍氣|劍二十三/],
      ['wu-ming', /莫名劍法|無名劍氣|萬劍歸宗/],
      ['jue-wushen', /無神絕功|殺拳|無神崩天|不滅金身/],
      ['di-shitian', /天極劍法|地極劍氣|聖心訣|天極滅世/],
    ]) {
      const foe = w.clone(`w-fengyun/${id}`);
      foe.moveTo(p.room());
      p.hp = 9_999_999;
      c.clear();
      C.useAbility(foe, p);
      assert.match(strip(c.text()), re, `${foe.name} 會施展招牌招式`);
      C.stopAll(foe);
      w.removeLiving(foe);
    }
  } finally {
    w.rng.chance = oldChance;
  }
});

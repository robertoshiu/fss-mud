// v106：凡人／費摩爾商店、L500–699 過渡帶 NPC、六區外圍支線、同名道具單一定義、防具欄位 schema、弱勢武器流派。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { strip } from '../core/text.js';
import { WEAPON_SCHOOL_SKILLS, WEAPON_SCHOOL_MANUALS } from '../core/content/weapon-schools.js';

const firstTopic = (topic) => String(topic || '劇情').split('|')[0];
const mockNpc = (protoId, p) => ({ protoId, name: p?.name || protoId, say: (t) => p?.tell?.(t) || '', tell: () => {} });

function walkOuterStory(w, p, line) {
  const S = w.d.story;
  S.ensure(p);
  assert.ok(S.onAsk(p, mockNpc(line.giver, p), firstTopic(line.topic)), `${line.id} giver 可接`);
  let guard = 0;
  while (p.quests.lines[line.id] && guard++ < 20) {
    const st = p.quests.lines[line.id];
    const step = line.steps[st.step];
    assert.ok(step, `${line.id} step ${st.step} 存在`);
    const g = step.goal;
    if (g.type === 'ask') {
      assert.ok(S.onAsk(p, mockNpc(g.npc, p), firstTopic(g.topic)), `${line.id} ask ${g.npc}`);
    } else if (g.type === 'enter') {
      const room = w.room(g.room);
      assert.ok(room, `${line.id} enter ${g.room}`);
      S.onEnter(p, room);
    } else if (g.type === 'kill') {
      assert.ok(w.protos.get(g.target), `${line.id} kill target ${g.target} 存在`);
      S.onKill(p, { protoId: g.target });
    } else if (g.type === 'duel') {
      assert.ok((w.protos.get(g.target)?.flags || []).includes('spar'), `${line.id} duel target ${g.target} 有 spar`);
      S.onSparWin(p, { protoId: g.target });
    } else {
      assert.fail(`${line.id} 未知 goal ${g.type}`);
    }
  }
  assert.ok(guard < 20, `${line.id} step 沒有卡死`);
  assert.ok(p.quests.linesDone.includes(line.id), `${line.id} 完成`);
}

test('核心道具單一定義：寶物、資源、鎮派秘笈各只有一份且數值統一', () => {
  const w = makeWorld();
  const expected = {
    'xu-tian-ding': 260000, 'ganlan-bingyan': 200000, 'fenglei-chi': 220000,
    'yuanci-shenguang-jade': 240000, 'wuxing-zhibao': 210000, 'wuse-kongque-xue': 190000,
    'feisheng-jade': 300000, 'zhenling-gu-yu': 180000, 'jingxue-canpian': 170000, 'tiansha-moshi-core': 250000,
    lingcao: 3200, 'lingcao-100': 18200, 'lingcao-1000': 120200, 'matured-herb': 3200,
    'bottle-liquid': 3200, 'zhuji-dan': 3200, 'jiangchen-dan': 3200, 'butian-dan': 3200,
    'bixie-shenlei-manual': 22000, 'wuzi-tongxinmo-manual': 22000,
  };
  for (const [key, value] of Object.entries(expected)) {
    const hit = [...w.protos.values()].filter((x) => x.kind === 'item' && (x.id === `w-fanren-human/${key}` || x.id.endsWith(`/${key}`)));
    assert.equal(hit.length, 1, `${key} 只有單一 proto（實際 ${hit.length}）`);
    const p = hit[0];
    assert.equal(p.value, value, `${key} 價值統一為 ${value}`);
    assert.ok(typeof p.name === 'string' && p.name.length > 0, `${key} 有名稱`);
    assert.ok(typeof p.desc === 'string' && p.desc.length > 20, `${key} 有完整描述`);
  }
  assert.equal(w.protos.get('w-fanren-human/zhuji-dan').type, 'pill');
  assert.equal(w.protos.get('w-fanren-human/zhuji-dan').pill.realm, 'zhuji');
  assert.equal(w.protos.get('w-fanren-human/bixie-shenlei-manual').type, 'book');
});

test('凡人五坊市商店：掌櫃等級／flags／商品存在，可 list 與 buy', async () => {
  const w = makeWorld();
  const shops = [
    ['tainan-shopkeeper', 'w-fanren-human/tainan-market'],
    ['tainan-smith', 'w-fanren-human/tainan-market'],
    ['kuixing-shopkeeper', 'w-fanren-human/kuixing-isle'],
    ['tianxing-shopkeeper', 'w-fanren-human/tianxing-city'],
    ['dajin-shopkeeper', 'w-fanren-human/dajin-market'],
  ];
  for (const [id, roomId] of shops) {
    const proto = w.protos.get(`w-fanren-human/${id}`);
    assert.ok(proto, `${id} 存在`);
    assert.ok(Number.isFinite(proto.level) && proto.level >= 40 && proto.level <= 49, `${id} 等級 40–49`);
    assert.ok((proto.flags || []).includes('shopkeeper'), `${id} 是商店`);
    assert.ok((proto.flags || []).includes('nokill'), `${id} 不可擊殺`);
    assert.ok(Array.isArray(proto.shop?.sells) && proto.shop.sells.length >= 4, `${id} 有商品`);
    for (const ref of proto.shop.sells) assert.ok(w.protos.has(w.resolveId(proto.zone, ref)), `${id} 商品 ${ref} 存在`);
    assert.equal(w.d.nav.spawnRoomOf(proto.id), roomId, `${id} 生成在 ${roomId}`);
    assert.ok(w.room(roomId).livings().some((l) => l.protoId === proto.id), `${id} 活體在 ${roomId}`);
  }
  const c = await newChar(w, 'vshopx', '商店測試');
  c.s.rateLimited = () => false;
  const p = c.player;
  p.gold = 100000;
  goto(w, p, 'w-fanren-human/tainan-market');
  let out = strip(await c.cmd('list'));
  assert.match(out, /未催熟靈草/);
  out = strip(await c.cmd('buy lingcao'));
  assert.match(out, /買下/);
  assert.ok(p.inv.some((o) => o.protoId === 'w-fanren-human/lingcao'), '買到靈草');
  goto(w, p, 'w-fanren-human/tainan-market');
  // 兩家掌櫃同房，改用商品名稱購買
  out = strip(await c.cmd('list'));
  assert.ok(/鐵劍|未催熟靈草/.test(out));
  goto(w, p, 'w-fanren-human/kuixing-isle');
  out = strip(await c.cmd('list'));
  assert.match(out, /築基丹/);
  out = strip(await c.cmd('buy 築基丹'));
  assert.match(out, /買下/);
  assert.ok(p.inv.some((o) => o.protoId === 'common/zhuji-pill'), '買到築基丹');
});

test('費摩爾商店與新物品：工程師／商販／酒館／旅店可買，紅岩麥酒／肉乾／星港晶片存在', async () => {
  const w = makeWorld();
  assert.equal(w.protos.get('fillmore/red-rock-ale')?.type, 'drink');
  assert.equal(w.protos.get('fillmore/red-rock-jerky')?.type, 'food');
  assert.equal(w.protos.get('fillmore/star-port-chip')?.type, 'misc');
  const shops = ['engineer', 'merchant', 'tavern-keeper', 'innkeeper'];
  for (const id of shops) {
    const proto = w.protos.get(`fillmore/${id}`);
    assert.ok(proto?.shop?.sells?.length > 0, `${id} 有商店`);
    for (const ref of proto.shop.sells) assert.ok(w.protos.has(w.resolveId(proto.zone, ref)), `${id} 商品 ${ref} 存在`);
  }
  assert.ok(w.protos.get('fillmore/engineer').shop.sells.includes('guangjian-jiujue-manual'));
  const c = await newChar(w, 'vfillx', '費摩爾測試');
  c.s.rateLimited = () => false;
  const p = c.player;
  p.gold = 5000;
  goto(w, p, 'fillmore/tavern');
  let out = strip(await c.cmd('list'));
  assert.match(out, /紅岩麥酒/);
  assert.match(out, /紅岩肉乾/);
  out = strip(await c.cmd('buy red-rock-ale'));
  assert.match(out, /買下/);
  assert.ok(p.inv.some((o) => o.protoId === 'fillmore/red-rock-ale'), '買到紅岩麥酒');
  goto(w, p, 'fillmore/workshop');
  out = strip(await c.cmd('list'));
  assert.match(out, /星港晶片/);
  out = strip(await c.cmd('buy star-port-chip'));
  assert.match(out, /買下/);
  assert.ok(p.inv.some((o) => o.protoId === 'fillmore/star-port-chip'), '買到星港晶片');
});

test('L500–699 過渡帶 NPC 已補進凡人世界並分散在對應房間', () => {
  const w = makeWorld();
  const ids = [
    'chimei-sanren', 'bai-zhi', 'qin-song', 'liu-mei', 'gusong-daoren', 'shi-jian', 'hai-dongqing',
    'liu-ruyan', 'yun-he', 'shi-gandang', 'xue-sha', 'mo-yang', 'bingjing-yaomang', 'tieyu-yaoying',
    'heishui-yaoshe', 'chiyan-yaoshi', 'leilin-haishou', 'fengyi-yaopeng', 'guiwu-yaozhu', 'xutian-shoudian',
  ];
  for (const id of ids) {
    const p = w.protos.get(`w-fanren-human/${id}`);
    assert.ok(p, `${id} 存在`);
    assert.ok(Number.isFinite(p.level) && p.level >= 500 && p.level <= 699, `${id} 等級 500–699（${p.level}）`);
    assert.ok(w.d.nav.spawnRoomOf(p.id), `${id} 有生成房間`);
    assert.ok(w.room(w.d.nav.spawnRoomOf(p.id)).livings().some((l) => l.protoId === p.id), `${id} 活體已生成`)
  }
  const sparse = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'w-fanren-human' && p.level >= 500 && p.level <= 699);
  assert.ok(sparse.length >= 60, `凡人世界 500–699 級 NPC 足夠（實際 ${sparse.length}）`);
});

test('六區外圍支線可用正式 story 流程走完，取得獎勵物品與稱號', async () => {
  const w = makeWorld();
  const S = w.d.story;
  const specs = [
    ['mountains-yunlu', 'mountains/star-chart-fragment', '守盤客卿'],
    ['wilds-redbeard', 'wilds/bandit-warlord-seal', '荒野清道夫'],
    ['ruins-reliquary', 'ruins/empire-core-key', '遺跡探勘者'],
    ['eastwood-starheart', 'eastwood/star-heart-amber', '沉星守林人'],
    ['abyss-reactor', 'abyss/reactor-blueprint', '深層潛行者'],
    ['peak-tribulation', 'peak/tribulation-ember', '渡劫見證者'],
  ];
  const c = await newChar(w, 'vstoryx', '外圍故事測試');
  const p = c.player;
  p.quests.main.step = 999;
  for (const [id, item, title] of specs) {
    const line = S.lines.get(id);
    assert.ok(line, `${id} 故事存在`);
    assert.ok(line.levels, `${id} 有建議等級`);
    walkOuterStory(w, p, line);
    assert.ok(p.titles.includes(title), `${id} 取得稱號「${title}」`);
    assert.ok(p.inv.some((o) => o.protoId === item), `${id} 取得 ${item}`);
  }
  assert.deepEqual(w.validate(), []);
});

test('防具 schema：armor.ac 與 armor.slot 為必填，armor.defense 會 validate 報錯', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), []);
  const armor = w.protos.get('common/leather-armor');
  assert.ok(armor?.armor && Number.isFinite(armor.armor.ac) && typeof armor.armor.slot === 'string' && armor.armor.slot.length > 0, '正常防具符合 schema');
  try {
    armor.armor.defense = 5;
    const problems = w.validate();
    assert.ok(problems.some((x) => x.includes('common/leather-armor') && x.includes('armor.defense')), 'armor.defense 必須被檢查出來');
  } finally {
    delete armor.armor.defense;
  }
  assert.deepEqual(w.validate(), [], '移除廢棄欄位後 validate 恢復乾淨');
});

test('14 門弱勢武器流派與秘笈：註冊、商店上架、可 study／enable／perform', async () => {
  const w = makeWorld();
  const S = w.d.skills;
  const ids = Object.keys(WEAPON_SCHOOL_SKILLS);
  assert.equal(ids.length, 14, '14 門新流派');
  assert.ok(ids.every((id) => S.defs[id]), '全部武功已註冊');
  let performCount = 0;
  for (const id of ids) {
    const def = S.defs[id];
    assert.equal(def.type, 'special', `${id} 是特殊武功`);
    assert.ok(Object.keys(def.performs || {}).length >= 2, `${id} 至少 2 招絕招`);
    performCount += Object.keys(def.performs || {}).length;
  }
  assert.ok(performCount >= 28, `新絕招共 ${performCount} 招`);
  for (const [skillId, spec] of Object.entries(WEAPON_SCHOOL_MANUALS)) {
    const zoneId = spec.zone || 'w-fanren-human';
    const item = w.protos.get(`${zoneId}/${skillId}-manual`);
    assert.ok(item, `${skillId} 秘笈存在`);
    assert.equal(item.type, 'book', `${skillId} 秘笈 type=book`);
    assert.equal(item.book?.skill, skillId);
    assert.equal(item.book?.max, spec.max);
    const seller = w.protos.get(`${zoneId}/${spec.seller}`);
    assert.ok(seller, `${skillId} 賣家 ${spec.seller} 存在`);
    assert.ok(seller.shop?.sells?.includes(`${skillId}-manual`), `${skillId} 秘笈在商店上架`);
  }
  const c = await newChar(w, 'vartx', '新武功測試');
  c.s.rateLimited = () => false;
  const p = c.player;
  p.jing = 999999; p.neili = 999999; p.maxNeili = 999999;
  p.skills.literate = 20;
  for (const k of ['unarmed', 'force', 'dodge', 'parry', 'sword', 'blade', 'whip', 'staff', 'spells']) p.skills[k] = 100;
  const tested = ids.slice(0, 4);
  for (const skillId of ids) {
    const spec = WEAPON_SCHOOL_MANUALS[skillId];
    const zoneId = spec.zone || 'w-fanren-human';
    const book = w.clone(`${zoneId}/${skillId}-manual`);
    book.moveTo(p);
    const out = strip(await c.cmd(`study ${book.name} 20`));
    assert.ok((p.skills[skillId] || 0) > 0, `study ${skillId} 習得武功（${out.slice(0, 60)}）`);
    p.skills[skillId] = 100;
    const cat = WEAPON_SCHOOL_SKILLS[skillId].cats[0];
    const en = strip(await c.cmd(`enable ${cat} ${skillId}`));
    assert.ok(p.skills[cat] === skillId || /主技能|激發|已經/.test(en), `${skillId} 可啟發為 ${cat}`);
    if (tested.includes(skillId)) {
      const m = w.clone('village/wild-boar');
      m.moveTo(p.room());
      p.neili = p.maxNeili = 100000;
      const pf = WEAPON_SCHOOL_SKILLS[skillId].performs.p1;
      const cast = strip(await c.cmd(`perform ${cat}.p1 ${m.ids[0]}`));
      assert.ok(cast.includes(pf.name) || /絕招|施展/.test(cast), `${skillId} 可施展 ${pf.name}（${cast.slice(0, 80)}）`);
      w.d.combat.stopAll(p);
      w.removeLiving(m);
    }
  }
});

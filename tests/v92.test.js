// v92：風雲角色補遺——天池十二煞、無雙城如來塔、生死門、拜劍山莊劍魔、東瀛／無神絕宮、天門護法與驚寂崖。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

const NEW_NPCS = [
  ['bianfu', '蝙蝠', 165, 'tianchi-camp'],
  ['xuelang', '雪狼', 185, 'tianchi-camp'],
  ['duzhu', '毒蛛', 160, 'tianchi-camp'],
  ['shiwuzun', '釋武尊', 215, 'wushuang-tower'],
  ['xiehuang', '第一邪皇', 345, 'shengsi-gate'],
  ['zhuhuang', '豬皇', 280, 'shengsi-gate'],
  ['daohuang', '刀皇', 295, 'shengsi-gate'],
  ['wuer', '無二', 210, 'wushuang-tower'],
  ['huaimie', '懷滅', 235, 'wushuang-tower'],
  ['jianmo', '劍魔', 250, 'baijian-hall'],
  ['yanying', '顏盈', 100, 'nie-house'],
  ['nierengwang', '聶人王', 265, 'nie-house'],
  ['duanshuai', '斷帥', 255, 'nie-house'],
  ['shenjiang', '神將', 240, 'tianmen-outer'],
  ['binghuang', '冰皇', 235, 'tianmen-outer'],
  ['huangying', '皇影', 285, 'jingji-cliff'],
];

const NEW_ROOMS = [
  'tianchi-camp', 'shengsi-gate', 'wushuang-tower', 'tianmen-outer', 'jingji-cliff', 'nie-house',
];

test('16 位風雲新人物：name／等級／ask≥3／技能≥4／≥2 abilities／兵器／100% 掉落／chat 齊備', () => {
  const w = makeWorld();
  for (const [key, name, level, room] of NEW_NPCS) {
    const p = w.protos.get(`w-fengyun/${key}`);
    assert.ok(p, `${name}（${key}）存在`);
    assert.equal(p.name, name);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
    assert.equal(w.d.nav.spawnRoomOf(p.id), `w-fengyun/${room}`, `${name} 生在 ${room}`);
    assert.ok(p.desc && p.desc.length >= 35, `${name} 有 desc`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${name} ask≥3`);
    assert.ok(Object.keys(p.skills || {}).length >= 4, `${name} 技能≥4`);
    assert.ok((p.abilities || []).length >= 2, `${name} abilities≥2`);
    assert.ok(p.weapon && w.protos.get(`w-fengyun/${p.weapon}`), `${name} 兵器存在`);
    assert.ok((p.drops || []).some((d) => w.resolveId('w-fengyun', d.item) && d.chance === 1), `${name} 有 100% 掉落`);
    assert.ok((p.flags || []).includes('spar'), `${name} 可切磋`);
    assert.ok(p.chat?.lines?.length >= 2, `${name} 有 chat`);
  }
  assert.ok((w.protos.get('w-fengyun/xiehuang').flags || []).includes('boss'), '第一邪皇 boss');
  assert.ok((w.protos.get('w-fengyun/xiehuang').title || '').includes('邪皇'), '第一邪皇 title 含邪皇');
  assert.ok((w.protos.get('w-fengyun/nierengwang').title || '').includes('北飲狂刀'), '聶人王 title 含北飲狂刀');
  assert.ok((w.protos.get('w-fengyun/duanshuai').title || '').includes('南麟劍首'), '斷帥 title 含南麟劍首');
  assert.ok((w.protos.get('w-fengyun/jianmo').title || '').includes('拜劍山莊'), '劍魔 title 含拜劍山莊');
});

test('16 位新人物命名不與 168 模擬玩家互含；id 具別名（天池十二煞／如來神掌／北飲狂刀等）', () => {
  const w = makeWorld();
  const simNames = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'sim').map((p) => p.name);
  for (const [key, name] of NEW_NPCS) {
    const p = w.protos.get(`w-fengyun/${key}`);
    for (const s of simNames) assert.ok(!p.name.includes(s) && !s.includes(p.name), `${name} 不可與 sim「${s}」互含`);
  }
  for (const [key, alias] of [['bianfu', '天池十二煞'], ['xuelang', '天池十二煞'], ['shiwuzun', '如來神掌'], ['xiehuang', '魔刀'], ['daohuang', '斷情七絕'], ['huangying', '驚寂刀'], ['nierengwang', '雪飲刀'], ['duanshuai', '火麟劍'], ['yanying', '聶風']]) {
    const p = w.protos.get(`w-fengyun/${key}`);
    assert.ok((p.ids || []).includes(alias) || (p.title || '').includes(alias), `${p.name} 含別名 ${alias}`);
  }
});

test('既有風雲角色校正：文醜醜 85、泥菩薩 95、傲天 180、傲夫人 160、火麒麟 290、武無敵 365；ask／abilities／兵器補齊', () => {
  const w = makeWorld();
  const expect = {
    'wen-chouchou': ['文醜醜', 85], 'ni-pusa': ['泥菩薩', 95], 'ao-tian': ['傲天', 180],
    'ao-furen': ['傲夫人', 160], 'huo-qilin': ['火麒麟', 290], 'wu-wudi': ['武無敵', 365],
  };
  for (const [k, [name, level]] of Object.entries(expect)) {
    const p = w.protos.get(`w-fengyun/${k}`);
    assert.ok(p, `${name} 存在`);
    assert.equal(p.name, name);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
  }
  for (const k of ['wen-chouchou', 'ni-pusa', 'ao-tian', 'ao-furen', 'wu-wudi']) {
    const p = w.protos.get(`w-fengyun/${k}`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${p.name} ask≥3（${Object.keys(p.ask || {}).length}）`);
    assert.ok((p.abilities || []).length >= 2, `${p.name} abilities≥2`);
    assert.ok(p.weapon && w.protos.get(p.weapon) || w.protos.get(`w-fengyun/${p.weapon}`), `${p.name} 有兵器`);
  }
  assert.ok((w.protos.get('w-fengyun/huo-qilin').flags || []).includes('aggressive'), '火麒麟保留 aggressive');
  assert.ok((w.protos.get('w-fengyun/huo-qilin').flags || []).includes('boss'), '火麒麟仍為 boss');
  // 原有 spawn 不搬走。
  assert.equal(w.d.nav.spawnRoomOf('w-fengyun/ni-pusa'), 'w-fengyun/lingyun-cave');
  assert.equal(w.d.nav.spawnRoomOf('w-fengyun/huo-qilin'), 'w-fengyun/qilin-nest');
  assert.equal(w.d.nav.spawnRoomOf('w-fengyun/ao-tian'), 'w-fengyun/baijian-hall');
  assert.equal(w.d.nav.spawnRoomOf('w-fengyun/ao-furen'), 'w-fengyun/baijian-courtyard');
  assert.equal(w.d.nav.spawnRoomOf('w-fengyun/wu-wudi'), 'w-fengyun/ten-walls');
});

test('6 間新房間：存在、互逆、可達、details≥2、spawn 齊全；未覆蓋既有出口', () => {
  const w = makeWorld();
  const OPP = { north: 'south', south: 'north', east: 'west', west: 'east' };
  const seen = new Set(['w-fengyun/entry']);
  const q = ['w-fengyun/entry'];
  while (q.length) {
    const r = w.room(q.shift());
    for (const to of Object.values(r.exits || {})) {
      if (!to.startsWith('w-fengyun/') || seen.has(to) || !w.room(to)) continue;
      seen.add(to); q.push(to);
    }
  }
  for (const key of NEW_ROOMS) {
    const id = `w-fengyun/${key}`;
    const r = w.room(id);
    assert.ok(r, `${key} 存在`);
    assert.ok(seen.has(id), `${key} 可由風雲城入口走到`);
    assert.ok(r.details && Object.keys(r.details).length >= 2, `${key} details≥2`);
    assert.ok((r.spawns || []).length >= 1, `${key} 有 spawn`);
    for (const [dir, to] of Object.entries(r.exits || {})) {
      assert.ok(w.room(to), `${key}.${dir} → ${to} 存在`);
      if (OPP[dir] && w.room(to).exits?.[OPP[dir]] !== undefined) assert.equal(w.room(to).exits[OPP[dir]], id, `${key}.${dir} ↔ ${to}.${OPP[dir]} 互逆`);
    }
  }
  // 接點既有出口未被覆蓋。
  assert.equal(w.room('w-fengyun/tianxia-hall').exits.east, 'w-fengyun/entry');
  assert.equal(w.room('w-fengyun/tianxia-hall').exits.north, 'w-fengyun/sanfen-ground');
  assert.equal(w.room('w-fengyun/wushuang-hall').exits.east, 'w-fengyun/stands');
  assert.equal(w.room('w-fengyun/tianmen').exits.north, 'w-fengyun/ice-palace');
  assert.equal(w.room('w-fengyun/summit').exits.down, 'w-fengyun/wind-eye');
  assert.equal(w.room('w-fengyun/train-78').exits.north, 'w-fengyun/train-83');
  assert.equal([...w.rooms.values()].filter((r) => r.zone === 'w-fengyun').length, 70);
  assert.equal(w.rooms.size, 898);
  assert.deepEqual(w.validate(), []);
});

test('新房間 spawn 掛接正確：天池／生死門／如來塔／天門外關／驚寂崖／北飲刀廬', () => {
  const w = makeWorld();
  const expect = {
    'tianchi-camp': ['bianfu', 'xuelang', 'duzhu'],
    'shengsi-gate': ['xiehuang', 'zhuhuang', 'daohuang'],
    'wushuang-tower': ['shiwuzun', 'wuer', 'huaimie'],
    'tianmen-outer': ['shenjiang', 'binghuang'],
    'jingji-cliff': ['huangying'],
    'nie-house': ['nierengwang', 'yanying', 'duanshuai'],
  };
  for (const [room, keys] of Object.entries(expect)) {
    const r = w.room(`w-fengyun/${room}`);
    for (const k of keys) assert.ok((r.spawns || []).some((s) => (s.npc || s.id) === `w-fengyun/${k}` || (s.npc || s.id) === k), `${room} spawn ${k}`);
  }
});

test('新物品與 100% 專屬掉落：武器／信物存在且類型正確', () => {
  const w = makeWorld();
  const items = ['tianchi-bat-blades', 'tianchi-snow-claws', 'tianchi-token', 'tianchi-shadow-blades', 'rulai-staff', 'rulai-bead', 'modao-blade', 'modao-token', 'zhuhuang-cleaver', 'daohuang-saber', 'wuer-sword', 'huaimie-iron-palm', 'jianmo-sword', 'yanying-dagger', 'xueyin-saber', 'binghuang-crown', 'binghuang-ice-blade', 'shenjiang-halberd', 'jingji-saber'];
  for (const k of items) {
    const it = w.protos.get(`w-fengyun/${k}`);
    assert.ok(it, `${k} 存在`);
    assert.ok(['weapon', 'armor', 'misc'].includes(it.type), `${k} 類型`);
  }
  // 第一邪皇掉魔刀／魔刀令；聶人王掉雪飲刀；斷帥掉火麟劍；皇影掉驚寂刀；冰皇掉冰皇冠。
  const oneHundred = {
    xiehuang: 'modao-blade', nierengwang: 'xueyin-blade', duanshuai: 'huolin-sword', huangying: 'jingji-saber', binghuang: 'binghuang-crown',
    shiwuzun: 'rulai-bead', zhuhuang: 'zhuhuang-cleaver', daohuang: 'daohuang-saber', jianmo: 'jianmo-sword', shenjiang: 'shenjiang-halberd',
    wuer: 'wuer-sword', huaimie: 'huaimie-iron-palm', yanying: 'yanying-dagger', bianfu: 'tianchi-bat-blades', xuelang: 'tianchi-snow-claws', duzhu: 'tianchi-shadow-blades',
  };
  for (const [key, item] of Object.entries(oneHundred)) {
    const p = w.protos.get(`w-fengyun/${key}`);
    assert.ok((p.drops || []).some((d) => d.item === item && d.chance === 1), `${p.name} 100% 掉 ${item}`);
  }
});

test('風雲補遺故事／既有系統不受影響：故事數不變、既有故事 giver 仍存在、無重複目標', () => {
  const w = makeWorld();
  assert.ok(w.d.story.lines.size >= 107, '本次補遺不刪故事；stories2 另增風雲新故事後應 >=107');
  for (const id of ['w-fengyun', 'w-fengyun-qilin', 'w-fengyun-baijian', 'w-fengyun-hebi', 'w-fengyun-tulong', 'w-fengyun-tianmen', 'w-fengyun-zhengyi']) {
    assert.ok(w.d.story.lines.get(id), `${id} 仍存在`);
  }
  for (const id of ['w-fengyun-qilin', 'w-fengyun-baijian', 'w-fengyun-hebi', 'w-fengyun-tulong']) {
    const l = w.d.story.lines.get(id);
    assert.ok(l.giver && w.protos.get(l.giver), `${id} giver 存在`);
  }
  const m = new Map();
  for (const l of w.d.story.lines.values()) for (const st of l.steps) if (['kill', 'duel', 'survive'].includes(st.goal?.type)) {
    const t = st.goal.target;
    if (!m.has(t)) m.set(t, []);
    m.get(t).push(l.id);
  }
  assert.deepEqual([...m.entries()].filter(([, ls]) => ls.length > 1), [], '全故事目標零重複');
});

test('ask 指令可向新人物對話：蝙蝠（天池）、第一邪皇（生死門）、皇影（驚寂崖）', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-fengyun/tianchi-camp');
  let out = strip(await c.cmd('ask 蝙蝠 about 天池'));
  assert.match(out, /天池|十二煞|殺手/);
  goto(w, p, 'w-fengyun/shengsi-gate');
  out = strip(await c.cmd('ask 第一邪皇 about 魔刀'));
  assert.match(out, /魔刀|邪皇|生死門/);
  goto(w, p, 'w-fengyun/jingji-cliff');
  out = strip(await c.cmd('ask 皇影 about 驚寂刀'));
  assert.match(out, /驚寂|刀客|皇影/);
  goto(w, p, 'w-fengyun/nie-house');
  out = strip(await c.cmd('ask 聶人王 about 雪飲刀'));
  assert.match(out, /北飲狂刀|雪飲刀|聶人王/);
});

test('新房間可實際進入；v75 火麒麟檢定、v81 舊房出口仍一致（回歸）', () => {
  const w = makeWorld();
  for (const key of NEW_ROOMS) {
    const r = w.room(`w-fengyun/${key}`);
    assert.ok(r && r.desc && r.name, `${key} 可進入`);
    assert.ok(Object.keys(r.details || {}).length >= 2, `${key} details 完整`);
  }
  assert.equal(w.room('w-fengyun/tianchi-camp').exits.east, 'w-fengyun/tianxia-hall');
  assert.equal(w.room('w-fengyun/shengsi-gate').exits.west, 'w-fengyun/blood-bodhi');
  assert.equal(w.room('w-fengyun/wushuang-tower').exits.south, 'w-fengyun/wushuang-hall');
  assert.equal(w.room('w-fengyun/tianmen-outer').exits.east, 'w-fengyun/tianmen');
  assert.equal(w.room('w-fengyun/jingji-cliff').exits.south, 'w-fengyun/three-halls');
  assert.equal(w.room('w-fengyun/nie-house').exits.east, 'w-fengyun/train-78');
  assert.equal(w.room('w-fengyun/three-halls').exits.north, 'w-fengyun/jingji-cliff');
  assert.equal(w.room('w-fengyun/nie-house').desc.includes('東邊'), true, '北飲刀廬描述方向與出口一致');
  assert.equal(w.room('w-fengyun/tianchi-camp').desc.includes('東邊'), true, '天池殺手營描述方向與出口一致');
  assert.equal(w.room('w-fengyun/tianmen-outer').desc.includes('東邊'), true, '天門外關描述方向與出口一致');
});

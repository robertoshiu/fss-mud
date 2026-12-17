// v73：坦格拉美亞（w-kok）與失落的國度（w-lost）世界擴充
// 精靈月光城／矮人鐵爐堡／聖光騎士堡／死靈塔／龍之谷、月光村／沉沒王宮／古神封印祭壇，
// 以及《三族盟約・龍谷討伐》《四公會二轉試煉》《月光村防衛戰》《沉沒王宮的遺詔》。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { DIR_VEC } from '../core/text.js';

const KOK_NEW_ROOMS = [
  'moonlit-gate', 'moonlit-court', 'moonlit-palace', 'silverleaf-garden', 'elf-road',
  'dwarf-gate', 'dwarf-king-hall', 'dwarf-forge', 'holy-road', 'holy-gate', 'holy-cathedral',
  'necro-marsh', 'necro-tower', 'dragon-gate', 'dragon-valley', 'trial-ground',
];
const LOST_NEW_ROOMS = [
  'moon-village-gate', 'moon-village', 'moon-tavern', 'moon-camp', 'moon-forest-path', 'moon-ambush',
  'sunken-palace-gate', 'sunken-palace-throne', 'sunken-palace-vault', 'ancient-altar', 'ancient-altar-heart',
];
const KOK_NEW_NPCS = [
  'elf-queen', 'moon-guard', 'moon-herald', 'moon-healer', 'elf-scout', 'dwarf-guard',
  'dwarf-king', 'dwarf-smith', 'holy-pilgrim', 'holy-guard', 'high-bishop', 'marsh-soul',
  'necro-archmage', 'dragon-scout', 'red-dragon-lord', 'ice-dragon-lord',
  'trial-warrior', 'trial-arcane', 'trial-priest', 'trial-thief',
];
const LOST_NEW_NPCS = [
  'moon-sentry', 'village-elder', 'moon-innkeeper', 'reform-captain', 'forest-guide', 'moon-raider',
  'palace-guardian', 'palace-warden', 'vault-scribe', 'ancient-priest', 'seal-guardian',
];
const KOK_NEW_STORIES = [
  'w-kok-alliance', 'w-kok-second-warrior', 'w-kok-second-arcane', 'w-kok-second-priest', 'w-kok-second-thief',
];
const LOST_NEW_STORIES = ['w-lost-moon-defense', 'w-lost-palace-edict'];
const ALL_NEW_STORIES = [...KOK_NEW_STORIES, ...LOST_NEW_STORIES];
const NEW_EMBLEMS = [
  'w-kok/kok-warrior-emblem', 'w-kok/kok-arcane-emblem', 'w-kok/kok-priest-emblem', 'w-kok/kok-thief-emblem',
];

const OPP = {
  north: 'south', south: 'north', east: 'west', west: 'east', up: 'down', down: 'up',
  northeast: 'southwest', southwest: 'northeast', northwest: 'southeast', southeast: 'northwest',
  enter: 'out', out: 'enter',
};

// 以 story 的直接介面推動步驟（不依賴戰鬥隨機性）：用帶 protoId 的假 NPC 物件。
function say(w, p, id, topic) {
  const proto = w.protos.get(id);
  assert.ok(proto, `NPC ${id} 存在`);
  const npc = { protoId: id, name: proto.name, say: (t) => p.tell(t), tell: () => {} };
  return w.d.story.onAsk(p, npc, topic);
}
const kill = (w, p, id) => w.d.story.onKill(p, { protoId: id, name: w.protos.get(id)?.name || id });
const duelWin = (w, p, id) => w.d.story.onSparWin(p, { protoId: id, name: w.protos.get(id)?.name || id });
const enter = (w, p, id) => w.d.story.onEnter(p, w.room(id));
const stepOf = (w, p, lineId) => w.d.story.current(w.d.story.lines.get(lineId), p.quests.lines[lineId]);
const hasItem = (p, id) => p.inv.some((o) => o.protoId === id);

function roomBFS(w, start, avoid = new Set()) {
  const dist = new Map([[start, 0]]);
  const q = [start];
  while (q.length) {
    const cur = q.shift();
    for (const to of Object.values(w.room(cur)?.exits || {})) {
      if (dist.has(to) || avoid.has(to)) continue;
      dist.set(to, dist.get(cur) + 1);
      q.push(to);
    }
  }
  return dist;
}

test('新房間：w-kok 16 房／w-lost 11 房，details、spawn、出口互逆、可達與 zoneMap 方向一致', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  for (const [zone, list] of [['w-kok', KOK_NEW_ROOMS], ['w-lost', LOST_NEW_ROOMS]]) {
    const dist = roomBFS(w, `${zone}/entry`);
    for (const key of list) {
      const id = `${zone}/${key}`;
      const r = w.room(id);
      assert.ok(r, `${id} 存在`);
      assert.ok(r.details && Object.keys(r.details).length > 0, `${id} 有 details`);
      for (const [k, v] of Object.entries(r.details)) assert.ok(String(k).trim() && String(v).trim(), `${id} detail 非空`);
      assert.ok(r.spawns && r.spawns.length > 0, `${id} 至少有一個 spawn（NPC 或物品）`);
      assert.ok(dist.has(id), `${id} 可由 ${zone}/entry 走達`);
      for (const [dir, to] of Object.entries(r.exits || {})) {
        const t = w.room(to);
        assert.ok(t && t.zone === zone, `${id}.${dir} → ${to} 同區存在`);
        assert.equal(t.exits[OPP[dir]], id, `${id}.${dir} ↔ ${to}.${OPP[dir]} 互逆`);
      }
    }
    const map = w.d.ui.zoneMap(zone);
    const by = new Map(map.rooms.map((r) => [r.id, r]));
    for (const key of list) {
      const id = `${zone}/${key}`;
      const a = by.get(id);
      assert.ok(a, `${id} 有地圖座標`);
      for (const [dir, to] of Object.entries(w.room(id).exits || {})) {
        if (w.room(to)?.zone !== zone) continue;
        const b = by.get(to);
        const v = DIR_VEC[dir];
        if (!v || !b || b.z !== a.z) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const ok = (v[0] !== 0 ? Math.sign(dx) === Math.sign(v[0]) : Math.abs(dx) < 1)
          && (v[1] !== 0 ? Math.sign(dy) === Math.sign(v[1]) : Math.abs(dy) < 1);
        assert.ok(ok, `${id}.${dir}→${to} 的地圖座標方向一致 (dx=${dx}, dy=${dy})`);
      }
    }
  }
  assert.equal([...w.rooms.values()].filter((r) => r.zone === 'w-kok').length, 42, 'w-kok 26+16=42 房');
  assert.equal([...w.rooms.values()].filter((r) => r.zone === 'w-lost').length, 36, 'w-lost 25+11=36 房');
});

test('新 NPC：等級、描述、技能、spar／aggressive 與命名不撞模擬玩家', async () => {
  const w = makeWorld();
  for (const [zone, list] of [['w-kok', KOK_NEW_NPCS], ['w-lost', LOST_NEW_NPCS]]) {
    for (const key of list) {
      const id = `${zone}/${key}`;
      const p = w.protos.get(id);
      assert.ok(p && p.kind === 'npc', `${id} 是 NPC`);
      assert.ok(Number.isFinite(p.level) && p.level >= 120 && p.level <= 459, `${id} 等級合理 (${p.level})`);
      assert.ok(String(p.desc || '').length >= 20, `${id} 有人物描述`);
      assert.ok(p.skills && Object.keys(p.skills).length > 0, `${id} 有技能`);
      assert.ok(w.d.nav.spawnRoomOf(id), `${id} 有生怪房`);
    }
  }
  // 設計要求的高階代表：
  assert.equal(w.protos.get('w-kok/elf-queen').level, 240);
  assert.equal(w.protos.get('w-kok/dwarf-king').level, 230);
  assert.equal(w.protos.get('w-kok/high-bishop').level, 235);
  assert.equal(w.protos.get('w-kok/necro-archmage').level, 240);
  assert.equal(w.protos.get('w-kok/red-dragon-lord').level, 250);
  assert.equal(w.protos.get('w-kok/ice-dragon-lord').level, 260);
  assert.equal(w.protos.get('w-lost/village-elder').level, 150);
  assert.equal(w.protos.get('w-lost/reform-captain').level, 210);
  assert.equal(w.protos.get('w-lost/palace-warden').level, 220);
  assert.equal(w.protos.get('w-lost/ancient-priest').level, 250);
  for (const id of ['w-kok/red-dragon-lord', 'w-kok/ice-dragon-lord']) {
    assert.ok(w.protos.get(id).flags.includes('aggressive'), `${id} 是主動首領`);
    assert.ok(w.protos.get(id).flags.includes('spar'), `${id} 可劇情檢定戰`);
  }
  for (const key of ['trial-warrior', 'trial-arcane', 'trial-priest', 'trial-thief']) {
    assert.ok(w.protos.get(`w-kok/${key}`).flags.includes('spar'), `${key} 是 spar 傀儡`);
    assert.ok(!w.protos.get(`w-kok/${key}`).flags.includes('aggressive'), `${key} 不主動攻擊`);
  }
  // 新 NPC 不可與任何模擬玩家名字互為包含（v45 的規則）
  const c = await newChar(w, 'vxnpc', '探查者');
  const simNames = w.d.sim.all().map((s) => s.name);
  const npcNames = [...w.protos.values()].filter((p) => p.kind === 'npc' && !p.sim).map((p) => p.name);
  const bad = [];
  for (const n of simNames) for (const m of npcNames) if (n !== m && (m.includes(n) || n.includes(m))) bad.push(`${n}／${m}`);
  assert.deepEqual(bad, [], '新 NPC 與 sim 名稱不得互為包含');
  assert.ok(c.player);
});

test('新故事 schema：5 條 w-kok＋2 條 w-lost，giver／ask 房安全可達，步驟完整', () => {
  const w = makeWorld();
  const expected = {
    'w-kok-alliance': { title: '三族盟約・龍谷討伐', steps: 7, giver: 'w-kok/selphysis' },
    'w-kok-second-warrior': { title: '戰士二轉・狂戰試煉', steps: 3, giver: 'w-kok/warrior-rank2' },
    'w-kok-second-arcane': { title: '法師二轉・大法師試煉', steps: 3, giver: 'w-kok/arcane-rank2' },
    'w-kok-second-priest': { title: '牧師二轉・大祭司試煉', steps: 3, giver: 'w-kok/priest-rank2' },
    'w-kok-second-thief': { title: '盜賊二轉・暗殺者試煉', steps: 3, giver: 'w-kok/kok-thieves-rank2' },
    'w-lost-moon-defense': { title: '月光村防衛戰', steps: 5, giver: 'w-lost/village-elder' },
    'w-lost-palace-edict': { title: '沉沒王宮的遺詔', steps: 6, giver: 'w-lost/chronicler' },
  };
  const aggro = new Set();
  for (const r of w.rooms.values()) {
    for (const s of r.spawns || []) {
      const pr = w.protos.get(s.id);
      if (pr && pr.kind === 'npc' && (pr.flags || []).includes('aggressive') && !pr.aggressiveWhen) aggro.add(r.id);
    }
  }
  const safeRoom = (id) => {
    const roomId = w.d.nav.spawnRoomOf(id);
    assert.ok(roomId, `${id} 有生怪房`);
    assert.ok(!aggro.has(roomId), `${id} 所在的 ${roomId} 不是無條件主動怪房`);
    const zone = w.room(roomId).zone;
    const dist = roomBFS(w, `${zone}/entry`, aggro);
    assert.ok(dist.has(roomId), `${id} 可由 ${zone}/entry 避開主動怪到達`);
    return roomId;
  };
  for (const id of ALL_NEW_STORIES) {
    const line = w.d.story.lines.get(id);
    assert.ok(line, `${id} 存在`);
    assert.equal(line.title, expected[id].title);
    assert.equal(line.steps.length, expected[id].steps, `${id} 步驟數`);
    assert.equal(line.giver, expected[id].giver);
    assert.ok(line.topic && line.min, `${id} 有 topic/min`);
    safeRoom(line.giver);
    for (const [i, step] of line.steps.entries()) {
      assert.ok(step.title && step.desc && step.done, `${id} step${i} 文字完整`);
      assert.ok(['ask', 'kill', 'collect', 'give', 'enter', 'duel', 'survive'].includes(step.goal.type), `${id} step${i} goal 合法`);
      const g = step.goal;
      if (g.npc) { assert.ok(w.protos.has(g.npc), `${id} step${i} npc ${g.npc} 存在`); if (g.type === 'ask' || g.type === 'give') safeRoom(g.npc); }
      if (g.target) assert.ok(w.protos.has(g.target), `${id} step${i} target ${g.target} 存在`);
      if (g.item) assert.ok(w.protos.has(g.item), `${id} step${i} item ${g.item} 存在`);
      if (g.room) assert.ok(w.room(g.room), `${id} step${i} room ${g.room} 存在`);
    }
  }
  // 既有故事不受影響：w-kok／w-lost 主線仍在，且新舊 id 不重複
  const lines = [...w.d.story.lines.values()];
  assert.equal(new Set(lines.map((l) => l.id)).size, lines.length, 'story id 全部唯一');
  assert.ok(w.d.story.lines.has('w-kok'));
  assert.ok(w.d.story.lines.has('w-lost'));
});

test('《三族盟約・龍谷討伐》可依序完成（問三族→龍骨關→紅龍、冰龍、藍達檢定戰）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vxalliance', '盟約者');
  const p = c.player;
  assert.ok(say(w, p, 'w-kok/selphysis', '三族'), '可向賽佛西絲問三族盟約');
  assert.ok(p.quests.lines['w-kok-alliance'], '三族盟約線已開始');
  assert.equal(p.quests.lines['w-kok'], undefined, '不會誤啟動既有萬王主線');
  say(w, p, 'w-kok/elf-queen', '盟約');
  assert.equal(stepOf(w, p, 'w-kok-alliance').title, '鐵爐堡請錘');
  say(w, p, 'w-kok/dwarf-king', '援軍');
  assert.equal(stepOf(w, p, 'w-kok-alliance').title, '大聖堂受祝');
  say(w, p, 'w-kok/high-bishop', '祝福');
  assert.equal(stepOf(w, p, 'w-kok-alliance').title, '越過龍骨關');
  enter(w, p, 'w-kok/dragon-gate');
  assert.equal(stepOf(w, p, 'w-kok-alliance').title, '赤焰之主');
  duelWin(w, p, 'w-kok/red-dragon-lord');
  assert.equal(stepOf(w, p, 'w-kok-alliance').title, '寒霜之主');
  duelWin(w, p, 'w-kok/ice-dragon-lord');
  assert.equal(stepOf(w, p, 'w-kok-alliance').title, '三族終戰・黑龍');
  duelWin(w, p, 'w-kok/black-dragon-warden');
  assert.ok(p.quests.linesDone.includes('w-kok-alliance'), '三族盟約線完成');
  assert.ok(p.titles.includes('龍谷盟約者'), '取得稱號「龍谷盟約者」');
  assert.ok(hasItem(p, 'common/comet-crystal'), '取得彗星碎晶獎勵');
});

test('《四公會二轉試煉》4 條各 3 步可完成，取得四枚資格徽記', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vxguilds', '二轉者');
  const p = c.player;
  const guilds = [
    ['w-kok-second-warrior', 'w-kok/warrior-rank2', 'w-kok/guts', 'w-kok/trial-warrior', 'w-kok/kok-warrior-emblem', '二轉', '狂戰', '覆命'],
    ['w-kok-second-arcane', 'w-kok/arcane-rank2', 'w-kok/arcane-master', 'w-kok/trial-arcane', 'w-kok/kok-arcane-emblem', '二轉', '秘法', '覆命'],
    ['w-kok-second-priest', 'w-kok/priest-rank2', 'w-kok/priest-master', 'w-kok/trial-priest', 'w-kok/kok-priest-emblem', '二轉', '聖職', '覆命'],
    ['w-kok-second-thief', 'w-kok/kok-thieves-rank2', 'w-kok/thief-master', 'w-kok/trial-thief', 'w-kok/kok-thief-emblem', '二轉', '暗影', '覆命'],
  ];
  for (const [lineId, giver, mentor, puppet, emblem, startTopic, mentorTopic, endTopic] of guilds) {
    assert.ok(say(w, p, giver, startTopic), `${lineId} 可向 ${giver} 接取`);
    assert.ok(p.quests.lines[lineId], `${lineId} 已開始`);
    say(w, p, mentor, mentorTopic);
    assert.equal(stepOf(w, p, lineId).title.includes('傀儡'), true, `${lineId} 進入傀儡檢定`);
    duelWin(w, p, puppet);
    say(w, p, giver, endTopic);
    assert.ok(p.quests.linesDone.includes(lineId), `${lineId} 完成`);
    assert.ok(hasItem(p, emblem), `${lineId} 取得 ${emblem}`);
    assert.equal(w.protos.get(emblem).type, 'misc');
  }
  assert.equal(p.quests.linesDone.filter((id) => id.startsWith('w-kok-second-')).length, 4);
});

test('《月光村防衛戰》5 步可完成（哨塔→防線→埋伏地→月夜掠影→村長覆命）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vxdefense', '守望者');
  const p = c.player;
  assert.ok(say(w, p, 'w-lost/village-elder', '防衛'), '可向村長接取防衛戰');
  assert.ok(p.quests.lines['w-lost-moon-defense']);
  assert.equal(p.quests.lines['w-lost'], undefined, '不會誤啟動既有坎德斯主線');
  say(w, p, 'w-lost/moon-sentry', '異動');
  assert.equal(stepOf(w, p, 'w-lost-moon-defense').title, '營地看防線');
  say(w, p, 'w-lost/reform-captain', '防線');
  assert.equal(stepOf(w, p, 'w-lost-moon-defense').title, '林間埋伏地');
  enter(w, p, 'w-lost/moon-ambush');
  assert.equal(stepOf(w, p, 'w-lost-moon-defense').title, '驅逐月夜掠影');
  kill(w, p, 'w-lost/moon-raider');
  assert.equal(stepOf(w, p, 'w-lost-moon-defense').title, '回村長覆命');
  say(w, p, 'w-lost/village-elder', '覆命');
  assert.ok(p.quests.linesDone.includes('w-lost-moon-defense'));
  assert.ok(p.titles.includes('月光守望者'));
  assert.ok(hasItem(p, 'common/yuanying-fruit'));
});

test('《沉沒王宮的遺詔》6 步可完成（含遺詔 collect 與黑暗邪神檢定戰）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vxedict', '讀詔者');
  const p = c.player;
  // 遺詔確實在密室石臺上，且是任務物品
  const vault = w.room('w-lost/sunken-palace-vault');
  assert.ok(vault.spawns.some((s) => s.id === 'w-lost/sunken-edict'), '遺詔密室有遺詔 spawn');
  const edict = w.protos.get('w-lost/sunken-edict');
  assert.ok(edict.flags.includes('quest'), '遺詔是 quest 物品');
  assert.ok(say(w, p, 'w-lost/chronicler', '沉沒王宮'), '可向凱瑞納問沉沒王宮');
  assert.ok(p.quests.lines['w-lost-palace-edict']);
  assert.equal(p.quests.lines['w-lost'], undefined, '不會誤啟動既有坎德斯主線');
  say(w, p, 'w-lost/rotar', '月光村');
  assert.equal(stepOf(w, p, 'w-lost-palace-edict').title, '月光村的拜託');
  say(w, p, 'w-lost/reform-captain', '沉沒王宮');
  assert.equal(stepOf(w, p, 'w-lost-palace-edict').title, '王座前的守衛');
  say(w, p, 'w-lost/palace-warden', '遺詔');
  assert.equal(stepOf(w, p, 'w-lost-palace-edict').title, '遺詔密室取證');
  const got = w.clone('w-lost/sunken-edict');
  got.moveTo(p);
  w.d.story.onGet(p);
  assert.equal(stepOf(w, p, 'w-lost-palace-edict').title, '路易談古神');
  say(w, p, 'w-lost/louie', '古神');
  assert.equal(stepOf(w, p, 'w-lost-palace-edict').title, '古神祭壇終戰');
  duelWin(w, p, 'w-lost/ancient-warden');
  assert.ok(p.quests.linesDone.includes('w-lost-palace-edict'));
  assert.ok(p.titles.includes('坎德斯王誓'));
  assert.ok(hasItem(p, 'common/comet-crystal'));
  assert.equal(hasItem(p, 'w-lost/sunken-edict'), false, '完成後任務遺詔被收回');
});

test('新物品與四公會試煉獎勵、NPC 商店／生怪配置', () => {
  const w = makeWorld();
  for (const id of [...NEW_EMBLEMS, 'w-lost/sunken-edict']) {
    const it = w.protos.get(id);
    assert.ok(it && it.type === 'misc', `${id} 是 misc 物品`);
    assert.ok(it.name && it.desc, `${id} 有名稱與描述`);
  }
  for (const key of ['trial-warrior', 'trial-arcane', 'trial-priest', 'trial-thief']) {
    const npc = w.protos.get(`w-kok/${key}`);
    assert.ok((npc.drops || []).some((d) => NEW_EMBLEMS.some((e) => e.endsWith(d.item) || d.item === e)), `${key} 會掉對應徽記`);
  }
  assert.equal(w.d.nav.spawnRoomOf('w-kok/dwarf-king'), 'w-kok/dwarf-king-hall');
  assert.equal(w.d.nav.spawnRoomOf('w-kok/dwarf-smith'), 'w-kok/dwarf-forge');
  assert.equal(w.d.nav.spawnRoomOf('w-kok/high-bishop'), 'w-kok/holy-cathedral');
  assert.equal(w.d.nav.spawnRoomOf('w-kok/necro-archmage'), 'w-kok/necro-tower');
  assert.equal(w.d.nav.spawnRoomOf('w-lost/vault-scribe'), 'w-lost/sunken-palace-vault');
  assert.equal(w.d.nav.spawnRoomOf('w-lost/ancient-priest'), 'w-lost/ancient-altar');
  assert.equal(w.d.nav.spawnRoomOf('w-lost/seal-guardian'), 'w-lost/ancient-altar-heart');
  assert.ok(w.room('w-kok/dwarf-king-hall').has('safe'), '鍛造王座是安全補給房');
  assert.ok(w.room('w-lost/moon-tavern').has('inn'), '月光酒館可休息');
  assert.ok(w.room('w-lost/moon-village').has('safe'), '月光村廣場安全');
  // 商店可賣：驗證 NPC shop.sells 指向存在物品
  for (const id of ['w-kok/dwarf-king', 'w-kok/dwarf-smith', 'w-kok/moon-healer', 'w-lost/moon-innkeeper']) {
    const npc = w.protos.get(id);
    assert.ok(npc.shop?.sells?.length, `${id} 有商店`);
    for (const s of npc.shop.sells) assert.ok(w.protos.has(w.resolveId(npc.zone, s)), `${id} 商店物品 ${s} 存在`);
  }
});

// v80：尋寶支線多樣化（weapon：ask→collect→give；armor：ask→collect→duel；
// book：ask→enter→duel）、重複 Boss 去重、giver 分流（《學海無涯》改曲懷殤）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar } from './helpers.js';

const ZONES = ['w-lost', 'w-pili', 'w-kok', 'w-xiuzhen'];
const SIDE = [
  'w-lost-side-weapon', 'w-lost-side-armor', 'w-lost-side-book',
  'w-pili-side-weapon', 'w-pili-side-armor', 'w-pili-side-book',
  'w-kok-side-weapon', 'w-kok-side-armor', 'w-kok-side-book',
  'w-xiuzhen-side-weapon', 'w-xiuzhen-side-armor', 'w-xiuzhen-side-book',
];
const WEAPONS = ['w-lost-side-weapon', 'w-pili-side-weapon', 'w-kok-side-weapon', 'w-xiuzhen-side-weapon'];
const ARMORS = ['w-lost-side-armor', 'w-pili-side-armor', 'w-kok-side-armor', 'w-xiuzhen-side-armor'];
const BOOKS = ['w-lost-side-book', 'w-pili-side-book', 'w-kok-side-book', 'w-xiuzhen-side-book'];
const NEW_GUARDIANS = [
  'w-lost/demon-warden', 'w-lost/star-warden', 'w-lost/ancient-warden',
  'w-pili/tiandu-warden', 'w-pili/night-warden', 'w-pili/qitiandi-early',
  'w-kok/tower-warden', 'w-kok/bone-warden', 'w-kok/black-dragon-warden',
  'w-xiuzhen/samsara-warden',
];
const NEW_ITEMS = [
  'w-lost/blood-bat-fang', 'w-lost/abyss-iron-plate',
  'w-pili/guiyang-ember', 'w-pili/tiandu-soul-iron',
  'w-kok/dragon-crystal-dust', 'w-kok/arcane-thread',
  'w-xiuzhen/phantom-thunder-iron', 'w-xiuzhen/samsara-jade',
];
const oldTargets = [
  'w-lost/archbishop', 'w-lost/guard-captain', 'w-kok/old-mage', 'w-kok/modora',
  'w-pili/luohou', 'w-pili/diming', 'w-xiuzhen/ding-yi', 'w-xiuzhen/qinguang-wang',
];

const has = (p, id) => p.inv.some((o) => o.protoId === id);
const finalReward = (line) => line.steps.flatMap((s) => s.reward?.items || []).filter((it) => !it.startsWith('common/')).at(-1);
const say = (w, p, id, topic) => {
  const proto = w.protos.get(id);
  assert.ok(proto, `NPC ${id} 存在`);
  return w.d.story.onAsk(p, { protoId: id, name: proto.name, say: (t) => p.tell?.(t), tell: () => {} }, topic);
};

// 全故事掃描：回傳 target -> [lineId#step...]，僅計 kill／duel／survive。
function targetUses(w) {
  const uses = new Map();
  for (const line of w.d.story.lines.values()) {
    line.steps.forEach((st, i) => {
      const g = st.goal;
      if (!g || !['kill', 'duel', 'survive'].includes(g.type)) return;
      if (!uses.has(g.target)) uses.set(g.target, []);
      uses.get(g.target).push(`${line.id}#${i + 1}`);
    });
  }
  return uses;
}

// 依目前步驟直接驅動 story（ask/collect/give/enter/duel），用來證明每條線可走完。
function driveStep(w, p, line, st) {
  const g = st.goal;
  if (g.type === 'ask') {
    const topic = String(g.topic).split('|')[0];
    say(w, p, g.npc, topic);
  } else if (g.type === 'collect') {
    assert.ok(has(p, g.item), `collect ${g.item} 應已由前一步取得（或可撿）`);
    w.d.story.onGet(p);
  } else if (g.type === 'give') {
    const it = p.inv.find((o) => o.protoId === g.item && !o.equipped);
    assert.ok(it, `give ${g.item} 時背包應持有該物`);
    const ok = w.d.story.onGive(p, { protoId: g.npc, name: w.protos.get(g.npc)?.name }, it);
    assert.ok(ok, `give ${g.item} → ${g.npc} 應被接受`);
  } else if (g.type === 'enter') {
    const room = w.room(g.room);
    assert.ok(room, `enter 房間 ${g.room} 存在`);
    w.d.story.onEnter(p, room);
  } else if (g.type === 'duel' || g.type === 'survive') {
    const proto = w.protos.get(g.target);
    assert.ok(proto, `duel 目標 ${g.target} 存在`);
    assert.ok((proto.flags || []).includes('spar'), `${g.target} 有 spar`);
    w.d.story.onSparWin(p, { protoId: g.target, name: proto.name });
  } else {
    throw new Error(`未預期的 goal type ${g.type}`);
  }
}

function walkSide(w, p, lineId) {
  const S = w.d.story;
  const line = S.lines.get(lineId);
  assert.ok(line, `${lineId} 存在`);
  S.ensure(p);
  p.quests.main.step = 999;
  for (const r of line.requires || []) if (!p.quests.linesDone.includes(r)) p.quests.linesDone.push(r);
  say(w, p, line.giver, String(line.topic).split('|')[0]);
  assert.ok(p.quests.lines[lineId], `${lineId} 可由 ${line.giver} 接取`);
  for (let guard = 0; guard < line.steps.length + 3; guard++) {
    if (!p.quests.lines[lineId]) break;
    const idx = p.quests.lines[lineId].step;
    const st = line.steps[idx];
    assert.ok(st, `${lineId} 當前步驟 ${idx} 存在`);
    driveStep(w, p, line, st);
  }
  assert.ok(p.quests.linesDone.includes(lineId), `${lineId} 可完整走完`);
  const rewardItem = finalReward(line);
  assert.ok(rewardItem, `${lineId} 有最終裝備／秘笈獎勵`);
  assert.ok(has(p, rewardItem), `${lineId} 走完後取得 ${rewardItem}`);
}

test('全故事重複掃描：12 條 side 目標與四區故事 kill/duel/survive 目標零重複；三組跨故事重複已去重', () => {
  const w = makeWorld();
  const uses = targetUses(w);
  for (const lineId of SIDE) {
    const line = w.d.story.lines.get(lineId);
    for (const st of line.steps) {
      const g = st.goal;
      if (g && ['kill', 'duel'].includes(g.type)) {
        assert.deepEqual(uses.get(g.target), [`${lineId}#${line.steps.indexOf(st) + 1}`],
          `${lineId} 的目標 ${g.target} 不與其他 story 重複`);
      }
    }
  }
  // 四區內所有故事的 kill/duel/survive 目標（無論主線或支線）都唯一。
  const inOurZones = [];
  for (const line of w.d.story.lines.values()) {
    if (ZONES.includes(line.zone)) inOurZones.push(line);
  }
  for (const line of inOurZones) {
    line.steps.forEach((st, i) => {
      const g = st.goal;
      if (g && ['kill', 'duel', 'survive'].includes(g.type)) {
        assert.equal(uses.get(g.target).length, 1,
          `四區故事 ${line.id}#${i + 1} 的目標 ${g.target} 全域唯一（實際 ${uses.get(g.target).join(', ')}）`);
      }
    });
  }
  // 三組主線／新劇情共用 Boss 的去重結果。
  assert.deepEqual(uses.get('w-lost/crownless-king'), ['w-lost#7'], '主線黑暗邪神保留唯一');
  assert.ok(uses.get('w-lost/ancient-warden')?.length === 1, '沉沒王宮遺詔終戰改新古神守衛');
  assert.deepEqual(uses.get('w-kok/landa'), ['w-kok#7'], '主線黑暗之龍保留唯一');
  assert.ok(uses.get('w-kok/black-dragon-warden')?.length === 1, '三族盟約終戰改新黑龍守護者');
  assert.deepEqual(uses.get('w-pili/qitiandi'), ['w-pili-shenzhou-finale#4'], '化身 405 只留神州終戰');
  assert.deepEqual(uses.get('w-pili/qitiandi-true'), ['w-pili-shenzhou-finale#8'], '本體 900 只留神州終戰');
  assert.deepEqual(uses.get('w-pili/qitiandi-early'), ['w-pili#7'], '神州天罪主線改打初影');
  // 舊 side 重複 Boss 不應再作為該 side 的目標。
  for (const old of oldTargets) {
    for (const u of uses.get(old) || []) {
      assert.ok(!SIDE.includes(u.split('#')[0]), `舊 Boss ${old} 不應仍被 side 線使用（${u}）`);
    }
  }
});

test('12 條尋寶支線節奏：weapon=ask→collect→give、armor=ask→collect→duel、book=ask→enter→duel', () => {
  const w = makeWorld();
  const types = (id) => w.d.story.lines.get(id).steps.map((s) => s.goal.type);
  for (const id of WEAPONS) {
    const line = w.d.story.lines.get(id);
    assert.deepEqual(types(id), ['ask', 'collect', 'give'], `${id} 為 weapon 節奏`);
    assert.equal(line.steps[1].goal.item, line.steps[2].goal.item, `${id} 材料與交付物相同`);
    assert.ok(w.protos.get(line.steps[1].goal.item), `${id} 材料存在`);
    assert.ok((line.steps[0].reward?.items || []).includes(line.steps[1].goal.item), `${id} 第一步 ask 給材料`);
    assert.ok((line.steps[2].reward?.items || []).some((it) => it.includes('w-') && (w.protos.get(it)?.type === 'weapon')), `${id} 最終獎勵為武器`);
    assert.ok(!line.steps.some((s) => ['kill', 'duel', 'survive'].includes(s.goal.type)), `${id} 不用擊殺／決鬥`);
  }
  for (const id of ARMORS) {
    const line = w.d.story.lines.get(id);
    assert.deepEqual(types(id), ['ask', 'collect', 'duel'], `${id} 為 armor 節奏`);
    assert.ok(w.protos.get(line.steps[1].goal.item), `${id} 秘寶存在`);
    assert.ok((line.steps[0].reward?.items || []).includes(line.steps[1].goal.item), `${id} ask 可取得秘寶`);
    const g = line.steps[2].goal;
    assert.ok(w.protos.get(g.target)?.flags?.includes('spar'), `${id} 新守衛可切磋`);
    assert.ok((line.steps[2].reward?.items || []).some((it) => w.protos.get(it)?.type === 'armor'), `${id} 最終獎勵為防具`);
  }
  for (const id of BOOKS) {
    const line = w.d.story.lines.get(id);
    assert.deepEqual(types(id), ['ask', 'enter', 'duel'], `${id} 為 book 節奏`);
    const enter = line.steps[1].goal.room;
    assert.ok(w.room(enter), `${id} enter 房間存在`);
    assert.notEqual(enter, 'w-lost/cathedral-apse', `${id} 不進舊重複 Boss 房`);
    const g = line.steps[2].goal;
    assert.ok(w.protos.get(g.target)?.flags?.includes('spar'), `${id} 書線守護者可切磋`);
    assert.ok((line.steps[2].reward?.items || []).some((it) => w.protos.get(it)?.type === 'book' || it.includes('manual') || it.includes('grimoire') || it.includes('diary') || it.includes('kuibu')), `${id} 最終獎勵為秘笈`);
    assert.ok(!line.steps.some((s) => ['kill', 'survive'].includes(s.goal.type)), `${id} 不走擊殺`);
  }
});

test('新守護者／物品／新 giver：存在、命名不與模擬玩家互含、等級 100–300、有掉落與 spawn', () => {
  const w = makeWorld();
  const simNames = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'sim').map((p) => p.name);
  assert.ok(simNames.length >= 150, '模擬玩家名單已載入');
  const allNew = [...NEW_GUARDIANS, 'w-pili/qu-huai-shang'];
  for (const id of allNew) {
    const p = w.protos.get(id);
    assert.ok(p, `${id} 存在`);
    assert.ok(p.desc && p.desc.length > 20, `${p.name} 有 desc`);
    assert.ok(p.skills && Object.keys(p.skills).length >= 4, `${p.name} 有技能`);
    assert.ok((p.flags || []).includes('spar'), `${p.name} 有 spar`);
    assert.ok((p.drops || []).length > 0, `${p.name} 有掉落`);
    assert.ok(p.level >= 100 && p.level <= 300, `${p.name} 等級 ${p.level} 在 100–300`);
    const room = w.d.nav.spawnRoomOf(id);
    assert.ok(room && w.room(room)?.spawns?.some((s) => s.id === id), `${p.name} 有 spawn（${room}）`);
    for (const sim of simNames) {
      assert.ok(!p.name.includes(sim) && !sim.includes(p.name), `${p.name} 不與模擬玩家 ${sim} 互含`);
    }
  }
  for (const id of NEW_ITEMS) {
    const it = w.protos.get(id);
    assert.ok(it, `${id} 存在`);
    assert.ok(it.name && it.desc && it.type === 'misc', `${it.name} 是材料物品`);
  }
  // 12 條 side 最終獎勵品仍存在且與原本相同。
  const rewards = Object.fromEntries(SIDE.map((id) => [id, finalReward(w.d.story.lines.get(id))]));
  assert.deepEqual(rewards, {
    'w-lost-side-weapon': 'w-lost/reliquary-staff', 'w-lost-side-armor': 'w-lost/guard-helm', 'w-lost-side-book': 'w-lost/starfall-grimoire',
    'w-pili-side-weapon': 'w-pili/guiyang-blade', 'w-pili-side-armor': 'w-pili/anfapao', 'w-pili-side-book': 'w-pili/side-youdeng-kuibu',
    'w-kok-side-weapon': 'w-kok/dragon-wand', 'w-kok-side-armor': 'w-kok/worn-out-robe', 'w-kok-side-book': 'w-kok/side-bone-diary',
    'w-xiuzhen-side-weapon': 'w-xiuzhen/lulu-sword', 'w-xiuzhen-side-armor': 'w-xiuzhen/seven-color-necklace', 'w-xiuzhen-side-book': 'w-xiuzhen/dugu-sword-manual',
  }, '12 條 side 最終獎勵保持原有裝備／秘笈');
  for (const it of Object.values(rewards)) assert.ok(w.protos.get(it), `獎勵 ${it} 存在`);
});

test('giver 分流：素還真只發神州天罪／神州終戰；《學海無涯》改由曲懷殤發放且 ask 不搶話', () => {
  const w = makeWorld();
  assert.equal(w.d.story.lines.get('w-pili').giver, 'w-pili/su-huanzhen');
  assert.equal(w.d.story.lines.get('w-pili-shenzhou-finale').giver, 'w-pili/su-huanzhen');
  assert.equal(w.d.story.lines.get('w-pili-xuehai').giver, 'w-pili/qu-huai-shang');
  assert.notEqual(w.d.story.lines.get('w-pili-xuehai').giver, 'w-pili/su-huanzhen');
  const qu = w.protos.get('w-pili/qu-huai-shang');
  assert.ok(qu && qu.ask && Object.keys(qu.ask).some((k) => /太學主|學海無涯|死神/.test(k)), '曲懷殤有學海 topic ask');
  assert.equal(w.d.nav.spawnRoomOf('w-pili/qu-huai-shang'), 'w-pili/liuli', '曲懷殤在安全房琉璃仙境');
  assert.ok(w.room('w-pili/liuli').spawns.some((s) => s.id === 'w-pili/qu-huai-shang'));
  assert.ok((w.protos.get('w-pili/su-huanzhen').ask || {})['神州終戰|棄天帝本體|六天之界'] || Object.keys(w.protos.get('w-pili/su-huanzhen').ask || {}).length > 0, '素還真 ask 保留');
});

test('實際走完 12 條新 side 線（collect/give/enter/duel）並取得原有最終獎勵', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vsideprobe', '尋寶者');
  const p = c.player;
  for (const id of SIDE) walkSide(w, p, id);
  for (const id of SIDE) assert.ok(p.quests.linesDone.includes(id), `${id} 已完成`);
});

test('giver 分流可用 ask 實際接取，且不覆蓋既有主線；舊 Boss 與主線仍保留', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vgiverprobe', '分流者');
  const p = c.player;
  const S = w.d.story;
  S.ensure(p);
  // 尚未完成神州天罪時，學海無涯被鎖；曲懷殤的 ask 仍存在且不搶主線。
  const locked = say(w, p, 'w-pili/qu-huai-shang', '太學主');
  assert.equal(locked, true, '向曲懷殤問太學主會被辨識');
  assert.equal(p.quests.lines['w-pili-xuehai'], undefined, '未完成神州天罪時不誤開學海');
  // 素還真發神州天罪；完成後曲懷殤才發學海無涯。
  assert.equal(say(w, p, 'w-pili/su-huanzhen', '魔劫'), true, '素還真發神州天罪');
  assert.ok(p.quests.lines['w-pili'], '神州天罪已接');
  delete p.quests.lines['w-pili'];
  p.quests.linesDone.push('w-pili');
  assert.equal(say(w, p, 'w-pili/qu-huai-shang', '太學主'), true, '曲懷殤發學海無涯');
  assert.ok(p.quests.lines['w-pili-xuehai'], '學海無涯已接');
  // 主線與 finale 保留；舊 side 重複 Boss 與主線仍在。
  assert.equal(w.d.story.lines.get('w-pili').steps[6].goal.type, 'duel');
  assert.equal(w.d.story.lines.get('w-pili').steps[6].goal.target, 'w-pili/qitiandi-early');
  assert.ok(w.d.story.lines.get('w-pili-shenzhou-finale').steps.some((s) => s.goal.target === 'w-pili/qitiandi'));
  assert.ok(w.d.story.lines.get('w-pili-shenzhou-finale').steps.some((s) => s.goal.target === 'w-pili/qitiandi-true'));
  assert.equal(w.protos.get('w-pili/qitiandi').level, 405);
  assert.equal(w.protos.get('w-pili/qitiandi-true').level, 900);
  for (const old of ['w-lost/crownless-king', 'w-kok/landa', ...oldTargets]) assert.ok(w.protos.get(old), `${old} 仍保留為世界 NPC`);
});

test('world.validate() 乾淨，新守衛與 enter 房間皆為既有房間（未新增房間）', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), []);
  for (const room of ['w-lost/royal-library', 'w-pili/haofa-hall', 'w-pili/wansheng', 'w-kok/trial-ground', 'w-xiuzhen/shaolin', 'w-xiuzhen/sword-tomb']) {
    assert.ok(w.room(room), `既有房間 ${room} 存在`);
  }
  for (const id of NEW_GUARDIANS) assert.ok(w.d.nav.spawnRoomOf(id), `${id} 有 spawn`);
});

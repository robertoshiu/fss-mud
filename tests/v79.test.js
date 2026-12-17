// v79：任務去重＋尋寶支線多樣化＋giver 分流（quest-dedupe-a）
// 範圍：capital／w-eastern／w-dream／w-jianghu 12 條 side-*，以及 w-xiake shanfa/qimei 去重與分流。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const first = (topic) => String(topic || '劇情').split('|')[0];

const SIDE_IDS = [
  'capital-side-weapon', 'capital-side-armor', 'capital-side-book',
  'w-eastern-side-weapon', 'w-eastern-side-armor', 'w-eastern-side-book',
  'w-dream-side-weapon', 'w-dream-side-armor', 'w-dream-side-book',
  'w-jianghu-side-weapon', 'w-jianghu-side-armor', 'w-jianghu-side-book',
];
const FINAL_ITEMS = {
  'capital-side-weapon': 'abyss/arc-saber',
  'capital-side-armor': 'eastwood/ironwolf-cloak',
  'capital-side-book': 'capital/side-jiulian-leizhuan',
  'w-eastern-side-weapon': 'w-eastern/side-thunder-relic-sword',
  'w-eastern-side-armor': 'w-eastern/side-oath-silver-helm',
  'w-eastern-side-book': 'w-eastern/side-earthvein-record',
  'w-dream-side-weapon': 'w-dream/side-duanyi-blade',
  'w-dream-side-armor': 'w-dream/side-sealgate-robe',
  'w-dream-side-book': 'w-dream/side-jingzhe-fist-manual',
  'w-jianghu-side-weapon': 'w-jianghu/blood-red-blade',
  'w-jianghu-side-armor': 'w-jianghu/songyang-bracers',
  'w-jianghu-side-book': 'w-jianghu/zixia-manual',
};
const GUARDIANS = {
  'capital/ironwolf-warden': 110,
  'capital/leizhuan-guardian': 130,
  'w-eastern/oath-depth-warden': 115,
  'w-eastern/earthvein-warden': 125,
  'w-dream/seal-robe-warden': 120,
  'w-dream/jingzhe-warden': 125,
  'w-jianghu/songyang-iron-guard': 135,
  'w-jianghu/zixia-sword-warden': 150,
  'w-xiake/shenlong-protector': 150,
};
const COLLECT_SPAWNS = {
  'capital/starforge-ore': 'capital/palace-court',
  'capital/wolfking-fang': 'capital/training-yard',
  'w-eastern/thunder-ore': 'w-eastern/isle-cliff',
  'w-eastern/oath-helm-shard': 'w-eastern/castle-hall',
  'w-dream/blade-soul-iron': 'w-dream/hourglass',
  'w-dream/sealgate-robe-shard': 'w-dream/castle-gate',
  'w-jianghu/red-blade-iron': 'w-jianghu/smithy',
  'w-jianghu/songyang-bracer-shard': 'w-jianghu/xuankong-temple',
};

const usersOf = (S, target) => [...S.lines.values()]
  .filter((l) => l.steps.some((s) => s.goal && (s.goal.type === 'kill' || s.goal.type === 'duel') && s.goal.target === target))
  .map((l) => l.id);

test('v79 去重：我方 side 目標不與任何其他 story 的 kill/duel 目標重複；原 5 個重複 Boss 已從 side 移除', () => {
  const w = makeWorld();
  const S = w.d.story;
  const mine = [...SIDE_IDS, 'w-xiake-shanfa'];
  const targets = new Set();
  for (const id of mine) {
    const line = S.lines.get(id);
    assert.ok(line, `${id} 存在`);
    for (const st of line.steps) {
      if (st.goal && (st.goal.type === 'kill' || st.goal.type === 'duel')) targets.add(st.goal.target);
    }
  }
  for (const t of targets) {
    const users = usersOf(S, t);
    const outside = users.filter((id) => !mine.includes(id));
    assert.deepEqual(outside, [], `${t} 只被我方劇情使用，不應再被其他 story 當擊殺／決鬥目標（${users.join(', ')}）`);
  }
  const old = ['w-dream/nightmare-king', 'w-jianghu/huashan-traitor', 'w-jianghu/tiger-elder', 'w-jianghu/fei-bin'];
  for (const t of old) {
    for (const id of SIDE_IDS) {
      const line = S.lines.get(id);
      assert.ok(!line.steps.some((s) => s.goal?.target === t), `${id} 不應再以 ${t} 為目標`);
    }
  }
  // 洪安通留給 w-xiake-bailong，shanfa 改打神龍教護法黑龍使。
  const bailong = S.lines.get('w-xiake-bailong');
  assert.ok(bailong, 'w-xiake-bailong 存在');
  assert.ok(usersOf(S, 'w-xiake/hong-antong').includes('w-xiake-bailong'), '洪安通仍是 w-xiake-bailong 的目標');
  assert.ok(!usersOf(S, 'w-xiake/hong-antong').includes('w-xiake-shanfa'), 'shanfa 不再打洪安通');
  assert.deepEqual(usersOf(S, 'w-xiake/shenlong-protector'), ['w-xiake-shanfa']);
  assert.equal(S.lines.get('w-xiake-shanfa').steps[4].goal.type, 'duel');
  assert.equal(S.lines.get('w-xiake-shanfa').steps[4].goal.target, 'w-xiake/shenlong-protector');
});

test('v79 節奏：12 條 side 線皆 3 步，每區 weapon=ask/collect/give、armor=ask/collect/duel、book=ask/enter/duel，最終獎勵落在最後一步', () => {
  const w = makeWorld();
  const S = w.d.story;
  for (const z of ['capital', 'w-eastern', 'w-dream', 'w-jianghu']) {
    const wLine = S.lines.get(`${z}-side-weapon`);
    const aLine = S.lines.get(`${z}-side-armor`);
    const bLine = S.lines.get(`${z}-side-book`);
    for (const [name, line, types] of [
      ['weapon', wLine, ['ask', 'collect', 'give']],
      ['armor', aLine, ['ask', 'collect', 'duel']],
      ['book', bLine, ['ask', 'enter', 'duel']],
    ]) {
      assert.ok(line, `${z}-side-${name} 存在`);
      assert.equal(line.steps.length, 3, `${line.id} 仍為 3 步`);
      assert.deepEqual(line.steps.map((s) => s.goal.type), types, `${line.id} 節奏 ${types.join('→')}`);
    }
    // weapon：材料與 give 同一物品，且不再有 kill/duel。
    assert.equal(wLine.steps[1].goal.item, wLine.steps[2].goal.item);
    assert.ok(!wLine.steps.some((s) => ['kill', 'duel'].includes(s.goal.type)), `${wLine.id} 不走戰鬥`);
    // armor：先收集再決鬥新守衛。
    assert.ok(GUARDIANS[aLine.steps[2].goal.target], `${aLine.id} 決鬥新守衛`);
    // book：先進入既有隱密房間，再決鬥新守衛。
    assert.ok(w.room(bLine.steps[1].goal.room), `${bLine.id} enter 房間存在`);
    assert.ok(GUARDIANS[bLine.steps[2].goal.target], `${bLine.id} 決鬥新守衛`);
    assert.ok(!bLine.steps.some((s) => ['kill'].includes(s.goal.type)), `${bLine.id} 不用舊擊殺目標`);
  }
  for (const [id, finalItem] of Object.entries(FINAL_ITEMS)) {
    const line = S.lines.get(id);
    const last = line.steps.at(-1);
    assert.ok((last.reward?.items || []).includes(finalItem), `${id} 最後一步獎勵含 ${finalItem}`);
    const earlier = line.steps.slice(0, -1).flatMap((s) => s.reward?.items || []);
    assert.ok(!earlier.includes(finalItem), `${id} 最終獎勵不在前兩步提前發放`);
    assert.ok(w.protos.get(finalItem), `${finalItem} 物品存在`);
  }
});

test('v79 新守衛／物品：9 位新守衛等級 100–300、spar、有問答掉落且不與 sim 名互含；8 件素材房內可撿、黑龍令由護法 100% 掉落', () => {
  const w = makeWorld();
  const S = w.d.story;
  const sims = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'sim').map((p) => p.name);
  const newNames = [];
  for (const [id, level] of Object.entries(GUARDIANS)) {
    const p = w.protos.get(id);
    assert.ok(p, `${id} 存在`);
    assert.equal(p.kind, 'npc');
    assert.equal(p.level, level, `${id} 等級 ${level}`);
    assert.ok(level >= 100 && level <= 300, `${id} 等級在 100–300`);
    assert.ok((p.flags || []).includes('spar'), `${id} 有 spar`);
    assert.ok(p.desc && p.desc.length > 30, `${id} 有 desc`);
    assert.ok(p.skills && Object.keys(p.skills).length >= 4, `${id} 有武功`);
    assert.ok((p.abilities || []).length >= 1, `${id} 有招式`);
    assert.ok((p.drops || []).length >= 1, `${id} 有掉落`);
    assert.ok(Object.keys(p.ask || {}).length >= 2, `${id} 有 ask`);
    const roomId = w.d.nav.spawnRoomOf(id);
    assert.ok(w.room(roomId), `${id} 有 spawn 房間`);
    assert.ok(w.room(roomId).spawns.some((s) => s.id === id), `${id} 在房間 spawns 中`);
    newNames.push(p.name);
    // 不與其他 story 的目標同房（renwo-xing 等既有目標除外，只檢查我方守衛本身）。
    assert.equal(usersOf(S, id).length, 1, `${id} 只被我方一條 story 使用`);
  }
  for (const name of newNames) {
    for (const s of sims) {
      assert.ok(!s.includes(name) && !name.includes(s), `新守衛「${name}」與 sim「${s}」不得互含`);
    }
  }
  for (const [itemId, roomId] of Object.entries(COLLECT_SPAWNS)) {
    const it = w.protos.get(itemId);
    assert.ok(it, `${itemId} 素材存在`);
    assert.equal(it.type, 'misc');
    const room = w.room(roomId);
    assert.ok(room, `${roomId} 存在`);
    assert.ok(room.spawns.some((s) => s.kind === 'item' && s.id === itemId), `${itemId} 在 ${roomId} spawns`);
    assert.ok(room.inv.some((o) => o.protoId === itemId), `${itemId} 在 ${roomId} 可拾取`);
    const src = w.d.require.itemSource(itemId);
    assert.match(src, new RegExp(room.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `require.itemSource(${itemId}) 指向房間`);
  }
  const dragon = w.protos.get('w-xiake/shenlong-protector');
  assert.ok(dragon, '神龍教護法存在');
  assert.ok((dragon.drops || []).some((d) => w.resolveId('w-xiake', d.item) === 'w-xiake/black-dragon-token' && d.chance === 1), '黑龍令 100% 掉落');
  assert.ok(w.protos.get('w-xiake/black-dragon-token'), '黑龍令存在');
});

test('v79 giver 分流：四十二章經仍由韋小寶發、韋家七美改由雙兒發；雙兒可接、韋小寶不搶話、兩線可並存', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const S = w.d.story;
  const sutra = S.lines.get('w-xiake-sutra');
  const qimei = S.lines.get('w-xiake-qimei');
  assert.equal(sutra.giver, 'w-xiake/wei-xiaobao');
  assert.equal(qimei.giver, 'w-xiake/shuang-er');
  assert.notEqual(qimei.giver, sutra.giver);
  assert.ok(!qimei.topic.split('|').some((t) => sutra.topic.split('|').includes(t)), '兩線 topic 不重疊');
  assert.ok(Object.keys(w.protos.get('w-xiake/shuang-er').ask || {}).some((k) => /七美|韋家七美|夫人/.test(k)), '雙兒有韋家七美 ask');
  const weiGives = [...S.lines.values()].filter((l) => l.giver === 'w-xiake/wei-xiaobao' && ['w-xiake-sutra', 'w-xiake-qimei'].includes(l.id));
  assert.deepEqual(weiGives.map((l) => l.id), ['w-xiake-sutra'], '韋小寶只發四十二章經這條');

  goto(w, p, 'w-xiake/lichun');
  let out = strip(await c.cmd('ask 韋小寶 about 七美'));
  assert.ok(!p.quests.lines['w-xiake-qimei'], `問韋小寶七美不應開啟韋家七美：${out}`);
  assert.ok(!p.quests.lines['w-xiake-sutra'], '韋小寶問七美也不應開啟四十二章經');

  goto(w, p, 'w-xiake/zhuang-manor');
  await c.cmd('ask 雙兒 about 七美');
  assert.ok(p.quests.lines['w-xiake-qimei'], '問雙兒七美可開啟韋家七美');
  assert.equal(p.quests.lines['w-xiake-qimei'].step, 0);
  await c.cmd('ask 雙兒 about 韋小寶');
  assert.equal(p.quests.lines['w-xiake-qimei'].step, 1, '雙兒問韋小寶推進第一步');

  goto(w, p, 'w-xiake/lichun');
  await c.cmd('ask 韋小寶 about 四十二章經');
  assert.ok(p.quests.lines['w-xiake-sutra'], '韋小寶仍可發四十二章經');
  assert.equal(p.quests.lines['w-xiake-qimei'].step, 1, '問韋小寶四十二章經不干擾韋家七美');
});

test('v79 實走：12 條新 side 線全部可從 giver 接到並走完，房內素材可拾取、enter 可觸發、決鬥可推進、最終獎勵入手', async () => {
  const w = makeWorld();
  const S = w.d.story;
  const npcIn = (p, id) => {
    const room = w.room(w.d.nav.spawnRoomOf(id));
    goto(w, p, room.id);
    let n = room.livings().find((l) => l.protoId === id);
    if (!n) { n = w.clone(id); n.moveTo(room); }
    return n;
  };
  for (const [idx, id] of SIDE_IDS.entries()) {
    const line = S.lines.get(id);
    const c = await newChar(w, `vwalk${String.fromCharCode(97 + idx)}`);
    const p = c.player;
    p.quests.main.step = 99;
    S.ensure(p);
    const giver = npcIn(p, line.giver);
    assert.ok(S.onAsk(p, giver, first(line.topic)), `${id} 可由 ${line.giver} 接取`);
    assert.ok(p.quests.lines[id], `${id} 已接取`);
    for (let guard = 0; guard < 12 && p.quests.lines[id]; guard++) {
      const state = p.quests.lines[id];
      const before = state.step;
      const g = line.steps[state.step].goal;
      if (g.type === 'ask') {
        const npc = npcIn(p, g.npc);
        assert.ok(S.onAsk(p, npc, first(g.topic)), `${id} #${before} ask ${g.npc}`);
        assert.ok((p.quests.lines[id]?.step ?? 99) > before || p.quests.linesDone.includes(id), `${id} ask 推進`);
      } else if (g.type === 'collect') {
        const room = w.room(w.d.nav.spawnRoomOf(g.item));
        assert.ok(room, `${id} 素材房存在`);
        goto(w, p, room.id);
        const obj = p.room().inv.find((o) => o.protoId === g.item);
        assert.ok(obj, `${id} 在 ${room.name} 拾取到 ${g.item}`);
        obj.moveTo(p);
        S.onGet(p);
        assert.ok((p.quests.lines[id]?.step ?? 99) > before || p.quests.linesDone.includes(id), `${id} collect 推進`);
      } else if (g.type === 'give') {
        const npc = npcIn(p, g.npc);
        const it = p.inv.find((o) => o.protoId === g.item);
        assert.ok(it, `${id} 背包有 ${g.item} 可給`);
        S.onGive(p, npc, it);
        assert.ok((p.quests.lines[id]?.step ?? 99) > before || p.quests.linesDone.includes(id), `${id} give 推進`);
      } else if (g.type === 'enter') {
        assert.ok(w.room(g.room), `${id} enter 房間存在`);
        goto(w, p, g.room);
        assert.ok((p.quests.lines[id]?.step ?? 99) > before || p.quests.linesDone.includes(id), `${id} enter ${g.room} 推進`);
      } else if (g.type === 'duel' || g.type === 'survive') {
        assert.ok((w.protos.get(g.target)?.flags || []).includes('spar'), `${id} 目標 ${g.target} 可切磋`);
        S.onSparWin(p, { protoId: g.target });
        assert.ok((p.quests.lines[id]?.step ?? 99) > before || p.quests.linesDone.includes(id), `${id} duel ${g.target} 推進`);
      } else if (g.type === 'kill') {
        const npc = w.clone(g.target);
        npc.moveTo(p.room());
        w.d.combat.die(npc, p);
      } else {
        assert.fail(`${id} 未預期的步驟型別 ${g.type}`);
      }
    }
    assert.ok(p.quests.linesDone.includes(id), `${id} 走完`);
    assert.ok(p.inv.some((o) => o.protoId === FINAL_ITEMS[id]), `${id} 收到最終獎勵 ${FINAL_ITEMS[id]}`);
  }
});

test('v79 整合：validate 乾淨、我方五區房間數（302，含金庸／鹿鼎補遺）、require 能指到房內素材、27 條 side 線仍存在', async () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  const counts = {};
  for (const r of w.rooms.values()) counts[r.zone] = (counts[r.zone] || 0) + 1;
  assert.deepEqual(
    { capital: counts.capital, 'w-eastern': counts['w-eastern'], 'w-dream': counts['w-dream'], 'w-jianghu': counts['w-jianghu'], 'w-xiake': counts['w-xiake'] },
    { capital: 24, 'w-eastern': 34, 'w-dream': 32, 'w-jianghu': 53, 'w-xiake': 159 },
    '五區房間數（鹿鼎記補遺後 w-xiake 159，合計 302）',
  );
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'capital/palace-court');
  const hints = w.d.require.goalHints(p, { type: 'collect', item: 'capital/starforge-ore', count: 1 });
  assert.ok(hints.some((h) => h.includes('王宮前庭')), `require.goalHints 指向素材房（實際：${hints.join(' / ')}）`);
  assert.equal(w.d.require.goalHints(p, { type: 'collect', item: 'capital/starforge-ore', count: 1 }).length > 0, true);
  // 27 條 side-* 皆仍存在（w-xiake 沒有 side-*，其去重／分流在 shanfa/qimei）。
  const side = [...w.d.story.lines.values()].filter((l) => l.id.includes('-side-'));
  assert.equal(side.length, 27, '27 條 side-* 不增不減');
});

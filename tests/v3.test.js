import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto, until } from './helpers.js';
import content from '../core/content/index.js';

// 一個測試用的小異界：入口、村子、洞穴，劇情線涵蓋五種 goal
const testWorld = {
  id: 'w-test', name: '異界・測試', reset: 600,
  world: { key: 'testland', name: '測試之地', levels: '1–10', homage: '測試' },
  rooms: {
    entry: { name: '測試入口', desc: '入口。', exits: { north: 'village' }, flags: ['portal', 'safe'] },
    village: { name: '測試村', desc: '村子。', exits: { south: 'entry', north: 'cave' }, flags: ['outdoor'], spawns: [{ npc: 'sage', max: 1 }, { item: 'herb', max: 2 }] },
    cave: { name: '測試洞', desc: '洞穴。', exits: { south: 'village' }, spawns: [{ npc: 'rat', max: 2 }, { npc: 'king', max: 1 }] },
  },
  npcs: {
    sage: { name: '賢者', ids: ['sage', '賢者'], level: 50, flags: ['nokill'], desc: '老賢者。', poem: ['一句詩一', '一句詩二', '一句詩三', '一句詩四'] },
    rat: { name: '洞鼠', ids: ['rat', '洞鼠'], level: 2, desc: '老鼠。' },
    king: { name: '鼠王', ids: ['king', '鼠王'], level: 3, flags: ['boss'], desc: '鼠王。', drops: [{ item: 'crown', chance: 1 }] },
  },
  items: {
    herb: { name: '藥草', ids: ['herb', '藥草'], type: 'misc', desc: '藥草。' },
    crown: { name: '鼠王冠', ids: ['crown', '王冠'], type: 'misc', flags: ['quest'], desc: '小王冠。' },
    medal: { name: '獎章', ids: ['medal', '獎章'], type: 'misc', desc: '獎章。' },
  },
  story: {
    title: '鼠患', giver: 'sage', topic: '鼠患', min: 1, intro: '洞裡鬧鼠患。',
    steps: [
      { title: '打老鼠', desc: '打兩隻洞鼠。', goal: { type: 'kill', target: 'rat', count: 2 }, reward: { exp: 10 } },
      { title: '採藥草', desc: '採兩株藥草。', goal: { type: 'collect', item: 'herb', count: 2 }, reward: { exp: 10 } },
      { title: '進洞', desc: '走進洞穴。', goal: { type: 'enter', room: 'cave' }, reward: { gold: 5 } },
      { title: '鼠王', desc: '打倒鼠王，把王冠交給賢者。', goal: { type: 'give', npc: 'sage', item: 'crown' }, reward: { exp: 10 } },
      { title: '回報', desc: '向賢者打聽結果。', goal: { type: 'ask', npc: 'sage', topic: '結果' }, reward: { items: ['medal'], title: '滅鼠英雄' } },
    ],
    finale: '鼠患平息了。', thanks: '謝謝你。',
  },
};

const worldWithTest = () => makeWorld({ content: { ...content, zones: [...content.zones, testWorld] } });

test('萬界星門：列出異界、傳送過去、從入口回來', async () => {
  const w = worldWithTest();
  const c = await newChar(w);
  const p = c.player;
  let t = await c.cmd('portal');
  assert.match(t, /只有在萬界星門/);
  await c.cmd('travel 萬界星門');
  assert.ok(until(w, () => p.room().id === 'gate/hall', 60), `停在 ${p.room().id}`);
  t = await c.cmd('portal');
  assert.match(t, /testland/);
  await c.cmd('portal testland');
  assert.equal(p.room().id, 'w-test/entry');
  assert.match(await c.cmd('recall'), /星符在這裡不管用/);
  t = await c.cmd('path 王都');
  assert.match(t, /portal home/);
  await c.cmd('n');
  assert.match(await c.cmd('portal home'), /入口/);
  await c.cmd('s');
  await c.cmd('portal home');
  assert.equal(p.room().id, 'gate/hall');
});

test('劇情線：五種目標依序完成，給獎勵與稱號，詩號會出場', async () => {
  const w = worldWithTest();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-test/entry');
  c.clear();
  await c.cmd('n');
  assert.match(c.text(), /一句詩一/);
  assert.match(c.text(), /——賢者/);
  let t = await c.cmd('stories');
  assert.match(t, /鼠患/);
  t = await c.cmd('ask sage about 鼠患');
  assert.match(t, /劇情線「鼠患」開始/);
  assert.match(await c.cmd('quest'), /打老鼠/);
  for (let i = 0; i < 2; i++) {
    const rat = w.clone('w-test/rat');
    rat.moveTo(p.room());
    w.d.combat.die(rat, p);
  }
  assert.equal(p.quests.lines['w-test'].step, 1);
  await c.cmd('get herb');
  await c.cmd('get herb');
  assert.equal(p.quests.lines['w-test'].step, 2);
  await c.cmd('n');
  assert.equal(p.quests.lines['w-test'].step, 3);
  const king = p.room().livings().find((l) => l.protoId === 'w-test/king');
  w.d.combat.die(king, p);
  await c.cmd('loot');
  await c.cmd('s');
  await c.cmd('give crown to sage');
  assert.equal(p.quests.lines['w-test'].step, 4);
  await c.cmd('ask sage about 結果');
  assert.ok(p.quests.linesDone.includes('w-test'));
  assert.ok(p.titles.includes('滅鼠英雄'));
  assert.ok(p.inv.some((o) => o.protoId === 'w-test/medal'));
  assert.match(await c.cmd('ask sage about 鼠患'), /謝謝你/);
});

test('劇情導航：travel quest 會走到劇情目標', async () => {
  const w = worldWithTest();
  const c = await newChar(w);
  const p = c.player;
  p.quests.main.step = 99;
  goto(w, p, 'w-test/village');
  await c.cmd('ask sage about 鼠患');
  goto(w, p, 'w-test/entry');
  await c.cmd('travel quest');
  assert.ok(until(w, () => p.room().id === 'w-test/cave', 30), `停在 ${p.room().id}`);
});

test('詩號補充檔會覆蓋區域檔的 poem，空陣列代表不顯示', async () => {
  const w = makeWorld({ content: { ...content, zones: [...content.zones, testWorld], poems: { 'w-test/sage': ['補一', '補二'], 'w-test/rat': [] } } });
  assert.deepEqual(w.protos.get('w-test/sage').poem, ['補一', '補二']);
  assert.equal(w.protos.get('w-test/rat').poem, null);
  const c = await newChar(w);
  goto(w, c.player, 'w-test/entry');
  c.clear();
  await c.cmd('n');
  assert.match(c.text(), /補一/);
  assert.doesNotMatch(c.text(), /一句詩一/);
});

test('七條異界劇情線都能從頭走到尾', async () => {
  const w = makeWorld();
  const lines = [...w.d.story.lines.values()];
  assert.ok(lines.length >= 7, `劇情線只有 ${lines.length} 條`);
  const c = await newChar(w);
  const p = c.player;
  p.quests.main.step = 99;
  const npcIn = (id) => {
    const room = w.room(w.d.nav.spawnRoomOf(id)) || p.room();
    goto(w, p, room.id);
    let n = room.livings().find((l) => l.protoId === id);
    if (!n) {
      n = w.clone(id);
      n.moveTo(room);
    }
    return n;
  };
  for (const line of lines) {
    const giver = npcIn(line.giver);
    const topic = String(line.topic || '劇情').split('|')[0];
    assert.ok(w.d.story.onAsk(p, giver, topic), `${line.id} 問 giver 沒有開始`);
    assert.ok(p.quests.lines[line.id], `${line.id} 沒有開始`);
    for (let guard = 0; guard < 30 && p.quests.lines[line.id]; guard++) {
      const st = p.quests.lines[line.id];
      const g = line.steps[st.step].goal;
      if (g.type === 'ask') w.d.story.onAsk(p, npcIn(g.npc), String(g.topic).split('|')[0]);
      else if (g.type === 'kill') {
        const t = w.clone(g.target);
        t.moveTo(p.room());
        w.d.combat.die(t, p);
      } else if (g.type === 'duel' || g.type === 'survive' || g.type === 'subdue') {
        w.d.story.onSparWin(p, { protoId: g.target });
      } else if (g.type === 'give') {
        const it = p.inv.find((o) => o.protoId === g.item) || w.clone(g.item);
        it.moveTo(p);
        w.d.story.onGive(p, npcIn(g.npc), it);
      } else if (g.type === 'enter') goto(w, p, g.room);
      else if (g.type === 'collect') {
        w.clone(g.item).moveTo(p);
        w.d.story.onGet(p);
      }
    }
    assert.ok(p.quests.linesDone.includes(line.id), `${line.id} 沒有走完（卡在第 ${p.quests.lines[line.id]?.step + 1} 步）`);
  }
  assert.ok(p.titles.length >= 7, `只拿到 ${p.titles.length} 個稱號`);
});

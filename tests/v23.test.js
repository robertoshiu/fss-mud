import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => t.replace(/\{[A-Z]+\}/g, '');

test('各世界都有武器、防具、秘笈三條裝備支線，每一步都提示去哪裡找誰，走完保證拿到裝備', async () => {
  const w = makeWorld();
  const S = w.d.story;
  const side = [...S.lines.values()].filter((l) => /-side-/.test(l.id));
  const byZone = new Map();
  for (const l of side) byZone.set(l.zone, (byZone.get(l.zone) || 0) + 1);
  for (const z of ['w-eastern', 'w-dream', 'w-jianghu', 'w-fengyun', 'w-lost', 'w-kok', 'w-xiuzhen', 'w-pili', 'capital']) {
    assert.equal(byZone.get(z), 3, `${z} 有三條裝備支線`);
  }
  for (const line of side) {
    const c = await newChar(w, `t${Math.random().toString(36).slice(2, 9)}`.replace(/[0-9]/g, 'x'));
    const p = c.player;
    S.ensure(p);
    const cmd = async (room, text) => { if (p.session) p.session.cmdTimes = []; goto(w, p, room); return strip(await c.cmd(text)); };
    const first = (topic) => topic.split('|')[0];
    await cmd(w.d.nav.spawnRoomOf(line.giver), `ask @${p.room() && w.room(w.d.nav.spawnRoomOf(line.giver)).livings().find((l) => l.protoId === line.giver).uid} about ${first(line.topic)}`);
    assert.ok(p.quests.lines[line.id], `${line.id} 開始`);
    for (const step of line.steps) {
      assert.ok(S.stepHint(step), `${line.id}「${step.title}」有位置提示`);
      const g = step.goal;
      if (g.type === 'ask') {
        const room = w.d.nav.spawnRoomOf(g.npc);
        const npc = w.room(room).livings().find((l) => l.protoId === g.npc);
        await cmd(room, `ask @${npc.uid} about ${first(g.topic)}`);
      } else if (g.type === 'kill') {
        const npc = w.clone(g.target);
        npc.moveTo(p.room());
        w.d.combat.die(npc, p);
      } else if (g.type === 'duel' || g.type === 'survive') {
        w.d.story.onSparWin(p, { protoId: g.target });
      } else if (g.type === 'collect') {
        const it = p.inv.find((o) => o.protoId === g.item) || w.clone(g.item);
        it.moveTo(p);
        w.d.story.onGet(p);
      } else if (g.type === 'give') {
        const npc = w.clone(g.npc);
        npc.moveTo(p.room());
        const it = p.inv.find((o) => o.protoId === g.item) || w.clone(g.item);
        it.moveTo(p);
        w.d.story.onGive(p, npc, it);
      } else if (g.type === 'enter') {
        goto(w, p, g.room);
      }
    }
    assert.ok(p.quests.linesDone.includes(line.id), `${line.id} 走完`);
    const reward = line.steps.flatMap((s) => s.reward.items || []).find((id) => w.d.service.gearKind(w.protos.get(id)));
    assert.ok(reward && p.inv.some((o) => o.protoId === reward), `${line.id} 拿到 ${reward}`);
    w.removeLiving?.(p);
  }
});

test('情報看得到支線獎勵', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-jianghu/town-gate');
  assert.match(strip(await c.cmd('intel')), /完成劇情「[^」]+」第 [23] 步/);
});

test('情報寫明支線從誰、在哪裡開始；任務日誌與網頁任務分頁列出可接的支線', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-eastern/entry');
  assert.match(strip(await c.cmd('intel 守誓')), /向莊思啞（在「[^」]+」）打聽「防具情報」開始/);
  for (const k of ['unarmed', 'dodge', 'parry', 'force']) p.skills[k] = 60; // 實力 25：日誌只列上下 15 級的支線
  const log = strip(await c.cmd('quest'));
  assert.match(log, /可接的劇情・支線/);
  assert.match(log, /（\d+–\d+）：向.+打聽/);
  assert.match(strip(await c.cmd('stories')), /深淵取盔/, 'stories 看得到全部');
  assert.doesNotMatch(log, /（\?）/, '主線也有等級');
  const ui = w.d.ui.quest(p);
  assert.ok(ui.entries.some((e) => e.kind === 'side' && /莊思啞/.test(e.desc)));
});

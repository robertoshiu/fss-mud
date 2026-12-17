// v77：藍圖後續——苦境武林（w-pili）六天之界、死國魖族、萬堺朝城外環地圖與終極劇情。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar } from './helpers.js';
import { DIR_VEC } from '../core/text.js';

const NEW_ROOMS = [
  'six-heavens-rift', 'six-heavens-ridge', 'six-heavens-temple', 'six-heavens-altar',
  'youdu-abyss', 'youdu-bridge', 'youdu-throne',
  'wanjie-outer', 'wanjie-barracks', 'wanjie-watchtower',
];
const NEW_NPCS = {
  'six-heaven-envoy': 360,
  'six-heaven-general': 410,
  'six-heaven-warden': 400,
  'six-heaven-echo': 440,
  'youdu-priest': 280,
  'youdu-general': 300,
  'asura-king': 400,
  'wanjie-general': 300,
  'wanjie-scholar': 240,
  'wanjie-scout': 180,
  'wanjie-rebel': 260,
};
const STORIES = ['w-pili-shenzhou-finale', 'w-pili-youdu-pact', 'w-pili-wanjie-outer'];
// story.onAsk 比對 live NPC 的 protoId（世界載入時為區域前綴全 id）；測試用等效物件即可。
const N = (id) => ({ protoId: id, name: id });

test('六天之界／死國／萬堺外環：10 房存在、出口互逆、details／spawn 完整、可達且 layout 一致', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate 必須乾淨');
  const entry = w.room('w-pili/entry');
  const seen = new Set([entry.id]);
  const q = [entry.id];
  while (q.length) {
    const cur = w.room(q.shift());
    for (const to of Object.values(cur.exits || {})) {
      if (!seen.has(to) && w.room(to)) {
        seen.add(to);
        q.push(to);
      }
    }
  }
  const map = w.d.ui.zoneMap('w-pili');
  const by = new Map(map.rooms.map((r) => [r.id, r]));
  for (const local of NEW_ROOMS) {
    const id = `w-pili/${local}`;
    const r = w.room(id);
    assert.ok(r, `${id} 存在`);
    assert.ok(seen.has(id), `${id} 可由 entry 走到`);
    assert.ok(r.details && Object.keys(r.details).length >= 2, `${id} 有 2 條以上 details`);
    assert.ok(r.spawns.some((s) => s.kind === 'npc'), `${id} 有 NPC spawn`);
    for (const [dir, to] of Object.entries(r.exits)) {
      const t = w.room(to);
      assert.ok(t, `${id}.${dir} -> ${to} 存在`);
      const opp = { north: 'south', south: 'north', east: 'west', west: 'east', up: 'down', down: 'up' }[dir];
      if (t.zone === r.zone) assert.equal(t.exits?.[opp], id, `${id}.${dir} 必須互逆`);
      else assert.ok(t.exits && Object.values(t.exits).includes(id), `${id}.${dir} 跨區出口需有回程`);
      if (t.zone !== r.zone) continue;
      const v = DIR_VEC[dir];
      const a = by.get(id);
      const b = by.get(t.id);
      if (!v || !a || !b || b.z !== a.z) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      assert.ok(
        (v[0] !== 0 ? Math.sign(dx) === Math.sign(v[0]) : Math.abs(dx) < 1) &&
        (v[1] !== 0 ? Math.sign(dy) === Math.sign(v[1]) : Math.abs(dy) < 1),
        `${id}.${dir} 的地圖排版方向一致（dx=${dx}, dy=${dy}）`,
      );
    }
  }
});

test('新 NPC：等級、spar 旗標、房間與命名不與模擬玩家互含', () => {
  const w = makeWorld();
  for (const [local, level] of Object.entries(NEW_NPCS)) {
    const id = `w-pili/${local}`;
    const p = w.protos.get(id);
    assert.ok(p && p.kind === 'npc', `${id} 存在`);
    assert.equal(p.level, level, `${id} 等級 ${level}`);
    assert.ok((p.flags || []).includes('spar'), `${id} 可切磋（spar）`);
    assert.ok(w.d.nav.spawnRoomOf(id), `${id} 有生怪房`);
    assert.ok(!(p.flags || []).includes('nokill'), `${id} 不是 nokill`);
  }
  // 命名不可與任一現有模擬玩家名字互為包含（與 v45/v64 同一條規則）。
  const simNames = [...w.protos.values()].filter((p) => p.sim).map((p) => p.name);
  const npcs = [...w.protos.values()].filter((p) => p.kind === 'npc' && !p.sim);
  for (const n of npcs) {
    if (!Object.keys(NEW_NPCS).some((k) => n.id === `w-pili/${k}`)) continue;
    for (const sname of simNames) {
      assert.ok(!n.name.includes(sname) && !sname.includes(n.name), `${n.name} 不可與 sim ${sname} 互為包含`);
    }
  }
});

test('三條新劇情：標題／步驟數／behindCombat／等級；真身與化身均可檢定', () => {
  const w = makeWorld();
  const story = w.d.story;
  const main = story.lines.get('w-pili-shenzhou-finale');
  const youdu = story.lines.get('w-pili-youdu-pact');
  const wanjie = story.lines.get('w-pili-wanjie-outer');
  assert.ok(main && youdu && wanjie, '三條 story 都存在');
  assert.equal(main.title, '神州終戰・降臨之劫');
  assert.equal(main.steps.length, 8);
  assert.equal(main.min, 350);
  assert.ok(main.requires.includes('w-pili'), '終戰需先完成神州主線');
  assert.equal(youdu.title, '死國魖族・深淵之約');
  assert.equal(youdu.steps.length, 4);
  assert.equal(wanjie.title, '萬堺朝城・外環烽火');
  assert.equal(wanjie.steps.length, 4);
  for (const id of STORIES) {
    const l = story.lines.get(id);
    assert.equal(l.behindCombat, true, `${id} 是深處終局內容，標記 behindCombat`);
    assert.ok(l.steps.length >= 4);
  }
  assert.ok(main.steps.some((s) => s.goal.type === 'duel' && s.goal.target === 'w-pili/qitiandi'), '先戰神州化身');
  assert.ok(main.steps.some((s) => s.goal.type === 'duel' && s.goal.target === 'w-pili/qitiandi-true'), '終戰棄天帝本體');
  assert.ok(main.steps.some((s) => s.goal.type === 'enter' && s.goal.room === 'w-pili/six-heavens-rift'), '踏入六天之界');
  assert.equal(w.protos.get('w-pili/qitiandi').level, 405);
  assert.equal(w.protos.get('w-pili/qitiandi-true').level, 457);
  assert.ok(w.protos.get('w-pili/qitiandi-true').flags.includes('spar'), '本體可切磋');
  assert.ok(youdu.steps.some((s) => s.goal.type === 'duel' && s.goal.target === 'w-pili/asura-king'));
  assert.ok(wanjie.steps.some((s) => s.goal.type === 'duel' && s.goal.target === 'w-pili/wanjie-rebel'));
});

test('神州終戰・降臨之劫：8 步可完整推進（問話→化身→入六天→問巡使→鎮神將→本體），獎勵與稱號入帳', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'finale', '終戰測');
  const p = c.player;
  const story = w.d.story;
  story.ensure(p);
  p.quests.linesDone.push('w-pili'); // 主線已了
  const su = N('w-pili/su-huanzhen');
  assert.equal(story.onAsk(p, su, '神州終戰'), true, '向素還真打聽神州終戰可接終戰線');
  assert.ok(p.quests.lines['w-pili-shenzhou-finale'], '終戰線已啟動');
  const step = () => story.current(story.lines.get('w-pili-shenzhou-finale'), p.quests.lines['w-pili-shenzhou-finale']);
  assert.equal(step().title, '三先天聚首');
  assert.equal(story.onAsk(p, N('w-pili/longsu'), '神州終戰'), true, 'step1 問疏樓龍宿');
  assert.equal(step().title, '天罡伏神');
  assert.equal(story.onAsk(p, N('w-pili/cang'), '神州終戰'), true, 'step2 問蒼');
  assert.equal(step().title, '梵音護心');
  assert.equal(story.onAsk(p, N('w-pili/yiyeshu'), '神州終戰'), true, 'step3 問一頁書');
  assert.equal(step().title, '磐隱斬化身');
  assert.equal(story.onSparWin(p, { protoId: 'w-pili/qitiandi' }), true, 'step4 化身切磋勝利');
  assert.equal(step().title, '踏入六天');
  const beforeEnter = p.exp;
  story.onEnter(p, w.room('w-pili/six-heavens-rift'));
  assert.equal(step().title, '巡使指路', '踏入流光裂隙推進');
  assert.ok(p.exp > beforeEnter, 'enter 步驟發獎勵');
  assert.equal(story.onAsk(p, N('w-pili/six-heaven-envoy'), '棄天帝本體'), true, 'step6 問六天巡使');
  assert.equal(step().title, '絕嶺鎮神將');
  assert.equal(story.onSparWin(p, { protoId: 'w-pili/six-heaven-general' }), true, 'step7 鎮關神將切磋勝利');
  assert.equal(step().title, '天荒終戰');
  const exp = p.exp;
  assert.equal(story.onSparWin(p, { protoId: 'w-pili/qitiandi-true' }), true, 'step8 棄天帝本體切磋勝利');
  assert.ok(p.quests.linesDone.includes('w-pili-shenzhou-finale'), '終戰線完成');
  assert.ok(p.titles.includes('六天終焉'), '取得六天終焉稱號');
  assert.equal(p.title, '六天終焉');
  assert.ok(p.exp > exp, '終戰給大量經驗');
  assert.ok(p.inv.some((o) => o.protoId === 'common/comet-core'), '獎勵含彗星核晶');
  assert.equal(p.quests.lines['w-pili-shenzhou-finale'], undefined);
});

test('死國魖族・深淵之約：4 步可走完（問將→入殿→戰阿修羅→回覆幽曇）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'youdu', '死國測');
  const p = c.player;
  const story = w.d.story;
  story.ensure(p);
  p.quests.linesDone.push('w-pili');
  const priest = N('w-pili/youdu-priest');
  assert.equal(story.onAsk(p, priest, '深淵之約'), true, '向幽曇接死國線');
  assert.equal(story.onAsk(p, N('w-pili/youdu-general'), '阿修羅'), true, 'step1 問黑魘');
  story.onEnter(p, w.room('w-pili/youdu-throne'));
  assert.equal(story.onSparWin(p, { protoId: 'w-pili/asura-king' }), true, 'step3 阿修羅切磋');
  assert.equal(story.onAsk(p, priest, '覆命'), true, 'step4 回覆幽曇');
  assert.ok(p.quests.linesDone.includes('w-pili-youdu-pact'), '死國線完成');
});

test('萬堺朝城・外環烽火：4 步可走完（問陸七→問顧清→戰屠風→回覆霍淵）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'wanjie', '外環測');
  const p = c.player;
  const story = w.d.story;
  story.ensure(p);
  p.quests.linesDone.push('w-pili');
  const general = N('w-pili/wanjie-general');
  assert.equal(story.onAsk(p, general, '外環'), true, '向霍淵接外環線');
  assert.equal(story.onAsk(p, N('w-pili/wanjie-scout'), '外環'), true, 'step1 問陸七');
  assert.equal(story.onAsk(p, N('w-pili/wanjie-scholar'), '朝城'), true, 'step2 問顧清');
  assert.equal(story.onSparWin(p, { protoId: 'w-pili/wanjie-rebel' }), true, 'step3 戰屠風');
  assert.equal(story.onAsk(p, general, '覆命'), true, 'step4 回報霍淵');
  assert.ok(p.quests.linesDone.includes('w-pili-wanjie-outer'), '外環線完成');
});

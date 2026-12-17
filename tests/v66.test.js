// v66：設計書 §1.3 主線檢定戰解耦——story goal duel／survive、spar 真身與戰鬥掛接。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

// 設計書 §1.2 的 T6–T9 主線 Boss：全部以 duel 檢定，真身等級保留。
const DUELS = [
  ['w-jianghu', 6, 'w-jianghu/dongfang', 350, '東方不敗'],
  ['w-jianghu', 2, 'w-jianghu/huashan-traitor', 280, '岳不群'],
  ['w-jianghu-wuyue', 7, 'w-jianghu/zuo-lengchan', 278, '左冷禪'],
  ['w-jianghu-side-book', 2, 'w-jianghu/zixia-sword-warden', 150, '紫霞劍衛 明塵'],
  ['w-xiake', 5, 'w-xiake/ouyang-ke', 155, '歐陽克'],
  ['w-xiake', 6, 'w-xiake/ouyang-feng', 342, '歐陽鋒'],
  ['w-xiake-shanfa', 4, 'w-xiake/shenlong-protector', 150, '神龍教護法 黑龍使'],
  ['w-xiake-shanfa', 8, 'w-xiake/wu-laoda', 160, '烏老大'],
  ['w-xiake-bailong', 2, 'w-xiake/hong-antong', 185, '洪安通'],
  ['w-xiake-huashan', 3, 'w-xiake/jiumozhi', 325, '鳩摩智'],
  ['w-xiake-huashan', 7, 'w-xiake/ding-chunqiu', 258, '丁春秋'],
  ['w-fengyun', 1, 'w-fengyun/man-champ', 305, '西門吹雪'],
  ['w-fengyun', 6, 'w-fengyun/pass-lord', 300, '葉孤城'],
  ['w-fengyun-side-armor', 2, 'w-fengyun/shi-guanyin', 285, '石觀音'],
  ['w-fengyun-side-book', 2, 'w-fengyun/gong-jiu', 290, '宮九'],
  ['w-fengyun-zhengyi', 2, 'w-fengyun/po-jun', 120, '破軍'],
  ['w-fengyun-zhengyi', 5, 'w-fengyun/jue-wushen', 355, '絕無神'],
  ['w-fengyun-tianmen', 4, 'w-fengyun/di-shitian', 400, '帝釋天'],
  ['w-pili', 3, 'w-pili/tunfo', 135, '吞佛童子'],
  ['w-pili', 6, 'w-pili/qitiandi-early', 160, '棄天帝・初影'],
  ['w-xiuzhen', 6, 'w-xiuzhen/wang-tianya', 130, '望天涯'],
  ['w-xiuzhen-side-book', 2, 'w-xiuzhen/dugu-qiubai', 432, '獨孤求敗'],
  ['w-lost', 6, 'w-lost/crownless-king', 285, '黑暗邪神'],
  ['w-kok', 6, 'w-kok/landa', 275, '黑暗之龍・藍達'],
  ['capital-side-armor', 2, 'capital/ironwolf-warden', 110, '鐵狼衛 沃坦'],
  ['capital-side-book', 2, 'capital/leizhuan-guardian', 130, '雷篆書靈'],
];

const CASES = [
  ['w-jianghu', 6, 'w-jianghu/dongfang', 350, '東方不敗', 'duel'],
  ['w-fengyun', 6, 'w-fengyun/pass-lord', 300, '葉孤城', 'fight'],
  ['w-pili', 6, 'w-pili/qitiandi-early', 160, '棄天帝・初影', 'duel'],
];

function armStory(w, p, lineId, step) {
  w.d.story.ensure(p);
  p.quests.main.step = 999;
  p.quests.lines[lineId] = { step, n: 0 };
}

// 進入 Boss 房間並清掉其他 livings，避免其他主動怪干擾測試。
function enterBoss(w, p, roomId, targetId) {
  goto(w, p, roomId);
  for (const l of [...p.room().livings()]) if (l !== p && l.protoId !== targetId) w.removeLiving(l);
  return p.room().livings().find((l) => l.protoId === targetId);
}

test('關鍵主線 Boss 步驟已改為 duel：25 步、真身等級不變、Boss 帶 spar、提示顯示切磋', () => {
  const w = makeWorld();
  const S = w.d.story;
  assert.equal(DUELS.length, 26, '本測試盤點的檢定步驟數');
  for (const [id, idx, target, level, name] of DUELS) {
    const line = S.lines.get(id);
    assert.ok(line, `${id} 存在`);
    const step = line.steps[idx];
    assert.ok(step, `${id} step ${idx + 1} 存在`);
    assert.equal(step.goal.type, 'duel', `${id} step ${idx + 1}（${name}）應是 duel`);
    assert.equal(step.goal.target, target, `${id} step ${idx + 1} target`);
    const proto = w.protos.get(target);
    assert.ok(proto, `${target} proto 存在`);
    assert.equal(proto.level, level, `${name} 真身等級維持 ${level}`);
    assert.ok((proto.flags || []).includes('spar'), `${name} 必須有 spar 才能以 fight／duel 檢定`);
    const hint = S.stepHint(step);
    assert.match(hint, /切磋|檢定/, `${name} 提示應說明切磋檢定`);
    assert.ok(hint.includes(name), `${name} 提示含名字`);
  }
  const duelGoals = [...S.lines.values()].flatMap((l) => l.steps).filter((s) => s.goal?.type === 'duel');
  assert.equal(duelGoals.length, 74, '全劇情共 74 個 duel 步驟（含藍圖新劇情、古龍線、v80、v81 古龍新故事與 v84–v87 金庸補遺）');
  for (const st of duelGoals) {
    const p = w.protos.get(st.goal.target);
    assert.ok(p && (p.flags || []).includes('spar'), `${st.goal.target} 有 spar`);
  }
});

test('實際 duel／fight 擊敗壓制真身：東方不敗、葉孤城、棄天帝化身都推進並完成主線', async () => {
  for (const [lineId, idx, target, level, name, cmd] of CASES) {
    const w = makeWorld({ seed: 7 });
    const c = await newChar(w, 'duelprobe', '決鬥測');
    const p = c.player;
    const room = w.d.nav.spawnRoomOf(target);
    armStory(w, p, lineId, idx);
    const boss = enterBoss(w, p, room, target);
    assert.ok(boss, `${name} 在 ${room} 生成`);
    assert.equal(boss.level, level, `${name} 真身初始等級`);
    const origForce = boss.skills.force;
    const origEquipCount = Object.keys(boss.equip || {}).length;
    assert.equal(w.d.life.canAggro(boss, p), false, `帶著 ${name} 檢定步驟時，真身不主動攻擊`);
    assert.equal(w.d.story.goalRoom(p), room, 'story.goalRoom 導向 Boss 房間');

    const out = strip(await c.cmd(`${cmd} ${name}`));
    assert.match(out, /請指教|戰鬥開始/, `${name} 可發起 ${cmd}`);
    assert.ok(boss.spar, `${name} 進入 spar 檢定`);
    assert.ok(boss.level <= w.d.skills.power(p), `${name} 壓制到玩家實力或以內（${boss.level}/${w.d.skills.power(p)}）`);
    const expectedForce = Math.max(1, Math.round(origForce * boss.level / level));
    assert.ok(Math.abs(boss.skills.force - expectedForce) <= 1, `${name} 內功同步壓制（${boss.skills.force} ≈ ${expectedForce}）`);
    assert.equal(Object.keys(boss.equip || {}).length, 0, `${name} 檢定收起神兵防具`);
    assert.equal(boss.abilities.length, 0, `${name} 檢定收起 Boss 絕招`);

    // 透過真實傷害→stopFight→endSpar 流程讓玩家取勝；避免依賴長時間 RNG 戰鬥。
    w.d.combat.receiveDamage(boss, Math.ceil(boss.maxHp * 0.55), p);
    assert.equal(boss.spar, null, `${name} 切磋結束`);
    assert.ok(p.quests.linesDone.includes(lineId), `${name} 勝利後 ${lineId} 完成`);
    assert.equal(p.quests.lines[lineId], undefined, `${name} 完成後清除進行中步驟`);
    assert.equal(boss.level, level, `${name} 真身等級還原`);
    assert.equal(boss.skills.force, origForce, `${name} 真身武功還原`);
    assert.equal(Object.keys(boss.equip || {}).length, origEquipCount, `${name} 真身裝備還原`);
    assert.ok(p.hp > 0 && !p.ghost, '玩家未死亡');
  }
});

test('duel 輸掉（或中途收招）不會推進，真身等級／裝備完整歸原', async () => {
  const w = makeWorld({ seed: 7 });
  const c = await newChar(w, 'duelprobe', '決鬥測');
  const p = c.player;
  const room = w.d.nav.spawnRoomOf('w-jianghu/dongfang');
  armStory(w, p, 'w-jianghu', 6);
  const boss = enterBoss(w, p, room, 'w-jianghu/dongfang');
  await c.cmd('duel 東方不敗');
  assert.ok(boss.spar, '進入切磋');
  // 玩家氣血低於一半 → endSpar 判定 playerLost，不可觸發 onSparWin。
  p.hp = Math.floor(p.maxHp * 0.2);
  w.d.combat.endSpar(boss);
  assert.equal(boss.spar, null, '切磋已結束');
  assert.equal(p.quests.lines['w-jianghu'].step, 6, '輸掉後仍停在原步驟');
  assert.equal(p.quests.lines['w-jianghu'].n || 0, 0, '輸掉不計擊殺數');
  assert.ok(!p.quests.linesDone.includes('w-jianghu'), '輸掉不會完成劇情');
  assert.equal(boss.level, 350);
  assert.equal(boss.skills.force, 360);
  assert.ok(Object.keys(boss.equip || {}).length > 0);
  assert.equal(w.d.life.canAggro(boss, p), false, '仍帶著 duel 步驟，真身不會趁機主動追殺');
});

test('沒有對應劇情時，原 aggressive／稱號威懾規則維持；有 spar 也不會被誤判成友善', async () => {
  const w = makeWorld({ seed: 7 });
  const c = await newChar(w, 'duelprobe', '決鬥測');
  const p = c.player;
  p.quests.main.step = 999;
  w.d.story.ensure(p);
  const q = enterBoss(w, p, w.d.nav.spawnRoomOf('w-pili/qitiandi'), 'w-pili/qitiandi');
  assert.equal(w.d.life.canAggro(q, p), true, '未接劇情時，棄天帝化身仍會主動出手');
  assert.equal(w.d.combat.isPluralTarget(q), false, 'spar 的 Boss 仍是非複數型');
  armStory(w, p, 'w-pili-shenzhou-finale', 3);
  assert.equal(w.d.life.canAggro(q, p), false, '接了神州終戰化身 duel 步驟後才不主動攻擊');
  // 葉孤城（原 aggressive Boss）在無劇情時仍可被 npcAct 主動攻擊（v60 規則）。
  const w2 = makeWorld({ seed: 7 });
  const c2 = await newChar(w2, 'duelprobe', '決鬥測');
  const p2 = c2.player;
  const pass = enterBoss(w2, p2, w2.d.nav.spawnRoomOf('w-fengyun/pass-lord'), 'w-fengyun/pass-lord');
  assert.equal(pass.has('aggressive'), true);
  pass.level = w2.d.skills.power(p2) + 10;
  w2.d.life.npcAct(pass);
  assert.ok(pass.targets.includes(p2), '無劇情時非複數型 Boss 仍主動攻擊');
  w2.d.combat.stopAll(pass); w2.d.combat.stopAll(p2);
});

test('onKill 相容：直接擊殺 duel 真身仍可推進並完成主線', async () => {
  const w = makeWorld({ seed: 7 });
  const c = await newChar(w, 'duelprobe', '決鬥測');
  const p = c.player;
  armStory(w, p, 'w-fengyun', 6);
  goto(w, p, w.d.nav.spawnRoomOf('w-fengyun/pass-lord'));
  for (const l of [...p.room().livings()]) if (l !== p && l.protoId !== 'w-fengyun/pass-lord') w.removeLiving(l);
  const t = w.clone('w-fengyun/pass-lord');
  t.moveTo(p.room());
  w.d.combat.die(t, p);
  assert.ok(p.quests.linesDone.includes('w-fengyun'), '擊殺葉孤城真身也完成王圖一夢');
  assert.equal(w.protos.get('w-fengyun/pass-lord').level, 300, '真身等級仍 300');
});

test('survive 撐招檢定：每回合累計，撐滿指定回合才推進；不足回合不算', async () => {
  const w = makeWorld({ seed: 7 });
  const c = await newChar(w, 'duelprobe', '決鬥測');
  const p = c.player;
  const S = w.d.story;
  S.ensure(p);
  const synthetic = {
    id: 'v66-survive-test', zone: 'w-jianghu', giver: 'w-jianghu/linghu', title: '撐招測試', topic: '撐招',
    min: 1, steps: [
      { title: '撐過三回合', desc: '與東方不敗過招並撐過三回合。', goal: { type: 'survive', target: 'w-jianghu/dongfang', rounds: 3 }, done: '撐過了。' },
    ],
  };
  S.lines.set(synthetic.id, synthetic);
  p.quests.main.step = 999;
  p.quests.lines[synthetic.id] = { step: 0, n: 0 };
  const bossId = 'w-jianghu/dongfang';
  assert.ok(S.stepHint(synthetic.steps[0]).includes('撐過 3 回合'), 'survive 提示指定回合數');
  assert.equal(S.goalRoom(p), w.d.nav.spawnRoomOf(bossId), 'survive 導向 Boss 房間');
  const stopBoss = { protoId: bossId };
  assert.equal(S.onCombatRound(p, [stopBoss]), true, '第一回合');
  assert.equal(p.quests.lines[synthetic.id].step, 0);
  assert.equal(p.quests.lines[synthetic.id].n, 1);
  S.onCombatRound(p, [{ protoId: 'w-jianghu/zuo-lengchan' }]);
  assert.equal(p.quests.lines[synthetic.id].n, 1, '不同對手不計回合');
  S.onCombatRound(p, [stopBoss]);
  assert.equal(p.quests.lines[synthetic.id].n, 2);
  assert.equal(p.quests.lines[synthetic.id].step, 0);
  S.onCombatRound(p, [stopBoss]);
  assert.ok(p.quests.linesDone.includes(synthetic.id), '第三回合後撐滿即完成');
  assert.equal(p.quests.lines[synthetic.id], undefined);
});

test('survive 與 combat.round 整合：玩家實際出手的回合才累計，撐滿三回合即推進', async () => {
  const w = makeWorld({ seed: 7 });
  const c = await newChar(w, 'duelprobe', '決鬥測');
  const p = c.player;
  const S = w.d.story;
  S.ensure(p);
  p.quests.main.step = 999;
  const lineId = 'v66-survive-round-test';
  S.lines.set(lineId, {
    id: lineId, zone: 'w-fengyun', giver: 'w-fengyun/nie-feng', title: '撐招實戰', topic: '撐招',
    min: 1, steps: [
      { title: '撐過三回合', desc: '在雄霸拳下撐過三回合。', goal: { type: 'survive', target: 'w-fengyun/xiongba', rounds: 3 }, done: '你撐住了。' },
    ],
  });
  p.quests.lines[lineId] = { step: 0, n: 0 };
  goto(w, p, w.d.nav.spawnRoomOf('w-fengyun/xiongba'));
  for (const l of [...p.room().livings()]) if (l !== p && l.protoId !== 'w-fengyun/xiongba') w.removeLiving(l);
  const boss = p.room().livings().find((l) => l.protoId === 'w-fengyun/xiongba');
  assert.ok(boss);
  const out = strip(await c.cmd('kill 雄霸'));
  assert.match(out, /納命來|戰鬥開始/);
  assert.ok(p.targets.includes(boss), '玩家與雄霸交戰中');
  w.d.combat.round(p);
  assert.equal(p.quests.lines[lineId].n, 1, '第一回合');
  w.d.combat.round(p);
  assert.equal(p.quests.lines[lineId].n, 2, '第二回合');
  assert.equal(p.quests.lines[lineId].step, 0, '尚未撐滿不提前推進');
  w.d.combat.round(p);
  assert.ok(p.quests.linesDone.includes(lineId), '第三回合撐滿即完成');
  w.d.combat.stopAll(p);
  w.d.combat.stopAll(boss);
});

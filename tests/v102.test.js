// v102：劇情物遺失補發、require 線索指向原發放者、劇情物防誤賣／丟棄，以及技能同步先補所有已學基本功。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const countOf = (p, itemId) => p.inv.filter((o) => o.protoId === itemId).length;
const removeAll = (p, itemId) => {
  for (const it of p.inv.filter((o) => o.protoId === itemId)) it.moveTo(null);
};

test('syncSkillsToPower：所有已學基本功（type basic）由最低開始補，未滿 cap 不動特殊功', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vsyncbas', '基本功測試');
  const p = c.player;
  const L = w.d.leveling;
  const S = w.d.skills;
  p.realm = 0;
  p.exp = L.expForCap(p, 120);
  const cap = S.cap(p);
  assert.ok(cap >= 120, `技能上限應 ≥120，實際 ${cap}`);
  p.level = 30;
  p.weapon = () => ({ weapon: { skill: 'sword' } });
  // blade／unarmed／literate 都是 type: 'basic'；taiyi-force 是已激發的特殊內功。
  p.skills = {
    force: 10, dodge: 20, parry: 30, sword: 40, unarmed: 50, blade: 5, literate: 13, 'taiyi-force': 3,
  };
  p.enabled = { force: 'taiyi-force' };
  p.enabledSet = undefined;

  const raised = L.syncSkillsToPower(p, 30);
  // 水填式拉升：首次加點順序依基本功原始等級由低到高，包含非核心攻擊類的基本功。
  assert.deepEqual(raised, ['blade', 'force', 'literate', 'dodge', 'parry', 'sword', 'unarmed']);
  assert.equal(p.skills['taiyi-force'], 3, '基本功尚未全滿 cap，不得先補特殊功');
  assert.ok(S.power(p) >= 30, '戰力應追上目標');
  assert.ok(Math.max(...['force', 'dodge', 'parry', 'sword', 'unarmed', 'blade', 'literate'].map((k) => p.skills[k])) < cap,
    '目標在基本功達 cap 前已達成，不應先升特殊功或超過 cap');
});

test('syncSkillsToPower：四類基本功全達 cap 仍不足時，才補等級最低的已激發特殊功', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vsyncspc', '特殊功測試');
  const p = c.player;
  const L = w.d.leveling;
  const S = w.d.skills;
  p.realm = 0;
  p.exp = L.expForCap(p, 50);
  const cap = S.cap(p);
  p.weapon = () => ({ weapon: { skill: 'sword' } });
  const basics = ['force', 'dodge', 'parry', 'sword'];
  const specials = {
    'taiyi-force': 4, 'liuyun-step': 2, 'liuyun-palm': 5, 'starlight-sword': 0,
  };
  const log = [];
  p.skills = new Proxy({ force: 0, dodge: 0, parry: 0, sword: 0, ...specials }, {
    set(obj, key, value) {
      log.push([key, value]);
      obj[key] = value;
      return true;
    },
  });
  p.enabled = {
    force: 'taiyi-force', dodge: 'liuyun-step', parry: 'liuyun-palm', sword: 'starlight-sword',
  };
  p.enabledSet = undefined;

  const raised = L.syncSkillsToPower(p, cap);
  const specialKeys = Object.keys(specials);
  const firstSpecial = log.findIndex(([key]) => specialKeys.includes(key));
  assert.ok(firstSpecial >= 0, '基本功全滿仍不足時應動用特殊功');
  assert.equal(firstSpecial, cap * basics.length, '每一項基本功都要先升到 cap，才能開始升特殊功');
  for (const key of basics) assert.equal(p.skills[key], cap, `${key} 應已達 cap`);
  assert.ok(specialKeys.some((key) => p.skills[key] > specials[key]), '至少一門已激發特殊功被補上');
  assert.ok(specialKeys.every((key) => raised.includes(key) || p.skills[key] === specials[key]));
  assert.ok(S.power(p) >= cap, '全基本功與必要特殊功補完後戰力應追上目標');
});

test('require 的 itemSource 與 collect 提示：反查劇情發放 NPC，不再誤指不存在的掉落者或商店', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vreqsrc', '線索測試');
  const p = c.player;
  const R = w.d.require;
  const cases = [
    { item: 'w-lost/blood-bat-fang', name: '血蝠獠牙', giver: '米瑞安', room: '牧師聖鐘樓' },
    { item: 'w-lost/abyss-iron-plate', name: '地獄火護心鐵', giver: '哈伯特', room: '迪納鎮・摩里斯貨棧' },
  ];
  for (const { item, name, giver, room } of cases) {
    const src = R.itemSource(item);
    for (const part of [name, giver, room, 'ask', '補發']) {
      assert.ok(src.includes(part), `itemSource ${item} 應含「${part}」：${src}`);
    }
    assert.ok(!src.includes('打倒'), `itemSource ${item} 不應誤導打怪：${src}`);
    assert.ok(!src.includes('有賣'), `itemSource ${item} 不應誤導商店：${src}`);

    const goal = { type: 'collect', item, count: 1 };
    const cmd = R.goalCommand(p, goal);
    assert.ok(cmd.includes(`collect ${name}`), cmd);
    assert.ok(cmd.includes(`由${giver}`), `collect 指令摘要應指向 ${giver}：${cmd}`);
    assert.ok(!cmd.includes('打倒掉落者或向商店取得'), `不應再印制式假線索：${cmd}`);

    const prereq = R.goalPrereq(p, goal);
    assert.ok(prereq.includes(`由${giver}`), `前置提示也應指向 ${giver}：${prereq}`);
    assert.ok(!prereq.includes('可打倒掉落者、開箱或向商店取得'), `前置提示不應再印制式假線索：${prereq}`);
  }
  // 真的有掉落者的普通素材，維持原有來源提示，不被劇情反查覆蓋。
  const hide = R.itemSource('common/beast-hide');
  assert.ok(hide.length > 0 && !hide.includes('若遺失可輸入 ask'), `普通素材保留原有來源：${hide}`);
});

test('血蝠獠牙與地獄火護心鐵：標記 quest、value 0，sell／drop 都不會消失', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vsafeitem', '防誤賣測試');
  const p = c.player;
  goto(w, p, 'village/store');
  for (const [itemId, name] of [['w-lost/blood-bat-fang', '血蝠獠牙'], ['w-lost/abyss-iron-plate', '地獄火護心鐵']]) {
    const proto = w.protos.get(itemId);
    assert.equal(proto.value, 0, `${name} value 應為 0`);
    assert.ok(proto.flags.includes('quest'), `${name} 應有 quest flag`);
    w.clone(itemId).moveTo(p);
    const gold = p.gold;
    const sold = await c.cmd(`sell ${name}`);
    assert.match(sold, /不敢收|不收/, `${name} 不可販賣：${sold}`);
    assert.equal(p.gold, gold, '沒有入帳');
    assert.equal(countOf(p, itemId), 1, `${name} 賣不掉`);
    const dropped = await c.cmd(`drop ${name}`);
    assert.match(dropped, /很重要，你捨不得丟/, `${name} 不可丟棄：${dropped}`);
    assert.equal(countOf(p, itemId), 1, `${name} 丟不掉`);
  }
});

test('w-lost-side-weapon：遺失血蝠獠牙後回聖鐘樓問米瑞安可補發，再交給哈伯特完成', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vfangfix', '獠牙補發');
  const p = c.player;
  const lineId = 'w-lost-side-weapon';
  const itemId = 'w-lost/blood-bat-fang';

  goto(w, p, w.d.nav.spawnRoomOf('w-lost/peddler'));
  await c.cmd('ask 哈伯特 about 兵器情報');
  assert.ok(p.quests.lines[lineId], '可在貨棧向哈伯特接取支線');
  assert.equal(p.quests.lines[lineId].step, 0);

  goto(w, p, w.d.nav.spawnRoomOf('w-lost/bell-ringer'));
  await c.cmd('ask 米瑞安 about 血壇');
  assert.equal(countOf(p, itemId), 1, '第一步由米瑞安發放獠牙');
  assert.equal(p.quests.lines[lineId].step, 2, 'collect 自動認列，停在第 3 步 give');

  // 模擬舊存檔或物品已不在身上（例如存進倉庫）。
  removeAll(p, itemId);
  assert.equal(countOf(p, itemId), 0);
  await c.cmd('ask 米瑞安 about 天氣');
  assert.equal(countOf(p, itemId), 0, '不相關的話題不應補發');
  assert.equal(p.quests.lines[lineId].step, 2);

  const out = await c.cmd('ask 米瑞安 about 血壇');
  assert.match(out, /弄丟了嗎/);
  assert.match(out, /重新取得了血蝠獠牙/);
  assert.equal(countOf(p, itemId), 1, '向原發放者重問相關話題可補發');
  assert.equal(p.quests.lines[lineId].step, 2, 'give 步驟仍需親自交付');

  await c.cmd('ask 米瑞安 about 補發');
  assert.equal(countOf(p, itemId), 1, '已有足夠物品時不重複發放');

  goto(w, p, w.d.nav.spawnRoomOf('w-lost/peddler'));
  await c.cmd('give 血蝠獠牙 to 哈伯特');
  assert.ok(p.quests.linesDone.includes(lineId), '交回獠牙後完成支線');
  assert.equal(countOf(p, itemId), 0);
  assert.ok(countOf(p, 'w-lost/reliquary-staff') >= 1, '取得重鑄獎勵血蝠魔杖');
});

test('w-lost-side-armor：卡在 collect 且遺失地獄火護心鐵時，問哈伯特可補發並自動認列', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vplatefix', '護心鐵補發');
  const p = c.player;
  const lineId = 'w-lost-side-armor';
  const itemId = 'w-lost/abyss-iron-plate';

  goto(w, p, w.d.nav.spawnRoomOf('w-lost/rotar'));
  await c.cmd('ask 羅塔 about 防具情報');
  assert.ok(p.quests.lines[lineId], '可向羅塔接取支線');
  goto(w, p, w.d.nav.spawnRoomOf('w-lost/peddler'));
  await c.cmd('ask 哈伯特 about 戰盔');
  assert.equal(countOf(p, itemId), 1, '第一步由哈伯特發放護心鐵');

  // 模擬存檔停在 collect 步驟但護心鐵已遺失。
  removeAll(p, itemId);
  p.quests.lines[lineId] = { step: 1, n: 0 };
  await c.cmd('ask 哈伯特 about 天氣');
  assert.equal(countOf(p, itemId), 0, '不相關的話題不應補發');
  assert.equal(p.quests.lines[lineId].step, 1, '仍停在 collect');

  const out = await c.cmd('ask 哈伯特 about 補發');
  assert.match(out, /重新取得了地獄火護心鐵/);
  assert.equal(countOf(p, itemId), 1, '以「補發」關鍵字可重新領取');
  assert.equal(p.quests.lines[lineId].step, 2, 'checkCollect 自動認列後進入決鬥步驟');

  // 原話題與物品名也能觸發；每次只在不足時補齊。
  removeAll(p, itemId);
  p.quests.lines[lineId] = { step: 1, n: 0 };
  await c.cmd('ask 哈伯特 about 戰盔');
  assert.equal(countOf(p, itemId), 1);
  assert.equal(p.quests.lines[lineId].step, 2);
  await c.cmd('ask 哈伯特 about 地獄火護心鐵');
  assert.equal(countOf(p, itemId), 1, '已持有時不重複補發');
});

test('全遊戲同類 collect／give 支線：原發放 NPC 皆可補發缺額（含未設定話題者不得亂補）', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'vallfix', '全域補發');
  const p = c.player;
  const S = w.d.story;
  const cases = [];
  for (const line of S.lines.values()) {
    for (let i = 0; i < line.steps.length; i++) {
      const step = line.steps[i];
      if (!step.goal || !['collect', 'give'].includes(step.goal.type)) continue;
      const giverStep = line.steps.slice(0, i).find(
        (s) => s.goal?.npc && (s.reward?.items || []).includes(step.goal.item),
      );
      if (giverStep) cases.push({ line, i, step, giverStep });
    }
  }
  assert.ok(cases.length >= 28, `應覆蓋全遊戲同類支線步驟（實際 ${cases.length}）`);

  let checked = 0;
  for (const { line, i, step, giverStep } of cases) {
    const itemId = step.goal.item;
    const proto = w.protos.get(itemId);
    const giver = w.protos.get(giverStep.goal.npc);
    assert.ok(proto && giver, `${line.id} #${i + 1} 的物品與發放者存在`);
    removeAll(p, itemId);
    p.quests.lines = { [line.id]: { step: i, n: 0 } };
    const topic = String(giverStep.goal.topic || '').split('|').find(Boolean) || proto.name;
    const npc = { protoId: giver.id, name: giver.name, say: (t) => p.tell(t) };
    const before = countOf(p, itemId);
    const handled = S.onAsk(p, npc, topic);
    const need = step.goal.count || 1;
    assert.equal(handled, true, `${line.id} #${i + 1} 應由補發處理`);
    assert.equal(countOf(p, itemId) - before, need, `${line.id} #${i + 1} 應補發 ${need} 件 ${proto.name}`);
    if (step.goal.type === 'collect') assert.notEqual(p.quests.lines[line.id]?.step, i, `${line.id} #${i + 1} checkCollect 應自動推進`);
    else assert.equal(p.quests.lines[line.id].step, i, `${line.id} #${i + 1} give 仍待交付`);
    checked++;
  }
  assert.equal(checked, cases.length);

  // 原發放步驟沒有 topic 時（例如先 give 再 give），不能用空字串正則把任何話題都當成補發。
  const noTopic = cases.find(({ giverStep }) => !giverStep.goal.topic);
  if (noTopic) {
    const itemId = noTopic.step.goal.item;
    removeAll(p, itemId);
    p.quests.lines = { [noTopic.line.id]: { step: noTopic.i, n: 0 } };
    const giver = w.protos.get(noTopic.giverStep.goal.npc);
    const npc = { protoId: giver.id, name: giver.name, say: (t) => p.tell(t) };
    S.onAsk(p, npc, '今天天氣真好');
    assert.equal(countOf(p, itemId), 0, '沒有設定話題時，隨意亂問不應補發');
  }
});

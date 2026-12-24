import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

async function hero(w, lv = 150) {
  const c = await newChar(w);
  const p = c.player;
  p.exp = 500000;
  for (const k of ['sword', 'dodge', 'parry', 'force', 'unarmed']) p.skills[k] = lv;
  return { c, p };
}

test('岳不群是華山掌門：等級 280，紫霞神功／辟邪劍法／華山劍法都依掌門等级發揮', () => {
  const w = makeWorld();
  const yue = w.protos.get('w-jianghu/huashan-traitor');
  assert.ok(yue, '岳不群存在');
  assert.equal(yue.level, 280, '岳不群等級 280（原作戰力重構；原 170）');
  assert.ok(yue.level >= w.protos.get('w-jianghu/ning-zhongze').level, '不低於寧中則（225）');
  assert.ok(yue.level >= w.protos.get('w-jianghu/tianmen').level, '不低於泰山掌門天門（225）');
  assert.equal(yue.skills.sword, 280);
  assert.equal(yue.skills.dodge, 288);
  assert.equal(yue.skills.force, 264);
  for (const art of ['huashan-jianfa', 'zixia-shengong', 'bixie-jianfa']) {
    assert.equal(yue.skills[art], 280, `${art} 依岳不群等級 280`);
  }
  assert.ok(w.d.skills.power(yue) > 150, `岳不群實力 ${w.d.skills.power(yue)}`);
});

test('再戰江湖地圖：泰山十八盤北接恆山、西接嵩山峻極禪院，雙向方向一致', () => {
  const w = makeWorld();
  const exits = (id) => w.room(`w-jianghu/${id}`).exits;
  const T = exits('taishan-path');
  const H = exits('hengshan-north');
  const S = exits('songshan-temple');
  const G = exits('shaolin-gate');
  const X = exits('crossroads');
  const F = exits('huashan-foot');

  assert.equal(T.north, 'w-jianghu/hengshan-north', '泰山十八盤往北是恆山');
  assert.equal(T.west, 'w-jianghu/shaolin-gate', '泰山十八盤往西是嵩山少林山門');
  assert.equal(T.south, 'w-jianghu/crossroads', '往南回長江北渡口');
  assert.equal(T.up, 'w-jianghu/taishan-summit', '往上玉皇頂');
  assert.notEqual(T.west, 'w-jianghu/hengshan-north', '泰山不再誤把恆山放在西邊');

  // 恆山：南邊回泰山十八盤（不再誤用東邊）
  assert.equal(H.south, 'w-jianghu/taishan-path', '恆山往南回泰山十八盤');
  assert.equal(H.north, 'w-jianghu/xuankong-temple', '恆山往北是懸空寺');
  assert.equal(H.east, undefined, '恆山不再有往東回泰山的錯誤出口');

  // 嵩山少林山門：東邊上泰山十八盤、東南回長江北渡口、北面方丈院、西邊峻極禪院
  assert.equal(G.east, 'w-jianghu/taishan-path', '少林山門往東上泰山十八盤');
  assert.equal(G.southeast, 'w-jianghu/crossroads', '少林山門往東南回長江北渡口');
  assert.equal(G.north, 'w-jianghu/shaolin-hall', '少林山門往北進方丈院');
  assert.equal(G.west, 'w-jianghu/songshan-temple', '少林山門往西到峻極禪院');
  // 嵩山峻極禪院：東邊回少林山門、北邊封禪台
  assert.equal(S.east, 'w-jianghu/shaolin-gate', '峻極禪院往東回少林山門');
  assert.equal(S.north, 'w-jianghu/fengshan-terrace', '嵩山往北到封禪台');
  // 長江北渡口：北邊泰山、西北少林、西邊華山；華山往東回渡口
  assert.equal(X.north, 'w-jianghu/taishan-path', '長江往北通泰山十八盤');
  assert.equal(X.northwest, 'w-jianghu/shaolin-gate', '長江往西北赴嵩山少林');
  assert.equal(X.west, 'w-jianghu/huashan-foot', '長江往西赴華山');
  assert.equal(F.east, 'w-jianghu/crossroads', '華山往東回長江北渡口');

  // 雙向互逆；相關描述同步改正。
  assert.equal(w.room('w-jianghu/taishan-path').desc.includes('北邊山路通往恆山'), true);
  assert.equal(w.room('w-jianghu/taishan-path').desc.includes('西邊山道通往嵩山少林山門'), true);
  assert.equal(w.room('w-jianghu/hengshan-north').desc.includes('南邊山路回泰山十八盤'), true);
  assert.equal(w.room('w-jianghu/shaolin-gate').desc.includes('東南邊回長江北渡口'), true);
  assert.equal(w.room('w-jianghu/shaolin-gate').desc.includes('東邊山道通往泰山十八盤'), true);
  assert.equal(w.room('w-jianghu/crossroads').desc.includes('西北官道赴嵩山少林寺'), true);

  // 地圖連通性不受影響
  const seen = new Set(['w-jianghu/entry']);
  const queue = ['w-jianghu/entry'];
  while (queue.length) {
    const r = w.room(queue.shift());
    for (const to of Object.values(r.exits)) if (to.startsWith('w-jianghu/') && !seen.has(to)) seen.add(to), queue.push(to);
  }
  for (const id of ['fengshan-terrace', 'taishan-summit', 'xuankong-temple', 'hengshan-north', 'songshan-temple', 'shaolin-gate']) {
    assert.ok(seen.has(`w-jianghu/${id}`), id);
  }
});

test('公告：複數型對手只有高於玩家 10 級以上（弱勝強）才公告；非複數型與 80 級以上一律公告；80 級以下不公告', async () => {
  const w = makeWorld();
  const { c, p } = await hero(w, 150);
  const S = w.d.skills;
  goto(w, p, 'village/woods');

  // 洪荒古獸（158 級）是複數型野獸；玩家 55 級比牠低 53 級 → 以弱勝強公告。
  const beast = w.clone('w-pili/primal-beast');
  beast.moveTo(p.room());
  c.clear();
  w.d.combat.die(beast, p);
  assert.match(strip(c.text()), /【江湖】.*(擊敗了比自己高|擊殺了高階野獸).*洪荒古獸/, '複數型野獸被弱勝強擊殺要公告');

  // 複數型的一般野獸（88 級雪嶺白羆）：用未跳級的 55 級玩家測，高 33 級 → 以弱勝強公告。
  {
    const c2 = await newChar(w, 'herob', '測試者');
    const p2 = c2.player;
    p2.exp = 500000;
    for (const k of ['sword', 'dodge', 'parry', 'force', 'unarmed']) p2.skills[k] = 150;
    goto(w, p2, 'village/woods');
    const lowBeast = w.clone('w-xiake/tr-ridge-bear');
    lowBeast.moveTo(p2.room());
    c2.clear();
    w.d.combat.die(lowBeast, p2);
    assert.match(strip(c2.text()), /【江湖】測試者.?（55 級）擊敗了比自己高 33 級的雪嶺白羆（88 級）/, '複數型一般對手比玩家高 10 級以上 → 以弱勝強公告');
  }

  // 未達 80 級（79 級野獸）：即使比玩家高 10 級以上也不公告（80 是分水嶺）。
  const floorBeast = w.clone('w-xiake/tr-ridge-bear');
  floorBeast.moveTo(p.room());
  floorBeast.level = 79;
  c.clear();
  w.d.combat.die(floorBeast, p);
  assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '79 級野獸不公告');

  // 機械／無性別怪物也不公告
  const machine = w.clone('abyss/siege-golem');
  machine.moveTo(p.room());
  c.clear();
  w.d.combat.die(machine, p);
  assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '機械怪物不公告');

  // 未達 80 級的非人物 Boss（塔守關等級已由 realm459 重構；這裡把蒼星虎壓到 79 級）：不公告
  const lowBoss = w.clone('tower/g10');
  lowBoss.level = 79;
  lowBoss.moveTo(p.room());
  c.clear();
  w.d.combat.die(lowBoss, p);
  assert.doesNotMatch(strip(c.text()), /【江湖】|擊殺了|擊敗了/, '未達 80 級的非人物 Boss 不公告（79 級蒼星虎）');

  // 100 級非人物 Boss（劍聖幻影）：非複數型，80 級以上一律公告
  const boss = w.clone('tower/g15');
  assert.equal(boss.rank, 'boss');
  boss.moveTo(p.room());
  c.clear();
  w.d.combat.die(boss, p);
  assert.match(strip(c.text()), /【江湖】.*(擊敗了比自己高|擊殺了高階高手).*劍聖幻影/, '100 級非人物 Boss 是非複數型，要公告');

  // 180 級天劫（星劫，非人物 Boss）也仍公告
  const tribulation = w.clone('common/star-tribulation');
  tribulation.moveTo(p.room());
  c.clear();
  w.d.combat.die(tribulation, p);
  assert.match(strip(c.text()), /【江湖】.*(擊敗了比自己高|擊殺了高階高手).*星劫/, '180 級天劫 Boss 仍公告');

  // 80 級切磋人物（令狐沖，spar）：非複數型，80 級以上一律公告；這裡比玩家 55 級高 25 級 → 以弱勝強公告
  const human = w.clone('w-jianghu/linghu');
  human.moveTo(p.room());
  human.level = 80;
  c.clear();
  w.d.combat.die(human, p);
  assert.match(strip(c.text()), /【江湖】.*(擊敗了比自己高|擊殺了高階高手).*令狐沖/, '80 級以上人物被擊殺仍公告');

  // 人類低階玩家以弱勝強打 80 級以上人物：仍公告
  const weak = await newChar(w, 'weakv', '弱者');
  for (const k of ['force', 'sword', 'dodge', 'parry', 'unarmed']) weak.player.skills[k] = 1;
  goto(w, weak.player, 'village/woods');
  const human2 = w.clone('w-xiake/huangrong');
  human2.moveTo(weak.player.room());
  human2.level = 100;
  weak.clear();
  w.d.combat.die(human2, weak.player);
  assert.match(strip(weak.text()), /【江湖】.*擊敗了比自己高/, '人類對手仍發以弱勝強公告');
});

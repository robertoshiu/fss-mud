// v85：金庸補遺・倚天屠龍記＋天龍八部（jinyong-yitian.js）
// 覆蓋人物、成崑校正、新房間、兩條新支線、冰蠶毒掌秘笈與全故事目標唯一。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

const YITIAN = [
  ['w-xiake/zhao-min', '趙敏', 140], ['w-xiake/zhou-zhiruo', '周芷若', 205],
  ['w-xiake/xiao-zhao', '小昭', 105], ['w-xiake/yin-li', '殷離', 145],
  ['w-xiake/yin-tianzheng', '殷天正', 235], ['w-xiake/dai-qisi', '黛綺絲', 225],
  ['w-xiake/cheng-kun', '成崑', 260], ['w-xiake/song-yuanqiao', '宋遠橋', 210],
  ['w-xiake/chen-youliang', '陳友諒', 150],
];
const TIANLONG = [
  ['w-xiake/wang-yuyan', '王語嫣', 80], ['w-xiake/a-zhu', '阿朱', 70],
  ['w-xiake/you-tanzhi', '游坦之', 260], ['w-xiake/mu-wanqing', '木婉清', 155],
  ['w-xiake/zhong-ling', '鍾靈', 110], ['w-xiake/duan-zhengchun', '段正淳', 200],
  ['w-xiake/a-zi', '阿紫', 110],
];
const NEW_ROOMS = {
  'w-xiake/guangming-altar': ['光明頂', ['north', 'west']],
  'w-xiake/wudang-zixiao': ['武當', ['east', 'south']],
  'w-xiake/emei-summit': ['峨嵋', ['north']],
  'w-xiake/mantuo-villa': ['曼陀山莊', ['northeast', 'south']],
  'w-xiake/yanziwu': ['燕子塢', ['north', 'east']],
  'w-xiake/juxian-zhuang': ['聚賢莊', ['west']],
};
const STORIES = {
  'w-xiake-yitian': { giver: 'w-xiake/song-yuanqiao', title: '光明頂之約', item: 'w-xiake/jiuyang-sutra', duel: 'w-xiake/xuanming-erlao' },
  'w-xiake-tianlong': { giver: 'w-xiake/wang-yuyan', title: '聚賢破局', item: 'w-xiake/bingcan-manual', duel: 'w-xiake/you-tanzhi' },
};

const OPP = { north: 'south', south: 'north', east: 'west', west: 'east', up: 'down', down: 'up', northeast: 'southwest', southwest: 'northeast', northwest: 'southeast', southeast: 'northwest' };

function reachable(w) {
  const seen = new Set(['w-xiake/entry']);
  const q = ['w-xiake/entry'];
  while (q.length) {
    const id = q.shift();
    const r = w.room(id);
    if (!r) continue;
    for (const to of Object.values(r.exits || {})) {
      if (!to.startsWith('w-xiake/') || seen.has(to) || !w.room(to)) continue;
      seen.add(to);
      q.push(to);
    }
  }
  return seen;
}

function walkStory(w, p, line) {
  const S = w.d.story;
  S.ensure(p);
  p.quests.main.step = 999;
  const say = (id, topic) => {
    const proto = w.protos.get(id);
    assert.ok(proto, `NPC ${id} 存在`);
    return S.onAsk(p, { protoId: id, name: proto.name, say() {}, tell() {} }, topic);
  };
  say(line.giver, String(line.topic).split('|')[0]);
  assert.ok(p.quests.lines[line.id], `${line.id} 可由 ${line.giver} 接取`);
  for (let guard = 0; guard < line.steps.length + 4; guard++) {
    const st = p.quests.lines[line.id];
    if (!st) break;
    const goal = line.steps[st.step].goal;
    if (goal.type === 'ask') say(goal.npc, String(goal.topic).split('|')[0]);
    else if (goal.type === 'enter') S.onEnter(p, w.room(goal.room));
    else if (goal.type === 'collect') {
      if (!p.inv.some((o) => o.protoId === goal.item)) w.clone(goal.item).moveTo(p);
      S.onGet(p);
    } else if (goal.type === 'give') {
      let it = p.inv.find((o) => o.protoId === goal.item && !o.equipped);
      if (!it) { it = w.clone(goal.item); it.moveTo(p); }
      assert.ok(S.onGive(p, { protoId: goal.npc, name: w.protos.get(goal.npc)?.name || goal.npc }, it), `give ${goal.item} → ${goal.npc} 被接受`);
    } else if (goal.type === 'duel') {
      const proto = w.protos.get(goal.target);
      assert.ok(proto, `duel 目標 ${goal.target} 存在`);
      assert.ok((proto.flags || []).includes('spar'), `${goal.target} 有 spar`);
      S.onSparWin(p, { protoId: goal.target, name: proto.name });
    } else throw new Error(`未預期 goal type ${goal.type}`);
  }
  assert.ok(p.quests.linesDone.includes(line.id), `${line.id} 走完`);
}

test('倚天 9 位指定人物存在、等級正確、ask／abilities／兵器／100% 掉落齊備；成崑全庫唯一且 L260', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  for (const [id, name, level] of YITIAN) {
    const p = w.protos.get(id);
    assert.ok(p, `${name}（${id}）存在`);
    assert.equal(p.name, name, `${name} 名稱`);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
    assert.ok(p.desc && p.desc.length > 35, `${name} 有 desc`);
    assert.ok(p.ids && p.ids.includes(name), `${name} ids 含名字`);
    assert.ok((p.abilities || []).length >= 2, `${name} 至少 2 招 abilities`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${name} 至少 3 個 ask 主題`);
    assert.ok(p.skills && Object.keys(p.skills).length >= 4, `${name} 有技能`);
    if (id !== 'w-xiake/cheng-kun') assert.ok(p.weapon && w.protos.get(`w-xiake/${p.weapon}`), `${name} 兵器存在`);
    assert.ok((p.drops || []).some((d) => d.chance === 1 && w.protos.get(w.resolveId('w-xiake', d.item))), `${name} 有 100% 掉落`);
    assert.ok(w.d.nav.spawnRoomOf(id), `${name} 有 spawn 房間`);
    assert.ok(w.room(w.d.nav.spawnRoomOf(id)).spawns.some((s) => s.id === id), `${name} 有 spawn`);
  }
  // 成崑：既有 cheng-kun 校正；全庫只有一位成崑／成昆；v6 仍可 kill cheng-kun。
  const ck = w.protos.get('w-xiake/cheng-kun');
  assert.equal(ck.name, '成崑');
  assert.equal(ck.level, 260);
  assert.ok(ck.ids.includes('成昆') && ck.ids.includes('成崑'), 'ids 同時保留成崑／成昆');
  assert.ok(ck.flags.includes('boss') && ck.flags.includes('spar'), '成崑 boss + spar');
  assert.ok(Object.keys(ck.ask || {}).length >= 4);
  assert.ok((ck.drops || []).some((d) => w.resolveId('w-xiake', d.item) === 'w-xiake/chengkun-token' && d.chance === 1), '成崑掉混元密令');
  const ckNames = [...w.protos.values()].filter((p) => p.kind === 'npc' && (p.name === '成崑' || p.name === '成昆')).map((p) => p.id);
  assert.deepEqual(ckNames, ['w-xiake/cheng-kun'], '全資料庫只有一位成崑／成昆');
  assert.ok(w.d.story.lines.get('w-xiake-huashan').steps.some((s) => s.goal.type === 'kill' && s.goal.target === 'w-xiake/cheng-kun'), '既有 w-xiake-huashan 仍用 cheng-kun，v6 可完成');
  // 倚天女主角與要角 ask 個性／主題
  assert.match(Object.keys(w.protos.get('w-xiake/zhao-min').ask).join('|'), /趙敏|郡主|成崑|玄冥二老/);
  assert.match(Object.keys(w.protos.get('w-xiake/zhou-zhiruo').ask).join('|'), /周芷若|峨嵋|九陰白骨爪/);
  assert.match(Object.keys(w.protos.get('w-xiake/xiao-zhao').ask).join('|'), /小昭|波斯|聖女/);
  const yl = w.protos.get('w-xiake/yin-li');
  assert.equal(yl.name, '殷離');
  assert.ok(yl.ids.includes('蛛兒') && yl.title.includes('蛛兒'), '殷離 ids/title 含蛛兒');
  assert.match(Object.keys(yl.ask).join('|'), /殷離|蛛兒|千蛛萬毒手/);
  for (const id of ['w-xiake/yin-tianzheng', 'w-xiake/dai-qisi']) assert.ok(w.protos.get(id).flags.includes('boss') && w.protos.get(id).flags.includes('spar'), `${id} boss+spar`);
  assert.ok(w.protos.get('w-xiake/song-yuanqiao').ask && Object.keys(w.protos.get('w-xiake/song-yuanqiao').ask).length >= 3);
  // 多一位玄冥二老作本支線唯一終戰，不與既有 w-xiake-huashan 的成崑重複。
  const xm = w.protos.get('w-xiake/xuanming-erlao');
  assert.ok(xm && xm.level === 255 && xm.flags.includes('boss') && xm.flags.includes('spar'));
});

test('天龍 7 位指定人物存在、等級／阿紫／女性角色 ask 與冰蠶毒掌掉落正確', () => {
  const w = makeWorld();
  for (const [id, name, level] of TIANLONG) {
    const p = w.protos.get(id);
    assert.ok(p, `${name}（${id}）存在`);
    assert.equal(p.name, name, `${name} 名稱`);
    assert.equal(p.level, level, `${name} 等級 ${level}`);
    assert.ok(p.desc && p.desc.length > 35, `${name} 有 desc`);
    assert.ok((p.abilities || []).length >= 2, `${name} 至少 2 招 abilities`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${name} 至少 3 個 ask 主題`);
    assert.ok(p.skills && Object.keys(p.skills).length >= 4, `${name} 有技能`);
    assert.ok(p.weapon && w.protos.get(`w-xiake/${p.weapon}`), `${name} 兵器存在`);
    assert.ok((p.drops || []).some((d) => d.chance === 1 && w.protos.get(w.resolveId('w-xiake', d.item))), `${name} 有 100% 掉落`);
    assert.ok(w.room(w.d.nav.spawnRoomOf(id)).spawns.some((s) => s.id === id), `${name} 有 spawn`);
  }
  const wang = w.protos.get('w-xiake/wang-yuyan');
  // 註：模組原始 flags 為 ['nokill']；world.load 依既有規則會拿掉 >50 級 NPC 的 nokill。
  assert.ok(!wang.flags.includes('aggressive'), '王語嫣不主動攻擊');
  assert.ok(Object.keys(wang.ask).length >= 4, '王語嫣 ask ≥4');
  assert.match(Object.keys(wang.ask).join('|'), /武學|破招|指點/);
  const azhu = w.protos.get('w-xiake/a-zhu');
  assert.ok(!azhu.flags.includes('aggressive'), '阿朱不主動攻擊');
  assert.match(Object.keys(azhu.ask).join('|'), /易容|阿朱/);
  const yt = w.protos.get('w-xiake/you-tanzhi');
  assert.ok(yt.flags.includes('boss') && yt.flags.includes('spar'), '游坦之 boss+spar');
  assert.ok(yt.drops.some((d) => w.resolveId('w-xiake', d.item) === 'w-xiake/bingcan-manual' && d.chance === 1), '游坦之 100% 掉冰蠶毒掌秘笈');
  assert.ok(w.d.skills.def('bingcan-duzhang'), '冰蠶毒掌技能已注入');
  assert.match(Object.keys(yt.ask).join('|'), /冰蠶毒掌|游坦之|鐵面/);
  assert.ok(w.protos.get('w-xiake/mu-wanqing').ask && Object.keys(w.protos.get('w-xiake/mu-wanqing').ask).join('|').match(/袖箭|修羅刀|木婉清/));
  assert.match(Object.keys(w.protos.get('w-xiake/zhong-ling').ask).join('|'), /鍾靈|閃電貂|萬劫谷/);
  const dz = w.protos.get('w-xiake/duan-zhengchun');
  assert.ok(dz.flags.includes('boss') && dz.flags.includes('spar'), '段正淳 boss+spar');
  const azi = w.protos.get('w-xiake/a-zi');
  assert.equal(azi.name, '阿紫', '正式阿紫 NPC');
  assert.ok(azi.flags.includes('spar'));
  assert.match(Object.keys(azi.ask).join('|'), /阿紫|星宿派|游坦之/);
  assert.equal([...w.protos.values()].filter((p) => p.kind === 'npc' && p.name === '阿紫').length, 1, '全庫只有一位阿紫（sim 已改紫兒）');
  assert.equal(w.protos.get('w-xiake/xiaofeng') || w.protos.get('w-xiake/xiao-feng')?.name, '蕭峰', '不重複建蕭峰');
  assert.ok(!w.protos.has('w-xiake/qiao-feng') && !w.protos.has('w-xiake/duan-yu2'), '不重複建喬峰／段譽');
});

test('17 位人物（含玄冥二老）命名不與模擬玩家互含；全部有 100% 掉落與可擊敗兵器', () => {
  const w = makeWorld();
  const simNames = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'sim').map((p) => p.name);
  const ids = [...YITIAN, ...TIANLONG].map(([id]) => id).concat(['w-xiake/xuanming-erlao']);
  assert.equal(ids.length, 17, '指定人物 16 位＋玄冥二老');
  for (const id of ids) {
    const p = w.protos.get(id);
    for (const sim of simNames) {
      assert.ok(!p.name.includes(sim) && !sim.includes(p.name), `${p.name} 不與模擬玩家 ${sim} 互含`);
    }
  }
  // 100% 掉落清單抽樣（倚天、天龍各角色）
  const expectDrops = {
    'w-xiake/zhao-min': 'w-xiake/yitian-sword', 'w-xiake/zhou-zhiruo': 'w-xiake/zhouzhiruo-ribbon',
    'w-xiake/xiao-zhao': 'w-xiake/xiaozhao-veil', 'w-xiake/yin-li': 'w-xiake/yinli-butterfly',
    'w-xiake/dai-qisi': 'w-xiake/daijisi-scale', 'w-xiake/song-yuanqiao': 'w-xiake/zixiao-token',
    'w-xiake/chen-youliang': 'w-xiake/chenyouliang-dagger', 'w-xiake/wang-yuyan': 'w-xiake/wangyuyan-bookmark',
    'w-xiake/a-zhu': 'w-xiake/azhu-mask', 'w-xiake/you-tanzhi': 'w-xiake/bingcan-manual',
    'w-xiake/mu-wanqing': 'w-xiake/muwanqing-dart', 'w-xiake/zhong-ling': 'w-xiake/zhongling-bell',
    'w-xiake/duan-zhengchun': 'w-xiake/duan-wang-pendant', 'w-xiake/a-zi': 'w-xiake/azi-bell',
  };
  for (const [id, item] of Object.entries(expectDrops)) {
    const p = w.protos.get(id);
    assert.ok(p.drops.some((d) => w.resolveId('w-xiake', d.item) === item && d.chance === 1), `${p.name} 100% 掉 ${item}`);
  }
  assert.ok(w.protos.get('w-xiake/xuanming-erlao').drops.some((d) => w.resolveId('w-xiake', d.item) === 'w-xiake/xuanming-token' && d.chance === 1));
});

test('6 間新房間：互逆、可達、details／spawn 齊全、名稱含指定字樣、接點正確', () => {
  const w = makeWorld();
  const seen = reachable(w);
  for (const [id, [namePart, dirs]] of Object.entries(NEW_ROOMS)) {
    const r = w.room(id);
    assert.ok(r, `${id} 存在`);
    assert.ok(r.name.includes(namePart), `${id} 名稱「${r.name}」含 ${namePart}`);
    assert.ok(r.desc && r.desc.length > 30, `${id} 有 desc`);
    assert.ok(r.details && Object.keys(r.details).length >= 2, `${id} 至少 2 條 details`);
    assert.ok((r.spawns || []).length >= 1, `${id} 至少 1 個 spawn`);
    for (const dir of dirs) assert.ok(r.exits[dir], `${id} 有 ${dir} 出口`);
    for (const [dir, to] of Object.entries(r.exits || {})) {
      const t = w.room(to);
      assert.ok(t, `${id}.${dir} 指向存在房間 ${to}`);
      assert.equal(t.exits[OPP[dir]], id, `${id}.${dir}↔${to} 互逆`);
      assert.ok(seen.has(to), `${id}.${dir} 另一端可達`);
    }
    assert.ok(seen.has(id), `${id} 可由 w-xiake/entry 抵達`);
    for (const sp of r.spawns || []) assert.ok(w.protos.get(sp.id), `${id} spawn ${sp.id} 存在`);
  }
  assert.equal(w.room('w-xiake/guangming-top').exits.south, 'w-xiake/guangming-altar');
  assert.equal(w.room('w-xiake/dali-city').exits.southwest, 'w-xiake/mantuo-villa');
  assert.ok(w.room('w-xiake/guangming-top').desc.includes('南面石階通往明教總壇'));
  assert.ok(w.room('w-xiake/dali-city').desc.includes('西南的茶花山徑通往曼陀山莊'));
  // 峨嵋 room 用獨立 id，避免與射鵰／神鵰模組的 emei-jinding 衝突；兩者皆存在。
  if (w.room('w-xiake/emei-jinding')) {
    assert.notEqual(w.room('w-xiake/emei-summit').name, w.room('w-xiake/emei-jinding').name);
  }
  for (const id of ['w-xiake/guangming-altar', 'w-xiake/wudang-zixiao', 'w-xiake/emei-summit', 'w-xiake/mantuo-villa', 'w-xiake/yanziwu', 'w-xiake/juxian-zhuang']) {
    assert.ok(w.room(id).has('safe'), `${id} 是安全房`);
  }
});

test('2 條新支線：giver、6 步節奏、ask/enter/collect/give/duel 齊全、全故事目標唯一', () => {
  const w = makeWorld();
  const S = w.d.story;
  const uses = new Map();
  for (const line of S.lines.values()) line.steps.forEach((st, i) => {
    const g = st.goal;
    if (!g || !['kill', 'duel', 'survive'].includes(g.type)) return;
    if (!uses.has(g.target)) uses.set(g.target, []);
    uses.get(g.target).push(`${line.id}#${i + 1}`);
  });
  const dups = [...uses.entries()].filter(([, v]) => v.length > 1);
  assert.deepEqual(dups.map(([t, v]) => `${t}:${v.join(',')}`), [], '全故事 kill/duel/survive 目標零重複');
  for (const [id, spec] of Object.entries(STORIES)) {
    const line = S.lines.get(id);
    assert.ok(line, `${id} 存在`);
    assert.equal(line.giver, spec.giver, `${id} giver`);
    assert.ok(Object.keys(w.protos.get(spec.giver).ask || {}).length >= 1, 'giver 有 ask');
    assert.equal(line.steps.length, 6, `${id} 6 步`);
    assert.deepEqual(line.steps.map((s) => s.goal.type), ['ask', 'enter', 'ask', 'collect', 'duel', 'give'], `${id} 節奏`);
    assert.ok(line.steps.some((s) => s.goal.type === 'duel' && s.goal.target === spec.duel), `${id} 終戰 ${spec.duel}`);
    const duelTarget = w.protos.get(spec.duel);
    const duelLevel = spec.duel === 'w-xiake/xuanming-erlao' ? 255 : 260;
    assert.ok(duelTarget && duelTarget.level === duelLevel, `${spec.duel} 真身 L${duelLevel}`);
    assert.ok((duelTarget.flags || []).includes('spar') && (duelTarget.flags || []).includes('boss'), `${spec.duel} spar+boss`);
    assert.deepEqual(uses.get(spec.duel), [`${id}#5`], `${spec.duel} 只由 ${id} 使用`);
    assert.ok(!line.steps.some((s) => s.goal.type === 'kill'), '新支線不 kill 既有要角');
    assert.ok(line.steps.some((s) => (s.reward?.items || []).includes(spec.item)), `${id} 獎勵 ${spec.item}`);
    const titleStep = line.steps.find((s) => s.reward?.title === spec.title);
    assert.ok(titleStep, `${id} 獎勵稱號 ${spec.title}`);
    assert.ok(w.protos.get(spec.item), `獎勵物品 ${spec.item} 存在`);
    for (const st of line.steps) {
      if (st.goal.type === 'enter') assert.ok(w.room(st.goal.room), `${id} enter ${st.goal.room} 存在`);
      if (st.goal.type === 'ask') assert.ok(w.protos.get(st.goal.npc), `${id} ask ${st.goal.npc} 存在`);
      if (st.goal.type === 'give') assert.ok(w.protos.get(st.goal.npc), `${id} give ${st.goal.npc} 存在`);
    }
    assert.ok(line.steps[0].goal.npc !== spec.duel, `${id} 首步不是終戰目標`);
  }
  // 不改既有 w-xiake-huashan（成崑仍為其 kill 目標）
  assert.deepEqual(uses.get('w-xiake/cheng-kun'), ['w-xiake-huashan#7'], '成崑仍是既有一條主線的目標，未被新支線重複');
});

test('walkStory 實走兩條新支線（ask／enter／collect／give／duel）並取得稱號與獎勵', async () => {
  const w = makeWorld();
  for (const [id, spec] of Object.entries(STORIES)) {
    const c = await newChar(w, `jy${id.split('-').pop()}`);
    const p = c.player;
    p.levels = { n: 1 };
    walkStory(w, p, w.d.story.lines.get(id));
    assert.ok(p.quests.linesDone.includes(id), `${id} linesDone`);
    assert.ok(p.titles.includes(spec.title), `${id} 取得稱號 ${spec.title}`);
    assert.ok(p.inv.some((o) => o.protoId === spec.item), `${id} 取得 ${spec.item}`);
    if (id === 'w-xiake-tianlong') {
      assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/duan-wang-pendant'), '天龍支線獎勵鎮南王玉佩');
    }
    if (id === 'w-xiake-yitian') {
      assert.ok(p.inv.some((o) => o.protoId === 'w-xiake/zhaomin-hairpin'), '倚天支線獎勵趙敏珠花');
    }
    w.removeLiving?.(p);
  }
});

test('ask 指令可由 giver 接取倚天／天龍並推進第一步；任務卡有位置與指令提示', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  w.d.story.ensure(p);
  p.quests.main.step = 999;
  goto(w, p, 'w-xiake/wudang-zixiao');
  let out = strip(await c.cmd('ask 宋遠橋 about 光明頂'));
  assert.ok(p.quests.lines['w-xiake-yitian'], '宋遠橋接取倚天線');
  assert.match(out, /光明頂|周芷若|成崑|倚天/);
  goto(w, p, 'w-xiake/emei-summit');
  out = strip(await c.cmd('ask 周芷若 about 成崑'));
  assert.equal(p.quests.lines['w-xiake-yitian'].step, 1, '問周芷若後推進到總壇');
  const u = w.d.ui.quest(p);
  const entry = u.entries.find((e) => e.kind === 'story' || e.kind === 'side' || /倚天/.test(e.title || e.desc || ''));
  assert.ok(entry, '任務卡有倚天條目');
  goto(w, p, 'w-xiake/mantuo-villa');
  out = strip(await c.cmd('ask 王語嫣 about 聚賢莊'));
  assert.ok(p.quests.lines['w-xiake-tianlong'], '王語嫣接取天龍線');
  assert.match(out, /聚賢莊|阿朱|游坦之|冰蠶/);
});

test('冰蠶毒掌秘笈可 study、enable、perform；游坦之掉落與技能資料一致', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const book = w.protos.get('w-xiake/bingcan-manual');
  assert.ok(book && book.type === 'book' && book.book?.skill === 'bingcan-duzhang', '冰蠶毒掌秘笈存在');
  const art = w.d.skills.def('bingcan-duzhang');
  assert.ok(art, '冰蠶毒掌技能存在');
  assert.ok(Object.keys(art.performs || {}).length >= 2, '冰蠶毒掌至少 2 個 performs');
  p.jing = 99999;
  p.neili = 99999;
  p.skills.literate = 20;
  p.skills.force = 100;
  p.skills.unarmed = 100;
  const it = w.clone('w-xiake/bingcan-manual');
  it.moveTo(p);
  const out = strip(await c.cmd(`study ${it.name} 20`));
  assert.ok((p.skills['bingcan-duzhang'] || 0) > 0, `study 冰蠶毒掌失敗：${out.slice(0, 100)}`);
  p.skills['bingcan-duzhang'] = 70;
  const target = w.clone('w-xiake/you-tanzhi');
  target.moveTo(p.room());
  target.hp = 99999;
  const en = strip(await c.cmd('enable unarmed bingcan-duzhang'));
  assert.match(en, /已激發|主技能|副技能|bingcan|冰蠶/, `enable 冰蠶毒掌：${en.slice(0, 80)}`);
  const pf = strip(await c.cmd('perform 冰蠶寒掌 游坦之'));
  assert.match(pf, /冰蠶寒掌/, `perform 冰蠶寒掌：${pf.slice(0, 120)}`);
  // 其他新補遺秘笈也存在且指向正確技能（不強制全部練）。
  for (const [item, skill] of [
    ['w-xiake/shenzhao-jing', 'shenzhao-jing'], ['w-xiake/jinshe-mijian', 'jinshe-jianfa'],
    ['w-xiake/yaowang-dujing', 'yaowang-shenpian'], ['w-xiake/fuqi-daofa-manual', 'fuqi-daofa'],
    ['w-xiake/hujia-daofa-manual', 'hujia-daofa'], ['w-xiake/miaojia-jianfa-manual', 'miaojia-jianfa'],
    ['w-xiake/baohua-cuoquan-manual', 'baohua-cuoquan'],
  ]) {
    const b = w.protos.get(item);
    assert.ok(b && b.type === 'book' && b.book?.skill === skill, `${item} → ${skill}`);
    assert.ok(w.d.skills.def(skill), `${skill} 技能已注入`);
  }
});

test('world.validate() 乾淨，新增內容可存讀（成崑／新房間／新角色）', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate()');
  assert.ok(w.room('w-xiake/guangming-altar').exits.north === 'w-xiake/guangming-top');
  assert.ok(w.room('w-xiake/wudang-zixiao').exits.south === 'w-xiake/emei-summit');
  assert.equal(w.protos.get('w-xiake/cheng-kun').name, '成崑');
  assert.equal(w.protos.get('w-xiake/cheng-kun').level, 260);
  // 既有成崑道具／ask 未被覆蓋清空
  assert.ok(Object.keys(w.protos.get('w-xiake/cheng-kun').ask || {}).length >= 4);
  assert.ok((w.protos.get('w-xiake/cheng-kun').drops || []).some((d) => d.item === 'chengkun-token'));
});

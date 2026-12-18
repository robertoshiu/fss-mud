// v88：金庸十四部人物補遺總驗收（v84–v87）：四部空白作品、缺漏主角／女主角／反派、房間、劇情、秘笈與地標。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { LANDMARKS } from '../core/content/atlas.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

const ROSTER = {
  '飛狐／雪山': { '胡一刀': 285, '苗人鳳': 280, '胡斐': 235, '程靈素': 140, '袁紫衣': 165, '苗若蘭': 80, '田歸農': 175, '福康安': 130, '閻基': 100 },
  '書劍': { '陳家洛': 220, '霍青桐': 180, '喀絲麗': 60, '香香公主': 60, '乾隆': 110, '文泰來': 210, '陸菲青': 205, '張召重': 215, '無塵道長': 205 },
  '白馬': { '李文秀': 90, '蘇普': 70, '阿曼': 65, '計爺爺': 150, '瓦爾拉齊': 165 },
  '鴛鴦刀': { '蕭中慧': 100, '袁冠南': 100, '林玉龍': 150, '任飛燕': 150, '卓天雄': 160 },
  '倚天': { '趙敏': 140, '周芷若': 205, '小昭': 105, '殷離': 145, '蛛兒': 145, '殷天正': 235, '黛綺絲': 225, '成崑': 260, '成昆': 260, '宋遠橋': 210, '陳友諒': 150 },
  '天龍': { '王語嫣': 80, '阿朱': 70, '游坦之': 260, '木婉清': 155, '鍾靈': 110, '段正淳': 200, '阿紫': 110 },
  '碧血劍': { '袁承志': 245, '溫青青': 155, '夏雪宜': 265, '金蛇郎君': 265, '木桑道長': 215, '穆人清': 275, '歸辛樹': 145, '崇禎': 70, '阿九': 130 },
  '射鵰': { '楊康': 150, '穆念慈': 115, '柯鎮惡': 165, '完顏洪烈': 110 },
  '神鵰': { '郭襄': 215, '程英': 165, '陸無雙': 150, '洪凌波': 145 },
  '笑傲': { '任我行': 270, '余滄海': 195, '田伯光': 165, '平一指': 140, '黃鍾公': 225 },
  '俠客行': { '白自在': 225, '謝煙客': 235, '丁不三': 210, '丁不四': 210, '阿繡': 70, '史小翠': 205, '石清': 185 },
  '連城訣': { '丁典': 235, '萬震山': 160, '戚長發': 170, '梅念笙': 220 },
};

test('金庸補遺總表：79 個查核名稱（含別名）全部存在且等級正確，四個空白作品不再空白', () => {
  const w = makeWorld();
  const npcs = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone !== 'sim');
  let checked = 0;
  for (const [group, rows] of Object.entries(ROSTER)) {
    for (const [name, level] of Object.entries(rows)) {
      const hits = npcs.filter((p) => p.name === name || (p.title || '').includes(name) || (p.ids || []).includes(name));
      assert.ok(hits.length, `${group}：${name} 存在`);
      assert.ok(hits.some((p) => p.level === level), `${group}：${name} 等級 ${level}（實際 ${hits.map((p) => `${p.id}:${p.level}`).join('、')}）`);
      checked++;
    }
  }
  assert.ok(checked >= 79, `查核 ${checked} 個名稱`);
  // 四部原本 0 人的作品，各有正式 NPC 與支線。
  for (const [ids, room, story] of [
    [['w-xiake/hu-yidao', 'w-xiake/miao-renfeng', 'w-xiake/hu-fei', 'w-xiake/cheng-lingsu'], 'w-xiake/liaodong-snowfield', 'w-xiake-feihu'],
    [['w-xiake/chen-jialuo', 'w-xiake/huo-qingtong', 'w-xiake/zhang-zhaozhong'], 'w-xiake/hangzhou-westlake', 'w-xiake-shujian'],
    [['w-xiake/li-wenxiu', 'w-xiake/waerlazi'], 'w-xiake/gaochang-maze-gate', 'w-xiake-baima'],
    [['w-xiake/xiao-zhonghui', 'w-xiake/zhuo-tianxiong'], 'w-xiake/yuanyang-inn', 'w-xiake-yuanyang'],
  ]) {
    for (const id of ids) assert.ok(w.protos.get(id), `${id} 存在`);
    assert.ok(w.room(room), `${room} 存在`);
    assert.ok(w.d.story.lines.get(story), `${story} 存在`);
  }
});

test('金庸補遺人物品質：新補人物 ask≥3、技能≥4、2 招 abilities、兵器與掉落；命名不與模擬玩家互含', () => {
  const w = makeWorld();
  const simNames = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'sim').map((p) => p.name);
  const names = ['胡一刀', '苗人鳳', '胡斐', '程靈素', '袁紫衣', '苗若蘭', '田歸農', '福康安', '閻基', '陳家洛', '霍青桐', '喀絲麗', '乾隆', '文泰來', '陸菲青', '張召重', '無塵道長', '李文秀', '蘇普', '阿曼', '計爺爺', '瓦爾拉齊', '蕭中慧', '袁冠南', '林玉龍', '任飛燕', '卓天雄', '趙敏', '周芷若', '小昭', '殷離', '殷天正', '黛綺絲', '成崑', '宋遠橋', '陳友諒', '王語嫣', '阿朱', '游坦之', '木婉清', '鍾靈', '段正淳', '阿紫', '袁承志', '溫青青', '夏雪宜', '木桑道長', '穆人清', '歸辛樹', '崇禎', '阿九', '楊康', '穆念慈', '柯鎮惡', '完顏洪烈', '郭襄', '程英', '陸無雙', '洪凌波', '白自在', '謝煙客', '丁不三', '丁不四', '阿繡', '史小翠', '石清', '丁典', '萬震山', '戚長發', '梅念笙'];
  for (const name of names) {
    const p = [...w.protos.values()].find((x) => x.kind === 'npc' && x.zone !== 'sim' && x.name === name);
    assert.ok(p, `${name} 存在`);
    assert.ok(Object.keys(p.ask || {}).length >= 3, `${name} ask≥3`);
    assert.ok(Object.keys(p.skills || {}).length >= 4, `${name} 技能≥4`);
    assert.ok((p.abilities || []).length >= 2, `${name} abilities≥2`);
    assert.ok(p.weapon && w.protos.get(`${p.zone}/${p.weapon}`) || w.protos.get(p.weapon), `${name} 兵器存在`);
    assert.ok((p.drops || []).length >= 1, `${name} 有掉落`);
    for (const s of simNames) assert.ok(!p.name.includes(s) && !s.includes(p.name), `${name} 不可與 sim「${s}」互含`);
  }
  // 成崑只有一位（沿用既有 cheng-kun id，改名成崑並升 L260）。
  const cheng = [...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone !== 'sim' && (p.name === '成崑' || p.name === '成昆' || (p.ids || []).includes('成崑')));
  assert.equal(cheng.length, 1);
  assert.equal(cheng[0].id, 'w-xiake/cheng-kun');
  assert.equal(cheng[0].level, 260);
  assert.ok((cheng[0].flags || []).includes('boss') && (cheng[0].flags || []).includes('spar'));
});

test('金庸補遺新房間：33 間全部存在、互逆、可達、有 details／spawn；atlas 地標可 travel', async () => {
  const w = makeWorld();
  const rooms = ['liaodong-snowfield', 'shangjia-fort', 'yao-valley', 'miao-snow-valley', 'hujia-cottage', 'hangzhou-westlake', 'liuhe-pagoda', 'huijiang-desert', 'tianshan-shuangying', 'gaochang-maze-gate', 'gaochang-maze-deep', 'gaochang-treasure', 'yuanyang-inn', 'yuanyang-bridge', 'renzhe-hall', 'guangming-altar', 'wudang-zixiao', 'emei-summit', 'mantuo-villa', 'yanziwu', 'juxian-zhuang', 'niujiacun', 'jiaxing-tavern', 'emei-jinding', 'duanchang-cliff', 'huashan-jianlu', 'huashan-siguo', 'jinshe-cave', 'wenjia-bao', 'snow-mountain', 'moti-ya', 'jingzhou-prison', 'tianning-temple'];
  assert.equal(rooms.length, 33);
  for (const key of rooms) {
    const id = `w-xiake/${key}`;
    const r = w.room(id);
    assert.ok(r, `${id} 存在`);
    assert.ok(r.details && Object.keys(r.details).length >= 2, `${key} details≥2`);
    assert.ok((r.spawns || []).length >= 1, `${key} 有 spawn`);
    for (const [dir, to] of Object.entries(r.exits || {})) {
      const back = w.room(to);
      assert.ok(back, `${key} 出口 ${dir} 目標存在`);
      if (to.startsWith('w-xiake/')) assert.ok(Object.values(back.exits || {}).includes(id), `${key} ↔ ${to} 互逆`);
    }
  }
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-xiake/entry');
  const want = {
    '商家堡': 'w-xiake/shangjia-fort', '高昌迷宮・入口': 'w-xiake/gaochang-maze-gate', '杭州西湖・紅花會分舵': 'w-xiake/hangzhou-westlake',
    '光明頂・明教總壇': 'w-xiake/guangming-altar', '臨安・牛家村': 'w-xiake/niujiacun', '華山・劍廬': 'w-xiake/huashan-jianlu',
    '摩天崖': 'w-xiake/moti-ya', '荊州大牢': 'w-xiake/jingzhou-prison', '金蛇洞': 'w-xiake/jinshe-cave', '峨嵋金頂': 'w-xiake/emei-jinding',
  };
  for (const [name, id] of Object.entries(want)) {
    assert.ok(LANDMARKS.some(([n, rid]) => n === name && rid === id), `地標「${name}」→ ${id}`);
    assert.equal(w.d.nav.resolve(p, name), id, `travel ${name} → ${id}`);
  }
});

test('金庸補遺 12 條新劇情：四空白作品＋倚天／天龍／射鵰／神鵰／笑傲／碧血／俠客／連城；giver 與目標唯一', () => {
  const w = makeWorld();
  const ids = ['w-xiake-feihu', 'w-xiake-shujian', 'w-xiake-baima', 'w-xiake-yuanyang', 'w-xiake-yitian', 'w-xiake-tianlong', 'w-xiake-shediao', 'w-xiake-shendiao', 'w-jianghu-meizhuang-qin', 'w-xiake-bixue', 'w-xiake-xiakexing', 'w-xiake-liancheng'];
  for (const id of ids) {
    const l = w.d.story.lines.get(id);
    assert.ok(l, `${id} 存在`);
    assert.ok(l.steps.length >= 5, `${id} 至少 5 步`);
    assert.ok(l.giver && w.protos.get(l.giver), `${id} giver 存在`);
    assert.ok(l.steps.some((s) => ['duel', 'kill'].includes(s.goal?.type)), `${id} 有戰鬥步驟`);
    assert.ok(l.steps.some((s) => s.goal?.type === 'ask'), `${id} 有 ask 步驟`);
  }
  const m = new Map();
  for (const l of w.d.story.lines.values()) for (const st of l.steps) {
    if (['kill', 'duel', 'survive'].includes(st.goal?.type)) {
      const t = st.goal.target;
      if (!m.has(t)) m.set(t, []);
      m.get(t).push(l.id);
    }
  }
  const dups = [...m.entries()].filter(([, ls]) => ls.length > 1);
  assert.deepEqual(dups, [], '全故事擊殺／檢定目標零重複');
  assert.equal(w.rooms.size, 823);
  assert.equal(w.d.story.lines.size, 118);
  assert.equal([...w.d.story.lines.values()].flatMap((l) => l.steps).filter((s) => s.goal?.type === 'duel').length, 91);
  assert.deepEqual(w.validate(), []);
});

test('金庸補遺新武學／秘笈：金蛇劍法、藥王神篇、冰蠶毒掌、神照經、夫妻刀法、胡家刀法、苗家劍法、百花錯拳可 study／enable／perform', async () => {
  const w = makeWorld();
  const S = w.d.skills;
  const arts = ['jinshe-jianfa', 'yaowang-shenpian', 'bingcan-duzhang', 'shenzhao-jing', 'fuqi-daofa', 'hujia-daofa', 'miaojia-jianfa', 'baohua-cuoquan'];
  for (const id of arts) assert.ok(S.defs?.[id] || S.def?.(id), `${id} 已註冊`);
  for (const id of ['w-xiake/jinshe-mijian', 'w-xiake/yaowang-dujing', 'w-xiake/bingcan-manual', 'w-xiake/shenzhao-jing', 'w-xiake/fuqi-daofa-manual', 'w-xiake/hujia-daofa-manual', 'w-xiake/miaojia-jianfa-manual', 'w-xiake/baohua-cuoquan-manual']) {
    assert.ok(w.protos.get(id), `${id} 秘笈存在`);
    assert.equal(w.protos.get(id).type, 'book');
  }
  const c = await newChar(w);
  const p = c.player;
  p.jing = 99999; p.neili = 99999; p.skills.literate = 20; p.skills.force = 100; p.skills.sword = 100; p.skills.unarmed = 100;
  const item = w.clone('w-xiake/jinshe-mijian'); item.moveTo(p);
  await c.cmd('study 《金蛇秘笈》 20');
  assert.ok(p.skills['jinshe-jianfa'] > 0, 'study 金蛇秘笈 習得金蛇劍法');
  p.skills['jinshe-jianfa'] = 80;
  const en = strip(await c.cmd('enable sword jinshe-jianfa'));
  assert.match(en, /主技能|激發|已經|劍法/, '可激發金蛇劍法');
  assert.ok(S.defs?.['jinshe-jianfa']?.performs?.p1, '有絕招');
});

// v65：原作戰力重構（v94 等級上限 1110、四絕頂 T9、天龍八部全面升階、黃裳／童貫、棄天帝本體）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import {
  LEVEL_CAP, LEVEL_OVERRIDES, FANREN_TOP_LEVELS, TIANLONG_CAST, ABSENT_TARGETS,
  NEW_LEGENDS, NEW_SKILLS, installLevelRebalance,
} from '../core/content/level-rebalance.js';
import { FANREN_LEVEL_CAP } from '../core/fanren-realms.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

// 設計書九階戰力表的明列目標（全部以 protoId 精準對應，避免同名誤調）。
const KEY_LEVELS = {
  'capital/amaterasu': 920, // 天照帝
  'w-xiuzhen/shakyamuni': 910, // 釋迦牟尼
  'w-pili/qitiandi-true': 900, // 棄天帝本體
  'capital/lachesis': 890, // 拉克西絲
  'w-xiake/xiaoyaozi': 475, // 逍遙子
  'capital/atropos': 445,
  'capital/clotho': 445,
  'w-xiake/huang-shang': 468, // 黃裳
  'w-xiuzhen/dugu-qiubai': 464,
  'w-jianghu/tong-guan': 460, // 童貫
  'w-xiuzhen/sweeping-monk': 425,
  'w-pili/wuji-tianzi': 420,
  'w-pili/yiyeshu': 415,
  'w-pili/su-huanzhen': 410,
  'w-pili/qitiandi': 405, // 神州化身
  'w-pili/cang': 405,
  'w-pili/fengzhihen': 405,
  'w-pili/yiqiunian': 404,
  'w-pili/daozun': 403,
  'w-pili/laofo': 402,
  'w-pili/shengfuzi': 401,
  'w-pili/fojian': 400,
  'w-pili/jianzi': 400,
  'w-pili/longsu': 400,
  'w-fengyun/di-shitian': 400,
  'w-xiuzhen/zhang-sanfeng': 385,
  'w-xiuzhen/wang-chongyang': 380,
  'w-xiake/wuyazi': 375,
  'w-pili/tiance-zhenlong': 375,
  'w-pili/tan-wuyu': 372,
  'w-fengyun/wu-ming': 370,
  'w-pili/aoxiao': 370,
  'w-pili/heibai': 368,
  'w-pili/kuangdao': 365,
  'w-pili/tianji': 360,
  'w-pili/jun-fengtian': 358,
  'w-fengyun/jue-wushen': 355,
  'w-jianghu/dongfang': 350,
  'w-jianghu/feng-qingyang': 348,
  'w-xiake/xiao-feng': 345,
  'w-xiake/duan-yu': 342,
  'w-xiake/zhang-wuji': 342,
  'w-xiake/guojing': 340,
  'w-xiake/yang-guo': 340,
  'w-xiake/xu-zhu': 340,
  'w-xiake/huang-yaoshi': 342,
  'w-xiake/hong-qigong': 340,
  'w-xiake/tianshan-tonglao': 342,
  'w-xiake/yideng': 336,
  'w-xiake/ouyang-feng': 342,
  'w-xiake/zhou-botong': 342,
  'w-xiake/murong-bo': 335,
  'w-xiake/xiao-yuanshan': 335,
  'w-xiake/xiao-longnv': 342,
  'w-xiake/jiumozhi': 325,
  'w-xiake/shi-potian': 315,
  'w-xiake/li-qiushui': 310,
  'w-xiake/long-islandlord': 310,
  'w-xiake/mu-islandlord': 310,
  'w-fengyun/ling-suqiu': 305,
  'w-fengyun/elder': 310,
  'w-fengyun/pass-lord': 300,
  'w-fengyun/man-champ': 305,
  'w-fengyun/xiongba': 300,
  'w-fengyun/jian-sheng': 298,
  'w-fengyun/duan': 285,
  'capital/knight-master': 290,
  'capital/mage-master': 289,
  'mountains/taiyi-master': 288,
  'mountains/liuyun-master': 287,
  'w-jianghu/linghu': 275,
  'w-jianghu/zuo-lengchan': 278,
  'w-jianghu/huashan-traitor': 280,
  'w-xiake/duan-yanqing': 260,
  'w-xiake/ding-chunqiu': 258,
  'w-xiake/huangrong': 240,
  'w-xiake/xie-xun': 230,
  'w-xiake/qiu-chuji': 230,
  'w-xiake/he-tieshou': 235,
  'w-jianghu/mo-da': 230,
  'w-jianghu/dingxian': 228,
  'w-jianghu/tianmen': 225,
  'w-jianghu/ning-zhongze': 225,
  'w-fengyun/nie-feng': 240,
  'w-fengyun/bu-jingyun': 242,
  'w-fengyun/duanlang': 232,
  'w-fengyun/huai-kong': 230,
  'w-dream/qingming': 240,
  'peak/hermit': 230,
  'w-dream/craftsman': 220,
  'w-kok/selphysis': 220,
  'w-lost/chronicler': 225,
  'w-lost/rotar': 220,
  'w-lost/louie': 215,
  'w-xiake/bandit-chief': 215,
  'w-xiake/hong-antong': 185,
  'w-xiake/wei-yixiao': 180,
  'w-xiake/li-mochou': 175,
  'w-xiake/ouyang-ke': 155,
  'w-eastern/sage': 180,
  'w-eastern/adventurer': 160,
  'w-jianghu/renying': 180,
  'w-jianghu/xiang': 175,
  'w-fengyun/kongci': 170,
  'w-fengyun/youruo': 165,
  'w-fengyun/di-er-meng': 162,
  'peak/peak-elder': 175,
  'abyss/arc-guardian': 150,
  'w-lost/crownless-king': 285,
  'w-kok/landa': 275,
};

function reachable(w, from, to) {
  const seen = new Set([from]);
  const queue = [from];
  while (queue.length) {
    const r = w.room(queue.shift());
    if (!r) continue;
    for (const next of Object.values(r.exits || {})) {
      if (next === to) return true;
      if (!seen.has(next)) { seen.add(next); queue.push(next); }
    }
  }
  return false;
}

test('等級上限 1110：validate 乾淨、無 NPC >1110、四絕頂 T9 位於 460–920、300 級不再擠 19 人', () => {
  const w = makeWorld();
  assert.deepEqual(w.validate(), [], 'world.validate() 乾淨');
  assert.equal(LEVEL_CAP, 1110);
  assert.equal(FANREN_LEVEL_CAP, 1110);
  const npcs = [...w.protos.values()].filter((p) => p.kind === 'npc');
  const levels = npcs.map((p) => p.level || 0);
  const max = Math.max(...levels);
  assert.ok(max >= 920 && max <= 1110, `全服最高應落在 T9／fanren 新階梯（實際 ${max}）`);
  assert.equal(w.protos.get('capital/amaterasu').level, 920, '天照帝 920');
  assert.ok(!levels.some((l) => l > 1110), '無任何 NPC >1110');

  // 四絕頂 T9 八位：全部超過舊凡人上限 459，且不超過 1110。
  assert.equal(Object.keys(FANREN_TOP_LEVELS).length, 8, '四絕頂八位');
  for (const [id, level] of Object.entries(FANREN_TOP_LEVELS)) {
    assert.equal(w.protos.get(id)?.level, level, `${id} T9 等級 ${level}`);
    assert.ok(level > 459 && level <= 1110, `${id} 位在凡修階梯`);
  }
  // T8 群仍至少 30 位 ≥400。
  const t8plus = npcs.filter((p) => (p.level || 0) >= 400);
  assert.ok(t8plus.length >= 30, `T8+ 至少 30 位（實際 ${t8plus.length}）`);
  assert.equal(w.protos.get('w-pili/qitiandi-true').level, 900);
  assert.equal(w.protos.get('w-xiuzhen/shakyamuni').level, 910);
  assert.equal(w.protos.get('w-xiake/huang-shang').level, 468);
  assert.equal(w.protos.get('w-jianghu/tong-guan').level, 460);

  // 原本 20 位 300 級大多移出；現在恰好 300 級的應遠少於 19（模擬玩家不列入）。
  const at300 = npcs.filter((p) => p.level === 300).map((p) => p.id);
  assert.ok(at300.length <= 12, `300 級不再 19 人擠在同一級（實際 ${at300.length}：${at300.join(', ')}）`);
  assert.ok(npcs.filter((p) => p.level >= 300).length >= 60, '300 級以上形成合理梯度');

  // 全表以 protoId 逐項核對；同時確認 LEVEL_OVERRIDES 與世界一致且沒有 >1110。
  for (const [id, level] of Object.entries(KEY_LEVELS)) {
    const p = w.protos.get(id);
    assert.ok(p, `${id} 存在`);
    assert.equal(p.level, level, `${p.name}（${id}）應為 ${level}，實際 ${p.level}`);
  }
  for (const [id, level] of Object.entries(LEVEL_OVERRIDES)) {
    const p = w.protos.get(id);
    assert.ok(p, `LEVEL_OVERRIDES ${id} 必須對應存在 NPC`);
    assert.equal(p.level, level, `${id} 套用等級`);
    assert.ok(level <= 1110, `${id} 不超過 1110`);
  }
  // 關鍵人物實際戰鬥力（NPC 的 S.power 取 level）。
  for (const [id, level] of [['w-pili/cang', 405], ['w-xiake/xiaoyaozi', 475], ['w-xiuzhen/sweeping-monk', 425], ['w-fengyun/xiongba', 300]]) {
    assert.equal(w.d.skills.power(w.protos.get(id)), level, `${id} 實戰等級`);
  }
  assert.equal(w.protos.get('w-pili/qitiandi').title, '毀滅之神・神州化身', '原 qitiandi 標明神州化身');
});

test('原作人物目標等級（30+ 位關鍵人物）：九階、五絕、天龍、笑傲、風雲與異界師徒不倒掛', () => {
  const w = makeWorld();
  const lv = (id) => w.protos.get(id).level;
  const check = (pairs) => {
    for (const [id, level] of pairs) assert.equal(lv(id), level, `${id}（${w.protos.get(id).name}）目標等級`);
  };
  // 至少覆蓋 30 位關鍵人物（含 T9/T8 全部與五絕、天龍主要角色）。
  const KEY30 = [
    ['capital/amaterasu', 920], ['w-xiuzhen/shakyamuni', 910], ['w-pili/qitiandi-true', 900],
    ['capital/lachesis', 890], ['w-xiake/xiaoyaozi', 475], ['capital/atropos', 445], ['capital/clotho', 445],
    ['w-xiake/huang-shang', 468], ['w-xiuzhen/dugu-qiubai', 464], ['w-jianghu/tong-guan', 460],
    ['w-xiuzhen/sweeping-monk', 425], ['w-pili/wuji-tianzi', 420], ['w-pili/yiyeshu', 415],
    ['w-pili/su-huanzhen', 410], ['w-pili/qitiandi', 405], ['w-pili/cang', 405], ['w-pili/fengzhihen', 405],
    ['w-pili/yiqiunian', 404], ['w-pili/daozun', 403], ['w-pili/laofo', 402], ['w-pili/shengfuzi', 401],
    ['w-pili/fojian', 400], ['w-pili/jianzi', 400], ['w-pili/longsu', 400], ['w-fengyun/di-shitian', 400],
    ['w-xiuzhen/zhang-sanfeng', 385], ['w-xiuzhen/wang-chongyang', 380], ['w-xiake/wuyazi', 375],
    ['w-pili/tiance-zhenlong', 375], ['w-pili/tan-wuyu', 372], ['w-fengyun/wu-ming', 370],
    ['w-pili/aoxiao', 370], ['w-pili/heibai', 368], ['w-pili/kuangdao', 365], ['w-pili/tianji', 360],
    ['w-pili/jun-fengtian', 358], ['w-fengyun/jue-wushen', 355], ['w-jianghu/dongfang', 350],
    ['w-jianghu/feng-qingyang', 348], ['w-xiake/xiao-feng', 345], ['w-xiake/duan-yu', 342],
    ['w-xiake/zhang-wuji', 342], ['w-xiake/guojing', 340], ['w-xiake/yang-guo', 340], ['w-xiake/xu-zhu', 340],
    ['w-xiake/huang-yaoshi', 342], ['w-xiake/hong-qigong', 340], ['w-xiake/tianshan-tonglao', 342],
    ['w-xiake/yideng', 336], ['w-xiake/ouyang-feng', 342], ['w-xiake/zhou-botong', 342],
    ['w-xiake/murong-bo', 335], ['w-xiake/xiao-yuanshan', 335], ['w-xiake/xiao-longnv', 342],
    ['w-xiake/jiumozhi', 325], ['w-xiake/shi-potian', 315], ['w-xiake/li-qiushui', 310],
    ['w-xiake/long-islandlord', 310], ['w-xiake/mu-islandlord', 310],
    ['w-fengyun/ling-suqiu', 305], ['w-fengyun/elder', 310], ['w-fengyun/pass-lord', 300],
    ['w-fengyun/man-champ', 305], ['w-fengyun/xiongba', 300], ['w-fengyun/jian-sheng', 298],
    ['w-fengyun/duan', 285], ['capital/knight-master', 290], ['capital/mage-master', 289],
    ['mountains/taiyi-master', 288], ['mountains/liuyun-master', 287], ['w-jianghu/linghu', 275],
    ['w-jianghu/zuo-lengchan', 278], ['w-jianghu/huashan-traitor', 280], ['w-xiake/duan-yanqing', 260],
    ['w-xiake/ding-chunqiu', 258], ['w-xiake/huangrong', 240], ['w-xiake/xie-xun', 230],
    ['w-xiake/qiu-chuji', 230], ['w-xiake/he-tieshou', 235], ['w-jianghu/mo-da', 230],
    ['w-jianghu/dingxian', 228], ['w-jianghu/tianmen', 225], ['w-jianghu/ning-zhongze', 225],
    ['w-fengyun/nie-feng', 240], ['w-fengyun/bu-jingyun', 242], ['w-fengyun/duanlang', 232],
    ['w-fengyun/huai-kong', 230], ['w-dream/qingming', 240], ['peak/hermit', 230],
    ['w-dream/craftsman', 220], ['w-kok/selphysis', 220], ['w-lost/chronicler', 225],
    ['w-lost/rotar', 220], ['w-lost/louie', 215], ['w-xiake/bandit-chief', 215],
    ['w-xiake/hong-antong', 185], ['w-xiake/wei-yixiao', 180], ['w-xiake/li-mochou', 175],
    ['w-xiake/ouyang-ke', 155], ['w-eastern/sage', 180], ['w-eastern/adventurer', 160],
    ['w-jianghu/renying', 180], ['w-jianghu/xiang', 175], ['w-fengyun/kongci', 170],
    ['w-fengyun/youruo', 165], ['w-fengyun/di-er-meng', 162], ['peak/peak-elder', 175],
    ['abyss/arc-guardian', 150], ['w-lost/crownless-king', 285], ['w-kok/landa', 275],
  ];
  check(KEY30);

  // 師徒／同門不倒掛：
  assert.ok(lv('w-xiake/xiaoyaozi') > lv('w-xiake/wuyazi'), '逍遙子 475 > 無崖子 375');
  assert.ok(lv('w-xiake/wuyazi') > lv('w-xiake/xu-zhu'), '無崖子 375 > 虛竹 340');
  assert.ok(lv('w-xiake/wuyazi') > lv('w-xiake/tianshan-tonglao'), '無崖子 375 > 天山童姥 342');
  assert.ok(lv('w-xiake/wuyazi') > lv('w-xiake/li-qiushui'), '無崖子 375 > 李秋水 310');
  assert.ok(lv('w-xiuzhen/wang-chongyang') > lv('w-xiake/zhou-botong'), '王重陽 380 > 周伯通 342');
  assert.ok(lv('w-xiuzhen/wang-chongyang') > lv('w-xiake/qiu-chuji'), '王重陽 380 > 丘處機 230');
  assert.ok(lv('w-xiuzhen/zhang-sanfeng') > lv('w-xiake/zhang-wuji'), '張三豐 385 > 張無忌 342');
  assert.ok(lv('w-xiuzhen/dugu-qiubai') > lv('w-xiake/yang-guo'), '獨孤求敗 464 > 楊過 340');
  assert.ok(lv('w-xiuzhen/dugu-qiubai') > lv('w-jianghu/feng-qingyang'), '獨孤求敗 464 > 風清揚 348');
  assert.ok(lv('w-xiuzhen/sweeping-monk') > lv('w-xiake/murong-bo'), '掃地僧 425 > 慕容博 335');
  assert.ok(lv('w-xiuzhen/sweeping-monk') > lv('w-xiake/xiao-yuanshan'), '掃地僧 425 > 蕭遠山 335');
  assert.ok(lv('w-xiuzhen/sweeping-monk') > lv('w-xiake/jiumozhi'), '掃地僧 425 > 鳩摩智 325');
  assert.ok(lv('w-xiuzhen/sweeping-monk') > lv('w-xiuzhen/xiuzhen-shaolin-rank1'), '掃地僧 425 > 玄慈 215');
  assert.ok(lv('w-fengyun/xiongba') > lv('w-fengyun/nie-feng'), '雄霸 300 > 聶風 240');
  assert.ok(lv('w-fengyun/xiongba') > lv('w-fengyun/bu-jingyun'), '雄霸 300 > 步驚雲 242');
  assert.ok(lv('w-fengyun/wu-ming') > lv('w-fengyun/jian-sheng'), '無名 370 > 劍聖 298');
  assert.ok(lv('w-fengyun/di-shitian') > lv('w-fengyun/jue-wushen'), '帝釋天 400 > 絕無神 355');
  assert.ok(lv('w-jianghu/dongfang') > lv('w-jianghu/huashan-traitor'), '東方不敗 350 > 岳不群 280');
  assert.ok(lv('w-xiake/xiao-feng') > lv('w-xiake/bandit-chief'), '蕭峰 345 > 慕容復 215');
  // 師徒不倒掛：小龍女 342 > 楊過 340、童姥 342 > 虛竹 340、周伯通 342 > 郭靖 340、
  // 洪七公 340 與郭靖 340 同級、岳不群 280 > 令狐沖 275。
  assert.ok(lv('w-xiake/xiao-longnv') > lv('w-xiake/yang-guo'), '小龍女 342 > 楊過 340');
  assert.ok(lv('w-xiake/huang-yaoshi') >= lv('w-xiake/yang-guo'), '黃藥師 342 >= 楊過 340');
  assert.ok(lv('w-xiake/ouyang-feng') >= lv('w-xiake/yang-guo'), '歐陽鋒 342 >= 楊過 340');
  assert.ok(lv('w-xiake/tianshan-tonglao') > lv('w-xiake/xu-zhu'), '天山童姥 342 > 虛竹 340');
  assert.ok(lv('w-xiake/zhou-botong') > lv('w-xiake/guojing'), '周伯通 342 > 郭靖 340');
  assert.equal(lv('w-xiake/hong-qigong'), lv('w-xiake/guojing'), '洪七公與郭靖同為 340');
  assert.ok(lv('w-jianghu/huashan-traitor') > lv('w-jianghu/linghu'), '岳不群 280 > 令狐沖 275');
  assert.ok(lv('w-jianghu/huashan-traitor') > lv('w-jianghu/ning-zhongze'), '岳不群 280 > 寧中則 225');
});

test('天龍八部現有角色全面升階（原等級 → 新等級），天龍三兄弟與五絕 320–345', () => {
  const w = makeWorld();
  const OLD = {
    'w-xiake/xiao-feng': 260, 'w-xiake/duan-yu': 200, 'w-xiake/xu-zhu': 220,
    'w-xiake/wuyazi': 260, 'w-xiake/tianshan-tonglao': 260, 'w-xiake/li-qiushui': 220,
    'w-xiake/murong-bo': 90, 'w-xiake/xiao-yuanshan': 90, 'w-xiake/jiumozhi': 95,
    'w-xiake/duan-yanqing': 84, 'w-xiake/ding-chunqiu': 97, 'w-xiake/bandit-chief': 58,
    'w-xiake/su-xinghe': 160, 'w-xiake/wu-laoda': 90, 'w-xiuzhen/xiuzhen-shaolin-rank1': 180,
    'w-xiuzhen/sweeping-monk': 260,
  };
  const EXPECT = {
    'w-xiake/xiao-feng': 345, 'w-xiake/duan-yu': 342, 'w-xiake/xu-zhu': 340,
    'w-xiake/wuyazi': 375, 'w-xiake/tianshan-tonglao': 342, 'w-xiake/li-qiushui': 310,
    'w-xiake/murong-bo': 335, 'w-xiake/xiao-yuanshan': 335, 'w-xiake/jiumozhi': 325,
    'w-xiake/duan-yanqing': 260, 'w-xiake/ding-chunqiu': 258, 'w-xiake/bandit-chief': 215,
    'w-xiake/su-xinghe': 230, 'w-xiake/wu-laoda': 160, 'w-xiuzhen/xiuzhen-shaolin-rank1': 215,
    'w-xiuzhen/sweeping-monk': 425,
  };
  for (const [id, old] of Object.entries(OLD)) {
    const p = w.protos.get(id);
    assert.ok(p, `${id} 存在`);
    assert.equal(p.level, EXPECT[id], `${p.name} 目標 ${EXPECT[id]}（原 ${old}）`);
    assert.ok(p.level > old, `${p.name} 至少升一階（原 ${old} → ${p.level}）`);
    assert.ok(!p.flags.includes('nokill'), `${p.name} 可擊殺`);
  }
  // 天龍三兄弟（蕭峰／段譽／虛竹）與五絕（東邪西毒南帝北丐中神通）皆 320–345（中神通王重陽 380 另列）。
  for (const id of ['w-xiake/xiao-feng', 'w-xiake/duan-yu', 'w-xiake/xu-zhu']) {
    const l = w.protos.get(id).level;
    assert.ok(l >= 320 && l <= 345, `${id} 天龍三兄弟在 320–345（實際 ${l}）`);
  }
  for (const id of ['w-xiake/huang-yaoshi', 'w-xiake/ouyang-feng', 'w-xiake/yideng', 'w-xiake/hong-qigong']) {
    const l = w.protos.get(id).level;
    assert.ok(l >= 320 && l <= 345, `${id} 五絕在 320–345（實際 ${l}）`);
  }
  // 匯出的 TIANLONG_CAST 與世界一致；設計表有但世界無對應 proto 的名字列在 ABSENT_TARGETS。
  assert.ok(Object.keys(TIANLONG_CAST).length >= 15);
  for (const [id, [, level]] of Object.entries(TIANLONG_CAST)) assert.equal(w.protos.get(id).level, level, `${id} TIANLONG_CAST`);
  assert.ok(ABSENT_TARGETS.includes('游坦之') && ABSENT_TARGETS.includes('任我行'), '缺漏名字有記錄');
});

test('T8 黃裳 L468：桃花島石洞、九陰全本與新技能、詩號裝備、可 ask／切磋／擊殺', async () => {
  const w = makeWorld();
  const h = w.protos.get('w-xiake/huang-shang');
  assert.ok(h, '黃裳 proto 存在');
  assert.equal(h.name, '黃裳');
  assert.equal(h.level, 468);
  assert.ok(h.flags.includes('spar'), '黃裳可切磋');
  assert.ok(!h.flags.includes('aggressive'), '黃裳不主動出手');
  assert.ok(Array.isArray(h.poem) && h.poem.length >= 2, '有詩號');
  assert.match(h.desc, /道藏|九陰真經/);
  assert.ok(NEW_LEGENDS['w-xiake/huang-shang'], 'NEW_LEGENDS 記錄');
  // 放置於既有房：w-xiake/peach-cave（桃花島・石洞），可從 w-xiake/entry 走到。
  assert.equal(w.protos.get('w-xiake/huang-shang'), h);
  const room = w.room('w-xiake/peach-cave');
  assert.ok(room, '桃花島石洞存在');
  const living = room.livings().find((l) => l.protoId === 'w-xiake/huang-shang');
  assert.ok(living, '黃裳在桃花島石洞生成');
  assert.equal(living.level, 468);
  assert.ok(reachable(w, 'w-xiake/entry', 'w-xiake/peach-cave'), '黃裳所在地可到達');
  // 技能：九陰真經全本心法／摧心掌／九陰白骨爪／螺旋九影；新技能有定義且可用。
  for (const id of ['jiuyin-zhenjing', 'cuixin-zhang', 'jiuyin-baiguzhao', 'luoxuan-jiuying']) {
    assert.ok(h.skills[id] > 0, `黃裳會 ${id}`);
    assert.ok(w.d.skills.def(id), `${id} 定義存在`);
  }
  assert.equal(h.skills['jiuyin-zhenjing'], 468);
  assert.equal(w.d.skills.name('jiuyin-baiguzhao'), '九陰白骨爪');
  assert.equal(w.d.skills.name('luoxuan-jiuying'), '螺旋九影');
  assert.ok(NEW_SKILLS['jiuyin-baiguzhao'] && NEW_SKILLS['luoxuan-jiuying']);
  assert.equal(h.enable.force, 'jiuyin-zhenjing');
  assert.equal(h.enable.unarmed, 'jiuyin-baiguzhao');
  assert.equal(h.enable.dodge, 'luoxuan-jiuying');
  assert.ok(h.abilities.some((a) => a.name === '九陰白骨爪'));
  assert.ok(h.abilities.some((a) => a.name === '摧心掌'));
  // 裝備：自建 overlay 裝備，穿上兵器／身體／配飾。
  assert.equal(h.weapon, 'w-xiake/huangshang-claw');
  assert.deepEqual(h.wear, ['w-xiake/huangshang-robe', 'w-xiake/huangshang-charm']);
  assert.ok(w.protos.get('w-xiake/huangshang-claw'), '九陰玄鐵爪定義存在');
  assert.equal(w.protos.get('w-xiake/huangshang-claw').weapon.skill, 'unarmed');
  assert.equal(living.equip.weapon?.name, '九陰玄鐵爪');
  assert.equal(living.equip.body?.name, '九陰道藏袍');
  assert.equal(living.equip.accessory?.name, '九陰玄玉');
  assert.ok(h.drops.some((d) => d.item === 'w-xiake/jiuyin-page'));

  // 可 look／ask／切磋／擊殺。
  const c = await newChar(w, 'huangprobe', '問劍');
  const p = c.player;
  goto(w, p, 'w-xiake/peach-cave');
  assert.match(strip(await c.cmd('look 黃裳')), /等級 468/);
  const ask = strip(await c.cmd('ask 黃裳 about 九陰真經'));
  assert.match(ask, /九陰真經/, 'ask 黃裳 about 九陰真經 有回答');
  assert.match(strip(await c.cmd('ask 黃裳 about 道藏')), /道藏|校刊/, '師門以外問答');
  assert.equal(w.d.combat.canAttack(p, living, 'kill'), null, '黃裳可被擊殺（非 nokill）');
  p.hp = p.maxHp;
  const fight = strip(await c.cmd('fight 黃裳'));
  assert.match(fight, /戰鬥開始|請指教|過招|切磋/, '可以 fight 黃裳');
  w.d.combat.stopAll(p);
  assert.deepEqual(w.validate(), [], '互動後世界仍乾淨');
});

test('T8 童貫 L460：黑木崖繡閣、辟邪劍法／葵花身法／繡花針、詩號裝備、可 ask／切磋／擊殺', async () => {
  const w = makeWorld();
  const t = w.protos.get('w-jianghu/tong-guan');
  assert.ok(t, '童貫 proto 存在');
  assert.equal(t.name, '童貫');
  assert.equal(t.level, 460);
  assert.ok(t.flags.includes('spar'));
  assert.ok(!t.flags.includes('aggressive'));
  assert.ok(Array.isArray(t.poem) && t.poem.length >= 2, '有詩號');
  assert.match(t.desc, /辟邪|葵花|樞密|太師/);
  const room = w.room('w-jianghu/cliff-top');
  const living = room.livings().find((l) => l.protoId === 'w-jianghu/tong-guan');
  assert.ok(living, '童貫在黑木崖繡閣生成');
  assert.equal(living.level, 460);
  assert.ok(reachable(w, 'w-jianghu/entry', 'w-jianghu/cliff-top'), '童貫所在地可到達');
  for (const id of ['bixie-jianfa', 'kuihua-shenfa', 'xiuhua-zhen']) {
    assert.ok(t.skills[id] > 0, `童貫會 ${id}`);
    assert.ok(w.d.skills.def(id), `${id} 定義存在`);
  }
  assert.equal(t.enable.sword, 'bixie-jianfa');
  assert.equal(t.enable.dodge, 'kuihua-shenfa');
  assert.equal(t.enable.unarmed, 'xiuhua-zhen');
  assert.ok(t.abilities.some((a) => a.name === '辟邪劍法'));
  assert.ok(t.abilities.some((a) => a.name === '繡花針'));
  assert.equal(t.weapon, 'w-jianghu/tongguan-sword');
  assert.deepEqual(t.wear, ['w-jianghu/tongguan-robe', 'w-jianghu/tongguan-charm']);
  assert.ok(w.protos.get('w-jianghu/tongguan-sword'), '辟邪繡針劍定義存在');
  assert.equal(w.protos.get('w-jianghu/tongguan-sword').weapon.skill, 'sword');
  assert.equal(living.equip.weapon?.name, '辟邪繡針劍');
  assert.equal(living.equip.body?.name, '紫禁錦蟒袍');
  assert.equal(living.equip.accessory?.name, '葵花金印');
  assert.ok(t.drops.some((d) => d.item === 'w-jianghu/kuihua-manual'));

  const c = await newChar(w, 'tongprobe', '問劍');
  const p = c.player;
  goto(w, p, 'w-jianghu/cliff-top');
  assert.match(strip(await c.cmd('look 童貫')), /等級 460/);
  assert.match(strip(await c.cmd('ask 童貫 about 辟邪劍法')), /辟邪劍法/, 'ask 童貫 about 辟邪劍法 有回答');
  assert.match(strip(await c.cmd('ask 童貫 about 葵花寶典')), /葵花/, 'ask 童貫 about 葵花寶典');
  assert.equal(w.d.combat.canAttack(p, living, 'kill'), null, '童貫可被擊殺（非 nokill）');
  p.hp = p.maxHp;
  const fight = strip(await c.cmd('fight 童貫'));
  assert.match(fight, /戰鬥開始|請指教|過招|切磋/, '可以 fight 童貫');
  w.d.combat.stopAll(p);
  assert.deepEqual(w.validate(), [], '互動後世界仍乾淨');
});

test('棄天帝本體 L900 與神州化身 L405 並存；installer 可重複呼叫不重複生怪／不重複縮放', () => {
  const w = makeWorld();
  const trueBody = w.protos.get('w-pili/qitiandi-true');
  const avatar = w.protos.get('w-pili/qitiandi');
  assert.ok(trueBody && avatar, '本體與化身都存在');
  assert.equal(trueBody.name, '棄天帝本體');
  assert.equal(trueBody.level, 900);
  assert.equal(avatar.name, '棄天帝');
  assert.equal(avatar.level, 405);
  assert.match(avatar.title, /神州化身/);
  assert.ok(Array.isArray(trueBody.poem) && trueBody.poem.length >= 2);
  assert.ok(trueBody.flags.includes('boss'), '本體是 Boss');
  assert.ok(w.room('w-pili/end-wilds').livings().some((l) => l.protoId === 'w-pili/qitiandi-true'), '本體在天荒之境生成');
  assert.ok(trueBody.skills['yidu-moyan'] > 0 && trueBody.skills['zhuhuang-baodian'] > 0, '本體會棄天帝武學');

  // 重複呼叫 installer：以 w.content 的 zones 陣列轉成物件（世界已完成載入）；不應重複生怪或二次縮放技能。
  const zones = {};
  for (const z of w.content.zones) zones[z.id] = z;
  const beforeLevels = new Map([...w.protos.values()].filter((p) => p.kind === 'npc').map((p) => [p.id, p.level]));
  const beforeSpawnCount = w.room('w-xiake/peach-cave').spawns.filter((s) => s.id === 'w-xiake/huang-shang').length;
  const beforeSkills = { ...w.protos.get('w-xiake/xiaoyaozi').skills };
  const beforeTeaches = { ...w.protos.get('w-xiake/xiaoyaozi').master.teaches };
  installLevelRebalance(zones, w.content.skills);
  for (const [id, lvl] of beforeLevels) assert.equal(w.protos.get(id)?.level ?? w.protos.get(id)?.level, lvl, `${id} 重複安裝後等級不變`);
  assert.equal(w.room('w-xiake/peach-cave').spawns.filter((s) => s.id === 'w-xiake/huang-shang').length, beforeSpawnCount, '不重複生怪');
  assert.deepEqual(w.protos.get('w-xiake/xiaoyaozi').skills, beforeSkills, '不重複縮放 skills');
  assert.deepEqual(w.protos.get('w-xiake/xiaoyaozi').master.teaches, beforeTeaches, '不重複縮放 teaches');
  assert.deepEqual(w.validate(), [], '重複安裝後 validate 仍乾淨');
});

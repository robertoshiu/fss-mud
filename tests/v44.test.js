import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { RELATED_ARTS, NPC_ARTS } from '../core/content/related-arts.js';
import { MASTER_ARTS } from '../core/content/sect-arts.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

const EXPECT = {
  'w-xiake/huangrong': ['dagou-bang', 'luoying-zhang', 'tanzhi-shentong', 'yuxiao-jianfa', 'gaibang-force'],
  'w-xiake/guojing': ['xianglong-zhang', 'jiuyin-zhenjing', 'quanzhen-jianfa'],
  'w-xiake/yang-guo': ['yunv-suxin-jian', 'yunv-xinjing', 'quanzhen-jianfa', 'anran-xiaohun-zhang'],
  'w-xiake/li-mochou': ['yunv-xinjing', 'yunv-suxin-jian', 'wudu-shenzhang', 'bingpo-yinzhen'],
  'w-xiake/mei-chaofeng': ['jiuyin-zhenjing', 'luoying-zhang', 'tanzhi-shentong', 'yuxiao-jianfa'],
  'w-xiake/zhou-botong': ['quanzhen-jianfa', 'tiangang-beidou', 'kongming-quan'],
  'w-xiake/yideng': ['yiyang-zhi'],
  'w-xiake/duan-yu': ['beiming-shengong', 'lingbo-weibu', 'liumai-shenjian'],
  'w-xiake/xu-zhu': ['beiming-shengong', 'tianshan-zhemei', 'tianshan-liuyang', 'shengsi-fu'],
  'w-xiake/xiao-feng': ['xianglong-zhang', 'dagou-bang'],
  'w-xiake/ouyang-feng': ['nilian-jiuyin', 'hamagong'],
  'w-xiake/xie-xun': ['shenghuo-ling', 'qishang-quan'],
  'w-xiake/yang-xiao': ['shenghuo-ling', 'qiankun-danuoyi'],
  'w-xiake/lu-youjiao': ['dagou-bang'],
  'w-xiake/miejue': ['emei-jianfa', 'jinding-mianzhang'],
  'w-xiake/bandit-chief': ['douzhuan-xingyi'],
  'w-xiake/ding-chunqiu': ['huagong-dafa'],
  'w-xiake/jinlun': ['longxiang-gong'],
  'w-jianghu/linghu': ['dugu-jiujian', 'huashan-jianfa'],
  'w-jianghu/feng-qingyang': ['dugu-jiujian', 'huashan-jianfa'],
  'w-jianghu/huashan-traitor': ['huashan-jianfa', 'zixia-shengong', 'bixie-jianfa'],
  'w-jianghu/zuo-lengchan': ['hanbing-zhenqi', 'dayinyang-shou', 'songshan-jianfa'],
  'w-jianghu/dongfang': ['kuihua-shenfa', 'xiuhua-zhen'],
  'w-jianghu/fangzheng': ['yijin-jing', 'yizhi-chan', 'banruo-zhang'],
  'w-xiuzhen/dugu-qiubai': ['dugu-jiujian'],
  'w-fengyun/pass-lord': ['tianwai-feixian'],
  'w-fengyun/ling-suqiu': ['xiaoli-feidao'],
  'w-fengyun/duan': ['lingxi-yizhi'],
  'w-dream/qingming': ['yufa-force', 'yufa-talisman', 'yufa-jianfa'],
  'w-dream/book-demon': ['huangji-force', 'huangji-fist', 'huangji-daofa'],
  'w-eastern/knight': ['knight-force', 'starlight-sword', 'knight-lance', 'knight-step'],
  'w-pili/su-xuyuan': ['nazhen-shenjue', 'zihua-jianfa', 'longqi-jian'],
  'w-pili/yiyeshu': ['fomen-force', 'fodu-tianzhi', 'banruo-chan'],
  'w-pili/longsu': ['haotian-shengong', 'rujian', 'tianyi-wufeng'],
  'w-pili/zhuwu': ['zhuhuang-baodian', 'zhuhuang-daofa', 'yidu-moyan'],
  'w-pili/tianmo': ['tianmo-xinfa', 'tianmo-qin', 'baiwugou-zhang'],
  'w-pili/jun-fengtian': ['shenyu-jianfa', 'jingtian-zhang'],
};

test('NPC_ARTS 相關人士（部分已任 rank1／rank2 掌門）都補上本派／家傳特殊功夫，且在 skills 與 enable 中', () => {
  const w = makeWorld();
  const S = w.d.skills;
  assert.ok(Object.keys(NPC_ARTS).length >= 70, `NPC_ARTS ${Object.keys(NPC_ARTS).length} 位`);
  const taught = new Set(Object.values(MASTER_ARTS).flat());
  for (const [id, arts] of Object.entries(NPC_ARTS)) {
    const p = w.protos.get(id);
    assert.ok(p && p.kind === 'npc', `${id} 存在`);
    // rank2 擴充後部分相關人士（岳不群、東方不敗、楊逍、黃蓉、虛竹等）已成為掌門；
    // 他們的招牌功夫仍要真的會，而且已納入 MASTER_ARTS 讓弟子可學。
    if (p.master) assert.ok(arts.every((a) => taught.has(a)), `${id} 成為師父後招牌功夫仍在 MASTER_ARTS`);
    for (const a of arts) {
      assert.ok(S.def(a), `${id} 的 ${a} 存在`);
      assert.ok((p.skills?.[a] || 0) > 0, `${id} 的 skills 有 ${S.name(a)}`);
    }
    assert.ok(Object.values(p.enable || {}).some((a) => arts.includes(a)), `${id} 有激發其中一門`);
    for (const a of arts) {
      if (a in RELATED_ARTS) assert.ok(RELATED_ARTS[a], `${a} 在 RELATED_ARTS`);
    }
  }
  for (const a of Object.keys(RELATED_ARTS)) {
    const used = taught.has(a) || Object.values(NPC_ARTS).some((arts) => arts.includes(a));
    assert.ok(used, `RELATED_ARTS 的 ${a} 有師父或相關人士會`);
  }
  for (const [id, arts] of Object.entries(EXPECT)) {
    for (const a of arts) {
      assert.ok(NPC_ARTS[id]?.includes(a), `${id} 應會 ${S.name(a)}`);
      assert.ok(w.protos.get(id).skills[a] > 0, `${id} 的 ${S.name(a)} 已在 skills`);
    }
  }
});

test('師父本人也真的會用本派特殊功夫（不只教）：洪七公降龍／打狗、黃藥師、小龍女', () => {
  const w = makeWorld();
  const S = w.d.skills;
  const hq = w.protos.get('w-xiake/hong-qigong');
  assert.ok(hq.skills['xianglong-zhang'] > 0 && hq.skills['dagou-bang'] > 0);
  assert.equal(hq.enable.unarmed, 'xianglong-zhang');
  assert.equal(hq.enable.staff, 'dagou-bang');
  const hy = w.protos.get('w-xiake/huang-yaoshi');
  assert.ok(hy.skills['luoying-zhang'] > 0 && hy.skills['tanzhi-shentong'] > 0 && hy.skills['yuxiao-jianfa'] > 0);
  const xln = w.protos.get('w-xiake/xiao-longnv');
  assert.ok(xln.skills['yunv-suxin-jian'] > 0 && xln.skills['yufeng-zhen'] > 0);
  // 跨派共用功夫也在師父自己身上
  const zsf = w.protos.get('w-xiuzhen/zhang-sanfeng');
  assert.ok(zsf.skills['taiji-quan'] > 0 && zsf.skills['taiji-jian'] > 0);
  const hqNpc = w.clone('w-xiake/hong-qigong');
  assert.equal(S.pick(hqNpc, 'staff'), 'dagou-bang');
  assert.equal(S.pick(hqNpc, 'unarmed'), 'xianglong-zhang');
});

test('黃蓉會打狗棒法與黃藥師武功，實戰真的使出；郭靖降龍、洪七公打狗', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  const C = w.d.combat;
  const huang = w.protos.get('w-xiake/huangrong');
  assert.equal(huang.skills['dagou-bang'] > 0, true);
  assert.equal(huang.skills['luoying-zhang'] > 0, true);
  assert.equal(huang.skills['tanzhi-shentong'] > 0, true);
  assert.equal(huang.skills['yuxiao-jianfa'] > 0, true);
  assert.equal(huang.enable.staff, 'dagou-bang');
  assert.equal(huang.enable.unarmed, 'luoying-zhang');
  goto(w, p, 'w-xiake/tavern');
  const skOut = strip(await c.cmd('skills 黃蓉'));
  for (const art of ['打狗棒法', '落英神劍掌', '彈指神通', '玉簫劍法']) assert.ok(skOut.includes(art), `skills 黃蓉 看得到 ${art}`);
  await c.cmd('fight 黃蓉');
  p.hp = 99999;
  c.clear();
  for (let i = 0; i < 6; i++) C.attack(p.room().livings().find((l) => l.name === '黃蓉'), p, { noDefense: true });
  assert.match(strip(c.text()), /打狗棒法/);
  C.stopAll(p);

  // 郭靖：降龍十八掌
  goto(w, p, 'w-xiake/ferry');
  await c.cmd('fight 郭靖');
  p.hp = 99999;
  c.clear();
  const guo = p.room().livings().find((l) => l.name === '郭靖');
  for (let i = 0; i < 6; i++) C.attack(guo, p, { noDefense: true });
  assert.match(strip(c.text()), /降龍十八掌/);
  C.stopAll(p);

  // 洪七公本人（師父）：打狗棒法
  goto(w, p, 'w-xiake/teahouse');
  await c.cmd('fight 洪七公');
  p.hp = 99999;
  c.clear();
  const hong = p.room().livings().find((l) => l.name === '洪七公');
  for (let i = 0; i < 6; i++) C.attack(hong, p, { noDefense: true });
  assert.match(strip(c.text()), /打狗棒法/);
  C.stopAll(p);
});

test('華山劍法／七傷拳由寧中則／張無忌教，相關人士（令狐沖、岳不群、謝遜）也會', () => {
  const w = makeWorld();
  const S = w.d.skills;
  assert.ok(MASTER_ARTS['w-jianghu/ning-zhongze'].includes('huashan-jianfa'));
  assert.ok(MASTER_ARTS['w-xiake/zhang-wuji'].includes('qishang-quan'));
  for (const [id, art] of [
    ['w-jianghu/linghu', 'dugu-jiujian'], ['w-jianghu/linghu', 'huashan-jianfa'],
    ['w-jianghu/huashan-traitor', 'bixie-jianfa'], ['w-xiake/chief', 'bixie-jianfa'],
    ['w-xiake/xie-xun', 'qishang-quan'], ['w-xiake/duan-yu', 'liumai-shenjian'],
    ['w-xiake/yideng', 'yiyang-zhi'], ['w-jianghu/dongfang', 'kuihua-shenfa'],
  ]) {
    assert.ok(w.protos.get(id).skills[art] > 0, `${id} 會 ${S.name(art)}`);
  }
});

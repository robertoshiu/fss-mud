import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { MASTER_ARTS, SECT_ARTS } from '../core/content/sect-arts.js';
import skills from '../core/content/skills.js';
import { FAMILIES } from '../core/realms.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const ATTACK = ['sword', 'blade', 'whip', 'staff', 'unarmed', 'spells'];

test('156 位師父（78 位入門＋78 位二階掌門）都教至少 2 門非心法特殊功夫，且有可主動出招的絕招', () => {
  const w = makeWorld();
  const S = w.d.skills;
  const masters = [...w.protos.values()].filter((p) => p.master && !p.master.public && FAMILIES[p.master.family]?.world !== '凡人修仙・人界篇');
  assert.equal(masters.length, 156);
  const legacyArtKeys = Object.keys(MASTER_ARTS).filter((id) => !id.startsWith('w-fanren-human/'));
  assert.equal(legacyArtKeys.length, 156, 'MASTER_ARTS 要涵蓋全部 156 位舊師父（含二階掌門）');
  assert.deepEqual(masters.map((m) => m.id).sort(), legacyArtKeys.sort(), '每位師父都有特殊功夫 mapping');
  for (const m of masters) {
    const arts = MASTER_ARTS[m.id];
    const nonForce = arts.filter((id) => !(S.def(id)?.cats || []).includes('force'));
    assert.ok(nonForce.length >= 2, `${m.id} ${m.name} 至少 2 門非 force 特殊功夫（目前 ${nonForce.join(', ')}）`);
    let offensive = 0;
    for (const id of arts) {
      const d = S.def(id);
      assert.ok(d, `${m.id} 教的 ${id} 存在於 skills`);
      assert.ok(m.master.teaches[id] > 0, `${m.id} 的 master.teaches 有 ${id}`);
      assert.ok((m.skills?.[id] || 0) > 0, `${m.id} 自己也學會 ${d.name}（skills）`);
      for (const c of d.cats || []) {
        if (['sword', 'blade', 'whip', 'staff', 'unarmed', 'dodge', 'parry', 'spells'].includes(c)) {
          assert.ok(m.master.teaches[c] > 0, `${m.id} 教 ${d.name} 時也教基本功 ${c}`);
        }
      }
      if (!d.cats?.includes('force') && d.cats?.some((c) => ATTACK.includes(c))) {
        assert.ok(Object.keys(d.performs || {}).length > 0, `${m.id} 的 ${d.name} 有絕招可施展`);
        offensive++;
      }
    }
    assert.ok(offensive >= 1, `${m.id} ${m.name} 至少 1 門可主動出招的特殊功夫`);
    assert.ok(Object.values(m.enable || {}).some((id) => nonForce.includes(id)), `${m.id} 至少激發一門特殊功夫`);
    // 基本內功仍在（舊 13 派的既有上限依原設定，不一定等於師父 level）
    assert.ok(m.master.teaches.force > 0, `${m.id} 有基本內功`);
  }
});

test('特殊功夫命名不重複、不覆蓋既有功夫；跨派功夫用 school 讓兩派都能學', () => {
  const w = makeWorld();
  const S = w.d.skills;
  for (const [id, def] of Object.entries(SECT_ARTS)) {
    assert.equal(S.def(id), def, `新功夫 ${id}`);
  }
  const ids = Object.keys(S.defs);
  assert.equal(new Set(ids).size, ids.length, 'skill id 不重複');
  const names = ids.map((id) => S.name(id));
  assert.equal(new Set(names).size, names.length, 'skill 名稱不重複');
  const taught = new Set(Object.values(MASTER_ARTS).flat());
  for (const id of Object.keys(SECT_ARTS)) assert.ok(taught.has(id), `新功夫 ${id} 至少有一位師父教`);
  for (const [id, owner] of [
    ['quanzhen-jianfa', 'quanzhen'], ['tiangang-beidou', 'quanzhen'],
    ['taiji-quan', 'wudang'], ['taiji-jian', 'wudang'],
    ['tianshan-zhemei', 'xiaoyao'], ['tianshan-liuyang', 'xiaoyao'],
    ['yizhi-chan', 'shaolin'], ['banruo-zhang', 'shaolin'], ['wuxing-qiqiang', 'shaolin'],
  ]) {
    assert.equal(S.def(id).school, owner, `${id} 用 school ${owner}`);
    assert.equal(S.def(id).family, undefined, `${id} 不設 family，兩派弟子都能學`);
  }
  // 全真、太極、逍遙、少林兩派都有師父教
  const teachers = (id) => Object.entries(MASTER_ARTS).filter(([, arts]) => arts.includes(id)).map(([npc]) => npc);
  assert.deepEqual(teachers('quanzhen-jianfa').sort(), ['w-xiake/qiu-chuji', 'w-xiake/yang-guo', 'w-xiake/zhou-botong', 'w-xiuzhen/quanzhen-rank1', 'w-xiuzhen/wang-chongyang']);
  assert.deepEqual(teachers('taiji-jian').sort(), ['w-xiake/yang-xiao', 'w-xiake/zhang-wuji', 'w-xiuzhen/wudang-rank1', 'w-xiuzhen/zhang-sanfeng']);
  assert.deepEqual(teachers('tianshan-zhemei').sort(), ['w-xiake/tianshan-tonglao', 'w-xiake/wuyazi', 'w-xiake/xiaoyaozi', 'w-xiake/xu-zhu']);
  assert.deepEqual(teachers('yizhi-chan').sort(), ['w-jianghu/fangzheng', 'w-xiake/chengguan', 'w-xiuzhen/sweeping-monk', 'w-xiuzhen/xiuzhen-shaolin-rank1']);
  assert.ok(teachers('xianglong-zhang').includes('w-xiake/hong-qigong'));
  assert.ok(teachers('dagou-bang').includes('w-xiake/hong-qigong'));
});

test('洪七公真的教降龍十八掌與打狗棒法：可拜師、可學、可激發', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'w-xiake/teahouse');
  assert.match(strip(await c.cmd('bai 洪七公')), /拜|入門|弟子/);
  assert.equal(p.family, 'gaibang');
  p.exp = 500000;
  p.pot = 500;
  p.jing = p.maxJing;
  p.skills.force = 100;
  p.skills.unarmed = 100;
  p.skills.staff = 100;
  const list = strip(await c.cmd('skills 洪七公'));
  assert.match(list, /降龍十八掌/);
  assert.match(list, /打狗棒法/);
  await c.cmd('learn 洪七公 xianglong-zhang 10');
  await c.cmd('learn 洪七公 dagou-bang 10');
  assert.ok((p.skills['xianglong-zhang'] || 0) > 0, '學到降龍十八掌');
  assert.ok((p.skills['dagou-bang'] || 0) > 0, '學到打狗棒法');
  await c.cmd('enable unarmed xianglong-zhang');
  await c.cmd('enable staff dagou-bang');
  assert.ok(w.d.skills.isEnabled(p, 'unarmed', 'xianglong-zhang'), '降龍十八掌可激發');
  assert.ok(w.d.skills.isEnabled(p, 'staff', 'dagou-bang'), '打狗棒法可激發');
});

test('小龍女、無崖子、張三豐也教本派標誌性特殊功夫', () => {
  const w = makeWorld();
  const S = w.d.skills;
  const has = (npc, ...arts) => {
    const p = w.protos.get(npc);
    for (const a of arts) {
      assert.ok(p.master.teaches[a], `${p.name} 教 ${S.name(a)}`);
      assert.ok(MASTER_ARTS[npc].includes(a));
    }
  };
  has('w-xiake/xiao-longnv', 'yunv-suxin-jian', 'yufeng-zhen');
  has('w-xiake/wuyazi', 'lingbo-weibu', 'tianshan-zhemei', 'tianshan-liuyang');
  has('w-xiuzhen/zhang-sanfeng', 'taiji-quan', 'taiji-jian');
  has('w-xiake/zhang-wuji', 'shenghuo-ling', 'taiji-jian');
  has('w-xiake/huang-yaoshi', 'luoying-zhang', 'tanzhi-shentong', 'yuxiao-jianfa');
  has('w-xiake/tianshan-tonglao', 'shengsi-fu', 'tianshan-zhemei');
  has('w-xiake/he-tieshou', 'wudu-shenzhang', 'xiewei-bianfa');
  has('w-pili/laofo', 'fodu-tianzhi', 'banruo-chan');
  assert.ok(MASTER_ARTS['w-xiake/chengguan'].includes('yizhi-chan'));
  assert.ok(MASTER_ARTS['w-xiuzhen/sweeping-monk'].includes('wuxing-qiqiang'));
  // 既有 special 不因合併而消失
  assert.ok(S.def('starlight-sword') && S.def('star-thunder') && S.def('flying-sword'));
});

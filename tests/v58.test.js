import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { Player } from '../core/entity.js';
import { FAMILIES, EXTRA_SECT_WORLDS, SECT_SLOTS_PER_REGION, SECT_TOTAL_SLOTS, sectLimit } from '../core/realms.js';
import { MASTER_ARTS } from '../core/content/sect-arts.js';
import { SECT_ITEMS, MASTER_GEAR } from '../core/content/sect-items.js';
import { SECT_GEAR, SIM_GEAR } from '../core/content/sect-gear.js';
import { SIM_SECTS } from '../core/content/sims.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

test('風雲城可拜師門依正反派重整：六派（正派 中華閣／無雙城、反派 天下會／無神絕宮／天門、中立 金獅鏢局）與三位新師父', () => {
  const w = makeWorld();
  const S = w.d.skills;
  assert.deepEqual(w.validate(), [], '世界驗證乾淨');
  const fy = Object.entries(FAMILIES).filter(([, f]) => f.world === '風雲城');
  assert.equal(fy.length, 8, '風雲城八個可拜師門（原六派＋拜劍山莊、金錢幫）');
  assert.deepEqual(Object.fromEntries(fy.map(([id, f]) => [id, f.alignment])), {
    tianxia: '反派', wushuang: '正派', jinshi: '中立', zhonghua: '正派', wushen: '反派', tianmen: '反派', baijian: '正派', jinqian: '反派',
  }, '八派正反派／中立組成');
  for (const [id, name, force, home] of [
    ['zhonghua', '中華閣', 'zhonghua-force', 'w-fengyun/zhonghua-pavilion'],
    ['wushen', '無神絕宮', 'bumie-jinshen', 'w-fengyun/wushen-palace'],
    ['tianmen', '天門', 'shengxin-jue', 'w-fengyun/tianmen'],
  ]) {
    const f = FAMILIES[id];
    assert.equal(f.name, name);
    assert.equal(f.world, '風雲城');
    assert.equal(f.force, force);
    assert.equal(f.home, home);
    assert.equal(f.ranks.length, 6);
  }
  assert.equal(S.forceSchoolName('zhonghua-force'), '中華閣');
  assert.equal(S.forceSchoolName('bumie-jinshen'), '無神絕宮');
  assert.equal(S.forceSchoolName('shengxin-jue'), '天門');

  // 六派各有一位 rank1 入門師父、一位 rank2 掌門（風雲正反派首領）；天下會／無雙城首領為二階掌門。
  const fyMasters = [...w.protos.values()].filter((p) => p.master && FAMILIES[p.master.family]?.world === '風雲城' && !p.master.public);
  const masters = fyMasters.filter((p) => p.master.rank === 1);
  const rank2 = fyMasters.filter((p) => p.master.rank === 2);
  assert.equal(masters.length, 8, '風雲城八位 rank1 入門師父（八派各一位）');
  assert.equal(rank2.length, 8, '風雲城八位 rank2 掌門（無名、絕無神、帝釋天、雄霸、劍聖、查雄＋拜劍、金錢幫）');
  const byFam = Object.fromEntries(masters.map((p) => [p.master.family, p]));
  const byFam2 = Object.fromEntries(rank2.map((p) => [p.master.family, p]));
  assert.deepEqual(Object.keys(byFam).sort(), ['baijian', 'jinqian', 'jinshi', 'tianmen', 'tianxia', 'wushen', 'wushuang', 'zhonghua']);
  assert.deepEqual(Object.keys(byFam2).sort(), ['baijian', 'jinqian', 'jinshi', 'tianmen', 'tianxia', 'wushen', 'wushuang', 'zhonghua']);
  for (const [family, npcId, name, lv] of [
    ['zhonghua', 'w-fengyun/wu-ming', '無名', 370],
    ['wushen', 'w-fengyun/jue-wushen', '絕無神', 355],
    ['tianmen', 'w-fengyun/di-shitian', '帝釋天', 400],
  ]) {
    assert.equal(byFam2[family].id, npcId);
    assert.equal(byFam2[family].name, name);
    assert.equal(byFam2[family].level, lv);
    assert.equal(byFam2[family].master.family, family);
    assert.equal(byFam2[family].master.rank, 2);
    assert.equal(byFam2[family].master.minContrib, 20);
  }
  assert.equal(w.d.nav.spawnRoomOf('w-fengyun/wu-ming'), 'w-fengyun/zhonghua-pavilion');
  assert.equal(w.d.nav.spawnRoomOf('w-fengyun/jue-wushen'), 'w-fengyun/wushen-palace');
  assert.equal(w.d.nav.spawnRoomOf('w-fengyun/di-shitian'), 'w-fengyun/tianmen');
  // 天下會幫主雄霸、北劍聖獨孤劍都是各自門派的二階掌門；秦霜、獨孤一方仍是 rank1 入門師父。
  for (const [npcId, family] of [['w-fengyun/xiongba', 'tianxia'], ['w-fengyun/jian-sheng', 'wushuang']]) {
    const p = w.protos.get(npcId);
    assert.equal(p.master?.family, family, `${p.name} 是 ${family} 的二階掌門`);
    assert.equal(p.master.rank, 2);
    assert.equal(p.master.minContrib, 20);
  }
  assert.deepEqual(MASTER_ARTS['w-fengyun/xiongba'], ['sanfen-guiyuan', 'paiyun-zhang', 'tianshuang-quan', 'fengshen-tui']);
  assert.deepEqual(MASTER_ARTS['w-fengyun/jian-sheng'], ['shengling-jianfa', 'wushuang-jianfa']);

  // 新武功、教材與師父所學：中華劍心、絕心劍法、萬劍歸宗／莫名劍法、無神絕功／不滅金身、天極劍法／破軍劍法。
  assert.ok(S.def('zhonghua-force')?.cats?.includes('force'));
  assert.ok(S.def('juexin-jianfa')?.cats?.includes('sword'));
  for (const [npcId, arts] of [
    ['w-fengyun/wu-ming', ['zhonghua-force', 'wanjian-guizong', 'moming-jianfa']],
    ['w-fengyun/jue-wushen', ['bumie-jinshen', 'wushen-juegong', 'juexin-jianfa']],
    ['w-fengyun/di-shitian', ['shengxin-jue', 'tianji-jianfa', 'pojun-jianfa']],
  ]) {
    assert.deepEqual(MASTER_ARTS[npcId], arts, `${npcId} 的 MASTER_ARTS`);
    const npc = w.protos.get(npcId);
    for (const art of arts) {
      assert.ok(npc.master.teaches[art] > 0, `${npc.name} 教 ${S.name(art)}`);
      assert.ok(npc.skills[art] > 0, `${npc.name} 會 ${S.name(art)}`);
    }
  }

  // 三派各有 4 件門派物品（兵器／防具／秘笈／信物）＋ 5 件模擬玩家防具，師父裝備、模擬玩家與休息處齊備。
  for (const [family, weaponSkill, bookSkill] of [
    ['zhonghua', 'sword', 'zhonghua-force'],
    ['wushen', 'unarmed', 'bumie-jinshen'],
    ['tianmen', 'sword', 'shengxin-jue'],
  ]) {
    const entries = Object.entries(SECT_ITEMS).filter(([id]) => id.startsWith(`w-fengyun/${family}-`));
    assert.equal(entries.length, 9, `${family}：4 件門派物品＋5 件模擬玩家防具`);
    const weapon = entries.find(([, d]) => d.type === 'weapon');
    const armor = entries.find(([, d]) => d.type === 'armor');
    const manual = entries.find(([, d]) => d.type === 'book');
    const token = entries.find(([, d]) => d.type === 'misc');
    assert.equal(weapon[1].weapon.skill, weaponSkill, `${family} 兵器類別`);
    assert.ok(armor[1].armor.ac > 0, `${family} 防具`);
    assert.equal(manual[1].book.skill, bookSkill, `${family} 秘笈教本門內功`);
    assert.equal(token[1].type, 'misc');
    assert.ok(MASTER_GEAR[byFam[family].id], `${family} 師父有 MASTER_GEAR`);
    assert.ok(SIM_GEAR[family], `${family} 有 SIM_GEAR`);
    assert.equal(SIM_GEAR[family].hands.length, 2);
    assert.equal(SIM_GEAR[family].boots.length, 2);
    assert.ok(SECT_GEAR[SIM_GEAR[family].accessory], `${family} 配飾存在`);
    const sim = SIM_SECTS.find((s) => s.id === family);
    assert.ok(sim && sim.members.length === 2, `${family} 有兩位模擬玩家`);
    assert.equal(sim.force, bookSkill);
    assert.equal(sim.cat, weaponSkill);
    assert.equal(sim.weapon, weapon[0]);
    assert.ok(sim.wear.includes(armor[0]));
    assert.equal(sim.manual, manual[0]);
    assert.ok(sim.bonusDrops.some((d) => d.item === token[0] && d.chance === 0.15));
    assert.ok(w.d.service.canRestHere(w.room(FAMILIES[family].home)), `${family} 師父房間可休息`);
  }
});

test('風雲城新師門可拜師、學藝與解師門任務；同區最多兩位，第三位被拒；貢獻各自獨立', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'fyjoiner', '風雲弟子');
  const p = c.player;
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));
  const cmd = async (line) => { await pause(110); return c.cmd(line); };
  p.exp = 500_000;
  p.pot = 1_000;
  p.jing = p.maxJing;
  for (const k of ['force', 'sword', 'unarmed', 'parry', 'dodge']) p.skills[k] = 150;

  // 先拜中華閣 rank1 劍晨，再累積貢獻 20 拜二階掌門無名；無神絕宮同理：絕心 → 絕無神。
  goto(w, p, 'w-fengyun/zhonghua-pavilion');
  assert.match(strip(await cmd('bai 劍晨')), /中華閣|弟子/);
  assert.equal(p.sectForFamily('zhonghua')?.family, 'zhonghua');
  assert.equal(p.sectForFamily('zhonghua')?.master, 'w-fengyun/jian-chen');
  p.addSectContrib('zhonghua', 20);
  assert.match(strip(await cmd('bai 無名')), /親傳弟子|磕了四個響頭/);
  assert.equal(p.sectForFamily('zhonghua')?.master, 'w-fengyun/wu-ming');
  goto(w, p, 'w-fengyun/wushen-palace');
  assert.match(strip(await cmd('bai 絕心')), /無神絕宮|弟子/);
  assert.equal(p.sectForFamily('wushen')?.master, 'w-fengyun/jue-xin');
  p.addSectContrib('wushen', 20);
  const second = strip(await cmd('bai 絕無神'));
  assert.match(second, /親傳弟子|磕了四個響頭/);
  assert.equal(p.sectForFamily('wushen')?.family, 'wushen');
  assert.equal(p.sectForFamily('wushen')?.master, 'w-fengyun/jue-wushen');
  assert.deepEqual(p.sectsInRegion('風雲城').map((s) => s.family), ['zhonghua', 'wushen'], '同區兩位');
  assert.equal(p.family, 'wushen', '主要門派是最後拜入的無神絕宮');

  // 第三位（天門帝釋天）被拒，兩門保持不變。
  goto(w, p, 'w-fengyun/tianmen');
  const third = strip(await cmd('bai 帝釋天'));
  assert.match(third, /最多可同時拜 2 個師門|已經拜入/);
  assert.equal(p.sectForFamily('tianmen'), null);
  assert.deepEqual(p.sectsInRegion('風雲城').map((s) => s.family), ['zhonghua', 'wushen']);
  assert.equal(p.sectList().length, 2);

  // 向兩位師父學藝：看得到並學得到本門特殊功夫。
  goto(w, p, 'w-fengyun/zhonghua-pavilion');
  const wmSkills = strip(await cmd('skills 無名'));
  assert.match(wmSkills, /萬劍歸宗/);
  assert.match(wmSkills, /莫名劍法/);
  assert.match(wmSkills, /中華劍心/);
  const learned1 = strip(await cmd('learn 無名 wanjian-guizong 1'));
  assert.ok((p.skills['wanjian-guizong'] || 0) > 0 || (p.pts?.['wanjian-guizong'] || 0) > 0, learned1);
  const learned2 = strip(await cmd('learn 無名 zhonghua-force 1'));
  assert.ok((p.skills['zhonghua-force'] || 0) > 0 || (p.pts?.['zhonghua-force'] || 0) > 0, learned2);
  goto(w, p, 'w-fengyun/wushen-palace');
  const jwsSkills = strip(await cmd('skills 絕無神'));
  assert.match(jwsSkills, /無神絕功/);
  assert.match(jwsSkills, /不滅金身/);
  assert.match(jwsSkills, /絕心劍法/);
  const learned3 = strip(await cmd('learn 絕無神 juexin-jianfa 1'));
  assert.ok((p.skills['juexin-jianfa'] || 0) > 0 || (p.pts?.['juexin-jianfa'] || 0) > 0, learned3);

  // 中華閣師門任務：只加中華閣貢獻，不污染同區的無神絕宮。
  goto(w, p, 'w-fengyun/zhonghua-pavilion');
  const quest1 = strip(await cmd('ask 無名 about 任務'));
  assert.equal(p.quests.sect?.family, 'zhonghua', quest1);
  assert.match(quest1, /師門任務|委託|除掉|目標/);
  p.quests.sect.n = p.quests.sect.count;
  goto(w, p, 'w-fengyun/zhonghua-pavilion');
  await cmd('ask 無名 about 任務');
  assert.equal(p.quests.sect, null);
  const contribZ = p.sectForFamily('zhonghua').contrib;
  assert.ok(contribZ > 20, '中華閣貢獻增加（原 20 門檻＋任務獎勵）');
  assert.equal(p.sectForFamily('wushen').contrib, 20, '無神絕宮貢獻不受影響（仍是拜掌門的 20）');
  assert.equal(p.contrib, p.sectForFamily('wushen').contrib, '主要貢獻是最後拜入的無神絕宮');
  assert.notEqual(p.contrib, p.sectForFamily('zhonghua').contrib, 'p.contrib 不借用同區中華閣的貢獻');

  // 再解無神絕宮任務：兩門貢獻各自累加。
  goto(w, p, 'w-fengyun/wushen-palace');
  const quest2 = strip(await cmd('ask 絕無神 about 任務'));
  assert.equal(p.quests.sect?.family, 'wushen', quest2);
  p.quests.sect.n = p.quests.sect.count;
  goto(w, p, 'w-fengyun/wushen-palace');
  await cmd('ask 絕無神 about 任務');
  assert.equal(p.quests.sect, null);
  assert.equal(p.sectForFamily('zhonghua').contrib, contribZ, '中華閣貢獻不變');
  assert.ok(p.sectForFamily('wushen').contrib > 0, '無神絕宮貢獻增加');
  assert.equal(p.contrib, p.sectForFamily('wushen').contrib, '主要貢獻跟著最後拜入的門派');

  // 存檔／讀檔：同一區域的兩位師門都保留。
  const data = JSON.parse(JSON.stringify(p.toJSON()));
  assert.equal(data.families.zhonghua.region, '風雲城');
  assert.equal(data.families.wushen.region, '風雲城');
  const loaded = Player.fromJSON(w, data);
  assert.deepEqual(loaded.sectsInRegion('風雲城').map((s) => s.family), ['zhonghua', 'wushen']);
  assert.equal(loaded.sectForFamily('zhonghua').master, 'w-fengyun/wu-ming');
  assert.equal(loaded.sectForFamily('wushen').master, 'w-fengyun/jue-wushen');

  // 只叛出無神絕宮後，空出的名額可拜入天門（先拜 rank1 破軍，貢獻 20 再拜二階掌門帝釋天）；中華閣保留。
  goto(w, p, 'w-fengyun/wushen-palace');
  const leave = strip(await cmd('betray 無神絕宮 yes'));
  assert.match(leave, /無神絕宮/);
  assert.equal(p.sectForFamily('wushen'), null);
  assert.equal(p.sectForFamily('zhonghua')?.family, 'zhonghua');
  goto(w, p, 'w-fengyun/tianmen');
  assert.match(strip(await cmd('bai 破軍')), /天門|弟子/);
  assert.equal(p.sectForFamily('tianmen')?.master, 'w-fengyun/po-jun');
  p.addSectContrib('tianmen', 20);
  const joinTianmen = strip(await cmd('bai 帝釋天'));
  assert.match(joinTianmen, /親傳弟子|磕了四個響頭/);
  assert.equal(p.sectForFamily('tianmen')?.family, 'tianmen');
  assert.equal(p.sectForFamily('tianmen')?.master, 'w-fengyun/di-shitian');
  assert.deepEqual(p.sectsInRegion('風雲城').map((s) => s.family), ['zhonghua', 'tianmen']);
  assert.equal(p.family, 'tianmen', '主要門派更新為剛拜入的天門');

  // 天門／帝釋天：天極劍法、聖心訣、破軍劍法可學習。
  goto(w, p, 'w-fengyun/tianmen');
  const dstSkills = strip(await cmd('skills 帝釋天'));
  assert.match(dstSkills, /天極劍法/);
  assert.match(dstSkills, /聖心訣/);
  assert.match(dstSkills, /破軍劍法/);

  // betray 整區：兩位一起叛出。
  goto(w, p, 'w-fengyun/tianmen');
  const leaveAll = strip(await cmd('betray 風雲城 yes'));
  assert.match(leaveAll, /中華閣/);
  assert.match(leaveAll, /天門/);
  assert.equal(p.sectsInRegion('風雲城').length, 0);
  assert.equal(p.sectList().length, 0);
  assert.equal(p.family, null);
});

test('門派規模加拜：苦境武林、俠客古道、風雲城各可拜兩位，其他世界仍一位；最多同時保有 13 門', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'sectlimit', '師門上限');
  const p = c.player;
  p.exp = 50000;
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));
  const cmd = async (line) => { await pause(110); return c.cmd(line); };
  assert.deepEqual([...EXTRA_SECT_WORLDS], ['苦境武林', '俠客古道', '風雲城', '凡人修仙・人界篇']);
  assert.equal(SECT_SLOTS_PER_REGION, 2);
  assert.equal(SECT_TOTAL_SLOTS, 15);
  assert.equal(sectLimit('凡人修仙・人界篇'), 2);
  assert.equal(sectLimit('苦境武林'), 2);
  assert.equal(sectLimit('俠客古道'), 2);
  assert.equal(sectLimit('風雲城'), 2);
  for (const r of ['星團', '東方故事', '異想世界', '再戰江湖', '坦格拉美亞', '失落的國度', '金庸修真錄']) assert.equal(sectLimit(r), 1, `${r} 仍只一位`);

  // 10 個區域：7 個一般世界各 1 位＋苦境、俠客、風雲各 2 位 = 13 門。
  const joins = [
    ['星團', 'capital/training-yard', '懷園', 'knight'],
    ['東方故事', 'w-eastern/east-temple', '陸青崖', 'fengshan'],
    ['異想世界', 'w-dream/clock-tower', '張天師', 'yufa'],
    ['再戰江湖', 'w-jianghu/zhengqi-hall', '寧中則', 'huashan'],
    ['俠客古道', 'w-xiake/tomb-hall', '小龍女', 'gumu'],
    ['俠客古道', 'w-xiake/banruo-hall', '澄觀', 'shaolin'],
    ['風雲城', 'w-fengyun/entry', '秦霜', 'tianxia'],
    ['風雲城', 'w-fengyun/zhonghua-pavilion', '劍晨', 'zhonghua'],
    ['坦格拉美亞', 'w-kok/adv-house', '蓋茲', 'warrior'],
    ['失落的國度', 'w-lost/bell-tower', '米瑞安', 'temple'],
    ['金庸修真錄', 'w-xiuzhen/wudang', '宋青書', 'wudang'],
    ['苦境武林', 'w-pili/haofa-hall', '玉離經', 'rumen'],
    ['苦境武林', 'w-pili/liuli', '素續緣', 'sanren'],
  ];
  for (const [region, room, name, family] of joins) {
    goto(w, p, room);
    const out = strip(await cmd(`bai ${name}`));
    assert.equal(p.sectForFamily(family)?.family, family, `${region} 拜 ${name}：${out}`);
  }
  assert.equal(p.sectList().length, 13, '13 門師門');
  assert.deepEqual(p.sectsInRegion('俠客古道').map((s) => s.family), ['gumu', 'shaolin']);
  assert.deepEqual(p.sectsInRegion('風雲城').map((s) => s.family), ['tianxia', 'zhonghua']);
  assert.deepEqual(p.sectsInRegion('苦境武林').map((s) => s.family), ['rumen', 'sanren']);
  assert.equal(p.sectForFamily('shaolin').region, '俠客古道');
  assert.equal(p.sectForFamily('zhonghua').region, '風雲城');
  assert.equal(p.sectForFamily('sanren').region, '苦境武林');

  // 三個加拜世界都已有兩位：第三位各自被拒，其他世界不受影響。
  for (const [room, name, region, family] of [
    ['w-xiake/zhenlong-hut', '無崖子', '俠客古道', 'xiaoyao'],
    ['w-fengyun/stands', '獨孤一方', '風雲城', 'wushuang'],
    ['w-pili/entry', '朱聞蒼日', '苦境武林', 'yidu'],
  ]) {
    goto(w, p, room);
    const out = strip(await cmd(`bai ${name}`));
    assert.match(out, /最多可同時拜 2 個師門|已經拜入/, `${region} 第三位要拒絕：${out}`);
    assert.equal(p.sectForFamily(family), null);
    assert.equal(p.sectsInRegion(region).length, 2);
  }
  assert.equal(p.sectList().length, 13);

  // 一般世界仍只有一位：星團已有騎士團，不能再拜魔導院；再戰已有華山，不能再拜嵩山。
  goto(w, p, 'capital/mage-tower');
  const starRefused = strip(await cmd('bai 羅蘭'));
  assert.match(starRefused, /星團.*已經拜入格利斯騎士團|同一區域只能拜一位/);
  assert.equal(p.sectForFamily('mage'), null);
  goto(w, p, 'w-jianghu/entry');
  const jhRefused = strip(await cmd('bai 樂厚'));
  assert.match(jhRefused, /再戰江湖.*已經拜入華山派|同一區域只能拜一位/);
  assert.equal(p.sectForFamily('songshan'), null);
  assert.equal(p.sectList().length, 13);

  // 只叛出一門，就能在該世界補另一位：俠客古道 少林 → 逍遙。
  goto(w, p, 'w-xiake/banruo-hall');
  await cmd('betray 少林派 yes');
  assert.equal(p.sectForFamily('shaolin'), null);
  assert.equal(p.sectForFamily('gumu')?.family, 'gumu');
  goto(w, p, 'w-xiake/zhenlong-hut');
  const addXiaoyao = strip(await cmd('bai 無崖子'));
  assert.match(addXiaoyao, /逍遙派|弟子/);
  assert.deepEqual(p.sectsInRegion('俠客古道').map((s) => s.family), ['gumu', 'xiaoyao']);
  assert.equal(p.sectList().length, 13);

  // betray 整區一次叛出兩位：風雲城 天下會＋中華閣。
  goto(w, p, 'w-fengyun/entry');
  const leaveFy = strip(await cmd('betray 風雲城 yes'));
  assert.match(leaveFy, /天下會/);
  assert.match(leaveFy, /中華閣/);
  assert.equal(p.sectsInRegion('風雲城').length, 0);
  assert.equal(p.sectList().length, 11);
  // 重新拜滿兩位，回到 13 門：先拜秦霜／獨孤一方，貢獻 20 後改拜二階掌門雄霸、劍聖。
  goto(w, p, 'w-fengyun/entry');
  assert.match(strip(await cmd('bai 秦霜')), /天下會|弟子/);
  p.addSectContrib('tianxia', 20);
  goto(w, p, 'w-fengyun/tianxia-hall');
  assert.match(strip(await cmd('bai 雄霸')), /親傳弟子|磕了四個響頭/);
  goto(w, p, 'w-fengyun/stands');
  assert.match(strip(await cmd('bai 獨孤一方')), /無雙城|弟子/);
  p.addSectContrib('wushuang', 20);
  goto(w, p, 'w-fengyun/wushuang-hall');
  assert.match(strip(await cmd('bai 劍聖')), /親傳弟子|磕了四個響頭/);
  assert.deepEqual(p.sectsInRegion('風雲城').map((s) => s.family), ['tianxia', 'wushuang']);
  assert.equal(p.sectForFamily('tianxia').master, 'w-fengyun/xiongba');
  assert.equal(p.sectForFamily('wushuang').master, 'w-fengyun/jian-sheng');
  assert.equal(p.sectsInRegion('風雲城').length, 2);
  assert.equal(p.sectList().length, 13);

  // help / 提示都說明三個加拜世界與 13 門上限。
  const help = strip(await cmd('help family all'));
  assert.match(help, /11 個區域、97 個師門/);
  assert.match(help, /風雲城（8）/);
  assert.match(help, /正派 中華閣、無雙城/);
  assert.match(help, /反派 天下會、無神絕宮、天門/);
  assert.match(help, /苦境武林、俠客古道、風雲城、凡人修仙・人界篇門派規模較大，各可多拜一位/);
  assert.match(help, /最多同時保有 15 門師門/);
  assert.match(help, /betray 〈門派名〉 yes|betray 天下會 yes/);
  const hint = w.d.require.familyHowTo(p);
  assert.match(hint, /苦境武林、俠客古道、風雲城、凡人修仙・人界篇/);
  assert.match(hint, /最多同時保有 15 門師門/);

  // 稱號／狀態：同一世界兩門都列得出來。
  const score = strip(await cmd('score'));
  const title = strip(w.d.rank.title(p));
  for (const name of ['天下會', '無雙城', '古墓派', '逍遙派', '儒門', '苦境散人']) {
    assert.ok(score.includes(name), `score 要列出 ${name}`);
    assert.ok(title.includes(name), `稱號要列出 ${name}`);
  }
});

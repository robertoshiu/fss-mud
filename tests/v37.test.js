import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { Player } from '../core/entity.js';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => t.replace(/\{[A-Z]+\}/g, '');

// 十個區域各一位入門師父（目前內容一定存在）
const REGION_MASTERS = [
  ['星團', 'capital/training-yard', '懷園', 'knight'],
  ['東方故事', 'w-eastern/east-temple', '陸青崖', 'fengshan'],
  ['異想世界', 'w-dream/clock-tower', '張天師', 'yufa'],
  ['再戰江湖', 'w-jianghu/zhengqi-hall', '寧中則', 'huashan'],
  ['俠客古道', 'w-xiake/tomb-hall', '小龍女', 'gumu'],
  ['風雲城', 'w-fengyun/entry', '秦霜', 'tianxia'],
  ['坦格拉美亞', 'w-kok/adv-house', '蓋茲', 'warrior'],
  ['失落的國度', 'w-lost/bell-tower', '米瑞安', 'temple'],
  ['金庸修真錄', 'w-xiuzhen/wudang', '宋青書', 'wudang'],
  ['苦境武林', 'w-pili/haofa-hall', '玉離經', 'rumen'],
];

test('十個區域可以同時各拜一位師父；星團同一區域不能再拜第二位（苦境／俠客／風雲可多拜一位見 v58）', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  for (const [region, room, master, family] of REGION_MASTERS) {
    goto(w, p, room);
    await c.cmd(`bai ${master}`);
    const sect = p.sectInRegion(region);
    assert.ok(sect, `${region} 拜師失敗`);
    assert.equal(sect.family, family, `${region} 應拜入 ${family}`);
    const npc = p.room().livings().find((l) => l.master?.family === family && l.master.rank === 1);
    assert.equal(sect.master, npc?.protoId);
  }
  assert.equal(p.sectList().length, 10, '十個區域可以同時保有師門');
  assert.equal(p.family, 'rumen', '主要門派是最後拜入的那個');
  assert.deepEqual(new Set(p.sectList().map((x) => x.region)), new Set(REGION_MASTERS.map(([r]) => r)), '十個區域各有一門');
  assert.deepEqual(new Set(Object.keys(p.families)), new Set(p.sectList().map((x) => x.family)), 'families 以門派 id 為鍵');
  // 星團已拜騎士團，不能再拜魔導院（同區只能一位）
  goto(w, p, 'capital/mage-tower');
  const refused = strip(await c.cmd('bai 羅蘭'));
  assert.match(refused, /星團.*已經拜入格利斯騎士團|同一區域只能拜一位/);
  assert.equal(p.sectInRegion('星團').family, 'knight');
  assert.equal(p.sectList().length, 10);
  // 狀態與稱號列出多師門
  const score = strip(await c.cmd('score'));
  for (const name of ['格利斯騎士團', '封山劍派', '御法宗', '華山派', '古墓派', '天下會', '戰士公會', '光明神殿', '武當派', '儒門']) {
    assert.ok(score.includes(name), `score 要列出 ${name}`);
  }
  const title = strip(w.d.rank.title(p));
  assert.match(title, /格利斯騎士團/);
  assert.match(title, /儒門/);
  // 提示會說明可同時拜 10 個區域，並列出目前所在區域的門派
  const hint = w.d.require.familyHowTo(p);
  assert.match(hint, /10 個區域/);
  assert.match(hint, /星團有：.*騎士團/);
  assert.match(hint, /bai 〈師父〉/);
});

test('多師門：可以向不同區域的師父學武功，武功限制、面板與騎士團加成看所有師門', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.exp = 5000;
  p.pot = 500;
  p.skills.force = 30;
  p.skills.sword = 30;
  p.jing = p.maxJing;
  // 先拜騎士團，再拜華山；主要門派變成華山
  goto(w, p, 'capital/training-yard');
  await c.cmd('bai 懷園');
  goto(w, p, 'w-jianghu/zhengqi-hall');
  await c.cmd('bai 寧中則');
  assert.equal(p.family, 'huashan');
  // 向華山學紫霞神功
  const t1 = strip(await c.cmd('learn 寧中則 zixia-shengong 1'));
  assert.ok((p.skills['zixia-shengong'] || 0) > 0 || (p.pts?.['zixia-shengong'] || 0) > 0, t1);
  // 主要門派是華山，但騎士團的 family 武功仍學得到
  goto(w, p, 'capital/training-yard');
  const t2 = strip(await c.cmd('learn 懷園 knight-force 1'));
  assert.ok((p.skills['knight-force'] || 0) > 0 || (p.pts?.['knight-force'] || 0) > 0, t2);
  // 武功面板：在騎士團師父前看得到骑士心法；在華山師父前看得到紫霞神功
  const uiKnight = w.d.ui.skills(p);
  const knightMaster = uiKnight.masters.find((m) => m.name === '道格拉斯・懷園' || m.name === '懷園');
  assert.ok(knightMaster, '騎士團師父要在可學清單');
  assert.ok(knightMaster.teaches.some((x) => x.id === 'knight-force'), '骑士心法要在教學清單');
  goto(w, p, 'w-jianghu/zhengqi-hall');
  const uiHuashan = w.d.ui.skills(p);
  assert.ok(uiHuashan.masters.some((m) => m.name === '寧中則'), '華山師父要在可學清單');
  // 絕招指引把兩邊的 family 武功都當成「本門」
  const guide = w.d.skills.performGuide(p);
  assert.ok(guide.some((g) => g.skill === 'starlight-sword'), '騎士團絕招要列在已入門派中');
  // 騎士團加成看師門而不是主要門派：主要門派是華山，仍享騎士團 pilot 加成
  assert.equal(w.d.mecha.pilot(p), w.d.skills.eff(p, 'pilot') * 2 + 10);
});

test('多師門的師門任務：不同門派可同時接取互不卡住、完成只加該區貢獻', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'capital/training-yard');
  await c.cmd('bai 懷園');
  goto(w, p, 'w-jianghu/zhengqi-hall');
  await c.cmd('bai 寧中則');
  goto(w, p, 'w-xiake/tomb-hall');
  await c.cmd('bai 小龍女');
  // 向華山接師門任務
  goto(w, p, 'w-jianghu/zhengqi-hall');
  await c.cmd('ask 寧中則 about 任務');
  const s = p.quests.sects?.huashan;
  assert.equal(s?.family, 'huashan', '師門任務屬於華山');
  // 任務日誌與網頁面板都標出是哪一門的師門任務
  assert.match(strip(await c.cmd('quest')), /師門・華山派/);
  assert.equal(w.d.ui.quest(p).entries.find((e) => e.kind === 'sect')?.title, '師門任務・華山派');
  // 還沒打完華山任務：向騎士團師父問任務，應可同時接取、互不覆蓋
  goto(w, p, 'capital/training-yard');
  const second = strip(await c.cmd('ask 懷園 about 任務'));
  assert.match(second, /格利斯騎士團有一件師門任務委託/);
  assert.ok(p.quests.sects?.huashan, '華山任務仍保留');
  assert.ok(p.quests.sects?.knight, '同時接取騎士團任務');
  assert.match(strip(await c.cmd('quest')), /師門任務（共 2 件）/);
  // 完成華山任務：只增加再戰江湖的貢獻，且騎士團任務不受影響
  p.quests.sects.huashan.n = p.quests.sects.huashan.count;
  goto(w, p, 'w-jianghu/zhengqi-hall');
  await c.cmd('ask 寧中則 about 任務');
  assert.equal(p.quests.sects?.huashan, undefined, '華山任務覆命後清除');
  assert.ok(p.quests.sects?.knight, '騎士團任務仍保留');
  assert.ok(p.sectInRegion('再戰江湖').contrib > 0, '華山貢獻增加');
  assert.equal(p.sectInRegion('星團').contrib, 0);
  assert.equal(p.sectInRegion('俠客古道').contrib, 0);
  // 主要門派是古墓，p.contrib 應是古墓的 0，不是華山貢獻
  assert.equal(p.contrib, 0);
});

test('多師門的叛師：可只叛出一個區域，也可全部叛出；武功保留、主要門派自動重算', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.exp = 5000;
  p.pot = 100;
  p.skills.force = 30;
  p.skills.sword = 30;
  goto(w, p, 'w-jianghu/zhengqi-hall');
  await c.cmd('bai 寧中則');
  await c.cmd('learn 寧中則 zixia-shengong 1');
  const zixia = p.skills['zixia-shengong'] || 0;
  goto(w, p, 'capital/training-yard');
  await c.cmd('bai 懷園');
  goto(w, p, 'w-xiake/tomb-hall');
  await c.cmd('bai 小龍女');
  // 只叛出再戰江湖
  const leaveOne = strip(await c.cmd('betray 再戰江湖 yes'));
  assert.match(leaveOne, /華山派/);
  assert.equal(p.sectInRegion('再戰江湖'), null);
  assert.equal(p.sectInRegion('星團')?.family, 'knight');
  assert.equal(p.sectInRegion('俠客古道')?.family, 'gumu');
  assert.equal(p.family, 'gumu', '主要門派換成剩下的最後一個');
  assert.equal(p.skills['zixia-shengong'] || 0, zixia, '學過的武功保留');
  assert.equal(p.betrayals, 1);
  // 再拜回華山（同區重新拜入）
  goto(w, p, 'w-jianghu/zhengqi-hall');
  await c.cmd('bai 寧中則');
  assert.equal(p.sectInRegion('再戰江湖')?.family, 'huashan');
  // 只叛出星團；最後全部叛出
  await c.cmd('betray 星團 yes');
  assert.equal(p.sectInRegion('星團'), null);
  assert.equal(p.sectList().length, 2);
  const all = strip(await c.cmd('betray yes'));
  assert.match(all, /華山派/);
  assert.match(all, /古墓派/);
  assert.equal(p.sectList().length, 0);
  assert.equal(p.family, null);
  assert.equal(p.master, null);
  assert.equal(p.contrib, 0);
  assert.equal(p.betrayals, 3);
});

test('多師門存檔與舊存檔遷移：families 寫入存檔，舊 family 自動變成該區師門', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'capital/training-yard');
  await c.cmd('bai 懷園');
  goto(w, p, 'w-jianghu/zhengqi-hall');
  await c.cmd('bai 寧中則');
  const data = p.toJSON();
  assert.ok(data.families && data.families.knight && data.families.huashan && data.families.knight.region === '星團' && data.families.huashan.region === '再戰江湖', 'families 以門派 id 為鍵並記錄區域');
  const p2 = Player.fromJSON(w, data);
  assert.equal(p2.sectList().length, 2);
  assert.equal(p2.sectInRegion('星團').family, 'knight');
  assert.equal(p2.sectInRegion('再戰江湖').family, 'huashan');
  assert.equal(p2.family, 'huashan');
  // 舊存檔只有 family/master/contrib
  const old = { id: 'legacy', name: '舊人', family: 'gumu', master: 'w-xiake/xiao-longnv', contrib: 7, realm: 0, skills: {}, enabled: {}, quests: { main: { step: 0, progress: {} }, sect: null, bounty: null, done: [] }, inventory: [] };
  const p3 = Player.fromJSON(w, old);
  assert.equal(p3.sectList().length, 1);
  assert.equal(p3.sectInRegion('俠客古道').family, 'gumu');
  assert.equal(p3.sectInRegion('俠客古道').master, 'w-xiake/xiao-longnv');
  assert.equal(p3.sectInRegion('俠客古道').contrib, 7);
  assert.equal(p3.family, 'gumu');
  const p4 = Player.fromJSON(w, { ...old, family: 'knight', master: 'capital/knight-senior', contrib: 3 });
  assert.equal(p4.sectInRegion('星團').family, 'knight');
  assert.equal(p4.sectInRegion('星團').contrib, 3);
  // 舊版 families[區域] 存檔（兩區）自動遷移成新的 families[familyId] 格式。
  const oldRegionMap = Player.fromJSON(w, { ...old, family: null, families: { '星團': { family: 'knight', master: 'capital/knight-senior', contrib: 2 }, '俠客古道': { family: 'gumu', master: 'w-xiake/xiao-longnv', contrib: 4 } } });
  assert.deepEqual(oldRegionMap.sectList().map((s) => `${s.family}@${s.region}:${s.contrib}`), ['knight@星團:2', 'gumu@俠客古道:4']);
  assert.equal(oldRegionMap.sectInRegion('星團').family, 'knight');

  // 壞掉的 families 資料（null、字串、未知門派、錯誤區域、__proto__）不會讓角色載不進來
  const brokenData = {
    ...old, family: null, master: null,
    families: JSON.parse('{"星團":null,"東方故事":"bad","再戰江湖":{"family":"huashan","master":"w-jianghu/ning-zhongze","contrib":"5"},"__proto__":{"family":"knight"}}'),
  };
  const broken = Player.fromJSON(w, brokenData);
  assert.deepEqual(broken.sectList().map((s) => s.family), ['huashan']);
  assert.equal(broken.sectInRegion('再戰江湖').contrib, 5);
  broken.families['星團'] = null;
  broken.families['金庸修真錄'] = { family: 'nope' };
  assert.equal(broken.sectList().length, 1);
  broken.family = null;
  broken.families.huashan = null;
  assert.equal(broken.sectList().length, 0);
});

test('同區換門派要先叛出；掌門親傳弟子更新該區師父；沒拜師不能學別派武功', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  p.exp = 5000;
  p.pot = 100;
  p.skills.force = 30;
  p.skills.sword = 30;
  goto(w, p, 'capital/training-yard');
  await c.cmd('bai 懷園');
  // 未入華山，不能向寧中則學紫霞神功
  goto(w, p, 'w-jianghu/zhengqi-hall');
  const deny = strip(await c.cmd('learn 寧中則 zixia-shengong 1'));
  assert.match(deny, /不是我的弟子|先拜師/);
  assert.equal(p.skills['zixia-shengong'] || 0, 0);
  // 騎士團掌門（rank 2）收親傳弟子：更新的是星團這筆師門
  goto(w, p, 'capital/knight-hall');
  p.addSectContrib('knight', 20);
  await c.cmd('bai 艾夏');
  assert.equal(p.sectInRegion('星團').family, 'knight');
  assert.equal(p.sectInRegion('星團').master, 'capital/knight-master');
  assert.equal(p.master, 'capital/knight-master');
  // 同區換魔導院：先叛出星團，再拜入
  goto(w, p, 'capital/mage-tower');
  const blocked = strip(await c.cmd('bai 羅蘭'));
  assert.match(blocked, /星團.*已經拜入格利斯騎士團|同一區域只能拜一位/);
  assert.equal(p.sectInRegion('星團').family, 'knight');
  await c.cmd('betray 星團 yes');
  assert.equal(p.sectInRegion('星團'), null);
  assert.equal(p.family, null);
  await c.cmd('bai 羅蘭');
  assert.equal(p.sectInRegion('星團').family, 'mage');
  assert.equal(p.family, 'mage');
});

test('同名門派分屬不同區域：betray 同名時要求指定世界；同區可先叛出再換另一個門派', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  // 俠客古道少林派與金庸修真錄少林派同名，但屬於不同區域、不同 family id
  goto(w, p, 'w-xiake/banruo-hall');
  await c.cmd('bai 澄觀');
  goto(w, p, 'w-xiuzhen/shaolin');
  await c.cmd('bai 玄慈');
  assert.equal(p.sectInRegion('俠客古道').family, 'shaolin');
  assert.equal(p.sectInRegion('金庸修真錄').family, 'xiuzhen-shaolin');
  assert.equal(p.sectList().length, 2);
  const amb = strip(await c.cmd('betray 少林派 yes'));
  assert.match(amb, /對應到多個師門|請用世界名指定/);
  assert.equal(p.sectList().length, 2, '同名時不亂叛');
  await c.cmd('betray 俠客古道 yes');
  assert.equal(p.sectInRegion('俠客古道'), null);
  assert.equal(p.sectInRegion('金庸修真錄').family, 'xiuzhen-shaolin');
  await c.cmd('betray 金庸修真錄 yes');
  assert.equal(p.sectList().length, 0);
  // 再戰江湖：先拜華山，再換到嵩山
  goto(w, p, 'w-jianghu/zhengqi-hall');
  await c.cmd('bai 寧中則');
  await c.cmd('betray 再戰江湖 yes');
  goto(w, p, 'w-jianghu/entry');
  await c.cmd('bai 樂厚');
  assert.equal(p.sectInRegion('再戰江湖').family, 'songshan');
  assert.equal(p.family, 'songshan');
});

test('betray 別名：all／全部沒加 yes 先要求確認，加上 yes 才叛出全部', async () => {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  goto(w, p, 'capital/training-yard');
  await c.cmd('bai 懷園');
  for (const cmd of ['betray all', 'betray 全部']) {
    const prompt = strip(await c.cmd(cmd));
    assert.match(prompt, /betray .+ yes/, cmd);
    assert.equal(p.sectList().length, 1, `${cmd} 不該直接叛師`);
    assert.equal(p.betrayals, 0, cmd);
  }
  for (const cmd of ['betray all yes', 'betray 全部 yes', 'betray YES']) {
    if (!p.sectList().length) {
      goto(w, p, 'capital/training-yard');
      await c.cmd('bai 懷園');
    }
    assert.equal(p.sectList().length, 1);
    const out = strip(await c.cmd(cmd));
    assert.match(out, /叛出了格利斯騎士團/);
    assert.equal(p.sectList().length, 0, cmd);
    assert.equal(p.family, null);
  }
});

test('skills <玩家> 在對方已拜師後仍正常顯示；皇極門弟子學拳前 performs 就列出本門絕招', async () => {
  const w = makeWorld();
  const a = await newChar(w, 'alpha', '阿甲');
  const b = await newChar(w, 'beta', '阿乙');
  goto(w, a.player, 'capital/training-yard');
  await a.cmd('bai 懷園');
  a.player.skills.force = 10;
  goto(w, b.player, 'capital/training-yard');
  b.player.wiz = 2;
  const view = strip(await b.cmd('skills alpha'));
  assert.doesNotMatch(view, /內部錯誤/);
  assert.match(view, /阿甲的武功|騎士心法/);
  // 皇極門：龍青雲教皇極驚天拳（school: huangji）；未學之前 perform 也要看得到本門絕招
  const c = await newChar(w, 'gamma', '阿丙');
  const p = c.player;
  goto(w, p, 'w-dream/plaza');
  await c.cmd('bai 龍淵');
  assert.equal(p.family, 'huangji');
  assert.ok(w.d.skills.performGuide(p).some((g) => g.skill === 'huangji-fist'), '皇極驚天拳要在本門絕招指引');
  const perf = strip(await c.cmd('perform'));
  assert.match(perf, /驚蟄一擊|皇極毀十方/);
});

test('單機打包檔同步：多區域師門、53 派、四名盟友與新提示', async () => {
  const dist = await fs.readFile(new URL('../dist/fss-mud.html', import.meta.url), 'utf8');
  for (const text of ['SECT_FAMILIES', 'baixiang-force', 'tianjian-force', '最多同時保有', 'families: this.families', 'MAX_ALLIES: 4', 'byTarget', '師門任務・']) {
    assert.ok(dist.includes(text), `打包檔要有 ${text}`);
  }
});

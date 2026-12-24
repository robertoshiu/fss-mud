// v100：修仙新功能完整說明（guide/help 主題）、首次情境提示、aura 跨界橫幅、防呆錯誤文案與新指令形式。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cmd = async (c, line) => {
  await sleep(650);
  return strip(await c.cmd(line));
};

async function setup() {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  w.d.fanren.ensure(p);
  return { w, c, p, F: w.d.fanren, L: w.d.leveling, G: w.d.guide };
}

test('v100 guide／help 九大主題：修仙總覽與各玩法完整關鍵指令', async () => {
  const { w, c, p } = await setup();
  const topics = ['xiuxian', 'linggen', 'bottle', 'fabao', 'deploy', 'pet', 'aura', 'realm', 'ascend'];
  const must = {
    xiuxian: ['guide xiuxian', 'linggen', 'bottle', 'fabao', 'deploy', 'spirit', 'realm', 'ascend', 'help'],
    linggen: ['ask 書中仙 about 靈根', 'ask 書中仙 about 洗脈', 'tainan-market', '純度', '重選'],
    bottle: ['bottle drip', '靈草', 'alchemy', '百年', '千年'],
    fabao: ['fabao temper', 'fabao equip', 'fabao auto', '青竹蜂雲劍', '6 格', '結丹 1', '元嬰 2', '化神 3', '辟邪神雷', '棄天帝'],
    deploy: ['deploy', 'deploy recall', 'avatar mode', '攻伐', '替劫', '3 槽', '五子同心魔', '單一'],
    pet: ['pet summon', 'spirit bind', '出戰', '神識海', '被動'],
    aura: ['realm aura', 'mortal_wuxia', 'xiuzhen_hybrid', 'pili_high_martial', 'mortal_thin', '驚蟄十二變'],
    realm: ['breakthrough', '越級', '458', '665', '986', '1110', 'breakthroughBonus', '+5', '1.5', '2.5'],
    ascend: ['ascend check', 'ascend export', 'ascend verify', 'L987', '小極宮', 'HMAC', 'legacyMarks', '白名單'],
  };
  for (const k of topics) {
    const g = strip(w.d.guide.topic(p, k));
    assert.ok(g.length > 150, `guide ${k} 要有完整內容`);
    for (const s of must[k]) assert.ok(g.includes(s), `guide ${k} 應含 ${s}`);
    const h = strip(await cmd(c, `help ${k}`));
    assert.ok(h.includes(must[k][0]), `help ${k} 應有內容`);
    for (const s of must[k]) assert.ok(h.includes(s), `help ${k} 應含 ${s}`);
  }
  const help = strip(await cmd(c, 'help'));
  assert.ok(help.includes('help xiuxian'), 'help 目錄提及 help xiuxian');
  const pet = strip(w.d.guide.topic(p, 'spirit'));
  assert.ok(pet.includes('神識海') && pet.includes('spirit bind'), 'guide spirit 別名→pet');
});

test('v100 guide 無參仍走既有攻略；未知主題 fallback 並提示 guide xiuxian', async () => {
  const { w, c, p } = await setup();
  const out = await cmd(c, 'guide');
  assert.ok(out.includes('攻略'), 'guide 無參仍輸出一般攻略');
  const unknown = await cmd(c, 'guide 不存在的主題');
  assert.ok(unknown.includes('未知主題') && unknown.includes('guide xiuxian'), '未知主題提示 guide xiuxian');
  assert.ok(unknown.includes('攻略'), '未知主題 fallback 仍給一般攻略');
});

test('v100 realm／realm aura：等級境界、cap、next、breakthroughBonus、跳級摘要與 aura 權限', async () => {
  const { w, c, p } = await setup();
  p.level = 500;
  p.breakthroughBonus = 12;
  p.leapfrogClaimed = { jiedan: ['test/boss'] };
  const out = await cmd(c, 'realm');
  assert.ok(out.includes('L500'), '顯示目前等級');
  assert.ok(out.includes('結丹'), '顯示凡人修仙境界結丹');
  assert.ok(out.includes('L665'), '顯示當前 cap 665');
  assert.ok(out.includes('L666'), '顯示 next 666');
  assert.ok(out.includes('+12%'), '顯示 breakthroughBonus');
  assert.ok(out.includes('test/boss'), '顯示 leapfrogClaimed 摘要');
  assert.ok(out.includes('breakthrough') && out.includes('realm aura'), '提供破境與 aura 提示');
  // 站到 w-xiuzhen：hybrid 可用；站到 w-xiake：mortal_wuxia 封印
  const xz = w.zones.get('w-xiuzhen').rooms[0].id;
  goto(w, p, xz);
  const a = await cmd(c, 'realm aura');
  assert.ok(a.includes('xiuzhen_hybrid') && a.includes('可用'), 'xiuzhen_hybrid 顯示可用');
  assert.ok(a.includes('guide aura'), '提示 guide aura');
  const xk = w.zones.get('w-xiake').rooms[0].id;
  goto(w, p, xk);
  const b = await cmd(c, 'realm aura');
  assert.ok(b.includes('mortal_wuxia') && b.includes('封印'), 'mortal_wuxia 顯示封印');
  assert.ok(b.includes('驚蟄十二變') && b.includes('不可用'), '顯示驚蟄十二變權限');
});

test('v100 ascend check 等於 status；未達資格 export 精確防呆；已完成 story 仍列等級缺項', async () => {
  const { w, c, p, F } = await setup();
  assert.equal(F.ascend(p, 'check'), F.ascend(p, 'status'), 'ascend check 等於 status');
  const out = await cmd(c, 'ascend check');
  assert.ok(out.includes('飛昇玉簡・資格') && out.includes('尚未') && out.includes('987'), 'ascend check 列等級缺項');
  const exp = await cmd(c, 'ascend export');
  assert.ok(exp.includes('【飛昇資格未滿】'), '未達資格【飛昇資格未滿】');
  assert.ok(exp.includes('空間風暴極為狂暴'), '空間風暴文案');
  assert.ok(exp.includes('化神初期（L987+）'), 'L987+ 門檻');
  assert.ok(exp.includes('《小極宮空間裂隙》') && exp.includes('ascend check'), 'story 與 check 提示');
  // 只完成 story、未達等級
  p.quests.linesDone = [...(p.quests.linesDone || []), 'w-fanren-jixiao'];
  p.level = 500;
  const st = F.ascend(p, 'check');
  assert.ok(st.includes('小極宮空間裂隙》已完成'), 'story 完成狀態顯示');
  assert.ok(st.includes('等級 500/987'), '仍缺等級');
  // 達等級、未完成 story
  p.quests.linesDone = [];
  p.level = 987;
  const st2 = F.ascend(p, 'check');
  assert.ok(st2.includes('等級：987 / 987'), '等級達標');
  assert.ok(st2.includes('未完成《小極宮空間裂隙》'), '仍缺 story');
});

test('v100 pet summon、spirit bind 1/2、第 3 位與出戰寵拒絕、unbind；與 pet sea 共用', async () => {
  const { w, c, p, F } = await setup();
  goto(w, p, 'w-fanren-human/tainan-market');
  const s = await cmd(c, 'pet summon 啼魂獸');
  assert.ok(s.includes('出戰靈獸已設為【啼魂獸】'), 'pet summon 等於 pet <名>');
  assert.equal(p.fanren.pets.active, '啼魂獸');
  const b1 = await cmd(c, 'spirit bind 1 養魂木殘靈');
  assert.ok(b1.includes('第 1 位') && b1.includes('養魂木殘靈'), 'bind 第 1 位');
  const b2 = await cmd(c, 'spirit bind 2 大衍神君神念碎片');
  assert.ok(b2.includes('第 2 位') && b2.includes('大衍神君神念碎片'), 'bind 第 2 位');
  assert.deepEqual(p.fanren.pets.sea, ['養魂木殘靈', '大衍神君神念碎片']);
  const b3 = await cmd(c, 'spirit bind 2 玄骨殘魂');
  assert.ok(/已滿|第 3 位|拒/.test(b3), '第 3 位寄宿被拒');
  assert.equal(p.fanren.pets.sea.length, 2, '神識海仍為 2 位');
  const bad = await cmd(c, 'spirit bind 1 啼魂獸');
  assert.ok(bad.includes('出戰靈獸') && bad.includes('不能放入神識海'), '出戰寵不可放入神識海');
  assert.equal(p.fanren.pets.sea.length, 2);
  const show = await cmd(c, 'spirit');
  assert.ok(show.includes('神識海（2/2）') && show.includes('啼魂獸'), 'spirit 顯示出戰與寄宿');
  // pet sea 與 spirit bind 共用同一份：卸下後用 pet sea 可再加入
  await cmd(c, 'spirit unbind 1');
  assert.deepEqual(p.fanren.pets.sea, ['大衍神君神念碎片'], 'unbind 1 後剩第 2 位');
  const ps = await cmd(c, 'pet sea 玄骨殘魂');
  assert.ok(ps.includes('玄骨殘魂') && p.fanren.pets.sea.includes('玄骨殘魂'), 'pet sea 相容');
  const all = await cmd(c, 'spirit unbind all');
  assert.ok(all.includes('0/2') && p.fanren.pets.sea.length === 0, 'spirit unbind all 清空');
});

test('v100 avatar mode 攻伐／替劫；deploy mode 亦可；3 槽與既有行為不變', async () => {
  const { w, c, p, F } = await setup();
  assert.equal(p.fanren.avatarMode, '攻伐', '預設攻伐');
  goto(w, p, 'w-fanren-human/tainan-market');
  const out = await cmd(c, 'avatar mode 替劫');
  assert.ok(out.includes('替劫') && p.fanren.avatarMode === '替劫', 'avatar mode 設定替劫');
  const show = await cmd(c, 'avatar');
  assert.ok(show.includes('目前模式：替劫') && show.includes('第 3 槽'), 'avatar 顯示三槽與模式');
  const d = await cmd(c, 'deploy mode 攻伐');
  assert.ok(d.includes('攻伐') && p.fanren.avatarMode === '攻伐', 'deploy mode 設定攻伐');
  await cmd(c, 'deploy 1 天煞魔屍');
  assert.equal(p.fanren.slots[0]?.name, '天煞魔屍', '部署仍正常');
  const dup = await cmd(c, 'deploy 2 天煞魔屍');
  assert.ok(dup.includes('【槽位衝突】') && dup.includes('槽位 1') && dup.includes('天煞魔屍'), '重複部署回槽位衝突');
  const nounit = await cmd(c, 'deploy 1');
  assert.ok(nounit.includes('可部署傀儡') || nounit.includes('可選'), 'deploy 1 無 unit 顯示清單');
});

test('v100 fabao equip 指定槽位／替換／不重複；auto 順序（名稱與槽位）；未持有提示地點與 guide fabao', async () => {
  const { w, c, p, F } = await setup();
  goto(w, p, 'w-fanren-human/tainan-market');
  // 未持有時防呆
  const miss = await cmd(c, 'fabao equip 1 虛天鼎');
  assert.ok(miss.includes('尚未持有或解鎖'), '未持有提示');
  assert.ok(miss.includes('虛天殿寶光閣') && miss.includes('風希') && miss.includes('guide fabao'), '提示可取得地點與 guide fabao');
  // 解鎖六件
  for (const nm of ['虛天鼎', '風雷翅', '元磁神山', '乾藍冰焰', '山河珠', '平天尺']) F.unlockTreasure(p, nm);
  const e1 = await cmd(c, 'fabao equip 1 虛天鼎');
  assert.ok(e1.includes('虛天鼎') && e1.includes('第 1 格'), '指定槽位 1');
  const e2 = await cmd(c, 'fabao equip 2 風雷翅');
  assert.ok(e2.includes('風雷翅') && e2.includes('第 2 格'), '指定槽位 2');
  assert.deepEqual(p.fanren.fabao.wheel.slice(0, 2), ['虛天鼎', '風雷翅']);
  const dup = await cmd(c, 'fabao equip 3 虛天鼎');
  assert.ok(dup.includes('已在法寶輪盤中'), '不重複同一法寶');
  assert.equal(p.fanren.fabao.wheel.length, 2);
  const rep = await cmd(c, 'fabao equip 2 元磁神山');
  assert.ok(rep.includes('第 2 格') && rep.includes('替換下風雷翅'), '佔用槽位替換');
  assert.deepEqual(p.fanren.fabao.wheel.slice(0, 2), ['虛天鼎', '元磁神山']);
  const auto1 = await cmd(c, 'fabao auto 虛天鼎,風雷翅,不存在');
  assert.ok(auto1.includes('虛天鼎 → 風雷翅') && auto1.includes('不存在'), 'auto 名稱順序與略過不存在');
  assert.deepEqual(p.fanren.fabao.autoOrder, ['虛天鼎', '風雷翅']);
  const auto2 = await cmd(c, 'fabao auto 1,2');
  assert.deepEqual(p.fanren.fabao.autoOrder, ['虛天鼎', '元磁神山'], 'auto 槽位順序');
  const show = await cmd(c, 'fabao');
  assert.ok(show.includes('autoOrder：虛天鼎 → 元磁神山'), 'fabao 顯示 autoOrder');
});

test('v100 bottle drip 靈草／千年／100／1000 皆可；alchemy 仍可用', async () => {
  const { w, c, p, F } = await setup();
  goto(w, p, 'w-fanren-human/tainan-market');
  F.ensure(p);
  F.grantItem(p, 'lingcao', 4);
  p.fanren.bottle.liquid = 10;
  p.fanren.bottle.lastPulse = w.pulses;
  const a = await cmd(c, 'bottle drip 靈草');
  assert.ok(a.includes('百年靈草'), 'bottle drip 靈草→百年');
  assert.equal(F.countItem(p, 'lingcao-100'), 1, '百年靈草 +1');
  const b = await cmd(c, 'bottle drip 千年');
  assert.ok(b.includes('千年靈草'), 'bottle drip 千年→千年');
  assert.equal(F.countItem(p, 'lingcao-1000'), 1);
  const d = await cmd(c, 'bottle drip 100');
  assert.ok(d.includes('百年靈草'), '保留 drip 100');
  const e = await cmd(c, 'bottle drip 1000');
  assert.ok(e.includes('千年靈草'), '保留 drip 1000');
  assert.equal(F.countItem(p, 'lingcao'), 0, '四株靈草已用完');
  const rec = await cmd(c, 'alchemy');
  assert.ok(rec.includes('丹方') && rec.includes('zhuji-dan'), 'alchemy 仍可用');
});

test('v100 首次情境提示：tainan-market／penglai 觸發 linggen；tainan 觸發 bottle；一次性與 hints off', async () => {
  const { w, p, G } = await setup();
  goto(w, p, 'w-fanren-human/tainan-market');
  assert.ok(p.hintsSeen.includes('xiuxian_linggen'), 'tainan 觸發 linggen 提示');
  assert.ok(p.hintsSeen.includes('xiuxian_bottle'), 'tainan 觸發 bottle 提示');
  const count = p.hintsSeen.length;
  // guide/help 重看不影響 hintsSeen
  G.topic(p, 'linggen');
  G.topic(p, 'bottle');
  assert.equal(p.hintsSeen.length, count, 'guide 重看不再重複提示');
  goto(w, p, 'w-fanren-human/tainan-market');
  assert.equal(p.hintsSeen.length, count, '同房間再進入不重複提示');
  // penglai 對尚未觸發者仍觸發 linggen
  const c2 = await newChar(w, 'testerb', '測試二');
  const p2 = c2.player;
  w.d.fanren.ensure(p2);
  goto(w, p2, 'w-xiuzhen/penglai');
  assert.ok(p2.hintsSeen.includes('xiuxian_linggen'), 'penglai（醉仙亭）觸發 linggen');
  // hints off
  const c3 = await newChar(w, 'testerc', '測試三');
  const p3 = c3.player;
  p3.settings.hints = false;
  assert.deepEqual(w.d.guide.checkHints(p3), [], 'hints off 不發提示');
  p3.level = 450;
  w.d.guide.hint(p3, 'xiuxian_realm');
  assert.ok(!p3.hintsSeen?.includes('xiuxian_realm'), 'hints off 直接 hint 也不記錄');
});

test('v100 首次提示：fabao equip／deploy／spirit bind／realm L450／ascend L987／story', async () => {
  const { w, c, p, F, G } = await setup();
  goto(w, p, 'w-fanren-human/tainan-market');
  await cmd(c, 'deploy 1 天煞魔屍');
  assert.ok(p.hintsSeen.includes('xiuxian_deploy'), 'deploy 成功觸發 deploy 提示');
  F.unlockTreasure(p, '虛天鼎');
  await cmd(c, 'fabao equip 1 虛天鼎');
  assert.ok(p.hintsSeen.includes('xiuxian_fabao'), 'fabao equip 成功觸發 fabao 提示');
  await cmd(c, 'spirit bind 1 養魂木殘靈');
  assert.ok(p.hintsSeen.includes('xiuxian_pet'), 'spirit bind 成功觸發 pet 提示');
  // realm：L450
  const c2 = await newChar(w, 'testerb', '測試二');
  const p2 = c2.player;
  w.d.fanren.ensure(p2);
  p2.level = 450;
  const fired = G.checkHints(p2);
  assert.ok(fired.includes('xiuxian_realm') && p2.hintsSeen.includes('xiuxian_realm'), 'L450 觸發 realm 提示');
  assert.ok(strip(p2.lastTell || '').length >= 0);
  // ascend：L987
  const c3 = await newChar(w, 'testerc', '測試三');
  const p3 = c3.player;
  w.d.fanren.ensure(p3);
  p3.level = 987;
  const fired3 = G.checkHints(p3);
  assert.ok(fired3.includes('xiuxian_ascend') && p3.hintsSeen.includes('xiuxian_ascend'), 'L987 觸發 ascend 提示');
  // 只完成 story 亦觸發
  const c4 = await newChar(w, 'testerd', '測試四');
  const p4 = c4.player;
  w.d.fanren.ensure(p4);
  p4.quests.linesDone = ['w-fanren-jixiao'];
  G.checkHints(p4);
  assert.ok(p4.hintsSeen.includes('xiuxian_ascend'), '完成小極宮 story 觸發 ascend 提示');
  // guide.hint 一次性
  const c5 = await newChar(w, 'testere', '測試五');
  const p5 = c5.player;
  G.hint(p5, 'xiuxian_realm');
  assert.ok(p5.hintsSeen.includes('xiuxian_realm'));
  G.hint(p5, 'xiuxian_realm');
  assert.equal(p5.hintsSeen.filter((k) => k === 'xiuxian_realm').length, 1, 'hint 只出現一次');
});

test('v100 aura 跨界橫幅：w-xiake→w-xiuzhen→w-pili→w-fanren-human，各不同 aura 顯示；同 aura 不重複', async () => {
  const { w, c, p } = await setup();
  const xkRooms = w.zones.get('w-xiake').rooms;
  const xzRooms = w.zones.get('w-xiuzhen').rooms;
  const plRooms = w.zones.get('w-pili').rooms;
  // 新手看不到靈氣橫幅（60 級以後、有修仙物件或進凡人界才顯示）
  c.clear();
  goto(w, p, xkRooms[2].id);
  assert.ok(!strip(c.text()).includes('【此界靈氣微弱】'), '新手不顯示');
  p.lastAura = null;
  p.level = 100;
  c.clear();
  goto(w, p, xkRooms[0].id);
  let out = strip(c.text());
  assert.ok(out.includes('【此界靈氣微弱】') && out.includes('純武俠招式'), 'mortal_wuxia 橫幅');
  assert.equal(p.lastAura, 'mortal_wuxia');
  c.clear();
  goto(w, p, xkRooms[1].id);
  out = strip(c.text());
  assert.ok(!out.includes('【此界靈氣微弱】'), '同 aura 不同 zone 不重複橫幅');
  c.clear();
  goto(w, p, xzRooms[0].id);
  out = strip(c.text());
  assert.ok(out.includes('【丹武／高武靈氣界】') && out.includes('全面互通'), 'xiuzhen_hybrid 橫幅');
  assert.equal(p.lastAura, 'xiuzhen_hybrid');
  c.clear();
  goto(w, p, plRooms[0].id);
  out = strip(c.text());
  assert.ok(out.includes('【丹武／高武靈氣界】') && out.includes('苦境高武先天'), 'pili_high_martial 橫幅');
  assert.equal(p.lastAura, 'pili_high_martial');
  c.clear();
  goto(w, p, 'w-fanren-human/tainan-market');
  out = strip(c.text());
  assert.ok(out.includes('【凡人修仙人界】') && out.includes('驚蟄十二變'), 'mortal_thin 橫幅');
  assert.equal(p.lastAura, 'mortal_thin');
});

test('v100 防呆：純武俠 fabao／deploy 文案含 zoneName 與 guide aura；linggen 亦同', async () => {
  const { w, c, p } = await setup();
  const room = w.zones.get('w-xiake').rooms[0];
  goto(w, p, room.id);
  const out = await cmd(c, 'fabao');
  assert.ok(out.includes('此界（') && out.includes('天地元氣稀薄'), '含此界（zoneName）天地元氣稀薄');
  assert.ok(out.includes('金庸修真錄') && out.includes('苦境武林') && out.includes('凡人人界'), '提示三去處');
  assert.ok(out.includes('guide aura'), '提示 guide aura');
  assert.ok(out.includes('法寶輪盤') && out.includes('高階傀儡'), '提及法寶與傀儡');
  const dep = await cmd(c, 'deploy 1 天煞魔屍');
  assert.ok(dep.includes('此界（') && dep.includes('guide aura'), 'deploy 同じ防呆');
  const lg = await cmd(c, 'linggen test');
  assert.ok(lg.includes('此界（') && lg.includes('guide aura'), 'linggen 共用防呆');
});

test('v100 越級低占比防呆：<30% 回 reason low_share 並提示；不跳級、不加越級等級', async () => {
  const { w, c, p, L } = await setup();
  p.level = 100;
  p.leapfrogClaimed = {};
  p.breakthroughBonus = 0;
  c.clear();
  const r = L.onEnemyDefeated(p, { protoId: 'test/low', name: '低占比強敵', level: 130 }, 0.25);
  const out = strip(c.text());
  assert.equal(r.leaped, false, '低占比不跳級');
  assert.equal(r.reason, 'low_share', 'reason low_share');
  assert.equal(p.level, 100, '等級不變');
  assert.ok(out.includes('【未觸發越級頓悟】'), '低占比提示標題');
  assert.ok(out.includes('低占比強敵') && out.includes('25%') && out.includes('30%'), '含敵人、占比、門檻');
  assert.ok(out.includes('常規戰鬥經驗'), '說明僅結算常規經驗');
});

test('v100 瓶頸鎖頂防呆：越級與百分比推進訊息含【大境界瓶頸鎖頂】／realm／breakthrough／bonus', async () => {
  const { w, c, p, L } = await setup();
  p.level = 450;
  p.leapfrogClaimed = {};
  p.breakthroughBonus = 0;
  c.clear();
  const r = L.onEnemyDefeated(p, { protoId: 'test/cap', name: '瓶頸強敵', level: 520 }, 1);
  let out = strip(c.text());
  assert.equal(r.leaped, true);
  assert.equal(r.capped, true, '越級鎖頂');
  assert.equal(p.level, 458, '鎖在結丹前 cap 458');
  assert.equal(p.breakthroughBonus, 2, '溢出 1 級轉 2% 契機');
  assert.ok(out.includes('【大境界瓶頸鎖頂】'), '越級鎖頂標題');
  assert.ok(out.includes('L458') && out.includes('+2%'), '含 cap 與 bonus');
  assert.ok(out.includes('realm') && out.includes('breakthrough'), '提示 realm／breakthrough');
  p.level = 650;
  p.breakthroughBonus = 0;
  c.clear();
  const r2 = L.advanceRealmPercent(p, 0.2);
  out = strip(c.text());
  assert.equal(r2.capped, true, '百分比推進鎖頂');
  assert.equal(p.level, 665, '鎖在結丹 cap 665');
  assert.ok(out.includes('【大境界瓶頸鎖頂】') && out.includes('L665'), '百分比鎖頂訊息');
  assert.ok(out.includes('realm') && out.includes('breakthrough'), '百分比鎖頂提示');
});

test('v100 人界嘗試驚蟄十二變：tryJingzhe／jingzhe 指令【靈氣不足】文案；spirit_rich 才成功', async () => {
  const { w, c, p, F } = await setup();
  goto(w, p, 'w-fanren-human/tainan-market');
  assert.equal(F.canJingzheTransform(p), false, '人界不可完整變身');
  const out = await cmd(c, 'jingzhe');
  assert.ok(out.includes('【靈氣不足】'), '【靈氣不足】');
  assert.ok(out.includes('真靈古羽') && out.includes('精血'), '真靈古羽／精血');
  assert.ok(out.includes('飛昇獨立靈界') && out.includes('自動解鎖變身'), '飛昇後解鎖');
  const direct = F.tryJingzhe(p);
  assert.ok(direct.includes('【靈氣不足】'), 'daemon tryJingzhe');
  const orig = F.canJingzheTransform;
  F.canJingzheTransform = () => true;
  try {
    const ok = F.tryJingzhe(p);
    assert.ok(ok.includes('靈界淨土') && ok.includes('解鎖'), 'spirit_rich 才允許');
  } finally {
    F.canJingzheTransform = orig;
  }
  // fanren jingzhe 子指令亦可
  const sub = await cmd(c, 'fanren jingzhe');
  assert.ok(sub.includes('【靈氣不足】'), 'fanren jingzhe 子指令');
});

test('v100 取得法寶／傀儡／靈獸提示一次性；guide.checkHints 可由狀態反推', async () => {
  const { w, p, F, G } = await setup();
  F.ensure(p);
  p.fanren.slots[0] = { unit: 'tiansha-moshi', id: 'tiansha-moshi', name: '天煞魔屍', hp: 6000, maxHp: 6000 };
  p.fanren.fabao.owned.push('xutian-ding');
  p.fanren.pets.sea = ['養魂木殘靈'];
  const fired = G.checkHints(p);
  for (const k of ['xiuxian_deploy', 'xiuxian_fabao', 'xiuxian_pet']) assert.ok(fired.includes(k), `checkHints 補發 ${k}`);
  const again = G.checkHints(p);
  assert.deepEqual(again, [], '已提示過不再重複');
});

test('v100 world.validate()==[] 且新功能不破壞既有世界資料（898 房／124 story／93 duel／222 sims）', async () => {
  const { w } = await setup();
  assert.deepEqual(w.validate(), []);
  assert.equal(w.rooms.size, 898);
  assert.equal(w.d.story.lines.size, 124);
  assert.equal(w.d.sim.all().length, 222);
  const duels = [...w.d.story.lines.values()].flatMap((l) => l.steps).filter((s) => s.goal?.type === 'duel').length;
  assert.equal(duels, 93);
});

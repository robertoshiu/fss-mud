import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const strip = (t) => t.replace(/\{[A-Z]+\}/g, '');

test('鹿鼎記：韋小寶的職務組織、七位夫人與主要人物都在、走得到', () => {
  const w = makeWorld();
  const seen = new Set(['w-xiake/entry']);
  const queue = ['w-xiake/entry'];
  while (queue.length) {
    const r = w.room(queue.shift());
    for (const to of Object.values(r.exits)) if (to.startsWith('w-xiake/') && !seen.has(to)) seen.add(to), queue.push(to);
  }
  for (const id of ['jingshi-road', 'beijing-gate', 'qingmu-hall', 'mu-yard', 'aobai-mansion', 'xiaoqi-camp', 'zijin-gate', 'shangshu-room', 'shangshan', 'cining-palace', 'jianning-hall', 'wutai-road', 'qingliang-temple', 'wangwu-path', 'zhuang-manor', 'banruo-hall', 'kunming-road', 'pingxi-mansion', 'sansheng-an', 'tongchi-isle', 'yanping-palace', 'shanhai-pass', 'yakesa', 'luosha-court', 'luding-mountain']) {
    assert.ok(seen.has(`w-xiake/${id}`), `${id} 走得到`);
  }
  const names = new Set([...w.protos.values()].filter((p) => p.kind === 'npc' && p.zone === 'w-xiake').map((p) => p.name));
  for (const n of ['韋小寶', '雙兒', '阿珂', '建寧公主', '方怡', '沐劍屏', '曾柔', '蘇荃', '蘇菲亞', '康熙', '陳近南', '海大富', '鰲拜', '假太后', '九難', '吳三桂', '吳應熊', '陳圓圓', '李自成', '茅十八', '多隆', '索額圖', '瘦頭陀', '陸高軒', '鄭克塽', '馮錫範', '沐劍聲', '柳大洪', '徐天川', '行癡', '澄觀']) {
    assert.ok(names.has(n), n);
  }
});

async function setup() {
  const w = makeWorld();
  const c = await newChar(w);
  const p = c.player;
  w.d.story.ensure(p);
  const kill = (id) => {
    const npc = w.clone(`w-xiake/${id}`);
    npc.moveTo(p.room());
    w.d.combat.die(npc, p);
  };
  return { w, c, p, kill };
}

test('六條支線走得完，每一步都提示去哪裡找誰，稱號是韋小寶當過的職務', async () => {
  const { w, c, p, kill } = await setup();
  // 測試一口氣送很多指令：清掉防洗頻的計數（一秒超過 20 個指令會被擋）
  const ask = async (room, cmd) => { if (p.session) p.session.cmdTimes = []; goto(w, p, `w-xiake/${room}`); await c.cmd(cmd); };
  // 小桂子
  await ask('tavern', 'ask 茅十八 about 北京');
  assert.match(strip(await c.cmd('quest')), /去哪裡：海大富在「尚膳監」/);
  await ask('shangshan', 'ask 海大富 about 小桂子');
  await ask('shangshu-room', 'ask 康熙 about 小桂子');
  kill('aobai');
  await ask('shangshu-room', 'ask 康熙 about 鰲拜');
  assert.ok(p.titles.includes('御前侍衛副總管'));
  // 天地會青木堂
  await ask('qingmu-hall', 'ask 陳近南 about 天地會');
  await ask('tianqiao', 'ask 徐天川 about 青木堂');
  await ask('mu-yard', 'ask 沐劍聲 about 吳三桂');
  kill('wu-yingxiong');
  kill('wu-sangui');
  await ask('qingmu-hall', 'ask 陳近南 about 復命');
  assert.ok(p.titles.includes('青木堂香主'));
  // 四十二章經
  await ask('lichun', 'ask 韋小寶 about 四十二章經');
  kill('mao-dongzhu');
  for (let i = 0; i < 3; i++) w.clone('w-xiake/sishier-sutra').moveTo(p);
  w.d.story.onGet(p);
  goto(w, p, 'w-xiake/luding-mountain');
  await c.cmd('give 四十二章經 to 守山人');
  assert.ok(p.titles.includes('鹿鼎山尋寶人'));
  // 神龍教白龍使
  // route-fixes（設計書 §3）：問蘇荃→沙灘胖瘦頭陀→神龍殿洪安通；陸高軒與蘇荃移到安全前哨 sea-route。
  await ask('sea-route', 'ask 陸高軒 about 白龍使');
  await ask('sea-route', 'ask 蘇荃 about 白龍使');
  kill('shou-toutuo');
  kill('hong-antong');
  assert.ok(p.titles.includes('白龍使'));
  // 韋家七美
  await ask('zhuang-manor', 'ask 雙兒 about 七美');
  for (const [room, who] of [['zhuang-manor', '雙兒'], ['jianning-hall', '建寧公主'], ['mu-yard', '方怡'], ['mu-yard', '沐劍屏'], ['wangwu-path', '曾柔'], ['wutai-road', '阿珂'], ['sea-route', '蘇荃']]) {
    await ask(room, `ask ${who} about 韋小寶`);
  }
  await ask('lichun', 'ask 韋小寶 about 七美');
  assert.ok(p.titles.includes('韋府上賓'));
  // 雅克薩
  await ask('shangshu-room', 'ask 康熙 about 羅剎');
  for (let i = 0; i < 3; i++) kill('luosha-soldier');
  kill('luosha-general');
  await ask('luosha-court', 'ask 蘇菲亞 about 和議');
  await ask('shangshu-room', 'ask 康熙 about 凱旋');
  assert.ok(p.titles.includes('撫遠大將軍'));
});

test('情報：查得到鰲拜府的寶匕首、寶衣與四十二章經從哪裡來', async () => {
  const { w, c, p } = await setup();
  goto(w, p, 'w-xiake/entry');
  const t = strip(await c.cmd('intel 寶衣'));
  assert.match(t, /烏金絲護身寶衣：鰲拜/);
  assert.match(strip(await c.cmd('intel 四十二章經')), /假太后[\s\S]*慈寧宮/);
  assert.match(strip(await c.cmd('intel 秘笈')), /武功秘笈與書/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { makeWorld, newChar, goto } from './helpers.js';
import { Player } from '../core/entity.js';
import { SLOT_NAMES } from '../core/daemons/move.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

test('飾品欄加一格：可同時佩戴兩件飾品，第三件被拒；卸下、背包 UI、存檔都支援飾品二', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'charmuser', '測試者');
  const p = c.player;
  for (const id of ['capital/knight-charm', 'capital/mage-charm', 'capital/mercenary-charm']) w.clone(id).moveTo(p);
  const byId = (id) => p.inv.find((it) => it.protoId === id);
  const a = byId('capital/knight-charm');
  const b = byId('capital/mage-charm');
  const d = byId('capital/mercenary-charm');
  assert.ok(a && b && d, '三件飾品都在背包');

  // 第一件 → 飾品一；第二件 → 飾品二。
  c.clear();
  await c.cmd(`wear ${a.name}`);
  await c.cmd(`wear ${b.name}`);
  assert.equal(p.equip.accessory, a, '第一件飾品放在飾品一');
  assert.equal(p.equip.accessory2, b, '第二件飾品放在飾品二');
  assert.equal(a.equipped, 'accessory');
  assert.equal(b.equipped, 'accessory2');

  // 第三件：兩格都滿，拒絕並保持原樣。
  c.clear();
  const full = strip(await c.cmd(`wear ${d.name}`));
  assert.match(full, /兩件飾品/, '第三件飾品要提示兩格已滿');
  assert.equal(d.equipped, null);
  assert.equal(p.equip.accessory, a);
  assert.equal(p.equip.accessory2, b);

  // 背包 UI：兩件都顯示已裝備，且分屬飾品一／飾品二。
  const inv = w.d.ui.inv(p);
  const uiA = inv.items.find((it) => it.name === a.name);
  const uiB = inv.items.find((it) => it.name === b.name);
  assert.equal(uiA.slot, 'accessory');
  assert.equal(uiA.equipped, true);
  assert.equal(uiB.slot, 'accessory2');
  assert.equal(uiB.equipped, true);
  assert.equal(uiB.actions.includes('remove'), true, '飾品二可從背包卸下');
  assert.equal(SLOT_NAMES.accessory2, '飾品二');
  assert.equal(SLOT_NAMES.accessory, '飾品一');

  // 存檔：兩件飾品都記錄 eq；讀檔後飾品二仍在原位。
  const json = JSON.parse(JSON.stringify(p.toJSON()));
  const eqs = json.inventory.filter((it) => it.eq).map((it) => it.eq).sort();
  assert.deepEqual(eqs.filter((x) => x.startsWith('accessory')), ['accessory', 'accessory2'], '存檔記錄飾品一與飾品二');
  const loaded = Player.fromJSON(w, json);
  assert.equal(loaded.equip.accessory?.name, a.name);
  assert.equal(loaded.equip.accessory2?.name, b.name);
  assert.equal(loaded.equip.accessory2?.equipped, 'accessory2');

  // 卸下飾品二後，下一件飾品補進飾品二。
  await c.cmd(`remove ${b.name}`);
  assert.equal(p.equip.accessory, a);
  assert.equal(p.equip.accessory2, undefined);
  await c.cmd(`wear ${d.name}`);
  assert.equal(p.equip.accessory2, d, '空出的飾品二由下一件補上');

  // remove all → wear all：兩件自動上身，第三件留在背包。
  await c.cmd('remove all');
  assert.equal(Object.keys(p.equip).length, 0);
  await c.cmd('wear all');
  assert.ok(p.equip.accessory && p.equip.accessory2, 'wear all 會戴滿兩格飾品');
  assert.notEqual(p.equip.accessory.protoId, p.equip.accessory2.protoId, '兩格可戴不同飾品');
  const left = p.inv.filter((it) => it.armor?.slot === 'accessory' && !it.equipped);
  assert.equal(left.length, 1, '第三件飾品留在背包');

  // 網頁端也要有飾品二的排序、名稱與資料。
  const client = await fs.readFile(new URL('../web/client.js', import.meta.url), 'utf8');
  const dist = await fs.readFile(new URL('../dist/fss-mud.html', import.meta.url), 'utf8');
  for (const src of [client, dist]) {
    assert.match(src, /'accessory2'/);
    assert.match(src, /飾品二/);
  }
});

test('戰鬥與武功面板的絕招用「招式類別」頁籤選擇；快捷列只顯示選中類別', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'tabtester', '測試者');
  const p = c.player;
  p.exp = 5_000_000;
  for (const k of ['force', 'sword', 'unarmed', 'parry', 'dodge']) p.skills[k] = 120;
  p.skills['starlight-sword'] = 120; // 劍法
  p.skills['xianglong-zhang'] = 120; // 拳腳
  w.clone('common/steel-sword').moveTo(p);
  await c.cmd('wield 精鋼劍');

  // 後端提供 cat，讓前端可以依類別分頁。
  const moves = w.d.skills.performStatus(p);
  assert.ok(moves.length >= 2, '有多個絕招');
  const cats = [...new Set(moves.map((m) => m.cat))];
  assert.ok(cats.includes('sword'), '有劍法類絕招');
  assert.ok(cats.includes('unarmed'), '有拳腳類絕招');
  for (const m of moves) assert.equal(m.key.split('.')[0], m.cat, `${m.name} 的 key 與 cat 一致`);

  // 前端：戰鬥快捷列有類別頁籤（role=tab、data-pcat），只渲染所選類別；武功面板也有絕招類別頁籤。
  const client = await fs.readFile(new URL('../web/client.js', import.meta.url), 'utf8');
  const html = await fs.readFile(new URL('../web/client.html', import.meta.url), 'utf8');
  const css = await fs.readFile(new URL('../web/client.css', import.meta.url), 'utf8');
  const dist = await fs.readFile(new URL('../dist/fss-mud.html', import.meta.url), 'utf8');
  assert.match(html, /class="combat-ctrl"/, '戰鬥列上層基礎控制容器');
  assert.match(html, /id="perform-tabs"[^>]*role="tablist"/, '戰鬥列有招式類別頁籤容器');
  assert.match(css, /\.combat-ctrl\s*\{/, '戰鬥列上層容器樣式');
  assert.match(css, /\.perform-chips\s*\{[^}]*flex-wrap:\s*wrap[^}]*max-height:\s*108px/s, '招式列改為多行折行與最大高度捲動');
  assert.match(css, /\.perform-tabs/, '招式類別頁籤樣式');
  assert.match(dist, /class="combat-ctrl"/, '打包檔包含兩層戰鬥列');
  for (const src of [client, dist]) {
    assert.match(src, /perform-tabs/, '客戶端／打包檔有戰鬥絕招類別頁籤');
    assert.match(src, /role="tab"/, '頁籤有 role=tab');
    assert.match(src, /aria-selected/, '頁籤有 aria-selected');
    assert.match(src, /data-pcat=/, '頁籤帶類別資料');
    assert.match(src, /perfCatOf\(p\) === performCat/, '戰鬥快捷列只顯示選中類別');
    assert.match(src, /perfCatOf\(p\) === skillPerfCat/, '武功面板只顯示選中類別');
    assert.match(src, /perfCategories/, '類別依招式類別歸類');
    assert.match(src, /skillPerfCat/, '武功面板有獨立的類別狀態');
    assert.match(src, /絕招類別/, '有絕招類別標籤');
  }
});

test('洪七公等級和郭靖相同（皆 340 級）；文件與範例不再把洪七公當低階師父', async () => {
  const w = makeWorld();
  const hong = w.protos.get('w-xiake/hong-qigong');
  const guo = w.protos.get('w-xiake/guojing');
  assert.ok(hong && guo);
  assert.equal(hong.level, 340);
  assert.equal(guo.level, 340);
  assert.equal(hong.level, guo.level, '洪七公與郭靖同等級');
  assert.equal(w.d.skills.power(hong), w.d.skills.power(guo), '兩人實力同級');
  assert.ok(hong.master && hong.master.family === 'gaibang', '洪七公仍是丐幫師父');
  // 低於 80 的師父另有其人（查猛 60）；洪七公不是低階師父的範例。
  assert.equal(w.protos.get('w-fengyun/porter').level, 60);
  for (const rel of ['README.md', 'docs/content-schema.md', 'core/content/help.js']) {
    const text = await fs.readFile(new URL(`../${rel}`, import.meta.url), 'utf8');
    assert.doesNotMatch(text, /60 級洪七公|60 級師門師父洪七公|60 級師父洪七公/, `${rel} 不可再寫 60 級洪七公`);
  }
});

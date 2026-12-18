// 師門原作描述、對白與詩號：56 派門派簡介、43 派師門問答、11 位新師父的人物設定、
// 全部 58 位師父的詩號，以及 help family 與實際 ask / look 的呈現。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { FAMILIES } from '../core/realms.js';
import { SECT_FAMILIES, SECT_MASTERS } from '../core/content/sects.js';
import { FAMILY_DESC, SECT_LORE, NEW_NPC_LORE } from '../core/content/sect-lore.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

test('56 派都有原作向門派簡介；43 個新門派有師門問答；11 位新師父有描述、對白與問答', () => {
  const w = makeWorld();
  assert.equal(Object.keys(FAMILIES).length, 97);
  assert.equal(Object.keys(FAMILY_DESC).length, 97, '97 派門派簡介齊全');
  assert.deepEqual(new Set(Object.keys(FAMILY_DESC)), new Set(Object.keys(FAMILIES)));
  for (const [id, family] of Object.entries(FAMILIES)) {
    assert.ok(family.desc?.length >= 8, `${id} 的門派簡介已寫進 FAMILIES.desc`);
    assert.equal(family.desc, FAMILY_DESC[id], `${id} 的簡介與 FAMILY_DESC 一致`);
  }

  assert.equal(Object.keys(SECT_FAMILIES).length, 84);
  const legacySectFams = Object.keys(SECT_FAMILIES).filter((id) => FAMILIES[id].world !== '凡人修仙・人界篇');
  assert.equal(Object.keys(SECT_LORE).length, 84, '84 個新門派都有師門問答');
  for (const id of legacySectFams) {
    const lore = SECT_LORE[id];
    assert.ok(lore?.ask && Object.keys(lore.ask).length >= 1, `${id} 有 ask`);
    for (const [key, text] of Object.entries(lore.ask)) {
      assert.ok(key.includes('師門') || key.includes('本門') || key.includes('門派'), `${id} 的 ask key 與師門有關：${key}`);
      assert.ok(typeof text === 'string' && text.length >= 12, `${id} 的 ${key} 回答夠長`);
    }
    assert.ok(Array.isArray(lore.chat) && lore.chat.length >= 1, `${id} 有對白`);
  }

  const newIds = SECT_MASTERS.filter((s) => s.newNpc).map((s) => {
    const zoneId = s.room.split('/')[0];
    return `${zoneId}/${s.newNpc.key}`;
  });
  assert.equal(newIds.length, 44, '78 門派擴充後共 44 位新 NPC 入門師父（原 22＋新門派 22 位）');
  // 新增的 rank1 入門師父（RANK2_PLAN）至少要有描述、對白、拜師問答；舊 11 位另有完整 NEW_NPC_LORE。
  for (const npcId of newIds) {
    const proto = w.protos.get(npcId);
    assert.ok(proto, `${npcId} 存在`);
    assert.ok(proto.desc?.length >= 20, `${npcId} 有完整描述`);
    assert.ok(proto.chat?.lines?.length >= 1, `${npcId} 有對白`);
    assert.ok(proto.ask?.['拜師|入門|加入'], `${npcId} 有通用拜師問答`);
  }
  for (const [npcId, lore] of Object.entries(NEW_NPC_LORE)) {
    const proto = w.protos.get(npcId);
    assert.ok(proto, `${npcId} 存在`);
    assert.ok(lore.desc?.length >= 20, `${npcId} 有完整描述`);
    assert.equal(proto.desc, lore.desc, `${npcId} 的描述已套用`);
    assert.ok(Array.isArray(lore.chat) && lore.chat.length >= 2, `${npcId} 有 2 句以上對白`);
    const lines = proto.chat?.lines || [];
    for (const line of lore.chat) assert.ok(lines.includes(line), `${npcId} 的對白已套用：${line}`);
    assert.ok(Object.keys(lore.ask || {}).length >= 2, `${npcId} 有 2 個以上問答`);
    for (const [key, text] of Object.entries(lore.ask)) {
      assert.equal(proto.ask?.[key], text, `${npcId} 的 ask ${key} 已套用`);
    }
    assert.ok(proto.ask?.['拜師|入門|加入'], `${npcId} 仍有通用拜師問答`);
  }
});

test('43 個新門派的師門問答與對白已併入師父；既有 ask／chat 不被覆蓋', () => {
  const w = makeWorld();
  for (const spec of SECT_MASTERS) {
    const proto = spec.newNpc
      ? w.protos.get(`${spec.room.split('/')[0]}/${spec.newNpc.key}`)
      : w.protos.get(spec.npc);
    assert.ok(proto, `${spec.family} 的師父存在`);
    const lore = SECT_LORE[spec.family];
    for (const [key, text] of Object.entries(lore.ask)) {
      assert.equal(proto.ask?.[key], text, `${spec.family} 的 ${key} 已套用`);
    }
    const lines = proto.chat?.lines || [];
    for (const line of lore.chat) assert.ok(lines.includes(line), `${spec.family} 的對白已套用`);
  }
  // 既有師父的代表問答仍在。
  assert.ok(w.protos.get('w-xiake/chengguan').ask['武學|武功|拳法'].includes('武學之道'));
  assert.ok(w.protos.get('w-pili/su-huanzhen').ask['棄天帝']);
  assert.ok(w.protos.get('w-eastern/monk').ask['白象寺|佛門']);
  // 既有 chat 仍在（以有 chat 的師父抽查）。
  assert.ok(w.protos.get('w-xiake/hong-qigong').chat?.lines?.length >= 1);
  assert.ok(w.protos.get('w-jianghu/ning-zhongze').chat?.lines?.length >= 1);
});

test('全部 58 位師門師父都有詩號；出場時看得到', async () => {
  const w = makeWorld();
  const masters = [...w.protos.values()].filter((p) => p.master && p.master.rank === 1 && !p.master.public);
  const byFamily = new Map(masters.map((m) => [m.master.family, m]));
  for (const id of Object.keys(FAMILIES)) {
    const m = byFamily.get(id);
    assert.ok(m, `${id} 有入門師父`);
    assert.ok(Array.isArray(m.poem) && m.poem.length >= 1, `${id} 的師父 ${m.name}（${m.id}）有詩號`);
    for (const line of m.poem) assert.ok(typeof line === 'string' && line.trim().length >= 4, `${m.id} 的詩號不能是空行`);
  }
  // 實際出場：look 老佛 會顯示詩號（走進房間時 move.poems 也會唸一次）。
  const c = await newChar(w, 'poemtest', '詩測者');
  goto(w, c.player, 'w-pili/bodhi-academy');
  const laofo = w.protos.get('w-pili/laofo');
  const out = strip(await c.cmd(`look ${laofo.name}`));
  assert.ok(out.includes(laofo.poem[0]), `look 要顯示老佛的詩號：${out.slice(0, 200)}`);
});

test('help family all 列出 56 派簡介、改名後的師父與原作向說明', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'helptest', '幫測者');
  const help = strip(await c.cmd('help family all'));
  for (const [id, family] of Object.entries(FAMILIES)) {
    assert.ok(help.includes(family.name), `help family 要列出 ${family.name}`);
    assert.ok(help.includes(family.desc), `help family 要顯示 ${id} 的完整簡介`);
  }
  for (const name of ['樂厚', '侯人英', '龍青雲', '獨孤一方', '克隆德維', '羅得斯', '清微', '雷震天', '夜梟', '影匕', '斷岳']) {
    assert.ok(help.includes(name), `help family 要列出新師父 ${name}`);
  }
  for (const old of ['炎無咎', '岑其斯', '青松道人', '獨孤城', '伊芙', '米雅']) {
    assert.ok(!help.includes(old), `help family 不應再出現舊名字 ${old}`);
  }
  assert.match(help, /師門/);
  assert.match(help, /武器|防裝|秘笈|信物|裝備/);
});

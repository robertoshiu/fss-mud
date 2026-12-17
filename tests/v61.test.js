// v61：高階師門任務／懸賞的資料覆蓋，以及非擊殺師門差事（collect／deliver）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { SECT_TARGETS, BOUNTIES, SECT_ERRANDS, SECT_CONTACTS } from '../core/content/quests.js';

const strip = (t) => String(t).replace(/\{[A-Z]+\}/g, '');

const HIGH_TARGETS = [
  'w-fengyun/jue-wushen', 'w-fengyun/duan', 'w-pili/yixiansheng',
  'w-xiuzhen/shakyamuni', 'w-xiake/guojing', 'w-fengyun/di-shitian', 'w-xiake/li-qiushui',
  'w-xiake/zhou-botong', 'w-pili/jin-taiji', 'w-xiake/xiao-feng', 'w-pili/haishang-jun',
  'w-pili/tan-wuyu', 'w-pili/jun-fengtian', 'w-pili/yiqixing', 'w-xiake/xiaoyaozi',
  'w-pili/yiqiunian', 'capital/amaterasu',
];
const HIGH_BOUNTIES = [
  'w-fengyun/jue-wushen', 'w-xiuzhen/shakyamuni', 'w-fengyun/di-shitian',
  'w-xiake/li-qiushui', 'w-xiake/zhou-botong', 'w-xiake/xiao-feng', 'w-pili/haishang-jun',
  'w-pili/tan-wuyu', 'w-pili/jun-fengtian', 'w-pili/yiqiunian', 'w-xiake/xiaoyaozi',
  'capital/amaterasu', 'w-pili/wuji-tianzi',
];

// 在指定房間找一位入門師父（rank 1），拜師成功後回傳該 NPC 實例。
async function joinMaster(w, c, p, roomId, family) {
  goto(w, p, roomId);
  const masters = p.room().livings().filter((l) => l.master && !l.master.public && l.master.family === family);
  const master = masters.find((l) => l.master.rank === 1) || masters[0];
  assert.ok(master, `${roomId} 有 ${family} 的入門師父`);
  const out = strip(await c.cmd(`bai ${master.name}`));
  assert.ok(p.sectForFamily(family), `拜入 ${family}：${out}`);
  // 這些測試看的是師門導航；把主線標成已完成，免 main goal 的 questRoom 蓋過師門。
  p.quests.main.step = 999;
  p.quests.main.progress = {};
  return master;
}

function useRng(w, { pick, chance } = {}) {
  const saved = { pick: w.rng.pick, chance: w.rng.chance, power: w.d.skills.power };
  if (pick) w.rng.pick = pick;
  if (chance !== undefined) w.rng.chance = () => chance;
  return {
    setPower(fn) { w.d.skills.power = fn; },
    restore() {
      w.rng.pick = saved.pick;
      w.rng.chance = saved.chance;
      w.d.skills.power = saved.power;
    },
  };
}

test('高階師門目標 180–300、懸賞 218–300 的資料與覆蓋', () => {
  const w = makeWorld();
  const C = w.d.combat;
  const highTargetSet = new Set(HIGH_TARGETS);
  const targets = SECT_TARGETS.filter((t) => highTargetSet.has(t.target));
  assert.equal(targets.length, HIGH_TARGETS.length, '17 筆高階師門目標都在 SECT_TARGETS');
  assert.equal(SECT_TARGETS.length, 139, '原 92 + 高階 17 + 459 重構 30');
  for (const t of targets) {
    const proto = w.protos.get(t.target);
    assert.ok(proto && proto.kind === 'npc', `${t.target} 存在`);
    assert.equal(proto.name, t.name, `${t.target} 的中文名與 proto 一致`);
    assert.equal(t.count, 1, `${t.target} 是單一 spawn，固定 count 1`);
    assert.equal(t.unit, '名');
    assert.equal(t.verb, '擊敗');
    assert.ok(t.level === undefined || t.level >= 180);
    const npc = w.clone(t.target);
    assert.equal(C.isProtected(npc), false, `${t.target} 可擊殺`);
    assert.equal(C.isPluralTarget(npc), false, `${t.target} 是非複數型`);
    assert.ok(w.d.nav.spawnRoomOf(t.target), `${t.target} 有生怪房間`);
    w.removeLiving(npc);
  }
  for (let power = 180; power <= 300; power++) {
    const pool = SECT_TARGETS.filter((t) => w.protos.has(t.target) && power >= t.min && power <= t.max);
    assert.ok(pool.length >= 2, `power ${power} 師門 pool 至少 2 個（實際 ${pool.length}）`);
    const high = pool.filter((t) => w.protos.get(t.target).level >= 160);
    assert.ok(high.length >= 2, `power ${power} 至少 2 個 ≥160 級師門目標（實際 ${high.map((t) => t.name).join('、')}）`);
  }

  const highBountySet = new Set(HIGH_BOUNTIES);
  const bounties = BOUNTIES.filter((b) => highBountySet.has(b.target));
  assert.equal(bounties.length, HIGH_BOUNTIES.length, '13 筆高階懸賞都在 BOUNTIES');
  assert.equal(BOUNTIES.length, 106, '原 60 + 高階 13 + 459 重構 33');
  for (const b of bounties) {
    const proto = w.protos.get(b.target);
    assert.ok(proto && proto.kind === 'npc', `${b.target} 存在`);
    assert.equal(b.count, 1);
    const npc = w.clone(b.target);
    assert.equal(C.isProtected(npc), false, `${b.target} 可擊殺`);
    w.removeLiving(npc);
  }
  for (let power = 218; power <= 300; power++) {
    const pool = BOUNTIES.filter((b) => w.protos.has(b.target) && power >= (b.min ?? 0) && power <= (b.max ?? Infinity));
    assert.ok(pool.length >= 2, `power ${power} 懸賞 pool 至少 2 個（實際 ${pool.length}）`);
    const high = pool.filter((b) => w.protos.get(b.target).level >= 160);
    assert.ok(high.length >= 2, `power ${power} 至少 2 個 ≥160 級懸賞目標（實際 ${high.map((b) => w.protos.get(b.target).name).join('、')}）`);
  }
});

test('師門差事資料：4 種 collect 的掉落來源與 1 種 deliver 的同門收件人', () => {
  const w = makeWorld();
  assert.equal(SECT_ERRANDS.length, 5);
  const letter = w.protos.get('common/sect-letter');
  assert.ok(letter, 'common/sect-letter 存在');
  assert.equal(letter.type, 'misc');
  assert.equal(letter.name, '師門密函');
  assert.ok(letter.flags?.includes('quest'), '密函是 quest 物品，不能賣／丟');
  assert.equal(letter.value, 0);

  for (const e of SECT_ERRANDS) {
    assert.ok(e.id && ['collect', 'deliver'].includes(e.kind), `${e.id} 有合法 kind`);
    assert.ok(e.min < e.max, `${e.id} 的 min/max 合理`);
    assert.ok(w.protos.has(e.item), `${e.id} 的物品 ${e.item} 存在`);
    if (e.kind !== 'collect') continue;
    const room = w.room(e.hintRoom);
    assert.ok(room, `${e.id} 的 hintRoom ${e.hintRoom} 存在`);
    const npc = w.protos.get(e.hintNpc);
    assert.ok(npc && npc.kind === 'npc', `${e.id} 的 hintNpc ${e.hintNpc} 存在`);
    assert.equal(w.d.nav.spawnRoomOf(e.hintNpc), e.hintRoom, `${e.hintNpc} 生在 ${e.hintRoom}`);
    assert.ok((npc.drops || []).some((d) => w.resolveId(npc.zone, d.item) === e.item), `${e.hintNpc} 會掉 ${e.item}`);
  }

  assert.equal(SECT_CONTACTS.gaibang, 'w-xiake/lu-youjiao', '丐幫的收件人不是桃花島掌門黃蓉');
  assert.equal(SECT_CONTACTS.shushan, undefined, '蜀山靠同 family 的兩位師父動態收件人');
  for (const [family, id] of Object.entries(SECT_CONTACTS)) {
    const p = w.protos.get(id);
    assert.ok(p && p.kind === 'npc', `${family} 的收件人 ${id} 存在`);
    assert.ok(!(p.flags || []).includes('aggressive'), `${id} 不是主動怪，低階玩家不會一進房就被打`);
    if (p.master) assert.equal(p.master.family, family, `${id} 若為師父，必須是同一門派`);
  }
});

test('師門 pool 排除玩家自己門派的師父（含 rank 2）；懸賞也不派殺自己師父', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'ownfam', '同門測');
  const p = c.player;
  const master = await joinMaster(w, c, p, 'w-fengyun/wushen-palace', 'wushen');
  const rng = useRng(w);
  try {
    rng.setPower(() => 190);
    w.rng.chance = () => false; // 只抽擊殺型
    let captured = null;
    w.rng.pick = (arr) => {
      if (arr.every((x) => x && typeof x.min === 'number')) captured = arr;
      return arr[0];
    };
    await c.cmd(`ask ${master.name} about 任務`);
    assert.ok(p.quests.sect, '有接到師門任務');
    assert.ok(captured && captured.length >= 2, '擊殺 pool 有多個目標');
    assert.ok(!captured.some((t) => t.target === 'w-fengyun/jue-wushen'), '無神絕宮弟子不會被派去殺 rank2 師父絕無神');
    assert.ok(captured.filter((t) => w.protos.get(t.target).level >= 160).length >= 2, '190 級仍有高階目標');

    // 懸賞：power 230 應有多個高階目標，且排除自己的 rank2 師父（絕無神），但保留敵對門派的帝釋天。
    p.quests.sect = null;
    rng.setPower(() => 230);
    let bpool = null;
    w.rng.pick = (arr) => { bpool = arr; return arr[0]; };
    w.d.quest.bounty(p, master);
    assert.ok(p.quests.bounty, '接到懸賞');
    assert.ok(bpool && bpool.length >= 2, '懸賞 pool 多個');
    assert.ok(!bpool.some((b) => b.target === 'w-fengyun/jue-wushen'), '不放自己門派 rank2 師父的懸賞');
    assert.ok(bpool.some((b) => b.target === 'w-fengyun/di-shitian'), '其他門派的高階反派仍在懸賞 pool');
    assert.ok(bpool.filter((b) => w.protos.get(b.target).level >= 160).length >= 2, '230 級懸賞至少 2 個高階目標');
  } finally {
    rng.restore();
  }
});

test('高階擊殺師門：count 1、unit/verb、onKill 計數與回覆師父', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'highkill', '高殺測');
  const p = c.player;
  const master = await joinMaster(w, c, p, 'w-jianghu/zhengqi-hall', 'huashan');
  const rng = useRng(w);
  try {
    rng.setPower(() => 200);
    w.rng.chance = () => false;
    w.rng.pick = (arr) => arr.find((x) => x && x.target === 'w-xiake/guojing') || arr[0];
    const startOut = strip(await c.cmd(`ask ${master.name} about 任務`));
    const s = p.quests.sect;
    assert.ok(s, '接到師門任務');
    assert.equal(s.target, 'w-xiake/guojing');
    assert.equal(s.count, 1, '高階唯一 spawn 的 count 為 1');
    assert.equal(s.unit, '名');
    assert.equal(s.verb, '擊敗');
    assert.match(startOut, /師門任務|委託/);
    assert.equal(w.d.nav.questRoom(p), w.d.nav.spawnRoomOf('w-xiake/guojing'), 'travel quest 帶到目標房');
    const entry = w.d.ui.quest(p).entries.find((e) => e.kind === 'sect');
    assert.equal(entry?.title, '師門任務・華山派');
    assert.match(entry.desc, /擊敗郭靖/);

    const npc = w.clone('w-xiake/guojing');
    npc.moveTo(p.room());
    c.clear();
    w.d.quest.onKill(p, npc);
    w.removeLiving(npc);
    assert.equal(s.n, 1, 'onKill 計數 1/1');
    assert.match(strip(c.text()), /【師門任務】郭靖 1\/1/);
    const exp = p.exp;
    const contrib = p.sectForFamily('huashan').contrib || 0;
    const doneOut = strip(await c.cmd(`ask ${master.name} about 任務`));
    assert.equal(p.quests.sect, null, '覆命後清空');
    assert.ok(p.exp > exp, '取得經驗');
    assert.ok((p.sectForFamily('huashan').contrib || 0) > contrib, '取得師門貢獻');
    assert.match(doneOut, /完成了華山派的師門任務：擊敗 1 名郭靖/);
  } finally {
    rng.restore();
  }
});

test('師門差事 deliver：接任務拿密函→交給同門→回原師父覆命；取消／叛師會收回密函', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'deliver', '送信測');
  const p = c.player;
  const master = await joinMaster(w, c, p, 'w-jianghu/zhengqi-hall', 'huashan');
  const rng = useRng(w);
  const letters = () => p.inv.filter((o) => o.protoId === 'common/sect-letter').length;
  try {
    rng.setPower(() => 200);
    w.rng.chance = () => true;
    w.rng.pick = (arr) => arr.find((x) => x && x.kind === 'deliver') || arr[0];
    const startOut = strip(await c.cmd(`ask ${master.name} about 任務`));
    const s = p.quests.sect;
    assert.equal(s?.kind, 'deliver', `接到送信任務：${startOut}`);
    assert.equal(s.giver, master.protoId);
    assert.equal(s.count, 1);
    assert.equal(letters(), 1, '接任務時拿到師門密函');
    const contact = w.protos.get(s.target);
    assert.ok(contact && contact.kind === 'npc', `收件人 ${s.target} 存在`);
    assert.equal(s.toName, contact.name);
    assert.ok(!(contact.flags || []).includes('aggressive'), '收件人不是主動怪');
    assert.equal(w.d.nav.questRoom(p), w.d.nav.spawnRoomOf(s.target), 'travel quest 帶去收件人');
    assert.match(strip(w.d.ui.quest(p).entries.find((e) => e.kind === 'sect').desc), /把師門密函交給/);

    goto(w, p, w.d.nav.spawnRoomOf(s.target));
    const rec = p.room().livings().find((l) => l.protoId === s.target);
    assert.ok(rec, '收件人在房間裡');
    const giveOut = strip(await c.cmd(`give 師門密函 to ${rec.name}`));
    assert.match(giveOut, /密函已交給/);
    assert.equal(s.n, 1, '交出密函後 n=1');
    assert.equal(letters(), 0, '密函已被收走');
    assert.equal(w.d.nav.questRoom(p), w.d.nav.spawnRoomOf(master.protoId), '交完信要回原師父');

    goto(w, p, w.d.nav.spawnRoomOf(master.protoId));
    const exp = p.exp;
    const doneOut = strip(await c.cmd(`ask ${master.name} about 任務`));
    assert.equal(p.quests.sect, null, '回原師父覆命後清空');
    assert.ok(p.exp > exp);
    assert.match(doneOut, /完成了華山派的師門任務：送密函給/);

    // 取消：要收回還沒送出的密函
    const e = w.d.quest.errandPool(p, 'huashan', 200, master.protoId).find((x) => x.kind === 'deliver');
    assert.ok(e, '200 級華山弟子有可送的密函差事');
    w.d.quest.startSectErrand(p, master, 'huashan', e);
    assert.equal(letters(), 1);
    await c.cmd('quest cancel');
    assert.equal(p.quests.sect, null);
    assert.equal(letters(), 0, 'quest cancel 要收回密函');

    // 叛師：也要收回密函，不能留下不能賣／不能丟的 quest 物品
    const e2 = w.d.quest.errandPool(p, 'huashan', 200, master.protoId).find((x) => x.kind === 'deliver');
    w.d.quest.startSectErrand(p, master, 'huashan', e2);
    assert.equal(letters(), 1);
    await c.cmd('betray 華山派 yes');
    assert.equal(p.quests.sect, null);
    assert.equal(letters(), 0, '叛師要收回密函');
  } finally {
    rng.restore();
  }
});

test('師門差事 collect：onGet 更新、集齊後回報會收走物品、n=count 邊界可完成', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'collect', '收集測');
  const p = c.player;
  const master = await joinMaster(w, c, p, 'w-jianghu/zhengqi-hall', 'huashan');
  const rng = useRng(w);
  const hides = () => p.inv.filter((o) => o.protoId === 'common/fine-hide').length;
  try {
    rng.setPower(() => 100);
    w.rng.chance = () => true;
    w.rng.pick = (arr) => arr.find((x) => x && x.kind === 'collect') || arr[0];
    const startOut = strip(await c.cmd(`ask ${master.name} about 任務`));
    const s = p.quests.sect;
    assert.equal(s?.kind, 'collect', `接到收集任務：${startOut}`);
    assert.equal(s.item, 'common/fine-hide');
    assert.equal(s.name, '上等獸皮');
    assert.equal(s.count, 3);
    assert.equal(s.n, 0);
    assert.equal(s.hintRoom, 'abyss/vat-corridor');
    assert.equal(w.d.nav.questRoom(p), 'abyss/vat-corridor', 'travel quest 帶到材料來源房');
    assert.match(strip(w.d.ui.quest(p).entries.find((e) => e.kind === 'sect').desc), /收集上等獸皮/);

    for (let i = 0; i < 2; i++) {
      const it = w.clone('common/fine-hide');
      it.moveTo(p);
      w.d.quest.onGet(p, it);
    }
    assert.equal(s.n, 2, 'onGet 即時更新 n');
    const ask1 = strip(await c.cmd(`ask ${master.name} about 任務`));
    assert.equal(p.quests.sect?.n, 2);
    assert.match(ask1, /上等獸皮/);
    assert.equal(hides(), 2, '還沒集齊不會收走');

    const third = w.clone('common/fine-hide');
    third.moveTo(p);
    w.d.quest.onGet(p, third);
    assert.equal(s.n, 3);
    assert.equal(w.d.nav.questRoom(p), w.d.nav.spawnRoomOf(master.protoId), '集齊後 travel quest 帶回師父');
    const exp = p.exp;
    const doneOut = strip(await c.cmd(`ask ${master.name} about 任務`));
    assert.equal(p.quests.sect, null, '回報後清空');
    assert.ok(p.exp > exp);
    assert.match(doneOut, /繳交 3 張上等獸皮/);
    assert.equal(hides(), 0, '回報時收走 3 張上等獸皮');
    assert.ok((p.sectForFamily('huashan').contrib || 0) > 0);

    // n=count 邊界（v58 手動設定 n=count 的情境）：即使無法重算，也要能直接完成。
    const e = w.d.quest.errandPool(p, 'huashan', 100, master.protoId).find((x) => x.kind === 'collect');
    assert.ok(e, '100 級華山弟子有收集差事');
    w.d.quest.startSectErrand(p, master, 'huashan', e);
    p.quests.sect.n = p.quests.sect.count;
    const doneOut2 = strip(await c.cmd(`ask ${master.name} about 任務`));
    assert.equal(p.quests.sect, null, `n=count 要能完成：${doneOut2}`);
  } finally {
    rng.restore();
  }
});

test('師門 pool 空時退回 min<=power 中最近者，不再固定派野豬', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'fallback', '斷層測');
  const p = c.player;
  const master = await joinMaster(w, c, p, 'capital/training-yard', 'knight');
  const savedTargets = SECT_TARGETS.slice();
  const rng = useRng(w);
  try {
    // 故意留一個 13–29 級的斷層：power 40 沒有任何 min/max 符合；最接近的低 min 目標是 逍遙子(min30)，不是野豬(min0)。
    SECT_TARGETS.splice(0, SECT_TARGETS.length,
      { target: 'village/wild-boar', name: '野豬', min: 0, max: 12 },
      { target: 'w-xiake/xiaoyaozi', name: '逍遙子', min: 30, max: 35 });
    rng.setPower(() => 40);
    w.rng.chance = () => false;
    w.rng.pick = (arr) => arr[0];
    await c.cmd(`ask ${master.name} about 任務`);
    assert.equal(p.quests.sect?.target, 'w-xiake/xiaoyaozi', 'fallback 選 min<=power 中 min 最大者');
  } finally {
    SECT_TARGETS.splice(0, SECT_TARGETS.length, ...savedTargets);
    rng.restore();
  }
});

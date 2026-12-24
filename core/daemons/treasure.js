// 遺跡寶箱／開鎖／陷阱 daemon（設計書 459 藍圖：search、disarm、picklock）。
//
// 不改任何 zone 原始檔：install() 在 world.load() 之後把寶箱 item proto、開鎖工具與商店存貨
// 以 runtime 注入既有房間。寶箱本身不進 room.spawns（避免 resetZone 重複生成），開啟狀態記在
// w.state.treasure，會隨存檔保存；每個寶箱全服一次性，重複嘗試不會再掉獎勵。
//
// 技能加成：盜賊公會（thieves／kok-thieves）／精靈遊俠團／暗影議會 +敏捷；高 dex／dodge 也有幫助。
// 開鎖工具 common/lockpick 可在王都鐵匠、揚州榮寶齋、哈斯哈軍火商買到；每次 picklock 消耗一件並提高成功率。

export const LOCKPICK_ID = 'common/lockpick';
export const TREASURE_STATE_KEY = 'treasure';
export const CHEST_PREFIX = 'common/treasure-chest-';

export const THIEF_FAMILIES = Object.freeze(['thieves', 'kok-thieves', 'elf-rangers', 'shadow-council']);

export const CHESTS = Object.freeze([
  {
    id: 'sanctum-cache',
    room: 'ruins/sanctum',
    name: '星紋鐵箱',
    ids: ['sanctum-cache', 'sanctum-chest', '星紋鐵箱', '星紋箱', '鐵箱', '寶箱', '箱子'],
    kind: 'normal',
    difficulty: 1,
    mechanism: false,
    trap: null,
    desc: '一只嵌在塵封洞府石座旁的星紋鐵箱，箱面刻著超帝國時期的星圖；鎖孔是舊式機械鎖。',
    hint: '厚實的星紋鐵箱靜靜擱在石座旁，上頭積著薄灰，似乎還沒有人動過。',
    reward: { gold: 600, exp: 120, items: [{ id: 'common/jindan-pill', count: 1 }, { id: 'common/comet-crystal', count: 1 }] },
  },
  {
    id: 'archive-lockbox',
    room: 'ruins/archive',
    name: '資料庫暗格箱',
    ids: ['archive-lockbox', 'archive-chest', '資料庫暗格箱', '暗格箱', '寶箱', '箱子'],
    kind: 'trap',
    difficulty: 2,
    mechanism: false,
    trap: { name: '資料庫電弧陷阱', difficulty: 1, damage: 0.10, text: '箱蓋內側彈出一道藍白色電弧！' },
    desc: '藏在資料庫斷柱後的黑色合金箱，箱扣上連著一根極細的感應線；稍一不慎就會觸動電弧。',
    hint: '資料庫斷柱後隱約露出一角黑色合金箱，箱扣旁有一根細細的感應線。',
    reward: { gold: 900, exp: 180, items: [{ id: 'common/neili-pill', count: 2 }, { id: 'common/fine-hide', count: 1 }] },
  },
  {
    id: 'sunken-tide-chest',
    room: 'w-lost/sunken-gate',
    name: '坎德斯潮汐寶箱',
    ids: ['sunken-tide-chest', 'tide-chest', '坎德斯潮汐寶箱', '潮汐寶箱', '寶箱', '箱子'],
    kind: 'mechanism',
    difficulty: 2,
    mechanism: true,
    trap: null,
    desc: '半埋在沉沒城門沙礫中的王室寶箱，箱蓋由三層潮汐齒輪咬合而成；不懂機關的人越用力越打不開。',
    hint: '退潮後的城門沙礫間，露出一只刻有坎德斯王室紋章的寶箱；齒輪被鹽蝕得卡卡的。',
    reward: { gold: 1500, exp: 300, items: [{ id: 'common/yuanying-fruit', count: 1 }, { id: 'w-lost/shadow-council-token', count: 1 }] },
  },
  {
    id: 'sewer-necro-trap',
    room: 'w-kok/sewer-deep',
    name: '巫妖墓室毒霧箱',
    ids: ['sewer-necro-trap', 'necro-chest', '巫妖墓室毒霧箱', '毒霧箱', '寶箱', '箱子'],
    kind: 'trap',
    difficulty: 3,
    mechanism: false,
    trap: { name: '墓室毒霧機關', difficulty: 2, damage: 0.14, text: '箱縫裡噴出一蓬墨綠色的毒霧！' },
    desc: '巫妖墓室角落的骨雕寶箱，箱蓋四個獸首都銜著細孔，聞得到淡淡的草藥腥味；顯然是陷阱。',
    hint: '骨雕寶箱的獸首細孔飄出淡淡腥味，箱蓋上佈著可疑的毒霧機關。',
    reward: { gold: 1800, exp: 360, items: [{ id: 'common/comet-core', count: 1 }, { id: 'common/rare-hide', count: 2 }] },
  },
  {
    id: 'locktower-seal-chest',
    room: 'w-xiuzhen/lock-tower-7',
    name: '鎖妖塔鎮獄寶箱',
    ids: ['locktower-seal-chest', 'seal-chest', '鎖妖塔鎮獄寶箱', '鎮獄寶箱', '寶箱', '箱子'],
    kind: 'trap',
    difficulty: 4,
    mechanism: true,
    trap: { name: '鎮獄符陣反噬', difficulty: 3, damage: 0.16, text: '鎮獄符陣猛然反噬，金色符光如針刺入經脈！' },
    desc: '鎮獄殿深處的玄鐵寶箱，四面貼滿鎮獄符紙，箱鎖是繁複的八卦機括；符紙下還藏著一層反噬陣。',
    hint: '鎮獄殿的玄鐵寶箱被符紙與八卦機括層層封住，符紙微微發亮，顯然不是普通的鎖。',
    reward: { gold: 3000, exp: 600, items: [{ id: 'w-xiuzhen/lingxiao-robe', count: 1 }, { id: 'common/comet-core', count: 1 }] },
  },
  {
    id: 'mokui-tomb-chest',
    room: 'w-pili/mokui-tomb',
    name: '魔魁陪葬寶箱',
    ids: ['mokui-tomb-chest', 'mokui-chest', '魔魁陪葬寶箱', '陪葬寶箱', '寶箱', '箱子'],
    kind: 'mechanism',
    difficulty: 3,
    mechanism: true,
    trap: null,
    desc: '魔魁之墓深處的烏金寶箱，箱鎖用的是魔界血紋機括，需要熟悉機關或帶著工具才有機會撬開。',
    hint: '墓室石棺旁擱著一只烏金寶箱，鎖孔周圍刻著暗紅色的血紋機括。',
    reward: { gold: 2400, exp: 450, items: [{ id: 'common/jindan-pill', count: 2 }, { id: 'common/comet-crystal', count: 2 }] },
  },
]);

export function isThief(p) {
  if (!p) return false;
  const ids = new Set();
  if (p.family) ids.add(String(p.family));
  for (const k of Object.keys(p.families || {})) ids.add(String(k));
  try {
    for (const s of p.sectList?.() || []) if (s?.family) ids.add(String(s.family));
  } catch {}
  // 也接受直接標記（例如未入門的遊俠測試角色）
  for (const f of p.flags || []) if (THIEF_FAMILIES.includes(String(f))) return true;
  return [...ids].some((id) => THIEF_FAMILIES.includes(id));
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function pickChance(p, def, { tool = false } = {}) {
  let c = 0.52 - Math.max(0, (def.difficulty || 1) - 1) * 0.06;
  if (def.mechanism) c -= 0.12;
  const dex = Number(p?.attrs?.dex ?? 20);
  c += clamp((dex - 20) * 0.004, 0, 0.2);
  c += clamp(Number(p?.skills?.dodge || 0) * 0.0008, 0, 0.12);
  if (isThief(p)) c += 0.18;
  if (tool) c += 0.2;
  return clamp(c, 0.15, 0.95);
}

export function disarmChance(p, def) {
  const trap = def.trap || {};
  let c = 0.58 - Math.max(0, (trap.difficulty || 1) - 1) * 0.08;
  const dex = Number(p?.attrs?.dex ?? 20);
  c += clamp((dex - 20) * 0.003, 0, 0.18);
  if (isThief(p)) c += 0.18;
  return clamp(c, 0.2, 0.95);
}

export function trapDamage(p, def) {
  const pct = def.trap?.damage ?? 0.1;
  return Math.max(1, Math.round((Number(p?.maxHp) || 100) * pct));
}

export default {
  init(world) {
    this.world = world;
  },

  // 在 world.load() 之後呼叫（core/index.js）。可重複呼叫：已有同 chestId 的房間不重複加。
  install(w) {
    this.world = w;
    w.state ||= {};
    w.state[TREASURE_STATE_KEY] ||= {};
    // 開鎖工具（runtime proto；不依賴 zone 原始檔）
    if (!w.protos.has(LOCKPICK_ID)) {
      w.protos.set(LOCKPICK_ID, {
        id: LOCKPICK_ID, kind: 'item', zone: 'common', name: '開鎖工具', type: 'misc', unit: '件', value: 120, weight: 1,
        ids: ['lockpick', 'lock pick', 'lockpick tool', '開鎖工具', '開鎖器', '鐵絲', '工具'],
        flags: ['lockpick', 'tool'],
        desc: '一組磨得發亮的細鋼絲、小鉤與聽針，藏在舊皮套裡；開鎖時能提高成功率，但每次使用都會磨損消耗一件。可在王都、村莊、荒野、東林的當鋪或雜貨鋪購買。',
      });
    }
    // 商店上架（只 append；不覆蓋原有貨品）
    // 只放進已經接受雜項的當鋪／雜貨鋪，避免改變鐵匠、防具店、藥鋪原本的收購分類（v17）。
    for (const sid of ['capital/pawnbroker', 'village/shopkeeper', 'wilds/scavenger', 'eastwood/hunter', 'liuxi/shopkeeper']) {
      const npc = w.protos.get(sid);
      if (!npc) continue;
      // 王都當鋪原本只做典當（pawn flag）沒有 shop；補一個只賣開鎖工具的小櫃台。
      if ((npc.flags || []).includes('pawn') && !npc.shop) npc.shop = { sells: [] };
      if (!npc.shop) continue;
      npc.shop.sells ||= [];
      if (!npc.shop.sells.includes(LOCKPICK_ID)) npc.shop.sells.push(LOCKPICK_ID);
      // world.load 已經 clone 出活體 NPC；更新現有活體的 shop（王都當鋪原本沒有 shop，clone 時是 null）。
      for (const l of w.livings) {
        if (l.protoId !== sid) continue;
        if (!l.shop) l.shop = npc.shop;
        else {
          l.shop.sells ||= [];
          if (!l.shop.sells.includes(LOCKPICK_ID)) l.shop.sells.push(LOCKPICK_ID);
        }
      }
    }
    for (const def of CHESTS) {
      const room = w.room(def.room);
      if (!room && !w.zones.has(def.room.split('/')[0])) continue; // 這個版本沒有那一區
      if (!room) { w.log?.(`[treasure] 找不到寶箱房間 ${def.room}`); continue; }
      const protoId = `${CHEST_PREFIX}${def.id}`;
      if (!w.protos.has(protoId)) {
        w.protos.set(protoId, {
          id: protoId, kind: 'item', zone: room.zone, name: def.name, type: 'container', unit: '只', value: 0, weight: 999,
          ids: [...def.ids, def.id], flags: ['chest', 'noget', 'nogive'], desc: def.desc,
        });
      }
      // 以 chestId 識別；即使別的東西清空 room 也能補回（例如重新 load）。
      if (!room.items().some((it) => it.chestId === def.id)) {
        const it = w.clone(protoId);
        it.chestId = def.id;
        it.chestKind = def.kind;
        it.moveTo(room);
      }
    }
  },

  stateOf(id) {
    const w = this.world;
    w.state ||= {};
    w.state[TREASURE_STATE_KEY] ||= {};
    if (!w.state[TREASURE_STATE_KEY][id]) w.state[TREASURE_STATE_KEY][id] = {};
    return w.state[TREASURE_STATE_KEY][id];
  },

  defOf(id) {
    return CHESTS.find((c) => c.id === id) || null;
  },

  chestsIn(room) {
    return CHESTS.filter((c) => c.room === room?.id);
  },

  // 找房間裡指定／第一只寶箱 item；無 arg 時優先未開啟的。
  findChestItem(me, arg) {
    const room = me.room();
    if (!room) return null;
    const items = room.items().filter((it) => it.chestId);
    if (!items.length) return null;
    const word = String(arg || '').trim().toLowerCase();
    if (word) {
      const exact = items.find((it) => it.chestId === word || it.protoId?.toLowerCase() === word || it.name === arg);
      if (exact) return exact;
      const byName = items.find((it) => it.match(arg) || it.name.includes(arg) || it.ids.some((x) => x.includes(word)) || it.chestId.includes(word));
      if (byName) return byName;
      // 泛稱：disarm 陷阱／picklock 寶箱 等，未指定具體名字時取房間裡第一只未開啟的寶箱。
      if (['陷阱', '機關', '寶箱', '箱子', 'box', 'chest', 'trap', 'mechanism'].includes(word)) {
        return items.find((it) => !this.stateOf(it.chestId).opened) || items[0];
      }
      return null;
    }
    return items.find((it) => !this.stateOf(it.chestId).opened) || items[0];
  },

  findTool(p) {
    return (p?.inv || []).find((o) => o.protoId === LOCKPICK_ID || o.has?.('lockpick') || o.ids?.includes('lockpick')) || null;
  },

  consumeTool(p) {
    const tool = this.findTool(p);
    if (!tool) return null;
    tool.moveTo(null);
    return tool;
  },

  hurt(me, dmg) {
    const before = Number(me.hp) || 0;
    const after = Math.max(1, Math.round(before - dmg));
    me.hp = after;
    return Math.max(0, before - after);
  },

  search(me, arg = '') {
    if (me.ghost) return '你只是一縷靈魂，碰不到任何東西。\n';
    const room = me.room();
    if (!room) return '你不在任何地方。\n';
    const items = room.items().filter((it) => it.chestId);
    if (!items.length) return `你仔細搜索了${room.name}，沒有發現暗格、陷阱或寶箱。\n`;
    let target = null;
    if (arg) {
      target = this.findChestItem(me, arg);
      if (!target) return `你在${room.name}裡找不到「${arg}」那樣的寶箱。\n`;
    }
    const list = target ? [target] : items;
    const lines = [];
    for (const it of list) {
      const def = this.defOf(it.chestId);
      const st = this.stateOf(it.chestId);
      st.discovered = true;
      it.discovered = true;
      if (st.opened) {
        lines.push(`你拂開${def.name}上的灰塵——箱蓋已經被打開過，裡面空無一物。`);
        continue;
      }
      let extra = '';
      if (def.mechanism) extra += '箱蓋咬合著一組機括，普通蠻力恐怕打不開（機關鎖）。';
      else extra += '鎖孔是普通的舊式機械鎖。';
      if (def.trap && !st.disarmed) extra += `箱扣旁似乎連著${def.trap.name}（可先用 disarm 解除）。`;
      if (def.trap && st.disarmed) extra += '陷阱已經被拆掉了。';
      lines.push(`你仔細搜索${room.name}，發現了${def.name}！${def.hint || ''}${extra}`);
      lines.push(`（可輸入 picklock${arg ? ` ${arg}` : ''} 試著開鎖${def.trap && !st.disarmed ? '；先 disarm 解除陷阱較安全' : ''}。）`);
    }
    return lines.join('\n') + '\n';
  },

  disarm(me, arg = '') {
    if (me.ghost) return '你只是一縷靈魂，拆不了任何機關。\n';
    const room = me.room();
    if (!room) return '你不在任何地方。\n';
    const it = this.findChestItem(me, arg);
    if (!it) return '這裡沒有可以解除的陷阱或機關。\n';
    const def = this.defOf(it.chestId);
    if (!def) return '這裡沒有可以解除的陷阱。\n';
    const st = this.stateOf(def.id);
    if (st.opened) return `${def.name}已經被打開，陷阱也早已失效了。\n`;
    if (!def.trap) return `${def.name}沒有任何陷阱；直接 picklock 吧。\n`;
    if (st.disarmed) return `${def.name}的${def.trap.name}已經解除過了。\n`;
    st.discovered = true;
    const w = this.world;
    if (w.rng.chance(disarmChance(me, def))) {
      st.disarmed = true;
      st.disarmedAt = w.pulses;
      it.trapDisarmed = true;
      return `你屏住呼吸，用指尖拆開${def.trap.name}的引線——喀的一聲，機關安全地鬆開了。\n`;
    }
    const dmg = trapDamage(me, def);
    const lost = this.hurt(me, dmg);
    st.trapTriggered = (st.trapTriggered || 0) + 1;
    return `${def.trap.text || '陷阱突然觸發！'}你急忙縮手，仍被反噬所傷，氣血 -${lost}（目前 ${me.hp}）。${def.trap.name}仍未解除，可再試一次。\n`;
  },

  picklock(me, arg = '') {
    if (me.ghost) return '你只是一縷靈魂，沒有手可以開鎖。\n';
    if (me.isFighting?.()) return '你正忙著戰鬥，沒辦法靜下心開鎖。\n';
    const room = me.room();
    if (!room) return '你不在任何地方。\n';
    const it = this.findChestItem(me, arg);
    if (!it) return '這裡沒有上鎖的寶箱。\n';
    const def = this.defOf(it.chestId);
    if (!def) return '這裡沒有上鎖的寶箱。\n';
    const st = this.stateOf(def.id);
    if (st.opened) return `${def.name}已經被打開過了，裡面空無一物。\n`;
    st.discovered = true;
    const w = this.world;
    const tool = this.findTool(me);
    if (tool) this.consumeTool(me);
    const usedTool = !!tool;
    const rate = pickChance(me, def, { tool: usedTool });
    const success = w.rng.chance(rate);
    if (!success) {
      let dmg = Math.max(1, Math.round((Number(me.maxHp) || 100) * 0.04));
      const trapActive = !!(def.trap && !st.disarmed);
      if (trapActive) dmg += trapDamage(me, def);
      const lost = this.hurt(me, dmg);
      const toolNote = usedTool ? '你帶的開鎖工具也在慌亂中折斷了。' : '（可考慮先買件開鎖工具，或練高身法再試。）';
      st.failed = (st.failed || 0) + 1;
      if (trapActive) {
        st.trapTriggered = (st.trapTriggered || 0) + 1;
        return `你撬動鎖芯時，${def.trap.text || '陷阱突然觸發！'}${toolNote}氣血 -${lost}（目前 ${me.hp}）。\n`;
      }
      return `鎖芯卡得死緊，你用力過猛被刮傷了手指，氣血 -${lost}（目前 ${me.hp}）。${toolNote}\n`;
    }
    // 成功：記狀態、領獎（一次性）
    st.opened = true;
    st.discovered = true;
    st.openedAt = w.pulses;
    st.openedBy = me.id;
    it.opened = true;
    it.name = `已開啟的${def.name.replace(/^已開啟的/, '')}`;
    it.desc = '箱蓋敞開，裡面只剩下一些墊箱的舊布。';
    const r = def.reward || {};
    const got = [];
    if (r.gold) { me.gold = (Number(me.gold) || 0) + r.gold; got.push(`${r.gold} 星團幣`); }
    if (r.exp) { me.exp = (Number(me.exp) || 0) + r.exp; got.push(`${r.exp} 點經驗`); }
    for (const entry of r.items || []) {
      const rid = typeof entry === 'string' ? entry : entry.id;
      const n = typeof entry === 'string' ? 1 : (entry.count || 1);
      if (!w.protos.has(rid)) continue;
      for (let i = 0; i < n; i++) w.clone(rid).moveTo(me);
      got.push(`${w.protos.get(rid).name}×${n}`);
    }
    const toolNote = usedTool ? '（消耗了 1 件開鎖工具）' : '';
    let extra = '';
    if (def.trap && !st.disarmed) { st.disarmed = true; extra = '你屏息避開了陷阱，箱蓋應聲彈開。'; }
    else if (def.mechanism) extra = '機括逐一咬合，箱蓋緩緩彈開。';
    else extra = '鎖芯喀的一聲轉開，箱蓋彈了起來。';
    return `${extra}${toolNote}你打開${def.name}，取得：${got.join('、')}。\n`;
  },
};

// UI_D：網頁客戶端面板的結構化資料（背包、武功、任務、商店、區域地圖）。
// 每次指令後與心跳時比對內容簽章，有變動才推送；格式見 docs/client-protocol.md。

import { Item, Npc } from '../entity.js';
import { DIR_VEC } from '../text.js';
import { altitudes } from '../content/terrain.js';

const PANELS = ['inv', 'skills', 'quest', 'sects', 'shop', 'map', 'here'];

function canLearnFrom(me, npc) {
  const m = npc.master;
  if (!m) return false;
  if (m.public) return true;
  const sect = me.sectForFamily?.(m.family);
  if (!sect) return false;
  return m.rank === 1 || sect.master === npc.protoId || me.master === npc.protoId;
}

// 背包圖示的代號（客戶端 ICONS 的鍵）
function iconOf(it) {
  if (it.has('quest')) return 'token';
  if (it.weapon) return ['sword', 'blade', 'whip', 'staff', 'unarmed'].includes(it.weapon.skill) ? it.weapon.skill : 'staff';
  if (it.armor) return it.armor.slot === 'feet' ? 'boots' : it.armor.slot === 'accessory' ? 'token' : it.armor.slot === 'hands' ? 'unarmed' : 'armor';
  if (it.book) return 'book';
  if (it.pill) return 'pill';
  if (it.drink) return 'water';
  if (it.food) return 'food';
  return 'bag';
}

export default {
  init(world) {
    this.world = world;
    this.mapCache = new Map();
  },

  // ---------- 背包 ----------
  inv(p) {
    const w = this.world;
    const I = w.d.items;
    const room = p.room();
    const npcFlag = (f) => room.livings().some((l) => l instanceof Npc && l.has(f) && l.unconscious <= 0);
    const canSell = room.livings().some((l) => l instanceof Npc && (l.has('pawn') || l.shop) && l.unconscious <= 0);
    const canStore = !!I?.atBank(p);
    const smith = !!I?.smithIn(room);
    const groups = new Map();
    for (const it of p.inv) {
      if (!(it instanceof Item)) continue;
      const special = it.equipped || (it.quality && it.quality !== 'common') || it.plus;
      const k = special ? `u${it.uid}` : it.protoId || `u${it.uid}`;
      const g = groups.get(k);
      if (g) g.count++;
      else groups.set(k, { it, count: 1 });
    }
    const items = [...groups.values()].map(({ it, count }) => {
      const quest = it.has('quest');
      const actions = [];
      if (it.weapon) actions.push(it.equipped ? 'remove' : 'wield');
      else if (it.armor) actions.push(it.equipped ? 'remove' : 'wear');
      if (it.food || it.pill) actions.push('eat');
      if (it.drink) actions.push('drink');
      if (it.book) actions.push('study');
      actions.push('look');
      if (!it.equipped && !quest) actions.push('drop');
      if (!it.equipped && !quest && it.value > 0 && w.d.service?.buyerFor(p, it)) {
        actions.push('sell');
        if (count > 1) actions.push('sellall');
      }
      if (canStore && !it.equipped) actions.push('store');
      if (!it.equipped) actions.push('give');
      if (smith && I.isGear(it) && (it.plus || 0) < 10) actions.push('enhance');
      return {
        key: `@${it.uid}`,
        name: it.name,
        quality: it.quality || 'common',
        type: it.book ? 'book' : (it.type || 'misc'),
        slot: it.equipped || (it.weapon ? 'weapon' : it.armor?.slot || null),
        equipped: !!it.equipped,
        count,
        value: it.value || 0,
        weight: it.weight || 0,
        quest,
        req: I ? I.reqText(it) : null,
        reqOk: !I || !I.canEquip(p, it),
        stats: I ? I.stats(it) : '',
        icon: iconOf(it),
        actions,
      };
    });
    items.sort((a, b) => Number(b.equipped) - Number(a.equipped));
    let storage = null;
    if (canStore) {
      storage = (p.storage || []).map((d, i) => {
        const it = I.fromJSON(d);
        return it ? { key: `#${i + 1}`, name: it.name, quality: it.quality || 'common', stats: I.stats(it) } : { key: `#${i + 1}`, name: '（已失效）', quality: 'common', stats: '' };
      });
    }
    return {
      gold: p.gold, bank: p.bank || 0,
      weight: I ? I.carried(p) : 0, maxWeight: I ? I.maxWeight(p) : 0,
      canSell, canStore, items, storage,
    };
  },

  // ---------- 武功 ----------
  skills(p) {
    const w = this.world;
    const S = w.d.skills;
    const cap = S.cap(p);
    const skills = Object.keys(p.skills)
      .filter((k) => S.def(k) && (p.skills[k] > 0 || p.pts?.[k] > 0))
      .map((k) => {
        const d = S.def(k);
        const lv = p.skills[k] || 0;
        const enabledAs = S.enabledAs(p, k);
        const pc = d.cats?.[0];
        return {
          id: k, name: d.name, type: d.type === 'basic' ? 'basic' : 'special',
          level: lv,
          pct: Math.floor(((p.pts?.[k] || 0) / this.world.d.skills.need(lv)) * 100),
          cats: d.cats || [],
          enabledAs,
          canPractice: d.type !== 'basic' && !!pc && enabledAs.includes(pc) && (p.skills[pc] || 0) > lv && lv < cap,
        };
      })
      .sort((a, b) => (a.type === b.type ? b.level - a.level : a.type === 'basic' ? -1 : 1));
    const masters = p.room().livings()
      .filter((l) => l instanceof Npc && l.master && canLearnFrom(p, l))
      .map((npc) => ({
        key: `@${npc.uid}`, name: npc.name,
        teaches: Object.entries(npc.master.teaches)
          .filter(([id]) => {
            const d = S.def(id);
            return d && (!d.family || p.hasFamily(d.family));
          })
          .map(([id, max]) => {
            const lv = p.skills[id] || 0;
            const d = S.def(id);
            const pc = d.cats?.[0];
            const baseOk = d.type === 'basic' || (p.skills[pc] || 0) > lv;
            return { id, name: d.name, max, level: lv, canLearn: lv < Math.min(max, cap) && p.pot > 0 && baseOk };
          }),
      }));
    return {
      cap, pot: p.pot, jing: p.jing, maxJing: p.maxJing,
      skills, masters,
      performs: S.performsOf(p)
        .filter((pf) => (p.skills[pf.skill] || 0) >= pf.minLevel)
        .map((pf) => ({
          key: pf.displayKey, legacyKey: pf.legacyKey, id: pf.id, skill: pf.skill, cat: pf.cat,
          name: pf.name, cost: pf.cost, wait: S.cooldownLeft(p, pf), ok: p.neili >= pf.cost,
        })),
      lockedPerforms: S.performGuide(p).filter((g) => g.state !== 'ok').map((g) => ({ name: g.name, skill: g.skillName, need: g.need })),
    };
  },

  // ---------- 任務 ----------
  // 任務屬於哪個世界：異界用世界名，星團本土統稱「星團」
  worldOf(zoneId) {
    const z = this.world.zones.get(zoneId);
    return z?.world?.name || this.world.ed.homeName;
  },

  // 有劇情的世界一覽（任務分類頁籤用）：就算某個世界目前沒有進行中或可接的任務，
  // 也要留著它的分類（例如東方故事），玩家才不會以為那裡的任務整批消失。
  questWorlds(p) {
    const w = this.world;
    const out = [];
    const add = (x) => { if (x && !out.includes(x)) out.push(x); };
    add(this.world.ed.homeName);
    add(this.worldOf(p.room()?.zone));
    for (const x of w.d.nav?.worlds?.() || []) add(x.name);
    for (const z of w.zones.values()) add(z.world?.name);
    return out;
  },

  quest(p) {
    const w = this.world;
    const R = w.d.require;
    const entries = [];
    const main = this.world.ed.main[p.quests.main.step];
    if (main) {
      entries.push({
        kind: 'main', world: this.world.ed.homeName, title: main.title, step: p.quests.main.step + 1, total: this.world.ed.main.length, desc: [main.desc, ...w.d.require.goalHints(p, main.goal)].join('　▸ '),
        progress: main.goal.count > 1 ? `${w.d.quest.progress(p, main)}/${main.goal.count}` : null,
        guide: R?.questGuide?.(p, main.goal, { kind: 'main', step: main, title: main.title }),
      });
    }
    for (const s of w.d.quest?.sectList?.(p) || (p.quests.sect ? [p.quests.sect] : [])) {
      const kind = s.kind || 'kill';
      const famName = w.d.rank.familyName(s.family);
      const giverName = w.d.quest?.sectGiverName?.(p, s) || `${famName}師父`;
      const done = s.n >= s.count;
      const zoneId = kind === 'collect'
        ? (w.room(s.hintRoom)?.zone || w.protos.get(s.item)?.zone)
        : w.protos.get(s.target)?.zone;
      const label = kind === 'collect' ? `收集${s.name} ×${s.count}`
        : kind === 'deliver' ? `把${s.name}交給${s.toName || '同門'}`
        : `${s.verb || '擊殺'}${s.name}`;
      entries.push({
        kind: 'sect', world: this.worldOf(zoneId), title: `師門任務・${famName}`, step: null, total: null,
        desc: done ? `[已完成・向 ${giverName} 覆命]（ask ${giverName} about 任務）` : [label, ...w.d.require.sectHints(p, s)].join('　▸ '),
        progress: `${s.n}/${s.count}`,
        guide: R?.questGuide?.(p, null, { kind: 'sect', sect: s }),
      });
    }
    const b = p.quests.bounty;
    if (b) entries.push({ kind: 'bounty', world: this.worldOf(w.protos.get(b.target)?.zone), title: '懸賞', step: null, total: null, desc: [b.text, ...(b.n < b.count ? w.d.require.bountyHints(p, b) : [])].join('　▸ '), progress: `${b.n}/${b.count}`, guide: R?.questGuide?.(p, { type: 'kill', target: b.target, count: b.count }, { kind: 'bounty', bounty: b }) });
    for (const [line, st] of w.d.story?.active(p) || []) {
      const world = this.worldOf(line.zone);
      const step = w.d.story.current(line, st);
      if (!step) {
        // 不無聲消失：存檔步數超出劇情長度時仍列出來，並說明怎麼處理
        entries.push({
          kind: 'story', world, title: line.title, step: null, total: line.steps.length,
          desc: `存檔中的進度（第 ${(Number(st?.step) || 0) + 1} 步）超出這條劇情的 ${line.steps.length} 步；請向開始這條劇情的 NPC 重新打聽，或回報巫師處理。`,
          progress: null,
        });
        continue;
      }
      const need = step.goal.count || 1;
      const hint = w.d.story.stepHint(step);
      entries.push({ kind: 'story', world, title: `${line.title}：${step.title}`, step: st.step + 1, total: line.steps.length, desc: [hint ? `${step.desc}（去哪裡：${hint}）` : step.desc, ...w.d.story.extraHints(p, step)].join('　▸ '), progress: need > 1 ? `${st.n || 0}/${need}` : null, guide: R?.questGuide?.(p, step.goal, { kind: 'story', line, step, st, behindCombat: !!(line.behindCombat || step.behindCombat), levels: line.levels || w.zones.get(line.zone)?.world?.levels }) });
    }
    // 存檔裡有、但目前內容找不到的劇情代號也不無聲丟掉：盡量依代號前綴歸到對應世界並顯示異常
    const activeIds = new Set((w.d.story?.active(p) || []).map(([line]) => line.id));
    for (const [id, st] of Object.entries(p.quests.lines || {})) {
      if (activeIds.has(id)) continue;
      const zone = [...w.zones.keys()].sort((a, b) => b.length - a.length).find((z) => id === z || id.startsWith(`${z}-`));
      entries.push({
        kind: 'story', world: this.worldOf(zone), title: `未知劇情（${id}）`, step: null, total: null,
        desc: `存檔中的劇情代號「${id}」（第 ${(Number(st?.step) || 0) + 1} 步）目前找不到對應內容；請回報巫師處理。`,
        progress: null,
      });
    }
    let canTravel = false;
    try {
      canTravel = !!w.d.nav?.questRoom(p);
    } catch {
      canTravel = false;
    }
    // 任務本身已經列在上面，「下一步」挑別的建議（學武功、突破、去哪裡練功……）
    const tips = w.d.guide ? w.d.guide.next(p) : [];
    // 還沒接的劇情與支線（所有世界）：從誰開始、在哪裡、可得什麼裝備；網頁版依世界分頁
    for (const { line, locked, gear } of w.d.story?.available(p, true) || []) {
      entries.push({ kind: 'side', world: this.worldOf(line.zone), title: `${line.title}（${w.d.story.levelsOf(line)}）`, step: null, total: null, desc: [`${w.d.story.startHint(line)}${gear.length ? `；可得 ${gear.map((g) => g.name).join('、')}` : ''}`, ...(locked ? w.d.require.storyLock(p, line) : [])].join('　▸ '), progress: null });
    }
    // 已完成：主線各步與完成的劇情線
    const done = [
      ...this.world.ed.main.slice(0, p.quests.main.step).map((q) => ({ kind: 'done', world: this.world.ed.homeName, title: `主線：${q.title}`, desc: q.desc })),
      ...(p.quests.linesDone || []).map((id) => w.d.story?.lines.get(id)).filter(Boolean)
        .map((line) => ({ kind: 'done', world: this.worldOf(line.zone), title: line.title, desc: line.finale || line.thanks || '' })),
    ];
    // v83：escort／track 等外掛任務在 origQuest 回傳後才 push；用 push hook 也替它們補四欄導引。
    if (R?.entryGuide) {
      const basePush = entries.push.bind(entries);
      entries.push = (...items) => basePush(...items.map((it) => {
        try { return R.entryGuide(p, it); } catch { return it; }
      }));
    }
    return { entries, done, worlds: this.questWorlds(p), here: this.worldOf(p.room()?.zone), canTravel, next: tips.find((t) => !/^①/.test(t)) || null };
  },

  // v83：房間 NPC 即時標記（! 可接新劇情／? 可覆命或下一步 ask）。回傳 { protoId: {accept, ask, mark} }。
  npcMarks(p, room = null) {
    const w = this.world;
    const r = room || p?.room?.();
    const out = {};
    if (!p || !r) return out;
    const add = (protoId, kind) => {
      if (!protoId || !w.protos.has(protoId)) return;
      const e = (out[protoId] ||= { accept: false, ask: false, mark: '' });
      e[kind] = true;
    };
    const here = r.id;
    for (const { line, locked } of w.d.story?.available?.(p, true) || []) {
      if (locked) continue;
      if (line.giver && w.d.nav.spawnRoomOf(line.giver) === here) add(line.giver, 'accept');
    }
    for (const [line, st] of w.d.story?.active?.(p) || []) {
      const step = w.d.story.current(line, st);
      if (step?.goal && ['ask', 'give'].includes(step.goal.type) && step.goal.npc && w.d.nav.spawnRoomOf(step.goal.npc) === here) add(step.goal.npc, 'ask');
    }
    const main = this.world.ed.main[p.quests.main.step];
    if (main?.goal && ['ask', 'give'].includes(main.goal.type) && main.goal.npc && w.d.nav.spawnRoomOf(main.goal.npc) === here) add(main.goal.npc, 'ask');
    for (const s of w.d.quest?.sectList?.(p) || (p.quests.sect ? [p.quests.sect] : [])) {
      if (s.n >= s.count) {
        const giver = s.giver || p.masterForFamily?.(s.family) || p.master;
        if (giver && w.d.nav.spawnRoomOf(giver) === here) add(giver, 'ask');
      }
    }
    for (const e of Object.values(out)) e.mark = `${e.accept ? '!' : ''}${e.ask ? '?' : ''}`;
    return out;
  },

  // ---------- 師門 ----------
  sects(p) {
    const w = this.world;
    const S = w.d.sect;
    const here = this.worldOf(p.room()?.zone);
    if (!S) return { worlds: [], here, joinedCount: 0, totalSlots: this.world.ed.totalSlots, sects: [] };
    const joinedMap = new Map((p.sectList?.() || []).map((x) => [x.family, x]));
    const worlds = S.worlds().map((wg) => ({
      name: wg.world,
      limit: wg.limit,
      used: (p.sectsInRegion?.(wg.world) || []).length,
      count: wg.sects.length,
    }));
    const sects = S.all().map((s) => {
      const mem = joinedMap.get(s.id);
      return {
        id: s.id,
        name: s.name,
        world: s.world,
        alignment: s.alignment,
        desc: s.desc,
        roots: s.roots,
        limit: s.limit,
        joined: !!mem,
        contrib: mem?.contrib || 0,
        masterId: mem?.master || null,
        primaryRoomId: s.primaryRoomId,
        primaryRoomName: s.primaryRoomName,
        transport: s.transport?.label || '',
        lodge: s.lodge ? `${s.lodge.place}（${s.lodge.roomName}）` : null,
        rank1: s.rank1.map((m) => ({
          id: m.id, name: m.name, level: m.level, roomId: m.roomId, roomName: m.roomName, transport: m.transport?.label || '',
        })),
        rank2: s.rank2.map((m) => ({
          id: m.id, name: m.name, level: m.level, minExp: m.minExp, minContrib: m.minContrib,
          roomId: m.roomId, roomName: m.roomName, transport: m.transport?.label || '',
        })),
        force: s.force?.name || null,
        skills: s.skills.filter((sk) => !sk.isFamilyForce).map((sk) => ({
          id: sk.id, name: sk.name, catText: sk.catText, max: sk.max, rankRequired: sk.rankRequired,
          performs: sk.performs.map((pf) => pf.name),
        })),
        manual: s.items.manual?.name || null,
        token: s.items.token?.name || null,
        title: s.title,
      };
    });
    return { worlds, here, joinedCount: joinedMap.size, totalSlots: this.world.ed.totalSlots, sects };
  },

  // ---------- 商店 ----------
  shop(p) {
    const w = this.world;
    const s = p.room().livings().find((l) => l instanceof Npc && l.shop && l.unconscious <= 0);
    if (!s) return null;
    const I = w.d.items;
    const items = s.shop.sells
      .map((ref) => {
        const id = w.resolveId(s.proto.zone, ref);
        const proto = w.protos.get(id);
        if (!proto) return null;
        const it = I ? w.clone(id) : null;
        return {
          ref: proto.ids?.[0] || proto.name, name: proto.name, price: proto.value,
          stats: it && I ? I.stats(it) : '', req: it && I ? I.reqText(it) : null, reqOk: !it || !I || !I.canEquip(p, it),
        };
      })
      .filter(Boolean);
    return { keeper: s.name, items };
  },

  // ---------- 區域地圖 ----------
  // 以 BFS 從區域裡第一個房間攤開格子座標：x 往東、y 往南、z 往上
  zoneMap(zoneId, player = null) {
    const cached = this.mapCache.get(zoneId);
    if (cached) return player ? this.zoneMapDynamic(cached, player) : cached;
    const w = this.world;
    const z = w.zones.get(zoneId);
    const questGivers = new Set();
    for (const line of w.d.story?.lines?.values() || []) {
      if (line.giver) questGivers.add(line.giver);
      for (const st of line.steps || []) if (st.goal?.npc) questGivers.add(st.goal.npc);
    }
    const ids = [...w.rooms.values()].filter((r) => r.zone === zoneId).map((r) => r.id);
    const pos = new Map();
    const used = new Set();
    const cell = (x, y, z) => `${x},${y},${z}`;
    const place = (id, x, y, zz) => {
      let k = cell(x, y, zz);
      let dx = 0;
      while (used.has(k) && dx < 3) {
        dx += 1;
        k = cell(x + dx * 0.34, y, zz);
      }
      used.add(k);
      pos.set(id, { x: x + dx * 0.34, y, z: zz });
    };
    // 沿著方向找空格：目標格被占了就再往前延伸（最多 4 格），連線變長但房間不會疊在一起
    const placeAlong = (id, c, vx, vy) => {
      for (let k = 1; k <= 4; k++) {
        const x = c.x + vx * k;
        const y = c.y + vy * k;
        if (!used.has(cell(x, y, c.z))) return place(id, x, y, c.z);
      }
      return place(id, c.x + vx, c.y + vy, c.z);
    };
    for (const startId of ids) {
      if (pos.has(startId)) continue;
      // 不相連的區塊往右擺
      const maxX = pos.size ? Math.max(...[...pos.values()].map((v) => v.x)) + 3 : 0;
      place(startId, Math.round(maxX), 0, 0);
      const queue = [startId];
      while (queue.length) {
        const cur = queue.shift();
        const c = pos.get(cur);
        for (const [dir, to] of Object.entries(w.room(cur)?.exits || {})) {
          const r = w.room(to);
          if (!r || r.zone !== zoneId || pos.has(to)) continue;
          const v = DIR_VEC[dir];
          if (v) placeAlong(to, c, v[0], v[1]);
          else if (dir === 'up') place(to, c.x, c.y, c.z + 1);
          else if (dir === 'down') place(to, c.x, c.y, c.z - 1);
          else placeAlong(to, c, 1, 1);
          queue.push(to);
        }
      }
    }
    const scenes = new Map(ids.map((id) => [id, w.d.here.scene(w.room(id))]));
    const alt = altitudes(ids.map((id) => w.room(id)), scenes);
    const data = {
      zone: zoneId, name: z?.name || zoneId, portalInfo: w.d.nav?.portalInfo?.(zoneId) || null,
      rooms: ids.map((id) => {
        const r = w.room(id);
        const q = pos.get(id);
        const npcs = [];
        for (const sp of r.spawns || []) {
          const p = w.protos.get(sp.id);
          if (p) npcs.push(p);
        }
        for (const l of r.livings?.() || []) if (l instanceof Npc) npcs.push(l.proto || l);
        const masterNpcs = npcs.filter((n) => n.master && !n.master.public);
        const hasMaster = masterNpcs.length > 0;
        const masterNames = [...new Set(masterNpcs.map((n) => `${w.d.rank?.familyName?.(n.master.family) || ''}・${n.name}`))];
        const hasShop = npcs.some((n) => n.shop);
        const hasQuest = npcs.some((n) => n.master || n.bounty || questGivers.has(n.id)
          || Object.keys(n.ask || {}).some((k) => /任務|劇情|懸賞|委託|quest|打聽/i.test(k)));
        // danger：會主動攻擊的敵人最高等級（客戶端拿去和玩家實力比，畫紅框或橘框）
        return {
          id, name: r.name, x: q.x, y: q.y, z: q.z, exits: { ...r.exits }, ...scenes.get(id), alt: alt.get(id),
          danger: w.d.service?.dangerOf(id) || 0, inn: !!w.d.service?.canRestHere(r),
          safe: r.has?.('safe') ?? r.flags?.has?.('safe') ?? false, portal: r.has?.('portal') ?? r.flags?.has?.('portal') ?? false, hasMaster, masterNames, hasShop, hasQuest, quest: hasQuest, questTarget: false,
        };
      }),
    };
    this.mapCache.set(zoneId, data);
    return player ? this.zoneMapDynamic(data, player) : data;
  },

  // v83：依玩家目前主線／劇情／師門／懸賞／押鏢／緝捕目標動態標記「任」。
  zoneMapDynamic(data, player) {
    const w = this.world;
    let targets = new Set();
    try {
      targets = w.d.require?.questTargetRooms?.(player) || new Set();
    } catch {
      targets = new Set();
    }
    if (!targets.size) return data;
    return {
      ...data,
      rooms: data.rooms.map((r) => targets.has(r.id) ? { ...r, questTarget: true, hasQuest: true, quest: true } : r),
    };
  },

  map(p) {
    const room = p.room();
    return room ? this.zoneMap(room.zone, p) : null;
  },

  // ---------- 推送 ----------
  build(p, panel) {
    if (panel === 'inv') return this.inv(p);
    if (panel === 'skills') return this.skills(p);
    if (panel === 'quest') return this.quest(p);
    if (panel === 'sects') return this.sects(p);
    if (panel === 'shop') return this.shop(p);
    if (panel === 'map') return this.map(p);
    if (panel === 'here') return this.world.d.here.build(p);
    return null;
  },

  // 值得停一下的時刻：畫面上演一小段（突破、令牌合一）。文字照常送出，這只是配圖
  moment(p, kind, data = {}) {
    if (p?.session?.conn.panels && !p.settings?.screenreader) p.session.data('moment', { kind, glyph: this.world.d.here.glyphOf(p, 'me'), ...data });
  },

  // 只送網頁客戶端（conn.panels 為真）；force 時不管有沒有變都送
  push(p, only = null, force = false) {
    const s = p?.session;
    if (!s || !s.conn.panels || !p.room()) return;
    s.panelSig ||= {};
    for (const panel of only ? [only] : PANELS) {
      let data;
      try {
        data = this.build(p, panel);
      } catch (e) {
        this.world.log('ui 面板錯誤', panel, e?.stack || e);
        continue;
      }
      // 地圖只看區域，不必每次比對整份
      const sig = panel === 'map' ? data?.zone || '' : JSON.stringify(data);
      if (!force && s.panelSig[panel] === sig) continue;
      s.panelSig[panel] = sig;
      s.data(panel, data);
    }
  },
};

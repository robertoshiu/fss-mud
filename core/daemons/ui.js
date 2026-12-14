// UI_D：網頁客戶端面板的結構化資料（背包、武功、任務、商店、區域地圖）。
// 每次指令後與心跳時比對內容簽章，有變動才推送；格式見 docs/client-protocol.md。

import { Item, Npc } from '../entity.js';
import { DIR_VEC } from '../text.js';
import { REALMS } from '../realms.js';
import { MAIN } from '../content/quests.js';

const PANELS = ['inv', 'skills', 'quest', 'shop', 'map'];

function canLearnFrom(me, npc) {
  const m = npc.master;
  if (!m) return false;
  if (m.public) return true;
  if (me.family !== m.family) return false;
  return m.rank === 1 || me.master === npc.protoId;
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
    const canSell = npcFlag('pawn');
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
      if (canSell && !it.equipped && !quest && it.value > 0) actions.push('sell');
      if (canStore && !it.equipped) actions.push('store');
      if (!it.equipped) actions.push('give');
      if (smith && I.isGear(it) && (it.plus || 0) < 10) actions.push('enhance');
      const need = I ? I.reqRealm(it) : 0;
      return {
        key: `@${it.uid}`,
        name: it.name,
        quality: it.quality || 'common',
        type: it.type || 'misc',
        slot: it.weapon ? 'weapon' : it.armor?.slot || null,
        equipped: !!it.equipped,
        count,
        value: it.value || 0,
        weight: it.weight || 0,
        quest,
        req: need ? REALMS[need].name : null,
        reqOk: !need || (p.realm || 0) >= need,
        stats: I ? I.stats(it) : '',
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
        const enabledAs = Object.entries(p.enabled).filter(([, v]) => v === k).map(([c]) => c);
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
            return d && (!d.family || d.family === p.family);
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
        .map((pf) => ({ key: `${pf.cat}.${pf.key}`, name: pf.name, cost: pf.cost, wait: S.cooldownLeft(p, pf), ok: p.neili >= pf.cost })),
    };
  },

  // ---------- 任務 ----------
  quest(p) {
    const w = this.world;
    const entries = [];
    const main = MAIN[p.quests.main.step];
    if (main) {
      entries.push({
        kind: 'main', title: main.title, step: p.quests.main.step + 1, total: MAIN.length, desc: main.desc,
        progress: main.goal.count > 1 ? `${w.d.quest.progress(p, main)}/${main.goal.count}` : null,
      });
    }
    const s = p.quests.sect;
    if (s) entries.push({ kind: 'sect', title: '師門任務', step: null, total: null, desc: s.n >= s.count ? `已完成，回去向師父覆命（ask 師父 about 任務）。` : `擊殺${s.name}`, progress: `${s.n}/${s.count}` });
    const b = p.quests.bounty;
    if (b) entries.push({ kind: 'bounty', title: '懸賞', step: null, total: null, desc: b.text, progress: `${b.n}/${b.count}` });
    for (const [line, st] of w.d.story?.active(p) || []) {
      const step = line.steps[st.step];
      if (!step) continue;
      const need = step.goal.count || 1;
      entries.push({ kind: 'story', title: `${line.title}：${step.title}`, step: st.step + 1, total: line.steps.length, desc: step.desc, progress: need > 1 ? `${st.n || 0}/${need}` : null });
    }
    let canTravel = false;
    try {
      canTravel = !!w.d.nav?.questRoom(p);
    } catch {
      canTravel = false;
    }
    // 任務本身已經列在上面，「下一步」挑別的建議（學武功、突破、去哪裡練功……）
    const tips = w.d.guide ? w.d.guide.next(p) : [];
    return { entries, canTravel, next: tips.find((t) => !/^(主線|劇情)「/.test(t)) || null };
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
        const need = it && I ? I.reqRealm(it) : 0;
        return {
          ref: proto.ids?.[0] || proto.name, name: proto.name, price: proto.value,
          stats: it && I ? I.stats(it) : '', req: need ? REALMS[need].name : null,
        };
      })
      .filter(Boolean);
    return { keeper: s.name, items };
  },

  // ---------- 區域地圖 ----------
  // 以 BFS 從區域裡第一個房間攤開格子座標：x 往東、y 往南、z 往上
  zoneMap(zoneId) {
    if (this.mapCache.has(zoneId)) return this.mapCache.get(zoneId);
    const w = this.world;
    const z = w.zones.get(zoneId);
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
    const data = {
      zone: zoneId, name: z?.name || zoneId,
      rooms: ids.map((id) => {
        const r = w.room(id);
        const q = pos.get(id);
        // danger：會主動攻擊的敵人最高等級（客戶端拿去和玩家實力比，畫紅框或橘框）
        return { id, name: r.name, x: q.x, y: q.y, z: q.z, exits: { ...r.exits }, danger: w.d.service?.dangerOf(id) || 0, inn: !!w.d.service?.canRestHere(r) };
      }),
    };
    this.mapCache.set(zoneId, data);
    return data;
  },

  map(p) {
    const room = p.room();
    return room ? this.zoneMap(room.zone) : null;
  },

  // ---------- 推送 ----------
  build(p, panel) {
    if (panel === 'inv') return this.inv(p);
    if (panel === 'skills') return this.skills(p);
    if (panel === 'quest') return this.quest(p);
    if (panel === 'shop') return this.shop(p);
    if (panel === 'map') return this.map(p);
    return null;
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

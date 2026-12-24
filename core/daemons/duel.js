// DUEL_D：「戰況」面板——網頁客戶端的對戰場。只旁聽戰鬥、不參與結算：
// 不改任何數值，也不動用世界的亂數。格式見 docs/client-protocol.md。
//
// 戰鬥中每個脈衝（0.25 秒）整理一次，有變才送；同一個脈衝內的出招合併成一包 fx。

import { PULSE_MS, PULSES_PER_HB } from '../world.js';

const MAX_SIDE = 8; // 一邊最多送幾個人
const MAX_FX = 24;

export default {
  init(world) {
    this.world = world;
    this.fx = new Map(); // 玩家 → 還沒送出的出招
    this.open = new Map(); // 玩家 → 上次送出的內容（戰鬥中才有）
  },

  key: (l) => `@${l.uid}`,
  watching: (p) => !!p.session?.conn.panels,

  // 記一筆出招：kind＝hit｜dodge｜parry｜heal｜down。只給同一個房間裡正在交手、又有畫面的玩家
  note(kind, a, t, more = {}) {
    const room = t?.room?.();
    if (!room) return;
    for (const p of this.world.players.values()) {
      if (!this.watching(p) || p.room() !== room) continue;
      if (p !== a && p !== t && !p.isFighting()) continue;
      if (!this.fx.has(p)) this.fx.set(p, []);
      const list = this.fx.get(p);
      if (list.length < MAX_FX || kind === 'down') list.push({ kind, from: a ? this.key(a) : null, to: this.key(t), ...more });
    }
  },

  // 蓄力中的人哪一個脈衝會出手：下一次心跳；被定住就往後延，昏過去就說不準（null）
  strikeAt(l) {
    if (l.unconscious > 0) return null;
    const now = this.world.pulses;
    return now - (now % PULSES_PER_HB) + PULSES_PER_HB * Math.max(1, l.busy || 0);
  },

  unit(p, l) {
    const H = this.world.d.here;
    const kind = l === p ? 'me' : H.kindOf(l);
    const at = l.charging ? this.strikeAt(l) : null;
    return {
      key: this.key(l), name: l.name, glyph: H.glyphOf(l, kind), kind, rank: l.rank || null,
      hp: Math.max(0, l.mech ? l.mech.hp : l.hp), maxHp: l.mech ? l.mech.maxHp : l.maxHp,
      guard: l.guard > 0, busy: l.busy > 0, down: l.unconscious > 0,
      charging: l.charging ? { name: l.charging.name, at, from: l.chargedAt ?? this.world.pulses } : null,
    };
  },

  build(p) {
    const room = p.room();
    const here = (l) => l.env && !l.dead && l.room() === room;
    const foes = p.targets.filter(here);
    const allies = room.livings().filter((l) => l !== p && !foes.includes(l) && l.targets?.some((t) => foes.includes(t)));
    return { me: this.unit(p, p), foes: foes.slice(0, MAX_SIDE).map((l) => this.unit(p, l)), allies: allies.slice(0, MAX_SIDE).map((l) => this.unit(p, l)), more: Math.max(0, foes.length - MAX_SIDE) };
  },

  // 有變才送。蓄力的剩餘毫秒在送出的當下才算，客戶端不必知道伺服器的時鐘
  push(p) {
    if (!this.watching(p)) return this.drop(p);
    const fx = this.fx.get(p) || [];
    this.fx.delete(p);
    const on = !p.dead && p.isFighting() && !!p.room();
    if (!on) {
      if (this.open.delete(p) || fx.length) {
        p.session.data('battle', { over: true, fx });
        // 被打倒或對手被別人收拾時，結算過程不會再送狀態；補一次，畫面才不會停在「戰鬥中」
        this.world.d.login.sendVitals(p);
      }
      return undefined;
    }
    const d = this.build(p);
    const sig = JSON.stringify(d);
    if (this.open.get(p) === sig && !fx.length) return undefined;
    this.open.set(p, sig);
    const ms = (at) => (at - this.world.pulses) * PULSE_MS;
    for (const u of [d.me, ...d.foes, ...d.allies]) {
      const c = u.charging;
      if (c) u.charging = { name: c.name, id: `${c.from}:${c.at}`, left: c.at === null ? null : ms(c.at), total: c.at === null ? null : (c.at - c.from) * PULSE_MS };
    }
    return p.session.data('battle', { ...d, fx });
  },

  drop(p) {
    this.fx.delete(p);
    this.open.delete(p);
  },

  // 每個脈衝的最後
  pulse() {
    for (const p of this.world.players.values()) {
      if (this.watching(p) && (p.isFighting() || this.open.has(p) || this.fx.has(p))) this.push(p);
    }
    for (const m of [this.fx, this.open]) for (const p of m.keys()) if (this.world.players.get(p.id) !== p) m.delete(p);
  },
};

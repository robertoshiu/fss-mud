// 世界：原型註冊、實例化、排程（pulse 250ms、heart_beat 2 秒、每分鐘、zone reset）、call_out。

import { Room, Item, Npc, Living, Player } from './entity.js';
import { makeRng } from './rng.js';
import { resolveEdition } from './editions.js';
import { FANREN_LEVEL_CAP } from './fanren-realms.js';
import { GROUND_RESET } from './content/training-grounds.js';

export const PULSE_MS = 250;
export const PULSES_PER_HB = 8; // 2 秒
const PULSES_PER_MIN = 240;
// v94：全服模擬玩家固定 222 位；啟動與 validate 都據此驗收。
export const EXPECTED_SIM_PLAYERS = 222;

export class World {
  constructor({ storage, seed, config = {}, logger } = {}) {
    this.storage = storage;
    this.ed = resolveEdition(config.edition);
    this.config = { startRoom: this.ed.startRoom, autosaveMin: 5, cometEveryMin: 120, cometLastMin: 15, ...config };
    if (!this.ed.comet) this.config.cometEveryMin = 0;
    // 其他版本不吃原版 config.json 的起始房間
    if (this.ed.zones && !this.ed.zones.includes(String(this.config.startRoom).split('/')[0])) this.config.startRoom = this.ed.startRoom;
    this.rng = makeRng(seed);
    this.log = logger || ((...a) => console.log('[world]', ...a));
    this.protos = new Map();
    this.zones = new Map();
    this.rooms = new Map();
    this.livings = new Set();
    this.players = new Map();
    this.d = {};
    this.cmds = new Map();
    this.cmdList = [];
    this.content = {};
    this.state = { nations: {}, claims: {}, top: {}, kensei: null, epoch: Date.now(), comet: null, nextNation: 1 };
    this.pulses = 0;
    this.timers = [];
    this.interval = null;
  }

  // ---------- 載入 ----------
  registerDaemon(name, daemon) {
    this.d[name] = daemon;
    if (daemon.init) daemon.init(this);
  }

  registerCommands(list) {
    for (const base of list) {
      const c = this.ed.commandHelp[base.name] ? { ...base, ...this.ed.commandHelp[base.name] } : base;
      this.cmdList.push(c);
      for (const n of [c.name, ...(c.aliases || [])]) this.cmds.set(n, c);
    }
  }

  resolveId(zoneId, ref) {
    return String(ref).includes('/') ? ref : `${zoneId}/${ref}`;
  }

  load(content) {
    this.content = content;
    for (const z of content.zones) {
      this.zones.set(z.id, { id: z.id, name: z.name, reset: z.reset || 600, nextReset: 0, rooms: [], world: z.world || null, aura: z.aura || null, story: z.story || null, stories: [z.story, ...(z.stories || [])].filter(Boolean) });
      for (const [lid, p] of Object.entries(z.npcs || {})) {
        const npc = { ...p, id: `${z.id}/${lid}`, kind: 'npc', zone: z.id };
        // 師傅與 50 級以上高階對手不吃 nokill：載入時拿掉 nokill，可挑戰、可擊殺、陣亡公告。
        // 50 級以下的一般 NPC（村民、掌櫃、說書人）仍保留 nokill。原始內容的 nokill 不動，
        // 讓 items.sourceLevels 仍可把這些 NPC 身上的裝備排除在一般來源之外。
        if (Array.isArray(npc.flags) && npc.flags.includes('nokill') && ((npc.level || 0) > 50 || npc.master)) {
          npc.flags = npc.flags.filter((f) => f !== 'nokill');
        }
        this.protos.set(`${z.id}/${lid}`, npc);
      }
      for (const [lid, p] of Object.entries(z.items || {})) {
        if (z.npcs?.[lid]) this.log(`警告：${z.id}/${lid} 同時是 NPC 與物品，物品版本被忽略`);
        else this.protos.set(`${z.id}/${lid}`, { ...p, id: `${z.id}/${lid}`, kind: 'item', zone: z.id });
      }
    }
    // 詩號補充檔（content/poems.js）覆蓋區域檔裡的 poem
    for (const [id, lines] of Object.entries(content.poems || {})) {
      const p = this.protos.get(id);
      if (!p || p.kind !== 'npc') this.log(`警告：詩號補充檔裡的 ${id} 不是存在的 NPC`);
      else p.poem = Array.isArray(lines) && lines.filter(Boolean).length ? lines.filter(Boolean) : null;
    }
    for (const z of content.zones) {
      for (const [lid, p] of Object.entries(z.rooms || {})) {
        const id = `${z.id}/${lid}`;
        const exits = {};
        for (const [dir, to] of Object.entries(p.exits || {})) exits[dir] = this.resolveId(z.id, to);
        const spawns = (p.spawns || []).map((s) => ({
          kind: s.npc ? 'npc' : 'item',
          id: this.resolveId(z.id, s.npc || s.item),
          max: s.max || 1,
        }));
        const proto = { ...p, id, zone: z.id, exits, spawns, kind: 'room' };
        const room = new Room(this, proto);
        this.rooms.set(id, room);
        this.zones.get(z.id).rooms.push(room);
      }
    }
    for (const zone of this.zones.values()) this.resetZone(zone);
    this.nextTraining = GROUND_RESET;
    // 模擬玩家：開服就在各世界的練功路線上生成（見 daemons/sim.js）
    if (this.zones.has('sim')) this.safe(() => this.d.sim?.spawnAll());
  }

  // 暫時換一組亂數執行 fn（模擬玩家的戰鬥用自己的亂數，不影響世界亂數）
  withRng(rng, fn) {
    const old = this.rng;
    this.rng = rng;
    try {
      return fn();
    } finally {
      this.rng = old;
    }
  }

  // 檢查所有參照：給測試與啟動時用
  validate() {
    const problems = [];
    for (const room of this.rooms.values()) {
      for (const [dir, to] of Object.entries(room.exits)) if (!this.rooms.has(to)) problems.push(`${room.id} 出口 ${dir} → ${to} 不存在`);
      for (const s of room.spawns) if (!this.protos.has(s.id)) problems.push(`${room.id} spawn ${s.id} 不存在`);
    }
    const skills = this.content.skills || {};
    for (const [id, f] of Object.entries(this.ed.families)) {
      if (!this.rooms.has(f.home)) problems.push(`門派 ${id} 的 home ${f.home} 不存在`);
      if (f.force && !skills[f.force]) problems.push(`門派 ${id} 的內功 ${f.force} 不存在`);
      if ((f.ranks || []).length !== 6) problems.push(`門派 ${id} 的稱號要有 6 個`);
      if (!f.world) problems.push(`門派 ${id} 沒有 world`);
    }
    for (const p of this.protos.values()) {
      if (p.kind === 'npc') {
        for (const ref of [p.weapon, ...(p.wear || []), ...(p.carry || []), ...(p.drops || []).map((d) => d.item)]) {
          if (ref && !this.protos.has(this.resolveId(p.zone, ref))) problems.push(`${p.id} 參照物品 ${ref} 不存在`);
        }
        for (const s of Object.keys(p.skills || {})) if (!skills[s]) problems.push(`${p.id} 技能 ${s} 不存在`);
        for (const s of Object.keys(p.master?.teaches || {})) if (!skills[s]) problems.push(`${p.id} 教授 ${s} 不存在`);
        if (p.master && !p.master.public && !this.ed.families[p.master.family]) problems.push(`${p.id} 拜師門派 ${p.master.family} 不存在`);
        for (const ref of p.shop?.sells || []) if (!this.protos.has(this.resolveId(p.zone, ref))) problems.push(`${p.id} 販售 ${ref} 不存在`);
      }
      if (p.kind === 'item' && p.weapon && !skills[p.weapon.skill]) problems.push(`${p.id} 武器技能 ${p.weapon.skill} 不存在`);
      // 防具統一用 armor.ac（護甲值）與 armor.slot；不允許只寫 armor.defense 之類的別名，避免讀到 undefined 得到 0。
      if (p.armor) {
        if (!Number.isFinite(p.armor.ac)) problems.push(`${p.id} 的 armor.ac 不是有限數字（防具護甲統一用 armor.ac）`);
        if (typeof p.armor.slot !== 'string' || !p.armor.slot) problems.push(`${p.id} 的 armor.slot 缺少或不是字串`);
        if (p.armor.defense !== undefined) problems.push(`${p.id} 使用廢棄欄位 armor.defense，請改用 armor.ac`);
      }
    }
    // v94：所有具等級的 proto（NPC／模擬玩家）必須是有限數字且不得超過凡修上限 1110。
    for (const p of this.protos.values()) {
      if (p.kind !== 'npc' && p.level === undefined) continue;
      if (!Number.isFinite(p.level)) problems.push(`${p.id} 等級不是有限數字：${p.level}`);
      else if (p.level > FANREN_LEVEL_CAP) problems.push(`${p.id} 等級 ${p.level} 超過上限 ${FANREN_LEVEL_CAP}`);
    }
    // v94：222 位模擬玩家啟動防重名（不改世界狀態；只讀目前存活且在場的模擬玩家）。
    const sims = this.d.sim?.all?.() || [];
    const expected = this.ed.zones ? this.ed.simSects.reduce((n, s) => n + Math.min(3, s.members.length), 0) : EXPECTED_SIM_PLAYERS;
    if (sims.length !== expected) {
      problems.push(`模擬玩家應有 ${expected} 位，實際 ${sims.length} 位`);
    }
    const simNames = new Set(sims.map((s) => s.name));
    if (simNames.size !== expected) {
      problems.push(`模擬玩家應有 ${expected} 個唯一名稱，實際 ${simNames.size} 個`);
    }
    const npcNames = [...new Set([...this.protos.values()]
      .filter((p) => p.kind === 'npc' && !p.sim && p.zone !== 'sim')
      .map((p) => p.name)
      .filter((n) => typeof n === 'string' && n.length > 0))];
    const seenCollision = new Set();
    for (const sim of sims) {
      const m = sim.name;
      if (typeof m !== 'string' || !m) continue;
      for (const n of npcNames) {
        const hit = m === n || (m !== n && (m.includes(n) || n.includes(m)));
        if (!hit) continue;
        const key = `${m}\u0000${n}`;
        if (seenCollision.has(key)) continue;
        seenCollision.add(key);
        problems.push(`模擬玩家「${m}」與 NPC「${n}」名稱重複或互含`);
      }
    }
    for (const s of sims) {
      if (!Number.isFinite(s.level)) problems.push(`模擬玩家 ${s.name || s.protoId || '?'} 等級不是有限數字`);
      else if (s.level > FANREN_LEVEL_CAP) problems.push(`模擬玩家 ${s.name || s.protoId || '?'} 等級 ${s.level} 超過上限 ${FANREN_LEVEL_CAP}`);
    }
    // 全域招式重名檢查：所有武功檔合併後，不允許不同絕招共用相同名稱。
    const performOwners = new Map();
    for (const [skillId, def] of Object.entries(skills)) {
      for (const [pfKey, pf] of Object.entries(def?.performs || {})) {
        const pfName = String(pf?.name || '').trim();
        if (!pfName) continue;
        const ref = `${skillId}.${pfKey}`;
        const prev = performOwners.get(pfName);
        if (prev) problems.push(`招式名稱重複：「${pfName}」同時出現在 ${prev} 與 ${ref}`);
        else performOwners.set(pfName, ref);
      }
    }
    return problems;
  }

  // ---------- 實例 ----------
  clone(id) {
    const proto = this.protos.get(id);
    if (!proto) throw new Error(`沒有這個原型：${id}`);
    if (proto.kind === 'item') return new Item(this, proto);
    if (proto.kind === 'npc') {
      const npc = new Npc(this, proto);
      this.livings.add(npc);
      const equipOne = (ref, slotHint) => {
        const it = this.clone(this.resolveId(proto.zone, ref));
        it.moveTo(npc);
        const slot = slotHint || it.armor?.slot;
        if (slot) {
          it.equipped = slot;
          npc.equip[slot] = it;
        }
      };
      if (proto.weapon) equipOne(proto.weapon, 'weapon');
      for (const w of proto.wear || []) equipOne(w);
      for (const c of proto.carry || []) this.clone(this.resolveId(proto.zone, c)).moveTo(npc);
      return npc;
    }
    throw new Error(`${id} 不能 clone`);
  }

  room(id) {
    return this.rooms.get(id) || null;
  }

  // 移除一個活物（死亡、下線）
  removeLiving(l) {
    if (this.d.combat) this.d.combat.stopAll(l);
    l.moveTo(null);
    this.livings.delete(l);
    if (l instanceof Player) this.players.delete(l.id);
  }

  addPlayer(p) {
    this.players.set(p.id, p);
    this.livings.add(p);
  }

  findPlayer(word) {
    const w = String(word || '').toLowerCase();
    for (const p of this.players.values()) if (p.id === w || p.name === word) return p;
    return null;
  }

  onlinePlayers() {
    return [...this.players.values()].filter((p) => p.session);
  }

  broadcastAll(text, filter = () => true) {
    for (const p of this.players.values()) if (filter(p)) p.tell(text);
  }

  // ---------- 排程 ----------
  callOut(fn, seconds) {
    const t = { at: this.pulses + Math.max(1, Math.round((seconds * 1000) / PULSE_MS)), fn };
    this.timers.push(t);
    return t;
  }

  removeCallOut(t) {
    const i = this.timers.indexOf(t);
    if (i >= 0) this.timers.splice(i, 1);
  }

  pulse() {
    this.pulses++;
    if (this.timers.length) {
      const due = this.timers.filter((t) => t.at <= this.pulses);
      if (due.length) {
        this.timers = this.timers.filter((t) => t.at > this.pulses);
        for (const t of due) this.safe(t.fn);
      }
    }
    if (this.pulses % PULSES_PER_HB === 0) this.heartbeat();
    if (this.pulses % PULSES_PER_MIN === 0) this.minute();
    if (this.pulses % 4 === 0) {
      const sec = this.pulses / 4;
      for (const z of this.zones.values()) if (sec >= z.nextReset) this.resetZone(z);
      if (sec >= (this.nextTraining ?? 0)) this.resetTraining();
    }
    this.safe(() => this.d.duel?.pulse());
  }

  // 測試用：快轉 n 秒
  advance(seconds) {
    const n = Math.round((seconds * 1000) / PULSE_MS);
    for (let i = 0; i < n; i++) this.pulse();
  }

  heartbeat() {
    for (const l of [...this.livings]) {
      if (!l.env) continue;
      this.safe(() => this.d.life.heartBeat(l));
    }
  }

  minute() {
    this.safe(() => this.d.life.minute());
    this.safe(() => this.d.nature.minute());
    if (this.zones.has('sim')) this.safe(() => this.d.sim?.minute());
    const m = this.pulses / PULSES_PER_MIN;
    if (m % this.config.autosaveMin === 0) this.safe(() => this.saveAll());
  }

  // 低等區域（入口等級 60 以下）的一般怪物多生一隻、重生得比較快，新手才有東西打
  isLowZone(zone) {
    const lv = this.d.items?.zoneLevel(zone.id);
    return lv !== undefined && lv <= 60;
  }

  extraSpawn(protoId, zone) {
    const p = this.protos.get(protoId);
    if (!p?.level || !this.isLowZone(zone)) return 0;
    // 主線指定要打的那一隻不加（例如墜落地點的晶化野獸），免得新手被兩隻圍毆
    if (this.ed.main.some((q) => q.goal.target === protoId)) return 0;
    const f = p.flags || [];
    // 只加不主動攻擊的「怪物」：野獸、機械、非人的東西；師父、會說話的人物、商人、試煉塔的關卡都不加
    if (['boss', 'elite', 'shopkeeper', 'spar', 'guard', 'tower'].some((x) => f.includes(x))) return 0;
    if (this.d.combat.isProtected(p)) return 0;
    if (p.master || p.shop || p.ask) return 0;
    // 主動攻擊的不加：成群的主動怪多一隻，同等級的玩家就打不過了
    if (f.includes('aggressive')) return 0;
    const monster = f.includes('animal') || f.includes('machine') || p.gender === 'none';
    return monster ? 1 : 0;
  }

  resetZone(zone) {
    zone.nextReset = this.pulses / 4 + Math.min(zone.reset, this.isLowZone(zone) ? 240 : 420);
    this.resetRooms(zone, zone.rooms);
  }

  // 練功房（training 旗標）每 GROUND_RESET 秒自己補一次怪，不必等整區重生
  resetTraining() {
    this.nextTraining = this.pulses / 4 + GROUND_RESET;
    this.trainingRooms ||= [...this.rooms.values()].filter((r) => r.has('training'));
    for (const room of this.trainingRooms) this.resetRooms(this.zones.get(room.zone), [room]);
  }

  // 這個房間還要幾秒才補怪
  respawnIn(room) {
    const at = room.has('training') ? Math.min(this.nextTraining ?? Infinity, this.zones.get(room.zone).nextReset) : this.zones.get(room.zone)?.nextReset || 0;
    return Math.max(0, Math.ceil(at - this.pulses / 4));
  }

  resetRooms(zone, rooms) {
    for (const room of rooms) {
      for (const s of room.spawns) {
        if (!this.protos.has(s.id)) continue;
        if (s.kind === 'npc') {
          let n = 0;
          for (const l of this.livings) if (l.protoId === s.id && l.home === room.id && l.env) n++;
          const max = s.max + this.extraSpawn(s.id, zone);
          for (; n < max; n++) {
            const npc = this.clone(s.id);
            npc.home = room.id;
            npc.moveTo(room);
          }
        } else {
          let n = room.inv.filter((o) => o.protoId === s.id).length;
          for (; n < s.max; n++) this.clone(s.id).moveTo(room);
        }
      }
    }
  }

  safe(fn) {
    try {
      const r = fn();
      if (r && typeof r.catch === 'function') r.catch((e) => this.log('非同步錯誤', e?.stack || e));
    } catch (e) {
      this.log('錯誤', e?.stack || e);
    }
  }

  async saveAll() {
    for (const p of this.players.values()) await this.d.login.save(p);
    await this.storage.saveState(this.state);
  }

  start() {
    if (this.interval) return;
    this.interval = setInterval(() => this.pulse(), PULSE_MS);
  }

  stop() {
    clearInterval(this.interval);
    this.interval = null;
  }
}

export { Living, Player, Npc, Item, Room };

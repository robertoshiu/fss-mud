// 物件模型：Obj → Room / Item / Living → Npc / Player（仿 LPMud 的 blueprint 與 clone：原型存在 world.protos，這裡都是實例）。

import { FAMILIES, REALMS, sectLimit } from './realms.js';
import { capitalize, isAscii, pronoun } from './text.js';

let nextUid = 1;

export class Obj {
  constructor(world, proto = {}) {
    this.world = world;
    this.uid = nextUid++;
    this.protoId = proto.id || null;
    this.name = proto.name || '東西';
    this.ids = (proto.ids || []).map((x) => String(x).toLowerCase());
    // 原型的本地 id 也能當關鍵字，例如 ask hangar-chief、bai knight-senior
    const local = proto.id && proto.id.includes('/') ? proto.id.split('/')[1] : null;
    if (local && !this.ids.includes(local)) this.ids.push(local);
    this.desc = proto.desc || '';
    this.env = null;
    this.inv = [];
    this.flags = new Set(proto.flags || []);
  }

  get engName() {
    const first = this.ids[0];
    return first && isAscii(first) ? capitalize(first) : '';
  }

  short() {
    const e = this.engName;
    return e ? `${this.name}(${e})` : this.name;
  }

  has(flag) {
    return this.flags.has(flag);
  }

  match(word) {
    const w = String(word).toLowerCase().trim();
    return this.ids.includes(w) || this.name === word;
  }

  moveTo(dest) {
    if (this.env) {
      const i = this.env.inv.indexOf(this);
      if (i >= 0) this.env.inv.splice(i, 1);
    }
    this.env = dest || null;
    if (dest) dest.inv.push(this);
  }

  room() {
    let o = this.env;
    while (o && !(o instanceof Room)) o = o.env;
    return o;
  }

  tell() {}
}

export class Room extends Obj {
  constructor(world, proto) {
    super(world, proto);
    this.id = proto.id;
    this.zone = proto.zone;
    this.exits = { ...(proto.exits || {}) };
    this.details = proto.details || {};
    this.spawns = proto.spawns || [];
    this.floor = proto.floor || 0;
  }

  livings() {
    return this.inv.filter((o) => o instanceof Living);
  }

  players() {
    return this.inv.filter((o) => o instanceof Player);
  }

  items() {
    return this.inv.filter((o) => o instanceof Item);
  }

  broadcast(text, ...exclude) {
    for (const o of this.inv) if (o instanceof Living && !exclude.includes(o)) o.tell(text);
  }

  get outdoor() {
    return this.flags.has('outdoor');
  }

  mhAllowed() {
    return this.flags.has('outdoor') && !this.flags.has('nomh');
  }

  detail(word) {
    for (const [keys, text] of Object.entries(this.details)) {
      if (keys.split('|').some((k) => k === word || k.toLowerCase() === String(word).toLowerCase())) return text;
    }
    return null;
  }
}

export class Item extends Obj {
  constructor(world, proto = {}) {
    super(world, proto);
    this.type = proto.type || 'misc';
    this.unit = proto.unit || '個';
    this.weapon = proto.weapon || null;
    this.armor = proto.armor || null;
    this.food = proto.food || 0;
    this.drink = proto.drink || 0;
    this.uses = proto.uses ?? (proto.drink ? 5 : 0);
    this.book = proto.book || null;
    this.pill = proto.pill || null;
    this.value = proto.value || 0;
    this.weight = proto.weight ?? 1;
    this.equipped = null;
    this.gold = 0;
    this.req = proto.req || null;
    // 固定品質的獎勵物品可以在原型寫 quality 與 mods
    this.quality = proto.quality || 'common';
    this.mods = proto.mods ? { ...proto.mods } : null;
    this.plus = 0;
    this.affixNames = null;
  }

  get isContainer() {
    return this.type === 'corpse' || this.type === 'container';
  }

  toJSON() {
    const o = { p: this.protoId };
    if (this.equipped) o.eq = this.equipped;
    if (this.drink && this.uses !== undefined) o.u = this.uses;
    return this.world.d.items ? this.world.d.items.toJSON(this, o) : o;
  }
}

export class Living extends Obj {
  constructor(world, proto = {}) {
    super(world, proto);
    this.gender = proto.gender || 'male';
    this.title = proto.title || '';
    this.attrs = { str: 20, int: 20, con: 20, dex: 20, luck: 20, ...(proto.attrs || {}) };
    this.skills = {};
    this.pts = {};
    this.enabled = {};
    this.equip = {};
    this.exp = 0;
    this.pot = 0;
    this.gold = 0;
    this.realm = 0;
    this.family = null;
    this.maxNeili = 0;
    this.neili = 0;
    this.bonusHp = 0;
    this.bonusJing = 0;
    this.hp = 1;
    this.jing = 1;
    this.food = 0;
    this.water = 0;
    this.busy = 0;
    this.unconscious = 0;
    this.targets = [];
    this.killers = new Set();
    this.enforce = 0;
    this.deviation = 0;
    this.mech = null;
    this.fame = 0;
    this.wanted = 0;
    this.followers = [];
    this.leader = null;
  }

  get isPlayer() {
    return false;
  }

  // 境界總加成：練氣 20%／築基 30%／金丹 50%／元嬰 70%／化神 90%。
  // 所有屬性（五維＋氣血、精神、內力、食物、飲水）都乘這個倍率；NPC 維持 1（只依等級）。
  get realmFactor() {
    if (!this.isPlayer) return 1;
    return 1 + (REALMS[this.realm || 0]?.attrBonus || 0);
  }

  // 有效屬性：玩家依主等級酌量成長（膂力／悟性／根骨／身法每 25 級 +1、福緣每 50 級 +1）再乘境界加成（四捨五入）；
  // NPC 維持基礎值；attrs 本身永遠是基礎值（存檔相容，不重複加點）。
  attr(k) {
    const base = this.attrs?.[k] ?? 20;
    if (!this.isPlayer) return base;
    const L = Number.isFinite(this.level) && this.level > 1 ? Math.round(this.level) : 1;
    const step = k === 'luck' ? 50 : 25;
    const levelBonus = L > 1 ? Math.floor((L - 1) / step) : 0;
    const bonus = REALMS[this.realm || 0]?.attrBonus || 0;
    return Math.round((base + levelBonus) * (1 + bonus));
  }

  // 全部有效屬性（顯示、法提瑪評分共用）
  effAttrs() {
    const out = {};
    for (const k of ['str', 'int', 'con', 'dex', 'luck']) out[k] = this.attr(k);
    return out;
  }

  // 內力上限：玩家 = 基礎丹田上限 × 境界倍率（maxNeili 是有效上限，maxNeiliBase 是打坐／存檔用的基礎值）；
  // NPC 沒有境界加成，兩者相同。
  get maxNeiliBase() {
    return this._maxNeili || 0;
  }

  set maxNeiliBase(v) {
    this._maxNeili = Math.max(0, Math.round(Number(v) || 0));
  }

  get maxNeili() {
    if (!this.isPlayer) return this.maxNeiliBase;
    const job = this.world.d?.jobtree?.maxNeiliMult?.(this) || 1;
    return Math.round(this.maxNeiliBase * this.realmFactor * job);
  }

  set maxNeili(v) {
    this.maxNeiliBase = v;
  }

  get pro() {
    return pronoun(this);
  }

  eff(cat) {
    return this.world.d.skills.eff(this, cat);
  }

  get maxHp() {
    let v;
    if (this.isPlayer) {
      // 玩家的氣血：以基礎根骨＋基礎內功（不含境界加成）＋主等級底數（每級 +8）算出凡人基準，再乘境界倍率；
      // 這樣練氣／築基／金丹／元嬰／化神剛好是 +20%／+30%／+50%／+70%／+90%。
      const S = this.world.d.skills;
      const baseForce = S?.baseEff ? S.baseEff(this, 'force') : Math.floor((this.skills.force || 0) / 2);
      const levelHp = Number.isFinite(this.level) && this.level > 1 ? (Math.round(this.level) - 1) * 8 : 0;
      v = (60 + (this.attrs.con ?? 20) * 5 + baseForce * 3 + levelHp + this.bonusHp + (this.world.d.items?.bonus(this, 'hp') || 0)) * this.realmFactor;
    } else {
      v = 60 + this.attr('con') * 5 + this.eff('force') * 3 + REALMS[this.realm].hp + this.bonusHp + (this.world.d.items?.bonus(this, 'hp') || 0);
    }
    if (this.isPlayer) v *= this.world.d?.jobtree?.maxHpMult?.(this) || 1;
    if (this.isPlayer) v *= this.world.d?.body?.maxHpMult?.(this) || 1;
    if (this.deviation > 0) v = Math.floor(v * 0.8);
    return Math.max(1, Math.round(v));
  }

  get maxJing() {
    if (this.isPlayer) {
      const levelJing = Number.isFinite(this.level) && this.level > 1 ? (Math.round(this.level) - 1) * 3 : 0;
      return Math.round((50 + (this.attrs.int ?? 20) * 3 + levelJing + this.bonusJing) * this.realmFactor);
    }
    return 50 + this.attr('int') * 3 + REALMS[this.realm].jing + this.bonusJing;
  }

  get maxFood() {
    if (this.isPlayer) return Math.round(((this.attrs.str ?? 20) + 10) * 10 * this.realmFactor);
    return (this.attr('str') + 10) * 10;
  }

  get maxWater() {
    if (this.isPlayer) return Math.round(((this.attrs.str ?? 20) + 10) * 10 * this.realmFactor);
    return (this.attr('str') + 10) * 10;
  }

  get ac() {
    let a = 0;
    const I = this.world.d.items;
    for (const it of Object.values(this.equip)) if (it?.armor) a += I ? I.armorAc(it) : it.armor.ac || 0;
    return a;
  }

  weapon() {
    return this.equip.weapon || this.equip.offhand || null;
  }

  // 雙手兵器：右手（weapon）＋左手（offhand），傷害與詞綴直接疊加
  weapons() {
    return [this.equip.weapon, this.equip.offhand].filter((x) => x?.weapon);
  }

  // 戰鬥敘述裡的 $w：雙持時寫成「鐵劍與精鋼刀」
  weaponLabel() {
    const ws = this.weapons();
    return ws.length ? ws.map((x) => x.name).join('與') : '雙手';
  }

  isFighting() {
    return this.targets.length > 0;
  }

  fullHeal() {
    this.hp = this.maxHp;
    this.jing = this.maxJing;
    this.neili = this.maxNeili;
  }

  // 對房間其他人與自己各送一句：others 用 $N，self 用「你」
  act(othersText, selfText) {
    const room = this.room();
    if (room) room.broadcast(othersText, this);
    if (selfText) this.tell(selfText);
  }

  say(text) {
    const room = this.room();
    if (room) room.broadcast(`${this.name}說道：「${text}」\n`, this);
  }
}

export class Npc extends Living {
  constructor(world, proto) {
    super(world, proto);
    const L = proto.level || 1;
    this.level = L;
    this.proto = proto;
    const base = Math.min(40, 15 + Math.floor(L / 10));
    this.attrs = { str: base, int: base, con: base, dex: base, luck: 20, ...(proto.attrs || {}) };
    const skills = proto.skills ? { ...proto.skills } : { unarmed: L, dodge: L, parry: L, force: L };
    this.skills = skills;
    this.enabled = { ...(proto.enable || {}) };
    this.exp = Math.round((L * L * L) / 8);
    this.maxNeili = L * 10;
    this.neili = this.maxNeili;
    this.fixedHp = proto.hp || 0;
    this.dmgBonus = proto.damage ?? Math.round(L * 0.4);
    // 菁英與首領：氣血、傷害、經驗加成；abilities 是特殊招式（見 docs/content-schema.md）
    this.rank = this.flags.has('boss') ? 'boss' : this.flags.has('elite') ? 'elite' : null;
    this.hpMult = this.rank === 'boss' ? 1.6 : this.rank === 'elite' ? 1.3 : 1;
    if (this.rank === 'elite') this.dmgBonus = Math.round(this.dmgBonus * 1.2);
    this.abilities = proto.abilities || [];
    this.usedOnce = new Set();
    this.charging = null;
    this.enraged = 1;
    this.bonusJing = L * 3;
    // NPC 的境界依等級換算；高階對應新九階（煉虛／合體／大乘以原始經驗曲線 cbrt(exp*10) 的門檻換算）。
    // 292≈cbrt(2,500,000×10)、368≈cbrt(5,000,000×10)、448≈cbrt(9,000,000×10)。
    this.realm = L >= 448 ? 8 : L >= 368 ? 7 : L >= 292 ? 6 : L >= 200 ? 5 : L >= 120 ? 4 : L >= 80 ? 3 : L >= 45 ? 2 : L >= 20 ? 1 : 0;
    if (proto.master) this.family = proto.master.family;
    this.home = null;
    this.chat = proto.chat || null;
    this.ask = proto.ask || {};
    this.shop = proto.shop || null;
    this.master = proto.master || null;
    this.attackMsgs = proto.attackMsgs || null;
    this.drops = proto.drops || [];
    if (proto.gold) this.gold = world.rng.range(proto.gold[0], proto.gold[1]);
    if (proto.mh) {
      const mhHp = Math.round(proto.mh.hp * this.hpMult);
      this.mech = { ...proto.mh, model: 'npc', maxHp: mhHp, hp: mhHp, buster: 0 };
    }
    this.hp = this.maxHp;
    this.jing = this.maxJing;
    this.food = this.maxFood;
    this.water = this.maxWater;
  }

  // NPC 的氣血只看等級（或原型指定），不吃先天根骨公式，免得低等怪過硬
  get maxHp() {
    let v = this.fixedHp || Math.round((20 + this.level * 10 + REALMS[this.realm].hp) * this.hpMult);
    if (this.deviation > 0) v = Math.floor(v * 0.8);
    return v;
  }

  answer(topic) {
    for (const [keys, text] of Object.entries(this.ask)) {
      if (keys === 'default') continue;
      if (keys.split('|').some((k) => k === topic || k.toLowerCase() === String(topic).toLowerCase())) return text;
    }
    return this.ask.default || null;
  }
}

export class Player extends Living {
  constructor(world, data = {}) {
    super(world, { name: data.name, ids: [data.id, data.name], gender: data.gender });
    this.id = data.id;
    this.session = null;
    this.pwHash = data.pwHash || '';
    this.aliases = data.aliases || {};
    this.settings = { brief: false, ...(data.settings || {}) };
    this.quests = data.quests || { main: { step: 0, progress: {} }, sect: null, sects: {}, bounty: null, done: [] };
    if (!this.quests.sects || typeof this.quests.sects !== 'object' || Array.isArray(this.quests.sects)) {
      this.quests.sects = {};
    }
    if (this.quests.sect && typeof this.quests.sect === 'object') {
      const fam = this.quests.sect.family || '_default';
      if (!this.quests.sects[fam]) this.quests.sects[fam] = this.quests.sect;
    }
    this.fatima = data.fatima || null;
    this.mhOwned = data.mhOwned || [];
    this.mhLoan = data.mhLoan || null;
    // MH 改裝等級（每台依機型分開保存：engine／armor／sword 各 0–3）。
    this.mhTune = data.mhTune && typeof data.mhTune === 'object' && !Array.isArray(data.mhTune)
      ? JSON.parse(JSON.stringify(data.mhTune))
      : {};
    this.spouse = data.spouse || null;
    this.sworn = data.sworn || [];
    this.nation = data.nation || null;
    this.wiz = data.wiz || 0;
    this.recall = data.recall || world.ed?.recallRoom || 'village/temple';
    this.created = data.created || Date.now();
    this.playTime = data.playTime || 0;
    this.betrayals = data.betrayals || 0;
    this.enabledSet = data.enabledSet || {};
    this.deaths = data.deaths || 0;
    this.kills = data.kills || 0;
    this.ghost = data.ghost || false;
    this.titles = data.titles || [];
    // 《凡人修仙傳》修仙專屬進度（靈根／掌天瓶／化身槽／靈獸／法寶／飛昇玉簡）；舊存檔無此欄時由 fanren.ensure 惰性建立。
    this.fanren = data.fanren || null;
    // v99 境界進度：預設 null（舊武俠玩家完全不啟用）；只有明設 level 的玩家才觸發越級跳級／百分比推進。
    this.level = typeof data.level === 'number' && Number.isFinite(data.level) ? data.level : null;
    this.leapfrogClaimed = data.leapfrogClaimed && typeof data.leapfrogClaimed === 'object' && !Array.isArray(data.leapfrogClaimed)
      ? Object.fromEntries(Object.entries(data.leapfrogClaimed).map(([k, v]) => [k, Array.isArray(v) ? [...v] : []]))
      : {};
    this.breakthroughBonus = Number.isFinite(Number(data.breakthroughBonus)) ? Math.max(0, Math.min(35, Number(data.breakthroughBonus))) : 0;
    this.advClass = data.advClass || null;
    this.origin = data.origin || 'commoner';
    this.bank = data.bank || 0;
    this.contrib = data.contrib || 0;
    this.tower = data.tower || 0;
    // 陰陽師式神槽（陣列，最多 3 隻；每筆記錄 protoId/name/level/kind/energy）與六扇門緝捕狀態。
    this.shikigami = Array.isArray(data.shikigami) ? data.shikigami.map((x) => ({ ...x })) : [];
    this.shikigamiActive = Number.isInteger(data.shikigamiActive) ? data.shikigamiActive : null;
    this.shikigamiCooldown = data.shikigamiCooldown || 0;
    this.shikigamiStarter = data.shikigamiStarter || false;
    this.track = data.track && typeof data.track === 'object'
      ? { ...data.track, clues: Array.isArray(data.track.clues) ? [...data.track.clues] : [] }
      : null;
    this.trackCooldown = data.trackCooldown || 0;
    this.trackDone = data.trackDone || 0;
    this.cooldowns = {};
    this.storage = data.storage || [];
    this.friends = data.friends || [];
    this.hintsSeen = data.hintsSeen || [];
    this.master = data.master || null;
    // 多師門：families[familyId] = { region, family, master, contrib }；同區可拜到 sectLimit(region) 位。
    // v38 前的舊存檔 families[區域] = {...} 由 ensureSects() 自動遷移。
    this.families = data.families && typeof data.families === 'object' ? { ...data.families } : {};
    this.blocked = data.blocked || {};
    this.lastTell = null;
    this.linkdead = false;
    this.lastCmd = '';
  }

  get isPlayer() {
    return true;
  }

  // 舊存檔（families[區域] 或只有 family/master/contrib）自動轉成新格式（families[familyId]）
  ensureSects() {
    const raw = this.families && typeof this.families === 'object' && !Array.isArray(this.families) ? this.families : {};
    const next = {};
    const counts = new Map();
    for (const [key, s] of Object.entries(raw)) {
      if (!s || typeof s !== 'object') continue;
      const fid = s.family;
      if (typeof fid !== 'string' || !Object.prototype.hasOwnProperty.call(FAMILIES, fid)) continue;
      const fam = FAMILIES[fid];
      let region;
      if (key === fid) {
        // 新格式：families[familyId] = { region, family, master, contrib }
        region = typeof s.region === 'string' && s.region ? s.region : fam.world;
        if (region !== fam.world) continue;
      } else {
        // 舊格式：families[region] = { family, master, contrib }；區域不合就丟棄（維持舊行為）
        region = typeof s.region === 'string' && s.region ? s.region : key;
        if (region !== fam.world) continue;
      }
      if (next[fid]) continue;
      const n = counts.get(region) || 0;
      if (n >= sectLimit(region)) continue;
      counts.set(region, n + 1);
      next[fid] = {
        region,
        family: fid,
        master: typeof s.master === 'string' ? s.master : null,
        contrib: Number.isFinite(Number(s.contrib)) ? Number(s.contrib) : 0,
      };
    }
    // 舊存檔／舊測試只有 family 欄位：轉成一筆區域師門；若 families 已有其他門派也補上這個 family。
    if (typeof this.family === 'string' && Object.prototype.hasOwnProperty.call(FAMILIES, this.family) && !next[this.family]) {
      const fam = FAMILIES[this.family];
      const region = fam.world;
      if ((counts.get(region) || 0) < sectLimit(region)) {
        next[this.family] = {
          region,
          family: this.family,
          master: typeof this.master === 'string' ? this.master : null,
          contrib: Number.isFinite(Number(this.contrib)) ? Number(this.contrib) : 0,
        };
      }
    }
    this.families = next;
    return this.families;
  }

  sectList() {
    this.ensureSects();
    return Object.values(this.families).map((s) => ({ region: s.region, family: s.family, master: s.master || null, contrib: s.contrib || 0 }));
  }

  // 某個區域目前拜入的所有師門（依拜入順序）。
  sectsInRegion(region) {
    this.ensureSects();
    return Object.values(this.families)
      .filter((s) => s.region === region)
      .map((s) => ({ region: s.region, family: s.family, master: s.master || null, contrib: s.contrib || 0 }));
  }

  // 舊單一介面：回傳該區「最近拜入」的那一門（只有一門時就是該門）。
  sectInRegion(region) {
    const list = this.sectsInRegion(region);
    return list.length ? list[list.length - 1] : null;
  }

  sectForFamily(family) {
    if (!family) return null;
    this.ensureSects();
    const s = this.families[family];
    if (s) return { region: s.region, family: s.family, master: s.master || null, contrib: s.contrib || 0 };
    // 相容舊測試／舊資料：直接設定 me.family 但還沒有 families 的情況
    if (this.family === family) return { region: FAMILIES[family]?.world || '星團', family, master: this.master || null, contrib: this.contrib || 0, legacy: true };
    return null;
  }

  hasFamily(family) {
    return !!this.sectForFamily(family);
  }

  masterForFamily(family) {
    return this.sectForFamily(family)?.master || null;
  }

  setSect(region, family, master, contrib = 0) {
    this.ensureSects();
    const existing = this.families[family];
    if (existing) {
      existing.master = master || null;
      existing.contrib = contrib || 0;
      this.syncPrimarySect();
      return existing;
    }
    if (this.sectsInRegion(region).length >= sectLimit(region)) return null;
    this.families[family] = { region, family, master: master || null, contrib: contrib || 0 };
    this.syncPrimarySect();
    return this.families[family];
  }

  // 可傳 familyId（移除該門派）、或區域名（移除該區所有師門）；也可 removeSect(region, family)。
  removeSect(regionOrFamily, family) {
    this.ensureSects();
    const fid = family || (this.families[regionOrFamily] ? regionOrFamily : null);
    if (fid) {
      const old = this.families[fid];
      if (!old) return null;
      delete this.families[fid];
      const out = { region: old.region, family: old.family, master: old.master || null, contrib: old.contrib || 0 };
      this.family = null;
      this.master = null;
      this.contrib = 0;
      this.syncPrimarySect();
      return out;
    }
    const removed = this.sectsInRegion(regionOrFamily);
    if (!removed.length) return null;
    for (const s of removed) delete this.families[s.family];
    this.family = null;
    this.master = null;
    this.contrib = 0;
    this.syncPrimarySect();
    return removed[0];
  }

  // 師門任務加／扣貢獻；只改對應門派，不影響同區另一門。
  addSectContrib(family, delta) {
    this.ensureSects();
    const s = this.families[family];
    if (!s) return false;
    s.contrib = Math.max(0, (s.contrib || 0) + delta);
    this.syncPrimarySect();
    return true;
  }

  clearSects() {
    this.families = {};
    this.family = null;
    this.master = null;
    this.contrib = 0;
    this.syncPrimarySect();
  }

  // 主要門派（family/master/contrib）給舊程式與單一顯示用；多師門時取最後拜入的那個
  syncPrimarySect() {
    this.ensureSects();
    const list = Object.values(this.families || {});
    if (list.length) {
      const s = list[list.length - 1];
      this.family = s.family;
      this.master = s.master || null;
      this.contrib = s.contrib || 0;
    } else {
      this.family = null;
      this.master = null;
      this.contrib = 0;
    }
  }

  tell(text) {
    if (this.session) this.session.write(text);
  }

  toJSON() {
    const room = this.room();
    return {
      v: 1,
      id: this.id, name: this.name, gender: this.gender, pwHash: this.pwHash,
      attrs: this.attrs, origin: this.origin, title: this.title,
      hp: this.hp, jing: this.jing, neili: this.neili, maxNeili: this.maxNeiliBase,
      exp: this.exp, pot: this.pot, gold: this.gold, bank: this.bank, realm: this.realm,
      skills: this.skills, pts: this.pts, enabled: this.enabled, enabledSet: this.enabledSet,
      family: this.family, master: this.master, contrib: this.contrib, families: this.families, betrayals: this.betrayals,
      food: this.food, water: this.water, enforce: this.enforce, deviation: this.deviation,
      fame: this.fame, wanted: this.wanted, kills: this.kills, deaths: this.deaths, ghost: this.ghost,
      quests: this.quests, fatima: this.fatima, mhOwned: this.mhOwned, mhLoan: this.mhLoan, mhTune: this.mhTune,
      spouse: this.spouse, sworn: this.sworn, nation: this.nation, wiz: this.wiz,
      recall: this.recall, created: this.created, playTime: this.playTime, titles: this.titles, fanren: this.fanren || null, advClass: this.advClass, tower: this.tower,
      level: this.level, leapfrogClaimed: this.leapfrogClaimed, breakthroughBonus: this.breakthroughBonus,
      shikigami: this.shikigami, shikigamiActive: this.shikigamiActive, shikigamiCooldown: this.shikigamiCooldown,
      shikigamiStarter: this.shikigamiStarter, track: this.track, trackCooldown: this.trackCooldown, trackDone: this.trackDone,
      storage: this.storage, friends: this.friends, hintsSeen: this.hintsSeen,
      aliases: this.aliases, settings: this.settings, blocked: this.blocked, lostTo: this.lostTo,
      location: this.mech?.room || room?.id || this.recall,
      inventory: this.inv.filter((o) => o instanceof Item && !o.has('nosave')).map((o) => o.toJSON()),
    };
  }

  static fromJSON(world, data) {
    const p = new Player(world, data);
    const copy = ['attrs', 'title', 'hp', 'jing', 'neili', 'maxNeili', 'exp', 'pot', 'gold', 'realm',
      'skills', 'pts', 'enabled', 'family', 'food', 'water', 'enforce', 'deviation', 'fame', 'wanted', 'lostTo'];
    for (const k of copy) if (data[k] !== undefined) p[k] = data[k];
    p.attrs = { str: 20, int: 20, con: 20, dex: 20, luck: 20, ...(data.attrs || {}) };
    for (const it of data.inventory || []) {
      const item = world.d.items ? world.d.items.fromJSON(it) : world.protos.has(it.p) ? world.clone(it.p) : null;
      if (!item) continue;
      if (!world.d.items && it.u !== undefined) item.uses = it.u;
      item.moveTo(p);
      // 改版前穿上的裝備如果境界不夠，就先放回背包（等級需求只管新穿上的，已經穿著的不卸下）
      if (it.eq && (world.d.items?.reqRealm(item) || 0) > (p.realm || 0)) (p.unequipped ||= []).push(item.name);
      else if (it.eq) {
        item.equipped = it.eq;
        p.equip[it.eq] = item;
      }
    }
    p.savedLocation = data.location;
    p.ensureSects();
    if (Object.keys(p.families).length) p.syncPrimarySect();
    return p;
  }
}

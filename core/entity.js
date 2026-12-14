// 物件模型：Obj → Room / Item / Living → Npc / Player（仿 LPMud 的 blueprint 與 clone：原型存在 world.protos，這裡都是實例）。

import { REALMS } from './realms.js';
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

  get pro() {
    return pronoun(this);
  }

  eff(cat) {
    return this.world.d.skills.eff(this, cat);
  }

  get maxHp() {
    let v = 60 + this.attrs.con * 5 + this.eff('force') * 3 + REALMS[this.realm].hp + this.bonusHp + (this.world.d.items?.bonus(this, 'hp') || 0);
    if (this.deviation > 0) v = Math.floor(v * 0.8);
    return Math.max(1, v);
  }

  get maxJing() {
    return 50 + this.attrs.int * 3 + REALMS[this.realm].jing + this.bonusJing;
  }

  get maxFood() {
    return (this.attrs.str + 10) * 10;
  }

  get maxWater() {
    return (this.attrs.str + 10) * 10;
  }

  get ac() {
    let a = 0;
    const I = this.world.d.items;
    for (const it of Object.values(this.equip)) if (it?.armor) a += I ? I.armorAc(it) : it.armor.ac || 0;
    return a;
  }

  weapon() {
    return this.equip.weapon || null;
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
    this.realm = L >= 200 ? 5 : L >= 120 ? 4 : L >= 80 ? 3 : L >= 45 ? 2 : L >= 20 ? 1 : 0;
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
    this.quests = data.quests || { main: { step: 0, progress: {} }, sect: null, bounty: null, done: [] };
    this.fatima = data.fatima || null;
    this.mhOwned = data.mhOwned || [];
    this.mhLoan = data.mhLoan || null;
    this.spouse = data.spouse || null;
    this.sworn = data.sworn || [];
    this.nation = data.nation || null;
    this.wiz = data.wiz || 0;
    this.recall = data.recall || 'village/temple';
    this.created = data.created || Date.now();
    this.playTime = data.playTime || 0;
    this.betrayals = data.betrayals || 0;
    this.deaths = data.deaths || 0;
    this.kills = data.kills || 0;
    this.ghost = data.ghost || false;
    this.titles = data.titles || [];
    this.origin = data.origin || 'commoner';
    this.bank = data.bank || 0;
    this.contrib = data.contrib || 0;
    this.tower = data.tower || 0;
    this.cooldowns = {};
    this.storage = data.storage || [];
    this.friends = data.friends || [];
    this.hintsSeen = data.hintsSeen || [];
    this.master = data.master || null;
    this.blocked = data.blocked || {};
    this.lastTell = null;
    this.linkdead = false;
    this.lastCmd = '';
  }

  get isPlayer() {
    return true;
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
      hp: this.hp, jing: this.jing, neili: this.neili, maxNeili: this.maxNeili,
      exp: this.exp, pot: this.pot, gold: this.gold, bank: this.bank, realm: this.realm,
      skills: this.skills, pts: this.pts, enabled: this.enabled,
      family: this.family, master: this.master, contrib: this.contrib, betrayals: this.betrayals,
      food: this.food, water: this.water, enforce: this.enforce, deviation: this.deviation,
      fame: this.fame, wanted: this.wanted, kills: this.kills, deaths: this.deaths, ghost: this.ghost,
      quests: this.quests, fatima: this.fatima, mhOwned: this.mhOwned, mhLoan: this.mhLoan,
      spouse: this.spouse, sworn: this.sworn, nation: this.nation, wiz: this.wiz,
      recall: this.recall, created: this.created, playTime: this.playTime, titles: this.titles, tower: this.tower,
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
      // 改版前穿上的裝備如果境界不夠，就先放回背包
      if (it.eq && world.d.items?.canEquip(p, item)) (p.unequipped ||= []).push(item.name);
      else if (it.eq) {
        item.equipped = it.eq;
        p.equip[it.eq] = item;
      }
    }
    p.savedLocation = data.location;
    return p;
  }
}

// ITEM_D：裝備需求、品質與隨機詞綴、強化、倉庫、負重、劇情物品回收。

import { REALMS } from '../realms.js';
import { Item } from '../entity.js';
import { AREAS } from '../content/atlas.js';

export const QUALITY = {
  common: { name: '普通', color: '', affixes: 0 },
  fine: { name: '精良', color: '{HIG}', affixes: 1 },
  rare: { name: '稀有', color: '{HIB}', affixes: 2 },
  legend: { name: '傳說', color: '{HIY}', affixes: 3 },
};

// 詞綴：kind 是 weapon 或 armor；roll(tier, rng) 回傳數值（tier 1–5 依物品強度）
export const AFFIXES = [
  { key: 'dmgPct', name: '鋒利的', kind: 'weapon', text: (v) => `傷害 +${v}%`, roll: (t, r) => r.range(8, 12) + t * 3 },
  { key: 'crit', name: '致命的', kind: 'weapon', text: (v) => `暴擊 ${v}%`, roll: (t, r) => r.range(4, 6) + t },
  { key: 'leech', name: '噬血的', kind: 'weapon', text: (v) => `吸血 ${v}%`, roll: (t, r) => r.range(3, 5) + t },
  { key: 'extra', name: '迅捷的', kind: 'weapon', text: (v) => `連擊 +${v}%`, roll: (t, r) => r.range(4, 6) + t },
  { key: 'pierce', name: '破甲的', kind: 'weapon', text: (v) => `無視護甲 ${v}%`, roll: (t, r) => r.range(15, 25) + t * 5 },
  { key: 'ac', name: '堅韌的', kind: 'armor', text: (v) => `護甲 +${v}`, roll: (t, r) => r.range(1, 2) + t },
  { key: 'hp', name: '強健的', kind: 'armor', text: (v) => `氣血 +${v}`, roll: (t, r) => r.range(15, 30) * t },
  { key: 'dodge', name: '輕靈的', kind: 'armor', text: (v) => `閃避 +${v}`, roll: (t, r) => r.range(3, 5) + t * 2 },
  { key: 'ward', name: '護法的', kind: 'armor', text: (v) => `減傷 ${v}%`, roll: (t, r) => r.range(2, 3) + t },
];

// 裝備威力 → 需求等級的對照點（中間內插）。各點取自現有裝備在各等級帶的中位數與上緣，
// 讓每 20～30 級都有更強一點的兵器護具可以換上；87 傷害以上才會落在築基（230 級）之後。
const POWER_LEVEL = {
  weapon: [[14, 1], [22, 15], [26, 30], [30, 45], [34, 65], [38, 85], [44, 115], [50, 150], [60, 175], [80, 220], [100, 250], [125, 290], [150, 340], [185, 400]],
  body: [[6, 1], [10, 15], [12, 35], [14, 60], [16, 85], [18, 110], [20, 135], [22, 165], [26, 195], [30, 225], [34, 260]],
  other: [[2, 1], [4, 5], [5, 25], [6, 55], [7, 80], [8, 110], [9, 145], [10, 190], [11, 225], [14, 260]],
};
function lerp(curve, x) {
  if (x <= curve[0][0]) return curve[0][1];
  for (let i = 1; i < curve.length; i++) {
    const [x0, y0] = curve[i - 1];
    const [x1, y1] = curve[i];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return curve.at(-1)[1];
}
const MAX_PLUS = 10;
const STORAGE_CAP = 40;

export default {
  init(world) {
    this.world = world;
  },

  isGear(it) {
    return !!(it?.weapon || it?.armor);
  },

  // 裝備比較：先比強度等級（tier 1–5），同級再比實際傷害／護甲（含強化與詞綴）
  gearScore(it) {
    if (it?.weapon) return this.tier(it) * 10000 + this.weaponDamage(it);
    if (it?.armor) return this.tier(it) * 10000 + this.armorAc(it);
    return 0;
  },

  // 新裝備是否比身上的好（身上沒有裝備也算好）
  betterGear(next, cur) {
    return this.isGear(next) && (!cur || this.gearScore(next) > this.gearScore(cur));
  },

  // 物品強度等級 1–5，決定需求境界與詞綴數值
  tier(it) {
    if (it.weapon) {
      const d = it.weapon.damage;
      return d <= 14 ? 1 : d <= 22 ? 2 : d <= 30 ? 3 : d <= 38 ? 4 : 5;
    }
    if (it.armor) {
      const a = it.armor.ac;
      if (it.armor.slot === 'body') return a <= 6 ? 1 : a <= 11 ? 2 : a <= 15 ? 3 : a <= 19 ? 4 : 5;
      return a <= 2 ? 1 : a <= 4 ? 2 : a <= 6 ? 3 : a <= 8 ? 4 : 5;
    }
    return 1;
  },

  // 需求等級：由裝備本身的威力（兵器傷害、防具護甲）換算，見 POWER_LEVEL。
  // 不看出處等級——同一件神兵可能同時列在低等區域的劇情獎勵裡，照出處算會讓 80 級就拿得動屠龍刀。
  // 強度一階的入門裝備沒有等級需求；原型可以用 req: { level } 指定。
  reqLevel(it) {
    if (!this.isGear(it)) return 1;
    if (Number.isFinite(it.req?.level)) return Math.max(1, it.req.level);
    if (this.tier(it) < 2) return 1;
    const curve = it.weapon ? POWER_LEVEL.weapon : it.armor.slot === 'body' ? POWER_LEVEL.body : POWER_LEVEL.other;
    return Math.max(1, Math.round(lerp(curve, it.weapon ? it.weapon.damage : it.armor.ac)));
  },

  // 需求境界：看需求等級的玩家通常修到什麼境界，且不超過強度階級。
  // 原型寫死的 req.realm 是照舊的經驗門檻填的（當時築基約 50 級），同樣以需求等級封頂，
  // 否則 230 級以前的裝備會被鎖到築基之後，練氣期中段完全沒有裝備可換。
  reqRealm(it) {
    if (!this.isGear(it) && it.req?.realm === undefined) return 0;
    const r = it.req?.realm;
    if (r === undefined) return Math.min(this.tier(it) - 1, this.typicalRealm(this.reqLevel(it)));
    const i = Math.max(0, typeof r === 'number' ? r : REALMS.findIndex((x) => x.id === r));
    return this.isGear(it) ? Math.min(i, Math.max(1, this.typicalRealm(this.reqLevel(it)))) : i;
  },

  // 實力 P 的玩家通常修到的境界。練氣看經驗門檻（約 27 級）；築基以上對齊突破的等級門檻
  //（REALMS.entryLevel：築基 230、金丹 459……）。
  typicalRealm(power) {
    const exp = Math.max(1, power - 5) ** 3 / 10 - 100;
    if (exp < REALMS[1].exp) return 0;
    let r = 1;
    for (let i = 2; i < REALMS.length; i++) if (power >= REALMS[i].entryLevel) r = i;
    return r;
  },

  // 區域的入口等級：異界看 world.levels，星團看區域表
  zoneLevel(zoneId) {
    const z = this.world.zones.get(zoneId);
    const txt = z?.world?.levels || AREAS.find((a) => a.zone === zoneId)?.levels;
    const m = String(txt || '').match(/\d+/);
    return m ? Number(m[0]) : undefined;
  },

  // 每件物品「最早在哪個等級拿得到」：怪物身上的兵器護具與掉落看怪物等級、
  // 商店與地上撿的看區域入口等級、劇情獎勵看該異界的最高等級
  sourceLevels() {
    if (this._levels) return this._levels;
    const w = this.world;
    const lv = new Map();
    const note = (zone, ref, level) => {
      if (!ref || level === undefined || Number.isNaN(level)) return;
      const id = w.resolveId(zone, typeof ref === 'string' ? ref : ref.item);
      if (!lv.has(id) || lv.get(id) > level) lv.set(id, level);
    };
    for (const z of w.content.zones || []) {
      const zl = this.zoneLevel(z.id);
      for (const n of Object.values(z.npcs || {})) {
        if (n.level && !(n.flags || []).includes('nokill') && !n.master) {
          note(z.id, n.weapon, n.level);
          for (const ref of n.wear || []) note(z.id, ref, n.level);
          for (const ref of n.carry || []) note(z.id, ref, n.level);
          for (const d of n.drops || []) note(z.id, d, n.level);
        }
        for (const ref of n.shop?.sells || []) note(z.id, ref, zl);
      }
      for (const r of Object.values(z.rooms || {})) for (const sp of r.spawns || []) if (sp.item) note(z.id, sp.item, zl);
      // 劇情獎勵：看那條劇情要打倒的對手裡等級最高的（沒有就用異界的最高等級）
      const stories = [z.story, ...(z.stories || [])].filter(Boolean);
      if (z.world) {
        const worldTop = Number((String(z.world.levels).match(/\d+/g) || []).pop());
        for (const s of stories) {
          const foes = (s.steps || []).filter((st) => st.goal?.type === 'kill').map((st) => z.npcs?.[st.goal.target]?.level).filter(Boolean);
          const top = foes.length ? Math.max(...foes) : worldTop;
          for (const st of s.steps || []) for (const ref of st.reward?.items || []) note(z.id, ref, top);
        }
      }
    }
    this._levels = lv;
    return lv;
  },

  // 需求的簡短文字（境界、等級），沒有需求回傳 null；面板、商店與 look 共用
  reqText(it) {
    const realm = this.reqRealm(it);
    const lv = this.reqLevel(it);
    return [realm ? `${REALMS[realm].name}境界` : '', lv > 1 ? `${lv} 級` : ''].filter(Boolean).join('、') || null;
  },

  canEquip(me, it) {
    if (!me.isPlayer) return null;
    const need = this.reqRealm(it);
    if ((me.realm || 0) >= need) {
      const lv = this.reqLevel(it);
      const mine = this.world.d.leveling?.levelOf?.(me) ?? this.world.d.skills.power(me);
      return mine >= lv ? null : `你的等級還不足以駕馭${it.name}（需要 ${lv} 級，目前 ${mine} 級）。`;
    }
    return `你的修為還不足以駕馭${it.name}（需要${REALMS[need].name}境界）。突破境界：打坐把內力上限練夠、湊齊材料後 breakthrough（輸入 breakthrough 會列出還差什麼；help realm）。`;
  },

  // ---------- 品質與詞綴 ----------
  rollQuality(rank) {
    const r = this.world.rng.random();
    const table = rank === 'boss' ? [0.08, 0.38, 0.78] : rank === 'elite' ? [0.01, 0.13, 0.48] : [0, 0.03, 0.18];
    if (r < table[0]) return 'legend';
    if (r < table[1]) return 'rare';
    if (r < table[2]) return 'fine';
    return 'common';
  },

  applyQuality(it, quality) {
    if (!this.isGear(it) || quality === 'common') return it;
    const rng = this.world.rng;
    const kind = it.weapon ? 'weapon' : 'armor';
    const pool = AFFIXES.filter((a) => a.kind === kind);
    const n = Math.min(QUALITY[quality].affixes, pool.length);
    const chosen = [];
    while (chosen.length < n) {
      const a = rng.pick(pool);
      if (!chosen.includes(a)) chosen.push(a);
    }
    it.quality = quality;
    it.mods = {};
    for (const a of chosen) it.mods[a.key] = a.roll(this.tier(it), rng);
    it.affixNames = chosen.map((a) => a.name);
    this.rename(it);
    return it;
  },

  // 名字：+強化 詞綴…原名
  rename(it) {
    const base = it.baseName || it.name;
    it.baseName = base;
    const proto = this.world.protos.get(it.protoId);
    // 原型自己寫好品質的（例如主線獎勵），價值已經算在原型裡
    const q = proto?.quality ? 1 : { fine: 1.6, rare: 2.8, legend: 5 }[it.quality] || 1;
    it.value = Math.round((proto?.value ?? it.value) * q * (1 + (it.plus || 0) * 0.2));
    const prefix = (it.affixNames || []).slice(0, 2).join('');
    const ench = it.enchant ? `【${it.enchant.name || it.enchant.title || '附魔'}】` : '';
    it.name = `${it.plus ? `+${it.plus} ` : ''}${ench}${prefix}${base}`;
  },

  colorName(it) {
    const c = QUALITY[it.quality || 'common']?.color || '';
    return c ? `${c}${it.short()}{NOR}` : it.short();
  },

  // 一行摘要：傷害、護甲、詞綴
  stats(it) {
    const parts = [];
    const S = this.world.d.skills;
    if (it.weapon) parts.push(`傷害 ${this.weaponDamage(it)}（${S.name(it.weapon.skill)}）`);
    if (it.armor) parts.push(`護甲 ${this.armorAc(it)}`);
    if (it.food) parts.push(`食物 ${it.food}`);
    if (it.drink) parts.push(`飲水 ${it.drink}×${it.uses}`);
    if (it.book) parts.push(`${S.name(it.book.skill)}上限 ${it.book.max}`);
    if (it.pill) parts.push(it.pill.effect === 'realm' ? '突破材料' : `${{ hp: '氣血', jing: '精神', neili: '內力' }[it.pill.effect] || ''} +${it.pill.amount}`);
    for (const a of AFFIXES) if (it.mods?.[a.key]) parts.push(a.text(it.mods[a.key]));
    const ench = this.world.d?.enchant?.label?.(it);
    if (ench) parts.push(`附魔：${ench}`);
    return parts.join('・');
  },

  weaponDamage(it) {
    if (!it.weapon) return 0;
    const em = this.world.d?.enchant?.weaponMult?.(it) || 1;
    return Math.round(it.weapon.damage * (1 + (it.mods?.dmgPct || 0) / 100 + (it.plus || 0) * 0.06) * em);
  },

  armorAc(it) {
    if (!it.armor) return 0;
    return it.armor.ac + (it.mods?.ac || 0) + (it.plus || 0);
  },

  // 身上所有裝備某個詞綴的總和
  bonus(l, key) {
    let v = 0;
    for (const it of Object.values(l.equip || {})) if (it?.mods?.[key]) v += it.mods[key];
    return v;
  },

  // ---------- 強化 ----------
  // 鐵匠：flags 有 smith，或代號、名字看得出是打鐵鑄兵的人（雜貨鋪老闆娘不算）
  isSmith(l) {
    if (!l?.proto || l.unconscious > 0) return false;
    if (l.has?.('smith')) return true;
    const words = [l.name, ...(l.ids || l.proto.ids || [])].join(' ');
    return /\b(smith|blacksmith|armorer)\b|鐵匠|鑄兵|鑄劍|防具商/i.test(words);
  },

  smithIn(room) {
    return room.livings().find((l) => this.isSmith(l)) || null;
  },

  // 強化加成的說明：武器每級傷害 +6%，防具每級護甲 +1
  plusText(it, plus = it.plus || 0) {
    if (!plus) return '';
    return it.weapon ? `傷害 +${plus * 6}%` : it.armor ? `護甲 +${plus}` : '';
  },

  // 強化前後的主要數值，例如「傷害 40 → 42」
  plusPreview(it, plus) {
    const now = it.plus || 0;
    it.plus = plus;
    const after = it.weapon ? this.weaponDamage(it) : this.armorAc(it);
    it.plus = now;
    const before = it.weapon ? this.weaponDamage(it) : this.armorAc(it);
    return it.weapon ? `傷害 ${before} → ${after}（強化加成 +${now * 6}% → +${plus * 6}%）` : `護甲 ${before} → ${after}`;
  },

  enhanceCost(it) {
    const next = (it.plus || 0) + 1;
    return {
      gold: next * next * 80 * this.tier(it),
      crystals: next >= 4 ? Math.ceil((next - 3) / 2) : 0,
      chance: next <= 3 ? 1 : next <= 5 ? 0.85 - (next - 4) * 0.1 : Math.max(0.2, 0.6 - (next - 6) * 0.1),
    };
  },

  enhance(me, it) {
    const w = this.world;
    const smith = this.smithIn(me.room());
    if (!smith) return me.tell('這裡沒有鐵匠可以幫你強化裝備（王都鐵匠鋪、防具鋪，或各異界的鑄兵師）。\n');
    if (!this.isGear(it)) return smith.say('這東西不是兵器也不是護具，我沒辦法強化。');
    if ((it.plus || 0) >= MAX_PLUS) return smith.say(`${it.name}已經強化到極限了。`);
    const c = this.enhanceCost(it);
    const crystals = me.inv.filter((o) => o.protoId === 'common/comet-crystal');
    if (me.gold < c.gold) return smith.say(`強化到 +${(it.plus || 0) + 1} 要 ${c.gold} 星團幣${c.crystals ? `和 ${c.crystals} 塊彗星碎晶` : ''}，你的錢不夠。`);
    if (crystals.length < c.crystals) return smith.say(`強化到 +${(it.plus || 0) + 1} 需要 ${c.crystals} 塊彗星碎晶，你只有 ${crystals.length} 塊。彗星碎晶：異界的菁英與首領會掉（intel 碎晶 看哪些人帶著）。`);
    me.gold -= c.gold;
    for (const x of crystals.slice(0, c.crystals)) x.moveTo(null);
    me.room().broadcast(`${smith.name}把${it.name}放上鐵砧，叮叮噹噹地敲打起來。\n`, me);
    if (w.rng.chance(c.chance)) {
      const diff = this.plusPreview(it, (it.plus || 0) + 1);
      it.plus = (it.plus || 0) + 1;
      this.rename(it);
      smith.say(`成了！${it.name}比之前更上一層樓。`);
      me.tell(`{HIG}強化成功：${it.name}　${diff}（強化 +${it.plus} 合計${this.plusText(it)}）{NOR}\n`);
      me.tell(`目前：${this.stats(it)}\n`);
      if (it.plus < MAX_PLUS) {
        const n = this.enhanceCost(it);
        me.tell(`{CYN}下一級 +${it.plus + 1}：${this.plusPreview(it, it.plus + 1)}，要 ${n.gold} 星團幣${n.crystals ? `＋彗星碎晶 ${n.crystals} 塊` : ''}，成功率 ${Math.round(n.chance * 100)}%。{NOR}\n`);
      } else me.tell('{HIY}已經強化到 +10 極限。{NOR}\n');
    } else {
      smith.say('唉，火候差了一點，這次沒成。東西沒壞，材料就可惜了。');
      me.tell(`{YEL}強化失敗，${it.name}維持原樣（成功的話會是 ${this.plusPreview(it, (it.plus || 0) + 1)}）。{NOR}\n`);
    }
  },

  // ---------- 負重 ----------
  MAX_CARRY: 987,

  maxWeight(l) {
    return this.MAX_CARRY;
  },

  carried(l) {
    return l.inv.reduce((a, o) => a + (o instanceof Item ? o.weight || 0 : 0), 0);
  },

  canCarry(l, it) {
    if (!l.isPlayer) return true;
    return this.carried(l) + (it.weight || 0) <= this.maxWeight(l);
  },

  // ---------- 倉庫（錢莊） ----------
  bankHint(me) {
    const n = this.world.d.service?.nearest(me, 'bank');
    return n ? `最近的錢莊是「${n.room.name}」（${n.dist} 步，travel 錢莊）。` : '王都中央廣場南邊有錢莊，萬界星門大廳也有分號（travel 錢莊）。';
  },

  atBank(me) {
    const room = me.room();
    return room.has('bank') || room.livings().some((l) => l.has?.('banker'));
  },

  store(me, it) {
    if (!this.atBank(me)) return me.tell(`得到錢莊才能存放物品。${this.bankHint(me)}\n`);
    if (it.equipped) return me.tell(`你得先卸下${it.name}。\n`);
    me.storage ||= [];
    if (me.storage.length >= STORAGE_CAP) return me.tell(`你的倉庫已經滿了（${STORAGE_CAP} 格）。\n`);
    me.storage.push(it.toJSON());
    it.moveTo(null);
    me.tell(`你把${it.name}交給掌櫃收進倉庫。（${me.storage.length}/${STORAGE_CAP}）\n`);
  },

  retrieve(me, word) {
    if (!this.atBank(me)) return me.tell(`得到錢莊才能取出物品。${this.bankHint(me)}\n`);
    me.storage ||= [];
    let idx = -1;
    const m = String(word || '').match(/^#?(\d+)$/);
    if (m) idx = Number(m[1]) - 1;
    else idx = me.storage.findIndex((d) => this.fromJSON(d)?.match(word));
    const data = me.storage[idx];
    if (!data) return me.tell('倉庫裡沒有這樣東西。用 storage 看清單。\n');
    const it = this.fromJSON(data);
    if (!it) return me.tell('這件東西已經不存在了。\n');
    if (!this.canCarry(me, it)) return me.tell(`你身上太重了，拿不動${it.name}。\n`);
    me.storage.splice(idx, 1);
    it.moveTo(me);
    me.tell(`掌櫃從倉庫取出${it.name}交給你。\n`);
  },

  list(me) {
    me.storage ||= [];
    if (!me.storage.length) return me.tell(`你的倉庫是空的。（0/${STORAGE_CAP}）\n`);
    const rows = me.storage.map((d, i) => {
      const it = this.fromJSON(d);
      return it ? `  #${i + 1} ${this.colorName(it)}　${this.stats(it)}` : `  #${i + 1} （已失效的物品）`;
    });
    me.tell(`你的倉庫（${me.storage.length}/${STORAGE_CAP}，在錢莊用 retrieve #編號 取出）：\n${rows.join('\n')}\n`);
  },

  // ---------- 存檔 ----------
  toJSON(it, o) {
    if (it.quality && it.quality !== 'common') o.q = it.quality;
    if (it.mods && Object.keys(it.mods).length) o.m = it.mods;
    if (it.affixNames?.length) o.an = it.affixNames;
    if (it.plus) o.pl = it.plus;
    if (it.enchant) o.en = it.enchant;
    return o;
  },

  fromJSON(d) {
    const w = this.world;
    if (!d || !w.protos.has(d.p)) return null;
    const it = w.clone(d.p);
    if (d.u !== undefined) it.uses = d.u;
    if (d.q) it.quality = d.q;
    if (d.m) it.mods = d.m;
    if (d.an) it.affixNames = d.an;
    if (d.pl) it.plus = d.pl;
    if (d.en) it.enchant = d.en;
    if (d.q || d.pl || d.an || d.en) this.rename(it);
    return it;
  },

  // ---------- 劇情物品回收 ----------
  // ids：劇情步驟裡要收集或交付的物品（獎勵給的紀念品不收回）
  recallQuestItems(p, ids) {
    const want = (protoId) => ids.has(protoId) && this.world.protos.get(protoId)?.flags?.includes('quest');
    const gone = p.inv.filter((o) => o instanceof Item && want(o.protoId));
    for (const it of gone) {
      if (it.equipped) delete p.equip[it.equipped];
      it.moveTo(null);
    }
    const before = (p.storage || []).length;
    p.storage = (p.storage || []).filter((d) => !want(d.p));
    const n = gone.length + before - p.storage.length;
    if (n) p.tell(`{CYN}劇情結束，${n} 件劇情物品已經功成身退，從你的行囊中消失了。{NOR}\n`);
  },
};

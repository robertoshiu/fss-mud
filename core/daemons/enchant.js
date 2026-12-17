// 武器附魔：在坦格拉美亞（KOK）冒險者之家／工坊以星團幣＋彗星碎晶為武器附上元素。
// 元素：火（額外傷害＋燃燒）、冰（凍緩）、雷（麻痺／連鎖）、聖光（對邪惡／不死加成，否則吸血治療）。
// 附魔保存在武器物品的 it.enchant（items.toJSON/fromJSON 持久化）；可覆蓋或解除。

export const ENCHANT_ELEMENTS = Object.freeze({
  fire: {
    key: 'fire', name: '火', title: '烈焰', aliases: ['fire', '火', '火焰', '烈焰', '火之附魔'],
    weaponMult: 1.08, raw: 0.10,
    desc: '攻擊傷害 +8%；命中額外造成 10% 火焰傷害並點燃（2 次心跳，每次 5%）。',
  },
  ice: {
    key: 'ice', name: '冰', title: '寒霜', aliases: ['ice', '冰', '寒冰', '冰霜', '冰之附魔'],
    weaponMult: 1.04, raw: 0.04,
    desc: '攻擊傷害 +4%；命中 25% 機率使目標凍緩（下一回合無法行動）。',
  },
  thunder: {
    key: 'thunder', name: '雷', title: '雷霆', aliases: ['thunder', 'lightning', '雷', '雷電', '雷霆', '雷之附魔'],
    weaponMult: 1.04, raw: 0.08,
    desc: '攻擊傷害 +4%；命中額外 8% 雷擊傷害，25% 機率麻痺目標一回合。',
  },
  holy: {
    key: 'holy', name: '聖光', title: '聖光', aliases: ['holy', 'light', '聖光', '聖', '聖光附魔', '聖之附魔'],
    weaponMult: 1.04, raw: 0,
    desc: '攻擊傷害 +4%；對不死／邪惡目標額外 25% 聖光傷害；否則回復傷害的 5% 氣血。',
  },
});

export const ENCHANT_COST = Object.freeze({ gold: 1200, item: 'common/comet-crystal', materialName: '彗星碎晶', count: 1 });

const elementList = Object.values(ENCHANT_ELEMENTS);
const wordMap = new Map();
for (const e of elementList) for (const w of e.aliases) wordMap.set(String(w).toLowerCase(), e.key);

export function resolveEnchant(word) {
  const raw = String(word || '').trim();
  if (!raw) return null;
  if (ENCHANT_ELEMENTS[raw]) return raw;
  return wordMap.get(raw.toLowerCase()) || wordMap.get(raw) || null;
}

export default {
  init(world) {
    this.world = world;
  },

  list() {
    return elementList;
  },

  cost() {
    return { ...ENCHANT_COST };
  },

  resolve(word) {
    return resolveEnchant(word);
  },

  // 武器目前附魔（說明用）；防具或無附魔回傳 null。
  ofWeapon(weapon) {
    if (!weapon?.enchant) return null;
    return ENCHANT_ELEMENTS[weapon.enchant.key || weapon.enchant.element] || null;
  },

  label(it) {
    const e = this.ofWeapon(it);
    return e ? `${e.title}（${e.desc}）` : '';
  },

  weaponMult(it) {
    const e = this.ofWeapon(it);
    return e ? e.weaponMult : 1;
  },

  isEvil(t) {
    if (!t) return false;
    if (t.protoId === 'w-pili/qitiandi-true' || t.protoId === 'w-pili/qitiandi') return true;
    const rawFlags = t.flags || t.proto?.flags || [];
    const flags = rawFlags instanceof Set ? [...rawFlags] : rawFlags;
    if (flags.some((f) => ['undead', 'demon', 'devil', 'evil'].includes(String(f).toLowerCase()))) return true;
    const words = `${t.name || ''} ${(t.ids || t.proto?.ids || []).join(' ')}`;
    return /亡靈|不死|喪屍|殭屍|骷髏|巫妖|幽靈|鬼魅|惡魔|魔鬼|魔物|邪靈|邪神|妖|demon|undead|lich|ghost|devil/i.test(words);
  },

  // 套用附魔：只接受目前裝備的武器；扣款與覆蓋／解除由 command 檢查後呼叫。
  apply(weapon, key) {
    const e = ENCHANT_ELEMENTS[key];
    if (!e || !weapon?.weapon) return false;
    weapon.enchant = {
      key: e.key, element: e.key, name: e.name, title: e.title, appliedAt: this.world.pulses,
    };
    this.world.d.items?.rename?.(weapon);
    return true;
  },

  remove(weapon) {
    if (!weapon || !weapon.enchant) return false;
    delete weapon.enchant;
    this.world.d.items?.rename?.(weapon);
    return true;
  },

  // 命中後元素效果。只由玩家持附魔武器攻擊時觸發；回傳本次附加效果摘要。
  onHit(a, t, dmg, opts = {}) {
    const w = this.world;
    const weapon = a?.isPlayer ? a.weapon?.() : null;
    const e = this.ofWeapon(weapon);
    if (!e || !t || t.dead || t.hp <= 0 || dmg <= 0) return null;
    const combat = w.d.combat;
    const out = [];
    const extra = Math.max(1, Math.round(dmg * (e.raw || 0)));
    if (e.key === 'fire') {
      if (t.hp > 0) {
        combat.receiveDamage(t, extra, a, { enchant: 'fire' });
        out.push(`烈焰追加 ${extra} 點傷害`);
        if (!t.dead && t.hp > 0) {
          t.burn = { rounds: Math.max(t.burn?.rounds || 0, 2), dmg: Math.max(1, Math.round(dmg * 0.05)), source: a, name: '烈焰灼燒' };
        }
        a.room()?.broadcast(`{HIY}烈焰順著${weapon.name}纏上${t.name}，灼得${t.proto?.pro || t.name}連連後退！{NOR}\n`, a);
      }
    } else if (e.key === 'ice') {
      if (t.hp > 0) {
        combat.receiveDamage(t, extra, a, { enchant: 'ice' });
        if (!t.dead && t.hp > 0 && w.rng.chance(0.25)) {
          t.busy = Math.max(t.busy || 0, 2);
          out.push('寒霜凍緩');
          a.room()?.broadcast(`{HIC}寒霜自${weapon.name}蔓延，${t.name}動作一滯！{NOR}\n`, a);
        }
      }
    } else if (e.key === 'thunder') {
      if (t.hp > 0) {
        combat.receiveDamage(t, extra, a, { enchant: 'thunder' });
        if (!t.dead && t.hp > 0 && w.rng.chance(0.25)) {
          t.busy = Math.max(t.busy || 0, 2);
          out.push('雷霆麻痺');
          a.room()?.broadcast(`{HIY}雷霆自${weapon.name}竄出，${t.name}被電得手腳一麻！{NOR}\n`, a);
        }
      }
    } else if (e.key === 'holy') {
      if (this.isEvil(t)) {
        const bonus = Math.max(1, Math.round(dmg * 0.25));
        combat.receiveDamage(t, bonus, a, { enchant: 'holy' });
        out.push(`聖光剋邪追加 ${bonus} 點傷害`);
        a.room()?.broadcast(`{HIY}聖光在${weapon.name}上大盛，邪祟之氣被灼得滋滋作響！{NOR}\n`, a);
      } else if (a.hp > 0) {
        const heal = Math.min(a.maxHp - a.hp, Math.max(1, Math.round(dmg * 0.05)));
        if (heal > 0) {
          a.hp += heal;
          out.push(`聖光回復 ${heal} 點氣血`);
          a.tell(`{HIG}聖光自${weapon.name}流回掌心，回復 ${heal} 點氣血。{NOR}\n`);
        }
      }
    }
    return out.length ? out : null;
  },

  // 燃燒心跳結算；由 life.heartBeat 呼叫。回傳是否仍在燃燒。
  heartBeat(l) {
    if (!l || l.dead || l.hp <= 0 || !l.burn || l.burn.rounds <= 0) return;
    const b = l.burn;
    b.rounds--;
    const dmg = Math.max(1, Math.round(b.dmg || 1));
    l.tell(`{HIR}烈焰灼燒：你受到 ${dmg} 點灼傷。{NOR}\n`);
    this.world.d.combat?.receiveDamage?.(l, dmg, b.source || null, { burn: true });
    if (b.rounds <= 0) delete l.burn;
  },

  resetBurn(l) {
    if (l) delete l.burn;
  },
};

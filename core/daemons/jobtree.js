// 坦格拉美亞（KOK）二階轉職樹：4 基礎職業 × 3 進階 = 12 進階職業。
// 玩家先在 w-kok 對應公會拜師（warrior / arcane / priest / kok-thieves，另 elf-rangers→盜賊、necro-council→法師），
// 等級（power 或 exp 換算）達 L120 後，到冒險者之家（w-kok/adv-house）用 jobtree／二轉／advance 選職。
// 進階職業記在 p.advClass（存檔保留）；被動效果由 combat / life / skills / cultivate 的 hook 套用。

export const KOK_MIN_LEVEL = 120;

export const BASE_CLASSES = Object.freeze({
  warrior: {
    id: 'warrior', name: '戰士', family: 'warrior', families: ['warrior'],
    desc: '坦格拉美亞的戰士公會，近身搏殺與盾陣的根基。',
    adv: ['paladin', 'berserker', 'dragon-knight'],
  },
  mage: {
    id: 'mage', name: '法師', family: 'arcane', families: ['arcane', 'necro-council'],
    desc: '法師公會與死靈議會共通的奧術根基。',
    adv: ['archmage', 'necromancer', 'sage'],
  },
  priest: {
    id: 'priest', name: '牧師', family: 'priest', families: ['priest'],
    desc: '牧師公會的聖光與自然祈禱根基。',
    adv: ['bishop', 'cleric', 'druid'],
  },
  thief: {
    id: 'thief', name: '盜賊', family: 'kok-thieves', families: ['kok-thieves', 'elf-rangers'],
    desc: '盜賊公會與精靈遊俠團的暗影與身法根基。',
    adv: ['assassin', 'ranger', 'bard'],
  },
});

export const ADV_CLASSES = Object.freeze({
  paladin: {
    id: 'paladin', name: '聖騎士', base: 'warrior', passive: '聖盾守護',
    desc: '受到傷害 -15%，氣血上限 +10%。',
  },
  berserker: {
    id: 'berserker', name: '狂戰士', base: 'warrior', passive: '狂怒',
    desc: '造成傷害 +18%；氣血低於一半時再 +10%。',
  },
  'dragon-knight': {
    id: 'dragon-knight', name: '龍騎士', base: 'warrior', passive: '龍血',
    desc: '氣血上限 +25%，受到傷害 -5%。',
  },
  archmage: {
    id: 'archmage', name: '大法師', base: 'mage', passive: '奧術泉源',
    desc: '內力上限 +30%，法術傷害 +20%。',
  },
  necromancer: {
    id: 'necromancer', name: '死靈法師', base: 'mage', passive: '噬魂',
    desc: '造成傷害的 15% 化為自身氣血。',
  },
  sage: {
    id: 'sage', name: '大賢者', base: 'mage', passive: '通曉',
    desc: '學習與研讀效果 +25%，內力上限 +15%。',
  },
  bishop: {
    id: 'bishop', name: '大主教', base: 'priest', passive: '聖癒',
    desc: '治療效果 +30%，氣血上限 +10%。',
  },
  cleric: {
    id: 'cleric', name: '祭司', base: 'priest', passive: '祝禱',
    desc: '同房全隊造成傷害 +10%，受到傷害 -8%。',
  },
  druid: {
    id: 'druid', name: '德魯伊', base: 'priest', passive: '自然回春',
    desc: '每次心跳恢復 3% 氣血，內力上限 +15%。',
  },
  assassin: {
    id: 'assassin', name: '暗殺者', base: 'thief', passive: '致命',
    desc: '暴擊率 +15%，暴擊傷害 +25%。',
  },
  ranger: {
    id: 'ranger', name: '遊俠', base: 'thief', passive: '疾風',
    desc: '閃避 +12%，受到傷害 -4%。',
  },
  bard: {
    id: 'bard', name: '吟遊詩人', base: 'thief', passive: '戰歌',
    desc: '同房全隊造成傷害 +8%，受到傷害 -6%。',
  },
});

const ADV_BY_WORD = new Map();
for (const [id, a] of Object.entries(ADV_CLASSES)) {
  for (const w of [id, a.name, id.replace(/-/g, '')]) ADV_BY_WORD.set(String(w).toLowerCase(), id);
}

export function resolveAdv(word) {
  const raw = String(word || '').trim();
  if (!raw) return null;
  if (ADV_CLASSES[raw]) return raw;
  return ADV_BY_WORD.get(raw.toLowerCase()) || ADV_BY_WORD.get(raw) || null;
}

export default {
  init(world) {
    this.world = world;
  },

  baseOf(p) {
    if (!p || !p.isPlayer) return null;
    if (p.advClass && ADV_CLASSES[p.advClass]) return ADV_CLASSES[p.advClass].base;
    p.ensureSects?.();
    const fams = new Set(Object.keys(p.families || {}));
    if (p.family) fams.add(p.family);
    for (const [id, base] of Object.entries(BASE_CLASSES)) {
      if (base.families.some((f) => fams.has(f))) return id;
    }
    return null;
  },

  baseInfo(p) {
    const id = this.baseOf(p);
    return id ? BASE_CLASSES[id] : null;
  },

  advOf(p) {
    return p?.advClass ? ADV_CLASSES[p.advClass] || null : null;
  },

  // 「等級」同時接受戰鬥力（skills.power）與經驗曲線換算；L120 門檻兩者取高。
  levelOf(p) {
    if (!p) return 0;
    const power = this.world?.d?.skills?.power?.(p) || 0;
    const exp = Math.max(0, Number(p.exp) || 0);
    const raw = Math.floor(Math.cbrt(exp * 10 + 1000));
    return Math.max(power, raw, Number(p.level) || 0);
  },

  passiveText(p) {
    const a = this.advOf(p);
    if (a) return `${a.name}（被動「${a.passive}」：${a.desc}）`;
    const b = this.baseInfo(p);
    return b ? `${b.name}（基礎職業；可至 w-kok/adv-house 進行二轉）` : '';
  },

  scoreLine(p) {
    const a = this.advOf(p);
    if (a) return `職業：{HIY}${a.name}{NOR}（${a.passive}：${a.desc}）`;
    const b = this.baseInfo(p);
    if (b) return `職業：${b.name}（基礎；未二轉）`;
    return '';
  },

  canAdvance(p, advId) {
    const w = this.world;
    const adv = ADV_CLASSES[advId];
    if (!adv) return { ok: false, msg: '沒有這個進階職業。' };
    if (!p || !p.isPlayer) return { ok: false, msg: '只有玩家可以轉職。' };
    if (p.ghost || p.hp <= 0) return { ok: false, msg: '你現在這個狀態不能轉職。' };
    if (p.advClass) return { ok: false, msg: `你已經是${ADV_CLASSES[p.advClass]?.name || p.advClass}了，不能再次二轉。` };
    const base = this.baseOf(p);
    if (!base) return { ok: false, msg: '你還沒有坦格拉美亞的基礎職業；請先到 w-kok 的戰士公會（warrior）、法師公會（arcane）、牧師公會（priest）或盜賊公會（kok-thieves）拜師。' };
    if (adv.base !== base) {
      const need = BASE_CLASSES[adv.base]?.name || adv.base;
      const have = BASE_CLASSES[base]?.name || base;
      return { ok: false, msg: `職業不符：${adv.name}需要「${need}」基礎職業，你目前是「${have}」。` };
    }
    const lv = this.levelOf(p);
    if (lv < KOK_MIN_LEVEL) return { ok: false, msg: `你的等級不足（目前 ${lv}，需 L${KOK_MIN_LEVEL} 以上）才能二轉。` };
    return { ok: true, adv };
  },

  advance(p, advId) {
    const w = this.world;
    const chk = this.canAdvance(p, advId);
    if (!chk.ok) return chk;
    const adv = chk.adv;
    const baseHp = p.maxHp;
    const baseNeili = p.maxNeili;
    p.advClass = adv.id;
    p.hp = Math.min(p.maxHp, p.hp + Math.max(0, p.maxHp - baseHp));
    p.neili = Math.min(p.maxNeili, p.neili + Math.max(0, p.maxNeili - baseNeili));
    p.titles ||= [];
    // 不強制改稱號，只保留玩家原本稱號；二轉職業由 score／jobtree 顯示。
    w.d.login?.save?.(p)?.catch?.(() => {});
    p.tell(`{HIG}◆ 二轉成功！你成為${adv.name}。{NOR}\n`);
    p.tell(`  被動「${adv.passive}」：${adv.desc}\n`);
    p.tell(`  氣血 ${p.hp}/${p.maxHp}　內力 ${p.neili}/${p.maxNeili}\n`);
    p.room()?.broadcast(`${p.name}在公會導師見證下完成二轉，成為${adv.name}！\n`, p);
    return { ok: true, adv };
  },

  // 同房隊友（牧師系／吟遊詩人）的靈氣：同名職業只計一次，避免疊加過度。
  auras(p, cls) {
    if (!p?.room) return 1;
    if (p.advClass === cls) return 1;
    const room = p.room();
    if (!room) return 1;
    let found = false;
    for (const l of room.livings()) {
      if (l === p || !l.isPlayer || l.ghost || l.hp <= 0) continue;
      if (l.advClass === cls) { found = true; break; }
    }
    return found ? 1 : 0;
  },

  // ---------- 被動數值（供 combat / entity / life / skills / cultivate 呼叫） ----------
  maxHpMult(p) {
    const a = p?.advClass;
    if (a === 'paladin' || a === 'bishop') return 1.1;
    if (a === 'dragon-knight') return 1.25;
    return 1;
  },

  maxNeiliMult(p) {
    const a = p?.advClass;
    if (a === 'archmage') return 1.3;
    if (a === 'sage' || a === 'druid') return 1.15;
    return 1;
  },

  outgoingMult(p, cat) {
    if (!p?.isPlayer) return 1;
    let m = 1;
    if (p.advClass === 'berserker') m *= p.hp > 0 && p.hp < p.maxHp * 0.5 ? 1.28 : 1.18;
    if (p.advClass === 'archmage' && cat === 'spells') m *= 1.2;
    if (p.advClass === 'assassin') m *= 1.04;
    if (this.auras(p, 'cleric')) m *= 1.1;
    if (this.auras(p, 'bard')) m *= 1.08;
    return m;
  },

  damageMult(p, cat) {
    return this.outgoingMult(p, cat);
  },

  incomingMult(p) {
    if (!p?.isPlayer) return 1;
    let m = 1;
    if (p.advClass === 'paladin') m *= 0.85;
    if (p.advClass === 'dragon-knight') m *= 0.95;
    if (p.advClass === 'ranger') m *= 0.96;
    if (this.auras(p, 'cleric')) m *= 0.92;
    if (this.auras(p, 'bard')) m *= 0.94;
    return m;
  },

  reduceDamage(t, dmg) {
    if (!t?.isPlayer) return dmg;
    const m = this.incomingMult(t);
    return m === 1 ? dmg : Math.max(1, Math.round(dmg * m));
  },

  critChance(p) {
    return p?.advClass === 'assassin' ? 0.15 : 0;
  },

  critMult(p) {
    return p?.advClass === 'assassin' ? 1.25 : 1;
  },

  dodgeBonus(p) {
    return p?.advClass === 'ranger' ? 0.12 : 0;
  },

  leechPct(p) {
    return p?.advClass === 'necromancer' ? 0.15 : 0;
  },

  onDealDamage(a, t, dmg) {
    if (!a?.isPlayer || !(dmg > 0)) return 0;
    const pct = this.leechPct(a);
    if (!pct || a.hp <= 0) return 0;
    const heal = Math.min(a.maxHp - a.hp, Math.max(1, Math.round(dmg * pct)));
    if (heal <= 0) return 0;
    a.hp += heal;
    a.tell(`{HIG}噬魂：你從${t.name}身上汲取了 ${heal} 點氣血。{NOR}\n`);
    return heal;
  },

  healMult(p) {
    return p?.advClass === 'bishop' ? 1.3 : 1;
  },

  learnMult(p) {
    return p?.advClass === 'sage' ? 1.25 : 1;
  },

  regenPct(p) {
    return p?.advClass === 'druid' ? 0.03 : 0;
  },

  // 每次心跳的自然回春（德魯伊）；在基礎回氣後額外恢復 3% 氣血。
  roundRegen(p) {
    if (!p?.isPlayer || p.hp <= 0) return 0;
    const pct = this.regenPct(p);
    if (!pct) return 0;
    const heal = Math.min(p.maxHp - p.hp, Math.max(1, Math.round(p.maxHp * pct)));
    if (heal > 0) p.hp += heal;
    return heal;
  },

  treeText(p) {
    const base = this.baseOf(p);
    const lines = [];
    lines.push('{HIY}◆ 坦格拉美亞二階轉職樹（4 基礎 → 12 進階；L120 以上）{NOR}');
    for (const [bid, b] of Object.entries(BASE_CLASSES)) {
      const mark = base === bid ? '{HIG}▶ ' : '  ';
      lines.push(`${mark}${b.name}（${bid}）`);
      for (const aid of b.adv) {
        const a = ADV_CLASSES[aid];
        lines.push(`    ${aid}｜${a.name}：${a.passive}——${a.desc}`);
      }
    }
    const cur = this.advOf(p);
    if (cur) lines.push(`\n你目前：{HIY}${cur.name}{NOR}（${cur.passive}）`);
    else if (base) lines.push(`\n你目前基礎職業：${BASE_CLASSES[base].name}；等級 ${this.levelOf(p)}（需 L${KOK_MIN_LEVEL}）。`);
    else lines.push('\n你目前沒有坦格拉美亞基礎職業，請先拜入本區戰士／法師／牧師／盜賊公會。');
    lines.push(`用法：jobtree advance <進階職業 id 或名稱>（例：jobtree advance 聖騎士）`);
    return lines.join('\n');
  },
};

// SKILL_D：有效等級、技能上限、升級、攻擊技能選擇、招式敘述。

import { REALMS } from '../realms.js';
import { BODY_PARTS, DEFAULT_DODGE, DEFAULT_PARRY_HAND, DEFAULT_PARRY_WEAPON } from '../content/skills.js';

export default {
  init(world) {
    this.world = world;
  },

  get defs() {
    return this.world.content.skills || {};
  },

  def(id) {
    return this.defs[id] || null;
  },

  name(id) {
    return this.defs[id]?.name || id;
  },

  // 有效等級 = 基本功 ÷ 2 + 激發的特殊功（加上暫時的 buff）
  // NPC 一律用等級換算（0.75 × level），不受內容檔裡技能寫多高影響，難度只看 level 與菁英／首領標記
  eff(l, cat) {
    if (!l.isPlayer && l.level) return Math.round(l.level * 0.75) + (l.buffs?.[cat]?.amount || 0);
    const base = l.skills[cat] || 0;
    const sp = l.enabled[cat];
    const special = sp ? l.skills[sp] || 0 : 0;
    const buff = l.buffs?.[cat]?.amount || 0;
    return Math.floor(base / 2) + special + buff;
  },

  // 技能上限 = ∛(exp×10 + 1000) × 悟性倍率 × 境界倍率
  cap(l) {
    const wx = 1 + ((l.attrs.int || 20) - 20) * 0.01;
    return Math.floor(Math.cbrt(l.exp * 10 + 1000) * wx * REALMS[l.realm || 0].mult);
  },

  // 從 lv 級升到 lv+1 級要多少技能點：線性的平緩曲線（舊版是 (lv+1)²，高等級時太陡）
  need(lv) {
    return 6 * (lv + 1) + 20;
  },

  // 加技能點，回傳升了幾級；超過上限就卡住
  improve(l, skill, amount) {
    if (!l.skills[skill]) l.skills[skill] = 0;
    l.pts[skill] = (l.pts[skill] || 0) + amount;
    let up = 0;
    const cap = this.cap(l);
    while (l.pts[skill] >= this.need(l.skills[skill])) {
      if (l.skills[skill] + 1 > cap) {
        l.pts[skill] = this.need(l.skills[skill]) - 1;
        l.tell?.(`你的${this.name(skill)}已經到了目前經驗所能領悟的極限（${cap} 級）。\n`);
        break;
      }
      l.pts[skill] -= this.need(l.skills[skill]);
      l.skills[skill]++;
      up++;
    }
    if (up) l.tell?.(`{HIC}你的「${this.name(skill)}」進步了！目前 ${l.skills[skill]} 級。{NOR}\n`);
    return up;
  },

  // 攻擊時用哪一類技能
  attackCat(l) {
    const wp = l.weapon();
    if (wp?.weapon) return wp.weapon.skill;
    if (l.enabled.spells && this.eff(l, 'spells') >= this.eff(l, 'unarmed')) return 'spells';
    return 'unarmed';
  },

  attackAction(l, cat) {
    const rng = this.world.rng;
    const sp = l.enabled[cat];
    if (l.attackMsgs) return rng.pick(l.attackMsgs);
    const list = (sp && this.defs[sp]?.actions) || this.defs[cat]?.actions || this.defs.unarmed.actions;
    return rng.pick(list);
  },

  dodgeMsg(l) {
    const sp = l.enabled.dodge;
    return this.world.rng.pick((sp && this.defs[sp]?.dodgeMsgs) || DEFAULT_DODGE);
  },

  parryMsg(l) {
    const sp = l.enabled.parry;
    if (sp && this.defs[sp]?.parryMsgs) return this.world.rng.pick(this.defs[sp].parryMsgs);
    return this.world.rng.pick(l.weapon() ? DEFAULT_PARRY_WEAPON : DEFAULT_PARRY_HAND);
  },

  bodyPart() {
    return this.world.rng.pick(BODY_PARTS);
  },

  forceSkill(l) {
    return l.enabled.force || null;
  },

  // 列出某人能 perform 的招式
  performsOf(l) {
    const out = [];
    for (const [cat, sp] of Object.entries(l.enabled)) {
      const d = this.defs[sp];
      if (!d?.performs) continue;
      if (d.cats[0] !== cat) continue;
      for (const [key, pf] of Object.entries(d.performs)) out.push({ cat, skill: sp, key, ...pf });
    }
    return out;
  },

  // 絕招冷卻（回合數）：傷害 3、範圍 4、控場 5，可在武功定義裡用 cd 覆寫
  cooldownRounds(pf) {
    return pf.cd ?? (pf.kind === 'busy' ? 5 : pf.kind === 'aoe' ? 4 : 3);
  },

  cooldownLeft(l, pf) {
    const until = l.cooldowns?.[`${pf.cat}.${pf.key}`] || 0;
    return Math.max(0, Math.ceil((until - this.world.pulses) / 4));
  },

  // 給客戶端快捷列：能用的絕招與冷卻狀態
  performStatus(l) {
    return this.performsOf(l)
      .filter((pf) => (l.skills[pf.skill] || 0) >= pf.minLevel && this.attackCat(l) === pf.cat)
      .map((pf) => ({ key: `${pf.cat}.${pf.key}`, name: pf.name, cost: pf.cost, wait: this.cooldownLeft(l, pf), ok: l.neili >= pf.cost }));
  },

  // 整體實力，和 NPC 的 level 同一把尺：NPC 直接用 level；玩家用主要武功的有效等級 ÷ 1.5，
  // 再加 5 當作先天體能的底子（新角色約等於 5 級的怪）
  power(l) {
    if (!l.isPlayer && l.level) return l.level;
    const cats = ['force', 'dodge', 'parry', this.attackCat(l)];
    const avg = cats.reduce((a, c) => a + this.eff(l, c), 0) / cats.length;
    return Math.round(avg / 1.5) + 5;
  },
};

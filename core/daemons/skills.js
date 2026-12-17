// SKILL_D：有效等級、技能上限、升級、攻擊技能選擇、招式敘述。

import { REALMS, FAMILIES, SCHOOLS } from '../realms.js';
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

  // 基本功的有效等級部分：玩家 = floor(基本 × (1 + 境界 basicBonus) / 2)；
  // NPC 一律用等級換算（0.75 × level），不受內容檔裡技能寫多高影響，難度只看 level 與菁英／首領標記。
  // 只算基本功夫，特殊功不乘基本加成；戰鬥的防禦成功率等多門功夫加總時也共用這個底數。
  basicEff(l, cat) {
    if (!l.isPlayer && l.level) return Math.round(l.level * 0.75);
    const base = l.skills[cat] || 0;
    const bonus = l.isPlayer ? (REALMS[l.realm || 0]?.basicBonus || 0) : 0;
    return Math.floor((base * (1 + bonus)) / 2);
  },

  // 有效等級 = 基本功的有效部分 + 激發的特殊功（加上暫時的 buff）
  // 特殊功本身不乘基本加成（使用者只說基本功夫）
  eff(l, cat) {
    const buff = l.buffs?.[cat]?.amount || 0;
    if (!l.isPlayer && l.level) return this.basicEff(l, cat) + buff;
    const special = Math.max(0, ...this.list(l, cat).map((sp) => l.skills[sp] || 0));
    return this.basicEff(l, cat) + special + buff;
  },

  // 不含境界加成（basicBonus）與等級換算的基礎有效等級：用於把玩家的氣血／精神等「凡人基準」算出來，
  // 再由 entity 的 realmFactor 一次乘上境界倍率，避免屬性加成被重複計算。
  baseEff(l, cat) {
    if (!l.isPlayer && l.level) return this.basicEff(l, cat);
    const buff = l.buffs?.[cat]?.amount || 0;
    const basic = Math.floor((l.skills[cat] || 0) / 2);
    const special = Math.max(0, ...this.list(l, cat).map((sp) => l.skills[sp] || 0));
    return basic + special + buff;
  },

  // ---------- 同一類可以同時激發多門特殊功夫（內功也可以） ----------
  // enabled[cat] 是主技能（等級最高的那門），enabledSet[cat] 是這一類激發中的全部
  list(l, cat) {
    const set = l.enabledSet?.[cat];
    if (set?.length) return set;
    return l.enabled?.[cat] ? [l.enabled[cat]] : [];
  },

  // 這一招隨機用哪一門
  pick(l, cat) {
    const L = this.list(l, cat);
    return L.length > 1 ? this.world.rng.pick(L) : L[0] || null;
  },

  isEnabled(l, cat, sp) {
    return this.list(l, cat).includes(sp);
  },

  syncPrimary(l, cat) {
    const L = this.list(l, cat);
    if (!L.length) { delete l.enabled[cat]; if (l.enabledSet) delete l.enabledSet[cat]; return; }
    l.enabled[cat] = L.reduce((a, b) => ((l.skills[b] || 0) > (l.skills[a] || 0) ? b : a));
  },

  enableAdd(l, cat, sp) {
    const L = [...this.list(l, cat)];
    if (!L.includes(sp)) L.push(sp);
    l.enabledSet = { ...(l.enabledSet || {}), [cat]: L };
    this.syncPrimary(l, cat);
  },

  enableRemove(l, cat, sp) {
    const L = sp ? this.list(l, cat).filter((x) => x !== sp) : [];
    // 全部取消：直接清掉（空陣列會讓 list 退回 enabled[cat]，等於沒取消）
    if (!L.length) {
      delete l.enabled[cat];
      if (l.enabledSet) delete l.enabledSet[cat];
      return;
    }
    l.enabledSet = { ...(l.enabledSet || {}), [cat]: L };
    this.syncPrimary(l, cat);
  },

  // 這門功夫被激發在哪些類別
  enabledAs(l, sp) {
    const cats = new Set([...Object.keys(l.enabled || {}), ...Object.keys(l.enabledSet || {})]);
    return [...cats].filter((c) => this.isEnabled(l, c, sp));
  },

  // 技能上限 = ∛(exp×10 + 1000) × 悟性倍率（有效悟性）× 境界倍率
  // 有效悟性：玩家依境界加成；假物件（舊測試）沒有 attr() 時退回 attrs.int
  cap(l) {
    const int = (typeof l.attr === 'function' ? l.attr('int') : l.attrs?.int) || 20;
    const wx = 1 + (int - 20) * 0.01;
    return Math.floor(Math.cbrt(l.exp * 10 + 1000) * wx * (REALMS[l.realm || 0] || REALMS[0]).mult);
  },

  // 從 lv 級升到 lv+1 級要多少技能點：線性的平緩曲線（舊版是 (lv+1)²，高等級時太陡）
  need(lv) {
    return 6 * (lv + 1) + 20;
  },

  // 向師父學（learn）、練習（practice）、讀秘笈（study）得到的技能點倍率
  LEARN_MULT: 3,
  // 戰鬥中自然提升（閃開、架開、打中）的技能點倍率
  COMBAT_MULT: 5,

  // 加技能點，回傳升了幾級；超過上限就卡住
  improve(l, skill, amount) {
    if (!l.skills[skill]) l.skills[skill] = 0;
    if (l.isPlayer) amount *= this.world.d?.jobtree?.learnMult?.(l) || 1;
    l.pts[skill] = (l.pts[skill] || 0) + amount;
    let up = 0;
    const before = l.skills[skill];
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
    if (up && l.isPlayer) for (const c of this.enabledAs(l, skill)) this.syncPrimary(l, c);
    // 練到絕招需要的等級：當場告訴玩家怎麼施展
    const d = up && l.isPlayer ? this.defs[skill] : null;
    for (const [key, pf] of Object.entries(d?.performs || {})) {
      if (pf.minLevel <= before || pf.minLevel > l.skills[skill]) continue;
      const primary = d.cats[0];
      l.tell(`{HIY}★ 你的${d.name}練到 ${pf.minLevel} 級，領悟了絕招「${pf.name}」！戰鬥中輸入 perform ${primary}.${key} 施展（耗內力 ${pf.cost}）。{NOR}\n`);
    }
    return up;
  },

  // 攻擊時用哪一類技能
  attackCat(l) {
    const wp = l.weapon();
    if (wp?.weapon) return wp.weapon.skill;
    if (l.enabled.spells && this.eff(l, 'spells') >= this.eff(l, 'unarmed')) return 'spells';
    return 'unarmed';
  },

  // 能用哪些類別出招：雙手兵器時兩把各自的類別（一劍一刀就是劍法和刀法都能出招、施展絕招）；
  // 拳腳的絕招拿著兵器也能施展（空出的拳腳、肘膝照樣能打），所以拳腳一定在內
  attackCats(l) {
    const ws = l.weapons?.() || [];
    return ws.length ? [...new Set([...ws.map((x) => x.weapon.skill), 'unarmed'])] : [this.attackCat(l)];
  },

  attackAction(l, cat, sp = this.pick(l, cat)) {
    const rng = this.world.rng;
    if (l.attackMsgs) return rng.pick(l.attackMsgs);
    const d = sp && this.defs[sp];
    if (d?.actions) {
      const msg = rng.pick(d.actions);
      // 玩家學得到的特殊功夫（有門派或流派）：敘述裡一定看得出是哪一門
      return d.family || d.school ? this.named(msg, sp, '$N') : msg;
    }
    return rng.pick(this.defs[cat]?.actions || this.defs.unarmed.actions);
  },

  dodgeMsg(l, sp = this.pick(l, 'dodge')) {
    const msgs = sp && this.defs[sp]?.dodgeMsgs;
    return msgs ? this.named(this.world.rng.pick(msgs), sp) : this.world.rng.pick(DEFAULT_DODGE);
  },

  parryMsg(l, sp = this.pick(l, 'parry')) {
    if (sp && this.defs[sp]?.parryMsgs) return this.named(this.world.rng.pick(this.defs[sp].parryMsgs), sp);
    return this.world.rng.pick(l.weapon() ? DEFAULT_PARRY_WEAPON : DEFAULT_PARRY_HAND);
  },

  // 特殊功夫的閃避、招架敘述一定要看得出是哪一門：敘述裡沒有「招式名」的，補上「功夫名」
  // 「$n一步跨出……」→「$n施展「縮地成寸」，一步跨出……」
  named(msg, sp, who = '$n') {
    if (/「[^」]+」/.test(msg)) return msg;
    const name = this.name(sp);
    if (!msg.startsWith(who)) return `${msg}（「${name}」）`;
    // 「$n的身影……」不能拆開，整句保留
    return msg.startsWith(`${who}的`) ? `${who}施展「${name}」，${msg}` : `${who}施展「${name}」，${msg.slice(2)}`;
  },

  bodyPart() {
    return this.world.rng.pick(BODY_PARTS);
  },

  forceSkill(l) {
    return l.enabled.force || null;
  },

  // 激發中的內功裡，某項屬性（dazuo、capBonus、breakthrough、absorb）最好的那門
  forceWith(l, key) {
    let best = null;
    for (const sp of this.list(l, 'force')) {
      const v = this.defs[sp]?.[key];
      if (v && (!best || v > this.defs[best][key])) best = sp;
    }
    return best;
  },

  forceBest(l, key, fallback = null) {
    const sp = this.forceWith(l, key);
    return sp ? this.defs[sp][key] : fallback;
  },

  // 多門內功的加乘：以等級最高的主內功 A 為準，次高的兩門 B、C 依「等級 ÷ A 的等級」各乘上去
  // 例：B 是 A 的 80% → ×1.8；再加 C 是 A 的 30% → ×1.8×1.3＝×2.34（第四門以後不計）
  forceSynergy(l) {
    const lv = this.list(l, 'force').map((sp) => l.skills?.[sp] || 0).sort((x, y) => y - x);
    if (lv.length < 2 || !(lv[0] > 0)) return 1;
    return lv.slice(1, 3).reduce((m, v) => m * (1 + v / lv[0]), 1);
  },

  // 武功所屬的門派（門派武功看 family；逍遙派之類的秘笈看 school）
  school(sp) {
    const d = sp && this.defs[sp];
    return (d && (d.family || d.school)) || null;
  },

  // 內功加成：激發了某門派的內功，同門派的攻擊、招架、輕功成功率提升 30%～45%（內功 200 級時最高）
  // 只算玩家；NPC 的強弱一律由等級決定
  forceBonusOf(l, f) {
    return 0.3 + 0.15 * Math.min(1, (l.skills?.[f] || 0) / 200);
  },

  forceBoost(l, sp) {
    if (!l?.isPlayer || !sp) return 1;
    const sc = this.school(sp);
    if (!sc || this.defs[sp]?.cats?.includes('force')) return 1;
    let b = 0;
    for (const f of this.list(l, 'force')) if (this.school(f) === sc) b = Math.max(b, this.forceBonusOf(l, f));
    return 1 + b;
  },

  // 某門內功加成哪個門派（給 enable 列表顯示）
  forceSchoolName(f) {
    const sc = this.school(f);
    return sc ? (FAMILIES[sc]?.name || SCHOOLS[sc] || sc) : null;
  },

  // 依權重抽一門：parts = [{ sp, chance }]
  weightedPick(parts) {
    if (parts.length <= 1) return parts[0]?.sp ?? null;
    const total = parts.reduce((s, x) => s + x.chance, 0);
    if (!(total > 0)) return parts[0]?.sp ?? null;
    let r = this.world.rng.random() * total;
    for (const x of parts) {
      r -= x.chance;
      if (r < 0) return x.sp;
    }
    return parts[parts.length - 1].sp;
  },

  // 列出某人能 perform 的招式
  // 絕招進度：已練成的、差等級的、要先激發的、本門派還沒學的都列出來（perform、武功面板、提示共用）
  performGuide(l) {
    const out = [];
    for (const [sp, d] of Object.entries(this.defs)) {
      if (!d.performs) continue;
      const known = (l.skills[sp] || 0) > 0 || (l.pts?.[sp] || 0) > 0;
      const mine = (!!d.family && (l.hasFamily?.(d.family) || d.family === l.family))
        || (!!d.school && !!l.hasFamily?.(d.school));
      if (!known && !mine) continue;
      const primary = d.cats[0];
      const lv = l.skills[sp] || 0;
      for (const [key, pf] of Object.entries(d.performs)) {
        let state = 'ok';
        let need = '';
        if (!known) [state, need] = ['learn', `先向師父學「${d.name}」（learn），練到 ${pf.minLevel} 級`];
        else if (lv < pf.minLevel) [state, need] = ['level', `${d.name}要 ${pf.minLevel} 級（目前 ${lv}）——向師父 learn 或 practice ${primary}`];
        out.push({ cat: primary, skill: sp, skillName: d.name, key, name: pf.name, cost: pf.cost, minLevel: pf.minLevel, state, need });
      }
    }
    return out.sort((a, b) => (a.state === 'ok' ? 0 : 1) - (b.state === 'ok' ? 0 : 1) || a.minLevel - b.minLevel);
  },

  // 會的絕招全部都能用（不必先激發；NPC 仍看自己激發的功夫）
  performsOf(l) {
    const out = [];
    const ids = l.isPlayer ? Object.keys(l.skills).filter((k) => (l.skills[k] || 0) > 0) : Object.values(l.enabled);
    for (const sp of new Set(ids)) {
      const d = this.defs[sp];
      if (!d?.performs) continue;
      const cat = d.cats[0];
      if (!l.isPlayer && l.enabled[cat] !== sp) continue;
      for (const [key, pf] of Object.entries(d.performs)) out.push({ cat, skill: sp, key, ...pf });
    }
    // 不同武功常常都用 p1／p2 當招式代號；同一個類別裡撞號時，改用「類別.武功.代號」當唯一代號，
    // 避免按下「騎士盾擊」卻因代號同為 unarmed.p1 而施展成另一門的「亢龍有悔」。
    const counts = new Map();
    for (const pf of out) {
      const legacy = `${pf.cat}.${pf.key}`;
      counts.set(legacy, (counts.get(legacy) || 0) + 1);
    }
    for (const pf of out) {
      const legacy = `${pf.cat}.${pf.key}`;
      pf.legacyKey = legacy;
      pf.id = `${pf.cat}.${pf.skill}.${pf.key}`;
      pf.displayKey = counts.get(legacy) > 1 ? pf.id : legacy;
    }
    return out;
  },

  // 每個絕招獨立的冷卻鍵（同類別、同 p1／p2 的不同武功不會共用冷卻）。
  performId(pf) {
    return `${pf.cat}.${pf.skill}.${pf.key}`;
  },

  // 絕招冷卻（回合數）：傷害 3、範圍 4、控場 5，可在武功定義裡用 cd 覆寫
  cooldownRounds(pf) {
    return pf.cd ?? (pf.kind === 'busy' ? 5 : pf.kind === 'aoe' ? 4 : 3);
  },

  cooldownLeft(l, pf) {
    const id = this.performId(pf);
    const until = l.cooldowns?.[id] ?? l.cooldowns?.[`${pf.cat}.${pf.key}`] ?? 0;
    return Math.max(0, Math.ceil((until - this.world.pulses) / 4));
  },

  // 給客戶端快捷列：能用的絕招與冷卻狀態
  performStatus(l) {
    return this.performsOf(l)
      .filter((pf) => (l.skills[pf.skill] || 0) >= pf.minLevel && this.attackCats(l).includes(pf.cat))
      .map((pf) => ({
        key: pf.displayKey, legacyKey: pf.legacyKey, id: pf.id, skill: pf.skill, cat: pf.cat,
        name: pf.name, cost: pf.cost, wait: this.cooldownLeft(l, pf), ok: l.neili >= pf.cost,
      }));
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

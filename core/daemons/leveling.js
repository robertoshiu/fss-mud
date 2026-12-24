// 等級進度 daemon（v99）：越級跳級（等級差三成、單次最多 9 級）＋大境界瓶頸鎖頂＋百分比推進＋破境緩衝＋小幅越級經驗倍率。
// 只有玩家明確設了 p.level（測試／修真進度）時才啟用；預設玩家 p.level 為 null，舊武俠行為完全不變。

import { REALMS } from '../realms.js';

export const REALM_CAPS = Object.freeze([
  { key: 'lianqi_zhuji', name: '練氣～築基', min: 1, cap: 458, next: 459, nextRealm: '結丹初期' },
  { key: 'jiedan', name: '結丹', min: 459, cap: 665, next: 666, nextRealm: '元嬰初期' },
  { key: 'yuanying', name: '元嬰', min: 666, cap: 986, next: 987, nextRealm: '化神初期' },
  { key: 'huashen', name: '化神', min: 987, cap: 1110, next: 1111, nextRealm: '煉虛初期' },
  { key: 'lianxu', name: '煉虛', min: 1111, cap: 1368, next: 1369, nextRealm: '合體初期' },
  { key: 'heti', name: '合體', min: 1369, cap: 1687, next: 1688, nextRealm: '大乘初期' },
  { key: 'daxing', name: '大乘', min: 1688, cap: 4599, next: 4600, nextRealm: '飛昇' },
]);
export const REALM_BRACKETS = REALM_CAPS;

export const MAX_LEAPFROG = 9;
export const LEAPFROG_RATE = 0.3; // 跳級量 = 等級差 × 三成 × 傷害占比
export const MIN_LEAPFROG_DIFF = 10;
export const MIN_DAMAGE_SHARE = 0.30;
export const BREAKTHROUGH_BUFFER = 5;
export const BREAKTHROUGH_BONUS_MAX = 35;

export const MILESTONES = Object.freeze({
  'w-fanren-xutian': 0.20,
  'w-fanren-yuanci': 0.25,
  'w-fanren-hulaoguai': 0.30,
});

// 丹藥推進：同時接受 item id、去 zone 前綴 id 與中文名；結金丹／降塵丹／化神丹（補天丹視為化神級）。
export const PILL_PROGRESS = Object.freeze({
  'zhuji-dan': 0.15, 'w-fanren-human/zhuji-dan': 0.15, '結金丹': 0.15, '築基丹': 0.15,
  'jiangchen-dan': 0.20, 'w-fanren-human/jiangchen-dan': 0.20, '降塵丹': 0.20,
  'huashen-dan': 0.25, 'w-fanren-human/huashen-dan': 0.25, '化神丹': 0.25,
  'butian-dan': 0.25, 'w-fanren-human/butian-dan': 0.25, '補天丹': 0.25,
});

export function getRealmInfo(level) {
  const L = Number(level);
  const n = Number.isFinite(L) ? Math.max(1, Math.round(L)) : 1;
  return REALM_CAPS.find((r) => n >= r.min && n <= r.cap) || (n < 1 ? REALM_CAPS[0] : REALM_CAPS[REALM_CAPS.length - 1]);
}

export function getRealmKey(level) {
  return getRealmInfo(level).key;
}

export function getCurrentRealmCap(level) {
  return getRealmInfo(level).cap;
}

export function clamp01(n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return 0;
  return Math.max(0, Math.min(1, v));
}

export function _gapLevel(x) {
  if (typeof x === 'number') return Number.isFinite(x) ? x : 0;
  const own = Number(x?.level);
  if (Number.isFinite(own)) return own;
  const proto = Number(x?.proto?.level);
  if (Number.isFinite(proto)) return proto;
  return 0;
}

// 小幅越級倍率：3→1.5、6→2.0、9→2.5；其餘（含 <3 或 >=10）1。
export function smallGapMultiplier(playerOrLevel, enemyOrLevel) {
  const p = _gapLevel(playerOrLevel);
  const e = _gapLevel(enemyOrLevel);
  const diff = e - p;
  if (diff >= 3 && diff <= 9) return 1.5 + (diff - 3) / 6;
  return 1;
}

export default {
  REALM_CAPS,
  REALM_BRACKETS,
  MAX_LEAPFROG,
  LEAPFROG_RATE,
  MIN_LEAPFROG_DIFF,
  MIN_DAMAGE_SHARE,
  BREAKTHROUGH_BUFFER,
  BREAKTHROUGH_BONUS_MAX,
  MILESTONES,
  PILL_PROGRESS,
  getRealmInfo,
  getRealmKey,
  getCurrentRealmCap,

  init(world) {
    this.world = world;
  },

  // 惰性初始化：不設定 p.level（預設 null），保持舊玩家／舊測試行為。
  ensure(p) {
    if (!p || typeof p !== 'object') return p;
    if (!p.leapfrogClaimed || typeof p.leapfrogClaimed !== 'object' || Array.isArray(p.leapfrogClaimed)) p.leapfrogClaimed = {};
    for (const k of Object.keys(p.leapfrogClaimed)) if (!Array.isArray(p.leapfrogClaimed[k])) p.leapfrogClaimed[k] = [];
    if (!Number.isFinite(Number(p.breakthroughBonus))) p.breakthroughBonus = 0;
    p.breakthroughBonus = Math.max(0, Math.min(BREAKTHROUGH_BONUS_MAX, Math.round(Number(p.breakthroughBonus) || 0)));
    return p;
  },

  isActive(p) {
    return typeof p?.level === 'number' && Number.isFinite(p.level);
  },

  // 單一等級口徑：有武功實戰戰力時以 skills.power 與 p.level（及明確設定的 p.fanren.level）較高者為準；未啟用時回退至 skills.power／skills.cap。
  levelOf(p) {
    if (!p) return 1;
    const S = this.world?.d?.skills;
    const power = S?.power && typeof p.weapon === 'function' ? Number(S.power(p)) : NaN;
    const fanrenLv = Number(p.fanren?.level);
    const hasPower = Number.isFinite(power) && power > 0 ? Math.round(power) : 0;
    const hasFanren = Number.isFinite(fanrenLv) && fanrenLv > 0 ? Math.round(fanrenLv) : 0;
    if (this.isActive(p)) {
      return Math.max(1, Math.round(p.level), hasPower, hasFanren);
    }
    if (hasFanren > 0 || hasPower > 0) return Math.max(1, hasPower, hasFanren);
    const cap = S?.cap?.(p);
    if (Number.isFinite(Number(cap)) && Number(cap) > 0) return Math.max(1, Math.floor(Number(cap)));
    const expLevel = Math.floor(Math.cbrt((Number(p.exp) || 0) * 10 + 1000));
    return Number.isFinite(expLevel) && expLevel > 0 ? expLevel : 1;
  },

  // 實戰越級口徑與 levelOf 完全對齊，確保 score、全服公告、realm 與越級跳級採同一基準。
  combatLevelOf(p) {
    return this.levelOf(p);
  },

  // 依玩家當前悟性與境界倍率，反算技能上限達到 targetLevel 所需的經驗值下限。
  expForCap(p, targetLevel) {
    const L = Math.max(1, Math.round(Number(targetLevel) || 1));
    const int = (typeof p?.attr === 'function' ? p.attr('int') : p?.attrs?.int) || 20;
    const wx = 1 + (int - 20) * 0.01;
    const mult = (REALMS[p?.realm || 0] || REALMS[0]).mult || 1;
    const base = L / Math.max(0.01, wx * mult);
    let exp = Math.max(0, Math.ceil((base * base * base - 1000) / 10));
    const S = this.world?.d?.skills;
    if (S?.cap) {
      const probe = { exp, realm: p?.realm || 0, attrs: p?.attrs, attr: typeof p?.attr === 'function' ? p.attr.bind(p) : undefined };
      let guard = 0;
      while (S.cap(probe) < L && guard++ < 5) { exp += 1; probe.exp = exp; }
    }
    return exp;
  },

  // 跳級／推進後同步補齊 p.exp，讓舊武俠技能上限與顯示等級與 p.level 一致。
  syncExpToLevel(p, targetLevel) {
    if (!p || !Number.isFinite(Number(targetLevel))) return 0;
    const need = this.expForCap(p, targetLevel);
    const before = Number(p.exp) || 0;
    if (need > before) {
      p.exp = need;
      return need - before;
    }
    return 0;
  },

  // 跳級／推進後同步拉升武功：
  // 1) 清單內「所有已學基本功＋所有已學特殊功」一起依最低等優先雨露均霑分攤有限配額（上限 goal），等級越低分得越多；
  // 2) 若戰力仍未達 goal，核心四類（內功／輕功／招架／主攻）的基本功與主力特殊功同樣合併依最低等雨露均霑補到 goal，必要時放開至 cap。
  syncSkillsToPower(p, targetLevel, jumpHint = null) {
    const S = this.world?.d?.skills;
    if (!p?.isPlayer || typeof p.weapon !== 'function' || !S?.power || !S?.cap || !S?.list) return [];
    const cap = Number(S.cap(p)) || 1;
    const beforePower = S.power(p);
    const goal = Math.min(Math.round(Number(targetLevel) || 1), cap);
    if (beforePower >= goal) return [];

    p.skills = p.skills || {};
    p.enabled = p.enabled || {};
    const cats = [...new Set(['force', 'dodge', 'parry', S.attackCat(p)])];
    const raised = new Set();

    const pickLowest = (list, limit) => {
      let pick = null;
      let minLv = Infinity;
      for (const entry of list) {
        const cur = p.skills[entry.skill] || 0;
        if (cur >= limit) continue;
        if (cur < minLv) {
          minLv = cur;
          pick = entry;
        }
      }
      return pick;
    };

    const bump = (entry) => {
      p.skills[entry.skill] = (p.skills[entry.skill] || 0) + 1;
      raised.add(entry.skill);
      if (entry.isSpecial) {
        for (const c of S.enabledAs?.(p, entry.skill) || []) S.syncPrimary?.(p, c);
      }
    };

    // 階段 0：清單內所有已學基本功與所有已學特殊功一起從最低等開始雨露均霑分攤有限配額
    const allPool = [];
    const seenAll = new Set();
    for (const cat of cats) {
      if (!seenAll.has(cat)) {
        seenAll.add(cat);
        allPool.push({ skill: cat, isSpecial: false });
      }
    }
    for (const sk of Object.keys(p.skills)) {
      if ((p.skills[sk] || 0) <= 0 || seenAll.has(sk)) continue;
      const def = S.def?.(sk);
      if (!def) continue;
      if (def.type === 'basic') {
        seenAll.add(sk);
        allPool.push({ skill: sk, isSpecial: false });
      } else if (def.type === 'special') {
        seenAll.add(sk);
        allPool.push({ skill: sk, isSpecial: true });
      }
    }

    const quota = Math.max(1, Math.round(Number(jumpHint) || (goal - beforePower)));
    for (let i = 0; i < quota && S.power(p) < goal; i++) {
      const pick = pickLowest(allPool, goal);
      if (!pick) break;
      bump(pick);
    }

    // 階段 1：核心四類基本功與主力特殊功合併，依最低等優先雨露均霑補到 S.power(p) >= goal（先 goal、再 cap）
    const corePool = cats.map((cat) => ({ skill: cat, isSpecial: false }));
    const seenCore = new Set(cats);
    for (const cat of cats) {
      const specials = S.list(p, cat);
      if (!specials.length) continue;
      const top = specials.reduce((a, b) => ((p.skills[b] || 0) >= (p.skills[a] || 0) ? b : a));
      if (!seenCore.has(top)) {
        seenCore.add(top);
        corePool.push({ skill: top, isSpecial: true });
      }
    }

    let guard = 0;
    const maxSteps = Math.max(2000, corePool.length * (cap + 1));
    while (S.power(p) < goal && guard++ < maxSteps) {
      const pick = pickLowest(corePool, goal) || pickLowest(corePool, cap);
      if (!pick) break;
      bump(pick);
    }
    return [...raised];
  },

  // 跳級／升主等級後同步氣血、精神、內力：丹田基礎上限保底 level*10（對齊 NPC，仍留空間給打坐衝 forceCap），
  // 並把等級提升新增的上限差額補進當前值（prevMax 為升級前的上限；省略時直接補到新上限）。
  syncVitalsToLevel(p, level, prevMax = null) {
    if (!p?.isPlayer) return;
    const L = Math.max(1, Math.round(Number(level) || 1));
    const neiliFloor = L * 10;
    if ((p.maxNeiliBase || 0) < neiliFloor) p.maxNeiliBase = neiliFloor;
    const afterHp = Number(p.maxHp);
    const afterJing = Number(p.maxJing);
    const afterNeili = Number(p.maxNeili);
    if (![afterHp, afterJing, afterNeili].every(Number.isFinite)) return;
    if (prevMax && [prevMax.hp, prevMax.jing, prevMax.neili].every(Number.isFinite)) {
      if (afterHp > prevMax.hp) p.hp = Math.min(afterHp, (Number(p.hp) || 0) + (afterHp - prevMax.hp));
      if (afterJing > prevMax.jing) p.jing = Math.min(afterJing, (Number(p.jing) || 0) + (afterJing - prevMax.jing));
      if (afterNeili > prevMax.neili) p.neili = Math.min(afterNeili, (Number(p.neili) || 0) + (afterNeili - prevMax.neili));
    } else {
      p.hp = Math.min(afterHp, Math.max(Number(p.hp) || 0, afterHp));
      p.jing = Math.min(afterJing, Math.max(Number(p.jing) || 0, afterJing));
      p.neili = Math.min(afterNeili, Math.max(Number(p.neili) || 0, afterNeili));
    }
  },

  setLevel(p, n) {
    const v = Number(n);
    if (!p || !Number.isFinite(v)) return null;
    this.ensure(p);
    const prevMax = { hp: p.maxHp, jing: p.maxJing, neili: p.maxNeili };
    p.level = Math.max(1, Math.round(v));
    this.syncVitalsToLevel(p, p.level, prevMax);
    return p.level;
  },

  _gapLevel(x) {
    if (typeof x === 'number') return x;
    if (x?.isPlayer) return this.combatLevelOf(x);
    if (this.isActive(x)) return x.level;
    if (x?.level != null && Number.isFinite(Number(x.level))) return Number(x.level);
    const proto = Number(x?.proto?.level);
    return Number.isFinite(proto) ? proto : 0;
  },

  smallGapMultiplier(playerOrLevel, enemyOrLevel) {
    return smallGapMultiplier(this._gapLevel(playerOrLevel), this._gapLevel(enemyOrLevel));
  },

  _tell(p, text) {
    p?.tell?.(`${text}\n`);
  },

  _addBreakthroughBonus(p, overflow) {
    const add = Math.max(0, Math.round(Number(overflow) || 0)) * 2;
    p.breakthroughBonus = Math.min(BREAKTHROUGH_BONUS_MAX, Math.max(0, Number(p.breakthroughBonus) || 0) + add);
    return p.breakthroughBonus;
  },

  // 戰鬥／直接擊殺後結算：小幅越級經驗（非 combat 時）＋越級跳級（diff>=10、傷害占比>=0.30；等級差三成、最多 9 級）。
  onEnemyDefeated(player, enemy, damageShare = 1, opts = {}) {
    const p = player;
    if (!p) return { leaped: false, rawJump: 0, regularExp: 0, multiplier: 1 };
    if (damageShare && typeof damageShare === 'object') {
      opts = damageShare;
      damageShare = opts.share ?? 1;
    }
    this.ensure(p);
    try { this.world?.d?.guide?.checkHints?.(p); } catch { /* 提示為選配 */ }
    const playerLevel = Number.isFinite(Number(opts.playerLevel))
      ? Math.max(1, Math.round(Number(opts.playerLevel)))
      : this.combatLevelOf(p);
    const curLevel = this.isActive(p) ? Math.max(1, Math.round(p.level)) : playerLevel;
    const enemyLevel = Math.max(0, Math.round(Number(enemy?.level ?? enemy?.proto?.level ?? opts.enemyLevel ?? 0)));
    const diff = enemyLevel - playerLevel;
    const rawShare = opts.share !== undefined ? opts.share : damageShare;
    const share = rawShare === undefined || rawShare === null ? 1 : clamp01(rawShare);
    const multiplier = smallGapMultiplier(playerLevel, enemyLevel);
    const enemyId = enemy?.protoId || enemy?.id || enemy?.name || 'unknown';
    let regularExp = 0;

    // Step 1：非 combat 來源才自行加經驗；combat.reward 已處理，不重複加。
    if (!opts.fromCombat) {
      const S = this.world?.d?.skills;
      const cap = S?.cap ? Number(S.cap(p)) : 1;
      const factor = Math.max(0.1, Math.min(1.5, enemyLevel / Math.max(1, cap || 1)));
      const rank = enemy?.rank || enemy?.proto?.rank;
      const rankMul = rank === 'boss' ? 2 : rank === 'elite' ? 1.5 : 1;
      const summonMul = enemy?.summoned ? 0.3 : 1;
      regularExp = Math.round((10 + enemyLevel * enemyLevel * 1.5) * factor * share * rankMul * summonMul * multiplier);
      if (regularExp > 0) p.exp = (Number(p.exp) || 0) + regularExp;
    }

    const realmKey = getRealmKey(curLevel);
    const claimed = Array.isArray(p.leapfrogClaimed[realmKey]) ? p.leapfrogClaimed[realmKey] : (p.leapfrogClaimed[realmKey] = []);
    const resultBase = {
      leaped: false, rawJump: 0, target: curLevel, capped: false, overflow: 0,
      realmKey, regularExp, multiplier, share, diff, playerLevel, enemyLevel, enemyId,
    };

    // 情況 B：1–9 級小幅越級，給予明確提示（3–9 級附加經驗倍率；1–2 級告知未達跳級門檻）
    if (diff >= 1 && diff < MIN_LEAPFROG_DIFF) {
      const multText = multiplier > 1
        ? `，觸發小幅越級歷練加成（經驗 ×${Number(multiplier.toFixed(2))}）`
        : '（10 級內小幅越級，不觸發越級跳級）';
      this._tell(p, `{HIC}【越級成功】你以 ${playerLevel} 級擊敗高出 ${diff} 級的 ${enemy?.name || '強敵'}（${enemyLevel} 級）${multText}！{NOR}`);
      return { ...resultBase, overleveled: true };
    }

    // Step 2：未達越級門檻 → 不跳級。
    if (diff < MIN_LEAPFROG_DIFF) return resultBase;

    // 情況 A-1：越級但傷害占比不足 30% → 明確告知原因（僅結算常規經驗）。
    if (share < MIN_DAMAGE_SHARE) {
      const pct = Math.round(share * 100);
      this._tell(p, `【未觸發越級頓悟】你對 ${enemy?.name || '強敵'} 的傷害佔比為 ${pct}%（須達 30% 以上方可觸發越級跳級），本次僅結算常規戰鬥經驗。`);
      try { this.world?.d?.guide?.checkHints?.(p); } catch { /* 提示為選配 */ }
      return { ...resultBase, reason: 'low_share', pct };
    }

    if (claimed.includes(enemyId)) {
      this._tell(p, `【已領取越級頓悟】你在當前境界已從 ${enemy?.name || '此強敵'} 身上領取過越級跳級，本次僅結算常規戰鬥經驗。`);
      return { ...resultBase, reason: 'already_claimed' };
    }

    // 達到門檻就至少跳 1 級；加 1e-9 避免浮點誤差把 3 級算成 2 級
    const rawJump = Math.min(MAX_LEAPFROG, Math.max(1, Math.floor(diff * LEAPFROG_RATE * share + 1e-9)));

    const cap = getCurrentRealmCap(curLevel);
    const targetRaw = playerLevel + rawJump;
    claimed.push(enemyId);
    const prevMax = { hp: p.maxHp, jing: p.maxJing, neili: p.maxNeili };
    if (targetRaw >= cap) {
      const overflow = targetRaw - cap;
      p.level = cap;
      this.syncExpToLevel(p, cap);
      this.syncSkillsToPower(p, cap);
      this.syncVitalsToLevel(p, p.level, prevMax);
      this._addBreakthroughBonus(p, overflow);
      this.world?.d?.login?.sendVitals?.(p);
      this._tell(p, `{HIY}【越級成功】【大境界瓶頸鎖頂】你以 ${playerLevel} 級擊敗高出 ${diff} 級的 ${enemy?.name || '強敵'}（${enemyLevel} 級），已達當前境界大圓滿（L${cap}），溢出頓悟轉存為破境底蘊（+${p.breakthroughBonus}%）。請輸入 realm 查看破境條件，備齊丹藥或完成試煉後輸入 breakthrough 突破！{NOR}`);
      try { this.world?.d?.guide?.checkHints?.(p); } catch { /* 提示為選配 */ }
      return { ...resultBase, leaped: true, rawJump, target: cap, capped: true, overflow };
    }
    if (targetRaw <= curLevel) {
      this.syncExpToLevel(p, curLevel);
      this.syncSkillsToPower(p, curLevel);
      this.syncVitalsToLevel(p, p.level, prevMax);
      const capAfter = this.world?.d?.skills?.cap?.(p) ?? curLevel;
      this.world?.d?.login?.sendVitals?.(p);
      this._tell(p, `{HIY}【越級成功】你以 ${playerLevel} 級擊敗高出 ${diff} 級的 ${enemy?.name || '強敵'}（${enemyLevel} 級），目前進度已達 L${curLevel}（高於本次頓悟目標 L${targetRaw}，技能上限 ${capAfter} 級）！{NOR}`);
      return { ...resultBase, leaped: false, rawJump, target: curLevel, capped: false, overflow: 0, reason: 'already_higher' };
    }
    p.level = targetRaw;
    const addedExp = this.syncExpToLevel(p, targetRaw);
    this.syncSkillsToPower(p, targetRaw);
    const actualPower = typeof p.weapon === 'function' ? Number(this.world?.d?.skills?.power?.(p)) : NaN;
    const finalLevel = Math.min(cap, Math.max(targetRaw, Number.isFinite(actualPower) && actualPower > 0 ? Math.round(actualPower) : targetRaw));
    p.level = finalLevel;
    this.syncVitalsToLevel(p, p.level, prevMax);
    const capAfter = this.world?.d?.skills?.cap?.(p) ?? finalLevel;
    this.world?.d?.login?.sendVitals?.(p);
    this._tell(p, `{HIY}【越級成功・臨陣頓悟】你以 ${playerLevel} 級擊敗高出 ${diff} 級的 ${enemy?.name || '強敵'}（${enemyLevel} 級），連升 ${finalLevel - playerLevel} 級（L${playerLevel} → L${finalLevel}，技能上限同步至 ${capAfter} 級${addedExp > 0 ? `，補齊經驗 +${addedExp}` : ''}）！{NOR}`);
    try { this.world?.d?.guide?.hint?.(p, 'xiuxian_realm'); } catch { /* 提示為選配 */ }
    return { ...resultBase, leaped: true, rawJump: finalLevel - playerLevel, target: finalLevel, capped: false, overflow: 0 };
  },

  // 百分比推進：當前境界 min..cap 的 span×percent，至少 +1 級；不可跨境界，溢出轉破境契機。
  advanceRealmPercent(player, percent, opts = {}) {
    const p = player;
    if (!p) return { from: 0, to: 0, gain: 0, capped: false, overflow: 0 };
    this.ensure(p);
    try { this.world?.d?.guide?.checkHints?.(p); } catch { /* 提示為選配 */ }
    const from = this.levelOf(p);
    const info = getRealmInfo(from);
    const span = info.cap - info.min;
    const pct = Math.max(0, Math.min(0.5, Number(percent) || 0));
    const gain = Math.max(1, Math.round(span * pct));
    const raw = from + gain;
    const prevMax = { hp: p.maxHp, jing: p.maxJing, neili: p.maxNeili };
    if (raw >= info.cap) {
      const overflow = raw - info.cap;
      p.level = info.cap;
      this.syncExpToLevel(p, info.cap);
      this.syncSkillsToPower(p, info.cap);
      this.syncVitalsToLevel(p, p.level, prevMax);
      this._addBreakthroughBonus(p, overflow);
      this.world?.d?.login?.sendVitals?.(p);
      this._tell(p, `【大境界瓶頸鎖頂】你已達「${info.name}」大圓滿（L${info.cap}），溢出的越級頓悟已轉存為破境底蘊（+${p.breakthroughBonus}%）。請輸入 realm 查看破境條件，備齊丹藥或完成試煉後輸入 breakthrough 突破！`);
      return { from, to: info.cap, gain, capped: true, overflow, realmKey: info.key, percent: pct, ...(opts.source ? { source: opts.source } : {}) };
    }
    p.level = raw;
    this.syncExpToLevel(p, raw);
    this.syncSkillsToPower(p, raw);
    this.syncVitalsToLevel(p, p.level, prevMax);
    this.world?.d?.login?.sendVitals?.(p);
    this._tell(p, `你於「${info.name}」更進一步（L${from} → L${raw}，+${gain} 級）。`);
    return { from, to: raw, gain, capped: false, overflow: 0, realmKey: info.key, percent: pct, ...(opts.source ? { source: opts.source } : {}) };
  },

  // 完成人界大主線的百分比推進（只對已啟用 level 的玩家生效）。
  onStoryComplete(p, storyId) {
    this.ensure(p);
    const pct = MILESTONES[storyId];
    if (!Number.isFinite(pct)) return { skipped: true, reason: 'not-milestone', storyId };
    if (!this.isActive(p)) return { skipped: true, reason: 'inactive', storyId };
    const res = this.advanceRealmPercent(p, pct, { source: 'story', storyId });
    return { ...res, storyId, milestone: pct };
  },

  _pillPercent(itemIdOrName) {
    if (itemIdOrName === undefined || itemIdOrName === null) return null;
    const raw = String(itemIdOrName).trim();
    if (Object.prototype.hasOwnProperty.call(PILL_PROGRESS, raw)) return PILL_PROGRESS[raw];
    const bare = raw.includes('/') ? raw.slice(raw.lastIndexOf('/') + 1) : raw;
    if (Object.prototype.hasOwnProperty.call(PILL_PROGRESS, bare)) return PILL_PROGRESS[bare];
    for (const [k, v] of Object.entries(PILL_PROGRESS)) {
      if (k.includes('/')) continue;
      if (raw.includes(k) || bare.includes(k)) return v;
    }
    return null;
  },

  onPill(p, itemIdOrName) {
    this.ensure(p);
    const pct = this._pillPercent(itemIdOrName);
    if (pct === null) return { skipped: true, reason: 'unknown-pill', item: itemIdOrName };
    if (!this.isActive(p)) return { skipped: true, reason: 'inactive', item: itemIdOrName, percent: pct };
    const res = this.advanceRealmPercent(p, pct, { source: 'pill', item: itemIdOrName });
    return { ...res, percent: pct, item: itemIdOrName };
  },

  // 破境成功「靈氣灌體」：+5 級緩衝，但不跨當前境界 cap；預設玩家沒有 p.level 時完全不動。
  onRealmBreakthrough(p, fromLevel, toLevel) {
    if (!p) return { skipped: true };
    this.ensure(p);
    if (!this.isActive(p) && !Number.isFinite(Number(toLevel))) return { skipped: true, reason: 'inactive' };
    const before = this.levelOf(p);
    const from = Number.isFinite(Number(fromLevel)) ? Math.round(Number(fromLevel)) : before;
    const newLevel = Number.isFinite(Number(toLevel)) ? Math.round(Number(toLevel)) : before;
    const cap = getCurrentRealmCap(newLevel);
    const target = Math.min(cap, newLevel + BREAKTHROUGH_BUFFER);
    const prevMax = { hp: p.maxHp, jing: p.maxJing, neili: p.maxNeili };
    p.level = target;
    if (target >= 230) {
      this.syncExpToLevel(p, target);
      this.syncSkillsToPower(p, target);
    }
    this.syncVitalsToLevel(p, p.level, prevMax);
    this.world?.d?.login?.sendVitals?.(p);
    const buffer = target - newLevel;
    if (buffer > 0 || target > from) {
      this._tell(p, `破境成功，靈氣灌體！境界穩固（L${from} → L${target}${buffer > 0 ? `，+${buffer} 級緩衝` : ''}）。`);
    }
    return { from, to: target, buffer, newLevel, cap };
  },

  onBreakthrough(p) {
    if (!p) return { skipped: true };
    this.ensure(p);
    if (!this.isActive(p)) return { skipped: true, reason: 'inactive' };
    const before = this.levelOf(p);
    const cap = getCurrentRealmCap(before);
    const target = Math.min(cap, before + BREAKTHROUGH_BUFFER);
    const prevMax = { hp: p.maxHp, jing: p.maxJing, neili: p.maxNeili };
    p.level = target;
    // 與 onRealmBreakthrough 一致：補齊經驗與武功上限，再同步氣血／精神／內力並推送狀態面板。
    if (target >= 230) {
      this.syncExpToLevel(p, target);
      this.syncSkillsToPower(p, target);
    }
    this.syncVitalsToLevel(p, p.level, prevMax);
    this.world?.d?.login?.sendVitals?.(p);
    const buffer = target - before;
    if (buffer > 0) this._tell(p, `破境成功，靈氣灌體！（L${before} → L${target}，+${buffer} 級緩衝）`);
    return { from: before, to: target, buffer, cap };
  },

  // 顯示：等級、境界、cap、next、破境契機、各境界已認領跳級名單。
  statusText(p) {
    this.ensure(p);
    const L = this.levelOf(p);
    const info = getRealmInfo(L);
    const active = this.isActive(p);
    let o = `◎ 境界進度（${active ? '已啟用 p.level' : '未啟用（以戰力估算）'}）◎\n`;
    o += `  等級：${L}｜境界：${info.name}（${info.min}–${info.cap}）\n`;
    o += `  當前境界上限：L${info.cap}；下一境界：L${info.next} ${info.nextRealm || ''}\n`;
    o += `  破境契機：${Number(p.breakthroughBonus) || 0}/${BREAKTHROUGH_BONUS_MAX}（突破成功率 +${Number(p.breakthroughBonus) || 0}%）\n`;
    const claims = p.leapfrogClaimed || {};
    const entries = Object.entries(claims).filter(([, v]) => Array.isArray(v) && v.length);
    if (entries.length) {
      o += '  已認領越級跳級（同境界同目標只跳一次）：\n';
      for (const [k, list] of entries) o += `    ${getRealmInfo((REALM_CAPS.find((r) => r.key === k) || {}).min || 1).name}：${list.join('、')}\n`;
    } else {
      o += '  已認領越級跳級：尚無\n';
    }
    o += `  門檻：越級差 ≥10、傷害占比 ≥30%；跳級量為等級差的三成、單次最多 +${MAX_LEAPFROG} 級；大境界瓶頸鎖頂，溢出轉破境契機（上限 35）。\n`;
    return o;
  },
};

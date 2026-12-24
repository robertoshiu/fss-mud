// MECHA_D：MH 搭乘、下機、機甲戰鬥（法提瑪同步率）、破壞發射器與星團法、購買與借用。

import MODELS, { MH_ATTACKS } from '../content/mecha.js';
import { Npc } from '../entity.js';

// ---------- MH 改裝（refit）：原型數值不動，依照玩家的 mhTune 疊加改裝 ----------
export const REFIT_MAX = 3;
export const REFIT_TYPES = Object.freeze({
  engine: { name: '引擎', key: 'engine', desc: '每階火力 +8%（並提高推進出力）' },
  armor: { name: '裝甲', key: 'armor', desc: '每階裝甲 +12%、耐久 +10%' },
  sword: { name: '光劍', key: 'sword', desc: '每階機甲攻擊傷害 +10%；0 實劍、1 雷射劍、2 高周波雷射劍、3 雙重聖劍' },
});
export const SWORD_MODES = Object.freeze(['實劍', '雷射劍', '高周波雷射劍', '雙重聖劍']);
// 三階改裝的材料與星團幣；全部用既有 common 材料，方便掉落／商店循環。
export const REFIT_COSTS = Object.freeze([
  Object.freeze({ gold: 1000, items: Object.freeze({ 'common/comet-crystal': 2 }) }),
  Object.freeze({ gold: 2500, items: Object.freeze({ 'common/comet-crystal': 4, 'common/comet-core': 1 }) }),
  Object.freeze({ gold: 6000, items: Object.freeze({ 'common/comet-crystal': 6, 'common/comet-core': 2 }) }),
]);
export const MATERIAL_NAMES = Object.freeze({ 'common/comet-crystal': '彗星碎晶', 'common/comet-core': '彗星核晶' });

// ---------- 法提瑪同步共鳴（Fatima Sync Burst / resonance） ----------
export const RESONANCE = Object.freeze({
  threshold: 0.9, // 同步率 90% 以上
  cost: 30, // 每次消耗法提瑪能量
  cooldown: 600, // 600 pulses（240 pulses/分 → 2.5 分鐘）
  guardHeal: 0.2,
});
// 性格（TEMPLATES 的 template id）影響攻擊倍率與代償防禦的回復比例。
export const RESONANCE_PROFILES = Object.freeze({
  iris: Object.freeze({ template: 'iris', nature: '冷靜', label: '零式・霜刃共鳴', offense: 2.2, guardHeal: 0.18 }),
  flora: Object.freeze({ template: 'flora', nature: '溫柔', label: '生命・春風共鳴', offense: 1.9, guardHeal: 0.28 }),
  sylvia: Object.freeze({ template: 'sylvia', nature: '嚴厲', label: '破軍・雷牙共鳴', offense: 2.3, guardHeal: 0.15 }),
  noel: Object.freeze({ template: 'noel', nature: '活潑', label: '疾風・流星共鳴', offense: 2.0, guardHeal: 0.20 }),
  ceres: Object.freeze({ template: 'ceres', nature: '高貴', label: '王權・聖盾共鳴', offense: 2.05, guardHeal: 0.22 }),
  luna: Object.freeze({ template: 'luna', nature: '寡言', label: '靜默・月影共鳴', offense: 2.0, guardHeal: 0.24 }),
  default: Object.freeze({ template: 'default', nature: '未知', label: '星輝共鳴', offense: 2.0, guardHeal: 0.2 }),
});

export default {
  init(world) {
    this.world = world;
  },

  modelName(key) {
    return MODELS[key]?.name || key;
  },

  // 法提瑪同乘時的同步率；沒有法提瑪只有一半（原作：MH 需要騎士與法提瑪協作）
  sync(p) {
    if (!p.isPlayer) return 1;
    const f = this.world.d.fatima?.present(p) ? p.fatima : null;
    if (!f) return 0.5;
    return Math.min(1.5, 1 + (f.affinity || 0) / 200);
  },

  pilot(l) {
    if (!l.isPlayer) return Math.round((l.level || 10) / 2);
    return this.world.d.skills.eff(l, 'pilot') * 2 + (l.hasFamily?.('knight') || l.family === 'knight' ? 10 : 0);
  },

  // ---------- MH 改裝 ----------
  partKey(arg) {
    const raw = String(arg || '').trim().toLowerCase();
    if (['engine', 'power', '火力', '引擎', '推進器', '速度'].includes(raw)) return 'engine';
    if (['armor', 'hp', 'durability', '裝甲', '護甲', '耐久'].includes(raw)) return 'armor';
    if (['sword', 'laser', 'buster', '光劍', '劍', '雷射劍', '實劍'].includes(raw)) return 'sword';
    return null;
  },

  tuneFor(p, model) {
    const raw = p?.mhTune?.[model] || {};
    const lv = (v) => Math.max(0, Math.min(REFIT_MAX, Math.floor(Number(v) || 0)));
    return { engine: lv(raw.engine), armor: lv(raw.armor), sword: lv(raw.sword) };
  },

  refitCost(level) {
    const i = Math.floor(Number(level) || 0);
    if (i < 0 || i >= REFIT_MAX) return null;
    return REFIT_COSTS[i];
  },

  // 由機型原型＋改裝等級算出實際機體數值；不修改原型。
  mechStats(model, tune = {}) {
    const base = MODELS[model];
    if (!base) return null;
    const lv = (v) => Math.max(0, Math.min(REFIT_MAX, Math.floor(Number(v) || 0)));
    const engine = lv(tune.engine), armor = lv(tune.armor), sword = lv(tune.sword);
    const power = Math.round(base.power * (1 + engine * 0.08));
    const armorValue = Math.round(base.armor * (1 + armor * 0.12));
    const hp = Math.round(base.hp * (1 + armor * 0.10));
    return {
      model, name: base.name, power, armor: armorValue, hp, maxHp: hp, buster: base.buster,
      engine, armorLevel: armor, sword, swordMode: SWORD_MODES[sword], swordBonus: sword * 0.10,
      basePower: base.power, baseArmor: base.armor, baseHp: base.hp,
    };
  },

  // 將改裝套到目前搭乘的 MH 上（保留目前破壞發射器彈數與已受損的耐久比例）。
  applyTune(p) {
    if (!p?.mech) return;
    const key = p.mech.model;
    const stats = this.mechStats(key, this.tuneFor(p, key));
    if (!stats) return;
    const oldMax = p.mech.maxHp || p.mech.hp || stats.maxHp;
    const oldHp = Number.isFinite(p.mech.hp) ? p.mech.hp : oldMax;
    const buster = p.mech.buster;
    Object.assign(p.mech, stats);
    if (Number.isFinite(buster)) p.mech.buster = buster;
    // 裝甲改裝提高耐久上限時，同步補上新增的耐久（既有損傷不變）。
    p.mech.hp = Math.min(p.mech.maxHp, oldHp + Math.max(0, p.mech.maxHp - oldMax));
  },

  matCount(p, id) {
    return p.inv.filter((o) => o.protoId === id).length;
  },

  refitInfo(p, model = p.mech?.model) {
    if (!model || !MODELS[model]) return p.tell('你目前沒有可改裝的 MH。\n');
    const tune = this.tuneFor(p, model);
    const m = MODELS[model];
    const s = p.mech?.model === model ? p.mech : this.mechStats(model, tune);
    const nexts = Object.keys(REFIT_TYPES).map((part) => {
      const lv = tune[part], cost = this.refitCost(lv);
      if (!cost) return `  ${REFIT_TYPES[part].name} Lv${lv}/${REFIT_MAX}：已達上限`;
      const mats = Object.entries(cost.items).map(([id, n]) => `${MATERIAL_NAMES[id] || id}×${n}`).join('＋');
      return `  ${REFIT_TYPES[part].name} Lv${lv}/${REFIT_MAX} → Lv${lv + 1}：${cost.gold} 星團幣＋${mats}（${REFIT_TYPES[part].desc}）`;
    });
    p.tell(`{HIM}【MH 改裝】${s.name}（${model}）{NOR}
  引擎 Lv${tune.engine}/${REFIT_MAX}：火力 ${s.power}（原型 ${m.power}）
  裝甲 Lv${tune.armor}/${REFIT_MAX}：裝甲 ${s.armor}（原型 ${m.armor}）／耐久 ${s.maxHp}（原型 ${m.hp}）
  光劍 Lv${tune.sword}/${REFIT_MAX}：${s.swordMode}（機甲攻擊傷害 +${Math.round(s.swordBonus * 100)}%）
  持有：${p.gold} 星團幣、彗星碎晶×${this.matCount(p, 'common/comet-crystal')}、彗星核晶×${this.matCount(p, 'common/comet-core')}
${nexts.join('\n')}
{CYN}用法：refit engine｜armor｜sword（或 refit 引擎／裝甲／光劍）；需在機庫且已搭乘 MH。改裝永久保留、不可重置，每項上限 Lv${REFIT_MAX}。{NOR}\n`);
  },

  refit(p, arg) {
    const room = p.room();
    if (!room?.has('hangar')) return p.tell('這裡不是機庫，無法改裝 MH。請到王都機庫、星港、拉特蘭港或費摩爾皇都星港的機庫。\n');
    if (p.isFighting()) return p.tell('戰鬥中無法改裝 MH，先脫離戰鬥。\n');
    if (!p.mech) return p.tell('你得先搭上自己的 MH（board）才能改裝。\n');
    const model = p.mech.model;
    if (!arg) return this.refitInfo(p, model);
    const part = this.partKey(arg);
    if (!part) return p.tell(`不認識的改裝部位「${arg}」。可用：refit engine（引擎）／refit armor（裝甲）／refit sword（光劍）。\n`);
    const tune = this.tuneFor(p, model);
    const lv = tune[part];
    if (lv >= REFIT_MAX) return p.tell(`${REFIT_TYPES[part].name}已達第 ${REFIT_MAX} 階上限，無法再改裝。\n`);
    const cost = this.refitCost(lv);
    const lacks = [];
    if (p.gold < cost.gold) lacks.push(`${cost.gold} 星團幣（你有 ${p.gold}）`);
    for (const [id, n] of Object.entries(cost.items)) {
      const have = this.matCount(p, id);
      if (have < n) lacks.push(`${MATERIAL_NAMES[id] || id}×${n}（你有 ${have}）`);
    }
    if (lacks.length) {
      const need = [`${cost.gold} 星團幣`, ...Object.entries(cost.items).map(([id, n]) => `${MATERIAL_NAMES[id] || id}×${n}`)].join('＋');
      return p.tell(`改裝${REFIT_TYPES[part].name}到 Lv${lv + 1} 需要 ${need}，你還缺：${lacks.join('、')}。\n`);
    }
    // 扣費（先確認全部足夠才扣，失敗不會損失）。
    p.gold -= cost.gold;
    for (const [id, n] of Object.entries(cost.items)) {
      let left = n;
      for (const it of p.inv.filter((o) => o.protoId === id)) {
        if (left <= 0) break;
        it.moveTo(null);
        left--;
      }
    }
    const before = { power: p.mech.power, armor: p.mech.armor, maxHp: p.mech.maxHp, swordBonus: p.mech.swordBonus || 0 };
    p.mhTune ||= {};
    p.mhTune[model] = { ...tune, [part]: lv + 1 };
    this.applyTune(p);
    const s = p.mech;
    p.act(`${p.name}在機庫裡替${s.name}換上新的${REFIT_TYPES[part].name}零件，整備燈亮起綠光。\n`, `機庫的整備臂替你換上${REFIT_TYPES[part].name}零件，${s.name}發出低沉的共鳴。\n`);
    const diff = part === 'engine' ? `火力 ${before.power} → ${s.power}`
      : part === 'armor' ? `裝甲 ${before.armor} → ${s.armor}、耐久 ${before.maxHp} → ${s.maxHp}`
        : `光劍 ${SWORD_MODES[lv]} → ${s.swordMode}（機甲傷害 +${Math.round(before.swordBonus * 100)}% → +${Math.round(s.swordBonus * 100)}%）`;
    p.tell(`{HIG}改裝成功：${REFIT_TYPES[part].name} Lv${lv + 1}/${REFIT_MAX}　${diff}{NOR}\n`);
    this.world.d.login.sendVitals(p);
    return true;
  },

  board(p, arg) {
    const room = p.room();
    if (p.mech) return p.tell('你已經在 MH 裡了。\n');
    if (!room.has('hangar')) return p.tell(`這裡沒有你的 MH，得到機庫才能搭乘。${this.world.d.require.mhHowTo(p)}\n`);
    if (p.isFighting()) return p.tell('戰鬥中沒辦法爬進駕駛艙！\n');
    const owned = [...p.mhOwned, ...(p.mhLoan ? [p.mhLoan] : [])];
    if (!owned.length) return p.tell(`你沒有任何 MH。${this.world.d.require.mhHowTo(p)}\n`);
    const key = arg && owned.includes(arg) ? arg : owned[owned.length - 1];
    const m = MODELS[key];
    // 先穿過既有改裝再搭上；p.mhTune 由 board／refit 共用，重新 board 也保留。
    p.mech = { ...this.mechStats(key, this.tuneFor(p, key)) };
    const f = this.world.d.fatima?.present(p) ? p.fatimaNpc : null;
    p.act(`${p.name}攀上${m.name}的胸口，鑽進了駕駛艙。巨大的機體緩緩站了起來。\n`, `你攀上${m.name}，坐進駕駛艙。\n`);
    if (f) {
      f.inMech = true;
      p.tell(`{HIM}${f.name}坐進後座的法提瑪席，雙手按上控制球：「系統連結完成。同步率 ${Math.round(this.sync(p) * 100)}%。」{NOR}\n`);
    } else {
      p.tell('{YEL}後座的法提瑪席空著。沒有法提瑪輔助，你只能發揮機體一半的性能。{NOR}\n');
    }
    this.world.d.login.sendVitals(p);
  },

  disembark(p, silent = false) {
    if (!p.mech) return p.tell('你並沒有搭乘 MH。\n');
    const name = p.mech.name;
    this.cancelResonance(p);
    p.mech = null;
    if (p.fatimaNpc) p.fatimaNpc.inMech = false;
    if (!silent) p.act(`${name}單膝跪地，駕駛艙打開，${p.name}跳了下來。機體自動駛回了機庫。\n`, `你打開駕駛艙跳了下來，${name}自動駛回機庫。\n`);
    if (p.mhLoan && p.quests.main.step > 6) {
      p.mhLoan = null;
      p.tell('借來的練習機已經歸還給機庫。\n');
    }
    this.world.d.login.sendVitals(p);
  },

  destroyMech(l, silent = false) {
    const name = l.mech?.name;
    this.cancelResonance(l);
    l.mech = null;
    if (l.fatimaNpc) l.fatimaNpc.inMech = false;
    if (!silent && name) {
      l.room()?.broadcast(`{HIR}${name}轟然爆炸，${l.name}從駕駛艙裡被彈了出來！{NOR}\n`, l);
      l.tell(`{HIR}${name}被擊毀了！你被彈出駕駛艙，重重摔在地上。{NOR}\n`);
    }
  },

  // ---------- 法提瑪同步共鳴 ----------
  resonanceProfile(p) {
    const template = p?.fatima?.template || 'iris';
    return RESONANCE_PROFILES[template] || RESONANCE_PROFILES.default;
  },

  battleKey(p) {
    const ids = [...new Set((p?.targets || []).filter((t) => t && !t.dead).map((t) => t.id || t.protoId || t.name))];
    return ids.sort().join('|') || 'idle';
  },

  cancelResonance(p) {
    if (p) p._resonanceArmed = null;
  },

  resonanceStatus(p) {
    if (!p.fatima) {
      return p.tell('你沒有法提瑪，無法發動同步共鳴。先到王都法提瑪工房參加披露會（attend）。\n');
    }
    const w = this.world;
    const sync = this.sync(p);
    const prof = this.resonanceProfile(p);
    const energy = p.fatima.energy ?? 100;
    const cd = Math.max(0, (p.fatima.resonanceCd || 0) - w.pulses);
    const armed = p._resonanceArmed;
    const key = this.battleKey(p);
    const used = p.isFighting() && p._resonanceUsedKey === key;
    p.tell(`{HIM}【Fatima Sync Burst】${p.fatima.name}（${prof.nature}）{NOR}
  同步率：${Math.round(sync * 100)}%（門檻 ${Math.round(RESONANCE.threshold * 100)}%）
  能量：${energy}/100（每次消耗 ${RESONANCE.cost}）　冷卻：${cd > 0 ? `剩 ${cd} pulses` : '就緒'}
  共鳴型：${prof.label}　攻擊倍率 ×${prof.offense}　代償防禦回復 ${Math.round(prof.guardHeal * 100)}% 氣血
  目前狀態：${armed ? `已蓄勢「${armed.label}」（${armed.mode === 'guard' ? '代償防禦' : '下一擊'}）` : used ? '本場戰鬥已使用' : '未蓄勢'}
  {CYN}用法：resonance（下一擊攻擊共鳴）／resonance guard（防禦共鳴）／resonance status（查看）。需在 MH 上、法提瑪在身邊，每場戰鬥一次。{NOR}\n`);
  },

  // 取得（但不消耗）已蓄勢的共鳴；attack 用。
  armedResonance(p, mode) {
    const arm = p?._resonanceArmed;
    return arm && arm.mode === mode ? arm : null;
  },

  // 真正消耗一次蓄勢共鳴：清空、記錄本場戰鬥已使用、重新起算冷卻。
  consumeResonance(p, mode) {
    const arm = this.armedResonance(p, mode);
    if (!arm) return null;
    const w = this.world;
    p._resonanceArmed = null;
    p._resonanceUsedKey = this.battleKey(p);
    if (p.fatima) p.fatima.resonanceCd = Math.max(p.fatima.resonanceCd || 0, w.pulses + RESONANCE.cooldown);
    return arm;
  },

  // 代償防禦的另一個入口：直接致命傷（例如繞過座機耐久直接作用在玩家身上的傷害）。
  // 由 combat.receiveDamage 在玩家氣血將歸零時呼叫；回傳實際回復量。
  triggerGuard(t) {
    const arm = this.consumeResonance(t, 'guard');
    if (!arm) return null;
    const prof = arm.profile || RESONANCE_PROFILES.default;
    const before = t.hp;
    const heal = Math.max(1, Math.round(t.maxHp * (prof.guardHeal ?? RESONANCE.guardHeal)));
    // 抵銷這一擊（不扣原本的氣血），保留原本氣血再回復；原本已倒地邊緣也至少留 1 點。
    t.hp = Math.min(t.maxHp, Math.max(1, before) + heal);
    t.tell(`{HIM}${arm.label}！${t.fatima?.name || '法提瑪'}的共鳴替你擋下了致命傷，你回復 ${t.hp - before} 點氣血。{NOR}\n`);
    this.world.d.login?.sendVitals(t);
    return { healed: t.hp - before, label: arm.label, profile: prof };
  },

  // 指令入口：resonance（攻擊共鳴）／resonance guard（代償防禦）／resonance status。
  resonance(p, arg = '') {
    const w = this.world;
    const a = String(arg || '').trim().toLowerCase();
    if (['status', '狀態', 'info', '查看'].includes(a)) return this.resonanceStatus(p);
    if (!p.mech) return p.tell('同步共鳴只能在 MH 駕駛艙中發動（先 board）。\n');
    if (!p.fatima) return p.tell('你沒有法提瑪，無法發動同步共鳴。\n');
    if (!w.d.fatima?.present(p)) return p.tell('你的法提瑪不在身邊，無法發動同步共鳴。\n');
    const sync = this.sync(p);
    if (sync < RESONANCE.threshold - 1e-9) {
      return p.tell(`目前同步率只有 ${Math.round(sync * 100)}%，未達共鳴門檻 ${Math.round(RESONANCE.threshold * 100)}%。\n`);
    }
    const energy = p.fatima.energy ?? 100;
    if (energy < RESONANCE.cost) {
      return p.tell(`法提瑪能量不足：共鳴需要 ${RESONANCE.cost}，目前只有 ${energy}。\n`);
    }
    if (w.pulses < (p.fatima.resonanceCd || 0)) {
      return p.tell(`共鳴正在冷卻（還需要約 ${Math.ceil(((p.fatima.resonanceCd || 0) - w.pulses) / 4)} 秒）。\n`);
    }
    const key = this.battleKey(p);
    if (p.isFighting() && p._resonanceUsedKey === key) {
      return p.tell('本場戰鬥已經發動過共鳴；下一場戰鬥或冷卻結束前不能再發動。\n');
    }
    if (p._resonanceArmed) {
      return p.tell(`你已蓄勢「${p._resonanceArmed.label}」，先讓這一擊／防禦發動吧。\n`);
    }
    const mode = ['guard', '防禦', 'defense', 'defend', 'shield', '守備'].includes(a) ? 'guard' : 'offense';
    const prof = this.resonanceProfile(p);
    p.fatima.energy = Math.max(0, energy - RESONANCE.cost);
    p.fatima.resonanceCd = Math.max(p.fatima.resonanceCd || 0, w.pulses + RESONANCE.cooldown);
    p._resonanceArmed = { mode, template: p.fatima.template || 'iris', label: prof.label, profile: prof, at: w.pulses };
    const f = p.fatimaNpc;
    if (f) f.say(mode === 'guard' ? `主人，把背後交給我——${prof.label}，展開！` : `主人，同步率鎖定——${prof.label}，一口氣解決他！`);
    p.act(`{HIY}${p.name}的座機與${p.fatima.name}的意識同步到極限——${prof.label}！{NOR}\n`, `{HIY}${p.fatima.name}的意識與你重疊，${prof.label}蓄勢待發！{NOR}\n`);
    p.tell(mode === 'guard'
      ? `{HIM}代償防禦已就緒：下一次足以擊毀座機的致命傷會被抵銷，並回復 ${Math.round(prof.guardHeal * 100)}% 氣血。{NOR}\n`
      : `{HIM}攻擊共鳴已就緒：下一次 MH 攻擊傷害 ×${prof.offense}，且不會被閃避。{NOR}\n`);
    return true;
  },

  attack(a, t, opts = {}) {
    const w = this.world;
    const C = w.d.combat;
    const rng = w.rng;
    const room = a.room();
    // 攻擊共鳴：下一個 MH 攻擊必定命中且傷害乘以性格倍率；一旦使用即計入本場限制與冷卻。
    const burst = a.isPlayer && a.mech ? this.consumeResonance(a, 'offense') : null;
    const guard = t.isPlayer && t.mech ? this.armedResonance(t, 'guard') : null;
    let tpl = opts.tpl || (a.mech ? rng.pick(a.attackMsgs || MH_ATTACKS) : w.d.skills.attackAction(a, w.d.skills.attackCat(a)));
    if (burst) {
      tpl = `{HIY}${burst.label}──${a.fatima?.name || '法提瑪'}與${a.name}的意識重疊，${a.mech.name}綻出星輝！{NOR}${tpl}`;
      a.tell(`{HIY}${burst.label}發動！同步意識化為一道必中的攻擊！{NOR}\n`);
      room.broadcast(`{HIY}${a.name}的${a.mech.name}與法提瑪${a.fatima?.name || ''}同步共鳴——「${burst.label}」！{NOR}\n`, a);
    }
    const vars = { w: a.weapon()?.name || '雙手', l: w.d.skills.bodyPart() };
    const ap = a.mech ? this.pilot(a) + a.mech.power : C.attackPower(a, w.d.skills.attackCat(a));
    const dp = t.mech ? this.pilot(t) + t.mech.armor * 2 : w.d.skills.eff(t, 'dodge') * 2 + t.attr('dex');
    if (!opts.noDefense && !burst && rng.random() * (ap + dp) < dp * 0.6) {
      C.msg(room, `${tpl}${t.mech ? '但$n的機體側身一閃，避開了攻擊。' : '$n就地一滾，險險避開。'}`, a, t, vars, { minor: true });
      w.d.duel?.note('dodge', a, t, opts.special ? { special: true } : {});
      return { result: 'dodge' };
    }
    let dmg;
    if (a.mech) {
      dmg = a.mech.power * (1 + this.pilot(a) / 100) * this.sync(a) * (opts.mult || 1) * (a.enraged || 1)
        * (1 + (a.mech.swordBonus || 0)) * (burst ? burst.profile.offense : 1) * (0.8 + rng.random() * 0.4);
      if (!t.mech) dmg *= 3;
    } else {
      dmg = C.baseDamage(a, w.d.skills.attackCat(a)) * (opts.mult || 1) * (0.7 + rng.random() * 0.6);
      if (t.mech && (a.realm || 0) < 3) dmg *= 0.1;
    }
    if (t.guard > 0) dmg /= 2;
    if (t.mech) {
      let dealt = Math.max(1, Math.round(dmg - t.mech.armor));
      // 代償防禦：足以擊毀座機的致命一擊被光盾抵銷，座機剩 1 點耐久並回復持有者部分氣血。
      if (guard && dealt >= t.mech.hp) {
        const prof = guard.profile || RESONANCE_PROFILES.default;
        const heal = Math.max(1, Math.round(t.maxHp * (prof.guardHeal ?? RESONANCE.guardHeal)));
        const before = t.hp;
        t.mech.hp = 1;
        t.hp = Math.min(t.maxHp, t.hp + heal);
        this.consumeResonance(t, 'guard');
        C.msg(room, `{HIM}${guard.label}！${t.name}的座機被一層星輝光盾包住，致命一擊被硬生生抵銷！{NOR}`, a, t, vars, { minor: true });
        t.tell(`{HIM}${guard.label}！${t.fatima?.name || '法提瑪'}的共鳴替你擋下了致命傷，座機撐在最後一點耐久；你回復 ${t.hp - before} 點氣血。{NOR}\n`);
        if (t.isPlayer) w.d.login.sendVitals(t);
        return { result: 'guard', dmg: dealt, healed: t.hp - before, resonance: true };
      }
      dealt = Math.max(1, dealt);
      t.mech.hp -= dealt;
      w.d.duel?.note('hit', a, t, { dmg: dealt, crit: false, guard: t.guard > 0, ...(opts.special ? { special: true } : {}) });
      C.msg(room, `${tpl}{RED}結果擊中了$n的機體，裝甲迸出一片火花！{NOR}`, a, t, vars, { dmg });
      if (t.isPlayer) w.d.login.sendVitals(t);
      if (t.mech.hp <= 0) {
        if (t instanceof Npc) {
          C.msg(room, '{HIR}$n的機體冒出黑煙，轟然倒地，再也沒有動靜。{NOR}', a, t);
          return C.die(t, a), { result: 'hit', dmg: dealt };
        }
        this.destroyMech(t);
        C.receiveDamage(t, Math.ceil(t.maxHp * 0.2), a);
      }
      return { result: 'hit', dmg: dealt, ...(burst ? { resonance: true } : {}) };
    }
    dmg = C.mitigate(dmg, t);
    C.msg(room, `${tpl}${C.hitText(dmg, t)}`, a, t, vars, { dmg });
    C.receiveDamage(t, dmg, a, { special: opts.special });
    return { result: 'hit', dmg, ...(burst ? { resonance: true } : {}) };
  },

  fireBuster(p) {
    const w = this.world;
    if (!p.mech) return p.tell('破壞發射器只能裝在 MH 上使用。\n');
    if (p.mech.buster <= 0) return p.tell('這台機體沒有剩下任何破壞發射器的彈藥。\n');
    const room = p.room();
    const victims = room.livings().filter((l) => l !== p && !l.isFatima && !this.world.d.combat.isProtected(l) && !l.ghost);
    p.mech.buster--;
    room.broadcast(`{HIW}${p.name}的${p.mech.name}舉起肩上的長管砲——破壞發射器！整個天地被刺眼的白光吞沒！{NOR}\n`, p);
    p.tell('{HIW}你扣下扳機，破壞發射器的光芒吞沒了前方的一切！{NOR}\n');
    if (!room.has('war')) {
      p.wanted += 5000;
      p.tell('{HIR}你在非戰區使用了受星團法管制的破壞發射器！你被全星團通緝了！{NOR}\n');
      w.d.channel.system(`{HIR}【星團法】${p.name}擅自發射破壞發射器，懸賞 ${p.wanted} 星團幣通緝！{NOR}`);
    }
    for (const v of victims) {
      if (!v.env) continue;
      const err = w.d.combat.canAttack(p, v, 'kill');
      if (err && v.isPlayer) continue;
      w.d.combat.startFight(p, v, 'kill');
      this.attack(p, v, { mult: 5, noDefense: true, tpl: '光流席捲過$n，' });
    }
  },

  buy(p, npc, key) {
    const m = MODELS[key];
    if (!m || !npc.proto.mhSale?.includes(key)) {
      const list = (npc.proto.mhSale || []).map((k) => `  ${k.padEnd(10)}${MODELS[k].name}　火力 ${MODELS[k].power}　裝甲 ${MODELS[k].armor}　耐久 ${MODELS[k].hp}　{HIY}${MODELS[k].price} 星團幣{NOR}`);
      return p.tell(`${npc.name}販售的機體（mhbuy 〈代號〉）：\n${list.join('\n')}\n`);
    }
    if (p.mhOwned.includes(key)) return p.tell('你已經有這台機體了。\n');
    if (p.gold < m.price) return npc.say(`${m.name}要 ${m.price} 星團幣，你的錢不夠。`);
    p.gold -= m.price;
    p.mhOwned.push(key);
    npc.say(`${m.name}是你的了！機體就停在機庫，輸入 board ${key} 就能搭乘。`);
  },

  loan(p, npc) {
    if (p.mhOwned.length) return npc.say('你自己就有機體了，還借什麼？');
    if (p.mhLoan) return npc.say('練習機已經借給你了，在機庫輸入 board 就能搭乘。');
    const questOk = this.world.d.quest.current(p)?.id === 'battle';
    if (!questOk && !(p.hasFamily?.('knight') || p.family === 'knight')) return npc.say(`練習機只借給騎士團的人，或是奉了王宮命令出征的人。想要自己的機體，可以跟我買——輸入 mhbuy 看機型與價錢。`);
    p.mhLoan = 'trainer';
    npc.say('練習機「白鷺」借你了。在機庫輸入 board 搭乘，下機時它會自己開回來。別把它弄壞了！');
  },
};

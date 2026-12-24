// 修練：打坐、吐納、運功療傷、丹藥、修真境界突破與天劫。

import { REALMS } from '../realms.js';

export default {
  init(world) {
    this.world = world;
  },

  // 打坐：內力上限的上限、每次打坐提升的內力上限都是原本的 DAZUO_MULT 倍
  DAZUO_MULT: 2,

  // 內力上限的上限＝有效內功×10×DAZUO_MULT；北冥神功之類的心法另有加成（capBonus，同時激發多門內功取最好的），
  // 再乘上多門內功的加乘（forceSynergy：主內功之外，次高的兩門依等級比例加乘）
  forceCap(l) {
    const S = this.world.d.skills;
    return Math.floor(S.eff(l, 'force') * 10 * this.DAZUO_MULT * S.forceBest(l, 'capBonus', 1) * S.forceSynergy(l));
  },

  // 北冥神功：每回合第一次打中敵人時（發動機率 30%～50%，功夫越高越容易）吸取對方內力（按對方內力上限的比例），最多吸到對方只剩一成。
  // 雙方等級差在 5 級以內基礎一成、你高出 5 級以上基礎三成、對方高出 5 級以上基礎半成，再乘上戰鬥吸取效率（北冥 540%～810%）。
  // 戰鬥吸取效率是吸星大法的 3 倍（540%～810%）；滿溢時拓寬丹田、提升內力上限，但拓寬只計「吸星效率」那部分（180%～270%）。
  // 吸星大法：absorb 是效率下限、absorbMax 是上限（功夫 200 級時）；180%～270%，吸取的內力直接補進自身內力
  // （超過上限的部分散掉），不會拓寬丹田。同時激發兩門時取效率最好的一門（北冥 5.4～8.1 > 吸星 1.8～2.7，取北冥）。
  absorbRate(l, fs) {
    const d = this.world.d.skills.def(fs);
    const lo = Number(d.absorb) || 0;
    const hi = d.absorbMax ?? lo;
    return lo + (hi - lo) * Math.min(1, (l.skills?.[fs] || 0) / 200);
  },

  // 拓寬丹田用的吸取效率：北冥神功「提升內力上限的吸取效率」與吸星大法相同（180%～270%）。
  // 不拓寬丹田的內功回傳 0；戰鬥總吸取效率另由 absorbRate 決定。
  growRate(l, fs) {
    const d = this.world.d.skills.def(fs);
    if (!d.grow) return 0;
    const lo = Number(d.absorbGrow) || 0;
    const hi = d.absorbGrowMax ?? lo;
    return lo + (hi - lo) * Math.min(1, (l.skills?.[fs] || 0) / 200);
  },

  absorb(a, t) {
    const w = this.world;
    const S = w.d.skills;
    const fs = S.forceWith(a, 'absorb');
    if (!fs || !(t.maxNeili > 0)) return;
    const round = Math.floor(w.pulses / 8);
    if (a.absorbRound === round) return;
    a.absorbRound = round;
    if (!w.rng.chance(w.d.combat.procChance(a, fs))) return; // 發動機率 30%～50%
    const gap = S.power(a) - S.power(t);
    const rate = this.absorbRate(a, fs);
    const grow = !!S.def(fs).grow;
    const gRate = grow ? this.growRate(a, fs) : 0;
    const pct = (gap > 5 ? 0.3 : gap < -5 ? 0.05 : 0.1) * rate;
    const floor = Math.ceil(t.maxNeili * 0.1);
    const before = a.neili;
    const take = Math.min(Math.round(t.maxNeili * pct), t.neili - floor);
    if (take <= 0) return;
    // 北冥總吸取是吸星的 3 倍，但拓寬丹田只計「吸星效率」那部分（約總量的 1/3），
    // 所以北冥提升內力上限的吸取效率等同吸星大法；多出的部分只補內力，超過上限就散掉。
    const growTake = grow && rate > 0 ? take * (gRate / rate) : 0;
    t.neili -= take;
    a.neili += take;
    let note = `{HIC}（${S.name(fs)}吸入對方 ${take} 點內力，約對方的 ${Math.round((take / t.maxNeili) * 1000) / 10}%）{NOR}`;
    if (a.neili > a.maxNeili) {
      const cap = this.forceCap(a);
      const baseMax = a.maxNeiliBase;
      const overGrow = grow ? Math.max(0, before + growTake - a.maxNeili) : 0;
      const up = a.isPlayer && grow && overGrow > 0 ? Math.min(Math.max(0, cap - baseMax), Math.max(1, Math.floor(overGrow / 10))) : 0;
      if (up > 0) {
        a.maxNeiliBase = baseMax + up;
        note += `{HIC}（丹田拓寬，內力上限 +${up}）{NOR}`;
      } else if (!grow) note += `{CYN}（${S.name(fs)}無法拓寬丹田，多出來的真氣散掉了）{NOR}`;
      else note += '{CYN}（多出的真氣散掉了）{NOR}';
      a.neili = a.maxNeili;
    }
    if (t.neili <= floor) note += '{CYN}（對方的內力已經吸乾，只剩最後一成護住心脈）{NOR}';
    if (a.isPlayer) a.tell(`${note}\n`);
    if (t.isPlayer) t.tell(`{YEL}你覺得體內的真氣被一股吸力扯了出去（-${take} 內力）。{NOR}\n`);
  },

  dazuo(me, n) {
    const w = this.world;
    const S = w.d.skills;
    if (me.isFighting()) return me.tell('戰鬥中不能打坐！\n');
    if (!n || n < 10) return me.tell('用法：dazuo 〈數值〉，至少要用 10 點氣血。\n');
    if (me.hp - n < me.maxHp * 0.3) return me.tell('你的氣血不足，勉強打坐只會傷了自己。\n');
    if (S.eff(me, 'force') < 1) return me.tell('你連最基本的內功都不會，坐了也是白坐。\n');
    me.hp -= n;
    me.busy = 3;
    me.act(`${me.name}盤膝坐下，閉目運起內功。\n`, '你盤膝坐下，閉上眼睛，緩緩運起內功……\n');
    w.callOut(() => {
      if (!me.env || me.unconscious > 0) return;
      const mult = S.forceBest(me, 'dazuo', 0.8) * S.forceSynergy(me);
      const gain = Math.max(1, Math.round(n * (0.5 + S.eff(me, 'force') / 100) * mult));
      me.neili += gain;
      const cap = this.forceCap(me);
      let msg = `你將 ${n} 點氣血化為 ${gain} 點內力`;
      if (me.neili > me.maxNeili) {
        const baseMax = me.maxNeiliBase;
        if (baseMax < cap) {
          const up = Math.min(cap - baseMax, Math.max(1, Math.floor(n / 30)) * this.DAZUO_MULT);
          me.maxNeiliBase = baseMax + up;
          msg += `，丹田一陣溫熱，{HIC}內力上限提升了 ${up} 點{NOR}（基礎 ${me.maxNeiliBase}／丹田上限 ${cap}，境界加成後 ${me.maxNeili}）`;
        } else {
          msg += `，但你的內功修為只能容納 ${cap} 點內力，多餘的真氣散入四肢百骸`;
        }
        me.neili = me.maxNeili;
      }
      me.tell(msg + '。\n');
      me.room()?.broadcast(`${me.name}緩緩吐出一口濁氣，站了起來。\n`, me);
      if (S.forceSkill(me) && w.rng.chance(0.5)) S.improve(me, 'force', 1 + w.rng.int(3));
      w.d.login.sendVitals(me);
    }, 4);
  },

  tuna(me, n) {
    if (me.isFighting()) return me.tell('戰鬥中不能吐納！\n');
    if (!n || n < 10) return me.tell('用法：tuna 〈數值〉，至少用 10 點內力。\n');
    if (me.neili < n) return me.tell('你的內力不夠。\n');
    me.neili -= n;
    me.jing = Math.min(me.maxJing, me.jing + n);
    me.busy = 1;
    me.act(`${me.name}深深吸了一口氣，臉色好了許多。\n`, `你吐納調息，用 ${n} 點內力恢復了精神。\n`);
  },

  // 耗費隨內功提升（20 + 有效等級÷2），戰鬥中使用會佔掉下一回合
  recover(me) {
    const eff = this.world.d.skills.eff(me, 'force');
    const cost = 20 + Math.floor(eff / 2);
    if (me.neili < cost) return me.tell(`你的內力不夠（需要 ${cost} 點）。\n`);
    if (me.hp >= me.maxHp) return me.tell('你現在氣血充盈，不需要療傷。\n');
    me.neili -= cost;
    if (me.isFighting()) me.busy = Math.max(me.busy, 1);
    const heal = Math.round((30 + eff * 2) * (this.world.d?.jobtree?.healMult?.(me) || 1));
    me.hp = Math.min(me.maxHp, me.hp + heal);
    me.act(`${me.name}深吸一口氣，運功療傷，臉色紅潤了些。\n`, `你運起內力在體內流轉一周，恢復了 ${heal} 點氣血。\n`);
  },

  usePill(me, it) {
    const p = it.pill;
    if (p.effect === 'realm') return me.tell(`${it.name}要在突破境界時才派得上用場（輸入 breakthrough）。\n`);
    if (p.effect === 'hp') me.hp = Math.min(me.maxHp, me.hp + Math.round(p.amount * (this.world.d?.jobtree?.healMult?.(me) || 1)));
    if (p.effect === 'jing') me.jing = Math.min(me.maxJing, me.jing + p.amount);
    if (p.effect === 'neili') me.neili = Math.min(me.maxNeili, me.neili + p.amount);
    me.act(`${me.name}服下一顆${it.name}。\n`, `你服下${it.name}，一股暖流在體內散開。\n`);
    it.moveTo(null);
    this.world.d.login.sendVitals(me);
  },

  // 依目前等級對齊 REALMS 索引：凡人(0) 練氣(1:L1-229) 築基(2:L230-458) 結丹(3:L459-665) 元嬰(4:L666-986) ...
  nextRealmFor(me) {
    const w = this.world;
    const curLevel = w.d.leveling?.levelOf?.(me) ?? w.d.skills.power(me);
    const enforceLevelGate = w.d.leveling?.isActive?.(me) || w.d.skills.power(me) > 6;
    if (!enforceLevelGate) {
      const nextIdx = me.realm + 1;
      return { idx: nextIdx, next: REALMS[nextIdx] || null, curLevel, enforceLevelGate };
    }
    if (me.realm === 0) return { idx: 1, next: REALMS[1], curLevel, enforceLevelGate }; // 凡人先破練氣
    let curIdx = 1;
    for (let i = 2; i < REALMS.length; i++) {
      if (curLevel >= (REALMS[i].entryLevel || 1)) curIdx = i;
    }
    const nextIdx = curIdx + 1;
    return { idx: nextIdx, next: REALMS[nextIdx] || null, curLevel, enforceLevelGate };
  },

  breakthrough(me) {
    const w = this.world;
    const { idx: nextIdx, next, curLevel, enforceLevelGate } = this.nextRealmFor(me);
    if (!next) return me.tell('你已經到達這個世界所能容納的最高境界了。\n');
    if (me.isFighting()) return me.tell('戰鬥中無法突破！\n');
    const ALT_PILLS = {
      zhuji: ['zhuji-dan', '築基丹'],
      jindan: ['jiejin-dan', '結金丹', 'zhuji-dan'],
      yuanying: ['jiangchen-dan', '降塵丹'],
      huashen: ['huashen-dan', 'butian-dan', '化神丹', '補天丹'],
    };
    const hasRealmPill = (o, key) => {
      if (o.pill?.effect === 'realm' && o.pill.realm === key) return true;
      const alts = ALT_PILLS[key] || [];
      const bare = String(o.protoId || '').split('/').pop();
      return alts.includes(bare) || alts.includes(o.name);
    };
    const lacks = [];
    if (next.minLevel && enforceLevelGate && curLevel < next.minLevel) {
      lacks.push(`等級需要達 L${next.minLevel}（目前 L${curLevel}）`);
    }
    if (me.exp < next.exp) lacks.push(`經驗需要 ${next.exp}（目前 ${me.exp}）——打怪、切磋、劇情與懸賞都有經驗，hunt 看附近適合的對手`);
    if (me.maxNeili < next.neili) lacks.push(`內力上限需要 ${next.neili}（目前 ${me.maxNeili}）——dazuo 〈氣血〉 打坐提升內力上限，最多到內功等級允許的 ${this.forceCap(me)}${this.forceCap(me) < next.neili ? '，先把內功練高' : ''}`);
    const pill = next.item ? me.inv.find((o) => hasRealmPill(o, next.item)) : null;
    if (next.item && !pill) {
      const mat = [...w.protos.values()].find((x) => x.pill?.effect === 'realm' && x.pill.realm === next.item);
      lacks.push(`需要突破材料（${ITEM_NAMES[next.item]}）${mat ? `——${w.d.require.itemSource(mat.id) || '各地首領身上可能帶著'}（intel 材料 看全部）` : ''}`);
    }
    if (me.hp < me.maxHp * 0.8) lacks.push('氣血要在八成以上');
    if (lacks.length) return me.tell(`你想要突破到{HIY}${next.name}{NOR}境界，但是：\n  ${lacks.join('\n  ')}\n`);

    if (next.trial && me.trialPassed !== next.id) {
      const room = me.room();
      if (room.has('city') || room.has('safe')) return me.tell('天劫將至！在城裡渡劫會殃及無辜，請到荒郊野外再突破。\n');
      if (!w.protos.has(next.trial)) return me.tell('天象混沌，天劫遲遲不來。\n');
      const trial = w.clone(next.trial);
      trial.trialFor = me;
      trial.moveTo(room);
      room.broadcast(`{HIM}天空驟然變色，${trial.name}降臨在${me.name}面前！{NOR}\n`, me);
      me.tell(`{HIM}你運起全身功力衝擊${next.name}關隘，天地感應，${trial.name}降臨了！擊敗它才能突破！{NOR}\n`);
      w.d.combat.startFight(trial, me, 'kill');
      return;
    }

    const S = w.d.skills;
    // 突破成功率吃有效根骨與福緣（玩家依境界加成）
    let chance = 0.6 + (me.attr('con') + me.attr('luck') - 40) / 100 - me.realm * 0.05 + (S.forceBest(me, 'breakthrough', 0) * S.forceSynergy(me)) / 100 + (Number(me.breakthroughBonus) || 0) / 100;
    chance = Math.max(0.05, Math.min(0.95, chance));
    if (pill) pill.moveTo(null);
    me.trialPassed = null;
    me.act(`${me.name}盤膝而坐，周身真氣鼓盪，衣袍無風自動。\n`, `你盤膝而坐，將全身真氣聚於丹田，向${next.name}的關隘發起衝擊……\n`);
    if (w.rng.chance(chance)) {
      me.realm = Math.max(me.realm, nextIdx);
      const targetEntry = next.entryLevel && next.entryLevel >= 230
        ? Math.max(curLevel, next.entryLevel)
        : (w.d.leveling?.isActive?.(me) ? curLevel : undefined);
      w.d.leveling?.onRealmBreakthrough?.(me, curLevel, targetEntry);
      me.breakthroughBonus = 0;
      me.fullHeal();
      me.food = me.maxFood;
      me.water = me.maxWater;
      me.tell(`{HIY}一聲輕響在體內迴盪，桎梏應聲而破！你突破到了「${next.name}」境界！{NOR}\n`);
      w.d.ui?.moment(me, 'realm', { name: next.name, tier: me.realm });
      w.d.channel.system(`{HIY}【天象】${me.name}突破至${next.name}境界，天邊隱隱傳來一聲清鳴。{NOR}`);
      w.d.login.save(me);
    } else {
      me.neili = 0;
      me.deviation = 600;
      me.hp = Math.min(me.hp, me.maxHp);
      me.tell('{HIR}真氣在經脈中亂竄，你「哇」地噴出一口鮮血——突破失敗，走火入魔了！（十分鐘內氣血上限降低兩成）{NOR}\n');
      me.room()?.broadcast(`${me.name}突然臉色慘白，噴出一口鮮血。\n`, me);
    }
    w.d.login.sendVitals(me);
  },

  // 天劫 NPC 被打倒時呼叫
  onTrialKilled(p, npc) {
    const { next } = this.nextRealmFor(p);
    if (!next || npc.protoId !== next.trial) return false;
    p.trialPassed = next.id;
    p.tell(`{HIY}你渡過了天劫！趁著天地靈氣還在，快輸入 breakthrough 突破到${next.name}！{NOR}\n`);
    return true;
  },
};

export const ITEM_NAMES = { zhuji: '築基丹', jindan: '凝金丹', yuanying: '元嬰果', huashen: '彗星核晶' };

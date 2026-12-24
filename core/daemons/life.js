// CHAR_D：heart_beat（戰鬥回合、恢復、忙碌、昏迷、buff）、NPC 行為（主動攻擊、閒聊、遊走、衛兵執法）、每分鐘飢渴。

import { Npc, Player } from '../entity.js';
import { DIR_NAMES } from '../text.js';

export default {
  init(world) {
    this.world = world;
  },

  heartBeat(l) {
    const w = this.world;
    if (l.dead) return;
    // 附魔燃燒：每次心跳結算；若燒死就不必再做這一回合。
    if (l.burn) {
      w.d.enchant?.heartBeat?.(l);
      if (l.dead) return;
    }
    // 模擬玩家自己、或正在和模擬玩家交手的人，這一回合用模擬玩家的亂數
    if (w.d.sim && !w.rngSwapped && (l.sim || l.targets.some((t) => t.sim))) {
      w.rngSwapped = true;
      try {
        return w.withRng(w.d.sim.rng, () => this.heartBeat(l));
      } finally {
        w.rngSwapped = false;
      }
    }
    if (l.busy > 0) l.busy--;
    if (l.guard > 0) l.guard--;
    if (l.deviation > 0) {
      l.deviation = Math.max(0, l.deviation - 2);
      if (!l.deviation) l.tell('{HIG}你體內紊亂的真氣終於平復了。{NOR}\n');
    }
    if (l.buffs) {
      for (const [cat, b] of Object.entries(l.buffs)) {
        if (--b.rounds <= 0) {
          delete l.buffs[cat];
          if (b.endMsg) l.tell(b.endMsg + '\n');
        }
      }
    }
    if (l.unconscious > 0) {
      l.unconscious--;
      if (l.unconscious <= 0) w.d.combat.wake(l);
      return;
    }
    if (l.isFighting()) {
      const wimpy = l.isPlayer ? l.settings?.wimpy || 0 : 0;
      if (wimpy && l.hp < (l.maxHp * wimpy) / 100 && l.busy <= 0) {
        w.d.combat.flee(l, true);
        if (!l.isFighting()) return;
      }
      w.d.combat.round(l);
      if (l.sim && w.d.sim?.maybeFlee(l)) return;
      if (l.isPlayer) {
        if (l.hp > 0 && l.hp < l.maxHp * 0.3) w.d.guide?.hint(l, 'lowHp');
        w.d.login.sendVitals(l);
        this.hpLine(l);
      }
    } else {
      this.regen(l);
      if (l.charging) l.charging = null;
    }
    // 德魯伊被動「自然回春」：每次心跳額外回復 3% 氣血。
    if (l.isPlayer && l.hp > 0) {
      const heal = w.d.jobtree?.roundRegen?.(l) || 0;
      if (heal) w.d.login.sendVitals(l);
    }
    if (l.isPlayer) {
      if (l.newsHeld) w.d.channel?.flushNews(l);
      if (l.hintQueue?.length) w.d.guide?.flushHints(l);
    }
    // 別人給東西、戰鬥掉落、冷卻結束等不經過自己指令的變化，靠心跳補送面板
    if (l.isPlayer && l.session?.conn.panels && w.pulses % 8 === 0) w.d.ui?.push(l);
    if (l.isFatima) return w.d.fatima.heartBeat(l);
    if (l instanceof Npc) this.npcAct(l);
  },

  // 每回合一行的敵我血量（telnet 預設開，網頁版有血條所以預設關；set hpline on|off）
  hpLine(p) {
    const on = p.settings?.hpline ?? p.session?.conn?.kind === 'telnet';
    if (!on) return;
    const t = p.targets.find((x) => x.room() === p.room());
    if (!t) return;
    const pct = (c, m) => Math.max(0, Math.round((c / Math.max(1, m)) * 100));
    const th = t.mech ? pct(t.mech.hp, t.mech.maxHp) : pct(t.hp, t.maxHp);
    p.tell(`{CYN}〔你 ${pct(p.hp, p.maxHp)}%${p.mech ? `｜機體 ${pct(p.mech.hp, p.mech.maxHp)}%` : ''}　${t.name} ${th}%〕{NOR}\n`);
  },

  regen(l) {
    const starving = l.isPlayer && (l.food <= 0 || l.water <= 0);
    const before = l.hp;
    if (!starving) {
      l.hp = Math.min(l.maxHp, l.hp + Math.max(1, Math.floor(l.maxHp * 0.02 + l.attr('con') / 10)));
      l.jing = Math.min(l.maxJing, l.jing + Math.max(1, Math.floor(l.maxJing * 0.03)));
    }
    l.neili = Math.min(l.maxNeili, l.neili + 1 + Math.floor(this.world.d.skills.eff(l, 'force') / 20));
    if (l.mech && l.mech.hp < l.mech.maxHp && l.room()?.has('hangar')) l.mech.hp = Math.min(l.mech.maxHp, l.mech.hp + 20);
    if (l.hp >= l.maxHp) l.knockedOut = false; // 傷養好了，「昏倒過一次」的紀錄就清掉
    if (l.isPlayer && before !== l.hp && l.hp === l.maxHp) this.world.d.login.sendVitals(l);
  },

  npcAct(npc) {
    const w = this.world;
    const room = npc.room();
    if (!room || npc.isFighting()) return;
    // 模擬玩家：自己找怪練功、在練功路線上走動，從不主動攻擊玩家
    if (npc.sim) return w.d.sim?.act(npc);
    if (this.canTryAggro(npc) || npc.has('guard')) {
      const victim = this.pickVictim(npc, room);
      if (victim) {
        if (npc.has('guard')) npc.say(`通緝犯${victim.name}！奉星團法之名，就地正法！`);
        else room.broadcast(`${npc.name}發現了${victim.name}，猛地撲了上去！\n`, npc);
        w.d.combat.startFight(npc, victim, 'kill');
        return;
      }
    }
    if (npc.chat && room.players().length && w.rng.chance(npc.chat.chance ?? 0.03)) {
      const line = w.rng.pick(npc.chat.lines);
      if (line.startsWith('*')) room.broadcast(`${npc.name}${line.slice(1)}\n`, npc);
      else npc.say(line);
    }
    if (npc.has('wander') && w.rng.chance(0.06)) this.wander(npc, room);
  },

  pickVictim(npc, room) {
    for (const p of room.players()) {
      if (p.ghost || p.wiz >= 2 && p.settings.invis) continue;
      if (room.has('safe')) continue;
      if (npc.has('guard')) {
        if (p.wanted > 0) return p;
        continue;
      }
      // 剛打贏這個玩家、或對這個玩家來說是「不可挑戰」的，就不主動找他
      // 比玩家低 3 級以上的主動怪也不主動找他（自知不敵）；在該區有稱號時，
      // 複數型主動怪高出玩家 10 級×稱號數以內也不會主動撲上來。
      if (this.canAggro(npc, p) && p.unconscious <= 0 && !this.tooWeakToAggro(npc, p) && !this.tooStrongForTitles(npc, p, room) && !this.world.d.combat.challengeBlock(p, npc)) return p;
    }
    return null;
  },

  AGGRO_GAP: 3,

  // 條件式主動怪：proto 可寫 aggressiveWhen（可搭配 flags 的 aggressive，也可單獨使用）。
  // 條件式 NPC 未滿足條件時視為中立：npcAct／pickVictim／checkAggro 都不會主動出手。
  // 範例：{ story:'w-jianghu-wuyue', minStep:1, maxStep:5 }（step 為 0 起的目前步驟，含端點）。
  // 也支援 any:[cond,...]／all:[cond,...]、notStory、beforeStory／done。
  aggroConditionMet(cond, npc, p) {
    if (!cond) return true;
    if (!p) return false;
    if (typeof cond === 'function') return !!cond(npc, p, this.world);
    if (Array.isArray(cond.any)) return cond.any.some((c) => this.aggroConditionMet(c, npc, p));
    if (Array.isArray(cond.all)) return cond.all.every((c) => this.aggroConditionMet(c, npc, p));
    if (cond.world && this.world.d.ui?.worldOf?.(p.room()?.zone) !== cond.world) return false;
    if (cond.zone && p.room()?.zone !== cond.zone) return false;
    if (cond.story) {
      const lines = this.world.d.story?.lines;
      const line = lines?.get(cond.story);
      const st = p.quests?.lines?.[cond.story];
      const done = (p.quests?.linesDone || []).includes(cond.story);
      if (cond.notStarted && st) return false;
      if (cond.done && !done) return false;
      let step;
      if (st) step = Number(st.step) || 0;
      else if (done) step = line?.steps?.length ?? 999;
      else return false;
      if (cond.minStep !== undefined && step < cond.minStep) return false;
      if (cond.maxStep !== undefined && step > cond.maxStep) return false;
      if (cond.step !== undefined && step !== cond.step) return false;
      return true;
    }
    if (cond.notStory) {
      if (p.quests?.lines?.[cond.notStory] && !cond.done) return false;
    }
    if (cond.minStep !== undefined || cond.maxStep !== undefined || cond.step !== undefined) {
      if (!cond.story) return false;
    }
    return true;
  },

  // NPC 是否有任何主動攻擊的潛在可能（含未觸發的條件式 aggressive）。
  hasFlag(npc, flag) {
    if (!npc) return false;
    if (typeof npc.has === 'function') return npc.has(flag);
    return (npc.flags || []).includes(flag);
  },

  canTryAggro(npc) {
    return !!(this.hasFlag(npc, 'aggressive') || npc?.aggressiveWhen || npc?.proto?.aggressiveWhen);
  },

  // 這個 NPC 對這位玩家目前是否算主動敵對。
  // 無 aggressiveWhen 的 NPC 完全維持原本 flags 的 aggressive 行為；
  // 有 aggressiveWhen 的 NPC 只在條件滿足時才算主動敵對（非條件式 aggressive 不再繞過條件）。
  canAggro(npc, p) {
    if (!npc) return false;
    // 檢定戰／撐招目標：玩家帶著對應劇情步驟時，真身先不主動撲殺（允許進房後用 fight／duel 切磋）。
    // 沒有對應劇情時仍保留原本 aggressive 行為（例如區域稱號威懾的 Boss 測試）。
    if (this.hasFlag(npc, 'spar') && this.world.d.story?.isDuelTarget?.(p, npc.protoId || npc.id)) return false;
    const cond = npc.aggressiveWhen ?? npc.proto?.aggressiveWhen ?? null;
    if (!cond) return this.hasFlag(npc, 'aggressive');
    return this.aggroConditionMet(cond, npc, p);
  },

  tooWeakToAggro(npc, p) {
    const S = this.world.d.skills;
    return S.power(npc) <= S.power(p) - this.AGGRO_GAP;
  },

  // 區域稱號威懾：只作用在「複數型的主動攻擊敵人」，且敵人要比玩家高。
  // 1 個稱號 → 高出 10 級以內不發動；2 個 → 20 級以內；其餘依此類推。
  tooStrongForTitles(npc, p, room) {
    if (!this.canAggro(npc, p) || !this.world.d.combat.isPluralTarget(npc)) return false;
    const S = this.world.d.skills;
    const gap = S.power(npc) - S.power(p);
    if (gap <= 0) return false;
    const region = this.world.d.ui?.worldOf?.(room.zone) || this.world.d.rank.regionOfZone(room.zone);
    const limit = this.world.d.rank.aggroTitleGap(p, region);
    return limit > 0 && gap <= limit;
  },

  wander(npc, room) {
    const w = this.world;
    const opts = Object.entries(room.exits).filter(([, to]) => {
      const r = w.room(to);
      if (!r || r.zone !== room.zone) return false;
      if (r.has('safe')) return false;
      if (room.has('city') !== r.has('city')) return false;
      if (npc.mech && !r.mhAllowed()) return false;
      return true;
    });
    if (!opts.length) return;
    const [dir, to] = w.rng.pick(opts);
    w.d.move.moveLiving(npc, w.room(to), dir);
  },

  // 玩家進房時，主動怪立刻反應
  checkAggro(room, entrant) {
    if (!(entrant instanceof Player) || entrant.ghost) return;
    for (const l of room.livings()) {
      if (l instanceof Npc && !l.isFighting() && l.unconscious <= 0) {
        if ((this.canAggro(l, entrant) && !room.has('safe')) || (l.has('guard') && entrant.wanted > 0)) {
          this.world.callOut(() => {
            if (l.env === room && entrant.room() === room && !l.isFighting()) this.npcAct(l);
          }, 1);
        }
      }
    }
  },

  minute() {
    for (const p of this.world.players.values()) {
      if (p.ghost) continue;
      p.playTime++;
      p.food = Math.max(0, p.food - 3);
      p.water = Math.max(0, p.water - 4);
      if (p.food <= 0 || p.water <= 0) {
        this.world.d.guide?.hint(p, 'hungry');
        p.tell(p.food <= 0 ? '{YEL}你的肚子咕嚕咕嚕直叫，餓得頭昏眼花。{NOR}\n' : '{YEL}你口乾舌燥，喉嚨像要冒煙。{NOR}\n');
        p.hp = Math.max(1, p.hp - Math.ceil(p.maxHp * 0.05));
      } else if (p.food < p.maxFood * 0.2 && p.food + 3 >= p.maxFood * 0.2) p.tell('你覺得有點餓了。\n');
      else if (p.water < p.maxWater * 0.2 && p.water + 4 >= p.maxWater * 0.2) p.tell('你覺得有點渴了。\n');
    }
  },
};

export { DIR_NAMES };

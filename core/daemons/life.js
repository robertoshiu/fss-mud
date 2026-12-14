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
      if (l.isPlayer) {
        if (l.hp > 0 && l.hp < l.maxHp * 0.3) w.d.guide?.hint(l, 'lowHp');
        w.d.login.sendVitals(l);
        this.hpLine(l);
      }
    } else {
      this.regen(l);
      if (l.charging) l.charging = null;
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
      l.hp = Math.min(l.maxHp, l.hp + Math.max(1, Math.floor(l.maxHp * 0.02 + l.attrs.con / 10)));
      l.jing = Math.min(l.maxJing, l.jing + Math.max(1, Math.floor(l.maxJing * 0.03)));
    }
    l.neili = Math.min(l.maxNeili, l.neili + 1 + Math.floor(this.world.d.skills.eff(l, 'force') / 20));
    if (l.mech && l.mech.hp < l.mech.maxHp && l.room()?.has('hangar')) l.mech.hp = Math.min(l.mech.maxHp, l.mech.hp + 20);
    if (l.isPlayer && before !== l.hp && l.hp === l.maxHp) this.world.d.login.sendVitals(l);
  },

  npcAct(npc) {
    const w = this.world;
    const room = npc.room();
    if (!room || npc.isFighting()) return;
    if (npc.has('aggressive') || npc.has('guard')) {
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
      if (npc.has('aggressive') && p.unconscious <= 0 && !this.world.d.combat.challengeBlock(p, npc)) return p;
    }
    return null;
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
        if ((l.has('aggressive') && !room.has('safe')) || (l.has('guard') && entrant.wanted > 0)) {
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

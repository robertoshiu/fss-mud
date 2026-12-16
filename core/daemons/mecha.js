// MECHA_D：MH 搭乘、下機、機甲戰鬥（法提瑪同步率）、破壞發射器與星團法、購買與借用。

import MODELS, { MH_ATTACKS } from '../content/mecha.js';
import { Npc } from '../entity.js';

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

  board(p, arg) {
    const room = p.room();
    if (p.mech) return p.tell('你已經在 MH 裡了。\n');
    if (!room.has('hangar')) return p.tell(`這裡沒有你的 MH，得到機庫才能搭乘。${this.world.d.require.mhHowTo(p)}\n`);
    if (p.isFighting()) return p.tell('戰鬥中沒辦法爬進駕駛艙！\n');
    const owned = [...p.mhOwned, ...(p.mhLoan ? [p.mhLoan] : [])];
    if (!owned.length) return p.tell(`你沒有任何 MH。${this.world.d.require.mhHowTo(p)}\n`);
    const key = arg && owned.includes(arg) ? arg : owned[owned.length - 1];
    const m = MODELS[key];
    p.mech = { model: key, name: m.name, power: m.power, armor: m.armor, hp: m.hp, maxHp: m.hp, buster: m.buster };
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
    l.mech = null;
    if (l.fatimaNpc) l.fatimaNpc.inMech = false;
    if (!silent && name) {
      l.room()?.broadcast(`{HIR}${name}轟然爆炸，${l.name}從駕駛艙裡被彈了出來！{NOR}\n`, l);
      l.tell(`{HIR}${name}被擊毀了！你被彈出駕駛艙，重重摔在地上。{NOR}\n`);
    }
  },

  attack(a, t, opts = {}) {
    const w = this.world;
    const C = w.d.combat;
    const rng = w.rng;
    const room = a.room();
    const tpl = opts.tpl || (a.mech ? rng.pick(a.attackMsgs || MH_ATTACKS) : w.d.skills.attackAction(a, w.d.skills.attackCat(a)));
    const vars = { w: a.weapon()?.name || '雙手', l: w.d.skills.bodyPart() };
    const ap = a.mech ? this.pilot(a) + a.mech.power : C.attackPower(a, w.d.skills.attackCat(a));
    const dp = t.mech ? this.pilot(t) + t.mech.armor * 2 : w.d.skills.eff(t, 'dodge') * 2 + t.attr('dex');
    if (!opts.noDefense && rng.random() * (ap + dp) < dp * 0.6) {
      C.msg(room, `${tpl}${t.mech ? '但$n的機體側身一閃，避開了攻擊。' : '$n就地一滾，險險避開。'}`, a, t, vars, { minor: true });
      return { result: 'dodge' };
    }
    let dmg;
    if (a.mech) {
      dmg = a.mech.power * (1 + this.pilot(a) / 100) * this.sync(a) * (opts.mult || 1) * (a.enraged || 1) * (0.8 + rng.random() * 0.4);
      if (!t.mech) dmg *= 3;
    } else {
      dmg = C.baseDamage(a, w.d.skills.attackCat(a)) * (opts.mult || 1) * (0.7 + rng.random() * 0.6);
      if (t.mech && (a.realm || 0) < 3) dmg *= 0.1;
    }
    if (t.guard > 0) dmg /= 2;
    if (t.mech) {
      dmg = Math.max(1, Math.round(dmg - t.mech.armor));
      t.mech.hp -= dmg;
      C.msg(room, `${tpl}{RED}結果擊中了$n的機體，裝甲迸出一片火花！{NOR}`, a, t, vars, { dmg });
      if (t.isPlayer) w.d.login.sendVitals(t);
      if (t.mech.hp <= 0) {
        if (t instanceof Npc) {
          C.msg(room, '{HIR}$n的機體冒出黑煙，轟然倒地，再也沒有動靜。{NOR}', a, t);
          return C.die(t, a), { result: 'hit', dmg };
        }
        this.destroyMech(t);
        C.receiveDamage(t, Math.ceil(t.maxHp * 0.2), a);
      }
      return { result: 'hit', dmg };
    }
    dmg = C.mitigate(dmg, t);
    C.msg(room, `${tpl}${C.hitText(dmg, t)}`, a, t, vars, { dmg });
    C.receiveDamage(t, dmg, a);
    return { result: 'hit', dmg };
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

// 武功與戰鬥指令：skills learn practice study enable perform enforce dazuo tuna exert bai betray breakthrough fight kill hit flee consider。

import { Item, Npc, Player } from '../entity.js';
import { findIn, findLiving } from '../parser.js';
import { pad } from '../text.js';
import { FAMILIES } from '../realms.js';

function primaryCat(def, id) {
  return def?.cats ? def.cats[0] : id;
}

function canLearnFrom(me, npc) {
  const m = npc.master;
  if (!m) return false;
  if (m.public) return true;
  if (me.family !== m.family) return false;
  return m.rank === 1 || me.master === npc.protoId;
}

function teachLimit(me, npc, skill, w) {
  const m = npc.master;
  let lim = Math.min(m.teaches[skill], w.d.skills.cap(me));
  const def = w.d.skills.def(skill);
  if (def?.family && me.betrayals) lim -= 20 * me.betrayals;
  return lim;
}

function skillList(me, l, w) {
  const S = w.d.skills;
  const ids = Object.keys(l.skills).filter((k) => l.skills[k] > 0 || l.pts?.[k] > 0);
  if (!ids.length) return `${l === me ? '你' : l.name}目前什麼武功也不會。\n`;
  const basics = ids.filter((k) => S.def(k)?.type === 'basic');
  const specials = ids.filter((k) => S.def(k)?.type !== 'basic');
  const row = (k) => {
    const lv = l.skills[k] || 0;
    const need = w.d.skills.need(lv);
    const pct = Math.floor(((l.pts?.[k] || 0) / need) * 100);
    const used = Object.entries(l.enabled).filter(([, v]) => v === k).map(([c]) => S.name(c));
    return `  ${pad(S.name(k), 12)}${pad(`(${k})`, 18)}${pad(`${lv} 級`, 8)}${pad(`${pct}%`, 6)}${used.length ? `{HIC}← 激發為${used.join('、')}{NOR}` : ''}`;
  };
  let o = `${l === me ? '你' : l.name}的武功（技能上限 ${S.cap(l)} 級）：\n`;
  if (basics.length) o += '{HIY}〔基本功夫〕{NOR}\n' + basics.map(row).join('\n') + '\n';
  if (specials.length) o += '{HIY}〔特殊功夫〕{NOR}\n' + specials.map(row).join('\n') + '\n';
  return o;
}

export default [
  {
    name: 'skills', aliases: ['sk', '武功'], free: true, usage: 'skills [師父]', help: '查看自己的武功，或在師父面前查看他能教什麼。',
    fn(me, arg, w) {
      if (!arg) return me.tell(skillList(me, me, w));
      const t = findLiving(me, arg);
      if (!t) return me.tell('這裡沒有這個人。\n');
      if (t.master) {
        const S = w.d.skills;
        let o = `${t.name}可以傳授的武功${t.master.public ? '' : `（${FAMILIES[t.master.family]?.name}）`}：\n`;
        for (const [k, lim] of Object.entries(t.master.teaches)) o += `  ${pad(S.name(k), 12)}${pad(`(${k})`, 18)}最高 ${lim} 級\n`;
        o += canLearnFrom(me, t) ? '{HIG}你可以向他學習。（learn 〈師父〉 〈技能〉 [次數]）{NOR}\n' : '你目前沒辦法向他學習，要先拜師（bai）。\n';
        return me.tell(o);
      }
      if (t instanceof Player && (me.wiz >= 2 || me.sworn.some((s) => s.id === t.id) || me.spouse?.id === t.id)) return me.tell(skillList(me, t, w));
      me.tell('你看不出對方的武功底細。\n');
    },
  },
  {
    name: 'learn', aliases: ['xue', '學'], usage: 'learn 〈師父〉 〈技能〉 [次數]', help: '向師父學習武功，每次消耗 1 點潛能與一些精神。',
    fn(me, arg, w) {
      const S = w.d.skills;
      let m = arg.match(/^(\S+)\s+from\s+(\S+)(?:\s+(\d+))?$/i);
      let npcWord;
      let skill;
      let times;
      if (m) [, skill, npcWord, times] = m;
      else {
        m = arg.match(/^(\S+)\s+(\S+)(?:\s+(\d+))?$/);
        if (!m) return me.tell('用法：learn 〈師父〉 〈技能〉 [次數]\n');
        [, npcWord, skill, times] = m;
      }
      times = Math.min(50, Math.max(1, Number(times) || 1));
      const npc = findLiving(me, npcWord);
      if (!npc || !(npc instanceof Npc)) return me.tell('這裡沒有這位師父。\n');
      if (!npc.master) return me.tell(`${npc.name}不會教人武功。\n`);
      if (!canLearnFrom(me, npc)) return me.tell(`${npc.name}說道：「你不是我的弟子，我不能教你。」\n`);
      if (!S.def(skill)) {
        const found = Object.entries(S.defs).find(([, d]) => d.name === skill);
        if (found) skill = found[0];
      }
      if (npc.master.teaches[skill] === undefined) return me.tell(`${npc.name}不會這門功夫。\n`);
      if (npc.isFighting() || npc.unconscious > 0) return me.tell(`${npc.name}現在沒空教你。\n`);
      const def = S.def(skill);
      if (def.family && def.family !== me.family) return me.tell('那是別派的功夫，你學不了。\n');
      const lim = teachLimit(me, npc, skill, w);
      let done = 0;
      for (let i = 0; i < times; i++) {
        const cur = me.skills[skill] || 0;
        if (cur >= lim) {
          me.tell(cur >= npc.master.teaches[skill] ? `${npc.name}的${def.name}你已經學到頭了。\n` : `以你目前的經驗，${def.name}最多只能學到 ${lim} 級。\n`);
          break;
        }
        if (def.type === 'special') {
          const pc = primaryCat(def, skill);
          if ((me.skills[pc] || 0) <= cur) {
            me.tell(`你的${S.name(pc)}火候不足，先把基本功打好再學${def.name}吧。\n`);
            break;
          }
        }
        if (me.pot < 1) {
          me.tell('你的潛能用完了，多去歷練一番吧。\n');
          break;
        }
        const cost = Math.max(5, 15 - Math.floor(me.attrs.int / 3));
        if (me.jing < cost) {
          me.tell('你精神不濟，學不進去了。休息一下或用 tuna 恢復精神。\n');
          break;
        }
        me.pot--;
        me.jing -= cost;
        S.improve(me, skill, me.attrs.int + w.rng.int(me.attrs.int) + 1);
        done++;
      }
      if (done) {
        me.tell(`你向${npc.name}請教了 ${done} 次「${def.name}」，耗費 ${done} 點潛能。\n`);
        me.room().broadcast(`${me.name}向${npc.name}請教了一些${def.name}的訣竅。\n`, me);
      }
    },
  },
  {
    name: 'practice', aliases: ['lian', '練'], usage: 'practice 〈技能類別〉 [次數]', help: '練習已激發的特殊功夫，需要基本功等級高於特殊功夫。消耗氣血與內力，不耗潛能。',
    fn(me, arg, w) {
      const S = w.d.skills;
      const [catArg, tArg] = arg.split(/\s+/);
      if (!catArg) return me.tell('用法：practice 〈技能類別〉，例如 practice sword\n');
      let cat = catArg;
      let sp = me.enabled[cat];
      if (!sp && S.def(cat)?.type === 'special') {
        sp = cat;
        cat = S.def(sp).cats.find((c) => me.enabled[c] === sp) || S.def(sp).cats[0];
        if (me.enabled[cat] !== sp) return me.tell(`你要先用 enable ${cat} ${sp} 激發這門功夫才能練習。\n`);
      }
      if (!sp) return me.tell(`你沒有激發任何${S.name(cat)}的特殊功夫。用 enable 查看。\n`);
      if (me.isFighting()) return me.tell('戰鬥中不能練功。\n');
      if (me.room().has('safe') && cat !== 'force') return me.tell('這裡不適合練武。\n');
      const times = Math.min(30, Math.max(1, Number(tArg) || 1));
      let done = 0;
      for (let i = 0; i < times; i++) {
        const cur = me.skills[sp] || 0;
        const basic = me.skills[S.def(sp).cats[0]] || 0;
        if (basic <= cur) {
          me.tell(`你的${S.name(S.def(sp).cats[0])}火候不足，${S.name(sp)}已經練不上去了。\n`);
          break;
        }
        if (cur >= S.cap(me)) {
          me.tell('以你目前的經驗，已經練不上去了。\n');
          break;
        }
        const hpCost = 10 + Math.floor(cur / 5);
        if (me.hp < hpCost + me.maxHp * 0.2) {
          me.tell('你已經練得筋疲力盡，休息一下吧。\n');
          break;
        }
        me.hp -= hpCost;
        if (me.neili >= 5) me.neili -= 5;
        S.improve(me, sp, Math.floor((me.attrs.con + me.attrs.dex) / 4) + w.rng.int(10) + 1);
        done++;
      }
      if (done) me.act(`${me.name}一招一式地演練起${S.name(sp)}。\n`, `你反覆演練了 ${done} 遍${S.name(sp)}。\n`);
    },
  },
  {
    name: 'study', aliases: ['du', '讀'], usage: 'study 〈書〉 [次數]', help: '研讀秘笈或書籍，耗費精神。除了識字課本外，都要先會讀書識字。',
    fn(me, arg, w) {
      const S = w.d.skills;
      const [word, tArg] = arg.split(/\s+(?=\d+$)/);
      const it = findIn(me.inv, word, (o) => o instanceof Item);
      if (!it) return me.tell('你身上沒有這本書。\n');
      if (!it.book) return me.tell(`${it.name}不是書。\n`);
      const { skill, max } = it.book;
      if (skill !== 'literate' && (me.skills.literate || 0) < 10) return me.tell('你識字不多，看不懂上面寫的東西。（先把讀書識字學到 10 級）\n');
      const times = Math.min(30, Math.max(1, Number(tArg) || 1));
      let done = 0;
      for (let i = 0; i < times; i++) {
        const cur = me.skills[skill] || 0;
        if (cur >= max) {
          me.tell(`這本書上的東西對你來說已經太淺了。\n`);
          break;
        }
        if (cur >= S.cap(me)) {
          me.tell('以你目前的經驗，還參悟不了更深的道理。\n');
          break;
        }
        if (me.jing < 15) {
          me.tell('你精神不濟，眼前的字都糊成一團了。\n');
          break;
        }
        me.jing -= 15;
        S.improve(me, skill, Math.floor(me.attrs.int / 2) + w.rng.int(Math.floor(me.attrs.int / 2) + 1) + 1);
        done++;
      }
      if (done) me.act(`${me.name}捧著${it.name}讀得津津有味。\n`, `你研讀了 ${done} 遍${it.name}。\n`);
    },
  },
  {
    name: 'enable', aliases: ['jifa', '激發'], usage: 'enable [類別] [特殊功夫|none]', help: '把特殊功夫激發為某類基本功的主技能。只輸入 enable 會列出目前狀況。',
    fn(me, arg, w) {
      const S = w.d.skills;
      const [cat, sp] = arg.split(/\s+/);
      if (!cat) {
        const cats = ['force', 'sword', 'unarmed', 'spells', 'dodge', 'parry'];
        let o = '目前激發的武功：\n';
        for (const c of cats) o += `  ${pad(S.name(c), 10)}${pad(`(${c})`, 12)}${me.enabled[c] ? `{HIC}${S.name(me.enabled[c])}{NOR}` : '—'}　有效等級 ${S.eff(me, c)}\n`;
        return me.tell(o);
      }
      if (!sp) return me.tell('用法：enable 〈類別〉 〈特殊功夫〉\n');
      if (sp === 'none') {
        delete me.enabled[cat];
        return me.tell(`你取消了${S.name(cat)}的激發。\n`);
      }
      const def = S.def(sp);
      if (!def || def.type !== 'special') return me.tell('沒有這門特殊功夫。\n');
      if (!me.skills[sp]) return me.tell(`你還不會${def.name}。\n`);
      if (!def.cats.includes(cat)) return me.tell(`${def.name}不能當作${S.name(cat)}使用。\n`);
      if (def.family && def.family !== me.family) return me.tell('那是你離開的門派的功夫，你已經無法運用自如了。\n');
      me.enabled[cat] = sp;
      me.tell(`你以${def.name}作為${S.name(cat)}的主技能。\n`);
    },
  },
  {
    name: 'perform', aliases: ['pfm', '絕招'], usage: 'perform 〈招式代號〉 [目標]', help: '施展絕招。輸入 perform 列出你會的絕招。',
    fn(me, arg, w) {
      const S = w.d.skills;
      const C = w.d.combat;
      const list = S.performsOf(me);
      const [key, ...rest] = arg.split(/\s+/);
      if (!key) {
        if (!list.length) return me.tell('你還沒有任何可以施展的絕招。（激發特殊功夫後才能用）\n');
        return me.tell('你可以施展的絕招：\n' + list.map((p) => {
          const left = S.cooldownLeft(me, p);
          return `  ${pad(`${p.cat}.${p.key}`, 22)}${pad(p.name, 10)}內力 ${pad(String(p.cost), 5)}需要${S.name(p.skill)} ${p.minLevel} 級　冷卻 ${S.cooldownRounds(p) * 2} 秒${left ? `{YEL}（還要 ${left} 秒）{NOR}` : ''}`;
        }).join('\n') + '\n');
      }
      const pf = list.find((p) => p.key === key || `${p.cat}.${p.key}` === key || p.name === key);
      if (!pf) return me.tell('你不會這個絕招。輸入 perform 查看清單。\n');
      if ((me.skills[pf.skill] || 0) < pf.minLevel) return me.tell(`你的${S.name(pf.skill)}還不到 ${pf.minLevel} 級，施展不出${pf.name}。\n`);
      if (me.neili < pf.cost) return me.tell(`你的內力不足以施展${pf.name}。\n`);
      const left = S.cooldownLeft(me, pf);
      if (left) return me.tell(`${pf.name}才剛用過，還要 ${left} 秒才能再施展。\n`);
      if (S.attackCat(me) !== pf.cat) {
        const need = { sword: '手持劍類兵器', unarmed: '空出雙手', spells: '空手或手持魔導杖，並激發魔導' };
        return me.tell(`施展${pf.name}要${need[pf.cat] || '使用適合的兵器'}。\n`);
      }
      let t = rest.length ? findLiving(me, rest.join(' ')) : me.targets[0];
      if (!t || t === me) return me.tell('你要對誰施展？\n');
      if (!me.targets.includes(t)) {
        const err = C.canAttack(me, t, 'kill');
        if (err) return me.tell(err + '\n');
        C.startFight(me, t, 'kill');
      }
      me.neili -= pf.cost;
      (me.cooldowns ||= {})[`${pf.cat}.${pf.key}`] = w.pulses + S.cooldownRounds(pf) * 8;
      const room = me.room();
      if (pf.kind === 'damage') {
        C.attack(me, t, { mult: pf.mult, tpl: pf.msg + '\n' });
      } else if (pf.kind === 'multi') {
        C.msg(room, pf.msg, me, t);
        for (let i = 0; i < pf.hits && t.env === room && !t.dead && t.unconscious <= 0; i++) C.attack(me, t);
      } else if (pf.kind === 'aoe') {
        C.msg(room, pf.msg, me, t);
        for (const x of [...me.targets]) if (x.env === room && !x.dead) C.attack(me, x, { mult: pf.mult });
      } else if (pf.kind === 'busy') {
        C.msg(room, pf.msg, me, t);
        const ap = C.attackPower(me, pf.cat);
        const dp = S.eff(t, 'dodge') * 2 + t.attrs.dex;
        if (w.rng.random() * (ap + dp) < ap) {
          t.busy += pf.rounds;
          C.msg(room, '{HIY}結果$n被制住，一時之間動彈不得！{NOR}', me, t);
        } else C.msg(room, '可是$n看破了這一招，及時避了開去。', me, t);
      }
    },
  },
  {
    name: 'enforce', aliases: ['jiali', '加力'], usage: 'enforce 〈數值〉', help: '每次命中額外消耗這麼多內力，增加同樣多的傷害。上限是內功有效等級的一半。',
    fn(me, arg, w) {
      const max = Math.floor(w.d.skills.eff(me, 'force') / 2);
      const n = Math.max(0, Math.min(max, Number(arg) || 0));
      me.enforce = n;
      me.tell(n ? `你決定每一擊都灌注 ${n} 點內力。（上限 ${max}）\n` : '你不再刻意運勁傷敵。\n');
    },
  },
  {
    name: 'dazuo', aliases: ['dz', '打坐'], usage: 'dazuo 〈氣血數值〉', help: '打坐把氣血轉成內力；內力滿溢時內力上限會提升，最多到內功有效等級×10。',
    fn(me, arg, w) {
      w.d.cultivate.dazuo(me, Number(arg));
    },
  },
  {
    name: 'tuna', aliases: ['吐納'], usage: 'tuna 〈內力數值〉', help: '用內力恢復精神。',
    fn(me, arg, w) {
      w.d.cultivate.tuna(me, Number(arg));
    },
  },
  {
    name: 'exert', aliases: ['yun', '運功'], usage: 'exert recover', help: '運功：recover 用內力療傷（耗費 20 + 內功有效等級÷2，戰鬥中使用會佔掉一回合）。',
    fn(me, arg, w) {
      if (arg === 'recover' || arg === '療傷' || !arg) return w.d.cultivate.recover(me);
      me.tell('目前只能 exert recover。\n');
    },
  },
  {
    name: 'breakthrough', aliases: ['突破'], help: '嘗試突破到下一個修真境界。輸入前請先查看條件（score 與 help realm）。',
    fn(me, arg, w) {
      w.d.cultivate.breakthrough(me);
    },
  },
  {
    name: 'bai', aliases: ['apprentice', '拜師'], usage: 'bai 〈師父〉', help: '拜師入門。每個門派由師兄收新人，掌門只收經驗夠的本門弟子。',
    fn(me, arg, w) {
      const npc = findLiving(me, arg);
      if (!npc || !(npc instanceof Npc) || !npc.master || npc.master.public) return me.tell('這裡沒有可以拜的師父。\n');
      const m = npc.master;
      const fam = FAMILIES[m.family];
      if (me.family && me.family !== m.family) return npc.say(`你已經是${FAMILIES[me.family].name}的人了，想改投本門，先叛師再說吧。`);
      if (me.master === npc.protoId) return me.tell(`你已經是${npc.name}的弟子了。\n`);
      if (me.family === m.family) {
        if (m.rank !== 2) return npc.say('你已經是本門弟子了，好好用功吧。');
        if (me.exp < (m.minExp || 0)) return npc.say(`你的歷練還不夠，等經驗到了 ${m.minExp} 再來找我吧。`);
        me.master = npc.protoId;
        me.act(`${me.name}跪下來向${npc.name}恭恭敬敬地磕了四個響頭。\n`, `你跪下來向${npc.name}恭恭敬敬地磕了四個響頭。\n`);
        npc.say(`好！從今天起，你就是我的親傳弟子了。`);
        return;
      }
      if (m.rank === 2) return npc.say(`本座不收來歷不明的人。先拜入${fam.name}，跟著師兄們打好根基吧。`);
      if (me.exp >= (m.joinMaxExp ?? Infinity)) return npc.say('你的武功路數已經定型，本門教不了你了。');
      me.family = m.family;
      me.master = npc.protoId;
      me.contrib = 0;
      me.act(`${me.name}跪下來向${npc.name}恭恭敬敬地磕了四個響頭，拜入${fam.name}。\n`, `你跪下來向${npc.name}恭恭敬敬地磕了四個響頭。\n`);
      npc.say(`好，從今以後你就是${fam.name}的弟子了。輸入 skills ${npc.engName.toLowerCase() || '師父'} 看看我能教你什麼。`);
      w.d.channel.system(`{HIC}【江湖】${me.name}拜入了${fam.name}。{NOR}`);
      w.d.quest?.onJoin(me);
      w.d.guide?.hint(me, 'family');
    },
  },
  {
    name: 'betray', aliases: ['叛師'], usage: 'betray yes', help: '叛出師門。之後別派師父會保留 20×叛師次數 級的武功不教你，原門派的特殊功夫也無法再激發。',
    fn(me, arg, w) {
      if (!me.family) return me.tell('你沒有門派可叛。\n');
      if (arg !== 'yes') return me.tell(`叛出${FAMILIES[me.family].name}的後果很嚴重，確定的話請輸入 betray yes。\n`);
      const old = me.family;
      for (const [cat, sp] of Object.entries(me.enabled)) if (w.d.skills.def(sp)?.family === old) delete me.enabled[cat];
      me.family = null;
      me.master = null;
      me.contrib = 0;
      me.betrayals++;
      me.quests.sect = null;
      me.tell(`{HIR}你叛出了${FAMILIES[old].name}。從此江湖上又多了一個叛徒。{NOR}\n`);
      w.d.channel.rumor(`聽說${me.name}叛出了${FAMILIES[old].name}。`);
    },
  },
  {
    name: 'fight', aliases: ['切磋', 'spar'], usage: 'fight [對象]', help: '切磋武藝，任一方氣血低於一半就停手。對玩家要雙方都輸入 fight 才會開始。不指定對象時自動挑附近的怪物。郭靖、蕭峰、令狐沖這些正義人物也願意指點你：他們會配合你的實力出手，打完傳授心得（help spar）。',
    fn(me, arg, w) {
      const t = arg ? findLiving(me, arg) : w.d.combat.autoTarget(me);
      if (!t) return me.tell('這裡沒有這個人。\n');
      // 正義人物：在清靜之地也能請教，對方會配合你的實力出手
      if (t instanceof Npc && t.has('spar')) {
        const why = w.d.combat.sparCheck(me, t);
        if (why) return me.tell(why + '\n');
        return w.d.combat.beginSpar(me, t);
      }
      const err = w.d.combat.canAttack(me, t, 'fight');
      if (err) return me.tell(err + '\n');
      if (t instanceof Player && t.fightRequest !== me) {
        me.fightRequest = t;
        me.tell(`你向${t.name}提出切磋的邀請。\n`);
        t.tell(`{HIY}${me.name}想和你切磋武藝，同意的話請輸入 fight ${me.id}。{NOR}\n`);
        return;
      }
      if (t instanceof Npc && t.has('shopkeeper')) return t.say('我只是做生意的，不跟人動手。');
      t.fightRequest = null;
      me.act(`${me.name}對著${t.name}抱拳說道：「請指教！」\n`, `你對著${t.name}抱拳說道：「請指教！」\n`);
      w.d.combat.startFight(me, t, 'fight');
    },
  },
  {
    name: 'kill', aliases: ['k', '殺'], usage: 'kill [對象]', help: '和對方以命相搏，直到一方倒下。不指定對象時，自動挑正在打你的、主動攻擊的或附近的一般怪物。',
    fn(me, arg, w) {
      const t = arg ? findLiving(me, arg) : w.d.combat.autoTarget(me);
      if (!t) return me.tell('這裡沒有這個人。\n');
      const err = w.d.combat.canAttack(me, t, 'kill');
      if (err) return me.tell(err + '\n');
      w.d.combat.msg(me.room(), '{HIR}$N對著$n喝道：「納命來！」{NOR}', me, t);
      w.d.combat.startFight(me, t, 'kill');
    },
  },
  {
    name: 'hit', aliases: ['偷襲'], usage: 'hit [對象]', help: '趁對方不備搶先出手，然後以命相搏。',
    fn(me, arg, w) {
      const t = arg ? findLiving(me, arg) : w.d.combat.autoTarget(me);
      if (!t) return me.tell('這裡沒有這個人。\n');
      const err = w.d.combat.canAttack(me, t, 'kill');
      if (err) return me.tell(err + '\n');
      w.d.combat.startFight(me, t, 'kill');
      w.d.combat.attack(me, t);
      me.busy = 1;
    },
  },
  {
    name: 'flee', aliases: ['escape', '逃跑'], help: '從戰鬥中逃跑到隨機的出口。set wimpy 〈百分比〉 可以在氣血過低時自動逃跑。',
    fn(me, arg, w) {
      if (!me.isFighting()) return me.tell('你又沒在打架，跑什麼？\n');
      w.d.combat.flee(me);
    },
  },
  {
    name: 'defend', aliases: ['guard', '防禦'], help: '架起防禦兩回合：受到的傷害減半、招架機率加倍。對付首領蓄力的大招特別有用。',
    fn(me, arg, w) {
      if (!me.isFighting()) return me.tell('你又沒在打架。\n');
      me.guard = 2;
      me.act(`${me.name}沉腰立馬，架起了防禦的架勢。\n`, '{HIC}你沉腰立馬，全神貫注地防禦。（兩回合內受到的傷害減半）{NOR}\n');
    },
  },
  {
    name: 'consider', aliases: ['con', '估量'], free: true, usage: 'consider 〈對象〉', help: '估量對方的實力。',
    fn(me, arg, w) {
      const t = findLiving(me, arg);
      if (!t || t === me) return me.tell('這裡沒有這個人。\n');
      w.d.combat.consider(me, t);
    },
  },
];

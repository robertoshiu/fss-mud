// 武功與戰鬥指令：skills learn practice study enable perform enforce dazuo tuna exert bai betray breakthrough fight kill hit flee consider。

import { Item, Npc, Player } from '../entity.js';
import { findIn, findLiving } from '../parser.js';
import { pad } from '../text.js';
import { FAMILIES, EXTRA_SECT_WORLDS, SECT_TOTAL_SLOTS, sectLimit } from '../realms.js';
import { NPC_ARTS } from '../content/related-arts.js';
import { SECT_ITEMS } from '../content/sect-items.js';

// 師門貢獻的實際用途：二階掌門收徒門檻、貢獻兌換與專屬稱號。
export const SECT_CONTRIB = Object.freeze({ rank2: 20, manual: 12, token: 8, comet: 6, title: 30 });

function familyItemId(w, family, kind) {
  const fam = FAMILIES[family];
  if (!fam) return null;
  const zoneId = (fam.home || '').split('/')[0];
  const prefix = `${zoneId}/${family}-`;
  const items = Object.entries(SECT_ITEMS).filter(([id]) => id.startsWith(prefix));
  if (kind === 'manual') {
    const forceBook = items.find(([, d]) => d.type === 'book' && d.book?.skill === fam.force);
    if (forceBook) return forceBook[0];
    const anyBook = items.find(([, d]) => d.type === 'book');
    if (anyBook) return anyBook[0];
    // 少數舊派沒有自己的內功秘笈：找一門本派 special 的書（若日後補上）。
    for (const [id, d] of Object.entries(SECT_ITEMS)) {
      if (d.type !== 'book') continue;
      const sk = w.d.skills.def(d.book?.skill);
      if (sk && (sk.family === family || sk.school === family)) return id;
    }
    return null;
  }
  if (kind === 'token') {
    const tok = items.find(([, d]) => d.type === 'misc' && /token|徽|令|印|牌|佛珠|布袋|玉符|玉佩/.test(`${d.name} ${d.ids?.[0] || ''}`));
    return tok?.[0] || items.find(([, d]) => d.type === 'misc')?.[0] || null;
  }
  return null;
}

function contribTitle(family) {
  return `${FAMILIES[family]?.name || family}薪火傳人`;
}

function primaryCat(def, id) {
  return def?.cats ? def.cats[0] : id;
}

function canLearnFrom(me, npc) {
  const m = npc.master;
  if (!m) return false;
  if (m.public) return true;
  const sect = me.sectForFamily(m.family);
  if (!sect) return false;
  return m.rank === 1 || sect.master === npc.protoId || me.master === npc.protoId;
}

function teachLimit(me, npc, skill, w) {
  const m = npc.master;
  let lim = Math.min(m.teaches[skill], w.d.skills.cap(me));
  const def = w.d.skills.def(skill);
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
    const used = S.enabledAs(l, k).map((c) => S.name(c));
    return `  ${pad(S.name(k), 12)}${pad(`(${k})`, 18)}${pad(`${lv} 級`, 8)}${pad(`${pct}%`, 6)}${used.length ? `{HIC}← 激發為${used.join('、')}{NOR}` : ''}`;
  };
  let o = `${l === me ? '你' : l.name}的武功（技能上限 ${S.cap(l)} 級）：\n`;
  if (basics.length) o += '{HIY}〔基本功夫〕{NOR}\n' + basics.map(row).join('\n') + '\n';
  if (specials.length) o += '{HIY}〔特殊功夫〕{NOR}\n' + specials.map(row).join('\n') + '\n';
  return o;
}

export default [
  {
    name: 'skills', aliases: ['sk', '武功'], free: true, usage: 'skills [師父或相關人士]', help: '查看自己的武功，在師父面前查看他能教什麼，或查看相關人士會哪些武功。',
    fn(me, arg, w) {
      if (!arg) return me.tell(skillList(me, me, w));
      const t = findLiving(me, arg);
      if (!t) return me.tell('這裡沒有這個人。\n');
      if (t instanceof Npc) {
        if (t.master) {
          const S = w.d.skills;
          let o = `${t.name}可以傳授的武功${t.master.public ? '' : `（${FAMILIES[t.master.family]?.name}）`}：\n`;
          for (const [k, lim] of Object.entries(t.master.teaches)) o += `  ${pad(S.name(k), 12)}${pad(`(${k})`, 18)}最高 ${lim} 級\n`;
          o += canLearnFrom(me, t) ? '{HIG}你可以向他學習。（learn 〈師父〉 〈技能〉 [次數]）{NOR}\n' : '你目前沒辦法向他學習，要先拜師（bai）。\n';
          return me.tell(o);
        }
        // 相關人士（不是入門師父、但依原作設定會本派／家傳武功）可以查看他會哪些武功。
        if (Object.prototype.hasOwnProperty.call(NPC_ARTS, t.protoId)) return me.tell(skillList(me, t, w));
        return me.tell('你看不出對方的武功底細。\n');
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
      if (def.family && !me.hasFamily(def.family)) return me.tell('那是別派的功夫，你學不了。\n');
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
        const cost = Math.max(5, 15 - Math.floor(me.attr('int') / 3));
        if (me.jing < cost) {
          me.tell('你精神不濟，學不進去了。休息一下或用 tuna 恢復精神。\n');
          break;
        }
        me.pot--;
        me.jing -= cost;
        S.improve(me, skill, (me.attr('int') + w.rng.int(me.attr('int')) + 1) * S.LEARN_MULT);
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
        cat = S.def(sp).cats.find((c) => S.isEnabled(me, c, sp)) || S.def(sp).cats[0];
        if (!S.isEnabled(me, cat, sp)) return me.tell(`你要先用 enable ${cat} ${sp} 激發這門功夫才能練習。\n`);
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
        S.improve(me, sp, (Math.floor((me.attr('con') + me.attr('dex')) / 4) + w.rng.int(10) + 1) * S.LEARN_MULT);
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
        const sd = S.def(skill);
        if (sd?.type === 'special' && (me.skills[sd.cats[0]] || 0) <= cur) {
          me.tell(`你的${S.name(sd.cats[0])}火候不足，還看不懂${sd.name}更深的地方。先把基本功打好吧。\n`);
          break;
        }
        if (me.jing < 15) {
          me.tell('你精神不濟，眼前的字都糊成一團了。\n');
          break;
        }
        me.jing -= 15;
        S.improve(me, skill, (Math.floor(me.attr('int') / 2) + w.rng.int(Math.floor(me.attr('int') / 2) + 1) + 1) * S.LEARN_MULT);
        done++;
      }
      if (done) me.act(`${me.name}捧著${it.name}讀得津津有味。\n`, `你研讀了 ${done} 遍${it.name}。\n`);
    },
  },
  {
    name: 'enable', aliases: ['jifa', '激發'], usage: 'enable [類別] [特殊功夫] [off]｜enable 〈類別〉 none', help: '激發特殊功夫。內功、拳腳、兵器、招架、輕功同一類都可以同時激發好幾門（不分門派）。招架、輕功激發多門時成功率加總（例如 30%＋20%＋15%＝65%，每層上限對同等級對手 85%，對手每高 1 級 −3%、每低 1 級 +3%），成功後依各門成功率高低抽一門應對；內功激發多門時，內力上限、打坐、突破的加成以最好的那門為主，再乘上次高兩門依等級比例的加乘；激發某門派的內功，同門派的攻擊、招架、輕功成功率提升 30%～45%。enable 〈類別〉 〈功夫〉 off 取消其中一門，enable 〈類別〉 none 全部取消。只輸入 enable 會列出目前狀況。',
    fn(me, arg, w) {
      const S = w.d.skills;
      const [cat, sp, off] = arg.split(/\s+/);
      if (!cat) {
        const cats = [...new Set(['force', 'sword', 'unarmed', 'spells', 'dodge', 'parry', ...Object.keys(me.enabled), ...Object.keys(me.enabledSet || {})])];
        let o = '目前激發的武功（招架、輕功激發多門時成功率加總；內功加成同門派的攻擊、招架、輕功）：\n';
        for (const c of cats) {
          const L = S.list(me, c);
          const show = (x) => {
            const boost = S.forceBoost(me, x) - 1;
            const sc = c === 'force' ? S.forceSchoolName(x) : null;
            return `${S.name(x)} ${me.skills[x] || 0}${sc ? `（加成${sc} +${Math.round(S.forceBonusOf(me, x) * 100)}%）` : boost > 0 ? `（內功 +${Math.round(boost * 100)}%）` : ''}`;
          };
          o += `  ${pad(S.name(c), 10)}${pad(`(${c})`, 12)}${L.length ? `{HIC}${L.map(show).join('、')}{NOR}` : '—'}　有效等級 ${S.eff(me, c)}\n`;
          if (c === 'force' && L.length > 1) o += `  ${pad('', 22)}{HIY}多門內功加乘 ×${S.forceSynergy(me).toFixed(2)}{NOR}（內力上限、打坐、突破）\n`;
        }
        return me.tell(o);
      }
      if (!sp) return me.tell('用法：enable 〈類別〉 〈特殊功夫〉\n');
      if (sp === 'none') {
        S.enableRemove(me, cat);
        return me.tell(`你取消了${S.name(cat)}的全部激發。\n`);
      }
      const def = S.def(sp);
      if (!def || def.type !== 'special') return me.tell('沒有這門特殊功夫。\n');
      if (off === 'off' || off === 'none') {
        if (!S.isEnabled(me, cat, sp)) return me.tell(`${def.name}沒有激發在${S.name(cat)}。\n`);
        S.enableRemove(me, cat, sp);
        return me.tell(`你不再以${def.name}作為${S.name(cat)}。\n`);
      }
      if (!me.skills[sp]) return me.tell(`你還不會${def.name}。\n`);
      if (!def.cats.includes(cat)) return me.tell(`${def.name}不能當作${S.name(cat)}使用。\n`);
      if (S.isEnabled(me, cat, sp)) return me.tell(`${def.name}已經激發在${S.name(cat)}了。\n`);
      S.enableAdd(me, cat, sp);
      const L = S.list(me, cat);
      let o;
      if (L.length === 1) o = `你以${def.name}作為${S.name(cat)}的主技能。`;
      else if (cat === 'force') o = `你把${def.name}也激發為${S.name(cat)}：現在同時運起${L.map((x) => S.name(x)).join('、')}（有效等級以最高的${S.name(me.enabled[cat])}計），內力上限、打坐、突破的加成 ×${S.forceSynergy(me).toFixed(2)}。`;
      else if (cat === 'dodge' || cat === 'parry') o = `你把${def.name}也激發為${S.name(cat)}：${L.map((x) => S.name(x)).join('、')}的成功率加總，成功時依各門成功率高低抽一門應對（有效等級以最高的${S.name(me.enabled[cat])}計）。`;
      else o = `你把${def.name}也激發為${S.name(cat)}：現在${L.map((x) => S.name(x)).join('、')}會隨機使出（有效等級以最高的${S.name(me.enabled[cat])}計）。`;
      if (cat === 'force' && S.forceSchoolName(sp)) o += `{HIC}${S.forceSchoolName(sp)}的攻擊、招架、輕功成功率提升 ${Math.round(S.forceBonusOf(me, sp) * 100)}%。{NOR}`;
      me.tell(o + '\n');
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
        const guide = S.performGuide(me);
        const ready = list.filter((p) => (me.skills[p.skill] || 0) >= p.minLevel);
        let o = '';
        if (ready.length) {
          o += '{HIG}可以施展的絕招：{NOR}\n' + ready.map((p) => {
            const left = S.cooldownLeft(me, p);
            return `  ${pad(p.displayKey || `${p.cat}.${p.key}`, 30)}${pad(p.name, 12)}內力 ${pad(String(p.cost), 5)}冷卻 ${S.cooldownRounds(p) * 2} 秒${left ? `{YEL}（還要 ${left} 秒）{NOR}` : ''}`;
          }).join('\n') + '\n';
        }
        const locked = guide.filter((g) => g.state !== 'ok');
        if (locked.length) o += '{YEL}還沒練成的絕招：{NOR}\n' + locked.map((g) => `  ${pad(g.name, 10)}（${g.skillName}）${g.need}`).join('\n') + '\n';
        if (!o) {
          o = me.sectList().length
            ? '你學的功夫裡還沒有帶絕招的。向師父打聽本門的特殊功夫（ask 師父 about 武功），learn 學會，練到指定等級就能施展。\n'
            : '絕招來自門派的特殊功夫：先拜師（help family），向師父 learn 特殊功夫，練到指定等級就能在戰鬥中用 perform 施展。詳見 help perform。\n';
        }
        return me.tell(o);
      }
      // 先找唯一代號（類別.武功.代號）／顯示代號／招式名稱；舊的類別.代號在撞號時取最後學的那一門，
      // 不再固定拿到清單中間的前一門武功。
      const exact = list.find((p) => p.displayKey === key || p.id === key || p.name === key);
      const legacy = exact || list.filter((p) => p.legacyKey === key || `${p.cat}.${p.key}` === key || p.key === key).at(-1);
      const pf = legacy;
      if (!pf) {
        const g = S.performGuide(me).find((x) => x.key === key || `${x.cat}.${x.key}` === key || `${x.cat}.${x.skill}.${x.key}` === key || x.name === key);
        return me.tell(g ? `你還施展不出${g.name}：${g.need}。\n` : '你不會這個絕招。輸入 perform 查看清單。\n');
      }
      if ((me.skills[pf.skill] || 0) < pf.minLevel) return me.tell(`你的${S.name(pf.skill)}還不到 ${pf.minLevel} 級，施展不出${pf.name}。\n`);
      if (me.neili < pf.cost) return me.tell(`你的內力不足以施展${pf.name}。\n`);
      const left = S.cooldownLeft(me, pf);
      if (left) return me.tell(`${pf.name}才剛用過，還要 ${left} 秒才能再施展。\n`);
      if (!S.attackCats(me).includes(pf.cat)) {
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
      (me.cooldowns ||= {})[S.performId(pf)] = w.pulses + S.cooldownRounds(pf) * 8;
      const room = me.room();
      // 拿著兵器施展拳腳絕招：這一招是空手打的，不算兵器傷害
      const bare = pf.cat === 'unarmed' && me.weapons().length > 0;
      const wv = { w: bare ? '雙手' : C.pickHand(me, { cat: pf.cat })?.name || '雙手' };
      if (pf.kind === 'damage') {
        C.attack(me, t, { mult: pf.mult, tpl: pf.msg + '\n', special: pf.name, skill: pf.skill, cat: pf.cat, bare });
      } else if (pf.kind === 'multi') {
        C.msg(room, pf.msg, me, t, wv);
        for (let i = 0; i < pf.hits && t.env === room && !t.dead && t.unconscious <= 0; i++) C.attack(me, t, { special: pf.name, skill: pf.skill, cat: pf.cat, bare });
      } else if (pf.kind === 'aoe') {
        C.msg(room, pf.msg, me, t, wv);
        for (const x of [...me.targets]) if (x.env === room && !x.dead) C.attack(me, x, { mult: pf.mult, special: pf.name, skill: pf.skill, cat: pf.cat, bare });
      } else if (pf.kind === 'busy') {
        C.msg(room, pf.msg, me, t, wv);
        // 同門派的內功加成這一招的成功率
        const ap = C.attackPower(me, pf.cat) * S.forceBoost(me, pf.skill);
        const dp = S.eff(t, 'dodge') * 2 + t.attr('dex');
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
    name: 'dazuo', aliases: ['dz', '打坐'], usage: 'dazuo 〈氣血數值〉', help: '打坐把氣血轉成內力；內力滿溢時內力上限會提升（每次提升的量是原本的兩倍），最多到內功有效等級×20。',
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
    name: 'contribute', aliases: ['contrib', 'gongxian', '貢獻', '奉獻'], free: true, usage: 'contribute｜contribute exchange [秘笈|信物|碎晶|稱號]', help: '查看師門貢獻的用途；在本門師父面前可用貢獻兌換本派秘笈（12）、信物（8）、彗星碎晶（6）或專屬稱號（30）。師門貢獻達 20 也是拜二階掌門的門檻。',
    fn(me, arg, w) {
      const sects = me.sectList?.() || [];
      if (!sects.length) return me.tell('你還沒有拜入任何師門，沒有師門貢獻。先到各地找師父 bai 入門吧。\n');
      const raw = String(arg || '').trim();
      const words = raw.split(/\s+/).filter(Boolean);
      const verb = words[0] || '';
      if (!['exchange', '換', '兌換', '兑換', 'list', '清單', '目錄'].includes(verb)) {
        let o = '{HIY}◎ 師門貢獻 ◎{NOR}\n';
        for (const s of sects) {
          const fam = FAMILIES[s.family];
          const rank2 = [...w.protos.values()].find((p) => p.master?.family === s.family && p.master.rank === 2 && !p.master.public);
          const need = rank2?.master.minContrib || SECT_CONTRIB.rank2;
          o += `  ${fam?.name || s.family}（${s.region}）：${s.contrib} 點${rank2 ? `（二階掌門${rank2.name}門檻 ${need} 點${s.contrib >= need ? '，已達標' : ''}）` : ''}\n`;
        }
        o += '\n用途：\n';
        o += `  ・二階掌門收徒：師門貢獻達 ${SECT_CONTRIB.rank2} 點，且經驗足夠，即可 bai 本派掌門成為親傳弟子，解鎖掌門的高階武功。\n`;
        o += `  ・在本門師父面前 contribute exchange：本派秘笈 ${SECT_CONTRIB.manual} 點、本派信物 ${SECT_CONTRIB.token} 點、彗星碎晶 ${SECT_CONTRIB.comet} 點、專屬稱號 ${SECT_CONTRIB.title} 點。\n`;
        o += '  ・contribute exchange 看本門可兌換的清單；contribute exchange manual 換秘笈（也可打 秘笈／信物／碎晶／稱號）。\n';
        return me.tell(o);
      }
      const npc = me.room()?.livings().find((l) => l instanceof Npc && l.master && !l.master.public && me.sectForFamily(l.master.family));
      if (!npc) return me.tell('兌換師門貢獻要站在本門師父面前（先到本派師父的房間）。\n');
      const family = npc.master.family;
      const fam = FAMILIES[family];
      const mem = me.sectForFamily(family);
      if (!mem) return me.tell('你不是本門弟子，不能兌換本門的東西。\n');
      const manualId = familyItemId(w, family, 'manual');
      const tokenId = familyItemId(w, family, 'token');
      const cometId = 'common/comet-crystal';
      const title = contribTitle(family);
      const catalog = [];
      if (manualId) catalog.push({ key: 'manual', label: '本派秘笈', names: ['manual', 'book', '秘笈', '書', '書冊'], item: manualId, cost: SECT_CONTRIB.manual, name: SECT_ITEMS[manualId]?.name || w.protos.get(manualId)?.name || manualId });
      if (tokenId) catalog.push({ key: 'token', label: '本派信物', names: ['token', '信物', '令牌', '令'], item: tokenId, cost: SECT_CONTRIB.token, name: SECT_ITEMS[tokenId]?.name || w.protos.get(tokenId)?.name || tokenId });
      catalog.push({ key: 'comet', label: '彗星碎晶', names: ['comet', 'crystal', '彗星碎晶', '碎晶', '星晶'], item: cometId, cost: SECT_CONTRIB.comet, name: w.protos.get(cometId)?.name || '彗星碎晶' });
      if (!me.titles?.includes(title)) catalog.push({ key: 'title', label: '專屬稱號', names: ['title', '稱號', '薪火', '傳人'], item: null, cost: SECT_CONTRIB.title, name: title });

      const word = words.slice(1).join(' ').trim();
      if (!word) {
        let o = `{HIY}${fam?.name || family}師門貢獻：${mem.contrib} 點{NOR}\n`;
        for (const e of catalog) o += `  ${pad(e.label, 10)}${pad(e.name, 18)}需要 ${pad(String(e.cost), 3)} 點${mem.contrib >= e.cost ? '' : '（貢獻不足）'}\n`;
        o += '用法：contribute exchange 〈項目〉（例如 contribute exchange manual、contribute exchange 稱號）。\n';
        return me.tell(o);
      }
      const entry = catalog.find((e) => e.names.some((n) => n.toLowerCase() === word.toLowerCase() || word.includes(n)));
      if (!entry) return me.tell(`本門沒有「${word}」可以兌換。可用：${catalog.map((e) => `${e.label}(${e.names[0]})`).join('、')}。\n`);
      if (mem.contrib < entry.cost) return me.tell(`你的${fam?.name || family}師門貢獻只有 ${mem.contrib} 點，兌換${entry.label}需要 ${entry.cost} 點。多接師門任務、向本門出力吧。\n`);
      if (!me.addSectContrib(family, -entry.cost)) return me.tell('兌換失敗：找不到你的師門紀錄。\n');
      if (entry.key === 'title') {
        me.titles ||= [];
        me.titles.push(title);
        me.title = title;
        me.tell(`{HIG}你以 ${entry.cost} 點師門貢獻換得${fam?.name || family}專屬稱號「${title}」。{NOR}\n`);
      } else {
        if (entry.item && w.protos.has(entry.item)) w.clone(entry.item).moveTo(me);
        me.tell(`{HIG}你以 ${entry.cost} 點師門貢獻兌換了${entry.name}，剩下的貢獻為 ${me.sectForFamily(family)?.contrib || 0} 點。{NOR}\n`);
      }
    },
  },
  {
    name: 'bai', aliases: ['apprentice', '拜師'], usage: 'bai 〈師父〉', help: `拜師入門。每個區域通常只能拜一位師父（星團四選一、各異界多選一）；但${EXTRA_SECT_WORLDS.join('、')}門派規模較大，各可多拜一位（每區最多兩位）。不同區域可以同時拜師，最多同時保有 ${SECT_TOTAL_SLOTS} 門師門。入門師父收新人（不限經驗，叛師過的人也收），掌門只收經驗夠、師門貢獻足的本門弟子。`,
    fn(me, arg, w) {
      const npc = findLiving(me, arg);
      if (!npc || !(npc instanceof Npc) || !npc.master || npc.master.public) return me.tell('這裡沒有可以拜的師父。\n');
      const m = npc.master;
      const fam = FAMILIES[m.family];
      if (!fam) return me.tell('這個門派目前無法拜入。\n');
      const region = fam.world || '星團';
      me.ensureSects();
      const mine = me.sectsInRegion(region);
      const cur = mine.find((s) => s.family === m.family);
      if (cur) {
        if (cur.master === npc.protoId) return me.tell(`你已經是${npc.name}的弟子了。\n`);
        if (m.rank !== 2) return npc.say('你已經是本門弟子了，好好用功吧。');
        if (me.exp < (m.minExp || 0)) return npc.say(`你的歷練還不夠，等經驗到了 ${m.minExp} 再來找我吧。`);
        const needContrib = m.minContrib ?? (m.rank === 2 ? SECT_CONTRIB.rank2 : 0);
        if (needContrib && (cur.contrib || 0) < needContrib) return npc.say(`你的師門貢獻還不夠（目前 ${cur.contrib || 0}／${needContrib}）。多接師門任務、向本門出力，再來找我吧。`);
        me.setSect(region, m.family, npc.protoId, cur.contrib);
        me.act(`${me.name}跪下來向${npc.name}恭恭敬敬地磕了四個響頭。\n`, `你跪下來向${npc.name}恭恭敬敬地磕了四個響頭。\n`);
        npc.say(`好！從今天起，你就是我的親傳弟子了。`);
        return;
      }
      const limit = sectLimit(region);
      if (mine.length >= limit) {
        const curNames = mine.map((s) => FAMILIES[s.family]?.name || s.family).join('、');
        if (limit <= 1) return npc.say(`你在${region}已經拜入${curNames}了，同一區域只能拜一位師父。想改投本門，先叛出${curNames}（betray ${region} yes）再說吧。`);
        return npc.say(`你在${region}已經拜入${curNames}了，這個世界最多可同時拜 ${limit} 個師門。想改投本門，先叛出其中一門（betray 門派名 yes）或整區（betray ${region} yes）再說吧。`);
      }
      if (m.rank === 2) return npc.say(`本座不收來歷不明的人。先拜入${fam.name}，跟著師兄們打好根基吧。`);
      me.setSect(region, m.family, npc.protoId, 0);
      me.act(`${me.name}跪下來向${npc.name}恭恭敬敬地磕了四個響頭，拜入${fam.name}。\n`, `你跪下來向${npc.name}恭恭敬敬地磕了四個響頭。\n`);
      const extraText = w.ed.extraSectWorlds.includes(region)
        ? (mine.length + 1 < limit ? `你在${region}可拜 ${limit} 個師門，還可以再拜一位；` : `你在${region}已拜滿 ${limit} 位師門；`)
        : '每個區域一位；';
      npc.say(`好，從今以後你就是${fam.name}的弟子了。${extraText}不同區域可以同時拜師，最多同時保有 ${w.ed.totalSlots} 門師門；輸入 skills ${npc.engName.toLowerCase() || '師父'} 看看我能教你什麼。`);
      w.d.channel.system(`{HIC}【江湖】${me.name}拜入了${fam.name}。{NOR}`);
      w.d.quest?.onJoin(me);
      w.d.guide?.hint(me, 'family');
    },
  },
  {
    name: 'betray', aliases: ['叛師'], usage: 'betray [世界|門派] yes', help: '叛出師門。betray yes 叛出所有門派；betray 俠客古道 yes 叛出該世界所有師門（風雲城等可拜兩位時會一起叛出）；betray 華山派 yes 只叛出那一門。原門派學到的武功與絕招全部保留、照樣能用；之後可以改投別派或回頭重新拜入。',
    fn(me, arg, w) {
      me.ensureSects();
      const list = me.sectList();
      if (!list.length) return me.tell('你沒有門派可叛。\n');
      const raw = String(arg || '').trim();
      const show = () => list.map((s) => `${FAMILIES[s.family]?.name || s.family}（${s.region}）`).join('、');
      if (!raw) return me.tell(`你目前的師門：${show()}。\n叛出全部：betray yes；只叛出某個區域或門派：betray 〈世界或門派〉 yes。\n`);
      if (/^(?:all|全部)$/i.test(raw)) return me.tell(`叛出全部師門（${show()}）的後果很嚴重，確定的話請輸入 betray ${raw} yes（或 betray yes）。\n`);
      const all = /^(?:yes|(?:all|全部)\s+yes)$/i.test(raw);
      let targets = list;
      let word = '';
      if (!all) {
        word = raw.replace(/\s*yes\s*$/i, '').trim();
        // 先找完全符合的門派（id／名稱），再找完全符合的世界（該世界可能有多門）。
        const byFamily = list.filter((s) => s.family === word || FAMILIES[s.family]?.name === word);
        const byRegion = list.filter((s) => s.region === word);
        let matched = byFamily.length ? byFamily : byRegion;
        if (!matched.length) matched = list.filter((s) => s.region.includes(word) || s.family.includes(word) || (FAMILIES[s.family]?.name || '').includes(word));
        if (!matched.length) return me.tell(`你沒有拜入「${word}」。目前師門：${show()}。\n`);
        if (matched.length > 1 && new Set(matched.map((s) => s.region)).size > 1) {
          return me.tell(`「${word}」對應到多個師門：${matched.map((s) => `${s.region}・${FAMILIES[s.family]?.name || s.family}`).join('、')}；請用世界名指定（betray 世界名 yes）。\n`);
        }
        targets = matched;
        if (!/\byes$/i.test(raw)) return me.tell(`叛出${targets.map((s) => `${s.region}・${FAMILIES[s.family]?.name || s.family}`).join('、')}的後果很嚴重，確定的話請輸入 betray ${word} yes。\n`);
      }
      const oldFamilies = new Set(targets.map((s) => s.family));
      const oldNames = targets.map((s) => FAMILIES[s.family]?.name || s.family);
      for (const t of targets) me.removeSect(t.family);
      const sectMap = w.d.quest?.ensureSects?.(me);
      if (sectMap) {
        const clearAll = !me.sectList().length;
        for (const [fam, sq] of Object.entries(sectMap)) {
          if (clearAll || oldFamilies.has(sq?.family || fam)) {
            w.d.quest.dropSectErrandItems(me, sq);
            delete sectMap[fam];
          }
        }
        w.d.quest.syncPrimarySect(me);
      } else if (!me.sectList().length || (me.quests.sect && oldFamilies.has(me.quests.sect.family))) {
        w.d.quest?.dropSectErrandItems(me);
        me.quests.sect = null;
      }
      me.betrayals++;
      me.tell(`{HIR}你叛出了${oldNames.join('、')}。從此江湖上又多了一個叛徒。{NOR}\n`);
      me.tell(`{YEL}${oldNames.join('、')}的武功你照樣會、照樣能激發與施展絕招。你可以改投其他門派，或回頭重新拜入（bai 〈師父〉）。${w.d.require.familyHowTo(me)}{NOR}\n`);
      w.d.channel.rumor(`聽說${me.name}叛出了${oldNames.join('、')}。`);
    },
  },
  {
    name: 'fight', aliases: ['切磋', 'spar', 'duel', '決鬥', '公證決鬥'], usage: 'fight [對象]', help: '切磋武藝，任一方氣血低於一半就停手。對玩家要雙方都輸入 fight 才會開始。不指定對象時自動挑附近的怪物。郭靖、蕭峰、令狐沖這些正義人物也願意指點你：他們會配合你的實力出手，打完傳授心得（help spar）。別名 duel／決鬥＝公開切磋，不觸發通緝。',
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
      if (t instanceof Player && w.d.security?.ignores(t, me)) return me.tell(`${t.name}不想理會你。\n`);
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
      if (!t) return me.tell(arg ? '這裡沒有這個人。\n' : '這裡沒有可以打的對手。（hunt 找練功地點，hunt go 直接過去開打）\n');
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
      if (!t) return me.tell(arg ? '這裡沒有這個人。\n' : '這裡沒有可以打的對手。（hunt 找練功地點，hunt go 直接過去開打）\n');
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
    name: 'inspect', aliases: ['查看', 'chakan'], free: true, usage: 'inspect [模擬玩家]｜inspect list', help: '查看模擬玩家的完整狀態（等級、氣血內力、天賦、武功、裝備）與可掉落物品。不加對象會列出你所在區域的模擬玩家（近的在前）；inspect list 列出全世界的模擬玩家在哪裡。',
    fn(me, arg, w) {
      if (!arg) return me.tell(w.d.sim.listText(me));
      if (/^(list|all|全部|清單)$/i.test(arg)) return me.tell(w.d.sim.listText(me, true));
      const t = findLiving(me, arg);
      if (!t || t === me) return me.tell('這裡沒有這個人。（不加對象輸入 inspect 可以看模擬玩家在哪裡）\n');
      if (!t.sim && (me.wiz || 0) < 2) return me.tell(`你看不出${t.name}的底細。inspect 只能查看模擬玩家；估量實力請用 consider。\n`);
      me.tell(w.d.sim.statusText(t, me));
    },
  },
  {
    name: 'ally', aliases: ['結盟'], usage: 'ally targets｜ally 〈模擬玩家〉 [目標名稱或編號]｜ally｜ally dismiss', help: '找模擬玩家結盟，一起討伐比你高 5 級以上的敵人。最多 4 名，他們不會拒絕；每位盟友可以指定不同目標。結盟後跟著你行動，你打架時全部出手，他們打倒的敵人也算你的。指定目標的敵人倒下後，負責該目標的盟友離去，其他盟友繼續。ally targets 列出這一區夠格討伐的敵人（近的在前、附編號）；目標可以用編號，也可以只打名字的一部分，同名的挑最近的那一隻，不同名的會列出來讓你用編號挑。ally 看目前的結盟，ally dismiss 全部解除。',
    fn(me, arg, w) {
      const D = w.d.sim;
      const S = w.d.skills;
      if (!arg) {
        const cur = D.alliance(me);
        if (!cur) return me.tell(`你目前沒有結盟。遇上比你高 ${D.ALLY_GAP} 級以上的敵人時，可以找身邊的模擬玩家 ally 〈模擬玩家〉 〈目標〉，最多 ${D.MAX_ALLIES} 名。（ally targets 列出這一區夠格的敵人，inspect 看模擬玩家在哪裡）\n`);
        const blocks = cur.byTarget.map(([t, sims]) => {
          const steps = D.stepsText(D.stepsTo(D.distances(me), t));
          return `{HIG}結盟討伐：${t.name}（${S.power(t)} 級，在「${t.room()?.name || '？'}」，距離 ${steps}）{NOR}\n${sims.map((s) => `  ${s.name}（${D.sect(s.sim.sect)?.name}，${S.power(s)} 級）氣血 ${Math.round((s.hp / s.maxHp) * 100)}%　${s.room() === me.room() ? '在身邊' : s.room()?.name || ''}`).join('\n')}`;
        });
        return me.tell(blocks.join('\n') + '\n');
      }
      if (/^(dismiss|none|off|解除|解散)$/.test(arg)) {
        const ok = D.dissolve(me);
        if (ok) me.allyLastTarget = null;
        return me.tell(ok ? '你解除了結盟，盟友各自回去練功了。\n' : '你目前沒有結盟。\n');
      }
      if (/^(targets?|list|目標|清單)$/.test(arg)) {
        const list = D.candidates(me);
        const absent = D.absentDangers(me).map((x) => `{YEL}  ※ ${x}{NOR}\n`).join('');
        if (!list.length) return me.tell(`這一區現在沒有比你（${S.power(me)} 級）高 ${D.ALLY_GAP} 級以上、可以討伐的敵人。\n${absent}`);
        return me.tell(D.targetListText(me, list, `{HIY}這一區可以結盟討伐的敵人 ${list.length} 個（比你 ${S.power(me)} 級高 ${D.ALLY_GAP} 級以上，不限距離，近的在前）：{NOR}`) + absent);
      }
      const [simWord, ...rest] = arg.split(/\s+/);
      const sim = findLiving(me, simWord);
      if (!sim || !sim.sim) return me.tell('這裡沒有這位模擬玩家。（inspect 看模擬玩家在哪裡）\n');
      const cur = D.alliance(me);
      let target = null;
      if (rest.length) {
        const r = D.resolveTarget(me, rest.join(' '));
        if (r.error) return me.tell(r.error + '\n');
        if (r.text) return me.tell(r.text);
        target = r.target;
      } else if (cur) target = me.allyLastTarget && cur.targets.includes(me.allyLastTarget) ? me.allyLastTarget : cur.target;
      if (!target) return me.tell('用法：ally 〈模擬玩家〉 〈目標名稱或編號〉（ally targets 列出這一區可以討伐的敵人）\n');
      const err = D.join(me, sim, target);
      if (err) me.tell(err + '\n');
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

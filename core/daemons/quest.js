// QUEST_D：主線「星墜之子」、師門任務、懸賞榜；各種事件鉤子。

import { MAIN, SECT_TARGETS, BOUNTIES } from '../content/quests.js';
import { FAMILIES } from '../realms.js';

const match = (topic, keys) => keys.split('|').some((k) => k === topic || k.toLowerCase() === String(topic).toLowerCase());

export default {
  init(world) {
    this.world = world;
  },

  current(p) {
    return MAIN[p.quests.main.step] || null;
  },

  onLogin(p, isNew) {
    const q = this.current(p);
    if (isNew && q) p.tell(`{HIY}【主線】${q.title}{NOR}：${q.desc}\n`);
  },

  log(p) {
    const w = this.world;
    let o = '{HIC}◎ 任務日誌 ◎{NOR}\n';
    const q = this.current(p);
    if (q) {
      o += `{HIY}【主線・星墜之子 ${p.quests.main.step + 1}/${MAIN.length}】${q.title}{NOR}\n  ${q.desc}\n`;
      if (q.goal.count > 1) o += `  進度：${this.progress(p, q)}/${q.goal.count}\n`;
      o += w.d.require.text(w.d.require.goalHints(p, q.goal));
    } else o += '{HIG}【主線】星墜之子 已完成。{NOR}\n';
    const s = p.quests.sect;
    if (s) o += `{HIY}【師門・${FAMILIES[s.family]?.name || '本門'}】{NOR}擊殺${s.name} ${s.n}/${s.count}${s.n >= s.count ? `　{HIG}已完成，回去向${FAMILIES[s.family]?.name || '本門'}的師父覆命（ask 師父 about 任務）{NOR}` : ''}\n${s.n < s.count ? w.d.require.text(w.d.require.killHint(p, s.target)) : ''}`;
    const b = p.quests.bounty;
    if (b) o += `{HIY}【懸賞】{NOR}${b.text}（${b.n}/${b.count}）\n${b.n < b.count ? w.d.require.text(w.d.require.bountyHints(p, b)) : ''}`;
    o += w.d.story?.logText(p) || '';
    o += w.d.story?.availableText(p) || '';
    if (p.wanted > 0) o += `{HIR}【通緝】你被星團法通緝中，懸賞 ${p.wanted} 星團幣。可以到王都酒館繳交罰金（ask 酒館老闆 about 罰金）。{NOR}\n`;
    o += `已完成的主線：${MAIN.slice(0, p.quests.main.step).map((x) => x.title).join('、') || '無'}\n`;
    w && p.tell(o);
  },

  complete(p) {
    const w = this.world;
    const q = this.current(p);
    if (!q) return;
    p.tell(`\n{HIY}◆ 主線任務「${q.title}」完成！{NOR}\n${q.done}\n`);
    const r = q.reward || {};
    if (r.exp) p.exp += r.exp;
    if (r.pot) p.pot = Math.min(w.d.combat.potCap(p), p.pot + r.pot);
    if (r.gold) p.gold += r.gold;
    for (const id of r.items || []) if (w.protos.has(id)) w.clone(id).moveTo(p);
    if (r.title && !p.titles.includes(r.title)) {
      p.titles.push(r.title);
      p.title = r.title;
      w.d.channel.system(`{HIY}【星團】${p.name}完成了主線「${q.title}」，獲得稱號「${r.title}」！{NOR}`);
    } else w.d.channel.news?.(`${p.name}完成了主線任務「${q.title}」。`);
    p.tell(`{HIG}獎勵：${[r.exp && `${r.exp} 點經驗`, r.pot && `${r.pot} 點潛能`, r.gold && `${r.gold} 星團幣`, ...(r.items || []).map((i) => w.protos.get(i)?.name), r.title && `稱號「${r.title}」`].filter(Boolean).join('、')}{NOR}\n`);
    p.quests.main.step++;
    p.quests.main.progress = {};
    const next = this.current(p);
    if (next) p.tell(`\n{HIY}【主線】${next.title}{NOR}：${next.desc}\n`);
    else p.tell('\n{HIW}史坦德彗星漸漸遠去，萬界星門的九重光環卻依然亮著。主線「星墜之子」全部完成——往後的路，由你自己決定。{NOR}\n');
    if (next?.goal.type === 'join' && (p.sectList?.().length || p.family)) this.complete(p);
    if (next?.goal.type === 'fatima' && p.fatima) this.complete(p);
    if (next?.goal.type === 'lines' && this.progress(p, next) >= next.goal.count) this.complete(p);
    if (next?.goal.type === 'world' && w.zones.get(p.room()?.zone)?.world) this.complete(p);
    w.d.login.save(p);
  },

  onAsk(p, npc, topic) {
    const w = this.world;
    const q = this.current(p);
    if (q && q.goal.type === 'ask' && npc.protoId === q.goal.npc && match(topic, q.goal.topic)) {
      this.complete(p);
      return true;
    }
    // 已入門的弟子向本門師父打聽「任務」時，優先接師門任務；即使這位師父同時是劇情線的開始者，
    // 也不會被劇情的「任務」關鍵字吃掉。非本門弟子或一般玩家問劇情時，仍走原本的劇情流程。
    const sectTopic = npc.master && !npc.master.public && match(topic, '任務|quest|job|工作|覆命|完成');
    if (sectTopic && p.sectForFamily(npc.master.family)) return this.sectQuest(p, npc), true;
    if (w.d.story?.onAsk(p, npc, topic)) return true;
    if (sectTopic) return this.sectQuest(p, npc), true;
    if (npc.has('bounty') && match(topic, '懸賞|bounty|賞金')) return this.bounty(p, npc), true;
    if (npc.has('bounty') && match(topic, '罰金|fine|自首')) return this.payFine(p, npc), true;
    if (npc.has('mhdealer') && match(topic, '借機|練習機|loan|借')) return w.d.mecha.loan(p, npc), true;
    if (npc.has?.('spar') && match(topic, '切磋|練功|過招|指點|請教|spar')) {
      npc.say(`想過幾招？隨時可以。輸入 fight ${npc.ids?.[0] || npc.name}，我會配合你的功力出手，打完再跟你說說心得。`);
      return true;
    }
    if (npc.has('meister') && match(topic, '披露會|ceremony|法提瑪|fatima') && q?.id === 'ceremony') {
      npc.say('披露會隨時可以開始，你只要在這裡輸入 attend 就行了。');
      return true;
    }
    return false;
  },

  onGive(p, npc, item) {
    const q = this.current(p);
    if (q && q.goal.type === 'give' && npc.protoId === q.goal.npc && item.protoId === q.goal.item) {
      p.tell(`你把${item.name}交給了${npc.name}。\n`);
      item.moveTo(null);
      this.complete(p);
      return true;
    }
    return !!this.world.d.story?.onGive(p, npc, item);
  },

  onKill(p, npc) {
    const w = this.world;
    w.d.cultivate.onTrialKilled(p, npc);
    w.d.tower?.onKill(p, npc);
    w.d.story?.onKill(p, npc);
    const q = this.current(p);
    if (q && (q.goal.type === 'kill' || (q.goal.type === 'mhkill' && p.mech)) && npc.protoId === q.goal.target) {
      const pr = p.quests.main.progress;
      pr.n = (pr.n || 0) + 1;
      if (pr.n >= (q.goal.count || 1)) this.complete(p);
    }
    const s = p.quests.sect;
    if (s && npc.protoId === s.target && s.n < s.count) {
      s.n++;
      p.tell(`{HIC}【師門任務】${s.name} ${s.n}/${s.count}${s.n >= s.count ? '，任務完成！回去向師父覆命吧。' : ''}{NOR}\n`);
    }
    const b = p.quests.bounty;
    if (b && npc.protoId === b.target && (!b.mh || p.mech)) {
      b.n++;
      if (b.n >= b.count) {
        p.gold += b.gold;
        p.exp += b.exp;
        p.fame += 5;
        p.tell(`{HIY}【懸賞】委託完成！賞金 ${b.gold} 星團幣與 ${b.exp} 點經驗已經入帳。{NOR}\n`);
        w.d.channel.news?.(`${p.name}完成了懸賞令：${b.name || npc.name}${b.count > 1 ? ` ×${b.count}` : ''}，領走 ${b.gold} 星團幣的賞金！`);
        p.quests.bounty = null;
      } else p.tell(`{HIC}【懸賞】${b.n}/${b.count}{NOR}\n`);
    }
  },

  onEnter(p, room) {
    this.world.d.story?.onEnter(p, room);
    const q = this.current(p);
    if (q && q.goal.type === 'enter' && room.id === q.goal.room) this.complete(p);
    if (q && q.goal.type === 'world' && this.world.zones.get(room.zone)?.world) this.complete(p);
  },

  // 完成一條異界劇情線之後
  onLineDone(p) {
    const q = this.current(p);
    if (!q || q.goal.type !== 'lines') return;
    const n = this.progress(p, q);
    if (n >= q.goal.count) this.complete(p);
    else p.tell(`{HIY}【主線】${q.title}：${n}/${q.goal.count}{NOR}\n`);
  },

  // 目前主線步驟的進度數字
  progress(p, q = this.current(p)) {
    if (!q) return 0;
    if (q.goal.type === 'lines') return p.quests.linesDone?.length || 0;
    return p.quests.main.progress.n || 0;
  },

  onJoin(p) {
    const q = this.current(p);
    if (q && q.goal.type === 'join') this.complete(p);
  },

  onFatima(p) {
    const q = this.current(p);
    if (q && q.goal.type === 'fatima') this.complete(p);
  },

  onGet(p, it) {
    const w = this.world;
    w.d.story?.onGet(p);
    if (it?.quality && it.quality !== 'common') w.d.guide?.hint(p, 'gear');
    if (w.d.items && w.d.items.carried(p) > w.d.items.maxWeight(p) * 0.85) w.d.guide?.hint(p, 'heavy');
  },
  onSay() {},

  sectQuest(p, npc) {
    const w = this.world;
    const family = npc.master.family;
    const mem = p.sectForFamily(family);
    if (!mem) return npc.say('你不是本門弟子，本門的事不勞你費心。');
    const s = p.quests.sect;
    if (s) {
      if (s.family && s.family !== family) {
        return npc.say(`你身上還有${FAMILIES[s.family]?.name || '別派'}的師門任務（${s.n}/${s.count}），先回去完成再來接本門的任務吧。`);
      }
      if (s.n < s.count) return npc.say(`你的任務是除掉 ${s.count} 隻${s.name}，現在才 ${s.n} 隻，還不快去！（放棄任務：quest cancel）`);
      const lvl = w.protos.get(s.target)?.level || 10;
      const exp = Math.round(s.count * (40 + lvl * lvl * 0.6));
      const pot = Math.round(exp / 2);
      const contrib = s.count * 3;
      p.exp += exp;
      p.pot = Math.min(w.d.combat.potCap(p), p.pot + pot);
      const now = p.sectForFamily(family);
      if (!now || !p.addSectContrib(family, contrib)) p.contrib += contrib;
      p.fame += 2;
      p.quests.sect = null;
      npc.say('做得好！這是你應得的。');
      w.d.channel.news?.(`${p.name}完成了${FAMILIES[family]?.name || ''}的師門任務：除掉 ${s.count} 隻${s.name}。`);
      return p.tell(`{HIG}你完成了師門任務，獲得 ${exp} 點經驗、${pot} 點潛能、${contrib} 點師門貢獻。{NOR}\n`);
    }
    const power = w.d.skills.power(p);
    const pool = SECT_TARGETS.filter((t) => w.protos.has(t.target) && power >= t.min && power <= t.max);
    const pick = pool.length ? w.rng.pick(pool) : SECT_TARGETS.find((t) => w.protos.has(t.target));
    if (!pick) return npc.say('最近天下太平，沒什麼事要你辦。');
    const count = 2 + w.rng.int(3);
    p.quests.sect = { target: pick.target, name: pick.name, count, n: 0, family };
    npc.say(`${FAMILIES[family].name}最近接到委託：${pick.name}為害鄉里。你去除掉 ${count} 隻，回來向我覆命。`);
    p.tell(w.d.require.text(w.d.require.killHint(p, pick.target)));
  },

  cancelSect(p) {
    if (!p.quests.sect) return p.tell('你目前沒有師門任務。\n');
    const family = p.quests.sect.family;
    p.quests.sect = null;
    const mem = family ? p.sectForFamily(family) : null;
    if (!mem || !p.addSectContrib(family, -1)) p.contrib = Math.max(0, p.contrib - 1);
    p.tell('你放棄了師門任務，師門貢獻減少 1 點。\n');
  },

  bounty(p, npc) {
    const w = this.world;
    if (p.quests.bounty) return npc.say(`你手上還有一張懸賞單沒完成呢：${p.quests.bounty.text}`);
    const power = w.d.skills.power(p);
    const all = BOUNTIES.filter((b) => w.protos.has(b.target));
    const fit = all.filter((b) => power >= (b.min ?? 0) && power <= (b.max ?? Infinity));
    const pool = fit.length ? fit : all.filter((b) => (b.min ?? 0) <= power);
    if (!pool.length) return npc.say('以你現在的本事，懸賞榜上的委託都太危險了。先去練練吧。');
    const b = w.rng.pick(pool);
    p.quests.bounty = { ...b, n: 0, mh: !!w.protos.get(b.target)?.mh };
    npc.say(`懸賞榜上這一張你看如何？${b.text}賞金 ${b.gold} 星團幣。`);
    p.tell(w.d.require.text(w.d.require.bountyHints(p, p.quests.bounty)));
  },

  payFine(p, npc) {
    if (p.wanted <= 0) return npc.say('你又沒犯法，繳什麼罰金？');
    const fine = p.wanted * 2;
    if (p.gold < fine) return npc.say(`你的罰金是 ${fine} 星團幣，身上的錢不夠。`);
    p.gold -= fine;
    p.wanted = 0;
    npc.say('罰金收下了，通緝令我會幫你撤銷。以後安分點。');
    this.world.d.channel.system(`{HIG}【星團法】${p.name}繳清罰金，通緝已撤銷。{NOR}`);
  },
};

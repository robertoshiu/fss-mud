// QUEST_D：主線「星墜之子」、師門任務、懸賞榜；各種事件鉤子。

import { MAIN, SECT_CONTACTS } from '../content/quests.js';
import { FAMILIES } from '../realms.js';
import { installMainExpansion } from '../content/main-expansion.js';

const match = (topic, keys) => keys.split('|').some((k) => k === topic || k.toLowerCase() === String(topic).toLowerCase());
const ERRAND_CHANCE = 0.3;
const CONTACT_GAP = 25;
const LAST_SYNC = new WeakMap();

export default {
  init(world) {
    this.world = world;
    this._checkingMain = false;
    // MAIN 第三章的終盤 Boss／物品需在 zone 載入後注入（不修改任何 zone 原檔）。
    // quest.init 發生在 world.load 之前，因此包一層 load，載入完成後才安裝並生成實體。
    if (world && typeof world.load === 'function' && !world._mainExpansionLoadWrapped) {
      world._mainExpansionLoadWrapped = true;
      const origLoad = world.load.bind(world);
      world.load = (content) => {
        const out = origLoad(content);
        // 終盤 Boss 都在費摩爾；沒有那一區的版本不裝
        if (!world.ed.zones || world.ed.zones.includes('fillmore')) try { installMainExpansion(world); } catch (e) { world.log?.(`main-expansion 安裝失敗：${e?.message || e}`); }
        return out;
      };
    }
  },

  ensureSects(p) {
    if (!p?.quests) return {};
    if (!p.quests.sects || typeof p.quests.sects !== 'object' || Array.isArray(p.quests.sects)) {
      p.quests.sects = {};
    }
    const sects = p.quests.sects;
    const prev = LAST_SYNC.get(p);
    const cur = p.quests.sect;
    if (cur && typeof cur === 'object') {
      const fam = cur.family || '_default';
      if (sects[fam] !== cur) sects[fam] = cur;
      LAST_SYNC.set(p, cur);
    } else if (cur == null && prev && typeof prev === 'object') {
      const prevFam = prev.family || '_default';
      if (sects[prevFam] === prev) delete sects[prevFam];
      this.syncPrimarySect(p);
    } else if (!cur && Object.keys(sects).length) {
      this.syncPrimarySect(p);
    }
    return sects;
  },

  syncPrimarySect(p, preferredFamily = null) {
    if (!p?.quests) return null;
    const sects = (p.quests.sects && typeof p.quests.sects === 'object' && !Array.isArray(p.quests.sects))
      ? p.quests.sects
      : (p.quests.sects = {});
    const primary = (preferredFamily && sects[preferredFamily]) || Object.values(sects).find(Boolean) || null;
    p.quests.sect = primary;
    LAST_SYNC.set(p, primary);
    return primary;
  },

  sectList(p) {
    const sects = this.ensureSects(p);
    return Object.values(sects).filter(Boolean);
  },

  sectGiverName(p, s) {
    const w = this.world;
    const giverId = s?.giver || (s?.family && p.masterForFamily?.(s.family)) || p.master;
    return (giverId && w.protos.get(giverId)?.name) || `${FAMILIES[s?.family]?.name || '本門'}師父`;
  },

  sectSummary(p) {
    const list = this.sectList(p);
    if (!list.length) return '';
    return list.map((s) => {
      const famName = FAMILIES[s.family]?.name || '本門';
      return `${famName}（${s.n >= s.count ? '可覆命' : `${s.n}/${s.count}`}）`;
    }).join('、');
  },

  current(p) {
    // 第三章的自訂條件（章節／境界／宗師）與即時完成：任何讀取當前主線的地方都會先檢查一次。
    // _checkingMain 防止 complete() 內再次呼叫 current() 造成遞迴。
    if (p?.quests?.main && !this._checkingMain) this.checkMain(p);
    return this.world.ed.main[p.quests.main.step] || null;
  },

  onLogin(p, isNew) {
    this.ensureSects(p);
    this.checkMain(p);
    const q = this.current(p);
    if (isNew && q) p.tell(`{HIY}【主線】${q.title}{NOR}：${q.desc}\n`);
    const summary = this.sectSummary(p);
    if (summary) p.tell(`{HIY}身負師門：{NOR}${summary}\n`);
  },

  log(p) {
    const w = this.world;
    let o = '{HIC}◎ 任務日誌 ◎{NOR}\n';
    const q = this.current(p);
    if (q) {
      o += `{HIY}【主線・${w.ed.mainTitle} ${p.quests.main.step + 1}/${this.world.ed.main.length}】${q.title}{NOR}\n  ${q.desc}\n`;
      if (q.goal.type === 'lines' && q.goal.onlyWorlds) {
        const sp = this.storyProgress(p, q.goal);
        o += `  進度：${sp.lines}/${q.goal.count} 條異界劇情、${sp.worlds}/${q.goal.worlds || 1} 個世界\n`;
      } else if (q.goal.count > 1) o += `  進度：${this.progress(p, q)}/${q.goal.count}\n`;
      o += w.d.require.text(w.d.require.goalHints(p, q.goal));
    } else o += `{HIG}【主線】${w.ed.mainTitle} 已完成。{NOR}\n`;
    const sectList = this.sectList(p);
    if (sectList.length) {
      o += `{HIY}【師門任務（共 ${sectList.length} 件）】{NOR}\n`;
      for (const s of sectList) {
        const famName = FAMILIES[s.family]?.name || '本門';
        const kind = s.kind || 'kill';
        const label = kind === 'collect' ? `收集${s.name}`
          : kind === 'deliver' ? `送密函給${s.toName || '同門'}`
          : `${s.verb || '擊殺'}${s.name}`;
        const giverName = this.sectGiverName(p, s);
        const done = s.n >= s.count;
        o += `  {HIY}【師門・${famName}】{NOR}${label} ${s.n}/${s.count}（覆命：${giverName}）${done ? `　{HIG}[已完成・向 ${giverName} 覆命]{NOR}` : ''}\n`;
        if (!done) o += w.d.require.text(w.d.require.sectHints(p, s), '    ');
      }
    }
    const b = p.quests.bounty;
    if (b) o += `{HIY}【懸賞】{NOR}${b.text}（${b.n}/${b.count}）\n${b.n < b.count ? w.d.require.text(w.d.require.bountyHints(p, b)) : ''}`;
    o += w.d.story?.logText(p) || '';
    o += w.d.story?.availableText(p) || '';
    if (p.wanted > 0) o += `{HIR}【通緝】你被星團法通緝中，懸賞 ${p.wanted} 星團幣。可以到王都酒館繳交罰金（ask 酒館老闆 about 罰金）。{NOR}\n`;
    o += `已完成的主線：${this.world.ed.main.slice(0, p.quests.main.step).map((x) => x.title).join('、') || '無'}\n`;
    w && p.tell(o);
  },

  complete(p) {
    const w = this.world;
    // 直接取目前步驟，不經過 current() 的自動檢查：避免在「已完成條件」的章節上手動呼叫
    // complete() 時先被 current() 自動完成一次、又重複完成下一步。
    const q = this.world.ed.main[p.quests.main.step] || null;
    if (!q) return;
    p.tell(`\n{HIY}◆ 主線任務「${q.title}」完成！{NOR}\n${q.done}\n`);
    if (q.moment) w.d.ui?.moment(p, q.moment, { name: q.momentName || q.title });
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
    else p.tell(`\n{HIW}${w.ed.mainDone}{NOR}\n`);
    // 完成後立即檢查下一步是否已滿足（join／fatima／lines／world，以及第三章的章節／境界／宗師條件）。
    this.checkMain(p);
    w.d.login.save(p);
  },

  // ---------- 第三章「萬界歸一」：自訂條件與即時推進 ----------
  // 會由 current／各 hook 自動檢查的 goal 型別；ask／kill／give／mhkill 只能由對應事件推進。
  isCheckGoal(goal) {
    return !!goal && ['chapter', 'realm', 'trial', 'join', 'fatima', 'lines', 'world', 'enter'].includes(goal.type);
  },

  // 一個已完成的異界故事線所屬世界（用 story line 的 zone 對應 zone.world；
  // 找不到 line 時容許以 w-xxx 前綴辨識，方便直接設定 linesDone 的存檔／測試）。
  storyWorldOf(id) {
    const line = this.world.d.story?.lines?.get?.(id);
    if (line?.zone) {
      const z = this.world.zones.get(line.zone);
      if (z?.world) return z.world.key || z.id;
    }
    const m = /^(w-(?:eastern|dream|jianghu|xiake|fengyun|kok|lost|xiuzhen|pili))(?:-|$)/.exec(String(id));
    return m ? m[1].slice(2) : null;
  },

  // 異界劇情進度：只計有 world 的 line（可要求 worlds 個不同世界）。
  storyProgress(p, goal = {}) {
    const ids = [...new Set(p.quests.linesDone || [])];
    const worlds = new Set();
    let lines = 0;
    for (const id of ids) {
      const world = this.storyWorldOf(id);
      if (!world) continue;
      lines++;
      worlds.add(world);
    }
    if (goal.onlyWorlds) return { lines, worlds: worlds.size };
    return { lines: ids.length, worlds: worlds.size };
  },

  // 章節條件是否達成（#13–#17 的自訂條件）。
  chapterReady(p, goal) {
    const id = goal.chapter || goal.id;
    const pr = p.quests.main.progress || {};
    if (id === 'fillmore-restart') {
      const tuned = Object.values(p.mhTune || {}).some((t) => t && ((Number(t.engine) || 0) + (Number(t.armor) || 0) + (Number(t.sword) || 0) > 0));
      const refit = !!pr.refit || tuned;
      const fillmoreDuel = Object.keys(p.sparCd || {}).some((k) => String(k).startsWith('fillmore/')) && Object.values(p.sparCd || {}).some((v) => Number(v) > (this.world.pulses || 0));
      const duel = (Number(pr.duel) || 0) > 0 || !!pr.fillmoreDuel || fillmoreDuel;
      return refit && duel;
    }
    if (id === 'sect-legacy') {
      const sects = p.sectList?.() || [];
      const legacyContrib = Number(p.contrib) || 0;
      const has50 = sects.some((s) => (Number(s.contrib) || 0) >= 50) || legacyContrib >= 50;
      const masterIsRank2 = (mid) => {
        const m = mid && this.world.protos.get(mid);
        return m?.master?.rank === 2;
      };
      let rank2 = !!pr.rank2 || masterIsRank2(p.master);
      for (const s of sects) if (masterIsRank2(s.master)) { rank2 = true; break; }
      for (const s of Object.values(p.families || {})) if (s && masterIsRank2(s.master)) { rank2 = true; break; }
      // 兌換鎮派信物：師門 token 物品（*-token）或 hook 標記。
      const token = !!pr.exchange || (p.inv || []).some((o) => /-token$/.test(o?.protoId || ''));
      return has50 && (rank2 || token);
    }
    return false;
  },

  goalMet(p, goal) {
    if (!goal) return false;
    const w = this.world;
    switch (goal.type) {
      case 'chapter': return this.chapterReady(p, goal);
      case 'realm': return (Number(p.realm) || 0) >= (goal.minRealm ?? 7) || (!!goal.story && (p.quests.linesDone || []).includes(goal.story));
      case 'trial': {
        if ((Number(p.tower) || 0) >= (goal.tower ?? 30)) return true;
        if ((goal.stories || []).some((id) => (p.quests.linesDone || []).includes(id))) return true;
        // 只認試煉塔／宗師檢定對應的稱號；第二章的「萬界行者」不算宗師之證。
        return (p.titles || []).some((t) => ['凌霄問道者', '六天終焉', '登塔者'].includes(t));
      }
      case 'lines': {
        if (goal.onlyWorlds) {
          const sp = this.storyProgress(p, goal);
          return sp.lines >= goal.count && sp.worlds >= (goal.worlds || 1);
        }
        return (p.quests.linesDone?.length || 0) >= goal.count;
      }
      case 'join': return !!(p.sectList?.().length || p.family);
      case 'fatima': return !!p.fatima;
      case 'world': return !!w.zones.get(p.room()?.zone)?.world;
      case 'enter': return p.room()?.id === goal.room;
      default: return false;
    }
  },

  // 檢查目前主線：對可即時判定的 goal，若已達成則自動完成並繼續看下一步。
  checkMain(p) {
    if (!p?.quests?.main || this._checkingMain) return false;
    this._checkingMain = true;
    let changed = false;
    try {
      for (let guard = 0; guard < this.world.ed.main.length + 2; guard++) {
        const q = this.world.ed.main[p.quests.main.step];
        if (!q || !this.isCheckGoal(q.goal) || !this.goalMet(p, q.goal)) break;
        this.complete(p);
        changed = true;
      }
    } finally {
      this._checkingMain = false;
    }
    return changed;
  },

  // ---------- 第三章 hooks（由各系統／測試呼叫；有的僅作即時檢查入口） ----------
  onRefit(p) { return this.checkMain(p); },
  onRealm(p) { return this.checkMain(p); },
  onTower(p) { return this.checkMain(p); },
  onSectExchange(p) {
    if (p?.quests?.main) p.quests.main.progress.exchange = true;
    return this.checkMain(p);
  },
  onSectRank2(p) {
    if (p?.quests?.main) p.quests.main.progress.rank2 = true;
    return this.checkMain(p);
  },
  onSparWin(p, npc) {
    if (!p?.quests?.main) return false;
    const protoId = String(npc?.protoId || npc?.id || '');
    const fillmore = protoId.startsWith('fillmore/') || p.room()?.zone === 'fillmore';
    const q = this.world.ed.main[p.quests.main.step];
    if (fillmore || q?.id === 'fillmore-restart') {
      const pr = p.quests.main.progress;
      pr.duel = (Number(pr.duel) || 0) + 1;
      if (fillmore) pr.fillmoreDuel = true;
    }
    return this.checkMain(p);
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
    for (const s of this.sectList(p)) {
      if (s?.kind === 'deliver' && s.n < s.count && npc.protoId === s.target && item.protoId === s.item) {
        item.moveTo(null);
        s.n = s.count;
        const famName = FAMILIES[s.family]?.name || '本門';
        const giverName = this.sectGiverName(p, s);
        npc.say('密函我收下了，替我向尊師問好。');
        p.tell(`{HIC}【師門・${famName}】密函已交給${npc.name}。回去向${giverName}覆命：ask ${giverName} about 任務。{NOR}\n`);
        return true;
      }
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
    for (const s of this.sectList(p)) {
      if (s && (!s.kind || s.kind === 'kill') && npc.protoId === s.target && s.n < s.count) {
        s.n++;
        const famName = FAMILIES[s.family]?.name || '本門';
        const giverName = this.sectGiverName(p, s);
        p.tell(`{HIC}【師門・${famName}】${s.verb || '除掉'}${s.name} ${s.n}/${s.count}${s.n >= s.count ? `，任務完成！回去向${giverName}覆命吧。` : ''}{NOR}\n`);
      }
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
    this.checkMain(p);
  },

  onEnter(p, room) {
    this.world.d.story?.onEnter(p, room);
    this.checkMain(p);
    const q = this.current(p);
    if (q && q.goal.type === 'enter' && room.id === q.goal.room) this.complete(p);
    if (q && q.goal.type === 'world' && this.world.zones.get(room.zone)?.world) this.complete(p);
  },

  // 完成一條異界劇情線之後
  onLineDone(p) {
    this.checkMain(p);
    const q = this.current(p);
    if (!q || q.goal.type !== 'lines') return;
    if (this.goalMet(p, q.goal)) { this.complete(p); return; }
    const n = this.progress(p, q);
    if (q.goal.onlyWorlds) {
      const sp = this.storyProgress(p, q.goal);
      p.tell(`{HIY}【主線】${q.title}：${sp.lines}/${q.goal.count} 條異界劇情、${sp.worlds}/${q.goal.worlds || 1} 個世界{NOR}\n`);
    } else p.tell(`{HIY}【主線】${q.title}：${n}/${q.goal.count}{NOR}\n`);
  },

  // 目前主線步驟的進度數字
  progress(p, q = this.current(p)) {
    if (!q) return 0;
    if (q.goal.type === 'lines') {
      if (q.goal.onlyWorlds) return this.storyProgress(p, q.goal).lines;
      return p.quests.linesDone?.length || 0;
    }
    if (q.goal.type === 'realm' || q.goal.type === 'trial') return this.goalMet(p, q.goal) ? 1 : 0;
    if (q.goal.type === 'chapter') return this.goalMet(p, q.goal) ? 1 : 0;
    return p.quests.main.progress.n || 0;
  },

  onJoin(p) {
    this.checkMain(p);
    const q = this.current(p);
    if (q && q.goal.type === 'join') this.complete(p);
  },

  onFatima(p) {
    this.checkMain(p);
    const q = this.current(p);
    if (q && q.goal.type === 'fatima') this.complete(p);
  },

  onGet(p, it) {
    const w = this.world;
    w.d.story?.onGet(p);
    for (const s of this.sectList(p)) {
      if (s?.kind === 'collect' && it?.protoId === s.item && s.n < s.count) {
        s.n = Math.min(s.count, this.countItem(p, s.item));
        const famName = FAMILIES[s.family]?.name || '本門';
        const giverName = this.sectGiverName(p, s);
        if (s.n >= s.count) p.tell(`{HIC}【師門・${famName}】${s.name}已集齊（${s.n}/${s.count}），回去向${giverName}覆命吧。{NOR}\n`);
        else p.tell(`{HIC}【師門・${famName}】收集${s.name} ${s.n}/${s.count}{NOR}\n`);
      }
    }
    if (it?.quality && it.quality !== 'common') w.d.guide?.hint(p, 'gear');
    if (w.d.items && w.d.items.carried(p) > w.d.items.maxWeight(p) * 0.85) w.d.guide?.hint(p, 'heavy');
    this.checkMain(p);
  },
  onSay() {},

  // ---------- 師門任務：擊殺／收集／送信 ----------
  ownSectFamilies(p) {
    return new Set((p.sectList?.() || []).map((x) => x.family));
  },

  countItem(p, itemId) {
    return (p.inv || []).filter((o) => o.protoId === itemId).length;
  },

  takeItems(p, itemId, n) {
    let left = Math.max(0, Number(n) || 0);
    for (const it of [...(p.inv || [])]) {
      if (left <= 0) break;
      if (it.protoId === itemId) { it.moveTo(null); left--; }
    }
  },

  // 密函是 flags:['quest']，不能賣也不能丟；取消、叛師、完成時都要從背包／倉庫收回，
  // 否則會有一件永遠清不掉的任務物品卡在玩家身上。
  dropSectErrandItems(p, targetQuest = null) {
    const all = this.sectList(p);
    const targets = targetQuest ? [targetQuest] : all;
    for (const s of targets) {
      if (!s || s.kind !== 'deliver' || !s.item) continue;
      const othersNeed = targetQuest ? all.some((o) => o !== s && o.kind === 'deliver' && o.item === s.item) : false;
      if (othersNeed) {
        const one = (p.inv || []).find((it) => it.protoId === s.item);
        if (one) one.moveTo(null);
      } else {
        for (const it of [...(p.inv || [])]) if (it.protoId === s.item) it.moveTo(null);
        if (Array.isArray(p.storage)) p.storage = p.storage.filter((d) => d?.p !== s.item);
      }
    }
  },

  // deliver 收件人：SECT_CONTACTS 列出的同門，或同 family 的另一位師父（含 rank 1／rank 2）；
  // 排除發任務的師父本人，且收件人等級不可高出玩家 25 級以上（低階不被派去找高階人物）。
  deliverContact(p, family, power, giverId) {
    const w = this.world;
    const ids = [];
    if (this.world.ed.sectContacts[family]) ids.push(this.world.ed.sectContacts[family]);
    for (const proto of w.protos.values()) {
      if (proto.kind === 'npc' && proto.master && proto.master.family === family) ids.push(proto.id);
    }
    const seen = new Set();
    const pool = [];
    for (const id of ids) {
      if (!id || id === giverId || seen.has(id)) continue;
      seen.add(id);
      const proto = w.protos.get(id);
      if (!proto || proto.kind !== 'npc') continue;
      if (proto.master && proto.master.family !== family) continue;
      // 主動怪（例如岳不群）不能當收件人：低階玩家一進房就會被打，還沒機會給信。
      if ((proto.flags || []).includes('aggressive')) continue;
      if (!w.d.nav.spawnRoomOf(id)) continue;
      if ((proto.level || 1) > power + CONTACT_GAP) continue;
      pool.push(proto);
    }
    return pool.length ? w.rng.pick(pool) : null;
  },

  errandPool(p, family, power, giverId) {
    const w = this.world;
    const out = [];
    for (const e of this.world.ed.sectErrands) {
      if (power < e.min || power > e.max) continue;
      if (!w.protos.has(e.item)) continue;
      if (e.kind === 'deliver') {
        const c = this.deliverContact(p, family, power, giverId);
        if (!c) continue;
        out.push({ ...e, contact: c.id, toName: c.name });
      } else if (e.kind === 'collect') {
        if (e.hintRoom && !w.room(e.hintRoom)) continue;
        out.push({ ...e });
      }
    }
    return out;
  },

  startSectErrand(p, npc, family, e) {
    const w = this.world;
    const famName = FAMILIES[family]?.name || '本門';
    const sects = this.ensureSects(p);
    if (e.kind === 'deliver') {
      const quest = {
        kind: 'deliver', id: e.id, family, giver: npc.protoId,
        target: e.contact, toName: e.toName,
        item: e.item, name: e.name, unit: e.unit || '封', count: e.count || 1, n: 0,
      };
      sects[family] = quest;
      this.syncPrimarySect(p, family);
      w.clone(e.item).moveTo(p);
      npc.say(`${famName}有一件師門任務委託：${e.text}收件人是${e.toName}（${w.room(w.d.nav.spawnRoomOf(e.contact))?.name || '同門'}）。`);
      p.tell(w.d.require.text(w.d.require.sectHints(p, quest)));
      return;
    }
    const n = Math.min(e.count, this.countItem(p, e.item));
    const quest = {
      kind: 'collect', id: e.id, family, giver: npc.protoId,
      item: e.item, name: e.name, unit: e.unit || '份', count: e.count, n,
      ...(e.hintRoom ? { hintRoom: e.hintRoom } : {}),
      ...(e.hintNpc ? { hintNpc: e.hintNpc } : {}),
    };
    sects[family] = quest;
    this.syncPrimarySect(p, family);
    npc.say(`${famName}有一件師門任務委託：${e.text}${n >= e.count ? '（你身上已經備齊了，拿來給我吧。）' : ''}`);
    p.tell(w.d.require.text(w.d.require.sectHints(p, quest)));
  },

  finishSectQuest(p, npc, s, family) {
    const w = this.world;
    const kind = s.kind || 'kill';
    if (kind === 'collect') this.takeItems(p, s.item, s.count);
    if (kind === 'deliver') this.dropSectErrandItems(p, s);
    const isKill = kind === 'kill';
    const lvl = isKill ? (w.protos.get(s.target)?.level || 10) : Math.max(1, w.d.skills.power(p));
    const mult = isKill ? s.count : (kind === 'collect' ? s.count : 1);
    const exp = Math.round(mult * (40 + lvl * lvl * 0.6));
    const pot = Math.round(exp / 2);
    const contrib = (kind === 'deliver' ? 1 : s.count) * 3;
    p.exp += exp;
    p.pot = Math.min(w.d.combat.potCap(p), p.pot + pot);
    const now = p.sectForFamily(family);
    if (!now || !p.addSectContrib(family, contrib)) p.contrib += contrib;
    p.fame += 2;
    const sects = this.ensureSects(p);
    if (sects[family] === s) delete sects[family];
    else {
      for (const [k, v] of Object.entries(sects)) if (v === s) delete sects[k];
    }
    this.syncPrimarySect(p);
    npc.say('做得好！這是你應得的。');
    const famName = FAMILIES[family]?.name || '';
    const what = kind === 'collect' ? `繳交 ${s.count} ${s.unit || '份'}${s.name}`
      : kind === 'deliver' ? `送密函給${s.toName || '同門'}`
      : `${s.verb || '除掉'} ${s.count} ${s.unit || '隻'}${s.name}`;
    w.d.channel.news?.(`${p.name}完成了${famName}的師門任務：${what}。`);
    return p.tell(`{HIG}你完成了${famName ? `【${famName}】` : ''}師門任務，獲得 ${exp} 點經驗、${pot} 點潛能、${contrib} 點師門貢獻。{NOR}\n`);
  },

  sectQuest(p, npc) {
    const w = this.world;
    const family = npc.master.family;
    const mem = p.sectForFamily(family);
    if (!mem) return npc.say('你不是本門弟子，本門的事不勞你費心。');
    const sects = this.ensureSects(p);
    // 同一門派限同時 1 件；不同門派可同時接取、互不卡住。
    const s = sects[family] || null;
    if (s) {
      const kind = s.kind || 'kill';
      const famName = FAMILIES[family]?.name || '本門';
      const cancelHint = Object.keys(sects).length > 1 ? `quest cancel ${famName}` : 'quest cancel';
      // collect：回報時先看背包；但「n 已達 count」時不重算，讓手動設定 n=count 的存檔／測試可完成。
      if (kind === 'collect' && s.n < s.count) s.n = Math.min(s.count, this.countItem(p, s.item));
      if (s.n >= s.count) {
        // 有指定原師父時回原師父覆命；不要把收件人或其他同門師父當成回報對象。
        if (s.giver && s.giver !== npc.protoId) {
          const giver = w.protos.get(s.giver);
          return npc.say(`這件師門任務是${giver?.name || '本門師父'}交辦的，回去向他覆命吧。`);
        }
        return this.finishSectQuest(p, npc, s, family);
      }
      if (kind === 'collect') npc.say(`你的任務是收集 ${s.count} ${s.unit || '份'}${s.name}，現在才 ${s.n} ${s.unit || '份'}，還不快去！（放棄任務：${cancelHint}）`);
      else if (kind === 'deliver') npc.say(`密函還沒送到${s.toName || '同門'}手上嗎？快去，別耽誤了！（放棄任務：${cancelHint}）`);
      else npc.say(`你的任務是${s.verb || '除掉'} ${s.count} ${s.unit || '隻'}${s.name}，現在才 ${s.n} ${s.unit || '隻'}，還不快去！（放棄任務：${cancelHint}）`);
      p.tell(w.d.require.text(w.d.require.sectHints(p, s)));
      return;
    }
    const power = w.d.skills.power(p);
    const errands = this.errandPool(p, family, power, npc.protoId);
    if (errands.length && w.rng.chance(ERRAND_CHANCE)) return this.startSectErrand(p, npc, family, w.rng.pick(errands));
    // 擊殺型：排除玩家自己門派的師父（含 rank 2），免得被派去殺自己師父／同門長輩。
    const ownFamilies = this.ownSectFamilies(p);
    const all = this.world.ed.sectTargets.filter((t) => {
      const proto = w.protos.get(t.target);
      return proto && !(proto.master && ownFamilies.has(proto.master.family));
    });
    const pool = all.filter((t) => power >= t.min && power <= t.max);
    // pool 空時取 min<=power 中 min 最大者（不再固定退回 village/wild-boar）。
    const pick = pool.length ? w.rng.pick(pool) : (all.filter((t) => t.min <= power).sort((a, b) => b.min - a.min)[0] || all[0]);
    if (!pick) return npc.say('最近天下太平，沒什麼事要你辦。');
    const count = pick.count ?? (2 + w.rng.int(3));
    const quest = {
      target: pick.target, name: pick.name, count, n: 0, family, giver: npc.protoId,
      ...(pick.unit ? { unit: pick.unit } : {}),
      ...(pick.verb ? { verb: pick.verb } : {}),
    };
    sects[family] = quest;
    this.syncPrimarySect(p, family);
    npc.say(`${FAMILIES[family].name}有一件師門任務委託：${pick.name}${pick.verb ? '近來在江湖上橫行' : '為害鄉里'}。你去${pick.verb || '除掉'} ${count} ${pick.unit || '隻'}${pick.name}，回來向我覆命。`);
    p.tell(w.d.require.text(w.d.require.sectHints(p, quest)));
  },

  cancelSect(p, targetArg = '') {
    const sects = this.ensureSects(p);
    const entries = Object.entries(sects).filter(([, v]) => v);
    if (!entries.length) return p.tell('你目前沒有師門任務。\n');
    const raw = String(targetArg || '').trim();
    let chosenKey = null;
    if (!raw) {
      if (entries.length === 1) {
        chosenKey = entries[0][0];
      } else {
        const lines = entries.map(([fam, s]) => {
          const famName = FAMILIES[fam]?.name || fam;
          const kind = s.kind || 'kill';
          const label = kind === 'collect' ? `收集${s.name}`
            : kind === 'deliver' ? `送密函給${s.toName || '同門'}`
            : `${s.verb || '除掉'}${s.name}`;
          return `  ・${famName}（${fam}）：${label} ${s.n}/${s.count}`;
        }).join('\n');
        const example = FAMILIES[entries[0][0]]?.name || entries[0][0];
        return p.tell(`{HIY}你目前同時身負 ${entries.length} 件師門任務，請指定門派名再放棄（例：quest cancel ${example}）：{NOR}\n${lines}\n`);
      }
    } else {
      const lower = raw.toLowerCase();
      let matches = entries.filter(([fam]) => fam.toLowerCase() === lower || (FAMILIES[fam]?.name || '') === raw);
      if (!matches.length) {
        matches = entries.filter(([fam]) => fam.toLowerCase().includes(lower) || (FAMILIES[fam]?.name || '').includes(raw));
      }
      if (!matches.length) {
        return p.tell(`你目前沒有「${raw}」的師門任務。進行中：${this.sectSummary(p)}\n`);
      }
      if (matches.length > 1) {
        return p.tell(`「${raw}」符合多個師門任務（${matches.map(([fam]) => FAMILIES[fam]?.name || fam).join('、')}），請輸入完整門派名。\n`);
      }
      chosenKey = matches[0][0];
    }
    const s = sects[chosenKey];
    const family = s.family || chosenKey;
    const famName = FAMILIES[family]?.name || '本門';
    this.dropSectErrandItems(p, s);
    delete sects[chosenKey];
    this.syncPrimarySect(p);
    const mem = family ? p.sectForFamily(family) : null;
    if (!mem || !p.addSectContrib(family, -1)) p.contrib = Math.max(0, p.contrib - 1);
    p.tell(`你放棄了【${famName}】的師門任務，師門貢獻減少 1 點。\n`);
  },

  // 玩家目前進行中劇情線（p.quests.lines）的下一個 kill／duel／survive 目標。
  // 懸賞抽籤時排除，避免同一隻人物同時被主線與懸賞要求擊殺（或已擊殺後懸賞卡住）。
  activeStoryTargets(p) {
    const out = new Set();
    const story = this.world?.d?.story;
    const active = p?.quests?.lines;
    if (!active || !story?.lines) return out;
    for (const [lineId, st] of Object.entries(active)) {
      const line = story.lines.get(lineId)
        || (st && typeof st === 'object' && (story.lines.get(st.id) || story.lines.get(st.lineId)));
      if (!line || !Array.isArray(line.steps)) continue;
      const rawStep = st && typeof st === 'object' ? (st.step ?? st.i ?? 0) : (typeof st === 'number' ? st : 0);
      const step = line.steps[Number(rawStep) || 0];
      const g = step?.goal;
      if (g && ['kill', 'duel', 'survive'].includes(g.type) && g.target) out.add(g.target);
    }
    return out;
  },

  bounty(p, npc) {
    const w = this.world;
    if (p.quests.bounty) return npc.say(`你手上還有一張懸賞單沒完成呢：${p.quests.bounty.text}`);
    const power = w.d.skills.power(p);
    // 懸賞目標若是玩家自己門派的師父（含 rank 2），不派他去殺自己師父／同門長輩。
    const ownFamilies = this.ownSectFamilies(p);
    // 目前進行中劇情線的目標（kill／duel／survive）一律不抽，避免懸賞與劇情互相卡住。
    const activeTargets = this.activeStoryTargets(p);
    const all = this.world.ed.bounties.filter((b) => {
      const proto = w.protos.get(b.target);
      return proto && !activeTargets.has(b.target) && !(proto.master && ownFamilies.has(proto.master.family));
    });
    const fit = all.filter((b) => power >= (b.min ?? 0) && power <= (b.max ?? Infinity));
    // 超過所有 max 時，優先挑 min 最高的幾張，不要回頭抽低階懸賞。
    const pool = fit.length ? fit : (power > Math.max(...all.map((b) => b.max ?? 0)) ? all.filter((b) => (b.min ?? 0) <= power).sort((a, b) => (b.min ?? 0) - (a.min ?? 0)).slice(0, 6) : all.filter((b) => (b.min ?? 0) <= power));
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

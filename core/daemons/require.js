// REQUIRE_D：任務的額外條件與取得方法。主線、師門、懸賞、劇情遇到「需要 MH」「需要法提瑪」「要先拜師」
// 「要先完成前一條劇情」「要交出某件東西」這類條件時，一律說清楚去哪裡、找誰、怎麼做。

import { FAMILIES } from '../realms.js';
import MODELS from '../content/mecha.js';

export default {
  init(world) {
    this.world = world;
  },

  roomOf(protoId) {
    const id = this.world.d.nav.spawnRoomOf(protoId);
    return id ? this.world.room(id) : null;
  },

  // ---------- MH ----------
  // 這個怪物是不是 MH：生身打 MH 只有一成傷害，懸賞與主線都要搭 MH 去打
  needsMH(proto) {
    const f = proto?.flags || [];
    return f.includes('machine') && /MH|座機/.test(proto.name || '');
  },

  mhHowTo(p) {
    const w = this.world;
    const owned = [...(p.mhOwned || []), ...(p.mhLoan ? [p.mhLoan] : [])];
    const hangars = [...w.rooms.values()].filter((r) => r.has('hangar')).map((r) => `「${r.name}」`).join('、');
    if (owned.length) return `你已經有 MH（${owned.map((k) => MODELS[k]?.name || k).join('、')}）：到機庫（${hangars}；travel 機庫）輸入 board 搭乘，MH 只能在戶外行動。`;
    const dealer = [...w.protos.values()].find((x) => x.kind === 'npc' && (x.flags || []).includes('mhdealer'));
    const at = dealer ? this.roomOf(dealer.id) : null;
    const cheapest = Math.min(...(dealer?.mhSale || []).map((k) => MODELS[k]?.price || Infinity));
    const loanOk = p.hasFamily?.('knight') || p.family === 'knight' || w.d.quest.current(p)?.id === 'battle';
    return `取得 MH：到${at ? `「${at.name}」` : '機庫'}（travel 機庫）向${dealer?.name || '機庫長'}買機（mhbuy 看機型與價錢，最便宜 ${Number.isFinite(cheapest) ? cheapest : '?'} 星團幣）`
      + (loanOk ? `；你也可以免費借練習機（ask ${dealer?.name || '機庫長'} about 借機）` : '；格利斯騎士團弟子，或正在執行主線「荒野之戰」的人可以免費借練習機')
      + '。在機庫輸入 board 搭乘；沒有法提瑪同乘只有五成性能。';
  },

  // ---------- 門派、法提瑪、異界 ----------
  familyHowTo(p) {
    const w = this.world;
    const groups = new Map();
    for (const f of Object.values(this.world.ed.families)) {
      const world = f.world || '星團';
      if (!groups.has(world)) groups.set(world, []);
      groups.get(world).push(f.name);
    }
    const here = p?.room?.() ? w.d.ui?.worldOf(p.room().zone) : null;
    const local = here && groups.has(here) ? `${here}有：${groups.get(here).join('、')}。` : '';
    return `拜師：每個區域通常可拜一位師父；${this.world.ed.extraSectWorlds.join('、')}因門派規模較大，各可多拜一位（每區最多兩位）。不同區域可以同時拜師，最多同時保有 ${this.world.ed.totalSlots} 門師門（10 個區域＋3 個加拜名額）；同區已有兩位想換，先叛出其中一門（betray 門派名 yes）或整區（betray 該區 yes）。${local}其他區域的門派見 help family。找收新人的師父（look 看誰是師父，ask 師父 about 拜師 打聽條件），輸入 bai 〈師父〉 入門。`;
  },

  fatimaHowTo(p) {
    const w = this.world;
    const meister = [...w.protos.values()].find((x) => x.kind === 'npc' && (x.flags || []).includes('meister')) || w.protos.get('capital/meister');
    const at = meister ? this.roomOf(meister.id) : null;
    const quest = w.d.quest.current(p)?.id === 'ceremony';
    return `取得法提瑪：到${at ? `「${at.name}」` : '法提瑪工房'}（王都中央廣場往東）輸入 attend 報名披露會，由法提瑪選擇主人${quest ? '（這次大師替你保舉，一定會被選中）' : '；要練氣境界以上，沒被選上要等下一場'}。一位騎士只能擁有一位法提瑪（help fatima）。`;
  },

  // ---------- 物品從哪裡來 ----------
  itemSource(itemId) {
    const w = this.world;
    const out = [];
    const it = w.protos.get(itemId);
    for (const npc of w.protos.values()) {
      if (npc.kind !== 'npc') continue;
      const ref = (r) => w.resolveId(npc.zone, r);
      const room = this.roomOf(npc.id);
      if (!room) continue;
      if ((npc.drops || []).some((d) => ref(d.item) === itemId)) out.push(`打倒${npc.name}（${room.name}）有機會掉落`);
      if ((npc.carry || []).some((c) => ref(c) === itemId) && !w.d.combat.isProtected(npc)) out.push(`${npc.name}（${room.name}）身上帶著`);
      if ((npc.shop?.sells || []).some((r) => ref(r) === itemId)) out.push(`${room.name}的${npc.name}有賣`);
    }
    for (const room of w.rooms.values()) if ((room.spawns || []).some((s) => s.kind === 'item' && s.id === itemId)) out.push(`「${room.name}」地上撿得到`);
    // 沒有掉落者、商店或地上來源時，反查劇情發放者，避免把玩家導向不存在的取得管道。
    if (!out.length && w.d.story?.lines) {
      for (const line of w.d.story.lines.values()) {
        const giverStep = line.steps.find((s) => (s.reward?.items || []).includes(itemId) && s.goal?.npc);
        if (!giverStep) continue;
        const npc = w.protos.get(giverStep.goal.npc);
        if (!npc) continue;
        const room = w.d.nav?.spawnRoomOf?.(giverStep.goal.npc);
        const rname = room ? w.room(room)?.name : '';
        out.push(`由${npc.name}${rname ? `（${rname}）` : ''}交付；若遺失可輸入 ask ${npc.name} about 補發 重新領取`);
        break;
      }
    }
    return out.length ? `${it?.name || itemId}：${out.slice(0, 3).join('；')}。` : '';
  },

  // ---------- 打怪：在哪裡、打不打得過、要不要 MH ----------
  killHint(p, targetId) {
    const w = this.world;
    const proto = w.protos.get(targetId);
    if (!proto) return [];
    const out = [];
    const room = this.roomOf(targetId);
    if (room) out.push(`${proto.name}在「${room.name}」（travel ${room.id}）。`);
    const power = w.d.skills.power(p);
    if (proto.level && proto.level > power + 5) out.push(`${proto.name}約 ${proto.level} 級，你目前 ${power} 級——先練功（hunt 看附近適合的對手）或找人組隊（help team）。`);
    if (this.needsMH(proto) && !p.mech) out.push(`${proto.name}是 MH，步行只能造成一成傷害，要搭乘 MH 去打。${this.mhHowTo(p)}`);
    return out;
  },

  // ---------- 劇情的前置條件 ----------
  storyLock(p, line) {
    const S = this.world.d.story;
    const need = (line.requires || []).filter((id) => !p.quests.linesDone?.includes(id)).map((id) => S.lines.get(id)).filter(Boolean);
    return need.map((l) => `要先完成劇情「${l.title}」：${S.startHint(l)}。`);
  },

  // ---------- 一個任務目標的所有條件說明 ----------
  goalHints(p, goal) {
    if (!goal) return [];
    const w = this.world;
    switch (goal.type) {
      case 'kill':
      case 'mhkill': {
        const out = this.killHint(p, goal.target);
        if (goal.type === 'mhkill' && !out.some((s) => s.includes('MH'))) out.push(`要搭乘 MH 擊毀。${p.mech ? '' : this.mhHowTo(p)}`);
        return out;
      }
      case 'duel':
      case 'survive': {
        const proto = w.protos.get(goal.target);
        const room = this.roomOf(goal.target);
        const out = [];
        if (room) out.push(`${proto?.name || goal.target}在「${room.name}」（travel ${room.id}）。`);
        if (goal.type === 'duel') {
          out.push(`劇情檢定戰：向${proto?.name || '對手'}切磋（fight ${proto?.name || ''} 或 duel ${proto?.name || ''}）；對方會壓制功力到你目前的實力，贏下切磋即推進，不必擊殺真身。`);
        } else {
          const rounds = Math.max(1, Math.round(Number(goal.rounds) || 3));
          out.push(`劇情撐招檢定：與${proto?.name || '對手'}交手並撐過 ${rounds} 回合（fight ${proto?.name || ''}）；不可落敗或昏迷，撐過即推進，不必擊殺真身。`);
        }
        return out;
      }
      case 'give':
      case 'collect': {
        const out = [];
        const need = goal.count || 1;
        const have = p.inv.filter((o) => o.protoId === goal.item).length;
        if (have < need) { const src = this.itemSource(goal.item); if (src) out.push(src); }
        if (goal.type === 'give' && goal.npc) { const r = this.roomOf(goal.npc); if (r) out.push(`交給${w.protos.get(goal.npc)?.name}（${r.name}）：give 〈物品〉 to 〈人物〉。`); }
        return out;
      }
      case 'ask': {
        const r = this.roomOf(goal.npc);
        return r ? [`${w.protos.get(goal.npc)?.name}在「${r.name}」（travel ${r.id}）。`] : [];
      }
      case 'enter': {
        const r = w.room(goal.room);
        return r ? [`走到「${r.name}」（travel ${r.id}）。`] : [];
      }
      case 'join': return p.sectList?.().length || p.family ? [] : [this.familyHowTo(p)];
      case 'fatima': return p.fatima ? [] : [this.fatimaHowTo(p)];
      case 'world': return [w.d.service.worldHint(p).trim()];
      case 'lines': return ['到各異界向當地的關鍵人物打聽劇情；quest 下方「可接的劇情・支線」與 stories 會列出從誰開始。', w.d.service.worldHint(p).trim()];
      default: return [];
    }
  },

  // 懸賞：目標在哪、要不要 MH
  bountyHints(p, b) {
    return b ? this.killHint(p, b.target) : [];
  },

  // 師門任務（擊殺／收集／送信）的「去哪裡、找誰、怎麼做」提示；log、sectQuest、ui.quest 共用。
  sectHints(p, s) {
    if (!s) return [];
    const w = this.world;
    const kind = s.kind || 'kill';
    const famName = FAMILIES[s.family]?.name || '本門';
    const giverId = s.giver || p.masterForFamily?.(s.family) || p.master;
    const giver = giverId ? w.protos.get(giverId) : null;
    if (s.n >= s.count) {
      if (!giver) return [`回去向${famName}的師父覆命：ask 師父 about 任務。`];
      const r = this.roomOf(giver.id);
      return [`回去向${giver.name}覆命${r ? `（${r.name}，travel ${r.id}）` : ''}：ask ${giver.name} about 任務。`];
    }
    if (kind === 'deliver') {
      const out = [];
      const npc = w.protos.get(s.target);
      const r = this.roomOf(s.target);
      if (npc && r) out.push(`${npc.name}在「${r.name}」（travel ${r.id}）。`);
      if (npc) out.push(`把${s.name}交給${npc.name}：give ${s.name} to ${npc.name}；送達後再回去向${giver?.name || '師父'}覆命。`);
      return out;
    }
    if (kind === 'collect') {
      const out = this.goalHints(p, { type: 'collect', item: s.item, count: s.count });
      if (s.hintNpc && w.protos.has(s.hintNpc)) out.push(...this.killHint(p, s.hintNpc));
      else if (s.hintRoom) {
        const r = w.room(s.hintRoom);
        if (r) out.push(`到「${r.name}」（travel ${r.id}）找${s.name}。`);
      }
      return out;
    }
    return this.killHint(p, s.target);
  },

  // ---------- v83：四欄任務導引（位置／等級／指令／前置） ----------
  worldKeyOf(zone) {
    const list = this.world.d.nav?.worlds?.() || [];
    return list.find((x) => x.zone === zone)?.key || null;
  },

  roomLocation(p, room) {
    if (!room) return '';
    const w = this.world;
    const world = w.d.ui?.worldOf?.(room.zone) || room.zone || w.ed.homeName;
    let s = `「${room.name}」（${world}）；travel ${room.name}`;
    const here = p?.room?.() ? w.d.nav.planet(p.room().id) : null;
    const there = w.d.nav.planet(room.id);
    if (here && there && here !== there) {
      if (String(there).startsWith('world:')) {
        const key = this.worldKeyOf(room.zone);
        if (key) s += `（或先 portal ${key}，再 travel ${room.name}）`;
      } else {
        s += `（跨行星：先到星港 fly，再 travel ${room.name}）`;
      }
    }
    return s;
  },

  goalRoomId(p, goal, ctx = {}) {
    const w = this.world;
    const nav = w.d.nav;
    if (ctx.roomId) return ctx.roomId;
    if (ctx.sect) return this.sectRoomId(p, ctx.sect);
    if (ctx.bounty) return nav.spawnRoomOf(ctx.bounty.target);
    if (!goal) return null;
    switch (goal.type) {
      case 'kill': case 'mhkill': case 'duel': case 'survive':
        return goal.room || nav.spawnRoomOf(goal.target);
      case 'ask': case 'give':
        return goal.room || nav.spawnRoomOf(goal.npc);
      case 'collect':
        return goal.room || nav.spawnRoomOf(goal.item) || nav.dropRoomOf(goal.item);
      case 'enter': return goal.room;
      case 'join': return this.world.ed.startZone === 'village' ? 'capital/training-yard' : null;
      case 'fatima': return 'capital/fatima-workshop';
      case 'world': case 'lines': return this.world.ed.gateRoom;
      case 'trial': return 'tower/hall';
      case 'chapter': {
        if (goal.room) return goal.room;
        const cid = goal.chapter || goal.id;
        if (cid === 'sect-legacy') {
          const mid = p.master || p.sectList?.()[0]?.master;
          return mid ? nav.spawnRoomOf(mid) : null;
        }
        if (cid === 'fillmore-restart') return 'fillmore/arena';
        if (cid === 'realm-ascend' || cid === 'grandmaster') return 'tower/hall';
        return null;
      }
      case 'realm': return null;
      default: return null;
    }
  },

  sectRoomId(p, s) {
    const w = this.world;
    const nav = w.d.nav;
    if (!s) return null;
    if (s.n >= s.count) {
      const giverId = s.giver || p.masterForFamily?.(s.family) || p.master;
      return giverId ? nav.spawnRoomOf(giverId) : null;
    }
    if ((s.kind || 'kill') === 'deliver') return nav.spawnRoomOf(s.target);
    if ((s.kind || 'kill') === 'collect') return s.hintRoom || nav.spawnRoomOf(s.hintNpc) || nav.dropRoomOf(s.item);
    return nav.spawnRoomOf(s.target);
  },

  targetLevel(p, goal, ctx = {}) {
    const w = this.world;
    if (ctx.sect) {
      const s = ctx.sect;
      if (s.n >= s.count) return null;
      if ((s.kind || 'kill') === 'collect') return w.protos.get(s.hintNpc)?.level ?? null;
      return w.protos.get(s.target)?.level ?? null;
    }
    if (ctx.bounty) return w.protos.get(ctx.bounty.target)?.level ?? null;
    if (!goal) return null;
    if (['kill', 'mhkill', 'duel', 'survive'].includes(goal.type)) return w.protos.get(goal.target)?.level ?? null;
    if (goal.type === 'ask' || goal.type === 'give') return w.protos.get(goal.npc)?.level ?? null;
    return null;
  },

  goalLevelText(p, goal, ctx = {}) {
    const w = this.world;
    const power = w.d.skills.power(p);
    const lvl = this.targetLevel(p, goal, ctx);
    const parts = [];
    if (lvl != null) {
      const gap = lvl - power;
      parts.push(`目標 Lv${lvl}／你目前 Lv${power}${gap > 0 ? `（高 ${gap} 級）` : gap < 0 ? `（低 ${Math.abs(gap)} 級）` : '（相當）'}`);
      if (gap > 15) parts.push('差距較大：先練功或組隊再挑戰');
      else if (gap > 5) parts.push('建議組隊或備足丹藥');
    } else {
      parts.push(`你目前 Lv${power}（此步驟無直接戰鬥目標）`);
    }
    const behind = ctx.behindCombat || ctx.line?.behindCombat || ctx.step?.behindCombat;
    const levels = ctx.levels || ctx.line?.levels || ctx.step?.levels || null;
    if (behind) {
      const nums = String(levels || '').match(/\d+/g)?.map(Number) || [];
      if (nums.length) {
        const hi = nums[nums.length - 1];
        parts.push(`必經敵區建議 Lv${nums[0]}–${hi}`);
        if (hi > power + 15) parts.push('先練功或組隊再穿越');
      } else parts.push('必經敵區（建議先練功或組隊）');
    }
    return parts.join('；');
  },

  sectCommand(p, s) {
    const w = this.world;
    const name = (id) => w.protos.get(id)?.name || id;
    const famName = FAMILIES[s.family]?.name || '本門';
    const giverId = s.giver || p.masterForFamily?.(s.family) || p.master;
    const giver = giverId ? w.protos.get(giverId) : null;
    if (s.n >= s.count) return giver ? `ask ${giver.name} about 任務` : `回${famName}找師父：ask 師父 about 任務`;
    const kind = s.kind || 'kill';
    if (kind === 'deliver') return `give ${s.name} to ${name(s.target)}`;
    if (kind === 'collect') return `collect ${s.name} ×${s.count}（目前 ${s.n || 0}/${s.count}）`;
    return `kill ${name(s.target)}${(s.count || 1) > 1 ? ` ×${s.count}` : ''}`;
  },

  goalCommand(p, goal, ctx = {}) {
    const w = this.world;
    const name = (id) => w.protos.get(id)?.name || id;
    if (ctx.sect) return this.sectCommand(p, ctx.sect);
    if (ctx.bounty) return `kill ${name(ctx.bounty.target)}（懸賞目標）`;
    if (!goal) return '';
    const rounds = Math.max(1, Math.round(Number(goal.rounds) || 3));
    switch (goal.type) {
      case 'kill': return `kill ${name(goal.target)}${(goal.count || 1) > 1 ? ` ×${goal.count}` : ''}`;
      case 'mhkill': return `${p.mech ? '' : 'board（先到機庫搭機）→ '}kill ${name(goal.target)}（MH 戰）`;
      case 'duel': return `duel ${name(goal.target)}（或 fight ${name(goal.target)}）`;
      case 'survive': return `fight ${name(goal.target)}（撐過 ${rounds} 回合）`;
      case 'ask': return `ask ${name(goal.npc)} about ${String(goal.topic || '劇情').split('|')[0]}`;
      case 'give': return `give ${name(goal.item)} to ${name(goal.npc)}`;
      case 'collect': {
        const need = goal.count || 1;
        const have = p.inv.filter((o) => o.protoId === goal.item).length;
        const src = this.itemSource(goal.item) || '打倒掉落者或向商店取得';
        return `collect ${name(goal.item)} ×${need}（目前 ${have}/${need}；${src}）`;
      }
      case 'enter': return `travel ${w.room(goal.room)?.name || goal.room}（enter ${goal.room}）`;
      case 'join': return 'bai 〈各地師父〉（help family 查名單）';
      case 'fatima': return 'attend（王都法提瑪工房）';
      case 'world': return 'portal 〈世界名〉（萬界星門）';
      case 'lines': return 'stories（看可接劇情）→ ask 〈NPC〉 about 〈話題〉';
      case 'trial': return 'tower（通過第 30 層）或完成任一宗師檢定劇情（stories）';
      case 'realm': return 'breakthrough（煉虛圓滿→合體）或完成《九重天劫・問道凌霄》';
      case 'chapter': {
        const cid = goal.chapter || goal.id;
        if (cid === 'fillmore-restart') return 'refit engine（或 armor／sword）；fight 巴洛（fillmore/arena）→ quest';
        if (cid === 'sect-legacy') return 'contribute（達 50）；bai 二階掌門或 contribute exchange token → quest';
        if (cid === 'scholars') return 'stories（完成 10 條異界劇情，涵蓋至少 4 個世界）→ quest';
        if (cid === 'realm-ascend') return 'breakthrough（合體）或完成《九重天劫》→ quest';
        if (cid === 'grandmaster') return 'tower（第 30 層）或完成宗師檢定劇情 → quest';
        return 'quest（查看章節進度；條件達成後自動確認）';
      }
      default: return '';
    }
  },

  goalPrereq(p, goal, ctx = {}) {
    const w = this.world;
    const parts = [];
    if (ctx.line) {
      const unmet = (ctx.line.requires || []).filter((id) => !p.quests.linesDone?.includes(id));
      if (unmet.length) {
        const titles = unmet.map((id) => w.d.story?.lines.get(id)?.title || id);
        parts.push(`前置：先完成〈${titles.join('〉、〈')}〉`);
      } else if (ctx.line.requires?.length) parts.push(`前置：已完成〈${ctx.line.requires.map((id) => w.d.story?.lines.get(id)?.title || id).join('〉、〈')}〉`);
    }
    if (ctx.sect) {
      const s = ctx.sect;
      const famName = FAMILIES[s.family]?.name || '本門';
      const contrib = s.family ? (p.sectForFamily?.(s.family)?.contrib ?? p.contrib ?? 0) : (p.contrib ?? 0);
      parts.push(`${famName}師門任務（師門貢獻 ${contrib}）；${s.n >= s.count ? '已達標，回師父處覆命' : '完成後回本門師父覆命'}`);
    }
    if (ctx.bounty) parts.push('懸賞目標：向懸賞榜接案後前往；可用 MH 或組隊');
    if (goal?.type === 'mhkill' || (goal?.target && this.needsMH(w.protos.get(goal.target)))) {
      parts.push(p.mech ? '已搭乘 MH；MH 戰中擊毀目標' : '需先到機庫 board 搭乘 MH（沒有法提瑪只有五成性能）');
    }
    if (goal?.type === 'fatima') parts.push(p.fatima ? '已有法提瑪' : '需先到王都法提瑪工房 attend 取得法提瑪');
    if (goal?.type === 'join') parts.push('尚未拜師；到王都或各異界找師父 bai 入門');
    if (goal?.type === 'duel') {
      const who = w.protos.get(goal.target)?.name || goal.target;
      parts.push(`切磋檢定：用 duel／fight 與${who}切磋（對方壓制功力），打掉對方半數氣血（50%）取勝即過關，非擊殺真身`);
    }
    if (goal?.type === 'survive') {
      const who = w.protos.get(goal.target)?.name || goal.target;
      parts.push(`切磋檢定：與${who}交手並撐過 ${Math.max(1, Math.round(Number(goal.rounds) || 3))} 回合即過關，非擊殺真身`);
    }
    const target = goal?.target ? w.protos.get(goal.target) : null;
    if (target?.aggressiveWhen) parts.push('此目標平時中立，只在對應劇情區間轉為敵對；先確認劇情進度');
    if (ctx.line?.behindCombat || ctx.step?.behindCombat || ctx.behindCombat) parts.push('此線位於敵區深處（behindCombat）：需先穿越必經敵區，建議先練功或組隊');
    if (goal?.type === 'collect') {
      const need = goal.count || 1;
      const have = p.inv.filter((o) => o.protoId === goal.item).length;
      if (have < need) {
        const src = this.itemSource(goal.item) || '可打倒掉落者、開箱或向商店取得';
        parts.push(`背包目前 ${have}/${need}；${src}`);
      }
    }
    if (goal?.type === 'realm') parts.push(`境界條件：${goal.minRealm ?? 7} 階以上（合體）${goal.story ? `，或完成劇情〈${w.d.story?.lines.get(goal.story)?.title || goal.story}〉` : ''}`);
    if (goal?.type === 'trial') parts.push(`試煉塔 ${goal.tower ?? 30} 層${goal.stories?.length ? `，或完成任一條宗師檢定劇情：${goal.stories.map((id) => `〈${w.d.story?.lines.get(id)?.title || id}〉`).join('、')}` : ''}`);
    if (goal?.type === 'chapter') {
      const cid = goal.chapter || goal.id;
      if (cid === 'fillmore-restart') parts.push('章節條件：MH 改裝至少一階（refit engine／armor／sword）＋在費摩爾競技場勝過巴洛一次（fight／duel）');
      else if (cid === 'sect-legacy') parts.push('章節條件：任一師門貢獻達 50，並拜入二階掌門或兌換本派鎮派信物');
      else if (cid === 'scholars') parts.push(`章節條件：完成 ${goal.count ?? 10} 條異界劇情，且涵蓋至少 ${goal.worlds ?? 4} 個世界`);
      else if (cid === 'realm-ascend') parts.push('章節條件：突破至合體境（第 7 境），或完成《九重天劫・問道凌霄》');
      else if (cid === 'grandmaster') parts.push('章節條件：通過試煉塔第 30 層，或完成任一宗師檢定劇情');
    }
    if (ctx.kind === 'escort') parts.push('押鏢途中不可離線／放棄；成功冷卻 1200 pulses，放棄或失敗冷卻 600 pulses');
    if (ctx.kind === 'track' || ctx.kind === 'wanted') parts.push('海捕文書線索需依序走訪；完成冷卻 1200 pulses，放棄冷卻 600 pulses');
    return parts.length ? parts.join('；') : '無特殊前置；依步驟執行即可';
  },

  questGuide(p, goal, ctx = {}) {
    const w = this.world;
    const room = w.room(ctx.roomId || this.goalRoomId(p, goal, ctx));
    const location = ctx.location || this.roomLocation(p, room) || '依任務提示前往';
    return {
      location,
      level: this.goalLevelText(p, goal, ctx),
      command: this.goalCommand(p, goal, ctx) || '依任務提示操作',
      prerequisite: this.goalPrereq(p, goal, ctx),
    };
  },

  entryGuide(p, entry) {
    if (!entry || entry.guide) return entry;
    const w = this.world;
    if (entry.kind === 'escort' || entry.kind === 'track' || entry.kind === 'wanted') {
      const roomId = w.d.nav.questRoom(p);
      const room = w.room(roomId);
      const location = this.roomLocation(p, room) || '依任務提示前往';
      let level;
      const power = w.d.skills.power(p);
      if (entry.kind === 'escort') {
        const e = p.escort;
        const mobs = (e?.mobs || []).map((m) => Number(m.level)).filter(Number.isFinite);
        const lv = mobs.length ? Math.max(...mobs) : null;
        level = lv != null ? `劫鏢賊 Lv${lv}／你目前 Lv${power}${lv > power + 15 ? '；差距較大：先練功或組隊' : ''}` : `你目前 Lv${power}；依路線波次迎敵`;
      } else {
        const lv = Number(p.track?.level);
        level = Number.isFinite(lv) ? `江洋大盜 Lv${lv}／你目前 Lv${power}${lv > power + 15 ? '；差距較大：先練功或組隊' : ''}` : `你目前 Lv${power}；依海捕文書線索追查`;
      }
      const command = entry.kind === 'escort'
        ? (p.escort?.stage === 'arrived' ? 'escort report（或 escort）回報交差' : 'escort（查看押鏢路線／回報）；travel quest 自動帶路')
        : (p.track?.stage === 'return' ? 'track report（回六扇門覆命）' : 'track status／track go；擊敗大盜後 track capture 或回報');
      const guide = {
        location,
        level,
        command,
        prerequisite: this.goalPrereq(p, null, { kind: entry.kind }),
      };
      return { ...entry, guide };
    }
    return entry;
  },

  questTargetRooms(p) {
    const w = this.world;
    const nav = w.d.nav;
    const out = new Set();
    const add = (id) => { if (id && w.room(id)) out.add(id); };
    const main = this.world.ed.main[p.quests.main.step];
    if (main) add(this.goalRoomId(p, main.goal, { kind: 'main' }));
    for (const [line, st] of w.d.story?.active(p) || []) {
      const step = w.d.story.current(line, st);
      if (step) add(this.goalRoomId(p, step.goal, { line, step }));
    }
    for (const s of w.d.quest?.sectList?.(p) || (p.quests.sect ? [p.quests.sect] : [])) {
      add(this.sectRoomId(p, s));
    }
    if (p.quests.bounty) add(nav.spawnRoomOf(p.quests.bounty.target));
    if (p.escort || p.track) add(nav.questRoom(p));
    return out;
  },

  // 文字版：每條加上「條件」前綴
  text(lines, indent = '  ') {
    return lines.filter(Boolean).map((l) => `${indent}{CYN}▸ ${l}{NOR}\n`).join('');
  },
};

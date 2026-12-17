// REQUIRE_D：任務的額外條件與取得方法。主線、師門、懸賞、劇情遇到「需要 MH」「需要法提瑪」「要先拜師」
// 「要先完成前一條劇情」「要交出某件東西」這類條件時，一律說清楚去哪裡、找誰、怎麼做。

import { FAMILIES, EXTRA_SECT_WORLDS, SECT_TOTAL_SLOTS } from '../realms.js';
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
    for (const f of Object.values(FAMILIES)) {
      const world = f.world || '星團';
      if (!groups.has(world)) groups.set(world, []);
      groups.get(world).push(f.name);
    }
    const here = p?.room?.() ? w.d.ui?.worldOf(p.room().zone) : null;
    const local = here && groups.has(here) ? `${here}有：${groups.get(here).join('、')}。` : '';
    return `拜師：每個區域通常可拜一位師父；${EXTRA_SECT_WORLDS.join('、')}因門派規模較大，各可多拜一位（每區最多兩位）。不同區域可以同時拜師，最多同時保有 ${SECT_TOTAL_SLOTS} 門師門（10 個區域＋3 個加拜名額）；同區已有兩位想換，先叛出其中一門（betray 門派名 yes）或整區（betray 該區 yes）。${local}其他區域的門派見 help family。找收新人的師父（look 看誰是師父，ask 師父 about 拜師 打聽條件），輸入 bai 〈師父〉 入門。`;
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

  // 文字版：每條加上「條件」前綴
  text(lines, indent = '  ') {
    return lines.filter(Boolean).map((l) => `${indent}{CYN}▸ ${l}{NOR}\n`).join('');
  },
};

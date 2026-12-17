// 百曉生兵器譜：真正的實力榜（依 skills.power 排行線上玩家＋所有活著的模擬玩家）。
// 與 usr.js 的 top（經驗／境界／財富／名望／塔）分開；top 保留原功能，ranking 是新指令。

import { REALMS, FAMILIES } from '../realms.js';
import { SIM_SECTS } from '../content/sims.js';

const CN_NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
export const RANK_TITLE_PREFIX = '兵器譜第';
export const RANK_TITLES = Object.freeze(CN_NUM.map((n) => `${RANK_TITLE_PREFIX}${n}`));
export const RANK_TITLE_COUNT = RANK_TITLES.length;

export function rankTitle(index) {
  return RANK_TITLES[index] || '';
}

export function isRankTitle(title) {
  return typeof title === 'string' && title.startsWith(RANK_TITLE_PREFIX);
}

function simInfo(npc) {
  const sectId = npc.sim?.sect;
  const def = SIM_SECTS.find((s) => s.id === sectId);
  const isFamily = !!(sectId && FAMILIES[sectId]);
  return {
    sectId,
    family: isFamily ? sectId : null,
    familyName: isFamily ? (FAMILIES[sectId].name || sectId) : (def?.name || '模擬玩家'),
  };
}

// 全部排行（玩家＋模擬玩家），供 ranking、測試與其他 daemon 使用。
export function rankingEntries(w, { includePlayers = true, includeSims = true } = {}) {
  const S = w.d.skills;
  const out = [];
  const seen = new Set();
  if (includePlayers) {
    for (const p of w.players?.values?.() || []) {
      if (!p || p.ghost || seen.has(p.uid ?? p.id)) continue;
      if (p.uid !== undefined) seen.add(p.uid);
      const power = Number(S.power(p)) || 0;
      const family = p.family || p.sectList?.()?.[0]?.family || null;
      out.push({
        kind: 'player', ref: p, id: p.id, name: p.name, power,
        levelText: `境${REALMS[p.realm]?.name || '凡人'}`,
        family, familyName: family ? (FAMILIES[family]?.name || w.d.rank.familyName(family)) : '無門無派',
        exp: Number(p.exp) || 0,
      });
    }
  }
  if (includeSims) {
    const sims = w.d.sim?.all?.() || [...(w.livings || [])].filter((l) => l.sim && l.env && !l.dead);
    for (const npc of sims) {
      if (!npc || npc.dead || seen.has(npc.uid)) continue;
      seen.add(npc.uid);
      const info = simInfo(npc);
      const power = Number(S.power(npc)) || Number(npc.level) || 0;
      out.push({
        kind: 'sim', ref: npc, id: npc.protoId, name: npc.name, power,
        levelText: `Lv${npc.level}`,
        family: info.family, familyName: info.familyName,
        exp: Number(npc.exp) || 0,
      });
    }
  }
  out.sort((a, b) => (b.power - a.power) || (b.exp - a.exp) || String(a.name).localeCompare(String(b.name), 'zh-Hant'));
  out.forEach((e, i) => { e.rank = i + 1; e.rankTitle = rankTitle(i); });
  return out;
}

// 即時授予玩家兵器譜前十稱號；離開前十者移除舊的兵器譜稱號（不動其他故事／師門稱號）。
export function refreshRankingTitles(w, entries = null) {
  const list = entries || rankingEntries(w);
  const top = list.slice(0, RANK_TITLE_COUNT);
  const topPlayers = new Map();
  top.forEach((e, i) => { if (e.kind === 'player') topPlayers.set(e.ref, RANK_TITLES[i]); });
  for (const p of w.players?.values?.() || []) {
    if (!p || p.ghost) continue;
    if (!Array.isArray(p.titles)) p.titles = [];
    const nonRank = p.titles.filter((t) => !isRankTitle(t));
    const t = topPlayers.get(p);
    if (t) {
      p.titles = [...nonRank, t];
      p.title = t;
    } else {
      p.titles = nonRank;
      if (isRankTitle(p.title)) p.title = nonRank[nonRank.length - 1] || '';
    }
  }
  // 把名次寫回 entries，讓輸出與持久稱號一致（給玩家實例）。
  top.forEach((e, i) => { e.rankTitle = RANK_TITLES[i]; });
  return { top, topPlayers, entries: list };
}

export default [
  {
    name: 'ranking', aliases: ['兵器譜', '百曉生兵器譜', '兵器谱', '實力榜'], free: true,
    usage: 'ranking', help: '查看百曉生兵器譜：依實力（skills.power）排行線上玩家與 168 名模擬玩家的前 10 名，顯示稱號、門派、等級與實力。前十名玩家可獲得「兵器譜第一」～「兵器譜第十」專屬稱號（即時更新）；top 仍保留原本的經驗／境界等排行榜。',
    fn(me, arg, w) {
      const before = rankingEntries(w);
      const { top } = refreshRankingTitles(w, before);
      // 重新計算（稱號更新後玩家實例不變；排序不受稱號影響，但保持與 refresh 的 top 一致）
      const out = [];
      out.push('{HIY}◤ 百曉生兵器譜 ◢{NOR} {WHT}（依實力排行：線上玩家＋模擬玩家）{NOR}');
      if (!top.length) {
        out.push('  兵器譜上暫時空無一人。');
      } else {
        for (const e of top) {
          const kind = e.kind === 'player' ? '玩家' : '模擬玩家';
          const title = e.rankTitle || RANK_TITLES[top.indexOf(e)];
          out.push(`  ${String(e.rank).padStart(2)}. {HIW}${e.name}{NOR}（${kind}）・${e.familyName}・${e.levelText}・實力 {HIY}${e.power}{NOR}　稱號「${title}」`);
        }
      }
      const mine = before.find((e) => e.kind === 'player' && e.ref === me);
      if (mine) {
        const myTitle = mine.rank <= RANK_TITLE_COUNT ? `兵器譜第${CN_NUM[mine.rank - 1]}` : null;
        if (mine.rank <= RANK_TITLE_COUNT) out.push(`{HIG}你的名次：第 ${mine.rank} 名（實力 ${mine.power}）→ 獲得稱號「${myTitle}」{NOR}`);
        else out.push(`{CYN}你的名次：第 ${mine.rank} 名（實力 ${mine.power}）；前十名才能獲得兵器譜稱號。{NOR}`);
      }
      me.tell(out.join('\n') + '\n');
    },
  },
];

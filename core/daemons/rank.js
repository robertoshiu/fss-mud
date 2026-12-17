// RANK_D：依門派與境界給稱號；劍聖是全伺服器唯一的稱號。

import { FAMILIES, NO_FAMILY_RANKS, REALMS } from '../realms.js';

export default {
  init(world) {
    this.world = world;
  },

  familyName(f) {
    return FAMILIES[f]?.name || '無門無派';
  },

  rankNameFor(family, realm) {
    const list = FAMILIES[family]?.ranks || NO_FAMILY_RANKS;
    const r = Math.max(0, realm || 0);
    // 門派 ranks 目前有六個稱號（凡人～化神）；煉虛／合體／大乘沿用高階通用的修真尊號，
    // 無門無派的 NO_FAMILY_RANKS 則已直接列到九階。
    if (r >= list.length) return HIGH_REALM_RANKS[r - list.length] || list[list.length - 1];
    return list[r];
  },

  rankName(p) {
    return this.rankNameFor(p.family, p.realm);
  },

  title(p) {
    const parts = [];
    if (this.world.state.kensei === p.id) parts.push('{HIY}【劍聖】{NOR}');
    else if (p.wiz >= 1) parts.push(`{HIM}【${WIZ_NAMES[p.wiz]}】{NOR}`);
    if (p.nation) {
      const n = this.world.state.nations[p.nation];
      if (n) parts.push(`{HIG}${n.name}${n.members[p.id] || '國民'}{NOR}`);
    }
    const sects = p.sectList?.() || (p.family ? [{ family: p.family }] : []);
    if (sects.length) parts.push(`{CYN}${sects.map((s) => `${this.familyName(s.family)}${this.rankNameFor(s.family, p.realm)}`).join('、')}{NOR}`);
    else parts.push(`{CYN}${this.familyName(null)}${this.rankNameFor(null, p.realm)}{NOR}`);
    if (p.title) parts.push(`「${p.title}」`);
    return parts.join(' ');
  },

  // 玩家在某一區域實際擁有的稱號：每個師門一個稱號（例如「天下會幫主」），
  // 加上在該區劇情線／主線／試煉塔拿到的稱號。用於區域稱號的複數型主動怪威懾。
  regionOfZone(zoneId) {
    return this.world.zones.get(zoneId)?.world?.name || '星團';
  },

  titlesOfRegion(region) {
    const titles = new Set();
    if (region === '星團') {
      titles.add('星墜之子');
      titles.add('萬界行者');
      titles.add('登塔者');
    }
    const story = this.world.d.story;
    if (story?.lines) {
      for (const line of story.lines.values()) {
        if (this.regionOfZone(line.zone) !== region) continue;
        for (const st of line.steps || []) if (st.reward?.title) titles.add(st.reward.title);
      }
    }
    return titles;
  },

  titleCountInRegion(p, region) {
    const sects = p.sectsInRegion?.(region) || (p.family && FAMILIES[p.family]?.world === region ? [{ family: p.family }] : []);
    const owned = new Set([...(p.titles || []), ...(p.title ? [p.title] : [])]);
    let story = 0;
    if (owned.size) {
      const regional = this.titlesOfRegion(region);
      const familyNames = sects.map((s) => FAMILIES[s.family]?.name).filter(Boolean);
      for (const t of owned) if (regional.has(t) || familyNames.some((n) => t.startsWith(n))) story++;
    }
    return { sect: sects.length, story, total: sects.length + story };
  },

  // 每 1 個區域稱號：複數型主動怪高出玩家 10 級以內不主動出手；2 個 → 20 級，依此類推。
  aggroTitleGap(p, region) {
    return this.titleCountInRegion(p, region).total * 10;
  },

  realmName(p) {
    return REALMS[p.realm || 0].name;
  },
};

// 煉虛／合體／大乘的通用高階稱號（各門派沿用；避免新境界在 score／title 出現 undefined）。
export const HIGH_REALM_RANKS = ['煉虛宗師', '合體至尊', '大乘仙人'];

export const WIZ_NAMES = ['玩家', '仙人', '見習巫師', '巫師', '大巫師', '天神'];
export const WIZ_IDS = ['(player)', '(immortal)', '(apprentice)', '(wizard)', '(arch)', '(admin)'];

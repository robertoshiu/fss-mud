// HERE_D：「所在」面板——網頁客戶端的房間卡。把 look 看得到的東西整理成結構化資料：
// 房名、描述、時辰天氣、出口（含通往哪裡）、人物、地上的東西、能做的事。格式見 docs/client-protocol.md。
// 由 ui.js 的 push 機制推送（內容有變才送）。

import { Item, Npc, Player } from '../entity.js';
import { SHICHEN } from './nature.js';
import { sceneOf } from '../content/terrain.js';

const first = (topic) => String(topic || '').split('|')[0];
// 房名、人名裡不該有色碼；以防萬一還是去掉
const plain = (s) => String(s ?? '').replace(/\{[A-Z]{3}\}/g, '');

export default {
  init(world) {
    this.world = world;
    this.scenes = new Map(); // 房間 id → 地貌；內容不會變，算一次就好
  },

  scene(room) {
    if (!this.scenes.has(room.id)) this.scenes.set(room.id, sceneOf(room, this.world.zones.get(room.zone)));
    return this.scenes.get(room.id);
  },

  build(p) {
    const w = this.world;
    const room = p.room();
    if (!room) return null;
    const S = w.d.service;
    const danger = S?.exitDangers(p, room) || {};
    const now = w.d.nature.now();
    const weather = w.d.nature.weathers[w.d.nature.weather]?.name || '';
    return {
      id: room.id,
      name: plain(room.name),
      zone: w.zones.get(room.zone)?.name || '',
      desc: room.desc,
      outdoor: !!room.outdoor,
      hour: now.shichen, // 0–11，子時起算
      weather,
      when: room.outdoor ? `${SHICHEN[now.shichen]}時，${weather}` : `${SHICHEN[now.shichen]}時`,
      scene: this.scene(room),
      tags: [room.has('safe') && '安全', room.has('training') && '練功地', room.has('dark') && '昏暗'].filter(Boolean),
      exits: Object.entries(room.exits).map(([dir, to]) => {
        const t = w.room(to);
        return { dir, name: plain(t?.name || ''), danger: danger[dir] || null, level: danger[dir] ? S.dangerOf(to) : 0 };
      }),
      people: this.people(p, room),
      things: this.things(room),
      can: S?.actionsAt(room) || [],
      restCost: S?.canRestHere(room) ? S.restCost(p) : 0,
    };
  },

  // ---------- 人物 ----------
  people(p, room) {
    const w = this.world;
    const marks = w.d.ui.npcMarks(p, room) || {};
    const groups = new Map();
    for (const l of room.livings()) {
      if (l === p) continue;
      const kind = this.kindOf(l);
      // 同種又沒在打架的怪物疊成一張（後山野豬 ×3）
      const k = (kind === 'foe' || kind === 'beast') && !l.isFighting() && l.unconscious <= 0 ? l.protoId : `u${l.uid}`;
      const g = groups.get(k);
      if (g) g.count++;
      else groups.set(k, { l, kind, count: 1 });
    }
    const order = { boss: 1, foe: 2, beast: 2, folk: 1, sim: 3, player: 0 };
    return [...groups.values()].map(({ l, kind, count }) => {
      const mark = l.protoId ? marks[l.protoId]?.mark || '' : '';
      const fightable = l instanceof Npc && !w.d.combat.isProtected(l) && !l.isFatima;
      const block = fightable ? w.d.combat.challengeBlock(p, l) : null;
      const title = l instanceof Player ? w.d.rank.title(l) : l.title;
      return {
        key: `@${l.uid}`,
        name: plain(l.name),
        title: plain(title || ''),
        glyph: this.glyphOf(l, kind),
        kind, count,
        level: fightable && l.level ? l.level : 0,
        diff: fightable ? w.d.combat.diffColor(p, l).slice(1, 4) : '',
        mark,
        state: l.unconscious > 0 ? '昏迷' : l.isFighting() ? '戰鬥中' : l.ghost ? '魂魄' : l.wanted > 0 ? '通緝犯' : block ? (block.kind === 'strong' ? '不可挑戰' : `${block.rounds} 回合後再戰`) : '',
        quest: mark.includes('?') || mark.includes('!') ? this.questDo(p, l) : null,
        can: this.canDo(p, l, kind, fightable),
      };
    }).sort((a, b) => (b.mark ? 1 : 0) - (a.mark ? 1 : 0) || order[a.kind] - order[b.kind]);
  },

  kindOf(l) {
    if (l instanceof Player) return 'player';
    if (l.sim) return 'sim';
    if (l.rank === 'boss') return 'boss';
    if (l.has?.('animal')) return 'beast';
    if (this.world.d.combat.isProtected(l) || l.isFatima || l.master || l.shop || l.has?.('spar')) return 'folk';
    // 有話可說的（不只預設回應）當作可以打交道的人
    return Object.keys(l.proto?.ask || {}).some((k) => k !== 'default') ? 'folk' : 'foe';
  },

  // 一個字代表一個人：野獸取最後一字（灰狼→狼），人取第一個字（柳里正→柳）
  glyphOf(l, kind) {
    const s = [...plain(l.name).replace(/[^\p{Script=Han}A-Za-z]/gu, '')];
    if (l.proto?.glyph) return l.proto.glyph;
    if (kind !== 'beast' && s.length > 1 && '阿小老'.includes(s[0])) s.shift(); // 阿喜→喜、小石頭→石、老何→何
    return (kind === 'beast' ? s[s.length - 1] : s[0]) || '？';
  },

  canDo(p, l, kind, fightable) {
    if (kind === 'player' || kind === 'sim') return [];
    const pub = l.master?.public;
    return [
      !this.isBeastly(l) && 'talk',
      l.shop && 'shop',
      l.master && !pub && 'bai',
      l.master && 'skills',
      l.master && 'learn',
      (l.has('spar') || l.master) && 'fight',
      fightable && 'consider',
      fightable && 'kill',
    ].filter(Boolean);
  },
  isBeastly(l) {
    return !!l.has?.('animal');
  },

  // 名字旁有 ! 或 ? 的人：直接給出那一步要下的指令，玩家不用自己猜話題
  questDo(p, npc) {
    const w = this.world;
    const key = `@${npc.uid}`;
    const step = (goal, title) => {
      if (goal.npc !== npc.protoId) return null;
      if (goal.type === 'ask') return { label: `問「${first(goal.topic)}」`, cmd: `ask ${key} about ${first(goal.topic)}`, title };
      const it = p.inv.find((x) => x instanceof Item && x.protoId === goal.item);
      return it ? { label: `交出${plain(it.name)}`, cmd: `give @${it.uid} to ${key}`, title } : null;
    };
    const main = w.ed.main[p.quests.main.step];
    const found = main?.goal && ['ask', 'give'].includes(main.goal.type) ? step(main.goal, main.title) : null;
    if (found) return found;
    for (const [line, st] of w.d.story?.active?.(p) || []) {
      const cur = w.d.story.current(line, st);
      const r = cur?.goal && ['ask', 'give'].includes(cur.goal.type) ? step(cur.goal, line.title) : null;
      if (r) return r;
    }
    for (const s of w.d.quest?.sectList?.(p) || []) {
      const giver = s.giver || p.masterForFamily?.(s.family) || p.master;
      if (s.n >= s.count && giver === npc.protoId) return { label: '回報師門任務', cmd: `ask ${key} about 任務`, title: '師門任務' };
    }
    for (const { line, locked } of w.d.story?.available?.(p, true) || []) {
      if (!locked && line.giver === npc.protoId && line.topic) return { label: `問「${first(line.topic)}」`, cmd: `ask ${key} about ${first(line.topic)}`, title: line.title };
    }
    return null;
  },

  // ---------- 地上的東西 ----------
  things(room) {
    const groups = new Map();
    for (const it of room.items()) {
      const k = it.quality && it.quality !== 'common' ? `u${it.uid}` : it.protoId || `u${it.uid}`;
      const g = groups.get(k);
      if (g) g.count++;
      else groups.set(k, { it, count: 1 });
    }
    return [...groups.values()].map(({ it, count }) => ({
      key: `@${it.uid}`, name: plain(it.name), quality: it.quality || 'common', count,
      kind: it.type === 'corpse' ? 'corpse' : 'item', fixed: it.type !== 'corpse' && it.has('noget'),
    }));
  },
};

// STORY_D：異界劇情線。每個區域檔可以有一條 story，另外的支線放在 stories 陣列（格式見 docs/content-schema.md「劇情線」）。
// 玩家資料：p.quests.lines = { 劇情id: { step, n } }，p.quests.linesDone = [劇情id]

const DEFAULT_TOPICS = '劇情|故事|任務|委託|quest';
const match = (topic, keys) => String(keys).split('|').some((k) => k === topic || k.toLowerCase() === String(topic).toLowerCase());

export default {
  init(world) {
    this.world = world;
    this.cache = null;
  },

  // 從所有區域收集劇情線，並把本地 id 換成完整 id
  get lines() {
    if (this.cache) return this.cache;
    const w = this.world;
    const out = new Map();
    for (const z of w.zones.values()) {
      for (const [i, s] of (z.stories || []).entries()) {
      const R = (ref) => (ref ? w.resolveId(z.id, ref) : ref);
      // 第一條用區域 id（舊存檔的進度沿用），其他支線要自己寫 id
      const id = s.id || (i === 0 ? z.id : `${z.id}-${i + 1}`);
      out.set(id, {
        ...s, id, zone: z.id, giver: R(s.giver),
        requires: (s.requires || []).map((x) => (x.includes('/') || x.startsWith('w-') ? x : x === 'main' ? z.id : `${z.id}-${x}`)),
        steps: (s.steps || []).map((st) => ({
          ...st,
          goal: { ...st.goal, npc: R(st.goal.npc), target: R(st.goal.target), item: R(st.goal.item), room: R(st.goal.room) },
          reward: { ...(st.reward || {}), items: (st.reward?.items || []).map(R) },
        })),
      });
      }
    }
    this.cache = out;
    return out;
  },

  ensure(p) {
    p.quests.lines ||= {};
    p.quests.linesDone ||= [];
  },

  active(p) {
    this.ensure(p);
    return Object.entries(p.quests.lines).map(([id, st]) => [this.lines.get(id), st]).filter(([l]) => l);
  },

  current(line, st) {
    return line.steps[st.step] || null;
  },

  // 已經寫成「某某說：「……」」的句子直接當敘述，不再包一層「某某說道：」
  speak(p, npc, text) {
    if (/：「/.test(text)) p.tell(`${text}\n`);
    else npc.say(text);
  },

  // 問 NPC：開始劇情、或推進 ask 類型的步驟
  onAsk(p, npc, topic) {
    this.ensure(p);
    for (const [line, st] of this.active(p)) {
      const step = this.current(line, st);
      if (step?.goal.type === 'ask' && npc.protoId === step.goal.npc && match(topic, step.goal.topic)) {
        this.advance(p, line);
        return true;
      }
    }
    for (const line of this.lines.values()) {
      if (npc.protoId !== line.giver) continue;
      if (!match(topic, line.topic ? `${line.topic}|${DEFAULT_TOPICS}` : DEFAULT_TOPICS)) continue;
      if (p.quests.linesDone.includes(line.id)) {
        this.speak(p, npc, line.thanks || '你為這裡做的一切，我們都記在心裡。');
        return true;
      }
      const st = p.quests.lines[line.id];
      if (st) {
        const step = this.current(line, st);
        npc.say(step ? `${step.title}——${step.desc}` : '就快結束了。');
        return true;
      }
      // 需要先完成的劇情（requires：劇情 id 陣列，本區的可以只寫本地 id）
      const need = (line.requires || []).filter((id) => !p.quests.linesDone.includes(id));
      if (need.length) {
        this.speak(p, npc, line.locked || `這件事還輪不到你。先把「${need.map((id) => this.lines.get(id)?.title || id).join('」「')}」辦完再說。`);
        return true;
      }
      this.start(p, line);
      return true;
    }
    return false;
  },

  start(p, line) {
    const w = this.world;
    const power = w.d.skills.power(p);
    p.quests.lines[line.id] = { step: 0, n: 0 };
    p.tell(`\n{HIM}◆ 劇情線「${line.title}」開始{NOR}\n${line.intro || ''}\n`);
    if (line.min && power < line.min) p.tell(`{YEL}（提醒：這條劇情建議實力 ${line.min} 以上，你目前約 ${power}。）{NOR}\n`);
    this.showStep(p, line);
    this.checkCollect(p, line);
  },

  showStep(p, line) {
    const st = p.quests.lines[line.id];
    const step = st && this.current(line, st);
    if (step) p.tell(`{HIM}【${line.title} ${st.step + 1}/${line.steps.length}】${step.title}{NOR}：${step.desc}\n`);
  },

  advance(p, line) {
    const w = this.world;
    const st = p.quests.lines[line.id];
    const step = this.current(line, st);
    if (!step) return;
    p.tell(`\n{HIM}◆「${line.title}」${step.title} 完成！{NOR}\n${step.done || ''}\n`);
    const r = step.reward || {};
    const got = [];
    if (r.exp) {
      p.exp += r.exp;
      got.push(`${r.exp} 點經驗`);
    }
    if (r.pot) {
      p.pot = Math.min(w.d.combat.potCap(p), p.pot + r.pot);
      got.push(`${r.pot} 點潛能`);
    }
    if (r.gold) {
      p.gold += r.gold;
      got.push(`${r.gold} 星團幣`);
    }
    for (const id of r.items || []) {
      if (!w.protos.has(id)) continue;
      w.clone(id).moveTo(p);
      got.push(w.protos.get(id).name);
    }
    if (r.title && !p.titles.includes(r.title)) {
      p.titles.push(r.title);
      p.title = r.title;
      got.push(`稱號「${r.title}」`);
    }
    if (got.length) p.tell(`{HIG}獎勵：${got.join('、')}{NOR}\n`);
    st.step++;
    st.n = 0;
    if (st.step >= line.steps.length) {
      delete p.quests.lines[line.id];
      p.quests.linesDone.push(line.id);
      const ids = new Set(line.steps.filter((x) => ['give', 'collect'].includes(x.goal.type)).map((x) => x.goal.item));
      w.d.items?.recallQuestItems(p, ids);
      if (line.finale) p.tell(`\n{HIW}${line.finale}{NOR}\n`);
      w.d.channel.system(`{HIM}【異界】${p.name}完成了劇情線「${line.title}」！{NOR}`);
      w.d.quest?.onLineDone(p);
    } else {
      this.showStep(p, line);
      this.checkCollect(p, line);
    }
    w.d.login.save(p);
  },

  onKill(p, npc) {
    for (const [line, st] of this.active(p)) {
      const step = this.current(line, st);
      if (!step || step.goal.type !== 'kill' || npc.protoId !== step.goal.target) continue;
      st.n = (st.n || 0) + 1;
      const need = step.goal.count || 1;
      if (st.n >= need) this.advance(p, line);
      else p.tell(`{HIM}【${line.title}】${step.title} ${st.n}/${need}{NOR}\n`);
    }
  },

  onGive(p, npc, item) {
    for (const [line, st] of this.active(p)) {
      const step = this.current(line, st);
      if (step?.goal.type === 'give' && npc.protoId === step.goal.npc && item.protoId === step.goal.item) {
        p.tell(`你把${item.name}交給了${npc.name}。\n`);
        item.moveTo(null);
        this.advance(p, line);
        return true;
      }
    }
    return false;
  },

  onEnter(p, room) {
    for (const [line, st] of this.active(p)) {
      const step = this.current(line, st);
      if (step?.goal.type === 'enter' && room.id === step.goal.room) this.advance(p, line);
    }
  },

  onGet(p) {
    for (const [line] of this.active(p)) this.checkCollect(p, line);
  },

  // collect：身上有 count 個指定物品就完成（不會收走）
  checkCollect(p, line) {
    const st = p.quests.lines?.[line.id];
    const step = st && this.current(line, st);
    if (step?.goal.type !== 'collect') return;
    const have = p.inv.filter((o) => o.protoId === step.goal.item).length;
    const need = step.goal.count || 1;
    if (have >= need) this.advance(p, line);
    else if (have > (st.n || 0)) {
      st.n = have;
      p.tell(`{HIM}【${line.title}】${step.title} ${have}/${need}{NOR}\n`);
    }
  },

  // travel quest 用：目前劇情步驟的地點
  goalRoom(p) {
    const nav = this.world.d.nav;
    for (const [line, st] of this.active(p)) {
      const g = this.current(line, st)?.goal;
      if (!g) continue;
      if (g.type === 'enter') return g.room;
      if (g.type === 'ask' || g.type === 'give') return nav.spawnRoomOf(g.npc);
      if (g.type === 'kill') return nav.spawnRoomOf(g.target);
      if (g.type === 'collect') return nav.spawnRoomOf(g.item) || nav.dropRoomOf(g.item);
    }
    return null;
  },

  logText(p) {
    let o = '';
    for (const [line, st] of this.active(p)) {
      const step = this.current(line, st);
      if (!step) continue;
      const need = step.goal.count || 1;
      o += `{HIM}【劇情・${line.title} ${st.step + 1}/${line.steps.length}】${step.title}{NOR}\n  ${step.desc}${need > 1 ? `（${st.n || 0}/${need}）` : ''}\n`;
    }
    return o;
  },

  list(p) {
    this.ensure(p);
    const w = this.world;
    if (!this.lines.size) return p.tell('目前沒有任何異界劇情。\n');
    let o = '{HIM}◎ 異界劇情線 ◎{NOR}（到王都中央廣場往下的萬界星門，用 portal 前往）\n';
    for (const line of this.lines.values()) {
      const z = w.zones.get(line.zone);
      const done = p.quests.linesDone.includes(line.id);
      const st = p.quests.lines[line.id];
      const status = done ? '{HIG}已完成{NOR}' : st ? `{HIY}進行中 ${st.step + 1}/${line.steps.length}{NOR}` : '未開始';
      const giver = w.protos.get(line.giver);
      o += `  ${line.title}（${z?.world?.name || z?.name}，建議 ${line.levels || z?.world?.levels || '?'}）　${status}\n`;
      if (!st && !done && giver) o += `    開始：找${giver.name}打聽「${String(line.topic || '劇情').split('|')[0]}」\n`;
    }
    p.tell(o);
  },
};

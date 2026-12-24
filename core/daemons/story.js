// STORY_D：異界劇情線。每個區域檔可以有一條 story，另外的支線放在 stories 陣列（格式見 docs/content-schema.md「劇情線」）。
// 玩家資料：p.quests.lines = { 劇情id: { step, n } }，p.quests.linesDone = [劇情id]

const DEFAULT_TOPICS = '劇情|故事|任務|委託|quest';
const match = (topic, keys) => String(keys).split('|').some((k) => k === topic || k.toLowerCase() === String(topic).toLowerCase());
const STRIKE_GOALS = new Set(['kill', 'duel', 'survive']);
const DUEL_GOALS = new Set(['duel', 'survive']);
const SPAR_GOALS = new Set(['duel', 'survive', 'subdue']);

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

  // 近期擊殺快取：同一 protoId 在 10 分鐘（w.pulses 2400）內殺過的數量。
  // 放在 p._recentKills（不進存檔）；讓後續才接到的 kill 步驟可回溯認列，不必等怪物重生。
  RECENT_KILL_WINDOW: 2400,

  recordKill(p, protoId) {
    if (!p || !protoId) return;
    const w = this.world;
    const cache = (p._recentKills ||= {});
    const e = cache[protoId];
    if (!e || w.pulses - (e.pulse ?? -Infinity) > this.RECENT_KILL_WINDOW) cache[protoId] = { count: 1, pulse: w.pulses };
    else {
      e.count = (e.count || 0) + 1;
      e.pulse = w.pulses;
    }
    for (const [id, x] of Object.entries(cache)) {
      if (w.pulses - (x?.pulse ?? -Infinity) > this.RECENT_KILL_WINDOW) delete cache[id];
    }
  },

  recentKills(p, protoId) {
    const e = p?._recentKills?.[protoId];
    if (!e) return 0;
    if (typeof e === 'number') return e;
    if (this.world.pulses - (e.pulse ?? -Infinity) > this.RECENT_KILL_WINDOW) return 0;
    return e.count || 0;
  },

  // 這位玩家目前是否有「檢定戰／撐招」步驟正指向這個 NPC。
  // life.js 會用它在玩家帶著對應劇情時關閉 spar Boss 的主動攻擊，避免一進房就被真身打死。
  isDuelTarget(p, targetId) {
    if (!p || !targetId) return false;
    for (const [line, st] of this.active(p)) {
      const step = this.current(line, st);
      if (step && SPAR_GOALS.has(step.goal.type) && step.goal.target === targetId) return true;
    }
    return false;
  },

  // 制服（subdue）目標：只能用 fight／duel 切磋打到指定血量百分比，不可擊殺真身。
  isSubdueTarget(p, targetId) {
    if (!p || !targetId) return false;
    for (const [line, st] of this.active(p)) {
      const step = this.current(line, st);
      if (step?.goal.type === 'subdue' && step.goal.target === targetId) return true;
    }
    return false;
  },

  // 切磋自動停手門檻：subdue 依 goal.hpPct（預設 20%）；duel／survive／一般 spar 仍為 50%。
  sparThreshold(p, targetId) {
    if (!targetId) return 0.5;
    for (const [line, st] of this.active(p)) {
      const step = this.current(line, st);
      if (step?.goal.type === 'subdue' && step.goal.target === targetId) {
        const pct = Number(step.goal.hpPct);
        return Number.isFinite(pct) && pct > 0 && pct < 1 ? pct : 0.2;
      }
    }
    // 尚未接取／不在該步時，仍以「這個目標在某條劇情是 subdue 目標」判定 20%，
    // 避免被同時標了 subdue flag 的 duel 對手（如馮錫範）誤判。
    for (const line of this.lines.values()) {
      for (const step of line.steps) {
        if (step.goal?.type === 'subdue' && step.goal.target === targetId) {
          const pct = Number(step.goal.hpPct);
          return Number.isFinite(pct) && pct > 0 && pct < 1 ? pct : 0.2;
        }
      }
    }
    return 0.5;
  },

  // 新 kill／collect 步驟啟動後的自動認列：近期已殺足夠數量（或背包已有足夠物品）就立即 advance。
  // 用 __autoStepping 防止 showStep←→advance 互相遞迴；外層迴圈會接著處理新步驟。
  autoStep(p, line) {
    if (!p || p.__autoStepping) return;
    p.__autoStepping = true;
    try {
      for (let guard = 0; guard < (line.steps?.length || 0) + 2; guard++) {
        const st = p.quests.lines?.[line.id];
        if (!st) return;
        const step = this.current(line, st);
        if (!step) return;
        const need = step.goal.count || 1;
        if (STRIKE_GOALS.has(step.goal.type)) {
          const recent = this.recentKills(p, step.goal.target);
          if (recent > (st.n || 0)) {
            const old = st.n || 0;
            st.n = Math.min(need, recent);
            if (st.n > old) p.tell(`{HIM}【${line.title}】${step.title} ${st.n}/${need}（近期戰績自動認列）{NOR}\n`);
          }
          if ((st.n || 0) >= need) { this.advance(p, line); continue; }
          return;
        }
        if (step.goal.type === 'collect') {
          const have = p.inv.filter((o) => o.protoId === step.goal.item).length;
          if (have > (st.n || 0)) {
            const old = st.n || 0;
            st.n = Math.min(need, have);
            if (st.n > old) p.tell(`{HIM}【${line.title}】${step.title} ${st.n}/${need}{NOR}\n`);
          }
          if (have >= need) { this.advance(p, line); continue; }
          return;
        }
        return;
      }
    } finally {
      p.__autoStepping = false;
    }
  },

  active(p) {
    this.ensure(p);
    return Object.entries(p.quests.lines).map(([id, st]) => [this.lines.get(id), st]).filter(([l]) => l);
  },

  current(line, st) {
    return line.steps[st?.step] || null;
  },

  // 已經寫成「某某說：「……」」的句子直接當敘述，不再包一層「某某說道：」
  speak(p, npc, text) {
    if (/：「/.test(text)) p.tell(`${text}\n`);
    else npc.say(text);
  },

  // 問 NPC：開始劇情、或推進 ask 類型的步驟
  onAsk(p, npc, topic) {
    // v99：修真橋接的動態問答（書中仙／凡人橋接）優先；不存在時完全不影響既有 story。
    if (this.world.d.fanren?.onAsk?.(p, npc, topic)) return true;
    this.ensure(p);
    // 劇情物補發：卡在 collect／give 且身上不足時，回頭問原發放 NPC 可重新領取，避免誤賣／遺失後死鎖。
    for (const [id, st] of Object.entries(p.quests.lines || {})) {
      const line = this.lines.get(id);
      const step = line?.steps?.[st?.step];
      if (!step || !['collect', 'give'].includes(step.goal?.type)) continue;
      const itemId = step.goal.item;
      const need = step.goal.count || 1;
      const have = p.inv.filter((o) => o.protoId === itemId).length;
      if (have >= need) continue;

      // 反查這條線前面已完成的步驟裡，是否正是由這位 NPC 發放該物品
      const giverStep = line.steps.slice(0, st.step).find(
        (s) => s.goal?.npc === npc.protoId && (s.reward?.items || []).includes(itemId),
      );
      if (!giverStep) continue;

      const itemName = this.world.protos.get(itemId)?.name || itemId;
      const topicKeys = [
        ...String(giverStep.goal.topic || '').split('|'),
        '補發', '遺失', '重新', itemName,
      ].map((x) => x.trim()).filter(Boolean);
      if (!topicKeys.some((key) => String(topic || '').includes(key))) continue;
      if (!this.world.protos.has(itemId)) continue;

      for (let i = have; i < need; i++) this.world.clone(itemId).moveTo(p);
      npc.say(`弄丟了嗎？還好我這裡還留著，這份${itemName}你收好，別再弄不見了。`);
      p.tell(`{HIG}你從${npc.name}處重新取得了${itemName}。{NOR}\n`);
      this.checkCollect(p, line);
      return true;
    }
    // 韋小寶履歷面板：只有履歷類關鍵字才進 weilu，不搶四十二章經／七美／教訓鄭克塽等既有劇情 ask。
    if (npc?.protoId === 'w-xiake/wei-xiaobao' && /履歷|履歷面板|職務|十組織|官職/.test(String(topic || ''))) {
      const panel = this.world.d.weilu?.resumeText?.(p);
      if (panel) {
        p.tell(panel);
        return true;
      }
    }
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
        p.tell(this.world.d.require.text(this.world.d.require.storyLock(p, line), ''));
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
    // 接了劇情就立刻存檔（網頁版關掉分頁、手機切走時才不會丟掉剛接的劇情）
    w.d.login.save(p);
    if (line.min && power < line.min) p.tell(`{YEL}（提醒：這條劇情建議實力 ${line.min} 以上，你目前約 ${power}。）{NOR}\n`);
    this.showStep(p, line);
    this.checkCollect(p, line);
  },

  showStep(p, line) {
    const st = p.quests.lines[line.id];
    const step = st && this.current(line, st);
    if (step) {
      const hint = this.stepHint(step);
      p.tell(`{HIM}【${line.title} ${st.step + 1}/${line.steps.length}】${step.title}{NOR}：${step.desc}\n${hint ? `{CYN}去哪裡：${hint}（travel quest 自動帶路）{NOR}\n` : ''}`);
      p.tell(this.world.d.require.text(this.extraHints(p, step), ''));
    }
    this.autoStep(p, line);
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
      // v99：完成人界大主線時給百分比境界推進（w-fanren-xutian／yuanci／hulaoguai；未啟用 p.level 的玩家不受影響）。
      w.d.leveling?.onStoryComplete?.(p, line.id);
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
    // 先記錄近期擊殺，再推進目前步驟；這樣新步驟（含同一擊殺觸發的後續步驟）也能回溯認列。
    const killedId = npc?.protoId || npc?.id;
    this.recordKill(p, killedId);
    const wasAuto = !!p.__autoStepping;
    if (!wasAuto) p.__autoStepping = true;
    try {
      for (const [line, st] of this.active(p)) {
        const step = this.current(line, st);
        // duel／survive 也保留擊殺相容：真身被殺死時一樣算完成，舊測試與後期玩家直接挑戰都適用。
        if (!step || !STRIKE_GOALS.has(step.goal.type) || killedId !== step.goal.target) continue;
        st.n = (st.n || 0) + 1;
        const need = step.goal.count || 1;
        if (st.n >= need) this.advance(p, line);
        else p.tell(`{HIM}【${line.title}】${step.title} ${st.n}/${need}{NOR}\n`);
      }
    } finally {
      if (!wasAuto) p.__autoStepping = false;
    }
    if (!wasAuto) {
      for (const [line] of this.active(p)) this.autoStep(p, line);
    }
  },

  // 切磋勝利（combat.endSpar 在玩家贏下 spar 時呼叫）：duel 目標推進，survive 也視為成功撐過。
  onSparWin(p, npc) {
    if (!p || !npc) return false;
    const target = npc.protoId || npc.id;
    if (!target) return false;
    let advanced = false;
    for (const [line, st] of this.active(p)) {
      const step = this.current(line, st);
      if (!step || !SPAR_GOALS.has(step.goal.type) || step.goal.target !== target) continue;
      const need = step.goal.type === 'survive' ? 1 : (step.goal.count || 1);
      st.n = (st.n || 0) + 1;
      if (st.n >= need) this.advance(p, line);
      else p.tell(`{HIM}【${line.title}】${step.title} ${st.n}/${need}（切磋獲勝）{NOR}\n`);
      advanced = true;
    }
    return advanced;
  },

  // 撐招檢定：戰鬥每回合由 combat.round 呼叫；玩家仍站著且對手在場才計一回合，落敗／昏迷／逃跑不計。
  onCombatRound(p, targets = []) {
    if (!p || !Array.isArray(targets) || !targets.length) return false;
    const ids = new Set(targets.map((t) => (typeof t === 'string' ? t : (t?.protoId || t?.id))).filter(Boolean));
    if (!ids.size) return false;
    let advanced = false;
    for (const [line, st] of this.active(p)) {
      const step = this.current(line, st);
      if (!step || step.goal.type !== 'survive' || !ids.has(step.goal.target)) continue;
      const rounds = Math.max(1, Math.round(Number(step.goal.rounds) || 3));
      const n = (st.n || 0) + 1;
      if (n >= rounds) {
        st.n = n;
        this.advance(p, line);
      } else {
        st.n = n;
        p.tell(`{HIM}【${line.title}】${step.title} 撐過 ${n}/${rounds} 回合{NOR}\n`);
      }
      advanced = true;
    }
    return advanced;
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
    // 進入新地點時也認列背包既有收集物／近期擊殺（避免 onEnter 成唯一漏接入口）。
    for (const [line] of this.active(p)) {
      this.checkCollect(p, line);
      this.autoStep(p, line);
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
      if (g.type === 'duel' || g.type === 'survive' || g.type === 'subdue') return g.room || nav.spawnRoomOf(g.target);
      if (g.type === 'collect') return nav.spawnRoomOf(g.item) || nav.dropRoomOf(g.item);
    }
    return null;
  },

  // 這條劇情從誰開始：向某某（在某地）打聽某話題
  startHint(line) {
    const w = this.world;
    const giver = w.protos.get(line.giver);
    const room = w.room(w.d.nav.spawnRoomOf(line.giver) || '');
    const topic = String(line.topic || '劇情').split('|')[0];
    return `向${giver?.name || '?'}${room ? `（在「${room.name}」）` : ''}打聽「${topic}」開始（ask ${giver?.name || ''} about ${topic}）`;
  },

  // 現在這個世界（或星團）裡還沒接、也還沒完成的劇情與支線，依建議等級排序；everywhere 為真時列出所有世界的
  available(p, everywhere = false) {
    this.ensure(p);
    const w = this.world;
    const nav = w.d.nav;
    const planet = nav.planet(p.room().id);
    const out = [];
    for (const line of this.lines.values()) {
      if (p.quests.lines[line.id] || p.quests.linesDone.includes(line.id)) continue;
      const giverRoom = nav.spawnRoomOf(line.giver);
      if (!giverRoom || (!everywhere && nav.planet(giverRoom) !== planet)) continue;
      const need = (line.requires || []).filter((id) => !p.quests.linesDone.includes(id));
      const gear = line.steps.flatMap((st) => st.reward?.items || []).map((id) => w.protos.get(id)).filter((it) => w.d.service?.gearKind(it));
      out.push({ line, locked: need.length > 0, gear });
    }
    return out.sort((a, b) => (a.line.min || 0) - (b.line.min || 0));
  },

  levelsOf(line) {
    return line.levels || this.world.zones.get(line.zone)?.world?.levels || '?';
  },

  availableText(p, limit = 3) {
    // 日誌只列適合目前等級（上下 15 級）的前幾條，免得新手被一長串高階支線淹沒；stories 看全部
    const power = this.world.d.skills.power(p);
    const all = this.available(p);
    const near = all.filter(({ line }) => {
      const [lo, hi] = (String(this.levelsOf(line)).match(/\d+/g) || []).map(Number);
      return lo === undefined || (lo <= power + 15 && (hi ?? lo) >= power - 15);
    });
    const list = near.length ? near : all;
    const elsewhere = this.available(p, true).length - all.length;
    const more = elsewhere > 0 ? `{CYN}  其他世界還有 ${elsewhere} 條可接的劇情與支線（stories 看全部；網頁版任務分頁依世界列出）。{NOR}\n` : '';
    if (!list.length) return more;
    let o = '{HIC}【可接的劇情・支線（這個世界）】{NOR}\n';
    for (const { line, locked, gear } of list.slice(0, limit)) {
      o += `  ${line.title}（${this.levelsOf(line)}）：${this.startHint(line)}${gear.length ? `，可得 ${gear.map((g) => g.name).join('、')}` : ''}\n`;
      if (locked) o += this.world.d.require.text(this.world.d.require.storyLock(p, line), '    ');
    }
    if (all.length > Math.min(limit, list.length)) o += `  ……這個世界還有 ${all.length - Math.min(limit, list.length)} 條，輸入 stories 看全部。\n`;
    return o + more;
  },

  // 這一步要去哪裡、找誰：打怪寫出目標在哪，問話與交物寫出人在哪，收集寫出誰會掉
  stepHint(step) {
    const w = this.world;
    const nav = w.d.nav;
    const g = step.goal;
    const at = (id) => (id ? w.room(id)?.name : null);
    const name = (id) => w.protos.get(id)?.name || id;
    if (g.type === 'kill') {
      const r = at(nav.spawnRoomOf(g.target));
      return r ? `${name(g.target)}在「${r}」` : '';
    }
    if (g.type === 'duel' || g.type === 'survive' || g.type === 'subdue') {
      const r = at(g.room || nav.spawnRoomOf(g.target));
      const who = name(g.target);
      if (!r) return '';
      if (g.type === 'subdue') {
        const pct = Math.round((Number(g.hpPct) || 0.2) * 100);
        return `${who}在「${r}」——制服檢定：用 fight ${who} 或 duel ${who} 打到 ${pct}% 血量即可過關（對方會壓制功力）；禁止擊殺真身`;
      }
      if (g.type === 'duel') return `${who}在「${r}」——劇情檢定戰，向${who}切磋（fight ${who} 或 duel ${who}）；對方會壓制功力與你相當，贏下即推進，不必擊殺真身`;
      const rounds = Math.max(1, Math.round(Number(g.rounds) || 3));
      return `${who}在「${r}」——劇情撐招檢定，與${who}交手並撐過 ${rounds} 回合（fight ${who}）；不可落敗，撐過即推進，不必擊殺真身`;
    }
    if (g.type === 'ask' || g.type === 'give') {
      const r = at(nav.spawnRoomOf(g.npc));
      return r ? `${name(g.npc)}在「${r}」` : '';
    }
    if (g.type === 'enter') {
      const r = at(g.room);
      return r ? `前往「${r}」` : '';
    }
    if (g.type === 'collect') {
      const dropper = [...w.protos.values()].find((x) => x.kind === 'npc' && (x.drops || []).some((d) => w.resolveId(x.zone, d.item) === g.item));
      const roomItem = [...w.rooms.values()].find((r) => (r.spawns || []).some((s) => s.id === g.item) || (r.inv || []).some((o) => o.protoId === g.item));
      const r = at(roomItem?.id || nav.dropRoomOf(g.item) || nav.spawnRoomOf(g.item));
      if (dropper && r) return `${name(g.item)}從${dropper.name}身上取得，在「${r}」`;
      if (r) return `${name(g.item)}可在「${r}」找到`;
      const giverStep = [...w.d.story.lines.values()].flatMap((l) => l.steps).find((s) => (s.reward?.items || []).includes(g.item));
      if (giverStep) {
        const gg = giverStep.goal || {};
        const who = gg.npc ? name(gg.npc) : '';
        const gr = gg.npc ? at(nav.spawnRoomOf(gg.npc)) : '';
        return gr ? `${name(g.item)}由${who}在「${gr}」交給你，帶在身上` : `${name(g.item)}已在前一步取得，帶在身上`;
      }
      return '';
    }
    return '';
  },

  // 這一步除了位置以外的額外條件（MH、等級、物品來源…）
  extraHints(p, step) {
    const R = this.world.d.require;
    const out = R ? R.goalHints(p, step.goal).filter((l) => !/（travel [^）]*）。$/.test(l)) : [];
    if (step?.goal?.type === 'subdue') {
      const who = this.world.protos.get(step.goal.target)?.name || step.goal.target;
      const pct = Math.round((Number(step.goal.hpPct) || 0.2) * 100);
      out.push(`【制服檢定】用 fight ${who} 或 duel ${who} 打到 ${pct}% 血量即停手過關；不可用 kill，真身不會死亡。`);
    }
    return out;
  },

  logText(p) {
    let o = '';
    for (const [line, st] of this.active(p)) {
      const step = this.current(line, st);
      if (!step) {
        o += `{HIM}【劇情・${line.title}】{NOR} 存檔進度異常（第 ${(Number(st?.step) || 0) + 1} 步，共 ${line.steps.length} 步）；請向開始劇情的人重新打聽，或回報巫師。\n`;
        continue;
      }
      const need = step.goal.type === 'survive' ? Math.max(1, Math.round(Number(step.goal.rounds) || 3)) : (step.goal.count || 1);
      const hint = this.stepHint(step);
      o += `{HIM}【劇情・${line.title} ${st.step + 1}/${line.steps.length}】${step.title}{NOR}\n  ${step.desc}${need > 1 ? `（${st.n || 0}/${need}）` : ''}\n${hint ? `  {CYN}去哪裡：${hint}（travel quest 自動帶路）{NOR}\n` : ''}`;
      o += this.world.d.require.text(this.extraHints(p, step));
    }
    for (const [id, st] of Object.entries(p.quests.lines || {})) {
      if (this.lines.has(id)) continue;
      o += `{HIM}【劇情・未知代號】{NOR} 存檔中的「${id}」（第 ${(Number(st?.step) || 0) + 1} 步）找不到對應內容；請回報巫師處理。\n`;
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
    const unknown = Object.keys(p.quests.lines || {}).filter((id) => !this.lines.has(id));
    if (unknown.length) o += `{YEL}  存檔中有 ${unknown.length} 條對不到目前內容的劇情代號：${unknown.join('、')}（請回報巫師處理）。{NOR}\n`;
    p.tell(o);
  },
};

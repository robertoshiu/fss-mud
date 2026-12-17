// 陣法合招：苦境／隊伍用的 2–3 人同房陣法。
// 天罡伏神陣（2–3 人）與三先天合招（2–3 人，3 人更強）：
//   - 隊伍減傷罩（減少全隊受到的傷害）
//   - 下一次攻擊增傷（每位成員一次）
//   - 定時合體必殺（每 8–10 秒對交戰目標造成合招傷害；對 Boss／棄天帝有額外加成）
//   - 參與者離房、死亡、戰鬥結束或時間到即解除；結束後進入冷卻。
// 與 team daemon 相容：有隊伍時以隊長為準、只收同房隊員＋盟友；無隊伍時收同房玩家＋盟友。

const SEC = 4; // 1 秒 = 4 pulses

export const FORMATIONS = Object.freeze({
  tiangang: {
    id: 'tiangang', name: '天罡伏神陣', aliases: ['tiangang', '天罡', '天罡伏神陣', '伏神陣'],
    min: 2, max: 3, cost: 40,
    shield: 0.25,
    nextBonus: 0.35,
    comboMult: 1.6,
    bossBonus: 0.5,
    comboEverySec: 10,
    durationSec: 60,
    cooldownSec: 90,
    desc: '2–3 人同房：全隊減傷 25%；每人下一次攻擊 +35%；每 10 秒合招一擊（對 Boss／棄天帝 +50%）。',
  },
  sanxian: {
    id: 'sanxian', name: '三先天合招', aliases: ['sanxian', '三先天', '三先天合招', '三教合招'],
    min: 2, max: 3, cost: 60,
    shield: 0.20,
    nextBonus: 0.50,
    comboMult: 2.2,
    bossBonus: 0.8,
    comboEverySec: 8,
    durationSec: 45,
    cooldownSec: 75,
    desc: '2–3 人同房（3 人更強）：全隊減傷 20%；每人下一次攻擊 +50%；每 8 秒合招一擊（對 Boss／棄天帝 +80%）。',
  },
});

const FORMATION_WORDS = new Map();
for (const [id, f] of Object.entries(FORMATIONS)) {
  for (const w of [id, f.name, ...(f.aliases || [])]) FORMATION_WORDS.set(String(w).toLowerCase(), id);
}

export function resolveFormation(word) {
  const raw = String(word || '').trim();
  if (!raw) return null;
  if (FORMATIONS[raw]) return raw;
  return FORMATION_WORDS.get(raw.toLowerCase()) || FORMATION_WORDS.get(raw) || null;
}

export default {
  init(world) {
    this.world = world;
    this.active = new Map(); // roomId -> formation state
    this.seq = 0;
  },

  isBoss(t) {
    if (!t) return false;
    if (t.protoId === 'w-pili/qitiandi-true' || t.protoId === 'w-pili/qitiandi') return true;
    if (t.rank === 'boss' || t.rank === 'elite') return true;
    if (this.world?.d?.combat?.isBoss?.(t)) return true;
    const rawFlags = t.flags || t.proto?.flags || [];
    const flags = rawFlags instanceof Set ? [...rawFlags] : rawFlags;
    return flags.some((f) => ['boss', 'elite'].includes(String(f).toLowerCase()));
  },

  formationOf(l) {
    if (!l) return null;
    for (const f of this.active.values()) if (f.members.includes(l)) return f;
    return null;
  },

  byRoom(roomId) {
    return this.active.get(roomId) || null;
  },

  // 檢查並回報目前狀態（必要時解除已失效的陣法）。
  check(f) {
    if (!f || !f.active) return false;
    const w = this.world;
    const roomId = f.roomId;
    // 參與者離開房間／倒下／死亡 → 解除
    for (const m of f.members) {
      if (!m || m.dead || m.ghost || m.unconscious > 0 || m.hp <= 0 || m.room()?.id !== roomId) {
        this.end(f, m === f.leader ? '隊長離開或倒下' : '參與者離開或倒下');
        return false;
      }
    }
    if (w.pulses >= f.endsAt) {
      this.end(f, '時間到');
      return false;
    }
    const fighting = f.members.some((m) => m.isFighting?.() || (m.targets?.length > 0));
    if (fighting) f.sawFight = true;
    if (f.sawFight && !fighting) {
      this.end(f, '戰鬥結束');
      return false;
    }
    return true;
  },

  membersFor(p) {
    const w = this.world;
    const room = p.room();
    const team = w.d.team?.of?.(p) || null;
    if (team && team.leader !== p) return { error: '只有隊長可以開啟陣法。' };
    const out = [p];
    const take = (m) => {
      if (out.length >= 3 || out.includes(m)) return;
      if (!m || m === p) return;
      if (m.dead || m.ghost || m.unconscious > 0 || m.hp <= 0 || m.room() !== room) return;
      if (m.isPlayer && m.team && team && m.team !== team.leader.id) return;
      if (!m.isPlayer && !m.ally) return;
      out.push(m);
    };
    if (team) {
      for (const m of team.members) take(m);
    } else {
      // 無隊伍：收同房玩家（排除已在別隊者，避免搶人）
      for (const m of room.players()) {
        if (m === p) continue;
        if (m.team) continue;
        take(m);
      }
    }
    // 盟友模擬玩家也可參與（玩家＋盟友）；最多合計 3 人。
    for (const l of room.livings()) {
      if (out.length >= 3) break;
      if (l !== p && l.ally?.leader === p) take(l);
    }
    return { members: out, team, room };
  },

  start(p, key) {
    const w = this.world;
    const def = FORMATIONS[key];
    if (!def) return p.tell('沒有這個陣法。用 formation 查看可佈的陣法。\n');
    const room = p.room();
    if (!room) return p.tell('你不在任何地方。\n');
    if (p.ghost || p.hp <= 0) return p.tell('你現在這個狀態不能佈陣。\n');
    const existing = this.formationOf(p);
    if (existing) {
      if (existing.leader !== p) return p.tell(`只有陣法隊長（${existing.leader.name}）可以操作「${existing.name}」；先等隊長解除或等它結束。\n`);
      return p.tell('你已經在一個陣法中；先 formation stop 或等它結束。\n');
    }
    if (this.byRoom(room.id)) return p.tell('這個房間已經有陣法在運轉了，等它結束或由隊長解除。\n');
    if (p._formationCd && w.pulses < p._formationCd) {
      const sec = Math.ceil((p._formationCd - w.pulses) / SEC);
      return p.tell(`陣法冷卻中，還需 ${sec} 秒才能再開（${def.name}）。\n`);
    }
    const team = w.d.team?.of?.(p) || null;
    if (team && team.leader !== p) return p.tell('只有隊長可以開啟陣法。\n');
    const gather = this.membersFor(p);
    if (gather.error) return p.tell(gather.error + '\n');
    const members = gather.members;
    if (members.length < def.min) {
      return p.tell(`${def.name}需要 ${def.min}–${def.max} 名同房玩家（或隊友／盟友）；目前只有 ${members.length} 人。${!team ? '無隊伍時會自動集合同房玩家；也可 team invite 組隊。' : '請隊員回到同一間房。'}\n`);
    }
    const cost = Math.min(def.cost, Math.max(0, p.maxNeili || 0));
    if (p.neili < cost) return p.tell(`內力不足：${def.name}需要 ${cost} 點內力（你目前 ${p.neili}）。\n`);
    // 冷卻中的其他成員也一起擋下，避免冷卻共享漏洞
    for (const m of members) {
      if (m._formationCd && w.pulses < m._formationCd) {
        const sec = Math.ceil((m._formationCd - w.pulses) / SEC);
        return p.tell(`${m.name}的陣法冷卻中（還需 ${sec} 秒），稍後再開。\n`);
      }
    }
    if (cost > 0) p.neili -= cost;
    const alreadyFighting = members.some((m) => m.isFighting?.() || (m.targets?.length > 0));
    const f = {
      token: ++this.seq, id: def.id, name: def.name,
      leader: p, members: [...members], roomId: room.id,
      startedAt: w.pulses,
      endsAt: w.pulses + def.durationSec * SEC,
      nextCombo: alreadyFighting ? w.pulses : w.pulses + def.comboEverySec * SEC,
      sawFight: alreadyFighting, active: true,
      shield: def.shield, nextBonus: def.nextBonus, comboMult: def.comboMult, bossBonus: def.bossBonus,
      comboPulses: def.comboEverySec * SEC, cdPulses: def.cooldownSec * SEC,
      nextReady: new Set(members), combos: 0,
    };
    this.active.set(room.id, f);
    room.broadcast(`{HIM}【${def.name}】${p.name}踏前結印，${members.map((m) => m.name).join('、')}同氣連枝，陣光沖天而起！{NOR}\n`, p);
    p.tell(`{HIG}你開啟了${def.name}（${members.length} 人）：${def.desc}{NOR}\n`);
    for (const m of members) if (m !== p) m.tell(`{HIC}你加入了${p.name}開啟的「${def.name}」。{NOR}\n`);
    w.callOut(() => this.tick(room.id, f.token), 1);
    return f;
  },

  tick(roomId, token) {
    const w = this.world;
    const f = this.active.get(roomId);
    if (!f || f.token !== token || !f.active) return;
    if (!this.check(f)) return;
    if (w.pulses >= f.nextCombo) {
      const target = this.pickTarget(f);
      if (target) {
        this.combo(f, target);
        f.nextCombo = w.pulses + f.comboPulses;
      } else {
        // 尚未交戰：保留合招，等開打後第一次心跳立即發動
        f.nextCombo = w.pulses;
      }
    }
    if (!f.active) return;
    w.callOut(() => this.tick(roomId, f.token), 1);
  },

  pickTarget(f) {
    const room = this.world.room(f.roomId);
    if (!room) return null;
    // 優先隊長目標，其次任一成員的目標；只打同房、存活、非成員的敵人。
    const order = [f.leader, ...f.members.filter((m) => m !== f.leader)];
    for (const m of order) {
      for (const t of m.targets || []) {
        if (t && !f.members.includes(t) && !t.dead && t.hp > 0 && t.room()?.id === f.roomId) return t;
      }
    }
    return null;
  },

  combo(f, target) {
    const w = this.world;
    const S = w.d.skills;
    const sum = f.members.reduce((s, m) => s + (m.isPlayer ? S.power(m) : (m.level || S.power?.(m) || 1)), 0);
    let dmg = Math.max(1, Math.round(sum * f.comboMult));
    const boss = this.isBoss(target);
    if (boss) dmg = Math.max(1, Math.round(dmg * (1 + f.bossBonus)));
    f.combos++;
    const room = w.room(f.roomId);
    const qitiandi = target.protoId === 'w-pili/qitiandi-true' || target.protoId === 'w-pili/qitiandi';
    room?.broadcast(`{HIM}【${f.name}・合招】${f.members.map((m) => m.name).join('、')}氣機相引，合力一擊轟向${target.name}${boss ? '（神威壓制加成）' : ''}！${qitiandi ? '六天之界的神光都被陣勢逼退三丈！' : ''}{NOR}\n`);
    w.d.combat.receiveDamage(target, dmg, f.leader, { formation: true });
    return { dmg, boss };
  },

  // combat.attack 命中時呼叫：回傳 { dmg, note }；不在陣法中或無加成時回傳 null。
  attackDamage(a, t, dmg) {
    if (!a || !t || dmg <= 0) return null;
    const f = this.formationOf(a);
    if (!f || !f.active) return null;
    if (f.members.includes(t)) return null;
    let mult = 1;
    let note = '';
    if (this.isBoss(t)) mult *= 1 + f.bossBonus;
    if (f.nextReady.has(a)) {
      mult *= 1 + f.nextBonus;
      f.nextReady.delete(a);
      note = `{HIM}【${f.name}】${a.name}引動陣勢，下一擊增傷 ${Math.round(f.nextBonus * 100)}%！{NOR}`;
      if (this.isBoss(t)) note += ` {HIM}（對 Boss 加成 +${Math.round(f.bossBonus * 100)}%）{NOR}`;
    } else if (this.isBoss(t)) {
      note = `{HIM}【${f.name}】對 Boss 加成 +${Math.round(f.bossBonus * 100)}%{NOR}`;
    }
    if (mult === 1) return null;
    return { dmg: Math.max(1, Math.round(dmg * mult)), note };
  },

  // 受到傷害時呼叫：全隊減傷罩。
  reduceDamage(t, dmg) {
    if (!t || dmg <= 0) return dmg;
    const f = this.formationOf(t);
    if (!f || !f.active) return dmg;
    if (!this.check(f)) return dmg;
    return Math.max(1, Math.round(dmg * (1 - f.shield)));
  },

  onMove(p) {
    if (!p?.isPlayer) return;
    const f = this.formationOf(p);
    if (f && p.room()?.id !== f.roomId) this.end(f, '參與者離開');
  },

  onDeath(l) {
    const f = this.formationOf(l);
    if (f) this.end(f, '參與者倒下');
  },

  onCombatStart(a, t) {
    for (const f of this.active.values()) {
      if (f.members.includes(a) || f.members.includes(t)) f.sawFight = true;
    }
  },

  onCombatEnd(participants = []) {
    for (const f of [...this.active.values()]) {
      if (!f.active) continue;
      if (!f.sawFight) continue;
      const fighting = f.members.some((m) => m.isFighting?.() || (m.targets?.length > 0));
      if (!fighting) this.end(f, '戰鬥結束');
    }
  },

  end(f, reason = '結束') {
    if (!f || !f.active) return;
    f.active = false;
    this.active.delete(f.roomId);
    const w = this.world;
    for (const m of f.members) {
      m._formationCd = Math.max(m._formationCd || 0, w.pulses + f.cdPulses);
      if (m.tell) m.tell(`{YEL}【${f.name}】已解除（${reason}）。{NOR}\n`);
    }
    w.room(f.roomId)?.broadcast(`{YEL}【${f.name}】陣勢散去（${reason}）。{NOR}\n`);
  },

  stop(p) {
    const f = this.formationOf(p);
    if (!f) return p.tell('你目前沒有在進行中的陣法。\n');
    if (f.leader !== p) return p.tell('只有陣法隊長可以解除陣法。\n');
    this.end(f, '隊長解除');
  },

  status(p) {
    const w = this.world;
    const f = this.formationOf(p);
    if (f && this.check(f)) {
      const def = FORMATIONS[f.id];
      const remain = Math.max(0, Math.ceil((f.endsAt - w.pulses) / SEC));
      const next = Math.max(0, Math.ceil((f.nextCombo - w.pulses) / SEC));
      let o = `{HIC}◆ ${f.name}（隊長 ${f.leader.name}，${f.members.length}/${def.max} 人）{NOR}\n`;
      o += `  成員：${f.members.map((m) => m.name).join('、')}\n`;
      o += `  效果：減傷 ${Math.round(f.shield * 100)}%；下一次攻擊 +${Math.round(f.nextBonus * 100)}%（尚未用：${f.nextReady.size} 人）；對 Boss 合招 +${Math.round(f.bossBonus * 100)}%；已合招 ${f.combos} 次\n`;
      o += `  剩餘 ${remain} 秒；下次合招約 ${next} 秒後（戰鬥中且目標同房時發動）；冷卻 ${def.cooldownSec} 秒\n`;
      return p.tell(o);
    }
    const cd = Math.max(0, (p._formationCd || 0) - w.pulses);
    p.tell(cd > 0 ? `你目前沒有進行中的陣法；陣法冷卻還需 ${Math.ceil(cd / SEC)} 秒。\n` : '你目前沒有進行中的陣法。用 formation 查看可佈的陣法。\n');
  },

  list(p) {
    const w = this.world;
    let o = '{HIY}◆ 可佈陣法（需 2–3 名同房玩家／隊友／盟友）{NOR}\n';
    for (const f of Object.values(FORMATIONS)) {
      const active = [...this.active.values()].find((x) => x.id === f.id && x.active);
      o += `  ${f.name}（${f.id}）：${f.desc}\n    需求 ${f.min}–${f.max} 人；內力 ${f.cost}；持續 ${f.durationSec} 秒；冷卻 ${f.cooldownSec} 秒${active ? `；{HIG}目前運轉中（${active.leader.name}）{NOR}` : ''}\n`;
    }
    const cd = Math.max(0, (p._formationCd || 0) - w.pulses);
    if (cd > 0) o += `  {YEL}你的陣法冷卻：${Math.ceil(cd / SEC)} 秒{NOR}\n`;
    o += '用法：formation start 天罡伏神陣｜formation start 三先天合招｜formation status｜formation stop\n';
    o += '（有隊伍時由隊長開啟、只收同房隊員；無隊伍時集合同房玩家；盟友模擬玩家也可加入。）\n';
    return p.tell(o);
  },

  command(p, arg = '') {
    const raw = String(arg || '').trim();
    if (!raw || ['list', 'help', '列表'].includes(raw.toLowerCase())) return this.list(p);
    const parts = raw.split(/\s+/);
    const sub = parts[0].toLowerCase();
    if (sub === 'status' || sub === '狀態' || sub === '查看') return this.status(p);
    if (sub === 'stop' || sub === 'end' || sub === '解除' || sub === '取消') return this.stop(p);
    if (sub === 'start' || sub === '開始' || sub === '開啟') {
      const key = resolveFormation(parts.slice(1).join(' ')) || resolveFormation(parts[1]);
      if (!key) return p.tell('用法：formation start 天罡伏神陣｜formation start 三先天合招\n');
      return this.start(p, key);
    }
    const key = resolveFormation(raw);
    if (key) return this.start(p, key);
    return p.tell('用法：formation [list|status|start <陣法>|stop]\n');
  },
};

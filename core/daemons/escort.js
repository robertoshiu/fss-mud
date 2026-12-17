// 俠客古道：福威鏢局押鏢（escort）。
// 在 w-xiake/escort 接鏢，沿既有官道/城鎮房間護送鏢車；途中進入埋伏房會遭遇 1–3 波劫鏢賊，
// 全部擊退後到目的地向收件人交差（escort report 或 ask 收件人 about 交差）。
// 不改 zone 原始檔：所有劫鏢賊與蘇州收件人都在 runtime 注入；鏢車狀態存在 p.escort（quests.wuxia），
// 下線／死亡／放棄都有明確冷卻，不能無限刷。
import { DIR_NAMES } from '../text.js';
import { getWuxia } from '../wuxia-state.js';

export const ESCORT_ACCEPT_ROOM = 'w-xiake/escort';
export const ESCORT_GIVER = 'w-xiake/chief';
export const ESCORT_COOLDOWN = 1200; // 5 分鐘（pulses，4 pulses/秒；沿用 track 的換算）
export const ABANDON_COOLDOWN = 600; // 2.5 分鐘
export const ESCORT_AMBUSH_PREFIX = 'w-xiake/escort-bandit-';
export const SUZHOU_HOST_ID = 'w-xiake/suzhou-host';

// 三條路線：襄陽／蘇州／京師。皆以既有房門與既有收件人（蘇州為 runtime 掌櫃）為終點。
export const ESCORT_ROUTES = [
  {
    id: 'xiangyang',
    name: '襄陽護鏢',
    aliases: ['襄陽', '襄阳', '襄陽線', '襄阳线', '襄陽護鏢', '襄阳护镖', 'xiangyang', '襄陽古渡'],
    destination: 'w-xiake/ferry',
    receiver: 'w-xiake/guojing',
    receiverName: '郭靖',
    ambushRooms: ['w-xiake/highway', 'w-xiake/mountain-road'],
    waves: [2, 1],
    baseLevel: 38,
    reward: { gold: 1600, exp: 2200, pot: 30 },
    desc: '把一批軍械從揚州福威鏢局送到襄陽・古渡口，交給郭靖；路途最長，會經過兩處劫鏢賊埋伏。',
  },
  {
    id: 'suzhou',
    name: '蘇州護鏢',
    aliases: ['蘇州', '苏州', '蘇州線', '苏州线', '蘇州護鏢', '苏州护镖', 'suzhou', '蘇州茶館', '蘇州暗巷'],
    destination: 'w-xiake/mansion-wall',
    receiver: SUZHOU_HOST_ID,
    receiverName: '沈萬三',
    ambushRooms: ['w-xiake/mansion-wall'],
    waves: [2],
    baseLevel: 45,
    reward: { gold: 2000, exp: 2800, pot: 36 },
    desc: '把一箱白銀送到蘇州茶館・慕容暗巷，交給茶館掌櫃沈萬三；暗巷附近不太平，抵達時會遇伏。',
  },
  {
    id: 'beijing',
    name: '京師護鏢',
    aliases: ['京師', '京师', '京師線', '京师线', '京師護鏢', '京师护镖', '北京', 'beijing', '京師天橋', '天橋', '天桥'],
    destination: 'w-xiake/tianqiao',
    receiver: 'w-xiake/xu-tianchuan',
    receiverName: '徐天川',
    ambushRooms: ['w-xiake/jingshi-road', 'w-xiake/beijing-gate'],
    waves: [2, 1],
    baseLevel: 55,
    reward: { gold: 2400, exp: 3400, pot: 44 },
    desc: '押送一封密函沿京師官道北上，送到北京・天橋說書茶館的徐天川手中；官道與正陽門各有埋伏。',
  },
];

export function findRoute(word) {
  const raw = String(word || '').trim().toLowerCase();
  if (!raw) return null;
  // 精確 id / 名稱優先，其次包含別名（例如「襄陽線」「京師護鏢」）。
  for (const r of ESCORT_ROUTES) {
    if (raw === r.id.toLowerCase() || raw === r.name.toLowerCase()) return r;
  }
  let best = null;
  for (const r of ESCORT_ROUTES) {
    for (const a of [r.id, r.name, ...(r.aliases || [])]) {
      const k = String(a).toLowerCase();
      if (raw === k) return r;
      if (k.length >= 2 && (raw.includes(k) || k.includes(raw))) {
        if (!best || k.length > best.len) best = { r, len: k.length };
      }
    }
  }
  return best?.r || null;
}

const ROUTE_BY_ID = new Map(ESCORT_ROUTES.map((r) => [r.id, r]));

const SUZHOU_HOST_PROTO = {
  id: SUZHOU_HOST_ID, zone: 'w-xiake', kind: 'npc',
  name: '蘇州茶館掌櫃 沈萬三', title: '蘇州茶館掌櫃',
  ids: ['shen wansan', 'suzhou host', '沈萬三', '蘇州茶館掌櫃', '茶館掌櫃', '沈掌櫃'],
  // 放在 50 級以下＋nokill：level-loot.isKillable 對 >50 的角色一律視為可擊殺（會要求新防具掉落），
  // 掌櫃只是 runtime 收件人，不應被 killable 檢查或擊殺。
  gender: 'male', level: 50,
  desc: '沈萬三在蘇州茶館後堂管著一間小茶肆，也替福威鏢局代收南來北往的鏢銀。他總是笑呵呵地撥著算盤，據說江南一半的茶葉生意都經過他這雙手。',
  flags: ['nokill'],
  skills: { unarmed: 50, force: 50, dodge: 45, parry: 45 },
  enable: { unarmed: 'unarmed', force: 'force' },
  chat: { chance: 0.05, lines: ['茶要趁熱喝，鏢銀要當面點清。', '福威鏢局托來的貨？放這兒吧，我給您開收據。'] },
  ask: {
    '鏢|押鏢|護鏢|蘇州|茶|福威': '福威鏢局托來的鏢銀都放我這兒。你若替鏢局送貨到蘇州，抵達後把鏢單交給我就行（escort report 或問我交差）。',
  },
};

const AMBUSH_EPITHETS = ['黑風寨嘍囉', '蒙面刀客', '斷路悍匪', '夜行飛賊', '赤面山賊'];

function nowPulses(w) { return Number(w.pulses) || 0; }
function clampInt(v, lo, hi) { return Math.max(lo, Math.min(hi, Math.round(Number(v) || 0))); }

export default {
  init(world) {
    this.world = world;
    const origLoad = world.load.bind(world);
    world.load = (content) => {
      const ret = origLoad(content);
      try { this.installRuntime(); } catch (e) { world.log?.('escort installRuntime error', e?.stack || e); }
      return ret;
    };
    this.hook();
  },

  installRuntime() {
    const w = this.world;
    if (!w.protos.has(SUZHOU_HOST_ID)) {
      w.protos.set(SUZHOU_HOST_ID, {
        ...SUZHOU_HOST_PROTO,
        ids: [...SUZHOU_HOST_PROTO.ids], skills: { ...SUZHOU_HOST_PROTO.skills },
        enable: { ...SUZHOU_HOST_PROTO.enable }, flags: [...SUZHOU_HOST_PROTO.flags],
        ask: { ...SUZHOU_HOST_PROTO.ask }, chat: { ...SUZHOU_HOST_PROTO.chat },
      });
    }
    const room = w.room('w-xiake/mansion-wall');
    if (room) {
      // 讓 nav.spawnRoomOf(SUZHOU_HOST_ID) 也能找到這個 runtime 收件人。
      if (!room.spawns.some((sp) => sp.id === SUZHOU_HOST_ID)) room.spawns.push({ id: SUZHOU_HOST_ID, max: 1 });
      if (!room.livings().some((l) => l.protoId === SUZHOU_HOST_ID)) {
        const npc = w.clone(SUZHOU_HOST_ID);
        npc.home = null;
        npc.moveTo(room);
      }
    }
  },

  hook() {
    const w = this.world;
    const q = w.d.quest;
    if (q && !q.__escortHooked) {
      q.__escortHooked = true;
      const origEnter = q.onEnter.bind(q);
      q.onEnter = (p, room) => {
        const ret = origEnter(p, room);
        try { this.onEnter(p, room); } catch (e) { w.log?.('escort onEnter error', e?.stack || e); }
        return ret;
      };
      const origKill = q.onKill.bind(q);
      q.onKill = (p, npc) => {
        const ret = origKill(p, npc);
        try { this.onKill(p, npc); } catch (e) { w.log?.('escort onKill error', e?.stack || e); }
        return ret;
      };
      const origAsk = q.onAsk.bind(q);
      q.onAsk = (p, npc, topic) => {
        try { if (this.onAsk(p, npc, topic)) return true; } catch (e) { w.log?.('escort onAsk error', e?.stack || e); }
        return origAsk(p, npc, topic);
      };
      const origLogin = q.onLogin.bind(q);
      q.onLogin = (p, isNew) => {
        const ret = origLogin(p, isNew);
        try { this.onLogin(p, isNew); } catch (e) { w.log?.('escort onLogin error', e?.stack || e); }
        return ret;
      };
    }
    const ui = w.d.ui;
    if (ui && !ui.__escortHooked) {
      ui.__escortHooked = true;
      const origQuest = ui.quest.bind(ui);
      ui.quest = (p) => {
        const out = origQuest(p);
        try { this.augmentUi(p, out); } catch (e) { w.log?.('escort ui error', e?.stack || e); }
        return out;
      };
    }
    const nav = w.d.nav;
    if (nav && !nav.__escortHooked) {
      nav.__escortHooked = true;
      const origQuestRoom = nav.questRoom.bind(nav);
      nav.questRoom = (p) => {
        try { if (p?.escort) { const r = this.nextRoom(p); if (r) return r; } } catch { /* fall through */ }
        return origQuestRoom(p);
      };
    }
    const death = w.d.death;
    if (death && !death.__escortHooked) {
      death.__escortHooked = true;
      const origDie = death.playerDie.bind(death);
      death.playerDie = (p, killer) => {
        const ret = origDie(p, killer);
        try { if (p?.isPlayer) this.onPlayerDie(p); } catch (e) { w.log?.('escort death error', e?.stack || e); }
        return ret;
      };
    }
    const login = w.d.login;
    if (login && !login.__escortHooked) {
      login.__escortHooked = true;
      const origQuit = login.quit.bind(login);
      login.quit = async (p, silent = false) => {
        try { if (p?.escort) this.fail(p, '下線', { cooldown: ABANDON_COOLDOWN, prefix: '你下線後鏢車無人看守，押鏢失敗', silent: true }); } catch (e) { w.log?.('escort quit error', e?.stack || e); }
        return origQuit(p, silent);
      };
    }
  },

  ensure(p) {
    const s = getWuxia(p);
    const now = nowPulses(this.world);
    // 世界重啟後 pulses 會從 0 起算：把來自舊世界的超遠冷卻歸零。
    if (s.escortCooldown > now + ESCORT_COOLDOWN + ABANDON_COOLDOWN + 100) s.escortCooldown = 0;
    if (s.escort && (!s.escort.route || !ROUTE_BY_ID.has(s.escort.route))) s.escort = null;
    if (s.escort && !Array.isArray(s.escort.mobs)) s.escort.mobs = [];
    return s;
  },

  routeOf(p) {
    const e = p?.escort;
    return e ? ROUTE_BY_ID.get(e.route) || null : null;
  },

  // travel quest 要去的下一個房間：埋伏中→埋伏房；趕路中→下一埋伏點或目的地；已抵達→目的地。
  nextRoom(p) {
    const e = p?.escort;
    const route = this.routeOf(p);
    if (!e || !route) return null;
    if (e.stage === 'arrived') return route.destination;
    if (e.stage === 'ambush') return e.mobRoom || route.ambushRooms[e.nextWave - 1] || route.destination;
    if (e.nextWave < route.ambushRooms.length) return route.ambushRooms[e.nextWave];
    return route.destination;
  },

  bearing(p, roomId) {
    const w = this.world;
    const room = w.room(roomId);
    if (!room) return '目的地不存在';
    if (p.room()?.id === roomId) return `你已在「${room.name}」`;
    let dirs = null;
    try { dirs = w.d.nav.findPath(p, p.room()?.id, roomId); } catch { dirs = null; }
    if (!dirs?.length) return `可輸入 travel quest 自動帶路`;
    return `往${DIR_NAMES[dirs[0]] || dirs[0]}走 ${dirs.length} 步（travel quest 自動帶路）`;
  },

  respond(topic, re) { return re.test(String(topic || '')); },

  onAsk(p, npc, topic) {
    const w = this.world;
    const id = npc?.protoId || npc?.id || '';
    const s = this.ensure(p);
    if (id === ESCORT_GIVER) {
      const route = findRoute(topic);
      const generic = this.respond(topic, /押鏢|押镖|護鏢|护镖|保鏢|保镖|鏢局|镖局|escort|鏢|镖/);
      if (!generic && !route) return false;
      if (s.escort) { this.status(p); return true; }
      if (route) {
        this.accept(p, route.id);
        return true;
      }
      this.listRoutes(p, { fromAsk: true });
      return true;
    }
    const route = ESCORT_ROUTES.find((r) => r.receiver === id);
    if (route) {
      if (!this.respond(topic, /押鏢|押镖|護鏢|护镖|交差|交付|回報|回报|覆命|复命|鏢|镖|escort|finish|report/)) return false;
      if (s.escort && s.escort.route === route.id) { this.finish(p); return true; }
      if (s.escort) { this.status(p); return true; }
      p.tell(`你沒有接下${route.name}的委託，${npc.name}這裡無鏢可收。到揚州・福威鏢局（w-xiake/escort）找林平之接鏢吧。\n`);
      return true;
    }
    return false;
  },

  onLogin(p, isNew) {
    const s = getWuxia(p);
    if (!s.escort || isNew) return;
    // 下線（或登入時發現存檔裡還有未完成押鏢）視同失敗：清掉鏢車／埋伏、進入放棄冷卻。
    this.fail(p, '下線', { cooldown: ABANDON_COOLDOWN, prefix: '你下線後鏢車無人看守，押鏢失敗' });
  },

  onPlayerDie(p) {
    const s = getWuxia(p);
    if (!s.escort) return;
    this.fail(p, '死亡', { cooldown: ABANDON_COOLDOWN, prefix: '你陣亡後鏢車被劫，押鏢失敗' });
  },

  onEnter(p, room) {
    const w = this.world;
    const s = this.ensure(p);
    if (!p.escort) {
      if (room.id === ESCORT_ACCEPT_ROOM && !s.escortCooldown) {
        if (!p.hintsSeen) p.hintsSeen = [];
        if (!p.hintsSeen.includes('escort')) {
          p.hintsSeen.push('escort');
          p.tell('{CYN}（福威鏢局的林平之正在招募押鏢人手：輸入 {HIW}escort{NOR}{CYN} 查看路線／接鏢，或 {HIW}ask 林平之 about 押鏢{NOR}{CYN}。）{NOR}\n');
        }
      }
      return;
    }
    if (p.ghost || p.dead) { this.onPlayerDie(p); return; }
    const e = p.escort;
    const route = this.routeOf(p);
    if (!route) { s.escort = null; return; }
    if (e.stage === 'arrived') {
      if (room.id === route.destination) p.tell(`{HIG}鏢車已抵達「${room.name}」。輸入 {HIW}escort report{NOR}{HIG} 或向${route.receiverName}交差（ask ${route.receiverName} about 交差）。{NOR}\n`);
      return;
    }
    if (e.stage === 'ambush') {
      const live = (e.mobs || []).filter((id) => [...w.livings].some((l) => l.protoId === id && !l.dead));
      if (live.length) {
        if (room.id === route.destination) {
          p.tell('{HIR}劫鏢賊擋在鏢車前！先擊退他們，才能交差。{NOR}\n');
        } else {
          p.tell(`{HIR}劫鏢賊還在前方攔路（${live.length} 名尚存）；擊退他們，或回「${w.room(e.mobRoom)?.name || '埋伏處'}」。{NOR}\n`);
        }
        return;
      }
      e.stage = 'escort';
      e.mobRoom = null;
    }
    if (room.id === route.destination) {
      if (e.nextWave < route.waves.length) { this.spawnWave(p, room); return; }
      this.markArrived(p);
      return;
    }
    const idx = route.ambushRooms.indexOf(room.id);
    if (idx >= 0 && idx === e.nextWave) {
      this.spawnWave(p, room);
    }
  },

  onKill(killer, npc) {
    const id = npc?.protoId || npc?.id;
    if (!id || !String(id).startsWith(ESCORT_AMBUSH_PREFIX)) return;
    const w = this.world;
    for (const p of w.players.values()) {
      const e = p.escort;
      if (e && Array.isArray(e.mobs) && e.mobs.includes(id)) this.mobKilled(p, id);
    }
  },

  mobKilled(p, id) {
    const w = this.world;
    const s = this.ensure(p);
    const e = s.escort;
    if (!e || e.stage !== 'ambush') return;
    e.mobs = (e.mobs || []).filter((x) => x !== id);
    // 同時清掉已死或已移除的殘餘 id（避免殘留導致永遠無法清波）。
    const live = e.mobs.filter((x) => [...w.livings].some((l) => l.protoId === x && !l.dead));
    e.mobs = live;
    if (live.length) {
      p.tell(`{HIR}劫鏢賊還剩 ${live.length} 名！{NOR}\n`);
      return;
    }
    e.mobRoom = null;
    const route = this.routeOf(p);
    if (!route) { s.escort = null; return; }
    const atDest = p.room()?.id === route.destination;
    if (atDest && e.nextWave < route.waves.length) {
      // 玩家直接傳送到目的地或跳過前面的埋伏房：把剩餘波次補在目的地，仍要全部擊退。
      p.tell('{HIR}暗處又竄出一波劫鏢賊，直撲鏢車而來！{NOR}\n');
      this.spawnWave(p, p.room());
      return;
    }
    if (atDest) { this.markArrived(p); return; }
    e.stage = 'escort';
    p.tell(`{HIG}這一波劫鏢賊已被擊退，鏢車安然無恙！{NOR}\n{CYN}繼續前往「${w.room(route.destination)?.name || route.destination}」——${this.bearing(p, route.destination)}。{NOR}\n`);
    try { w.d.login?.save(p); } catch { /* ignore */ }
  },

  markArrived(p) {
    const w = this.world;
    const s = this.ensure(p);
    const e = s.escort;
    const route = this.routeOf(p);
    if (!e || !route) return;
    e.stage = 'arrived';
    e.mobs = [];
    e.mobRoom = null;
    p.tell(`\n{HIG}◆ 鏢車平安抵達「${w.room(route.destination)?.name || route.destination}」！{NOR}\n` +
      `  收件人：${route.receiverName}。輸入 {HIW}escort report{NOR} 或 {HIW}ask ${route.receiverName} about 交差{NOR} 領取酬勞。\n`);
    try { w.d.login?.save(p); } catch { /* ignore */ }
  },

  calcMobLevel(p, route) {
    const w = this.world;
    const power = Number(w.d.skills.power(p)) || 20;
    return clampInt((route.baseLevel || 30) * 0.7 + power * 0.25, 8, 180);
  },

  spawnWave(p, room) {
    const w = this.world;
    const s = this.ensure(p);
    const e = s.escort;
    const route = this.routeOf(p);
    if (!e || !route || !room || e.stage === 'ambush') return [];
    if (e.nextWave >= route.waves.length) return [];
    const idx = e.nextWave;
    const count = Math.max(1, Number(route.waves[idx]) || 1);
    const level = this.calcMobLevel(p, route);
    const stamp = nowPulses(w);
    const mobs = [];
    for (let i = 0; i < count; i++) {
      const epithet = AMBUSH_EPITHETS[(idx * 3 + i + (p.id?.length || 0)) % AMBUSH_EPITHETS.length];
      const id = `${ESCORT_AMBUSH_PREFIX}${p.id}-${stamp}-${idx}-${i}`;
      const proto = {
        id, zone: 'w-xiake', kind: 'npc',
        name: `劫鏢賊・${epithet}${count > 1 ? (i === 0 ? '甲' : i === 1 ? '乙' : '丙') : ''}`,
        title: '劫鏢賊',
        ids: ['escort bandit', 'ambusher', '劫鏢賊', '劫镖贼', epithet, id],
        gender: i % 2 ? 'female' : 'male',
        level,
        desc: `一名埋伏在官道旁的劫鏢賊（${epithet}），手持鋼刀，盯著鏢車兩眼放光。`,
        flags: ['aggressive', 'escort-ambush'],
        skills: { blade: level, unarmed: level, force: level, dodge: Math.round(level * 0.8), parry: Math.round(level * 0.8) },
        enable: { blade: 'blade', parry: 'blade', force: 'force' },
        chat: { chance: 0.04, lines: ['此路是我開，留下鏢車！', '兄弟們，這趟鏢肥得很！', '想過去？先問過我手上的刀！'] },
        drops: [{ item: 'common/salve', chance: 0.5 }, { item: 'common/neili-pill', chance: 0.25 }],
      };
      w.protos.set(id, proto);
      const npc = w.clone(id);
      npc.home = null;
      npc.moveTo(room);
      mobs.push(id);
    }
    e.mobs = mobs;
    e.mobRoom = room.id;
    e.nextWave = idx + 1;
    e.stage = 'ambush';
    p.tell(`\n{HIR}◆ 劫鏢賊現身！{NOR}（第 ${idx + 1}/${route.waves.length} 波，${mobs.length} 名，約 L${level}）\n` +
      `  {HIR}${mobs.length} 名劫鏢賊擋在「${room.name}」的鏢車前！擊退他們（kill 劫鏢賊）才能繼續前進。{NOR}\n`);
    try { w.d.login?.save(p); } catch { /* ignore */ }
    return mobs;
  },

  despawnMobs(p) {
    const w = this.world;
    const e = p?.escort;
    if (!e || !Array.isArray(e.mobs)) return;
    for (const id of e.mobs) {
      for (const l of [...w.livings]) {
        if (l.protoId === id || l.id === id) w.removeLiving(l);
      }
      w.protos.delete(id);
    }
    e.mobs = [];
    e.mobRoom = null;
  },

  fail(p, reason = '失敗', { cooldown = ABANDON_COOLDOWN, prefix = null, silent = false } = {}) {
    const w = this.world;
    const s = getWuxia(p);
    if (!s.escort) return false;
    this.despawnMobs(p);
    s.escort = null;
    s.escortCooldown = nowPulses(w) + cooldown;
    if (!silent) {
      p.tell(`{YEL}${prefix || `押鏢失敗（${reason}）`}。鏢車已收回福威鏢局；${Math.ceil(cooldown / 4)} 秒後才能重新接鏢。{NOR}\n`);
    }
    try { w.d.login?.save(p); } catch { /* ignore */ }
    return true;
  },

  abandon(p) {
    const s = this.ensure(p);
    if (!s.escort) { p.tell('你目前沒有在押鏢。\n'); return false; }
    const route = this.routeOf(p);
    return this.fail(p, '放棄', { cooldown: ABANDON_COOLDOWN, prefix: `你放棄了${route?.name || '押鏢'}委託` });
  },

  finish(p) {
    const w = this.world;
    const s = this.ensure(p);
    const e = s.escort;
    if (!e) { p.tell('你目前沒有在押鏢。\n'); return false; }
    const route = this.routeOf(p);
    if (!route) { s.escort = null; return false; }
    if (e.stage !== 'arrived' || (e.mobs && e.mobs.length)) {
      p.tell('{YEL}鏢車還沒平安抵達，不能交差。{NOR}\n');
      this.status(p);
      return false;
    }
    if (p.room()?.id !== route.destination) {
      p.tell(`{YEL}交差要到位於「${w.room(route.destination)?.name || route.destination}」的${route.receiverName}面前（${this.bearing(p, route.destination)}）。{NOR}\n`);
      return false;
    }
    const receiverHere = p.room()?.livings?.().some((l) => l.protoId === route.receiver && !l.dead);
    if (!receiverHere) {
      p.tell(`{YEL}收件人${route.receiverName}此刻不在「${w.room(route.destination)?.name || route.destination}」，稍等片刻或先找回他再交差。{NOR}\n`);
      return false;
    }
    const r = route.reward;
    const before = { gold: p.gold || 0, exp: p.exp || 0, pot: p.pot || 0 };
    p.gold = before.gold + r.gold;
    p.exp = before.exp + r.exp;
    const cap = w.d.combat?.potCap ? w.d.combat.potCap(p) : Infinity;
    p.pot = Math.min(cap, before.pot + r.pot);
    s.escortDone = (s.escortDone || 0) + 1;
    s.escort = null;
    s.escortCooldown = nowPulses(w) + ESCORT_COOLDOWN;
    p.tell(`\n{HIG}◆ ${route.name}交差完成！{NOR}\n` +
      `  你把鏢單交給${route.receiverName}，對方核對無誤，當場結清酬勞：\n` +
      `  星團幣 +${r.gold}、經驗 +${r.exp}、潛能 +${Math.max(0, p.pot - before.pot)}。\n` +
      `  {CYN}（已累計完成 ${s.escortDone} 趟押鏢；${Math.ceil(ESCORT_COOLDOWN / 4)} 秒後可再接新鏢。）{NOR}\n`);
    try { w.d.login?.save(p); } catch { /* ignore */ }
    try { w.d.ui?.push?.(p); } catch { /* ignore */ }
    return true;
  },

  accept(p, word = '') {
    const w = this.world;
    const s = this.ensure(p);
    if (s.escort) { p.tell('你已經在押鏢途中，先完成或放棄目前的委託。\n'); return false; }
    if (p.room()?.id !== ESCORT_ACCEPT_ROOM) {
      p.tell(`{YEL}要接押鏢，請到揚州・福威鏢局（w-xiake/escort）找林平之。{NOR}\n`);
      return false;
    }
    const now = nowPulses(w);
    const left = (s.escortCooldown || 0) - now;
    if (left > 0) {
      p.tell(`{YEL}福威鏢局還在整備上一趟鏢車，約 ${Math.ceil(left / 4)} 秒後才能再接鏢。{NOR}\n`);
      return false;
    }
    let route = null;
    const raw = String(word || '').trim();
    if (!raw) route = ESCORT_ROUTES[0];
    else {
      // 去掉「接鏢／accept」等前綴
      const cleaned = raw.replace(/^(accept|接鏢|接镖|接|start|take|領鏢|领镖)\s*/i, '').trim();
      route = /^[1-9]\d*$/.test(cleaned) ? (ESCORT_ROUTES[Number(cleaned) - 1] || null) : findRoute(cleaned || raw);
    }
    if (!route) {
      p.tell(`{YEL}沒有這條押鏢路線。可接：${ESCORT_ROUTES.map((r) => `${r.name}（${r.aliases.slice(0, 2).join('／')}）`).join('、')}。{NOR}\n`);
      return false;
    }
    if (!w.room(route.destination)) { p.tell('{YEL}目的地暫時不對外開放，無法接鏢。{NOR}\n'); return false; }
    s.escort = {
      route: route.id, stage: 'escort', nextWave: 0, wavesTotal: route.waves.length,
      mobs: [], mobRoom: null, startedAt: now, startedFrom: ESCORT_ACCEPT_ROOM,
    };
    p.tell(`\n{HIC}◆ ${route.name} 已接鏢 ◆{NOR}\n${route.desc}\n` +
      `  鏢車已套好馬，收件人：{HIW}${route.receiverName}{NOR}（${w.room(route.destination)?.name || route.destination}）。\n` +
      `  {HIG}路線：${[...new Set([ESCORT_ACCEPT_ROOM, ...route.ambushRooms, route.destination])].map((id) => w.room(id)?.name || id).join(' → ')}。{NOR}\n` +
      `  途中會遇 ${route.waves.length} 波劫鏢賊；可用 {HIW}escort status{NOR} 查看、{HIW}travel quest{NOR} 帶路。\n`);
    try { w.d.login?.save(p); } catch { /* ignore */ }
    try { w.d.ui?.push?.(p); } catch { /* ignore */ }
    return true;
  },

  listRoutes(p, { fromAsk = false } = {}) {
    const w = this.world;
    const s = this.ensure(p);
    const left = (s.escortCooldown || 0) - nowPulses(w);
    const lines = ['{HIC}◆ 福威鏢局・押鏢委託 ◆{NOR}'];
    ESCORT_ROUTES.forEach((r, i) => {
      lines.push(`  ${i + 1}. {HIY}${r.name}{NOR}（${r.aliases.slice(0, 2).join('／')}）— 至「${w.room(r.destination)?.name || r.destination}」找${r.receiverName}；${r.waves.length} 波埋伏（${r.waves.join('／')} 人）；酬勞 ${r.reward.gold} 星團幣、${r.reward.exp} 經驗、${r.reward.pot} 潛能。`);
      lines.push(`     ${r.desc}`);
    });
    if (left > 0) lines.push(`  {YEL}冷卻中：約 ${Math.ceil(left / 4)} 秒後才能再接鏢。{NOR}`);
    else if (p.room()?.id === ESCORT_ACCEPT_ROOM) lines.push('  {HIG}你正站在福威鏢局：輸入 escort accept 襄陽／蘇州／京師 即可接鏢。{NOR}');
    else lines.push('  {CYN}請到揚州・福威鏢局（w-xiake/escort）接鏢。{NOR}');
    lines.push('  {CYN}指令：escort（查看）｜escort accept <路線>｜escort status｜escort report（交差）｜escort abandon（放棄）。{NOR}');
    if (fromAsk) p.tell(lines.join('\n') + '\n');
    else p.tell(lines.join('\n') + '\n');
    return ESCORT_ROUTES;
  },

  status(p) {
    const w = this.world;
    const s = this.ensure(p);
    const e = s.escort;
    if (!e) {
      const left = (s.escortCooldown || 0) - nowPulses(w);
      if (left > 0) p.tell(`{YEL}你目前沒有在押鏢；福威鏢局整備中，約 ${Math.ceil(left / 4)} 秒後可再接鏢。{NOR}\n`);
      else p.tell('你目前沒有在押鏢。到揚州・福威鏢局（w-xiake/escort）輸入 escort 可查看路線。\n');
      return null;
    }
    const route = this.routeOf(p);
    if (!route) return null;
    const next = this.nextRoom(p);
    const liveMobs = (e.mobs || []).length;
    const lines = [
      `{HIC}◆ 押鏢中：${route.name} ◆{NOR}`,
      `  鏢車狀態：${e.stage === 'arrived' ? '{HIG}已抵達目的地' : e.stage === 'ambush' ? `{HIR}遇襲中（本波尚餘 ${liveMobs} 名劫鏢賊）` : '{YEL}護送途中'}{NOR}；已觸發 ${e.nextWave}/${route.waves.length} 波。`,
      `  目的地：{HIW}${w.room(route.destination)?.name || route.destination}{NOR}（收件人：${route.receiverName}）`,
    ];
    if (e.stage === 'arrived') lines.push(`  {HIG}輸入 escort report（或 ask ${route.receiverName} about 交差）領取酬勞。{NOR}`);
    else if (e.stage === 'ambush') {
      lines.push(`  擊退劫鏢賊（kill 劫鏢賊）後才能前進；或輸入 escort abandon 放棄委託。`);
      if (liveMobs) lines.push(`  目前位置：${w.room(p.room()?.id)?.name || '?'}`);
    } else {
      lines.push(`  下一步：${next ? `前往「${w.room(next)?.name || next}」` : '繼續前進'}；${next ? this.bearing(p, next) : ''}`);
    }
    lines.push('  {CYN}指令：escort｜escort report｜escort abandon｜travel quest（自動帶路）。{NOR}');
    p.tell(lines.join('\n') + '\n');
    return e;
  },

  command(p, arg = '') {
    const raw = String(arg || '').trim();
    const s = this.ensure(p);
    if (!raw) {
      if (s.escort) {
        const route = this.routeOf(p);
        if (s.escort.stage === 'arrived' && route && p.room()?.id === route.destination) return this.finish(p);
        return this.status(p);
      }
      return this.listRoutes(p);
    }
    const parts = raw.split(/\s+/);
    const sub = parts[0];
    const tail = parts.slice(1).join(' ').trim();
    if (/^(accept|接鏢|接镖|接|開始|开始|start|take|領鏢|领镖)$/i.test(sub)) return this.accept(p, tail);
    if (findRoute(sub) && sub.length >= 2) return this.accept(p, raw);
    if (/^(status|查看|進度|进度|狀態|状态|info)$/i.test(sub)) return this.status(p);
    if (/^(report|交付|交差|回報|回报|覆命|复命|finish|deliver)$/i.test(sub)) return this.finish(p);
    if (/^(abandon|放棄|放弃|取消|stop|quit)$/i.test(sub)) return this.abandon(p);
    if (/^(routes|路線|路线|list|列表|help|\?)$/i.test(sub)) return this.listRoutes(p);
    if (/^(go|帶路|带路|前往|自動|自动)$/i.test(sub)) {
      if (!s.escort) return this.listRoutes(p);
      return this.world.d.nav.travel(p, 'quest');
    }
    if (findRoute(raw)) return this.accept(p, raw);
    return this.listRoutes(p);
  },

  augmentUi(p, q) {
    if (!p?.escort || !q) return;
    const w = this.world;
    const e = p.escort;
    const route = this.routeOf(p);
    if (!route) return;
    const next = this.nextRoom(p);
    const desc = e.stage === 'arrived'
      ? `鏢車已抵達「${w.room(route.destination)?.name || route.destination}」；輸入 escort report（或 ask ${route.receiverName} about 交差）領取酬勞。`
      : e.stage === 'ambush'
        ? `在「${w.room(e.mobRoom)?.name || '埋伏處'}」擊退劫鏢賊（尚餘 ${(e.mobs || []).length} 名）；這波清完後前往「${w.room(route.destination)?.name || route.destination}」。`
        : `押送鏢車前往「${w.room(route.destination)?.name || route.destination}」找${route.receiverName}；下一站「${w.room(next)?.name || next}」（${this.bearing(p, next)}）。`;
    if (!Array.isArray(q.entries)) q.entries = [];
    q.entries.push({
      kind: 'escort', world: w.d.ui?.worldOf?.('w-xiake') || '俠客古道',
      title: `福威鏢局・${route.name}`, step: null, total: route.waves.length + 1,
      desc, progress: e.stage === 'arrived' ? '待交差' : `已過 ${e.nextWave}/${route.waves.length} 波埋伏`,
    });
    q.canTravel = true;
    if (!q.next) q.next = `押鏢：${desc}`;
  },
};

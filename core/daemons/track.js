// 六扇門動態緝捕：在 w-eastern 接海捕文書，依線索走訪 2–3 個房間，最後在指定地點遇到
// 江洋大盜；擊敗（kill）或逮捕（track capture）後回六扇門覆命，領取賞金／聲望／經驗。
// 所有狀態存在玩家自己的 p.track（存檔持久化），每人各自一份，不互相污染；
// 完成後有冷卻，不能重複刷。runtime 注入六扇門總捕頭與大盜原型，不改 zone 原始檔。
import { Npc, Player } from '../entity.js';
import { DIR_NAMES } from '../text.js';

export const ACCEPT_ROOM = 'w-eastern/east-town';
export const CONSTABLE_ID = 'w-eastern/constable';
export const BANDIT_ID = 'w-eastern/track-bandit';
export const TRACK_COOLDOWN = 1200; // 5 遊戲分鐘（4 pulses = 1 秒）
export const ABANDON_CD = 600; // 放棄後 2.5 分鐘才能再接
export const CLUE_COUNT = 3;

export const CLUE_ROOMS = [
  'w-eastern/west-road',
  'w-eastern/castle-yard',
  'w-eastern/east-temple',
  'w-eastern/east-stair',
  'w-eastern/isle-pier',
  'w-eastern/isle-bamboo',
  'w-eastern/isle-shrine',
  'w-eastern/train-18',
  'w-eastern/train-23',
];

export const TARGET_ROOMS = [
  'w-eastern/east-town',
  'w-eastern/west-road',
  'w-eastern/castle-yard',
  'w-eastern/east-temple',
  'w-eastern/east-stair',
  'w-eastern/isle-pier',
];

const BANDIT_EPITHETS = ['血手人屠', '鐵背蒼狼', '夜行蝙蝠', '黑風寨主', '笑面虎', '獨眼蛟', '滾地刀客', '採花惡賊'];
const BANDIT_BASE_NAME = '江洋大盜';

const CONSTABLE_PROTO = {
  id: CONSTABLE_ID, zone: 'w-eastern', kind: 'npc',
  name: '六扇門總捕頭 沈鐵衣', title: '六扇門總捕頭',
  ids: ['shen tieyi', 'constable', 'six doors', '六扇門總捕頭', '沈鐵衣', '六扇門'],
  // 六扇門總捕頭是文書招領人，不是可討伐目標：L50 + nokill 讓低階保護與掉落分級將他排除，
  // 仍可透過 spar 與他切磋；海捕大盜另外生成、另行處理。
  gender: 'male', level: 50,
  desc: '沈鐵衣身穿洗得發白的玄色捕快服，腰間掛著六扇門的銅牌與一柄厚背刀。他在喬陰縣街設下海捕文書的招領處，凡能為朝廷緝拿江洋大盜者，不論出身，都可來此領取文書與賞格。',
  flags: ['spar', 'nokill'],
  skills: { blade: 50, unarmed: 50, force: 50, dodge: 40, parry: 45 },
  enable: { blade: 'blade', parry: 'blade', force: 'force' },
  chat: { chance: 0.08, lines: ['近來江洋大盜橫行，六扇門的海捕文書就貼在這裡。', '接一文書、循線追緝，回報後自有賞格。', '大盜再狡猾，也總會在線索盡頭留下腳印。'] },
  ask: {
    '海捕|緝捕|通緝|文書|六扇門|追蹤|賞格': '近來江洋大盜橫行，六扇門發下海捕文書：只要有本事循線找到大盜，不論出身都賞。輸入 track 就可以查看或接取文書；接了之後到線索房走一趟，最後把大盜緝拿回來。',
    '大盜|盜賊|通緝犯|要犯': '每個接文書的人，追的案子都不一樣。你領了文書，線索自然會浮現；擊敗或 track capture 大盜後，回喬陰縣街找我覆命。',
  },
};

const BANDIT_PROTO = {
  id: BANDIT_ID, zone: 'w-eastern', kind: 'npc',
  name: BANDIT_BASE_NAME, title: '海捕要犯',
  ids: ['track bandit', 'bandit', 'outlaw', '江洋大盜', '通緝犯', '大盜', '要犯'],
  gender: 'male', level: 20,
  desc: '一名被六扇門海捕文書通緝的江洋大盜，身上殺氣與風塵僕僕的匪氣混在一起；他們各自犯了不同的案子，唯一相同的是都值一筆賞格。',
  // 原型本身帶 nokill（不被算入可擊殺角色／掉落覆蓋檢查）；真正生成緝捕大盜時再拿掉。
  flags: ['aggressive', 'unique', 'nokill'],
  skills: { unarmed: 20, blade: 20, force: 20, dodge: 16, parry: 16 },
  enable: { unarmed: 'unarmed', parry: 'unarmed', force: 'force' },
  chat: { chance: 0.05, lines: ['哼，六扇門的走狗追到這裡來了？', '識相的就讓開，別擋老子財路！'] },
};

function nowPulses(w) {
  return Number(w.pulses) || 0;
}

function hashStr(s) {
  let h = 2166136261 >>> 0;
  const str = String(s);
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619) >>> 0;
  return h >>> 0;
}

function seedRng(seed) {
  let a = (seed >>> 0) || 0x9e3779b9;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(arr, seed) {
  const rng = seedRng(seed);
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export default {
  init(world) {
    this.world = world;
    this.TRACK_COOLDOWN = TRACK_COOLDOWN;
    this.ABANDON_CD = ABANDON_CD;
    this.ACCEPT_ROOM = ACCEPT_ROOM;
    const origLoad = world.load.bind(world);
    world.load = (content) => {
      const ret = origLoad(content);
      this.installRuntime();
      return ret;
    };
    this.hook();
  },

  installRuntime() {
    const w = this.world;
    for (const proto of [CONSTABLE_PROTO, BANDIT_PROTO]) {
      if (!w.protos.has(proto.id)) {
        w.protos.set(proto.id, { ...proto, ids: [...proto.ids], skills: { ...proto.skills }, enable: { ...proto.enable }, flags: [...proto.flags], ask: { ...(proto.ask || {}) }, chat: { ...(proto.chat || {}) } });
      }
    }
    const room = w.room(ACCEPT_ROOM);
    if (room && !room.spawns.some((s) => s.id === CONSTABLE_ID)) {
      room.spawns.push({ id: CONSTABLE_ID, npc: 'constable', max: 1, kind: 'npc' });
    }
    if (room && !room.livings().some((l) => l.protoId === CONSTABLE_ID)) {
      const npc = w.clone(CONSTABLE_ID);
      npc.home = room.id;
      npc.moveTo(room);
    }
  },

  hook() {
    const w = this.world;
    const q = w.d.quest;
    if (q && !q.__trackHooked) {
      q.__trackHooked = true;
      const origEnter = q.onEnter.bind(q);
      q.onEnter = (p, room) => {
        const ret = origEnter(p, room);
        try { this.onEnter(p, room); } catch (e) { w.log('緝捕線索失敗', e?.stack || e); }
        return ret;
      };
      const origKill = q.onKill.bind(q);
      q.onKill = (p, npc) => {
        const ret = origKill(p, npc);
        try { this.onKill(p, npc); } catch (e) { w.log('緝捕擊殺失敗', e?.stack || e); }
        return ret;
      };
    }
    if (w.d.ui && !w.d.ui.__trackHooked) {
      w.d.ui.__trackHooked = true;
      const origQuest = w.d.ui.quest.bind(w.d.ui);
      w.d.ui.quest = (p) => {
        const q = origQuest(p);
        try { this.augmentUi(p, q); } catch (e) { w.log('緝捕任務列失敗', e?.stack || e); }
        return q;
      };
    }
    // 緝捕進行中時，travel quest 會帶往目前的線索／大盜／回報地點。
    if (w.d.nav && !w.d.nav.__trackHooked) {
      w.d.nav.__trackHooked = true;
      const origQuestRoom = w.d.nav.questRoom.bind(w.d.nav);
      w.d.nav.questRoom = (p) => {
        if (p?.track) {
          const roomId = this.nextRoomOf(p.track);
          if (roomId && w.room(roomId)) return roomId;
        }
        return origQuestRoom(p);
      };
    }
  },

  ensure(p) {
    const w = this.world;
    if (!('track' in p)) p.track = null;
    if (!Number.isFinite(p.trackCooldown)) p.trackCooldown = 0;
    if (!Number.isFinite(p.trackDone)) p.trackDone = 0;
    // 換 world 後舊的脈搏冷卻會比目前 pulses 大很多，視為過期。
    if (p.trackCooldown > nowPulses(w) + TRACK_COOLDOWN + ABANDON_CD) p.trackCooldown = 0;
    if (p.track && typeof p.track === 'object') {
      if (!Array.isArray(p.track.clues)) p.track.clues = [];
      if (!Number.isFinite(p.track.current)) p.track.current = 0;
      if (p.track.banditDead === undefined) p.track.banditDead = false;
    } else if (p.track !== null) p.track = null;
  },

  command(p, arg = '') {
    this.ensure(p);
    const a = String(arg || '').trim();
    if (!a) return this.defaultAction(p);
    const [sub, ...rest] = a.split(/\s+/);
    const tail = rest.join(' ');
    if (/^(accept|接取|接|領取|领取|領|领|文書|文书|海捕|海捕文書)$/i.test(sub)) return this.accept(p);
    if (/^(status|查看|狀態|状态|線索|线索|next|下一步|看)$/i.test(sub)) return this.status(p);
    if (/^(go|前往|帶路|带路|自動|自动|追)$/i.test(sub)) return this.go(p);
    if (/^(report|回報|回报|交差|覆命|领赏|領賞|交付)$/i.test(sub)) return this.finish(p);
    if (/^(capture|捕捉|逮捕|緝拿|缉拿|捉拿|抓拿)$/i.test(sub)) return this.capture(p);
    if (/^(abandon|放棄|放弃|取消|停止)$/i.test(sub)) return this.abandon(p);
    return this.defaultAction(p);
  },

  defaultAction(p) {
    this.ensure(p);
    if (p.track) {
      this.sync(p);
      if (p.track.stage === 'return' && p.room()?.id === ACCEPT_ROOM) return this.finish(p);
      return this.show(p);
    }
    const left = (p.trackCooldown || 0) - nowPulses(this.world);
    if (left > 0) {
      return p.tell(`{YEL}六扇門的海捕文書還在整理，約 ${Math.ceil(left / 4)} 秒後才能再接新案。{NOR}\n`);
    }
    if (p.room()?.zone === 'w-eastern') return this.accept(p);
    return p.tell('{CYN}六扇門在東方故事的「天朝・喬陰縣街」（w-eastern/east-town）張貼海捕文書；到那裡輸入 track 即可接取。{NOR}\n');
  },

  accept(p) {
    this.ensure(p);
    const w = this.world;
    if (p.track) return p.tell('你手上已有一張海捕文書；先用 track 查看進度，或 track abandon 放棄後再領新案。\n');
    const left = (p.trackCooldown || 0) - nowPulses(w);
    if (left > 0) return p.tell(`{YEL}你剛交完案子，六扇門還在核銷賞格，約 ${Math.ceil(left / 4)} 秒後才能再接新文書。{NOR}\n`);
    if (p.room()?.zone !== 'w-eastern') return p.tell('{YEL}要接海捕文書，請到東方故事的「天朝・喬陰縣街」（w-eastern/east-town）找六扇門總捕頭。{NOR}\n');
    if (!w.room(ACCEPT_ROOM)) return p.tell('{YEL}六扇門的招領處暫時不在這裡。{NOR}\n');
    const seed = hashStr(`${p.id}:${nowPulses(w)}:${p.trackDone || 0}:${p.room()?.id || ''}`);
    const validClues = CLUE_ROOMS.filter((id) => w.room(id));
    const clues = shuffled(validClues, seed).slice(0, CLUE_COUNT);
    if (!clues.length && w.room(ACCEPT_ROOM)) clues.push(ACCEPT_ROOM);
    const clueSet = new Set(clues);
    const validTargets = TARGET_ROOMS.filter((id) => w.room(id) && !clueSet.has(id));
    const fallbackTargets = [...w.rooms.values()].filter((r) => r.zone === 'w-eastern' && !clueSet.has(r.id)).map((r) => r.id);
    const targetPool = validTargets.length ? validTargets : (fallbackTargets.length ? fallbackTargets : [clues[0] || ACCEPT_ROOM]);
    const targetRoom = targetPool[hashStr(`${p.id}:${seed}:target`) % targetPool.length];
    const epithet = BANDIT_EPITHETS[hashStr(`${p.id}:${seed}:name`) % BANDIT_EPITHETS.length];
    const power = w.d.skills.power(p) || 1;
    const level = Math.max(12, Math.min(300, Math.round(power * 0.9 + 3 + (seed % 5))));
    const day = w.d.nature?.now?.().day ?? 1;
    const gold = 300 + level * 12;
    const exp = 600 + level * 80;
    const fame = 20;
    p.track = {
      id: `wanted-${p.id}-${nowPulses(w)}-${seed % 10000}`,
      title: '海捕文書',
      banditName: `${BANDIT_BASE_NAME}・${epithet}`,
      epithet,
      level,
      stage: 'clue',
      clues,
      current: 0,
      targetRoom,
      day,
      issuedAt: nowPulses(w),
      banditDead: false,
      banditProtoId: BANDIT_ID,
      reward: { gold, exp, fame },
    };
    w.d.login.save(p);
    const first = w.room(clues[0]);
    p.tell(`\n{HIC}◆ 六扇門海捕文書 ◆{NOR}\n沈鐵衣將一張蓋著六扇門朱印的文書交到你手上：「${p.track.banditName}（L${level}）近日在東方故事出沒，這是海捕文書。循著線索找下去，把人帶回來，賞格 ${gold} 星團幣、聲望 ${fame}、經驗 ${exp}。」\n`);
    p.tell(`{HIM}【線索 1/${clues.length}】{NOR}前往「{HIC}${first?.name || clues[0]}{NOR}」查探${first ? `（${this.bearing(p, first.id)}）` : ''}。\n`);
    p.tell('走訪所有線索房後，大盜會在最深處現身；擊敗或用 track capture 捕捉，再回喬陰縣街 track report 覆命。\n');
    return this.show(p, { brief: true });
  },

  nextRoomOf(tr) {
    if (!tr) return null;
    if (tr.stage === 'clue') return tr.clues?.[tr.current] || null;
    if (tr.stage === 'hunt') return tr.targetRoom || null;
    if (tr.stage === 'return') return ACCEPT_ROOM;
    return null;
  },

  bearing(p, roomId) {
    const w = this.world;
    const room = w.room(roomId);
    if (!room) return '目的地不存在';
    if (p.room()?.id === roomId) return `你已在「${room.name}」`;
    const dirs = w.d.nav.findPath(p, p.room()?.id, roomId);
    if (!dirs) return '找不到過去的路';
    if (!dirs.length) return `你已在「${room.name}」`;
    const first = DIR_NAMES[dirs[0]] || dirs[0];
    return `足跡往${first}，往「${room.name}」共 ${dirs.length} 步（路徑：${w.d.nav.compress(dirs)}）`;
  },

  show(p, { brief = false } = {}) {
    this.ensure(p);
    const w = this.world;
    const tr = p.track;
    if (!tr) {
      const left = (p.trackCooldown || 0) - nowPulses(w);
      if (left > 0) return p.tell(`{YEL}六扇門的海捕文書還在整理，約 ${Math.ceil(left / 4)} 秒後才能再接新案。{NOR}\n`);
      return p.tell('{CYN}目前沒有海捕文書。到「天朝・喬陰縣街」（w-eastern/east-town）輸入 track 就可以接取。{NOR}\n');
    }
    const L = [];
    L.push(`{HIC}◆ 六扇門海捕文書：${tr.banditName}（L${tr.level}）◆{NOR}`);
    if (tr.stage === 'clue') {
      const want = tr.clues[tr.current];
      const room = w.room(want);
      L.push(`  線索 ${tr.current + 1}/${tr.clues.length}：前往「{HIC}${room?.name || want}{NOR}」查探。`);
      L.push(`  ${this.bearing(p, want)}。`);
      L.push('  已走訪：' + (tr.clues.slice(0, tr.current).map((id) => w.room(id)?.name || id).join('、') || '（尚無）'));
    } else if (tr.stage === 'hunt') {
      const room = w.room(tr.targetRoom);
      const bandit = this.banditOf(p);
      L.push(`  線索已齊：${tr.banditName}就在「{HIC}${room?.name || tr.targetRoom}{NOR}」。`);
      if (bandit?.room() === p.room()) L.push(`  {HIR}大盜就在你面前！擊敗他（kill ${tr.banditName}／kill 大盜），或用 track capture 逮捕。{NOR}`);
      else L.push(`  ${this.bearing(p, tr.targetRoom)}。`);
      L.push('  擊敗或逮捕後，回喬陰縣街向沈鐵衣覆命（track report）。');
    } else if (tr.stage === 'return') {
      const room = w.room(ACCEPT_ROOM);
      L.push(`  {HIG}大盜已伏誅／被捕！{NOR}回「${room?.name || '天朝・喬陰縣街'}」向六扇門總捕頭覆命。`);
      if (p.room()?.id === ACCEPT_ROOM) L.push('  {HIY}你已在六扇門招領處：輸入 track report（或直接 track）領取賞格。{NOR}');
      else L.push(`  ${this.bearing(p, ACCEPT_ROOM)}。`);
    }
    const left = (p.trackCooldown || 0) - nowPulses(w);
    if (left > 0) L.push(`  冷卻中：約 ${Math.ceil(left / 4)} 秒後可再接新案。`);
    if (!brief) L.push('  指令：track（查看／下一步）｜track go（帶路）｜track capture（逮捕）｜track report（回報）｜track abandon（放棄）。');
    p.tell(L.join('\n') + '\n');
    return tr;
  },

  status(p) {
    this.ensure(p);
    if (!p.track) return this.show(p);
    this.sync(p);
    return this.show(p);
  },

  go(p) {
    this.ensure(p);
    if (!p.track) return p.tell('你手上沒有海捕文書；先到 w-eastern/east-town 的六扇門接案（track）。\n');
    this.sync(p);
    const roomId = this.nextRoomOf(p.track);
    const room = this.world.room(roomId);
    if (!room) return p.tell('{YEL}線索指向的地方暫時不存在。{NOR}\n');
    if (p.room()?.id === roomId) return p.tell(`你已經在「${room.name}」了。\n`);
    p.tell(`{CYN}循著足跡往「${room.name}」而去……{NOR}\n`);
    return this.world.d.nav.travel(p, room.name);
  },

  onEnter(p, room) {
    if (!(p instanceof Player) || !p.track) return;
    this.sync(p);
  },

  sync(p) {
    const w = this.world;
    const tr = p.track;
    if (!tr) return;
    const room = p.room();
    if (!room) return;
    if (tr.stage === 'clue') {
      // 依序走訪：只有目前這一站算數。
      while (tr.current < tr.clues.length && room.id === tr.clues[tr.current]) {
        const doneRoom = w.room(tr.clues[tr.current]);
        tr.current++;
        if (tr.current >= tr.clues.length) {
          tr.stage = 'hunt';
          p.tell(`{HIG}你在「${doneRoom?.name || room.name}」找到最後一道足跡──線索指向「${w.room(tr.targetRoom)?.name || tr.targetRoom}」！{NOR}\n`);
          p.tell(`{HIM}${tr.banditName}（L${tr.level}）就在那裡。擊敗他，或用 track capture 逮捕；之後回喬陰縣街 track report。{NOR}\n`);
          // 線索一齊，大盜就在指定房現身（玩家走近時即可遇到，不必再等下一次 sync）。
          this.ensureBandit(p);
          w.d.login.save(p);
          return;
        } else {
          const next = w.room(tr.clues[tr.current]);
          p.tell(`{HIG}【線索 ${tr.current}/${tr.clues.length}】{NOR}你在「${doneRoom?.name || room.name}」問出新的下落：往「{HIC}${next?.name || tr.clues[tr.current]}{NOR}」去找。\n`);
          p.tell(`{CYN}${this.bearing(p, tr.clues[tr.current])}。{NOR}\n`);
          w.d.login.save(p);
        }
      }
      if (tr.stage === 'clue' && tr.current < tr.clues.length && room.id === tr.targetRoom) {
        // 尚未走完線索就走進終點：只提示，不提前生成大盜。
        p.tell(`{YEL}這裡似乎還有動靜，但你的線索還沒拼齊；先照海捕文書的線索走下去。{NOR}\n`);
      }
    } else if (tr.stage === 'hunt') {
      if (room.id === tr.targetRoom) this.ensureBandit(p);
      else if (tr.banditDead) { tr.stage = 'return'; p.tell(`{HIG}大盜已伏法，回喬陰縣街向六扇門 track report 覆命。{NOR}\n`); w.d.login.save(p); }
    }
  },

  banditOf(p) {
    if (!p) return null;
    return [...this.world.livings].find((l) => l.isTrackBandit && l.trackOwner === p.id && !l.dead && l.env) || null;
  },

  ensureBandit(p) {
    const w = this.world;
    const tr = p.track;
    if (!tr || tr.stage !== 'hunt' || tr.banditDead) return null;
    const existing = this.banditOf(p);
    if (existing) return existing;
    const room = w.room(tr.targetRoom);
    if (!room || !w.protos.has(BANDIT_ID)) return null;
    let npc;
    try { npc = w.clone(BANDIT_ID); } catch { return null; }
    const L = Math.max(1, Math.round(Number(tr.level) || 20));
    npc.name = tr.banditName;
    npc.title = '海捕要犯';
    npc.ids = ['track bandit', 'bandit', 'outlaw', '江洋大盜', '通緝犯', '大盜', '要犯', String(tr.banditName).toLowerCase()];
    npc.level = L;
    npc.realm = L >= 448 ? 8 : L >= 368 ? 7 : L >= 292 ? 6 : L >= 200 ? 5 : L >= 120 ? 4 : L >= 80 ? 3 : L >= 45 ? 2 : L >= 20 ? 1 : 0;
    npc.skills = { unarmed: L, blade: L, force: L, dodge: Math.max(1, Math.round(L * 0.85)), parry: Math.max(1, Math.round(L * 0.85)) };
    npc.enabled = { unarmed: 'unarmed', parry: 'unarmed', force: 'force' };
    npc.exp = Math.round((L * L * L) / 8);
    npc.maxNeili = L * 10;
    npc.neili = npc.maxNeili;
    npc.dmgBonus = Math.round(L * 0.4);
    npc.abilities = [];
    npc.home = null;
    npc.trackOwner = p.id;
    npc.trackId = tr.id;
    npc.isTrackBandit = true;
    npc.flags.add('aggressive');
    npc.flags.add('unique');
    npc.flags.delete('nokill');
    npc.moveTo(room);
    room.broadcast(`{HIR}一名${npc.title}「${npc.name}」自暗處現身，殺氣騰騰地瞪著來人！{NOR}\n`);
    p.tell(`{HIM}【目標現身】{NOR}${npc.name}（L${L}）就在「${room.name}」。擊敗他，或用 track capture 逮捕。\n`);
    w.d.login.save(p);
    return npc;
  },

  onKill(p, npc) {
    const w = this.world;
    if (!npc || !npc.isTrackBandit || !npc.trackOwner) return;
    let owner = w.players.get(npc.trackOwner) || null;
    if (!owner && p instanceof Player && p.id === npc.trackOwner) owner = p;
    if (!owner && p instanceof Player && p.track && p.track.id === npc.trackId) owner = p;
    if (!owner || !owner.track) return;
    const tr = owner.track;
    if (tr.stage === 'hunt' && (!tr.id || tr.id === npc.trackId || tr.id === npc.trackId)) {
      tr.stage = 'return';
      tr.banditDead = true;
      owner.tell(`{HIG}【緝捕成功】${npc.name}已伏法！回喬陰縣街向六扇門總捕頭覆命（track report）領取賞格。{NOR}\n`);
      w.d.login.save(owner);
    }
  },

  capture(p) {
    this.ensure(p);
    const w = this.world;
    const tr = p.track;
    if (!tr) return p.tell('你沒有海捕文書；先到 w-eastern/east-town 的六扇門接案。\n');
    if (tr.stage === 'return') return p.tell('大盜已經落網／伏法，回喬陰縣街 track report 覆命吧。\n');
    if (tr.stage !== 'hunt') return p.tell('線索還沒齊全，先照海捕文書走完線索房。\n');
    const b = this.banditOf(p);
    if (!b || b.room() !== p.room()) return p.tell('大盜不在這裡；先用 track 看他的下落。\n');
    w.d.combat.stopAll(b);
    b.room()?.broadcast(`${p.name}抖開海捕文書，喝令${b.name}束手就擒，鐵鍊一鎖將其拿下！\n`, p);
    b.dead = true;
    w.removeLiving(b);
    tr.stage = 'return';
    tr.banditDead = true;
    p.tell(`{HIG}【逮捕成功】${b.name}已被你拿下，押回六扇門候審。回喬陰縣街 track report 領賞。{NOR}\n`);
    w.d.login.save(p);
  },

  abandon(p) {
    this.ensure(p);
    const w = this.world;
    if (!p.track) return p.tell('你手上沒有海捕文書。\n');
    const b = this.banditOf(p);
    if (b) {
      w.d.combat.stopAll(b);
      w.removeLiving(b);
    }
    p.track = null;
    p.trackCooldown = nowPulses(w) + ABANDON_CD;
    p.tell(`{YEL}你放棄了這樁緝捕案，海捕文書作廢；約 ${Math.ceil(ABANDON_CD / 4)} 秒後才能再接新案。{NOR}\n`);
    w.d.login.save(p);
  },

  finish(p) {
    this.ensure(p);
    const w = this.world;
    const tr = p.track;
    if (!tr) return p.tell('你沒有進行中的海捕文書。\n');
    if (tr.stage !== 'return') return p.tell('案子還沒結；先完成線索並擊敗或逮捕大盜，再回六扇門覆命。\n');
    if (p.room()?.id !== ACCEPT_ROOM) return p.tell('要交差領賞，請回到東方故事的「天朝・喬陰縣街」（w-eastern/east-town）找六扇門總捕頭（track report）。\n');
    const reward = tr.reward || { gold: 300 + tr.level * 12, exp: 600 + tr.level * 80, fame: 20 };
    p.gold += reward.gold;
    p.exp += reward.exp;
    p.fame += reward.fame;
    p.track = null;
    p.trackDone = (p.trackDone || 0) + 1;
    p.trackCooldown = nowPulses(w) + TRACK_COOLDOWN;
    p.tell(`\n{HIG}◆ 六扇門緝捕案結案 ◆{NOR}\n沈鐵衣接過你的海捕文書，核對無誤後在賞格簿上畫了押：「做得漂亮。賞金 ${reward.gold} 星團幣、聲望 ${reward.fame}、經驗 ${reward.exp}，一併記在你的名下。」\n`);
    p.tell(`{CYN}你目前累計結案 ${p.trackDone} 樁；六扇門冷卻約 ${Math.ceil(TRACK_COOLDOWN / 4)} 秒後才會發布新案。{NOR}\n`);
    w.d.channel?.news?.(`${p.name}為六扇門緝拿江洋大盜「${tr.epithet || tr.banditName}」，結案領賞！`, '{HIY}');
    w.d.login.save(p);
    return reward;
  },

  augmentUi(p, q) {
    if (!p?.track || !q) return;
    const w = this.world;
    const tr = p.track;
    const next = this.nextRoomOf(tr);
    const room = w.room(next);
    const desc = tr.stage === 'clue'
      ? `線索 ${tr.current + 1}/${tr.clues.length}：前往「${room?.name || next}」；${this.bearing(p, next)}`
      : tr.stage === 'hunt'
        ? `${tr.banditName}（L${tr.level}）在「${room?.name || next}」現身；擊敗或用 track capture 逮捕後回喬陰縣街 track report`
        : `回「${room?.name || '天朝・喬陰縣街'}」向六扇門總捕頭 track report 覆命`;
    if (!Array.isArray(q.entries)) q.entries = [];
    q.entries.push({
      kind: 'wanted', world: w.d.ui?.worldOf?.('w-eastern') || '東方故事',
      title: `六扇門海捕文書・${tr.banditName}`, step: null, total: tr.clues?.length || null,
      desc: [`追緝：${tr.banditName}（L${tr.level}）`, desc],
      progress: tr.stage === 'clue' ? `${tr.current}/${tr.clues.length}` : tr.stage === 'hunt' ? '線索已齊' : '待覆命',
    });
    q.canTravel = true;
    if (!q.next) q.next = `緝捕：${tr.banditName}（${desc}）`;
  },
};

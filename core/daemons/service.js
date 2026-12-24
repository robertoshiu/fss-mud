// SERVICE_D：旅店休息、打工賺錢、補給導航、危險區域標示與攻略流程。

import LODGES from '../content/lodges.js';
import { REALMS } from '../realms.js';
import JOBS from '../content/jobs.js';
import { makeRng } from '../rng.js';
import { groundsFor } from '../content/training-grounds.js';

const DEADLY = 15; // 主動攻擊的怪物比你強這麼多級：危險，走進去前要再確認
const RISKY = 5; // 比你強這麼多級：小心

export default {
  init(world) {
    this.world = world;
    this._danger = null;
    this._food = null;
  },

  // ---------- 危險度 ----------
  // 房間的危險度＝會在這裡出現、會主動攻擊的怪物裡等級最高的（從區域檔的 spawns 算，不看當下有沒有在）
  dangerMap() {
    if (this._danger) return this._danger;
    const w = this.world;
    const map = new Map();
    for (const room of w.rooms.values()) {
      let lv = 0;
      for (const s of room.spawns || []) {
        if (s.kind !== 'npc') continue;
        const p = w.protos.get(s.id);
        if (!p?.level || !(p.flags || []).includes('aggressive') || w.d.combat.isProtected(p)) continue;
        lv = Math.max(lv, p.level);
      }
      if (lv) map.set(room.id, lv);
    }
    this._danger = map;
    return map;
  },

  dangerOf(roomId) {
    return this.dangerMap().get(roomId) || 0;
  },

  // 'deadly'、'risky' 或 null
  dangerFor(p, roomId) {
    const d = this.dangerOf(roomId);
    if (!d || !p?.isPlayer) return null;
    const power = this.world.d.skills.power(p);
    if (d >= power + DEADLY) return 'deadly';
    if (d >= power + RISKY) return 'risky';
    return null;
  },

  // 每個出口通往的地方危不危險：{ 方向: 'deadly' | 'risky' }
  exitDangers(p, room) {
    const out = {};
    for (const [dir, to] of Object.entries(room.exits || {})) {
      const lv = this.dangerFor(p, to);
      if (lv) out[dir] = lv;
    }
    return out;
  },

  // 警示寫在「隔壁」：站在這裡就先告訴你哪個方向有會主動追殺、比你強的敵人（走進去才說就來不及了）
  dangerNote(p, room) {
    const w = this.world;
    const power = w.d.skills.power(p);
    const lines = [];
    for (const [dir, lv] of Object.entries(this.exitDangers(p, room))) {
      const to = w.room(room.exits[dir]);
      const d = this.dangerOf(to.id);
      lines.push(lv === 'deadly'
        ? `{HIR}    ⚠ 往 ${dir}（${to.name}）有會主動追殺的敵人，約 ${d} 級，遠超過你的 ${power} 級——別過去。{NOR}\n`
        : `{YEL}    ⚠ 往 ${dir}（${to.name}）有會主動攻擊的敵人，約 ${d} 級，比你強一些，小心。{NOR}\n`);
    }
    return lines.join('');
  },

  // 走進去之前：致命的地方要再走一次才會進去
  confirmEnter(p, target) {
    if (!p.isPlayer || this.dangerFor(p, target.id) !== 'deadly') return true;
    if (p.travelling?.confirmed) return true;
    const w = this.world;
    if (p.dangerAck?.room === target.id && p.dangerAck.until > w.pulses) return true;
    p.dangerAck = { room: target.id, until: w.pulses + 120 };
    p.tell(`{HIR}⚠ 前方「${target.name}」有會主動攻擊的敵人（約 ${this.dangerOf(target.id)} 級），以你的實力（約 ${w.d.skills.power(p)}）進去很可能沒命。真的要進去，三十秒內再走一次。{NOR}\n`);
    return false;
  },

  // 路線上危險的房間（不含起點）
  deadlyOnPath(p, fromId, dirs) {
    const w = this.world;
    const out = [];
    let cur = fromId;
    for (const d of dirs) {
      cur = w.room(cur)?.exits[d];
      if (!cur) break;
      if (this.dangerFor(p, cur) === 'deadly') out.push(cur);
    }
    return out;
  },

  // ---------- 休息 ----------
  canRestHere(room) {
    return room.has('inn') || room.has('recall') || room.has('portal') || !!LODGES[room.id];
  },

  // 這個房間能做的事，給網頁客戶端的情境按鈕用
  actionsAt(room) {
    return [this.canRestHere(room) && 'rest', this.jobAt(room) && 'work', room.has('water') && 'fill', room.has('portal') && 'portal'].filter(Boolean);
  },

  restCost(p) {
    const power = this.world.d.skills.power(p);
    return power < 20 ? 0 : Math.round(5 + power * 1.5);
  },

  rest(p) {
    const room = p.room();
    if (p.isFighting()) return p.tell('戰鬥中怎麼休息？\n');
    if (p.ghost) return p.tell('你現在只是一縷魂魄。\n');
    if (!this.canRestHere(room)) {
      const inn = this.nearest(p, 'inn');
      return p.tell(`這裡沒地方休息。${inn ? `最近能休息的地方是「${inn.room.name}」（${inn.dist} 步，travel 旅店）。` : ''}\n`);
    }
    const cost = this.restCost(p);
    const full = p.hp >= p.maxHp && p.jing >= p.maxJing && p.neili >= p.maxNeili && p.food >= p.maxFood * 0.9 && p.water >= p.maxWater * 0.9;
    if (full) return p.tell('你精神飽滿，不需要休息。\n');
    if (p.gold < cost) return p.tell(`在這裡休息一晚要 ${cost} 星團幣，你身上的錢不夠。可以先去打工（help work）。\n`);
    p.gold -= cost;
    p.hp = p.maxHp;
    p.jing = p.maxJing;
    p.neili = Math.max(p.neili, p.maxNeili);
    p.food = p.maxFood;
    p.water = p.maxWater;
    p.unconscious = 0;
    p.deviation = 0;
    const lodge = LODGES[room.id];
    const fee = { temple: '香油錢', sect: '借宿費', palace: '打點費', house: '房錢' }[lodge?.kind] || '';
    const pay = !cost ? '（新手不收錢）' : lodge?.kind === 'temple' ? `捐了 ${cost} 星團幣香油錢，` : `付了 ${cost} 星團幣${fee}，`;
    const meal = lodge?.meal || (lodge?.kind === 'temple' ? '齋飯' : '一頓飯');
    room.broadcast(lodge ? `${p.name}到${lodge.place}歇息去了。\n` : `${p.name}吃了頓熱飯，倒頭睡了一覺。\n`, p);
    p.tell(lodge
      ? `{HIG}你${pay}在${lodge.place}用過${meal}、安安穩穩睡了一覺。氣血、精神、內力全滿，肚子也飽了。{NOR}\n`
      : `{HIG}你${pay}吃了一頓熱飯、好好睡了一覺。氣血、精神、內力全滿，肚子也飽了。{NOR}\n`);
    this.world.d.login.sendVitals(p);
  },

  // ---------- 買賣：誰收這件東西 ----------
  // 當鋪什麼都收；一般商店收自己有在賣的同類東西（武器鋪收武器、防具鋪收防具、藥舖收丹藥）
  buyerFor(p, it) {
    const w = this.world;
    const here = p.room().livings().filter((l) => !l.isPlayer && l.unconscious <= 0);
    const pawn = here.find((l) => l.has?.('pawn'));
    if (pawn) return pawn;
    return here.find((l) => l.shop && l.shop.sells.some((r) => w.protos.get(w.resolveId(l.proto.zone, r))?.type === it.type)) || null;
  },

  // ---------- 打工 ----------
  jobAt(room) {
    return this.world.ed.jobs[room.id] || JOBS[room.id] || null;
  },

  work(p) {
    const w = this.world;
    const job = this.jobAt(p.room());
    if (!job) {
      const near = this.nearest(p, 'work');
      return p.tell(`這裡沒有工作可做。${near ? `最近可以打工的地方是「${near.room.name}」（${near.dist} 步，travel 打工）。` : ''}\n`);
    }
    if (p.isFighting()) return p.tell('先把架打完吧。\n');
    if (p.busy > 0) return p.tell('你正忙著呢。\n');
    const cd = p.workCd || 0;
    if (cd > w.pulses) return p.tell(`你剛做完一輪，先喘口氣（約 ${Math.ceil((cd - w.pulses) / 4)} 秒）。\n`);
    const need = job.jing || 10;
    if (p.jing < need) return p.tell('你累得眼皮都抬不起來了。去旅店休息一下（rest），或打坐恢復精神。\n');
    const power = w.d.skills.power(p);
    const pay = w.rng.range(job.pay[0], job.pay[1]) + Math.round(power * 1.2);
    p.jing -= need;
    p.gold += pay;
    p.busy = 2;
    p.workCd = w.pulses + 40;
    p.exp += 3;
    p.room().broadcast(`${p.name}${job.other || '正埋頭幹活。'}\n`, p);
    p.tell(`{CYN}${job.verb}，賺到 ${pay} 星團幣。{NOR}\n`);
    w.d.login.sendVitals(p);
  },

  // ---------- 補給導航 ----------
  foodRooms() {
    if (this._food) return this._food;
    const w = this.world;
    const set = new Set();
    for (const room of w.rooms.values()) {
      for (const s of room.spawns || []) {
        const p = s.kind === 'npc' && w.protos.get(s.id);
        if (!p?.shop?.sells) continue;
        if (p.shop.sells.some((ref) => {
          const it = w.protos.get(w.resolveId(p.zone, ref));
          return it?.food || it?.drink;
        })) set.add(room.id);
      }
    }
    this._food = set;
    return set;
  },

  KINDS: {
    inn: { name: '休息處', test(s, room) { return s.canRestHere(room); } },
    food: { name: '食物商店', test(s, room) { return s.foodRooms().has(room.id); } },
    water: { name: '水源', test(_s, room) { return room.has('water'); } },
    work: { name: '打工處', test(s, room) { return !!s.jobAt(room); } },
    hangar: { name: '機庫', test(_s, room) { return room.has('hangar'); } },
    bank: { name: '錢莊', test(_s, room) { return room.has('bank') || room.livings().some((l) => l.has?.('banker')); } },
  },

  // travel 練功：走到 hunt 清單裡第一個「現在有活怪」的地方；全部打光了回傳 null（huntEmptyText 說明多久重生）
  nearestHunt(p) {
    return this.huntSpots(p, 1, true)[0]?.room.id || null;
  },

  respawnText(room) {
    const sec = this.world.respawnIn(room);
    return sec >= 90 ? `約 ${Math.round(sec / 60)} 分鐘後重生` : `約 ${Math.max(1, sec)} 秒後重生`;
  },

  // hunt go：走到最近還有怪的地方，到了就對那隻怪動手
  huntGo(p, tries = 0) {
    const w = this.world;
    if (p.ghost) return p.tell('你現在只是一縷魂魄，先沿著迴廊走到復生之門吧。\n');
    if (p.isFighting()) return p.tell('先把眼前這一架打完吧。\n');
    if (p.busy > 0) return p.tell('你現在正忙著，等一下再說。\n');
    const spot = this.huntSpots(p, 1, true)[0];
    if (!spot) return p.tell(this.huntEmptyText(p) + '\n');
    w.d.nav.travel(p, spot.room.id, () => {
      const t = p.room().livings().find((l) => l.protoId === spot.proto.id && l.unconscious <= 0 && !l.isFighting());
      if (!t) {
        // 會走動的怪可能剛離開：直接改找下一隻，最多追三次
        if (tries < 3 && !p.isFighting()) return this.huntGo(p, tries + 1);
        return p.tell(`${spot.proto.name}已經不在這裡了。（再輸入一次 hunt go 找下一隻）\n`);
      }
      w.cmds.get('kill').fn(p, `@${t.uid}`, w);
    });
  },

  huntEmptyText(p) {
    const x = this.huntSpots(p, 1)[0];
    if (!x) return `這一帶沒有適合你（等級 ${this.world.d.skills.power(p)}）練功的對手。（hunt 看適合的異界）`;
    return `附近適合你的對手都被打光了，最近的一批在${x.room.name}（${x.proto.name}，${this.respawnText(x.room)}）。先休息（rest）、學武，或向師父接師門任務吧。`;
  },

  // 同一顆行星（或同一個異界）裡最近的地點
  nearest(p, kind) {
    const w = this.world;
    const nav = w.d.nav;
    const start = p.room();
    if (!start) return null;
    const k = this.KINDS[kind];
    const planet = nav.planet(start.id);
    if (k.test(this, start)) return { room: start, dist: 0 };
    const seen = new Map([[start.id, 0]]);
    const queue = [start.id];
    while (queue.length && seen.size < 3000) {
      const id = queue.shift();
      for (const to of Object.values(w.room(id)?.exits || {})) {
        if (seen.has(to)) continue;
        const r = w.room(to);
        if (!r || nav.planet(to) !== planet || !nav.canEnter(p, r)) continue;
        seen.set(to, seen.get(id) + 1);
        if (k.test(this, r)) return { room: r, dist: seen.get(to) };
        queue.push(to);
      }
    }
    return null;
  },

  // ---------- 練功：附近適合你等級的怪物 ----------
  // 還沒重生的怪沒有實體可以估，用原型做一個替身（不放進世界）；同一種怪共用
  huntDummy(proto) {
    const w = this.world;
    this._dummies ||= new Map();
    if (!this._dummies.has(proto.id)) {
      const d = w.withRng((this._dummyRng ||= makeRng(1)), () => w.clone(proto.id));
      w.livings.delete(d);
      this._dummies.set(proto.id, d);
    }
    return this._dummies.get(proto.id);
  },

  // 能拿來練功的怪：會死、不是首領、不是師父商人衛兵、不是試煉塔
  trainable(proto) {
    const f = proto?.flags || [];
    if (!proto || proto.kind !== 'npc' || !proto.level) return false;
    if (['shopkeeper', 'guard', 'tower', 'spar', 'boss'].some((x) => f.includes(x))) return false;
    if (this.world.d.combat.isProtected(proto)) return false;
    if (proto.shop || proto.master) return false;
    // 不主動攻擊的人：有名有姓的人物、或只會聊天不掉東西的平民（老農夫）不算練功對象
    const human = !f.includes('animal') && !f.includes('machine') && proto.gender !== 'none';
    if (human && !f.includes('aggressive') && (proto.title || (proto.ask && !(proto.drops || []).length))) return false;
    return true;
  },

  // 只看得到活怪的排前面；alive 為 true 時只列現在有活怪的地點
  huntSpots(p, limit = 6, alive = false) {
    const w = this.world;
    const nav = w.d.nav;
    const start = p.room();
    if (!start) return [];
    const power = w.d.skills.power(p);
    const planet = nav.planet(start.id);
    const spots = [];
    const wins = new Map();
    const win = (living, proto, n) => {
      const key = `${proto.id}*${n}`;
      if (!wins.has(key)) wins.set(key, w.d.combat.winEstimate(p, living || this.huntDummy(proto), n).chance);
      return wins.get(key);
    };
    const seen = new Map([[start.id, 0]]);
    const queue = [start.id];
    while (queue.length && seen.size < 4000) {
      const id = queue.shift();
      const room = w.room(id);
      if (!room.has('city')) {
        const live = new Map();
        for (const l of room.livings()) {
          if (!l.protoId || l.isPlayer || l.sim || l.summoned || l.isFighting() || l.unconscious > 0) continue;
          if (!live.has(l.protoId)) live.set(l.protoId, []);
          live.get(l.protoId).push(l);
        }
        for (const pid of new Set([...live.keys(), ...(room.spawns || []).filter((s) => s.kind === 'npc').map((s) => s.id)])) {
          const proto = w.protos.get(pid);
          if (!this.trainable(proto) || proto.level < power - 12 || proto.level > power + 15) continue;
          const here = live.get(pid) || [];
          if (alive && !here.length) continue;
          const agg = (proto.flags || []).includes('aggressive');
          const max = (room.spawns || []).find((s) => s.id === pid)?.max || 1;
          const n = here.length || max + (agg ? 0 : w.extraSpawn(pid, w.zones.get(room.zone)));
          // 剛敗給他、還在冷卻或不可挑戰的不推薦
          if (here.length && w.d.combat.challengeBlock(p, here[0])) continue;
          const chance = win(here[0], proto, agg ? n : 1);
          if (chance < 0.7) continue;
          spots.push({ room, dist: seen.get(id), proto, n, alive: here.length > 0, agg, win: chance, elite: (proto.flags || []).includes('elite') });
        }
      }
      for (const to of Object.values(room.exits || {})) {
        if (seen.has(to)) continue;
        const r = w.room(to);
        if (!r || nav.planet(to) !== planet || !nav.canEnter(p, r)) continue;
        seen.set(to, seen.get(id) + 1);
        queue.push(to);
      }
    }
    // 現在有活怪的優先，再來是不主動攻擊、等級最貼近、最近的；同一種怪只列一處
    const score = (x) => (x.alive ? 0 : 200) + (x.agg ? 40 : 0) + (x.elite ? 20 : 0) + (1 - x.win) * 120 + Math.abs(x.proto.level - (power - 2)) * 2 + x.dist * 0.5;
    spots.sort((a, b) => score(a) - score(b));
    const out = [];
    const used = new Set();
    for (const x of spots) {
      if (used.has(x.proto.id)) continue;
      used.add(x.proto.id);
      out.push(x);
      if (out.length >= limit) break;
    }
    return out;
  },

  // 等級範圍涵蓋這個等級的異界（建議等級的下限不高於你、上限不低於你）
  worldsFor(power) {
    return this.world.d.nav.worlds().filter((x) => {
      const [lo, hi] = String(x.levels || '').split(/[–-]/).map(Number);
      return lo && hi && power >= lo - 3 && power <= hi;
    });
  },

  // 怎麼跨到異界：在星團就教你走星門，在異界就教你回去
  worldHint(p) {
    const w = this.world;
    const power = w.d.skills.power(p);
    const inWorld = w.d.nav.planet(p.room().id).startsWith('world:');
    const fit = this.worldsFor(power);
    // 140 級以後各世界的主線區間都打完了，直接指出等級相當的練功區
    const grounds = groundsFor(power).map((x) => ({ ...x, room: w.room(x.room) })).filter((x) => x.room);
    const here = w.d.nav.planet(p.room().id);
    const gtext = grounds.map(({ g, to, room }) => {
      const same = here === `world:${g.zone}`;
      const x = w.d.nav.worlds().find((y) => y.zone === g.zone);
      return `${g.title}（${g.from}–${to} 級，${same ? '就在這個世界' : `portal ${x?.key}`}，travel ${room.name}）`;
    }).join('、');
    const names = fit.map((x) => `${x.name}（${x.levels}，portal ${x.key}）`).join('、');
    let o = fit.length ? `適合你等級的異界：${names}。\n` : '';
    if (gtext) o += `適合你等級的練功區：${gtext}。\n`;
    o += inWorld
      ? '換世界：回到這個異界的入口輸入 portal home 回萬界星門，再 portal 〈代號〉 到別的異界（portal 不加代號會列出全部）。\n'
      : '怎麼去異界：travel 萬界星門（王都中央廣場往下），在那裡輸入 portal 〈代號〉；要回來時到異界入口輸入 portal home。\n';
    return o;
  },

  hunt(p) {
    const w = this.world;
    const power = w.d.skills.power(p);
    const list = this.huntSpots(p);
    if (!list.length) {
      return p.tell(`這一帶沒有適合你（等級 ${power}）練功的對手。\n${this.worldHint(p)}`);
    }
    const rows = list.map((x) => {
      const where = x.dist ? `${x.dist} 步` : '就在這裡';
      const tag = x.agg ? `{YEL}主動攻擊${x.n > 1 ? `、一次 ${x.n} 隻` : ''}{NOR}` : `不主動攻擊${x.n > 1 ? `、${x.n} 隻` : ''}`;
      return `  Lv${String(x.proto.level).padEnd(4)}${x.proto.name}${x.elite ? '（菁英）' : ''}　${tag}　勝算${w.d.combat.winGrade(x.win)}${x.alive ? '' : `　{CYN}（${this.respawnText(x.room)}）{NOR}`}\n        ${x.room.name}（${where}${x.dist ? `，travel ${x.room.id}` : ''}）`;
    });
    p.tell(`{HIC}◎ 附近適合練功的對手（你的等級 ${power}）◎{NOR}\n${rows.join('\n')}\n輸入 travel 練功 直接走到最近還有怪的地方，hunt go 走過去並直接開打；比你低 12 級以上的經驗太少，不列。\n{CYN}${this.worldHint(p)}{NOR}`);
  },

  // ---------- 情報：這個世界哪裡拿得到武器、防具、武功秘笈 ----------
  // 突破境界的材料與強化用的彗星碎晶
  materialKind(proto) {
    if (!proto || proto.kind === 'npc') return null;
    if (proto.pill?.effect === 'realm' || proto.id === 'common/comet-crystal') return 'material';
    return null;
  },

  gearKind(proto) {
    if (!proto || proto.kind === 'npc' || proto.kind === 'room') return null;
    if (proto.weapon || proto.type === 'weapon') return 'weapon';
    if (proto.armor || proto.type === 'armor') return 'armor';
    if (proto.book || proto.type === 'book') return 'book';
    return null;
  },

  // 依星球（或異界）建一次索引：{ planet: [{ item, kind, how, who, chance, room, level }] }
  intelIndex() {
    if (this._intel) return this._intel;
    const w = this.world;
    const nav = w.d.nav;
    const out = new Map();
    const add = (roomId, e) => {
      if (!roomId) return;
      const key = nav.planet(roomId);
      if (!out.has(key)) out.set(key, []);
      out.get(key).push({ ...e, room: roomId });
    };
    // 怪物與人物：掉落、隨身帶的（一定掉）、穿戴的（四分之一機率）
    for (const npc of w.protos.values()) {
      if (npc.kind !== 'npc' || w.d.combat.isProtected(npc)) continue;
      const roomId = nav.spawnRoomOf(npc.id);
      if (!roomId) continue;
      const rank = (npc.flags || []).includes('boss') ? '首領' : (npc.flags || []).includes('elite') ? '菁英' : '';
      const who = `${npc.name}（Lv${npc.level || '?'}${rank ? `・${rank}` : ''}）`;
      const ref = (r) => w.protos.get(w.resolveId(npc.zone, r));
      for (const d of npc.drops || []) {
        const it = ref(d.item);
        const kind = this.gearKind(it) || this.materialKind(it);
        if (kind) add(roomId, { item: it, kind, how: 'drop', who, chance: Math.min(1, (d.chance ?? 1) * (rank ? 1 : 1.5)), level: npc.level || 0 });
      }
      for (const c of npc.carry || []) {
        const it = ref(c);
        const kind = this.gearKind(it) || this.materialKind(it);
        if (kind) add(roomId, { item: it, kind, how: 'carry', who, chance: 1, level: npc.level || 0 });
      }
      for (const g of [npc.weapon, ...(npc.wear || [])].filter(Boolean)) {
        const it = ref(g);
        const kind = this.gearKind(it);
        if (kind && !String(g).startsWith('common/')) add(roomId, { item: it, kind, how: 'gear', who, chance: 0.25, level: npc.level || 0 });
      }
      for (const r of npc.shop?.sells || []) {
        const it = ref(r);
        const kind = this.gearKind(it) || this.materialKind(it);
        if (kind) add(roomId, { item: it, kind, how: 'shop', who: npc.name, chance: 1, level: 0 });
      }
    }
    // 地上撿得到的
    for (const room of w.rooms.values()) {
      for (const sp of room.spawns || []) {
        if (sp.kind !== 'item') continue;
        const it = w.protos.get(sp.id);
        const kind = this.gearKind(it);
        if (kind) add(room.id, { item: it, kind, how: 'ground', who: '', chance: 1, level: 0 });
      }
    }
    // 劇情獎勵
    for (const line of w.d.story?.lines?.values() || []) {
      const roomId = nav.spawnRoomOf(line.giver) || w.zones.get(line.zone)?.rooms[0]?.id;
      line.steps.forEach((st, i) => {
        for (const id of st.reward?.items || []) {
          const it = w.protos.get(id);
          const kind = this.gearKind(it);
          if (kind) add(roomId, { item: it, kind, how: 'story', who: `劇情「${line.title}」第 ${i + 1} 步「${st.title}」`, start: w.d.story.startHint(line), chance: 1, level: 0 });
        }
      });
    }
    this._intel = out;
    return out;
  },

  intel(p, arg = '') {
    const w = this.world;
    const nav = w.d.nav;
    const planet = nav.planet(p.room().id);
    const all = this.intelIndex().get(planet) || [];
    const KIND_NAME = { weapon: '武器', armor: '防具', book: '武功秘笈與書', material: '突破材料與彗星碎晶' };
    const want = /武器|兵器|weapon/i.test(arg) ? 'weapon' : /防具|護甲|armor/i.test(arg) ? 'armor' : /秘笈|祕笈|書|book/i.test(arg) ? 'book' : /材料|突破|碎晶|material/i.test(arg) ? 'material' : null;
    const word = want ? '' : arg.trim();
    let list = all.filter((e) => (!want || e.kind === want) && (!word || e.item.name.includes(word) || e.who.includes(word)));
    if (!list.length) return p.tell(word ? `這個世界沒有聽說過「${word}」的消息。\n` : '這個世界沒有什麼特別的武器、防具或秘笈的消息。\n');
    const HOW = { drop: '身上可能掉落', carry: '身上帶著（打倒就拿得到）', gear: '穿戴著（打倒有機會掉）', ground: '地上就撿得到', shop: '有賣', story: '的獎勵' };
    const line = (e) => {
      const room = w.room(e.room);
      const odds = e.how === 'drop' || e.how === 'gear' ? `約 ${Math.max(1, Math.round(e.chance * 100))}%` : '';
      const src = e.how === 'ground' ? `「${room.name}」${HOW.ground}`
        : e.how === 'shop' ? `「${room.name}」的${e.who}${HOW.shop}`
          : e.how === 'story' ? `完成${e.who}${HOW.story}——${e.start}`
            : `${e.who}${HOW[e.how]}${odds ? `，${odds}` : ''}——在「${room.name}」`;
      return `  ${e.item.name}：${src}`;
    };
    const order = { story: 0, carry: 1, drop: 2, gear: 3, ground: 4, shop: 5 };
    let o = `{HIC}◎ 情報：${nav.planetName ? nav.planetName(planet) : '這一帶'}哪裡拿得到裝備與秘笈 ◎{NOR}\n`;
    for (const kind of ['weapon', 'armor', 'book', 'material']) {
      const rows = list.filter((e) => e.kind === kind).sort((a, b) => order[a.how] - order[b.how] || b.level - a.level);
      if (!rows.length) continue;
      const seen = new Set();
      const uniq = rows.filter((e) => { const k = `${e.item.id}|${e.how}|${e.room}`; if (seen.has(k)) return false; seen.add(k); return true; });
      const shown = want || word ? uniq : uniq.slice(0, 10);
      o += `{HIY}${KIND_NAME[kind]}{NOR}（${uniq.length}）\n${shown.map(line).join('\n')}\n`;
      if (shown.length < uniq.length) o += `  ……還有 ${uniq.length - shown.length} 樣，用 intel ${KIND_NAME[kind].slice(0, 2)} 看全部。\n`;
    }
    o += '想去哪裡就 travel 那個地方的名字；打聽人物的消息用 ask 〈人物〉 about 〈話題〉。\n';
    p.tell(o);
  },

  supply(p) {
    const rows = [];
    for (const [kind, label] of [['inn', '休息（rest）'], ['food', '買食物飲水（list／buy）'], ['water', '裝水（fill）'], ['work', '打工（work）']]) {
      const n = this.nearest(p, kind);
      const key = { inn: '旅店', food: '補給', water: '水源', work: '打工' }[kind];
      rows.push(n ? `  ${label}：${n.room.name}（${n.dist ? `${n.dist} 步，travel ${key}` : '就在這裡'}）` : `  ${label}：這一帶沒有`);
    }
    p.tell(`{HIC}◎ 附近的補給 ◎{NOR}\n${rows.join('\n')}\n休息一次會把氣血、精神、內力補滿，順便吃飽喝足；實力 20 以下免費。\n`);
  },

  // ---------- 攻略 ----------
  STAGES: [
    { max: 12, title: '新手：星墜村', lines: [
      '跟著主線走（quest；travel quest 自動帶路）：先找村長、再去墜落地點打晶化野獸。',
      '到練武場 learn trainer sword 5（或 blade、unarmed），把基本功學到 10 級左右；fight 教頭可以切磋練功。',
      '缺錢就到麥田、農舍或雜貨鋪 work 打工；累了回診所 rest（新手免費）。',
      '村東林間、後山坡的野豬，麥田的母雞都能打；打完 loot，獸皮可以拿去雜貨鋪 sell 換錢。',
      '不知道去哪練功就輸入 hunt（練功），會列出附近適合你等級的怪物；travel 練功 直接走過去。',
    ] },
    { max: 25, title: '拜師與王都', lines: [
      '主線會帶你去格利斯王都，把晶片交給法提瑪大師，接著拜師（騎士團、魔導院在王都，太一宗、流雲門在西山；各異界也都有當地門派，help family 看一覽）。',
      '拜師後 learn 門派武功並 enable 激發，跟師父 ask 任務 接師門任務。',
      '練功地點：星隱山（王都西門往西）、沉星林（星墜村後山坡往北）。',
      '王都的流星酒館可以休息、接懸賞，西市集與機庫可以打工。',
    ] },
    { max: 45, title: '荒野、遺跡與第一個異界', lines: [
      '主線往北境荒野與古代遺跡，取回星核；記得先 dazuo 打坐，把內力上限練到 100 再 breakthrough 突破練氣。',
      '可以開始走萬界星門（王都中央廣場往下）的異界：東方故事（15–45）。',
      '荒野的盜賊前哨要搭 MH 打，先到王都機庫借練習機（ask 機庫長 about 借機）。',
    ] },
    { max: 80, title: '異界歷練', lines: [
      '主線第二章會帶你走遍異界；next 會依實力推薦還沒走過的劇情。',
      '適合的異界：異想世界、再戰江湖、俠客古道、風雲城、坦格拉美亞。',
      '築基要準備突破材料（築基丹），遺跡、荒野的敵人與首領會掉；彗星碎晶可以強化裝備。',
    ] },
    { max: 130, title: '高手之路', lines: [
      '失落的國度、金庸修真錄、苦境武林都在這個區間；俠客古道與再戰江湖的第二、三條劇情也在這裡。',
      '金丹以上要過雷劫與心魔試煉；試煉塔可以檢驗實力。',
      '主線第二章最後在星門深處面對彗星之影，可以組隊。',
    ] },
    { max: 999, title: '巔峰', lines: [
      '苦境武林的魔劫與三劫、試煉塔頂層、元嬰與化神的天劫。',
      '跟各界的正道高人切磋（help spar），把武功練到極致。',
    ] },
  ],

  guide(p) {
    const w = this.world;
    const power = w.d.skills.power(p);
    const stages = this.world.ed.stages || this.STAGES;
    const stage = stages.find((s) => power <= s.max) || stages[stages.length - 1];
    const idx = stages.indexOf(stage);
    const q = this.world.ed.main[p.quests.main.step];
    const realm = REALMS[p.realm]?.name || '';
    let out = `{HIC}◎ 攻略 ◎{NOR}　你的實力約 ${power}（${realm}），目前在「${stage.title}」階段（${idx + 1}/${stages.length}）。\n`;
    out += stage.lines.map((l) => `  ・${l}`).join('\n') + '\n';
    if (q) out += `{HIY}主線：${q.title}{NOR}——${q.desc}\n`;
    const tips = w.d.guide.next(p).filter((t) => !/^主線「/.test(t));
    if (tips.length) out += `{HIG}現在建議：{NOR}\n${tips.map((t) => `  ・${t}`).join('\n')}\n`;
    const inn = this.nearest(p, 'inn');
    const food = this.nearest(p, 'food');
    out += `{CYN}補給：{NOR}休息 ${inn ? `${inn.room.name}（${inn.dist} 步）` : '附近沒有'}　食物 ${food ? `${food.room.name}（${food.dist} 步）` : '附近沒有'}　（supply 看完整清單）\n`;
    const spot = this.huntSpots(p, 1)[0];
    out += `{CYN}練功：{NOR}${spot ? `Lv${spot.proto.level} ${spot.proto.name}，${spot.room.name}（${spot.dist} 步）` : '附近沒有適合的對手'}　（hunt 看完整清單，travel 練功 直接過去）\n`;
    if (power >= 12) out += this.worldHint(p);
    const next = stages[idx + 1];
    if (next) out += `下一階段：${next.title}（實力約 ${stage.max} 以上）。\n`;
    out += '危險的地方會用紅色標出；自動導航會繞開，非經過不可時會先提醒你。\n';
    p.tell(out);
  },
};

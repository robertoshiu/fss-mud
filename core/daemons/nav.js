// NAV_D：尋路（path）、自動旅行（travel）、回城（recall）、區域表（areas）、星港航線（fly）。

import { ROUTES, PLANET_OF_ZONE, PLANET_NAMES, PORT_OF_PLANET } from '../content/atlas.js';
import { DIR_NAMES, pad, cnum } from '../text.js';

const RECALL_COOLDOWN = 600; // 秒
const STEP_SECONDS = 1;
const HUNT_WORD = /^(練功|打怪|練級|hunt|train)$/i;

export default {
  init(world) {
    this.world = world;
  },

  // 行星或異界：異界區域（區域檔有 world 欄位）各自獨立，只能經萬界星門往返
  planet(roomId) {
    const zone = String(roomId).split('/')[0];
    if (this.world.zones.get(zone)?.world) return `world:${zone}`;
    return PLANET_OF_ZONE[zone] || 'delta';
  },

  // 依建議等級由低到高排
  worlds() {
    const lo = (x) => Number(String(x.levels || '').match(/\d+/)?.[0] ?? 999);
    return [...this.world.zones.values()]
      .filter((z) => z.world)
      .map((z) => ({ zone: z.id, ...z.world, entry: z.world.entry || `${z.id}/entry` }))
      .sort((a, b) => lo(a) - lo(b));
  },

  // 異界的等級分布：main 是劇情建議區間（區域檔的 levels），high 是超過上限、可以挑戰的高階人物。
  // 由實際生怪算出來，內容改了標示就跟著變。
  worldBands(zoneId) {
    this._bands ||= new Map();
    if (this._bands.has(zoneId)) return this._bands.get(zoneId);
    const w = this.world;
    const z = w.zones.get(zoneId);
    const [lo, hi] = (String(z?.world?.levels || '').match(/\d+/g) || []).map(Number);
    const high = [];
    for (const room of z?.rooms || []) {
      for (const s of room.spawns || []) {
        const p = s.kind === 'npc' && w.protos.get(s.id);
        if (p?.level > hi && !w.d.combat.isProtected(p)) high.push(p.level);
      }
    }
    high.sort((a, b) => a - b);
    const out = { lo, hi, high: high.length ? { min: high[0], max: high.at(-1), count: high.length } : null };
    this._bands.set(zoneId, out);
    return out;
  },

  bandText(zoneId) {
    const b = this.worldBands(zoneId);
    if (!b.lo) return '?';
    return `主線 ${b.lo}–${b.hi}${b.high ? `，高階 ${b.high.min}–${b.high.max}（${b.high.count} 位）` : ''}`;
  },

  // 這個異界對玩家合不合適：danger 要再確認一次才能進
  worldFit(p, zoneId) {
    const { lo, hi } = this.worldBands(zoneId);
    const L = this.world.d.leveling?.levelOf?.(p) ?? this.world.d.skills.power(p);
    if (!lo) return 'ok';
    return L < lo - 10 ? 'danger' : L < lo - 3 ? 'hard' : L <= hi ? 'ok' : 'easy';
  },

  // 跨行星或異界時，先要去的出入口
  portOf(planet) {
    if (planet.startsWith('world:')) {
      const zone = planet.slice(6);
      return this.world.zones.get(zone)?.world?.entry || `${zone}/entry`;
    }
    return PORT_OF_PLANET[planet];
  },

  planetName(planet) {
    if (planet.startsWith('world:')) return this.world.zones.get(planet.slice(6))?.world?.name || '異界';
    return planet === 'delta' ? this.world.ed.homePlanet : PLANET_NAMES[planet];
  },

  canEnter(me, room) {
    if (!room || room.zone === 'ghost') return false;
    if (me.mech && !room.mhAllowed()) return false;
    if (room.floor && room.floor > (me.tower || 0) + 1) return false;
    return true;
  },

  // 廣度優先尋路，回傳方向陣列
  findPath(me, fromId, toId, avoid = null) {
    const w = this.world;
    if (fromId === toId) return [];
    const prev = new Map([[fromId, null]]);
    const queue = [fromId];
    while (queue.length && prev.size < 5000) {
      const id = queue.shift();
      const room = w.room(id);
      for (const [dir, to] of Object.entries(room?.exits || {})) {
        if (prev.has(to)) continue;
        const r = w.room(to);
        if (!this.canEnter(me, r)) continue;
        if (avoid && to !== toId && avoid(to)) continue;
        prev.set(to, [id, dir]);
        if (to === toId) {
          const path = [];
          let cur = to;
          while (prev.get(cur)) {
            const [p, d] = prev.get(cur);
            path.unshift(d);
            cur = p;
          }
          return path;
        }
        queue.push(to);
      }
    }
    return null;
  },

  spawnRoomOf(protoId) {
    for (const room of this.world.rooms.values()) if (room.spawns.some((s) => s.id === protoId)) return room.id;
    return null;
  },

  // 怪物會掉落這個物品的房間（collect 任務導航用）
  dropRoomOf(itemId) {
    for (const p of this.world.protos.values()) {
      if (p.kind !== 'npc') continue;
      if ((p.drops || []).some((d) => this.world.resolveId(p.zone, d.item) === itemId)) return this.spawnRoomOf(p.id);
    }
    return null;
  },

  questRoom(me) {
    const storyRoom = this.world.d.story?.goalRoom(me);
    const q = this.world.ed.main[me.quests.main.step];
    if (storyRoom && (!q || this.planet(me.room().id) !== 'delta')) return storyRoom;
    if (q) {
      const g = q.goal;
      if (g.type === 'ask' || g.type === 'give') return this.spawnRoomOf(g.npc);
      if (g.type === 'kill' || g.type === 'mhkill') return g.type === 'mhkill' && !me.mech ? 'capital/hangar' : this.spawnRoomOf(g.target);
      if (g.type === 'join') return this.world.ed.startZone === 'village' ? 'capital/training-yard' : storyRoom || this.world.ed.gateRoom;
      if (g.type === 'fatima') return 'capital/fatima-workshop';
      if (g.type === 'enter') return g.room;
      // 異界篇：還沒進過異界就帶去星門；要累積劇情線時，有進行中的劇情就去那裡，否則回星門挑一個
      if (g.type === 'world' || g.type === 'lines') return storyRoom || this.world.ed.gateRoom;
    }
    const sectQuests = this.world.d.quest?.sectList?.(me) || (me.quests.sect ? [me.quests.sect] : []);
    if (sectQuests.length) {
      const s = sectQuests.find((q) => q.n >= q.count) || sectQuests[0];
      if (s.n >= s.count) {
        // 送信／收集／擊殺（有記錄 giver）回原師父；舊存檔沒有 giver 才退回目前 family 的師父。
        const giver = s.giver ? this.world.protos.get(s.giver) : null;
        const master = giver?.id || (s.family && me.masterForFamily?.(s.family)) || me.master;
        return master && this.spawnRoomOf(master);
      }
      if (s.kind === 'deliver') return this.spawnRoomOf(s.target);
      if (s.kind === 'collect') {
        // 用題目指定的 hintRoom；沒有才退回可掉該物品的怪物房間。
        return s.hintRoom || this.dropRoomOf(s.item) || (s.hintNpc && this.spawnRoomOf(s.hintNpc)) || this.spawnRoomOf(s.target);
      }
      return this.spawnRoomOf(s.target);
    }
    if (me.quests.bounty) return this.spawnRoomOf(me.quests.bounty.target);
    return storyRoom;
  },

  // 把「法提瑪工房」「quest」「北境荒原」之類的字解析成房間
  resolve(me, word) {
    const w = this.world;
    word = String(word || '').trim();
    if (!word) return null;
    if (/^(quest|任務)$/i.test(word)) return this.questRoom(me);
    // 補給：最近的休息處、食物、水源、打工處
    const S = w.d.service;
    const kind = /^(旅店|客棧|休息|旅館|rest|inn|sleep)$/i.test(word) ? 'inn'
      : /^(補給|食物|糧食|吃的|food|雜貨)$/i.test(word) ? 'food'
        : /^(水源|水|喝水|water)$/i.test(word) ? 'water'
          : /^(打工|工作|work|job)$/i.test(word) ? 'work' : null;
    if (kind && S) return S.nearest(me, kind)?.room.id || null;
    if (HUNT_WORD.test(word) && S) return S.nearestHunt(me);
    if (/^(機庫|hangar|MH)$/i.test(word) && S) return S.nearest(me, 'hangar')?.room.id || null;
    if (/^(錢莊|銀行|bank)$/i.test(word) && S) return S.nearest(me, 'bank')?.room.id || null;
    if (/^(星門|傳送星門|傳送門|萬界星門|portal|stargate)$/i.test(word)) {
      const info = this.portalInfo(me.room()?.zone);
      return info?.roomId || this.world.ed.gateRoom;
    }
    // 網頁地圖點房間時送房間 id（例如 village/store）
    if (/^[a-z0-9-]+\/[a-z0-9-]+$/.test(word)) {
      const r = w.room(word);
      return r && r.zone !== 'ghost' ? r.id : null;
    }
    // 地標與房間重名時，優先目前所在的世界（例如在俠客古道找「華山・蒼龍嶺」，
    // 不會被再戰江湖的同名房間搶走）；再看是否同一個區域。
    const here = me.room();
    const herePlanet = here ? this.planet(here.id) : null;
    const lm = [...this.world.ed.landmarks].sort((a, b) => Number(this.planet(b[1]) === herePlanet) - Number(this.planet(a[1]) === herePlanet));
    const exact = lm.find(([n]) => n === word);
    if (exact) return exact[1];
    const rooms = [...w.rooms.values()].filter((r) => r.zone !== 'ghost' && !r.floor);
    const exactRoom = rooms.filter((r) => r.name === word)
      .sort((a, b) => (Number(this.planet(b.id) === herePlanet) - Number(this.planet(a.id) === herePlanet))
        || ((b.zone === here?.zone) - (a.zone === here?.zone)))[0];
    if (exactRoom) return exactRoom.id;
    // 支援門派名／familyId／師父名（精確匹配優先於部分地標或房名）
    const sectRoom = w.d.sect?.resolveRoom?.(word, herePlanet);
    if (sectRoom) return sectRoom;
    const part = lm.find(([n]) => n.includes(word) || word.includes(n));
    if (part) return part[1];
    const byName = rooms.filter((r) => r.name.includes(word));
    byName.sort((a, b) => (Number(this.planet(b.id) === herePlanet) - Number(this.planet(a.id) === herePlanet))
      || ((b.zone === here?.zone) - (a.zone === here?.zone)));
    return byName[0]?.id || null;
  },

  compress(dirs) {
    const out = [];
    for (const d of dirs) {
      const last = out[out.length - 1];
      if (last && last.d === d) last.n++;
      else out.push({ d, n: 1 });
    }
    return out.map(({ d, n }) => `${n > 1 ? n : ''}${SHORT[d] || d}`).join(' ');
  },

  // 跨行星時先導航到本星球的星港
  plan(me, word) {
    const w = this.world;
    const dest = this.resolve(me, word);
    if (!dest && HUNT_WORD.test(String(word).trim()) && w.d.service) return { error: w.d.service.huntEmptyText(me) };
    if (!dest || !w.room(dest)) return { error: `找不到「${word}」這個地方。輸入 travel 看地標清單。` };
    const here = me.room();
    let target = dest;
    let note = '';
    const pFrom = this.planet(here.id);
    const pTo = this.planet(dest);
    if (pFrom !== pTo) {
      if (pFrom.startsWith('world:')) {
        target = this.portOf(pFrom);
        note = `你在異界「${this.planetName(pFrom)}」，要先回到入口用 portal home 返回萬界星門。`;
      } else if (pTo.startsWith('world:')) {
        target = pFrom === 'delta' ? this.world.ed.gateRoom : this.portOf(pFrom);
        const key = this.worlds().find((x) => `world:${x.zone}` === pTo)?.key;
        note = pFrom === 'delta'
          ? `${w.room(dest).name}在異界「${this.planetName(pTo)}」，到萬界星門輸入 portal ${key}。`
          : `${w.room(dest).name}在異界，要先回德爾塔・貝倫（fly），再到萬界星門。`;
      } else {
        target = this.portOf(pFrom);
        note = `${w.room(dest).name}在${this.planetName(pTo)}，要先到星港搭航線（fly）。`;
      }
    }
    if (here.id === target) return { dirs: [], dest, target, note };
    // 先找一條不經過致命危險區域的路；真的繞不開才走原路，並提醒
    const S = w.d.service;
    const deadly = S ? (id) => S.dangerFor(me, id) === 'deadly' : null;
    let dirs = deadly ? this.findPath(me, here.id, target, deadly) : null;
    let danger = [];
    if (!dirs) {
      dirs = this.findPath(me, here.id, target);
      if (dirs && S) danger = S.deadlyOnPath(me, here.id, dirs);
    }
    if (dirs && !danger.length && S?.dangerFor(me, target) === 'deadly') danger = [target];
    if (!dirs) {
      let why = '找不到能走過去的路';
      if (me.mech) why += '（MH 進不了室內與窄路，先下機看看）';
      else if (w.room(target)?.floor) why += '（試煉塔要一層一層打上去）';
      return { error: `${why}。` };
    }
    return { dirs, dest, target, note, danger };
  },

  path(me, word) {
    if (!word) return this.listLandmarks(me);
    const r = this.plan(me, word);
    if (r.error) return me.tell(r.error + '\n');
    const room = this.world.room(r.target);
    if (!r.dirs.length) return me.tell(`你已經在${room.name}了。${r.note ? r.note + '\n' : '\n'}`);
    me.tell(`往{HIC}${room.name}{NOR}的路（${r.dirs.length} 步）：{HIY}${this.compress(r.dirs)}{NOR}\n${r.note ? r.note + '\n' : ''}輸入 travel ${word} 可以自動走過去。\n`);
  },

  // onArrive：抵達後（或本來就在那裡）接著做的事，中途被打斷就不做
  travel(me, word, onArrive = null) {
    const w = this.world;
    if (!word) return this.listLandmarks(me);
    if (me.isFighting()) return me.tell('戰鬥中沒辦法趕路。\n');
    if (me.ghost) return me.tell('你的魂魄只能沿著迴廊往前走。\n');
    const r = this.plan(me, word);
    if (r.error) return me.tell(r.error + '\n');
    const room = w.room(r.target);
    if (!r.dirs.length) return onArrive && !r.note ? onArrive() : me.tell(`你已經在${room.name}了。${r.note || ''}\n`);
    // 非經過危險區域不可：先提醒，一分鐘內再輸入一次才出發
    if (r.danger?.length) {
      const ack = me.travelAck;
      if (!(ack && ack.target === r.target && ack.until > w.pulses)) {
        me.travelAck = { target: r.target, until: w.pulses + 240 };
        const S = w.d.service;
        const names = [...new Set(r.danger.map((id) => w.room(id)?.name))].slice(0, 4);
        const worst = Math.max(...r.danger.map((id) => S.dangerOf(id)));
        return me.tell(`{HIR}⚠ 這條路繞不開危險區域：${names.join('、')}（會主動攻擊的敵人約 ${worst} 級，你的實力約 ${w.d.skills.power(me)}）。真的要走，一分鐘內再輸入一次同樣的 travel。{NOR}\n`);
      }
      me.travelAck = null;
    }
    const token = { confirmed: !!r.danger?.length };
    me.travelling = token;
    me.tell(`{HIC}你動身前往${room.name}（${r.dirs.length} 步，輸入 stop 停下）。{NOR}${r.note ? `\n${r.note}` : ''}\n`);
    let i = 0;
    const step = () => {
      if (me.travelling !== token || !me.env) return;
      if (me.isFighting() || me.unconscious > 0 || me.ghost) {
        me.travelling = null;
        return me.tell('{YEL}旅程被打斷了。{NOR}\n');
      }
      if (me.busy > 0) return w.callOut(step, STEP_SECONDS);
      const dir = r.dirs[i++];
      const before = me.room();
      w.d.move.go(me, dir);
      if (me.room() === before) {
        me.travelling = null;
        return me.tell('{YEL}前面的路走不通，旅程中斷了。{NOR}\n');
      }
      if (i >= r.dirs.length) {
        me.travelling = null;
        me.tell(`{HIG}你抵達了${me.room().name}。{NOR}\n`);
        if (onArrive && !r.note) onArrive();
        return;
      }
      w.callOut(step, STEP_SECONDS);
    };
    w.callOut(step, STEP_SECONDS);
  },

  stop(me) {
    if (!me.travelling) return me.tell('你沒有在趕路。\n');
    me.travelling = null;
    me.tell('你停下了腳步。\n');
  },

  listLandmarks(me) {
    const w = this.world;
    const here = this.planet(me.room().id);
    const names = this.world.ed.landmarks.filter(([n, id, opt]) => !opt?.alias && w.room(id) && this.planet(id) === here).map(([n]) => n);
    let o = `{HIC}${this.planetName(here)}的地標{NOR}（travel 〈地標〉 自動前往，path 〈地標〉 只看路線）：\n`;
    for (let i = 0; i < names.length; i += 6) o += '  ' + names.slice(i, i + 6).map((n) => pad(n, 12)).join('') + '\n';
    o += '也可以輸入房間的名字，或 travel quest 前往目前任務的地點。\n';
    me.tell(o);
  },

  areas(me) {
    const w = this.world;
    let o = '{HIC}◎ 區域一覽 ◎{NOR}（建議等級大約是你主要武功的等級）\n';
    for (const a of this.world.ed.areas) {
      const z = w.zones.get(a.zone);
      if (!z) continue;
      o += `  ${pad(z.name, 18)}${pad(a.levels, 10)}${pad(`${z.rooms.length} 間`, 8)}${a.how}\n`;
    }
    const worlds = this.worlds();
    if (worlds.length) {
      o += '{HIM}◎ 異界（王都中央廣場往下的萬界星門，portal 〈代號〉）◎{NOR}\n';
      for (const x of worlds) o += `  ${pad(x.name, 20)}${pad(`portal ${x.key}`, 18)}${this.bandText(x.zone)}　${x.homage ? `致敬《${x.homage}》` : ''}\n`;
    }
    const pi = this.portalInfo(me.room()?.zone);
    if (pi) o += `{HIC}★ ${pi.hint}{NOR}\n`;
    me.tell(o + `目前你的實力約 ${w.d.skills.power(me)}。\n`);
  },

  recall(me) {
    const w = this.world;
    if (me.isFighting()) return me.tell('戰鬥中無法回城！\n');
    if (me.ghost) return me.tell('你的魂魄只能沿著迴廊往前走。\n');
    if (me.mech) return me.tell('駕駛 MH 時不能使用回城，先下機吧。\n');
    if (this.planet(me.room().id) !== this.planet(me.recall)) return me.tell(this.planet(me.room().id).startsWith('world:') ? '異界的時空和星團不同，星符在這裡不管用。回到入口用 portal home 吧。\n' : '你的復活點在另一顆行星上，得搭星港航線回去。\n');
    const wait = Math.ceil(((me.lastRecall ?? -Infinity) + RECALL_COOLDOWN * 4 - w.pulses) / 4);
    if (wait > 0) return me.tell(`回城的星符還在冷卻，還要 ${Math.ceil(wait / 60)} 分鐘。\n`);
    const room = w.room(me.recall) || w.room(w.ed.recallRoom);
    me.lastRecall = w.pulses;
    me.travelling = null;
    me.tell('{HIC}你捏碎一枚星符，周圍的景物化作流光……{NOR}\n');
    w.d.move.teleport(me, room, `${me.name}捏碎一枚星符，化作一道流光消失了。\n`, `一道流光落下，${me.name}出現在這裡。\n`);
  },

  // ---------- 各區傳送星門位置 ----------
  portalInfo(zoneOrRoomId) {
    const w = this.world;
    const raw = String(zoneOrRoomId || '');
    const zoneId = raw.includes('/') ? raw.split('/')[0] : raw;
    const z = w.zones.get(zoneId);
    if (!z) return null;
    if (zoneId === 'gate' || raw === w.ed.gateRoom) {
      const r = w.room(this.world.ed.gateRoom);
      return {
        zone: zoneId, roomId: this.world.ed.gateRoom, roomName: r?.name || '萬界星門', inZone: true, cmd: 'portal',
        hint: `本區即為傳送星門「${r?.name || '萬界星門'}」（輸入 portal 〈異界代號〉 前往各異界）`,
      };
    }
    if (z.world) {
      const entryId = z.world.entry || `${zoneId}/entry`;
      const r = w.room(entryId);
      const name = r?.name || entryId;
      return {
        zone: zoneId, roomId: entryId, roomName: name, inZone: true, cmd: 'travel 星門',
        hint: `本區傳送星門：${name}（輸入 travel 星門前往，到門前輸入 portal home 返回萬界星門）`,
      };
    }
    if (zoneId === 'ghost' && !w.ed.gateHint) {
      return {
        zone: zoneId, roomId: 'ghost/gate', roomName: '復生之門', inZone: true, cmd: null,
        hint: '請先沿虛數迴廊復活，再到格利斯王都中央廣場往下的「萬界星門」',
      };
    }
    const sampleRoomId = z.rooms?.[0]?.id || `${zoneId}/entry`;
    const planet = this.planet(sampleRoomId);
    if (planet !== 'delta') {
      const portId = this.portOf(planet);
      const portRoom = portId ? w.room(portId) : null;
      const portName = portRoom?.name || '當地星港';
      return {
        zone: zoneId, roomId: portId || this.world.ed.gateRoom, roomName: portName, inZone: !!portRoom && portRoom.zone === zoneId, cmd: 'travel 星門',
        hint: `本星無直接星門：請先往「${portName}」搭航線（fly）回格利斯王都，再由中央廣場往下即達萬界星門`,
      };
    }
    const gate = w.room(this.world.ed.gateRoom);
    if (w.ed.gateHint) return { zone: zoneId, roomId: w.ed.gateRoom, roomName: gate?.name || '', inZone: zoneId === gate?.zone, cmd: w.ed.gateTravel, hint: w.ed.gateHint };
    return {
      zone: zoneId, roomId: this.world.ed.gateRoom, roomName: gate?.name || '萬界星門', inZone: false, cmd: 'travel 星門',
      hint: `傳送星門：${gate?.name || '萬界星門'}（格利斯王都・中央廣場往下，輸入 travel 星門可自動帶路）`,
    };
  },

  // ---------- 萬界星門 ----------
  // 網頁客戶端的選世界羅盤：各世界與適合程度。warn＝剛被警告太危險的那一個（再選一次才會進去）
  sendWorlds(me, warn = null) {
    if (!me.session?.conn.panels || me.settings?.screenreader) return;
    me.session.data('worlds', {
      warn,
      level: this.world.d.leveling?.levelOf?.(me) ?? this.world.d.skills.power(me),
      list: this.worlds().map((x) => ({ key: x.key, name: x.name, levels: x.levels, fit: this.worldFit(me, x.zone) })),
    });
  },

  portal(me, arg) {
    const w = this.world;
    const room = me.room();
    const worlds = this.worlds();
    const inWorld = this.planet(room.id).startsWith('world:');
    if (me.isFighting()) return me.tell(`${w.ed.portal.fighting}\n`);
    if (me.mech) return me.tell('MH 太巨大了，穿不過星門。先下機吧。\n');
    if (inWorld) {
      if (!room.has('portal')) { const info = this.portalInfo(room.zone); return me.tell(`${w.ed.portal.noWave}${info ? info.hint : '得回到你來時的入口。'}\n`); }
      if (arg && arg !== 'home' && arg !== '回去') return me.tell('在異界只能 portal home 回到萬界星門。\n');
      me.travelling = null;
      return w.d.move.teleport(me, w.room(this.world.ed.gateRoom), `${w.ed.portal.backLeave(me)}\n`, `${w.ed.portal.backArrive(me)}\n`);
    }
    if (room.id !== this.world.ed.gateRoom) { const info = this.portalInfo(room.zone); return me.tell(`${w.ed.portal.wrongRoom}${info ? info.hint : '（王都中央廣場往下）'}\n`); }
    if (!arg) {
      const FIT = { ok: ['{HIG}適合{NOR}', 0], hard: ['{HIY}偏難{NOR}', 1], easy: ['{GRN}已超過{NOR}', 2], danger: ['{HIR}危險{NOR}', 3] };
      const rows = worlds.map((x) => ({ x, fit: FIT[this.worldFit(me, x.zone)] })).sort((a, b) => a.fit[1] - b.fit[1]);
      const lines = rows.map(({ x, fit }) => `  ${fit[0]}  ${pad(x.key, 10)}${pad(x.name, 20)}${this.bandText(x.zone)}${x.homage ? `（向${x.homage}致敬）` : ''}`);
      this.sendWorlds(me);
      return me.tell(`${w.ed.portal.list(worlds.length)}（portal 〈代號〉 前往，在異界入口 portal home 回來）：\n${lines.join('\n')}\n輸入 stories 看各異界的劇情線。\n`);
    }
    const dest = worlds.find((x) => x.key === arg || x.name.includes(arg) || x.homage === arg);
    if (!dest) return me.tell(`${w.ed.portal.unknown}\n`);
    const target = w.room(dest.entry);
    if (!target) return me.tell('那個異界的入口似乎崩塌了。\n');
    // 實力差太多：先說清楚，一分鐘內再輸入一次才進去
    if (this.worldFit(me, dest.zone) === 'danger') {
      const ack = me.portalAck;
      if (!(ack && ack.zone === dest.zone && ack.until > w.pulses)) {
        me.portalAck = { zone: dest.zone, until: w.pulses + 240 };
        this.sendWorlds(me, dest.key);
        const fit = worlds.filter((x) => ['ok', 'hard'].includes(this.worldFit(me, x.zone))).map((x) => `${x.name}（portal ${x.key}）`).slice(0, 3);
        const L = w.d.leveling?.levelOf?.(me) ?? w.d.skills.power(me);
        return me.tell(`{HIR}⚠ 「${dest.name}」建議 ${dest.levels} 級，你才 ${L} 級，裡面隨便一個敵人都能要你的命。{NOR}\n${fit.length ? `比較適合你的：${fit.join('、')}。\n` : '先在星團把等級練起來吧（hunt 看練功地點）。\n'}還是想去的話，一分鐘內再輸入一次 portal ${dest.key}。（到了那邊，在入口輸入 portal home 可以回來）\n`);
      }
      me.portalAck = null;
    }
    me.travelling = null;
    me.tell(`${w.ed.portal.go}\n`);
    w.d.move.teleport(me, target, `${w.ed.portal.leave(me)}\n`, `${w.ed.portal.arrive(me)}\n`);
  },

  // ---------- 星港航線 ----------
  fly(me, arg) {
    const w = this.world;
    const room = me.room();
    const routes = ROUTES[room.id];
    if (!room.has('spaceport') || !routes) return me.tell('這裡不是星港，沒有航線可以搭。\n');
    if (!arg) {
      return me.tell('可以搭乘的航線（fly 〈代號〉）：\n' + routes.map((r) => `  ${pad(r.key, 10)}${pad(r.name, 30)}${r.cost} 星團幣`).join('\n') + '\n');
    }
    const r = routes.find((x) => x.key === arg || x.name.includes(arg));
    if (!r) return me.tell('沒有這條航線。輸入 fly 看清單。\n');
    if (me.isFighting()) return me.tell('戰鬥中不能登艦！\n');
    if (me.mech) return me.tell('MH 要另外辦理貨運，先下機吧。\n');
    if (me.gold < r.cost) return me.tell(`船票要 ${r.cost} 星團幣，你的錢不夠。\n`);
    me.gold -= r.cost;
    me.travelling = null;
    const cabin = w.room('starport/cabin');
    me.busy = 6;
    w.d.move.teleport(me, cabin, `${me.name}出示船票，登上了星際航船。\n`, null);
    me.tell(`{HIC}你付了 ${r.cost} 星團幣。航船緩緩升空，窗外的大地越來越小……{NOR}\n`);
    w.callOut(() => me.env && me.tell('{CYN}航船進入超空間航道，窗外的星光被拉成一條條銀線。{NOR}\n'), 4);
    w.callOut(() => {
      if (!me.env) return;
      me.busy = 0;
      me.tell('{HIC}一陣輕微的震動後，航船穩穩降落。{NOR}\n');
      w.d.move.teleport(me, w.room(r.to), null, `一艘星際航船降落在碼頭，${me.name}走下舷梯。\n`);
    }, 10);
  },
};

const SHORT = { north: 'n', south: 's', east: 'e', west: 'w', up: 'u', down: 'd', northeast: 'ne', northwest: 'nw', southeast: 'se', southwest: 'sw', enter: 'enter', out: 'out' };

export { DIR_NAMES, cnum };

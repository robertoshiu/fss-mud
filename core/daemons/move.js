// 移動與觀察：go、移動廣播、跟隨、房間描述、看人看物、小地圖。

import { DIR_NAMES, DIR_VEC, DIRS, cnum, pad, width, link } from '../text.js';
import { Item, Living, Npc, Player } from '../entity.js';
import { REALMS } from '../realms.js';

export default {
  init(world) {
    this.world = world;
  },

  go(me, dir) {
    const w = this.world;
    const room = me.room();
    if (!room) return;
    const to = room.exits[dir];
    if (!to) return me.tell('這個方向沒有出路。\n');
    const target = w.room(to);
    if (!target) return me.tell('那個方向似乎還沒有開放。\n');
    if (me.isFighting()) return me.tell('你正在戰鬥中，想脫身請用 flee。\n');
    if (me.ghost && target.zone !== 'ghost') return w.d.death.revive(me);
    if (me.mech && !target.mhAllowed()) return me.tell('MH 的巨大機體開不進那裡。（要下機請用 disembark）\n');
    if (target.floor && target.floor > (me.tower || 0) + 1 && !(me.wiz >= 2)) {
      return me.tell(`一股無形的力量把你擋了回來——你還沒有擊敗第${cnum(target.floor - 1)}層的守關者。\n`);
    }
    if (me.isPlayer && me.food <= 0 && me.water <= 0 && w.rng.chance(0.3)) return me.tell('你又餓又渴，兩腿發軟，一步也邁不動。\n');
    if (me.isPlayer && w.d.service && !w.d.service.confirmEnter(me, target)) return;
    this.moveLiving(me, target, dir);
  },

  moveLiving(l, target, dir, opts = {}) {
    const w = this.world;
    const from = l.room();
    const dname = DIR_NAMES[dir] || dir;
    const who = l.mech ? `${l.name}駕駛的${l.mech.name}` : l.name;
    if (from && !opts.silent) from.broadcast(l.mech ? `${who}發出低沉的轟鳴，往${dname}邁步而去。\n` : `${who}往${dname}離開。\n`, l);
    l.moveTo(target);
    if (l.isPlayer) w.d.formation?.onMove?.(l, from, target);
    if (!opts.silent) target.broadcast(l.mech ? `大地一陣震動，${who}走了過來。\n` : `${who}走了過來。\n`, l);
    if (l instanceof Player) {
      if (target.has('recall')) l.recall = target.id;
      this.arrive(l);
      this.poems(l, target);
      w.d.login.sendRoom(l);
      w.d.quest?.onEnter(l, target);
      w.d.guide?.onEnterRoom?.(l, target);
      if (from?.zone !== target.zone) w.d.sim?.onEnter(l, target);
      if (target.zone === 'capital') w.d.guide?.hint(l, 'capital');
      if (target.id === w.ed.gateRoom) w.d.guide?.hint(l, 'gate');
    }
    for (const f of [...l.followers]) {
      if (f.room() === from && !f.isFighting() && f.unconscious <= 0) {
        if (f.mech && !target.mhAllowed()) continue;
        this.moveLiving(f, target, dir);
      }
    }
    w.d.life?.checkAggro(target, l);
  },

  // 直接傳送（復活、巫師 goto、召喚）
  teleport(l, target, msgOut, msgIn) {
    const from = l.room();
    if (from && msgOut) from.broadcast(msgOut, l);
    l.moveTo(target);
    if (l instanceof Player) this.world.d.formation?.onMove?.(l, from, target);
    if (msgIn) target.broadcast(msgIn, l);
    if (l instanceof Player) {
      if (target.has('recall')) l.recall = target.id;
      this.arrive(l);
      this.poems(l, target);
      this.world.d.login.sendRoom(l);
      this.world.d.quest?.onEnter(l, target);
      this.world.d.guide?.onEnterRoom?.(l, target);
      if (from?.zone !== target.zone) this.world.d.sim?.onEnter(l, target);
    }
    if (l.isPlayer) this.world.d.fatima?.follow(l);
  },

  // 詩號：玩家走進有詩號 NPC 的房間時唸出（同一個 NPC 對同一位玩家五分鐘一次）
  poems(me, room) {
    const w = this.world;
    me.seenPoems ||= {};
    for (const l of room.livings()) {
      const poem = l.proto?.poem;
      if (!poem?.length || l === me) continue;
      const key = l.protoId;
      if ((me.seenPoems[key] || -Infinity) + 1200 > w.pulses) continue;
      me.seenPoems[key] = w.pulses;
      me.tell(this.poemText(l));
    }
  },

  poemText(l) {
    return `{HIY}　　${l.proto.poem.join('\n　　')}{NOR}\n{HIW}　　——${l.name}{NOR}\n`;
  },

  // 走進房間：一般客戶端照樣印出整段；有房間卡的客戶端只印一行，加上危險警告
  arrive(me) {
    const room = me.room();
    if (!room || !me.session?.card || me.settings?.screenreader) return this.look(me);
    this.world.d.guide?.tick(me);
    me.tell(`{HIC}▸ ${room.name}{NOR}\n${this.world.d.service?.dangerNote(me, room) || ''}`);
  },

  look(me) {
    const w = this.world;
    const room = me.room();
    if (!room) return;
    if (me.isPlayer) w.d.guide?.tick(me);
    const marks = me.isPlayer ? (w.d.ui?.npcMarks?.(me, room) || {}) : {};
    let out = `{HIC}${room.name}{NOR}`;
    if (me.wiz > 0) out += ` {CYN}[${room.id}]{NOR}`;
    out += ' - \n';
    if (!me.settings?.brief) out += '    ' + room.desc.replace(/\n/g, '\n    ') + '\n';
    if (room.outdoor) {
      const t = w.d.nature?.describe(room);
      if (t) out += t + '\n';
    }
    const claim = w.d.nation?.claimText(room);
    if (claim) out += claim + '\n';
    const S = w.d.service;
    if (S && me.isPlayer) {
      const can = [];
      if (S.canRestHere(room)) can.push(`${link('rest', 'rest', 'dir')} 休息${S.restCost(me) ? `（${S.restCost(me)} 星團幣）` : '（免費）'}`);
      if (S.jobAt(room)) can.push(`${link('work', 'work', 'dir')} 打工`);
      if (room.has('water')) can.push(`${link('fill', 'fill', 'dir')} 裝水`);
      if (room.has('portal')) {
        const isGate = room.id === w.ed.gateRoom;
        can.push(isGate ? `${link('portal', 'portal', 'dir')} 開啟傳送星門` : `${link('portal home', 'portal home', 'dir')} 經傳送星門返回萬界星門`);
      }
      if (room.has('training')) out += '    {CYN}這裡是練功地，怪物兩分鐘就會重新聚集。{NOR}\n';
      if (can.length) out += `    {CYN}這裡可以：${can.join('、')}{NOR}\n`;
      out += S.dangerNote(me, room);
    }
    const exits = Object.keys(room.exits);
    const danger = me.isPlayer && S ? S.exitDangers(me, room) : {};
    const exitText = (d) => danger[d] === 'deadly' ? `{HIR}${link(d, d, 'dir')}⚠{NOR}` : danger[d] === 'risky' ? `{YEL}${link(d, d, 'dir')}⚠{NOR}` : `{HIY}${link(d, d, 'dir')}{NOR}`;
    if (exits.length) out += `    這裡明顯的出口是 ${exits.map(exitText).join('、')}。\n`;
    else out += '    這裡沒有任何明顯的出路。\n';
    if (room.has('dark') && !me.mech && !me.has?.('seedark')) {
      out += '    四周一片漆黑，你只能勉強分辨出一些輪廓。\n';
    }
    const items = this.groupItems(room.items(), true);
    for (const line of items) out += `  ${line}\n`;
    for (const l of room.livings()) {
      if (l === me) continue;
      const mark = l.protoId ? marks[l.protoId]?.mark : null;
      out += `  ${this.livingLine(l, true, me, mark)}\n`;
    }
    me.tell(out);
  },

  // 點選用的關鍵字：玩家用代號，原型物件用本地 id（單一詞、不會重複），其他用第一個 id
  keyword(o) {
    if (o instanceof Player) return o.id;
    if (o.protoId) return o.protoId.split('/')[1];
    return o.ids[0] || o.name;
  },

  groupItems(list, linked = false) {
    const groups = new Map();
    for (const it of list) {
      const key = (it.protoId || it.uid) + (it.quality && it.quality !== 'common' ? `#${it.uid}` : '') + (it.plus ? `+${it.plus}` : '');
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(it);
    }
    return [...groups.values()].map((g) => {
      const it = g[0];
      const label = it.quality && it.quality !== 'common' ? it.short() : it.short();
      const name = linked ? link(`look @${it.uid}`, label, it.type === 'corpse' ? 'corpse' : 'item') : label;
      return g.length > 1 ? `${cnum(g.length)}${it.unit}${name}` : name;
    });
  },

  // viewer 有值時，可攻擊的 NPC 名字依難度上色（綠＝輕鬆、黃＝相當、紅＝危險、紫＝別碰）
  livingLine(l, linked = false, viewer = null, mark = null) {
    const w = this.world;
    let s = '';
    if (l.mech) s += `{HIW}【${l.mech.name}】{NOR}`;
    if (l.rank === 'boss') s += '{HIR}《首領》{NOR}';
    else if (l.rank === 'elite') s += '{HIY}《菁英》{NOR}';
    const title = l instanceof Player ? w.d.rank.title(l) : l.title;
    if (title) s += `${title} `;
    const name = linked ? link(`look ${this.keyword(l)}`, l.short(), l instanceof Player ? 'player' : l.sim ? 'sim' : 'npc') : l.short();
    const color = viewer && !(l instanceof Player) && !w.d.combat.isProtected(l) && !l.isFatima ? w.d.combat.diffColor(viewer, l) : '';
    s += color ? `${color}${name}{NOR}` : name;
    if (mark) s += ` ${[...mark].map((ch) => ch === '!' ? '{YEL}!{NOR}' : '{HIG}?{NOR}').join('')}`;
    // 可以打的 NPC 標出等級；剛輸給他或打不過的另外標記
    if (color && l.level) {
      s += ` {WHT}Lv${l.level}{NOR}`;
      const block = w.d.combat.challengeBlock(viewer, l);
      if (block?.kind === 'strong') s += ' {HIR}〔不可挑戰〕{NOR}';
      else if (block) s += ` {YEL}〔${block.rounds} 回合後可再戰〕{NOR}`;
    }
    if (l.isFatima) s += ' {HIM}（法提瑪）{NOR}';
    if (l instanceof Player && l.linkdead) s += ' {HIR}〈斷線中〉{NOR}';
    if (l.unconscious > 0) s += ' {HIR}〈昏迷不醒〉{NOR}';
    else if (l.isFighting()) s += ' {HIR}〈戰鬥中〉{NOR}';
    if (l.ghost) s += ' {CYN}（魂魄）{NOR}';
    if (l.wanted > 0) s += ' {HIR}［通緝犯］{NOR}';
    return s;
  },

  healthText(l) {
    const r = l.hp / l.maxHp;
    if (r >= 1) return '看起來氣血充盈，並沒有受傷。';
    if (r > 0.8) return '似乎受了點輕傷，不過光從外表看不大出來。';
    if (r > 0.6) return '看起來受了幾處傷，但仍然揮灑自如。';
    if (r > 0.4) return '受了相當重的傷，只怕會有內傷。';
    if (r > 0.2) return '氣息粗重，動作開始散亂，看來所受的傷著實不輕。';
    if (r > 0) return '已經傷痕累累，正在勉力支撐著不倒下去。';
    return '受傷過重，已經奄奄一息，命在垂危了。';
  },

  lookAt(me, target) {
    const w = this.world;
    if (target instanceof Living) {
      let out = target.proto?.poem?.length ? this.poemText(target) : '';
      out += `${this.livingLine(target)}\n`;
      if (target.desc) out += target.desc + '\n';
      if (target instanceof Player) {
        out += `${target.pro}是${REALMS[target.realm].name}境界的${target.gender === 'female' ? '女子' : '男子'}`;
        if (target.family) out += `，出身${w.d.rank.familyName(target.family)}`;
        out += '。\n';
        if (target.spouse) out += `${target.pro}已經和${target.spouse.name}結為夫妻。\n`;
      }
      if (target.mech) out += `${target.pro}正駕駛著${target.mech.name}，機體耐久 ${target.mech.hp}/${target.mech.maxHp}。\n`;
      out += `${target.pro}${this.healthText(target)}\n`;
      // 敵方等級與狀態：NPC 一律看得到等級、氣血；能打的再附上勝算與能否挑戰
      if (!(target instanceof Player) && !target.isFatima && me?.isPlayer) {
        const C = w.d.combat;
        const lv = w.d.skills.power(target);
        const rank = target.rank === 'boss' ? '・首領' : target.rank === 'elite' ? '・菁英' : '';
        out += `{WHT}等級 ${lv}${rank}　氣血 ${target.hp}/${target.maxHp}（${Math.round((target.hp / Math.max(1, target.maxHp)) * 100)}%）{NOR}`;
        if (!C.isProtected(target)) {
          out += `　勝算：${C.winText(me, target)}`;
          const block = C.challengeBlock(me, target);
          if (block) out += `\n${C.blockText(me, target, block)}`;
        }
        out += '\n';
      }
      const eq = Object.entries(target.equip).filter(([, it]) => it);
      if (eq.length) {
        out += `${target.pro}身上裝備著：\n`;
        for (const [slot, it] of eq) out += `  □${it.short()}（${SLOT_NAMES[slot] || slot}）\n`;
      }
      me.tell(out);
      if (target !== me) target.tell(`${me.name}正盯著你看，不知道在打什麼主意。\n`);
      return;
    }
    if (target instanceof Item) {
      const I = w.d.items;
      let out = `${I ? I.colorName(target) : target.short()}${target.quality && target.quality !== 'common' ? `　{CYN}［${({ fine: '精良', rare: '稀有', legend: '傳說' })[target.quality]}］{NOR}` : ''}\n${target.desc || '一件普通的東西。'}\n`;
      if (I && (target.weapon || target.armor)) {
        out += `（${target.weapon ? '武器' : `防具，穿在${SLOT_NAMES[target.armor.slot]}`}：${I.stats(target)}）\n`;
        const need = I.reqText(target);
        if (need) out += `${I.canEquip(me, target) ? '{HIR}' : '{GRN}'}需要${need}才能使用。{NOR}\n`;
        if (target.plus) out += `{HIC}強化 +${target.plus}：${I.plusText(target)}（每級武器傷害 +6%、防具護甲 +1，最多 +10）{NOR}\n`;
        if (target.env === me && I.smithIn(me.room()) && (target.plus || 0) < 10) {
          const c = I.enhanceCost(target);
          out += `{CYN}在這裡強化到 +${(target.plus || 0) + 1}：${I.plusPreview(target, (target.plus || 0) + 1)}；要 ${c.gold} 星團幣${c.crystals ? `＋彗星碎晶 ${c.crystals} 塊` : ''}，成功率 ${Math.round(c.chance * 100)}%（enhance）{NOR}\n`;
        } else if ((target.plus || 0) < 10) out += '{CYN}可以到鐵匠那裡強化（help enhance）。{NOR}\n';
      } else {
        if (target.weapon) out += `（武器，使用${w.d.skills.name(target.weapon.skill)}，威力 ${target.weapon.damage}）\n`;
        if (target.armor) out += `（防具，穿在${SLOT_NAMES[target.armor.slot]}，防護 ${target.armor.ac}）\n`;
      }
      if (target.weight) out += `重量 ${target.weight}　價值 ${target.value} 星團幣\n`;
      if (target.drink) out += `（還能喝 ${target.uses} 口）\n`;
      if (target.isContainer) {
        const inside = this.groupItems(target.inv);
        if (target.gold) inside.unshift(`${target.gold} 枚星團幣`);
        out += inside.length ? `裡面有：\n${inside.map((s) => '  ' + s).join('\n')}\n` : '裡面什麼也沒有。\n';
      }
      me.tell(out);
    }
  },

  // 以目前房間為中心，畫出半徑 2 的小地圖
  // 螢幕閱讀器版地圖：列出每個出口通往哪裡，以及再往前一步能到的地方
  mapText(me) {
    const w = this.world;
    const room = me.room();
    const lines = Object.entries(room.exits).map(([dir, to]) => {
      const r = w.room(to);
      if (!r) return null;
      const beyond = Object.entries(r.exits).filter(([, t]) => t !== room.id).map(([d2, t]) => `${DIR_NAMES[d2] || d2}是${w.room(t)?.name || '？'}`);
      return `往${DIR_NAMES[dir] || dir}（${dir}）是${r.name}${beyond.length ? `，再過去${beyond.join('、')}` : ''}。`;
    }).filter(Boolean);
    me.tell(`你在${w.zones.get(room.zone)?.name}的${room.name}。\n${lines.join('\n') || '這裡沒有出口。'}\n`);
  },

  map(me) {
    const w = this.world;
    const start = me.room();
    if (!start) return;
    if (me.settings?.screenreader) return this.mapText(me);
    const R = (me.session?.cols || 80) < 56 ? 1 : 2;
    const grid = new Map();
    const seen = new Set([start.id]);
    const queue = [[start, 0, 0]];
    grid.set('0,0', start);
    const omitted = [];
    while (queue.length) {
      const [room, x, y] = queue.shift();
      for (const [dir, to] of Object.entries(room.exits)) {
        const v = DIR_VEC[dir];
        if (!v || seen.has(to)) continue;
        const nx = x + v[0];
        const ny = y + v[1];
        if (Math.abs(nx) > R || Math.abs(ny) > R) continue;
        const key = `${nx},${ny}`;
        const r = w.room(to);
        if (!r || r.zone !== start.zone) continue;
        // 兩個房間攤平後落在同一格：畫不下的那間改用文字列在下面
        if (grid.has(key)) {
          if (!seen.has(to) && omitted.length < 3) omitted.push(`${room === start ? '這裡' : room.name}往${DIR_NAMES[dir] || dir}是${r.name}`);
          continue;
        }
        seen.add(to);
        grid.set(key, r);
        queue.push([r, nx, ny]);
      }
    }
    const CELL = 10;
    const lines = [];
    for (let y = -R; y <= R; y++) {
      let row = '';
      let link = '';
      for (let x = -R; x <= R; x++) {
        const r = grid.get(`${x},${y}`);
        let label = r ? r.name.slice(0, 4) : '';
        if (r === start) label = `{HIY}${label}{NOR}`;
        const east = r && grid.get(`${x + 1},${y}`) && Object.values(r.exits).includes(grid.get(`${x + 1},${y}`).id);
        row += pad(r ? `[${label}]` : '', CELL - 2, 'center') + (east ? '──' : '  ');
        const south = r && grid.get(`${x},${y + 1}`) && Object.values(r.exits).includes(grid.get(`${x},${y + 1}`).id);
        link += pad(south ? '│' : '', CELL - 2, 'center') + '  ';
      }
      lines.push(row.trimEnd());
      if (y < R) lines.push(link.trimEnd());
    }
    const other = Object.entries(start.exits).filter(([d]) => !DIR_VEC[d]).map(([d, to]) => `${DIR_NAMES[d]}(${d})：${w.room(to)?.name || '?'}`);
    me.tell(`{HIC}${w.zones.get(start.zone)?.name}・附近地圖{NOR}\n${lines.filter((l) => width(l) > 0).join('\n')}\n${omitted.length ? `地圖畫不下：${omitted.join('、')}\n` : ''}${other.length ? '其他出口：' + other.join('、') + '\n' : ''}`);
  },

  exits(me) {
    const room = me.room();
    const list = DIRS.filter((d) => room.exits[d]).map((d) => `  ${pad(DIR_NAMES[d], 4)} ${pad(d, 10)} ${this.world.room(room.exits[d])?.name || '？'}`);
    me.tell(list.length ? `這裡的出口：\n${list.join('\n')}\n` : '這裡沒有出口。\n');
  },
};

export const SLOT_NAMES = { weapon: '右手', offhand: '左手', head: '頭上', body: '身上', hands: '手上', feet: '腳上', accessory: '飾品一', accessory2: '飾品二' };
export { Npc };

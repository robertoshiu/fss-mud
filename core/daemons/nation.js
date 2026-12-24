// NATION_D（萬王之王）：建國、職位、國庫、據點占領與守衛、國家經驗加成。

import { Npc } from '../entity.js';

const RANKS = ['國王', '大臣', '將軍', '國民'];

export default {
  init(world) {
    this.world = world;
  },

  get nations() {
    return this.world.state.nations;
  },

  of(p) {
    return p.nation ? this.nations[p.nation] || null : null;
  },

  claimText(room) {
    const id = this.world.state.claims?.[room.id];
    if (!id) return room.has('claimable') ? '    {GRN}這裡是一處無主的據點，國家可以宣示主權（claim）。{NOR}' : null;
    const n = this.nations[id];
    return n ? `    {HIG}這裡是「${n.name}」的領地。{NOR}` : null;
  },

  expBonus(p) {
    const room = p.room();
    if (!room || !p.nation) return 1;
    return this.world.state.claims?.[room.id] === p.nation ? 1.1 : 1;
  },

  // 伺服器啟動或讀入世界狀態後，替每個據點補上守衛
  restoreGuards() {
    for (const [roomId, nid] of Object.entries(this.world.state.claims || {})) {
      const room = this.world.room(roomId);
      if (room && this.nations[nid] && !this.guardIn(room)) this.spawnGuard(room, nid);
    }
  },

  guardIn(room) {
    return room.livings().find((l) => l.claimGuard) || null;
  },

  spawnGuard(room, nid) {
    const w = this.world;
    const n = this.nations[nid];
    const level = Math.min(80, 25 + Math.floor((n.treasury || 0) / 2000));
    const g = new Npc(w, {
      name: `${n.name}據點守衛`, ids: ['guard', '守衛', '據點守衛'], gender: 'male', level,
      desc: `一名身穿${n.name}徽章的守衛，守著這處據點。`,
    });
    g.claimGuard = nid;
    g.home = room.id;
    w.livings.add(g);
    g.moveTo(room);
    return g;
  },

  command(p, arg) {
    const w = this.world;
    const [sub, ...rest] = String(arg || '').split(/\s+/);
    const val = rest.join(' ');
    const n = this.of(p);
    const rank = n?.members[p.id];
    switch (sub) {
      case 'found': {
        if (n) return p.tell('你已經是某個國家的人了。\n');
        if (p.realm < 2) return p.tell('至少要築基境界才有建國的威望。\n');
        if (p.gold < 10000) return p.tell('建國需要 10000 星團幣。\n');
        if (!/^[一-鿿]{2,6}$/.test(val)) return p.tell('國名必須是 2–6 個漢字。\n');
        if (Object.values(this.nations).some((x) => x.name === val)) return p.tell('這個國名已經有人用了。\n');
        const id = `n${w.state.nextNation++}`;
        p.gold -= 10000;
        this.nations[id] = { id, name: val, king: p.id, members: { [p.id]: '國王' }, treasury: 0, created: Date.now() };
        p.nation = id;
        w.d.channel.system(`{HIY}【萬王】${p.name}在究加太陽星團建立了「${val}」，自立為王！{NOR}`);
        return;
      }
      case 'invite': {
        if (!n || !['國王', '大臣'].includes(rank)) return p.tell('只有國王和大臣可以邀請人入國。\n');
        const t = w.findPlayer(val);
        if (!t || t.room() !== p.room()) return p.tell('邀請的人必須在你身邊。\n');
        if (w.d.security?.ignores(t, p)) return p.tell(`${t.name}不想理會你的邀請。\n`);
        if (t.nation) return p.tell(`${t.name}已經是別國的人了。\n`);
        t.nationInvite = n.id;
        t.tell(`{HIY}${p.name}邀請你加入「${n.name}」。同意請輸入 nation join。{NOR}\n`);
        return p.tell(`你邀請${t.name}加入${n.name}。\n`);
      }
      case 'join': {
        const nid = p.nationInvite;
        if (n) return p.tell('你已經有國籍了。\n');
        if (!nid || !this.nations[nid]) return p.tell('沒有人邀請你。\n');
        this.nations[nid].members[p.id] = '國民';
        p.nation = nid;
        p.nationInvite = null;
        w.d.channel.send('nation', `{HIY}【國家】${p.name}成為了「${this.nations[nid].name}」的國民。{NOR}`, p);
        return;
      }
      case 'leave': {
        if (!n) return p.tell('你沒有國籍。\n');
        if (rank === '國王') return p.tell('國王不能離開自己的國家（解散國家請用 nation disband）。\n');
        delete n.members[p.id];
        p.nation = null;
        return p.tell(`你脫離了${n.name}。\n`);
      }
      case 'kick': {
        if (rank !== '國王') return p.tell('只有國王可以驅逐國民。\n');
        const t = Object.keys(n.members).find((id) => id === val.toLowerCase());
        if (!t || t === p.id) return p.tell('沒有這個國民。\n');
        delete n.members[t];
        const tp = w.findPlayer(t);
        if (tp) {
          tp.nation = null;
          tp.tell(`{HIR}你被逐出了${n.name}。{NOR}\n`);
        }
        return p.tell('驅逐完畢。\n');
      }
      case 'appoint': {
        if (rank !== '國王') return p.tell('只有國王可以任命官職。\n');
        const [who, r] = rest;
        if (!n.members[who] || who === p.id) return p.tell('用法：nation appoint 〈國民id〉 〈大臣|將軍|國民〉\n');
        if (!RANKS.slice(1).includes(r)) return p.tell('官職只有大臣、將軍、國民。\n');
        n.members[who] = r;
        w.d.channel.send('nation', `{HIY}【國家】國王任命 ${who} 為${r}。{NOR}`, p);
        return;
      }
      case 'donate': {
        if (!n) return p.tell('你沒有國籍。\n');
        const v = Number(val);
        if (!v || v <= 0 || v > p.gold) return p.tell('你沒有那麼多錢。\n');
        p.gold -= v;
        n.treasury += v;
        return p.tell(`你捐了 ${v} 星團幣給${n.name}國庫（目前 ${n.treasury}）。\n`);
      }
      case 'disband': {
        if (rank !== '國王') return p.tell('只有國王能解散國家。\n');
        if (val !== 'yes') return p.tell('確定要解散嗎？請輸入 nation disband yes。\n');
        for (const id of Object.keys(n.members)) {
          const tp = w.findPlayer(id);
          if (tp) tp.nation = null;
        }
        for (const [rid, nid] of Object.entries(w.state.claims)) if (nid === n.id) delete w.state.claims[rid];
        delete this.nations[n.id];
        p.nation = null;
        w.d.channel.system(`{HIY}【萬王】「${n.name}」解散了。{NOR}`);
        return;
      }
      case 'list': {
        const all = Object.values(this.nations);
        if (!all.length) return p.tell('究加太陽星團上還沒有任何玩家國家。\n');
        return p.tell(all.map((x) => `  {HIY}${x.name}{NOR}　國王 ${x.king}　國民 ${Object.keys(x.members).length} 人　據點 ${Object.values(w.state.claims).filter((c) => c === x.id).length} 處`).join('\n') + '\n');
      }
      default: {
        if (!n) return p.tell('你沒有國籍。指令：nation found 〈國名〉、nation join、nation list\n');
        const claims = Object.entries(w.state.claims).filter(([, c]) => c === n.id).map(([r]) => w.room(r)?.name || r);
        return p.tell(`{HIY}「${n.name}」{NOR}　你的官職：${rank}
  國庫：${n.treasury} 星團幣
  成員：${Object.entries(n.members).map(([id, r]) => `${id}(${r})`).join('、')}
  據點：${claims.join('、') || '無'}
指令：nation invite/kick/appoint/donate/leave/disband/list，國家頻道 nation（或 國頻）〈話〉\n`);
      }
    }
  },

  claim(p) {
    const w = this.world;
    const room = p.room();
    const n = this.of(p);
    if (!room.has('claimable')) return p.tell('這裡不是可以占領的據點。\n');
    if (!n) return p.tell('你沒有國籍，無法宣示主權。\n');
    const cur = w.state.claims[room.id];
    if (cur === n.id) return p.tell('這裡已經是你們國家的領地了。\n');
    const g = this.guardIn(room);
    if (cur && g && g.claimGuard === cur) return p.tell(`${g.name}還守在這裡，先擊敗守衛才能奪取據點。\n`);
    if (g) w.removeLiving(g);
    w.state.claims[room.id] = n.id;
    this.spawnGuard(room, n.id);
    w.d.channel.system(`{HIY}【萬王】「${n.name}」的${p.name}在${room.name}插上了旗幟，宣示主權！{NOR}`);
  },
};

// TEAM_D：隊伍。隊長邀請、成員加入後自動跟隨隊長；同房間的隊友分享擊殺經驗（各得七成）。

const MAX_MEMBERS = 5;

export default {
  init(world) {
    this.world = world;
    this.teams = new Map();
  },

  of(p) {
    return p.team ? this.teams.get(p.team) || null : null;
  },

  invite(p, t) {
    if (!t || t === p || !t.isPlayer) return p.tell('你要邀請誰？對方必須在你身邊。\n');
    if (this.world.d.security?.ignores(t, p)) return p.tell(`${t.name}不想理會你的邀請。\n`);
    let team = this.of(p);
    if (team && team.leader !== p) return p.tell('只有隊長可以邀請人。\n');
    if (t.team) return p.tell(`${t.name}已經在別的隊伍裡了。\n`);
    if (!team) {
      team = { leader: p, members: new Set([p]) };
      this.teams.set(p.id, team);
      p.team = p.id;
    }
    if (team.members.size >= MAX_MEMBERS) return p.tell(`隊伍最多 ${MAX_MEMBERS} 人。\n`);
    t.teamInvite = p.id;
    p.tell(`你邀請${t.name}加入隊伍。\n`);
    t.tell(`{HIC}${p.name}邀請你加入隊伍，同意請輸入 team join ${p.id}。{NOR}\n`);
  },

  join(p, leaderId) {
    const team = this.teams.get(String(leaderId || p.teamInvite || '').toLowerCase());
    if (p.team) return p.tell('你已經在隊伍裡了，先 team leave。\n');
    if (!team || p.teamInvite !== team.leader.id) return p.tell('沒有人邀請你，或邀請已經失效。\n');
    if (team.members.size >= MAX_MEMBERS) return p.tell('隊伍已經滿了。\n');
    team.members.add(p);
    p.team = team.leader.id;
    p.teamInvite = null;
    this.say(team, `${p.name}加入了隊伍。`);
    const leader = team.leader;
    if (leader.room() === p.room()) {
      if (p.leader) p.leader.followers = p.leader.followers.filter((x) => x !== p);
      p.leader = leader;
      leader.followers.push(p);
      p.tell(`你開始跟隨隊長${leader.name}行動。（follow none 可以取消）\n`);
    }
  },

  leave(p, silent = false) {
    const team = this.of(p);
    if (!team) return silent ? null : p.tell('你不在任何隊伍裡。\n');
    team.members.delete(p);
    p.team = null;
    if (p.leader === team.leader) {
      team.leader.followers = team.leader.followers.filter((x) => x !== p);
      p.leader = null;
    }
    if (!silent) p.tell('你離開了隊伍。\n');
    if (team.leader === p) {
      this.say(team, `隊長${p.name}解散了隊伍。`);
      for (const m of team.members) {
        m.team = null;
        if (m.leader === p) {
          p.followers = p.followers.filter((x) => x !== m);
          m.leader = null;
        }
      }
      this.teams.delete(p.id);
    } else {
      this.say(team, `${p.name}離開了隊伍。`);
      if (team.members.size <= 1) {
        team.leader.team = null;
        this.teams.delete(team.leader.id);
      }
    }
  },

  kick(p, id) {
    const team = this.of(p);
    if (!team || team.leader !== p) return p.tell('只有隊長可以踢人。\n');
    const m = [...team.members].find((x) => x.id === String(id).toLowerCase());
    if (!m || m === p) return p.tell('隊伍裡沒有這個人。\n');
    m.tell('{YEL}你被請出了隊伍。{NOR}\n');
    this.leave(m, true);
  },

  list(p) {
    const team = this.of(p);
    if (!team) return p.tell('你不在任何隊伍裡。用 team invite 〈玩家〉 組隊。\n');
    const rows = [...team.members].map((m) => {
      const pct = Math.round((m.hp / m.maxHp) * 100);
      return `  ${m === team.leader ? '{HIY}★{NOR}' : '　'}${m.short()}　氣血 ${pct}%　${m.room() === p.room() ? '在身邊' : m.room()?.name || '？'}`;
    });
    p.tell(`{HIC}◎ 隊伍（${team.members.size}/${MAX_MEMBERS}）◎{NOR}\n${rows.join('\n')}\n隊伍頻道：tsay 〈話〉。\n`);
  },

  say(team, text, from) {
    for (const m of team.members) m.tell(`{HIC}【隊伍】${from ? `${from.name}：` : ''}${text}{NOR}\n`);
  },

  // 隊友打倒怪物：同房間的其他隊友各拿七成經驗
  share(killer, npc) {
    const team = this.of(killer);
    if (!team) return;
    for (const m of team.members) {
      if (m === killer || m.ghost || m.room() !== killer.room()) continue;
      this.world.d.combat.reward(m, npc, null, 0.7);
    }
  },
};

// TOWER_D：星辰試煉塔的進度與首次通關獎勵。

const MILESTONES = {
  5: [['common/salve', 3]],
  10: [['common/zhuji-pill', 1]],
  15: [['common/neili-pill', 3], ['common/jing-pill', 3]],
  20: [['common/jindan-pill', 1]],
  25: [['common/yuanying-fruit', 1]],
  30: [['common/comet-core', 1]],
  35: [['common/comet-core', 2]],
  40: [['common/comet-core', 3]],
  45: [['common/comet-core', 5]],
};

export default {
  init(world) {
    this.world = world;
  },

  floorOf(npc) {
    const m = /^tower\/g(\d+)$/.exec(npc.protoId || '');
    return m ? Number(m[1]) : 0;
  },

  onKill(p, npc) {
    const w = this.world;
    const n = this.floorOf(npc);
    if (!n || n !== (p.tower || 0) + 1) return;
    p.tower = n;
    const gold = n * 60;
    const exp = n * n * 15;
    p.gold += gold;
    p.exp += exp;
    const got = [`${exp} 點經驗`, `${gold} 星團幣`];
    for (const [id, count] of MILESTONES[n] || []) {
      if (!w.protos.has(id)) continue;
      for (let i = 0; i < count; i++) w.clone(id).moveTo(p);
      got.push(`${w.protos.get(id).name}${count > 1 ? ` ×${count}` : ''}`);
    }
    p.tell(`{HIY}◆ 你通過了試煉塔第 ${n} 層！首次通關獎勵：${got.join('、')}。{NOR}\n${n < 45 ? '往上的石階亮了起來。\n' : ''}`);
    if (n === 45 && !p.titles.includes('登塔者')) {
      p.titles.push('登塔者');
      p.title = '登塔者';
      p.tell('{HIY}你站上了塔頂，整個究加太陽星團就在腳下。你獲得了稱號「登塔者」！{NOR}\n');
    }
    if (n % 5 === 0) w.d.channel.system(`{HIY}【試煉塔】${p.name}攻上了星辰試煉塔第 ${n} 層！{NOR}`);
    w.d.login.save(p);
  },
};

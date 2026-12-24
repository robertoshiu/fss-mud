// 死亡（鬼門關 → 虛數迴廊）：不扣任何東西，反而給一份補償；PK 通緝、再戰限制、復活。

export default {
  init(world) {
    this.world = world;
  },

  playerDie(p, killer) {
    const w = this.world;
    const room = p.room();
    p.deaths++;
    p.unconscious = 0;
    p.busy = 0;
    if (p.mech) w.d.mecha.destroyMech(p, true);
    // 不懲罰：原本會扣掉的經驗（2%）、潛能（一半）、技能等級（每項三成機率退一級），改成加上去
    const e = Math.max(1, Math.floor(p.exp * 0.02));
    p.exp += e;
    const potGain = Math.max(0, Math.min(Math.floor(p.pot / 2), w.d.combat.potCap(p) - p.pot));
    p.pot += potGain;
    const cap = w.d.skills.cap(p);
    const raised = [];
    for (const s of Object.keys(p.skills)) {
      if (p.skills[s] > 0 && p.skills[s] < cap && w.rng.chance(0.3)) {
        p.skills[s]++;
        raised.push(w.d.skills.name(s));
      }
    }
    let lost = `{HIG}星團的守護化解了這次死劫，你從敗戰中有所領悟：得到 ${e} 點經驗${potGain ? `、${potGain} 點潛能` : ''}${raised.length ? `，${raised.join('、')}各進步了一級` : ''}。{NOR}`;
    // 再戰限制：敗給哪個對手，一段時間內不能再挑戰他，他也不會主動找你
    const C = w.d.combat;
    const foe = killer && !killer.isPlayer && !killer.isFatima && killer.protoId ? killer : null;
    if (foe) {
      p.rematch ||= {};
      p.rematch[foe.protoId] = w.pulses + C.REMATCH_ROUNDS * 8;
      p.lostTo ||= {};
      p.lostTo[foe.protoId] = 1;
      lost += `\n{HIY}${C.REMATCH_ROUNDS} 回合內你不能再挑戰${foe.name}，${foe.pro}也不會主動找你。{NOR}`;
      if (C.tooStrong(p, foe)) lost += `\n{HIR}${foe.name}的等級 ${w.d.skills.power(foe)} 遠高於你的 ${w.d.skills.power(p)}，在你變強之前會標示為「不可挑戰」。{NOR}`;
    }
    const kname = killer ? (killer.isFatima ? killer.owner?.name : killer.name) : '不知名的力量';
    w.d.channel?.rumor(`聽說${p.name}被${kname}殺死了。`);
    if (killer?.isPlayer && room && !room.has('war')) {
      killer.wanted += 1000 + Math.floor(p.exp / 100);
      killer.tell('{HIR}你在非戰區殺害了他人，違反星團法！你已被通緝，各地衛兵見到你就會出手。{NOR}\n');
      w.d.channel?.system(`{HIR}【星團法】${killer.name}殺害${p.name}，懸賞 ${killer.wanted} 星團幣通緝中！{NOR}`);
    }
    if (killer?.isPlayer && p.wanted > 0) {
      killer.gold += p.wanted;
      killer.tell(`{HIY}你取得了${p.name}的通緝賞金 ${p.wanted} 星團幣。{NOR}\n`);
      p.wanted = 0;
    }
    w.d.combat.stopAll(p);
    w.d.fatima?.onOwnerDeath(p);
    p.ghost = true;
    p.hp = 1;
    p.tell(`
{HIB}你的意識被抽離身體，墜入一片由流動數字構成的灰藍色空間。{NOR}
這裡是「虛數迴廊」——古代超帝國留在星團底層的資料之海，亡者的意識會在此短暫停留。
${lost}
{HIY}沿著迴廊走到「復生之門」，就能回到人間。{NOR}
`);
    const ghostRoom = w.room('ghost/entry');
    if (ghostRoom) w.d.move.teleport(p, ghostRoom, null, `一道模糊的身影從虛空中浮現，那是${p.name}的魂魄。\n`);
    w.d.login.save(p);
  },

  revive(p) {
    const w = this.world;
    const room = w.room(p.recall) || w.room(w.ed.recallRoom);
    p.ghost = false;
    p.knockedOut = false;
    // 復活時氣血、精神、內力全滿
    p.hp = p.maxHp;
    p.jing = p.maxJing;
    p.neili = Math.max(p.neili, p.maxNeili);
    p.food = Math.max(p.food, Math.floor(p.maxFood / 2));
    p.water = Math.max(p.water, Math.floor(p.maxWater / 2));
    p.tell('{HIW}你穿過復生之門，刺眼的光芒過後，你重新感受到了心跳與呼吸。{NOR}\n\n');
    w.d.move.teleport(p, room, `${p.name}的魂魄化作點點星光消失了。\n`, `一陣柔和的光芒中，${p.name}的身影慢慢凝聚成形。\n`);
    w.d.login.sendVitals(p);
  },
};

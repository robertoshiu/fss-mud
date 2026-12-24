// LOGIN_D：新角色初始化、進入遊戲、斷線、重連、離開、存檔、狀態列資料。

import { REALMS, fanrenStageOf } from '../realms.js';

export default {
  init(world) {
    this.world = world;
  },

  initNewPlayer(p, origin) {
    const w = this.world;
    p.gold = origin === 'noble' ? 600 : 100;
    if (origin === 'commoner') p.skills.force = 5;
    if (origin === 'drifter') p.skills.dodge = 5;
    if ((w.config.admins || []).includes(p.id)) p.wiz = 5;
    for (const id of ['common/cloth', 'common/bread', 'common/bread', 'common/waterskin', 'village/crystal-shard']) {
      if (!w.protos.has(id)) continue;
      const it = w.clone(id);
      it.moveTo(p);
      if (it.armor) {
        it.equipped = it.armor.slot;
        p.equip[it.armor.slot] = it;
      }
    }
    p.food = p.maxFood;
    p.water = p.maxWater;
    p.hp = p.maxHp;
    p.jing = p.maxJing;
    p.isNew = true;
  },

  async enter(p, session, isNew) {
    const w = this.world;
    session.attach(p);
    w.addPlayer(p);
    let roomId = isNew ? w.config.startRoom : p.savedLocation;
    if (p.ghost) roomId = 'ghost/entry';
    let room = w.room(roomId) || w.room(p.recall) || w.room(w.config.startRoom);
    p.moveTo(room);
    // 直接在異界裡上線：立刻生成那個區域的模擬玩家
    w.d.sim?.onEnter(p, room);
    p.hp = Math.min(Math.max(1, p.hp), p.maxHp);
    p.jing = Math.min(p.jing, p.maxJing);
    p.neili = Math.min(p.neili, p.maxNeili);
    p.lastLogin = Date.now();
    if (isNew) {
      p.tell(`
{HIW}……{NOR}
你在一陣刺鼻的焦味中醒來。記憶的最後一幕，是運輸船的警報聲，以及舷窗外那道越來越亮的彗星尾光。
史坦德彗星的碎片擊中了船身，你搭乘的救生艙一路燃燒著墜向德爾塔・貝倫的大地。
你的手心緊緊握著一枚發著微光的晶片碎片——你不記得它是從哪裡來的。

{HIY}（輸入 help newbie 看新手導覽；輸入 quest 看目前的任務。）{NOR}

`);
    } else {
      p.tell(`\n{HIG}歡迎回到究加太陽星團，${p.name}。{NOR}\n\n`);
    }
    room.broadcast(`${p.name}連線進入這個世界。\n`, p);
    w.d.move.look(p);
    w.d.fatima?.onLogin(p);
    w.d.social?.onLogin(p);
    w.d.social?.notifyFriends(p, true);
    if (p.unequipped?.length) {
      p.tell(`{YEL}裝備有了境界需求，你的修為還駕馭不了${p.unequipped.join('、')}，先收進背包了。（help items）{NOR}\n`);
      p.unequipped = null;
    }
    if (p.settings?.screenreader) session.data('mode', { screenreader: true });
    w.d.quest?.onLogin(p, isNew);
    if (isNew) {
      w.d.channel?.system(`{HIG}【新手】新人 ${p.name}(${p.id}) 墜落在德爾塔・貝倫，大家多多照顧！{NOR}`);
      await this.save(p);
    }
    if (w.d.leveling?.isActive?.(p) && p.level > w.d.skills.power(p)) {
      w.d.leveling.syncSkillsToPower(p, p.level);
    }
    // 登入補齊：主等級已啟用的舊存檔，同步把氣血／精神／內力上限與當前值補到應有水準。
    if (w.d.leveling?.isActive?.(p)) w.d.leveling.syncVitalsToLevel(p, p.level);
    this.sendVitals(p);
    this.sendRoom(p);
    this.world.d.ui?.push(p, null, true);
  },

  reconnect(p, session) {
    const w = this.world;
    session.attach(p);
    p.tell('\n{HIG}你重新連線，回到了自己的身體裡。{NOR}\n');
    p.room()?.broadcast(`${p.name}重新連線回來了。\n`, p);
    w.d.move.look(p);
    this.sendVitals(p);
    this.sendRoom(p);
    this.world.d.ui?.push(p, null, true);
  },

  linkdead(p) {
    const w = this.world;
    p.session = null;
    p.linkdead = true;
    p.room()?.broadcast(`${p.name}斷線了。\n`, p);
    this.save(p);
    w.callOut(() => {
      if (p.linkdead && !p.session && w.players.get(p.id) === p) this.quit(p, true);
    }, 180);
  },

  async quit(p, silent = false) {
    const w = this.world;
    if (p.mech) w.d.mecha.disembark(p, true);
    w.d.combat.stopAll(p);
    await this.save(p);
    w.d.fatima?.onLogout(p);
    w.d.team?.leave(p, true);
    w.d.social?.notifyFriends(p, false);
    p.travelling = null;
    for (const f of [...p.followers]) f.leader = null;
    p.followers = [];
    if (p.leader) {
      p.leader.followers = p.leader.followers.filter((x) => x !== p);
      p.leader = null;
    }
    if (!silent) p.tell('\n歡迎下次再來究加太陽星團。\n');
    p.room()?.broadcast(`${p.name}離開了這個世界。\n`, p);
    w.removeLiving(p);
    const s = p.session;
    p.session = null;
    if (s) {
      s.player = null;
      s.close();
    }
  },

  async save(p) {
    const w = this.world;
    try {
      await w.storage.savePlayer(p.id, p.toJSON());
      w.state.top[p.id] = {
        name: p.name, exp: p.exp, realm: p.realm, wealth: p.gold + p.bank, fame: p.fame,
        family: p.family, kills: p.kills, tower: p.tower || 0,
      };
    } catch (e) {
      w.log('存檔失敗', p.id, e?.stack || e);
      p.tell(`{HIR}存檔失敗，請通知巫師。${e?.message ? `（${e.message}）` : ''}{NOR}\n`);
    }
  },

  sendVitals(p) {
    if (!p.session) return;
    const level = this.world.d.leveling?.levelOf?.(p) ?? this.world.d.skills.power(p);
    p.session.data('vitals', {
      name: p.name, hp: p.hp, maxHp: p.maxHp, jing: p.jing, maxJing: p.maxJing,
      neili: p.neili, maxNeili: p.maxNeili, food: p.food, maxFood: p.maxFood, water: p.water, maxWater: p.maxWater,
      exp: p.exp, pot: p.pot, gold: p.gold, realm: fanrenStageOf(level), power: level,
      mech: p.mech ? { name: p.mech.name, hp: p.mech.hp, maxHp: p.mech.maxHp } : null,
      fighting: p.isFighting(),
      ghost: !!p.ghost,
      target: this.targetInfo(p),
      performs: p.isFighting() ? this.world.d.skills.performStatus(p) : [],
    });
  },

  // 目前的戰鬥對象（網頁客戶端畫敵人血條用）
  targetInfo(p) {
    const t = p.targets.find((x) => x.env && x.room() === p.room());
    if (!t) return null;
    const m = t.mech;
    return {
      name: t.name, rank: t.rank || null,
      hp: Math.max(0, m ? m.hp : t.hp), maxHp: m ? m.maxHp : t.maxHp,
      charging: t.charging ? t.charging.name : null,
    };
  },

  sendRoom(p) {
    const room = p.room();
    if (!room || !p.session) return;
    p.session.data('room', {
      id: room.id, num: this.roomNum(room.id), name: room.name, zone: this.world.zones.get(room.zone)?.name, area: room.zone,
      exits: Object.keys(room.exits),
      exitMap: Object.fromEntries(Object.entries(room.exits).map(([d, to]) => [d, this.roomNum(to)])),
      danger: this.world.d.service?.exitDangers(p, room) || {},
      can: this.world.d.service?.actionsAt(room) || [],
    });
    this.world.d.ui?.push(p, 'map');
    this.world.d.ui?.push(p, 'shop');
  },

  // GMCP 地圖客戶端（Mudlet 等）需要數字房號：依房間 id 排序給號，重開也不變
  roomNum(id) {
    if (!this._nums) {
      this._nums = new Map([...this.world.rooms.keys()].sort().map((k, i) => [k, i + 1]));
    }
    return this._nums.get(id) || 0;
  },
};

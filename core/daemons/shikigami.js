// 陰陽師式神：在夢境收服低階靈怪、封入式神槽（最多 3 隻），可於非機甲戰鬥中召喚 1 隻隨行。
// 封印符是 runtime 注入的 common/seal-charm（不修改 zone 原檔）；新玩家第一次使用時領 3 張，
// 也可以在 w-dream 的晴明／張天師附近用星團幣購買。沒有符時可用內力或星團幣代替。
import { Npc, Player } from '../entity.js';
import { findLiving } from '../parser.js';

export const SEAL_ITEM = 'common/seal-charm';
export const MAX_SLOTS = 3;
export const START_CHARMS = 3;
export const CHARM_PRICE = 200;
export const SUMMON_COST = 10;
export const SWITCH_CD = 120; // 30 秒（4 pulses/秒）
export const DOWN_CD = 240; // 60 秒
export const SEAL_NEILI_COST = 40;
export const SEAL_GOLD_COST = 100;

export const KINDS = {
  attack: { name: '強攻', desc: '式神親自出手，分擔玩家輸出。' },
  guard: { name: '護盾', desc: '戰鬥中替主人承傷，受到的傷害降低 25%。' },
  heal: { name: '治療', desc: '每回合替主人回復氣血。' },
  curse: { name: '咒縛', desc: '每回合以咒力侵蝕敵人氣血。' },
};

const CHARM_PROTO = {
  id: SEAL_ITEM, kind: 'item', zone: 'common',
  name: '封靈符', ids: ['seal charm', 'seal-charm', 'charm', '封靈符', '封印符', '封符', '符'],
  unit: '張', type: 'misc', value: 100, weight: 0,
  desc: '晴明一脈畫成的封靈符，符紙上流轉著淡藍色的靈紋。在夢境中對低階靈怪使用（seal 怪物）可將其封入式神槽；使用時消耗一張。',
};

const ROMAN = { '1': 0, '2': 1, '3': 2 };

function romanIndex(word) {
  const s = String(word || '').trim();
  if (/^\d+$/.test(s)) return Number(s) - 1;
  const cn = { '一': 0, '二': 1, '三': 2, '兩': 1, '两': 1 };
  if (cn[s] !== undefined) return cn[s];
  return null;
}

function nowPulses(w) {
  return Number(w.pulses) || 0;
}

export default {
  init(world) {
    this.world = world;
    this.MAX_SLOTS = MAX_SLOTS;
    this.SUMMON_COST = SUMMON_COST;
    this.SWITCH_CD = SWITCH_CD;
    this.DOWN_CD = DOWN_CD;
    // runtime 注入封印符：不碰 content/zones；在每一個 world 的內容載入後補上。
    const origLoad = world.load.bind(world);
    world.load = (content) => {
      const ret = origLoad(content);
      this.installRuntime();
      return ret;
    };
    this.hookCombat();
  },

  installRuntime() {
    const w = this.world;
    if (!w.protos.has(SEAL_ITEM)) w.protos.set(SEAL_ITEM, { ...CHARM_PROTO, ids: [...CHARM_PROTO.ids] });
  },

  hookCombat() {
    const w = this.world;
    const C = w.d.combat;
    if (!C || C.__shikigamiHooked) return;
    C.__shikigamiHooked = true;

    const origStart = C.startFight.bind(C);
    C.startFight = (a, t, mode = 'fight') => {
      const ret = origStart(a, t, mode);
      if (a?.isPlayer) {
        try { this.joinPlayerFights(a); } catch (e) { w.log('式神參戰失敗', e?.stack || e); }
      }
      return ret;
    };

    const origRecv = C.receiveDamage.bind(C);
    C.receiveDamage = (t, dmg, a, opts = {}) => {
      if (t?.isPlayer && dmg > 0) {
        const f = this.activeFollower(t);
        const entry = f && this.activeEntry(t);
        if (f && entry?.kind === 'guard' && entry.energy > 0 && f.room() === t.room() && !t.mech) {
          dmg = Math.max(1, Math.round(dmg * 0.75));
          entry.energy = Math.max(0, entry.energy - 1);
          if (!t._shikiGuardMsg || nowPulses(w) >= t._shikiGuardMsg + 40) {
            t._shikiGuardMsg = nowPulses(w);
            t.tell(`{CYN}${f.name}張開靈障，替你擋去部分勁力。{NOR}\n`);
          }
        }
      }
      return origRecv(t, dmg, a, opts);
    };

    const origDie = C.die.bind(C);
    C.die = (t, killer) => {
      if (t?.isShikigami) {
        this.followerDown(t);
        return;
      }
      // 式神最後一擊：把戰利算回主人（經驗、任務、擊殺公告與掉落都不搶走）。
      if (killer?.isShikigami && killer.owner && t instanceof Npc && !t.sim && !t.isPlayer) {
        return origDie(t, killer.owner);
      }
      return origDie(t, killer);
    };

    const life = w.d.life;
    if (life && !life.__shikigamiHooked) {
      life.__shikigamiHooked = true;
      const origHB = life.heartBeat.bind(life);
      life.heartBeat = (l) => {
        const ret = origHB(l);
        if (l?.isPlayer) {
          try { this.tickPlayer(l); } catch (e) { w.log('式神回合失敗', e?.stack || e); }
        }
        return ret;
      };
    }
    // 玩家被傳送（goto／teleport／portal）時，上場式神立即跟上，不必等下一次心跳。
    const move = w.d.move;
    if (move && !move.__shikigamiHooked) {
      move.__shikigamiHooked = true;
      const origTeleport = move.teleport.bind(move);
      move.teleport = (l, target, ...args) => {
        const ret = origTeleport(l, target, ...args);
        if (l?.isPlayer) {
          try { this.syncFollowerToPlayer(l); } catch (e) { w.log('式神跟隨失敗', e?.stack || e); }
        }
        return ret;
      };
    }
  },

  syncFollowerToPlayer(p) {
    const f = this.activeFollower(p);
    if (!f || !p.room() || f.room() === p.room() || p.mech) return;
    if (f.isFighting()) this.world.d.combat.stopAll(f);
    this.world.d.move.teleport(f, p.room(), `${f.name}化作一道靈光追了過去。\n`, `${f.name}自靈光中現身，護在${p.name}身側。\n`);
  },

  // ---------- 玩家式神資料 ----------
  ensure(p, { starter = true } = {}) {
    const w = this.world;
    if (!Array.isArray(p.shikigami)) p.shikigami = [];
    if (!Number.isInteger(p.shikigamiActive)) p.shikigamiActive = null;
    if (!Number.isFinite(p.shikigamiCooldown)) p.shikigamiCooldown = 0;
    // 舊存檔／換 world 後，把過期的脈搏冷卻歸零，避免永久卡住。
    if (p.shikigamiCooldown > nowPulses(w) + DOWN_CD + SWITCH_CD) p.shikigamiCooldown = 0;
    if (starter && !p.shikigamiStarter) {
      p.shikigamiStarter = true;
      // 第一次接觸式神系統時領取三張封靈符；已有符的舊角色不重複發。
      if (this.charmCount(p) === 0) this.giveCharms(p, START_CHARMS);
      p._shikiStarterJustGiven = true;
    }
  },

  charmCount(p) {
    return (p.inv || []).filter((o) => o.protoId === SEAL_ITEM).length;
  },

  giveCharms(p, n = 1) {
    const w = this.world;
    if (!w.protos.has(SEAL_ITEM)) this.installRuntime();
    for (let i = 0; i < n; i++) w.clone(SEAL_ITEM).moveTo(p);
  },

  activeEntry(p) {
    if (!p || p.shikigamiActive === null || p.shikigamiActive === undefined) return null;
    return Array.isArray(p.shikigami) ? p.shikigami[p.shikigamiActive] || null : null;
  },

  activeFollower(p) {
    if (!p) return null;
    return (p.followers || []).find((f) => f?.isShikigami && f.owner === p && f.env) || null;
  },

  kindLabel(kind) {
    return KINDS[kind]?.name || KINDS.attack.name;
  },

  classify(npc) {
    const text = `${npc?.protoId || ''} ${npc?.name || ''} ${npc?.proto?.title || ''}`;
    if (npc?.has?.('animal')) return 'attack';
    if (/醫|藥|僧|仙|鶴|鹿|兔|花|蜜|蜂|蝶|鳥|鷹|狐|貓|鯨|龜|蛇|鹿/.test(text)) return 'heal';
    if (/鬼|魂|靈|魅|妖|魔|怨|影|幻|咒|陰|邪|煞|羅剎|夜叉/.test(text)) return 'curse';
    return 'guard';
  },

  // 哪些 NPC 是任務人物（giver／ask／kill 目標）——不可收服。
  questNpcIds() {
    const w = this.world;
    if (this._questIds) return this._questIds;
    const ids = new Set();
    for (const line of w.d.story?.lines?.values?.() || []) {
      if (line.giver) ids.add(line.giver);
      for (const st of line.steps || []) {
        if (st.goal?.npc) ids.add(st.goal.npc);
        if (st.goal?.target) ids.add(st.goal.target);
      }
    }
    this._questIds = ids;
    return ids;
  },

  eligible(p, npc, { quiet = false } = {}) {
    const w = this.world;
    const fail = (msg) => { if (!quiet) p.tell(`{YEL}${msg}{NOR}\n`); return msg; };
    if (!(npc instanceof Npc)) return fail('那不是可以收服的靈怪。');
    if (!npc.env || npc.room() !== p.room()) return fail('牠不在這裡。');
    if (npc.dead) return fail('牠已經倒下了，收服不了。');
    if (npc.isShikigami || npc.isFatima) return fail('那不是野生的靈怪。');
    if (npc.sim) return fail('模擬玩家不是能封進符裡的靈怪。');
    if (npc.has('boss') || npc.rank === 'boss' || npc.has('elite') || npc.rank === 'elite') return fail('這是首領／菁英級的強大存在，封靈符承受不住牠的靈壓。');
    if (npc.master || npc.has('shopkeeper') || npc.shop) return fail('師父與商人不收服。');
    if (npc.has('guard') || npc.has('spar') || npc.has('tower') || npc.has('main')) return fail('這是守衛／試煉／劇情人物，不能收服。');
    if (npc.has('nokill')) return fail('牠沒有敵意，不必收服。');
    if (this.questNpcIds().has(npc.protoId)) return fail('牠牽涉到任務，不能封進式神槽。');
    if (Object.keys(npc.ask || {}).length || npc.title) return fail('牠是有名字有來歷的人物，封靈符鎖不住。');
    const power = w.d.skills.power(p);
    if ((npc.level || 0) > power) return fail(`你的實力（${power}）還壓不住 L${npc.level} 的靈怪，先變強再來。`);
    return null;
  },

  consumeSealCost(p) {
    const w = this.world;
    const charm = (p.inv || []).find((o) => o.protoId === SEAL_ITEM);
    if (charm) {
      charm.moveTo(null);
      return { kind: 'charm', text: '你捏碎一張封靈符' };
    }
    if ((p.neili || 0) >= SEAL_NEILI_COST) {
      p.neili -= SEAL_NEILI_COST;
      return { kind: 'neili', text: `你以 ${SEAL_NEILI_COST} 點內力凌空畫符` };
    }
    if ((p.gold || 0) >= SEAL_GOLD_COST) {
      p.gold -= SEAL_GOLD_COST;
      return { kind: 'gold', text: `你以 ${SEAL_GOLD_COST} 星團幣向晴明買下一張符` };
    }
    return null;
  },

  // ---------- 指令：查看／收服／召喚／收回／放生／購買 ----------
  command(p, arg = '') {
    this.ensure(p);
    const a = String(arg || '').trim();
    if (!a || /^(list|列表|查看|status|狀態|状态)$/i.test(a)) return this.view(p);
    const [sub, ...rest] = a.split(/\s+/);
    const tail = rest.join(' ');
    if (/^(summon|召喚|召唤|上場|上场)$/i.test(sub)) return this.summon(p, tail);
    if (/^(release|放生|釋放|释放|遣散|解除)$/i.test(sub)) return this.release(p, tail);
    if (/^(recall|收回|召回|休息|dismiss|下場|下场)$/i.test(sub)) return this.recall(p);
    if (/^(buy|購買|购买|買|买|領取|领取|符|購符|购符)$/i.test(sub)) return this.buy(p, tail);
    if (/^(seal|收服|封符|封印)$/i.test(sub)) return this.seal(p, tail);
    return this.seal(p, a);
  },

  view(p) {
    const w = this.world;
    const lines = [];
    lines.push(`{HIC}◆ 式神槽（${p.shikigami.length}/${MAX_SLOTS}）◆{NOR}`);
    if (!p.shikigami.length) {
      lines.push('  目前還沒有收服任何式神。到夢境找低階靈怪，用 seal 〈靈怪〉 收服。');
    } else {
      p.shikigami.forEach((entry, i) => {
        const active = p.shikigamiActive === i ? ' {HIG}【上場中】{NOR}' : '';
        lines.push(`  [${i + 1}] ${entry.name}（${entry.protoId}） L${entry.level}・${this.kindLabel(entry.kind)}・靈力 ${entry.energy}/100${active}`);
      });
    }
    lines.push(`封靈符：${this.charmCount(p)} 張　冷卻：${p.shikigamiCooldown > nowPulses(w) ? `${Math.ceil((p.shikigamiCooldown - nowPulses(w)) / 4)} 秒` : '無'}`);
    lines.push('用法：seal 〈靈怪〉（收服）｜shikigami summon 〈名稱或編號〉（召喚上場）｜shikigami recall（收回）｜shikigami release 〈名稱〉（放生）｜shikigami buy（在晴明／張天師附近購買封靈符，200 星團幣）。');
    lines.push('式神只能在非機甲戰鬥中上場；被擊倒或靈力耗盡會自動回到式神槽，不會永久死亡。');
    if (p._shikiStarterJustGiven) {
      p._shikiStarterJustGiven = false;
      lines.push('{HIY}你從晴明那裡領到 3 張封靈符，作為式神契約的見面禮。{NOR}');
    }
    p.tell(lines.join('\n') + '\n');
  },

  seal(p, arg) {
    this.ensure(p);
    p._shikiStarterJustGiven = false;
    const w = this.world;
    const name = String(arg || '').trim();
    if (!name) return p.tell(`{YEL}用法：seal 〈靈怪名字〉（或 shikigami seal 〈靈怪〉）。{NOR}\n`);
    const npc = findLiving(p, name);
    if (!npc) return p.tell(`這裡沒有「${name}」這隻靈怪。\n`);
    if (p.shikigami.length >= MAX_SLOTS) return p.tell('{YEL}式神槽已滿（最多 3 隻）；先用 shikigami release 〈名稱〉放生一隻。{NOR}\n');
    if (p.shikigami.some((e) => e.protoId === npc.protoId)) return p.tell(`{YEL}${npc.name} 已經在你的式神槽裡了。{NOR}\n`);
    if (this.eligible(p, npc)) return;
    const cost = this.consumeSealCost(p);
    if (!cost) {
      return p.tell(`{YEL}你沒有封靈符了；也可以準備 ${SEAL_NEILI_COST} 點內力或 ${SEAL_GOLD_COST} 星團幣代替，或到 w-dream 找晴明購買封靈符。{NOR}\n`);
    }
    const kind = this.classify(npc);
    const entry = {
      protoId: npc.protoId, name: npc.name, level: npc.level, kind,
      energy: 100, capturedAt: nowPulses(w),
    };
    p.shikigami.push(entry);
    w.d.combat.stopAll(npc);
    npc.room()?.broadcast(`${p.name}以封靈符鎮住${npc.name}的靈壓，一道藍光收束入符中。\n`, p);
    w.removeLiving(npc);
    p.tell(`{HIG}封印成功！${npc.name}（L${npc.level}・${this.kindLabel(kind)}）已收服到式神槽（${p.shikigami.length}/${MAX_SLOTS}）。{NOR}\n`);
    p.tell(`{CYN}（${cost.text}；剩餘封靈符 ${this.charmCount(p)} 張。用 shikigami summon ${entry.name} 召喚上場。）{NOR}\n`);
    w.d.login.save(p);
  },

  findEntry(p, word) {
    const list = p.shikigami || [];
    const s = String(word || '').trim();
    if (!s) return { index: -1, entry: null };
    const idx = romanIndex(s);
    if (idx !== null) return { index: idx >= 0 && idx < list.length ? idx : -1, entry: list[idx] || null };
    const lower = s.toLowerCase();
    let i = list.findIndex((e) => e.name === s || e.protoId === s || e.protoId.toLowerCase() === lower);
    if (i < 0) i = list.findIndex((e) => e.name.includes(s) || String(e.protoId).toLowerCase().includes(lower));
    return { index: i, entry: i >= 0 ? list[i] : null };
  },

  summon(p, arg = '') {
    this.ensure(p);
    const w = this.world;
    const a = String(arg || '').trim();
    if (p.mech) return p.tell('{YEL}機甲戰中無法召喚式神；先 disembark 下機甲再來。{NOR}\n');
    if (!p.shikigami.length) return p.tell('你的式神槽是空的，先去夢境收服一隻低階靈怪（seal 〈靈怪〉）。\n');
    if (p.shikigamiActive !== null && p.shikigamiActive !== undefined) {
      const cur = this.activeEntry(p);
      return p.tell(`{YEL}已有式神在場${cur ? `（${cur.name}）` : ''}；先用 shikigami recall 收回，等冷卻結束再切換。{NOR}\n`);
    }
    const left = p.shikigamiCooldown - nowPulses(w);
    if (left > 0) return p.tell(`{YEL}式神還在休養，約 ${Math.ceil(left / 4)} 秒後才能再召喚（4 pulses = 1 秒）。{NOR}\n`);
    let { index, entry } = this.findEntry(p, a || '1');
    if (!entry) {
      if (!a) { index = 0; entry = p.shikigami[0]; }
      else return p.tell(`{YEL}式神槽裡找不到「${a}」。用 shikigami 查看名單。{NOR}\n`);
    }
    if (entry.energy < SUMMON_COST) return p.tell(`{YEL}${entry.name}的靈力不足（${entry.energy}/100），讓牠休息一陣子再召喚。{NOR}\n`);
    if (!Number.isFinite(entry.energy)) entry.energy = 100;
    if (!KINDS[entry.kind]) entry.kind = this.classify(w.protos.get(entry.protoId) || {});
    if (!w.protos.has(entry.protoId)) return p.tell(`{YEL}${entry.name}的式神契約已經模糊了（原型不存在）。{NOR}\n`);
    let npc;
    try { npc = w.clone(entry.protoId); } catch (e) { return p.tell(`{YEL}召喚${entry.name}失敗：${e?.message || e}{NOR}\n`); }
    npc.name = entry.name;
    npc.isShikigami = true;
    npc.owner = p;
    npc.shikigamiKind = entry.kind;
    npc.shikigamiSlot = index;
    npc.leader = p;
    npc.home = null;
    npc.title = '';
    npc.hp = npc.maxHp;
    if (!npc.flags) npc.flags = new Set();
    npc.flags.add('shikigami');
    npc.flags.delete('aggressive');
    npc.flags.delete('nokill');
    npc.moveTo(p.room());
    p.followers.push(npc);
    p.shikigamiActive = index;
    entry.energy = Math.max(0, entry.energy - SUMMON_COST);
    p.shikigamiCooldown = nowPulses(w) + SWITCH_CD;
    p.room()?.broadcast(`{CYN}${p.name}捏訣召喚，${entry.name}自靈光中現身，護在身側。{NOR}\n`, p);
    p.tell(`{HIG}${entry.name}（${this.kindLabel(entry.kind)}）已上場。{NOR}${KINDS[entry.kind]?.desc || ''}（靈力 ${entry.energy}/100；shikigami recall 可收回）\n`);
    w.d.login.save(p);
    this.joinPlayerFights(p);
  },

  recall(p) {
    this.ensure(p);
    const f = this.activeFollower(p);
    if (!f) {
      p.shikigamiActive = null;
      return p.tell('目前沒有式神在場上。\n');
    }
    this.dismiss(p, '主人收回了式神');
    p.shikigamiCooldown = Math.max(p.shikigamiCooldown || 0, nowPulses(this.world) + SWITCH_CD);
    p.tell('你把式神收回式神槽，讓牠稍作休息。\n');
    this.world.d.login.save(p);
  },

  release(p, arg = '') {
    this.ensure(p);
    const w = this.world;
    const a = String(arg || '').trim();
    if (!p.shikigami.length) return p.tell('你的式神槽是空的。\n');
    let { index, entry } = this.findEntry(p, a);
    if (!entry) {
      if (!a && p.shikigami.length === 1) { index = 0; entry = p.shikigami[0]; }
      else return p.tell(`{YEL}找不到式神「${a}」。用法：shikigami release 〈名稱或編號〉。{NOR}\n`);
    }
    if (p.shikigamiActive === index) this.dismiss(p, '放生');
    p.shikigami.splice(index, 1);
    if (p.shikigamiActive !== null) {
      if (p.shikigamiActive === index) p.shikigamiActive = null;
      else if (p.shikigamiActive > index) p.shikigamiActive--;
    }
    p.tell(`你解除了與${entry.name}的式神契約，讓牠回歸山林。\n`);
    w.d.login.save(p);
  },

  buy(p, arg = '') {
    this.ensure(p);
    const w = this.world;
    const n = Math.max(1, Math.min(10, parseInt(String(arg).match(/\d+/)?.[0] || '1', 10)));
    const room = p.room();
    if (!room || room.zone !== 'w-dream') return p.tell('{YEL}封靈符要找晴明或張天師購買；請到 w-dream 的晴明居所（rift-edge）或鐘樓（clock-tower）附近。{NOR}\n');
    const cost = CHARM_PRICE * n;
    if ((p.gold || 0) < cost) return p.tell(`{YEL}星團幣不足：${n} 張封靈符要 ${cost} 星團幣，你只有 ${p.gold || 0}。{NOR}\n`);
    p.gold -= cost;
    this.giveCharms(p, n);
    p.tell(`{HIG}你向晴明買了 ${n} 張封靈符，共花 ${cost} 星團幣；目前持有 ${this.charmCount(p)} 張。{NOR}\n`);
    w.d.login.save(p);
  },

  // ---------- 戰鬥跟隨與支援 ----------
  joinPlayerFights(p) {
    if (!p?.isPlayer || p.mech) return;
    const f = this.activeFollower(p);
    if (!f) return;
    const room = p.room();
    if (!room) return;
    if (f.room() !== room) {
      if (f.isFighting()) return;
      this.world.d.move.teleport(f, room, `${f.name}化作一道靈光追了過去。\n`, `${f.name}自靈光中現身，護在${p.name}身側。\n`);
    }
    for (const t of [...(p.targets || [])]) {
      if (!(t instanceof Npc) || t === f || t.dead || t.unconscious > 0 || t.isShikigami) continue;
      if (t.mech) continue; // 機甲戰不讓式神出手
      if (f.targets.includes(t)) continue;
      this.world.d.combat.startFight(f, t, 'kill');
    }
  },

  tickPlayer(p) {
    if (!p?.isPlayer) return;
    if (!Array.isArray(p.shikigami)) return;
    if (p.shikigamiActive === null || p.shikigamiActive === undefined) return;
    const w = this.world;
    const f = this.activeFollower(p);
    if (!f || f.dead || !f.env) {
      // 上場的式神已不在（例如重登），清掉 active，讓玩家可重新召喚。
      p.shikigamiActive = null;
      return;
    }
    // 式神被打到昏迷（尚未致死）也視同重傷回槽，避免留在原地被反覆擊倒。
    if (f.unconscious > 0 || f.hp <= 0) {
      this.followerDown(f);
      return;
    }
    if (p.mech) {
      this.dismiss(p, '登入機甲，式神暫回式神槽');
      p.tell('{YEL}你登上 MH，式神無法在機甲戰中跟隨，已暫回式神槽。{NOR}\n');
      return;
    }
    const room = p.room();
    if (room && f.room() !== room) {
      if (f.isFighting()) w.d.combat.stopAll(f);
      w.d.move.teleport(f, room, `${f.name}化作一道靈光追了過去。\n`, `${f.name}自靈光中現身，跟在${p.name}身側。\n`);
    }
    const entry = this.activeEntry(p);
    if (!entry) { this.dismiss(p, '式神契約消散'); p.shikigamiActive = null; return; }
    const targets = (p.targets || []).filter((t) => t && t.room() === room && !t.dead && t instanceof Npc && t !== f);
    // 主人沒在打（或只剩玩家對手）就收手。
    if (!targets.length) {
      if (f.isFighting() || f.targets.length) w.d.combat.stopAll(f);
      if (!p.isFighting() && entry.energy < 100) entry.energy = Math.min(100, entry.energy + 1);
      return;
    }
    // 跟隨主人攻擊同一批敵人（非機甲戰）。
    for (const t of targets) {
      if (t.mech) { if (f.targets.includes(t)) w.d.combat.stopFight(f, t); continue; }
      if (!f.targets.includes(t) && !f.isFighting()) w.d.combat.startFight(f, t, 'kill');
    }
    if (entry.energy <= 0) {
      p.tell(`{YEL}${f.name}靈力耗盡，化作靈光回到式神槽休息。{NOR}\n`);
      this.dismiss(p, '靈力耗盡');
      p.shikigamiCooldown = Math.max(p.shikigamiCooldown || 0, nowPulses(w) + DOWN_CD);
      return;
    }
    // 依類型追加支援效果；每回合消耗 1 點靈力。
    const target = targets.find((t) => !t.dead) || null;
    if (entry.kind === 'heal') {
      if (p.hp < p.maxHp) {
        const amt = Math.min(p.maxHp - p.hp, Math.max(1, Math.round(p.maxHp * 0.06)));
        p.hp += amt;
        entry.energy = Math.max(0, entry.energy - 1);
        p.tell(`{HIG}${f.name}吐出一口靈息，替你回復 ${amt} 點氣血。{NOR}\n`);
      }
    } else if (entry.kind === 'guard') {
      // 護盾在 combat.receiveDamage 裡減傷並扣靈力；這裡只維持存在。
    } else if (entry.kind === 'curse') {
      if (target && !target.dead) {
        const amt = Math.max(1, Math.round(target.maxHp * 0.04));
        entry.energy = Math.max(0, entry.energy - 1);
        p.tell(`{MAG}${f.name}低聲誦咒，陰冷靈力纏住${target.name}（-${amt} 氣血）。{NOR}\n`);
        w.d.combat.receiveDamage(target, amt, p);
      }
    } else {
      // attack：式神自己在 combat.round 出手；主人回合時只扣少量靈力。
      entry.energy = Math.max(0, entry.energy - 1);
    }
  },

  dismiss(p, reason = '') {
    const f = this.activeFollower(p);
    if (f) {
      this.world.d.combat.stopAll(f);
      if (f.leader === p) f.leader = null;
      p.followers = (p.followers || []).filter((x) => x !== f);
      f.isShikigami = false;
      f.owner = null;
      this.world.removeLiving(f);
    }
    p.shikigamiActive = null;
    if (reason) p.room()?.broadcast(`${f?.name || '式神'}化作靈光，回到式神槽。\n`, p);
  },

  followerDown(f) {
    const w = this.world;
    const owner = f.owner;
    if (!f || !owner) return;
    if (f.leader === owner) f.leader = null;
    owner.followers = (owner.followers || []).filter((x) => x !== f);
    if (owner.shikigamiActive === f.shikigamiSlot) owner.shikigamiActive = null;
    const entry = owner.shikigami?.find((e) => e.protoId === f.protoId);
    if (entry) entry.energy = Math.max(0, (entry.energy || 0) - 20);
    f.isShikigami = false;
    f.owner = null;
    f.dead = true;
    w.d.combat.stopAll(f);
    w.removeLiving(f);
    owner.shikigamiCooldown = Math.max(owner.shikigamiCooldown || 0, nowPulses(w) + DOWN_CD);
    owner.room()?.broadcast(`${f.name}替${owner.name}擋下致命一擊，化作靈光回到式神槽養傷。\n`, owner);
    owner.tell(`{YEL}${f.name}重傷回到式神槽（不會永久死亡）；約 ${Math.ceil(DOWN_CD / 4)} 秒後可再召喚。{NOR}\n`);
    w.d.login.save(owner);
  },
};

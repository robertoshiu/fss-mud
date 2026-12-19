// FATIMA_D：披露會（法提瑪自己選主）、夥伴行為（跟隨、療傷、戰術分析）、好感度。

import { Npc } from '../entity.js';
import { findIn } from '../parser.js';

export const TEMPLATES = {
  iris: { name: '依絲特', look: '銀白短髮服貼於耳際，紫紅瞳孔清冷如刃，乃摩拉多・卡拜特博士所造的黑騎士專用傑作', nature: '冷靜', lines: ['戰況分析完畢，敵方的破綻在左側。', '主人，同步率已達極限，請出劍。', '即使歷經世代更迭，我仍會記住主人的劍路。'] },
  flora: { name: '烏莉可兒', look: '柔順長髮上別著淡雅小花，眼底流轉著溫柔而堅定的光，乃摩拉多・卡拜特博士的得意之作', nature: '溫柔', lines: ['要不要休息一下？我幫您泡杯熱茶。', '主人受傷的話，我會難過的。', '能和主人並肩看這片究加星團，我就很幸福了。'] },
  sylvia: { name: '敖珂索', look: '深色長髮俐落束起，眼神銳利筆挺，乃巴蘭謝博士親手冠名的名門法提瑪', nature: '嚴厲', lines: ['動作太慢了，主人，這樣可追不上劍聖的背影。', '再練一百遍，否則別想坐進駕駛艙。', '……剛才那一劍，總算配得上騎士之名。'] },
  noel: { name: '靜', look: '清麗靈動的雙眸如星辰閃爍，與破烈人偶相性極佳，總是充滿朝氣地張望四周', nature: '活潑', lines: ['主人主人，那邊有個星團史冊上沒寫過的奇物！', '下次帶我去博斯星的卡斯提波探險好不好？', '今天也要和主人並肩作戰喔！'] },
  ceres: { name: '帕爾提娜', look: '金色長髮編成繁複的宮廷髮辮，舉止高貴典雅，是巴蘭謝博士無瑕級的傳世傑作', nature: '高貴', lines: ['身為我的主人，請時刻注意您的騎士儀態。', '這種程度的敵人，豈敢擋在幻象之前。', '究加太陽星團的歷史，比您想像的還要長遠。'] },
  luna: { name: '阿蕾克托', look: '藍黑色短髮襯著沉靜如霜的容顏，說話輕得像耳語，是幻象騎士團王牌信賴的搭檔', nature: '寡言', lines: ['……嗯，目標已鎖定。', '……主人，在。', '……無論星團何處，我都會保護您。'] },
};

export default {
  init(world) {
    this.world = world;
    this.ceremony = null;
  },

  present(p) {
    const f = p.fatimaNpc;
    return !!(f && f.env && f.room() === p.room());
  },

  spawn(p) {
    if (!p.fatima || p.fatimaNpc || p.ghost) return;
    const w = this.world;
    const t = TEMPLATES[p.fatima.template] || TEMPLATES.iris;
    const npc = new Npc(w, {
      id: null, name: p.fatima.name, ids: ['fatima', '法提瑪', p.fatima.name], gender: 'female', level: 20 + (p.fatima.level || 1) * 5,
      desc: `${t.look}。她是${p.name}的法提瑪，性格${t.nature}。`,
    });
    npc.isFatima = true;
    npc.owner = p;
    npc.leader = p;
    p.followers.push(npc);
    p.fatimaNpc = npc;
    w.livings.add(npc);
    npc.moveTo(p.room());
  },

  despawn(p) {
    const f = p.fatimaNpc;
    if (!f) return;
    p.followers = p.followers.filter((x) => x !== f);
    this.world.removeLiving(f);
    p.fatimaNpc = null;
  },

  onLogin(p) {
    this.spawn(p);
  },
  onLogout(p) {
    this.despawn(p);
  },
  onOwnerDeath(p) {
    this.despawn(p);
  },

  // 傳送後把法提瑪帶到主人身邊
  follow(p) {
    if (!p.fatima || p.ghost) return;
    if (!p.fatimaNpc) return this.spawn(p);
    if (p.fatimaNpc.room() !== p.room()) p.fatimaNpc.moveTo(p.room());
  },

  heartBeat(f) {
    const w = this.world;
    const p = f.owner;
    if (!p || !w.players.has(p.id)) return w.removeLiving(f);
    const data = p.fatima;
    if (f.room() !== p.room()) return;
    data.energy = Math.min(100, (data.energy ?? 100) + 2);
    if (p.isFighting() && !p.mech) {
      if (p.hp < p.maxHp * 0.5 && data.energy >= 25) {
        data.energy -= 25;
        const heal = Math.round(p.maxHp * 0.12 + (data.affinity || 0) + (data.level || 1) * 3);
        p.hp = Math.min(p.maxHp, p.hp + heal);
        p.room().broadcast(`{HIM}${f.name}按住${p.name}的傷口，指尖亮起柔和的光，${p.name}的傷勢好轉了。{NOR}\n`, p);
        p.tell(`{HIM}${f.name}替你緊急處理傷勢，你恢復了 ${heal} 點氣血。{NOR}\n`);
      } else if (w.rng.chance(0.15)) {
        p.tell(`{HIM}${f.name}低聲提醒：「${w.rng.pick(['對方下一招會從右邊來。', '敵人的步伐亂了，就是現在！', '注意距離，別被逼到牆角。'])}」{NOR}\n`);
      }
      return;
    }
    if (w.rng.chance(0.01)) {
      const t = TEMPLATES[data.template] || TEMPLATES.iris;
      f.say(w.rng.pick(t.lines));
    }
  },

  // 法提瑪升級所需經驗：Lv1 → 75、Lv2 → 150、Lv3 → 275……
  expNeed(level) {
    const L = Math.max(1, Number(level) || 1);
    return L * L * 25 + 50;
  },

  gainExp(p, amount) {
    const f = p?.fatima;
    const gain = Math.round(Number(amount));
    if (!f || !Number.isFinite(gain) || gain <= 0) return;
    f.level = Math.max(1, Number(f.level) || 1);
    f.exp = (Number(f.exp) || 0) + gain;
    const maxLv = Math.max(100, this.world.d.leveling?.levelOf?.(p) || 100);
    let up = 0;
    while (f.level < maxLv && f.exp >= this.expNeed(f.level)) {
      f.exp -= this.expNeed(f.level);
      f.level++;
      up++;
    }
    if (up) {
      if (p.fatimaNpc) p.fatimaNpc.level = 20 + f.level * 5;
      p.tell(`{HIM}★ 你的法提瑪「${f.name}」在並肩作戰中完成調律，升至 Lv.${f.level}！{NOR}\n`);
    }
  },

  onKill(p, npc) {
    if (p.fatima && this.present(p)) {
      this.gainExp(p, Math.max(5, (npc?.level || 1) * 2));
      if (this.world.rng.chance(0.2)) p.fatima.affinity = Math.min(100, (p.fatima.affinity || 0) + 1);
    }
  },

  status(p) {
    if (!p.fatima) return p.tell('你沒有法提瑪。達到練氣境界、或主線走到「披露會」時，到王都法提瑪工房參加披露會（attend）。\n');
    const f = p.fatima;
    const t = TEMPLATES[f.template] || TEMPLATES.iris;
    p.tell(`{HIM}你的法提瑪：${f.name}{NOR}
  ${t.look}。性格${t.nature}。
  好感度：${f.affinity}/100　等級：${f.level}（經驗 ${f.exp || 0}/${this.expNeed(f.level)}）　能量：${f.energy ?? 100}/100
  認證碼：${f.code}
  MH 同步率：${Math.round(Math.min(1.5, 1 + f.affinity / 200) * 100)}%（她同乘時）
  ${this.present(p) ? '她就在你身邊。' : '她現在不在你身邊。'}
 共鳴：能量 ${f.energy ?? 100}/100、冷卻 ${Math.max(0, (f.resonanceCd || 0) - this.world.pulses)} pulses；在 MH 上可用 resonance（攻擊共鳴）／resonance guard（代償防禦）／resonance status（詳情）。
 指令：fatima talk（交談）、fatima stay／follow（待命／跟隨）、give 〈物品〉 to fatima（送禮）\n`);
  },

  command(p, arg) {
    if (!p.fatima) return this.status(p);
    const f = p.fatimaNpc;
    const w = this.world;
    if (arg === 'talk' || arg === '交談') {
      if (!this.present(p)) return p.tell('她不在你身邊。\n');
      const t = TEMPLATES[p.fatima.template] || TEMPLATES.iris;
      f.say(w.rng.pick(t.lines));
      const now = w.pulses;
      if (!p.fatima.lastTalk || now - p.fatima.lastTalk > 2400) {
        p.fatima.lastTalk = now;
        p.fatima.affinity = Math.min(100, p.fatima.affinity + 2);
        p.tell(`{HIM}你和${p.fatima.name}聊了一會兒，感覺彼此更親近了。（好感度 ${p.fatima.affinity}）{NOR}\n`);
      }
      return;
    }
    if (arg === 'stay' || arg === '待命') {
      if (!this.present(p)) return p.tell('她不在你身邊。\n');
      p.followers = p.followers.filter((x) => x !== f);
      f.leader = null;
      return f.say('明白，我在這裡等你。');
    }
    if (arg === 'follow' || arg === '跟隨') {
      if (f && !p.followers.includes(f)) {
        p.followers.push(f);
        f.leader = p;
      }
      this.follow(p);
      return f && f.say('是，主人。');
    }
    return this.status(p);
  },

  gift(p, it) {
    if (!this.present(p)) return p.tell('她不在你身邊。\n');
    if (it.has?.('quest')) return p.tell(`${it.name}是重要的任務物品，不能當成禮物送人。\n`);
    const f = p.fatima;
    const gain = it.armor?.slot === 'accessory' ? 8 : it.type === 'food' ? 2 : it.pill ? 3 : 1;
    f.affinity = Math.min(100, f.affinity + gain);
    it.moveTo(null);
    p.fatimaNpc.say(gain >= 5 ? '這是……給我的？謝、謝謝主人。' : '謝謝。');
    p.tell(`{HIM}${f.name}的好感度提升到 ${f.affinity}。{NOR}\n`);
    this.gainExp(p, gain * 10);
  },

  // ---------- 披露會 ----------
  attend(p) {
    const w = this.world;
    const room = p.room();
    if (!room.inv.some((o) => o.has?.('meister'))) return p.tell('披露會只在法提瑪工房、由法提瑪大師主持時舉行。\n');
    if (p.fatima) return p.tell('你已經有法提瑪了。星團法規定一位騎士只能擁有一位法提瑪。\n');
    const quest = w.d.quest.current(p)?.id === 'ceremony';
    if (!quest && p.realm < 1) return p.tell('法提瑪不會選擇連練氣境界都沒達到的人。\n');
    if (!quest && p.fatimaCooldown && w.pulses < p.fatimaCooldown) return p.tell('上一次披露會才剛結束，下一場還要再等一陣子。\n');
    if (!this.ceremony) {
      const keys = Object.keys(TEMPLATES);
      const key = w.rng.pick(keys);
      this.ceremony = { room, key, candidates: new Set() };
      room.broadcast('{HIM}工房的燈光暗了下來，大師輕輕拉開帷幕——一位剛完成調整的法提瑪靜靜地站在光圈中央。{NOR}\n');
      w.callOut(() => this.choose(), w.config.ceremonySec ?? 30);
      w.d.channel.system(`{HIM}【披露會】王都法提瑪工房即將舉行披露會，有意者請在 ${w.config.ceremonySec ?? 30} 秒內前往報名（attend）！{NOR}`);
    }
    if (this.ceremony.candidates.has(p)) return p.tell('你已經報名了，請靜候法提瑪的選擇。\n');
    this.ceremony.candidates.add(p);
    p.act(`${p.name}走上前，在法提瑪面前單膝跪下。\n`, '你走上前，在法提瑪面前單膝跪下，等待她的選擇。\n');
  },

  choose() {
    const w = this.world;
    const c = this.ceremony;
    this.ceremony = null;
    if (!c) return;
    const t = TEMPLATES[c.key];
    const list = [...c.candidates].filter((p) => p.room() === c.room && w.players.has(p.id));
    if (!list.length) return c.room.broadcast(`${t.name}環視空蕩蕩的工房，又閉上了眼睛。\n`);
    const score = (p) => {
      // 玩家屬性合計吃境界加成（NPC 不會來參加披露會，仍用 effAttrs 相容）
      const a = p.effAttrs ? p.effAttrs() : p.attrs;
      return a.str + a.int + a.con + a.dex + a.luck + p.realm * 10 + Math.min(50, p.fame / 10) + w.rng.random() * 30;
    };
    const guaranteed = list.filter((p) => w.d.quest.current(p)?.id === 'ceremony');
    const pool = guaranteed.length ? guaranteed : list;
    const ranked = pool.map((p) => [p, score(p)]).sort((a, b) => b[1] - a[1]);
    let [winner, s] = ranked[0];
    if (!guaranteed.length && !w.rng.chance(Math.max(0.1, Math.min(0.8, (s - 100) / 100)))) winner = null;
    c.room.broadcast(`{HIM}${t.name}睜開眼睛，緩緩走過每一位跪著的人……{NOR}\n`);
    for (const p of list) {
      if (p === winner) continue;
      p.fatimaCooldown = w.pulses + 240 * 30;
      p.tell(`${t.name}在你面前停了一下，又走了過去。她沒有選擇你。\n`);
    }
    if (!winner) return c.room.broadcast(`${t.name}最後回到光圈中央，輕輕搖了搖頭。這一次，她誰也沒有選。\n`);
    const code = Array.from({ length: 4 }, () => w.rng.int(16 ** 4).toString(16).toUpperCase().padStart(4, '0')).join('-');
    winner.fatima = { template: c.key, name: t.name, affinity: 10, level: 1, exp: 0, energy: 100, code };
    c.room.broadcast(`{HIM}${t.name}在${winner.name}面前停下腳步，伸出手：「我選擇您。」認證碼在她的瞳孔裡一閃而逝。{NOR}\n`, winner);
    winner.tell(`{HIM}${t.name}在你面前停下腳步，伸出手：「我選擇您，我的主人。」\n認證碼 ${code} 已經寫入。從今以後，她就是你的法提瑪。{NOR}\n`);
    w.d.channel.system(`{HIM}【披露會】法提瑪「${t.name}」選擇了${winner.name}作為她的主人！{NOR}`);
    this.spawn(winner);
    w.d.quest.onFatima(winner);
    w.d.login.save(winner);
  },
};

export { findIn };

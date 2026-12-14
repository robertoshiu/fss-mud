// SERVICE_D：旅店休息、打工賺錢、補給導航、危險區域標示與攻略流程。

import LODGES from '../content/lodges.js';
import { REALMS } from '../realms.js';
import { MAIN } from '../content/quests.js';
import JOBS from '../content/jobs.js';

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
        if (!p?.level || !(p.flags || []).includes('aggressive') || (p.flags || []).includes('nokill')) continue;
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

  dangerNote(p, room) {
    const lv = this.dangerFor(p, room.id);
    if (!lv) return '';
    const d = this.dangerOf(room.id);
    const power = this.world.d.skills.power(p);
    return lv === 'deadly'
      ? `{HIR}    ⚠ 危險區域：這裡有會主動攻擊的敵人（約 ${d} 級），遠超過你目前的實力（約 ${power}）。快離開！{NOR}\n`
      : `{YEL}    ⚠ 小心：這裡有會主動攻擊的敵人（約 ${d} 級），比你強一些。{NOR}\n`;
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
    const pay = !cost ? '（新手不收錢）' : lodge?.kind === 'temple' ? `捐了 ${cost} 星團幣香油錢，` : lodge ? `付了 ${cost} 星團幣借宿費，` : `付了 ${cost} 星團幣，`;
    room.broadcast(lodge ? `${p.name}到${lodge.place}歇息去了。\n` : `${p.name}吃了頓熱飯，倒頭睡了一覺。\n`, p);
    p.tell(lodge
      ? `{HIG}你${pay}在${lodge.place}用過齋飯、安安穩穩睡了一覺。氣血、精神、內力全滿，肚子也飽了。{NOR}\n`
      : `{HIG}你${pay}吃了一頓熱飯、好好睡了一覺。氣血、精神、內力全滿，肚子也飽了。{NOR}\n`);
    this.world.d.login.sendVitals(p);
  },

  // ---------- 打工 ----------
  jobAt(room) {
    return JOBS[room.id] || null;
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
    ] },
    { max: 25, title: '拜師與王都', lines: [
      '主線會帶你去格利斯王都，把晶片交給法提瑪大師，接著拜師（騎士團、魔導院在王都，太一宗、流雲門在西山）。',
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
    const stage = this.STAGES.find((s) => power <= s.max) || this.STAGES[this.STAGES.length - 1];
    const idx = this.STAGES.indexOf(stage);
    const q = MAIN[p.quests.main.step];
    const realm = REALMS[p.realm]?.name || '';
    let out = `{HIC}◎ 攻略 ◎{NOR}　你的實力約 ${power}（${realm}），目前在「${stage.title}」階段（${idx + 1}/${this.STAGES.length}）。\n`;
    out += stage.lines.map((l) => `  ・${l}`).join('\n') + '\n';
    if (q) out += `{HIY}主線：${q.title}{NOR}——${q.desc}\n`;
    const tips = w.d.guide.next(p).filter((t) => !/^主線「/.test(t));
    if (tips.length) out += `{HIG}現在建議：{NOR}\n${tips.map((t) => `  ・${t}`).join('\n')}\n`;
    const inn = this.nearest(p, 'inn');
    const food = this.nearest(p, 'food');
    out += `{CYN}補給：{NOR}休息 ${inn ? `${inn.room.name}（${inn.dist} 步）` : '附近沒有'}　食物 ${food ? `${food.room.name}（${food.dist} 步）` : '附近沒有'}　（supply 看完整清單）\n`;
    const next = this.STAGES[idx + 1];
    if (next) out += `下一階段：${next.title}（實力約 ${stage.max} 以上）。\n`;
    out += '危險的地方會用紅色標出；自動導航會繞開，非經過不可時會先提醒你。\n';
    p.tell(out);
  },
};

// 俠客古道：左右互搏（hubo）與奇經八脈（meridian）。
// 兩者皆掛在既有玩家／戰鬥／ask 流程上，不修改 zone 原始檔，也不改 quest.js／combat.js 原始檔：
// 由本 daemon 在 init 時對 world 的實例方法做薄包裝，其他 agent 的改動仍照常執行。
import { DIR_NAMES } from '../text.js';
import { getWuxia } from '../wuxia-state.js';

export const HUBO_CHANCE = 0.18;
export const HUBO_ZHOU_ID = 'w-xiake/zhou-botong';
export const HUBO_TOPIC = /左右互搏|雙手互搏|双手互搏|互搏|hubo/i;

// 八脈：依序（任→督→衝→帶→陰維→陽維→陰蹺→陽蹺）花費遞增；
// 不打亂順序，任何一脈都可先打通。消耗潛能＋星團幣，加成落在實際的屬性／內力上限上，
// 因此會直接反映到氣血、精神、內力、傷害、閃避、突破率（根骨＋福緣）。
export const MERIDIANS = [
  {
    id: 'ren', name: '任脈', order: 1,
    aliases: ['ren', '任', '任脈', '任脉'],
    cost: { pot: 20, gold: 300 },
    bonus: { con: 2 },
    effect: '根骨 +2（氣血上限提高）',
    desc: '任脈總任一身之陰，真氣自此匯聚丹田，氣血自旺。',
  },
  {
    id: 'du', name: '督脈', order: 2,
    aliases: ['du', '督', '督脈', '督脉'],
    cost: { pot: 30, gold: 450 },
    bonus: { int: 2 },
    effect: '悟性 +2（精神上限提高、學習更快）',
    desc: '督脈總督一身之陽，循脊而上入腦，神明清朗。',
  },
  {
    id: 'chong', name: '衝脈', order: 3,
    aliases: ['chong', '衝', '冲', '衝脈', '冲脉'],
    cost: { pot: 40, gold: 600 },
    bonus: { neili: 40 },
    effect: '內力上限 +40',
    desc: '衝脈為十二經之海，真氣灌注其中，丹田容納的內力更深厚。',
  },
  {
    id: 'dai', name: '帶脈', order: 4,
    aliases: ['dai', '帶', '带', '帶脈', '带脉'],
    cost: { pot: 50, gold: 750 },
    bonus: { con: 1, luck: 1 },
    effect: '根骨 +1、福緣 +1（氣血與突破率提高）',
    desc: '帶脈束腰一周，如衣帶束身，使真氣不致外散，根骨與福緣俱增。',
  },
  {
    id: 'yinwei', name: '陰維', order: 5,
    aliases: ['yinwei', '陰維', '阴维', '陰維脈', '阴维脉'],
    cost: { pot: 60, gold: 900 },
    bonus: { int: 1, luck: 1 },
    effect: '悟性 +1、福緣 +1（精神與突破率提高）',
    desc: '陰維維絡諸陰，心神沉靜，悟性與福緣在靜定中增長。',
  },
  {
    id: 'yangwei', name: '陽維', order: 6,
    aliases: ['yangwei', '陽維', '阳维', '陽維脈', '阳维脉'],
    cost: { pot: 70, gold: 1050 },
    bonus: { str: 2 },
    effect: '膂力 +2（攻擊與負重提高）',
    desc: '陽維維絡諸陽，氣力貫於四肢百骸，出手沉雄。',
  },
  {
    id: 'yinqiao', name: '陰蹺', order: 7,
    aliases: ['yinqiao', '陰蹺', '阴跷', '陰蹺脈', '阴跷脉'],
    cost: { pot: 80, gold: 1200 },
    bonus: { dex: 2 },
    effect: '身法 +2（閃避、出手與輕功提高）',
    desc: '陰蹺主一身左右之陰，氣行輕靈，身形如風。',
  },
  {
    id: 'yangqiao', name: '陽蹺', order: 8,
    aliases: ['yangqiao', '陽蹺', '阳跷', '陽蹺脈', '阳跷脉'],
    cost: { pot: 90, gold: 1350 },
    bonus: { luck: 2 },
    effect: '福緣 +2（突破率提高）',
    desc: '陽蹺主一身左右之陽，福緣深厚，每每於險中得遇機緣。',
  },
];

const MERIDIAN_ALIASES = new Map();
const MERIDIANS_BY_ID = new Map(MERIDIANS.map((m) => [m.id, m]));
for (const m of MERIDIANS) for (const a of [m.id, m.name, ...(m.aliases || [])]) MERIDIAN_ALIASES.set(String(a).toLowerCase(), m);

export function findMeridian(word) {
  const k = String(word || '').trim().toLowerCase();
  if (!k) return null;
  return MERIDIAN_ALIASES.get(k) || null;
}

const strip = (s) => String(s || '').replace(/\{[A-Z]+\}/g, '');
const isLearned = (s) => !!(s.huboLearned || s.hubo);

export default {
  init(world) {
    this.world = world;
    this.hook();
  },

  hook() {
    const w = this.world;
    const q = w.d.quest;
    if (q && !q.__wuxiaHooked) {
      q.__wuxiaHooked = true;
      const origAsk = q.onAsk.bind(q);
      q.onAsk = (p, npc, topic) => {
        try {
          if (this.onAsk(p, npc, topic)) return true;
        } catch (e) {
          w.log?.('wuxia onAsk error', e?.stack || e);
        }
        return origAsk(p, npc, topic);
      };
    }
    const c = w.d.combat;
    if (c && !c.__wuxiaHooked) {
      c.__wuxiaHooked = true;
      const origRound = c.round.bind(c);
      c.round = (a) => {
        // 只有原本這一回合真的能由玩家出手時才做互搏追擊（昏迷／忙／已無對手不算）。
        const able = !!(a?.isPlayer && a.hubo && !a.mech && a.env && a.unconscious <= 0 && !a.busy && !a.dead
          && Array.isArray(a.targets) && a.targets.some((t) => t?.env && t.room() === a.room() && !t.dead && t.unconscious <= 0));
        const ret = origRound(a);
        if (able) {
          try { this.afterRound(a); } catch (e) { w.log?.('wuxia hubo error', e?.stack || e); }
        }
        return ret;
      };
      const origEndSpar = c.endSpar.bind(c);
      c.endSpar = (npc) => {
        const spar = npc?.spar;
        const p = spar?.player;
        const wasNpcLost = !!(npc && !npc.dead && npc.hp < npc.maxHp * 0.5);
        const wasPlayerLost = !!(p && (p.hp < p.maxHp * 0.5 || p.unconscious > 0));
        const ret = origEndSpar(npc);
        try {
          if (p && wasNpcLost && !wasPlayerLost && this.isZhou(npc)) this.teachHubo(p, 'spar', npc);
        } catch (e) {
          w.log?.('wuxia spar error', e?.stack || e);
        }
        return ret;
      };
    }
  },

  isZhou(npc) {
    return !!npc && (npc.protoId === HUBO_ZHOU_ID || npc.id === HUBO_ZHOU_ID || /周伯通/.test(npc.name || ''));
  },

  // 由 ask 流程呼叫；周伯通傳授左右互搏（不用改 quest.js／zone）。
  onAsk(p, npc, topic) {
    if (!this.isZhou(npc)) return false;
    if (!HUBO_TOPIC.test(String(topic || ''))) return false;
    this.teachHubo(p, 'ask', npc);
    return true;
  },

  // 學會左右互搏：設定持久旗標並存檔；重複詢問只提醒，不重複給任何東西。
  teachHubo(p, source = 'ask', npc = null) {
    const w = this.world;
    const s = getWuxia(p);
    if (s.huboLearned) {
      p.tell('{HIC}周伯通笑道：「左右互搏你早學會啦，左手右手各打各的，別忘了多練！」{NOR}\n');
      return false;
    }
    s.huboLearned = true;
    s.hubo = true;
    const bySpar = source === 'spar';
    if (bySpar) {
      p.tell('\n{HIG}周伯通拍了拍你的肩：「好！你方才雙手分使兩路，已摸到左右互搏的門道。今後戰鬥中，雙手齊出，可多追擊一次！」{NOR}\n');
    } else {
      p.tell('\n{HIG}周伯通眨眨眼，伸出雙手：「左右互搏不難，難的是讓兩隻手各想各的。你看，左手畫圓、右手畫方……行了，你學會了！」{NOR}\n');
      p.tell('{CYN}（已學會「左右互搏」。輸入 {HIW}hubo{NOR}{CYN} 可查看或開關；開啟時戰鬥每回合有 18% 機率額外追擊一次。）{NOR}\n');
    }
    try { w.d.login?.save(p); } catch { /* 存檔失敗不影響學會 */ }
    return true;
  },

  // 由 combat.round 包裝呼叫；18% 機率額外追擊一次，受 rng.chance 控制，不與既有 dex／裝備追擊互斥。
  afterRound(a) {
    if (!a?.isPlayer || !a.hubo || a.mech || a.ghost || a.dead || a.unconscious > 0 || !a.env) return false;
    const w = this.world;
    const room = a.room();
    if (!room) return false;
    const targets = (a.targets || []).filter((t) => t && t.env && t.room() === room && !t.dead && t.unconscious <= 0);
    if (!targets.length) return false;
    if (!w.rng.chance(HUBO_CHANCE)) return false;
    const t = targets[0];
    // 直接再走一次 combat.attack，招式說明換成左右互搏；傷害／命中／招架都走原本戰鬥公式。
    w.d.combat.attack(a, t, {
      tpl: '{HIC}$N雙手分使兩路招式，左右互搏！左手方落，右手的第二路攻勢已緊接而至，直取$n的$l！{NOR}',
    });
    return true;
  },

  // 玩家在桃花島石洞向周伯通切磋勝利時，也教會左右互搏（由 endSpar 包裝呼叫）。
  onSparWin(p, npc) {
    if (!this.isZhou(npc)) return false;
    return this.teachHubo(p, 'spar', npc);
  },

  huboCommand(p, arg = '') {
    const w = this.world;
    const s = getWuxia(p);
    const a = String(arg || '').trim();
    const learned = isLearned(s);
    if (!a || /^(status|查看|狀態|状态|info|help|\?)$/i.test(a)) {
      p.tell(`{HIC}◆ 左右互搏（周伯通）◆{NOR}\n` +
        `  已學會：${learned ? '{HIG}是' : '{YEL}否'}${learned ? '' : '（在桃花島・石洞 ask 周伯通 about 左右互搏，或切磋取勝）'}{NOR}\n` +
        `  目前狀態：${s.hubo ? '{HIG}開啟' : '{YEL}關閉'}{NOR}\n` +
        `  效果：開啟時，戰鬥中每回合有 {HIY}${Math.round(HUBO_CHANCE * 100)}%{NOR} 機率額外追擊一次（左右手各一招）。\n` +
        `  指令：hubo（查看）｜hubo on／off（開／關）｜hubo toggle（切換）。\n`);
      return s.hubo;
    }
    if (/^(learn|學|学|請教|请教)$/i.test(a)) {
      const zhou = p.room()?.livings?.().find((l) => this.isZhou(l));
      if (!zhou) return p.tell('要學左右互搏，得先到桃花島・石洞找周伯通請教（ask 周伯通 about 左右互搏）。\n');
      this.teachHubo(p, 'ask', zhou);
      return true;
    }
    if (/^(on|開|开启|啟用|启|enable|1)$/i.test(a)) {
      if (!learned) { p.tell('{YEL}你還沒學會左右互搏。先到桃花島・石洞 ask 周伯通 about 左右互搏。{NOR}\n'); return false; }
      s.hubo = true; p.tell('{HIG}你運起左右互搏之術，雙手各成一路招式。{NOR}\n'); try { w.d.login?.save(p); } catch { /* ignore */ }
      return true;
    }
    if (/^(off|關|关闭|停用|disable|0)$/i.test(a)) {
      if (!learned) { p.tell('{YEL}你還沒學會左右互搏。{NOR}\n'); return false; }
      s.hubo = false; p.tell('{YEL}你收起左右互搏之術，雙手歸於一路。{NOR}\n'); try { w.d.login?.save(p); } catch { /* ignore */ }
      return false;
    }
    if (/^(toggle|切換|切换|switch)$/i.test(a)) {
      if (!learned) { p.tell('{YEL}你還沒學會左右互搏。{NOR}\n'); return false; }
      s.hubo = !s.hubo; p.tell(s.hubo ? '{HIG}你運起左右互搏之術（開啟）。{NOR}\n' : '{YEL}你收起左右互搏之術（關閉）。{NOR}\n');
      try { w.d.login?.save(p); } catch { /* ignore */ }
      return s.hubo;
    }
    p.tell('{YEL}用法：hubo（查看）｜hubo on／off（開／關）｜hubo toggle。{NOR}\n');
    return s.hubo;
  },

  meridianCommand(p, arg = '') {
    const w = this.world;
    const s = getWuxia(p);
    let a = String(arg || '').trim();
    let sub = '';
    let rest = a;
    if (a) {
      const first = a.split(/\s+/)[0];
      if (/^(open|打通|開通|开通|unlock|chong|chongxue)$/i.test(first)) {
        sub = 'open';
        rest = a.split(/\s+/).slice(1).join(' ').trim();
        if (/^chongxue$/i.test(first) && /^open\s+/i.test(rest)) rest = rest.replace(/^open\s+/i, '').trim();
      } else if (/^(list|status|查看|狀態|状态|info|help|\?)$/i.test(first)) {
        sub = 'list';
      } else if (findMeridian(a)) {
        // 例如 chongxue 任脈、meridian 任脈（直接接名稱）
        sub = 'open';
        rest = a;
      } else if (/^(chongxue|經脈|经脉)$/i.test(first)) {
        sub = 'list';
      } else {
        sub = 'open'; // unknown → 打出找不到
        rest = a;
      }
    }
    if (sub === 'open') {
      if (!rest) return this.listMeridians(p);
      return this.openMeridian(p, rest);
    }
    return this.listMeridians(p);
  },

  listMeridians(p) {
    const s = getWuxia(p);
    const opened = MERIDIANS.filter((m) => s.meridians[m.id]);
    const lines = ['{HIC}◆ 奇經八脈 ◆{NOR}', `  已打通 ${opened.length}/${MERIDIANS.length} 條；每條永久加成，重複打通不會再扣資源。`];
    for (const m of MERIDIANS) {
      const on = !!s.meridians[m.id];
      lines.push(`  ${on ? '{HIG}[已通]' : '{CYN}[未通]'}${m.order}. ${m.name}${on ? '' : `（潛能 ${m.cost.pot}、星團幣 ${m.cost.gold}）`}{NOR} — ${m.effect}`);
    }
    lines.push('  {CYN}指令：meridian open <經脈>（或 chongxue <經脈>）；例：meridian open 任脈、chongxue 督脈。{NOR}');
    p.tell(lines.join('\n') + '\n');
    return opened.length;
  },

  openMeridian(p, word) {
    const w = this.world;
    const s = getWuxia(p);
    const m = findMeridian(word);
    if (!m) {
      p.tell(`{YEL}找不到經脈「${word}」。可打通：${MERIDIANS.map((x) => x.name).join('、')}。{NOR}\n`);
      return false;
    }
    if (s.meridians[m.id]) {
      p.tell(`{YEL}${m.name}早已打通，真氣流轉無礙，不需再花資源。{NOR}\n`);
      return false;
    }
    const pot = Math.max(0, Number(p.pot) || 0);
    const gold = Math.max(0, Number(p.gold) || 0);
    if (pot < m.cost.pot || gold < m.cost.gold) {
      const lacks = [];
      if (pot < m.cost.pot) lacks.push(`潛能 ${m.cost.pot - pot}`);
      if (gold < m.cost.gold) lacks.push(`星團幣 ${m.cost.gold - gold}`);
      p.tell(`{YEL}打通${m.name}需要潛能 ${m.cost.pot}、星團幣 ${m.cost.gold}；你還缺：${lacks.join('、')}。{NOR}\n`);
      return false;
    }
    const beforeHp = p.maxHp, beforeJing = p.maxJing, beforeNeili = p.maxNeili;
    p.pot = pot - m.cost.pot;
    p.gold = gold - m.cost.gold;
    s.meridians[m.id] = true;
    for (const [k, v] of Object.entries(m.bonus)) {
      if (k === 'neili') {
        p.maxNeiliBase = (p.maxNeiliBase || 0) + v;
      } else {
        p.attrs[k] = (p.attrs[k] ?? 20) + v;
      }
    }
    // 氣血／精神／內力上限的提升立刻補滿差額（不憑空多補，只是不讓新上限反而空著）。
    p.hp = Math.min(p.maxHp, (p.hp || 0) + Math.max(0, p.maxHp - beforeHp));
    p.jing = Math.min(p.maxJing, (p.jing || 0) + Math.max(0, p.maxJing - beforeJing));
    p.neili = Math.min(p.maxNeili, (p.neili || 0) + Math.max(0, p.maxNeili - beforeNeili));
    p.tell(`\n{HIG}你引真氣循行${m.name}，衝開一處滯澀的關竅！{NOR}\n  ${m.desc}\n  {HIC}永久加成：${m.effect}。{NOR}\n  {CYN}花費：潛能 ${m.cost.pot}、星團幣 ${m.cost.gold}（已打通 ${Object.keys(s.meridians).filter((k) => MERIDIANS_BY_ID.has(k)).length}/${MERIDIANS.length}）。{NOR}\n`);
    try { w.d.login?.save(p); } catch { /* ignore */ }
    return true;
  },

  // 純顯示用：目前八脈加成摘要（測試與 UI 可用）。
  meridianSummary(p) {
    const s = getWuxia(p);
    const out = [];
    for (const m of MERIDIANS) if (s.meridians[m.id]) out.push(`${m.name}：${m.effect}`);
    return out;
  },
};

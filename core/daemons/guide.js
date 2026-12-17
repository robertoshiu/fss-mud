// GUIDE_D：新手引導。重要時機第一次發生時跳出一句提示（每種只出現一次，set hints off 可關），
// 以及 next 指令的「下一步做什麼」建議。

import { REALMS } from '../realms.js';
import { MAIN } from '../content/quests.js';
import { AREAS } from '../content/atlas.js';

const HINTS = {
  firstFight: '戰鬥開始了。打不過就 flee 逃跑，對方蓄力時用 defend 防禦；學了門派武功後可以用 perform 放絕招。網頁版下方會換成戰鬥按鈕。',
  lowHp: '你的氣血不多了！可以 flee 逃跑、exert recover 用內力療傷、或 eat salve 吃金創藥。到旅店、神殿或異界入口 rest 可以一次補滿（travel 旅店）。設定 set wimpy 30，血量低於三成時會自動逃跑。',
  firstKill: '打倒怪物了！用 loot 拿走屍體上的東西（set autoloot on 會自動拿）。名字有顏色的裝備帶有特殊屬性：綠色精良、藍色稀有、金色傳說。',
  hungry: '肚子餓或口渴時會一直掉血。用 eat 吃東西、drink 喝水；溪邊、湖邊、渡口可以 fill 把水袋裝滿。不知道去哪補給就輸入 supply，或 travel 旅店（休息一次會吃飽喝足）。',
  pot: '你累積了一些潛能，可以拿來學武功了：到星墜村的練武場 learn trainer sword 10（基本劍法學 10 次）。武功越高，打怪越輕鬆。',
  breakthrough: '你的經驗已經夠突破到「練氣」境界了！先 dazuo 打坐把內力上限練到 100，再輸入 breakthrough。境界越高，氣血越多，也能穿更好的裝備。',
  family: '拜師之後，用 skills 〈師父〉 看他能教什麼，learn 學門派武功，再用 enable 激發（例如 enable sword starlight-sword）才會生效。',
  capital: '這裡是格利斯王都。不知道路的話，輸入 travel 看地標清單，travel 〈地標〉 會自動帶你過去。',
  gear: '你拿到了一件帶特殊屬性的裝備！look 它可以看詳細數值。到兵器鋪或防具鋪可以用 enhance 強化。',
  heavy: '你的背包快裝不下了。賣掉用不到的東西（當鋪 sell），或到錢莊用 store 寄存。',
  gate: '萬界星門通往九個異界，每個都有自己的劇情線。輸入 portal 看清單（含建議等級），stories 看劇情進度。大廳的帳房艾洛是錢莊分號，也收懸賞委託。',
};

export default {
  init(world) {
    this.world = world;
  },

  hint(p, key) {
    if (!p?.isPlayer || p.settings?.hints === false) return;
    p.hintsSeen ||= [];
    if (p.hintsSeen.includes(key) || !HINTS[key]) return;
    p.hintsSeen.push(key);
    p.tell(`{HIG}【提示】${HINTS[key]}{NOR}\n`);
  },

  // next 指令：依目前狀況給一到三個建議
  next(p) {
    const w = this.world;
    const tips = [];
    const power = w.d.skills.power(p);
    if (p.ghost) return ['沿著虛數迴廊往北走，到「復生之門」輸入 out 就能復活。'];
    if (p.hp < p.maxHp * 0.4) tips.push('氣血偏低：先休息一下，或 exert recover 療傷、eat salve 吃藥。');
    if (p.food < p.maxFood * 0.2) tips.push('你餓了：eat 吃點東西（雜貨鋪、酒館都買得到）。');
    if (p.water < p.maxWater * 0.2) tips.push('你渴了：drink 喝水，或到井邊、溪邊 fill 水袋。');
    const q = MAIN[p.quests.main.step];
    if (q) tips.push(`主線「${q.title}」：${q.desc}（travel quest 自動前往）`);
    else {
      const story = w.d.story?.active(p)[0];
      if (story) {
        const [line, st] = story;
        tips.push(`劇情「${line.title}」：${line.steps[st.step]?.desc}`);
      }
    }
    if (!(p.sectList?.().length || p.family) && p.exp >= 300) tips.push('還沒拜師：到王都騎士團、魔導院，或西門外的太一宗、流雲門找師父 bai；各異界都有多個當地門派，不同區域可以同時拜師，苦境武林／俠客古道／風雲城各可多拜一位（help family）。');
    if (p.pot >= 30 && tips.length < 3) tips.push(`你有 ${p.pot} 點潛能可以學武功（技能上限 ${w.d.skills.cap(p)} 級），去找師父 learn 吧。`);
    const next = REALMS[p.realm + 1];
    if (next && p.exp >= next.exp && tips.length < 3) tips.push(`經驗已夠突破到「${next.name}」：內力上限需要 ${next.neili}（目前 ${p.maxNeili}）${next.item ? `，還要準備突破材料` : ''}，然後 breakthrough。`);
    if (tips.length < 3) {
      const spot = this.trainingSpot(p, power);
      if (spot) tips.push(spot);
    }
    return tips.slice(0, 3);
  },

  // 依實力推薦練功地點：主線走到異界篇之後（或實力 25 以上），優先推薦劇情還沒完成的異界
  trainingSpot(p, power) {
    const w = this.world;
    const range = (txt) => (String(txt).match(/\d+/g) || []).map(Number);
    const fits = (txt, slack = 0) => {
      const [lo, hi] = range(txt);
      return lo !== undefined && power >= lo - slack && power <= (hi ?? lo) + slack;
    };
    const gap = (t) => {
      const [lo, hi] = range(t);
      return Math.abs((lo + (hi ?? lo)) / 2 - power);
    };
    const done = new Set(p.quests.linesDone || []);
    const active = new Set(Object.keys(p.quests.lines || {}));
    const worlds = w.d.nav?.worlds() || [];
    const allLines = [...(w.d.story?.lines.values() || [])];
    const wantWorld = power >= 25 || p.quests.main.step >= MAIN.findIndex((q) => q.id === 'portal');
    if (wantWorld) {
      const pickWorld = worlds
        .filter((x) => fits(x.levels))
        .map((x) => ({
          x,
          // 同一個異界可能有好幾條劇情：挑第一條還沒走過、實力也夠的
          line: allLines.find((l) => l.zone === x.zone && !done.has(l.id) && !active.has(l.id) && power >= (l.min ?? 0) && (!l.levels || fits(l.levels, 10))),
        }))
        .filter(({ line }) => line)
        // 等級區間的中點最接近目前實力的優先
        .sort((a, b) => gap(a.x.levels) - gap(b.x.levels))[0];
      if (pickWorld) {
        const { x, line } = pickWorld;
        return `以你目前的實力（約 ${power}），可以去異界「${x.name.replace(/^異界・/, '')}」：到萬界星門輸入 portal ${x.key}，那裡的劇情線「${line.title}」你還沒走過。`;
      }
    }
    const home = AREAS.filter((a) => (a.zone !== 'village' || power < 10) && fits(a.levels)).sort((a, b) => gap(a.levels) - gap(b.levels))[0];
    const z = home && w.zones.get(home.zone);
    if (z) return z.id === 'village' ? `以你目前的實力（約 ${power}），先在星墜村附近練練：村東的野豬、墜落地點的晶化野獸，再到練武場 learn trainer 學基本功。` : `以你目前的實力（約 ${power}），適合去「${z.name}」練功：${home.how}。`;
    const any = wantWorld && worlds.find((x) => fits(x.levels, 10));
    if (any) return `以你目前的實力（約 ${power}），可以去異界「${any.name.replace(/^異界・/, '')}」練功（萬界星門 portal ${any.key}）。`;
    return null;
  },
};

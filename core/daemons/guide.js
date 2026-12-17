// GUIDE_D：新手引導。重要時機第一次發生時跳出一句提示（每種只出現一次，set hints off 可關），
// 以及 next 指令的「下一步做什麼」建議。

import { REALMS } from '../realms.js';
import { MAIN } from '../content/quests.js';
import { AREAS } from '../content/atlas.js';

export const HINTS = {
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
  features: '【系統總覽】原版復刻系統已陸續開放：押鏢、式神、六扇門緝捕、開鎖、兵器譜、MH 改裝、Fatima 共鳴、KOK 二轉／附魔／陣法、左右互搏／經脈等。輸入 features（或 功能／系統總覽）看依你實力已解鎖／未解鎖的入口與 travel 地點；help guide 看攻略總覽。',
  duel: '檢定戰／公證決鬥：對有 spar 的人物可用 duel（或 fight）切磋；劇情 duel 採壓制功力，打掉對方半數氣血即過關，不必擊殺真身；survive 則撐過指定回合。',
  sectContrib: '師門貢獻可用於兌換：本派秘笈 12、信物 8、彗星碎晶 6、專屬稱號 30；二階掌門需師門貢獻 20、經驗 5000。輸入 contribute 看用途與兌換，ask 師父 about 任務 接師門任務。',
  forge: '裝備強化：到王都鐵匠鋪、防具鋪或各異界鑄兵師，輸入 enhance 〈裝備〉，最多 +10；+4 以上需彗星碎晶。',
  escort: '押鏢：到福威鏢局（travel 福威鏢局）輸入 escort 接鏢，三條路線各有劫鏢波次；完成可領賞，冷卻 1200 pulses。',
  hubo: '左右互搏：到百花谷（travel 百花谷）找周伯通 ask 周伯通 about 左右互搏，再用 hubo 學習；學會後有 18% 追擊。',
  meridian: '奇經八脈：輸入 meridian 看八脈進度，chongxue 用潛能與星團幣打通，增加五維／內力上限。',
  shikigami: '式神：到平安京（travel 平安京）用 seal／收服 收服式神（最多 3 隻），shikigami 查看與召喚；參戰式神有強攻／護盾／治療／咒縛。',
  track: '六扇門緝捕：到天朝京城六扇門衙門（travel 六扇門衙門）輸入 track 接海捕文書，依 3 條線索追查江洋大盜，回報領賞。',
  treasure: '開鎖：到遺跡、沉沒王宮、鎖妖塔等地的寶箱，用 search 搜尋、disarm 拆陷阱、picklock 開鎖；盜賊與工具可加成。',
  jobtree: 'KOK 二轉職業樹：Lv120+ 到坦格拉美亞紅石城（travel 紅石城）輸入 jobtree 選二轉職業（4 基礎→12 進階）並取得被動。',
  enchant: '武器附魔：KOK 紅石城輸入 enchant，可附火／冰／雷／聖光（1200 星團幣＋碎晶）。',
  refit: 'MH 改裝：在機庫搭乘 MH 後輸入 refit／tuneup，引擎、裝甲、光劍各 3 階，永久保留。',
  formation: '陣法合招：組隊後輸入 formation，可佈天罡伏神陣（2–3 人）或三先天合招，對 Boss 有加成。',
  resonance: 'Fatima 同步共鳴：搭 MH、法提瑪在身邊、同步率 ≥90%、能量 ≥30 時輸入 resonance（或 resonance guard 代償防禦）。',
  ranking: '百曉生兵器譜：輸入 ranking（兵器譜／實力榜）看線上玩家＋168 模擬玩家的實力排名；前十有稱號。',
  gulong: '古龍線：到風雲城（travel 風雲閣／天機閣）找天機老人、李尋歡、陸小鳳、西門吹雪、葉孤城、上官金虹、荊無命、花滿樓、阿飛、孫小紅；主線「王圖一夢」可從天機老人開始。',
  poem: '詩號：look 或 look 〈人物〉 會顯示人物的詩號（天機老人、李尋歡、陸小鳳、西門吹雪、葉孤城等）；poems 系統已實作，人物介紹與詩號一併收錄。',
  mine: '開採／採集 mine／gather：規劃中／尚未開放；目前鍛造強化可用 enhance（王都鐵匠鋪、防具鋪或各異界鑄兵師）。',
  planned: '以下系統規劃中／尚未開放：科舉 exam、煉丹 alchemy、入魔／開光、祈禱 pray、建城 build、晉升 promote、化身 avatar、雅藝 play、正邪值等；features 會標示「規劃中」，目前請先體驗已解鎖系統。',
  exam: '科舉 exam：規劃中／尚未開放。目前可先看 features 的已解鎖系統。',
  alchemy: '煉丹 alchemy：規劃中／尚未開放。目前可先看 features 的已解鎖系統。',
  kaiguang: '開光 kaiguang：規劃中／尚未開放；目前可先看 features 的已解鎖系統。',
  demonize: '入魔 demonize：規劃中／尚未開放；目前可先看 features 的已解鎖系統。',
  pray: '祈禱 pray：規劃中／尚未開放；目前可先看 features 的已解鎖系統。',
  build: '建城 build：規劃中／尚未開放；目前可先看 features 的已解鎖系統。',
  promote: '晉升 promote：規劃中／尚未開放；目前可先看 features 的已解鎖系統。',
  avatar: '化身 avatar：規劃中／尚未開放；目前可先看 features 的已解鎖系統。',
  play: '雅藝 play：規劃中／尚未開放；目前可先看 features 的已解鎖系統。',
  arts: '雅藝／琴棋書畫：規劃中／尚未開放；目前可先看 features 的已解鎖系統。',
  alignment: '正邪值：規劃中／尚未開放；目前可先看 features 的已解鎖系統。',
};

// v83：原版復刻系統總覽（依玩家 power 解鎖；planned 者誠實標示未開放）
const FEATURES = [
  { id: 'poem', name: '詩號 poem', min: 1, travel: '風雲閣', where: '各地人物（look 人物）', command: 'look 〈人物〉', desc: '人物詩號收錄於 poems.js；look 或 look 人物可看到角色詩號與介紹。' },
  { id: 'duel', name: '檢定戰與公證決鬥', min: 10, travel: '探花詩台', where: '各地 spar 人物（探花詩台、萬梅山莊等）', command: 'duel 〈對手〉（或 fight）', desc: '和 spar 人物切磋檢定；劇情 duel 壓制功力後打掉半數氣血即可過關，非擊殺真身。' },
  { id: 'sect', name: '師門與師門貢獻', min: 20, travel: '王都', where: '王都練武場／各異界師門', command: 'bai 〈師父〉；contribute；ask 師父 about 任務', desc: '拜師學藝、師門任務、師門貢獻兌換秘笈／信物／碎晶／稱號，二階掌門需貢獻 20＋經驗 5000。' },
  { id: 'forge', name: '裝備強化 enhance', min: 20, travel: '王都', where: '王都鐵匠鋪／防具鋪、各異界鑄兵師', command: 'enhance 〈裝備〉', desc: '最多 +10；武器每級傷害 +6%，防具每級護甲 +1；+4 以上需彗星碎晶。' },
  { id: 'meridian', name: '奇經八脈 meridian', min: 30, travel: '王都', where: '隨處可輸入（建議先有內力基礎）', command: 'meridian；chongxue 〈脈〉', desc: '八脈逐步打通，增加五維與內力上限，永久保留。' },
  { id: 'escort', name: '押鏢 escort', min: 40, travel: '福威鏢局', where: '福威鏢局・揚州分號', command: 'escort（接鏢／查看／回報）', desc: '襄陽／蘇州／京師三路線，劫鏢波次；完成有賞，冷卻 1200 pulses。' },
  { id: 'hubo', name: '左右互搏 hubo', min: 45, travel: '百花谷', where: '俠客古道・百花谷', command: 'hubo；ask 周伯通 about 左右互搏', desc: '向周伯通學習；學成後 18% 機率追擊，每次攻擊多補一刀。' },
  { id: 'shikigami', name: '式神 shikigami', min: 60, travel: '平安京', where: '異想世界・平安京一帶', command: 'seal／收服；shikigami', desc: '收服最多 3 隻式神、召喚 1 隻參戰（強攻／護盾／治療／咒縛）。' },
  { id: 'track', name: '六扇門緝捕 track', min: 90, travel: '六扇門衙門', where: '東方故事・六扇門衙門', command: 'track；track status／track go／track report', desc: '接海捕文書→3 條線索→江洋大盜→回報領賞；完成冷卻 1200 pulses。' },
  { id: 'treasure', name: '開鎖 search／picklock', min: 100, travel: '星核之間', where: '遺跡、沉沒王宮、鎖妖塔等寶箱', command: 'search；disarm；picklock', desc: '六個一次性寶箱，普通鎖／機關鎖／陷阱箱；盜賊與工具加成，失敗會受傷。' },
  { id: 'jobtree', name: 'KOK 二轉職業樹', min: 120, travel: '紅石城', where: '坦格拉美亞・紅石城', command: 'jobtree', desc: '4 基礎→12 進階職業，選職後取得二轉被動；限 w-kok 進行。' },
  { id: 'enchant', name: '武器附魔 enchant', min: 120, travel: '紅石城', where: '坦格拉美亞・紅石城', command: 'enchant 〈屬性〉', desc: '火／冰／雷／聖光四種元素附魔，1200 星團幣＋碎晶。' },
  { id: 'refit', name: 'MH 改裝 refit', min: 150, travel: '機庫', where: '王都騎士團機庫／各機庫', command: 'refit（engine／armor／sword）', desc: '引擎／裝甲／光劍各 3 階，花費星團幣與彗星碎晶／核晶，永久保留。' },
  { id: 'formation', name: '陣法合招 formation', min: 170, travel: '王都', where: '組隊後隨處可用', command: 'formation', desc: '天罡伏神陣／三先天合招（2–3 人），減傷、定時合招、對 Boss 加成。' },
  { id: 'resonance', name: 'Fatima 同步共鳴 resonance', min: 180, travel: '機庫', where: '機庫（搭 MH、法提瑪在身邊）', command: 'resonance；resonance guard', desc: '同步率 ≥90%、能量 ≥30：攻擊共鳴必中增傷，或代償防禦擋致命傷。' },
  { id: 'gulong', name: '古龍線人物與紫禁之巔', min: 250, travel: '天機閣', where: '風雲城・天機閣／風雲閣／萬梅山莊', command: 'ask 天機老人 about 紫禁之巔；stories', desc: '天機老人、李尋歡、陸小鳳、西門吹雪、葉孤城、上官金虹、荊無命、花滿樓、阿飛、孫小紅。' },
  { id: 'ranking', name: '百曉生兵器譜 ranking', min: 250, travel: '風雲閣', where: '風雲城・風雲閣（隨處可查）', command: 'ranking（兵器譜／實力榜）', desc: '線上玩家＋168 模擬玩家實力排行；前十名取得兵器譜稱號。' },
];
const PLANNED_FEATURES = [
  { id: 'exam', name: '科舉 exam' }, { id: 'alchemy', name: '煉丹 alchemy' },
  { id: 'kaiguang', name: '開光 kaiguang' }, { id: 'demonize', name: '入魔 demonize' },
  { id: 'pray', name: '祈禱 pray' }, { id: 'build', name: '建城 build' },
  { id: 'promote', name: '晉升 promote' }, { id: 'avatar', name: '化身 avatar' },
  { id: 'play', name: '雅藝 play' }, { id: 'alignment', name: '正邪值 alignment' },
  { id: 'arts', name: '雅藝／琴棋書畫 arts' }, { id: 'mine', name: '開採／採集 mine／gather' },
];

const FEATURE_RULES = [
  ['features', () => true],
  ['duel', ({ power, hasSpar, hasDuelGoal }) => power >= 10 || hasSpar || hasDuelGoal],
  ['forge', ({ power }) => power >= 20],
  ['sectContrib', ({ power, contrib, hasSect }) => contrib >= 12 || (power >= 20 && hasSect)],
  ['meridian', ({ power }) => power >= 30],
  ['escort', ({ power }) => power >= 40],
  ['hubo', ({ power, room }) => power >= 45 || room?.id === 'w-xiake/peach-cave'],
  ['shikigami', ({ power }) => power >= 60],
  ['track', ({ power }) => power >= 90],
  ['treasure', ({ power }) => power >= 100],
  ['jobtree', ({ power }) => power >= 120],
  ['enchant', ({ power }) => power >= 120],
  ['refit', ({ power, hasMech }) => power >= 150 || hasMech],
  ['formation', ({ power }) => power >= 170],
  ['resonance', ({ power, hasFatima }) => power >= 180 || (hasFatima && power >= 60)],
  ['ranking', ({ power }) => power >= 250],
  ['gulong', ({ power }) => power >= 250],
  ['poem', ({ hasPoem }) => hasPoem],
];

export default {
  init(world) {
    this.world = world;
  },
  hints: HINTS,
  HINTS,
  featureData: FEATURES,
  plannedFeatures: PLANNED_FEATURES,

  hint(p, key) {
    if (!p?.isPlayer || p.settings?.hints === false) return;
    p.hintsSeen ||= [];
    if (p.hintsSeen.includes(key) || !HINTS[key]) return;
    p.hintsSeen.push(key);
    p.tell(`{HIG}【提示】${HINTS[key]}{NOR}\n`);
  },

  // next 指令（v83）：固定三項——① 主線下一步 ② 最適合等級的未解支線 ③ 下一個可解鎖／未體驗的原版復刻系統
  next(p) {
    const w = this.world;
    const power = w.d.skills.power(p);
    if (p.ghost) return ['沿著虛數迴廊往北走，到「復生之門」輸入 out 就能復活。'];
    const tips = [];
    const q = MAIN[p.quests.main.step];
    if (q) tips.push(`① 主線下一步「${q.title}」：${q.desc}（travel quest 自動前往）`);
    else {
      const story = w.d.story?.active(p)[0];
      if (story) {
        const [line, st] = story;
        tips.push(`① 主線／劇情下一步「${line.title}」：${line.steps[st.step]?.desc || ''}`);
      } else tips.push('① 主線下一步：主線已走完，可挑戰星辰試煉塔或完成各地劇情（stories）。');
    }
    const line = this.bestSideStory(p, power);
    if (line) {
      const key = w.d.nav?.worlds?.().find((x) => x.zone === line.zone)?.key;
      const here = p.room()?.zone;
      const roomId = line.giver ? w.d.nav?.spawnRoomOf?.(line.giver) : null;
      const room = roomId ? w.room(roomId) : null;
      const portal = key && here !== line.zone ? `先 portal ${key}，再` : '';
      tips.push(`② 推薦支線《${line.title}》（${w.d.story?.levelsOf?.(line) || line.levels || '?'}）：${w.d.story?.startHint?.(line) || ''}${portal ? `；${portal}` : ''}${room ? ` travel ${room.name}` : ''}`);
    } else {
      const spot = this.trainingSpot(p, power);
      tips.push(`② ${spot || '目前沒有符合等級的未接支線，先練功或輸入 stories 查看劇情。'}`);
    }
    const feat = this.nextFeature(p, power);
    if (feat) tips.push(`③ 原版復刻系統：${feat.name}（${feat.unlocked ? '已解鎖' : `Lv${feat.min}+ 解鎖`}）— ${feat.command}${feat.travel ? `；travel ${feat.travel}` : ''}。輸入 features 看全部。`);
    else tips.push('③ 原版復刻系統：全部已看過，輸入 features 複習。');
    return tips.slice(0, 3);
  },

  // 依等級／進度挑最適合的未解支線：min 門檻先過濾，再取等級區間最接近者。
  bestSideStory(p, power) {
    const w = this.world;
    const list = w.d.story?.available?.(p, true) || [];
    const done = new Set(p.quests.linesDone || []);
    const active = new Set(Object.keys(p.quests.lines || {}));
    const cand = list.filter(({ line, locked }) => !locked && line && !done.has(line.id) && !active.has(line.id)
      && power >= (Number(line.min) || 0) - 5);
    if (!cand.length) return null;
    const score = ({ line }) => {
      const nums = (String(line.levels || '').match(/\d+/g) || []).map(Number);
      const lo = Number(line.min) || nums[0] || 0;
      const hi = nums.length ? nums[nums.length - 1] : lo + 20;
      const target = power < lo ? lo : power > hi ? hi : power;
      return Math.abs(target - power) + (power < lo ? 30 : 0) + Math.abs(lo - power) * 0.15;
    };
    return cand.sort((a, b) => score(a) - score(b) || (Number(a.line.min) || 0) - (Number(b.line.min) || 0))[0].line;
  },

  // 下一個可解鎖／尚未體驗的原版復刻系統
  nextFeature(p, power = null) {
    const pw = power == null ? this.world.d.skills.power(p) : power;
    const list = this.featureList(p).filter((f) => f.implemented);
    // 優先推薦「剛解鎖、最接近目前實力」的系統（Lv60→式神、Lv100→開鎖、Lv150→改裝、Lv250→古龍）
    const unlocked = list.filter((f) => f.unlocked).sort((a, b) => b.min - a.min);
    if (unlocked.length) return unlocked.find((f) => !f.seen) || unlocked[0];
    const locked = list.filter((f) => !f.unlocked).sort((a, b) => a.min - b.min);
    if (locked.length) return locked[0];
    return list.sort((a, b) => a.min - b.min)[0] || null;
  },

  featureEvidence(p, id) {
    switch (id) {
      case 'sect': return !!(p.sectList?.().length || p.family);
      case 'meridian': return !!(p.meridians && Object.keys(p.meridians).length);
      case 'escort': return !!(p.escortDone || p.escort?.done);
      case 'hubo': return !!(p.huboLearned || p.hubo?.learned);
      case 'shikigami': return !!(p.shikigami?.length || p.shikigamiOwned?.length);
      case 'track': return !!(p.trackDone || p.track?.done);
      case 'jobtree': return !!p.advClass;
      case 'refit': return !!(p.mhTune && Object.keys(p.mhTune).length);
      case 'resonance': return !!p.fatima;
      case 'ranking': return !!p.rankingTitle;
      default: return false;
    }
  },

  featureList(p) {
    const power = this.world.d.skills.power(p);
    const seen = p.featuresSeen || [];
    const out = FEATURES.map((f) => ({
      ...f, implemented: true, unlocked: power >= f.min,
      seen: seen.includes(f.id) || this.featureEvidence(p, f.id),
      status: power >= f.min ? '已解鎖' : '未解鎖',
    }));
    for (const f of PLANNED_FEATURES) {
      out.push({ ...f, min: null, travel: null, where: null, command: '（尚未開放）', desc: '規劃中／尚未開放', implemented: false, unlocked: false, seen: false, status: '規劃中／尚未開放' });
    }
    return out;
  },

  // features 指令（v83）：回傳文字；features 〈代號〉 看詳情。
  features(p, arg = '') {
    const w = this.world;
    const power = w.d.skills.power(p);
    const list = this.featureList(p);
    const q = String(arg || '').trim();
    if (q) {
      const low = q.toLowerCase();
      const f = list.find((x) => x.id === low || x.name.toLowerCase().includes(low) || x.name.includes(q));
      if (!f) return `沒有這個系統代號「${q}」。輸入 features 看系統總覽。\n`;
      if (f.implemented) {
        p.featuresSeen ||= [];
        if (!p.featuresSeen.includes(f.id)) p.featuresSeen.push(f.id);
      }
      let o = `{HIC}◆ ${f.name} ◆{NOR}\n狀態：${f.implemented ? (f.unlocked ? '已解鎖' : `未解鎖（需要 Lv${f.min}，目前 Lv${power}，還差 ${Math.max(0, f.min - power)} 級）`) : '規劃中／尚未開放'}\n`;
      if (f.implemented) {
        o += `入口：${f.command}\n地點：${f.where}\n前往：travel ${f.travel}\n說明：${f.desc}\n`;
        if (f.seen) o += '（已看過此系統）\n';
      } else o += '此系統尚未實作，features 不會假裝已開放；目前請先體驗已解鎖系統。\n';
      return o;
    }
    const un = list.filter((f) => f.implemented && f.unlocked);
    const locked = list.filter((f) => f.implemented && !f.unlocked);
    const planned = list.filter((f) => !f.implemented);
    let o = `{HIC}◎ 原版復刻系統總覽（目前 Lv${power}）◎{NOR}\n`;
    o += `{HIG}已解鎖（${un.length}）{NOR}\n`;
    for (const f of un) {
      o += `  ${f.seen ? '✔' : '○'} {HIY}${f.name}{NOR}（Lv${f.min}+）${f.seen ? ' 已看過' : ''}\n`;
      o += `      入口：${f.command}｜travel ${f.travel}（${f.where}）\n      ${f.desc}\n`;
    }
    o += `{YEL}未解鎖（${locked.length}）{NOR}\n`;
    for (const f of locked) {
      o += `  ○ ${f.name}（需 Lv${f.min}，目前 Lv${power}，還差 ${Math.max(0, f.min - power)} 級）｜入口：${f.command}｜travel ${f.travel}\n`;
    }
    o += `{CYN}規劃中／尚未開放（${planned.length}）：${planned.map((f) => f.name).join('、')}{NOR}\n`;
    o += `輸入 features 〈代號〉 看詳情；help guide 看攻略總覽；next 給三個下一步。\n`;
    return o;
  },

  hasDuelGoal(p) {
    const w = this.world;
    const main = MAIN[p.quests.main.step];
    if (main?.goal?.type === 'duel' || main?.goal?.type === 'survive') return true;
    for (const [line, st] of w.d.story?.active?.(p) || []) {
      const step = w.d.story.current(line, st);
      if (step?.goal?.type === 'duel' || step?.goal?.type === 'survive') return true;
    }
    return false;
  },

  // v83：依等級／地點／狀態觸發第一次提示（每種一次；set hints off 可關）。
  tick(p) {
    if (!p?.isPlayer || p.settings?.hints === false) return [];
    const w = this.world;
    const room = p.room?.();
    const power = w.d.skills.power(p);
    const sects = p.sectList?.() || [];
    const contrib = Math.max(Number(p.contrib) || 0, ...sects.map((s) => Number(s.contrib) || 0));
    const ctx = {
      power, room, contrib,
      hasSect: !!(sects.length || p.family),
      hasMech: !!p.mech,
      hasFatima: !!p.fatima,
      hasSpar: !!(room?.livings?.().some((l) => l !== p && l.has?.('spar') && !l.isFatima)),
      hasDuelGoal: this.hasDuelGoal(p),
      hasPoem: !!(room?.livings?.().some((l) => l !== p && (l.proto?.poem?.length || l.poem?.length))),
    };
    const fired = [];
    for (const [key, when] of FEATURE_RULES) {
      if (p.hintsSeen?.includes(key)) continue;
      if (!when(ctx)) continue;
      const before = p.hintsSeen?.length || 0;
      this.hint(p, key);
      if ((p.hintsSeen?.length || 0) > before) {
        fired.push(key);
        const fid = key === 'sectContrib' ? 'sect' : key;
        if (FEATURES.some((f) => f.id === fid)) {
          p.featuresSeen ||= [];
          if (!p.featuresSeen.includes(fid)) p.featuresSeen.push(fid);
        }
      }
    }
    return fired;
  },

  enter(p, room) {
    return this.tick(p);
  },

  onCommand(p, cmd) {
    return this.tick(p);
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

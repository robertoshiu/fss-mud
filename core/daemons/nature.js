// NATURE_D：星團曆時辰（1 真實分鐘 = 1 時辰）、天氣、日夜、史坦德彗星接近事件。

export const SHICHEN = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const WEATHERS = [
  { name: '晴朗', day: '天空萬里無雲，伊斯塔恆星的光芒灑滿大地。', night: '夜空清澈，究加星團的群星如碎鑽般閃爍。' },
  { name: '多雲', day: '大片雲層緩緩飄過，陽光時隱時現。', night: '雲層遮住了大半星空，四下有些昏暗。' },
  { name: '微風', day: '和煦的風輕輕吹過，帶來遠方草木的氣息。', night: '夜風微涼，吹得人精神一振。' },
  { name: '細雨', day: '天空飄著細細的雨絲，空氣裡滿是潮濕的味道。', night: '細雨在夜色裡無聲地落下。' },
  { name: '雷雨', day: '烏雲密布，雷聲在雲層裡隆隆滾動，大雨傾盆。', night: '漆黑的夜空不時被閃電撕開，暴雨打得人睜不開眼。' },
  { name: '起霧', day: '一層薄霧籠罩四周，十步之外便看不清人影。', night: '濃霧在夜色中翻湧，連燈火都變得朦朧。' },
];

export default {
  init(world) {
    this.world = world;
    this.weathers = WEATHERS.map((x, i) => ({ ...x, ...(world.ed.weathers?.[i] || {}) }));
    this.minutes = 0;
    this.weather = 0;
  },

  now() {
    const s = this.world.state;
    const total = Math.floor((Date.now() - (s.epoch || Date.now())) / 60000) + (s.timeOffset || 0);
    const days = Math.floor(total / 12);
    return {
      shichen: total % 12,
      day: (days % 30) + 1,
      month: (Math.floor(days / 30) % 12) + 1,
      year: 2988 + Math.floor(days / 360),
    };
  },

  isNight() {
    const s = this.now().shichen;
    return s <= 2 || s >= 10;
  },

  timeText() {
    const t = this.now();
    return `${this.world.ed.calendar(t.year)} ${t.month} 月 ${t.day} 日，${SHICHEN[t.shichen]}時`;
  },

  describe(room) {
    const t = this.now();
    const wth = this.weathers[this.weather];
    let s = `    {CYN}【${SHICHEN[t.shichen]}時・${wth.name}】${this.isNight() ? wth.night : wth.day}{NOR}`;
    if (this.world.state.comet?.active) s += `\n    {HIY}夜空中，史坦德彗星拖著長長的光尾橫越天際，碎片如流星雨般墜落。{NOR}`;
    return s;
  },

  outdoorTell(text) {
    for (const p of this.world.players.values()) if (p.room()?.outdoor) p.tell(text + '\n');
  },

  minute() {
    const w = this.world;
    this.minutes++;
    const sc = this.now().shichen;
    if (sc === 3 && this.lastSc !== 3) this.outdoorTell('{HIY}東方的天際泛起魚肚白，新的一天開始了。{NOR}');
    if (sc === 10 && this.lastSc !== 10) this.outdoorTell('{BLU}太陽沉入地平線，夜幕籠罩了大地。{NOR}');
    this.lastSc = sc;
    if (w.rng.chance(0.15)) {
      const next = w.rng.int(WEATHERS.length);
      if (next !== this.weather) {
        this.weather = next;
        this.outdoorTell(`{CYN}天氣起了變化：${WEATHERS[next].day}{NOR}`);
      }
    }
    this.cometTick();
  },

  cometTick() {
    const w = this.world;
    const every = w.config.cometEveryMin;
    const last = w.config.cometLastMin;
    const c = w.state.comet;
    if (c?.active) {
      c.left--;
      if (c.left <= 0) {
        w.state.comet = { active: false };
        w.d.channel.system('{HIY}【星象】史坦德彗星漸漸遠去，夜空恢復了平靜。{NOR}');
      }
      return;
    }
    if (every > 0 && this.minutes % every === 0) this.startComet(last);
  },

  startComet(minutes) {
    this.world.state.comet = { active: true, left: minutes };
    this.world.d.channel.system('{HIY}【星象】史坦德彗星接近究加太陽星團！天空降下流星雨，接下來一段時間打怪經驗 1.5 倍，並可能掉落彗星碎晶。{NOR}');
  },
};

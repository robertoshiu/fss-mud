// 連線狀態機：登入 → 建角 → 遊戲中。conn 介面：send(text)、data(type,obj)、echo(on)、close()。

import { Player } from './entity.js';
import { execute } from './parser.js';
import { applyTerms } from './editions.js';
import { sanitizeInput, forScreenReader } from './text.js';

const bannerOf = (ed) => `
{HIY}            ★　${[...ed.title].join('　')}　★{NOR}
{HIC}        ──  ${ed.subtitle}  ──{NOR}
{WHT}      ${ed.tagline}{NOR}

  ${ed.opening}

`;

const GIFT_NAMES = ['膂力', '悟性', '根骨', '身法'];

// 建角的四個預設配點（膂力 悟性 根骨 身法）
export const GIFT_PRESETS = [
  { name: '剛猛', gift: [28, 14, 26, 12], desc: '傷害高、耐打，開局最輕鬆' },
  { name: '均衡', gift: [20, 20, 20, 20], desc: '什麼都能學，不知道選什麼就選這個' },
  { name: '靈巧', gift: [20, 14, 20, 26], desc: '閃避與連擊見長，適合輕功與劍法' },
  { name: '修行', gift: [16, 28, 22, 14], desc: '學武快、技能上限高，開局稍慢、後勁最足' },
];

export class Session {
  constructor(world, conn) {
    this.world = world;
    this.conn = conn;
    this.state = 'id';
    this.player = null;
    this.tmp = {};
    this.queue = Promise.resolve();
    this.fails = 0;
    this.closed = false;
    this.cmdTimes = [];
  }

  start() {
    this.write(bannerOf(this.world.ed));
    this.ask('請輸入你的英文代號（3–12 個小寫英文字母）：');
  }

  write(text) {
    if (this.closed) return;
    text = applyTerms(this.world.ed, text);
    this.conn.send(this.player?.settings?.screenreader ? forScreenReader(text) : text);
  }

  // 客戶端回報的螢幕寬度（字元欄數），小地圖等版面會依此縮放
  get cols() {
    return this.conn.cols || 80;
  }

  data(type, obj) {
    if (!this.closed && this.conn.data) this.conn.data(type, applyTerms(this.world.ed, obj));
  }

  ask(q) {
    this.write(q);
  }

  input(line) {
    this.queue = this.queue
      .then(() => this.handle(String(line ?? '')))
      .catch((e) => {
        this.world.log('session 錯誤', e?.stack || e);
        this.write('{HIR}發生內部錯誤。{NOR}\n');
      });
    return this.queue;
  }

  async handle(line) {
    if (this.closed) return;
    line = sanitizeInput(line.replace(/[\r\n]/g, '')).trim();
    const w = this.world;
    switch (this.state) {
      case 'id': {
        const id = line.toLowerCase();
        if (!id) return this.ask('請輸入你的英文代號：');
        if (!/^[a-z]{3,12}$/.test(id)) return this.ask('代號只能是 3–12 個小寫英文字母，請重新輸入：');
        const banned = w.d.security?.banText(id);
        if (banned) {
          this.write(banned);
          return this.close();
        }
        this.tmp.id = id;
        const online = w.players.get(id);
        let data = null;
        if (!online) {
          try {
            data = await w.storage.loadPlayer(id);
          } catch (e) {
            w.log('讀檔失敗', id, e?.message || e);
            this.write('{HIR}這個角色的存檔讀取失敗，為了保護資料暫時無法登入，請聯絡巫師。{NOR}\n');
            return this.close();
          }
        }
        if (online || data) {
          this.tmp.data = data;
          if (w.storage.passwordless) return this.login();
          this.state = 'password';
          this.conn.echo?.(false);
          return this.ask('請輸入密碼：');
        }
        this.state = 'confirm-new';
        return this.ask(`找不到「${id}」這個角色。要建立新角色嗎？(y/n) `);
      }
      case 'password': {
        this.conn.echo?.(true);
        this.write('\n');
        const online = w.players.get(this.tmp.id);
        const hash = online ? online.pwHash : this.tmp.data?.pwHash;
        const wait = w.d.security?.loginWait(this.tmp.id, this.conn) || 0;
        if (wait) {
          this.write(`密碼錯誤次數太多，請 ${wait} 秒後再試。\n`);
          return this.close();
        }
        if (await w.storage.verify(line, hash)) {
          w.d.security?.loginOk(this.tmp.id, this.conn);
          return this.login();
        }
        w.d.security?.loginFail(this.tmp.id, this.conn);
        this.fails++;
        if (this.fails >= 3) {
          this.write('密碼錯誤太多次，再見。\n');
          return this.close();
        }
        this.conn.echo?.(false);
        return this.ask('密碼錯誤，請重新輸入：');
      }
      case 'confirm-new': {
        if (!/^y/i.test(line)) {
          this.state = 'id';
          return this.ask('請輸入你的英文代號：');
        }
        if (w.storage.passwordless) {
          this.state = 'cname';
          return this.ask('請為你的角色取一個中文名字（2–6 個漢字）：');
        }
        this.state = 'new-password';
        this.conn.echo?.(false);
        return this.ask('請設定密碼（至少 5 個字元）：');
      }
      case 'new-password': {
        if (line.length < 5) return this.ask('\n密碼太短，請重新設定（至少 5 個字元）：');
        this.tmp.pw = line;
        this.state = 'confirm-password';
        return this.ask('\n請再輸入一次密碼：');
      }
      case 'confirm-password': {
        this.conn.echo?.(true);
        if (line !== this.tmp.pw) {
          this.state = 'new-password';
          this.conn.echo?.(false);
          return this.ask('\n兩次輸入不同，請重新設定密碼：');
        }
        this.tmp.pwHash = await w.storage.hash(line);
        this.tmp.pw = null;
        this.state = 'cname';
        return this.ask('\n請為你的角色取一個中文名字（2–6 個漢字）：');
      }
      case 'cname': {
        if (!/^[一-鿿]{2,6}$/.test(line)) return this.ask('名字必須是 2–6 個漢字，請重新輸入：');
        const taken = w.d.security?.nameTaken(line);
        if (taken) return this.ask(`「${line}」${taken === 'npc' ? '是這個世界裡人物的名字' : '已經有人用了'}，請換一個（例如加上一個字）：`);
        this.tmp.name = line;
        this.state = 'gender';
        return this.ask('你的性別？ 1) 男　2) 女：');
      }
      case 'gender': {
        if (line !== '1' && line !== '2' && line !== '男' && line !== '女') return this.ask('請輸入 1 或 2：');
        this.tmp.gender = line === '1' || line === '男' ? 'male' : 'female';
        this.state = 'gift';
        return this.askGift();
      }
      case 'gift': {
        let vals;
        if (/^r$/i.test(line) || line === '') vals = this.randomGift();
        else if (GIFT_PRESETS[Number(line) - 1]) vals = [...GIFT_PRESETS[Number(line) - 1].gift];
        else vals = line.split(/[\s,，]+/).map(Number);
        if (vals.length !== 4 || vals.some((v) => !Number.isInteger(v) || v < 10 || v > 30) || vals.reduce((a, b) => a + b, 0) !== 80) {
          return this.ask('格式不對：輸入 1–4 選預設，或四個 10–30 的整數、總和 80（例如 20 25 15 20），或 r 隨機：');
        }
        this.tmp.gift = vals;
        this.state = 'gift-confirm';
        this.write('\n你的先天天賦：\n' + GIFT_NAMES.map((n, i) => `  ${n}：{HIW}${vals[i]}{NOR}`).join('\n') + '\n');
        return this.ask('滿意嗎？ y) 確定　r) 重骰　其他) 重新分配：');
      }
      case 'gift-confirm': {
        if (/^y/i.test(line)) {
          this.state = 'origin';
          const list = Object.entries(w.ed.origins).map(([, o], i) => `  ${i + 1}) {HIY}${o.name}{NOR}：${o.desc}`).join('\n');
          return this.ask(`\n選擇你的出身：\n${list}\n請輸入 1–3：`);
        }
        if (/^r/i.test(line)) {
          this.state = 'gift';
          return this.handle('r');
        }
        this.state = 'gift';
        return this.askGift();
      }
      case 'origin': {
        const keys = Object.keys(w.ed.origins);
        const k = keys[Number(line) - 1];
        if (!k) return this.ask('請輸入 1–3：');
        return this.create(k);
      }
      case 'playing': {
        if (!this.player) return;
        if (this.rateLimited()) return this.write('{HIR}你的指令太快了，請稍候。{NOR}\n');
        await execute(w, this.player, line);
        this.afterCommand();
        return;
      }
      default:
        return;
    }
  }

  rateLimited() {
    const now = Date.now();
    this.cmdTimes = this.cmdTimes.filter((t) => now - t < 1000);
    this.cmdTimes.push(now);
    return this.cmdTimes.length > 20;
  }

  askGift() {
    this.write(`
先天天賦影響你的長處（20 級以前可以用 respec 免費重配一次）：
  {HIW}膂力{NOR}：攻擊力、傷害、能吃多少東西
  {HIW}悟性{NOR}：學習速度、技能上限
  {HIW}根骨{NOR}：氣血上限、突破成功率
  {HIW}身法{NOR}：閃避、命中、逃跑
每項 10–30，四項總和必須是 80。
${GIFT_PRESETS.map((g, i) => `  ${i + 1}) {HIY}${g.name}{NOR}（${g.gift.join(' ')}）：${g.desc}`).join('\n')}
`);
    return this.ask('輸入 1–4 選預設，或自己輸入四個數字（膂力 悟性 根骨 身法），或 r 隨機：');
  }

  randomGift() {
    const r = this.world.rng;
    for (;;) {
      const v = [0, 0, 0].map(() => r.range(10, 30));
      const last = 80 - v[0] - v[1] - v[2];
      if (last >= 10 && last <= 30) return [...v, last];
    }
  }

  async create(originKey) {
    const w = this.world;
    const [str, int, con, dex] = this.tmp.gift;
    const p = new Player(w, {
      id: this.tmp.id, name: this.tmp.name, gender: this.tmp.gender, pwHash: this.tmp.pwHash || '', origin: originKey,
    });
    p.attrs = { str, int, con, dex, luck: w.rng.range(10, 30) };
    w.d.login.initNewPlayer(p, originKey);
    this.tmp = {};
    await w.d.login.enter(p, this, true);
  }

  async login() {
    const w = this.world;
    const id = this.tmp.id;
    const online = w.players.get(id);
    if (online) {
      if (online.session && online.session !== this) {
        online.session.write('\n{HIR}有人從別的地方連線進入了你的角色。{NOR}\n');
        online.session.detach();
      }
      this.tmp = {};
      return w.d.login.reconnect(online, this);
    }
    let p;
    try {
      p = Player.fromJSON(w, this.tmp.data);
    } catch (e) {
      w.log('讀檔失敗', id, e?.stack || e);
      this.write('{HIR}你的存檔讀取失敗，請聯絡巫師。{NOR}\n');
      return this.close();
    }
    this.tmp = {};
    await w.d.login.enter(p, this, false);
  }

  attach(player) {
    this.player = player;
    player.session = this;
    player.linkdead = false;
    this.state = 'playing';
  }

  afterCommand() {
    if (this.player) {
      this.world.d.login.sendVitals(this.player);
      this.world.d.ui?.push(this.player);
      this.world.d.duel?.push(this.player);
    }
    if (this.conn.prompt) this.conn.prompt();
  }

  // 連線中斷（不是 quit）
  disconnected() {
    if (this.closed) return;
    this.closed = true;
    const p = this.player;
    if (p && p.session === this) this.world.d.login.linkdead(p);
  }

  // 被別的連線取代
  detach() {
    const p = this.player;
    this.player = null;
    if (p && p.session === this) p.session = null;
    this.close();
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    this.conn.close?.();
  }
}

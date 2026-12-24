// CHANNEL_D：閒聊、謠言（匿名）、新手、國家、巫師、系統公告；頻道表情用 chat* smile。

export const CHANNELS = {
  chat: { name: '閒聊', color: '{HIC}', aliases: ['閒聊'] },
  rumor: { name: '謠言', color: '{HIM}', anon: true, aliases: ['謠言'] },
  newbie: { name: '新手', color: '{HIG}', aliases: ['新手'] },
  nation: { name: '國家', color: '{HIY}', aliases: ['國頻'] },
  wiz: { name: '巫師', color: '{HIW}', level: 1, aliases: [] },
  // 江湖動態：系統公告玩家與模擬玩家的大事（完成任務、懸賞、以弱勝強、結盟、陣亡），只能聽不能說
  news: { name: '江湖', color: '{HIY}', system: true, aliases: ['江湖'] },
};

export default {
  init(world) {
    this.world = world;
    this.history = {};
    this.index = new Map();
    for (const [k, c] of Object.entries(CHANNELS)) {
      this.index.set(k, k);
      for (const a of c.aliases) this.index.set(a, k);
    }
  },

  handle(me, verb, arg) {
    let emote = false;
    let v = verb;
    if (v.endsWith('*')) {
      emote = true;
      v = v.slice(0, -1);
    }
    const key = this.index.get(v);
    if (!key) return false;
    const ch = CHANNELS[key];
    if ((ch.level || 0) > (me.wiz || 0)) return false;
    if (!arg) {
      const h = this.history[key] || [];
      me.tell(h.length ? `【${ch.name}】最近的訊息：\n${h.join('\n')}\n` : `【${ch.name}】頻道最近沒有人說話。\n`);
      return true;
    }
    if (ch.system) {
      me.tell(`【${ch.name}】是系統公告頻道，只能看不能說。（tune ${key} 可以關閉）\n`);
      return true;
    }
    if (me.blocked?.[key]) {
      me.tell(`你關閉了【${ch.name}】頻道，用 tune ${key} 打開。\n`);
      return true;
    }
    const muted = this.world.d.security?.muteText(me);
    if (muted) {
      me.tell(muted);
      return true;
    }
    if (key !== 'wiz' && !this.allowSpeak(me, arg)) return true;
    if (key === 'nation' && !me.nation) {
      me.tell('你沒有加入任何國家。\n');
      return true;
    }
    let text;
    const who = ch.anon ? '某人' : `${me.name}(${me.id})`;
    if (emote) {
      const e = this.world.d.emote.render(me, arg);
      if (!e) {
        me.tell('沒有這個表情動作。\n');
        return true;
      }
      text = `${ch.color}【${ch.name}】${ch.anon ? e.replace(new RegExp(me.name, 'g'), '某人') : e}{NOR}`;
    } else {
      text = `${ch.color}【${ch.name}】${who}：${arg}{NOR}`;
    }
    this.send(key, text, me);
    return true;
  },

  // 洗版限制：10 秒內最多 5 則，同樣的話 30 秒內不重送
  allowSpeak(me, text) {
    const now = this.world.pulses;
    me.speakLog = (me.speakLog || []).filter((x) => now - x.at < 120);
    if (me.speakLog.filter((x) => now - x.at < 40).length >= 5) {
      me.tell('{YEL}你說得太快了，喝口水再說。{NOR}\n');
      return false;
    }
    if (me.speakLog.some((x) => x.text === text)) {
      me.tell('{YEL}同樣的話剛剛才說過。{NOR}\n');
      return false;
    }
    me.speakLog.push({ at: now, text });
    return true;
  },

  send(key, text, from) {
    const h = (this.history[key] ||= []);
    h.push(text);
    if (h.length > 20) h.shift();
    for (const p of this.world.players.values()) {
      if (p.blocked?.[key]) continue;
      if ((CHANNELS[key].level || 0) > (p.wiz || 0)) continue;
      if (key === 'nation' && (!from || p.nation !== from.nation)) continue;
      if (from && p !== from && this.world.d.security?.ignores(p, from)) continue;
      p.tell(text + '\n');
    }
  },

  system(text) {
    for (const p of this.world.players.values()) p.tell(text + '\n');
  },

  rumor(text) {
    this.send('rumor', `{HIM}【謠言】某人：${text}{NOR}`);
  },

  // 江湖動態公告（tune news 整個關閉；set news important|all|off 調整多寡）。
  // opts.minor：模擬玩家的日常勝負——預設只給當事人（opts.involved）與同房間的人看，其他人要 set news all；
  //             全部都留在紀錄裡，輸入 news 查得到。
  // 跟自己無關的公告：戰鬥中先收著，打完再一次補報；每分鐘最多直接顯示 NEWS_PER_MIN 則。
  NEWS_PER_MIN: 3,

  news(text, color = '{HIY}', opts = {}) {
    const w = this.world;
    const line = `${color}【江湖】${text}{NOR}`;
    const h = (this.history.news ||= []);
    h.push(line);
    if (h.length > 20) h.shift();
    for (const p of w.players.values()) {
      const mode = p.settings?.news || 'important';
      if (p.blocked?.news || mode === 'off') continue;
      const mine = (opts.involved || []).includes(p) || text.includes(p.name) || (!!opts.room && p.room() === opts.room);
      if (mine) p.tell(line + '\n');
      else if (opts.minor && mode !== 'all') continue;
      else if (mode === 'all') p.tell(line + '\n');
      else if (p.isFighting()) p.newsHeld = (p.newsHeld || 0) + 1;
      else {
        p.newsTimes = (p.newsTimes || []).filter((t) => w.pulses - t < 240);
        if (p.newsTimes.length >= this.NEWS_PER_MIN) p.newsHeld = (p.newsHeld || 0) + 1;
        else {
          p.newsTimes.push(w.pulses);
          p.tell(line + '\n');
        }
      }
    }
  },

  // 心跳呼叫：戰鬥結束、又過了限流時間，就把收著的則數報一聲
  flushNews(p) {
    if (!p.newsHeld || p.isFighting()) return;
    if ((p.newsTimes || []).filter((t) => this.world.pulses - t < 240).length >= this.NEWS_PER_MIN) return;
    p.tell(`{CYN}【江湖】剛才另有 ${p.newsHeld} 則動態（輸入 news 查看）。{NOR}\n`);
    p.newsHeld = 0;
  },
};

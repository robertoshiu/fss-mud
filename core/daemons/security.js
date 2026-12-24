// SECURITY_D：封鎖名單（ignore）、檢舉、禁言、踢出、停權、登入失敗延遲、角色名稱檢查。
// 停權、禁言、檢舉與管理紀錄放在 world.state（隨世界狀態存檔）；封鎖名單放在玩家自己的 settings。

const MAX_LOG = 200;
const MAX_IGNORE = 100;
const FREE_FAILS = 5; // 同一帳號、同一來源連續輸錯這麼多次之後開始延遲
const MAX_DELAY = 15 * 60; // 秒

const idOf = (x) => String(x || '').trim().toLowerCase();

export default {
  init(world) {
    this.world = world;
    this.fails = new Map();
  },

  now() {
    return Date.now();
  },

  store(key, empty) {
    return (this.world.state[key] ||= empty);
  },

  log(key, entry) {
    const list = this.store(key, []);
    list.push({ at: this.now(), ...entry });
    if (list.length > MAX_LOG) list.splice(0, list.length - MAX_LOG);
  },

  // ---------- 名字：不能和其他玩家、NPC、模擬玩家同名 ----------
  nameTaken(name, exceptId = null) {
    const w = this.world;
    for (const p of w.players.values()) if (p.id !== exceptId && p.name === name) return 'player';
    for (const [id, t] of Object.entries(w.state.top || {})) if (id !== exceptId && t?.name === name) return 'player';
    if (!this._npcNames) this._npcNames = new Set([...w.protos.values()].filter((p) => p.kind === 'npc').map((p) => p.name));
    return this._npcNames.has(name) ? 'npc' : null;
  },

  // ---------- 封鎖 ----------
  ignores(p, from) {
    return !!from && p !== from && (p.settings?.ignored || []).includes(from.id);
  },

  ignore(p, who) {
    const list = (p.settings.ignored ||= []);
    const id = idOf(who);
    if (!id) return p.tell(list.length ? `你封鎖了：${list.join('、')}\n（ignore 〈代號〉 再輸入一次就解除）\n` : '你沒有封鎖任何人。用法：ignore 〈玩家代號〉\n');
    if (!/^[a-z]{3,12}$/.test(id) || id === p.id) return p.tell('用法：ignore 〈玩家代號〉\n');
    if (list.includes(id)) {
      p.settings.ignored = list.filter((x) => x !== id);
      return p.tell(`你解除了對 ${id} 的封鎖。\n`);
    }
    if (list.length >= MAX_IGNORE) return p.tell(`封鎖名單最多 ${MAX_IGNORE} 人。\n`);
    list.push(id);
    p.tell(`你封鎖了 ${id}：看不到對方的私聊與頻道發言，也不會收到邀請、結拜、求婚與切磋。\n`);
  },

  // ---------- 檢舉 ----------
  report(p, arg) {
    const m = String(arg || '').match(/^(\S+)\s+(.+)$/);
    if (!m) return p.tell('用法：report 〈玩家代號〉 〈原因〉\n');
    const now = this.world.pulses;
    if (p.lastReport && now - p.lastReport < 240) return p.tell('你剛檢舉過，請稍等一分鐘。\n');
    p.lastReport = now;
    const recent = ['chat', 'newbie', 'rumor'].flatMap((k) => (this.world.d.channel?.history[k] || []).slice(-7));
    this.log('reports', { by: p.id, target: idOf(m[1]), reason: m[2].slice(0, 200), room: p.room()?.id || null, recent });
    p.tell('你的檢舉已經記錄下來，巫師上線後會處理。\n');
    for (const o of this.world.players.values()) if (o.wiz >= 2) o.tell(`{HIW}【檢舉】${p.id} 檢舉 ${idOf(m[1])}：${m[2].slice(0, 200)}（reports 查看）{NOR}\n`);
  },

  // ---------- 禁言、停權 ----------
  active(key, id) {
    const list = this.store(key, {});
    const e = list[id];
    if (!e) return null;
    if (e.until <= this.now()) {
      delete list[id];
      return null;
    }
    return e;
  },

  leftText(e) {
    const min = Math.max(1, Math.ceil((e.until - this.now()) / 60000));
    return min >= 1440 ? `${Math.ceil(min / 1440)} 天` : min >= 60 ? `${Math.ceil(min / 60)} 小時` : `${min} 分鐘`;
  },

  muteText(p) {
    const e = this.active('mutes', p.id);
    return e ? `{HIR}你被禁言中，還有 ${this.leftText(e)}。原因：${e.reason}{NOR}\n` : null;
  },

  banText(id) {
    const e = this.active('bans', id);
    return e ? `{HIR}這個角色被停權中，還有 ${this.leftText(e)}。原因：${e.reason}{NOR}\n` : null;
  },

  // 管理動作一律要對象、期限（分鐘）與原因，並留下紀錄；不能對同級或更高的巫師使用
  sanction(me, key, arg) {
    const m = String(arg || '').match(/^(\S+)\s+(\d+)\s+(.+)$/);
    const verb = key === 'mutes' ? 'mute' : 'ban';
    if (!m) return me.tell(`用法：${verb} 〈玩家代號〉 〈分鐘〉 〈原因〉（un${verb} 〈代號〉 解除）\n`);
    const id = idOf(m[1]);
    const t = this.world.players.get(id);
    if (!/^[a-z]{3,12}$/.test(id) || id === me.id) return me.tell('對象不正確。\n');
    if ((t?.wiz || 0) >= me.wiz) return me.tell('你不能對同級或更高階的巫師這麼做。\n');
    const min = Math.min(525600, Math.max(1, Number(m[2])));
    this.store(key, {})[id] = { until: this.now() + min * 60000, reason: m[3].slice(0, 200), by: me.id };
    this.log('audit', { by: me.id, action: verb, target: id, minutes: min, reason: m[3].slice(0, 200) });
    me.tell(`${id} 已${key === 'mutes' ? '禁言' : '停權'} ${min} 分鐘。\n`);
    if (key === 'mutes') t?.tell(this.muteText(t));
    else if (t) return this.disconnect(t, this.banText(id));
  },

  lift(me, key, who) {
    const id = idOf(who);
    const list = this.store(key, {});
    if (!list[id]) return me.tell('這個角色沒有被處分。\n');
    delete list[id];
    this.log('audit', { by: me.id, action: key === 'mutes' ? 'unmute' : 'unban', target: id });
    me.tell(`已解除 ${id} 的${key === 'mutes' ? '禁言' : '停權'}。\n`);
  },

  async disconnect(t, text) {
    t.tell(text);
    await this.world.d.login.quit(t, true);
  },

  async kick(me, arg) {
    const [who, ...why] = String(arg || '').split(/\s+/);
    const t = this.world.players.get(idOf(who));
    if (!t || !why.length) return me.tell('用法：kick 〈線上玩家代號〉 〈原因〉\n');
    if (t === me || t.wiz >= me.wiz) return me.tell('你不能對同級或更高階的巫師這麼做。\n');
    this.log('audit', { by: me.id, action: 'kick', target: t.id, reason: why.join(' ').slice(0, 200) });
    me.tell(`${t.id} 已被請離。\n`);
    await this.disconnect(t, `{HIR}你被巫師請離了遊戲。原因：${why.join(' ')}{NOR}\n`);
  },

  listLog(me, key, empty) {
    const list = this.store(key, []).slice(-15).reverse();
    if (!list.length) return me.tell(empty);
    const when = (at) => new Date(at).toISOString().slice(0, 16).replace('T', ' ');
    me.tell(list.map((e) => `  ${when(e.at)}　${e.by} → ${e.target}　${e.action || '檢舉'}${e.minutes ? ` ${e.minutes} 分鐘` : ''}　${e.reason || ''}${e.room ? `（${e.room}）` : ''}`).join('\n') + '\n');
  },

  // ---------- 登入失敗延遲 ----------
  // 用「帳號＋來源」計數，所以別人亂猜你的密碼只會拖慢他自己，不會把你鎖在外面。
  loginKey(id, conn) {
    return `${id}|${conn?.ip || ''}`;
  },

  loginWait(id, conn) {
    const e = this.fails.get(this.loginKey(id, conn));
    return e ? Math.max(0, Math.ceil((e.until - this.now()) / 1000)) : 0;
  },

  loginFail(id, conn) {
    const key = this.loginKey(id, conn);
    const e = this.fails.get(key) || { n: 0, until: 0 };
    e.n++;
    if (e.n >= FREE_FAILS) e.until = this.now() + Math.min(MAX_DELAY, 5 * 2 ** (e.n - FREE_FAILS)) * 1000;
    e.at = this.now();
    this.fails.set(key, e);
    // 避免長期開服累積：超過上限時丟掉一小時以上沒動靜的
    if (this.fails.size > 5000) for (const [k, v] of this.fails) if (this.now() - v.at > 3600000) this.fails.delete(k);
  },

  loginOk(id, conn) {
    this.fails.delete(this.loginKey(id, conn));
  },
};

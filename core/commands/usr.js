// 使用者指令：狀態、說話、名單、說明、別名、設定、存檔、離開。

import { Player } from '../entity.js';
import { REALMS } from '../realms.js';
import { fanrenStageOf } from '../fanren-realms.js';
import { bar, pad, fmtNum } from '../text.js';
import { WIZ_NAMES } from '../daemons/rank.js';
import { EXTRA_FAMILY_DESC } from '../content/extra-sects.js';

const GIFTS = [['str', '膂力'], ['int', '悟性'], ['con', '根骨'], ['dex', '身法'], ['luck', '福緣']];

export default [
  {
    name: 'score', aliases: ['sc', '狀態'], free: true, help: '查看自己的詳細資料。',
    fn(me, arg, w) {
      const R = w.d.rank;
      const t = REALMS[me.realm];
      const curLevel = w.d.leveling?.levelOf?.(me) ?? w.d.skills.power(me);
      const unifiedRealm = w.ed.cultivation ? fanrenStageOf(curLevel) : w.ed.realmNames[me.realm || 0];
      const realmCap = w.d.leveling?.getCurrentRealmCap?.(curLevel) ?? 458;
      const L = (s) => `  ${s}\n`;
      const sects = me.sectList?.() || (me.family ? [{ family: me.family, master: me.master, contrib: me.contrib, region: '星團' }] : []);
      const sectText = sects.length ? sects.map((s) => `${R.familyName(s.family)}（${s.region}）`).join('、') : R.familyName(null);
      const masterText = sects.length ? sects.map((s) => (s.master ? w.protos.get(s.master)?.name || '？' : '無')).join('、') : '無';
      const contribText = sects.length <= 1 ? (sects[0]?.contrib || 0) : sects.map((s) => `${R.familyName(s.family)} ${s.contrib}`).join('、');
      let o = `${R.title(me)} ${me.short()}\n`;
      o += ' ─────────────────────────────────────────\n';
      o += L(`性別：${me.gender === 'female' ? '女' : '男'}　出身：${w.ed.origins[me.origin]?.name || '？'}　境界：{HIY}${unifiedRealm}{NOR}（破境第 ${me.realm} 階）　門派：${sectText}${sects.length > 1 ? `（共 ${sects.length} 門）` : ''}`);
      o += L(`師父：${masterText}　師門貢獻：${contribText}　叛師：${me.betrayals} 次`);
      const sectSummary = w.d.quest?.sectSummary?.(me);
      if (sectSummary) o += L(`身負師門：${sectSummary}`);
      const jobLine = w.d.jobtree?.scoreLine?.(me);
      if (jobLine) o += L(jobLine);
      const regionHere = w.d.ui?.worldOf?.(me.room()?.zone) || R.regionOfZone(me.room()?.zone);
      const titleCount = R.titleCountInRegion(me, regionHere);
      if (titleCount.total) o += L(`區域稱號：${regionHere} 共 ${titleCount.total} 個（師門 ${titleCount.sect}＋其他 ${titleCount.story}）→ 複數型主動怪高出你 ${titleCount.total * 10} 級以內不主動出手`);
      // 顯示有效屬性（已含境界加成）；基礎值仍存在 me.attrs
      o += L(GIFTS.map(([k, n]) => `${n}：{HIW}${me.attr(k)}{NOR}`).join('　'));
      o += L(`境界加成：${t.attrBonus ? `所有屬性 +${Math.round(t.attrBonus * 100)}%、基本功夫 +${Math.round(t.basicBonus * 100)}%（含氣血、精神、內力、食物、飲水）` : '無（尚未突破；經驗 1,000、內力上限 100 後 breakthrough 突破練氣）'}`);
      o += L(`氣血：${pad(`${me.hp}/${me.maxHp}`, 11)}精神：${pad(`${me.jing}/${me.maxJing}`, 11)}內力：${me.neili}/${me.maxNeili}（加力 ${me.enforce}）`);
      o += L(`等級：{HIY}${curLevel}{NOR}（當前境界上限 L${realmCap}；輸入 realm 查看破境進度）`);
      o += L(`經驗：${pad(fmtNum(me.exp), 11)}潛能：${pad(`${me.pot}/${w.d.combat.potCap(me)}`, 11)}技能上限：${w.d.skills.cap(me)} 級`);
      o += L(`星團幣：${pad(String(me.gold), 9)}存款：${pad(String(me.bank), 9)}名聲：${me.fame}`);
      const pc = (a, b) => `${Math.round((a / Math.max(1, b)) * 100)}%`;
      o += L(`食物：${bar(me.food, me.maxFood)} ${pc(me.food, me.maxFood)}　飲水：${bar(me.water, me.maxWater)} ${pc(me.water, me.maxWater)}`);
      o += L(`殺敵：${me.kills}　死亡：${me.deaths}　通緝：${me.wanted > 0 ? `{HIR}懸賞 ${me.wanted}{NOR}` : '無'}${me.deviation > 0 ? '　{HIR}走火入魔中{NOR}' : ''}`);
      const f = me.fatima;
      if (!w.ed.disabledCommands.includes('fatima')) o += L(`法提瑪：${f ? `{HIM}${f.name}{NOR}（好感 ${f.affinity}）` : '無'}　MH：${me.mhOwned.length ? me.mhOwned.map((m) => w.d.mecha.modelName(m)).join('、') : '無'}${me.mech ? '　{HIW}搭乘中{NOR}' : ''}`);
      const nation = me.nation ? w.state.nations[me.nation] : null;
      o += L(`${w.ed.disabledCommands.includes('nation') ? '' : `國家：${nation ? `${nation.name}（${nation.members[me.id]}）` : '無'}　`}配偶：${me.spouse?.name || '無'}　結拜：${me.sworn.length ? me.sworn.map((s) => s.name).join('、') : '無'}`);
      if (me.titles.length) o += L(`稱號：${me.titles.join('、')}`);
      o += ' ─────────────────────────────────────────\n';
      me.tell(o);
    },
  },
  {
    name: 'hp', aliases: ['氣血'], free: true, help: '快速查看氣血、精神、內力、飲食。',
    fn(me, arg, w) {
      const c = (cur, max) => (cur < max * 0.3 ? '{HIR}' : cur < max * 0.7 ? '{HIY}' : '{HIG}');
      const curLevel = w.d.leveling?.levelOf?.(me) ?? w.d.skills.power(me);
      let o = `{HIY}等級 ${curLevel}{NOR}　${c(me.hp, me.maxHp)}氣血 ${bar(me.hp, me.maxHp)} ${me.hp}/${me.maxHp}{NOR}　`;
      o += `${c(me.jing, me.maxJing)}精神 ${me.jing}/${me.maxJing}{NOR}　`;
      o += `{HIC}內力 ${me.neili}/${me.maxNeili}{NOR}\n`;
      o += `食物 ${bar(me.food, me.maxFood, 6)}　飲水 ${bar(me.water, me.maxWater, 6)}　經驗 ${fmtNum(me.exp)}　潛能 ${me.pot}`;
      if (me.mech) o += `\n{HIW}MH ${me.mech.name} 耐久 ${bar(me.mech.hp, me.mech.maxHp)} ${me.mech.hp}/${me.mech.maxHp}{NOR}`;
      me.tell(o + '\n');
    },
  },
  {
    name: 'say', aliases: ['說'], free: true, usage: "say 〈話〉（也可以用 ' 開頭）", help: '對同一個房間的人說話。',
    fn(me, arg, w) {
      if (!arg) return me.tell('你要說什麼？\n');
      me.tell(`你說道：「${arg}」\n`);
      me.say(arg);
      w.d.quest?.onSay(me, arg);
    },
  },
  {
    name: 'tell', aliases: ['告訴'], free: true, usage: 'tell 〈玩家〉 〈話〉', help: '私下對線上的某位玩家說話。',
    fn(me, arg, w) {
      const m = arg.match(/^(\S+)\s+(.+)$/);
      if (!m) return me.tell('用法：tell 〈玩家〉 〈話〉\n');
      const t = w.findPlayer(m[1]);
      if (!t || !t.session) return me.tell('目前沒有這位玩家在線上。\n');
      const muted = w.d.security?.muteText(me);
      if (muted) return me.tell(muted);
      if (w.d.security?.ignores(t, me)) return me.tell(`${t.name}不想收到你的訊息。\n`);
      if (t !== me && !w.d.channel.allowSpeak(me, `${t.id} ${m[2]}`)) return;
      t.tell(`{HIG}${me.name}(${me.id})告訴你：${m[2]}{NOR}\n`);
      me.tell(`{HIG}你告訴${t.name}：${m[2]}{NOR}\n`);
      t.lastTell = me.id;
    },
  },
  {
    name: 'reply', aliases: ['回覆'], free: true, usage: 'reply 〈話〉', help: '回覆最後一個用 tell 對你說話的人。',
    fn(me, arg, w) {
      if (!me.lastTell) return me.tell('最近沒有人跟你說話。\n');
      return w.cmds.get('tell').fn(me, `${me.lastTell} ${arg}`, w);
    },
  },
  {
    name: 'emote', aliases: ['動作'], free: true, usage: 'emote 〈動作描述〉（也可以用 : 開頭）', help: '自由描述你的動作，例如 :伸了個懶腰。',
    fn(me, arg) {
      if (!arg) return me.tell('你要做什麼動作？\n');
      me.act(`${me.name}${arg}\n`, `你${arg}\n`);
    },
  },
  {
    name: 'emotes', aliases: ['表情'], free: true, help: '列出所有預設表情。',
    fn(me, arg, w) {
      const list = Object.entries(w.content.emotes || {}).map(([k, e]) => `${pad(k, 9)}${pad(e.cn, 6)}`);
      let o = '可用的表情（輸入 smile 或 smile 〈某人〉；頻道上用 chat* smile）：\n';
      for (let i = 0; i < list.length; i += 5) o += '  ' + list.slice(i, i + 5).join('') + '\n';
      me.tell(o);
    },
  },
  {
    name: 'who', aliases: ['名單'], free: true, help: '列出線上的玩家。',
    fn(me, arg, w) {
      const list = w.onlinePlayers().sort((a, b) => (b.wiz - a.wiz) || (b.exp - a.exp));
      let o = `{HIC}◎ ${w.ed.whoTitle}・線上人物 ◎{NOR}\n`;
      for (const p of list) o += `  ${w.d.rank.title(p)} ${p.short()}${p.ghost ? ' {CYN}（魂魄）{NOR}' : ''}\n`;
      o += `共有 ${list.length} 位玩家在線上。\n`;
      me.tell(o);
    },
  },
  {
    name: 'finger', aliases: ['查詢'], free: true, usage: 'finger 〈id〉', help: '查詢某位玩家的公開資料，離線也查得到。',
    async fn(me, arg, w) {
      const id = arg.toLowerCase();
      if (!id) return me.tell('你要查詢誰？\n');
      const p = w.findPlayer(id);
      const data = p ? p.toJSON() : await w.storage.loadPlayer(id);
      if (!data) return me.tell('沒有這位玩家。\n');
      const fams = data.families && Object.keys(data.families).length
        ? Object.values(data.families).map((s) => w.d.rank.familyName(s.family)).join('、')
        : w.d.rank.familyName(data.family);
      me.tell(`${data.name}(${data.id})　${fams}　境界：${REALMS[data.realm || 0].name}
  ${p?.session ? '{HIG}目前在線上{NOR}' : '目前不在線上'}　遊戲時間：${Math.floor((data.playTime || 0) / 60)} 小時
  配偶：${data.spouse?.name || '無'}${w.ed.disabledCommands.includes('fatima') ? '' : `　法提瑪：${data.fatima?.name || '無'}`}　名聲：${data.fame || 0}\n`);
    },
  },
  {
    name: 'time', aliases: ['時間'], free: true, help: '目前的星團曆時間與彗星狀態。',
    fn(me, arg, w) {
      me.tell(`現在是${w.d.nature.timeText()}。${w.state.comet?.active ? '{HIY}史坦德彗星正在接近中！{NOR}' : ''}\n`);
    },
  },
  {
    name: 'help', aliases: ['說明', '?'], free: true, usage: 'help [主題|指令]', help: '說明。',
    fn(me, arg, w) {
      const topics = w.content.help || {};
      const raw = String(arg || '').trim();
      if (!raw) return me.tell(topics.index || '沒有說明。\n');
      if (raw === 'family' || raw.startsWith('family ')) {
        const sub = raw.slice('family'.length).trim();
        if (sub && !/^(?:all|全部|完整)$/i.test(sub)) {
          const sectCmd = w.cmds.get('sect');
          if (sectCmd) return sectCmd.fn(me, sub, w);
        }
        if (/^(?:all|全部|完整)$/i.test(sub)) {
          const byFamily = new Map();
          for (const p of w.protos.values()) {
            if (!p.master || p.master.public) continue;
            const f = p.master.family;
            const e = byFamily.get(f) || { r1: [], r2: [] };
            (p.master.rank === 2 ? e.r2 : e.r1).push(p.name);
            byFamily.set(f, e);
          }
          let extra = '\n{HIY}◎ 各地師門最新名單（入門 → 二階掌門）◎{NOR}\n';
          for (const [id, desc] of Object.entries(EXTRA_FAMILY_DESC)) {
            if (!w.ed.families[id]) continue;
            extra += `{HIY}${w.d.rank.familyName(id)}{NOR}\n${desc}\n`;
          }
          extra += '\n{HIY}◎ 各地師門最新名單（入門 → 二階掌門）◎{NOR}\n';
          for (const [id, e] of byFamily) {
            extra += `  ${pad(w.d.rank.familyName(id), 14)}${e.r1.join('、')} → ${e.r2.join('、') || '（尚無）'}\n`;
          }
          extra += '二階掌門要師門貢獻 20 點、經驗 5000，向本派 rank1 入門師父拜師後再 bai 掌門；contribute 看貢獻用途與兌換（本派秘笈 12、信物 8、彗星碎晶 6、專屬稱號 30）。\n';
          extra += '\n{HIY}◎ 區域稱號威懾 ◎{NOR}\n';
          extra += '每個師門稱號（以及在該區取得的劇情稱號、contribute 換到的「薪火傳人」）都會威懾該區複數型主動怪：\n';
          extra += '  1 個稱號 → 比玩家高 10 級以內不主動出手；2 個 → 20 級以內；3 個 → 30 級以內，依此類推。\n';
          extra += '只影響會重生的複數型主動怪；Boss／人物等非複數型對手不受影響。score 會顯示你目前所在區域的稱號數與威懾級距。\n';
          return me.tell((topics.family || '') + extra);
        }
        if (w.d.sect) return me.tell(w.d.sect.rulesSummary(me));
      }
      if (topics[raw]) return me.tell(topics[raw]);
      const c = w.cmds.get(raw);
      if (c && (c.level || 0) <= me.wiz) {
        return me.tell(`{HIY}${c.name}{NOR}${c.aliases?.length ? `（也可以用：${c.aliases.join('、')}）` : ''}\n用法：${c.usage || c.name}\n${c.help || ''}\n`);
      }
      me.tell('沒有這個說明主題。輸入 help 看目錄。\n');
    },
  },
  {
    name: 'commands', aliases: ['指令'], free: true, help: '列出你能用的所有指令。',
    fn(me, arg, w) {
      const list = w.cmdList.filter((c) => (c.level || 0) <= me.wiz && !c.hidden).map((c) => c.name).sort();
      let o = '你可以使用的指令：\n';
      for (let i = 0; i < list.length; i += 8) o += '  ' + list.slice(i, i + 8).map((n) => pad(n, 12)).join('') + '\n';
      me.tell(o + '輸入 help 〈指令〉 看用法。\n');
    },
  },
  {
    name: 'alias', aliases: ['別名'], free: true, usage: 'alias [縮寫] [指令]', help: '設定指令別名，$1 $2 代表參數，$* 代表全部參數，; 分隔多個指令。alias 縮寫（不帶指令）會刪除。',
    fn(me, arg) {
      if (!arg) {
        const e = Object.entries(me.aliases);
        return me.tell(e.length ? e.map(([k, v]) => `  ${pad(k, 10)}= ${v}`).join('\n') + '\n' : '你沒有設定任何別名。\n');
      }
      const [k, ...rest] = arg.split(/\s+/);
      if (!rest.length) {
        delete me.aliases[k];
        return me.tell(`刪除別名 ${k}。\n`);
      }
      if (Object.keys(me.aliases).length >= 50) return me.tell('別名最多 50 個。\n');
      me.aliases[k] = rest.join(' ');
      me.tell(`設定別名：${k} = ${me.aliases[k]}\n`);
    },
  },
  {
    name: 'set', aliases: ['設定'], free: true, usage: 'set [項目] [值]',
    help: `個人設定（只輸入 set 會列出目前的值）：
  brief on|off      移動時不顯示房間長描述
  combat full|brief 戰鬥訊息：brief 時看不到別人沒打中的招式
  numbers on|off    戰鬥中顯示傷害數字
  hpline on|off     每回合顯示一行敵我血量（telnet 預設開）
  wimpy 〈0-80〉      氣血低於這個百分比時自動逃跑，0 是關閉
  autoloot on|off   打倒怪物時自動拿走屍體上的東西
  hints on|off      新手提示
  news important|all|off  江湖動態：預設只看要事；all 連模擬玩家的勝負都顯示；off 不顯示（輸入 news 看最近紀錄）
  screenreader on|off  螢幕閱讀器模式（省略圖形符號，地圖改文字）`,
    fn(me, arg, w) {
      const [k, v] = arg.split(/\s+/);
      const on = v !== 'off' && v !== '0';
      const S = me.settings;
      switch (k) {
        case 'brief':
          S.brief = on;
          break;
        case 'combat':
          S.combat = v === 'brief' ? 'brief' : 'full';
          break;
        case 'numbers':
          S.numbers = on;
          break;
        case 'hpline':
          S.hpline = on;
          break;
        case 'wimpy': {
          const n = Math.max(0, Math.min(80, Number(v) || 0));
          S.wimpy = n;
          return me.tell(n ? `氣血低於 ${n}% 時你會自動逃跑。\n` : '自動逃跑已關閉。\n');
        }
        case 'news':
          if (!['important', 'all', 'off'].includes(v)) return me.tell('用法：set news important|all|off\n');
          S.news = v;
          break;
        case 'autoloot':
          S.autoloot = on;
          break;
        case 'hints':
          S.hints = on;
          break;
        case 'screenreader':
          S.screenreader = on;
          me.session?.data('mode', { screenreader: on });
          return me.tell(on ? '螢幕閱讀器模式已開啟：會省略血條圖形、框線與裝飾符號，地圖改成文字描述。\n' : '螢幕閱讀器模式已關閉。\n');
        case 'invis':
          if (me.wiz < 2) return me.tell('沒有這個設定。\n');
          S.invis = on;
          break;
        case undefined:
        case '': {
          const yn = (x) => (x ? 'on' : 'off');
          const hp = S.hpline ?? me.session?.conn?.kind === 'telnet';
          return me.tell(`目前設定：
  brief ${yn(S.brief)}　combat ${S.combat || 'full'}　numbers ${yn(S.numbers !== false)}　hpline ${yn(hp)}
  wimpy ${S.wimpy || 0}%　autoloot ${yn(S.autoloot)}　hints ${yn(S.hints !== false)}　news ${S.news || 'important'}　screenreader ${yn(S.screenreader)}
（輸入 help set 看說明）\n`);
        }
        default:
          return me.tell('沒有這個設定。輸入 help set 看可以設定的項目。\n');
      }
      me.tell(`設定完成：${k} ${v || ''}\n`);
    },
  },
  {
    name: 'tune', aliases: ['頻道'], free: true, usage: 'tune 〈頻道〉', help: '開關頻道：chat、rumor、newbie、nation、news（江湖動態公告）。',
    fn(me, arg, w) {
      if (!arg) return me.tell(`已關閉的頻道：${Object.keys(me.blocked).filter((k) => me.blocked[k]).join('、') || '無'}\n`);
      arg = w.d.channel?.index?.get(arg) || arg;
      me.blocked[arg] = !me.blocked[arg];
      me.tell(`【${arg}】頻道已${me.blocked[arg] ? '關閉' : '打開'}。\n`);
    },
  },
  {
    name: 'save', aliases: ['存檔'], free: true, help: '立刻存檔（系統每 5 分鐘也會自動存檔）。',
    async fn(me, arg, w) {
      await w.d.login.save(me);
      me.tell('存檔完畢。\n');
    },
  },
  {
    name: 'quit', aliases: ['離開'], free: true, help: '存檔並離開遊戲。',
    async fn(me, arg, w) {
      if (me.isFighting()) return me.tell('你正在戰鬥中，不能離開！\n');
      await w.d.login.quit(me);
    },
  },
  {
    name: 'respec', aliases: ['重配天賦'], free: true, usage: 'respec 〈膂力〉 〈悟性〉 〈根骨〉 〈身法〉', help: '20 級以前可以免費重新分配先天天賦一次（每項 10–30，總和 80）。',
    fn(me, arg, w) {
      if (me.settings.respecUsed) return me.tell('你已經重配過天賦了，只有一次機會。\n');
      const lv = w.d.leveling?.levelOf?.(me) ?? w.d.skills.power(me);
      if (lv > 20) return me.tell(`重配天賦只限 20 級以前，你已經 ${lv} 級了。\n`);
      if (me.isFighting()) return me.tell('戰鬥中沒辦法靜下心來。\n');
      const v = arg.split(/[\s,，]+/).map(Number);
      if (v.length !== 4 || v.some((x) => !Number.isInteger(x) || x < 10 || x > 30) || v.reduce((a, b) => a + b, 0) !== 80) {
        return me.tell('用法：respec 〈膂力〉 〈悟性〉 〈根骨〉 〈身法〉，每項 10–30、總和 80，例如 respec 20 20 20 20。只有一次機會。\n');
      }
      [me.attrs.str, me.attrs.int, me.attrs.con, me.attrs.dex] = v;
      me.settings.respecUsed = true;
      me.hp = Math.min(me.hp, me.maxHp);
      me.jing = Math.min(me.jing, me.maxJing);
      me.tell(`你靜坐調息，筋骨與心性都重新沉澱了一遍：膂力 ${v[0]}、悟性 ${v[1]}、根骨 ${v[2]}、身法 ${v[3]}。\n`);
      w.d.login.sendVitals(me);
    },
  },
  {
    name: 'password', aliases: ['passwd', '密碼'], free: true, usage: 'password 〈舊密碼〉 〈新密碼〉', help: '修改密碼。',
    async fn(me, arg, w) {
      if (w.storage.passwordless) return me.tell('單機版不需要密碼。\n');
      const [a, b] = arg.split(/\s+/);
      if (!a || !b || b.length < 5) return me.tell('用法：password 〈舊密碼〉 〈新密碼〉（新密碼至少 5 個字元）\n');
      if (!(await w.storage.verify(a, me.pwHash))) return me.tell('舊密碼錯誤。\n');
      me.pwHash = await w.storage.hash(b);
      await w.d.login.save(me);
      me.tell('密碼已經修改。\n');
    },
  },
  {
    name: 'top', aliases: ['排行'], free: true, usage: 'top [exp|realm|wealth|fame|tower]', help: '排行榜（經驗／境界／財富／名望／試煉塔）。百曉生兵器譜的實力榜請輸入 ranking。',
    fn(me, arg, w) {
      const key = ['exp', 'realm', 'wealth', 'fame', 'tower'].includes(arg) ? arg : 'exp';
      const names = { exp: '經驗', realm: '境界', wealth: '財富', fame: '名聲', tower: '試煉塔' };
      const rows = Object.entries(w.state.top).sort((a, b) => (b[1][key] - a[1][key]) || (b[1].exp - a[1].exp)).slice(0, 10);
      let o = `{HIY}【${names[key]}排行榜】{NOR}\n`;
      rows.forEach(([id, r], i) => {
        const val = key === 'realm' ? REALMS[r.realm].name : key === 'tower' ? `第 ${r.tower || 0} 層` : fmtNum(r[key] || 0);
        o += `  ${pad(String(i + 1), 3)}${pad(`${r.name}(${id})`, 22)}${pad(w.d.rank.familyName(r.family), 14)}${val}\n`;
      });
      me.tell(rows.length ? o : '排行榜上還沒有人。\n');
    },
  },
  {
    name: 'wizlist', aliases: ['巫師名單'], free: true, help: '列出巫師。',
    fn(me, arg, w) {
      const list = [...w.players.values()].filter((p) => p.wiz > 0);
      me.tell(list.length ? list.map((p) => `  ${WIZ_NAMES[p.wiz]} ${p.short()}`).join('\n') + '\n' : '目前沒有巫師在線上。\n');
    },
  },
];

export { Player };

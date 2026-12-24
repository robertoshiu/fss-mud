// 世界系統指令：任務、商店錢莊當鋪、法提瑪、MH、國家、社交。

import { Item, Npc } from '../entity.js';
import { findIn, findLiving } from '../parser.js';
import { pad } from '../text.js';

function npcWith(me, flag) {
  return me.room().livings().find((l) => l instanceof Npc && l.has(flag) && l.unconscious <= 0) || null;
}

function shopkeeper(me) {
  return me.room().livings().find((l) => l instanceof Npc && l.shop && l.unconscious <= 0) || null;
}

export default [
  {
    name: 'quest', aliases: ['任務'], free: true, usage: 'quest [cancel [門派名]]', help: '查看任務日誌；quest cancel [門派名] 放棄師門任務。',
    fn(me, arg, w) {
      const m = /^(?:cancel|放棄)(?:\s+(.+))?$/i.exec(String(arg || '').trim());
      if (m) return w.d.quest.cancelSect(me, m[1] || '');
      w.d.quest.log(me);
    },
  },
  // ---------- 經濟 ----------
  {
    name: 'list', aliases: ['商品'], free: true, help: '查看商人賣些什麼。',
    fn(me, arg, w) {
      const s = shopkeeper(me);
      if (!s) return me.tell('這裡沒有在做生意的人。\n');
      let o = `${s.name}販售的商品：\n`;
      for (const ref of s.shop.sells) {
        const p = w.protos.get(w.resolveId(s.proto.zone, ref));
        if (p) o += `  ${pad(`${p.name}(${p.ids?.[0] || ''})`, 30)}${p.value} 星團幣\n`;
      }
      me.tell(o + '用 buy 〈物品〉 購買。\n');
    },
  },
  {
    name: 'buy', aliases: ['買'], usage: 'buy 〈物品〉 [數量]', help: '向商人買東西。',
    fn(me, arg, w) {
      const s = shopkeeper(me);
      if (!s) return me.tell('這裡沒有在做生意的人。\n');
      const m = arg.match(/^(.+?)(?:\s+(\d+))?$/);
      const word = m?.[1];
      const n = Math.min(20, Math.max(1, Number(m?.[2]) || 1));
      const id = s.shop.sells.map((r) => w.resolveId(s.proto.zone, r)).find((id) => {
        const p = w.protos.get(id);
        return p && (p.name === word || (p.ids || []).map((x) => x.toLowerCase()).includes(String(word).toLowerCase()));
      });
      if (!id) return s.say('我這裡沒有賣這個。');
      const p = w.protos.get(id);
      const price = p.value * n;
      if (me.gold < price) return s.say(`${n > 1 ? `${n} 份` : ''}${p.name}要 ${price} 星團幣，你的錢不夠喔。`);
      const I = w.d.items;
      if (I && I.carried(me) + (p.weight ?? 1) * n > I.maxWeight(me)) return s.say(`你身上已經太重了，帶不走${n > 1 ? `${n} 份` : ''}${p.name}。`);
      me.gold -= price;
      for (let i = 0; i < n; i++) w.clone(id).moveTo(me);
      me.tell(`你花了 ${price} 星團幣，向${s.name}買下${n > 1 ? `${n}${p.unit || '個'}` : ''}${p.name}。\n`);
      me.room().broadcast(`${me.name}向${s.name}買了些東西。\n`, me);
    },
  },
  {
    name: 'sell', aliases: ['賣', 'pawn'], usage: 'sell 〈物品〉 [數量|all]', help: '把東西賣掉（四成價）：當鋪什麼都收，武器鋪收武器、防具鋪收防具，其他商店也收自己有在賣的同類東西。一次賣多個：sell 獸皮 5、sell 獸皮 all（或 sell all 獸皮）。穿戴中的、劇情物品不會被賣掉。',
    fn(me, arg, w) {
      const S = w.d.service;
      let word = arg.trim();
      let want = 1;
      let m = word.match(/^(?:all|全部)\s+(.+)$/i);
      if (m) [word, want] = [m[1], Infinity];
      else if ((m = word.match(/^(.+?)\s+(all|全部|\d+)$/i))) [word, want] = [m[1], /^\d+$/.test(m[2]) ? Math.max(1, Number(m[2])) : Infinity];
      // 同名的東西優先賣沒穿戴的那一件
      const it = findIn(me.inv, word, (o) => o instanceof Item && !o.equipped) || findIn(me.inv, word, (o) => o instanceof Item);
      const anyShop = npcWith(me, 'pawn') || shopkeeper(me);
      if (!anyShop) return me.tell('這裡沒有收東西的地方，得去當鋪或商店。\n');
      if (!it) return me.tell('你身上沒有這樣東西。\n');
      const s = S.buyerFor(me, it);
      if (!s) return anyShop.say(`${it.name}我這裡不收，拿去當鋪或專門的店問問吧。`);
      if (it.has('quest')) return s.say('這東西看起來很重要，我可不敢收。');
      if (it.equipped) return me.tell(`你得先卸下${it.name}。\n`);
      const unit = Math.floor(it.value * 0.4);
      if (unit <= 0) return s.say('這東西不值錢，我不收。');
      // 一般品質、沒強化的同一種東西才算「相同物品」；精良以上或強化過的一次只賣一件
      const plain = (o) => !(o.quality && o.quality !== 'common') && !o.plus;
      const batch = plain(it) && want > 1
        ? me.inv.filter((o) => o instanceof Item && o.protoId === it.protoId && !o.equipped && !o.has('quest') && plain(o)).slice(0, want)
        : [it];
      const total = batch.reduce((a, o) => a + Math.floor(o.value * 0.4), 0);
      for (const o of batch) o.moveTo(null);
      me.gold += total;
      const n = batch.length;
      me.tell(`你把${n > 1 ? `${n}${it.unit || '個'}` : ''}${it.name}賣給${s.name}，得到 ${total} 星團幣。\n`);
      w.d.ui?.push(me, 'inv');
    },
  },
  {
    name: 'value', aliases: ['估價'], free: true, usage: 'value 〈物品〉', help: '請當鋪或商店估價。',
    fn(me, arg, w) {
      const it = findIn(me.inv, arg, (o) => o instanceof Item);
      const anyShop = npcWith(me, 'pawn') || shopkeeper(me);
      if (!anyShop) return me.tell('這裡沒有人幫你估價。\n');
      if (!it) return me.tell('你身上沒有這樣東西。\n');
      const s = w.d.service.buyerFor(me, it);
      if (!s) return anyShop.say(`${it.name}我這裡不收。`);
      s.say(it.has('quest') ? '這東西我不收。' : `${it.name}嘛……我出 ${Math.floor(it.value * 0.4)} 星團幣。`);
    },
  },
  {
    name: 'deposit', aliases: ['存錢'], usage: 'deposit 〈數目〉|all', help: '在錢莊存錢，死了也不會少。',
    fn(me, arg) {
      if (!npcWith(me, 'banker') && !me.room().has('bank')) return me.tell('這裡不是錢莊。\n');
      const n = arg === 'all' ? me.gold : Number(arg);
      if (!n || n <= 0 || n > me.gold) return me.tell('你沒有那麼多錢。\n');
      me.gold -= n;
      me.bank += n;
      me.tell(`你存了 ${n} 星團幣，存款共 ${me.bank}。\n`);
    },
  },
  {
    name: 'withdraw', aliases: ['提款'], usage: 'withdraw 〈數目〉|all', help: '從錢莊領錢。',
    fn(me, arg) {
      if (!npcWith(me, 'banker') && !me.room().has('bank')) return me.tell('這裡不是錢莊。\n');
      const n = arg === 'all' ? me.bank : Number(arg);
      if (!n || n <= 0 || n > me.bank) return me.tell('你的存款沒有那麼多。\n');
      me.bank -= n;
      me.gold += n;
      me.tell(`你領了 ${n} 星團幣，存款剩 ${me.bank}。\n`);
    },
  },
  {
    name: 'balance', aliases: ['存款'], free: true, help: '查詢存款。',
    fn(me) {
      me.tell(`你身上有 ${me.gold} 星團幣，錢莊存款 ${me.bank} 星團幣。\n`);
    },
  },
  {
    name: 'store', aliases: ['寄存'], usage: 'store 〈物品〉', help: '在錢莊把物品存進倉庫（最多 40 格），死了也不會掉。',
    fn(me, arg, w) {
      const it = findIn(me.inv, arg, (o) => o instanceof Item);
      if (!it) return me.tell('你身上沒有這樣東西。\n');
      w.d.items.store(me, it);
    },
  },
  {
    name: 'retrieve', aliases: ['取出'], usage: 'retrieve 〈#編號|物品〉', help: '在錢莊從倉庫取出物品。',
    fn(me, arg, w) {
      w.d.items.retrieve(me, arg);
    },
  },
  {
    name: 'storage', aliases: ['倉庫'], free: true, help: '查看你在錢莊倉庫裡存放的物品（在哪裡都能看）。',
    fn(me, arg, w) {
      w.d.items.list(me);
    },
  },
  {
    name: 'enhance', aliases: ['強化'], usage: 'enhance 〈裝備〉', help: '請鐵匠強化裝備（王都鐵匠鋪、防具鋪，或各異界的鑄兵師），最多 +10。每級武器傷害 +6%、防具護甲 +1；+4 以上要用彗星碎晶，失敗不會損壞裝備。look 裝備可以看到強化前後的數值、費用與成功率（help enhance）。',
    fn(me, arg, w) {
      const it = findIn(me.inv, arg, (o) => o instanceof Item);
      if (!it) return me.tell('你身上沒有這樣東西。\n');
      w.d.items.enhance(me, it);
    },
  },
  // ---------- 法提瑪 ----------
  {
    name: 'fatima', aliases: ['法提瑪'], free: true, usage: 'fatima [talk|stay|follow]', help: '查看你的法提瑪，或和她互動。',
    fn(me, arg, w) {
      if (!arg) return w.d.fatima.status(me);
      w.d.fatima.command(me, arg);
    },
  },
  {
    name: 'attend', aliases: ['報名'], help: '在法提瑪工房報名參加披露會，讓法提瑪選擇主人。',
    fn(me, arg, w) {
      w.d.fatima.attend(me);
    },
  },
  // ---------- MH ----------
  {
    name: 'board', aliases: ['搭乘'], usage: 'board [機型代號]', help: '在機庫搭乘你的 MH。',
    fn(me, arg, w) {
      w.d.mecha.board(me, arg);
    },
  },
  {
    name: 'disembark', aliases: ['下機'], help: '離開 MH，機體會自動回到機庫。',
    fn(me, arg, w) {
      if (me.isFighting()) return me.tell('戰鬥中打開駕駛艙等於找死！\n');
      w.d.mecha.disembark(me);
    },
  },
  {
    name: 'fire', aliases: ['發射'], usage: 'fire buster', help: '發射 MH 的破壞發射器，範圍重創。非戰區使用違反星團法，會被通緝。',
    fn(me, arg, w) {
      if (arg !== 'buster') return me.tell('用法：fire buster\n');
      w.d.mecha.fireBuster(me);
    },
  },
  {
    name: 'mhbuy', aliases: ['買機'], usage: 'mhbuy [機型代號]', help: '向機庫長購買 MH；不加代號會列出機型。',
    fn(me, arg, w) {
      const s = npcWith(me, 'mhdealer');
      if (!s) return me.tell('這裡沒有賣 MH 的人。\n');
      w.d.mecha.buy(me, s, arg);
    },
  },
  {
    name: 'refit', aliases: ['改裝', 'tuneup', 'tune-up', 'MH改裝'], free: true, usage: 'refit [engine|armor|sword|引擎|裝甲|光劍]', help: '在機庫改裝已搭乘的 MH：引擎（火力 +8%／階）、裝甲（裝甲 +12%／耐久 +10%／階）、光劍（雷射劍等，傷害 +10%／階），各 3 階，消耗星團幣與彗星碎晶／核晶；永久保留、不可重置。不加部位看現況與費用。',
    fn(me, arg, w) {
      return w.d.mecha.refit(me, arg);
    },
  },
  {
    name: 'resonance', aliases: ['共鳴', 'syncburst', 'sync-burst', '同步共鳴', 'sync'], free: true, usage: 'resonance [guard|status]（共鳴／sync burst）', help: '法提瑪同步共鳴：在 MH 上、法提瑪在身邊、同步率≥90%、能量≥30 且冷卻完成時，消耗 30 能量蓄勢。預設下一次 MH 攻擊必中並依性格倍率增傷（1.9–2.3 倍）；resonance guard 改為代償防禦，抵銷下一次擊毀座機的致命傷並回復部分氣血。每場戰鬥一次，冷卻 600 pulses。',
    fn(me, arg, w) {
      return w.d.mecha.resonance(me, arg);
    },
  },
  // ---------- 國家與社交 ----------
  {
    name: 'nation', aliases: ['國家'], usage: 'nation [found|invite|join|leave|kick|appoint|donate|disband|list]', help: '萬王之王的國家系統。',
    fn(me, arg, w) {
      if (arg && !/^(found|invite|join|leave|kick|appoint|donate|disband|list)\b/.test(arg)) {
        return w.d.channel.handle(me, 'nation', arg) || null;
      }
      w.d.nation.command(me, arg);
    },
  },
  {
    name: 'claim', aliases: ['占領'], help: '替你的國家占領這處無主據點（或擊敗守衛後奪取別國據點）。',
    fn(me, arg, w) {
      w.d.nation.claim(me);
    },
  },
  {
    // 網頁客戶端要求重送面板資料；不產生文字輸出
    name: 'ui', free: true, hidden: true, help: '（網頁客戶端內部使用）',
    fn(me, arg, w) {
      // 畫面上有房間卡的客戶端會送 ui card on：走路時文字紀錄只留一行，描述與人物看卡片
      const card = /^card (on|off)$/.exec(arg);
      if (card) {
        if (me.session) me.session.card = card[1] === 'on';
        return;
      }
      const panel = ['inv', 'skills', 'quest', 'sects', 'shop', 'map', 'here'].includes(arg) ? arg : null;
      w.d.ui.push(me, panel, true);
    },
  },
  {
    name: 'guide', aliases: ['攻略', 'walkthrough'], free: true, usage: 'guide [xiuxian|linggen|bottle|fabao|deploy|pet|aura|realm|ascend]',
    help: '攻略：依你目前的實力說明現在這個階段該做什麼、去哪裡練功、哪裡補給，以及下一個階段。guide <主題> 可看修仙新功能完整玩法（guide xiuxian 看總覽；guide aura 看各界權限）。',
    fn(me, arg, w) {
      w.d.guide?.tick(me);
      w.d.guide?.checkHints?.(me);
      const raw = String(arg || '').trim();
      if (raw) {
        const out = w.d.guide?.topic?.(me, raw);
        if (out) return me.tell(String(out).endsWith('\n') ? out : `${out}\n`);
        return;
      }
      w.d.service.guide(me);
    },
  },
  {
    name: 'features', aliases: ['功能', '系統總覽', 'feature'], free: true, usage: 'features [系統代號]',
    help: '原版復刻系統總覽：依你的實力列出已解鎖／未解鎖系統、入口指令與 travel 地點；features 〈代號〉 看詳情。',
    fn(me, arg, w) {
      me.tell(w.d.guide.features(me, arg || ''));
    },
  },
  {
    name: 'rest', aliases: ['sleep', '休息', '住店', '睡覺'], usage: 'rest', help: '在旅店、客棧、神殿或異界入口休息：氣血、精神、內力全滿，順便吃飽喝足。實力 20 以下免費，之後收一點錢。找最近的休息處：travel 旅店。',
    fn(me, arg, w) {
      w.d.service.rest(me);
    },
  },
  {
    name: 'work', aliases: ['打工', '幹活'], usage: 'work', help: '在麥田、農舍、雜貨鋪、市集、酒館、機庫、碼頭、鏢局等地方打工賺錢，每次耗一點精神。找最近可以打工的地方：travel 打工。',
    fn(me, arg, w) {
      w.d.service.work(me);
    },
  },
  {
    name: 'intel', aliases: ['情報', '打聽'], free: true, usage: 'intel [武器|防具|秘笈|名字]', help: '打聽這個世界哪裡拿得到武器、防具與武功秘笈：哪個首領或菁英會掉、誰身上帶著、哪裡地上撿得到、哪家店有賣、完成哪條劇情能拿到。',
    fn(me, arg, w) {
      w.d.service.intel(me, arg || '');
    },
  },
  {
    name: 'hunt', aliases: ['練功', '打怪', '練級'], free: true, usage: 'hunt [go]', help: '列出附近適合你等級練功的怪物：等級、會不會主動攻擊、一次幾隻、估計勝算與怎麼走過去。travel 練功 走到最近還有怪的地方；hunt go 走過去並直接開打（連續練功用）。',
    fn(me, arg, w) {
      if (/^(go|開打|走)$/i.test(arg)) return w.d.service.huntGo(me);
      w.d.service.hunt(me);
    },
  },
  {
    name: 'supply', aliases: ['補給'], free: true, help: '列出附近最近的休息處、食物商店、水源與打工處，以及怎麼走過去。',
    fn(me, arg, w) {
      w.d.service.supply(me);
    },
  },
  {
    name: 'friend', aliases: ['好友'], free: true, usage: 'friend [add|remove] [玩家代號]', help: '好友名單：friend 看名單與上線狀態，friend add 〈代號〉 加好友，friend remove 〈代號〉 移除。好友上線、下線時會通知你。',
    fn(me, arg, w) {
      const [sub, who] = arg.split(/\s+/);
      w.d.social.friend(me, sub, who);
    },
  },
  {
    name: 'next', aliases: ['下一步'], free: true, help: '不知道該做什麼時，給你兩三個建議。完整的流程看 guide（攻略）。',
    fn(me, arg, w) {
      w.d.guide?.tick(me);
      const tips = w.d.guide.next(me);
      me.tell(`{HIG}◎ 下一步建議 ◎{NOR}\n${tips.map((t, i) => `  ${i + 1}. ${t}`).join('\n')}\n`);
    },
  },
  {
    name: 'swear', aliases: ['結拜'], usage: 'swear 〈玩家〉', help: '和身邊的玩家結拜，雙方都要輸入。',
    fn(me, arg, w) {
      w.d.social.swear(me, findLiving(me, arg));
    },
  },
  {
    name: 'propose', aliases: ['求婚'], usage: 'propose 〈玩家〉', help: '在星辰神殿向身邊的玩家求婚。',
    fn(me, arg, w) {
      w.d.social.propose(me, findLiving(me, arg));
    },
  },
  {
    name: 'accept', aliases: ['答應'], usage: 'accept 〈玩家〉', help: '答應對方的求婚。',
    fn(me, arg, w) {
      w.d.social.accept(me, findLiving(me, arg));
    },
  },
  {
    name: 'divorce', aliases: ['離婚'], usage: 'divorce yes', help: '在星辰神殿辦理離婚。',
    fn(me, arg, w) {
      w.d.social.divorce(me, arg);
    },
  },
];

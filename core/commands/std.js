// 標準指令：觀察、移動、物品、裝備、飲食、跟隨。

import { Item, Living, Player } from '../entity.js';
import { findIn, findItem, findLiving } from '../parser.js';
import { DIR_ALIASES, cnum } from '../text.js';
import { SLOT_NAMES } from '../daemons/move.js';

function takeAll(me, from, w) {
  const list = from.inv.filter((o) => o instanceof Item && !o.has('noget') && !o.equipped);
  if (!list.length && !from.gold) return me.tell('沒有東西可以拿。\n');
  const taken = [];
  for (const it of list) {
    if (w.d.items && !w.d.items.canCarry(me, it)) {
      me.tell(`你身上太重了，拿不動${it.short()}。\n`);
      continue;
    }
    it.moveTo(me);
    taken.push(it);
    me.tell(`你撿起${w.d.items ? w.d.items.colorName(it) : it.short()}。\n`);
  }
  if (from.gold) {
    me.gold += from.gold;
    me.tell(`你拿到了 ${from.gold} 枚星團幣。\n`);
    from.gold = 0;
  }
  me.room().broadcast(`${me.name}從${from === me.room() ? '地上' : from.name + '裡'}撿起了一些東西。\n`, me);
  for (const it of taken) w.d.quest?.onGet(me, it);
}

export default [
  {
    name: 'look', aliases: ['l', '看'], free: true, usage: 'look [目標|方向|細節]',
    help: '觀察四周、某個人、某件物品、某個方向或房間裡的細節。',
    fn(me, arg, w) {
      if (!arg) return w.d.move.look(me);
      const room = me.room();
      const dir = DIR_ALIASES[arg];
      if (dir && room.exits[dir]) {
        const r = w.room(room.exits[dir]);
        return me.tell(r ? `往那邊看去，是${r.name}。\n` : '那邊一片模糊。\n');
      }
      const t = findIn(room.inv, arg) || findIn(me.inv, arg);
      if (t) return w.d.move.lookAt(me, t);
      const d = room.detail(arg);
      if (d) return me.tell(d + '\n');
      if (arg === 'fatima' || arg === '法提瑪') return w.d.fatima?.status(me);
      me.tell('你要看什麼？\n');
    },
  },
  {
    name: 'exits', aliases: ['出口'], free: true, help: '列出這裡的出口。',
    fn(me, arg, w) {
      w.d.move.exits(me);
    },
  },
  {
    name: 'map', aliases: ['地圖'], free: true, help: '顯示附近的小地圖。',
    fn(me, arg, w) {
      w.d.move.map(me);
    },
  },
  {
    name: 'go', aliases: ['走'], usage: 'go 〈方向〉', help: '往某個方向走。也可以直接輸入方向，例如 n、north、北。',
    fn(me, arg, w) {
      const d = DIR_ALIASES[arg] || arg;
      if (!d) return me.tell('你要往哪裡走？\n');
      w.d.move.go(me, d);
    },
  },
  {
    name: 'get', aliases: ['take', '撿', '拿'], usage: 'get 〈物品〉|all [from 〈容器〉]',
    help: '撿起地上的東西，或從屍體裡拿東西：get all from corpse。',
    fn(me, arg, w) {
      if (me.ghost) return me.tell('你只是一縷魂魄，碰不到任何東西。\n');
      if (!arg) return me.tell('你要撿什麼？\n');
      const m = arg.match(/^(.+?)\s+from\s+(.+)$/i);
      const room = me.room();
      if (m) {
        const box = findIn([...room.inv, ...me.inv], m[2], (o) => o instanceof Item && o.isContainer);
        if (!box) return me.tell('這裡沒有那樣容器。\n');
        if (m[1] === 'all') return takeAll(me, box, w);
        if (/^(gold|money|錢|星團幣|銀兩|銀子)$/.test(m[1])) {
          if (!box.gold) return me.tell('裡面沒有錢。\n');
          me.gold += box.gold;
          me.tell(`你從${box.name}裡拿到 ${box.gold} 枚星團幣。\n`);
          box.gold = 0;
          return;
        }
        const it = findIn(box.inv, m[1], (o) => o instanceof Item);
        if (!it) return me.tell(`${box.name}裡沒有這樣東西。\n`);
        if (w.d.items && !w.d.items.canCarry(me, it)) return me.tell(`你身上的東西太重了，拿不動${it.name}。\n`);
        it.moveTo(me);
        me.tell(`你從${box.name}裡拿出${it.short()}。\n`);
        return w.d.quest?.onGet(me, it);
      }
      if (arg === 'all') return takeAll(me, room, w);
      const it = findIn(room.inv, arg, (o) => o instanceof Item);
      if (!it) return me.tell('這裡沒有這樣東西。\n');
      if (it.has('noget')) return me.tell(`${it.name}拿不起來。\n`);
      if (w.d.items && !w.d.items.canCarry(me, it)) return me.tell(`你身上的東西太重了，拿不動${it.name}。（負重 ${w.d.items.carried(me)}/${w.d.items.maxWeight(me)}）\n`);
      it.moveTo(me);
      me.tell(`你撿起${it.short()}。\n`);
      room.broadcast(`${me.name}撿起${it.short()}。\n`, me);
      w.d.quest?.onGet(me, it);
    },
  },
  {
    name: 'drop', aliases: ['丟'], usage: 'drop 〈物品〉|all',
    help: '丟下身上的東西。任務物品不能丟。',
    fn(me, arg) {
      if (!arg) return me.tell('你要丟什麼？\n');
      const room = me.room();
      const list = arg === 'all' ? me.inv.filter((o) => o instanceof Item && !o.equipped) : [findIn(me.inv, arg, (o) => o instanceof Item)];
      if (!list[0]) return me.tell('你身上沒有這樣東西。\n');
      for (const it of list) {
        if (it.has('quest')) {
          me.tell(`${it.name}很重要，你捨不得丟。\n`);
          continue;
        }
        if (it.equipped) {
          me.tell(`你得先卸下${it.name}。\n`);
          continue;
        }
        it.moveTo(room);
        me.tell(`你丟下${it.short()}。\n`);
        room.broadcast(`${me.name}丟下${it.short()}。\n`, me);
      }
    },
  },
  {
    name: 'give', aliases: ['給', '轉帳'], usage: 'give 〈物品〉 to 〈對象〉  或  give 〈數目〉 星團幣 to 〈玩家〉  或  give 〈玩家〉 〈數目〉 [星團幣]',
    help: '把東西或星團幣交給別人（星團幣支援同房間或線上跨房轉給其他玩家）。交任務物品給 NPC 也用這個指令；把兵器或防具給模擬玩家，他們會換上更好的裝備。',
    fn(me, arg, w) {
      const trimmed = String(arg || '').trim();
      const findOnlinePlayer = (key) => {
        const q = String(key || '').trim().toLowerCase();
        if (!q) return null;
        for (const pl of w.players?.values?.() || []) {
          if (pl === me) continue;
          if (pl.id?.toLowerCase() === q || pl.name?.toLowerCase() === q) return pl;
        }
        return null;
      };
      const transferGold = (targetKey, amountStr) => {
        const n = Math.floor(Number(amountStr));
        if (!Number.isFinite(n) || n <= 0) return me.tell('請輸入大於 0 的星團幣數額。\n');
        if (n > me.gold) return me.tell(`你身上只有 ${me.gold} 枚星團幣，不夠給出 ${n} 枚。\n`);
        const local = findLiving(me, targetKey);
        const t = (local && local !== me) ? local : findOnlinePlayer(targetKey);
        if (!t || t === me) return me.tell('找不到這位玩家（對方需在同房間或在線上）。\n');
        if (!(t instanceof Player)) return me.tell(`${t.name}不是玩家，星團幣只能交給其他玩家。\n`);
        me.gold -= n;
        t.gold = (t.gold || 0) + n;
        const sameRoom = me.room() && t.room() === me.room();
        me.tell(`{HIY}你給了${t.name} ${n} 枚星團幣（餘額 ${me.gold} 枚）。{NOR}\n`);
        t.tell(`{HIY}${me.name}給了你 ${n} 枚星團幣（目前持有 ${t.gold} 枚）。{NOR}\n`);
        if (sameRoom) me.room().broadcast(`${me.name}拿出一袋星團幣交給了${t.name}。\n`, me, t);
        w.d.login?.sendVitals?.(me);
        w.d.login?.sendVitals?.(t);
        w.d.ui?.push?.(me, 'inv');
        w.d.ui?.push?.(t, 'inv');
      };

      const m = trimmed.match(/^(.+?)\s+to\s+(.+)$/i);
      if (m) {
        const gm = m[1].match(/^(\d+)(?:\s*(?:gold|coins?|g|星團幣|幣|錢|兩|銀兩|銀子))?$/i);
        if (gm) return transferGold(m[2], gm[1]);
        const t = findLiving(me, m[2]);
        if (!t || t === me) return me.tell('這裡沒有這個人。\n');
        const it = findIn(me.inv, m[1], (o) => o instanceof Item);
        if (!it) return me.tell('你身上沒有這樣東西。\n');
        if (it.equipped) return me.tell(`你得先卸下${it.name}。\n`);
        // 任務物品只能交給任務指定的 NPC（由 quest.onGive 判定）；不可轉交其他玩家或當成禮物送掉。
        if (it.has('quest') && t instanceof Player) return me.tell(`${it.name}是任務物品，不能交給別人。\n`);
        if (!(t instanceof Player)) {
          if (t.sim && w.d.sim.giveGear(me, t, it)) return;
          if (w.d.quest?.onGive(me, t, it)) return;
          if (t.isFatima && t.owner === me) return w.d.fatima.gift(me, it);
          return me.tell(`${t.name}對你搖了搖頭，看來不想要這個東西。\n`);
        }
        it.moveTo(t);
        me.tell(`你把${it.short()}交給${t.name}。\n`);
        t.tell(`${me.name}給了你${it.short()}。\n`);
        me.room().broadcast(`${me.name}把${it.short()}交給${t.name}。\n`, me, t);
        w.d.ui?.push?.(me, 'inv');
        w.d.ui?.push?.(t, 'inv');
        return;
      }

      // 直覺語序：give 〈玩家〉 〈數目〉 [星團幣|gold|幣|錢]
      const directGold = trimmed.match(/^(\S+)\s+(\d+)(?:\s*(?:gold|coins?|g|星團幣|幣|錢|兩|銀兩|銀子))?$/i);
      if (directGold) return transferGold(directGold[1], directGold[2]);
      return me.tell('用法：give 〈物品〉 to 〈對象〉  或  give 〈玩家〉 〈數目〉 星團幣\n');
    },
  },
  {
    name: 'inventory', aliases: ['i', 'inv', '背包'], free: true, help: '看你身上帶了什麼。',
    fn(me, arg, w) {
      const items = me.inv.filter((o) => o instanceof Item);
      const I = w.d.items;
      let out = I ? `負重 ${I.carried(me)}/${I.maxWeight(me)}。` : '';
      out += `你身上帶著 ${me.gold} 枚星團幣`;
      if (!items.length) return me.tell(out + '，除此之外什麼也沒有。\n');
      out += '，還有：\n';
      for (const line of w.d.move.groupItems(items.filter((x) => !x.equipped))) out += `  ${line}\n`;
      for (const it of items.filter((x) => x.equipped)) out += `  {HIW}□{NOR}${I ? I.colorName(it) : it.short()}（${SLOT_NAMES[it.equipped]}）\n`;
      me.tell(out);
    },
  },
  {
    name: 'wield', aliases: ['裝備', '持'], usage: 'wield 〈武器〉 [右手|左手]', help: '拿起武器。雙手可以各拿一把：雙劍、雙刀、一劍一刀都行；鞭、槍只能一手拿（另一手可以配劍或刀）。兩把的傷害與詞綴效果直接疊加；出招時左右手輪流，各用自己兵器的武功（劍用劍法、刀用刀法），兩邊的絕招都能施展。沒指定手時先拿右手，右手有了就拿左手，兩手都有時換掉右手。強力的兵器需要一定的修真境界才駕馭得了。',
    fn(me, arg, w) {
      const HANDS = { right: 'weapon', 右手: 'weapon', main: 'weapon', left: 'offhand', 左手: 'offhand', off: 'offhand', offhand: 'offhand' };
      let word = arg;
      let hand = null;
      const m = String(arg).match(/^(.+?)\s+(right|left|main|off|offhand|右手|左手)$/i);
      if (m) {
        word = m[1];
        hand = HANDS[m[2].toLowerCase()] || HANDS[m[2]];
      }
      const it = findIn(me.inv, word, (o) => o instanceof Item && !o.equipped) || findIn(me.inv, word, (o) => o instanceof Item);
      if (!it) return me.tell('你身上沒有這樣東西。\n');
      if (!it.weapon) return me.tell(`${it.name}不是武器。\n`);
      if (it.equipped) return me.tell(`你已經用${it.equipped === 'offhand' ? '左手' : '右手'}拿著${it.name}了。\n`);
      const why = w.d.items?.canEquip(me, it);
      if (why) return me.tell(why + '\n');
      // 沒指定：右手空著拿右手，否則左手空著拿左手，兩手都有就換掉右手
      const slot = hand || (!me.equip.weapon ? 'weapon' : !me.equip.offhand ? 'offhand' : 'weapon');
      // 雙持限制：劍、刀可以兩手都拿（雙劍、雙刀、一劍一刀）；鞭、槍（以及其他兵器）只能一手拿，另一手只能配劍或刀
      const DUAL = ['sword', 'blade'];
      const other = me.equip[slot === 'weapon' ? 'offhand' : 'weapon'];
      if (other?.weapon && !DUAL.includes(it.weapon.skill) && !DUAL.includes(other.weapon.skill)) {
        const label = (x) => `${x.name}（${w.d.skills.name(x.weapon.skill)}）`;
        return me.tell(`${label(it)}和${label(other)}不能雙手各拿一把：鞭、槍這類兵器只能一手拿，另一手只能配劍或刀。先卸下${other.name}（remove）。\n`);
      }
      const old = me.equip[slot];
      if (old) {
        old.equipped = null;
        me.tell(`你放下了${old.name}。\n`);
      }
      me.equip[slot] = it;
      it.equipped = slot;
      const h = slot === 'offhand' ? '左手' : '右手';
      me.act(`${me.name}${h}握住了${it.short()}。\n`, `你${h}握住了${it.short()}。\n`);
      if (me.weapons().length === 2) {
        const S = w.d.skills;
        const [r, l] = me.weapons();
        const art = (it) => S.list(me, it.weapon.skill).map((x) => S.name(x)).join('、') || S.name(it.weapon.skill);
        me.tell(`{HIC}你雙手各持一把兵器，傷害與詞綴效果疊加。出招時左右手輪流：右手${r.name}使${art(r)}、左手${l.name}使${art(l)}；兩邊的絕招都能施展。{NOR}\n`);
      }
    },
  },
  {
    name: 'wear', aliases: ['穿', '戴'], usage: 'wear 〈防具〉|all', help: '穿上防具。強力的護具需要一定的修真境界；飾品有兩格（飾品一、飾品二），可同時戴兩件。',
    fn(me, arg, w) {
      const list = arg === 'all' ? me.inv.filter((o) => o instanceof Item && o.armor && !o.equipped) : [findIn(me.inv, arg, (o) => o instanceof Item)];
      if (!list[0]) return me.tell(arg === 'all' ? '你沒有可以穿的東西。\n' : '你身上沒有這樣東西。\n');
      for (const it of list) {
        if (!it.armor) {
          me.tell(`${it.name}不能穿在身上。\n`);
          continue;
        }
        if (it.equipped) continue;
        const why = w.d.items?.canEquip(me, it);
        if (why) {
          me.tell(why + '\n');
          continue;
        }
        let slot = it.armor.slot;
        if (slot === 'accessory') {
          // 飾品有兩格：先填飾品一，再填飾品二；兩格都滿就拒絕第三件。
          slot = !me.equip.accessory ? 'accessory' : !me.equip.accessory2 ? 'accessory2' : null;
          if (!slot) {
            me.tell(`你已經戴著${me.equip.accessory.name}和${me.equip.accessory2.name}兩件飾品了；先用 remove 卸下一件。\n`);
            continue;
          }
        }
        if (me.equip[slot]) {
          me.tell(`你已經穿著${me.equip[slot].name}了。\n`);
          continue;
        }
        me.equip[slot] = it;
        it.equipped = slot;
        me.act(`${me.name}穿上了${it.short()}。\n`, `你穿上了${it.short()}。\n`);
      }
    },
  },
  {
    name: 'remove', aliases: ['unwield', '脫', '卸'], usage: 'remove 〈裝備〉|all', help: '卸下武器或防具。',
    fn(me, arg) {
      const list = arg === 'all' ? me.inv.filter((o) => o.equipped) : [findIn(me.inv, arg, (o) => o instanceof Item && o.equipped)];
      if (!list[0]) return me.tell('你沒有裝備這樣東西。\n');
      for (const it of list) {
        delete me.equip[it.equipped];
        it.equipped = null;
        me.act(`${me.name}卸下了${it.short()}。\n`, `你卸下了${it.short()}。\n`);
      }
      // 右手的卸下了、左手還有：換到右手（出招看右手）
      if (!me.equip.weapon && me.equip.offhand) {
        me.equip.weapon = me.equip.offhand;
        me.equip.weapon.equipped = 'weapon';
        delete me.equip.offhand;
        me.tell(`你把${me.equip.weapon.name}換到了右手。\n`);
      }
    },
  },
  {
    name: 'eat', aliases: ['吃'], usage: 'eat 〈食物〉｜eat best', help: '吃東西。丹藥也用 eat 服下；eat best 自動服下背包中療傷（回復氣血）效果最好的丹藥。',
    fn(me, arg, w) {
      if (['best', 'heal', '療傷', '療傷藥'].includes(String(arg || '').trim().toLowerCase())) {
        const pills = me.inv.filter((o) => o instanceof Item && o.pill?.effect === 'hp' && o.pill.amount > 0);
        if (!pills.length) return me.tell('你身上沒有療傷丹藥（可到藥鋪買金創藥）。\n');
        if (me.hp >= me.maxHp) return me.tell('你的氣血已經滿了，不必服藥。\n');
        const best = pills.reduce((a, b) => (b.pill.amount > a.pill.amount ? b : a));
        return w.d.cultivate.usePill(me, best);
      }
      const it = findIn(me.inv, arg, (o) => o instanceof Item);
      if (!it) return me.tell('你身上沒有這樣東西。\n');
      if (it.pill) return w.d.cultivate.usePill(me, it);
      if (it.type !== 'food') return me.tell(`${it.name}不能吃。\n`);
      if (me.food >= me.maxFood) return me.tell('你已經吃得很飽了。\n');
      me.food = Math.min(me.maxFood, me.food + it.food);
      me.act(`${me.name}拿起${it.name}吃了起來。\n`, `你吃下了${it.name}。${me.food >= me.maxFood ? '你覺得飽了。' : ''}\n`);
      it.moveTo(null);
    },
  },
  {
    name: 'drink', aliases: ['喝'], usage: 'drink [水袋]', help: '喝水。在有水源的地方可以直接 drink。',
    fn(me, arg, w) {
      if (me.water >= me.maxWater) return me.tell('你一點也不渴。\n');
      const room = me.room();
      if (!arg && (room.detail('井') || room.detail('泉') || room.detail('水') || room.has('water'))) {
        me.water = me.maxWater;
        return me.act(`${me.name}捧起水來喝了幾口。\n`, '你捧起清水喝了個痛快。\n');
      }
      const it = arg ? findIn(me.inv, arg, (o) => o instanceof Item) : me.inv.find((o) => o.drink);
      if (!it || !it.drink) return me.tell('你沒有可以喝的東西。\n');
      if (it.uses <= 0) return me.tell(`${it.name}已經空了。\n`);
      it.uses--;
      me.water = Math.min(me.maxWater, me.water + it.drink);
      me.act(`${me.name}拿起${it.name}喝了一口。\n`, `你拿起${it.name}喝了一口。${it.uses <= 0 ? `${it.name}已經空了。` : ''}\n`);
    },
  },
  {
    name: 'fill', aliases: ['裝水'], usage: 'fill 〈水袋〉', help: '在有水源的地方把水袋裝滿。',
    fn(me, arg) {
      const room = me.room();
      if (!(room.detail('井') || room.detail('泉') || room.detail('水') || room.has('water'))) return me.tell('這裡沒有水源。\n');
      const it = arg ? findIn(me.inv, arg, (o) => o instanceof Item) : me.inv.find((o) => o.drink);
      if (!it || !it.drink) return me.tell('你沒有可以裝水的容器。\n');
      it.uses = 5;
      me.tell(`你把${it.name}裝滿了水。\n`);
    },
  },
  {
    name: 'follow', aliases: ['跟隨'], usage: 'follow 〈對象〉|none', help: '跟著某人行動；follow none 停止跟隨。',
    fn(me, arg) {
      if (!arg || arg === 'none') {
        if (me.leader) {
          me.leader.followers = me.leader.followers.filter((x) => x !== me);
          me.leader.tell(`${me.name}不再跟隨你了。\n`);
          me.leader = null;
        }
        return me.tell('你不再跟隨任何人。\n');
      }
      const t = findLiving(me, arg);
      if (!t || t === me) return me.tell('這裡沒有這個人。\n');
      if (me.leader) me.leader.followers = me.leader.followers.filter((x) => x !== me);
      me.leader = t;
      t.followers.push(me);
      me.tell(`你決定跟隨${t.name}一起行動。\n`);
      t.tell(`${me.name}決定跟隨你一起行動。\n`);
    },
  },
  {
    name: 'ask', aliases: ['問'], usage: 'ask 〈對象〉 about 〈話題〉', help: '向 NPC 打聽事情。接任務、拜師前打聽都用它。',
    fn(me, arg, w) {
      const m = arg.match(/^(.+?)\s+about\s+(.+)$/i) || arg.match(/^(\S+)\s+(.+)$/);
      if (!m) return me.tell('用法：ask 〈對象〉 about 〈話題〉\n');
      const t = findLiving(me, m[1]);
      if (!t || t === me) return me.tell('這裡沒有這個人。\n');
      const topic = m[2].trim();
      me.tell(`你向${t.name}打聽有關「${topic}」的消息。\n`);
      me.room().broadcast(`${me.name}向${t.name}打聽有關「${topic}」的消息。\n`, me, t);
      if (t instanceof Player) return t.tell(`${me.name}向你打聽有關「${topic}」的消息。\n`);
      if (t.unconscious > 0) return me.tell(`${t.name}昏迷不醒，沒辦法回答你。\n`);
      if (w.d.quest?.onAsk(me, t, topic)) return;
      const ans = t.answer?.(topic);
      if (ans) return t.say(ans);
      me.tell(`${t.name}搖搖頭，說道：「這個我不太清楚。」\n`);
    },
  },
];

export { cnum, Living };

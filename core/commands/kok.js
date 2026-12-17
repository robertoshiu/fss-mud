// 坦格拉美亞（KOK）指令：jobtree／二轉／advance、enchant／附魔、formation／陣法。
import { resolveAdv, KOK_MIN_LEVEL } from '../daemons/jobtree.js';
import { resolveEnchant, ENCHANT_ELEMENTS, ENCHANT_COST } from '../daemons/enchant.js';

const KOK_ZONE = 'w-kok';
const canEnchantHere = (me, w) => me.room()?.zone === KOK_ZONE || me.room()?.has?.('forge') || !!w.d.items?.smithIn?.(me.room());

export default [
  {
    name: 'jobtree',
    aliases: ['二轉', '轉職', 'advance', 'jobadvance'],
    free: true,
    usage: 'jobtree [advance <進階職業>]',
    help: `坦格拉美亞二階轉職樹（4 基礎 → 12 進階）：warrior→聖騎士／狂戰士／龍騎士；mage→大法師／死靈法師／大賢者；priest→大主教／祭司／德魯伊；thief→暗殺者／遊俠／吟遊詩人。需在 w-kok 對應公會拜師、等級 L${KOK_MIN_LEVEL}+，至冒險者之家（w-kok/adv-house）用 jobtree advance <職業>（或 jobtree <職業>）選職；二轉永久保存。`,
    fn(me, arg, w) {
      const raw = String(arg || '').trim();
      if (!raw || ['list', 'tree', 'help', '列表', '樹'].includes(raw.toLowerCase())) {
        me.tell(w.d.jobtree.treeText(me) + '\n');
        if (me.room()?.zone !== KOK_ZONE) me.tell('{CYN}（請至坦格拉美亞・冒險者之家 w-kok/adv-house 辦理二轉。）{NOR}\n');
        return;
      }
      let word = raw;
      if (/^(advance|二轉|轉職)\s+/i.test(raw)) word = raw.replace(/^(advance|二轉|轉職)\s+/i, '').trim();
      if (word === 'list' || word === 'tree') return me.tell(w.d.jobtree.treeText(me) + '\n');
      const advId = resolveAdv(word);
      if (!advId) {
        me.tell(`找不到進階職業「${word}」。\n` + w.d.jobtree.treeText(me) + '\n');
        return;
      }
      if (me.room()?.zone !== KOK_ZONE) {
        return me.tell('二轉需在坦格拉美亞的冒險者之家（w-kok/adv-house）由公會導師見證，請先前往 KOK。\n');
      }
      const res = w.d.jobtree.advance(me, advId);
      if (!res.ok) me.tell(res.msg + '\n');
    },
  },
  {
    name: 'enchant',
    aliases: ['附魔'],
    free: true,
    usage: 'enchant [火|冰|雷|聖光|remove|解除]',
    help: `坦格拉美亞武器附魔（w-kok 公會／工坊）：消耗 ${ENCHANT_COST.gold} 星團幣＋${ENCHANT_COST.materialName}×${ENCHANT_COST.count}，替目前裝備的武器附上火／冰／雷／聖光四種元素；可覆蓋或 enchant remove 解除。效果持久保存於武器。`,
    fn(me, arg, w) {
      const E = w.d.enchant;
      const raw = String(arg || '').trim();
      if (!raw || ['list', 'help', '列表'].includes(raw.toLowerCase())) {
        let o = '{HIY}◆ 武器附魔（坦格拉美亞・冒險者之家／工坊）{NOR}\n';
        for (const e of E.list()) {
          o += `  ${e.name}（${e.key}／${e.title}）：${e.desc}\n`;
        }
        o += `  費用：${ENCHANT_COST.gold} 星團幣＋${ENCHANT_COST.materialName}×${ENCHANT_COST.count}（可用彗星核晶代替）\n`;
        const wp = me.equip?.weapon;
        o += `  目前武器：${wp ? wp.name + (wp.enchant ? `（已附魔：${E.ofWeapon(wp)?.title || wp.enchant.title}）` : '（未附魔）') : '（未裝備武器）'}\n`;
        o += '用法：enchant 火｜enchant 冰｜enchant 雷｜enchant 聖光｜enchant remove\n';
        return me.tell(o);
      }
      if (!canEnchantHere(me, w)) return me.tell('附魔需在坦格拉美亞的冒險者之家／工坊（w-kok/adv-house）或鍛造處進行，請先前往 KOK 鍛造處。\n');
      const weapon = me.equip?.weapon;
      if (!weapon) return me.tell('你沒有裝備武器，無法附魔（先 wield 一把武器）。\n');
      if (['remove', 'off', '解除', '清除', '卸魔'].includes(raw.toLowerCase())) {
        if (!weapon.enchant) return me.tell('這把武器目前沒有附魔。\n');
        const old = E.ofWeapon(weapon)?.title || '附魔';
        E.remove(weapon);
        me.room()?.broadcast(`${me.name}請導師以淨化術洗去${weapon.name}上的${old}之力。\n`, me);
        return me.tell(`{HIG}已解除${weapon.name}的附魔。{NOR}\n`);
      }
      const key = resolveEnchant(raw);
      if (!key) return me.tell(`沒有「${raw}」這種附魔；可用：火、冰、雷、聖光（或 remove 解除）。\n`);
      const e = ENCHANT_ELEMENTS[key];
      const crystals = me.inv.filter((o) => o.protoId === ENCHANT_COST.item);
      const cores = me.inv.filter((o) => o.protoId === 'common/comet-core');
      const haveMat = crystals.length ? crystals : cores;
      if (me.gold < ENCHANT_COST.gold) return me.tell(`星團幣不足：附魔需要 ${ENCHANT_COST.gold} 星團幣（你目前 ${me.gold}）。\n`);
      if (!haveMat.length) return me.tell(`材料不足：附魔需要 ${ENCHANT_COST.materialName}×${ENCHANT_COST.count}（或彗星核晶×${ENCHANT_COST.count}），你身上沒有。\n`);
      me.gold -= ENCHANT_COST.gold;
      haveMat[0].moveTo(null);
      const had = E.ofWeapon(weapon)?.title;
      E.apply(weapon, key);
      me.room()?.broadcast(`${me.name}將${weapon.name}放上鍛爐，${had ? `覆蓋原有的${had}之力，` : ''}注入${e.title}的元素光輝！\n`, me);
      me.tell(`{HIG}附魔成功：${weapon.name} → 【${e.name}】${e.title}附魔（${e.desc}）{NOR}\n`);
      if (had) me.tell(`（已覆蓋原本的${had}附魔）\n`);
    },
  },
  {
    name: 'formation',
    aliases: ['陣法', '合招'],
    free: true,
    usage: 'formation [list|status|start <天罡伏神陣|三先天合招>|stop]',
    help: '佈下 2–3 人同房陣法：天罡伏神陣／三先天合招。效果：全隊減傷罩、下一次攻擊增傷、定時合體必殺（對 Boss／棄天帝有加成）。有隊伍時由隊長開啟、只收同房隊員；無隊伍時集合同房玩家；盟友模擬玩家可加入。參與者離房／死亡／戰鬥結束／時間到解除，結束後冷卻。',
    fn(me, arg, w) {
      return w.d.formation.command(me, arg || '');
    },
  },
];

export { resolveAdv, resolveEnchant };

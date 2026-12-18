// 《凡人修仙傳・人界篇》修仙專屬指令（v96）。
// 所有實際邏輯在 core/daemons/fanren.js；此處只負責參數整理與輸出。
export default [
  {
    name: 'fanren', aliases: ['凡人', '修真'], free: true,
    usage: 'fanren [status|realm|level N]',
    help: '查看凡人修仙傳・人界篇的修仙狀態：等級／境界、靈根、掌天瓶綠液、三槽化身、靈獸、法寶與飛昇資格。fanren realm 看境界；fanren level N 僅供測試／模擬設定修仙等級。',
    fn(me, arg, w) {
      const F = w.d.fanren;
      if (!F) return me.tell('修仙系統尚未開啟。\n');
      const raw = String(arg || '').trim();
      if (!raw || /^(status|狀態|状态|資料|资料)$/i.test(raw)) return me.tell(F.status(me));
      if (/^(realm|境界|修為|修为)$/i.test(raw)) {
        const L = F.levelOf(me);
        const r = F.realmOfLevel(L);
        return me.tell(`等級 ${L}｜境界 ${F.stageOf(me)}（${r.name}・${r.id}；${r.min}–${r.max}）\n`);
      }
      if (/^(level|等級|等级|setlevel)(?:\s+|$)/i.test(raw)) {
        const parts = raw.split(/\s+/);
        const n = Number(parts[1]);
        if (!Number.isFinite(n)) return me.tell('用法：fanren level N（N 為等級整數，例如 987）。\n');
        F.setLevel(me, n);
        return me.tell(`已將凡人修仙等級設為 ${F.levelOf(me)}（${F.stageOf(me)}）。\n`);
      }
      if (/^(roots|靈根|灵根)$/i.test(raw)) return me.tell(F.rootText(me));
      if (/^(jingzhe|驚蟄|惊蛰|十二變|十二变)$/i.test(raw)) return me.tell(F.tryJingzhe(me));
      return me.tell('用法：fanren [status|realm|level N]；也可用 linggen、bottle、alchemy、deploy、slots、pet、fabao、ascend。\n');
    },
  },
  {
    name: 'linggen', aliases: ['靈根', '测灵根', '測靈根'], free: true,
    usage: 'linggen [test [root]|list]',
    help: '查看或測量靈根（需在太南小會坊市・測靈根壇）。linggen test 隨機測；linggen test wind 可指定風靈根（亦可傳 id 或中文名：wei／zhen／tian／wind／thunder／ice／dark）。靈根一旦測出不可覆蓋。',
    fn(me, arg, w) {
      { const __F = w.d.fanren; const __g = __F?.systemGuard?.(me); if (__g) return me.tell(__g); }
      const F = w.d.fanren;
      if (!F) return me.tell('修仙系統尚未開啟。\n');
      const raw = String(arg || '').trim();
      if (!raw || /^(show|status|查看|狀態|状态)$/i.test(raw)) return me.tell(F.rootText(me));
      if (/^(list|列表|全部|品類|品类|roots)$/i.test(raw)) return me.tell(F.rootsText());
      const m = raw.match(/^(?:test|測|测|測試|测试)(?:\s+|$)(.*)$/i);
      if (m) return me.tell(F.testRoot(me, m[1]?.trim() || undefined));
      if (/^(test|測|测|測試|测试)$/i.test(raw)) return me.tell(F.testRoot(me, undefined));
      // 也允許 linggen wind／linggen 風靈根 直接測
      return me.tell(F.testRoot(me, raw));
    },
  },
  {
    name: 'bottle', aliases: ['掌天瓶', '催熟'], free: true,
    usage: 'bottle [status|drip [100|1000|靈草|千年]]',
    help: '查看掌天瓶狀態：每 240 pulse（約 1 分鐘）凝聚 1 滴綠液，上限 120 滴。bottle drip 100 消耗 1 滴綠液＋1 株未催熟靈草，催熟成百年靈草；bottle drip 1000 催熟成千年靈草；bottle drip 靈草（或 千年）會自動選背包未催熟靈草。',
    fn(me, arg, w) {
      { const __F = w.d.fanren; const __g = __F?.systemGuard?.(me); if (__g) return me.tell(__g); }
      const F = w.d.fanren;
      if (!F) return me.tell('修仙系統尚未開啟。\n');
      const raw = String(arg || '').trim();
      if (!raw || /^(status|狀態|状态|show|查看|瓶)$/i.test(raw)) return me.tell(F.bottleText(me));
      if (/^(collect|凝液|凝聚|sync|補充)$/i.test(raw)) {
        const n = F.syncBottle(me);
        return me.tell(n > 0 ? `掌天瓶凝聚了 ${n} 滴新綠液。\n${F.bottleText(me)}` : F.bottleText(me));
      }
      const m = raw.match(/^(?:drip|催熟|滴)(?:\s+(.*))?$/i) || raw.match(/^(\d+)$/);
      if (m) return me.tell(F.bottleDrip(me, (m[1] || '').trim() || 100));
      return me.tell('用法：bottle（查看）｜bottle drip 100（百年靈草）｜bottle drip 1000（千年靈草）｜bottle drip 靈草（自動催熟百年）｜bottle drip 千年。\n');
    },
  },
  {
    name: 'alchemy', aliases: ['煉丹', '炼丹'], free: true,
    usage: 'alchemy [丹名|use 丹名]',
    help: '煉丹：alchemy 列丹方與持有材料；alchemy zhuji-dan 煉築基丹（百年靈草1＋綠液1）；alchemy jiangchen-dan 煉降塵丹（千年靈草1＋綠液1）；alchemy butian-dan 煉補天丹（千年靈草2＋綠液2）。alchemy use <丹名> 服用增加修為；也可用 eat <丹名>。',
    fn(me, arg, w) {
      { const __F = w.d.fanren; const __g = __F?.systemGuard?.(me); if (__g) return me.tell(__g); }
      const F = w.d.fanren;
      if (!F) return me.tell('修仙系統尚未開啟。\n');
      return me.tell(F.alchemy(me, arg));
    },
  },
  {
    name: 'deploy', aliases: ['化身', '傀儡'], free: true,
    usage: 'deploy [<1|2|3> <單位>|recall <1|2|3|all>|mode <攻伐|替劫>|list]',
    help: '部署化身／傀儡到三槽之一（slot 1–3）：deploy 1 天煞魔屍、deploy 2 五子同心魔、deploy 3 大衍古傀、deploy 1 銀罡傀儡。各槽獨立 HP、同一 unit 不可佔兩槽；五子同心魔為單一獨立實體只佔一槽。deploy recall <1|2|3|all> 收回；deploy 不帶參數看可部署清單；deploy mode <攻伐|替劫> 或 avatar mode <攻伐|替劫>。完整玩法：guide deploy。',
    fn(me, arg, w) {
      { const __F = w.d.fanren; const __g = __F?.systemGuard?.(me); if (__g) return me.tell(__g); }
      const F = w.d.fanren;
      if (!F) return me.tell('修仙系統尚未開啟。\n');
      return me.tell(F.deploy(me, arg));
    },
  },
  {
    name: 'slots', aliases: ['槽位', '化身槽'], free: true,
    usage: 'slots',
    help: '查看化身／傀儡三槽：每槽獨立 HP 與槽位狀態；與 deploy／recall 搭配。',
    fn(me, arg, w) {
      { const __F = w.d.fanren; const __g = __F?.systemGuard?.(me); if (__g) return me.tell(__g); }
      const F = w.d.fanren;
      if (!F) return me.tell('修仙系統尚未開啟。\n');
      return me.tell(F.slots(me, arg));
    },
  },
  {
    name: 'pet', aliases: ['pets', '靈獸', '跟班'], free: true,
    usage: 'pet [summon <靈獸>|active <靈獸>|sea <靈獸>|sea clear|none]',
    help: '靈獸／跟班：出戰位限 1 位（噬金蟲群／啼魂獸／豹麟獸；pet <名> 或 pet active <名>）；神識海最多 2 位（養魂木殘靈、青竹劍靈雛形、辛如音陣道靈印、曲魂神識印記、大衍神君神念碎片、玄骨殘魂、銀月（玲瓏妖妃分魂）；pet sea <名>；再輸入同一位可卸下，pet sea clear 清空）。出戰與神識海不可混放。',
    fn(me, arg, w) {
      { const __F = w.d.fanren; const __g = __F?.systemGuard?.(me); if (__g) return me.tell(__g); }
      const F = w.d.fanren;
      if (!F) return me.tell('修仙系統尚未開啟。\n');
      return me.tell(F.pet(me, arg));
    },
  },
  {
    name: 'fabao', aliases: ['法寶', '法宝', '本命法寶', '本命法宝'], free: true,
    usage: 'fabao [status|temper|equip [1-6] <法寶>|unequip <法寶>|auto on|off|順序|list]',
    help: '本命法寶青竹蜂雲劍（72 口，溫養 0–5；3 解鎖大庚劍陣、5 解鎖辟邪神雷、對魔修／五子 +40%）與六格法寶輪盤（虛天鼎、風雷翅、元磁神山、乾藍冰焰、山河珠、平天尺）。fabao temper 溫養一級；fabao equip [1-6] <法寶> 指定槽位放入／替換（或 fabao equip <法寶> 自動找空槽；不重複同一法寶）；fabao auto on|off 或 fabao auto 虛天鼎,風雷翅／1,2,3；依境界可同時御使：結丹1／元嬰2／化神3。完整玩法：guide fabao。',
    fn(me, arg, w) {
      { const __F = w.d.fanren; const __g = __F?.systemGuard?.(me); if (__g) return me.tell(__g); }
      const F = w.d.fanren;
      if (!F) return me.tell('修仙系統尚未開啟。\n');
      return me.tell(F.fabao(me, arg));
    },
  },
  {
    name: 'ascend', aliases: ['飛昇', '飞升', '玉簡', '玉简'], free: true,
    usage: 'ascend [check|status|export|verify <json>|inspect <json>]',
    help: '飛昇玉簡：ascend check／status 看資格與缺項；ascend export 在等級 ≥987 且完成《小極宮空間裂隙》後匯出 HMAC-SHA256 玉簡（純 JSON，不含武俠招式／裝備／銀兩）；ascend verify <json>（或 ascend verify last）回 OK／FAIL；ascend inspect <json> 查看內容。完整玩法：guide ascend。',
    fn(me, arg, w) {
      const F = w.d.fanren;
      if (!F) return me.tell('修仙系統尚未開啟。\n');
      const out = F.ascend(me, arg);
      me.tell(String(out).endsWith('\n') ? out : `${out}\n`);
    },
  },
  {
    name: 'spirit', aliases: ['神識海', '神识海', '殘靈', '残灵'], free: true,
    usage: 'spirit | spirit bind <1|2> <殘靈> | spirit unbind <1|2|all>',
    help: '神識海：最多常駐寄宿 2 位輔助殘靈／器靈（純被動、不受傷害，不佔場上實體）；spirit 查看；spirit bind <1|2> <殘靈> 設定第 1／2 位；spirit unbind <1|2|all> 卸下。與 pet sea <名> 共用同一份神識海；出戰靈獸不可放入、第 3 位會被拒。可選：養魂木殘靈、青竹劍靈雛形、辛如音陣道靈印、曲魂神識印記、大衍神君神念碎片、玄骨殘魂、銀月（玲瓏妖妃分魂）。完整玩法：guide pet。',
    fn(me, arg, w) {
      { const __F = w.d.fanren; const __g = __F?.systemGuard?.(me); if (__g) return me.tell(__g); }
      const F = w.d.fanren;
      if (!F) return me.tell('修仙系統尚未開啟。\n');
      return me.tell(F.spirit(me, arg));
    },
  },
  {
    name: 'avatar', aliases: ['化身模式'], free: true,
    usage: 'avatar | avatar mode <攻伐|替劫>',
    help: '查看化身模式與 3 槽狀態；avatar mode <攻伐|替劫>（或 deploy mode <攻伐|替劫>）切換模式，預設攻伐。3 槽各自獨立 HP、不可重複相同單位；五子同心魔為單一實體佔 1 槽。完整玩法：guide deploy。',
    fn(me, arg, w) {
      { const __F = w.d.fanren; const __g = __F?.systemGuard?.(me); if (__g) return me.tell(__g); }
      const F = w.d.fanren;
      if (!F) return me.tell('修仙系統尚未開啟。\n');
      return me.tell(F.avatar(me, arg));
    },
  },
  {
    name: 'jingzhe', aliases: ['驚蟄十二變', '惊蛰十二变'], free: true,
    usage: 'jingzhe',
    help: '嘗試啟動《驚蟄十二變》真靈法相：完整變身僅獨立靈界（spirit_rich）可用；人界等非 spirit_rich 會提示【靈氣不足】，真靈古羽／精血安全保存，飛昇後自動解鎖。',
    fn(me, arg, w) {
      const F = w.d.fanren;
      if (!F) return me.tell('修仙系統尚未開啟。\n');
      return me.tell(F.tryJingzhe(me));
    },
  },
];

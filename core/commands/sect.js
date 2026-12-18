// 師門查詢指令：sect / 門派 / 師門

export default [
  {
    name: 'sect', aliases: ['門派', '師門'], free: true,
    usage: 'sect [世界名|門派名|師父名|all]',
    help: '查看各地師門總覽、指定世界的門派清單，或單一師門的完整詳情（師父、房間、傳授武功、絕招、道具與 travel 連結）。',
    fn(me, arg, w) {
      const S = w.d.sect;
      if (!S) return me.tell('師門索引尚未載入。\n');
      const raw = String(arg || '').trim();
      if (!raw) return me.tell(S.formatOverview(me));

      if (/^(?:all|全部|list|清單)$/i.test(raw)) {
        const worlds = S.worlds();
        const out = worlds.map((wg) => S.formatWorld(me, wg)).join('\n');
        return me.tell(out);
      }

      // 1. 先試著依門派／師父精確匹配（避免世界關鍵字如「武當」「天山」先撞錯）
      const byName = S.find(raw);
      if (byName.sect && (byName.sect.id.toLowerCase() === raw.toLowerCase()
        || byName.sect.name === raw
        || byName.matchedMaster?.name === raw)) {
        return me.tell(S.formatDetail(me, byName.sect, byName.matchedMaster));
      }

      // 2. 查世界名或 w-xxx 代號
      const wg = S.findWorld(raw);
      if (wg) return me.tell(S.formatWorld(me, wg));

      // 3. 部分匹配門派或師父
      if (byName.sect) return me.tell(S.formatDetail(me, byName.sect, byName.matchedMaster));
      if (byName.matches.length > 1) {
        const links = byName.matches.map((s) => `{LINK=sect ${s.id}|cmd}${s.name}（${s.world}）{/LINK}`).join('、');
        return me.tell(`「${raw}」符合多個師門，請點擊或指定：\n  ${links}\n`);
      }

      return me.tell(`找不到「${raw}」對應的世界、門派或師父。輸入 {LINK=sect|cmd}sect{/LINK} 查看總覽。\n`);
    },
  },
];

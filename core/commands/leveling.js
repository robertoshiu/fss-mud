// 境界進度指令（v99）：查看越級跳級／破境契機／大境界上限；leveling set N 供測試與除錯設定 p.level。
export default [
  {
    name: 'leveling', aliases: ['境界進度', '跳級'], free: true,
    usage: 'leveling [status|set N]',
    help: '查看境界進度：等級、當前境界上限、下一境界、破境契機與各境界已認領的越級跳級名單。leveling set N 可設定測試用等級（p.level）。',
    fn(me, arg, w) {
      const L = w.d.leveling;
      if (!L) return me.tell('境界進度系統尚未開啟。\n');
      const raw = String(arg || '').trim();
      if (!raw || /^(status|狀態|進度|show|查看)$/i.test(raw)) return me.tell(L.statusText(me));
      if (/^(set|設定|設|level)(?:\s+|$)/i.test(raw)) {
        const parts = raw.split(/\s+/);
        const n = Number(parts[1]);
        if (!Number.isFinite(n)) return me.tell('用法：leveling set 〈等級整數〉，例如 leveling set 450。\n');
        const v = L.setLevel(me, n);
        return me.tell(`已將境界進度等級設為 L${v}（${L.getRealmInfo(v).name}，當前上限 L${L.getCurrentRealmCap(v)}）。\n`);
      }
      return me.tell('用法：leveling 查看境界進度；leveling set N 設定測試用等級。\n');
    },
  },
];

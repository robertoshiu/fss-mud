// 韋小寶履歷面板指令（v91）：wei-titles／履歷／韋小寶履歷／履歷面板／十組織／官職。
export default [
  {
    name: 'wei-titles', aliases: ['履歷', '韋小寶履歷', '履歷面板', '十組織', '官職'], free: true,
    usage: 'wei-titles',
    help: '查看韋小寶在鹿鼎奇緣十組織的職務履歷與解鎖狀態（依已完成劇情與稱號動態顯示）；也可 ask 韋小寶 about 履歷。',
    fn(me, arg, w) {
      const panel = w.d.weilu?.resumeText?.(me);
      me.tell(panel || '韋小寶的履歷面板暫時不可用。\n');
    },
  },
];

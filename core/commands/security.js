// 防騷擾與管理指令。玩家：ignore、report；巫師：mute／unmute、kick、ban／unban、reports、audit。
export default [
  { name: 'ignore', aliases: ['封鎖'], free: true, usage: 'ignore [玩家代號]', help: '封鎖某位玩家的私聊、頻道發言、邀請與切磋；再輸入一次解除，不加代號列出名單。', fn: (me, arg, w) => w.d.security.ignore(me, arg) },
  { name: 'report', aliases: ['檢舉'], free: true, usage: 'report 〈玩家代號〉 〈原因〉', help: '向巫師檢舉騷擾或洗版，會一併留下最近的頻道訊息。', fn: (me, arg, w) => w.d.security.report(me, arg) },
  { name: 'mute', level: 3, free: true, usage: 'mute 〈代號〉 〈分鐘〉 〈原因〉', help: '禁言：不能用頻道與私聊。', fn: (me, arg, w) => w.d.security.sanction(me, 'mutes', arg) },
  { name: 'unmute', level: 3, free: true, usage: 'unmute 〈代號〉', help: '解除禁言。', fn: (me, arg, w) => w.d.security.lift(me, 'mutes', arg) },
  { name: 'kick', level: 3, free: true, usage: 'kick 〈代號〉 〈原因〉', help: '請離一位線上玩家（會先存檔）。', fn: (me, arg, w) => w.d.security.kick(me, arg) },
  { name: 'ban', level: 4, free: true, usage: 'ban 〈代號〉 〈分鐘〉 〈原因〉', help: '停權：期限內不能登入。', fn: (me, arg, w) => w.d.security.sanction(me, 'bans', arg) },
  { name: 'unban', level: 4, free: true, usage: 'unban 〈代號〉', help: '解除停權。', fn: (me, arg, w) => w.d.security.lift(me, 'bans', arg) },
  { name: 'reports', level: 2, free: true, help: '查看最近的檢舉。', fn: (me, arg, w) => w.d.security.listLog(me, 'reports', '目前沒有檢舉。\n') },
  { name: 'audit', level: 3, free: true, help: '查看最近的管理紀錄。', fn: (me, arg, w) => w.d.security.listLog(me, 'audit', '目前沒有管理紀錄。\n') },
];

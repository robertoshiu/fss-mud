// 六扇門動態緝捕指令：track（查看／接取／回報）、track go／capture／abandon。
export default [
  {
    name: 'track',
    aliases: ['追蹤', '海捕文書'],
    free: true,
    usage: 'track [accept|status|next|go|report|capture|abandon]',
    help: '六扇門海捕文書：到東方故事「天朝・喬陰縣街」（w-eastern/east-town）找六扇門總捕頭，輸入 track 即可接取。（在接案區直接 track 會接案；track status 查看、track go 帶路、track capture 逮捕、track report 回報領賞、track abandon 放棄；完成後冷卻 5 分鐘。）依線索走訪 2–3 個房間，大盜會在最後指定地點現身；擊敗（kill）或用 track capture 逮捕後，回喬陰縣街 track report 領賞金／聲望／經驗。',
    fn(me, arg, w) {
      return w.d.track.command(me, arg || '');
    },
  },
];

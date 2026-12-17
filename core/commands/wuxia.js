// 俠客古道指令：escort 押鏢／hubo 左右互搏／meridian 奇經八脈（別名 chongxue）。
export default [
  {
    name: 'escort',
    aliases: ['押鏢', '押镖', '護鏢', '护镖', '保鏢', '保镖'],
    free: true,
    usage: 'escort [accept <襄陽|蘇州|京師>|status|report|abandon|routes|go]',
    help: '福威鏢局押鏢：到揚州・福威鏢局（w-xiake/escort）輸入 escort 看路線、escort accept 襄陽（或蘇州／京師）接鏢；沿路擊退劫鏢賊，抵達目的地後 escort report 或 ask 收件人 about 交差領取星團幣、經驗與潛能。escort abandon 放棄（冷卻 2.5 分鐘）；完成冷卻 5 分鐘；下線或死亡視同失敗。travel quest 會自動帶路。',
    fn(me, arg, w) {
      return w.d.escort.command(me, arg || '');
    },
  },
  {
    name: 'hubo',
    aliases: ['左右互搏', '互搏'],
    free: true,
    usage: 'hubo [on|off|toggle]',
    help: '左右互搏：到桃花島・石洞（w-xiake/peach-cave）向周伯通請教（ask 周伯通 about 左右互搏，或切磋取勝）即可學會。學會後輸入 hubo on／off 開關；開啟時戰鬥中每回合有 18% 機率額外追擊一次。',
    fn(me, arg, w) {
      return w.d.wuxia.huboCommand(me, arg || '');
    },
  },
  {
    name: 'meridian',
    aliases: ['經脈', '经脉', 'chongxue', '奇經八脈', '奇经八脉'],
    free: true,
    usage: 'meridian [open <任脈|督脈|衝脈|帶脈|陰維脈|陽維脈|陰蹺脈|陽蹺脈>]',
    help: '奇經八脈：輸入 meridian（或 chongxue／經脈）查看八脈；meridian open 任脈（或 chongxue 任脈）消耗潛能＋星團幣打通，永久增加根骨、悟性、內力上限、福緣、膂力或身法（連帶提升氣血、精神、內力、傷害、閃避與突破率）。重複打通不會重扣；存讀檔保留。',
    fn(me, arg, w) {
      return w.d.wuxia.meridianCommand(me, arg || '');
    },
  },
];

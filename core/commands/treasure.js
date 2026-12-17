// 遺跡寶箱指令：search 發現、disarm 解除陷阱、picklock 開鎖。
// 真正的判定／獎勵在 core/daemons/treasure.js；這裡只負責轉發與錯誤處理。

export default [
  {
    name: 'search', aliases: ['搜尋', '搜查', '探索'], free: true,
    usage: 'search [寶箱]', help: '仔細搜索所在房間：找出隱藏的寶箱、暗格與陷阱線索（遺跡、海底、異界深處都有寶箱）。找到後可用 disarm 拆陷阱、picklock 開鎖。',
    fn(me, arg, w) {
      const T = w.d.treasure;
      if (!T) return me.tell('這裡沒有可搜索的東西。\n');
      me.tell(T.search(me, arg));
    },
  },
  {
    name: 'disarm', aliases: ['解除陷阱', '拆彈', '拆陷阱'], free: true,
    usage: 'disarm [寶箱]', help: '解除所在房間寶箱上的陷阱（如電弧、毒霧、符陣反噬）。成功後再 picklock 就不會被陷阱所傷；失敗會觸發陷阱扣氣血。盜賊／遊俠與高身法有加成。',
    fn(me, arg, w) {
      const T = w.d.treasure;
      if (!T) return me.tell('這裡沒有可解除的陷阱。\n');
      me.tell(T.disarm(me, arg));
    },
  },
  {
    name: 'picklock', aliases: ['開鎖', '撬鎖', '解鎖', 'open', 'unlock'], free: true,
    usage: 'picklock [寶箱]', help: '撬開所在房間的寶箱鎖（普通鎖／機關鎖／陷阱箱）。每個寶箱只能開一次，成功可獲星團幣、經驗、丹藥、材料或高階裝備。身上有開鎖工具（common/lockpick，王都鐵匠、揚州榮寶齋、哈斯哈軍火商有售）會提高成功率並消耗一件；盜賊／遊俠與高身法也有加成。失敗會受傷，陷阱未解除時傷害更重。',
    fn(me, arg, w) {
      const T = w.d.treasure;
      if (!T) return me.tell('這裡沒有上鎖的寶箱。\n');
      me.tell(T.picklock(me, arg));
    },
  },
];

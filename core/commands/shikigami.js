// 陰陽師式神指令：shikigami 查看／召喚／收回／放生／購買；seal（收服）與封符等為別名。
export default [
  {
    name: 'shikigami',
    aliases: ['式神', 'seal', '封符', '收服'],
    free: true,
    usage: 'shikigami [summon|recall|release|buy|seal] [名稱/編號]   或   seal 〈靈怪〉',
    help: '陰陽師式神：到夢境用 seal 〈低階靈怪〉 收服靈怪（最多 3 隻，需封靈符或內力／星團幣；等級不能高於你、不能是 Boss／師父／商店／任務人物）。shikigami 查看式神槽；shikigami summon 〈名稱或編號〉 在非機甲戰鬥中召喚 1 隻上場（強攻／護盾／治療／咒縛，依靈怪類型）；shikigami recall 收回、release 〈名稱〉放生；shikigami buy 在 w-dream 晴明附近用 200 星團幣買封靈符。式神被擊倒會回到槽中養傷，不會永久死亡。',
    fn(me, arg, w) {
      return w.d.shikigami.command(me, arg || '');
    },
  },
];

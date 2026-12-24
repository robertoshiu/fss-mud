// 移動與隊伍的便利指令：travel path stop recall areas fly loot team tsay。

import { Item } from '../entity.js';
import { findIn, findLiving } from '../parser.js';

export default [
  {
    name: 'travel', aliases: ['tr', '前往'], usage: 'travel [地標|房間名|quest]', help: '自動走到某個地方（每秒一步，戰鬥或被擋住就停下）。不加參數會列出地標；travel quest 前往目前任務的地點。',
    fn(me, arg, w) {
      w.d.nav.travel(me, arg);
    },
  },
  {
    name: 'path', aliases: ['路線'], free: true, usage: 'path [地標|房間名|quest]', help: '顯示走到某個地方的路線，不會自動走。',
    fn(me, arg, w) {
      w.d.nav.path(me, arg);
    },
  },
  {
    name: 'stop', aliases: ['停'], free: true, help: '停止自動旅行。',
    fn(me, arg, w) {
      w.d.nav.stop(me);
    },
  },
  {
    name: 'recall', aliases: ['回城'], help: '捏碎星符回到復活點（最後拜訪的神殿）。十分鐘只能用一次，戰鬥中、駕駛 MH 時不能用。',
    fn(me, arg, w) {
      w.d.nav.recall(me);
    },
  },
  {
    name: 'areas', aliases: ['區域'], free: true, help: '列出所有區域、建議等級與怎麼去。',
    fn(me, arg, w) {
      w.d.nav.areas(me);
    },
  },
  {
    name: 'fly', aliases: ['搭船', '航線'], usage: 'fly [目的地代號]', help: '在星港搭乘星際航線前往其他行星。不加參數列出航線。',
    fn(me, arg, w) {
      w.d.nav.fly(me, arg);
    },
  },
  {
    name: 'portal', aliases: ['星門', '傳送門', 'ride', '搭車', '車馬'], usage: 'portal [異界代號|home]', help: '在萬界星門（王都中央廣場往下）開啟通往異界的門；在異界入口用 portal home 回來。不加參數列出異界。',
    fn(me, arg, w) {
      w.d.nav.portal(me, arg);
    },
  },
  {
    name: 'stories', aliases: ['劇情', '異界劇情'], free: true, help: '列出所有異界劇情線、建議等級與你的進度。',
    fn(me, arg, w) {
      w.d.story.list(me);
    },
  },
  {
    name: 'loot', aliases: ['摸屍'], usage: 'loot [屍體]', help: '拿走屍體上所有的東西（等於 get all from corpse）。set autoloot on 可以自動拿。',
    fn(me, arg, w) {
      const room = me.room();
      const corpse = findIn(room.inv, arg || 'corpse', (o) => o instanceof Item && o.type === 'corpse');
      if (!corpse) return me.tell('這裡沒有屍體。\n');
      w.d.combat.loot(me, corpse);
    },
  },
  {
    name: 'team', aliases: ['隊伍'], usage: 'team [invite|join|leave|kick] [玩家]', help: '組隊：隊長 team invite 〈玩家〉，對方 team join 〈隊長〉。隊員會跟隨隊長，同房間的隊友分享擊殺經驗（各得七成）。只輸入 team 看隊伍狀態。',
    fn(me, arg, w) {
      const [sub, who] = arg.split(/\s+/);
      const T = w.d.team;
      if (sub === 'invite') return T.invite(me, findLiving(me, who || ''));
      if (sub === 'join') return T.join(me, who);
      if (sub === 'leave') return T.leave(me);
      if (sub === 'kick') return T.kick(me, who);
      T.list(me);
    },
  },
  {
    name: 'tsay', aliases: ['隊頻'], free: true, usage: 'tsay 〈話〉', help: '隊伍頻道。',
    fn(me, arg, w) {
      const team = w.d.team.of(me);
      if (!team) return me.tell('你不在任何隊伍裡。\n');
      if (!arg) return me.tell('你要說什麼？\n');
      w.d.team.say(team, arg, me);
    },
  },
];

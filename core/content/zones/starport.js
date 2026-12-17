// 格利斯王都星港：從懸浮大道往上。航線見 content/atlas.js 的 ROUTES，指令 fly。

export default {
  id: 'starport',
  name: '格利斯星港',
  reset: 600,
  rooms: {
    lobby: {
      name: '星港大廳',
      desc: '懸浮在王都上空的星港大廳，穹頂是一整片透明的力場，抬頭就能看見停泊在雲層上的星際航船。旅客拖著行李穿梭，廣播用三種星團語言輪流報出航班。大廳東側通往登艦甲板，往下則回到懸浮大道。',
      exits: { down: 'capital/north-avenue', east: 'dock' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'clerk', max: 1 }],
      details: { '航班|看板|廣播': '看板上寫著：「格利斯 ⇄ 哈斯哈・拉特蘭港　每日數班　單程 200 星團幣」。' },
    },
    dock: {
      details: {
              "航船|舷梯|旗幟": "客運航船的船身漆著星港的星錨徽記，舷梯扶手冰涼。船員說，船一離港便會穿入超空間，沿途只能從舷窗看被拉長的星光。",
            },
      name: '登艦甲板',
      desc: '寬闊的金屬甲板延伸到雲海邊緣，一艘流線型的客運航船正靜靜懸停，舷梯垂到腳邊。強風吹得旗幟獵獵作響，遠處的伊斯塔恆星把雲層染成金色。（輸入 fly 查看航線）',
      exits: { west: 'lobby' },
      flags: ['city', 'outdoor', 'nomh', 'spaceport'],
      spawns: [{ item: 'boarding-notice', max: 1 }],
    },
    cabin: {
      details: {
              "舷窗|熱茶": "舷窗厚達三指，窗外星光被拉成一條條銀線。服務生留下的熱茶裝在磁杯裡，杯底映著一輪小小的舷窗。",
            },
      name: '航船客艙',
      desc: '柔軟的座椅排成兩列，舷窗外是被拉成銀線的星光。服務生推著小車走過，輕聲問要不要來杯熱茶。航程很短，安心坐著就好。',
      exits: {},
      flags: ['safe'],
    },
  },
  npcs: {
    clerk: {
      name: '莉雅', ids: ['clerk', '售票員', '莉雅'], title: '星港售票員', gender: 'female', level: 5,
      desc: '穿著深藍色制服的年輕女孩，胸前別著星港的徽章，笑容訓練有素。',
      flags: ['nokill'],
      ask: {
        '航線|航班|船票': '目前有往哈斯哈聯合共和國・拉特蘭港的航線，單程 200 星團幣。到東邊的登艦甲板輸入 fly 就能登艦。',
        '哈斯哈|拉特蘭港': '拉特蘭港是哈斯哈的邊境港，傭兵和走私客很多，外頭還常有 MH 交火。沒有一定的本事，最好別去。',
        'mh|機甲': 'MH 不能隨身帶上客運航船喔，要先下機。',
      },
    },
  },
  items: {
    'boarding-notice': {
      name: '登艦須知',
      ids: ['boarding notice', 'notice', '登艦須知', '告示', '須知'],
      unit: '面',
      type: 'misc',
      value: 0,
      weight: 999,
      flags: ['noget'],
      desc: '嵌在登艦甲板欄杆上的晶光告示：「旅客請向星港大廳的莉雅購票；登艦後於客艙歇息，待航船抵達目的港再下船。哈斯哈航線船票兩百星團幣。船行期間請勿在甲板奔跑，扒手比星際塵埃還多。」',
    },
  },
};

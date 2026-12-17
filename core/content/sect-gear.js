import { EXTRA_SECT_GEAR, EXTRA_SIM_GEAR } from './extra-sects.js';

// 手套、靴子與配飾：替 65 個模擬玩家團體各補 2 雙護手（甲／乙）、2 雙靴（甲／乙）與 1 件配飾。
// SECT_ITEMS 會併入這些物品；SIM_GEAR 供 sims.js 配給兩名模擬玩家（第一人甲、第二人乙，皆帶配飾），
// 擊敗模擬玩家即可從屍體撿到；65 團全部都有手套、靴子與配飾。
// dropLevel：依團體練功路線中位等級與護甲階級取較高者，供 level-loot 依敵人等級分配掉落。

export const SECT_GEAR = {
  "capital/knight-gloves-a": {
    "name": "格利斯護手",
    "ids": [
      "格利斯護手",
      "格利斯 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以格利斯騎士團本門工藝縫製的格利斯護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "capital/knight-gloves-b": {
    "name": "格利斯護腕",
    "ids": [
      "格利斯護腕",
      "格利斯 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "格利斯騎士團較高一階的格利斯護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "capital/knight-boots-a": {
    "name": "格利斯快靴",
    "ids": [
      "格利斯快靴",
      "格利斯 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "格利斯騎士團弟子常穿的格利斯快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "capital/knight-boots-b": {
    "name": "格利斯戰靴",
    "ids": [
      "格利斯戰靴",
      "格利斯 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "格利斯騎士團的格利斯戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "capital/knight-charm": {
    "name": "格利斯護符",
    "ids": [
      "格利斯護符",
      "格利斯 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以格利斯騎士團信物打造的格利斯護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "capital/mage-gloves-a": {
    "name": "王立護手",
    "ids": [
      "王立護手",
      "王立 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以王立魔導院本門工藝縫製的王立護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "capital/mage-gloves-b": {
    "name": "王立護腕",
    "ids": [
      "王立護腕",
      "王立 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "王立魔導院較高一階的王立護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "capital/mage-boots-a": {
    "name": "王立快靴",
    "ids": [
      "王立快靴",
      "王立 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "王立魔導院弟子常穿的王立快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "capital/mage-boots-b": {
    "name": "王立戰靴",
    "ids": [
      "王立戰靴",
      "王立 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "王立魔導院的王立戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "capital/mage-charm": {
    "name": "王立護符",
    "ids": [
      "王立護符",
      "王立 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以王立魔導院信物打造的王立護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "mountains/taiyi-gloves-a": {
    "name": "太一護手",
    "ids": [
      "太一護手",
      "太一 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以太一宗本門工藝縫製的太一護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "mountains/taiyi-gloves-b": {
    "name": "太一護腕",
    "ids": [
      "太一護腕",
      "太一 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "太一宗較高一階的太一護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "mountains/taiyi-boots-a": {
    "name": "太一快靴",
    "ids": [
      "太一快靴",
      "太一 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "太一宗弟子常穿的太一快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "mountains/taiyi-boots-b": {
    "name": "太一戰靴",
    "ids": [
      "太一戰靴",
      "太一 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "太一宗的太一戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "mountains/taiyi-charm": {
    "name": "太一護符",
    "ids": [
      "太一護符",
      "太一 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以太一宗信物打造的太一護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "mountains/liuyun-gloves-a": {
    "name": "流雲護手",
    "ids": [
      "流雲護手",
      "流雲 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以流雲門本門工藝縫製的流雲護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "mountains/liuyun-gloves-b": {
    "name": "流雲護腕",
    "ids": [
      "流雲護腕",
      "流雲 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "流雲門較高一階的流雲護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "mountains/liuyun-boots-a": {
    "name": "流雲快靴",
    "ids": [
      "流雲快靴",
      "流雲 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "流雲門弟子常穿的流雲快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "mountains/liuyun-boots-b": {
    "name": "流雲戰靴",
    "ids": [
      "流雲戰靴",
      "流雲 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "流雲門的流雲戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "mountains/liuyun-charm": {
    "name": "流雲護符",
    "ids": [
      "流雲護符",
      "流雲 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以流雲門信物打造的流雲護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-xiake/shaolin-gloves-a": {
    "name": "少林護手",
    "ids": [
      "少林護手",
      "少林 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以少林派本門工藝縫製的少林護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/shaolin-gloves-b": {
    "name": "少林護腕",
    "ids": [
      "少林護腕",
      "少林 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "少林派較高一階的少林護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/shaolin-boots-a": {
    "name": "少林快靴",
    "ids": [
      "少林快靴",
      "少林 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "少林派弟子常穿的少林快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/shaolin-boots-b": {
    "name": "少林戰靴",
    "ids": [
      "少林戰靴",
      "少林 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "少林派的少林戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/shaolin-charm": {
    "name": "少林護符",
    "ids": [
      "少林護符",
      "少林 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以少林派信物打造的少林護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-xiake/gumu-gloves-a": {
    "name": "古墓護手",
    "ids": [
      "古墓護手",
      "古墓 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以古墓派本門工藝縫製的古墓護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/gumu-gloves-b": {
    "name": "古墓護腕",
    "ids": [
      "古墓護腕",
      "古墓 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "古墓派較高一階的古墓護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/gumu-boots-a": {
    "name": "古墓快靴",
    "ids": [
      "古墓快靴",
      "古墓 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "古墓派弟子常穿的古墓快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/gumu-boots-b": {
    "name": "古墓戰靴",
    "ids": [
      "古墓戰靴",
      "古墓 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "古墓派的古墓戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/gumu-charm": {
    "name": "古墓護符",
    "ids": [
      "古墓護符",
      "古墓 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以古墓派信物打造的古墓護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-xiake/xiaoyao-gloves-a": {
    "name": "逍遙護手",
    "ids": [
      "逍遙護手",
      "逍遙 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以逍遙派本門工藝縫製的逍遙護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/xiaoyao-gloves-b": {
    "name": "逍遙護腕",
    "ids": [
      "逍遙護腕",
      "逍遙 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "逍遙派較高一階的逍遙護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/xiaoyao-boots-a": {
    "name": "逍遙快靴",
    "ids": [
      "逍遙快靴",
      "逍遙 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "逍遙派弟子常穿的逍遙快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/xiaoyao-boots-b": {
    "name": "逍遙戰靴",
    "ids": [
      "逍遙戰靴",
      "逍遙 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "逍遙派的逍遙戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/xiaoyao-charm": {
    "name": "逍遙護符",
    "ids": [
      "逍遙護符",
      "逍遙 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以逍遙派信物打造的逍遙護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-xiake/mingjiao-gloves-a": {
    "name": "明教護手",
    "ids": [
      "明教護手",
      "明教 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以明教本門工藝縫製的明教護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/mingjiao-gloves-b": {
    "name": "明教護腕",
    "ids": [
      "明教護腕",
      "明教 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "明教較高一階的明教護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/mingjiao-boots-a": {
    "name": "明教快靴",
    "ids": [
      "明教快靴",
      "明教 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "明教弟子常穿的明教快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/mingjiao-boots-b": {
    "name": "明教戰靴",
    "ids": [
      "明教戰靴",
      "明教 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "明教的明教戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/mingjiao-charm": {
    "name": "明教護符",
    "ids": [
      "明教護符",
      "明教 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以明教信物打造的明教護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-jianghu/huashan-gloves-a": {
    "name": "華山護手",
    "ids": [
      "華山護手",
      "華山 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以華山派本門工藝縫製的華山護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-jianghu/huashan-gloves-b": {
    "name": "華山護腕",
    "ids": [
      "華山護腕",
      "華山 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "華山派較高一階的華山護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-jianghu/huashan-boots-a": {
    "name": "華山快靴",
    "ids": [
      "華山快靴",
      "華山 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "華山派弟子常穿的華山快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-jianghu/huashan-boots-b": {
    "name": "華山戰靴",
    "ids": [
      "華山戰靴",
      "華山 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "華山派的華山戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-jianghu/huashan-charm": {
    "name": "華山護符",
    "ids": [
      "華山護符",
      "華山 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以華山派信物打造的華山護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-jianghu/songshan-gloves-a": {
    "name": "嵩山護手",
    "ids": [
      "嵩山護手",
      "嵩山 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以嵩山派本門工藝縫製的嵩山護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-jianghu/songshan-gloves-b": {
    "name": "嵩山護腕",
    "ids": [
      "嵩山護腕",
      "嵩山 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "嵩山派較高一階的嵩山護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-jianghu/songshan-boots-a": {
    "name": "嵩山快靴",
    "ids": [
      "嵩山快靴",
      "嵩山 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "嵩山派弟子常穿的嵩山快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-jianghu/songshan-boots-b": {
    "name": "嵩山戰靴",
    "ids": [
      "嵩山戰靴",
      "嵩山 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "嵩山派的嵩山戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-jianghu/songshan-charm": {
    "name": "嵩山護符",
    "ids": [
      "嵩山護符",
      "嵩山 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以嵩山派信物打造的嵩山護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-jianghu/riyue-gloves-a": {
    "name": "日月護手",
    "ids": [
      "日月護手",
      "日月 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以日月神教本門工藝縫製的日月護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-jianghu/riyue-gloves-b": {
    "name": "日月護腕",
    "ids": [
      "日月護腕",
      "日月 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "日月神教較高一階的日月護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-jianghu/riyue-boots-a": {
    "name": "日月快靴",
    "ids": [
      "日月快靴",
      "日月 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "日月神教弟子常穿的日月快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-jianghu/riyue-boots-b": {
    "name": "日月戰靴",
    "ids": [
      "日月戰靴",
      "日月 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "日月神教的日月戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-jianghu/riyue-charm": {
    "name": "日月護符",
    "ids": [
      "日月護符",
      "日月 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以日月神教信物打造的日月護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-pili/sanren-gloves-a": {
    "name": "苦境護手",
    "ids": [
      "苦境護手",
      "苦境 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以苦境散人本門工藝縫製的苦境護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-pili/sanren-gloves-b": {
    "name": "苦境護腕",
    "ids": [
      "苦境護腕",
      "苦境 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "苦境散人較高一階的苦境護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-pili/sanren-boots-a": {
    "name": "苦境快靴",
    "ids": [
      "苦境快靴",
      "苦境 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "苦境散人弟子常穿的苦境快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 90
  },
  "w-pili/sanren-boots-b": {
    "name": "苦境戰靴",
    "ids": [
      "苦境戰靴",
      "苦境 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "苦境散人的苦境戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-pili/sanren-charm": {
    "name": "苦境護符",
    "ids": [
      "苦境護符",
      "苦境 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以苦境散人信物打造的苦境護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "w-pili/yidu-gloves-a": {
    "name": "異度護手",
    "ids": [
      "異度護手",
      "異度 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以異度魔界本門工藝縫製的異度護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-pili/yidu-gloves-b": {
    "name": "異度護腕",
    "ids": [
      "異度護腕",
      "異度 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "異度魔界較高一階的異度護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-pili/yidu-boots-a": {
    "name": "異度快靴",
    "ids": [
      "異度快靴",
      "異度 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "異度魔界弟子常穿的異度快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 90
  },
  "w-pili/yidu-boots-b": {
    "name": "異度戰靴",
    "ids": [
      "異度戰靴",
      "異度 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "異度魔界的異度戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-pili/yidu-charm": {
    "name": "異度護符",
    "ids": [
      "異度護符",
      "異度 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以異度魔界信物打造的異度護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "w-pili/rumen-gloves-a": {
    "name": "儒門護手",
    "ids": [
      "儒門護手",
      "儒門 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以儒門本門工藝縫製的儒門護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-pili/rumen-gloves-b": {
    "name": "儒門護腕",
    "ids": [
      "儒門護腕",
      "儒門 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "儒門較高一階的儒門護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-pili/rumen-boots-a": {
    "name": "儒門快靴",
    "ids": [
      "儒門快靴",
      "儒門 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "儒門弟子常穿的儒門快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 90
  },
  "w-pili/rumen-boots-b": {
    "name": "儒門戰靴",
    "ids": [
      "儒門戰靴",
      "儒門 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "儒門的儒門戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-pili/rumen-charm": {
    "name": "儒門護符",
    "ids": [
      "儒門護符",
      "儒門 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以儒門信物打造的儒門護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "w-pili/tianmo-gloves-a": {
    "name": "魔界護手",
    "ids": [
      "魔界護手",
      "魔界 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以魔界本門工藝縫製的魔界護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-pili/tianmo-gloves-b": {
    "name": "魔界護腕",
    "ids": [
      "魔界護腕",
      "魔界 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "魔界較高一階的魔界護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-pili/tianmo-boots-a": {
    "name": "魔界快靴",
    "ids": [
      "魔界快靴",
      "魔界 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "魔界弟子常穿的魔界快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 90
  },
  "w-pili/tianmo-boots-b": {
    "name": "魔界戰靴",
    "ids": [
      "魔界戰靴",
      "魔界 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "魔界的魔界戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-pili/tianmo-charm": {
    "name": "魔界護符",
    "ids": [
      "魔界護符",
      "魔界 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以魔界信物打造的魔界護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "w-pili/shenzu-gloves-a": {
    "name": "天外護手",
    "ids": [
      "天外護手",
      "天外 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以天外神族本門工藝縫製的天外護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-pili/shenzu-gloves-b": {
    "name": "天外護腕",
    "ids": [
      "天外護腕",
      "天外 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "天外神族較高一階的天外護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-pili/shenzu-boots-a": {
    "name": "天外快靴",
    "ids": [
      "天外快靴",
      "天外 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "天外神族弟子常穿的天外快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 90
  },
  "w-pili/shenzu-boots-b": {
    "name": "天外戰靴",
    "ids": [
      "天外戰靴",
      "天外 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "天外神族的天外戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-pili/shenzu-charm": {
    "name": "天外護符",
    "ids": [
      "天外護符",
      "天外 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以天外神族信物打造的天外護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiuzhen/wudang-gloves-a": {
    "name": "武當護手",
    "ids": [
      "武當護手",
      "武當 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以武當派本門工藝縫製的武當護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiuzhen/wudang-gloves-b": {
    "name": "武當護腕",
    "ids": [
      "武當護腕",
      "武當 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "武當派較高一階的武當護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-xiuzhen/wudang-boots-a": {
    "name": "武當快靴",
    "ids": [
      "武當快靴",
      "武當 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "武當派弟子常穿的武當快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 98
  },
  "w-xiuzhen/wudang-boots-b": {
    "name": "武當戰靴",
    "ids": [
      "武當戰靴",
      "武當 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "武當派的武當戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-xiuzhen/wudang-charm": {
    "name": "武當護符",
    "ids": [
      "武當護符",
      "武當 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以武當派信物打造的武當護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 98
  },
  "w-xiuzhen/quanzhen-gloves-a": {
    "name": "修真全真護手",
    "ids": [
      "修真全真護手",
      "修真全真 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以全真教本門工藝縫製的修真全真護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiuzhen/quanzhen-gloves-b": {
    "name": "修真全真護腕",
    "ids": [
      "修真全真護腕",
      "修真全真 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "全真教較高一階的修真全真護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-xiuzhen/quanzhen-boots-a": {
    "name": "修真全真快靴",
    "ids": [
      "修真全真快靴",
      "修真全真 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "全真教弟子常穿的修真全真快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 98
  },
  "w-xiuzhen/quanzhen-boots-b": {
    "name": "修真全真戰靴",
    "ids": [
      "修真全真戰靴",
      "修真全真 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "全真教的修真全真戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-xiuzhen/quanzhen-charm": {
    "name": "修真全真護符",
    "ids": [
      "修真全真護符",
      "修真全真 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以全真教信物打造的修真全真護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 98
  },
  "w-fengyun/tianxia-gloves-a": {
    "name": "天下護手",
    "ids": [
      "天下護手",
      "天下 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以天下會本門工藝縫製的天下護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-fengyun/tianxia-gloves-b": {
    "name": "天下護腕",
    "ids": [
      "天下護腕",
      "天下 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "天下會較高一階的天下護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-fengyun/tianxia-boots-a": {
    "name": "天下快靴",
    "ids": [
      "天下快靴",
      "天下 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "天下會弟子常穿的天下快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-fengyun/tianxia-boots-b": {
    "name": "天下戰靴",
    "ids": [
      "天下戰靴",
      "天下 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "天下會的天下戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-fengyun/tianxia-charm": {
    "name": "天下護符",
    "ids": [
      "天下護符",
      "天下 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以天下會信物打造的天下護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-kok/warrior-gloves-a": {
    "name": "王國戰士護手",
    "ids": [
      "王國戰士護手",
      "王國戰士 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以戰士公會本門工藝縫製的王國戰士護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-kok/warrior-gloves-b": {
    "name": "王國戰士護腕",
    "ids": [
      "王國戰士護腕",
      "王國戰士 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "戰士公會較高一階的王國戰士護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-kok/warrior-boots-a": {
    "name": "王國戰士快靴",
    "ids": [
      "王國戰士快靴",
      "王國戰士 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "戰士公會弟子常穿的王國戰士快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-kok/warrior-boots-b": {
    "name": "王國戰士戰靴",
    "ids": [
      "王國戰士戰靴",
      "王國戰士 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "戰士公會的王國戰士戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-kok/warrior-charm": {
    "name": "王國戰士護符",
    "ids": [
      "王國戰士護符",
      "王國戰士 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以戰士公會信物打造的王國戰士護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-kok/arcane-gloves-a": {
    "name": "王國法師護手",
    "ids": [
      "王國法師護手",
      "王國法師 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以法師公會本門工藝縫製的王國法師護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-kok/arcane-gloves-b": {
    "name": "王國法師護腕",
    "ids": [
      "王國法師護腕",
      "王國法師 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "法師公會較高一階的王國法師護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-kok/arcane-boots-a": {
    "name": "王國法師快靴",
    "ids": [
      "王國法師快靴",
      "王國法師 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "法師公會弟子常穿的王國法師快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-kok/arcane-boots-b": {
    "name": "王國法師戰靴",
    "ids": [
      "王國法師戰靴",
      "王國法師 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "法師公會的王國法師戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-kok/arcane-charm": {
    "name": "王國法師護符",
    "ids": [
      "王國法師護符",
      "王國法師 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以法師公會信物打造的王國法師護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-lost/temple-gloves-a": {
    "name": "光明護手",
    "ids": [
      "光明護手",
      "光明 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以光明神殿本門工藝縫製的光明護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-lost/temple-gloves-b": {
    "name": "光明護腕",
    "ids": [
      "光明護腕",
      "光明 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "光明神殿較高一階的光明護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-lost/temple-boots-a": {
    "name": "光明快靴",
    "ids": [
      "光明快靴",
      "光明 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "光明神殿弟子常穿的光明快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 78
  },
  "w-lost/temple-boots-b": {
    "name": "光明戰靴",
    "ids": [
      "光明戰靴",
      "光明 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "光明神殿的光明戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-lost/temple-charm": {
    "name": "光明護符",
    "ids": [
      "光明護符",
      "光明 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以光明神殿信物打造的光明護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "w-lost/thieves-gloves-a": {
    "name": "失落盜賊護手",
    "ids": [
      "失落盜賊護手",
      "失落盜賊 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以盜賊公會本門工藝縫製的失落盜賊護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-lost/thieves-gloves-b": {
    "name": "失落盜賊護腕",
    "ids": [
      "失落盜賊護腕",
      "失落盜賊 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "盜賊公會較高一階的失落盜賊護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-lost/thieves-boots-a": {
    "name": "失落盜賊快靴",
    "ids": [
      "失落盜賊快靴",
      "失落盜賊 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "盜賊公會弟子常穿的失落盜賊快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 78
  },
  "w-lost/thieves-boots-b": {
    "name": "失落盜賊戰靴",
    "ids": [
      "失落盜賊戰靴",
      "失落盜賊 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "盜賊公會的失落盜賊戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-lost/thieves-charm": {
    "name": "失落盜賊護符",
    "ids": [
      "失落盜賊護符",
      "失落盜賊 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以盜賊公會信物打造的失落盜賊護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "capital/mercenary-gloves-a": {
    "name": "傭兵護手",
    "ids": [
      "傭兵護手",
      "傭兵 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以傭兵公會本門工藝縫製的傭兵護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "capital/mercenary-gloves-b": {
    "name": "傭兵護腕",
    "ids": [
      "傭兵護腕",
      "傭兵 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "傭兵公會較高一階的傭兵護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "capital/mercenary-boots-a": {
    "name": "傭兵快靴",
    "ids": [
      "傭兵快靴",
      "傭兵 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "傭兵公會弟子常穿的傭兵快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "capital/mercenary-boots-b": {
    "name": "傭兵戰靴",
    "ids": [
      "傭兵戰靴",
      "傭兵 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "傭兵公會的傭兵戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "capital/mercenary-charm": {
    "name": "傭兵護符",
    "ids": [
      "傭兵護符",
      "傭兵 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以傭兵公會信物打造的傭兵護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "ruins/relic-gloves-a": {
    "name": "遺跡護手",
    "ids": [
      "遺跡護手",
      "遺跡 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以遺跡獵人本門工藝縫製的遺跡護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "ruins/relic-gloves-b": {
    "name": "遺跡護腕",
    "ids": [
      "遺跡護腕",
      "遺跡 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "遺跡獵人較高一階的遺跡護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "ruins/relic-boots-a": {
    "name": "遺跡快靴",
    "ids": [
      "遺跡快靴",
      "遺跡 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "遺跡獵人弟子常穿的遺跡快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "ruins/relic-boots-b": {
    "name": "遺跡戰靴",
    "ids": [
      "遺跡戰靴",
      "遺跡 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "遺跡獵人的遺跡戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "ruins/relic-charm": {
    "name": "遺跡護符",
    "ids": [
      "遺跡護符",
      "遺跡 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以遺跡獵人信物打造的遺跡護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "wilds/drifter-gloves-a": {
    "name": "流浪護手",
    "ids": [
      "流浪護手",
      "流浪 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以星際流浪者本門工藝縫製的流浪護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "wilds/drifter-gloves-b": {
    "name": "流浪護腕",
    "ids": [
      "流浪護腕",
      "流浪 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "星際流浪者較高一階的流浪護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "wilds/drifter-boots-a": {
    "name": "流浪快靴",
    "ids": [
      "流浪快靴",
      "流浪 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "星際流浪者弟子常穿的流浪快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "wilds/drifter-boots-b": {
    "name": "流浪戰靴",
    "ids": [
      "流浪戰靴",
      "流浪 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "星際流浪者的流浪戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "wilds/drifter-charm": {
    "name": "流浪護符",
    "ids": [
      "流浪護符",
      "流浪 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以星際流浪者信物打造的流浪護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "capital/royalguard-gloves-a": {
    "name": "近衛護手",
    "ids": [
      "近衛護手",
      "近衛 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以王國近衛軍本門工藝縫製的近衛護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "capital/royalguard-gloves-b": {
    "name": "近衛護腕",
    "ids": [
      "近衛護腕",
      "近衛 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "王國近衛軍較高一階的近衛護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "capital/royalguard-boots-a": {
    "name": "近衛快靴",
    "ids": [
      "近衛快靴",
      "近衛 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "王國近衛軍弟子常穿的近衛快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "capital/royalguard-boots-b": {
    "name": "近衛戰靴",
    "ids": [
      "近衛戰靴",
      "近衛 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "王國近衛軍的近衛戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "capital/royalguard-charm": {
    "name": "近衛護符",
    "ids": [
      "近衛護符",
      "近衛 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以王國近衛軍信物打造的近衛護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "hasuha/mhschool-gloves-a": {
    "name": "機甲護手",
    "ids": [
      "機甲護手",
      "機甲 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以機甲學院本門工藝縫製的機甲護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "hasuha/mhschool-gloves-b": {
    "name": "機甲護腕",
    "ids": [
      "機甲護腕",
      "機甲 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "機甲學院較高一階的機甲護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "hasuha/mhschool-boots-a": {
    "name": "機甲快靴",
    "ids": [
      "機甲快靴",
      "機甲 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "機甲學院弟子常穿的機甲快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "hasuha/mhschool-boots-b": {
    "name": "機甲戰靴",
    "ids": [
      "機甲戰靴",
      "機甲 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "機甲學院的機甲戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "hasuha/mhschool-charm": {
    "name": "機甲護符",
    "ids": [
      "機甲護符",
      "機甲 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以機甲學院信物打造的機甲護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-xiake/gaibang-gloves-a": {
    "name": "丐幫護手",
    "ids": [
      "丐幫護手",
      "丐幫 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以丐幫本門工藝縫製的丐幫護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/gaibang-gloves-b": {
    "name": "丐幫護腕",
    "ids": [
      "丐幫護腕",
      "丐幫 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "丐幫較高一階的丐幫護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/gaibang-boots-a": {
    "name": "丐幫快靴",
    "ids": [
      "丐幫快靴",
      "丐幫 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "丐幫弟子常穿的丐幫快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/gaibang-boots-b": {
    "name": "丐幫戰靴",
    "ids": [
      "丐幫戰靴",
      "丐幫 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "丐幫的丐幫戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/gaibang-charm": {
    "name": "丐幫護符",
    "ids": [
      "丐幫護符",
      "丐幫 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以丐幫信物打造的丐幫護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-xiake/emei-gloves-a": {
    "name": "峨嵋護手",
    "ids": [
      "峨嵋護手",
      "峨嵋 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以峨嵋派本門工藝縫製的峨嵋護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/emei-gloves-b": {
    "name": "峨嵋護腕",
    "ids": [
      "峨嵋護腕",
      "峨嵋 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "峨嵋派較高一階的峨嵋護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/emei-boots-a": {
    "name": "峨嵋快靴",
    "ids": [
      "峨嵋快靴",
      "峨嵋 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "峨嵋派弟子常穿的峨嵋快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/emei-boots-b": {
    "name": "峨嵋戰靴",
    "ids": [
      "峨嵋戰靴",
      "峨嵋 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "峨嵋派的峨嵋戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/emei-charm": {
    "name": "峨嵋護符",
    "ids": [
      "峨嵋護符",
      "峨嵋 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以峨嵋派信物打造的峨嵋護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-xiake/kongtong-gloves-a": {
    "name": "崆峒護手",
    "ids": [
      "崆峒護手",
      "崆峒 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以崆峒派本門工藝縫製的崆峒護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/kongtong-gloves-b": {
    "name": "崆峒護腕",
    "ids": [
      "崆峒護腕",
      "崆峒 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "崆峒派較高一階的崆峒護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/kongtong-boots-a": {
    "name": "崆峒快靴",
    "ids": [
      "崆峒快靴",
      "崆峒 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "崆峒派弟子常穿的崆峒快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/kongtong-boots-b": {
    "name": "崆峒戰靴",
    "ids": [
      "崆峒戰靴",
      "崆峒 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "崆峒派的崆峒戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/kongtong-charm": {
    "name": "崆峒護符",
    "ids": [
      "崆峒護符",
      "崆峒 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以崆峒派信物打造的崆峒護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-xiake/taohua-gloves-a": {
    "name": "桃花護手",
    "ids": [
      "桃花護手",
      "桃花 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以桃花島本門工藝縫製的桃花護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/taohua-gloves-b": {
    "name": "桃花護腕",
    "ids": [
      "桃花護腕",
      "桃花 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "桃花島較高一階的桃花護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/taohua-boots-a": {
    "name": "桃花快靴",
    "ids": [
      "桃花快靴",
      "桃花 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "桃花島弟子常穿的桃花快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/taohua-boots-b": {
    "name": "桃花戰靴",
    "ids": [
      "桃花戰靴",
      "桃花 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "桃花島的桃花戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/taohua-charm": {
    "name": "桃花護符",
    "ids": [
      "桃花護符",
      "桃花 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以桃花島信物打造的桃花護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-xiake/baituo-gloves-a": {
    "name": "白駝護手",
    "ids": [
      "白駝護手",
      "白駝 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以白駝山本門工藝縫製的白駝護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/baituo-gloves-b": {
    "name": "白駝護腕",
    "ids": [
      "白駝護腕",
      "白駝 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "白駝山較高一階的白駝護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/baituo-boots-a": {
    "name": "白駝快靴",
    "ids": [
      "白駝快靴",
      "白駝 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "白駝山弟子常穿的白駝快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/baituo-boots-b": {
    "name": "白駝戰靴",
    "ids": [
      "白駝戰靴",
      "白駝 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "白駝山的白駝戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/baituo-charm": {
    "name": "白駝護符",
    "ids": [
      "白駝護符",
      "白駝 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以白駝山信物打造的白駝護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-xiake/xingxiu-gloves-a": {
    "name": "星宿護手",
    "ids": [
      "星宿護手",
      "星宿 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以星宿派本門工藝縫製的星宿護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/xingxiu-gloves-b": {
    "name": "星宿護腕",
    "ids": [
      "星宿護腕",
      "星宿 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "星宿派較高一階的星宿護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/xingxiu-boots-a": {
    "name": "星宿快靴",
    "ids": [
      "星宿快靴",
      "星宿 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "星宿派弟子常穿的星宿快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/xingxiu-boots-b": {
    "name": "星宿戰靴",
    "ids": [
      "星宿戰靴",
      "星宿 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "星宿派的星宿戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/xingxiu-charm": {
    "name": "星宿護符",
    "ids": [
      "星宿護符",
      "星宿 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以星宿派信物打造的星宿護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-xiake/shenlong-gloves-a": {
    "name": "神龍護手",
    "ids": [
      "神龍護手",
      "神龍 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以神龍教本門工藝縫製的神龍護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/shenlong-gloves-b": {
    "name": "神龍護腕",
    "ids": [
      "神龍護腕",
      "神龍 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "神龍教較高一階的神龍護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/shenlong-boots-a": {
    "name": "神龍快靴",
    "ids": [
      "神龍快靴",
      "神龍 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "神龍教弟子常穿的神龍快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/shenlong-boots-b": {
    "name": "神龍戰靴",
    "ids": [
      "神龍戰靴",
      "神龍 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "神龍教的神龍戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/shenlong-charm": {
    "name": "神龍護符",
    "ids": [
      "神龍護符",
      "神龍 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以神龍教信物打造的神龍護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-xiake/lingjiu-gloves-a": {
    "name": "靈鷲護手",
    "ids": [
      "靈鷲護手",
      "靈鷲 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以靈鷲宮本門工藝縫製的靈鷲護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/lingjiu-gloves-b": {
    "name": "靈鷲護腕",
    "ids": [
      "靈鷲護腕",
      "靈鷲 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "靈鷲宮較高一階的靈鷲護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/lingjiu-boots-a": {
    "name": "靈鷲快靴",
    "ids": [
      "靈鷲快靴",
      "靈鷲 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "靈鷲宮弟子常穿的靈鷲快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/lingjiu-boots-b": {
    "name": "靈鷲戰靴",
    "ids": [
      "靈鷲戰靴",
      "靈鷲 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "靈鷲宮的靈鷲戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/lingjiu-charm": {
    "name": "靈鷲護符",
    "ids": [
      "靈鷲護符",
      "靈鷲 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以靈鷲宮信物打造的靈鷲護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-xiake/wudu-gloves-a": {
    "name": "五毒護手",
    "ids": [
      "五毒護手",
      "五毒 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以五毒教本門工藝縫製的五毒護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/wudu-gloves-b": {
    "name": "五毒護腕",
    "ids": [
      "五毒護腕",
      "五毒 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "五毒教較高一階的五毒護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/wudu-boots-a": {
    "name": "五毒快靴",
    "ids": [
      "五毒快靴",
      "五毒 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "五毒教弟子常穿的五毒快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/wudu-boots-b": {
    "name": "五毒戰靴",
    "ids": [
      "五毒戰靴",
      "五毒 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "五毒教的五毒戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/wudu-charm": {
    "name": "五毒護符",
    "ids": [
      "五毒護符",
      "五毒 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以五毒教信物打造的五毒護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-xiake/dali-gloves-a": {
    "name": "大理護手",
    "ids": [
      "大理護手",
      "大理 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以大理段氏本門工藝縫製的大理護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/dali-gloves-b": {
    "name": "大理護腕",
    "ids": [
      "大理護腕",
      "大理 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "大理段氏較高一階的大理護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/dali-boots-a": {
    "name": "大理快靴",
    "ids": [
      "大理快靴",
      "大理 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "大理段氏弟子常穿的大理快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/dali-boots-b": {
    "name": "大理戰靴",
    "ids": [
      "大理戰靴",
      "大理 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "大理段氏的大理戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/dali-charm": {
    "name": "大理護符",
    "ids": [
      "大理護符",
      "大理 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以大理段氏信物打造的大理護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-xiake/xueshan-gloves-a": {
    "name": "雪山護手",
    "ids": [
      "雪山護手",
      "雪山 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以雪山派本門工藝縫製的雪山護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/xueshan-gloves-b": {
    "name": "雪山護腕",
    "ids": [
      "雪山護腕",
      "雪山 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "雪山派較高一階的雪山護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/xueshan-boots-a": {
    "name": "雪山快靴",
    "ids": [
      "雪山快靴",
      "雪山 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "雪山派弟子常穿的雪山快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/xueshan-boots-b": {
    "name": "雪山戰靴",
    "ids": [
      "雪山戰靴",
      "雪山 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "雪山派的雪山戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/xueshan-charm": {
    "name": "雪山護符",
    "ids": [
      "雪山護符",
      "雪山 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以雪山派信物打造的雪山護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-jianghu/hengshan-gloves-a": {
    "name": "衡山護手",
    "ids": [
      "衡山護手",
      "衡山 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以衡山派本門工藝縫製的衡山護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-jianghu/hengshan-gloves-b": {
    "name": "衡山護腕",
    "ids": [
      "衡山護腕",
      "衡山 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "衡山派較高一階的衡山護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-jianghu/hengshan-boots-a": {
    "name": "衡山快靴",
    "ids": [
      "衡山快靴",
      "衡山 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "衡山派弟子常穿的衡山快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-jianghu/hengshan-boots-b": {
    "name": "衡山戰靴",
    "ids": [
      "衡山戰靴",
      "衡山 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "衡山派的衡山戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-jianghu/hengshan-charm": {
    "name": "衡山護符",
    "ids": [
      "衡山護符",
      "衡山 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以衡山派信物打造的衡山護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-jianghu/hengshan2-gloves-a": {
    "name": "恆山護手",
    "ids": [
      "恆山護手",
      "恆山 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以恆山派本門工藝縫製的恆山護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-jianghu/hengshan2-gloves-b": {
    "name": "恆山護腕",
    "ids": [
      "恆山護腕",
      "恆山 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "恆山派較高一階的恆山護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-jianghu/hengshan2-boots-a": {
    "name": "恆山快靴",
    "ids": [
      "恆山快靴",
      "恆山 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "恆山派弟子常穿的恆山快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-jianghu/hengshan2-boots-b": {
    "name": "恆山戰靴",
    "ids": [
      "恆山戰靴",
      "恆山 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "恆山派的恆山戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-jianghu/hengshan2-charm": {
    "name": "恆山護符",
    "ids": [
      "恆山護符",
      "恆山 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以恆山派信物打造的恆山護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-jianghu/taishan-gloves-a": {
    "name": "泰山護手",
    "ids": [
      "泰山護手",
      "泰山 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以泰山派本門工藝縫製的泰山護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-jianghu/taishan-gloves-b": {
    "name": "泰山護腕",
    "ids": [
      "泰山護腕",
      "泰山 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "泰山派較高一階的泰山護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-jianghu/taishan-boots-a": {
    "name": "泰山快靴",
    "ids": [
      "泰山快靴",
      "泰山 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "泰山派弟子常穿的泰山快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-jianghu/taishan-boots-b": {
    "name": "泰山戰靴",
    "ids": [
      "泰山戰靴",
      "泰山 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "泰山派的泰山戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-jianghu/taishan-charm": {
    "name": "泰山護符",
    "ids": [
      "泰山護符",
      "泰山 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以泰山派信物打造的泰山護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-jianghu/qingcheng-gloves-a": {
    "name": "青城護手",
    "ids": [
      "青城護手",
      "青城 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以青城派本門工藝縫製的青城護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-jianghu/qingcheng-gloves-b": {
    "name": "青城護腕",
    "ids": [
      "青城護腕",
      "青城 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "青城派較高一階的青城護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-jianghu/qingcheng-boots-a": {
    "name": "青城快靴",
    "ids": [
      "青城快靴",
      "青城 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "青城派弟子常穿的青城快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-jianghu/qingcheng-boots-b": {
    "name": "青城戰靴",
    "ids": [
      "青城戰靴",
      "青城 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "青城派的青城戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-jianghu/qingcheng-charm": {
    "name": "青城護符",
    "ids": [
      "青城護符",
      "青城 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以青城派信物打造的青城護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-pili/fomen-gloves-a": {
    "name": "佛門護手",
    "ids": [
      "佛門護手",
      "佛門 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以佛門本門工藝縫製的佛門護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-pili/fomen-gloves-b": {
    "name": "佛門護腕",
    "ids": [
      "佛門護腕",
      "佛門 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "佛門較高一階的佛門護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-pili/fomen-boots-a": {
    "name": "佛門快靴",
    "ids": [
      "佛門快靴",
      "佛門 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "佛門弟子常穿的佛門快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 90
  },
  "w-pili/fomen-boots-b": {
    "name": "佛門戰靴",
    "ids": [
      "佛門戰靴",
      "佛門 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "佛門的佛門戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-pili/fomen-charm": {
    "name": "佛門護符",
    "ids": [
      "佛門護符",
      "佛門 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以佛門信物打造的佛門護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "w-pili/xuanzong-gloves-a": {
    "name": "玄宗護手",
    "ids": [
      "玄宗護手",
      "玄宗 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以玄宗本門工藝縫製的玄宗護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-pili/xuanzong-gloves-b": {
    "name": "玄宗護腕",
    "ids": [
      "玄宗護腕",
      "玄宗 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "玄宗較高一階的玄宗護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-pili/xuanzong-boots-a": {
    "name": "玄宗快靴",
    "ids": [
      "玄宗快靴",
      "玄宗 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "玄宗弟子常穿的玄宗快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 90
  },
  "w-pili/xuanzong-boots-b": {
    "name": "玄宗戰靴",
    "ids": [
      "玄宗戰靴",
      "玄宗 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "玄宗的玄宗戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-pili/xuanzong-charm": {
    "name": "玄宗護符",
    "ids": [
      "玄宗護符",
      "玄宗 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以玄宗信物打造的玄宗護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "w-pili/daozong-gloves-a": {
    "name": "刀宗護手",
    "ids": [
      "刀宗護手",
      "刀宗 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以刀宗本門工藝縫製的刀宗護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-pili/daozong-gloves-b": {
    "name": "刀宗護腕",
    "ids": [
      "刀宗護腕",
      "刀宗 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "刀宗較高一階的刀宗護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-pili/daozong-boots-a": {
    "name": "刀宗快靴",
    "ids": [
      "刀宗快靴",
      "刀宗 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "刀宗弟子常穿的刀宗快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 90
  },
  "w-pili/daozong-boots-b": {
    "name": "刀宗戰靴",
    "ids": [
      "刀宗戰靴",
      "刀宗 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "刀宗的刀宗戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-pili/daozong-charm": {
    "name": "刀宗護符",
    "ids": [
      "刀宗護符",
      "刀宗 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以刀宗信物打造的刀宗護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiuzhen/shushan-gloves-a": {
    "name": "蜀山護手",
    "ids": [
      "蜀山護手",
      "蜀山 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以蜀山派本門工藝縫製的蜀山護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiuzhen/shushan-gloves-b": {
    "name": "蜀山護腕",
    "ids": [
      "蜀山護腕",
      "蜀山 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "蜀山派較高一階的蜀山護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-xiuzhen/shushan-boots-a": {
    "name": "蜀山快靴",
    "ids": [
      "蜀山快靴",
      "蜀山 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "蜀山派弟子常穿的蜀山快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 98
  },
  "w-xiuzhen/shushan-boots-b": {
    "name": "蜀山戰靴",
    "ids": [
      "蜀山戰靴",
      "蜀山 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "蜀山派的蜀山戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-xiuzhen/shushan-charm": {
    "name": "蜀山護符",
    "ids": [
      "蜀山護符",
      "蜀山 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以蜀山派信物打造的蜀山護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 98
  },
  "w-xiuzhen/penglai-gloves-a": {
    "name": "蓬萊護手",
    "ids": [
      "蓬萊護手",
      "蓬萊 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以蓬萊仙島本門工藝縫製的蓬萊護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiuzhen/penglai-gloves-b": {
    "name": "蓬萊護腕",
    "ids": [
      "蓬萊護腕",
      "蓬萊 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "蓬萊仙島較高一階的蓬萊護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-xiuzhen/penglai-boots-a": {
    "name": "蓬萊快靴",
    "ids": [
      "蓬萊快靴",
      "蓬萊 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "蓬萊仙島弟子常穿的蓬萊快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 98
  },
  "w-xiuzhen/penglai-boots-b": {
    "name": "蓬萊戰靴",
    "ids": [
      "蓬萊戰靴",
      "蓬萊 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "蓬萊仙島的蓬萊戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-xiuzhen/penglai-charm": {
    "name": "蓬萊護符",
    "ids": [
      "蓬萊護符",
      "蓬萊 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以蓬萊仙島信物打造的蓬萊護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 98
  },
  "w-fengyun/wushuang-gloves-a": {
    "name": "無雙護手",
    "ids": [
      "無雙護手",
      "無雙 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以無雙城本門工藝縫製的無雙護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-fengyun/wushuang-gloves-b": {
    "name": "無雙護腕",
    "ids": [
      "無雙護腕",
      "無雙 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "無雙城較高一階的無雙護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-fengyun/wushuang-boots-a": {
    "name": "無雙快靴",
    "ids": [
      "無雙快靴",
      "無雙 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "無雙城弟子常穿的無雙快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-fengyun/wushuang-boots-b": {
    "name": "無雙戰靴",
    "ids": [
      "無雙戰靴",
      "無雙 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "無雙城的無雙戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-fengyun/wushuang-charm": {
    "name": "無雙護符",
    "ids": [
      "無雙護符",
      "無雙 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以無雙城信物打造的無雙護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-dream/tianjian-gloves-a": {
    "name": "天劍護手",
    "ids": [
      "天劍護手",
      "天劍 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以天劍派本門工藝縫製的天劍護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-dream/tianjian-gloves-b": {
    "name": "天劍護腕",
    "ids": [
      "天劍護腕",
      "天劍 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "天劍派較高一階的天劍護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "w-dream/tianjian-boots-a": {
    "name": "天劍快靴",
    "ids": [
      "天劍快靴",
      "天劍 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "天劍派弟子常穿的天劍快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "w-dream/tianjian-boots-b": {
    "name": "天劍戰靴",
    "ids": [
      "天劍戰靴",
      "天劍 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "天劍派的天劍戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "w-dream/tianjian-charm": {
    "name": "天劍護符",
    "ids": [
      "天劍護符",
      "天劍 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以天劍派信物打造的天劍護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-dream/yufa-gloves-a": {
    "name": "御法護手",
    "ids": [
      "御法護手",
      "御法 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以御法宗本門工藝縫製的御法護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-dream/yufa-gloves-b": {
    "name": "御法護腕",
    "ids": [
      "御法護腕",
      "御法 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "御法宗較高一階的御法護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "w-dream/yufa-boots-a": {
    "name": "御法快靴",
    "ids": [
      "御法快靴",
      "御法 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "御法宗弟子常穿的御法快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "w-dream/yufa-boots-b": {
    "name": "御法戰靴",
    "ids": [
      "御法戰靴",
      "御法 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "御法宗的御法戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "w-dream/yufa-charm": {
    "name": "御法護符",
    "ids": [
      "御法護符",
      "御法 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以御法宗信物打造的御法護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-dream/huangji-gloves-a": {
    "name": "皇極護手",
    "ids": [
      "皇極護手",
      "皇極 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以皇極門本門工藝縫製的皇極護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-dream/huangji-gloves-b": {
    "name": "皇極護腕",
    "ids": [
      "皇極護腕",
      "皇極 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "皇極門較高一階的皇極護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "w-dream/huangji-boots-a": {
    "name": "皇極快靴",
    "ids": [
      "皇極快靴",
      "皇極 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "皇極門弟子常穿的皇極快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "w-dream/huangji-boots-b": {
    "name": "皇極戰靴",
    "ids": [
      "皇極戰靴",
      "皇極 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "皇極門的皇極戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "w-dream/huangji-charm": {
    "name": "皇極護符",
    "ids": [
      "皇極護符",
      "皇極 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以皇極門信物打造的皇極護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-eastern/xueting-gloves-a": {
    "name": "雪亭護手",
    "ids": [
      "雪亭護手",
      "雪亭 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以雪亭鏢局本門工藝縫製的雪亭護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-eastern/xueting-gloves-b": {
    "name": "雪亭護腕",
    "ids": [
      "雪亭護腕",
      "雪亭 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "雪亭鏢局較高一階的雪亭護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "w-eastern/xueting-boots-a": {
    "name": "雪亭快靴",
    "ids": [
      "雪亭快靴",
      "雪亭 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "雪亭鏢局弟子常穿的雪亭快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "w-eastern/xueting-boots-b": {
    "name": "雪亭戰靴",
    "ids": [
      "雪亭戰靴",
      "雪亭 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "雪亭鏢局的雪亭戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "w-eastern/xueting-charm": {
    "name": "雪亭護符",
    "ids": [
      "雪亭護符",
      "雪亭 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以雪亭鏢局信物打造的雪亭護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-eastern/tianchao-gloves-a": {
    "name": "天朝護手",
    "ids": [
      "天朝護手",
      "天朝 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以天朝禁衛本門工藝縫製的天朝護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-eastern/tianchao-gloves-b": {
    "name": "天朝護腕",
    "ids": [
      "天朝護腕",
      "天朝 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "天朝禁衛較高一階的天朝護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "w-eastern/tianchao-boots-a": {
    "name": "天朝快靴",
    "ids": [
      "天朝快靴",
      "天朝 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "天朝禁衛弟子常穿的天朝快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "w-eastern/tianchao-boots-b": {
    "name": "天朝戰靴",
    "ids": [
      "天朝戰靴",
      "天朝 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "天朝禁衛的天朝戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "w-eastern/tianchao-charm": {
    "name": "天朝護符",
    "ids": [
      "天朝護符",
      "天朝 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以天朝禁衛信物打造的天朝護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-eastern/fengshan-gloves-a": {
    "name": "封山護手",
    "ids": [
      "封山護手",
      "封山 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以封山派本門工藝縫製的封山護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-eastern/fengshan-gloves-b": {
    "name": "封山護腕",
    "ids": [
      "封山護腕",
      "封山 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "封山派較高一階的封山護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "w-eastern/fengshan-boots-a": {
    "name": "封山快靴",
    "ids": [
      "封山快靴",
      "封山 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "封山派弟子常穿的封山快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "w-eastern/fengshan-boots-b": {
    "name": "封山戰靴",
    "ids": [
      "封山戰靴",
      "封山 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "封山派的封山戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "w-eastern/fengshan-charm": {
    "name": "封山護符",
    "ids": [
      "封山護符",
      "封山 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以封山派信物打造的封山護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-eastern/baixiang-gloves-a": {
    "name": "白象護手",
    "ids": [
      "白象護手",
      "白象 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以白象寺本門工藝縫製的白象護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-eastern/baixiang-gloves-b": {
    "name": "白象護腕",
    "ids": [
      "白象護腕",
      "白象 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "白象寺較高一階的白象護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "w-eastern/baixiang-boots-a": {
    "name": "白象快靴",
    "ids": [
      "白象快靴",
      "白象 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "白象寺弟子常穿的白象快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "w-eastern/baixiang-boots-b": {
    "name": "白象戰靴",
    "ids": [
      "白象戰靴",
      "白象 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "白象寺的白象戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "w-eastern/baixiang-charm": {
    "name": "白象護符",
    "ids": [
      "白象護符",
      "白象 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以白象寺信物打造的白象護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-dream/jiangjin-gloves-a": {
    "name": "江津護手",
    "ids": [
      "江津護手",
      "江津 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以江津武館本門工藝縫製的江津護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-dream/jiangjin-gloves-b": {
    "name": "江津護腕",
    "ids": [
      "江津護腕",
      "江津 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "江津武館較高一階的江津護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "w-dream/jiangjin-boots-a": {
    "name": "江津快靴",
    "ids": [
      "江津快靴",
      "江津 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "江津武館弟子常穿的江津快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "w-dream/jiangjin-boots-b": {
    "name": "江津戰靴",
    "ids": [
      "江津戰靴",
      "江津 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "江津武館的江津戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "w-dream/jiangjin-charm": {
    "name": "江津護符",
    "ids": [
      "江津護符",
      "江津 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以江津武館信物打造的江津護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-xiake/xiake-quanzhen-gloves-a": {
    "name": "俠客全真護手",
    "ids": [
      "俠客全真護手",
      "俠客全真 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以全真教本門工藝縫製的俠客全真護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/xiake-quanzhen-gloves-b": {
    "name": "俠客全真護腕",
    "ids": [
      "俠客全真護腕",
      "俠客全真 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "全真教較高一階的俠客全真護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/xiake-quanzhen-boots-a": {
    "name": "俠客全真快靴",
    "ids": [
      "俠客全真快靴",
      "俠客全真 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "全真教弟子常穿的俠客全真快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/xiake-quanzhen-boots-b": {
    "name": "俠客全真戰靴",
    "ids": [
      "俠客全真戰靴",
      "俠客全真 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "全真教的俠客全真戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/xiake-quanzhen-charm": {
    "name": "俠客全真護符",
    "ids": [
      "俠客全真護符",
      "俠客全真 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以全真教信物打造的俠客全真護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-fengyun/jinshi-gloves-a": {
    "name": "金獅護手",
    "ids": [
      "金獅護手",
      "金獅 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以金獅鏢局本門工藝縫製的金獅護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-fengyun/jinshi-gloves-b": {
    "name": "金獅護腕",
    "ids": [
      "金獅護腕",
      "金獅 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "金獅鏢局較高一階的金獅護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-fengyun/jinshi-boots-a": {
    "name": "金獅快靴",
    "ids": [
      "金獅快靴",
      "金獅 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "金獅鏢局弟子常穿的金獅快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-fengyun/jinshi-boots-b": {
    "name": "金獅戰靴",
    "ids": [
      "金獅戰靴",
      "金獅 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "金獅鏢局的金獅戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-fengyun/jinshi-charm": {
    "name": "金獅護符",
    "ids": [
      "金獅護符",
      "金獅 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以金獅鏢局信物打造的金獅護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-kok/priest-gloves-a": {
    "name": "牧師護手",
    "ids": [
      "牧師護手",
      "牧師 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以牧師公會本門工藝縫製的牧師護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-kok/priest-gloves-b": {
    "name": "牧師護腕",
    "ids": [
      "牧師護腕",
      "牧師 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "牧師公會較高一階的牧師護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-kok/priest-boots-a": {
    "name": "牧師快靴",
    "ids": [
      "牧師快靴",
      "牧師 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "牧師公會弟子常穿的牧師快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-kok/priest-boots-b": {
    "name": "牧師戰靴",
    "ids": [
      "牧師戰靴",
      "牧師 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "牧師公會的牧師戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-kok/priest-charm": {
    "name": "牧師護符",
    "ids": [
      "牧師護符",
      "牧師 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以牧師公會信物打造的牧師護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-kok/kok-thieves-gloves-a": {
    "name": "王國盜賊護手",
    "ids": [
      "王國盜賊護手",
      "王國盜賊 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以盜賊公會本門工藝縫製的王國盜賊護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-kok/kok-thieves-gloves-b": {
    "name": "王國盜賊護腕",
    "ids": [
      "王國盜賊護腕",
      "王國盜賊 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "盜賊公會較高一階的王國盜賊護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-kok/kok-thieves-boots-a": {
    "name": "王國盜賊快靴",
    "ids": [
      "王國盜賊快靴",
      "王國盜賊 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "盜賊公會弟子常穿的王國盜賊快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-kok/kok-thieves-boots-b": {
    "name": "王國盜賊戰靴",
    "ids": [
      "王國盜賊戰靴",
      "王國盜賊 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "盜賊公會的王國盜賊戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-kok/kok-thieves-charm": {
    "name": "王國盜賊護符",
    "ids": [
      "王國盜賊護符",
      "王國盜賊 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以盜賊公會信物打造的王國盜賊護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-lost/lost-warrior-gloves-a": {
    "name": "失落戰士護手",
    "ids": [
      "失落戰士護手",
      "失落戰士 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以戰士公會本門工藝縫製的失落戰士護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-lost/lost-warrior-gloves-b": {
    "name": "失落戰士護腕",
    "ids": [
      "失落戰士護腕",
      "失落戰士 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "戰士公會較高一階的失落戰士護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-lost/lost-warrior-boots-a": {
    "name": "失落戰士快靴",
    "ids": [
      "失落戰士快靴",
      "失落戰士 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "戰士公會弟子常穿的失落戰士快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 78
  },
  "w-lost/lost-warrior-boots-b": {
    "name": "失落戰士戰靴",
    "ids": [
      "失落戰士戰靴",
      "失落戰士 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "戰士公會的失落戰士戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-lost/lost-warrior-charm": {
    "name": "失落戰士護符",
    "ids": [
      "失落戰士護符",
      "失落戰士 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以戰士公會信物打造的失落戰士護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "w-lost/lost-knight-gloves-a": {
    "name": "失落騎士護手",
    "ids": [
      "失落騎士護手",
      "失落騎士 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以騎士公會本門工藝縫製的失落騎士護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-lost/lost-knight-gloves-b": {
    "name": "失落騎士護腕",
    "ids": [
      "失落騎士護腕",
      "失落騎士 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "騎士公會較高一階的失落騎士護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-lost/lost-knight-boots-a": {
    "name": "失落騎士快靴",
    "ids": [
      "失落騎士快靴",
      "失落騎士 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "騎士公會弟子常穿的失落騎士快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 78
  },
  "w-lost/lost-knight-boots-b": {
    "name": "失落騎士戰靴",
    "ids": [
      "失落騎士戰靴",
      "失落騎士 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "騎士公會的失落騎士戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-lost/lost-knight-charm": {
    "name": "失落騎士護符",
    "ids": [
      "失落騎士護符",
      "失落騎士 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以騎士公會信物打造的失落騎士護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "w-lost/lost-arcane-gloves-a": {
    "name": "失落法師護手",
    "ids": [
      "失落法師護手",
      "失落法師 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以法師公會本門工藝縫製的失落法師護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-lost/lost-arcane-gloves-b": {
    "name": "失落法師護腕",
    "ids": [
      "失落法師護腕",
      "失落法師 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "法師公會較高一階的失落法師護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-lost/lost-arcane-boots-a": {
    "name": "失落法師快靴",
    "ids": [
      "失落法師快靴",
      "失落法師 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "法師公會弟子常穿的失落法師快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 78
  },
  "w-lost/lost-arcane-boots-b": {
    "name": "失落法師戰靴",
    "ids": [
      "失落法師戰靴",
      "失落法師 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "法師公會的失落法師戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-lost/lost-arcane-charm": {
    "name": "失落法師護符",
    "ids": [
      "失落法師護符",
      "失落法師 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以法師公會信物打造的失落法師護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiuzhen/xiuzhen-shaolin-gloves-a": {
    "name": "修真少林護手",
    "ids": [
      "修真少林護手",
      "修真少林 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以少林派本門工藝縫製的修真少林護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiuzhen/xiuzhen-shaolin-gloves-b": {
    "name": "修真少林護腕",
    "ids": [
      "修真少林護腕",
      "修真少林 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "少林派較高一階的修真少林護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-xiuzhen/xiuzhen-shaolin-boots-a": {
    "name": "修真少林快靴",
    "ids": [
      "修真少林快靴",
      "修真少林 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "少林派弟子常穿的修真少林快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 98
  },
  "w-xiuzhen/xiuzhen-shaolin-boots-b": {
    "name": "修真少林戰靴",
    "ids": [
      "修真少林戰靴",
      "修真少林 war boots",
      "boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "少林派的修真少林戰靴，鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-xiuzhen/xiuzhen-shaolin-charm": {
    "name": "修真少林護符",
    "ids": [
      "修真少林護符",
      "修真少林 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以少林派信物打造的修真少林護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 98
  },
  "w-fengyun/zhonghua-gloves-a": {
    "name": "中華閣素練手甲",
    "ids": [
      "中華閣素練手甲",
      "zhonghua hands a",
      "護手",
      "護具",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "中華閣以清雅劍道工藝鍛製的中華閣素練手甲，護住手腕與指節，出招接刃時更加沉穩。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3000,
    "weight": 1,
    "dropLevel": 92
  },
  "w-fengyun/zhonghua-gloves-b": {
    "name": "中華閣青綾護腕",
    "ids": [
      "中華閣青綾護腕",
      "zhonghua hands b",
      "護手",
      "護具",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "中華閣以清雅劍道工藝鍛製的中華閣青綾護腕，護住手腕與指節，出招接刃時更加沉穩。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 92
  },
  "w-fengyun/zhonghua-boots-a": {
    "name": "中華閣清風雲履",
    "ids": [
      "中華閣清風雲履",
      "zhonghua feet a",
      "戰靴",
      "護具",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "中華閣以清雅劍道工藝鍛製的中華閣清風雲履，包覆足踝、步履沉健，行走江湖不懼荊棘。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 3000,
    "weight": 1,
    "dropLevel": 92
  },
  "w-fengyun/zhonghua-boots-b": {
    "name": "中華閣竹紋快靴",
    "ids": [
      "中華閣竹紋快靴",
      "zhonghua feet b",
      "戰靴",
      "護具",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "中華閣以清雅劍道工藝鍛製的中華閣竹紋快靴，包覆足踝、步履沉健，行走江湖不懼荊棘。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 92
  },
  "w-fengyun/zhonghua-charm": {
    "name": "中華閣清心玉珮",
    "ids": [
      "中華閣清心玉珮",
      "zhonghua charm",
      "配飾",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "中華閣的清心玉珮，以本門信物雕琢而成，貼身佩帶可安神定氣、化解尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 3
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 92
  },
  "w-fengyun/wushen-gloves-a": {
    "name": "無神絕宮鐵護手",
    "ids": [
      "無神絕宮鐵護手",
      "wushen hands a",
      "護手",
      "護具",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "無神絕宮以霸道重甲工藝鍛製的無神絕宮鐵護手，護住手腕與指節，出招接刃時更加沉穩。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3400,
    "weight": 1,
    "dropLevel": 96
  },
  "w-fengyun/wushen-gloves-b": {
    "name": "無神絕宮血紋腕甲",
    "ids": [
      "無神絕宮血紋腕甲",
      "wushen hands b",
      "護手",
      "護具",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "無神絕宮以霸道重甲工藝鍛製的無神絕宮血紋腕甲，護住手腕與指節，出招接刃時更加沉穩。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 96
  },
  "w-fengyun/wushen-boots-a": {
    "name": "無神絕宮戰靴",
    "ids": [
      "無神絕宮戰靴",
      "wushen feet a",
      "戰靴",
      "護具",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "無神絕宮以霸道重甲工藝鍛製的無神絕宮戰靴，包覆足踝、步履沉健，行走江湖不懼荊棘。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3400,
    "weight": 1,
    "dropLevel": 96
  },
  "w-fengyun/wushen-boots-b": {
    "name": "無神絕宮赤銅重靴",
    "ids": [
      "無神絕宮赤銅重靴",
      "wushen feet b",
      "戰靴",
      "護具",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "無神絕宮以霸道重甲工藝鍛製的無神絕宮赤銅重靴，包覆足踝、步履沉健，行走江湖不懼荊棘。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 7
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 96
  },
  "w-fengyun/wushen-charm": {
    "name": "無神絕宮鬼面墜",
    "ids": [
      "無神絕宮鬼面墜",
      "wushen charm",
      "配飾",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "無神絕宮的鬼面墜，以本門信物雕琢而成，貼身佩帶可安神定氣、化解尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 96
  },
  "w-fengyun/tianmen-gloves-a": {
    "name": "天門星紋護手",
    "ids": [
      "天門星紋護手",
      "tianmen hands a",
      "護手",
      "護具",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "天門以星鐵戰袍工藝鍛製的天門星紋護手，護住手腕與指節，出招接刃時更加沉穩。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3500,
    "weight": 1,
    "dropLevel": 98
  },
  "w-fengyun/tianmen-gloves-b": {
    "name": "天門星鐵臂甲",
    "ids": [
      "天門星鐵臂甲",
      "tianmen hands b",
      "護手",
      "護具",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "天門以星鐵戰袍工藝鍛製的天門星鐵臂甲，護住手腕與指節，出招接刃時更加沉穩。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 3700,
    "weight": 1,
    "dropLevel": 98
  },
  "w-fengyun/tianmen-boots-a": {
    "name": "天門星履",
    "ids": [
      "天門星履",
      "tianmen feet a",
      "戰靴",
      "護具",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "天門以星鐵戰袍工藝鍛製的天門星履，包覆足踝、步履沉健，行走江湖不懼荊棘。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3500,
    "weight": 1,
    "dropLevel": 98
  },
  "w-fengyun/tianmen-boots-b": {
    "name": "天門流光戰靴",
    "ids": [
      "天門流光戰靴",
      "tianmen feet b",
      "戰靴",
      "護具",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "天門以星鐵戰袍工藝鍛製的天門流光戰靴，包覆足踝、步履沉健，行走江湖不懼荊棘。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 7
    },
    "value": 3700,
    "weight": 1,
    "dropLevel": 98
  },
  "w-fengyun/tianmen-charm": {
    "name": "天門星圖佩",
    "ids": [
      "天門星圖佩",
      "tianmen charm",
      "配飾",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "天門的星圖佩，以本門信物雕琢而成，貼身佩帶可安神定氣、化解尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 3800,
    "weight": 1,
    "dropLevel": 98
  }
};

export const SIM_GEAR = {
  "knight": {
    "hands": [
      "capital/knight-gloves-a",
      "capital/knight-gloves-b"
    ],
    "boots": [
      "capital/knight-boots-a",
      "capital/knight-boots-b"
    ],
    "accessory": "capital/knight-charm",
    "replace": []
  },
  "mage": {
    "hands": [
      "capital/mage-gloves-a",
      "capital/mage-gloves-b"
    ],
    "boots": [
      "capital/mage-boots-a",
      "capital/mage-boots-b"
    ],
    "accessory": "capital/mage-charm",
    "replace": []
  },
  "taiyi": {
    "hands": [
      "mountains/taiyi-gloves-a",
      "mountains/taiyi-gloves-b"
    ],
    "boots": [
      "mountains/taiyi-boots-a",
      "mountains/taiyi-boots-b"
    ],
    "accessory": "mountains/taiyi-charm",
    "replace": []
  },
  "liuyun": {
    "hands": [
      "mountains/liuyun-gloves-a",
      "mountains/liuyun-gloves-b"
    ],
    "boots": [
      "mountains/liuyun-boots-a",
      "mountains/liuyun-boots-b"
    ],
    "accessory": "mountains/liuyun-charm",
    "replace": [
      "common/boots"
    ]
  },
  "shaolin": {
    "hands": [
      "w-xiake/shaolin-gloves-a",
      "w-xiake/shaolin-gloves-b"
    ],
    "boots": [
      "w-xiake/shaolin-boots-a",
      "w-xiake/shaolin-boots-b"
    ],
    "accessory": "w-xiake/shaolin-charm",
    "replace": []
  },
  "gumu": {
    "hands": [
      "w-xiake/gumu-gloves-a",
      "w-xiake/gumu-gloves-b"
    ],
    "boots": [
      "w-xiake/gumu-boots-a",
      "w-xiake/gumu-boots-b"
    ],
    "accessory": "w-xiake/gumu-charm",
    "replace": []
  },
  "xiaoyao": {
    "hands": [
      "w-xiake/xiaoyao-gloves-a",
      "w-xiake/xiaoyao-gloves-b"
    ],
    "boots": [
      "w-xiake/xiaoyao-boots-a",
      "w-xiake/xiaoyao-boots-b"
    ],
    "accessory": "w-xiake/xiaoyao-charm",
    "replace": []
  },
  "mingjiao": {
    "hands": [
      "w-xiake/mingjiao-gloves-a",
      "w-xiake/mingjiao-gloves-b"
    ],
    "boots": [
      "w-xiake/mingjiao-boots-a",
      "w-xiake/mingjiao-boots-b"
    ],
    "accessory": "w-xiake/mingjiao-charm",
    "replace": []
  },
  "huashan": {
    "hands": [
      "w-jianghu/huashan-gloves-a",
      "w-jianghu/huashan-gloves-b"
    ],
    "boots": [
      "w-jianghu/huashan-boots-a",
      "w-jianghu/huashan-boots-b"
    ],
    "accessory": "w-jianghu/huashan-charm",
    "replace": []
  },
  "songshan": {
    "hands": [
      "w-jianghu/songshan-gloves-a",
      "w-jianghu/songshan-gloves-b"
    ],
    "boots": [
      "w-jianghu/songshan-boots-a",
      "w-jianghu/songshan-boots-b"
    ],
    "accessory": "w-jianghu/songshan-charm",
    "replace": []
  },
  "riyue": {
    "hands": [
      "w-jianghu/riyue-gloves-a",
      "w-jianghu/riyue-gloves-b"
    ],
    "boots": [
      "w-jianghu/riyue-boots-a",
      "w-jianghu/riyue-boots-b"
    ],
    "accessory": "w-jianghu/riyue-charm",
    "replace": []
  },
  "sanren": {
    "hands": [
      "w-pili/sanren-gloves-a",
      "w-pili/sanren-gloves-b"
    ],
    "boots": [
      "w-pili/sanren-boots-a",
      "w-pili/sanren-boots-b"
    ],
    "accessory": "w-pili/sanren-charm",
    "replace": []
  },
  "yidu": {
    "hands": [
      "w-pili/yidu-gloves-a",
      "w-pili/yidu-gloves-b"
    ],
    "boots": [
      "w-pili/yidu-boots-a",
      "w-pili/yidu-boots-b"
    ],
    "accessory": "w-pili/yidu-charm",
    "replace": []
  },
  "rumen": {
    "hands": [
      "w-pili/rumen-gloves-a",
      "w-pili/rumen-gloves-b"
    ],
    "boots": [
      "w-pili/rumen-boots-a",
      "w-pili/rumen-boots-b"
    ],
    "accessory": "w-pili/rumen-charm",
    "replace": []
  },
  "tianmo": {
    "hands": [
      "w-pili/tianmo-gloves-a",
      "w-pili/tianmo-gloves-b"
    ],
    "boots": [
      "w-pili/tianmo-boots-a",
      "w-pili/tianmo-boots-b"
    ],
    "accessory": "w-pili/tianmo-charm",
    "replace": []
  },
  "shenzu": {
    "hands": [
      "w-pili/shenzu-gloves-a",
      "w-pili/shenzu-gloves-b"
    ],
    "boots": [
      "w-pili/shenzu-boots-a",
      "w-pili/shenzu-boots-b"
    ],
    "accessory": "w-pili/shenzu-charm",
    "replace": []
  },
  "wudang": {
    "hands": [
      "w-xiuzhen/wudang-gloves-a",
      "w-xiuzhen/wudang-gloves-b"
    ],
    "boots": [
      "w-xiuzhen/wudang-boots-a",
      "w-xiuzhen/wudang-boots-b"
    ],
    "accessory": "w-xiuzhen/wudang-charm",
    "replace": []
  },
  "quanzhen": {
    "hands": [
      "w-xiuzhen/quanzhen-gloves-a",
      "w-xiuzhen/quanzhen-gloves-b"
    ],
    "boots": [
      "w-xiuzhen/quanzhen-boots-a",
      "w-xiuzhen/quanzhen-boots-b"
    ],
    "accessory": "w-xiuzhen/quanzhen-charm",
    "replace": []
  },
  "tianxia": {
    "hands": [
      "w-fengyun/tianxia-gloves-a",
      "w-fengyun/tianxia-gloves-b"
    ],
    "boots": [
      "w-fengyun/tianxia-boots-a",
      "w-fengyun/tianxia-boots-b"
    ],
    "accessory": "w-fengyun/tianxia-charm",
    "replace": []
  },
  "warrior": {
    "hands": [
      "w-kok/warrior-gloves-a",
      "w-kok/warrior-gloves-b"
    ],
    "boots": [
      "w-kok/warrior-boots-a",
      "w-kok/warrior-boots-b"
    ],
    "accessory": "w-kok/warrior-charm",
    "replace": []
  },
  "arcane": {
    "hands": [
      "w-kok/arcane-gloves-a",
      "w-kok/arcane-gloves-b"
    ],
    "boots": [
      "w-kok/arcane-boots-a",
      "w-kok/arcane-boots-b"
    ],
    "accessory": "w-kok/arcane-charm",
    "replace": []
  },
  "temple": {
    "hands": [
      "w-lost/temple-gloves-a",
      "w-lost/temple-gloves-b"
    ],
    "boots": [
      "w-lost/temple-boots-a",
      "w-lost/temple-boots-b"
    ],
    "accessory": "w-lost/temple-charm",
    "replace": []
  },
  "thieves": {
    "hands": [
      "w-lost/thieves-gloves-a",
      "w-lost/thieves-gloves-b"
    ],
    "boots": [
      "w-lost/thieves-boots-a",
      "w-lost/thieves-boots-b"
    ],
    "accessory": "w-lost/thieves-charm",
    "replace": []
  },
  "mercenary": {
    "hands": [
      "capital/mercenary-gloves-a",
      "capital/mercenary-gloves-b"
    ],
    "boots": [
      "capital/mercenary-boots-a",
      "capital/mercenary-boots-b"
    ],
    "accessory": "capital/mercenary-charm",
    "replace": []
  },
  "relic": {
    "hands": [
      "ruins/relic-gloves-a",
      "ruins/relic-gloves-b"
    ],
    "boots": [
      "ruins/relic-boots-a",
      "ruins/relic-boots-b"
    ],
    "accessory": "ruins/relic-charm",
    "replace": [
      "common/boots"
    ]
  },
  "drifter": {
    "hands": [
      "wilds/drifter-gloves-a",
      "wilds/drifter-gloves-b"
    ],
    "boots": [
      "wilds/drifter-boots-a",
      "wilds/drifter-boots-b"
    ],
    "accessory": "wilds/drifter-charm",
    "replace": [
      "common/boots"
    ]
  },
  "royalguard": {
    "hands": [
      "capital/royalguard-gloves-a",
      "capital/royalguard-gloves-b"
    ],
    "boots": [
      "capital/royalguard-boots-a",
      "capital/royalguard-boots-b"
    ],
    "accessory": "capital/royalguard-charm",
    "replace": []
  },
  "mhschool": {
    "hands": [
      "hasuha/mhschool-gloves-a",
      "hasuha/mhschool-gloves-b"
    ],
    "boots": [
      "hasuha/mhschool-boots-a",
      "hasuha/mhschool-boots-b"
    ],
    "accessory": "hasuha/mhschool-charm",
    "replace": [
      "common/gloves"
    ]
  },
  "gaibang": {
    "hands": [
      "w-xiake/gaibang-gloves-a",
      "w-xiake/gaibang-gloves-b"
    ],
    "boots": [
      "w-xiake/gaibang-boots-a",
      "w-xiake/gaibang-boots-b"
    ],
    "accessory": "w-xiake/gaibang-charm",
    "replace": []
  },
  "emei": {
    "hands": [
      "w-xiake/emei-gloves-a",
      "w-xiake/emei-gloves-b"
    ],
    "boots": [
      "w-xiake/emei-boots-a",
      "w-xiake/emei-boots-b"
    ],
    "accessory": "w-xiake/emei-charm",
    "replace": []
  },
  "kongtong": {
    "hands": [
      "w-xiake/kongtong-gloves-a",
      "w-xiake/kongtong-gloves-b"
    ],
    "boots": [
      "w-xiake/kongtong-boots-a",
      "w-xiake/kongtong-boots-b"
    ],
    "accessory": "w-xiake/kongtong-charm",
    "replace": []
  },
  "taohua": {
    "hands": [
      "w-xiake/taohua-gloves-a",
      "w-xiake/taohua-gloves-b"
    ],
    "boots": [
      "w-xiake/taohua-boots-a",
      "w-xiake/taohua-boots-b"
    ],
    "accessory": "w-xiake/taohua-charm",
    "replace": []
  },
  "baituo": {
    "hands": [
      "w-xiake/baituo-gloves-a",
      "w-xiake/baituo-gloves-b"
    ],
    "boots": [
      "w-xiake/baituo-boots-a",
      "w-xiake/baituo-boots-b"
    ],
    "accessory": "w-xiake/baituo-charm",
    "replace": []
  },
  "xingxiu": {
    "hands": [
      "w-xiake/xingxiu-gloves-a",
      "w-xiake/xingxiu-gloves-b"
    ],
    "boots": [
      "w-xiake/xingxiu-boots-a",
      "w-xiake/xingxiu-boots-b"
    ],
    "accessory": "w-xiake/xingxiu-charm",
    "replace": []
  },
  "shenlong": {
    "hands": [
      "w-xiake/shenlong-gloves-a",
      "w-xiake/shenlong-gloves-b"
    ],
    "boots": [
      "w-xiake/shenlong-boots-a",
      "w-xiake/shenlong-boots-b"
    ],
    "accessory": "w-xiake/shenlong-charm",
    "replace": []
  },
  "lingjiu": {
    "hands": [
      "w-xiake/lingjiu-gloves-a",
      "w-xiake/lingjiu-gloves-b"
    ],
    "boots": [
      "w-xiake/lingjiu-boots-a",
      "w-xiake/lingjiu-boots-b"
    ],
    "accessory": "w-xiake/lingjiu-charm",
    "replace": []
  },
  "wudu": {
    "hands": [
      "w-xiake/wudu-gloves-a",
      "w-xiake/wudu-gloves-b"
    ],
    "boots": [
      "w-xiake/wudu-boots-a",
      "w-xiake/wudu-boots-b"
    ],
    "accessory": "w-xiake/wudu-charm",
    "replace": []
  },
  "dali": {
    "hands": [
      "w-xiake/dali-gloves-a",
      "w-xiake/dali-gloves-b"
    ],
    "boots": [
      "w-xiake/dali-boots-a",
      "w-xiake/dali-boots-b"
    ],
    "accessory": "w-xiake/dali-charm",
    "replace": []
  },
  "xueshan": {
    "hands": [
      "w-xiake/xueshan-gloves-a",
      "w-xiake/xueshan-gloves-b"
    ],
    "boots": [
      "w-xiake/xueshan-boots-a",
      "w-xiake/xueshan-boots-b"
    ],
    "accessory": "w-xiake/xueshan-charm",
    "replace": []
  },
  "hengshan": {
    "hands": [
      "w-jianghu/hengshan-gloves-a",
      "w-jianghu/hengshan-gloves-b"
    ],
    "boots": [
      "w-jianghu/hengshan-boots-a",
      "w-jianghu/hengshan-boots-b"
    ],
    "accessory": "w-jianghu/hengshan-charm",
    "replace": []
  },
  "hengshan2": {
    "hands": [
      "w-jianghu/hengshan2-gloves-a",
      "w-jianghu/hengshan2-gloves-b"
    ],
    "boots": [
      "w-jianghu/hengshan2-boots-a",
      "w-jianghu/hengshan2-boots-b"
    ],
    "accessory": "w-jianghu/hengshan2-charm",
    "replace": []
  },
  "taishan": {
    "hands": [
      "w-jianghu/taishan-gloves-a",
      "w-jianghu/taishan-gloves-b"
    ],
    "boots": [
      "w-jianghu/taishan-boots-a",
      "w-jianghu/taishan-boots-b"
    ],
    "accessory": "w-jianghu/taishan-charm",
    "replace": []
  },
  "qingcheng": {
    "hands": [
      "w-jianghu/qingcheng-gloves-a",
      "w-jianghu/qingcheng-gloves-b"
    ],
    "boots": [
      "w-jianghu/qingcheng-boots-a",
      "w-jianghu/qingcheng-boots-b"
    ],
    "accessory": "w-jianghu/qingcheng-charm",
    "replace": []
  },
  "fomen": {
    "hands": [
      "w-pili/fomen-gloves-a",
      "w-pili/fomen-gloves-b"
    ],
    "boots": [
      "w-pili/fomen-boots-a",
      "w-pili/fomen-boots-b"
    ],
    "accessory": "w-pili/fomen-charm",
    "replace": []
  },
  "xuanzong": {
    "hands": [
      "w-pili/xuanzong-gloves-a",
      "w-pili/xuanzong-gloves-b"
    ],
    "boots": [
      "w-pili/xuanzong-boots-a",
      "w-pili/xuanzong-boots-b"
    ],
    "accessory": "w-pili/xuanzong-charm",
    "replace": []
  },
  "daozong": {
    "hands": [
      "w-pili/daozong-gloves-a",
      "w-pili/daozong-gloves-b"
    ],
    "boots": [
      "w-pili/daozong-boots-a",
      "w-pili/daozong-boots-b"
    ],
    "accessory": "w-pili/daozong-charm",
    "replace": []
  },
  "shushan": {
    "hands": [
      "w-xiuzhen/shushan-gloves-a",
      "w-xiuzhen/shushan-gloves-b"
    ],
    "boots": [
      "w-xiuzhen/shushan-boots-a",
      "w-xiuzhen/shushan-boots-b"
    ],
    "accessory": "w-xiuzhen/shushan-charm",
    "replace": []
  },
  "penglai": {
    "hands": [
      "w-xiuzhen/penglai-gloves-a",
      "w-xiuzhen/penglai-gloves-b"
    ],
    "boots": [
      "w-xiuzhen/penglai-boots-a",
      "w-xiuzhen/penglai-boots-b"
    ],
    "accessory": "w-xiuzhen/penglai-charm",
    "replace": []
  },
  "wushuang": {
    "hands": [
      "w-fengyun/wushuang-gloves-a",
      "w-fengyun/wushuang-gloves-b"
    ],
    "boots": [
      "w-fengyun/wushuang-boots-a",
      "w-fengyun/wushuang-boots-b"
    ],
    "accessory": "w-fengyun/wushuang-charm",
    "replace": []
  },
  "tianjian": {
    "hands": [
      "w-dream/tianjian-gloves-a",
      "w-dream/tianjian-gloves-b"
    ],
    "boots": [
      "w-dream/tianjian-boots-a",
      "w-dream/tianjian-boots-b"
    ],
    "accessory": "w-dream/tianjian-charm",
    "replace": []
  },
  "yufa": {
    "hands": [
      "w-dream/yufa-gloves-a",
      "w-dream/yufa-gloves-b"
    ],
    "boots": [
      "w-dream/yufa-boots-a",
      "w-dream/yufa-boots-b"
    ],
    "accessory": "w-dream/yufa-charm",
    "replace": []
  },
  "huangji": {
    "hands": [
      "w-dream/huangji-gloves-a",
      "w-dream/huangji-gloves-b"
    ],
    "boots": [
      "w-dream/huangji-boots-a",
      "w-dream/huangji-boots-b"
    ],
    "accessory": "w-dream/huangji-charm",
    "replace": []
  },
  "xueting": {
    "hands": [
      "w-eastern/xueting-gloves-a",
      "w-eastern/xueting-gloves-b"
    ],
    "boots": [
      "w-eastern/xueting-boots-a",
      "w-eastern/xueting-boots-b"
    ],
    "accessory": "w-eastern/xueting-charm",
    "replace": []
  },
  "tianchao": {
    "hands": [
      "w-eastern/tianchao-gloves-a",
      "w-eastern/tianchao-gloves-b"
    ],
    "boots": [
      "w-eastern/tianchao-boots-a",
      "w-eastern/tianchao-boots-b"
    ],
    "accessory": "w-eastern/tianchao-charm",
    "replace": []
  },
  "fengshan": {
    "hands": [
      "w-eastern/fengshan-gloves-a",
      "w-eastern/fengshan-gloves-b"
    ],
    "boots": [
      "w-eastern/fengshan-boots-a",
      "w-eastern/fengshan-boots-b"
    ],
    "accessory": "w-eastern/fengshan-charm",
    "replace": []
  },
  "baixiang": {
    "hands": [
      "w-eastern/baixiang-gloves-a",
      "w-eastern/baixiang-gloves-b"
    ],
    "boots": [
      "w-eastern/baixiang-boots-a",
      "w-eastern/baixiang-boots-b"
    ],
    "accessory": "w-eastern/baixiang-charm",
    "replace": []
  },
  "jiangjin": {
    "hands": [
      "w-dream/jiangjin-gloves-a",
      "w-dream/jiangjin-gloves-b"
    ],
    "boots": [
      "w-dream/jiangjin-boots-a",
      "w-dream/jiangjin-boots-b"
    ],
    "accessory": "w-dream/jiangjin-charm",
    "replace": []
  },
  "xiake-quanzhen": {
    "hands": [
      "w-xiake/xiake-quanzhen-gloves-a",
      "w-xiake/xiake-quanzhen-gloves-b"
    ],
    "boots": [
      "w-xiake/xiake-quanzhen-boots-a",
      "w-xiake/xiake-quanzhen-boots-b"
    ],
    "accessory": "w-xiake/xiake-quanzhen-charm",
    "replace": []
  },
  "jinshi": {
    "hands": [
      "w-fengyun/jinshi-gloves-a",
      "w-fengyun/jinshi-gloves-b"
    ],
    "boots": [
      "w-fengyun/jinshi-boots-a",
      "w-fengyun/jinshi-boots-b"
    ],
    "accessory": "w-fengyun/jinshi-charm",
    "replace": []
  },
  "priest": {
    "hands": [
      "w-kok/priest-gloves-a",
      "w-kok/priest-gloves-b"
    ],
    "boots": [
      "w-kok/priest-boots-a",
      "w-kok/priest-boots-b"
    ],
    "accessory": "w-kok/priest-charm",
    "replace": []
  },
  "kok-thieves": {
    "hands": [
      "w-kok/kok-thieves-gloves-a",
      "w-kok/kok-thieves-gloves-b"
    ],
    "boots": [
      "w-kok/kok-thieves-boots-a",
      "w-kok/kok-thieves-boots-b"
    ],
    "accessory": "w-kok/kok-thieves-charm",
    "replace": []
  },
  "lost-warrior": {
    "hands": [
      "w-lost/lost-warrior-gloves-a",
      "w-lost/lost-warrior-gloves-b"
    ],
    "boots": [
      "w-lost/lost-warrior-boots-a",
      "w-lost/lost-warrior-boots-b"
    ],
    "accessory": "w-lost/lost-warrior-charm",
    "replace": []
  },
  "lost-knight": {
    "hands": [
      "w-lost/lost-knight-gloves-a",
      "w-lost/lost-knight-gloves-b"
    ],
    "boots": [
      "w-lost/lost-knight-boots-a",
      "w-lost/lost-knight-boots-b"
    ],
    "accessory": "w-lost/lost-knight-charm",
    "replace": []
  },
  "lost-arcane": {
    "hands": [
      "w-lost/lost-arcane-gloves-a",
      "w-lost/lost-arcane-gloves-b"
    ],
    "boots": [
      "w-lost/lost-arcane-boots-a",
      "w-lost/lost-arcane-boots-b"
    ],
    "accessory": "w-lost/lost-arcane-charm",
    "replace": []
  },
  "xiuzhen-shaolin": {
    "hands": [
      "w-xiuzhen/xiuzhen-shaolin-gloves-a",
      "w-xiuzhen/xiuzhen-shaolin-gloves-b"
    ],
    "boots": [
      "w-xiuzhen/xiuzhen-shaolin-boots-a",
      "w-xiuzhen/xiuzhen-shaolin-boots-b"
    ],
    "accessory": "w-xiuzhen/xiuzhen-shaolin-charm",
    "replace": []
  },
  "zhonghua": {
    "hands": [
      "w-fengyun/zhonghua-gloves-a",
      "w-fengyun/zhonghua-gloves-b"
    ],
    "boots": [
      "w-fengyun/zhonghua-boots-a",
      "w-fengyun/zhonghua-boots-b"
    ],
    "accessory": "w-fengyun/zhonghua-charm",
    "replace": []
  },
  "wushen": {
    "hands": [
      "w-fengyun/wushen-gloves-a",
      "w-fengyun/wushen-gloves-b"
    ],
    "boots": [
      "w-fengyun/wushen-boots-a",
      "w-fengyun/wushen-boots-b"
    ],
    "accessory": "w-fengyun/wushen-charm",
    "replace": []
  },
  "tianmen": {
    "hands": [
      "w-fengyun/tianmen-gloves-a",
      "w-fengyun/tianmen-gloves-b"
    ],
    "boots": [
      "w-fengyun/tianmen-boots-a",
      "w-fengyun/tianmen-boots-b"
    ],
    "accessory": "w-fengyun/tianmen-charm",
    "replace": []
  }
};

// 新增 16 團模擬玩家（15 個新門派＋星際賞金獵人團）的 80 件手套／靴子／配飾，併入既有裝備表。
Object.assign(SECT_GEAR, EXTRA_SECT_GEAR);
Object.assign(SIM_GEAR, EXTRA_SIM_GEAR);

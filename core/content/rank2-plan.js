// 二階掌門完整計畫：52 個原本缺少 rank 2 的門派，逐派給出最終 rank1（入門）與 rank2（掌門）角色。
// P=原 rank1 掌門升 rank2＋新/既有弟子接任 rank1；A=既有其他角色任 rank2；N=新增掌門 rank2。
// 風雲城：秦霜→雄霸、獨孤一方→劍聖、劍晨→無名、絕心→絕無神、破軍→帝釋天。
import { EXTRA_RANK2_PLAN } from './extra-sects.js';

export const RANK2_PLAN = [
  {
    "family": "fengshan",
    "name": "封山劍派",
    "action": "P",
    "oldRank1Id": "w-eastern/liuh",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "fengshan-rank1",
      "npcId": "w-eastern/fengshan-rank1",
      "name": "陸青崖",
      "title": "封山劍派劍廬大師兄",
      "level": 70,
      "room": "w-eastern/east-temple",
      "arts": [
        "fengshan-jianfa",
        "liujia-quan"
      ],
      "oldRank1Id": "w-eastern/liuh",
      "needPoem": true,
      "gear": {
        "weapon": "w-eastern/fengshan-sword",
        "wear": [
          "w-eastern/fengshan-robe"
        ],
        "carry": [
          "w-eastern/fengshan-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-eastern/liuh",
      "name": "柳東蘆",
      "title": "封山劍派掌門",
      "level": 85,
      "room": "w-eastern/east-temple",
      "arts": [
        "fengshan-jianfa",
        "liujia-quan"
      ],
      "poem": [
        "上不敬天神，下無視鬼怪，",
        "配用蔑天者，定有殺神斬鬼之傲氣。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-eastern/fengshan-sword",
        "wear": [
          "w-eastern/fengshan-robe"
        ],
        "carry": [
          "w-eastern/fengshan-token"
        ]
      }
    },
    "note": "柳東蘆現為 rank1 掌門；升 rank2，另立大弟子接引新人。玄蘇劍法為新武學（玄蘇劍為柳東蘆兵器）。"
  },
  {
    "family": "yufa",
    "name": "御法宗",
    "action": "A",
    "oldRank1Id": "w-dream/craftsman",
    "finalRank1": {
      "existing": true,
      "npcId": "w-dream/craftsman",
      "name": "張天師",
      "title": "御法宗中心長老",
      "level": 120,
      "room": "w-dream/clock-tower",
      "arts": [
        "yufa-talisman",
        "yufa-jianfa"
      ],
      "poem": [
        "天地玄宗，萬炁本根；",
        "廣修萬劫，證吾神通。"
      ],
      "gear": {
        "weapon": "w-dream/yufa-sword",
        "wear": [
          "w-dream/yufa-robe"
        ],
        "carry": [
          "w-dream/yufa-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-dream/qingming",
      "name": "晴明",
      "title": "御法宗現任宗主",
      "level": 140,
      "room": "w-dream/rift-edge",
      "arts": [
        "yufa-talisman",
        "yufa-jianfa",
        "yufa-force"
      ],
      "removeAggressive": false,
      "needPoem": true,
      "gear": {
        "weapon": "w-dream/yufa-sword",
        "wear": [
          "w-dream/yufa-robe"
        ],
        "carry": [
          "w-dream/yufa-token"
        ]
      }
    },
    "note": "晴明為現任宗主，位階高於中心長老張天師。現有 2 門 special 已夠；可新增五雷正法作進階。"
  },
  {
    "family": "huashan",
    "name": "華山派",
    "action": "A",
    "oldRank1Id": "w-jianghu/ning-zhongze",
    "finalRank1": {
      "existing": true,
      "npcId": "w-jianghu/ning-zhongze",
      "name": "寧中則",
      "title": "華山派掌門夫人",
      "level": 160,
      "room": "w-jianghu/zhengqi-hall",
      "arts": [
        "ningshi-yijian",
        "yunv-jian-19",
        "huashan-jianfa"
      ],
      "poem": [
        "無雙無對，寧氏一劍！",
        "沖兒是我一手帶大的，他絕非忘恩負義之輩！"
      ],
      "gear": {
        "weapon": "yunv-sword",
        "wear": [
          "huashan-plain-attire"
        ],
        "carry": [
          "w-jianghu/huashan-qi-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-jianghu/huashan-traitor",
      "name": "岳不群",
      "title": "君子劍・華山掌門",
      "level": 170,
      "room": "w-jianghu/huashan-ridge",
      "arts": [
        "ningshi-yijian",
        "yunv-jian-19",
        "huashan-jianfa",
        "zixia-shengong",
        "bixie-jianfa"
      ],
      "removeAggressive": true,
      "needPoem": true,
      "gear": {
        "weapon": "azure-steel-sword",
        "wear": [
          "scholar-headscarf",
          "huashan-blue-robe"
        ],
        "carry": [
          "w-jianghu/huashan-qi-token"
        ]
      }
    },
    "note": "岳不群現 flags elite,aggressive；任 rank2 前需移除 aggressive（建議改 spar）。紫霞神功（force）、辟邪劍法（劍）皆為既有武學。"
  },
  {
    "family": "gumu",
    "name": "古墓派",
    "action": "A",
    "oldRank1Id": "w-xiake/xiao-longnv",
    "finalRank1": {
      "existing": true,
      "npcId": "w-xiake/xiao-longnv",
      "name": "小龍女",
      "title": "古墓派傳人",
      "level": 230,
      "room": "w-xiake/tomb-hall",
      "arts": [
        "yunv-suxin-jian",
        "yufeng-zhen"
      ],
      "poem": [
        "十六年後，在此相會，",
        "夫妻情深，勿失信約！"
      ],
      "gear": {
        "weapon": "shunv-sword",
        "wear": [
          "gumu-white-dress",
          "golden-bell-ribbon"
        ],
        "carry": [
          "yufeng-honey"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-xiake/yang-guo",
      "name": "楊過",
      "title": "神鵰大俠",
      "level": 250,
      "room": "w-xiake/tomb-hall",
      "arts": [
        "yunv-suxin-jian",
        "yufeng-zhen",
        "yunv-xinjing",
        "quanzhen-jianfa",
        "jiuyin-zhenjing",
        "anran-xiaohun-zhang"
      ],
      "poem": [
        "今番良晤，豪興不淺，",
        "他日江湖相逢，再當杯酒言歡。咱們就此別過。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "xuantie-heavy-sword",
        "wear": [
          "empty-sleeve-robe",
          "yangguo-mask"
        ],
        "carry": [
          "golden-needles-three"
        ]
      }
    },
    "note": "楊過（神鵰大俠）為古墓派最強傳人；黯然銷魂掌（existing related art）。"
  },
  {
    "family": "tianxia",
    "name": "天下會",
    "action": "P",
    "oldRank1Id": "w-fengyun/xiongba",
    "finalRank1": {
      "existing": true,
      "npcId": "w-fengyun/tianxia-senior",
      "name": "秦霜",
      "title": "天霜堂堂主",
      "level": 90,
      "room": "w-fengyun/entry",
      "arts": [
        "sanfen-guiyuan",
        "paiyun-zhang",
        "tianshuang-quan",
        "fengshen-tui"
      ],
      "poem": [
        "天霜凝拳，一腔忠義；",
        "天下會深，半世惜緣。"
      ],
      "gear": {
        "weapon": "w-fengyun/tianxia-gauntlets",
        "wear": [
          "w-fengyun/tianxia-robe"
        ],
        "carry": [
          "w-fengyun/tianxia-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-fengyun/xiongba",
      "name": "雄霸",
      "title": "天下會幫主・雄霸天下",
      "level": 160,
      "room": "w-fengyun/tianxia-hall",
      "arts": [
        "sanfen-guiyuan",
        "paiyun-zhang",
        "tianshuang-quan",
        "fengshen-tui"
      ],
      "poem": [
        "金麟豈是池中物，",
        "一遇風雲便化龍。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "xiongba-gauntlets",
        "wear": [
          "xiongba-robe"
        ],
        "carry": [
          "tianxia-token",
          "w-fengyun/tianxia-token"
        ]
      }
    },
    "note": "雄霸現為 rank1 入門師父 -> 升 rank2；秦霜維持 rank1。"
  },
  {
    "family": "warrior",
    "name": "戰士公會",
    "action": "N",
    "oldRank1Id": "w-kok/guts",
    "finalRank1": {
      "existing": true,
      "npcId": "w-kok/guts",
      "name": "蓋茲",
      "title": "超魔劍王・狂戰士",
      "level": 95,
      "room": "w-kok/adv-house",
      "arts": [
        "kuangzhan-jianfa",
        "xuanfeng-zhan"
      ],
      "poem": [
        "對於一個狂戰士而言，真正的戰鬥是在鮮血流盡了以後才開始。"
      ],
      "gear": {
        "weapon": "w-kok/warrior-greatsword",
        "wear": [
          "w-kok/warrior-armor"
        ],
        "carry": [
          "w-kok/warrior-token"
        ]
      }
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "warrior-rank2",
      "npcId": "w-kok/warrior-rank2",
      "name": "巴洛恩",
      "title": "戰士公會會長",
      "level": 130,
      "room": "w-kok/adv-house",
      "arts": [
        "kuangzhan-jianfa",
        "xuanfeng-zhan"
      ],
      "oldRank1Id": "w-kok/guts",
      "needPoem": true,
      "gear": {
        "weapon": "w-kok/warrior-greatsword",
        "wear": [
          "w-kok/warrior-armor"
        ],
        "carry": [
          "w-kok/warrior-token"
        ]
      }
    },
    "note": "蓋茲是超魔劍王／新手起點，並非會長；新增會長巴洛。"
  },
  {
    "family": "temple",
    "name": "光明神殿",
    "action": "N",
    "oldRank1Id": "w-lost/bell-ringer",
    "finalRank1": {
      "existing": true,
      "npcId": "w-lost/bell-ringer",
      "name": "米瑞安",
      "title": "拜瑞爾聖堂牧師",
      "level": 120,
      "room": "w-lost/bell-tower",
      "arts": [
        "holy-strike",
        "judgment-hammer"
      ],
      "poem": [
        "聖鐘長鳴，晨光破霧；",
        "十字架前，願渡迷途。"
      ],
      "gear": {
        "weapon": "w-lost/temple-cross",
        "wear": [
          "w-lost/temple-robe"
        ],
        "carry": [
          "w-lost/temple-token"
        ]
      }
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "temple-rank2",
      "npcId": "w-lost/temple-rank2",
      "name": "伊萊亞",
      "title": "光明神殿教皇",
      "level": 160,
      "room": "w-lost/bell-tower",
      "arts": [
        "holy-strike",
        "judgment-hammer"
      ],
      "oldRank1Id": "w-lost/bell-ringer",
      "needPoem": true,
      "gear": {
        "weapon": "w-lost/temple-cross",
        "wear": [
          "w-lost/temple-robe"
        ],
        "carry": [
          "w-lost/temple-token"
        ]
      }
    },
    "note": "米瑞安是牧師；新增教皇。holy-prayer 為 force；可新增聖光神諭。"
  },
  {
    "family": "wudang",
    "name": "武當派",
    "action": "P",
    "oldRank1Id": "w-xiuzhen/zhang-sanfeng",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "wudang-rank1",
      "npcId": "w-xiuzhen/wudang-rank1",
      "name": "宋青書",
      "title": "武當七俠之首",
      "level": 120,
      "room": "w-xiuzhen/wudang",
      "arts": [
        "taiji-quan",
        "taiji-jian"
      ],
      "oldRank1Id": "w-xiuzhen/zhang-sanfeng",
      "needPoem": true,
      "gear": {
        "weapon": "zhenwu-sword",
        "wear": [
          "wudang-sloppy-daopao",
          "wudang-whisk"
        ],
        "carry": [
          "taiji-wooden-sword"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-xiuzhen/zhang-sanfeng",
      "name": "張三豐",
      "title": "武當邋遢真人",
      "level": 140,
      "room": "w-xiuzhen/wudang",
      "arts": [
        "taiji-quan",
        "taiji-jian"
      ],
      "poem": [
        "道法無邊，太極無形；",
        "以靜制動，以柔克剛。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "zhenwu-sword",
        "wear": [
          "wudang-sloppy-daopao",
          "wudang-whisk"
        ],
        "carry": [
          "taiji-wooden-sword"
        ]
      }
    },
    "note": "張三豐升 rank2；新增宋遠橋 rank1。太極心法為 force；可新增武當劍法。"
  },
  {
    "family": "rumen",
    "name": "儒門",
    "action": "A",
    "oldRank1Id": "w-pili/yu-lijing",
    "finalRank1": {
      "existing": true,
      "npcId": "w-pili/yu-lijing",
      "name": "玉離經",
      "title": "德風古道主事",
      "level": 220,
      "room": "w-pili/haofa-hall",
      "arts": [
        "rujian",
        "tianyi-wufeng"
      ],
      "poem": [
        "離一己之知，經萬眾之義，",
        "辨古今之思，志聖賢之期。"
      ],
      "gear": {
        "weapon": "xuanjing-sword",
        "wear": [
          "lijing-crown",
          "lijing-robe"
        ],
        "carry": [
          "chunqiu-scroll",
          "defeng-seal"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-pili/shengfuzi",
      "name": "聖夫子",
      "title": "儒門開創者",
      "level": 300,
      "room": "w-pili/bodhi-academy",
      "arts": [
        "rujian",
        "tianyi-wufeng",
        "haotian-shengong"
      ],
      "poem": [
        "半畝方塘一鑑開，天光雲影共徘徊，",
        "問渠那得清如許？為有源頭活水來。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "zhufeng-sword",
        "wear": [
          "fuzi-crown",
          "fuzi-robe"
        ],
        "carry": [
          "rujiao-wudian",
          "xindian-book"
        ]
      }
    },
    "note": "聖夫子為儒門開創者（300），玉離經（220）維持 rank1。可新增儒門真言作進階。"
  },
  {
    "family": "baixiang",
    "name": "白象寺",
    "action": "P",
    "oldRank1Id": "w-eastern/monk",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "baixiang-rank1",
      "npcId": "w-eastern/baixiang-rank1",
      "name": "無塵大師",
      "title": "白象寺羅漢堂首座",
      "level": 75,
      "room": "w-eastern/east-temple",
      "arts": [
        "baixiang-zhang",
        "chanzhang-fumo"
      ],
      "oldRank1Id": "w-eastern/monk",
      "needPoem": true,
      "gear": {
        "weapon": "w-eastern/baixiang-beads",
        "wear": [
          "w-eastern/baixiang-kasaya"
        ],
        "carry": [
          "w-eastern/baixiang-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-eastern/monk",
      "name": "無念大師",
      "title": "白象寺方丈",
      "level": 85,
      "room": "w-eastern/east-temple",
      "arts": [
        "baixiang-zhang",
        "chanzhang-fumo"
      ],
      "poem": [
        "白象馱經，禪心護國；",
        "一杵伏魔，萬念歸空。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-eastern/baixiang-beads",
        "wear": [
          "w-eastern/baixiang-kasaya"
        ],
        "carry": [
          "w-eastern/baixiang-token"
        ]
      }
    },
    "note": "無念大師升 rank2；新增無相大師 rank1。可新增白象神掌。"
  },
  {
    "family": "tianchao",
    "name": "天朝禁衛",
    "action": "P",
    "oldRank1Id": "w-eastern/sage",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "tianchao-rank1",
      "npcId": "w-eastern/tianchao-rank1",
      "name": "韓震",
      "title": "天朝禁衛統領",
      "level": 95,
      "room": "w-eastern/ferry",
      "arts": [
        "tianchao-qiang",
        "tianchao-jian"
      ],
      "oldRank1Id": "w-eastern/sage",
      "needPoem": true,
      "gear": {
        "weapon": "w-eastern/tianchao-spear",
        "wear": [
          "w-eastern/tianchao-armor"
        ],
        "carry": [
          "w-eastern/tianchao-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-eastern/sage",
      "name": "於蘭兼毅",
      "title": "天朝武林盟主",
      "level": 120,
      "room": "w-eastern/ferry",
      "arts": [
        "tianchao-qiang",
        "tianchao-jian"
      ],
      "poem": [
        "閣下殺氣如此濃烈，",
        "可是功利熏心來殺老夫的？"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-eastern/tianchao-spear",
        "wear": [
          "w-eastern/tianchao-armor"
        ],
        "carry": [
          "w-eastern/tianchao-token"
        ]
      }
    },
    "note": "於蘭兼毅升 rank2；新增禁衛統領韓震 rank1。"
  },
  {
    "family": "xueting",
    "name": "雪亭鏢局",
    "action": "N",
    "oldRank1Id": "w-eastern/xueting-master",
    "finalRank1": {
      "existing": true,
      "npcId": "w-eastern/xueting-master",
      "name": "雷震天",
      "title": "雪亭鏢局總鏢頭",
      "level": 85,
      "room": "w-eastern/entry",
      "arts": [
        "xueting-daofa",
        "xueting-quan"
      ],
      "poem": [
        "一柄厚背刀，走遍天朝路；",
        "千金重一諾，風雪不回頭。"
      ],
      "gear": {
        "weapon": "w-eastern/xueting-blade",
        "wear": [
          "w-eastern/xueting-garb"
        ],
        "carry": [
          "w-eastern/xueting-token"
        ]
      }
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "xueting-rank2",
      "npcId": "w-eastern/xueting-rank2",
      "name": "雷震遠",
      "title": "雪亭鏢局局主",
      "level": 110,
      "room": "w-eastern/entry",
      "arts": [
        "xueting-daofa",
        "xueting-quan"
      ],
      "oldRank1Id": "w-eastern/xueting-master",
      "needPoem": true,
      "gear": {
        "weapon": "w-eastern/xueting-blade",
        "wear": [
          "w-eastern/xueting-garb"
        ],
        "carry": [
          "w-eastern/xueting-token"
        ]
      }
    },
    "note": "雷震天（總鏢頭）維持 rank1；新增局主（家族最高稱號）。"
  },
  {
    "family": "tianjian",
    "name": "天劍派",
    "action": "P",
    "oldRank1Id": "w-dream/maid",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "tianjian-rank1",
      "npcId": "w-dream/tianjian-rank1",
      "name": "雲清",
      "title": "天劍派真傳大師兄",
      "level": 85,
      "room": "w-dream/castle-hall",
      "arts": [
        "tianjian-jianfa",
        "tianjian-zhi"
      ],
      "oldRank1Id": "w-dream/maid",
      "needPoem": true,
      "gear": {
        "weapon": "w-dream/tianjian-sword",
        "wear": [
          "w-dream/tianjian-robe"
        ],
        "carry": [
          "w-dream/tianjian-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-dream/maid",
      "name": "雲天翔",
      "title": "天劍派第七代掌門・劍心自在",
      "level": 100,
      "room": "w-dream/bedchamber",
      "arts": [
        "tianjian-jianfa",
        "tianjian-zhi"
      ],
      "poem": [
        "莫慌，以心御劍，劍心自在！",
        "天即是劍，故劍無所不在。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-dream/tianjian-sword",
        "wear": [
          "w-dream/tianjian-robe"
        ],
        "carry": [
          "w-dream/tianjian-token"
        ]
      }
    },
    "note": "雲天翔升 rank2；新增雲清 rank1。"
  },
  {
    "family": "huangji",
    "name": "皇極門",
    "action": "P",
    "oldRank1Id": "w-dream/huangji-master",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "huangji-rank1",
      "npcId": "w-dream/huangji-rank1",
      "name": "龍淵",
      "title": "皇極門護法",
      "level": 70,
      "room": "w-dream/plaza",
      "arts": [
        "huangji-fist",
        "huangying-step",
        "huangji-daofa"
      ],
      "oldRank1Id": "w-dream/huangji-master",
      "needPoem": true,
      "gear": {
        "weapon": "w-dream/huangji-gauntlets",
        "wear": [
          "w-dream/huangji-robe"
        ],
        "carry": [
          "w-dream/huangji-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-dream/huangji-master",
      "name": "龍青雲",
      "title": "皇極門門主",
      "level": 85,
      "room": "w-dream/plaza",
      "arts": [
        "huangji-fist",
        "huangying-step",
        "huangji-daofa"
      ],
      "poem": [
        "龍騰皇極，九重真氣；",
        "雲起青天，一門稱尊。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-dream/huangji-gauntlets",
        "wear": [
          "w-dream/huangji-robe"
        ],
        "carry": [
          "w-dream/huangji-token"
        ]
      }
    },
    "note": "龍青雲升 rank2；新增龍淵 rank1（不用故事 Boss 龍青天）。"
  },
  {
    "family": "jiangjin",
    "name": "江津武館",
    "action": "N",
    "oldRank1Id": "w-dream/cat",
    "finalRank1": {
      "existing": true,
      "npcId": "w-dream/cat",
      "name": "江雲",
      "title": "江津武館師父",
      "level": 80,
      "room": "w-dream/plaza",
      "arts": [
        "yongchun-quan",
        "muren-zhuang"
      ],
      "poem": [
        "江津水長，拳從腰馬起；",
        "雲天風闊，功自歲月來。"
      ],
      "gear": {
        "weapon": "w-dream/jiangjin-gloves",
        "wear": [
          "w-dream/jiangjin-uniform"
        ],
        "carry": [
          "w-dream/jiangjin-token"
        ]
      }
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "jiangjin-rank2",
      "npcId": "w-dream/jiangjin-rank2",
      "name": "江鶴齡",
      "title": "江津武館館主",
      "level": 110,
      "room": "w-dream/plaza",
      "arts": [
        "yongchun-quan",
        "muren-zhuang"
      ],
      "oldRank1Id": "w-dream/cat",
      "needPoem": true,
      "gear": {
        "weapon": "w-dream/jiangjin-gloves",
        "wear": [
          "w-dream/jiangjin-uniform"
        ],
        "carry": [
          "w-dream/jiangjin-token"
        ]
      }
    },
    "note": "江雲（師父）維持 rank1；新增館主（家族最高稱號）。"
  },
  {
    "family": "songshan",
    "name": "嵩山派",
    "action": "A",
    "oldRank1Id": "w-jianghu/songshan-master",
    "finalRank1": {
      "existing": true,
      "npcId": "w-jianghu/songshan-master",
      "name": "樂厚",
      "title": "嵩山派十三太保",
      "level": 90,
      "room": "w-jianghu/entry",
      "arts": [
        "dayinyang-shou",
        "songshan-jianfa"
      ],
      "poem": [
        "陰陽在手，嵩岳低頭；",
        "五嶽令旗，誰敢不從。"
      ],
      "gear": {
        "weapon": "w-jianghu/songshan-frost-sword",
        "wear": [
          "w-jianghu/songshan-taihao-garb"
        ],
        "carry": [
          "w-jianghu/songshan-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-jianghu/zuo-lengchan",
      "name": "左冷禪",
      "title": "五嶽盟主・嵩山掌門",
      "level": 94,
      "room": "w-jianghu/fengshan-terrace",
      "arts": [
        "dayinyang-shou",
        "songshan-jianfa",
        "hanbing-zhenqi"
      ],
      "poem": [
        "五嶽劍派一氣連枝，唯有五派合一，方能抗衡魔教！",
        "勝者便為五嶽派掌門！……黑得好！"
      ],
      "removeAggressive": true,
      "gear": {
        "weapon": "songyang-sword",
        "wear": [
          "frost-robe-songshan",
          "wuyue-banner"
        ],
        "carry": [
          "w-jianghu/songshan-token"
        ]
      }
    },
    "note": "左冷禪（掌門）現 flags boss,aggressive；任 rank2 前需移除 aggressive。現有 special 與 rank1 重疊，建議新增嵩山鎮嶽劍。"
  },
  {
    "family": "riyue",
    "name": "日月神教",
    "action": "A",
    "oldRank1Id": "w-jianghu/renying",
    "finalRank1": {
      "existing": true,
      "npcId": "w-jianghu/renying",
      "name": "任盈盈",
      "title": "日月神教聖姑",
      "level": 100,
      "room": "w-jianghu/bamboo",
      "arts": [
        "riyue-jianfa",
        "qingxin-pu"
      ],
      "poem": [
        "滄海一聲笑，滔滔兩岸潮，",
        "浮沉隨浪只記今朝。"
      ],
      "gear": {
        "weapon": "shenggu-shortsword",
        "wear": [
          "black-veil-hat",
          "green-bamboo-dress",
          "seven-string-qin"
        ],
        "carry": [
          "w-jianghu/riyue-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-jianghu/dongfang",
      "name": "東方不敗",
      "title": "日月神教教主",
      "level": 68,
      "room": "w-jianghu/cliff-top",
      "arts": [
        "riyue-jianfa",
        "qingxin-pu",
        "kuihua-shenfa",
        "xiuhua-zhen"
      ],
      "poem": [
        "日出東方，唯我不敗。"
      ],
      "removeAggressive": true,
      "gear": {
        "weapon": "soul-needle",
        "wear": [
          "crimson-robe",
          "peony-hairpin"
        ],
        "carry": [
          "w-jianghu/riyue-token"
        ]
      }
    },
    "note": "東方不敗（教主）現 flags boss,aggressive -> 改非主動；等級 68 低於任盈盈 100，建議調升至 180 或改以向問天（110）為 rank2。"
  },
  {
    "family": "hengshan",
    "name": "衡山派",
    "action": "P",
    "oldRank1Id": "w-jianghu/mo-da",
    "finalRank1": {
      "existing": true,
      "npcId": "w-jianghu/liu-zhengfeng",
      "name": "劉正風",
      "title": "衡山派・劉三爺",
      "level": 150,
      "room": "w-jianghu/liu-mansion",
      "arts": [
        "xiaoxiang-jian",
        "hengshan-wushen-jian"
      ],
      "poem": [
        "他彈琴，我吹簫，心意相通全在音律一道，",
        "原無所謂魔教正派之分。"
      ],
      "gear": {
        "weapon": "hengshan-south-sword",
        "wear": [
          "canjiang-robe",
          "purple-bamboo-xiao"
        ],
        "carry": [
          "w-jianghu/hengshan-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-jianghu/mo-da",
      "name": "莫大先生",
      "title": "瀟湘夜雨・衡山派掌門",
      "level": 165,
      "room": "w-jianghu/huiyan-tower",
      "arts": [
        "xiaoxiang-jian",
        "hengshan-wushen-jian"
      ],
      "poem": [
        "你嫌我琴太苦，我嫌你簫太甜。",
        "一曲《瀟湘夜雨》，琴中藏劍，劍發琴音。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "huqin-sword",
        "wear": [
          "worn-blue-gown",
          "old-huqin"
        ],
        "carry": [
          "w-jianghu/hengshan-token"
        ]
      }
    },
    "note": "莫大升 rank2；劉正風（150，nokill,spar）改任 rank1。"
  },
  {
    "family": "hengshan2",
    "name": "恆山派",
    "action": "P",
    "oldRank1Id": "w-jianghu/dingxian",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "hengshan2-rank1",
      "npcId": "w-jianghu/hengshan2-rank1",
      "name": "定逸師太",
      "title": "恆山派白雲庵主",
      "level": 140,
      "room": "w-jianghu/hengshan-north",
      "arts": [
        "hengshan-jianfa",
        "tianxiang-duanxu"
      ],
      "oldRank1Id": "w-jianghu/dingxian",
      "needPoem": true,
      "gear": {
        "weapon": "hengshan-sword",
        "wear": [
          "hengshan-monk-robe",
          "ebony-prayer-beads"
        ],
        "carry": [
          "baiyun-pill",
          "tianxiang-salve",
          "w-jianghu/hengshan2-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-jianghu/dingxian",
      "name": "定閒師太",
      "title": "恆山派掌門",
      "level": 170,
      "room": "w-jianghu/hengshan-north",
      "arts": [
        "hengshan-jianfa",
        "tianxiang-duanxu"
      ],
      "poem": [
        "阿彌陀佛。恆山乃佛門清修之地，祖師規矩不可廢。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "hengshan-sword",
        "wear": [
          "hengshan-monk-robe",
          "ebony-prayer-beads"
        ],
        "carry": [
          "baiyun-pill",
          "tianxiang-salve",
          "w-jianghu/hengshan2-token"
        ]
      }
    },
    "note": "定閒升 rank2；新增定逸師太 rank1。"
  },
  {
    "family": "taishan",
    "name": "泰山派",
    "action": "P",
    "oldRank1Id": "w-jianghu/tianmen",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "taishan-rank1",
      "npcId": "w-jianghu/taishan-rank1",
      "name": "玉磯子",
      "title": "泰山派玉字輩長老",
      "level": 130,
      "room": "w-jianghu/taishan-summit",
      "arts": [
        "taishan-jianfa",
        "daizong-ruhe"
      ],
      "oldRank1Id": "w-jianghu/tianmen",
      "needPoem": true,
      "gear": {
        "weapon": "taishan-sword",
        "wear": [
          "taishan-crown",
          "taishan-daopao"
        ],
        "carry": [
          "w-jianghu/taishan-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-jianghu/tianmen",
      "name": "天門道長",
      "title": "泰山派掌門",
      "level": 160,
      "room": "w-jianghu/taishan-summit",
      "arts": [
        "taishan-jianfa",
        "daizong-ruhe"
      ],
      "poem": [
        "泰山派數百年基業，絕不能毀在貧道手裡！"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "taishan-sword",
        "wear": [
          "taishan-crown",
          "taishan-daopao"
        ],
        "carry": [
          "w-jianghu/taishan-token"
        ]
      }
    },
    "note": "天門道長升 rank2；新增玉磯子 rank1。"
  },
  {
    "family": "qingcheng",
    "name": "青城派",
    "action": "N",
    "oldRank1Id": "w-jianghu/qingcheng-master",
    "finalRank1": {
      "existing": true,
      "npcId": "w-jianghu/qingcheng-master",
      "name": "侯人英",
      "title": "青城派大師兄",
      "level": 85,
      "room": "w-jianghu/entry",
      "arts": [
        "songfeng-jianfa",
        "cuixin-zhang"
      ],
      "poem": [
        "青城四秀，英雄豪傑；",
        "松風一劍，笑傲巴蜀。"
      ],
      "gear": {
        "weapon": "w-jianghu/qingcheng-sword",
        "wear": [
          "w-jianghu/qingcheng-robe"
        ],
        "carry": [
          "w-jianghu/qingcheng-token"
        ]
      }
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "qingcheng-rank2",
      "npcId": "w-jianghu/qingcheng-rank2",
      "name": "青城長老",
      "title": "青城派掌門・余滄海",
      "level": 195,
      "room": "w-jianghu/entry",
      "arts": [
        "songfeng-jianfa",
        "cuixin-zhang"
      ],
      "oldRank1Id": "w-jianghu/qingcheng-master",
      "needPoem": true,
      "gear": {
        "weapon": "w-jianghu/qingcheng-sword",
        "wear": [
          "w-jianghu/qingcheng-robe"
        ],
        "carry": [
          "w-jianghu/qingcheng-token"
        ]
      }
    },
    "note": "侯人英維持 rank1；余滄海為原作掌門但 repo 無此 NPC，需新增。"
  },
  {
    "family": "shaolin",
    "name": "少林派",
    "action": "A",
    "oldRank1Id": "w-xiake/chengguan",
    "finalRank1": {
      "existing": true,
      "npcId": "w-xiake/chengguan",
      "name": "澄觀",
      "title": "般若堂首座",
      "level": 115,
      "room": "w-xiake/banruo-hall",
      "arts": [
        "yizhi-chan",
        "banruo-zhang"
      ],
      "poem": [
        "阿彌陀佛！弟子愚鈍，請師叔祖明示。",
        "一指禪功乃少林七十二絕技之一，須得內力深厚，方可指端發勁。"
      ],
      "gear": {
        "weapon": "w-xiake/shaolin-beads",
        "wear": [
          "chengguan-robe",
          "chengguan-beads"
        ],
        "carry": [
          "yizhi-chan-manual",
          "w-xiake/shaolin-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-jianghu/fangzheng",
      "name": "方證大師",
      "title": "少林寺方丈",
      "level": 180,
      "room": "w-jianghu/shaolin-hall",
      "arts": [
        "yizhi-chan",
        "banruo-zhang",
        "yijin-jing"
      ],
      "poem": [
        "諸法空相皆自在，",
        "拈花一笑任平生。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-xiake/shaolin-beads",
        "wear": [
          "shaolin-abbot-kasaya",
          "ebony-prayer-beads"
        ],
        "carry": [
          "yizhi-chan-manual",
          "w-xiake/shaolin-token"
        ]
      }
    },
    "note": "方證大師（少林寺方丈 180，spar,nokill）現位於 w-jianghu/shaolin-hall，為跨區 rank2；若要留在俠客古道，可改新增玄慈於 w-xiake/shaolin-gate。"
  },
  {
    "family": "xiaoyao",
    "name": "逍遙派",
    "action": "A",
    "oldRank1Id": "w-xiake/wuyazi",
    "finalRank1": {
      "existing": true,
      "npcId": "w-xiake/wuyazi",
      "name": "無崖子",
      "title": "逍遙派前任掌門",
      "level": 260,
      "room": "w-xiake/zhenlong-hut",
      "arts": [
        "beiming-shengong",
        "lingbo-weibu",
        "tianshan-zhemei",
        "tianshan-liuyang"
      ],
      "poem": [
        "輸贏成敗，又爭由人算！",
        "聰明人往往自恃聰明，反受聰明所誤；你糊裡糊塗，反倒歪打正著，破了這局「珍瓏」！"
      ],
      "gear": {
        "weapon": "w-xiake/xiaoyao-jade-ring",
        "wear": [
          "wuyazi-robe",
          "seven-treasure-ring"
        ],
        "carry": [
          "fairy-sister-painting",
          "zhenlong-chess-manual",
          "w-xiake/xiaoyao-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-xiake/xiaoyaozi",
      "name": "逍遙子",
      "title": "逍遙派創派祖師",
      "level": 300,
      "room": "w-xiake/xiaoyao-valley",
      "arts": [
        "beiming-shengong",
        "lingbo-weibu",
        "tianshan-zhemei",
        "tianshan-liuyang",
        "xiaowuxiang-gong"
      ],
      "poem": [
        "北冥有魚，其名為鯤，鯤之大，不知其幾千里也……",
        "且夫水之積也不厚，則其負大舟也無力……是故本派武功，以積蓄內力為第一要義。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-xiake/xiaoyao-jade-ring",
        "wear": [
          "xiaoyaozi-crown",
          "xiaoyaozi-robe",
          "seven-treasure-ring"
        ],
        "carry": [
          "beiming-scroll",
          "lingbo-scroll",
          "xiaowuxiang-manual"
        ]
      }
    },
    "note": "逍遙子（創派祖師 300）為 rank2；無崖子維持 rank1。"
  },
  {
    "family": "mingjiao",
    "name": "明教",
    "action": "P",
    "oldRank1Id": "w-xiake/zhang-wuji",
    "finalRank1": {
      "existing": true,
      "npcId": "w-xiake/yang-xiao",
      "name": "楊逍",
      "title": "明教光明左使",
      "level": 230,
      "room": "w-xiake/guangming-top",
      "arts": [
        "jiuyang-shengong",
        "qiankun-danuoyi",
        "shenghuo-ling",
        "taiji-jian",
        "qishang-quan"
      ],
      "poem": [
        "焚我殘軀，熊熊聖火，生亦何歡，死亦何苦？",
        "為善除惡，惟光明故，喜樂悲愁，皆歸塵土。",
        "憐我世人，憂患實多！憐我世人，憂患實多！"
      ],
      "gear": {
        "weapon": "shenghuo-ling",
        "wear": [
          "yangxiao-white-robe",
          "tieyan-token"
        ],
        "carry": [
          "w-xiake/mingjiao-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-xiake/zhang-wuji",
      "name": "張無忌",
      "title": "明教教主",
      "level": 250,
      "room": "w-xiake/guangming-top",
      "arts": [
        "jiuyang-shengong",
        "qiankun-danuoyi",
        "shenghuo-ling",
        "taiji-jian",
        "qishang-quan"
      ],
      "poem": [
        "他強由他強，清風拂山岡。",
        "他橫任他橫，明月照大江。",
        "他自狠來他自惡，我自一口真氣足。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "shenghuo-ling",
        "wear": [
          "mingjiao-white-robe",
          "tieyan-token"
        ],
        "carry": [
          "w-xiake/mingjiao-token"
        ]
      }
    },
    "note": "張無忌升 rank2；楊逍（光明左使 230）改任 rank1；進階武學多為既有。"
  },
  {
    "family": "gaibang",
    "name": "丐幫",
    "action": "A",
    "oldRank1Id": "w-xiake/hong-qigong",
    "finalRank1": {
      "existing": true,
      "npcId": "w-xiake/hong-qigong",
      "name": "洪七公",
      "title": "北丐・九指神丐",
      "level": 200,
      "room": "w-xiake/teahouse",
      "arts": [
        "xianglong-zhang",
        "dagou-bang"
      ],
      "poem": [
        "老叫化平生手刃惡徒二百餘人，個個死有餘辜，",
        "卻從未錯殺過一個好人！"
      ],
      "gear": {
        "weapon": "dagou-stick",
        "wear": [
          "beggar-patched-robe",
          "hong-wine-gourd"
        ],
        "carry": [
          "beggar-chicken",
          "w-xiake/gaibang-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-xiake/xiao-feng",
      "name": "蕭峰",
      "title": "南院大王",
      "level": 260,
      "room": "w-xiake/shaolin-gate",
      "arts": [
        "xianglong-zhang",
        "dagou-bang",
        "gaibang-force"
      ],
      "poem": [
        "敝屣榮華，浮雲生死，此身何懼！",
        "教單于折箭，六軍辟易，奮英雄怒！"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "dagou-stick",
        "wear": [
          "xiaofeng-gray-robe",
          "nanyuan-gold-seal"
        ],
        "carry": [
          "beggar-chicken",
          "w-xiake/gaibang-token"
        ]
      }
    },
    "note": "蕭峰（前幫主、南院大王 260）任 rank2；洪七公維持 rank1。現有 special 與 rank1 重疊；建議新增擒龍功。"
  },
  {
    "family": "taohua",
    "name": "桃花島",
    "action": "P",
    "oldRank1Id": "w-xiake/huang-yaoshi",
    "finalRank1": {
      "existing": true,
      "npcId": "w-xiake/huangrong",
      "name": "黃蓉",
      "title": "桃花島少島主",
      "level": 150,
      "room": "w-xiake/tavern",
      "arts": [
        "luoying-zhang",
        "tanzhi-shentong",
        "yuxiao-jianfa",
        "dagou-bang",
        "gaibang-force"
      ],
      "poem": [
        "桃花影落飛神劍，",
        "碧海潮生按玉簫。"
      ],
      "gear": {
        "weapon": "green-bamboo-rod",
        "wear": [
          "golden-hairband",
          "soft-hedgehog-armor"
        ],
        "carry": [
          "jiuhua-pill",
          "beggar-chicken"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-xiake/huang-yaoshi",
      "name": "黃藥師",
      "title": "東邪・桃花島主",
      "level": 250,
      "room": "w-xiake/peach-pavilion",
      "arts": [
        "luoying-zhang",
        "tanzhi-shentong",
        "yuxiao-jianfa"
      ],
      "poem": [
        "桃花影裡飛神劍，碧海潮生按玉簫。",
        "且夫天地為爐兮，造化為工！陰陽為炭兮，萬物為銅！"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "jade-xiao",
        "wear": [
          "taohua-blue-robe",
          "human-skin-mask"
        ],
        "carry": [
          "jiuhua-pill",
          "w-xiake/taohua-token"
        ]
      }
    },
    "note": "黃藥師升 rank2；黃蓉（150，spar,nokill）改任 rank1。注意黃蓉的 dagou-bang 屬 gaibang，桃花島弟子會被 learn 的 family 檢查擋住，rank1 教學清單不宜只靠它。"
  },
  {
    "family": "lingjiu",
    "name": "靈鷲宮",
    "action": "P",
    "oldRank1Id": "w-xiake/tianshan-tonglao",
    "finalRank1": {
      "existing": true,
      "npcId": "w-xiake/xu-zhu",
      "name": "虛竹",
      "title": "逍遙派掌門",
      "level": 220,
      "room": "w-xiake/shaolin-gate",
      "arts": [
        "shengsi-fu",
        "tianshan-zhemei",
        "tianshan-liuyang",
        "beiming-shengong",
        "xiaowuxiang-gong",
        "lingbo-weibu"
      ],
      "poem": [
        "輸贏成敗，又爭由人算！且自逍遙沒誰管。",
        "攝心為戒，因戒生定，因定發慧。"
      ],
      "gear": {
        "weapon": "w-xiake/lingjiu-cold-ring",
        "wear": [
          "xuzhu-monk-robe",
          "seven-treasure-ring"
        ],
        "carry": [
          "jiuzhuan-pill"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-xiake/tianshan-tonglao",
      "name": "天山童姥",
      "title": "靈鷲宮尊主",
      "level": 260,
      "room": "w-xiake/lingjiu-hall",
      "arts": [
        "shengsi-fu",
        "tianshan-zhemei",
        "tianshan-liuyang"
      ],
      "poem": [
        "什麼小姑娘、大姑娘？我是你姥姥！",
        "紅顏彈指老，剎那芳華；同一笑，到頭萬事俱空。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-xiake/lingjiu-cold-ring",
        "wear": [
          "tonglao-gray-garb",
          "shengsi-ice-talisman"
        ],
        "carry": [
          "jiuzhuan-pill",
          "w-xiake/lingjiu-token"
        ]
      }
    },
    "note": "童姥升 rank2；虛竹（220，逍遙派掌門）改任 rank1；虛竹可教逍遙 school 武功。"
  },
  {
    "family": "wudu",
    "name": "五毒教",
    "action": "P",
    "oldRank1Id": "w-xiake/he-tieshou",
    "finalRank1": {
      "existing": true,
      "npcId": "w-xiake/he-hongyao",
      "name": "何紅藥",
      "title": "五毒教前輩",
      "level": 94,
      "room": "w-xiake/snake-cave",
      "arts": [
        "wudu-shenzhang",
        "xiewei-bianfa",
        "wudu-force"
      ],
      "poem": [
        "你們很奇怪，是不是？從前我也美過來的呀！",
        "重寶秘術，付與有緣，入我門來，遇禍莫怨。"
      ],
      "gear": {
        "weapon": "poison-dragon-whip",
        "wear": [
          "ragged-beggar-dress"
        ],
        "carry": [
          "w-xiake/wudu-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-xiake/he-tieshou",
      "name": "何鐵手",
      "title": "五毒教教主",
      "level": 240,
      "room": "w-xiake/wudu-altar",
      "arts": [
        "wudu-shenzhang",
        "xiewei-bianfa"
      ],
      "poem": [
        "豔若桃李，毒如蛇蝎。",
        "這叫做蝎尾鞭，刺上是有毒的，你要加意小心，好麼？"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "iron-centipede-hook",
        "wear": [
          "pink-gauze-dress",
          "golden-anklet-rings",
          "hansha-sheying"
        ],
        "carry": [
          "w-xiake/wudu-token"
        ]
      }
    },
    "note": "何鐵手升 rank2；何紅藥（94，elite,aggressive）改任 rank1，需移除 aggressive。"
  },
  {
    "family": "xiake-quanzhen",
    "name": "全真教",
    "action": "A",
    "oldRank1Id": "w-xiake/qiu-chuji",
    "finalRank1": {
      "existing": true,
      "npcId": "w-xiake/qiu-chuji",
      "name": "丘處機",
      "title": "長春子・全真七子",
      "level": 200,
      "room": "w-xiake/chongyang-palace",
      "arts": [
        "quanzhen-jianfa",
        "tiangang-beidou"
      ],
      "poem": [
        "自古中秋月最明，涼風屆候夜彌清。",
        "我之帝所臨河上，欲罷干戈致太平。"
      ],
      "gear": {
        "weapon": "quanzhen-sword",
        "wear": [
          "quanzhen-crown",
          "quanzhen-robe"
        ],
        "carry": [
          "w-xiake/xiake-quanzhen-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-xiake/zhou-botong",
      "name": "周伯通",
      "title": "老頑童・全真教",
      "level": 240,
      "room": "w-xiake/peach-cave",
      "arts": [
        "quanzhen-jianfa",
        "tiangang-beidou",
        "kongming-quan",
        "jiuyin-zhenjing"
      ],
      "poem": [
        "空朦洞鬆，風通容夢；沖窮中弄，童庸弓蟲。",
        "一個人飯可以不吃，性命可以不要，功夫卻不可不練！"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "quanzhen-sword",
        "wear": [
          "ragged-daopao",
          "mandarin-duck-kerchief"
        ],
        "carry": [
          "w-xiake/xiake-quanzhen-token"
        ]
      }
    },
    "note": "周伯通（全真教師叔祖 240，桃花島石洞）任 rank2；丘處機維持 rank1。"
  },
  {
    "family": "wushuang",
    "name": "無雙城",
    "action": "P",
    "oldRank1Id": "w-fengyun/jian-sheng",
    "finalRank1": {
      "existing": true,
      "npcId": "w-fengyun/wushuang-master",
      "name": "獨孤一方",
      "title": "無雙城城主",
      "level": 95,
      "room": "w-fengyun/stands",
      "arts": [
        "shengling-jianfa",
        "wushuang-jianfa"
      ],
      "poem": [
        "無雙城上，一劍寒月；",
        "獨孤一方，傲視風雲。"
      ],
      "gear": {
        "weapon": "w-fengyun/wushuang-sword",
        "wear": [
          "w-fengyun/wushuang-battle-robe"
        ],
        "carry": [
          "w-fengyun/wushuang-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-fengyun/jian-sheng",
      "name": "劍聖",
      "title": "北劍聖・獨孤劍",
      "level": 120,
      "room": "w-fengyun/wushuang-hall",
      "arts": [
        "shengling-jianfa",
        "wushuang-jianfa"
      ],
      "poem": [
        "劍二十三，問盡平生；",
        "北劍聖者，獨孤一人。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "shengling-sword",
        "wear": [
          "jiansheng-robe"
        ],
        "carry": [
          "w-fengyun/wushuang-token"
        ]
      }
    },
    "note": "劍聖由 rank1 升 rank2；獨孤一方維持 rank1。"
  },
  {
    "family": "jinshi",
    "name": "金獅鏢局",
    "action": "N",
    "oldRank1Id": "w-fengyun/porter",
    "finalRank1": {
      "existing": true,
      "npcId": "w-fengyun/porter",
      "name": "查猛",
      "title": "金獅鏢局總鏢頭",
      "level": 60,
      "room": "w-fengyun/tea-pavilion",
      "arts": [
        "jinshi-zhang",
        "jinshi-daofa"
      ],
      "poem": [
        "金獅旗展，走鏢萬里憑一諾；",
        "掌力雄渾，護得商旅過千山。"
      ],
      "gear": {
        "weapon": "w-fengyun/jinshi-blade",
        "wear": [
          "w-fengyun/jinshi-garb"
        ],
        "carry": [
          "w-fengyun/jinshi-token"
        ]
      }
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "jinshi-rank2",
      "npcId": "w-fengyun/jinshi-rank2",
      "name": "查雄",
      "title": "金獅鏢局局主",
      "level": 110,
      "room": "w-fengyun/tea-pavilion",
      "arts": [
        "jinshi-zhang",
        "jinshi-daofa"
      ],
      "oldRank1Id": "w-fengyun/porter",
      "needPoem": true,
      "gear": {
        "weapon": "w-fengyun/jinshi-blade",
        "wear": [
          "w-fengyun/jinshi-garb"
        ],
        "carry": [
          "w-fengyun/jinshi-token"
        ]
      }
    },
    "note": "查猛（總鏢頭 60）維持 rank1；新增局主（家族最高稱號）。"
  },
  {
    "family": "zhonghua",
    "name": "中華閣",
    "action": "P",
    "oldRank1Id": "w-fengyun/wu-ming",
    "finalRank1": {
      "existing": true,
      "npcId": "w-fengyun/jian-chen",
      "name": "劍晨",
      "title": "無名首徒",
      "level": 110,
      "room": "w-fengyun/zhonghua-pavilion",
      "arts": [
        "zhonghua-force",
        "wanjian-guizong",
        "moming-jianfa"
      ],
      "poem": [
        "莫名一劍，守閣十年；",
        "師恩如山，記在心間。"
      ],
      "gear": {
        "weapon": "moming-sword",
        "wear": [
          "cloud-vest"
        ],
        "carry": [
          "w-fengyun/zhonghua-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-fengyun/wu-ming",
      "name": "無名",
      "title": "武林神話",
      "level": 200,
      "room": "w-fengyun/zhonghua-pavilion",
      "arts": [
        "zhonghua-force",
        "wanjian-guizong",
        "moming-jianfa"
      ],
      "poem": [
        "萬劍歸宗，一劍無名；",
        "中華閣外，雲淡風輕。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "yingxiong-sword",
        "wear": [
          "wuming-robe"
        ],
        "carry": [
          "w-fengyun/zhonghua-token"
        ]
      }
    },
    "note": "無名升 rank2；劍晨（首徒 110）改任 rank1，需補學萬劍歸宗（現只會莫名劍法）。"
  },
  {
    "family": "wushen",
    "name": "無神絕宮",
    "action": "P",
    "oldRank1Id": "w-fengyun/jue-wushen",
    "finalRank1": {
      "existing": true,
      "npcId": "w-fengyun/jue-xin",
      "name": "絕心",
      "title": "無神絕宮少主",
      "level": 120,
      "room": "w-fengyun/wushen-palace",
      "arts": [
        "bumie-jinshen",
        "wushen-juegong",
        "juexin-jianfa"
      ],
      "poem": [
        "無神少主，心思如淵；",
        "一劍絕心，不問明天。"
      ],
      "gear": {
        "weapon": "juexin-sword",
        "wear": [
          "cloud-vest"
        ],
        "carry": [
          "w-fengyun/wushen-palace-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-fengyun/jue-wushen",
      "name": "絕無神",
      "title": "無神絕宮宮主",
      "level": 180,
      "room": "w-fengyun/wushen-palace",
      "arts": [
        "bumie-jinshen",
        "wushen-juegong",
        "juexin-jianfa"
      ],
      "poem": [
        "不滅金身，無神絕功；",
        "東海孤宮，睥睨蒼穹。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "wushen-gauntlets",
        "wear": [
          "wushen-robe"
        ],
        "carry": [
          "w-fengyun/wushen-palace-token"
        ]
      }
    },
    "note": "絕無神升 rank2；絕心（少主 120）改任 rank1，需補學絕心劍法（現只會無神絕功）。"
  },
  {
    "family": "tianmen",
    "name": "天門",
    "action": "P",
    "oldRank1Id": "w-fengyun/di-shitian",
    "finalRank1": {
      "existing": true,
      "npcId": "w-fengyun/po-jun",
      "name": "破軍",
      "title": "劍宗大師兄",
      "level": 120,
      "room": "w-fengyun/tianmen",
      "arts": [
        "shengxin-jue",
        "tianji-jianfa",
        "pojun-jianfa"
      ],
      "poem": [
        "破軍星落，劍破千軍；",
        "師兄執念，只爭一分。"
      ],
      "gear": {
        "weapon": "pojun-sword",
        "wear": [
          "jiansheng-robe"
        ],
        "carry": [
          "w-fengyun/tianmen-star-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-fengyun/di-shitian",
      "name": "帝釋天",
      "title": "天門之主",
      "level": 220,
      "room": "w-fengyun/tianmen",
      "arts": [
        "shengxin-jue",
        "tianji-jianfa",
        "pojun-jianfa"
      ],
      "poem": [
        "天門星轉，聖心千年；",
        "一劍天極，敢問蒼天。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "tianji-sword",
        "wear": [
          "dishi-robe"
        ],
        "carry": [
          "w-fengyun/tianmen-star-token"
        ]
      }
    },
    "note": "帝釋天升 rank2；破軍（120）改任 rank1，需補學天極劍法＋聖心訣。"
  },
  {
    "family": "arcane",
    "name": "法師公會",
    "action": "N",
    "oldRank1Id": "w-kok/arcane-master",
    "finalRank1": {
      "existing": true,
      "npcId": "w-kok/arcane-master",
      "name": "克隆德維",
      "title": "法師公會導師",
      "level": 90,
      "room": "w-kok/adv-house",
      "arts": [
        "star-glow-spell",
        "arcane-shield"
      ],
      "poem": [
        "星輝落卷，奧術無涯；",
        "一杖引光，萬法歸心。"
      ],
      "gear": {
        "weapon": "w-kok/arcane-star-staff",
        "wear": [
          "w-kok/arcane-robe"
        ],
        "carry": [
          "w-kok/arcane-token"
        ]
      }
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "arcane-rank2",
      "npcId": "w-kok/arcane-rank2",
      "name": "安東尼奧",
      "title": "法師公會會長",
      "level": 150,
      "room": "w-kok/adv-house",
      "arts": [
        "star-glow-spell",
        "arcane-shield"
      ],
      "oldRank1Id": "w-kok/arcane-master",
      "needPoem": true,
      "gear": {
        "weapon": "w-kok/arcane-star-staff",
        "wear": [
          "w-kok/arcane-robe"
        ],
        "carry": [
          "w-kok/arcane-token"
        ]
      }
    },
    "note": "克隆德維（導師）維持 rank1；新增會長。"
  },
  {
    "family": "priest",
    "name": "牧師公會",
    "action": "N",
    "oldRank1Id": "w-kok/priest-master",
    "finalRank1": {
      "existing": true,
      "npcId": "w-kok/priest-master",
      "name": "羅得斯",
      "title": "牧師公會牧師",
      "level": 90,
      "room": "w-kok/adv-house",
      "arts": [
        "holy-smite",
        "dispel-evil"
      ],
      "poem": [
        "聖光垂野，長夜將明；",
        "一禱一心，護此行人。"
      ],
      "gear": {
        "weapon": "w-kok/priest-staff",
        "wear": [
          "w-kok/priest-robe"
        ],
        "carry": [
          "w-kok/priest-token"
        ]
      }
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "priest-rank2",
      "npcId": "w-kok/priest-rank2",
      "name": "貝爾納",
      "title": "牧師公會會長",
      "level": 150,
      "room": "w-kok/adv-house",
      "arts": [
        "holy-smite",
        "dispel-evil"
      ],
      "oldRank1Id": "w-kok/priest-master",
      "needPoem": true,
      "gear": {
        "weapon": "w-kok/priest-staff",
        "wear": [
          "w-kok/priest-robe"
        ],
        "carry": [
          "w-kok/priest-token"
        ]
      }
    },
    "note": "羅得斯（牧師）維持 rank1；新增會長。"
  },
  {
    "family": "kok-thieves",
    "name": "盜賊公會",
    "action": "N",
    "oldRank1Id": "w-kok/thief-master",
    "finalRank1": {
      "existing": true,
      "npcId": "w-kok/thief-master",
      "name": "夜梟",
      "title": "盜賊公會接引使",
      "level": 85,
      "room": "w-kok/tavern",
      "arts": [
        "night-dagger",
        "night-step"
      ],
      "poem": [
        "月黑風高，影過無聲；",
        "一匕藏夜，萬事無痕。"
      ],
      "gear": {
        "weapon": "w-kok/kok-thieves-dagger",
        "wear": [
          "w-kok/kok-thieves-garb"
        ],
        "carry": [
          "w-kok/kok-thieves-token"
        ]
      }
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "kok-thieves-rank2",
      "npcId": "w-kok/kok-thieves-rank2",
      "name": "暗影",
      "title": "盜賊公會首領",
      "level": 140,
      "room": "w-kok/tavern",
      "arts": [
        "night-dagger",
        "night-step"
      ],
      "oldRank1Id": "w-kok/thief-master",
      "needPoem": true,
      "gear": {
        "weapon": "w-kok/kok-thieves-dagger",
        "wear": [
          "w-kok/kok-thieves-garb"
        ],
        "carry": [
          "w-kok/kok-thieves-token"
        ]
      }
    },
    "note": "夜梟（接引使）維持 rank1；新增首領。"
  },
  {
    "family": "thieves",
    "name": "盜賊公會",
    "action": "N",
    "oldRank1Id": "w-lost/thief-master",
    "finalRank1": {
      "existing": true,
      "npcId": "w-lost/thief-master",
      "name": "影匕",
      "title": "盜賊公會接引人",
      "level": 85,
      "room": "w-lost/entry",
      "arts": [
        "shadow-dagger",
        "shadow-step"
      ],
      "poem": [
        "燈火闌珊，匕影無蹤；",
        "渡口風起，盜亦有道。"
      ],
      "gear": {
        "weapon": "w-lost/thieves-dagger",
        "wear": [
          "w-lost/thieves-cloak"
        ],
        "carry": [
          "w-lost/thieves-token"
        ]
      }
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "thieves-rank2",
      "npcId": "w-lost/thieves-rank2",
      "name": "無聲",
      "title": "盜賊公會首領",
      "level": 140,
      "room": "w-lost/entry",
      "arts": [
        "shadow-dagger",
        "shadow-step"
      ],
      "oldRank1Id": "w-lost/thief-master",
      "needPoem": true,
      "gear": {
        "weapon": "w-lost/thieves-dagger",
        "wear": [
          "w-lost/thieves-cloak"
        ],
        "carry": [
          "w-lost/thieves-token"
        ]
      }
    },
    "note": "影匕（接引人）維持 rank1；新增首領。"
  },
  {
    "family": "lost-warrior",
    "name": "戰士公會",
    "action": "P",
    "oldRank1Id": "w-lost/rotar",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "lost-warrior-rank1",
      "npcId": "w-lost/lost-warrior-rank1",
      "name": "卡倫",
      "title": "戰士公會隊長",
      "level": 110,
      "room": "w-lost/archive",
      "arts": [
        "berserker-axe",
        "war-cry"
      ],
      "oldRank1Id": "w-lost/rotar",
      "needPoem": true,
      "gear": {
        "weapon": "w-lost/lost-warrior-axe",
        "wear": [
          "w-lost/lost-warrior-armor"
        ],
        "carry": [
          "w-lost/lost-warrior-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-lost/rotar",
      "name": "羅塔",
      "title": "戰士公會創始人",
      "level": 150,
      "room": "w-lost/archive",
      "arts": [
        "berserker-axe",
        "war-cry"
      ],
      "poem": [
        "今日我們為了往後眾人類的福祉而戰，",
        "一起為光明的世界擊退黑暗勢力！"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-lost/lost-warrior-axe",
        "wear": [
          "w-lost/lost-warrior-armor"
        ],
        "carry": [
          "w-lost/lost-warrior-token"
        ]
      }
    },
    "note": "羅塔（創始人 150）升 rank2；新增隊長卡倫 rank1。"
  },
  {
    "family": "lost-knight",
    "name": "騎士公會",
    "action": "P",
    "oldRank1Id": "w-lost/louie",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "lost-knight-rank1",
      "npcId": "w-lost/lost-knight-rank1",
      "name": "雷奧",
      "title": "騎士公會隊長",
      "level": 110,
      "room": "w-lost/archive",
      "arts": [
        "holy-knight-sword",
        "knight-shield-bash"
      ],
      "oldRank1Id": "w-lost/louie",
      "needPoem": true,
      "gear": {
        "weapon": "w-lost/lost-knight-sword",
        "wear": [
          "w-lost/lost-knight-armor"
        ],
        "carry": [
          "w-lost/lost-knight-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-lost/louie",
      "name": "路易",
      "title": "騎士公會創始人",
      "level": 150,
      "room": "w-lost/archive",
      "arts": [
        "holy-knight-sword",
        "knight-shield-bash"
      ],
      "poem": [
        "聖者之劍，唯護光明；",
        "騎士一諾，生死不悔。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-lost/lost-knight-sword",
        "wear": [
          "w-lost/lost-knight-armor"
        ],
        "carry": [
          "w-lost/lost-knight-token"
        ]
      }
    },
    "note": "路易（創始人 150）升 rank2；新增隊長雷恩 rank1。"
  },
  {
    "family": "lost-arcane",
    "name": "法師公會",
    "action": "P",
    "oldRank1Id": "w-lost/chronicler",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "lost-arcane-rank1",
      "npcId": "w-lost/lost-arcane-rank1",
      "name": "艾莉絲",
      "title": "法師公會導師",
      "level": 120,
      "room": "w-lost/archive",
      "arts": [
        "lost-spell",
        "arcane-ward"
      ],
      "oldRank1Id": "w-lost/chronicler",
      "needPoem": true,
      "gear": {
        "weapon": "w-lost/lost-arcane-staff",
        "wear": [
          "w-lost/lost-arcane-robe"
        ],
        "carry": [
          "w-lost/lost-arcane-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-lost/chronicler",
      "name": "凱瑞納",
      "title": "大魔法師・牧師公會共創者",
      "level": 160,
      "room": "w-lost/archive",
      "arts": [
        "lost-spell",
        "arcane-ward"
      ],
      "poem": [
        "有失落的地方就有愛，",
        "Where is lost, where is love."
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-lost/lost-arcane-staff",
        "wear": [
          "w-lost/lost-arcane-robe"
        ],
        "carry": [
          "w-lost/lost-arcane-token"
        ]
      }
    },
    "note": "凱瑞納（大魔法師 160）升 rank2；新增導師艾莉絲 rank1。"
  },
  {
    "family": "quanzhen",
    "name": "全真教",
    "action": "P",
    "oldRank1Id": "w-xiuzhen/wang-chongyang",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "quanzhen-rank1",
      "npcId": "w-xiuzhen/quanzhen-rank1",
      "name": "馬鈺",
      "title": "丹陽子・全真七子",
      "level": 100,
      "room": "w-xiuzhen/zhongnan",
      "arts": [
        "quanzhen-jianfa",
        "tiangang-beidou"
      ],
      "oldRank1Id": "w-xiuzhen/wang-chongyang",
      "needPoem": true,
      "gear": {
        "weapon": "chongyang-sword",
        "wear": [
          "chongyang-crown",
          "chongyang-daopao"
        ],
        "carry": [
          "w-xiuzhen/quanzhen-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-xiuzhen/wang-chongyang",
      "name": "王重陽",
      "title": "全真教主・中神通",
      "level": 85,
      "room": "w-xiuzhen/zhongnan",
      "arts": [
        "quanzhen-jianfa",
        "tiangang-beidou"
      ],
      "poem": [
        "活死人兮活死人，自埋四假便為因；",
        "墓中睡足偏瀟灑，擘碎虛空踏碎塵。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "chongyang-sword",
        "wear": [
          "chongyang-crown",
          "chongyang-daopao"
        ],
        "carry": [
          "w-xiuzhen/quanzhen-token"
        ]
      }
    },
    "note": "王重陽升 rank2；新增馬鈺 rank1。先天功為進階（force）。"
  },
  {
    "family": "xiuzhen-shaolin",
    "name": "少林派",
    "action": "P",
    "oldRank1Id": "w-xiuzhen/sweeping-monk",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "xiuzhen-shaolin-rank1",
      "npcId": "w-xiuzhen/xiuzhen-shaolin-rank1",
      "name": "玄慈",
      "title": "少林寺方丈",
      "level": 180,
      "room": "w-xiuzhen/shaolin",
      "arts": [
        "xisui-jing",
        "wuxing-qiqiang",
        "yizhi-chan"
      ],
      "oldRank1Id": "w-xiuzhen/sweeping-monk",
      "needPoem": true,
      "gear": {
        "weapon": "sutra-bamboo-broom",
        "wear": [
          "faded-blue-monk-robe"
        ],
        "carry": [
          "w-xiuzhen/xiuzhen-shaolin-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-xiuzhen/sweeping-monk",
      "name": "掃地僧",
      "title": "少林藏經閣無名神僧",
      "level": 260,
      "room": "w-xiuzhen/shaolin",
      "arts": [
        "xisui-jing",
        "wuxing-qiqiang",
        "yizhi-chan"
      ],
      "poem": [
        "少林七十二絕技，每一項都須以相應的佛法化解。",
        "心無慈悲，武功越高，離佛越遠。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "sutra-bamboo-broom",
        "wear": [
          "faded-blue-monk-robe"
        ],
        "carry": [
          "w-xiuzhen/xiuzhen-shaolin-token"
        ]
      }
    },
    "note": "掃地僧升 rank2；新增玄慈 rank1（教一指禪、般若掌）。"
  },
  {
    "family": "shushan",
    "name": "蜀山派",
    "action": "N",
    "oldRank1Id": "w-xiuzhen/shushan-master",
    "finalRank1": {
      "existing": true,
      "npcId": "w-xiuzhen/shushan-master",
      "name": "清微",
      "title": "蜀山派掌門",
      "level": 100,
      "room": "w-xiuzhen/entry",
      "arts": [
        "shushan-yujian",
        "xianfeng-yunti"
      ],
      "poem": [
        "仙道貴生，鬼道貴終；",
        "諸天氣蕩蕩，我道日興隆。"
      ],
      "gear": {
        "weapon": "w-xiuzhen/shushan-immortal-sword",
        "wear": [
          "w-xiuzhen/shushan-robe"
        ],
        "carry": [
          "w-xiuzhen/shushan-token"
        ]
      }
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "shushan-rank2",
      "npcId": "w-xiuzhen/shushan-rank2",
      "name": "獨孤宇雲",
      "title": "蜀山派劍聖",
      "level": 200,
      "room": "w-xiuzhen/entry",
      "arts": [
        "shushan-yujian",
        "xianfeng-yunti"
      ],
      "oldRank1Id": "w-xiuzhen/shushan-master",
      "needPoem": true,
      "gear": {
        "weapon": "w-xiuzhen/shushan-immortal-sword",
        "wear": [
          "w-xiuzhen/shushan-robe"
        ],
        "carry": [
          "w-xiuzhen/shushan-token"
        ]
      }
    },
    "note": "清微（掌門 100）維持 rank1；新增蜀山劍聖獨孤宇雲（原作人物）rank2。"
  },
  {
    "family": "penglai",
    "name": "蓬萊仙島",
    "action": "P",
    "oldRank1Id": "w-xiuzhen/book-immortal",
    "finalRank1": {
      "existing": true,
      "npcId": "w-xiuzhen/wine-sword-immortal",
      "name": "酒劍仙",
      "title": "蓬萊仙島・陰陽十二天",
      "level": 92,
      "room": "w-xiuzhen/penglai",
      "arts": [
        "penglai-xianjian",
        "penglai-step",
        "xianfeng-yunti"
      ],
      "needPoem": true,
      "gear": {
        "weapon": "taigu-sword",
        "wear": [
          "w-xiuzhen/penglai-feather-robe"
        ],
        "carry": [
          "w-xiuzhen/penglai-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-xiuzhen/book-immortal",
      "name": "書中仙",
      "title": "蓬萊仙島詩仙",
      "level": 110,
      "room": "w-xiuzhen/penglai",
      "arts": [
        "penglai-xianjian",
        "penglai-step"
      ],
      "poem": [
        "碧草生在幽谷中，沐日浴露姿從容。",
        "天賜神香自悠遠，引來蝴蝶弄清風。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-xiuzhen/penglai-fairy-sword",
        "wear": [
          "w-xiuzhen/penglai-feather-robe"
        ],
        "carry": [
          "w-xiuzhen/penglai-token"
        ]
      }
    },
    "note": "書中仙升 rank2；酒劍仙（92，elite）改任 rank1，需補 penglai-force 與 rank1 教學。"
  },
  {
    "family": "sanren",
    "name": "苦境散人",
    "action": "P",
    "oldRank1Id": "w-pili/su-huanzhen",
    "finalRank1": {
      "existing": true,
      "npcId": "w-pili/su-xuyuan",
      "name": "素續緣",
      "title": "真神仙",
      "level": 280,
      "room": "w-pili/liuli",
      "arts": [
        "zihua-jianfa",
        "longqi-jian",
        "nazhen-shenjue"
      ],
      "poem": [
        "廣四海、遊九洲，風遠白雲秋；",
        "立蒼茫、騁遠志，徜徉天地意。"
      ],
      "gear": {
        "weapon": "zihua-sword",
        "wear": [
          "xuyuan-crown",
          "shengfo-kasaya",
          "xuyuan-fan"
        ],
        "carry": [
          "qiankun-medbag",
          "xuyuan-pill"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-pili/su-huanzhen",
      "name": "素還真",
      "title": "清香白蓮",
      "level": 300,
      "room": "w-pili/liuli",
      "arts": [
        "zihua-jianfa",
        "longqi-jian"
      ],
      "poem": [
        "半神半聖亦半仙，全儒全道是全賢；",
        "腦中真書藏萬卷，掌握文武半邊天。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "zihua-sword",
        "wear": [
          "bailian-crown",
          "bailian-robe",
          "su-whisk"
        ],
        "carry": [
          "jinye-token",
          "shennong-medical-book",
          "w-pili/sanren-token"
        ]
      }
    },
    "note": "素還真升 rank2；素續緣（真神仙 280）改任 rank1。"
  },
  {
    "family": "yidu",
    "name": "異度魔界",
    "action": "A",
    "oldRank1Id": "w-pili/zhuwen-cangri",
    "finalRank1": {
      "existing": true,
      "npcId": "w-pili/zhuwen-cangri",
      "name": "朱聞蒼日",
      "title": "逆天風",
      "level": 260,
      "room": "w-pili/entry",
      "arts": [
        "zhuhuang-daofa",
        "yidu-moyan"
      ],
      "poem": [
        "笑談天關風與月，雙掌分峰立千秋，",
        "朱皇再臨指天下，武痴風華嘆東流！"
      ],
      "gear": {
        "weapon": "shan-zhi-ren",
        "wear": [
          "cangri-robe",
          "cangri-gourd"
        ],
        "carry": [
          "zhuhuang-codex",
          "w-pili/yidu-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-pili/zhuwu",
      "name": "銀鍠朱武",
      "title": "朱皇・魔界戰神",
      "level": 142,
      "room": "w-pili/demon-palace",
      "arts": [
        "zhuhuang-daofa",
        "yidu-moyan",
        "zhuhuang-baodian"
      ],
      "poem": [
        "魔界戰神，不問歲月任風歌！",
        "一睨蒼天，斬風月！"
      ],
      "removeAggressive": true,
      "gear": {
        "weapon": "tianyan-blade",
        "wear": [
          "zhuhuang-crown",
          "zhuhuang-armor",
          "zhuhuang-boots"
        ],
        "carry": [
          "zhuhuang-codex",
          "w-pili/yidu-token"
        ]
      }
    },
    "note": "銀鍠朱武（朱皇・魔界戰神 142，flags aggressive,boss）為朱聞蒼日真身；任 rank2 前需移除 aggressive。"
  },
  {
    "family": "tianmo",
    "name": "魔界",
    "action": "A",
    "oldRank1Id": "w-pili/bai-wugou",
    "finalRank1": {
      "existing": true,
      "npcId": "w-pili/bai-wugou",
      "name": "白無垢",
      "title": "玉骨冰心",
      "level": 280,
      "room": "w-pili/liangxin-house",
      "arts": [
        "tianmo-qin",
        "baiwugou-zhang"
      ],
      "poem": [
        "白髮三千橫世態，玉骨冰心縱蒼穹；",
        "風節自古如殘照，青袍一舞笑人庸。"
      ],
      "gear": {
        "weapon": "w-pili/tianmo-claw",
        "wear": [
          "wugou-crown",
          "wugou-robe",
          "woyu-goldleaf"
        ],
        "carry": [
          "wuliang-qin-score",
          "w-pili/tianmo-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-pili/tianmo",
      "name": "天魔",
      "title": "魔界君主",
      "level": 158,
      "room": "w-pili/tubian-tower",
      "arts": [
        "tianmo-qin",
        "baiwugou-zhang",
        "tianmo-xinfa"
      ],
      "removeAggressive": true,
      "needPoem": true,
      "gear": {
        "weapon": "w-pili/tianmo-claw",
        "wear": [
          "tianmo-crown",
          "tianmo-armor",
          "tianmo-jade"
        ],
        "carry": [
          "wuliang-qin-score",
          "w-pili/tianmo-token"
        ]
      }
    },
    "note": "天魔（魔界君主 158，flags aggressive,boss）任 rank2；白無垢維持 rank1。需移除 aggressive（boss 可留作擊殺／劇情）。"
  },
  {
    "family": "shenzu",
    "name": "天外神族",
    "action": "A",
    "oldRank1Id": "w-pili/tianji",
    "finalRank1": {
      "existing": true,
      "npcId": "w-pili/tianji",
      "name": "天跡",
      "title": "神毓逍遙",
      "level": 285,
      "room": "w-pili/haofa-hall",
      "arts": [
        "shenyu-jianfa",
        "jingtian-zhang"
      ],
      "poem": [
        "擊冥霄，闢晴曌，萬里卓然乘雲濤；",
        "天有行，地無跡，千秋怎堪一劍掃，神光毓逍遙。"
      ],
      "gear": {
        "weapon": "shenyu-sword",
        "wear": [
          "falan-crown",
          "tianji-robe",
          "zuixiaoyao-whisk"
        ],
        "carry": [
          "chashao-bun",
          "egg-cake",
          "beihai-mirror",
          "w-pili/shenzu-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-pili/jun-fengtian",
      "name": "君奉天",
      "title": "法儒無私",
      "level": 280,
      "room": "w-pili/haofa-hall",
      "arts": [
        "shenyu-jianfa",
        "jingtian-zhang"
      ],
      "poem": [
        "正天地所不正，判黑白所不判，犯人鬼所不犯，破日月所不破。",
        "儒法、無情，法儒、無私。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "zhengfa-sword",
        "wear": [
          "fengtian-crown",
          "fengtian-robe",
          "zhiheng-codex"
        ],
        "carry": [
          "guiyuan-jindan",
          "faru-token"
        ]
      }
    },
    "note": "君奉天（法儒無私 280，nokill,spar）任 rank2；天跡維持 rank1。"
  },
  {
    "family": "fomen",
    "name": "佛門",
    "action": "A",
    "oldRank1Id": "w-pili/laofo",
    "finalRank1": {
      "existing": true,
      "npcId": "w-pili/laofo",
      "name": "老佛",
      "title": "佛門教主",
      "level": 300,
      "room": "w-pili/bodhi-academy",
      "arts": [
        "fodu-tianzhi",
        "banruo-chan"
      ],
      "poem": [
        "般若懺心，佛渡有緣；",
        "九天墀上，一念花開。"
      ],
      "gear": {
        "weapon": "w-pili/fomen-beads",
        "wear": [
          "laofo-kasaya",
          "laofo-beads"
        ],
        "carry": [
          "borechan-scroll",
          "w-pili/fomen-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-pili/yiyeshu",
      "name": "一頁書",
      "title": "百世經綸",
      "level": 300,
      "room": "w-pili/yundu-top",
      "arts": [
        "fodu-tianzhi",
        "banruo-chan",
        "fomen-force"
      ],
      "poem": [
        "世事如棋，乾坤莫測，笑盡英雄。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-pili/fomen-beads",
        "wear": [
          "sheli-crown",
          "fantian-kasaya",
          "fantian-beads"
        ],
        "carry": [
          "mingsheng-book",
          "yu-jinnang"
        ]
      }
    },
    "note": "一頁書（百世經綸 300）任 rank2；老佛維持 rank1。現有 special 與 rank1 重疊；可新增萬佛朝宗。"
  },
  {
    "family": "xuanzong",
    "name": "玄宗",
    "action": "P",
    "oldRank1Id": "w-pili/cang",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "xuanzong-rank1",
      "npcId": "w-pili/xuanzong-rank1",
      "name": "墨塵音",
      "title": "玄宗六絃之一",
      "level": 220,
      "room": "w-pili/xuanzong-camp",
      "arts": [
        "baihong-jianfa",
        "tiangang-fushen"
      ],
      "oldRank1Id": "w-pili/cang",
      "needPoem": true,
      "gear": {
        "weapon": "baihong-sword",
        "wear": [
          "xuanzong-crown",
          "xuanzong-robe",
          "nucang-qin"
        ],
        "carry": [
          "mingyue-sword",
          "xuancang-po",
          "w-pili/xuanzong-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-pili/cang",
      "name": "蒼",
      "title": "玄宗六絃之首",
      "level": 300,
      "room": "w-pili/xuanzong-camp",
      "arts": [
        "baihong-jianfa",
        "tiangang-fushen"
      ],
      "poem": [
        "倚箏天波觀浩渺，蒼音掀濤洗星辰；",
        "白虹貫日掃魔蕩，明玥當空照古今。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "baihong-sword",
        "wear": [
          "xuanzong-crown",
          "xuanzong-robe",
          "nucang-qin"
        ],
        "carry": [
          "mingyue-sword",
          "xuancang-po",
          "w-pili/xuanzong-token"
        ]
      }
    },
    "note": "蒼升 rank2；新增墨塵音 rank1。"
  },
  {
    "family": "daozong",
    "name": "刀宗",
    "action": "P",
    "oldRank1Id": "w-pili/daozong-master",
    "finalRank1": {
      "existing": false,
      "newNpc": true,
      "key": "daozong-rank1",
      "npcId": "w-pili/daozong-rank1",
      "name": "凌鋒",
      "title": "刀宗大弟子",
      "level": 100,
      "room": "w-pili/entry",
      "arts": [
        "duanyue-daofa",
        "wuxiao-daoyi"
      ],
      "oldRank1Id": "w-pili/daozong-master",
      "needPoem": true,
      "gear": {
        "weapon": "w-pili/daozong-blade",
        "wear": [
          "w-pili/daozong-garb"
        ],
        "carry": [
          "w-pili/daozong-token"
        ]
      }
    },
    "finalRank2": {
      "existing": true,
      "npcId": "w-pili/daozong-master",
      "name": "斷岳",
      "title": "刀宗宗主",
      "level": 120,
      "room": "w-pili/entry",
      "arts": [
        "duanyue-daofa",
        "wuxiao-daoyi"
      ],
      "poem": [
        "刀起斷岳，萬里風寒；",
        "孤鋒問路，不問歸途。"
      ],
      "removeAggressive": false,
      "gear": {
        "weapon": "w-pili/daozong-blade",
        "wear": [
          "w-pili/daozong-garb"
        ],
        "carry": [
          "w-pili/daozong-token"
        ]
      }
    },
    "note": "斷岳升 rank2；新增凌鋒 rank1（刀宗目前只有斷岳一人，需新增）。"
  }
];

export const STAR_RANK2_ARTS = {
  "capital/knight-master": [
    "starlight-sword",
    "knight-step",
    "knight-lance"
  ],
  "capital/mage-master": [
    "star-thunder",
    "void-step"
  ],
  "mountains/taiyi-master": [
    "flying-sword",
    "shrink-earth",
    "taiyi-blade"
  ],
  "mountains/liuyun-master": [
    "liuyun-palm",
    "cloud-step",
    "cloud-whip"
  ]
};

// 22 個新門派（7 個轉正＋15 個新門派）的 rank1／rank2 計畫，併入同一份 RANK2_PLAN。
RANK2_PLAN.push(...EXTRA_RANK2_PLAN);

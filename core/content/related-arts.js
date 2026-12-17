// 相關人士的特殊功夫：不是 53 位入門師父、但依原作設定也該會本派／家傳武功的既有 NPC。
// RELATED_ARTS 只放新功夫（部分跨派／家族共用，無 family/school）；NPC_ARTS 把功夫（含既有）
// 寫進該 NPC 的 skills 與 enable，讓他們在戰鬥、切磋、絕招中真的使出來。
// 由 sects.js 的 installRelatedArts 安裝；主檔 sect-arts.js 的 MASTER_ARTS 也可引用這裡的新功夫。

import { applyPerformRenames, PERFORM_PATCHES } from './perform-renames.js';

export const RELATED_ARTS = {
  "huashan-jianfa": {
    "name": "華山劍法",
    "type": "special",
    "family": "huashan",
    "desc": "「華山劍法」是華山派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「華山劍法」的「華山劍法」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「華山劍法」的「白雲出岫」。",
      "$N低喝一聲，$w化作一片寒光，「華山劍法」的「華山劍法」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「華山劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "華山劍法",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「華山劍法」的絕招「華山劍法」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "白雲出岫",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「白雲出岫」的絕招「華山劍法」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "qishang-quan": {
    "name": "七傷拳",
    "type": "special",
    "school": "mingjiao",
    "desc": "「七傷拳」是明教一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「七傷拳」的「七傷拳」，掌風拍向$n的$l。",
      "$N欺身而上，一招「七傷拳」的「摧心勁」打向$n的$l。",
      "$N沉肩坐馬，「七傷拳」的「七傷拳」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「七傷拳」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "七傷拳",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「七傷拳」的絕招「七傷拳」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "摧心勁",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「摧心勁」的絕招「七傷拳」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "dugu-jiujian": {
    "name": "獨孤九劍",
    "type": "special",
    "desc": "「獨孤九劍」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「獨孤九劍」的「獨孤九劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「獨孤九劍」的「破劍式」。",
      "$N低喝一聲，$w化作一片寒光，「獨孤九劍」的「獨孤九劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「獨孤九劍」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "獨孤九劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「獨孤九劍」的絕招「獨孤九劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "破劍式",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「破劍式」的絕招「獨孤九劍」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "bixie-jianfa": {
    "name": "辟邪劍法",
    "type": "special",
    "desc": "「辟邪劍法」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「辟邪劍法」的「辟邪劍法」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「辟邪劍法」的「流星飛墮」。",
      "$N低喝一聲，$w化作一片寒光，「辟邪劍法」的「辟邪劍法」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「辟邪劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "辟邪劍法",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「辟邪劍法」的絕招「辟邪劍法」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "流星飛墮",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「流星飛墮」的絕招「辟邪劍法」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "kongming-quan": {
    "name": "空明拳",
    "type": "special",
    "school": "quanzhen",
    "desc": "「空明拳」是全真教一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「空明拳」的「空明拳」，掌風拍向$n的$l。",
      "$N欺身而上，一招「空明拳」的「空碗盛飯」打向$n的$l。",
      "$N沉肩坐馬，「空明拳」的「空明拳」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「空明拳」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "空明拳",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「空明拳」的絕招「空明拳」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "空碗盛飯",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「空碗盛飯」的絕招「空明拳」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "anran-xiaohun-zhang": {
    "name": "黯然銷魂掌",
    "type": "special",
    "desc": "「黯然銷魂掌」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「黯然銷魂掌」的「黯然銷魂掌」，掌風拍向$n的$l。",
      "$N欺身而上，一招「黯然銷魂掌」的「拖泥帶水」打向$n的$l。",
      "$N沉肩坐馬，「黯然銷魂掌」的「黯然銷魂掌」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「黯然銷魂掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "黯然銷魂掌",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「黯然銷魂掌」的絕招「黯然銷魂掌」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "拖泥帶水",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「拖泥帶水」的絕招「黯然銷魂掌」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "yiyang-zhi": {
    "name": "一陽指",
    "type": "special",
    "desc": "「一陽指」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「一陽指」的「一陽指」，掌風拍向$n的$l。",
      "$N欺身而上，一招「一陽指」的「陽關三疊」打向$n的$l。",
      "$N沉肩坐馬，「一陽指」的「一陽指」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「一陽指」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "一陽指",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「一陽指」的絕招「一陽指」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "陽關三疊",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「陽關三疊」的絕招「一陽指」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "liumai-shenjian": {
    "name": "六脈神劍",
    "type": "special",
    "desc": "「六脈神劍」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "spells",
      "parry"
    ],
    "actions": [
      "$N掐訣念咒，一道靈光化作「六脈神劍」的「少商劍」，射向$n的$l。",
      "$N掌心凝光，使出「六脈神劍」的「商陽劍」，光華直取$n的$l。",
      "$N低聲吟誦，「六脈神劍」的「少商劍」破空擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n身前浮起一層光幕，以「六脈神劍」擋下這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "少商劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「六脈神劍」的絕招「少商劍」，靈光破空射向$n的$l！{NOR}"
      },
      "p2": {
        "name": "商陽劍",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「六脈神劍」的絕招「商陽劍」，靈光破空射向$n的$l！{NOR}"
      }
    }
  },
  "hamagong": {
    "name": "蛤蟆功",
    "type": "special",
    "desc": "「蛤蟆功」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「蛤蟆功」的「蛤蟆功」，掌風拍向$n的$l。",
      "$N欺身而上，一招「蛤蟆功」的「蟾蜍撲」打向$n的$l。",
      "$N沉肩坐馬，「蛤蟆功」的「蛤蟆功」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「蛤蟆功」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "蛤蟆功",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「蛤蟆功」的絕招「蛤蟆功」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "蟾蜍撲",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「蟾蜍撲」的絕招「蛤蟆功」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "bingpo-yinzhen": {
    "name": "冰魄銀針",
    "type": "special",
    "desc": "「冰魄銀針」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「冰魄銀針」的「冰魄銀針」，掌風拍向$n的$l。",
      "$N欺身而上，一招「冰魄銀針」的「寒冰入骨」打向$n的$l。",
      "$N沉肩坐馬，「冰魄銀針」的「冰魄銀針」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「冰魄銀針」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "冰魄銀針",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「冰魄銀針」的絕招「冰魄銀針」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "寒冰入骨",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「寒冰入骨」的絕招「冰魄銀針」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "kuihua-shenfa": {
    "name": "葵花身法",
    "type": "special",
    "desc": "「葵花身法」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "dodge"
    ],
    "dodgeMsgs": [
      "$n腳步一錯，施展「葵花身法」，身形已飄開數尺。",
      "$n身影一晃，以「葵花身法」避開$N的攻勢。"
    ]
  },
  "xiuhua-zhen": {
    "name": "繡花針",
    "type": "special",
    "desc": "「繡花針」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「繡花針」的「繡花針」，掌風拍向$n的$l。",
      "$N欺身而上，一招「繡花針」的「葵花點穴」打向$n的$l。",
      "$N沉肩坐馬，「繡花針」的「繡花針」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「繡花針」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "繡花針",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「繡花針」的絕招「繡花針」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "葵花點穴",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「葵花點穴」的絕招「繡花針」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "tianwai-feixian": {
    "name": "天外飛仙",
    "type": "special",
    "desc": "「天外飛仙」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「天外飛仙」的「天外飛仙」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「天外飛仙」的「白雲飛仙」。",
      "$N低喝一聲，$w化作一片寒光，「天外飛仙」的「天外飛仙」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「天外飛仙」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "天外飛仙",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「天外飛仙」的絕招「天外飛仙」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "白雲飛仙",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「白雲飛仙」的絕招「天外飛仙」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "xiaoli-feidao": {
    "name": "小李飛刀",
    "type": "special",
    "desc": "「小李飛刀」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "spells",
      "parry"
    ],
    "actions": [
      "$N掐訣念咒，一道靈光化作「小李飛刀」的「小李飛刀」，射向$n的$l。",
      "$N掌心凝光，使出「小李飛刀」的「例不虛發」，光華直取$n的$l。",
      "$N低聲吟誦，「小李飛刀」的「小李飛刀」破空擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n身前浮起一層光幕，以「小李飛刀」擋下這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "小李飛刀",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「小李飛刀」的絕招「小李飛刀」，靈光破空射向$n的$l！{NOR}"
      },
      "p2": {
        "name": "例不虛發",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「例不虛發」的絕招「小李飛刀」，靈光破空射向$n的$l！{NOR}"
      }
    }
  },
  "lingxi-yizhi": {
    "name": "靈犀一指",
    "type": "special",
    "desc": "「靈犀一指」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「靈犀一指」的「靈犀一指」，掌風拍向$n的$l。",
      "$N欺身而上，一招「靈犀一指」的「兩指夾鋒」打向$n的$l。",
      "$N沉肩坐馬，「靈犀一指」的「靈犀一指」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「靈犀一指」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "靈犀一指",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「靈犀一指」的絕招「靈犀一指」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "兩指夾鋒",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「兩指夾鋒」的絕招「靈犀一指」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "tiezhang-gong": {
    "name": "鐵掌功",
    "type": "special",
    "desc": "「鐵掌功」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「鐵掌功」的「鐵掌功」，掌風拍向$n的$l。",
      "$N欺身而上，一招「鐵掌功」的「鐵掌水上飄」打向$n的$l。",
      "$N沉肩坐馬，「鐵掌功」的「鐵掌功」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「鐵掌功」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "鐵掌功",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「鐵掌功」的絕招「鐵掌功」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "鐵掌水上飄",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「鐵掌水上飄」的絕招「鐵掌功」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "emei-jianfa": {
    "name": "峨嵋劍法",
    "type": "special",
    "desc": "「峨嵋劍法」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「峨嵋劍法」的「峨嵋劍法」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「峨嵋劍法」的「金頂劍式」。",
      "$N低喝一聲，$w化作一片寒光，「峨嵋劍法」的「峨嵋劍法」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「峨嵋劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "峨嵋劍法",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「峨嵋劍法」的絕招「峨嵋劍法」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "金頂劍式",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「金頂劍式」的絕招「峨嵋劍法」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "jinding-mianzhang": {
    "name": "金頂綿掌",
    "type": "special",
    "desc": "「金頂綿掌」是江湖上赫赫有名的特殊功夫，招式自成一家。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「金頂綿掌」的「金頂綿掌」，掌風拍向$n的$l。",
      "$N欺身而上，一招「金頂綿掌」的「綿裡藏針」打向$n的$l。",
      "$N沉肩坐馬，「金頂綿掌」的「金頂綿掌」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「金頂綿掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "金頂綿掌",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「金頂綿掌」的絕招「金頂綿掌」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "綿裡藏針",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「綿裡藏針」的絕招「金頂綿掌」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  }
};

export const NPC_ARTS = {
  "w-xiake/huangrong": [
    "dagou-bang",
    "luoying-zhang",
    "tanzhi-shentong",
    "yuxiao-jianfa",
    "gaibang-force"
  ],
  "w-xiake/guojing": [
    "xianglong-zhang",
    "jiuyin-zhenjing",
    "quanzhen-jianfa",
    "gaibang-force"
  ],
  "w-xiake/yang-guo": [
    "yunv-suxin-jian",
    "yunv-xinjing",
    "quanzhen-jianfa",
    "jiuyin-zhenjing",
    "anran-xiaohun-zhang"
  ],
  "w-xiake/li-mochou": [
    "yunv-xinjing",
    "yunv-suxin-jian",
    "wudu-shenzhang",
    "bingpo-yinzhen",
    "xiewei-bianfa"
  ],
  "w-xiake/mei-chaofeng": [
    "jiuyin-zhenjing",
    "luoying-zhang",
    "tanzhi-shentong",
    "yuxiao-jianfa"
  ],
  "w-xiake/ouyang-feng": [
    "nilian-jiuyin",
    "hamagong"
  ],
  "w-xiake/zhou-botong": [
    "quanzhen-jianfa",
    "tiangang-beidou",
    "kongming-quan",
    "jiuyin-zhenjing"
  ],
  "w-xiake/yideng": [
    "yiyang-zhi",
    "jiuyin-zhenjing"
  ],
  "w-xiake/duan-yu": [
    "beiming-shengong",
    "lingbo-weibu",
    "liumai-shenjian"
  ],
  "w-xiake/duan-yanqing": [
    "yiyang-zhi"
  ],
  "w-xiake/xiao-feng": [
    "xianglong-zhang",
    "dagou-bang",
    "gaibang-force"
  ],
  "w-xiake/xu-zhu": [
    "beiming-shengong",
    "xiaowuxiang-gong",
    "lingbo-weibu",
    "tianshan-zhemei",
    "tianshan-liuyang",
    "shengsi-fu"
  ],
  "w-xiake/li-qiushui": [
    "xiaowuxiang-gong",
    "lingbo-weibu",
    "tianshan-zhemei",
    "tianshan-liuyang"
  ],
  "w-xiake/su-xinghe": [
    "xiaowuxiang-gong",
    "lingbo-weibu",
    "tianshan-zhemei"
  ],
  "w-xiake/xiaoyaozi": [
    "beiming-shengong",
    "xiaowuxiang-gong",
    "lingbo-weibu",
    "tianshan-zhemei",
    "tianshan-liuyang"
  ],
  "w-xiake/xie-xun": [
    "shenghuo-ling",
    "qishang-quan"
  ],
  "w-xiake/yang-xiao": [
    "shenghuo-ling",
    "qiankun-danuoyi"
  ],
  "w-xiake/fan-yao": [
    "shenghuo-ling"
  ],
  "w-xiake/wei-yixiao": [
    "shenghuo-ling"
  ],
  "w-xiake/lu-youjiao": [
    "dagou-bang",
    "gaibang-force"
  ],
  "w-xiake/jian-elder": [
    "xianglong-zhang",
    "gaibang-force"
  ],
  "w-xiake/peng-elder": [
    "xianglong-zhang",
    "gaibang-force"
  ],
  "w-xiake/he-hongyao": [
    "wudu-shenzhang",
    "xiewei-bianfa",
    "wudu-force"
  ],
  "w-xiake/mei-jian": [
    "shengsi-fu",
    "tianshan-zhemei",
    "lingjiu-force"
  ],
  "w-xiake/bandit-chief": [
    "douzhuan-xingyi"
  ],
  "w-xiake/murong-bo": [
    "douzhuan-xingyi"
  ],
  "w-xiake/ding-chunqiu": [
    "huagong-dafa"
  ],
  "w-xiake/jinlun": [
    "longxiang-gong"
  ],
  "w-xiake/qiu-qianren": [
    "tiezhang-gong"
  ],
  "w-xiake/qiu-qianchi": [
    "tiezhang-gong"
  ],
  "w-xiake/miejue": [
    "emei-jianfa",
    "jinding-mianzhang"
  ],
  "w-xiake/chief": [
    "bixie-jianfa",
    "huashan-jianfa"
  ],
  "w-xiake/ouyang-ke": [
    "hamagong"
  ],
  "w-jianghu/linghu": [
    "dugu-jiujian",
    "huashan-jianfa"
  ],
  "w-jianghu/feng-qingyang": [
    "dugu-jiujian",
    "huashan-jianfa"
  ],
  "w-jianghu/huashan-traitor": [
    "huashan-jianfa",
    "zixia-shengong",
    "bixie-jianfa"
  ],
  "w-jianghu/yue-lingshan": [
    "huashan-jianfa",
    "yunv-jian-19"
  ],
  "w-jianghu/zuo-lengchan": [
    "hanbing-zhenqi",
    "dayinyang-shou",
    "songshan-jianfa"
  ],
  "w-jianghu/lu-bai": [
    "dayinyang-shou",
    "songshan-jianfa"
  ],
  "w-jianghu/ding-mian": [
    "dayinyang-shou",
    "songshan-jianfa"
  ],
  "w-jianghu/fei-bin": [
    "dayinyang-shou",
    "songshan-jianfa"
  ],
  "w-jianghu/xiang": [
    "riyue-jianfa"
  ],
  "w-jianghu/dongfang": [
    "kuihua-shenfa",
    "xiuhua-zhen",
    "riyue-jianfa"
  ],
  "w-jianghu/qu-yang": [
    "riyue-jianfa",
    "qingxin-pu"
  ],
  "w-jianghu/liu-zhengfeng": [
    "xiaoxiang-jian",
    "hengshan-wushen-jian"
  ],
  "w-jianghu/yilin": [
    "hengshan-jianfa",
    "tianxiang-duanxu"
  ],
  "w-jianghu/fangzheng": [
    "yijin-jing",
    "yizhi-chan",
    "banruo-zhang"
  ],
  "w-jianghu/chengfa": [
    "yizhi-chan",
    "banruo-zhang",
    "luohan-fumo"
  ],
  "w-xiuzhen/dugu-qiubai": [
    "dugu-jiujian"
  ],
  "w-xiuzhen/wine-sword-immortal": [
    "penglai-xianjian",
    "xianfeng-yunti"
  ],
  "w-xiuzhen/yan-fei": [
    "shushan-yujian"
  ],
  "w-fengyun/pass-lord": [
    "tianwai-feixian"
  ],
  "w-fengyun/ling-suqiu": [
    "xiaoli-feidao"
  ],
  "w-fengyun/duan": [
    "lingxi-yizhi"
  ],
  "w-dream/qingming": [
    "yufa-force",
    "yufa-talisman",
    "yufa-jianfa"
  ],
  "w-dream/book-demon": [
    "huangji-force",
    "huangji-fist",
    "huangji-daofa",
    "huangying-step"
  ],
  "w-eastern/knight": [
    "knight-force",
    "starlight-sword",
    "knight-lance",
    "knight-step"
  ],
  "w-pili/su-xuyuan": [
    "nazhen-shenjue",
    "zihua-jianfa",
    "longqi-jian"
  ],
  "w-pili/yiyeshu": [
    "fomen-force",
    "fodu-tianzhi",
    "banruo-chan"
  ],
  "w-pili/fojian": [
    "fomen-force",
    "fodu-tianzhi",
    "banruo-chan"
  ],
  "w-pili/yibu-lianhua": [
    "fomen-force",
    "fodu-tianzhi",
    "banruo-chan"
  ],
  "w-pili/hengfozi": [
    "fomen-force",
    "fodu-tianzhi",
    "banruo-chan"
  ],
  "w-pili/longsu": [
    "haotian-shengong",
    "rujian",
    "tianyi-wufeng"
  ],
  "w-pili/jianjun": [
    "haotian-shengong",
    "rujian",
    "tianyi-wufeng"
  ],
  "w-pili/shengfuzi": [
    "haotian-shengong",
    "rujian",
    "tianyi-wufeng"
  ],
  "w-pili/zhuwu": [
    "zhuhuang-baodian",
    "zhuhuang-daofa",
    "yidu-moyan"
  ],
  "w-pili/tunfo": [
    "yidu-moyan",
    "zhuhuang-daofa"
  ],
  "w-pili/shesheng": [
    "yidu-moyan"
  ],
  "w-pili/fuying": [
    "yidu-moyan"
  ],
  "w-pili/jiuhuo": [
    "yidu-moyan"
  ],
  "w-pili/qitiandi": [
    "yidu-moyan",
    "zhuhuang-baodian"
  ],
  "w-pili/tianmo": [
    "tianmo-xinfa",
    "tianmo-qin",
    "baiwugou-zhang"
  ],
  "w-pili/mokui": [
    "tianmo-xinfa",
    "tianmo-qin",
    "baiwugou-zhang"
  ],
  "w-pili/feifan": [
    "tianmo-xinfa",
    "tianmo-qin",
    "baiwugou-zhang"
  ],
  "w-pili/jun-fengtian": [
    "shenyu-jianfa",
    "jingtian-zhang"
  ],
  "w-pili/diming": [
    "jiuxie-yushen",
    "shenyu-jianfa"
  ],
  "w-pili/renjue": [
    "jiuxie-yushen",
    "shenyu-jianfa",
    "jingtian-zhang"
  ],
  "mountains/star-keeper": [
    "taiyi-force",
    "flying-sword",
    "taiyi-blade",
    "shrink-earth"
  ]
};

// 名家武學秘笈：過去只有 NPC 會、玩家看得到卻學不到；現在可從對應名家身上取得殘頁研讀。
// 18 門 related arts 全部補齊（書名／道具名不得與既有物品重複；技能上限 150 級）。
export const RELATED_BOOKS = {
  "huashan-jianfa": { id: "w-jianghu/huashan-jianfa-manual", name: "《華山劍法》劍譜", skillName: "華山劍法", desc: "華山派歷代弟子手錄的劍譜殘頁，劍式分明、以氣馭劍；字裡行間還留著前人論劍時的批註。" },
  "qishang-quan": { id: "w-xiake/qishang-quan-manual", name: "《七傷拳》拳譜", skillName: "七傷拳", desc: "崆峒派不傳之秘的拳譜殘頁，載明七傷總訣與運勁之法；字跡時而凝重，時而狂放，似有悔恨之意。" },
  "dugu-jiujian": { id: "w-jianghu/dugu-jiujian-manual", name: "《獨孤九劍》總訣", skillName: "獨孤九劍", desc: "獨孤求敗遺留下來的劍訣殘篇，總訣之外尚有破劍式、破刀式等要義；筆勢縱橫，盡是無招勝有招的孤傲。" },
  "bixie-jianfa": { id: "w-jianghu/bixie-jianfa-manual", name: "《辟邪劍法》劍譜", skillName: "辟邪劍法", desc: "林家祖傳的辟邪劍譜殘頁，招式迅疾如鬼魅；首頁的警語已被人撕去，只餘半行墨跡。" },
  "kongming-quan": { id: "w-xiake/kongming-quan-manual", name: "《空明拳》拳訣", skillName: "空明拳", desc: "周伯通在桃花島自創的空明拳手訣，以空而明、以柔克剛；紙上畫滿了他自己才看得懂的小人與笑臉。" },
  "anran-xiaohun-zhang": { id: "w-xiake/anran-xiaohun-zhang-manual", name: "《黯然銷魂掌》掌譜", skillName: "黯然銷魂掌", desc: "楊過於斷腸崖前悟出的掌法手稿，字句間盡是離別之苦；翻讀時彷彿也跟著黯然神傷。" },
  "yiyang-zhi": { id: "w-xiake/yiyang-zhi-manual", name: "《一陽指》指訣", skillName: "一陽指", desc: "大理段氏一陽指的入門指訣，純陽之氣自指尖而生；頁角有僧人以朱筆圈點的修行注記。" },
  "liumai-shenjian": { id: "w-xiake/liumai-shenjian-manual", name: "《六脈神劍》劍經", skillName: "六脈神劍", desc: "大理段氏六脈神劍的經文殘卷，以指代劍、六脈齊發；封面題字古樸，內頁卻有凌厲劍意透紙而出。" },
  "hamagong": { id: "w-xiake/hamagong-manual", name: "《蛤蟆功》秘訣", skillName: "蛤蟆功", desc: "白駝山一脈的蛤蟆功秘訣，蓄勁時如蟾蜍伏地、一發則如山崩；字裡行間滿是西域奇毒的批註。" },
  "bingpo-yinzhen": { id: "w-xiake/bingpo-yinzhen-manual", name: "《冰魄銀針》針譜", skillName: "冰魄銀針", desc: "赤練仙子李莫愁的銀針秘錄，針法與毒理並載；紙面隱泛寒光，翻頁時得小心別被殘針刺到。" },
  "kuihua-shenfa": { id: "w-jianghu/kuihua-shenfa-manual", name: "《葵花身法》殘篇", skillName: "葵花身法", desc: "葵花寶典中專論身法的一部殘篇，身如鬼魅、快若流星；頁面殘破，只餘寥寥數語與一幅步法圖。" },
  "xiuhua-zhen": { id: "w-jianghu/xiuhua-zhen-manual", name: "《繡花針》針訣", skillName: "繡花針", desc: "東方不敗平日刺繡時所悟的針法口訣，針路纖細卻快得不可思議；紙上還殘著一縷紅線。" },
  "tianwai-feixian": { id: "w-fengyun/tianwai-feixian-manual", name: "《天外飛仙》劍訣", skillName: "天外飛仙", desc: "白雲城主葉孤城的劍訣手札，劍光如天外飛仙、一去不返；字跡清冷孤高，彷彿藏著紫禁之巔的月色。" },
  "xiaoli-feidao": { id: "w-fengyun/xiaoli-feidao-manual", name: "《小李飛刀》刀譜", skillName: "小李飛刀", desc: "小李探花李尋歡的飛刀手記，刀無虛發、例不虛發；頁間夾著一柄薄如蟬翼的木雕小刀。" },
  "lingxi-yizhi": { id: "w-fengyun/lingxi-yizhi-manual", name: "《靈犀一指》指法", skillName: "靈犀一指", desc: "陸小鳳靈犀一指的指法圖譜，能夾天下兵刃；圖旁畫著他笑嘻嘻的側臉與兩根手指。" },
  "tiezhang-gong": { id: "w-xiake/tiezhang-gong-manual", name: "《鐵掌功》掌訣", skillName: "鐵掌功", desc: "鐵掌幫幫主上官劍南所傳的掌法要訣，掌力雄渾可裂石碎碑；頁面帶著經年累月的掌印。" },
  "emei-jianfa": { id: "w-xiake/emei-jianfa-manual", name: "《峨嵋劍法》劍譜", skillName: "峨嵋劍法", desc: "峨嵋派歷代女弟子演練的劍譜，劍勢輕靈中藏著金頂雲海之氣；扉頁有「滅絕」二字的朱印。" },
  "jinding-mianzhang": { id: "w-xiake/jinding-mianzhang-manual", name: "《金頂綿掌》掌譜", skillName: "金頂綿掌", desc: "峨嵋金頂綿掌的掌譜，看似綿軟無力、實則綿裡藏針；頁側小字註明「以柔克剛，後發先至」。" },
};

// 依 NPC_ARTS 找出每位名家，將對應秘笈放進他的 drops（必掉，方便切磋／擊敗後取得研讀）。
export function installRelatedManuals(zones) {
  const artOfBook = new Map(Object.entries(RELATED_BOOKS).map(([art, b]) => [b.id, art]));
  for (const [art, book] of Object.entries(RELATED_BOOKS)) {
    for (const [npcId, arts] of Object.entries(NPC_ARTS)) {
      if (!arts.includes(art)) continue;
      const cut = npcId.indexOf('/');
      if (cut < 0) continue;
      const zoneId = npcId.slice(0, cut);
      const key = npcId.slice(cut + 1);
      const npc = zones[zoneId]?.npcs?.[key];
      if (!npc) continue;
      npc.drops ||= [];
      if (!npc.drops.some((d) => d.item === book.id || d.item === artOfBook.get(book.id))) npc.drops.push({ item: book.id, chance: 1 });
    }
  }
  return zones;
}

export const RELATED_BOOK_LIST = Object.entries(RELATED_BOOKS).map(([art, b]) => ({ ...b, art }));

// 轉成 SECT_ITEMS 格式：玩家打敗對應名家後拿到殘頁，study 後可練這門 related art。
export const RELATED_ITEMS = Object.fromEntries(Object.entries(RELATED_BOOKS).map(([art, b]) => [b.id, {
  name: b.name,
  ids: [`${art} manual`, 'book', b.skillName, b.name.replace(/[《》]/g, '')],
  unit: '冊',
  desc: b.desc,
  type: 'book',
  book: { skill: art, max: 150 },
  value: 10000,
  weight: 1,
}]));

applyPerformRenames(RELATED_ARTS, PERFORM_PATCHES.related);

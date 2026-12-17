// 53 位師門師父的特殊功夫：新功夫定義 + 每位師父教哪些（至少 2 門非 force）。
// 跨派共用（全真劍法、太極拳/劍、逍遙折梅手/六陽掌、少林一指禪/般若掌/無形氣牆）用 school，
// 兩個門派的弟子都能學；其餘用 family。由 sects.js 的 installSectArts 併入 skills 與 master.teaches。
// 新功夫的出招／招架／輕功／絕招文案格式由 tests/v30.test.js 把關。

import { applyPerformRenames, PERFORM_PATCHES } from './perform-renames.js';

export const SECT_ARTS = {
  "xianglong-zhang": {
    "name": "降龍十八掌",
    "type": "special",
    "family": "gaibang",
    "desc": "「降龍十八掌」是丐幫一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「降龍十八掌」的「亢龍有悔」，掌風拍向$n的$l。",
      "$N欺身而上，一招「降龍十八掌」的「飛龍在天」打向$n的$l。",
      "$N沉肩坐馬，「降龍十八掌」的「亢龍有悔」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「降龍十八掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "亢龍有悔",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「降龍十八掌」的絕招「亢龍有悔」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "飛龍在天",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「降龍十八掌」的絕招「飛龍在天」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "dagou-bang": {
    "name": "打狗棒法",
    "type": "special",
    "family": "gaibang",
    "desc": "「打狗棒法」是丐幫一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "staff",
      "parry"
    ],
    "actions": [
      "$N雙手握住$w，一招「打狗棒法」的「棒打雙犬」當頭砸向$n的$l。",
      "$N一挺$w，直戳$n的$l，正是「打狗棒法」的「天下無狗」。",
      "$N將$w掄圓了，「打狗棒法」的「棒打雙犬」橫掃$n的$l。"
    ],
    "parryMsgs": [
      "$n將$w一轉，以「打狗棒法」的架勢撥開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "棒打雙犬",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛烈一送，使出「打狗棒法」的絕招「棒打雙犬」，直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "天下無狗",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛烈一送，使出「打狗棒法」的絕招「天下無狗」，直取$n的$l！{NOR}"
      }
    }
  },
  "yunv-suxin-jian": {
    "name": "玉女素心劍法",
    "type": "special",
    "family": "gumu",
    "desc": "「玉女素心劍法」是古墓派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「玉女素心劍法」的「素心劍意」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「玉女素心劍法」的「玉女穿梭」。",
      "$N低喝一聲，$w化作一片寒光，「玉女素心劍法」的「素心劍意」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「玉女素心劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "素心劍意",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「玉女素心劍法」的絕招「素心劍意」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "玉女穿梭",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「玉女素心劍法」的絕招「玉女穿梭」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "yufeng-zhen": {
    "name": "玉蜂針",
    "type": "special",
    "family": "gumu",
    "desc": "「玉蜂針」是古墓派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「玉蜂針」的「玉蜂針」，掌風拍向$n的$l。",
      "$N欺身而上，一招「玉蜂針」的「蜂尾針」打向$n的$l。",
      "$N沉肩坐馬，「玉蜂針」的「玉蜂針」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「玉蜂針」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "玉蜂針",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「玉蜂針」的絕招「玉蜂針」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "蜂尾針",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「蜂尾針」的絕招「玉蜂針」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "tianshan-zhemei": {
    "name": "天山折梅手",
    "type": "special",
    "school": "xiaoyao",
    "desc": "「天山折梅手」是逍遙派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「天山折梅手」的「折梅手」，掌風拍向$n的$l。",
      "$N欺身而上，一招「天山折梅手」的「分筋錯骨」打向$n的$l。",
      "$N沉肩坐馬，「天山折梅手」的「折梅手」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「天山折梅手」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "折梅手",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「天山折梅手」的絕招「折梅手」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "分筋錯骨",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「天山折梅手」的絕招「分筋錯骨」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "tianshan-liuyang": {
    "name": "天山六陽掌",
    "type": "special",
    "school": "xiaoyao",
    "desc": "「天山六陽掌」是逍遙派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「天山六陽掌」的「六陽掌」，掌風拍向$n的$l。",
      "$N欺身而上，一招「天山六陽掌」的「陽關三疊」打向$n的$l。",
      "$N沉肩坐馬，「天山六陽掌」的「六陽掌」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「天山六陽掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "六陽掌",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「天山六陽掌」的絕招「六陽掌」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "陽關三疊",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「天山六陽掌」的絕招「陽關三疊」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "shengsi-fu": {
    "name": "生死符",
    "type": "special",
    "family": "lingjiu",
    "desc": "「生死符」是靈鷲宮一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「生死符」的「生死符」，掌風拍向$n的$l。",
      "$N欺身而上，一招「生死符」的「寒冰符」打向$n的$l。",
      "$N沉肩坐馬，「生死符」的「生死符」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「生死符」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "生死符",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「生死符」的絕招「生死符」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "寒冰符",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「寒冰符」的絕招「生死符」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "shenghuo-ling": {
    "name": "聖火令武功",
    "type": "special",
    "family": "mingjiao",
    "desc": "「聖火令武功」是明教一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「聖火令武功」的「聖火令」，掌風拍向$n的$l。",
      "$N欺身而上，一招「聖火令武功」的「波斯明教掌」打向$n的$l。",
      "$N沉肩坐馬，「聖火令武功」的「聖火令」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「聖火令武功」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "聖火令",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「聖火令武功」的絕招「聖火令」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "波斯明教掌",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「聖火令武功」的絕招「波斯明教掌」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "yizhi-chan": {
    "name": "一指禪",
    "type": "special",
    "school": "shaolin",
    "desc": "「一指禪」是少林派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「一指禪」的「一指禪」，掌風拍向$n的$l。",
      "$N欺身而上，一招「一指禪」的「金剛指」打向$n的$l。",
      "$N沉肩坐馬，「一指禪」的「一指禪」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「一指禪」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "一指禪",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「一指禪」的絕招「一指禪」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "金剛指",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「金剛指」的絕招「一指禪」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "banruo-zhang": {
    "name": "般若掌",
    "type": "special",
    "school": "shaolin",
    "desc": "「般若掌」是少林派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「般若掌」的「般若掌」，掌風拍向$n的$l。",
      "$N欺身而上，一招「般若掌」的「波羅蜜掌」打向$n的$l。",
      "$N沉肩坐馬，「般若掌」的「般若掌」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「般若掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "般若掌",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「般若掌」的絕招「般若掌」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "波羅蜜掌",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「波羅蜜掌」的絕招「般若掌」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "wuxing-qiqiang": {
    "name": "無形氣牆",
    "type": "special",
    "school": "shaolin",
    "desc": "「無形氣牆」是少林派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "parry"
    ],
    "parryMsgs": [
      "$n使出「無形氣牆」，穩穩架開$N的來招。",
      "$n以「無形氣牆」的架勢一帶，將攻勢卸到一旁。"
    ]
  },
  "luoying-zhang": {
    "name": "落英神劍掌",
    "type": "special",
    "family": "taohua",
    "desc": "「落英神劍掌」是桃花島一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「落英神劍掌」的「落英繽紛」，掌風拍向$n的$l。",
      "$N欺身而上，一招「落英神劍掌」的「桃花落英」打向$n的$l。",
      "$N沉肩坐馬，「落英神劍掌」的「落英繽紛」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「落英神劍掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "落英繽紛",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「落英神劍掌」的絕招「落英繽紛」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "桃花落英",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「落英神劍掌」的絕招「桃花落英」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "tanzhi-shentong": {
    "name": "彈指神通",
    "type": "special",
    "family": "taohua",
    "desc": "「彈指神通」是桃花島一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「彈指神通」的「彈指神通」，掌風拍向$n的$l。",
      "$N欺身而上，一招「彈指神通」的「隔空彈指」打向$n的$l。",
      "$N沉肩坐馬，「彈指神通」的「彈指神通」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「彈指神通」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "彈指神通",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「彈指神通」的絕招「彈指神通」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "隔空彈指",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「隔空彈指」的絕招「彈指神通」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "yuxiao-jianfa": {
    "name": "玉簫劍法",
    "type": "special",
    "family": "taohua",
    "desc": "「玉簫劍法」是桃花島一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「玉簫劍法」的「玉簫劍法」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「玉簫劍法」的「碧海潮生」。",
      "$N低喝一聲，$w化作一片寒光，「玉簫劍法」的「玉簫劍法」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「玉簫劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "玉簫劍法",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「玉簫劍法」的絕招「玉簫劍法」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "碧海潮生",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「碧海潮生」的絕招「玉簫劍法」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "wudu-shenzhang": {
    "name": "五毒神掌",
    "type": "special",
    "family": "wudu",
    "desc": "「五毒神掌」是五毒教一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「五毒神掌」的「五毒神掌」，掌風拍向$n的$l。",
      "$N欺身而上，一招「五毒神掌」的「毒蛇吐信」打向$n的$l。",
      "$N沉肩坐馬，「五毒神掌」的「五毒神掌」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「五毒神掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "五毒神掌",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「五毒神掌」的絕招「五毒神掌」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "毒蛇吐信",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「毒蛇吐信」的絕招「五毒神掌」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "xiewei-bianfa": {
    "name": "蠍尾鞭法",
    "type": "special",
    "family": "wudu",
    "desc": "「蠍尾鞭法」是五毒教一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "whip",
      "parry"
    ],
    "actions": [
      "$N手腕一抖，$w如靈蛇般竄出，這一招是「蠍尾鞭法」的「蠍尾鞭」，直取$n的$l。",
      "$N將$w舞成一圈，「蠍尾鞭法」的「毒蠍倒鉤」抽向$n的$l。",
      "$N一甩$w，鞭梢捲向$n的$l，正是「蠍尾鞭法」的「蠍尾鞭」。"
    ],
    "parryMsgs": [
      "$n手中$w一繞，以「蠍尾鞭法」的鞭勢纏開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "蠍尾鞭",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手腕急抖，$w化作一道寒芒，使出「蠍尾鞭法」的絕招「蠍尾鞭」，抽向$n的$l！{NOR}"
      },
      "p2": {
        "name": "毒蠍倒鉤",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手腕急抖，$w化作一道寒芒，使出「蠍尾鞭法」的絕招「毒蠍倒鉤」，抽向$n的$l！{NOR}"
      }
    }
  },
  "ningshi-yijian": {
    "name": "寧氏一劍",
    "type": "special",
    "family": "huashan",
    "desc": "「寧氏一劍」是華山派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「寧氏一劍」的「寧氏一劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「寧氏一劍」的「一劍無回」。",
      "$N低喝一聲，$w化作一片寒光，「寧氏一劍」的「寧氏一劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「寧氏一劍」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "寧氏一劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「寧氏一劍」的絕招「寧氏一劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "一劍無回",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「一劍無回」的絕招「寧氏一劍」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "yunv-jian-19": {
    "name": "玉女劍十九式",
    "type": "special",
    "family": "huashan",
    "desc": "「玉女劍十九式」是華山派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「玉女劍十九式」的「玉女劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「玉女劍十九式」的「十九式」。",
      "$N低喝一聲，$w化作一片寒光，「玉女劍十九式」的「玉女劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「玉女劍十九式」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "玉女劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「玉女劍十九式」的絕招「玉女劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "十九式",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「玉女劍十九式」的絕招「十九式」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "riyue-jianfa": {
    "name": "日月劍法",
    "type": "special",
    "family": "riyue",
    "desc": "「日月劍法」是日月神教一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「日月劍法」的「日月同輝」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「日月劍法」的「黑木崖劍」。",
      "$N低喝一聲，$w化作一片寒光，「日月劍法」的「日月同輝」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「日月劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "日月同輝",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「日月劍法」的絕招「日月同輝」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "黑木崖劍",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「日月劍法」的絕招「黑木崖劍」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "qingxin-pu": {
    "name": "清心普善咒",
    "type": "special",
    "family": "riyue",
    "desc": "「清心普善咒」是日月神教一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "parry"
    ],
    "parryMsgs": [
      "$n使出「清心普善咒」，穩穩架開$N的來招。",
      "$n以「清心普善咒」的架勢一帶，將攻勢卸到一旁。"
    ]
  },
  "dayinyang-shou": {
    "name": "大陰陽手",
    "type": "special",
    "family": "songshan",
    "desc": "「大陰陽手」是嵩山派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「大陰陽手」的「大陰陽手」，掌風拍向$n的$l。",
      "$N欺身而上，一招「大陰陽手」的「陰陽雙掌」打向$n的$l。",
      "$N沉肩坐馬，「大陰陽手」的「大陰陽手」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「大陰陽手」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "大陰陽手",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「大陰陽手」的絕招「大陰陽手」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "陰陽雙掌",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「陰陽雙掌」的絕招「大陰陽手」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "songshan-jianfa": {
    "name": "嵩山劍法",
    "type": "special",
    "family": "songshan",
    "desc": "「嵩山劍法」是嵩山派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「嵩山劍法」的「嵩山劍法」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「嵩山劍法」的「峻極於天」。",
      "$N低喝一聲，$w化作一片寒光，「嵩山劍法」的「嵩山劍法」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「嵩山劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "嵩山劍法",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「嵩山劍法」的絕招「嵩山劍法」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "峻極於天",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「峻極於天」的絕招「嵩山劍法」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "xiaoxiang-jian": {
    "name": "瀟湘夜雨劍",
    "type": "special",
    "family": "hengshan",
    "desc": "「瀟湘夜雨劍」是衡山派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「瀟湘夜雨劍」的「瀟湘夜雨」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「瀟湘夜雨劍」的「煙雨濛濛」。",
      "$N低喝一聲，$w化作一片寒光，「瀟湘夜雨劍」的「瀟湘夜雨」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「瀟湘夜雨劍」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "瀟湘夜雨",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「瀟湘夜雨劍」的絕招「瀟湘夜雨」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "煙雨濛濛",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「瀟湘夜雨劍」的絕招「煙雨濛濛」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "hengshan-wushen-jian": {
    "name": "衡山五神劍",
    "type": "special",
    "family": "hengshan",
    "desc": "「衡山五神劍」是衡山派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「衡山五神劍」的「五神劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「衡山五神劍」的「衡山飛劍」。",
      "$N低喝一聲，$w化作一片寒光，「衡山五神劍」的「五神劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「衡山五神劍」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "五神劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「衡山五神劍」的絕招「五神劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "衡山飛劍",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「衡山五神劍」的絕招「衡山飛劍」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "hengshan-jianfa": {
    "name": "恆山劍法",
    "type": "special",
    "family": "hengshan2",
    "desc": "「恆山劍法」是恆山派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「恆山劍法」的「恆山劍法」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「恆山劍法」的「白雲出岫」。",
      "$N低喝一聲，$w化作一片寒光，「恆山劍法」的「恆山劍法」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「恆山劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "恆山劍法",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「恆山劍法」的絕招「恆山劍法」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "白雲出岫",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「白雲出岫」的絕招「恆山劍法」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "tianxiang-duanxu": {
    "name": "天香斷續腳",
    "type": "special",
    "family": "hengshan2",
    "desc": "「天香斷續腳」是恆山派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「天香斷續腳」的「天香斷續腳」，掌風拍向$n的$l。",
      "$N欺身而上，一招「天香斷續腳」的「飛花點穴」打向$n的$l。",
      "$N沉肩坐馬，「天香斷續腳」的「天香斷續腳」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「天香斷續腳」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "天香斷續腳",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「天香斷續腳」的絕招「天香斷續腳」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "飛花點穴",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「飛花點穴」的絕招「天香斷續腳」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "taishan-jianfa": {
    "name": "泰山劍法",
    "type": "special",
    "family": "taishan",
    "desc": "「泰山劍法」是泰山派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「泰山劍法」的「泰山劍法」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「泰山劍法」的「岱宗劍」。",
      "$N低喝一聲，$w化作一片寒光，「泰山劍法」的「泰山劍法」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「泰山劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "泰山劍法",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「泰山劍法」的絕招「泰山劍法」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "岱宗劍",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「岱宗劍」的絕招「泰山劍法」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "daizong-ruhe": {
    "name": "岱宗如何",
    "type": "special",
    "family": "taishan",
    "desc": "「岱宗如何」是泰山派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「岱宗如何」的「岱宗如何」，掌風拍向$n的$l。",
      "$N欺身而上，一招「岱宗如何」的「泰山壓頂」打向$n的$l。",
      "$N沉肩坐馬，「岱宗如何」的「岱宗如何」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「岱宗如何」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "岱宗如何",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「岱宗如何」的絕招「岱宗如何」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "泰山壓頂",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「泰山壓頂」的絕招「岱宗如何」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "songfeng-jianfa": {
    "name": "松風劍法",
    "type": "special",
    "family": "qingcheng",
    "desc": "「松風劍法」是青城派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「松風劍法」的「松風劍法」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「松風劍法」的「松濤陣陣」。",
      "$N低喝一聲，$w化作一片寒光，「松風劍法」的「松風劍法」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「松風劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "松風劍法",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「松風劍法」的絕招「松風劍法」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "松濤陣陣",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「松濤陣陣」的絕招「松風劍法」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "cuixin-zhang": {
    "name": "摧心掌",
    "type": "special",
    "family": "qingcheng",
    "desc": "「摧心掌」是青城派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「摧心掌」的「摧心掌」，掌風拍向$n的$l。",
      "$N欺身而上，一招「摧心掌」的「穿心掌力」打向$n的$l。",
      "$N沉肩坐馬，「摧心掌」的「摧心掌」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「摧心掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "摧心掌",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「摧心掌」的絕招「摧心掌」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "穿心掌力",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「穿心掌力」的絕招「摧心掌」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "quanzhen-jianfa": {
    "name": "全真劍法",
    "type": "special",
    "school": "quanzhen",
    "desc": "「全真劍法」是全真教一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「全真劍法」的「全真劍法」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「全真劍法」的「天罡劍陣」。",
      "$N低喝一聲，$w化作一片寒光，「全真劍法」的「全真劍法」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「全真劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "全真劍法",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「全真劍法」的絕招「全真劍法」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "天罡劍陣",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「天罡劍陣」的絕招「全真劍法」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "tiangang-beidou": {
    "name": "天罡北斗陣",
    "type": "special",
    "school": "quanzhen",
    "desc": "「天罡北斗陣」是全真教一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "parry"
    ],
    "parryMsgs": [
      "$n使出「天罡北斗陣」，穩穩架開$N的來招。",
      "$n以「天罡北斗陣」的架勢一帶，將攻勢卸到一旁。"
    ]
  },
  "taiji-quan": {
    "name": "太極拳",
    "type": "special",
    "school": "wudang",
    "desc": "「太極拳」是武當派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「太極拳」的「太極拳」，掌風拍向$n的$l。",
      "$N欺身而上，一招「太極拳」的「攬雀尾」打向$n的$l。",
      "$N沉肩坐馬，「太極拳」的「太極拳」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「太極拳」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "太極拳",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「太極拳」的絕招「太極拳」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "攬雀尾",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「攬雀尾」的絕招「太極拳」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "taiji-jian": {
    "name": "太極劍",
    "type": "special",
    "school": "wudang",
    "desc": "「太極劍」是武當派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「太極劍」的「太極劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「太極劍」的「繞指柔劍」。",
      "$N低喝一聲，$w化作一片寒光，「太極劍」的「太極劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「太極劍」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "太極劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「太極劍」的絕招「太極劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "繞指柔劍",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「繞指柔劍」的絕招「太極劍」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "tianshuang-quan": {
    "name": "天霜拳",
    "type": "special",
    "family": "tianxia",
    "desc": "「天霜拳」是天下會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「天霜拳」的「天霜拳」，掌風拍向$n的$l。",
      "$N欺身而上，一招「天霜拳」的「霜寒刺骨」打向$n的$l。",
      "$N沉肩坐馬，「天霜拳」的「天霜拳」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「天霜拳」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "天霜拳",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「天霜拳」的絕招「天霜拳」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "霜寒刺骨",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「霜寒刺骨」的絕招「天霜拳」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "shuanghan-zhang": {
    "name": "霜寒掌",
    "type": "special",
    "family": "tianxia",
    "desc": "「霜寒掌」是天下會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「霜寒掌」的「霜寒掌」，掌風拍向$n的$l。",
      "$N欺身而上，一招「霜寒掌」的「寒霜扑面」打向$n的$l。",
      "$N沉肩坐馬，「霜寒掌」的「霜寒掌」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「霜寒掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "霜寒掌",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「霜寒掌」的絕招「霜寒掌」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "寒霜扑面",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「寒霜扑面」的絕招「霜寒掌」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "wushuang-jianfa": {
    "name": "無雙劍法",
    "type": "special",
    "family": "wushuang",
    "desc": "「無雙劍法」是無雙城一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「無雙劍法」的「無雙劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「無雙劍法」的「獨步無雙」。",
      "$N低喝一聲，$w化作一片寒光，「無雙劍法」的「無雙劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「無雙劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "無雙劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「無雙劍法」的絕招「無雙劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "獨步無雙",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「無雙劍法」的絕招「獨步無雙」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "wushuang-step": {
    "name": "無雙步",
    "type": "special",
    "family": "wushuang",
    "desc": "「無雙步」是無雙城一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "dodge"
    ],
    "dodgeMsgs": [
      "$n腳步一錯，施展「無雙步」，身形已飄開數尺。",
      "$n身影一晃，以「無雙步」避開$N的攻勢。"
    ]
  },
  "jinshi-zhang": {
    "name": "金獅掌",
    "type": "special",
    "family": "jinshi",
    "desc": "「金獅掌」是金獅鏢局一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「金獅掌」的「金獅掌」，掌風拍向$n的$l。",
      "$N欺身而上，一招「金獅掌」的「獅吼功」打向$n的$l。",
      "$N沉肩坐馬，「金獅掌」的「金獅掌」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「金獅掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "金獅掌",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「金獅掌」的絕招「金獅掌」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "獅吼功",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「獅吼功」的絕招「金獅掌」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "jinshi-daofa": {
    "name": "金獅刀法",
    "type": "special",
    "family": "jinshi",
    "desc": "「金獅刀法」是金獅鏢局一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N掄起$w，一招「金獅刀法」的「金獅刀」當頭劈向$n的$l。",
      "$N沉腰坐馬，$w橫掃而出，「金獅刀法」的「獅王斬」捲向$n的$l。",
      "$N反手一撩，$w由下而上削向$n的$l，正是「金獅刀法」的「金獅刀」。"
    ],
    "parryMsgs": [
      "$n將$w橫在身前，以「金獅刀法」的刀勢架開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "金獅刀",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「金獅刀法」的絕招「金獅刀」，刀風直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "獅王斬",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「金獅刀法」的絕招「獅王斬」，刀風直取$n的$l！{NOR}"
      }
    }
  },
  "kuangzhan-jianfa": {
    "name": "狂戰劍法",
    "type": "special",
    "family": "warrior",
    "desc": "「狂戰劍法」是戰士公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「狂戰劍法」的「狂戰劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「狂戰劍法」的「血戰八方」。",
      "$N低喝一聲，$w化作一片寒光，「狂戰劍法」的「狂戰劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「狂戰劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "狂戰劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「狂戰劍法」的絕招「狂戰劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "血戰八方",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「狂戰劍法」的絕招「血戰八方」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "xuanfeng-zhan": {
    "name": "旋風斬",
    "type": "special",
    "family": "warrior",
    "desc": "「旋風斬」是戰士公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N掄起$w，一招「旋風斬」的「旋風斬」當頭劈向$n的$l。",
      "$N沉腰坐馬，$w橫掃而出，「旋風斬」的「狂風掃葉」捲向$n的$l。",
      "$N反手一撩，$w由下而上削向$n的$l，正是「旋風斬」的「旋風斬」。"
    ],
    "parryMsgs": [
      "$n將$w橫在身前，以「旋風斬」的刀勢架開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "旋風斬",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「旋風斬」的絕招「旋風斬」，刀風直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "狂風掃葉",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「狂風掃葉」的絕招「旋風斬」，刀風直取$n的$l！{NOR}"
      }
    }
  },
  "star-glow-spell": {
    "name": "星輝術",
    "type": "special",
    "family": "arcane",
    "desc": "「星輝術」是法師公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "spells",
      "parry"
    ],
    "actions": [
      "$N掐訣念咒，一道靈光化作「星輝術」的「星輝術」，射向$n的$l。",
      "$N掌心凝光，使出「星輝術」的「星辰爆」，光華直取$n的$l。",
      "$N低聲吟誦，「星輝術」的「星輝術」破空擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n身前浮起一層光幕，以「星輝術」擋下這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "星輝術",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「星輝術」的絕招「星輝術」，靈光破空射向$n的$l！{NOR}"
      },
      "p2": {
        "name": "星辰爆",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「星辰爆」的絕招「星輝術」，靈光破空射向$n的$l！{NOR}"
      }
    }
  },
  "arcane-shield": {
    "name": "奧術護盾",
    "type": "special",
    "family": "arcane",
    "desc": "「奧術護盾」是法師公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "parry"
    ],
    "parryMsgs": [
      "$n使出「奧術護盾」，穩穩架開$N的來招。",
      "$n以「奧術護盾」的架勢一帶，將攻勢卸到一旁。"
    ]
  },
  "holy-smite": {
    "name": "聖光術",
    "type": "special",
    "family": "priest",
    "desc": "「聖光術」是牧師公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "staff",
      "parry"
    ],
    "actions": [
      "$N雙手握住$w，一招「聖光術」的「聖光術」當頭砸向$n的$l。",
      "$N一挺$w，直戳$n的$l，正是「聖光術」的「神聖震擊」。",
      "$N將$w掄圓了，「聖光術」的「聖光術」橫掃$n的$l。"
    ],
    "parryMsgs": [
      "$n將$w一轉，以「聖光術」的架勢撥開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "聖光術",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛烈一送，使出「聖光術」的絕招「聖光術」，直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "神聖震擊",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛烈一送，使出「神聖震擊」的絕招「聖光術」，直取$n的$l！{NOR}"
      }
    }
  },
  "dispel-evil": {
    "name": "驅邪聖言",
    "type": "special",
    "family": "priest",
    "desc": "「驅邪聖言」是牧師公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "parry"
    ],
    "parryMsgs": [
      "$n使出「驅邪聖言」，穩穩架開$N的來招。",
      "$n以「驅邪聖言」的架勢一帶，將攻勢卸到一旁。"
    ]
  },
  "night-dagger": {
    "name": "夜襲匕法",
    "type": "special",
    "family": "kok-thieves",
    "desc": "「夜襲匕法」是盜賊公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N掄起$w，一招「夜襲匕法」的「夜襲匕」當頭劈向$n的$l。",
      "$N沉腰坐馬，$w橫掃而出，「夜襲匕法」的「暗夜刺」捲向$n的$l。",
      "$N反手一撩，$w由下而上削向$n的$l，正是「夜襲匕法」的「夜襲匕」。"
    ],
    "parryMsgs": [
      "$n將$w橫在身前，以「夜襲匕法」的刀勢架開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "夜襲匕",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「夜襲匕法」的絕招「夜襲匕」，刀風直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "暗夜刺",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「夜襲匕法」的絕招「暗夜刺」，刀風直取$n的$l！{NOR}"
      }
    }
  },
  "night-step": {
    "name": "暗影步",
    "type": "special",
    "family": "kok-thieves",
    "desc": "「暗影步」是盜賊公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "dodge"
    ],
    "dodgeMsgs": [
      "$n腳步一錯，施展「暗影步」，身形已飄開數尺。",
      "$n身影一晃，以「暗影步」避開$N的攻勢。"
    ]
  },
  "holy-strike": {
    "name": "聖光打擊",
    "type": "special",
    "family": "temple",
    "desc": "「聖光打擊」是光明神殿一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "staff",
      "parry"
    ],
    "actions": [
      "$N雙手握住$w，一招「聖光打擊」的「聖光打擊」當頭砸向$n的$l。",
      "$N一挺$w，直戳$n的$l，正是「聖光打擊」的「神聖一擊」。",
      "$N將$w掄圓了，「聖光打擊」的「聖光打擊」橫掃$n的$l。"
    ],
    "parryMsgs": [
      "$n將$w一轉，以「聖光打擊」的架勢撥開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "聖光打擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛烈一送，使出「聖光打擊」的絕招「聖光打擊」，直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "神聖一擊",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛烈一送，使出「神聖一擊」的絕招「聖光打擊」，直取$n的$l！{NOR}"
      }
    }
  },
  "judgment-hammer": {
    "name": "審判之錘",
    "type": "special",
    "family": "temple",
    "desc": "「審判之錘」是光明神殿一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "staff",
      "parry"
    ],
    "actions": [
      "$N雙手握住$w，一招「審判之錘」的「審判之錘」當頭砸向$n的$l。",
      "$N一挺$w，直戳$n的$l，正是「審判之錘」的「天罰之錘」。",
      "$N將$w掄圓了，「審判之錘」的「審判之錘」橫掃$n的$l。"
    ],
    "parryMsgs": [
      "$n將$w一轉，以「審判之錘」的架勢撥開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "審判之錘",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛烈一送，使出「審判之錘」的絕招「審判之錘」，直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "天罰之錘",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛烈一送，使出「天罰之錘」的絕招「審判之錘」，直取$n的$l！{NOR}"
      }
    }
  },
  "shadow-dagger": {
    "name": "影匕",
    "type": "special",
    "family": "thieves",
    "desc": "「影匕」是盜賊公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N掄起$w，一招「影匕」的「影匕」當頭劈向$n的$l。",
      "$N沉腰坐馬，$w橫掃而出，「影匕」的「無聲刺」捲向$n的$l。",
      "$N反手一撩，$w由下而上削向$n的$l，正是「影匕」的「影匕」。"
    ],
    "parryMsgs": [
      "$n將$w橫在身前，以「影匕」的刀勢架開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "影匕",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「影匕」的絕招「影匕」，刀風直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "無聲刺",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「無聲刺」的絕招「影匕」，刀風直取$n的$l！{NOR}"
      }
    }
  },
  "shadow-step": {
    "name": "影遁",
    "type": "special",
    "family": "thieves",
    "desc": "「影遁」是盜賊公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "dodge"
    ],
    "dodgeMsgs": [
      "$n腳步一錯，施展「影遁」，身形已飄開數尺。",
      "$n身影一晃，以「影遁」避開$N的攻勢。"
    ]
  },
  "berserker-axe": {
    "name": "狂戰斧法",
    "type": "special",
    "family": "lost-warrior",
    "desc": "「狂戰斧法」是戰士公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N掄起$w，一招「狂戰斧法」的「狂戰斧」當頭劈向$n的$l。",
      "$N沉腰坐馬，$w橫掃而出，「狂戰斧法」的「斷岳斬」捲向$n的$l。",
      "$N反手一撩，$w由下而上削向$n的$l，正是「狂戰斧法」的「狂戰斧」。"
    ],
    "parryMsgs": [
      "$n將$w橫在身前，以「狂戰斧法」的刀勢架開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "狂戰斧",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「狂戰斧法」的絕招「狂戰斧」，刀風直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "斷岳斬",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「狂戰斧法」的絕招「斷岳斬」，刀風直取$n的$l！{NOR}"
      }
    }
  },
  "war-cry": {
    "name": "戰吼",
    "type": "special",
    "family": "lost-warrior",
    "desc": "「戰吼」是戰士公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "parry"
    ],
    "parryMsgs": [
      "$n使出「戰吼」，穩穩架開$N的來招。",
      "$n以「戰吼」的架勢一帶，將攻勢卸到一旁。"
    ]
  },
  "holy-knight-sword": {
    "name": "聖者之劍",
    "type": "special",
    "family": "lost-knight",
    "desc": "「聖者之劍」是騎士公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「聖者之劍」的「聖者之劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「聖者之劍」的「誓約斬」。",
      "$N低喝一聲，$w化作一片寒光，「聖者之劍」的「聖者之劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「聖者之劍」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "聖者之劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「聖者之劍」的絕招「聖者之劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "誓約斬",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「誓約斬」的絕招「聖者之劍」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "knight-shield-bash": {
    "name": "騎士盾擊",
    "type": "special",
    "family": "lost-knight",
    "desc": "「騎士盾擊」是騎士公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「騎士盾擊」的「騎士盾擊」，掌風拍向$n的$l。",
      "$N欺身而上，一招「騎士盾擊」的「聖盾衝撞」打向$n的$l。",
      "$N沉肩坐馬，「騎士盾擊」的「騎士盾擊」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「騎士盾擊」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "騎士盾擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「騎士盾擊」的絕招「騎士盾擊」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "聖盾衝撞",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「聖盾衝撞」的絕招「騎士盾擊」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "lost-spell": {
    "name": "失落法術",
    "type": "special",
    "family": "lost-arcane",
    "desc": "「失落法術」是法師公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "spells",
      "parry"
    ],
    "actions": [
      "$N掐訣念咒，一道靈光化作「失落法術」的「失落法術」，射向$n的$l。",
      "$N掌心凝光，使出「失落法術」的「星界爆」，光華直取$n的$l。",
      "$N低聲吟誦，「失落法術」的「失落法術」破空擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n身前浮起一層光幕，以「失落法術」擋下這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "失落法術",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「失落法術」的絕招「失落法術」，靈光破空射向$n的$l！{NOR}"
      },
      "p2": {
        "name": "星界爆",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「星界爆」的絕招「失落法術」，靈光破空射向$n的$l！{NOR}"
      }
    }
  },
  "arcane-ward": {
    "name": "奧術屏障",
    "type": "special",
    "family": "lost-arcane",
    "desc": "「奧術屏障」是法師公會一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "parry"
    ],
    "parryMsgs": [
      "$n使出「奧術屏障」，穩穩架開$N的來招。",
      "$n以「奧術屏障」的架勢一帶，將攻勢卸到一旁。"
    ]
  },
  "fengshan-jianfa": {
    "name": "封山劍法",
    "type": "special",
    "family": "fengshan",
    "desc": "「封山劍法」是封山劍派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「封山劍法」的「封山劍法」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「封山劍法」的「玄蘇劍氣」。",
      "$N低喝一聲，$w化作一片寒光，「封山劍法」的「封山劍法」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「封山劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "封山劍法",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「封山劍法」的絕招「封山劍法」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "玄蘇劍氣",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「玄蘇劍氣」的絕招「封山劍法」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "liujia-quan": {
    "name": "柳家拳",
    "type": "special",
    "family": "fengshan",
    "desc": "「柳家拳」是封山劍派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「柳家拳」的「柳家拳」，掌風拍向$n的$l。",
      "$N欺身而上，一招「柳家拳」的「封山拳」打向$n的$l。",
      "$N沉肩坐馬，「柳家拳」的「柳家拳」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「柳家拳」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "柳家拳",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「柳家拳」的絕招「柳家拳」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "封山拳",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「封山拳」的絕招「柳家拳」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "yufa-talisman": {
    "name": "御法符籙",
    "type": "special",
    "family": "yufa",
    "desc": "「御法符籙」是御法宗一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "spells",
      "parry"
    ],
    "actions": [
      "$N掐訣念咒，一道靈光化作「御法符籙」的「御法符」，射向$n的$l。",
      "$N掌心凝光，使出「御法符籙」的「五雷符」，光華直取$n的$l。",
      "$N低聲吟誦，「御法符籙」的「御法符」破空擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n身前浮起一層光幕，以「御法符籙」擋下這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "御法符",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「御法符籙」的絕招「御法符」，靈光破空射向$n的$l！{NOR}"
      },
      "p2": {
        "name": "五雷符",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「御法符籙」的絕招「五雷符」，靈光破空射向$n的$l！{NOR}"
      }
    }
  },
  "yufa-jianfa": {
    "name": "御法劍法",
    "type": "special",
    "family": "yufa",
    "desc": "「御法劍法」是御法宗一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「御法劍法」的「御法劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「御法劍法」的「桃木劍訣」。",
      "$N低喝一聲，$w化作一片寒光，「御法劍法」的「御法劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「御法劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "御法劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「御法劍法」的絕招「御法劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "桃木劍訣",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「御法劍法」的絕招「桃木劍訣」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "baixiang-zhang": {
    "name": "白象般若掌",
    "type": "special",
    "family": "baixiang",
    "desc": "「白象般若掌」是白象寺一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「白象般若掌」的「白象掌」，掌風拍向$n的$l。",
      "$N欺身而上，一招「白象般若掌」的「般若掌」打向$n的$l。",
      "$N沉肩坐馬，「白象般若掌」的「白象掌」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「白象般若掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "白象掌",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「白象般若掌」的絕招「白象掌」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "般若掌",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「白象般若掌」的絕招「般若掌」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "chanzhang-fumo": {
    "name": "禪杖伏魔",
    "type": "special",
    "family": "baixiang",
    "desc": "「禪杖伏魔」是白象寺一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "staff",
      "parry"
    ],
    "actions": [
      "$N雙手握住$w，一招「禪杖伏魔」的「禪杖伏魔」當頭砸向$n的$l。",
      "$N一挺$w，直戳$n的$l，正是「禪杖伏魔」的「金剛杵」。",
      "$N將$w掄圓了，「禪杖伏魔」的「禪杖伏魔」橫掃$n的$l。"
    ],
    "parryMsgs": [
      "$n將$w一轉，以「禪杖伏魔」的架勢撥開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "禪杖伏魔",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛烈一送，使出「禪杖伏魔」的絕招「禪杖伏魔」，直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "金剛杵",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛烈一送，使出「金剛杵」的絕招「禪杖伏魔」，直取$n的$l！{NOR}"
      }
    }
  },
  "tianchao-qiang": {
    "name": "天朝槍法",
    "type": "special",
    "family": "tianchao",
    "desc": "「天朝槍法」是天朝禁衛一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "staff",
      "parry"
    ],
    "actions": [
      "$N雙手握住$w，一招「天朝槍法」的「天朝槍」當頭砸向$n的$l。",
      "$N一挺$w，直戳$n的$l，正是「天朝槍法」的「破陣槍」。",
      "$N將$w掄圓了，「天朝槍法」的「天朝槍」橫掃$n的$l。"
    ],
    "parryMsgs": [
      "$n將$w一轉，以「天朝槍法」的架勢撥開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "天朝槍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛烈一送，使出「天朝槍法」的絕招「天朝槍」，直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "破陣槍",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛烈一送，使出「天朝槍法」的絕招「破陣槍」，直取$n的$l！{NOR}"
      }
    }
  },
  "tianchao-jian": {
    "name": "天朝劍法",
    "type": "special",
    "family": "tianchao",
    "desc": "「天朝劍法」是天朝禁衛一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「天朝劍法」的「天朝劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「天朝劍法」的「禁衛劍」。",
      "$N低喝一聲，$w化作一片寒光，「天朝劍法」的「天朝劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「天朝劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "天朝劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「天朝劍法」的絕招「天朝劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "禁衛劍",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「天朝劍法」的絕招「禁衛劍」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "xueting-daofa": {
    "name": "雪亭刀法",
    "type": "special",
    "family": "xueting",
    "desc": "「雪亭刀法」是雪亭鏢局一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N掄起$w，一招「雪亭刀法」的「雪亭刀」當頭劈向$n的$l。",
      "$N沉腰坐馬，$w橫掃而出，「雪亭刀法」的「風雪斬」捲向$n的$l。",
      "$N反手一撩，$w由下而上削向$n的$l，正是「雪亭刀法」的「雪亭刀」。"
    ],
    "parryMsgs": [
      "$n將$w橫在身前，以「雪亭刀法」的刀勢架開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "雪亭刀",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「雪亭刀法」的絕招「雪亭刀」，刀風直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "風雪斬",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「雪亭刀法」的絕招「風雪斬」，刀風直取$n的$l！{NOR}"
      }
    }
  },
  "xueting-quan": {
    "name": "雪亭拳",
    "type": "special",
    "family": "xueting",
    "desc": "「雪亭拳」是雪亭鏢局一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「雪亭拳」的「雪亭拳」，掌風拍向$n的$l。",
      "$N欺身而上，一招「雪亭拳」的「寒梅拳」打向$n的$l。",
      "$N沉肩坐馬，「雪亭拳」的「雪亭拳」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「雪亭拳」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "雪亭拳",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「雪亭拳」的絕招「雪亭拳」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "寒梅拳",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「寒梅拳」的絕招「雪亭拳」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "tianjian-jianfa": {
    "name": "天劍劍法",
    "type": "special",
    "family": "tianjian",
    "desc": "「天劍劍法」是天劍派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「天劍劍法」的「天劍劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「天劍劍法」的「天外飛劍」。",
      "$N低喝一聲，$w化作一片寒光，「天劍劍法」的「天劍劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「天劍劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "天劍劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「天劍劍法」的絕招「天劍劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "天外飛劍",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「天劍劍法」的絕招「天外飛劍」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "tianjian-zhi": {
    "name": "天劍指",
    "type": "special",
    "family": "tianjian",
    "desc": "「天劍指」是天劍派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「天劍指」的「天劍指」，掌風拍向$n的$l。",
      "$N欺身而上，一招「天劍指」的「劍氣指」打向$n的$l。",
      "$N沉肩坐馬，「天劍指」的「天劍指」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「天劍指」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "天劍指",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「天劍指」的絕招「天劍指」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "劍氣指",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「劍氣指」的絕招「天劍指」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "yongchun-quan": {
    "name": "詠春拳",
    "type": "special",
    "family": "jiangjin",
    "desc": "「詠春拳」是江津武館一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「詠春拳」的「詠春拳」，掌風拍向$n的$l。",
      "$N欺身而上，一招「詠春拳」的「日字衝拳」打向$n的$l。",
      "$N沉肩坐馬，「詠春拳」的「詠春拳」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「詠春拳」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "詠春拳",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「詠春拳」的絕招「詠春拳」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "日字衝拳",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「日字衝拳」的絕招「詠春拳」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "muren-zhuang": {
    "name": "木人樁法",
    "type": "special",
    "family": "jiangjin",
    "desc": "「木人樁法」是江津武館一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「木人樁法」的「木人樁」，掌風拍向$n的$l。",
      "$N欺身而上，一招「木人樁法」的「連環樁」打向$n的$l。",
      "$N沉肩坐馬，「木人樁法」的「木人樁」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「木人樁法」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "木人樁",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「木人樁法」的絕招「木人樁」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "連環樁",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「木人樁法」的絕招「連環樁」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "tianmo-qin": {
    "name": "天魔琴音",
    "type": "special",
    "family": "tianmo",
    "desc": "「天魔琴音」是魔界一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "spells",
      "parry"
    ],
    "actions": [
      "$N掐訣念咒，一道靈光化作「天魔琴音」的「天魔琴音」，射向$n的$l。",
      "$N掌心凝光，使出「天魔琴音」的「魔音穿腦」，光華直取$n的$l。",
      "$N低聲吟誦，「天魔琴音」的「天魔琴音」破空擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n身前浮起一層光幕，以「天魔琴音」擋下這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "天魔琴音",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「天魔琴音」的絕招「天魔琴音」，靈光破空射向$n的$l！{NOR}"
      },
      "p2": {
        "name": "魔音穿腦",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「魔音穿腦」的絕招「天魔琴音」，靈光破空射向$n的$l！{NOR}"
      }
    }
  },
  "baiwugou-zhang": {
    "name": "白無垢掌",
    "type": "special",
    "family": "tianmo",
    "desc": "「白無垢掌」是魔界一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「白無垢掌」的「白無垢掌」，掌風拍向$n的$l。",
      "$N欺身而上，一招「白無垢掌」的「素心掌」打向$n的$l。",
      "$N沉肩坐馬，「白無垢掌」的「白無垢掌」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「白無垢掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "白無垢掌",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「白無垢掌」的絕招「白無垢掌」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "素心掌",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「素心掌」的絕招「白無垢掌」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "shenyu-jianfa": {
    "name": "神諭劍法",
    "type": "special",
    "family": "shenzu",
    "desc": "「神諭劍法」是天外神族一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「神諭劍法」的「神諭劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「神諭劍法」的「天啟劍」。",
      "$N低喝一聲，$w化作一片寒光，「神諭劍法」的「神諭劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「神諭劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "神諭劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「神諭劍法」的絕招「神諭劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "天啟劍",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「神諭劍法」的絕招「天啟劍」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "jingtian-zhang": {
    "name": "驚天動地第一掌",
    "type": "special",
    "family": "shenzu",
    "desc": "「驚天動地第一掌」是天外神族一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「驚天動地第一掌」的「驚天掌」，掌風拍向$n的$l。",
      "$N欺身而上，一招「驚天動地第一掌」的「動地掌」打向$n的$l。",
      "$N沉肩坐馬，「驚天動地第一掌」的「驚天掌」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「驚天動地第一掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "驚天掌",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「驚天動地第一掌」的絕招「驚天掌」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "動地掌",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「驚天動地第一掌」的絕招「動地掌」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "fodu-tianzhi": {
    "name": "佛渡天指",
    "type": "special",
    "family": "fomen",
    "desc": "「佛渡天指」是佛門一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「佛渡天指」的「佛渡指」，掌風拍向$n的$l。",
      "$N欺身而上，一招「佛渡天指」的「天指渡厄」打向$n的$l。",
      "$N沉肩坐馬，「佛渡天指」的「佛渡指」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「佛渡天指」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "佛渡指",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「佛渡天指」的絕招「佛渡指」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "天指渡厄",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「佛渡天指」的絕招「天指渡厄」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "banruo-chan": {
    "name": "般若懺",
    "type": "special",
    "family": "fomen",
    "desc": "「般若懺」是佛門一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「般若懺」的「般若懺」，掌風拍向$n的$l。",
      "$N欺身而上，一招「般若懺」的「懺罪掌」打向$n的$l。",
      "$N沉肩坐馬，「般若懺」的「般若懺」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「般若懺」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "般若懺",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「般若懺」的絕招「般若懺」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "懺罪掌",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「懺罪掌」的絕招「般若懺」，掌風如浪拍向$n的$l！{NOR}"
      }
    }
  },
  "baihong-jianfa": {
    "name": "白虹劍法",
    "type": "special",
    "family": "xuanzong",
    "desc": "「白虹劍法」是玄宗一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「白虹劍法」的「白虹劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「白虹劍法」的「白虹貫日」。",
      "$N低喝一聲，$w化作一片寒光，「白虹劍法」的「白虹劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「白虹劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "白虹劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「白虹劍法」的絕招「白虹劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "白虹貫日",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「白虹劍法」的絕招「白虹貫日」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "tiangang-fushen": {
    "name": "天罡伏神陣",
    "type": "special",
    "family": "xuanzong",
    "desc": "「天罡伏神陣」是玄宗一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "parry"
    ],
    "parryMsgs": [
      "$n使出「天罡伏神陣」，穩穩架開$N的來招。",
      "$n以「天罡伏神陣」的架勢一帶，將攻勢卸到一旁。"
    ]
  },
  "duanyue-daofa": {
    "name": "斷岳刀法",
    "type": "special",
    "family": "daozong",
    "desc": "「斷岳刀法」是刀宗一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N掄起$w，一招「斷岳刀法」的「斷岳刀」當頭劈向$n的$l。",
      "$N沉腰坐馬，$w橫掃而出，「斷岳刀法」的「開山斬」捲向$n的$l。",
      "$N反手一撩，$w由下而上削向$n的$l，正是「斷岳刀法」的「斷岳刀」。"
    ],
    "parryMsgs": [
      "$n將$w橫在身前，以「斷岳刀法」的刀勢架開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "斷岳刀",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「斷岳刀法」的絕招「斷岳刀」，刀風直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "開山斬",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「斷岳刀法」的絕招「開山斬」，刀風直取$n的$l！{NOR}"
      }
    }
  },
  "wuxiao-daoyi": {
    "name": "無鞘刀意",
    "type": "special",
    "family": "daozong",
    "desc": "「無鞘刀意」是刀宗一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N掄起$w，一招「無鞘刀意」的「無鞘刀」當頭劈向$n的$l。",
      "$N沉腰坐馬，$w橫掃而出，「無鞘刀意」的「刀意縱橫」捲向$n的$l。",
      "$N反手一撩，$w由下而上削向$n的$l，正是「無鞘刀意」的「無鞘刀」。"
    ],
    "parryMsgs": [
      "$n將$w橫在身前，以「無鞘刀意」的刀勢架開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "無鞘刀",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「無鞘刀意」的絕招「無鞘刀」，刀風直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "刀意縱橫",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「無鞘刀意」的絕招「刀意縱橫」，刀風直取$n的$l！{NOR}"
      }
    }
  },
  "zihua-jianfa": {
    "name": "紫華劍法",
    "type": "special",
    "family": "sanren",
    "desc": "「紫華劍法」是苦境散人一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「紫華劍法」的「紫華劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「紫華劍法」的「紫氣東來」。",
      "$N低喝一聲，$w化作一片寒光，「紫華劍法」的「紫華劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「紫華劍法」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "紫華劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「紫華劍法」的絕招「紫華劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "紫氣東來",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「紫華劍法」的絕招「紫氣東來」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "longqi-jian": {
    "name": "龍氣劍",
    "type": "special",
    "family": "sanren",
    "desc": "「龍氣劍」是苦境散人一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「龍氣劍」的「龍氣劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「龍氣劍」的「龍吟九霄」。",
      "$N低喝一聲，$w化作一片寒光，「龍氣劍」的「龍氣劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「龍氣劍」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "龍氣劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「龍氣劍」的絕招「龍氣劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "龍吟九霄",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「龍吟九霄」的絕招「龍氣劍」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "zhuhuang-daofa": {
    "name": "朱皇刀法",
    "type": "special",
    "family": "yidu",
    "desc": "「朱皇刀法」是異度魔界一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N掄起$w，一招「朱皇刀法」的「朱皇刀」當頭劈向$n的$l。",
      "$N沉腰坐馬，$w橫掃而出，「朱皇刀法」的「赤焰斬」捲向$n的$l。",
      "$N反手一撩，$w由下而上削向$n的$l，正是「朱皇刀法」的「朱皇刀」。"
    ],
    "parryMsgs": [
      "$n將$w橫在身前，以「朱皇刀法」的刀勢架開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "朱皇刀",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「朱皇刀法」的絕招「朱皇刀」，刀風直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "赤焰斬",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「朱皇刀法」的絕招「赤焰斬」，刀風直取$n的$l！{NOR}"
      }
    }
  },
  "yidu-moyan": {
    "name": "異度魔焰",
    "type": "special",
    "family": "yidu",
    "desc": "「異度魔焰」是異度魔界一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "spells",
      "parry"
    ],
    "actions": [
      "$N掐訣念咒，一道靈光化作「異度魔焰」的「魔焰」，射向$n的$l。",
      "$N掌心凝光，使出「異度魔焰」的「異度焚天」，光華直取$n的$l。",
      "$N低聲吟誦，「異度魔焰」的「魔焰」破空擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n身前浮起一層光幕，以「異度魔焰」擋下這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "魔焰",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「異度魔焰」的絕招「魔焰」，靈光破空射向$n的$l！{NOR}"
      },
      "p2": {
        "name": "異度焚天",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N掐訣引氣，指尖光華大盛，使出「異度魔焰」的絕招「異度焚天」，靈光破空射向$n的$l！{NOR}"
      }
    }
  },
  "shushan-yujian": {
    "name": "蜀山御劍術",
    "type": "special",
    "family": "shushan",
    "desc": "「蜀山御劍術」是蜀山派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「蜀山御劍術」的「御劍術」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「蜀山御劍術」的「萬劍歸宗」。",
      "$N低喝一聲，$w化作一片寒光，「蜀山御劍術」的「御劍術」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「蜀山御劍術」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "御劍術",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「蜀山御劍術」的絕招「御劍術」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "萬劍歸宗",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「蜀山御劍術」的絕招「萬劍歸宗」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "xianfeng-yunti": {
    "name": "仙風雲體",
    "type": "special",
    "family": "shushan",
    "desc": "「仙風雲體」是蜀山派一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "dodge"
    ],
    "dodgeMsgs": [
      "$n腳步一錯，施展「仙風雲體」，身形已飄開數尺。",
      "$n身影一晃，以「仙風雲體」避開$N的攻勢。"
    ]
  },
  "penglai-xianjian": {
    "name": "蓬萊仙劍",
    "type": "special",
    "family": "penglai",
    "desc": "「蓬萊仙劍」是蓬萊仙島一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「蓬萊仙劍」的「蓬萊劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「蓬萊仙劍」的「仙劍飛鴻」。",
      "$N低喝一聲，$w化作一片寒光，「蓬萊仙劍」的「蓬萊劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「蓬萊仙劍」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "蓬萊劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「蓬萊仙劍」的絕招「蓬萊劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "仙劍飛鴻",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「蓬萊仙劍」的絕招「仙劍飛鴻」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "penglai-step": {
    "name": "蓬萊仙步",
    "type": "special",
    "family": "penglai",
    "desc": "「蓬萊仙步」是蓬萊仙島一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "dodge"
    ],
    "dodgeMsgs": [
      "$n腳步一錯，施展「蓬萊仙步」，身形已飄開數尺。",
      "$n身影一晃，以「蓬萊仙步」避開$N的攻勢。"
    ]
  },
  "rujian": {
    "name": "儒劍",
    "type": "special",
    "family": "rumen",
    "desc": "「儒劍」是儒門一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「儒劍」的「儒劍」，劍光直取$n的$l。",
      "$N腳踏偏步，$w斜斜挑向$n的$l，正是「儒劍」的「浩然劍氣」。",
      "$N低喝一聲，$w化作一片寒光，「儒劍」的「儒劍」罩向$n的$l。"
    ],
    "parryMsgs": [
      "$n手中$w一橫，以「儒劍」的架勢卸開這一擊。"
    ],
    "performs": {
      "p1": {
        "name": "儒劍",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N手中$w一揚，使出「儒劍」的絕招「儒劍」，凌厲劍氣直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "浩然劍氣",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N手中$w一揚，使出「浩然劍氣」的絕招「儒劍」，凌厲劍氣直取$n的$l！{NOR}"
      }
    }
  },
  "tianyi-wufeng": {
    "name": "天衣無縫",
    "type": "special",
    "family": "rumen",
    "desc": "「天衣無縫」是儒門一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "dodge"
    ],
    "dodgeMsgs": [
      "$n腳步一錯，施展「天衣無縫」，身形已飄開數尺。",
      "$n身影一晃，以「天衣無縫」避開$N的攻勢。"
    ]
  },
  "huangying-step": {
    "name": "皇影幻步",
    "type": "special",
    "family": "huangji",
    "desc": "「皇影幻步」是皇極門一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "dodge"
    ],
    "dodgeMsgs": [
      "$n腳步一錯，施展「皇影幻步」，身形已飄開數尺。",
      "$n身影一晃，以「皇影幻步」避開$N的攻勢。"
    ]
  },
  "huangji-daofa": {
    "name": "皇極刀法",
    "type": "special",
    "family": "huangji",
    "desc": "「皇極刀法」是皇極門一脈相傳的特殊功夫，講究內外相合、招隨意轉。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N掄起$w，一招「皇極刀法」的「皇極刀」當頭劈向$n的$l。",
      "$N沉腰坐馬，$w橫掃而出，「皇極刀法」的「皇極斬」捲向$n的$l。",
      "$N反手一撩，$w由下而上削向$n的$l，正是「皇極刀法」的「皇極刀」。"
    ],
    "parryMsgs": [
      "$n將$w橫在身前，以「皇極刀法」的刀勢架開攻勢。"
    ],
    "performs": {
      "p1": {
        "name": "皇極刀",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 40,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「皇極刀法」的絕招「皇極刀」，刀風直取$n的$l！{NOR}"
      },
      "p2": {
        "name": "皇極斬",
        "kind": "damage",
        "mult": 2.3,
        "cost": 50,
        "minLevel": 60,
        "msg": "{HIY}$N雙手握緊$w，猛地劈落，使出「皇極刀法」的絕招「皇極斬」，刀風直取$n的$l！{NOR}"
      }
    }
  }
};

export const MASTER_ARTS = {
  "capital/knight-senior": [
    "starlight-sword",
    "knight-lance",
    "knight-step"
  ],
  "capital/mage-senior": [
    "star-thunder",
    "void-step"
  ],
  "mountains/taiyi-senior": [
    "flying-sword",
    "taiyi-blade",
    "shrink-earth"
  ],
  "mountains/liuyun-senior": [
    "liuyun-palm",
    "cloud-whip",
    "cloud-step"
  ],
  "w-xiake/xiao-longnv": [
    "yunv-suxin-jian",
    "yufeng-zhen"
  ],
  "w-xiake/wuyazi": [
    "beiming-shengong",
    "lingbo-weibu",
    "tianshan-zhemei",
    "tianshan-liuyang"
  ],
  "w-xiake/zhang-wuji": [
    "jiuyang-shengong",
    "qiankun-danuoyi",
    "shenghuo-ling",
    "taiji-jian",
    "qishang-quan"
  ],
  "w-xiake/hong-qigong": [
    "xianglong-zhang",
    "dagou-bang"
  ],
  "w-xiake/huang-yaoshi": [
    "luoying-zhang",
    "tanzhi-shentong",
    "yuxiao-jianfa"
  ],
  "w-xiake/tianshan-tonglao": [
    "shengsi-fu",
    "tianshan-zhemei",
    "tianshan-liuyang"
  ],
  "w-xiake/he-tieshou": [
    "wudu-shenzhang",
    "xiewei-bianfa"
  ],
  "w-xiake/chengguan": [
    "yizhi-chan",
    "banruo-zhang"
  ],
  "w-xiake/qiu-chuji": [
    "quanzhen-jianfa",
    "tiangang-beidou"
  ],
  "w-xiuzhen/wang-chongyang": [
    "quanzhen-jianfa",
    "tiangang-beidou"
  ],
  "w-xiuzhen/zhang-sanfeng": [
    "taiji-quan",
    "taiji-jian"
  ],
  "w-xiuzhen/sweeping-monk": [
    "xisui-jing",
    "wuxing-qiqiang",
    "yizhi-chan"
  ],
  "w-xiuzhen/shushan-master": [
    "shushan-yujian",
    "xianfeng-yunti"
  ],
  "w-xiuzhen/book-immortal": [
    "penglai-xianjian",
    "penglai-step"
  ],
  "w-jianghu/ning-zhongze": [
    "ningshi-yijian",
    "yunv-jian-19",
    "huashan-jianfa"
  ],
  "w-jianghu/renying": [
    "riyue-jianfa",
    "qingxin-pu"
  ],
  "w-jianghu/mo-da": [
    "xiaoxiang-jian",
    "hengshan-wushen-jian"
  ],
  "w-jianghu/dingxian": [
    "hengshan-jianfa",
    "tianxiang-duanxu"
  ],
  "w-jianghu/tianmen": [
    "taishan-jianfa",
    "daizong-ruhe"
  ],
  "w-jianghu/songshan-master": [
    "dayinyang-shou",
    "songshan-jianfa"
  ],
  "w-jianghu/qingcheng-master": [
    "songfeng-jianfa",
    "cuixin-zhang"
  ],
  "w-fengyun/tianxia-senior": [
    "tianshuang-quan",
    "shuanghan-zhang"
  ],
  "w-fengyun/wushuang-master": [
    "wushuang-jianfa",
    "wushuang-step"
  ],
  "w-fengyun/porter": [
    "jinshi-zhang",
    "jinshi-daofa"
  ],
  "w-fengyun/wu-ming": [
    "zhonghua-force",
    "wanjian-guizong",
    "moming-jianfa"
  ],
  "w-fengyun/jue-wushen": [
    "bumie-jinshen",
    "wushen-juegong",
    "juexin-jianfa"
  ],
  "w-fengyun/di-shitian": [
    "shengxin-jue",
    "tianji-jianfa",
    "pojun-jianfa"
  ],
  "w-fengyun/xiongba": [
    "sanfen-guiyuan",
    "paiyun-zhang",
    "tianshuang-quan",
    "fengshen-tui"
  ],
  "w-fengyun/jian-sheng": [
    "shengling-jianfa",
    "wushuang-jianfa"
  ],
  "w-kok/guts": [
    "kuangzhan-jianfa",
    "xuanfeng-zhan"
  ],
  "w-kok/arcane-master": [
    "star-glow-spell",
    "arcane-shield"
  ],
  "w-kok/priest-master": [
    "holy-smite",
    "dispel-evil"
  ],
  "w-kok/thief-master": [
    "night-dagger",
    "night-step"
  ],
  "w-lost/bell-ringer": [
    "holy-strike",
    "judgment-hammer"
  ],
  "w-lost/thief-master": [
    "shadow-dagger",
    "shadow-step"
  ],
  "w-lost/rotar": [
    "berserker-axe",
    "war-cry"
  ],
  "w-lost/louie": [
    "holy-knight-sword",
    "knight-shield-bash"
  ],
  "w-lost/chronicler": [
    "lost-spell",
    "arcane-ward"
  ],
  "w-eastern/liuh": [
    "fengshan-jianfa",
    "liujia-quan"
  ],
  "w-dream/craftsman": [
    "yufa-talisman",
    "yufa-jianfa"
  ],
  "w-eastern/monk": [
    "baixiang-zhang",
    "chanzhang-fumo"
  ],
  "w-eastern/sage": [
    "tianchao-qiang",
    "tianchao-jian"
  ],
  "w-eastern/xueting-master": [
    "xueting-daofa",
    "xueting-quan"
  ],
  "w-dream/maid": [
    "tianjian-jianfa",
    "tianjian-zhi"
  ],
  "w-dream/huangji-master": [
    "huangji-fist",
    "huangying-step",
    "huangji-daofa"
  ],
  "w-dream/cat": [
    "yongchun-quan",
    "muren-zhuang"
  ],
  "w-pili/cang": [
    "baihong-jianfa",
    "tiangang-fushen"
  ],
  "w-pili/daozong-master": [
    "duanyue-daofa",
    "wuxiao-daoyi"
  ],
  "w-pili/su-huanzhen": [
    "zihua-jianfa",
    "longqi-jian"
  ],
  "w-pili/zhuwen-cangri": [
    "zhuhuang-daofa",
    "yidu-moyan"
  ],
  "w-pili/bai-wugou": [
    "tianmo-qin",
    "baiwugou-zhang"
  ],
  "w-pili/tianji": [
    "shenyu-jianfa",
    "jingtian-zhang"
  ],
  "w-pili/laofo": [
    "fodu-tianzhi",
    "banruo-chan"
  ],
  "w-pili/yu-lijing": [
    "rujian",
    "tianyi-wufeng"
  ]
};

applyPerformRenames(SECT_ARTS, PERFORM_PATCHES['sect-arts']);

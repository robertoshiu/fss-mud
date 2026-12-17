// 78 門派擴充資料（第二輪）：7 個既有模擬玩家門派轉正＋15 個新門派，以及新增 16 團模擬玩家。
// 本檔只放資料；由 sects.js 併入 SECT_FAMILIES／SECT_MASTERS／RANK2_PLAN／arts，
// sect-gear.js 併入 SECT_GEAR／SIM_GEAR，sect-items.js 併入 SECT_ITEMS，sims.js 併入 SIM_SECTS。
// 所有新門派師父、武功、物品、裝備與模擬玩家名稱皆避開既有名稱（含互為包含）。
export const EXTRA_SECT_FAMILIES = {
  "ap-knights": {
    "name": "AP 騎士團",
    "world": "星團",
    "force": "ap-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "capital/plaza"
  },
  "fillmore-knights": {
    "name": "費摩爾騎士團",
    "world": "星團",
    "force": "fillmore-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "capital/knight-hall"
  },
  "norton-paladins": {
    "name": "諾頓聖騎士團",
    "world": "東方故事",
    "force": "norton-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-eastern/ferry"
  },
  "xueyin-villa": {
    "name": "雪吟莊",
    "world": "東方故事",
    "force": "xueyin-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-eastern/entry"
  },
  "juedao": {
    "name": "絕刀盟",
    "world": "異想世界",
    "force": "juedao-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-dream/plaza"
  },
  "fuwei": {
    "name": "福威鏢局",
    "world": "再戰江湖",
    "force": "fuwei-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-jianghu/plaza"
  },
  "meizhuang": {
    "name": "江南梅莊",
    "world": "再戰江湖",
    "force": "meizhuang-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-jianghu/inn"
  },
  "murong": {
    "name": "慕容世家",
    "world": "俠客古道",
    "force": "murong-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-xiake/east-street"
  },
  "baijian": {
    "name": "拜劍山莊",
    "world": "風雲城",
    "force": "baijian-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-fengyun/stands",
    "alignment": "正派"
  },
  "jinqian": {
    "name": "金錢幫",
    "world": "風雲城",
    "force": "jinqian-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-fengyun/tea-pavilion",
    "alignment": "反派"
  },
  "elf-rangers": {
    "name": "精靈遊俠團",
    "world": "坦格拉美亞",
    "force": "elf-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-kok/redstone-gate"
  },
  "necro-council": {
    "name": "死靈議會",
    "world": "坦格拉美亞",
    "force": "necro-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-kok/tavern"
  },
  "shadow-council": {
    "name": "暗影議會",
    "world": "失落的國度",
    "force": "shadow-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-lost/entry"
  },
  "kunlun": {
    "name": "崑崙派",
    "world": "金庸修真錄",
    "force": "kunlun-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-xiuzhen/wumiao"
  },
  "tiandu": {
    "name": "天都",
    "world": "苦境武林",
    "force": "tiandu-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-pili/sect-square"
  },
  "emei": {
    "name": "峨嵋派",
    "world": "俠客古道",
    "force": "emei-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-xiake/teahouse"
  },
  "kongtong": {
    "name": "崆峒派",
    "world": "俠客古道",
    "force": "kongtong-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-xiake/main-street"
  },
  "baituo": {
    "name": "白駝山",
    "world": "俠客古道",
    "force": "nilian-jiuyin",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-xiake/villa-gate"
  },
  "xingxiu": {
    "name": "星宿派",
    "world": "俠客古道",
    "force": "huagong-dafa",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-xiake/west-gate"
  },
  "shenlong": {
    "name": "神龍教",
    "world": "俠客古道",
    "force": "shenlong-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-xiake/ferry"
  },
  "dali": {
    "name": "大理段氏",
    "world": "俠客古道",
    "force": "dali-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-xiake/dali-city"
  },
  "xueshan": {
    "name": "雪山派",
    "world": "俠客古道",
    "force": "xueshan-force",
    "ranks": [
      "入門弟子",
      "外門弟子",
      "內門弟子",
      "親傳弟子",
      "本門長老",
      "掌門"
    ],
    "home": "w-xiake/escort"
  }
};
export const EXTRA_FAMILY_DESC = {
  "ap-knights": "星團新崛起的騎士團，以星環聖劍與聖盾裁決斬聞名，團員多為受過正規劍術訓練的年輕騎士，在王都一帶維護行旅與商道的安全。",
  "fillmore-knights": "星團歷史悠久的騎士團，以鐵壁般的守勢與王室守護斬著稱，團員多在王都騎士團本部受訓，重視盾陣與長途行軍。",
  "norton-paladins": "東方故事中歷史最悠久的聖騎士團，以聖光槍術與聖殿守護陣聞名；團員在雪亭鎮一帶巡守，護送旅人穿越天朝邊境。",
  "xueyin-villa": "坐落於東方故事雪嶺上的名門，莊中弟子多習雪吟寒梅劍與冰心雪舞劍，劍勢清冷孤高，與天邪殿的舊怨更是江湖皆知。",
  "juedao": "異想世界裡以刀立盟的門派，盟中好手多習絕刀斷魂斬與絕刀盟血刀，刀法狠辣凌厲，與天劍派分庭抗禮。",
  "fuwei": "再戰江湖中名聲響亮的鏢局，以威遠鏢刀與福威斷魂刀護送商旅；鏢師重信義、講規矩，門中弟子多兼習江湖閱歷與刀法。",
  "meizhuang": "再戰江湖臨安城外的風雅劍派，莊中遍植寒梅，弟子習梅莊寒梅劍與江南暗香劍，劍意清雅卻暗藏殺機。",
  "murong": "姑蘇慕容世家以「以彼之道，還施彼身」名動俠客古道，家傳慕容斗轉劍與姑蘇慕容劍，藏書極豐，對天下武學皆有涉獵。",
  "baijian": "風雲城隱於山嵐中的劍道山莊，莊中弟子以拜劍問天訣與山莊無情劍修行，相信劍道貴在專一，不按世俗正邪自居。",
  "jinqian": "風雲城裡勢力遍布酒肆茶樓的幫派，幫眾以金錢通神刀與富貴逼人刀聞名，行事講究買賣與人情，自有一套江湖規矩。",
  "elf-rangers": "坦格拉美亞古老森林的精靈所組成的遊俠團，以精靈林間劍與精靈星月劍守護林道；他們行動輕捷，擅長借地形周旋。",
  "necro-council": "坦格拉美亞地下勢力中最神祕的議會，成員鑽研死靈白骨咒與冥府低語咒，在綠色矮人酒吧的暗室裡交換禁忌知識。",
  "shadow-council": "失落的國度中行走於陰影裡的刺客議會，成員以暗影潛行刃與影議會奪魂刃執行不可告人的契約，行蹤飄忽。",
  "kunlun": "金庸修真錄中的玄門劍派，以崑崙玉虛劍與兩儀崑崙劍著稱，門人常於崑崙鏡旁靜修，參悟兩儀化生之理。",
  "tiandu": "苦境武林中的武君勢力，以天都武君劍與天都審判劍威震一方；門人行事自有法度，強調以武止戈、以戰立威。",
  "emei": "俠客古道名門正派，金頂佛光與峨嵋劍法並稱於世；門人多為清修女尼，劍法輕靈綿密，卻又凜然不可侵犯。",
  "kongtong": "俠客古道西北名門，以七傷拳與崆峒伏虎拳威震江湖；門風質樸剛健，弟子多著粗布拳套，重在硬功與內勁。",
  "baituo": "西域白駝山的歐陽世家，以蛤蟆功與靈蛇杖法名震江湖；莊中弟子行事亦正亦邪，用毒與奇門功夫皆為一絕。",
  "xingxiu": "俠客古道中行事詭譎的星宿派，以化功大法、星宿腐屍掌與星宿三陰爪令人忌憚；門人善使毒功與暗器，內鬥亦盛。",
  "shenlong": "俠客古道中盤踞海島的神祕教派，以神龍三式掌與化骨綿掌著稱；教中層級森嚴，青龍使、白龍使各掌一方。",
  "dali": "俠客古道中大理國的皇族武學世家，以一陽指與六脈神劍名震天南；段氏子弟多溫文守禮，卻也有護國濟世的俠義心腸。",
  "xueshan": "俠客古道中遠居西域雪山的劍派，以雪山寒梅劍與雪嶺孤鴻劍聞名；門人性格剛烈，劍法卻如雪中寒梅般孤高清絕。"
};
export const EXTRA_SECT_LORE = {
  "ap-knights": {
    "ask": {
      "師門|本門|門派|掌門": "AP 騎士團以星環為徽，重視紀律與護民，入團者需先習星環聖鬥氣，再練星環聖劍。"
    },
    "chat": [
      "星環不滅，騎士之誓長存。",
      "王都的夜色，由我們來守。"
    ]
  },
  "fillmore-knights": {
    "ask": {
      "師門|本門|門派|掌門": "費摩爾騎士團重守諾與陣法，入團先修費摩爾鐵壁功，再習費摩爾鐵壁劍與王室守護斬。"
    },
    "chat": [
      "鐵壁之下，無人能越過我們的防線。",
      "守護，是騎士最古老的榮耀。"
    ]
  },
  "norton-paladins": {
    "ask": {
      "師門|本門|門派|掌門": "諾頓聖騎士團遵循聖光誓約，先修諾頓聖光訣，再習諾頓聖光槍與聖殿護衛槍。"
    },
    "chat": [
      "以聖光為誓，護此一方安寧。",
      "長槍所指，皆為正道。"
    ]
  },
  "xueyin-villa": {
    "ask": {
      "師門|本門|門派|掌門": "雪吟莊以寒梅家訓傳世，入莊先修雪吟寒心訣，再練雪吟寒梅劍與冰心雪舞劍。"
    },
    "chat": [
      "梅須遜雪三分白，雪卻輸梅一段香。",
      "雪落無聲，劍亦無聲。"
    ]
  },
  "juedao": {
    "ask": {
      "師門|本門|門派|掌門": "絕刀盟信奉一刀斷魂，入盟先修絕刀斷魂勁，再習絕刀斷魂斬與絕刀盟血刀。"
    },
    "chat": [
      "刀出無回，絕不留情。",
      "天劍以氣馭劍，我盟以意馭刀。"
    ]
  },
  "fuwei": {
    "ask": {
      "師門|本門|門派|掌門": "福威鏢局以「鏢行天下，信義為先」立局，先修威遠鏢行氣，再習威遠鏢刀與福威斷魂刀。"
    },
    "chat": [
      "鏢旗所至，寸貨不失。",
      "走鏢靠的不只是刀，還有信用。"
    ]
  },
  "meizhuang": {
    "ask": {
      "師門|本門|門派|掌門": "梅莊弟子以梅為師，先修梅莊寒梅功，再習梅莊寒梅劍與江南暗香劍。"
    },
    "chat": [
      "疏影橫斜水清淺，暗香浮動月黃昏。",
      "劍如梅枝，看似清雅，實則傲雪。"
    ]
  },
  "murong": {
    "ask": {
      "師門|本門|門派|掌門": "慕容世家以斗轉星移為本，入門先修慕容斗轉心法，再習慕容斗轉劍與姑蘇慕容劍。"
    },
    "chat": [
      "以彼之道，還施彼身。",
      "姑蘇燕子塢的藏書，可不只這些。"
    ]
  },
  "baijian": {
    "ask": {
      "師門|本門|門派|掌門": "拜劍山莊以拜劍為名，入門先修拜劍心訣，再習拜劍問天訣與山莊無情劍。"
    },
    "chat": [
      "劍不出則已，一出必問天。",
      "無情並非無心，而是心無旁騖。"
    ]
  },
  "jinqian": {
    "ask": {
      "師門|本門|門派|掌門": "金錢幫信奉財可通神，入幫先修金錢通神功，再習金錢通神刀與富貴逼人刀。"
    },
    "chat": [
      "有錢能使鬼推磨，何況江湖人。",
      "買賣不成仁義在，刀可不一定在。"
    ]
  },
  "elf-rangers": {
    "ask": {
      "師門|本門|門派|掌門": "精靈遊俠團尊重森林與星辰，入團先修精靈遊俠靈息，再習精靈林間劍與精靈星月劍。"
    },
    "chat": [
      "林間風語，是星辰捎來的問候。",
      "別踩壞了月光下的苔蘚。"
    ]
  },
  "necro-council": {
    "ask": {
      "師門|本門|門派|掌門": "死靈議會探求生死之界，入會先修死靈議會冥息，再習死靈白骨咒與冥府低語咒。"
    },
    "chat": [
      "死亡不是終點，只是另一種開始。",
      "骨頭不會說謊，活人才會。"
    ]
  },
  "shadow-council": {
    "ask": {
      "師門|本門|門派|掌門": "暗影議會信奉無聲之道，入會先修暗影議會影息，再習暗影潛行刃與影議會奪魂刃。"
    },
    "chat": [
      "當你看到影子動了，已經太遲。",
      "光越亮，影子就越深。"
    ]
  },
  "kunlun": {
    "ask": {
      "師門|本門|門派|掌門": "崑崙派尊玄清為本，入門先修崑崙玄清功，再習崑崙玉虛劍與兩儀崑崙劍。"
    },
    "chat": [
      "崑崙雪霽，玉虛劍鳴。",
      "兩儀生四象，劍意本無窮。"
    ]
  },
  "tiandu": {
    "ask": {
      "師門|本門|門派|掌門": "天都崇尚武君之道，入門先修天都武君心法，再習天都武君劍與天都審判劍。"
    },
    "chat": [
      "武君在此，誰敢爭鋒？",
      "天都的規矩，由劍來說。"
    ]
  },
  "emei": {
    "ask": {
      "師門|本門|門派|掌門": "峨嵋派以清心守靜為本，入門先修峨嵋清心訣，再習峨嵋劍法與金頂綿掌。"
    },
    "chat": [
      "金頂佛光，照見本心。",
      "劍者，心之淨也。"
    ]
  },
  "kongtong": {
    "ask": {
      "師門|本門|門派|掌門": "崆峒派崇尚剛柔並濟，入門先修崆峒混元功，再習七傷拳與崆峒伏虎拳。"
    },
    "chat": [
      "七傷雖傷己，亦能傷敵。",
      "拳腳之道，先立於不敗。"
    ]
  },
  "baituo": {
    "ask": {
      "師門|本門|門派|掌門": "白駝山歐陽氏以逆練九陰真經為本，入門先修逆練九陰真經，再習蛤蟆功與靈蛇杖法。"
    },
    "chat": [
      "蛤蟆功一成，天下誰能攖其鋒？",
      "白駝山的毒，可不只是蛇。"
    ]
  },
  "xingxiu": {
    "ask": {
      "師門|本門|門派|掌門": "星宿派尊丁春秋為祖，入門先修化功大法，再習星宿腐屍掌與星宿三陰爪。"
    },
    "chat": [
      "星宿老仙，法力無邊！",
      "化人內力，何需自己苦練？"
    ]
  },
  "shenlong": {
    "ask": {
      "師門|本門|門派|掌門": "神龍教奉玄冥心法為本，入教先修神龍教玄冥心法，再習神龍三式掌與化骨綿掌。"
    },
    "chat": [
      "神龍見首不見尾，教主洪福齊天。",
      "化骨綿掌之下，不留完整之人。"
    ]
  },
  "dali": {
    "ask": {
      "師門|本門|門派|掌門": "大理段氏以仁德立國、以指劍傳家，入門先修段氏天龍功，再習一陽指與六脈神劍。"
    },
    "chat": [
      "一陽指力，可療傷亦可誅邪。",
      "六脈神劍，非有深厚內力不能馭。"
    ]
  },
  "xueshan": {
    "ask": {
      "師門|本門|門派|掌門": "雪山派以寒梅傲雪自勵，入門先修雪山寒梅內功，再習雪山寒梅劍與雪嶺孤鴻劍。"
    },
    "chat": [
      "雪山之巔，寒梅獨放。",
      "劍出如雪落，人去似鴻飛。"
    ]
  }
};
export const EXTRA_SECT_SCHOOLS = {
  "ap-force": "AP 騎士團",
  "fillmore-force": "費摩爾騎士團",
  "norton-force": "諾頓聖騎士團",
  "xueyin-force": "雪吟莊",
  "juedao-force": "絕刀盟",
  "fuwei-force": "福威鏢局",
  "meizhuang-force": "江南梅莊",
  "murong-force": "慕容世家",
  "baijian-force": "拜劍山莊",
  "jinqian-force": "金錢幫",
  "elf-force": "精靈遊俠團",
  "necro-force": "死靈議會",
  "shadow-force": "暗影議會",
  "kunlun-force": "崑崙派",
  "tiandu-force": "天都",
  "emei-force": "峨嵋派",
  "kongtong-force": "崆峒派",
  "nilian-jiuyin": "白駝山",
  "huagong-dafa": "星宿派",
  "shenlong-force": "神龍教",
  "dali-force": "大理段氏",
  "xueshan-force": "雪山派"
};
export const EXTRA_SECT_ARTS = {
  "ap-force": {
    "name": "星環聖鬥氣",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "ap-knights",
    "breakthrough": 9,
    "desc": "AP 騎士團歷代團長從星環運行中悟出的護身鬥氣，內息如星軌般周流不息。（修習後突破加成 +9%）"
  },
  "ap-shenghuan-jian": {
    "name": "星環聖劍",
    "type": "special",
    "family": "ap-knights",
    "desc": "「星環聖劍」是AP 騎士團一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「星環聖劍」的「星環初現」，$w直取$n的$l。",
      "$N欺身而上，一招「星環聖劍」的「聖印裁決」，$w掃向$n的$l。",
      "$N沉肩坐馬，「星環聖劍」的「星環初現」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「星環聖劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "星環聖劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「星環聖劍」的絕招「星環聖劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "星環聖劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「星環聖劍」的絕招「星環聖劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "ap-shengdun-zhan": {
    "name": "聖盾裁決斬",
    "type": "special",
    "family": "ap-knights",
    "desc": "「聖盾裁決斬」是AP 騎士團一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「聖盾裁決斬」的「聖盾反震」，$w直取$n的$l。",
      "$N欺身而上，一招「聖盾裁決斬」的「星輝終結」，$w掃向$n的$l。",
      "$N沉肩坐馬，「聖盾裁決斬」的「聖盾反震」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「聖盾裁決斬」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "聖盾裁決斬一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「聖盾裁決斬」的絕招「聖盾裁決斬一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "聖盾裁決斬絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「聖盾裁決斬」的絕招「聖盾裁決斬絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "fillmore-force": {
    "name": "費摩爾鐵壁功",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "fillmore-knights",
    "breakthrough": 9,
    "desc": "費摩爾騎士團世代相傳的守城內功，行氣沉穩如鐵壁，久戰不疲。（修習後突破加成 +9%）"
  },
  "fillmore-tiebi-jian": {
    "name": "費摩爾鐵壁劍",
    "type": "special",
    "family": "fillmore-knights",
    "desc": "「費摩爾鐵壁劍」是費摩爾騎士團一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「費摩爾鐵壁劍」的「鐵壁橫斬」，$w直取$n的$l。",
      "$N欺身而上，一招「費摩爾鐵壁劍」的「堡壘突刺」，$w掃向$n的$l。",
      "$N沉肩坐馬，「費摩爾鐵壁劍」的「鐵壁橫斬」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「費摩爾鐵壁劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "費摩爾鐵壁劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「費摩爾鐵壁劍」的絕招「費摩爾鐵壁劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "費摩爾鐵壁劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「費摩爾鐵壁劍」的絕招「費摩爾鐵壁劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "fillmore-wangzuo-zhan": {
    "name": "王室守護斬",
    "type": "special",
    "family": "fillmore-knights",
    "desc": "「王室守護斬」是費摩爾騎士團一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「王室守護斬」的「鐵騎衝鋒」，$w直取$n的$l。",
      "$N欺身而上，一招「王室守護斬」的「王座守護」，$w掃向$n的$l。",
      "$N沉肩坐馬，「王室守護斬」的「鐵騎衝鋒」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「王室守護斬」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "王室守護斬一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「王室守護斬」的絕招「王室守護斬一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "王室守護斬絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「王室守護斬」的絕招「王室守護斬絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "norton-force": {
    "name": "諾頓聖光訣",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "norton-paladins",
    "breakthrough": 9,
    "desc": "諾頓聖騎士團的聖光內功，運功時周身泛起淡淡金芒，能寧神定氣。（修習後突破加成 +9%）"
  },
  "norton-shengguang-qiang": {
    "name": "諾頓聖光槍",
    "type": "special",
    "family": "norton-paladins",
    "desc": "「諾頓聖光槍」是諾頓聖騎士團一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "staff",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「諾頓聖光槍」的「聖光穿刺」，$w直取$n的$l。",
      "$N欺身而上，一招「諾頓聖光槍」的「黎明審判」，$w掃向$n的$l。",
      "$N沉肩坐馬，「諾頓聖光槍」的「聖光穿刺」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「諾頓聖光槍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "諾頓聖光槍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「諾頓聖光槍」的絕招「諾頓聖光槍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "諾頓聖光槍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「諾頓聖光槍」的絕招「諾頓聖光槍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "norton-shengdian-wei": {
    "name": "聖殿護衛槍",
    "type": "special",
    "family": "norton-paladins",
    "desc": "「聖殿護衛槍」是諾頓聖騎士團一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "staff",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「聖殿護衛槍」的「聖盾壁壘」，$w直取$n的$l。",
      "$N欺身而上，一招「聖殿護衛槍」的「神聖裁決」，$w掃向$n的$l。",
      "$N沉肩坐馬，「聖殿護衛槍」的「聖盾壁壘」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「聖殿護衛槍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "聖殿護衛槍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「聖殿護衛槍」的絕招「聖殿護衛槍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "聖殿護衛槍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「聖殿護衛槍」的絕招「聖殿護衛槍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "xueyin-force": {
    "name": "雪吟寒心訣",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "xueyin-villa",
    "breakthrough": 9,
    "desc": "雪吟莊的寒心內功，內息清冷如雪，能把劍氣凝成一層薄霜。（修習後突破加成 +9%）"
  },
  "xueyin-hanmei-jian": {
    "name": "雪吟寒梅劍",
    "type": "special",
    "family": "xueyin-villa",
    "desc": "「雪吟寒梅劍」是雪吟莊一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「雪吟寒梅劍」的「寒梅映雪」，$w直取$n的$l。",
      "$N欺身而上，一招「雪吟寒梅劍」的「雪落無聲」，$w掃向$n的$l。",
      "$N沉肩坐馬，「雪吟寒梅劍」的「寒梅映雪」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「雪吟寒梅劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "雪吟寒梅劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「雪吟寒梅劍」的絕招「雪吟寒梅劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "雪吟寒梅劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「雪吟寒梅劍」的絕招「雪吟寒梅劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "xueyin-bingxin-jue": {
    "name": "冰心雪舞劍",
    "type": "special",
    "family": "xueyin-villa",
    "desc": "「冰心雪舞劍」是雪吟莊一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「冰心雪舞劍」的「冰心凝霜」，$w直取$n的$l。",
      "$N欺身而上，一招「冰心雪舞劍」的「天邪雪舞」，$w掃向$n的$l。",
      "$N沉肩坐馬，「冰心雪舞劍」的「冰心凝霜」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「冰心雪舞劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "冰心雪舞劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「冰心雪舞劍」的絕招「冰心雪舞劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "冰心雪舞劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「冰心雪舞劍」的絕招「冰心雪舞劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "juedao-force": {
    "name": "絕刀斷魂勁",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "juedao",
    "breakthrough": 9,
    "desc": "絕刀盟的刀勁心法，刀未出鞘，斷魂的寒意已先逼人。（修習後突破加成 +9%）"
  },
  "juedao-duanhun-zhan": {
    "name": "絕刀斷魂斬",
    "type": "special",
    "family": "juedao",
    "desc": "「絕刀斷魂斬」是絕刀盟一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「絕刀斷魂斬」的「斷魂一斬」，$w直取$n的$l。",
      "$N欺身而上，一招「絕刀斷魂斬」的「絕刀問天」，$w掃向$n的$l。",
      "$N沉肩坐馬，「絕刀斷魂斬」的「斷魂一斬」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「絕刀斷魂斬」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "絕刀斷魂斬一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「絕刀斷魂斬」的絕招「絕刀斷魂斬一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "絕刀斷魂斬絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「絕刀斷魂斬」的絕招「絕刀斷魂斬絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "juedao-xuedao-lue": {
    "name": "絕刀盟血刀",
    "type": "special",
    "family": "juedao",
    "desc": "「絕刀盟血刀」是絕刀盟一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「絕刀盟血刀」的「血染刀鋒」，$w直取$n的$l。",
      "$N欺身而上，一招「絕刀盟血刀」的「狂刀破浪」，$w掃向$n的$l。",
      "$N沉肩坐馬，「絕刀盟血刀」的「血染刀鋒」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「絕刀盟血刀」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "絕刀盟血刀一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「絕刀盟血刀」的絕招「絕刀盟血刀一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "絕刀盟血刀絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「絕刀盟血刀」的絕招「絕刀盟血刀絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "fuwei-force": {
    "name": "威遠鏢行氣",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "fuwei",
    "breakthrough": 9,
    "desc": "福威鏢局鏢師行走江湖的內功，運氣綿長，利於久戰與負重趕路。（修習後突破加成 +9%）"
  },
  "fuwei-wei-yuan-dao": {
    "name": "威遠鏢刀",
    "type": "special",
    "family": "fuwei",
    "desc": "「威遠鏢刀」是福威鏢局一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「威遠鏢刀」的「鏢旗護道」，$w直取$n的$l。",
      "$N欺身而上，一招「威遠鏢刀」的「威遠一擊」，$w掃向$n的$l。",
      "$N沉肩坐馬，「威遠鏢刀」的「鏢旗護道」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「威遠鏢刀」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "威遠鏢刀一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「威遠鏢刀」的絕招「威遠鏢刀一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "威遠鏢刀絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「威遠鏢刀」的絕招「威遠鏢刀絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "fuwei-duanhun-biao": {
    "name": "福威斷魂刀",
    "type": "special",
    "family": "fuwei",
    "desc": "「福威斷魂刀」是福威鏢局一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「福威斷魂刀」的「斷魂鏢」，$w直取$n的$l。",
      "$N欺身而上，一招「福威斷魂刀」的「威震八方」，$w掃向$n的$l。",
      "$N沉肩坐馬，「福威斷魂刀」的「斷魂鏢」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「福威斷魂刀」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "福威斷魂刀一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「福威斷魂刀」的絕招「福威斷魂刀一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "福威斷魂刀絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「福威斷魂刀」的絕招「福威斷魂刀絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "meizhuang-force": {
    "name": "梅莊寒梅功",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "meizhuang",
    "breakthrough": 9,
    "desc": "江南梅莊的寒梅內功，內息如梅花在雪中吐蕊，清雅中帶著傲骨。（修習後突破加成 +9%）"
  },
  "meizhuang-hanmei-jian": {
    "name": "梅莊寒梅劍",
    "type": "special",
    "family": "meizhuang",
    "desc": "「梅莊寒梅劍」是江南梅莊一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「梅莊寒梅劍」的「寒梅吐蕊」，$w直取$n的$l。",
      "$N欺身而上，一招「梅莊寒梅劍」的「暗香浮動」，$w掃向$n的$l。",
      "$N沉肩坐馬，「梅莊寒梅劍」的「寒梅吐蕊」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「梅莊寒梅劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "梅莊寒梅劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「梅莊寒梅劍」的絕招「梅莊寒梅劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "梅莊寒梅劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「梅莊寒梅劍」的絕招「梅莊寒梅劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "meizhuang-anxiang-jian": {
    "name": "江南暗香劍",
    "type": "special",
    "family": "meizhuang",
    "desc": "「江南暗香劍」是江南梅莊一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「江南暗香劍」的「梅影重重」，$w直取$n的$l。",
      "$N欺身而上，一招「江南暗香劍」的「雪夜尋梅」，$w掃向$n的$l。",
      "$N沉肩坐馬，「江南暗香劍」的「梅影重重」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「江南暗香劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "江南暗香劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「江南暗香劍」的絕招「江南暗香劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "江南暗香劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「江南暗香劍」的絕招「江南暗香劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "murong-force": {
    "name": "慕容斗轉心法",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "murong",
    "breakthrough": 9,
    "desc": "姑蘇慕容家傳的斗轉心法，內力綿密多變，最擅借力化力、以彼之道還施彼身。（修習後突破加成 +9%）"
  },
  "murong-douzhuang-jian": {
    "name": "慕容斗轉劍",
    "type": "special",
    "family": "murong",
    "desc": "「慕容斗轉劍」是慕容世家一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「慕容斗轉劍」的「斗轉星移」，$w直取$n的$l。",
      "$N欺身而上，一招「慕容斗轉劍」的「參合指路」，$w掃向$n的$l。",
      "$N沉肩坐馬，「慕容斗轉劍」的「斗轉星移」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「慕容斗轉劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "慕容斗轉劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「慕容斗轉劍」的絕招「慕容斗轉劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "慕容斗轉劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「慕容斗轉劍」的絕招「慕容斗轉劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "murong-gusu-jian": {
    "name": "姑蘇慕容劍",
    "type": "special",
    "family": "murong",
    "desc": "「姑蘇慕容劍」是慕容世家一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「姑蘇慕容劍」的「以彼之道」，$w直取$n的$l。",
      "$N欺身而上，一招「姑蘇慕容劍」的「還施彼身」，$w掃向$n的$l。",
      "$N沉肩坐馬，「姑蘇慕容劍」的「以彼之道」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「姑蘇慕容劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "姑蘇慕容劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「姑蘇慕容劍」的絕招「姑蘇慕容劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "姑蘇慕容劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「姑蘇慕容劍」的絕招「姑蘇慕容劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "baijian-force": {
    "name": "拜劍心訣",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "baijian",
    "breakthrough": 9,
    "desc": "拜劍山莊的劍心內功，以誠敬之心養劍意，心念越堅，劍氣越盛。（修習後突破加成 +9%）"
  },
  "baijian-wenjian-jue": {
    "name": "拜劍問天訣",
    "type": "special",
    "family": "baijian",
    "desc": "「拜劍問天訣」是拜劍山莊一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「拜劍問天訣」的「拜劍問天」，$w直取$n的$l。",
      "$N欺身而上，一招「拜劍問天訣」的「劍冢孤鳴」，$w掃向$n的$l。",
      "$N沉肩坐馬，「拜劍問天訣」的「拜劍問天」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「拜劍問天訣」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "拜劍問天訣一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「拜劍問天訣」的絕招「拜劍問天訣一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "拜劍問天訣絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「拜劍問天訣」的絕招「拜劍問天訣絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "baijian-wuqing-jian": {
    "name": "山莊無情劍",
    "type": "special",
    "family": "baijian",
    "desc": "「山莊無情劍」是拜劍山莊一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「山莊無情劍」的「無情絕劍」，$w直取$n的$l。",
      "$N欺身而上，一招「山莊無情劍」的「劍氣凌霄」，$w掃向$n的$l。",
      "$N沉肩坐馬，「山莊無情劍」的「無情絕劍」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「山莊無情劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "山莊無情劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「山莊無情劍」的絕招「山莊無情劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "山莊無情劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「山莊無情劍」的絕招「山莊無情劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "jinqian-force": {
    "name": "金錢通神功",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "jinqian",
    "breakthrough": 9,
    "desc": "金錢幫的獨門內功，以財氣養血氣，內息圓滑如錢幣流轉，越戰越有底氣。（修習後突破加成 +9%）"
  },
  "jinqian-tongshen-dao": {
    "name": "金錢通神刀",
    "type": "special",
    "family": "jinqian",
    "desc": "「金錢通神刀」是金錢幫一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「金錢通神刀」的「錢通鬼神」，$w直取$n的$l。",
      "$N欺身而上，一招「金錢通神刀」的「金錢落地」，$w掃向$n的$l。",
      "$N沉肩坐馬，「金錢通神刀」的「錢通鬼神」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「金錢通神刀」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "金錢通神刀一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「金錢通神刀」的絕招「金錢通神刀一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "金錢通神刀絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「金錢通神刀」的絕招「金錢通神刀絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "jinqian-fugui-dao": {
    "name": "富貴逼人刀",
    "type": "special",
    "family": "jinqian",
    "desc": "「富貴逼人刀」是金錢幫一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「富貴逼人刀」的「富貴逼人」，$w直取$n的$l。",
      "$N欺身而上，一招「富貴逼人刀」的「金玉滿堂」，$w掃向$n的$l。",
      "$N沉肩坐馬，「富貴逼人刀」的「富貴逼人」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「富貴逼人刀」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "富貴逼人刀一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「富貴逼人刀」的絕招「富貴逼人刀一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "富貴逼人刀絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「富貴逼人刀」的絕招「富貴逼人刀絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "elf-force": {
    "name": "精靈遊俠靈息",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "elf-rangers",
    "breakthrough": 9,
    "desc": "精靈遊俠與森林共生而悟出的靈息內功，吐納之間能安撫心神、提振身法。（修習後突破加成 +9%）"
  },
  "elf-linjian-jian": {
    "name": "精靈林間劍",
    "type": "special",
    "family": "elf-rangers",
    "desc": "「精靈林間劍」是精靈遊俠團一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「精靈林間劍」的「林間風語」，$w直取$n的$l。",
      "$N欺身而上，一招「精靈林間劍」的「月下追星」，$w掃向$n的$l。",
      "$N沉肩坐馬，「精靈林間劍」的「林間風語」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「精靈林間劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "精靈林間劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「精靈林間劍」的絕招「精靈林間劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "精靈林間劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「精靈林間劍」的絕招「精靈林間劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "elf-xingyue-jian": {
    "name": "精靈星月劍",
    "type": "special",
    "family": "elf-rangers",
    "desc": "「精靈星月劍」是精靈遊俠團一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「精靈星月劍」的「葉落無聲」，$w直取$n的$l。",
      "$N欺身而上，一招「精靈星月劍」的「星月交輝」，$w掃向$n的$l。",
      "$N沉肩坐馬，「精靈星月劍」的「葉落無聲」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「精靈星月劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "精靈星月劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「精靈星月劍」的絕招「精靈星月劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "精靈星月劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「精靈星月劍」的絕招「精靈星月劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "necro-force": {
    "name": "死靈議會冥息",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "necro-council",
    "breakthrough": 9,
    "desc": "死靈議會祕傳的冥息內功，行氣陰寒，能與亡者殘念共鳴。（修習後突破加成 +9%）"
  },
  "necro-baigu-zhou": {
    "name": "死靈白骨咒",
    "type": "special",
    "family": "necro-council",
    "desc": "「死靈白骨咒」是死靈議會一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "spells",
      "parry"
    ],
    "actions": [
      "$N指尖凝氣，使出「死靈白骨咒」的「白骨召喚」，靈光直取$n的$l。",
      "$N欺身而上，一招「死靈白骨咒」的「亡靈凋零」，靈光掃向$n的$l。",
      "$N沉肩坐馬，「死靈白骨咒」的「白骨召喚」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「死靈白骨咒」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "死靈白骨咒一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N指尖凝氣，勁力貫於掌心，使出「死靈白骨咒」的絕招「死靈白骨咒一擊」，靈光如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "死靈白骨咒絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，周圍靈氣驟聚，使出「死靈白骨咒」的絕招「死靈白骨咒絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "necro-mingfu-yu": {
    "name": "冥府低語咒",
    "type": "special",
    "family": "necro-council",
    "desc": "「冥府低語咒」是死靈議會一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "spells",
      "parry"
    ],
    "actions": [
      "$N指尖凝氣，使出「冥府低語咒」的「幽冥鬼火」，靈光直取$n的$l。",
      "$N欺身而上，一招「冥府低語咒」的「死亡纏繞」，靈光掃向$n的$l。",
      "$N沉肩坐馬，「冥府低語咒」的「幽冥鬼火」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「冥府低語咒」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "冥府低語咒一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N指尖凝氣，勁力貫於掌心，使出「冥府低語咒」的絕招「冥府低語咒一擊」，靈光如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "冥府低語咒絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，周圍靈氣驟聚，使出「冥府低語咒」的絕招「冥府低語咒絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "shadow-force": {
    "name": "暗影議會影息",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "shadow-council",
    "breakthrough": 9,
    "desc": "暗影議會的影息內功，把呼吸壓得極輕，融入夜色與陰影之中。（修習後突破加成 +9%）"
  },
  "shadow-an-ying": {
    "name": "暗影潛行刃",
    "type": "special",
    "family": "shadow-council",
    "desc": "「暗影潛行刃」是暗影議會一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「暗影潛行刃」的「暗影潛行」，$w直取$n的$l。",
      "$N欺身而上，一招「暗影潛行刃」的「無光刺」，$w掃向$n的$l。",
      "$N沉肩坐馬，「暗影潛行刃」的「暗影潛行」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「暗影潛行刃」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "暗影潛行刃一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「暗影潛行刃」的絕招「暗影潛行刃一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "暗影潛行刃絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「暗影潛行刃」的絕招「暗影潛行刃絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "shadow-duohun": {
    "name": "影議會奪魂刃",
    "type": "special",
    "family": "shadow-council",
    "desc": "「影議會奪魂刃」是暗影議會一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "blade",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「影議會奪魂刃」的「奪魂影刃」，$w直取$n的$l。",
      "$N欺身而上，一招「影議會奪魂刃」的「夜幕降臨」，$w掃向$n的$l。",
      "$N沉肩坐馬，「影議會奪魂刃」的「奪魂影刃」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「影議會奪魂刃」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "影議會奪魂刃一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「影議會奪魂刃」的絕招「影議會奪魂刃一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "影議會奪魂刃絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「影議會奪魂刃」的絕招「影議會奪魂刃絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "kunlun-force": {
    "name": "崑崙玄清功",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "kunlun",
    "breakthrough": 9,
    "desc": "崑崙派玄門正宗的清修內功，內息如崑崙積雪般澄澈綿長。（修習後突破加成 +9%）"
  },
  "kunlun-yuxu-jian": {
    "name": "崑崙玉虛劍",
    "type": "special",
    "family": "kunlun",
    "desc": "「崑崙玉虛劍」是崑崙派一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「崑崙玉虛劍」的「崑崙雪霽」，$w直取$n的$l。",
      "$N欺身而上，一招「崑崙玉虛劍」的「玉虛劍氣」，$w掃向$n的$l。",
      "$N沉肩坐馬，「崑崙玉虛劍」的「崑崙雪霽」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「崑崙玉虛劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "崑崙玉虛劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「崑崙玉虛劍」的絕招「崑崙玉虛劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "崑崙玉虛劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「崑崙玉虛劍」的絕招「崑崙玉虛劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "kunlun-liangyi-jian": {
    "name": "兩儀崑崙劍",
    "type": "special",
    "family": "kunlun",
    "desc": "「兩儀崑崙劍」是崑崙派一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「兩儀崑崙劍」的「兩儀化生」，$w直取$n的$l。",
      "$N欺身而上，一招「兩儀崑崙劍」的「崑崙鏡影」，$w掃向$n的$l。",
      "$N沉肩坐馬，「兩儀崑崙劍」的「兩儀化生」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「兩儀崑崙劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "兩儀崑崙劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「兩儀崑崙劍」的絕招「兩儀崑崙劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "兩儀崑崙劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「兩儀崑崙劍」的絕招「兩儀崑崙劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "tiandu-force": {
    "name": "天都武君心法",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "tiandu",
    "breakthrough": 9,
    "desc": "天都武君一脈的霸道內功，內息如天都峰上的烈風，愈戰愈雄。（修習後突破加成 +9%）"
  },
  "tiandu-wujun-jian": {
    "name": "天都武君劍",
    "type": "special",
    "family": "tiandu",
    "desc": "「天都武君劍」是天都一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「天都武君劍」的「武君臨世」，$w直取$n的$l。",
      "$N欺身而上，一招「天都武君劍」的「天都破軍」，$w掃向$n的$l。",
      "$N沉肩坐馬，「天都武君劍」的「武君臨世」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「天都武君劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "天都武君劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「天都武君劍」的絕招「天都武君劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "天都武君劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「天都武君劍」的絕招「天都武君劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "tiandu-shenpan-jian": {
    "name": "天都審判劍",
    "type": "special",
    "family": "tiandu",
    "desc": "「天都審判劍」是天都一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「天都審判劍」的「天都審判」，$w直取$n的$l。",
      "$N欺身而上，一招「天都審判劍」的「羅喉斬」，$w掃向$n的$l。",
      "$N沉肩坐馬，「天都審判劍」的「天都審判」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「天都審判劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "天都審判劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「天都審判劍」的絕招「天都審判劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "天都審判劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「天都審判劍」的絕招「天都審判劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "emei-force": {
    "name": "峨嵋清心訣",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "emei",
    "breakthrough": 9,
    "desc": "峨嵋派女弟子代代相傳的清心內功，內息柔和綿長，能寧神養氣、潤物無聲。（修習後突破加成 +9%）"
  },
  "kongtong-force": {
    "name": "崆峒混元功",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "kongtong",
    "breakthrough": 9,
    "desc": "崆峒派的混元內功，內息沉雄厚重，最適合硬橋硬馬的拳法。（修習後突破加成 +9%）"
  },
  "kongtong-fuhu": {
    "name": "崆峒伏虎拳",
    "type": "special",
    "family": "kongtong",
    "desc": "「崆峒伏虎拳」是崆峒派一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「崆峒伏虎拳」的「伏虎鎮山」，掌風直取$n的$l。",
      "$N欺身而上，一招「崆峒伏虎拳」的「崆峒裂石」，掌風掃向$n的$l。",
      "$N沉肩坐馬，「崆峒伏虎拳」的「伏虎鎮山」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「崆峒伏虎拳」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "崆峒伏虎拳一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「崆峒伏虎拳」的絕招「崆峒伏虎拳一擊」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "崆峒伏虎拳絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，雙掌翻飛，使出「崆峒伏虎拳」的絕招「崆峒伏虎拳絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "lingshe-zhangfa": {
    "name": "靈蛇杖法",
    "type": "special",
    "family": "baituo",
    "desc": "「靈蛇杖法」是白駝山一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "staff",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「靈蛇杖法」的「靈蛇吐信」，$w直取$n的$l。",
      "$N欺身而上，一招「靈蛇杖法」的「杖影遊龍」，$w掃向$n的$l。",
      "$N沉肩坐馬，「靈蛇杖法」的「靈蛇吐信」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「靈蛇杖法」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "靈蛇杖法一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「靈蛇杖法」的絕招「靈蛇杖法一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "靈蛇杖法絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「靈蛇杖法」的絕招「靈蛇杖法絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "xingxiu-fushi-zhang": {
    "name": "星宿腐屍掌",
    "type": "special",
    "family": "xingxiu",
    "desc": "「星宿腐屍掌」是星宿派一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「星宿腐屍掌」的「抽髓蝕骨」，掌風直取$n的$l。",
      "$N欺身而上，一招「星宿腐屍掌」的「腐屍毒霧」，掌風掃向$n的$l。",
      "$N沉肩坐馬，「星宿腐屍掌」的「抽髓蝕骨」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「星宿腐屍掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "星宿腐屍掌一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「星宿腐屍掌」的絕招「星宿腐屍掌一擊」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "星宿腐屍掌絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，雙掌翻飛，使出「星宿腐屍掌」的絕招「星宿腐屍掌絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "xingxiu-sanyin-zhua": {
    "name": "星宿三陰爪",
    "type": "special",
    "family": "xingxiu",
    "desc": "「星宿三陰爪」是星宿派一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「星宿三陰爪」的「三陰蝕心」，掌風直取$n的$l。",
      "$N欺身而上，一招「星宿三陰爪」的「蜈蚣百足」，掌風掃向$n的$l。",
      "$N沉肩坐馬，「星宿三陰爪」的「三陰蝕心」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「星宿三陰爪」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "星宿三陰爪一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「星宿三陰爪」的絕招「星宿三陰爪一擊」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "星宿三陰爪絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，雙掌翻飛，使出「星宿三陰爪」的絕招「星宿三陰爪絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "shenlong-force": {
    "name": "神龍教玄冥心法",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "shenlong",
    "breakthrough": 9,
    "desc": "神龍教的玄冥內功，內息陰柔詭異，配合化骨綿掌更顯陰毒。（修習後突破加成 +9%）"
  },
  "shenlong-sanbian": {
    "name": "神龍三式掌",
    "type": "special",
    "family": "shenlong",
    "desc": "「神龍三式掌」是神龍教一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「神龍三式掌」的「神龍擺尾」，掌風直取$n的$l。",
      "$N欺身而上，一招「神龍三式掌」的「英雄三招」，掌風掃向$n的$l。",
      "$N沉肩坐馬，「神龍三式掌」的「神龍擺尾」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「神龍三式掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "神龍三式掌一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「神龍三式掌」的絕招「神龍三式掌一擊」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "神龍三式掌絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，雙掌翻飛，使出「神龍三式掌」的絕招「神龍三式掌絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "huagu-mianzhang": {
    "name": "化骨綿掌",
    "type": "special",
    "family": "shenlong",
    "desc": "「化骨綿掌」是神龍教一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "unarmed",
      "parry"
    ],
    "actions": [
      "$N雙掌一錯，使出「化骨綿掌」的「化骨無形」，掌風直取$n的$l。",
      "$N欺身而上，一招「化骨綿掌」的「美人三招」，掌風掃向$n的$l。",
      "$N沉肩坐馬，「化骨綿掌」的「化骨無形」帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「化骨綿掌」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "化骨綿掌一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N雙掌一錯，勁力貫於掌心，使出「化骨綿掌」的絕招「化骨綿掌一擊」，掌風如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "化骨綿掌絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，雙掌翻飛，使出「化骨綿掌」的絕招「化骨綿掌絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "dali-force": {
    "name": "段氏天龍功",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "dali",
    "breakthrough": 9,
    "desc": "大理段氏皇室家傳的內功，內息醇厚中正，最利於催動一陽指與六脈神劍。（修習後突破加成 +9%）"
  },
  "xueshan-force": {
    "name": "雪山寒梅內功",
    "type": "special",
    "cats": [
      "force"
    ],
    "school": "xueshan",
    "breakthrough": 9,
    "desc": "雪山派苦寒之地修出的寒梅內功，內息清勁，越冷越見精神。（修習後突破加成 +9%）"
  },
  "xueshan-hanmei-jian": {
    "name": "雪山寒梅劍",
    "type": "special",
    "family": "xueshan",
    "desc": "「雪山寒梅劍」是雪山派一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「雪山寒梅劍」的「梅雪爭春」，$w直取$n的$l。",
      "$N欺身而上，一招「雪山寒梅劍」的「老枝橫斜」，$w掃向$n的$l。",
      "$N沉肩坐馬，「雪山寒梅劍」的「梅雪爭春」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「雪山寒梅劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "雪山寒梅劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「雪山寒梅劍」的絕招「雪山寒梅劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "雪山寒梅劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「雪山寒梅劍」的絕招「雪山寒梅劍絕式」，直取$n的$l！{NOR}"
      }
    }
  },
  "xueshan-guhong-jian": {
    "name": "雪嶺孤鴻劍",
    "type": "special",
    "family": "xueshan",
    "desc": "「雪嶺孤鴻劍」是雪山派一脈相傳的特殊功夫，講究招隨意轉、內外相合。",
    "cats": [
      "sword",
      "parry"
    ],
    "actions": [
      "$N手中$w一振，使出「雪嶺孤鴻劍」的「雪泥鴻爪」，$w直取$n的$l。",
      "$N欺身而上，一招「雪嶺孤鴻劍」的「寒峰孤影」，$w掃向$n的$l。",
      "$N沉肩坐馬，「雪嶺孤鴻劍」的「雪泥鴻爪」手中$w一沉，帶著勁風擊向$n的$l。"
    ],
    "parryMsgs": [
      "$n雙手一帶，以「雪嶺孤鴻劍」的架勢化開這一招。"
    ],
    "performs": {
      "p1": {
        "name": "雪嶺孤鴻劍一擊",
        "kind": "damage",
        "mult": 2.5,
        "cost": 55,
        "minLevel": 30,
        "msg": "{HIY}$N手中$w一振，勁力貫於劍鋒，使出「雪嶺孤鴻劍」的絕招「雪嶺孤鴻劍一擊」，$w如浪拍向$n的$l！{NOR}"
      },
      "p2": {
        "name": "雪嶺孤鴻劍絕式",
        "kind": "damage",
        "mult": 2.2,
        "cost": 45,
        "minLevel": 50,
        "msg": "{HIY}$N低喝一聲，手中$w化出一道寒光，使出「雪嶺孤鴻劍」的絕招「雪嶺孤鴻劍絕式」，直取$n的$l！{NOR}"
      }
    }
  }
};
export const EXTRA_SECT_MASTERS = [
  {
    "family": "ap-knights",
    "room": "capital/plaza",
    "level": 75,
    "cat": "sword",
    "newNpc": {
      "key": "ap-knights-rank1",
      "name": "星野嵐",
      "title": "AP騎士團團長",
      "gender": "male",
      "ids": [
        "星野嵐"
      ],
      "desc": "AP騎士團團長星野嵐，AP 騎士團的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "fillmore-knights",
    "room": "capital/knight-hall",
    "level": 85,
    "cat": "sword",
    "newNpc": {
      "key": "fillmore-knights-rank1",
      "name": "費迪南",
      "title": "費摩爾騎士團團長",
      "gender": "male",
      "ids": [
        "費迪南"
      ],
      "desc": "費摩爾騎士團團長費迪南，費摩爾騎士團的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "norton-paladins",
    "room": "w-eastern/ferry",
    "level": 80,
    "cat": "staff",
    "newNpc": {
      "key": "norton-paladins-rank1",
      "name": "諾伯特",
      "title": "諾頓聖騎士團團長",
      "gender": "male",
      "ids": [
        "諾伯特"
      ],
      "desc": "諾頓聖騎士團團長諾伯特，諾頓聖騎士團的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "xueyin-villa",
    "room": "w-eastern/entry",
    "level": 90,
    "cat": "sword",
    "newNpc": {
      "key": "xueyin-villa-rank1",
      "name": "雪千尋",
      "title": "雪吟莊莊主",
      "gender": "female",
      "ids": [
        "雪千尋"
      ],
      "desc": "雪吟莊莊主雪千尋，雪吟莊的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "juedao",
    "room": "w-dream/plaza",
    "level": 85,
    "cat": "blade",
    "newNpc": {
      "key": "juedao-rank1",
      "name": "刀無極",
      "title": "絕刀盟盟主",
      "gender": "male",
      "ids": [
        "刀無極"
      ],
      "desc": "絕刀盟盟主刀無極，絕刀盟的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "fuwei",
    "room": "w-jianghu/plaza",
    "level": 70,
    "cat": "blade",
    "newNpc": {
      "key": "fuwei-rank1",
      "name": "林震遠",
      "title": "福威鏢局總鏢頭",
      "gender": "male",
      "ids": [
        "林震遠"
      ],
      "desc": "福威鏢局總鏢頭林震遠，福威鏢局的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "meizhuang",
    "room": "w-jianghu/inn",
    "level": 85,
    "cat": "sword",
    "newNpc": {
      "key": "meizhuang-rank1",
      "name": "梅輕寒",
      "title": "梅莊莊主",
      "gender": "female",
      "ids": [
        "梅輕寒"
      ],
      "desc": "梅莊莊主梅輕寒，江南梅莊的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "murong",
    "room": "w-xiake/east-street",
    "level": 95,
    "cat": "sword",
    "newNpc": {
      "key": "murong-rank1",
      "name": "慕容澈",
      "title": "慕容世家家主",
      "gender": "male",
      "ids": [
        "慕容澈"
      ],
      "desc": "慕容世家家主慕容澈，慕容世家的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "baijian",
    "room": "w-fengyun/stands",
    "level": 100,
    "cat": "sword",
    "newNpc": {
      "key": "baijian-rank1",
      "name": "拜劍塵",
      "title": "拜劍山莊莊主",
      "gender": "male",
      "ids": [
        "拜劍塵"
      ],
      "desc": "拜劍山莊莊主拜劍塵，拜劍山莊的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "jinqian",
    "room": "w-fengyun/tea-pavilion",
    "level": 95,
    "cat": "blade",
    "newNpc": {
      "key": "jinqian-rank1",
      "name": "錢通神",
      "title": "金錢幫幫主",
      "gender": "male",
      "ids": [
        "錢通神"
      ],
      "desc": "金錢幫幫主錢通神，金錢幫的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "elf-rangers",
    "room": "w-kok/redstone-gate",
    "level": 90,
    "cat": "sword",
    "newNpc": {
      "key": "elf-rangers-rank1",
      "name": "艾莉亞",
      "title": "精靈遊俠團團長",
      "gender": "female",
      "ids": [
        "艾莉亞"
      ],
      "desc": "精靈遊俠團團長艾莉亞，精靈遊俠團的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "necro-council",
    "room": "w-kok/tavern",
    "level": 100,
    "cat": "spells",
    "newNpc": {
      "key": "necro-council-rank1",
      "name": "莫爾文",
      "title": "死靈議會議長",
      "gender": "male",
      "ids": [
        "莫爾文"
      ],
      "desc": "死靈議會議長莫爾文，死靈議會的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "shadow-council",
    "room": "w-lost/entry",
    "level": 95,
    "cat": "blade",
    "newNpc": {
      "key": "shadow-council-rank1",
      "name": "暗鴉",
      "title": "暗影議會議長",
      "gender": "male",
      "ids": [
        "暗鴉"
      ],
      "desc": "暗影議會議長暗鴉，暗影議會的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "kunlun",
    "room": "w-xiuzhen/wumiao",
    "level": 110,
    "cat": "sword",
    "newNpc": {
      "key": "kunlun-rank1",
      "name": "玄清子",
      "title": "崑崙派掌教",
      "gender": "male",
      "ids": [
        "玄清子"
      ],
      "desc": "崑崙派掌教玄清子，崑崙派的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "tiandu",
    "room": "w-pili/sect-square",
    "level": 130,
    "cat": "sword",
    "newNpc": {
      "key": "tiandu-rank1",
      "name": "天都劍客",
      "title": "天都武君",
      "gender": "male",
      "ids": [
        "天都劍客"
      ],
      "desc": "天都武君天都劍客，天都的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "emei",
    "room": "w-xiake/teahouse",
    "level": 80,
    "cat": "sword",
    "newNpc": {
      "key": "emei-rank1",
      "name": "清月師太",
      "title": "峨嵋派師太",
      "gender": "female",
      "ids": [
        "清月師太"
      ],
      "desc": "峨嵋派師太清月師太，峨嵋派的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "kongtong",
    "room": "w-xiake/main-street",
    "level": 85,
    "cat": "unarmed",
    "newNpc": {
      "key": "kongtong-rank1",
      "name": "唐松",
      "title": "崆峒派長老",
      "gender": "male",
      "ids": [
        "唐松"
      ],
      "desc": "崆峒派長老唐松，崆峒派的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "baituo",
    "room": "w-xiake/villa-gate",
    "level": 90,
    "cat": "staff",
    "newNpc": {
      "key": "baituo-rank1",
      "name": "歐陽霽",
      "title": "白駝山莊主",
      "gender": "male",
      "ids": [
        "歐陽霽"
      ],
      "desc": "白駝山莊主歐陽霽，白駝山的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "xingxiu",
    "room": "w-xiake/west-gate",
    "level": 85,
    "cat": "unarmed",
    "newNpc": {
      "key": "xingxiu-rank1",
      "name": "摘星客",
      "title": "星宿派大弟子",
      "gender": "male",
      "ids": [
        "摘星客"
      ],
      "desc": "星宿派大弟子摘星客，星宿派的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "shenlong",
    "room": "w-xiake/ferry",
    "level": 80,
    "cat": "unarmed",
    "newNpc": {
      "key": "shenlong-rank1",
      "name": "許寒亭",
      "title": "神龍教青龍使",
      "gender": "male",
      "ids": [
        "許寒亭"
      ],
      "desc": "神龍教青龍使許寒亭，神龍教的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "dali",
    "room": "w-xiake/dali-city",
    "level": 90,
    "cat": "unarmed",
    "newNpc": {
      "key": "dali-rank1",
      "name": "段明慶",
      "title": "大理段氏世子",
      "gender": "male",
      "ids": [
        "段明慶"
      ],
      "desc": "大理段氏世子段明慶，大理段氏的入門師父，在此接引有志投身本門的弟子。"
    }
  },
  {
    "family": "xueshan",
    "room": "w-xiake/escort",
    "level": 80,
    "cat": "sword",
    "newNpc": {
      "key": "xueshan-rank1",
      "name": "白雪峰",
      "title": "雪山派長老",
      "gender": "male",
      "ids": [
        "白雪峰"
      ],
      "desc": "雪山派長老白雪峰，雪山派的入門師父，在此接引有志投身本門的弟子。"
    }
  }
];
export const EXTRA_RANK2_PLAN = [
  {
    "family": "ap-knights",
    "name": "AP 騎士團",
    "action": "X",
    "oldRank1Id": "capital/ap-knights-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "ap-knights-rank1",
      "npcId": "capital/ap-knights-rank1",
      "name": "星野嵐",
      "title": "AP騎士團團長",
      "level": 75,
      "room": "capital/plaza",
      "arts": [
        "ap-shenghuan-jian",
        "ap-shengdun-zhan"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "ap-knights-rank2",
      "npcId": "capital/ap-knights-rank2",
      "name": "艾德蒙",
      "title": "AP騎士團大團長",
      "level": 100,
      "room": "capital/plaza",
      "arts": [
        "ap-shenghuan-jian",
        "ap-shengdun-zhan"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "AP 騎士團：星野嵐（rank1）→ 艾德蒙（rank2）。"
  },
  {
    "family": "fillmore-knights",
    "name": "費摩爾騎士團",
    "action": "X",
    "oldRank1Id": "capital/fillmore-knights-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "fillmore-knights-rank1",
      "npcId": "capital/fillmore-knights-rank1",
      "name": "費迪南",
      "title": "費摩爾騎士團團長",
      "level": 85,
      "room": "capital/knight-hall",
      "arts": [
        "fillmore-tiebi-jian",
        "fillmore-wangzuo-zhan"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "fillmore-knights-rank2",
      "npcId": "capital/fillmore-knights-rank2",
      "name": "莫里斯",
      "title": "費摩爾騎士團大團長",
      "level": 110,
      "room": "capital/knight-hall",
      "arts": [
        "fillmore-tiebi-jian",
        "fillmore-wangzuo-zhan"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "費摩爾騎士團：費迪南（rank1）→ 莫里斯（rank2）。"
  },
  {
    "family": "norton-paladins",
    "name": "諾頓聖騎士團",
    "action": "X",
    "oldRank1Id": "w-eastern/norton-paladins-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "norton-paladins-rank1",
      "npcId": "w-eastern/norton-paladins-rank1",
      "name": "諾伯特",
      "title": "諾頓聖騎士團團長",
      "level": 80,
      "room": "w-eastern/ferry",
      "arts": [
        "norton-shengguang-qiang",
        "norton-shengdian-wei"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "norton-paladins-rank2",
      "npcId": "w-eastern/norton-paladins-rank2",
      "name": "蘭斯洛",
      "title": "諾頓聖騎士團大團長",
      "level": 105,
      "room": "w-eastern/ferry",
      "arts": [
        "norton-shengguang-qiang",
        "norton-shengdian-wei"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "諾頓聖騎士團：諾伯特（rank1）→ 蘭斯洛（rank2）。"
  },
  {
    "family": "xueyin-villa",
    "name": "雪吟莊",
    "action": "X",
    "oldRank1Id": "w-eastern/xueyin-villa-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "xueyin-villa-rank1",
      "npcId": "w-eastern/xueyin-villa-rank1",
      "name": "雪千尋",
      "title": "雪吟莊莊主",
      "level": 90,
      "room": "w-eastern/entry",
      "arts": [
        "xueyin-hanmei-jian",
        "xueyin-bingxin-jue"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "xueyin-villa-rank2",
      "npcId": "w-eastern/xueyin-villa-rank2",
      "name": "梅若寒",
      "title": "雪吟莊大莊主",
      "level": 115,
      "room": "w-eastern/entry",
      "arts": [
        "xueyin-hanmei-jian",
        "xueyin-bingxin-jue"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "雪吟莊：雪千尋（rank1）→ 梅若寒（rank2）。"
  },
  {
    "family": "juedao",
    "name": "絕刀盟",
    "action": "X",
    "oldRank1Id": "w-dream/juedao-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "juedao-rank1",
      "npcId": "w-dream/juedao-rank1",
      "name": "刀無極",
      "title": "絕刀盟盟主",
      "level": 85,
      "room": "w-dream/plaza",
      "arts": [
        "juedao-duanhun-zhan",
        "juedao-xuedao-lue"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "juedao-rank2",
      "npcId": "w-dream/juedao-rank2",
      "name": "絕千山",
      "title": "絕刀盟大盟主",
      "level": 110,
      "room": "w-dream/plaza",
      "arts": [
        "juedao-duanhun-zhan",
        "juedao-xuedao-lue"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "絕刀盟：刀無極（rank1）→ 絕千山（rank2）。"
  },
  {
    "family": "fuwei",
    "name": "福威鏢局",
    "action": "X",
    "oldRank1Id": "w-jianghu/fuwei-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "fuwei-rank1",
      "npcId": "w-jianghu/fuwei-rank1",
      "name": "林震遠",
      "title": "福威鏢局總鏢頭",
      "level": 70,
      "room": "w-jianghu/plaza",
      "arts": [
        "fuwei-wei-yuan-dao",
        "fuwei-duanhun-biao"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "fuwei-rank2",
      "npcId": "w-jianghu/fuwei-rank2",
      "name": "鏢無悔",
      "title": "福威鏢局大總鏢頭",
      "level": 95,
      "room": "w-jianghu/plaza",
      "arts": [
        "fuwei-wei-yuan-dao",
        "fuwei-duanhun-biao"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "福威鏢局：林震遠（rank1）→ 鏢無悔（rank2）。"
  },
  {
    "family": "meizhuang",
    "name": "江南梅莊",
    "action": "X",
    "oldRank1Id": "w-jianghu/meizhuang-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "meizhuang-rank1",
      "npcId": "w-jianghu/meizhuang-rank1",
      "name": "梅輕寒",
      "title": "梅莊莊主",
      "level": 85,
      "room": "w-jianghu/inn",
      "arts": [
        "meizhuang-hanmei-jian",
        "meizhuang-anxiang-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "meizhuang-rank2",
      "npcId": "w-jianghu/meizhuang-rank2",
      "name": "江南月",
      "title": "梅莊大莊主",
      "level": 110,
      "room": "w-jianghu/inn",
      "arts": [
        "meizhuang-hanmei-jian",
        "meizhuang-anxiang-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "江南梅莊：梅輕寒（rank1）→ 江南月（rank2）。"
  },
  {
    "family": "murong",
    "name": "慕容世家",
    "action": "X",
    "oldRank1Id": "w-xiake/murong-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "murong-rank1",
      "npcId": "w-xiake/murong-rank1",
      "name": "慕容澈",
      "title": "慕容世家家主",
      "level": 95,
      "room": "w-xiake/east-street",
      "arts": [
        "murong-douzhuang-jian",
        "murong-gusu-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "murong-rank2",
      "npcId": "w-xiake/murong-rank2",
      "name": "慕容雲",
      "title": "慕容世家太上家主",
      "level": 120,
      "room": "w-xiake/east-street",
      "arts": [
        "murong-douzhuang-jian",
        "murong-gusu-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "慕容世家：慕容澈（rank1）→ 慕容雲（rank2）。"
  },
  {
    "family": "baijian",
    "name": "拜劍山莊",
    "action": "X",
    "oldRank1Id": "w-fengyun/baijian-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "baijian-rank1",
      "npcId": "w-fengyun/baijian-rank1",
      "name": "拜劍塵",
      "title": "拜劍山莊莊主",
      "level": 100,
      "room": "w-fengyun/stands",
      "arts": [
        "baijian-wenjian-jue",
        "baijian-wuqing-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "baijian-rank2",
      "npcId": "w-fengyun/baijian-rank2",
      "name": "劍無歸",
      "title": "拜劍山莊大莊主",
      "level": 125,
      "room": "w-fengyun/stands",
      "arts": [
        "baijian-wenjian-jue",
        "baijian-wuqing-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "拜劍山莊：拜劍塵（rank1）→ 劍無歸（rank2）。"
  },
  {
    "family": "jinqian",
    "name": "金錢幫",
    "action": "X",
    "oldRank1Id": "w-fengyun/jinqian-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "jinqian-rank1",
      "npcId": "w-fengyun/jinqian-rank1",
      "name": "錢通神",
      "title": "金錢幫幫主",
      "level": 95,
      "room": "w-fengyun/tea-pavilion",
      "arts": [
        "jinqian-tongshen-dao",
        "jinqian-fugui-dao"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "jinqian-rank2",
      "npcId": "w-fengyun/jinqian-rank2",
      "name": "金滿堂",
      "title": "金錢幫大幫主",
      "level": 120,
      "room": "w-fengyun/tea-pavilion",
      "arts": [
        "jinqian-tongshen-dao",
        "jinqian-fugui-dao"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "金錢幫：錢通神（rank1）→ 金滿堂（rank2）。"
  },
  {
    "family": "elf-rangers",
    "name": "精靈遊俠團",
    "action": "X",
    "oldRank1Id": "w-kok/elf-rangers-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "elf-rangers-rank1",
      "npcId": "w-kok/elf-rangers-rank1",
      "name": "艾莉亞",
      "title": "精靈遊俠團團長",
      "level": 90,
      "room": "w-kok/redstone-gate",
      "arts": [
        "elf-linjian-jian",
        "elf-xingyue-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "elf-rangers-rank2",
      "npcId": "w-kok/elf-rangers-rank2",
      "name": "瑟蘭迪",
      "title": "精靈遊俠團大團長",
      "level": 115,
      "room": "w-kok/redstone-gate",
      "arts": [
        "elf-linjian-jian",
        "elf-xingyue-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "精靈遊俠團：艾莉亞（rank1）→ 瑟蘭迪（rank2）。"
  },
  {
    "family": "necro-council",
    "name": "死靈議會",
    "action": "X",
    "oldRank1Id": "w-kok/necro-council-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "necro-council-rank1",
      "npcId": "w-kok/necro-council-rank1",
      "name": "莫爾文",
      "title": "死靈議會議長",
      "level": 100,
      "room": "w-kok/tavern",
      "arts": [
        "necro-baigu-zhou",
        "necro-mingfu-yu"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "necro-council-rank2",
      "npcId": "w-kok/necro-council-rank2",
      "name": "瓦倫丁",
      "title": "死靈議會大議長",
      "level": 125,
      "room": "w-kok/tavern",
      "arts": [
        "necro-baigu-zhou",
        "necro-mingfu-yu"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "死靈議會：莫爾文（rank1）→ 瓦倫丁（rank2）。"
  },
  {
    "family": "shadow-council",
    "name": "暗影議會",
    "action": "X",
    "oldRank1Id": "w-lost/shadow-council-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "shadow-council-rank1",
      "npcId": "w-lost/shadow-council-rank1",
      "name": "暗鴉",
      "title": "暗影議會議長",
      "level": 95,
      "room": "w-lost/entry",
      "arts": [
        "shadow-an-ying",
        "shadow-duohun"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "shadow-council-rank2",
      "npcId": "w-lost/shadow-council-rank2",
      "name": "影無痕",
      "title": "暗影議會大議長",
      "level": 120,
      "room": "w-lost/entry",
      "arts": [
        "shadow-an-ying",
        "shadow-duohun"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "暗影議會：暗鴉（rank1）→ 影無痕（rank2）。"
  },
  {
    "family": "kunlun",
    "name": "崑崙派",
    "action": "X",
    "oldRank1Id": "w-xiuzhen/kunlun-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "kunlun-rank1",
      "npcId": "w-xiuzhen/kunlun-rank1",
      "name": "玄清子",
      "title": "崑崙派掌教",
      "level": 110,
      "room": "w-xiuzhen/wumiao",
      "arts": [
        "kunlun-yuxu-jian",
        "kunlun-liangyi-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "kunlun-rank2",
      "npcId": "w-xiuzhen/kunlun-rank2",
      "name": "崑崙鶴",
      "title": "崑崙派大掌教",
      "level": 135,
      "room": "w-xiuzhen/wumiao",
      "arts": [
        "kunlun-yuxu-jian",
        "kunlun-liangyi-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "崑崙派：玄清子（rank1）→ 崑崙鶴（rank2）。"
  },
  {
    "family": "tiandu",
    "name": "天都",
    "action": "X",
    "oldRank1Id": "w-pili/tiandu-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "tiandu-rank1",
      "npcId": "w-pili/tiandu-rank1",
      "name": "天都劍客",
      "title": "天都武君",
      "level": 130,
      "room": "w-pili/sect-square",
      "arts": [
        "tiandu-wujun-jian",
        "tiandu-shenpan-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "tiandu-rank2",
      "npcId": "w-pili/tiandu-rank2",
      "name": "羅天武",
      "title": "天都大武君",
      "level": 160,
      "room": "w-pili/sect-square",
      "arts": [
        "tiandu-wujun-jian",
        "tiandu-shenpan-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "天都：天都劍客（rank1）→ 羅天武（rank2）。"
  },
  {
    "family": "emei",
    "name": "峨嵋派",
    "action": "X",
    "oldRank1Id": "w-xiake/emei-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "emei-rank1",
      "npcId": "w-xiake/emei-rank1",
      "name": "清月師太",
      "title": "峨嵋派師太",
      "level": 80,
      "room": "w-xiake/teahouse",
      "arts": [
        "emei-jianfa",
        "jinding-mianzhang"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "emei-rank2",
      "npcId": "w-xiake/emei-rank2",
      "name": "慧照師太",
      "title": "峨嵋派掌門",
      "level": 105,
      "room": "w-xiake/teahouse",
      "arts": [
        "emei-jianfa",
        "jinding-mianzhang"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "峨嵋派：清月師太（rank1）→ 慧照師太（rank2）。"
  },
  {
    "family": "kongtong",
    "name": "崆峒派",
    "action": "X",
    "oldRank1Id": "w-xiake/kongtong-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "kongtong-rank1",
      "npcId": "w-xiake/kongtong-rank1",
      "name": "唐松",
      "title": "崆峒派長老",
      "level": 85,
      "room": "w-xiake/main-street",
      "arts": [
        "qishang-quan",
        "kongtong-fuhu"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "kongtong-rank2",
      "npcId": "w-xiake/kongtong-rank2",
      "name": "宗岩",
      "title": "崆峒派掌門",
      "level": 110,
      "room": "w-xiake/main-street",
      "arts": [
        "qishang-quan",
        "kongtong-fuhu"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "崆峒派：唐松（rank1）→ 宗岩（rank2）。"
  },
  {
    "family": "baituo",
    "name": "白駝山",
    "action": "X",
    "oldRank1Id": "w-xiake/baituo-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "baituo-rank1",
      "npcId": "w-xiake/baituo-rank1",
      "name": "歐陽霽",
      "title": "白駝山莊主",
      "level": 90,
      "room": "w-xiake/villa-gate",
      "arts": [
        "hamagong",
        "lingshe-zhangfa"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "baituo-rank2",
      "npcId": "w-xiake/baituo-rank2",
      "name": "歐陽寒",
      "title": "白駝山莊老莊主",
      "level": 115,
      "room": "w-xiake/villa-gate",
      "arts": [
        "hamagong",
        "lingshe-zhangfa"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "白駝山：歐陽霽（rank1）→ 歐陽寒（rank2）。"
  },
  {
    "family": "xingxiu",
    "name": "星宿派",
    "action": "X",
    "oldRank1Id": "w-xiake/xingxiu-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "xingxiu-rank1",
      "npcId": "w-xiake/xingxiu-rank1",
      "name": "摘星客",
      "title": "星宿派大弟子",
      "level": 85,
      "room": "w-xiake/west-gate",
      "arts": [
        "xingxiu-fushi-zhang",
        "xingxiu-sanyin-zhua"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "xingxiu-rank2",
      "npcId": "w-xiake/xingxiu-rank2",
      "name": "星宿老祖",
      "title": "星宿派掌門",
      "level": 110,
      "room": "w-xiake/west-gate",
      "arts": [
        "xingxiu-fushi-zhang",
        "xingxiu-sanyin-zhua"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "星宿派：摘星客（rank1）→ 星宿老祖（rank2）。"
  },
  {
    "family": "shenlong",
    "name": "神龍教",
    "action": "X",
    "oldRank1Id": "w-xiake/shenlong-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "shenlong-rank1",
      "npcId": "w-xiake/shenlong-rank1",
      "name": "許寒亭",
      "title": "神龍教青龍使",
      "level": 80,
      "room": "w-xiake/ferry",
      "arts": [
        "shenlong-sanbian",
        "huagu-mianzhang"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "shenlong-rank2",
      "npcId": "w-xiake/shenlong-rank2",
      "name": "洪玄通",
      "title": "神龍教教主",
      "level": 105,
      "room": "w-xiake/ferry",
      "arts": [
        "shenlong-sanbian",
        "huagu-mianzhang"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "神龍教：許寒亭（rank1）→ 洪玄通（rank2）。"
  },
  {
    "family": "dali",
    "name": "大理段氏",
    "action": "X",
    "oldRank1Id": "w-xiake/dali-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "dali-rank1",
      "npcId": "w-xiake/dali-rank1",
      "name": "段明慶",
      "title": "大理段氏世子",
      "level": 90,
      "room": "w-xiake/dali-city",
      "arts": [
        "yiyang-zhi",
        "liumai-shenjian"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "dali-rank2",
      "npcId": "w-xiake/dali-rank2",
      "name": "段天龍",
      "title": "大理段氏皇帝",
      "level": 115,
      "room": "w-xiake/dali-city",
      "arts": [
        "yiyang-zhi",
        "liumai-shenjian"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "大理段氏：段明慶（rank1）→ 段天龍（rank2）。"
  },
  {
    "family": "xueshan",
    "name": "雪山派",
    "action": "X",
    "oldRank1Id": "w-xiake/xueshan-rank1",
    "finalRank1": {
      "existing": true,
      "newNpc": true,
      "key": "xueshan-rank1",
      "npcId": "w-xiake/xueshan-rank1",
      "name": "白雪峰",
      "title": "雪山派長老",
      "level": 80,
      "room": "w-xiake/escort",
      "arts": [
        "xueshan-hanmei-jian",
        "xueshan-guhong-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "finalRank2": {
      "existing": false,
      "newNpc": true,
      "key": "xueshan-rank2",
      "npcId": "w-xiake/xueshan-rank2",
      "name": "白寒松",
      "title": "雪山派掌門",
      "level": 105,
      "room": "w-xiake/escort",
      "arts": [
        "xueshan-hanmei-jian",
        "xueshan-guhong-jian"
      ],
      "gear": {},
      "needPoem": true
    },
    "note": "雪山派：白雪峰（rank1）→ 白寒松（rank2）。"
  }
];
export const EXTRA_SECT_ITEMS = {
  "capital/ap-knights-weapon": {
    "name": "星環騎士劍",
    "ids": [
      "ap-knights weapon",
      "星環騎士劍"
    ],
    "unit": "把",
    "desc": "AP 騎士團的招牌兵器星環騎士劍，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "sword",
      "damage": 28
    },
    "req": {
      "realm": "zhuji"
    },
    "value": 7600,
    "weight": 2
  },
  "capital/ap-knights-robe": {
    "name": "AP 騎士團戰袍",
    "ids": [
      "ap-knights armor",
      "AP 騎士團戰袍"
    ],
    "unit": "件",
    "desc": "AP 騎士團弟子所穿的AP 騎士團戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "capital/ap-knights-manual": {
    "name": "《星環聖鬥氣》",
    "ids": [
      "ap-knights manual",
      "book",
      "manual",
      "星環聖鬥氣"
    ],
    "unit": "冊",
    "desc": "AP 騎士團的本門內功星環聖鬥氣秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "ap-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "capital/ap-knights-token": {
    "name": "AP 騎士團令牌",
    "ids": [
      "ap-knights token",
      "token",
      "AP 騎士團令牌"
    ],
    "unit": "面",
    "desc": "AP 騎士團頒給門下弟子的AP 騎士團令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "capital/fillmore-knights-weapon": {
    "name": "費摩爾鐵劍",
    "ids": [
      "fillmore-knights weapon",
      "費摩爾鐵劍"
    ],
    "unit": "把",
    "desc": "費摩爾騎士團的招牌兵器費摩爾鐵劍，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "sword",
      "damage": 28
    },
    "req": {
      "realm": "zhuji"
    },
    "value": 7600,
    "weight": 2
  },
  "capital/fillmore-knights-robe": {
    "name": "費摩爾騎士團戰袍",
    "ids": [
      "fillmore-knights armor",
      "費摩爾騎士團戰袍"
    ],
    "unit": "件",
    "desc": "費摩爾騎士團弟子所穿的費摩爾騎士團戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "capital/fillmore-knights-manual": {
    "name": "《費摩爾鐵壁功》",
    "ids": [
      "fillmore-knights manual",
      "book",
      "manual",
      "費摩爾鐵壁功"
    ],
    "unit": "冊",
    "desc": "費摩爾騎士團的本門內功費摩爾鐵壁功秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "fillmore-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "capital/fillmore-knights-token": {
    "name": "費摩爾騎士團令牌",
    "ids": [
      "fillmore-knights token",
      "token",
      "費摩爾騎士團令牌"
    ],
    "unit": "面",
    "desc": "費摩爾騎士團頒給門下弟子的費摩爾騎士團令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-eastern/norton-paladins-weapon": {
    "name": "諾頓聖光長槍",
    "ids": [
      "norton-paladins weapon",
      "諾頓聖光長槍"
    ],
    "unit": "柄",
    "desc": "諾頓聖騎士團的招牌兵器諾頓聖光長槍，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "staff",
      "damage": 26
    },
    "req": {
      "realm": "zhuji"
    },
    "value": 7600,
    "weight": 2
  },
  "w-eastern/norton-paladins-robe": {
    "name": "諾頓聖騎士團戰袍",
    "ids": [
      "norton-paladins armor",
      "諾頓聖騎士團戰袍"
    ],
    "unit": "件",
    "desc": "諾頓聖騎士團弟子所穿的諾頓聖騎士團戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-eastern/norton-paladins-manual": {
    "name": "《諾頓聖光訣》",
    "ids": [
      "norton-paladins manual",
      "book",
      "manual",
      "諾頓聖光訣"
    ],
    "unit": "冊",
    "desc": "諾頓聖騎士團的本門內功諾頓聖光訣秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "norton-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-eastern/norton-paladins-token": {
    "name": "諾頓聖騎士團令牌",
    "ids": [
      "norton-paladins token",
      "token",
      "諾頓聖騎士團令牌"
    ],
    "unit": "面",
    "desc": "諾頓聖騎士團頒給門下弟子的諾頓聖騎士團令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-eastern/xueyin-villa-weapon": {
    "name": "雪吟寒劍",
    "ids": [
      "xueyin-villa weapon",
      "雪吟寒劍"
    ],
    "unit": "把",
    "desc": "雪吟莊的招牌兵器雪吟寒劍，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "sword",
      "damage": 26
    },
    "req": {
      "realm": "zhuji"
    },
    "value": 7600,
    "weight": 2
  },
  "w-eastern/xueyin-villa-robe": {
    "name": "雪吟莊戰袍",
    "ids": [
      "xueyin-villa armor",
      "雪吟莊戰袍"
    ],
    "unit": "件",
    "desc": "雪吟莊弟子所穿的雪吟莊戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-eastern/xueyin-villa-manual": {
    "name": "《雪吟寒心訣》",
    "ids": [
      "xueyin-villa manual",
      "book",
      "manual",
      "雪吟寒心訣"
    ],
    "unit": "冊",
    "desc": "雪吟莊的本門內功雪吟寒心訣秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "xueyin-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-eastern/xueyin-villa-token": {
    "name": "雪吟莊令牌",
    "ids": [
      "xueyin-villa token",
      "token",
      "雪吟莊令牌"
    ],
    "unit": "面",
    "desc": "雪吟莊頒給門下弟子的雪吟莊令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-dream/juedao-weapon": {
    "name": "絕刀斷魂刀",
    "ids": [
      "juedao weapon",
      "絕刀斷魂刀"
    ],
    "unit": "把",
    "desc": "絕刀盟的招牌兵器絕刀斷魂刀，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "blade",
      "damage": 28
    },
    "req": {
      "realm": "zhuji"
    },
    "value": 7600,
    "weight": 2
  },
  "w-dream/juedao-robe": {
    "name": "絕刀盟戰袍",
    "ids": [
      "juedao armor",
      "絕刀盟戰袍"
    ],
    "unit": "件",
    "desc": "絕刀盟弟子所穿的絕刀盟戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-dream/juedao-manual": {
    "name": "《絕刀斷魂勁》",
    "ids": [
      "juedao manual",
      "book",
      "manual",
      "絕刀斷魂勁"
    ],
    "unit": "冊",
    "desc": "絕刀盟的本門內功絕刀斷魂勁秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "juedao-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-dream/juedao-token": {
    "name": "絕刀盟令牌",
    "ids": [
      "juedao token",
      "token",
      "絕刀盟令牌"
    ],
    "unit": "面",
    "desc": "絕刀盟頒給門下弟子的絕刀盟令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-jianghu/fuwei-weapon": {
    "name": "福威威遠刀",
    "ids": [
      "fuwei weapon",
      "福威威遠刀"
    ],
    "unit": "把",
    "desc": "福威鏢局的招牌兵器福威威遠刀，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "blade",
      "damage": 30
    },
    "req": {
      "realm": "zhuji"
    },
    "value": 7600,
    "weight": 2
  },
  "w-jianghu/fuwei-robe": {
    "name": "福威鏢局戰袍",
    "ids": [
      "fuwei armor",
      "福威鏢局戰袍"
    ],
    "unit": "件",
    "desc": "福威鏢局弟子所穿的福威鏢局戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-jianghu/fuwei-manual": {
    "name": "《威遠鏢行氣》",
    "ids": [
      "fuwei manual",
      "book",
      "manual",
      "威遠鏢行氣"
    ],
    "unit": "冊",
    "desc": "福威鏢局的本門內功威遠鏢行氣秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "fuwei-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-jianghu/fuwei-token": {
    "name": "福威鏢局令牌",
    "ids": [
      "fuwei token",
      "token",
      "福威鏢局令牌"
    ],
    "unit": "面",
    "desc": "福威鏢局頒給門下弟子的福威鏢局令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-jianghu/meizhuang-weapon": {
    "name": "梅莊寒梅寶劍",
    "ids": [
      "meizhuang weapon",
      "梅莊寒梅寶劍"
    ],
    "unit": "把",
    "desc": "江南梅莊的招牌兵器梅莊寒梅寶劍，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "sword",
      "damage": 30
    },
    "req": {
      "realm": "zhuji"
    },
    "value": 7600,
    "weight": 2
  },
  "w-jianghu/meizhuang-robe": {
    "name": "江南梅莊戰袍",
    "ids": [
      "meizhuang armor",
      "江南梅莊戰袍"
    ],
    "unit": "件",
    "desc": "江南梅莊弟子所穿的江南梅莊戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-jianghu/meizhuang-manual": {
    "name": "《梅莊寒梅功》",
    "ids": [
      "meizhuang manual",
      "book",
      "manual",
      "梅莊寒梅功"
    ],
    "unit": "冊",
    "desc": "江南梅莊的本門內功梅莊寒梅功秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "meizhuang-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-jianghu/meizhuang-token": {
    "name": "江南梅莊令牌",
    "ids": [
      "meizhuang token",
      "token",
      "江南梅莊令牌"
    ],
    "unit": "面",
    "desc": "江南梅莊頒給門下弟子的江南梅莊令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-xiake/murong-weapon": {
    "name": "慕容龍泉劍",
    "ids": [
      "murong weapon",
      "慕容龍泉劍"
    ],
    "unit": "把",
    "desc": "慕容世家的招牌兵器慕容龍泉劍，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "sword",
      "damage": 32
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-xiake/murong-robe": {
    "name": "慕容世家戰袍",
    "ids": [
      "murong armor",
      "慕容世家戰袍"
    ],
    "unit": "件",
    "desc": "慕容世家弟子所穿的慕容世家戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-xiake/murong-manual": {
    "name": "《慕容斗轉心法》",
    "ids": [
      "murong manual",
      "book",
      "manual",
      "慕容斗轉心法"
    ],
    "unit": "冊",
    "desc": "慕容世家的本門內功慕容斗轉心法秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "murong-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-xiake/murong-token": {
    "name": "慕容世家令牌",
    "ids": [
      "murong token",
      "token",
      "慕容世家令牌"
    ],
    "unit": "面",
    "desc": "慕容世家頒給門下弟子的慕容世家令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-fengyun/baijian-weapon": {
    "name": "拜劍無歸劍",
    "ids": [
      "baijian weapon",
      "拜劍無歸劍"
    ],
    "unit": "把",
    "desc": "拜劍山莊的招牌兵器拜劍無歸劍，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "sword",
      "damage": 32
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-fengyun/baijian-robe": {
    "name": "拜劍山莊戰袍",
    "ids": [
      "baijian armor",
      "拜劍山莊戰袍"
    ],
    "unit": "件",
    "desc": "拜劍山莊弟子所穿的拜劍山莊戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-fengyun/baijian-manual": {
    "name": "《拜劍心訣》",
    "ids": [
      "baijian manual",
      "book",
      "manual",
      "拜劍心訣"
    ],
    "unit": "冊",
    "desc": "拜劍山莊的本門內功拜劍心訣秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "baijian-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-fengyun/baijian-token": {
    "name": "拜劍山莊令牌",
    "ids": [
      "baijian token",
      "token",
      "拜劍山莊令牌"
    ],
    "unit": "面",
    "desc": "拜劍山莊頒給門下弟子的拜劍山莊令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-fengyun/jinqian-weapon": {
    "name": "金錢通神寶刀",
    "ids": [
      "jinqian weapon",
      "金錢通神寶刀"
    ],
    "unit": "把",
    "desc": "金錢幫的招牌兵器金錢通神寶刀，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "blade",
      "damage": 32
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-fengyun/jinqian-robe": {
    "name": "金錢幫戰袍",
    "ids": [
      "jinqian armor",
      "金錢幫戰袍"
    ],
    "unit": "件",
    "desc": "金錢幫弟子所穿的金錢幫戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-fengyun/jinqian-manual": {
    "name": "《金錢通神功》",
    "ids": [
      "jinqian manual",
      "book",
      "manual",
      "金錢通神功"
    ],
    "unit": "冊",
    "desc": "金錢幫的本門內功金錢通神功秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "jinqian-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-fengyun/jinqian-token": {
    "name": "金錢幫令牌",
    "ids": [
      "jinqian token",
      "token",
      "金錢幫令牌"
    ],
    "unit": "面",
    "desc": "金錢幫頒給門下弟子的金錢幫令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-kok/elf-rangers-weapon": {
    "name": "精靈月影劍",
    "ids": [
      "elf-rangers weapon",
      "精靈月影劍"
    ],
    "unit": "把",
    "desc": "精靈遊俠團的招牌兵器精靈月影劍，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "sword",
      "damage": 34
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-kok/elf-rangers-robe": {
    "name": "精靈遊俠團戰袍",
    "ids": [
      "elf-rangers armor",
      "精靈遊俠團戰袍"
    ],
    "unit": "件",
    "desc": "精靈遊俠團弟子所穿的精靈遊俠團戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-kok/elf-rangers-manual": {
    "name": "《精靈遊俠靈息》",
    "ids": [
      "elf-rangers manual",
      "book",
      "manual",
      "精靈遊俠靈息"
    ],
    "unit": "冊",
    "desc": "精靈遊俠團的本門內功精靈遊俠靈息秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "elf-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-kok/elf-rangers-token": {
    "name": "精靈遊俠團令牌",
    "ids": [
      "elf-rangers token",
      "token",
      "精靈遊俠團令牌"
    ],
    "unit": "面",
    "desc": "精靈遊俠團頒給門下弟子的精靈遊俠團令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-kok/necro-council-weapon": {
    "name": "死靈枯骨杖",
    "ids": [
      "necro-council weapon",
      "死靈枯骨杖"
    ],
    "unit": "根",
    "desc": "死靈議會的招牌兵器死靈枯骨杖，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "spells",
      "damage": 34
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-kok/necro-council-robe": {
    "name": "死靈議會戰袍",
    "ids": [
      "necro-council armor",
      "死靈議會戰袍"
    ],
    "unit": "件",
    "desc": "死靈議會弟子所穿的死靈議會戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-kok/necro-council-manual": {
    "name": "《死靈議會冥息》",
    "ids": [
      "necro-council manual",
      "book",
      "manual",
      "死靈議會冥息"
    ],
    "unit": "冊",
    "desc": "死靈議會的本門內功死靈議會冥息秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "necro-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-kok/necro-council-token": {
    "name": "死靈議會令牌",
    "ids": [
      "necro-council token",
      "token",
      "死靈議會令牌"
    ],
    "unit": "面",
    "desc": "死靈議會頒給門下弟子的死靈議會令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-lost/shadow-council-weapon": {
    "name": "暗影無痕刃",
    "ids": [
      "shadow-council weapon",
      "暗影無痕刃"
    ],
    "unit": "把",
    "desc": "暗影議會的招牌兵器暗影無痕刃，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "blade",
      "damage": 34
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-lost/shadow-council-robe": {
    "name": "暗影議會戰袍",
    "ids": [
      "shadow-council armor",
      "暗影議會戰袍"
    ],
    "unit": "件",
    "desc": "暗影議會弟子所穿的暗影議會戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-lost/shadow-council-manual": {
    "name": "《暗影議會影息》",
    "ids": [
      "shadow-council manual",
      "book",
      "manual",
      "暗影議會影息"
    ],
    "unit": "冊",
    "desc": "暗影議會的本門內功暗影議會影息秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "shadow-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-lost/shadow-council-token": {
    "name": "暗影議會令牌",
    "ids": [
      "shadow-council token",
      "token",
      "暗影議會令牌"
    ],
    "unit": "面",
    "desc": "暗影議會頒給門下弟子的暗影議會令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-xiuzhen/kunlun-weapon": {
    "name": "崑崙玉虛寶劍",
    "ids": [
      "kunlun weapon",
      "崑崙玉虛寶劍"
    ],
    "unit": "把",
    "desc": "崑崙派的招牌兵器崑崙玉虛寶劍，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "sword",
      "damage": 33
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-xiuzhen/kunlun-robe": {
    "name": "崑崙派戰袍",
    "ids": [
      "kunlun armor",
      "崑崙派戰袍"
    ],
    "unit": "件",
    "desc": "崑崙派弟子所穿的崑崙派戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-xiuzhen/kunlun-manual": {
    "name": "《崑崙玄清功》",
    "ids": [
      "kunlun manual",
      "book",
      "manual",
      "崑崙玄清功"
    ],
    "unit": "冊",
    "desc": "崑崙派的本門內功崑崙玄清功秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "kunlun-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-xiuzhen/kunlun-token": {
    "name": "崑崙派令牌",
    "ids": [
      "kunlun token",
      "token",
      "崑崙派令牌"
    ],
    "unit": "面",
    "desc": "崑崙派頒給門下弟子的崑崙派令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-pili/tiandu-weapon": {
    "name": "天都武君寶劍",
    "ids": [
      "tiandu weapon",
      "天都武君寶劍"
    ],
    "unit": "把",
    "desc": "天都的招牌兵器天都武君寶劍，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "sword",
      "damage": 36
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-pili/tiandu-robe": {
    "name": "天都戰袍",
    "ids": [
      "tiandu armor",
      "天都戰袍"
    ],
    "unit": "件",
    "desc": "天都弟子所穿的天都戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-pili/tiandu-manual": {
    "name": "《天都武君心法》",
    "ids": [
      "tiandu manual",
      "book",
      "manual",
      "天都武君心法"
    ],
    "unit": "冊",
    "desc": "天都的本門內功天都武君心法秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "tiandu-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-pili/tiandu-token": {
    "name": "天都令牌",
    "ids": [
      "tiandu token",
      "token",
      "天都令牌"
    ],
    "unit": "面",
    "desc": "天都頒給門下弟子的天都令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-xiake/emei-weapon": {
    "name": "峨嵋清霜劍",
    "ids": [
      "emei weapon",
      "峨嵋清霜劍"
    ],
    "unit": "把",
    "desc": "峨嵋派的招牌兵器峨嵋清霜劍，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "sword",
      "damage": 32
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-xiake/emei-robe": {
    "name": "峨嵋派戰袍",
    "ids": [
      "emei armor",
      "峨嵋派戰袍"
    ],
    "unit": "件",
    "desc": "峨嵋派弟子所穿的峨嵋派戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-xiake/emei-manual": {
    "name": "《峨嵋清心訣》",
    "ids": [
      "emei manual",
      "book",
      "manual",
      "峨嵋清心訣"
    ],
    "unit": "冊",
    "desc": "峨嵋派的本門內功峨嵋清心訣秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "emei-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-xiake/emei-token": {
    "name": "峨嵋派令牌",
    "ids": [
      "emei token",
      "token",
      "峨嵋派令牌"
    ],
    "unit": "面",
    "desc": "峨嵋派頒給門下弟子的峨嵋派令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-xiake/kongtong-weapon": {
    "name": "崆峒伏虎拳套",
    "ids": [
      "kongtong weapon",
      "崆峒伏虎拳套"
    ],
    "unit": "副",
    "desc": "崆峒派的招牌兵器崆峒伏虎拳套，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "unarmed",
      "damage": 32
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-xiake/kongtong-robe": {
    "name": "崆峒派戰袍",
    "ids": [
      "kongtong armor",
      "崆峒派戰袍"
    ],
    "unit": "件",
    "desc": "崆峒派弟子所穿的崆峒派戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-xiake/kongtong-manual": {
    "name": "《崆峒混元功》",
    "ids": [
      "kongtong manual",
      "book",
      "manual",
      "崆峒混元功"
    ],
    "unit": "冊",
    "desc": "崆峒派的本門內功崆峒混元功秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "kongtong-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-xiake/kongtong-token": {
    "name": "崆峒派令牌",
    "ids": [
      "kongtong token",
      "token",
      "崆峒派令牌"
    ],
    "unit": "面",
    "desc": "崆峒派頒給門下弟子的崆峒派令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-xiake/baituo-weapon": {
    "name": "白駝靈蛇杖",
    "ids": [
      "baituo weapon",
      "白駝靈蛇杖"
    ],
    "unit": "柄",
    "desc": "白駝山的招牌兵器白駝靈蛇杖，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "staff",
      "damage": 32
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-xiake/baituo-robe": {
    "name": "白駝山戰袍",
    "ids": [
      "baituo armor",
      "白駝山戰袍"
    ],
    "unit": "件",
    "desc": "白駝山弟子所穿的白駝山戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-xiake/baituo-manual": {
    "name": "《逆練九陰真經》",
    "ids": [
      "baituo manual",
      "book",
      "manual",
      "逆練九陰真經"
    ],
    "unit": "冊",
    "desc": "白駝山的本門內功逆練九陰真經秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "nilian-jiuyin",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-xiake/baituo-token": {
    "name": "白駝山令牌",
    "ids": [
      "baituo token",
      "token",
      "白駝山令牌"
    ],
    "unit": "面",
    "desc": "白駝山頒給門下弟子的白駝山令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-xiake/xingxiu-weapon": {
    "name": "星宿毒砂爪",
    "ids": [
      "xingxiu weapon",
      "星宿毒砂爪"
    ],
    "unit": "副",
    "desc": "星宿派的招牌兵器星宿毒砂爪，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "unarmed",
      "damage": 32
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-xiake/xingxiu-robe": {
    "name": "星宿派戰袍",
    "ids": [
      "xingxiu armor",
      "星宿派戰袍"
    ],
    "unit": "件",
    "desc": "星宿派弟子所穿的星宿派戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-xiake/xingxiu-manual": {
    "name": "《化功大法》",
    "ids": [
      "xingxiu manual",
      "book",
      "manual",
      "化功大法"
    ],
    "unit": "冊",
    "desc": "星宿派的本門內功化功大法秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "huagong-dafa",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-xiake/xingxiu-token": {
    "name": "星宿派令牌",
    "ids": [
      "xingxiu token",
      "token",
      "星宿派令牌"
    ],
    "unit": "面",
    "desc": "星宿派頒給門下弟子的星宿派令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-xiake/shenlong-weapon": {
    "name": "神龍玄冥拳套",
    "ids": [
      "shenlong weapon",
      "神龍玄冥拳套"
    ],
    "unit": "副",
    "desc": "神龍教的招牌兵器神龍玄冥拳套，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "unarmed",
      "damage": 32
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-xiake/shenlong-robe": {
    "name": "神龍教戰袍",
    "ids": [
      "shenlong armor",
      "神龍教戰袍"
    ],
    "unit": "件",
    "desc": "神龍教弟子所穿的神龍教戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-xiake/shenlong-manual": {
    "name": "《神龍教玄冥心法》",
    "ids": [
      "shenlong manual",
      "book",
      "manual",
      "神龍教玄冥心法"
    ],
    "unit": "冊",
    "desc": "神龍教的本門內功神龍教玄冥心法秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "shenlong-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-xiake/shenlong-token": {
    "name": "神龍教令牌",
    "ids": [
      "shenlong token",
      "token",
      "神龍教令牌"
    ],
    "unit": "面",
    "desc": "神龍教頒給門下弟子的神龍教令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-xiake/dali-weapon": {
    "name": "大理天龍拳套",
    "ids": [
      "dali weapon",
      "大理天龍拳套"
    ],
    "unit": "副",
    "desc": "大理段氏的招牌兵器大理天龍拳套，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "unarmed",
      "damage": 32
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-xiake/dali-robe": {
    "name": "大理段氏戰袍",
    "ids": [
      "dali armor",
      "大理段氏戰袍"
    ],
    "unit": "件",
    "desc": "大理段氏弟子所穿的大理段氏戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-xiake/dali-manual": {
    "name": "《段氏天龍功》",
    "ids": [
      "dali manual",
      "book",
      "manual",
      "段氏天龍功"
    ],
    "unit": "冊",
    "desc": "大理段氏的本門內功段氏天龍功秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "dali-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-xiake/dali-token": {
    "name": "大理段氏令牌",
    "ids": [
      "dali token",
      "token",
      "大理段氏令牌"
    ],
    "unit": "面",
    "desc": "大理段氏頒給門下弟子的大理段氏令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  },
  "w-xiake/xueshan-weapon": {
    "name": "雪山寒梅寶劍",
    "ids": [
      "xueshan weapon",
      "雪山寒梅寶劍"
    ],
    "unit": "把",
    "desc": "雪山派的招牌兵器雪山寒梅寶劍，以本門工藝打造，入手沉重、鋒芒內斂。",
    "type": "weapon",
    "weapon": {
      "skill": "sword",
      "damage": 32
    },
    "req": {
      "realm": "jindan"
    },
    "value": 7600,
    "weight": 2
  },
  "w-xiake/xueshan-robe": {
    "name": "雪山派戰袍",
    "ids": [
      "xueshan armor",
      "雪山派戰袍"
    ],
    "unit": "件",
    "desc": "雪山派弟子所穿的雪山派戰袍，布料密實、裁剪合身，行走江湖時可護住要害。",
    "type": "armor",
    "armor": {
      "slot": "body",
      "ac": 10
    },
    "req": {
      "realm": "lianqi"
    },
    "value": 5200,
    "weight": 3
  },
  "w-xiake/xueshan-manual": {
    "name": "《雪山寒梅內功》",
    "ids": [
      "xueshan manual",
      "book",
      "manual",
      "雪山寒梅內功"
    ],
    "unit": "冊",
    "desc": "雪山派的本門內功雪山寒梅內功秘笈，字裡行間載著行氣訣竅與入門心法。",
    "type": "book",
    "book": {
      "skill": "xueshan-force",
      "max": 130
    },
    "value": 9000,
    "weight": 1
  },
  "w-xiake/xueshan-token": {
    "name": "雪山派令牌",
    "ids": [
      "xueshan token",
      "token",
      "雪山派令牌"
    ],
    "unit": "面",
    "desc": "雪山派頒給門下弟子的雪山派令牌，正面刻著本門徽記，也是身分的憑證。",
    "type": "misc",
    "value": 3200,
    "weight": 1
  }
};
export const EXTRA_SECT_GEAR = {
  "capital/ap-knights-gloves-a": {
    "name": "AP騎士護手",
    "ids": [
      "AP騎士護手",
      "AP騎士 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以AP騎士本門工藝縫製的AP騎士護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "capital/ap-knights-gloves-b": {
    "name": "AP騎士護腕",
    "ids": [
      "AP騎士護腕",
      "AP騎士 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的AP騎士護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "capital/ap-knights-boots-a": {
    "name": "AP騎士快靴",
    "ids": [
      "AP騎士快靴",
      "AP騎士 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的AP騎士快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "capital/ap-knights-boots-b": {
    "name": "AP騎士戰靴",
    "ids": [
      "AP騎士戰靴",
      "AP騎士 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "AP騎士戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "capital/ap-knights-charm": {
    "name": "AP騎士護符",
    "ids": [
      "AP騎士護符",
      "AP騎士 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的AP騎士護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "capital/fillmore-knights-gloves-a": {
    "name": "費摩爾護手",
    "ids": [
      "費摩爾護手",
      "費摩爾 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以費摩爾本門工藝縫製的費摩爾護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "capital/fillmore-knights-gloves-b": {
    "name": "費摩爾護腕",
    "ids": [
      "費摩爾護腕",
      "費摩爾 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的費摩爾護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "capital/fillmore-knights-boots-a": {
    "name": "費摩爾快靴",
    "ids": [
      "費摩爾快靴",
      "費摩爾 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的費摩爾快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "capital/fillmore-knights-boots-b": {
    "name": "費摩爾戰靴",
    "ids": [
      "費摩爾戰靴",
      "費摩爾 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "費摩爾戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "capital/fillmore-knights-charm": {
    "name": "費摩爾護符",
    "ids": [
      "費摩爾護符",
      "費摩爾 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的費摩爾護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-eastern/norton-paladins-gloves-a": {
    "name": "諾頓護手",
    "ids": [
      "諾頓護手",
      "諾頓 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以諾頓本門工藝縫製的諾頓護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-eastern/norton-paladins-gloves-b": {
    "name": "諾頓護腕",
    "ids": [
      "諾頓護腕",
      "諾頓 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的諾頓護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "w-eastern/norton-paladins-boots-a": {
    "name": "諾頓快靴",
    "ids": [
      "諾頓快靴",
      "諾頓 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的諾頓快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "w-eastern/norton-paladins-boots-b": {
    "name": "諾頓戰靴",
    "ids": [
      "諾頓戰靴",
      "諾頓 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "諾頓戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "w-eastern/norton-paladins-charm": {
    "name": "諾頓護符",
    "ids": [
      "諾頓護符",
      "諾頓 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的諾頓護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-eastern/xueyin-villa-gloves-a": {
    "name": "雪吟護手",
    "ids": [
      "雪吟護手",
      "雪吟 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以雪吟本門工藝縫製的雪吟護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-eastern/xueyin-villa-gloves-b": {
    "name": "雪吟護腕",
    "ids": [
      "雪吟護腕",
      "雪吟 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的雪吟護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "w-eastern/xueyin-villa-boots-a": {
    "name": "雪吟快靴",
    "ids": [
      "雪吟快靴",
      "雪吟 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的雪吟快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "w-eastern/xueyin-villa-boots-b": {
    "name": "雪吟戰靴",
    "ids": [
      "雪吟戰靴",
      "雪吟 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "雪吟戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "w-eastern/xueyin-villa-charm": {
    "name": "雪吟護符",
    "ids": [
      "雪吟護符",
      "雪吟 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的雪吟護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-dream/juedao-gloves-a": {
    "name": "絕刀護手",
    "ids": [
      "絕刀護手",
      "絕刀 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以絕刀本門工藝縫製的絕刀護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-dream/juedao-gloves-b": {
    "name": "絕刀護腕",
    "ids": [
      "絕刀護腕",
      "絕刀 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的絕刀護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3750,
    "weight": 1,
    "dropLevel": 90
  },
  "w-dream/juedao-boots-a": {
    "name": "絕刀快靴",
    "ids": [
      "絕刀快靴",
      "絕刀 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的絕刀快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 3
    },
    "value": 1700,
    "weight": 2,
    "dropLevel": 54
  },
  "w-dream/juedao-boots-b": {
    "name": "絕刀戰靴",
    "ids": [
      "絕刀戰靴",
      "絕刀 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "絕刀戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2400,
    "weight": 2,
    "dropLevel": 72
  },
  "w-dream/juedao-charm": {
    "name": "絕刀護符",
    "ids": [
      "絕刀護符",
      "絕刀 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的絕刀護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-jianghu/fuwei-gloves-a": {
    "name": "福威護手",
    "ids": [
      "福威護手",
      "福威 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以福威本門工藝縫製的福威護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-jianghu/fuwei-gloves-b": {
    "name": "福威護腕",
    "ids": [
      "福威護腕",
      "福威 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的福威護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-jianghu/fuwei-boots-a": {
    "name": "福威快靴",
    "ids": [
      "福威快靴",
      "福威 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的福威快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-jianghu/fuwei-boots-b": {
    "name": "福威戰靴",
    "ids": [
      "福威戰靴",
      "福威 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "福威戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-jianghu/fuwei-charm": {
    "name": "福威護符",
    "ids": [
      "福威護符",
      "福威 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的福威護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-jianghu/meizhuang-gloves-a": {
    "name": "梅莊護手",
    "ids": [
      "梅莊護手",
      "梅莊 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以梅莊本門工藝縫製的梅莊護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-jianghu/meizhuang-gloves-b": {
    "name": "梅莊護腕",
    "ids": [
      "梅莊護腕",
      "梅莊 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的梅莊護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-jianghu/meizhuang-boots-a": {
    "name": "梅莊快靴",
    "ids": [
      "梅莊快靴",
      "梅莊 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的梅莊快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-jianghu/meizhuang-boots-b": {
    "name": "梅莊戰靴",
    "ids": [
      "梅莊戰靴",
      "梅莊 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "梅莊戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-jianghu/meizhuang-charm": {
    "name": "梅莊護符",
    "ids": [
      "梅莊護符",
      "梅莊 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的梅莊護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-xiake/murong-gloves-a": {
    "name": "慕容護手",
    "ids": [
      "慕容護手",
      "慕容 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以慕容本門工藝縫製的慕容護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiake/murong-gloves-b": {
    "name": "慕容護腕",
    "ids": [
      "慕容護腕",
      "慕容 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的慕容護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiake/murong-boots-a": {
    "name": "慕容快靴",
    "ids": [
      "慕容快靴",
      "慕容 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的慕容快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 73
  },
  "w-xiake/murong-boots-b": {
    "name": "慕容戰靴",
    "ids": [
      "慕容戰靴",
      "慕容 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "慕容戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-xiake/murong-charm": {
    "name": "慕容護符",
    "ids": [
      "慕容護符",
      "慕容 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的慕容護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 73
  },
  "w-fengyun/baijian-gloves-a": {
    "name": "拜劍護手",
    "ids": [
      "拜劍護手",
      "拜劍 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以拜劍本門工藝縫製的拜劍護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-fengyun/baijian-gloves-b": {
    "name": "拜劍護腕",
    "ids": [
      "拜劍護腕",
      "拜劍 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的拜劍護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-fengyun/baijian-boots-a": {
    "name": "拜劍快靴",
    "ids": [
      "拜劍快靴",
      "拜劍 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的拜劍快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-fengyun/baijian-boots-b": {
    "name": "拜劍戰靴",
    "ids": [
      "拜劍戰靴",
      "拜劍 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "拜劍戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-fengyun/baijian-charm": {
    "name": "拜劍護符",
    "ids": [
      "拜劍護符",
      "拜劍 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的拜劍護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-fengyun/jinqian-gloves-a": {
    "name": "金錢護手",
    "ids": [
      "金錢護手",
      "金錢 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以金錢本門工藝縫製的金錢護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-fengyun/jinqian-gloves-b": {
    "name": "金錢護腕",
    "ids": [
      "金錢護腕",
      "金錢 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的金錢護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-fengyun/jinqian-boots-a": {
    "name": "金錢快靴",
    "ids": [
      "金錢快靴",
      "金錢 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的金錢快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-fengyun/jinqian-boots-b": {
    "name": "金錢戰靴",
    "ids": [
      "金錢戰靴",
      "金錢 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "金錢戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-fengyun/jinqian-charm": {
    "name": "金錢護符",
    "ids": [
      "金錢護符",
      "金錢 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的金錢護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-kok/elf-rangers-gloves-a": {
    "name": "精靈護手",
    "ids": [
      "精靈護手",
      "精靈 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以精靈本門工藝縫製的精靈護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-kok/elf-rangers-gloves-b": {
    "name": "精靈護腕",
    "ids": [
      "精靈護腕",
      "精靈 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的精靈護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-kok/elf-rangers-boots-a": {
    "name": "精靈快靴",
    "ids": [
      "精靈快靴",
      "精靈 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的精靈快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-kok/elf-rangers-boots-b": {
    "name": "精靈戰靴",
    "ids": [
      "精靈戰靴",
      "精靈 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "精靈戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-kok/elf-rangers-charm": {
    "name": "精靈護符",
    "ids": [
      "精靈護符",
      "精靈 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的精靈護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-kok/necro-council-gloves-a": {
    "name": "死靈護手",
    "ids": [
      "死靈護手",
      "死靈 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以死靈本門工藝縫製的死靈護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-kok/necro-council-gloves-b": {
    "name": "死靈護腕",
    "ids": [
      "死靈護腕",
      "死靈 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的死靈護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-kok/necro-council-boots-a": {
    "name": "死靈快靴",
    "ids": [
      "死靈快靴",
      "死靈 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的死靈快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 72
  },
  "w-kok/necro-council-boots-b": {
    "name": "死靈戰靴",
    "ids": [
      "死靈戰靴",
      "死靈 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "死靈戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-kok/necro-council-charm": {
    "name": "死靈護符",
    "ids": [
      "死靈護符",
      "死靈 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的死靈護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 4
    },
    "value": 2800,
    "weight": 1,
    "dropLevel": 72
  },
  "w-lost/shadow-council-gloves-a": {
    "name": "暗影護手",
    "ids": [
      "暗影護手",
      "暗影 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以暗影本門工藝縫製的暗影護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 5
    },
    "value": 3200,
    "weight": 1,
    "dropLevel": 90
  },
  "w-lost/shadow-council-gloves-b": {
    "name": "暗影護腕",
    "ids": [
      "暗影護腕",
      "暗影 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的暗影護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 4200,
    "weight": 1,
    "dropLevel": 108
  },
  "w-lost/shadow-council-boots-a": {
    "name": "暗影快靴",
    "ids": [
      "暗影快靴",
      "暗影 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的暗影快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 4
    },
    "value": 2000,
    "weight": 2,
    "dropLevel": 78
  },
  "w-lost/shadow-council-boots-b": {
    "name": "暗影戰靴",
    "ids": [
      "暗影戰靴",
      "暗影 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "暗影戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2750,
    "weight": 2,
    "dropLevel": 90
  },
  "w-lost/shadow-council-charm": {
    "name": "暗影護符",
    "ids": [
      "暗影護符",
      "暗影 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的暗影護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "w-xiuzhen/kunlun-gloves-a": {
    "name": "崑崙護手",
    "ids": [
      "崑崙護手",
      "崑崙 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以崑崙本門工藝縫製的崑崙護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-xiuzhen/kunlun-gloves-b": {
    "name": "崑崙護腕",
    "ids": [
      "崑崙護腕",
      "崑崙 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的崑崙護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-xiuzhen/kunlun-boots-a": {
    "name": "崑崙快靴",
    "ids": [
      "崑崙快靴",
      "崑崙 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的崑崙快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 98
  },
  "w-xiuzhen/kunlun-boots-b": {
    "name": "崑崙戰靴",
    "ids": [
      "崑崙戰靴",
      "崑崙 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "崑崙戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-xiuzhen/kunlun-charm": {
    "name": "崑崙護符",
    "ids": [
      "崑崙護符",
      "崑崙 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的崑崙護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 98
  },
  "w-pili/tiandu-gloves-a": {
    "name": "天都護手",
    "ids": [
      "天都護手",
      "天都 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以天都本門工藝縫製的天都護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "w-pili/tiandu-gloves-b": {
    "name": "天都護腕",
    "ids": [
      "天都護腕",
      "天都 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的天都護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "w-pili/tiandu-boots-a": {
    "name": "天都快靴",
    "ids": [
      "天都快靴",
      "天都 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的天都快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 90
  },
  "w-pili/tiandu-boots-b": {
    "name": "天都戰靴",
    "ids": [
      "天都戰靴",
      "天都 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "天都戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "w-pili/tiandu-charm": {
    "name": "天都護符",
    "ids": [
      "天都護符",
      "天都 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的天都護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  },
  "hasuha/bountyhunter-gloves-a": {
    "name": "賞金獵人護手",
    "ids": [
      "賞金獵人護手",
      "賞金獵人 gloves",
      "gloves",
      "護手",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "以賞金獵人本門工藝縫製的賞金獵人護手，掌心襯著一層細密軟鋼絲，出拳、接刃時能護住指節。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 6
    },
    "value": 3600,
    "weight": 1,
    "dropLevel": 108
  },
  "hasuha/bountyhunter-gloves-b": {
    "name": "賞金獵人護腕",
    "ids": [
      "賞金獵人護腕",
      "賞金獵人 bracers",
      "bracers",
      "護腕",
      "模擬玩家裝備"
    ],
    "unit": "副",
    "desc": "較高一階的賞金獵人護腕，腕間嵌著玄鐵片，格擋刀劍時也不易震傷手腕。",
    "type": "armor",
    "armor": {
      "slot": "hands",
      "ac": 7
    },
    "value": 4650,
    "weight": 1,
    "dropLevel": 126
  },
  "hasuha/bountyhunter-boots-a": {
    "name": "賞金獵人快靴",
    "ids": [
      "賞金獵人快靴",
      "賞金獵人 boots",
      "boots",
      "快靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "弟子常穿的賞金獵人快靴，千層底納得密實，走長路、閃身都輕便。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 5
    },
    "value": 2300,
    "weight": 2,
    "dropLevel": 90
  },
  "hasuha/bountyhunter-boots-b": {
    "name": "賞金獵人戰靴",
    "ids": [
      "賞金獵人戰靴",
      "賞金獵人 war boots",
      "war boots",
      "戰靴",
      "模擬玩家裝備"
    ],
    "unit": "雙",
    "desc": "賞金獵人戰靴鞋頭與腳踝包著薄鐵片，近身纏鬥時能護住雙足。",
    "type": "armor",
    "armor": {
      "slot": "feet",
      "ac": 6
    },
    "value": 3100,
    "weight": 2,
    "dropLevel": 108
  },
  "hasuha/bountyhunter-charm": {
    "name": "賞金獵人護符",
    "ids": [
      "賞金獵人護符",
      "賞金獵人 charm",
      "charm",
      "護符",
      "模擬玩家裝備"
    ],
    "unit": "件",
    "desc": "以本門信物打造的賞金獵人護符，貼身佩帶，據說能鎮住心神、擋去尋常暗勁。",
    "type": "armor",
    "armor": {
      "slot": "accessory",
      "ac": 5
    },
    "value": 3300,
    "weight": 1,
    "dropLevel": 90
  }
};
export const EXTRA_SIM_GEAR = {
  "ap-knights": {
    "hands": [
      "capital/ap-knights-gloves-a",
      "capital/ap-knights-gloves-b"
    ],
    "boots": [
      "capital/ap-knights-boots-a",
      "capital/ap-knights-boots-b"
    ],
    "accessory": "capital/ap-knights-charm",
    "replace": []
  },
  "fillmore-knights": {
    "hands": [
      "capital/fillmore-knights-gloves-a",
      "capital/fillmore-knights-gloves-b"
    ],
    "boots": [
      "capital/fillmore-knights-boots-a",
      "capital/fillmore-knights-boots-b"
    ],
    "accessory": "capital/fillmore-knights-charm",
    "replace": []
  },
  "norton-paladins": {
    "hands": [
      "w-eastern/norton-paladins-gloves-a",
      "w-eastern/norton-paladins-gloves-b"
    ],
    "boots": [
      "w-eastern/norton-paladins-boots-a",
      "w-eastern/norton-paladins-boots-b"
    ],
    "accessory": "w-eastern/norton-paladins-charm",
    "replace": []
  },
  "xueyin-villa": {
    "hands": [
      "w-eastern/xueyin-villa-gloves-a",
      "w-eastern/xueyin-villa-gloves-b"
    ],
    "boots": [
      "w-eastern/xueyin-villa-boots-a",
      "w-eastern/xueyin-villa-boots-b"
    ],
    "accessory": "w-eastern/xueyin-villa-charm",
    "replace": []
  },
  "juedao": {
    "hands": [
      "w-dream/juedao-gloves-a",
      "w-dream/juedao-gloves-b"
    ],
    "boots": [
      "w-dream/juedao-boots-a",
      "w-dream/juedao-boots-b"
    ],
    "accessory": "w-dream/juedao-charm",
    "replace": []
  },
  "fuwei": {
    "hands": [
      "w-jianghu/fuwei-gloves-a",
      "w-jianghu/fuwei-gloves-b"
    ],
    "boots": [
      "w-jianghu/fuwei-boots-a",
      "w-jianghu/fuwei-boots-b"
    ],
    "accessory": "w-jianghu/fuwei-charm",
    "replace": []
  },
  "meizhuang": {
    "hands": [
      "w-jianghu/meizhuang-gloves-a",
      "w-jianghu/meizhuang-gloves-b"
    ],
    "boots": [
      "w-jianghu/meizhuang-boots-a",
      "w-jianghu/meizhuang-boots-b"
    ],
    "accessory": "w-jianghu/meizhuang-charm",
    "replace": []
  },
  "murong": {
    "hands": [
      "w-xiake/murong-gloves-a",
      "w-xiake/murong-gloves-b"
    ],
    "boots": [
      "w-xiake/murong-boots-a",
      "w-xiake/murong-boots-b"
    ],
    "accessory": "w-xiake/murong-charm",
    "replace": []
  },
  "baijian": {
    "hands": [
      "w-fengyun/baijian-gloves-a",
      "w-fengyun/baijian-gloves-b"
    ],
    "boots": [
      "w-fengyun/baijian-boots-a",
      "w-fengyun/baijian-boots-b"
    ],
    "accessory": "w-fengyun/baijian-charm",
    "replace": []
  },
  "jinqian": {
    "hands": [
      "w-fengyun/jinqian-gloves-a",
      "w-fengyun/jinqian-gloves-b"
    ],
    "boots": [
      "w-fengyun/jinqian-boots-a",
      "w-fengyun/jinqian-boots-b"
    ],
    "accessory": "w-fengyun/jinqian-charm",
    "replace": []
  },
  "elf-rangers": {
    "hands": [
      "w-kok/elf-rangers-gloves-a",
      "w-kok/elf-rangers-gloves-b"
    ],
    "boots": [
      "w-kok/elf-rangers-boots-a",
      "w-kok/elf-rangers-boots-b"
    ],
    "accessory": "w-kok/elf-rangers-charm",
    "replace": []
  },
  "necro-council": {
    "hands": [
      "w-kok/necro-council-gloves-a",
      "w-kok/necro-council-gloves-b"
    ],
    "boots": [
      "w-kok/necro-council-boots-a",
      "w-kok/necro-council-boots-b"
    ],
    "accessory": "w-kok/necro-council-charm",
    "replace": []
  },
  "shadow-council": {
    "hands": [
      "w-lost/shadow-council-gloves-a",
      "w-lost/shadow-council-gloves-b"
    ],
    "boots": [
      "w-lost/shadow-council-boots-a",
      "w-lost/shadow-council-boots-b"
    ],
    "accessory": "w-lost/shadow-council-charm",
    "replace": []
  },
  "kunlun": {
    "hands": [
      "w-xiuzhen/kunlun-gloves-a",
      "w-xiuzhen/kunlun-gloves-b"
    ],
    "boots": [
      "w-xiuzhen/kunlun-boots-a",
      "w-xiuzhen/kunlun-boots-b"
    ],
    "accessory": "w-xiuzhen/kunlun-charm",
    "replace": []
  },
  "tiandu": {
    "hands": [
      "w-pili/tiandu-gloves-a",
      "w-pili/tiandu-gloves-b"
    ],
    "boots": [
      "w-pili/tiandu-boots-a",
      "w-pili/tiandu-boots-b"
    ],
    "accessory": "w-pili/tiandu-charm",
    "replace": []
  },
  "bountyhunter": {
    "hands": [
      "hasuha/bountyhunter-gloves-a",
      "hasuha/bountyhunter-gloves-b"
    ],
    "boots": [
      "hasuha/bountyhunter-boots-a",
      "hasuha/bountyhunter-boots-b"
    ],
    "accessory": "hasuha/bountyhunter-charm",
    "replace": []
  }
};
export const EXTRA_SIM_SECTS = [
  {
    "id": "ap-knights",
    "zone": "capital",
    "name": "AP 騎士團",
    "force": "ap-force",
    "cat": "sword",
    "weapon": "capital/ap-knights-weapon",
    "wear": [
      "capital/ap-knights-robe"
    ],
    "manual": "capital/ap-knights-manual",
    "bonusDrops": [
      {
        "item": "capital/ap-knights-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「星環初現」",
      "「聖印裁決」",
      "「聖盾反震」",
      "「星輝終結」"
    ],
    "mem": [
      [
        "洛奇",
        "m"
      ],
      [
        "米雅",
        "f"
      ]
    ]
  },
  {
    "id": "fillmore-knights",
    "zone": "capital",
    "name": "費摩爾騎士團",
    "force": "fillmore-force",
    "cat": "sword",
    "weapon": "capital/fillmore-knights-weapon",
    "wear": [
      "capital/fillmore-knights-robe"
    ],
    "manual": "capital/fillmore-knights-manual",
    "bonusDrops": [
      {
        "item": "capital/fillmore-knights-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「鐵壁橫斬」",
      "「堡壘突刺」",
      "「鐵騎衝鋒」",
      "「王座守護」"
    ],
    "mem": [
      [
        "諾拉",
        "f"
      ],
      [
        "賽勒",
        "m"
      ]
    ]
  },
  {
    "id": "norton-paladins",
    "zone": "w-eastern",
    "name": "諾頓聖騎士團",
    "force": "norton-force",
    "cat": "staff",
    "weapon": "w-eastern/norton-paladins-weapon",
    "wear": [
      "w-eastern/norton-paladins-robe"
    ],
    "manual": "w-eastern/norton-paladins-manual",
    "bonusDrops": [
      {
        "item": "w-eastern/norton-paladins-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「聖光穿刺」",
      "「黎明審判」",
      "「聖盾壁壘」",
      "「神聖裁決」"
    ],
    "mem": [
      [
        "艾琳",
        "f"
      ],
      [
        "費恩",
        "m"
      ]
    ]
  },
  {
    "id": "xueyin-villa",
    "zone": "w-eastern",
    "name": "雪吟莊",
    "force": "xueyin-force",
    "cat": "sword",
    "weapon": "w-eastern/xueyin-villa-weapon",
    "wear": [
      "w-eastern/xueyin-villa-robe"
    ],
    "manual": "w-eastern/xueyin-villa-manual",
    "bonusDrops": [
      {
        "item": "w-eastern/xueyin-villa-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「寒梅映雪」",
      "「雪落無聲」",
      "「冰心凝霜」",
      "「天邪雪舞」"
    ],
    "mem": [
      [
        "奧斯卡",
        "m"
      ],
      [
        "伊娃",
        "f"
      ]
    ]
  },
  {
    "id": "juedao",
    "zone": "w-dream",
    "name": "絕刀盟",
    "force": "juedao-force",
    "cat": "blade",
    "weapon": "w-dream/juedao-weapon",
    "wear": [
      "w-dream/juedao-robe"
    ],
    "manual": "w-dream/juedao-manual",
    "bonusDrops": [
      {
        "item": "w-dream/juedao-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「斷魂一斬」",
      "「絕刀問天」",
      "「血染刀鋒」",
      "「狂刀破浪」"
    ],
    "mem": [
      [
        "藍斯",
        "m"
      ],
      [
        "瑟琳娜",
        "f"
      ]
    ]
  },
  {
    "id": "fuwei",
    "zone": "w-jianghu",
    "name": "福威鏢局",
    "force": "fuwei-force",
    "cat": "blade",
    "weapon": "w-jianghu/fuwei-weapon",
    "wear": [
      "w-jianghu/fuwei-robe"
    ],
    "manual": "w-jianghu/fuwei-manual",
    "bonusDrops": [
      {
        "item": "w-jianghu/fuwei-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「鏢旗護道」",
      "「威遠一擊」",
      "「斷魂鏢」",
      "「威震八方」"
    ],
    "mem": [
      [
        "雪莉",
        "f"
      ],
      [
        "秋山",
        "m"
      ]
    ]
  },
  {
    "id": "meizhuang",
    "zone": "w-jianghu",
    "name": "江南梅莊",
    "force": "meizhuang-force",
    "cat": "sword",
    "weapon": "w-jianghu/meizhuang-weapon",
    "wear": [
      "w-jianghu/meizhuang-robe"
    ],
    "manual": "w-jianghu/meizhuang-manual",
    "bonusDrops": [
      {
        "item": "w-jianghu/meizhuang-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「寒梅吐蕊」",
      "「暗香浮動」",
      "「梅影重重」",
      "「雪夜尋梅」"
    ],
    "mem": [
      [
        "赤羽",
        "m"
      ],
      [
        "姬雪",
        "f"
      ]
    ]
  },
  {
    "id": "murong",
    "zone": "w-xiake",
    "name": "慕容世家",
    "force": "murong-force",
    "cat": "sword",
    "weapon": "w-xiake/murong-weapon",
    "wear": [
      "w-xiake/murong-robe"
    ],
    "manual": "w-xiake/murong-manual",
    "bonusDrops": [
      {
        "item": "w-xiake/murong-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「斗轉星移」",
      "「參合指路」",
      "「以彼之道」",
      "「還施彼身」"
    ],
    "mem": [
      [
        "墨邪",
        "m"
      ],
      [
        "甘將",
        "m"
      ]
    ]
  },
  {
    "id": "baijian",
    "zone": "w-fengyun",
    "name": "拜劍山莊",
    "force": "baijian-force",
    "cat": "sword",
    "weapon": "w-fengyun/baijian-weapon",
    "wear": [
      "w-fengyun/baijian-robe"
    ],
    "manual": "w-fengyun/baijian-manual",
    "bonusDrops": [
      {
        "item": "w-fengyun/baijian-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「拜劍問天」",
      "「劍冢孤鳴」",
      "「無情絕劍」",
      "「劍氣凌霄」"
    ],
    "mem": [
      [
        "花間",
        "m"
      ],
      [
        "月影",
        "f"
      ]
    ]
  },
  {
    "id": "jinqian",
    "zone": "w-fengyun",
    "name": "金錢幫",
    "force": "jinqian-force",
    "cat": "blade",
    "weapon": "w-fengyun/jinqian-weapon",
    "wear": [
      "w-fengyun/jinqian-robe"
    ],
    "manual": "w-fengyun/jinqian-manual",
    "bonusDrops": [
      {
        "item": "w-fengyun/jinqian-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「錢通鬼神」",
      "「金錢落地」",
      "「富貴逼人」",
      "「金玉滿堂」"
    ],
    "mem": [
      [
        "追風",
        "m"
      ],
      [
        "逐電",
        "m"
      ]
    ]
  },
  {
    "id": "elf-rangers",
    "zone": "w-kok",
    "name": "精靈遊俠團",
    "force": "elf-force",
    "cat": "sword",
    "weapon": "w-kok/elf-rangers-weapon",
    "wear": [
      "w-kok/elf-rangers-robe"
    ],
    "manual": "w-kok/elf-rangers-manual",
    "bonusDrops": [
      {
        "item": "w-kok/elf-rangers-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「林間風語」",
      "「月下追星」",
      "「葉落無聲」",
      "「星月交輝」"
    ],
    "mem": [
      [
        "寒柏",
        "m"
      ],
      [
        "冷月",
        "f"
      ]
    ]
  },
  {
    "id": "necro-council",
    "zone": "w-kok",
    "name": "死靈議會",
    "force": "necro-force",
    "cat": "spells",
    "weapon": "w-kok/necro-council-weapon",
    "wear": [
      "w-kok/necro-council-robe"
    ],
    "manual": "w-kok/necro-council-manual",
    "bonusDrops": [
      {
        "item": "w-kok/necro-council-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「白骨召喚」",
      "「亡靈凋零」",
      "「幽冥鬼火」",
      "「死亡纏繞」"
    ],
    "mem": [
      [
        "銀霜",
        "f"
      ],
      [
        "白露",
        "f"
      ]
    ]
  },
  {
    "id": "shadow-council",
    "zone": "w-lost",
    "name": "暗影議會",
    "force": "shadow-force",
    "cat": "blade",
    "weapon": "w-lost/shadow-council-weapon",
    "wear": [
      "w-lost/shadow-council-robe"
    ],
    "manual": "w-lost/shadow-council-manual",
    "bonusDrops": [
      {
        "item": "w-lost/shadow-council-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「暗影潛行」",
      "「無光刺」",
      "「奪魂影刃」",
      "「夜幕降臨」"
    ],
    "mem": [
      [
        "夜霖",
        "m"
      ],
      [
        "晚晴",
        "f"
      ]
    ]
  },
  {
    "id": "kunlun",
    "zone": "w-xiuzhen",
    "name": "崑崙派",
    "force": "kunlun-force",
    "cat": "sword",
    "weapon": "w-xiuzhen/kunlun-weapon",
    "wear": [
      "w-xiuzhen/kunlun-robe"
    ],
    "manual": "w-xiuzhen/kunlun-manual",
    "bonusDrops": [
      {
        "item": "w-xiuzhen/kunlun-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「崑崙雪霽」",
      "「玉虛劍氣」",
      "「兩儀化生」",
      "「崑崙鏡影」"
    ],
    "mem": [
      [
        "青嵐",
        "f"
      ],
      [
        "紫煙",
        "f"
      ]
    ]
  },
  {
    "id": "tiandu",
    "zone": "w-pili",
    "name": "天都",
    "force": "tiandu-force",
    "cat": "sword",
    "weapon": "w-pili/tiandu-weapon",
    "wear": [
      "w-pili/tiandu-robe"
    ],
    "manual": "w-pili/tiandu-manual",
    "bonusDrops": [
      {
        "item": "w-pili/tiandu-token",
        "chance": 0.15
      }
    ],
    "moves": [
      "「武君臨世」",
      "「天都破軍」",
      "「天都審判」",
      "「羅喉斬」"
    ],
    "mem": [
      [
        "金戈",
        "m"
      ],
      [
        "鐵馬",
        "m"
      ]
    ]
  },
  {
    "id": "bountyhunter",
    "zone": "hasuha",
    "zones": [
      "hasuha",
      "wilds",
      "capital"
    ],
    "levels": [
      120,
      260
    ],
    "name": "星際賞金獵人團",
    "cat": "blade",
    "weapon": "common/steel-saber",
    "wear": [
      "common/leather-armor"
    ],
    "moves": [
      "「賞金追命」",
      "「烈焰彈幕」",
      "「鋼鐵回旋」",
      "「獵物鎖定」"
    ],
    "mem": [
      [
        "玉簫",
        "f"
      ],
      [
        "飛雪",
        "f"
      ]
    ]
  }
];
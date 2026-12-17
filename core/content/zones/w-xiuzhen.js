// 異界・金庸修真錄（台灣經典 NT 系金庸修真 MUD，由武入道、轉世飛昇）

import { applyRouteFixes } from '../route-fixes.js';

const zoneData = {
  id: 'w-xiuzhen',
  name: '異界・金庸修真錄',
  reset: 900,
  world: { key: 'xiuzhen', name: '金庸修真錄', levels: '70–130', highLevels: '180–458', homage: '金庸修真錄' },

  rooms: {
    'entry': {
      name: '生命之谷・新手學堂',
      desc: '青巒疊翠、靈泉潺潺，正是《金庸修真錄》無數俠客初踏修真之路的「生命之谷」。溪畔新手學堂高懸「以武入道，逆天修真」金匾，書案上擺著辟谷指南與轉世圖譜。北邊青石大道直通揚州武廟南賢閣，東邊爐火沖天處乃是蘇州劍池干將爐；南邊竹籬後是同福客棧，酒飯與客房終年不缺。（輸入 portal home 可返回萬界星門）',
      exits: { north: 'wumiao', east: 'sword-pool', south: 'inn' },
      flags: ['portal', 'safe', 'outdoor'],
      details: {
        '金匾|圖譜': '圖譜繪著由金庸江湖歷練、斬心魔、入崑崙鏡、闖酆都地府、登西方極樂，直至無盡太虛二轉飛昇的完整修真道途。',
      },
    },

    'inn': {
      name: '同福客棧',
      desc: '生命之谷口南側的一間竹木客棧，門楣上懸著「同福」二字的老匾。堂內八張方桌擦得發亮，灶間飄出米飯、醬肉與新蒸饅頭的香氣，靠牆的櫃檯後擺著一罈罈封了紅泥的米酒。掌櫃福伯笑呵呵地打著算盤，說往來修真的人只要付一晚房錢，就能把一路的風塵與傷都留在門外。北邊竹籬外便是生命之谷・新手學堂。',
      exits: { north: 'entry' },
      flags: ['inn', 'safe', 'city'],
      spawns: [{ npc: 'innkeeper', max: 1 }],
      details: {
        '老匾|同福': '老匾上的漆掉了大半，「同福」二字卻仍清楚。角落刻著一行小字：「但願人長久，千里共嬋娟。」',
        '櫃檯|酒罈|灶間': '櫃檯後的三口酒罈封著紅泥，罈身用硃砂寫了年份。灶間的蒸籠正冒著白氣，隱約看得見一屜屜白胖的饅頭。',
        '房間|客房': '樓上六間客房，床鋪雖舊卻收拾得乾乾淨淨；窗紙新糊過，推開窗便能看見生命之谷的靈泉映著天光。',
      },
    },

    'sword-pool': {
      name: '蘇州劍池・干將爐',
      desc: '幽深劍池旁矗立著赤焰騰空的鑄劍巨爐，上古神匠「干將莫邪」坐鎮於此，熔煉十階至太古級九孔神兵，亦供應辟谷丹、九轉金丹與各階修真靈丹。西邊返回生命之谷。',
      exits: { west: 'entry' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'ganjiang', max: 1 }],
      details: {
        '劍池|巨爐': '池底倒映著千百道劍光，爐火正淬鍊著一柄刻有「九孔不壞」銘文的神兵胚料。',
      },
    },

    'wumiao': {
      details: {
              "神案|香爐": "神案上的香爐積了厚厚一層香灰，爐身刻著「有求必應」四字。兩側的籤筒搖起來沙沙作響，籤文都寫著同一句：「心誠則靈。」",
              "轉世圖譜|籤文": "圖譜上以硃筆圈出一次次輪迴的節點：入門、心魔、劍塚、酆都、雷音、飛昇。每一個節點旁，都有人用細字補上自己的名字。",
            },
      name: '揚州武廟・南賢閣',
      desc: '青煙嫋嫋的揚州武廟香火極盛，神案前盤坐著洞察江湖與仙界機緣的白鬚高人「南賢」。凡欲踏上轉世輪迴、破境飛昇之路的宗師，皆須來此請益。西邊通往武當山凌霄宮，東邊前往嵩山少林藏經閣，北邊直上五嶽祭壇泰山幻境，南邊回生命之谷。',
      exits: { south: 'entry', west: 'wudang', east: 'shaolin', north: 'taishan-altar' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'nanxian', max: 1 }],
    },

    'wudang': {
      details: {
              "太極石台|香爐": "太極石台上的陰陽魚被磨得光滑，石縫間長著幾株不知名的青草。香爐裡插著三炷細香，煙氣筆直上升，竟不隨山風偏移。",
              "金頂|雲海": "金頂的銅瓦在日光下泛著暖光，雲海在腳下緩緩流動。遠處峰頭時隱時現，像一幅未乾的水墨。",
            },
      name: '武當山・凌霄宮',
      desc: '雲海浮沉的金頂宮觀莊嚴清幽，白眉垂肩的道家大宗師「張三豐」手執拂塵端坐太極石台之上，周身陰陽二氣圓轉不息，早已由武入道。東邊下山回武廟，北邊山道直通終南山重陽宮。',
      exits: { east: 'wumiao', north: 'zhongnan' },
      flags: ['outdoor', 'safe'],
      spawns: [{ npc: 'zhang-sanfeng', max: 1 }, { item: 'taiji-scroll', max: 1 }],
    },

    'zhongnan': {
      details: {
              "石階|古松": "石階上的先天罡氣在足底留下微微的彈性，踩上去竟像踏在雲上。古松的枝幹拗折如劍，樹皮上留著幾道舊劍痕。",
              "先天罡氣|劍痕": "石階兩側的劍痕深淺不一，據說都是歷代全真弟子印證先天功所留。撫過劍痕，指尖會有一線溫熱。",
            },
      name: '終南山・重陽宮',
      desc: '終南古松蒼勁挺拔，重陽宮石階上猶留當年全真教主「中神通・王重陽」講道演劍的先天罡氣。北邊荒嶺幽谷深處，傳說便是劍魔獨孤求敗的埋劍之所。南邊回武當山。',
      exits: { south: 'wudang', north: 'sword-tomb' },
      flags: ['outdoor'],
      spawns: [{ npc: 'wang-chongyang', max: 1 }],
    },

    'sword-tomb': {
      details: {
              "玄鐵重劍|木劍": "玄鐵重劍無鋒無刃，劍身卻沉得需要雙手才抬得動。木劍斜倚在旁，劍柄早已磨得發亮，像是有人日復一日握過。",
              "石碑|劍塚": "石碑上的字蒼勁如劍刻，碑腳生著一叢白花。塚前土色比別處深，像是被無數次劍氣犁過。",
            },
      name: '深谷・獨孤劍塚',
      desc: '峭壁環抱的幽寂深谷，一座亂石堆砌的劍塚前矗立著蒼涼石碑：「縱橫江湖三十餘載，殺盡仇寇，敗盡英雄，天下更無抗手。」塚前玄鐵重劍、木劍依次排開，大宗師「獨孤求敗」的凌厲劍魂正立於風中。南邊出谷回重陽宮。',
      exits: { south: 'zhongnan' },
      flags: ['outdoor'],
      spawns: [{ npc: 'dugu-qiubai', max: 1 }],
    },

    'shaolin': {
      details: {
              "書架|經卷": "書架上的經卷用不同顏色的絲帶分門別類，有些書脊已被翻得發白。最頂層的幾卷用黃綾封著，落滿細塵。",
              "竹掃|佛光": "掃地僧手中的竹掃把竹枝磨得圓潤，掃過的地面不留一片落葉。靠近他三步，便能感到一圈無形的暖意。",
            },
      name: '嵩山少林・藏經閣',
      desc: '古樸幽靜的藏經閣書架林立，《易筋經》與佛門無上心法暗含無邊禪機。一名貌不驚人的灰袍「掃地僧」緩緩揮動竹掃，舉手投足間自有無形佛光護體。西邊回揚州武廟，東邊雲渡直抵海外蓬萊仙島。',
      exits: { west: 'wumiao', east: 'penglai' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'sweeping-monk', max: 1 }, { item: 'xisui-sutra', max: 1 }],
    },

    'penglai': {
      details: {
              "仙釀|飛劍": "酒罈上的封泥一開，酒香便漫過半座亭子。懸在空中的飛劍劍身流轉著陰陽二氣，劍穗隨海風輕輕擺動。",
              "羽扇|棋盤": "書中仙的羽扇是白鶴翎所製，扇面上題著一首未完成的詩。石桌上的棋盤只下了半局，棋子卻像隨時會自己落下一子。",
            },
      name: '蓬萊仙島・醉仙亭',
      desc: '碧海仙霧之巔，飛簷玉亭立於萬丈雲海之上。豪放不羈的「酒劍仙」仰頭痛飲仙釀，身旁懸著《陰陽十二天》飛劍；一側「書中仙」輕搖羽扇，笑問天下詩詞機鋒。西邊渡海回少林；往東有一條通往靈泉溪谷的小路，越往深處對手越強，是練功的去處。北面黑霧繚繞處矗立著蜀山鎖妖塔；南面石階下去是蓬萊仙市與靈泉客棧。',
      exits: { west: 'shaolin', east: 'train-68', north: 'lock-tower-1', south: 'penglai-market' },
      flags: ['outdoor'],
      spawns: [{ npc: 'wine-sword-immortal', max: 1 }, { npc: 'book-immortal', max: 1 }],
    },

    'taishan-altar': {
      details: {
              "封禪祭壇|心魔": "祭壇的石階被歷代封禪者的足跡磨出淺坑，壇面刻著日月山川。黑氣翻湧處隱約映出一張張扭曲的臉，又很快散去。",
              "黑氣|雪徑": "黑氣自壇心湧出，觸到金光便滋滋作響。北邊雪徑上的積雪終年不融，踩上去的腳印很快就會被風抹平。",
            },
      name: '五嶽祭壇・泰山幻境',
      desc: '泰山絕頂雲蒸霞蔚，上古封禪五嶽祭壇金光四射。「東嶽泰山府君」法相莊嚴，司掌凡人轉世之劫；壇前黑氣翻湧處，凝聚著修行者最大劫數——每日降臨的「心魔（xinmo）」。西邊秘道下探秦皇陵地宮，北邊雪徑直登崑崙之巔，南邊回揚州武廟。',
      exits: { south: 'wumiao', west: 'qin-tomb', north: 'kunlun-mirror' },
      flags: ['outdoor'],
      spawns: [{ npc: 'taishan-fujun', max: 1 }, { npc: 'xinmo', max: 1 }],
    },

    'qin-tomb': {
      details: {
              "長明燈|兵馬俑": "人魚燈的燈油千年不竭，燈焰是冷白色的。青銅兵馬俑的眼珠像是黑曜石，轉過拐角時，總覺得它們的視線跟著挪了一寸。",
              "龍棺|閻王契": "龍棺的棺蓋上刻著九州輿圖，邊角已被撬開一道縫。棺前的石台上，閻王契壓在一枚青玉鎮紙下，紙角泛著幽冥金墨的光。",
            },
      name: '秦皇陵・紫禁地宮',
      desc: '萬盞長明人魚燈照亮宏偉陰森的地下皇陵，青銅兵馬俑列陣森然。地宮深處邪氣沖天，「詭異法師・丁一」與「燕飛」盤踞龍棺之前，看守著通往陰司的「閻王契」與九孔不壞神兵「露露神劍」。東邊出陵回五嶽祭壇。',
      exits: { east: 'taishan-altar' },
      flags: ['dark'],
      spawns: [{ npc: 'ding-yi', max: 1 }, { npc: 'yan-fei', max: 1 }, { item: 'yanwang-qi', max: 1 }],
    },

    'kunlun-mirror': {
      name: '崑崙之巔・崑崙鏡',
      desc: '萬山之祖崑崙雪頂，一面懸浮於玄冰祭台上的神鏡「崑崙鏡」正散發太古銀輝，鏡中映出幽冥地府與西方極樂兩重天界！據說持「閻王契」往下可踏入酆都奈何橋，往上則登大雷音寺求見佛祖。南邊下山回五嶽祭壇。',
      exits: { south: 'taishan-altar', down: 'fengdu', up: 'western-heaven' },
      flags: ['outdoor'],
      spawns: [{ npc: 'kunlun-guardian', max: 1 }],
      details: {
        '崑崙鏡|神鏡': '鏡面流光溢彩，下映陰司忘川、上照極樂佛土，乃連通三界六道的至寶。',
      },
    },

    'fengdu': {
      details: {
              "彼岸花|忘川": "彼岸花紅得像在燃燒，花瓣邊緣卻泛著冷光。忘川河水無聲流淌，水面上不時浮起一兩個模糊的倒影。",
              "奈何橋|陰兵": "奈何橋的石欄被歲月磨得光滑，橋下霧氣翻捲。陰兵握著長戟立在橋頭，眼中幽光隨著來人的腳步一明一滅。",
            },
      name: '酆都地府・奈何橋',
      desc: '幽暗陰冷的幽冥地界，血紅彼岸花沿著忘川河岸無邊綻放。陰兵與四聖獸陰靈在奈何橋頭虎視眈眈，北邊鬼火森然處乃是十殿首座森羅殿。順著鏡光往上可返回崑崙之巔。',
      exits: { up: 'kunlun-mirror', north: 'senluo-hall' },
      flags: ['dark'],
      spawns: [{ npc: 'underworld-guardian', max: 2 }],
    },

    'senluo-hall': {
      details: {
              "生死簿|判官筆": "生死簿的紙頁無風自動，每一頁上都有密密麻麻的名字，有些已被朱筆圈去。判官筆的筆尖懸在半空，墨跡未乾。",
              "玄鐵大殿|鬼火": "玄鐵大殿的廊柱高得看不見頂，柱上浮雕著十八層地獄的景象。鬼火在殿角明滅，隱約照出案後那雙沒有溫度的眼睛。",
            },
      name: '森羅殿・輪迴司',
      desc: '高聳陰森的玄鐵大殿鬼哭神號，十殿閻羅之首「秦廣王」端坐生死簿案後，手執判官筆與佛寶「七色瓔珞」，考驗所有企圖跳出三界、破開生死輪迴的修真強者！南邊退回奈何橋。',
      exits: { south: 'fengdu' },
      flags: ['dark'],
      spawns: [{ npc: 'qinguang-wang', max: 1 }],
    },

    'western-heaven': {
      details: {
              "七寶蓮池|金身法相": "蓮池中的七寶蓮花開得正盛，花瓣上凝著金露。釋迦牟尼的金身法相低眉垂目，恰似在等一句沒問出口的話。",
              "九品蓮台|天女散花": "九品蓮台層層綻開，每一品都刻著不同的經文。天女散下的花瓣落在肩頭，竟帶著淡淡的檀香，久久不散。",
            },
      name: '西方極樂・大雷音寺',
      desc: '七寶蓮池金波蕩漾，天女散花、梵音繞樑。金身法相的「三界法王・釋迦牟尼」盤坐九品蓮台之上，俯瞰三界芸芸眾生。北邊金光玉階直通九重天外飛昇劫台，往下回到崑崙之巔；東面雲階通往天界・南天門與凌霄寶殿。',
      exits: { down: 'kunlun-mirror', north: 'sky-gate', east: 'south-heaven-gate' },
      flags: ['safe', 'outdoor'],
      spawns: [{ npc: 'shakyamuni', max: 1 }],
    },

    'sky-gate': {
      details: {
              "雷暴|劫台": "九重天罡雷暴在劫台上方盤旋，紫白雷光映得雲海一片通明。劫台的石面被雷火燒出密密麻麻的裂紋，卻始終沒有崩解。",
              "金鱗雷獸|星河": "金鱗雷獸在雷雲中若隱若現，鱗片上的電光游走如蛇。北面星河流轉，無盡太虛的入口就在那星光深處。",
            },
      name: '天外天・飛昇劫台',
      desc: '雲海之上九重天罡雷暴咆哮不息，金鱗雷獸與上古天將化影鎮守著飛昇劫台。唯有無懼紫霄神雷者，方能踏入北面星河無垠的終極試煉場——無盡太虛！南邊退回西方極樂。',
      exits: { south: 'western-heaven', north: 'endless-void' },
      flags: ['outdoor'],
      spawns: [{ npc: 'tribulation-guard', max: 2 }],
    },

    'endless-void': {
      details: {
              "星斗|太虛之海": "漫天星斗在腳下運轉，伸手一撈，卻只握住一把細碎的光。太虛之海靜得沒有波濤，只有光在緩緩流動。",
              "望天涯|劍光": "望天涯負手立於虛空，衣袂無風自動。他周身時而閃過辟邪劍法、六脈神劍、怒海狂濤的光影，像三種截然不同的劍意在彼此對話。",
            },
      name: '無盡太虛・二轉仙界',
      desc: '漫天星斗在腳下緩緩流轉，時空在此處化作純白無垠的太虛之海。白衣勝雪、雙目如星的「二轉守護天神・望天涯」負手凌空而立，身兼辟邪劍法、六脈神劍與怒海狂濤三大無上神通——他正是《金庸修真錄》二轉飛昇前的終極試煉！南邊退回飛昇劫台。',
      exits: { south: 'sky-gate' },
      flags: ['outdoor'],
      spawns: [{ npc: 'wang-tianya', max: 1 }],
    },

    // ---------- 蜀山鎖妖塔（1–7 層） ----------
    'lock-tower-1': {
      name: '蜀山鎖妖塔・第一層・鎮門',
      desc: '蓬萊仙島北面的黑霧深處，一座七層古塔拔地而起，塔門上釘滿了褪色的鎮妖符，門楣的「鎖妖」二字已被歲月磨得發亮。塔內第一層光線昏沉，石壁上刻著密密麻麻的鎮魔符紋，空氣裡帶著潮濕的鐵鏽味。南面出塔回蓬萊仙島・醉仙亭；沿著盤旋石階往上可到第二層。',
      exits: { south: 'penglai', up: 'lock-tower-2' },
      flags: ['dark'],
      spawns: [{ npc: 'lock-tower-warden', max: 1 }],
      details: {
        '鎮妖符|塔門|鎖妖': '塔門上的鎮妖符已換過不知多少批，最底下一張的朱砂仍新，像是有人每隔幾年便來重新封印。',
        '符紋|石壁': '石壁上的符紋一圈圈向塔心收攏，伸手一觸便有一線微弱的暖意順著指尖遊走。',
      },
    },
    'lock-tower-2': {
      name: '蜀山鎖妖塔・第二層・鎖鏈',
      desc: '第二層的穹頂垂著無數粗重的玄鐵鎖鏈，每一條都拴著一隻鏽蝕的妖物枷鎖，鎖鏈隨塔風輕輕晃動，發出空洞的金屬聲。地上散落著被撕碎的符紙與幾處焦黑的爪痕。南面石階往下回第一層；北面盤旋石階往上通往第三層。',
      exits: { down: 'lock-tower-1', up: 'lock-tower-3' },
      flags: ['dark'],
      spawns: [{ npc: 'lock-tower-warden', max: 1 }],
      details: {
        '鎖鏈|枷鎖': '玄鐵鎖鏈上的枷鎖刻著獸紋，有的鎖眼已被硬生生扯開，斷口卻異常平整，像是被什麼利器一次斬斷。',
        '符紙|爪痕': '地上的符紙殘片還留著半個「鎮」字，旁邊的爪痕深入石面寸許，看得出留下爪印的妖物曾拼命掙扎。',
      },
    },
    'lock-tower-3': {
      name: '蜀山鎖妖塔・第三層・妖火',
      desc: '第三層的塔壁嵌著數盞幽藍的長明燈，燈火不知以何物為油，燒得無聲無煙，把整層照得像深海。地面疊著一層薄薄的妖氣，踩上去微微打滑；深處傳來妖卒巡塔的腳步與低吼。南面往下回第二層；沿北面石階往上通往第四層。',
      exits: { down: 'lock-tower-2', up: 'lock-tower-4' },
      flags: ['dark'],
      spawns: [{ npc: 'lock-tower-warden', max: 2 }],
      details: {
        '長明燈|燈火': '燈盞裡的燈油早已乾涸，可幽藍燈火仍靜靜燒著；湊近看，火焰裡竟映著一張張模糊的妖臉。',
        '妖氣|地面': '妖氣凝成的薄霧貼著地面流動，腳踝浸在其中時，會有一種被什麼東西從腳底往上數骨頭的錯覺。',
      },
    },
    'lock-tower-4': {
      name: '蜀山鎖妖塔・第四層・守關台',
      desc: '第四層是一座八角形石台，台面刻著完整的封印陣，只是陣眼處的寶石早已裂開。石台中央站著身披殘甲的守塔妖將，手中巨刃拖在地上，劃出一道長長的白痕。南面石階往下回第三層；北面石階往上通往第五層。',
      exits: { down: 'lock-tower-3', up: 'lock-tower-5' },
      flags: ['dark'],
      spawns: [{ npc: 'lock-tower-guardian', max: 1 }],
      details: {
        '封印陣|陣眼|寶石': '陣眼的裂紋像蛛網一樣散開，殘存的靈光順著裂縫一明一滅，看得出這道封印撐不了太久。',
        '殘甲|巨刃|白痕': '守塔妖將的殘甲上滿是刀劍砍痕，巨刃拖過地面留下的白痕深淺一致，像是每日都在同一條路線上巡行。',
      },
    },
    'lock-tower-5': {
      name: '蜀山鎖妖塔・第五層・符陣',
      desc: '第五層的塔壁被一層層黃符貼滿，符紙上的朱砂經年累月竟像血管一樣微微搏動。塔心懸著一只巨大的銅符印，隨著塔身的呼吸般緩緩起伏。南面石階往下回第四層；北面石階往上通往第六層。',
      exits: { down: 'lock-tower-4', up: 'lock-tower-6' },
      flags: ['dark'],
      spawns: [{ npc: 'lock-tower-warden', max: 1 }],
      details: {
        '黃符|朱砂': '符紙上的朱砂紋路在燈下泛著暗紅，一靠近便覺得心口微悶，像被什麼東西隔著胸腔盯了一眼。',
        '銅符印|塔心': '銅符印的底座刻著蜀山歷代掌門的名諱，最上面一行新刻的名字還帶著鋒利的刀痕。',
      },
    },
    'lock-tower-6': {
      name: '蜀山鎖妖塔・第六層・鎮魔壁',
      desc: '第六層沒有多餘的陳設，整面北壁是一塊通體漆黑的鎮魔石，石中隱約封著無數扭曲的影子，偶爾有一兩隻手印從石面裡浮出來又沉下去。塔頂的妖氣在此處濃得化不開。南面石階往下回第五層；北面最後一道石階通往第七層。',
      exits: { down: 'lock-tower-5', up: 'lock-tower-7' },
      flags: ['dark'],
      spawns: [{ npc: 'lock-tower-warden', max: 1 }],
      details: {
        '鎮魔壁|黑石|手印': '黑石裡的手印大小不一，有新有舊；最新的那一道還在微微顫動，指尖的方向正指著塔頂。',
        '妖氣|塔頂': '妖氣濃得在水氣裡凝成一粒粒黑珠，落在石階上滾動幾圈，又悄無聲息地滲回壁中。',
      },
    },
    'lock-tower-7': {
      name: '蜀山鎖妖塔・第七層・鎮獄殿',
      desc: '鎖妖塔最高的一層空曠得可怕，四面塔壁刻滿了早已失傳的鎮獄銘文，穹頂破開一道細縫，漏下一線冷白的月光。月光正中，鎮獄妖王被九條符鏈鎖在塔心，卻已掙斷七條，只剩最後兩條在它肩上發出不堪重負的呻吟。南面石階往下回第六層。',
      exits: { down: 'lock-tower-6' },
      flags: ['dark'],
      spawns: [{ npc: 'lock-tower-king', max: 1 }],
      details: {
        '鎮獄銘文|塔壁': '銘文一圈圈繞著塔心，越往下越古老；最底層的字已看不清，卻仍能感到一股沉重得讓人喘不過氣的鎮壓之力。',
        '符鏈|月光|妖王': '兩條符鏈上每隔一寸便有一道朱砂符，月光照過時，符鏈上的光芒正一點點暗淡下去。',
      },
    },

    // ---------- 蓬萊仙市・靈泉客棧・東海龍宮 ----------
    'penglai-market': {
      name: '蓬萊仙市・丹藥街',
      desc: '從醉仙亭南面石階下來，是一條沿著雲海崖壁鋪開的仙市。攤位上擺著各色玉瓶丹丸、曬乾的靈草與散著微光的貝殼，海風把藥香吹得滿街都是。蓬萊丹藥長老在街心的丹爐旁打理藥材，時有修士上前求丹問藥。北面回醉仙亭，東面是靈泉客棧，南面沿珊瑚階可下東海龍宮的珊瑚門。',
      exits: { north: 'penglai', east: 'lingquan-inn', south: 'east-sea-gate' },
      flags: ['city', 'safe'],
      spawns: [{ npc: 'penglai-elder', max: 1 }],
      details: {
        '丹藥|玉瓶|丹爐': '丹爐裡的火候正好，爐蓋縫隙透出一線溫潤的青光；旁邊的玉瓶標著辟谷、養元、凝神諸般丹名。',
        '貝殼|靈草|仙市': '攤上的一枚貝殼貼在耳邊能聽見潮聲，攤主說那是從東海龍宮外圍撈上來的，裡頭還封著一點龍宮水氣。',
      },
    },
    'lingquan-inn': {
      name: '靈泉客棧',
      desc: '靈泉客棧依著一眼終年溫熱的靈泉而建，木樓三層，飛簷下掛著「靈泉」二字的翠竹牌。大堂裡擺著幾張原木桌，桌上茶壺咕嘟作響，泉水的暖氣混著藥膳香從後廚飄出來。掌櫃笑吟吟地在櫃檯後撥算盤，樓上客房窗明几淨。西面回蓬萊仙市。',
      exits: { west: 'penglai-market' },
      flags: ['inn', 'safe', 'city'],
      spawns: [{ npc: 'lingquan-innkeeper', max: 1 }],
      details: {
        '靈泉|溫泉|泉水': '後院的靈泉從石縫中湧出，水面浮著一層淡淡的白氣；泉邊放著木勺與乾淨的布巾，供旅人洗去一路風塵。',
        '客房|窗|木樓': '二樓客房推開窗便是雲海，案上擺著一壺新沏的靈茶；床鋪柔軟乾燥，據說睡上一夜便能將傷勢養回大半。',
      },
    },
    'east-sea-gate': {
      name: '東海龍宮・珊瑚門',
      desc: '蓬萊仙市南面的石階一路向下，穿過一層透明的避水靈罩，眼前便成了海底。巨大的珊瑚枝在兩側交錯成拱門，水光從頭頂灑下，成群銀魚繞著門柱游動。兩名身披鱗甲的東海巡邏水將守在門前，目光警惕地打量來人。北面石階可回蓬萊仙市，東面沿珊瑚長廊通往水晶龍王殿。',
      exits: { north: 'penglai-market', east: 'coral-corridor' },
      flags: ['dark'],
      spawns: [{ npc: 'coral-guard', max: 1 }],
      details: {
        '珊瑚門|珊瑚|拱門': '珊瑚拱門的枝椏上嵌著夜明珠，照得周圍海水一片瑩藍；據說這些珊瑚是龍王親手栽下的。',
        '避水靈罩|水光|銀魚': '靈罩外的海水被無形之力擋在頭頂，伸出手卻能穿過罩壁觸到冰涼的海水，銀魚會好奇地啄你的指尖。',
      },
    },
    'coral-corridor': {
      name: '東海龍宮・珊瑚長廊',
      desc: '長廊由整株的碧玉珊瑚雕成，廊柱上纏著海藻與發光的海螺，每一步都踩在柔軟的白沙上。水光在廊頂流轉，遠處隱約傳來龍吟與潮聲，幾名巡邏水將踏著水波巡行。西面回珊瑚門，東面盡頭便是水晶龍王殿。',
      exits: { west: 'east-sea-gate', east: 'dragon-king-hall' },
      flags: ['dark'],
      spawns: [{ npc: 'coral-guard', max: 2 }],
      details: {
        '碧玉珊瑚|廊柱|海螺': '廊柱上的海螺會隨著水流發出低沉的回音，湊近了聽，像有人在海底敲一面很遠很遠的鼓。',
        '白沙|龍吟|水波': '白沙上留著幾道長長的拖痕，從長廊深處一直延伸到龍王殿的方向，看不出是什麼東西留下的。',
      },
    },
    'dragon-king-hall': {
      name: '東海龍宮・水晶龍王殿',
      desc: '長廊盡頭豁然開朗，一座由透明水晶砌成的龍王殿矗立在海眼之上，殿頂盤著一條栩栩如生的水晶巨龍，龍口含著一顆拳頭大的夜明珠。東海龍王端坐殿上，龍角如珊瑚般分岔，周身水氣凝成細細的漩渦；殿側堆著成箱的夜明珠與龍鱗。西面回珊瑚長廊。',
      exits: { west: 'coral-corridor' },
      flags: ['dark'],
      spawns: [{ npc: 'east-sea-dragon-king', max: 1 }],
      details: {
        '水晶殿|夜明珠|水晶巨龍': '殿頂巨龍的鱗片一片片都由天然水晶長成，夜明珠的光在鱗片間折射成一圈圈流動的光暈。',
        '東海龍王|龍角|龍鱗': '龍王握著一張潮汐圖，圖上的海線每隔一陣便自己移動一寸；殿側的龍鱗泛著幽藍的光，摸上去冰涼刺骨。',
      },
    },

    // ---------- 天界・南天門・凌霄寶殿 ----------
    'south-heaven-gate': {
      name: '天界・南天門',
      desc: '西方極樂東面的雲階盡頭，兩根白玉盤龍柱高聳入雲，柱間懸著一塊金光萬丈的「南天門」匾額。雲海在腳下翻湧，天風吹得衣袂獵獵；二郎神披著銀甲立於門前，額間天眼微睜，俯瞰著來往的三界修士。西面沿雲階回大雷音寺，東面金橋直通凌霄寶殿。',
      exits: { west: 'western-heaven', east: 'lingxiao-hall' },
      flags: ['outdoor', 'safe'],
      spawns: [{ npc: 'erlang', max: 1 }],
      details: {
        '南天門|盤龍柱|匾額': '白玉柱上的盤龍鱗片分明，龍睛在雲影中像會轉動；匾額三字以金汁書就，日光下幾乎刺得人睜不開眼。',
        '二郎神|天眼|雲海': '二郎神額間的天眼透出一道淡淡金芒，像是能照見來人一路上所有的念頭與塵緣。',
      },
    },
    'lingxiao-hall': {
      name: '天界・凌霄寶殿',
      desc: '金橋盡頭是一座白玉為階、金瓦為頂的凌霄寶殿，殿前廣場上雲霞繚繞，遠處隱約可見天界星河。哪吒踏著風火輪守在殿側，槍尖的紅纓在風裡翻捲；廣場中央的雷部天將按戟而立，周身電光劈啪作響，並非輕易能過。西面沿金橋回南天門。',
      exits: { west: 'south-heaven-gate' },
      flags: ['outdoor', 'safe'],
      spawns: [{ npc: 'nezha', max: 1 }, { npc: 'heaven-general', max: 1 }],
      details: {
        '凌霄寶殿|金瓦|白玉階': '白玉階每一級都雕著一朵祥雲，踩上去雲紋會亮起一線金邊；寶殿門內隱約傳出誦經與鐘磬之聲。',
        '哪吒|風火輪|雷部天將': '風火輪轉動時帶起一圈赤紅的殘影；雷部天將的戟尖電光流轉，映得哪吒的蓮花鎧甲忽明忽暗。',
      },
    },

    // ---------- 練功路線（Lv68–128） ----------
    'train-68': {
      details: {
              "溪水|菖蒲": "溪水從石縫湧出，清冽見底，溪底卵石上覆著一層淡綠水苔。菖蒲與蘭草長滿溪岸，葉尖凝著細小的水珠。",
            },
      name: '靈泉溪谷',
      desc: '兩座青山夾著一道清澈的溪谷，溪水從石縫間汩汩湧出，帶著淡淡的草木清香，據說常飲可以洗髓。溪邊長滿翠綠的菖蒲與蘭草，石上蹲著幾隻通體碧綠的蟾蜍，鼓著腮幫吞吐白霧。往西回到蓬萊仙島・醉仙亭；往東再深入是竹海迷徑，那裡的對手更強。',
      exits: { west: 'penglai', east: 'train-73' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-jade-toad', max: 1 }],
    },

    'train-73': {
      details: {
              "竹穹|嫩筍": "竹梢在頭頂合攏成綠色穹頂，日影被篩成碎金。被啃斷的嫩筍散落小徑旁，斷口還滲著清亮的汁液。",
            },
      name: '竹海迷徑',
      desc: '萬竿翠竹密密匝匝，竹梢在頭頂合攏成一片綠色的穹頂，風過處沙沙如潮。林間小徑彎來繞去，明明走的是直路，回頭一看卻又回到原處，竹葉間散落著被啃斷的嫩筍。往西回到靈泉溪谷；往東再深入是雲崖古棧道，那裡的對手更強。',
      exits: { west: 'train-68', east: 'train-78' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-bamboo-civet', max: 1 }],
    },

    'train-78': {
      details: {
              "朽木|鐵鍊": "朽黑的木板每踩一步都吱嘎作響，斷裂的鐵鍊垂進雲海。崖壁上的字跡被風雨蝕得模糊，只隱約看得出一個「道」字。",
            },
      name: '雲崖古棧道',
      desc: '一條鑿在絕壁上的古老棧道，木板早已朽黑，每踩一步都吱嘎作響，腳下就是翻湧的雲海。崖壁上留著前人刻下的模糊字跡，石縫間垂著幾截斷裂的鐵鍊，崖頂不時有碎石滾落。往西回到竹海迷徑；往東再深入是荒廢丹房，那裡的對手更強。',
      exits: { west: 'train-73', east: 'train-83' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-cliff-ape', max: 1 }],
    },

    'train-83': {
      details: {
              "青銅丹爐|藥罐": "倒地的青銅丹爐爐口焦黑，爐底的藥渣凝成硬塊。架上蒙塵的藥罐封口仍完好，搖一搖，裡頭似有丹丸滾動。",
            },
      name: '荒廢丹房',
      desc: '半山腰上一座無人打理的丹房，屋頂塌了一角，青銅丹爐倒在地上，爐口還殘留著焦黑的藥渣。架上擺滿蒙塵的藥罐，空氣裡混雜著草藥的苦味與一股燒焦的金屬氣息。往西回到雲崖古棧道；往東再深入是瘴霧毒沼，那裡的對手更強。',
      exits: { west: 'train-78', east: 'train-88' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-pill-puppet', max: 1 }],
    },

    'train-88': {
      details: {
              "瘴霧|鱗影": "黃綠瘴霧終年不散，水面油光五顏六色。霧裡的腥氣甜得發膩，泥水中粗大的鱗影一閃，又沉了下去。",
            },
      name: '瘴霧毒沼',
      desc: '終年不散的黃綠瘴霧籠罩著低窪的沼地，水面上漂著五顏六色的油光，岸邊草木都枯成了灰白。霧裡飄著甜得發膩的腥氣，吸上兩口便覺胸悶，泥水中不時有粗大的鱗影緩緩游過。往西回到荒廢丹房；往東再深入是殘兵古戰場，那裡的對手更強。',
      exits: { west: 'train-83', east: 'train-93' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-miasma-python', max: 1 }],
    },

    'train-93': {
      details: {
              "斷戟|骸骨": "鏽爛的刀劍斷戟插了滿地，有的還繫著腐朽的穗子。骸骨半埋在暗紅土裡，指骨間仍緊握著半截斷刃。",
            },
      name: '殘兵古戰場',
      desc: '寸草不生的荒原上插滿了鏽爛的刀劍與斷戟，骸骨半埋在暗紅色的土裡，不知是哪一朝哪一代的戰場。天色總是陰沉，風裡夾著隱約的金鐵交鳴聲，細聽卻又什麼都沒有。往西回到瘴霧毒沼；往東再深入是陪葬俑坑，那裡的對手更強。',
      exits: { west: 'train-88', east: 'train-98' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-rust-skeleton', max: 1 }],
    },

    'train-98': {
      details: {
              "陶俑|壁畫": "陶俑身首分離，碎片中卻找不到任何一顆頭顱。壁畫上的宴飲場面被燻得漆黑，只剩一雙眼睛還看得清。",
            },
      name: '陪葬俑坑',
      desc: '一座被盜洞挖穿的地下俑坑，成排陶俑身首分離，碎片堆了滿地，墓道兩側的壁畫被火把燻得漆黑。坑底積著一層薄水，倒映著幾盞不知被誰點起的油燈，燈影搖曳，彷彿陶俑都在轉頭。往西回到殘兵古戰場；往東再深入是雷鳴斷崖，那裡的對手更強。',
      exits: { west: 'train-93', east: 'train-103' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-tomb-robber', max: 1 }],
    },

    'train-103': {
      details: {
              "焦痕|落雷": "斷崖的焦痕一圈套著一圈，最中心處的岩石燒成了琉璃。雷光每落一次，崖邊的碎石便簌簌滾下深谷。",
            },
      name: '雷鳴斷崖',
      desc: '一座孤峰被雷劈成兩半，斷崖上焦痕斑斑，岩石被燒得發亮如琉璃。頭頂的雷雲壓得極低，紫白色的電光在雲層間不停遊走，每隔片刻便有一道落雷劈在崖頂，震得碎石亂飛。往西回到陪葬俑坑；往東再深入是寒魄冰潭，那裡的對手更強。',
      exits: { west: 'train-98', east: 'train-108' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-thunder-vulture', max: 1 }],
    },

    'train-108': {
      details: {
              "薄冰|冰稜": "潭面薄冰一踩就裂，冰下的黑影游動時帶起一串細泡。岩壁倒垂的冰稜映著墨藍潭水，冷得發藍。",
            },
      name: '寒魄冰潭',
      desc: '山坳深處一汪墨藍色的深潭，潭面終年結著薄冰，冰下隱約可見巨大的黑影緩緩游動。四周岩壁掛滿倒垂的冰稜，呵氣成霜，連潭邊苔蘚都凍成了冰花，靜得能聽見冰層開裂的聲音。往西回到雷鳴斷崖；往東再深入是孤懸礁島，那裡的對手更強。',
      exits: { west: 'train-103', east: 'train-113' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-frost-jiao', max: 1 }],
    },

    'train-113': {
      details: {
              "礁石|幻影": "黑色礁石被浪拍得濕滑，石縫裡塞滿殘破船板。霧中亭台樓閣的幻影時隱時現，轉眼又被海風吹散。",
            },
      name: '孤懸礁島',
      desc: '茫茫大海中幾座黑色礁島孤零零地露出水面，浪頭拍在礁石上碎成雪白的泡沫。海面常年浮著薄霧，霧中偶爾浮現亭台樓閣的幻影，轉眼又消散無蹤，礁縫間堆滿了殘破的船板。往西回到寒魄冰潭；往東再深入是劫灰荒原，那裡的對手更強。',
      exits: { west: 'train-108', east: 'train-118' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-mirage-clam', max: 1 }],
    },

    'train-118': {
      details: {
              "琉璃坑|劫灰": "地面滿是雷火燒出的琉璃坑，坑中劫灰白得像骨粉。地縫裡偶爾竄出一線殘存雷光，嘶嘶作響後便熄了。",
            },
      name: '劫灰荒原',
      desc: '天劫落下後的焦土一望無際，地面滿是被雷火燒出的琉璃坑，坑中積著灰白的劫灰，踩上去像踩在骨粉上。空氣裡瀰漫著燒焦的靈氣，偶爾有殘存的雷光從地縫裡竄出，嘶嘶作響。往西回到孤懸礁島；往東再深入是星隕天坑，那裡的對手更強。',
      exits: { west: 'train-113', east: 'train-123' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-fallen-cultivator', max: 1 }],
    },

    'train-123': {
      details: {
              "隕星|星輝": "天坑中央的隕星半埋土中，表面淡藍星輝流轉不定。坑壁上熔成波紋的岩層一圈圈擴散，像時間凝固的漣漪。",
            },
      name: '星隕天坑',
      desc: '一顆墜星砸出的巨大天坑，坑壁陡峭，岩層被高溫熔成一圈圈波紋。坑底中央半埋著一塊黝黑的隕星，表面流轉著淡藍色的星輝，周圍草木長得奇形怪狀，夜裡會發出幽幽的熒光。往西回到劫灰荒原；往東再深入是太虛裂隙，那裡的對手更強。',
      exits: { west: 'train-118', east: 'train-128' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-star-lion', max: 1 }],
    },

    'train-128': {
      details: {
              "裂隙|星辰": "天穹的裂隙沒有邊緣，裡頭星辰像碎玻璃般緩緩旋轉。腳下山石剝落成光點飄入裂隙，忽快忽慢，抓不住時序。",
            },
      name: '太虛裂隙',
      desc: '天穹在這裡裂開一道無法癒合的口子，裂隙中是一片沒有上下左右的混沌，星辰像碎玻璃般緩緩旋轉。腳下山石不斷剝落，化成光點飄進裂隙，連時間的流逝都變得忽快忽慢。往西回到星隕天坑；這裡已經是這條路的盡頭。',
      exits: { west: 'train-123' },
      flags: ['outdoor', 'nomh'],
      spawns: [{ npc: 'tr-void-devourer', max: 1 }],
    },
  },

  npcs: {
    'nanxian': {
      name: '南賢',
      title: '揚州武廟・轉世引路人',
      ids: ['nanxian', '南賢', '老前輩'],
      desc: '鬚眉皆白、仙風道骨的高人「南賢」，靜坐於揚州武廟南賢閣內。上通天界飛昇之秘，下曉江湖武學淵源，凡有志於由武入道、一轉二轉者，皆由他指點迷津。',
      gender: 'male',
      level: 150,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*輕捋銀鬚，微笑望著武廟香火：「一轉易得，二轉難求，唯有斬盡心魔方見太虛。」',
          '若想問太虛飛昇之道，便向老夫打聽「飛昇」吧。',
        ],
      },
      ask: {
        '轉世|修真': '修真之道講究「由武入道」：先在凡俗練就宗師武學，再過泰山斬心魔、入秦皇陵奪閻王契、闖酆都破輪迴、求西方極樂五字真言，最終方能挑戰無盡太虛的望天涯！',
        '望天涯|二轉': '望天涯是二轉守護天神，身兼辟邪劍法、六脈神劍與怒海狂濤。非大圓滿修為與太古神兵在手，切莫輕易踏足無盡太虛。',
      },
    },

    'ganjiang': {
      name: '干將莫邪',
      title: '蘇州劍池鑄劍宗師',
      ids: ['ganjiang', 'moye', '干將', '莫邪', '干將莫邪', '鑄劍師'],
      desc: '氣宇軒昂的鑄劍名匠立於巨爐之前，身側赤焰化龍。凡江湖修士所需的太古神兵、辟谷仙丹與築基秘藥，皆出自蘇州劍池。',
      gender: 'male',
      level: 120,
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['taigu-sword', 'xuantian-robe', 'bagua-jade', 'common/salve', 'common/neili-pill', 'common/jing-pill', 'common/jindan-pill'] },
      chat: {
        chance: 0.02,
        lines: [
          '*巨錘落砧，爐中迸出九色靈火：「九孔不壞的神兵，可不是凡鐵能鑄的！」',
          '上崑崙、闖地府之前，備妥九轉金丹與太古神兵吧。',
        ],
      },
      ask: {
        '神兵|鑄劍|九孔': '十階以上乃至太古神兵，須以靈石鑲嵌九孔方可不壞。我這裡備有太古青霜劍、玄天道袍與八卦玉佩，任君選購。',
        '露露神劍': '那柄九孔不壞的傳奇「露露神劍」，聽說被秦皇陵地宮裡的詭異法師丁一私藏了起來！',
      },
    },

    'zhang-sanfeng': {
      name: '張三豐',
      title: '武當邋遢真人',
      ids: ['zhang sanfeng', 'sanfeng', '張三豐', '張真人', '邋遢真人'],
      desc: '道袍寬鬆、鶴髮童顏的百歲真人，眼神清澈如嬰孩，舉手投足間太極道韻渾然天成，正是創武當一脈、悟修仙大道的張三豐真人。',
      gender: 'male',
      level: 140,
      weapon: 'zhenwu-sword',
      wear: ['wudang-sloppy-daopao', 'wudang-whisk'],
      carry: ['taiji-wooden-sword'],
      flags: ['spar', 'nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*指尖虛畫陰陽雙魚，山間白雲隨之緩緩流轉。',
          '太極之道，以靜制動、以柔克剛，修真亦然。',
        ],
      },
      master: {
        family: 'wudang', rank: 1,
        teaches: { force: 140, sword: 140, parry: 140, dodge: 130, literate: 100, 'taiji-xinfa': 140 },
      },
      ask: {
        '拜師|入門|加入': '武當一脈，先修心，再修劍。你若真心向道，向我拜師（bai）即可入門；入門後可學基本劍法、內功與老道所悟的《太極心法》。',
        '太極心法|心法|內功': '太極心法？老道把它寫在石台上那卷竹簡裡了，小友自取去讀（study）。記住：用意不用力，練到後來，連「練」字也要忘了。',
        '太極|修仙|心魔': '小友既有心問道太虛，老道送你八字真言：「守心如鏡，以靜破妄。」泰山五嶽祭壇的「心魔（xinmo）」最擅勾起執念，先上泰山斬除心魔，再去秦皇陵查探「丁一」私藏的閻王契吧！',
        '王重陽|獨孤求敗': '北邊終南山與劍塚之中，尚有王重陽道友遺韻與劍魔獨孤求敗的無雙劍魂，切磋一番大有裨益。',
      },
    },

    'wang-chongyang': {
      name: '王重陽',
      title: '全真教主・中神通',
      ids: ['wang chongyang', 'chongyang', '王重陽', '中神通'],
      desc: '白鬚飄逸、英氣猶存的道門奇人，昔日華山論劍奪得天下第一，周身先天功靈氣如虹。',
      gender: 'male',
      level: 85,
      skills: {
        sword: 85, force: 88, dodge: 82, parry: 84,
        'taiyi-force': 88, 'flying-sword': 85, 'shrink-earth': 82,
      },
      enable: { force: 'taiyi-force', sword: 'flying-sword', parry: 'flying-sword', dodge: 'shrink-earth' },
      weapon: 'chongyang-sword',
      wear: ['chongyang-crown', 'chongyang-daopao'],
      gold: [400, 900],
      drops: [
        { item: 'chongyang-sword', chance: 0.22 },
        { item: 'chongyang-daopao', chance: 0.22 },
        { item: 'xiantian-manual', chance: 0.2 },
        { item: 'common/jindan-pill', chance: 0.4 },
      ],
      flags: [],
      abilities: [
        { name: '先天一陽指劍', kind: 'damage', mult: 2.2, chance: 0.15, msg: '$N催動先天真氣，指劍化作一道純陽長虹直貫$n丹田！' },
      ],
    },

    'dugu-qiubai': {
      name: '獨孤求敗',
      title: '劍魔大宗師',
      ids: ['dugu qiubai', 'dugu', '獨孤求敗', '劍魔', '大宗師'],
      desc: '一襲殘破青衫、眉宇間盡是寂寞孤高之氣的無雙劍魂。手雖僅執一截枯木劍，卻散發出令天下群雄俯首的「不敗神功」與「無劍勝有劍」境界。',
      gender: 'male',
      level: 100,
      skills: {
        sword: 105, force: 100, dodge: 96, parry: 102,
        'taiyi-force': 100, 'flying-sword': 105, 'shrink-earth': 96,
      },
      enable: { force: 'taiyi-force', sword: 'flying-sword', parry: 'flying-sword', dodge: 'shrink-earth' },
      weapon: 'dugu-wooden-sword',
      wear: ['dugu-tattered-robe'],
      gold: [900, 2000],
      drops: [
        { item: 'dugu-wooden-sword', chance: 0.18 },
        { item: 'ziwei-soft-sword', chance: 0.14 },
        { item: 'dugu-sharp-sword', chance: 0.2 },
        { item: 'common/yuanying-fruit', chance: 0.4 },
        { item: 'dugu-sword-manual', chance: 0.35 },
      ],
      flags: ['elite', 'spar'],
      abilities: [
        { name: '獨孤九劍・破氣式', kind: 'damage', mult: 2.5, chance: 0.16, msg: '$N手中枯木輕輕一顫，竟無招勝有招直指$n氣海破綻，劍意貫穿肺腑！' },
      ],
    },

    'sweeping-monk': {
      name: '掃地僧',
      title: '少林藏經閣無名神僧',
      ids: ['sweeping monk', 'monk', '掃地僧', '神僧'],
      desc: '身披褪色青布僧袍、手握破舊竹掃的老僧，看似枯瘦平庸，周身三尺卻自然生出一層金剛不壞的佛光氣牆。',
      gender: 'male',
      level: 260,
      weapon: 'sutra-bamboo-broom',
      wear: ['faded-blue-monk-robe'],
      flags: ['spar', 'nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*緩緩掃去地面微塵，輕唸一聲：「阿彌陀佛，武學障須以佛法化之。」',
          '若想求取五字真言，須過崑崙鏡登西方極樂大雷音寺。',
        ],
      },
      ask: {
        '佛法|藏經閣|易筋經': '武功練得越高，戾氣越重，須以慈悲佛法化解。東海蓬萊仙島的酒劍仙與書中仙亦各擅仙道機緣，不妨一訪。',
        '洗髓經|洗髓': '易筋練外，洗髓練內。那部經就擱在書架上，施主若有緣，自取去讀便是（study）。只是讀經之前，先把基本內功打穩。',
      },
    },

    'wine-sword-immortal': {
      name: '酒劍仙',
      title: '蓬萊仙島・陰陽十二天',
      ids: ['wine sword immortal', 'jiujianxian', '酒劍仙', '劍仙'],
      desc: '腰懸赤紅葫蘆、衣袂當風的瀟灑劍仙，醉眼朦朧間御使十二道陰陽仙劍繞身盤旋，乃是蓬萊仙島一等一的散仙奇人。',
      gender: 'male',
      level: 92,
      skills: {
        sword: 95, force: 92, dodge: 92, parry: 90,
        'taiyi-force': 92, 'flying-sword': 95, 'shrink-earth': 92,
      },
      enable: { force: 'taiyi-force', sword: 'flying-sword', parry: 'flying-sword', dodge: 'shrink-earth' },
      weapon: 'taigu-sword',
      gold: [700, 1500],
      drops: [{ item: 'yinyang-manual', chance: 0.35 }, { item: 'common/yuanying-fruit', chance: 0.25 }],
      flags: ['elite'],
      abilities: [
        { name: '陰陽十二天・御劍訣', kind: 'aoe', mult: 1.6, chance: 0.15, msg: '$N大笑飲盡仙酒，十二道陰陽劍虹同時凌空斬落，滿亭雲海瞬間沸騰！' },
      ],
    },

    'book-immortal': {
      name: '書中仙',
      title: '蓬萊仙島詩仙',
      ids: ['book immortal', 'shuzhongxian', '書中仙', '詩仙'],
      desc: '青衫羽扇、手捧古卷的儒雅仙翁，最愛以古詩詞考驗過往修士的靈根與悟性。',
      gender: 'male',
      level: 110,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*輕搖羽扇吟哦：「碧草生在幽谷中，沐日浴露姿從容。」',
          '修真不修心，終究落了下乘。',
        ],
      },
      ask: {
        '詩詞|幽蘭|蓬萊': '「碧草生在幽谷中，沐日浴露姿從容。天賜神香自悠遠，引來蝴蝶弄清風。」——唯有心靜如蘭者，方能窺得仙道玄機。',
      },
    },

    'taishan-fujun': {
      name: '東嶽泰山府君',
      title: '五嶽轉世司命',
      ids: ['taishan fujun', 'fujun', '泰山府君', '東嶽泰山府君', '府君'],
      desc: '頭戴平天冠、身披玄黑龍袍的威嚴神祇，掌管泰山五嶽祭壇與人間轉世輪迴之大劫。',
      gender: 'male',
      level: 150,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*目光如電掃過祭壇：「轉世之事非同小可，成佛成魔一念之間！」',
          '連自身心魔都斬不斷，何談逆天飛昇？',
        ],
      },
      ask: {
        '轉世|心魔|五嶽': '轉世之事非同小可，成佛成魔一念之間！先斬了壇前「心魔（xinmo）」，再去秦皇陵奪回「閻王契」，方有資格通過崑崙鏡踏入酆都！',
      },
    },

    'xinmo': {
      name: '心魔',
      title: '泰山幻境劫難化身',
      ids: ['xinmo', 'heart demon', '心魔', '劫魔'],
      desc: '由億萬修真者執念與貪嗔癡凝成的漆黑幻影（xinmo），雙眼閃耀妖異血光，每日降臨泰山幻境吞噬道心不堅的強者！',
      gender: 'none',
      level: 78,
      skills: {
        unarmed: 80, spells: 78, dodge: 78, parry: 74, force: 80,
        'mage-force': 80, 'star-thunder': 78, 'void-step': 78,
      },
      enable: { force: 'mage-force', spells: 'star-thunder', parry: 'star-thunder', dodge: 'void-step' },
      gold: [500, 1100],
      drops: [{ item: 'common/jindan-pill', chance: 0.5 }, { item: 'common/comet-crystal', chance: 0.35 }],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '妄念噬心劫', kind: 'damage', mult: 2.3, chance: 0.16, msg: '$N化作無數怨影直衝$n靈台，剎那間道心動搖、氣血逆衝！' },
        { name: '魔音惑神', kind: 'busy', rounds: 2, chance: 0.12, msg: '$N發出直刺神魂的森冷魔音，$n頓時陷入幻境動彈不得！' },
      ],
    },

    'ding-yi': {
      name: '詭異法師・丁一',
      title: '秦皇陵地宮異修',
      ids: ['ding yi', 'dingyi', '丁一', '詭異法師', '法師'],
      desc: '身披陰陽怪袍、指間纏繞紫黑符籙的神秘法師「丁一」，盤踞秦皇陵紫禁地宮，私藏著「閻王契」與傳說中九孔不壞神兵「露露神劍」。',
      gender: 'male',
      level: 88,
      skills: {
        sword: 88, spells: 90, dodge: 82, parry: 82, force: 88,
        'mage-force': 88, 'star-thunder': 90, 'void-step': 82,
      },
      enable: { force: 'mage-force', spells: 'star-thunder', parry: 'star-thunder', dodge: 'void-step' },
      weapon: 'lulu-sword',
      gold: [850, 1900],
      drops: [
        { item: 'yanwang-qi', chance: 0.8 },
        { item: 'lulu-sword', chance: 0.35 },
        { item: 'common/yuanying-fruit', chance: 0.25 },
      ],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '召神陰雷咒', kind: 'damage', mult: 2.4, chance: 0.16, msg: '$N點燃召神香催動地宮禁咒，三道紫黑陰雷憑空炸落$n頭頂！' },
        { name: '地宮封魔陣', kind: 'aoe', mult: 1.5, chance: 0.13, msg: '$N甩出漫天詭異符籙，紫禁地宮頓時陰風怒號、雷火齊鳴！' },
      ],
    },

    'yan-fei': {
      name: '燕飛',
      title: '地宮劍修',
      ids: ['yan fei', 'yanfei', '燕飛'],
      desc: '身背長劍、氣息凌厲的孤高劍客，長年於秦皇陵地宮閉關參悟屠神劍意。',
      gender: 'male',
      level: 84,
      skills: {
        sword: 86, dodge: 84, parry: 80, force: 82,
        'taiyi-force': 82, 'flying-sword': 86, 'shrink-earth': 84,
      },
      enable: { force: 'taiyi-force', sword: 'flying-sword', parry: 'flying-sword', dodge: 'shrink-earth' },
      weapon: 'taigu-sword',
      gold: [450, 1000],
      flags: ['aggressive'],
    },

    'underworld-guardian': {
      name: '酆都四聖獸陰靈',
      ids: ['underworld guardian', 'guardian', '陰靈', '聖獸陰靈', '守衛'],
      desc: '鎮守奈何橋頭的幽冥聖獸殘影，雙瞳泛著幽藍磷火，專截擅闖陰司的活人。',
      gender: 'none',
      level: 94,
      skills: { unarmed: 94, dodge: 86, parry: 88, force: 92, 'beast-claw': 94 },
      enable: { unarmed: 'beast-claw' },
      gold: [420, 900],
      flags: ['aggressive'],
    },

    'qinguang-wang': {
      name: '秦廣王',
      title: '酆都十殿閻羅首座',
      ids: ['qinguang wang', 'qinguang', 'yanwang', '秦廣王', '閻羅王', '閻王'],
      desc: '十殿閻羅首座「秦廣王」，玄冠玉帶、面如黑鐵，左手生死簿、右手判官筆，頸間懸著佛門珍寶「七色瓔珞」，威震整個酆都地府！',
      gender: 'male',
      level: 105,
      skills: {
        unarmed: 106, spells: 104, parry: 100, dodge: 90, force: 106,
        'mage-force': 106, 'star-thunder': 104, 'void-step': 90,
      },
      enable: { force: 'mage-force', spells: 'star-thunder', parry: 'star-thunder', dodge: 'void-step' },
      gold: [1200, 2600],
      drops: [{ item: 'seven-color-necklace', chance: 0.45 }, { item: 'common/yuanying-fruit', chance: 0.5 }],
      flags: ['elite', 'aggressive'],
      abilities: [
        { name: '生死簿勾魂筆', kind: 'damage', mult: 2.6, chance: 0.16, charge: true,
          warn: '$N翻開生死簿疾書名諱，森羅殿陰風大作，判官筆凝聚起奪魂黑光……',
          msg: '$N判官筆凌空一點，一道勾魂幽光直透$n魂海，氣血驟失！' },
        { name: '十八地獄業火', kind: 'aoe', mult: 1.6, chance: 0.14, msg: '$N怒拍驚堂木，十八層地獄幽藍業火從森羅殿地縫轟然湧出！' },
      ],
    },

    'shakyamuni': {
      name: '釋迦牟尼',
      title: '西方極樂・三界法王',
      ids: ['shakyamuni', 'buddha', '釋迦牟尼', '佛祖', '三界法王'],
      desc: '端坐九品金蓮之上的三界法王，寶相莊嚴、萬丈佛光普照十方。凡能闖過酆都輪迴至此者，皆可得賜無上五字真言。',
      gender: 'male',
      level: 200,
      flags: ['nokill'],
      chat: {
        chance: 0.02,
        lines: [
          '*拈花微笑，虛空頓生金色梵蓮。',
          '心無罣礙，方能超脫太虛。',
        ],
      },
      ask: {
        '真言|無盡太虛|望天涯': '善哉，善哉。汝既能破心魔、過森羅，吾賜汝「五字真言」護體與一枕黃粱之悟。北上飛昇劫台，進入無盡太虛直面「二轉守護天神・望天涯」吧——敗他之日，便是汝飛昇成仙之時！',
      },
    },

    'tribulation-guard': {
      name: '紫霄天劫將',
      ids: ['tribulation guard', 'guard', '天劫將', '天將'],
      desc: '由九重天劫紫雷凝成的金甲神將，手持雷戟扼守飛昇劫台。',
      gender: 'male',
      level: 112,
      skills: {
        sword: 112, force: 110, parry: 106, dodge: 98,
        'taiyi-force': 110, 'flying-sword': 112, 'shrink-earth': 98,
      },
      enable: { force: 'taiyi-force', sword: 'flying-sword', parry: 'flying-sword', dodge: 'shrink-earth' },
      weapon: 'taigu-sword',
      gold: [600, 1400],
      flags: ['aggressive'],
    },

    'wang-tianya': {
      name: '望天涯',
      title: '無盡太虛・二轉守護天神',
      ids: ['wang tianya', 'tianya', '望天涯', '守護天神', '二轉守護天神'],
      desc: '立於無盡太虛星河中央的絕世天神「望天涯」！一身雪白仙袍獵獵生風，左掌凝「六脈神劍」無形劍氣、右腕藏「辟邪劍法」鬼魅極速，周身更翻湧著排山倒海的「怒海狂濤」神力——他是《金庸修真錄》中所有宗師夢寐以求欲破的二轉終極天關！',
      gender: 'male',
      level: 130,
      skills: {
        sword: 132, unarmed: 128, spells: 126, force: 132, parry: 128, dodge: 124,
        'taiyi-force': 132, 'flying-sword': 132, 'shrink-earth': 124,
      },
      enable: { force: 'taiyi-force', sword: 'flying-sword', parry: 'flying-sword', dodge: 'shrink-earth' },
      weapon: 'lulu-sword',
      gold: [3500, 7500],
      drops: [
        { item: 'lulu-sword', chance: 0.45 },
        { item: 'common/yuanying-fruit', chance: 0.8 },
        { item: 'common/comet-core', chance: 0.2 },
      ],
      flags: ['boss', 'aggressive', 'spar'],
      abilities: [
        { name: '辟邪・流星飛電', kind: 'damage', mult: 2.7, chance: 0.15, msg: '$N白衣化作萬道殘影，一式鬼魅辟邪劍招快逾奔雷，七道寒芒齊穿$n要害！' },
        { name: '六脈神劍・商陽少澤', kind: 'aoe', mult: 1.7, chance: 0.14, msg: '$N雙指連彈，無形劍氣縱橫交錯如暴雨傾瀉，整片無盡太虛劍氣縱橫！' },
        { name: '怒海狂濤・太虛破界', kind: 'damage', mult: 3.1, chance: 0.14, charge: true,
          warn: '$N雙掌虛抱星河，無盡太虛靈氣翻捲成萬丈怒海狂濤，天地法則為之震盪……',
          msg: '$N催動「怒海狂濤」轟然壓落，宛如九天星河倒灌，將$n重重震飛！' },
        { name: '二轉神威・天關不破', kind: 'enrage', mult: 1.5, below: 0.3, once: true, chance: 1,
          msg: '$N長笑震徹星河：「好一個凡塵劍修！既能逼出本座三成真力，便接下二轉天關最後一劫吧！」' },
      ],
      attackMsgs: [
        '$N一式辟邪奇招身法如電，$w斜刺$n的$l！',
        '$N左指隔空一點，一道無形六脈劍氣破空射向$n的$l！',
        '$N反掌捲起怒海狂濤般浩瀚真元，重重拍向$n的$l！',
      ],
    },

    // ---------- 練功路線（Lv68–128）人物 ----------
    'tr-jade-toad': {
      id: 'tr-jade-toad',
      name: '碧玉靈蟾',
      ids: ['jade toad', 'toad', '碧玉靈蟾', '靈蟾', '蟾蜍'],
      desc: '一隻大如磨盤的蟾蜍，通體碧綠透亮，背上的疙瘩像一顆顆玉珠。牠長年吸食靈泉水氣，已略通靈性，腮幫一鼓便吐出一團帶著藥香的白霧，吸多了卻會讓人頭暈目眩。',
      gender: 'male',
      level: 68,
      flags: ['animal'],
      skills: { unarmed: 68, dodge: 68, parry: 54 },
      chat: { chance: 0.02, lines: ['*鼓起腮幫，吐出一團帶著藥香的白霧。', '*伸出長舌捲住一隻飛蟲，慢條斯理地嚥了下去。'] },
      attackMsgs: ['$N長舌一彈，啪地抽在$n的$l上！', '$N鼓腮噴出一團白霧，嗆得$n的$l一陣麻痺！', '$N縱身一躍，沉甸甸地砸向$n的$l！'],
    },

    'tr-bamboo-civet': {
      id: 'tr-bamboo-civet',
      name: '赤尾竹狸',
      ids: ['bamboo civet', 'civet', '赤尾竹狸', '竹狸', '狸'],
      desc: '一隻身形細長的竹狸，皮毛青灰，唯獨一條蓬鬆的尾巴紅得像火。牠在竹海裡穿梭如風，最擅長借竹影藏身，常趁人迷路時從背後偷襲，叼走包袱裡的乾糧，再躲到竹梢上看熱鬧。',
      gender: 'female',
      level: 73,
      flags: ['animal'],
      skills: { unarmed: 73, dodge: 73, parry: 58 },
      chat: { chance: 0.02, lines: ['*蹲在竹梢上甩著火紅的尾巴，居高臨下地打量你。', '*抱著一截嫩筍啃得津津有味，啃完隨手一扔。'] },
      attackMsgs: ['$N從竹影裡竄出，利爪抓向$n的$l！', '$N借著竹竿一彈，一口咬住$n的$l！', '$N火紅的尾巴一掃遮住$n的視線，趁機撲向$n的$l！'],
    },

    'tr-cliff-ape': {
      id: 'tr-cliff-ape',
      name: '銀背崖猿',
      ids: ['cliff ape', 'ape', '銀背崖猿', '崖猿', '猿'],
      desc: '一頭身高過人的巨猿，背脊上的毛色銀白如霜，兩條長臂粗如樑木。牠在峭壁間攀援如履平地，最愛占據棧道最窄的一段，把路過的修士當成闖入地盤的對手，捶胸發出震耳的吼聲。',
      gender: 'male',
      level: 78,
      flags: ['animal'],
      skills: { unarmed: 78, dodge: 78, parry: 62 },
      chat: { chance: 0.02, lines: ['*單臂吊在崖壁的鐵鍊上，晃來晃去地盯著你。', '*捶著胸口發出一串低沉的吼聲，震得棧道簌簌發抖。'] },
      attackMsgs: ['$N掄起粗壯的長臂，一拳砸向$n的$l！', '$N從崖壁上撲下，雙手抓住$n的$l猛力一扯！', '$N抓起一塊碎石，狠狠擲向$n的$l！'],
    },

    'tr-pill-puppet': {
      id: 'tr-pill-puppet',
      name: '守爐丹傀',
      ids: ['pill puppet', 'puppet', '守爐丹傀', '丹傀', '傀儡'],
      desc: '一具用銅片與檀木拼成的人形傀儡，胸口嵌著一枚黯淡的符石，關節纏著發黑的絲線。原是丹房主人留下看爐添火的僕役，主人多年不歸，它卻仍守著翻倒的丹爐，驅趕一切靠近的人。',
      gender: 'none',
      level: 83,
      flags: [],
      skills: { unarmed: 83, dodge: 83, parry: 66 },
      chat: { chance: 0.02, lines: ['*拿起一根焦黑的柴火，往空無一物的爐口裡塞。', '*胸口的符石忽明忽暗，關節發出喀啦喀啦的聲響。'] },
      attackMsgs: ['$N揮動銅片手臂，噹地砸在$n的$l上！', '$N抓起地上的藥杵，橫掃$n的$l！', '$N胸口符石一亮，一股熱浪撞向$n的$l！'],
    },

    'tr-miasma-python': {
      id: 'tr-miasma-python',
      name: '瘴沼巨蟒',
      ids: ['miasma python', 'python', 'snake', '瘴沼巨蟒', '巨蟒', '蟒'],
      desc: '一條粗如水桶的巨蟒，鱗片黃綠相間，與瘴霧幾乎融為一色。牠常年盤踞毒沼，吞吐瘴氣而活，連呼出的氣息都帶著毒，一旦纏上獵物，便慢慢收緊身子，直到骨頭喀喀作響才罷休。',
      gender: 'female',
      level: 88,
      flags: ['animal'],
      skills: { unarmed: 88, dodge: 88, parry: 70 },
      chat: { chance: 0.02, lines: ['*盤成一座小山，信子一吞一吐，嘶嘶作響。', '*緩緩滑入泥水，只在水面留下一道蜿蜒的波紋。'] },
      attackMsgs: ['$N張開血盆大口，一口咬向$n的$l！', '$N粗壯的身軀一捲，死死纏住$n的$l！', '$N噴出一口黃綠色的瘴氣，直撲$n的$l！'],
    },

    'tr-rust-skeleton': {
      id: 'tr-rust-skeleton',
      name: '鏽甲骸卒',
      ids: ['rusted skeleton', 'skeleton', '鏽甲骸卒', '骸卒', '骷髏'],
      desc: '一具披著鏽爛鎧甲的骷髏兵，眼窩裡燃著兩點幽綠的鬼火，手中斷刀早已鈍得砍不斷柴。它死前的最後一道軍令還沒完成，至今仍在古戰場上來回巡哨，見到活人便當成敵軍舉刀就砍。',
      gender: 'none',
      level: 93,
      flags: [],
      skills: { unarmed: 93, dodge: 93, parry: 74 },
      chat: { chance: 0.02, lines: ['*拖著斷刀在地上劃出一道長痕，鎧甲片嘩啦作響。', '*停下腳步，空洞的眼窩朝遠方望了很久，像在等一聲號角。'] },
      attackMsgs: ['$N舉起鏽蝕的斷刀，劈向$n的$l！', '$N用白骨手指扣住$n的$l，冷得刺骨！', '$N以殘破的盾牌猛撞$n的$l！'],
    },

    'tr-tomb-robber': {
      id: 'tr-tomb-robber',
      name: '盜陵亡命客',
      ids: ['tomb robber', 'robber', '盜陵亡命客', '盜墓賊', '亡命客'],
      desc: '一個身形精瘦的漢子，腰間掛著長柄探鏟與繩索，用黑布蒙住了口鼻。他和同伴一起摸進俑坑，同伴卻一個個死在機關底下，只剩他一人捨不得空手出去，看誰都像來搶他寶貝的。',
      gender: 'male',
      level: 98,
      flags: [],
      skills: { unarmed: 98, dodge: 98, parry: 78 },
      chat: { chance: 0.02, lines: ['這坑裡的東西是我先看上的，識相的就滾遠點！', '*蹲在碎陶片堆裡翻翻找找，不時警覺地回頭張望。'] },
      attackMsgs: ['$N揮起長柄探鏟，狠狠鏟向$n的$l！', '$N甩出繩索上的鐵鉤，勾向$n的$l！', '$N趁$n不備，一記黑拳打在$n的$l上！'],
      drops: [{ item: 'common/salve', chance: 0.2 }],
    },

    'tr-thunder-vulture': {
      id: 'tr-thunder-vulture',
      name: '雷紋禿鷲',
      ids: ['thunder vulture', 'vulture', '雷紋禿鷲', '禿鷲', '鷲'],
      desc: '一頭翼展超過三丈的巨鷲，羽毛灰黑，翼上生著一道道曲折的白紋，像凝固的閃電。牠在雷雲下築巢，羽毛間常帶著噼啪作響的電光，俯衝時挾著一聲悶雷，連山石都能抓出深痕。',
      gender: 'male',
      level: 103,
      flags: ['animal'],
      skills: { unarmed: 103, dodge: 103, parry: 82 },
      chat: { chance: 0.02, lines: ['*蹲在焦黑的岩頂梳理羽毛，羽尖迸出細小的電火花。', '*展開雙翼迎向雷雲，發出一聲尖銳刺耳的長鳴。'] },
      attackMsgs: ['$N挾著一聲悶雷俯衝而下，鐵爪抓向$n的$l！', '$N鉤喙猛啄，直取$n的$l！', '$N振翅掀起一陣帶電的狂風，劈啪打在$n的$l上！'],
    },

    'tr-frost-jiao': {
      id: 'tr-frost-jiao',
      name: '冰鱗寒蛟',
      ids: ['frost jiao', 'jiao', 'dragon', '冰鱗寒蛟', '寒蛟', '蛟'],
      desc: '一條身長五丈的寒蛟，頭生短角，通身覆著冰藍色的鱗片，每一片都冷得能凍傷手指。牠在冰潭裡修行了不知多少年，只差一步便能化龍，脾氣也因此格外暴躁，最恨有人驚擾清修。',
      gender: 'male',
      level: 108,
      flags: ['animal'],
      skills: { unarmed: 108, dodge: 108, parry: 86 },
      chat: { chance: 0.02, lines: ['*破冰探出頭來，鼻息在空中凝成一團霜霧。', '*在冰層下緩緩游動，冰面上浮現一道長長的暗影。'] },
      attackMsgs: ['$N破冰而出，蛟尾橫掃$n的$l！', '$N張口噴出一股刺骨寒氣，凍向$n的$l！', '$N甩動頭上短角，狠狠頂向$n的$l！'],
    },

    'tr-mirage-clam': {
      id: 'tr-mirage-clam',
      name: '霧海蜃妖',
      ids: ['mirage clam', 'clam', '霧海蜃妖', '蜃妖', '蜃'],
      desc: '一隻大如石磨的老蚌，殼上長滿藤壺與海草，張殼時吐出的霧氣能化成亭台、仙人與寶光。牠靠幻景引誘迷航的船隻觸礁，再慢慢吞食落海的人，殼縫裡偶爾閃過一顆渾圓的明珠。',
      gender: 'none',
      level: 113,
      flags: [],
      skills: { unarmed: 113, dodge: 113, parry: 90 },
      chat: { chance: 0.02, lines: ['*微微張開蚌殼，吐出一縷霧氣，霧中浮現一座玲瓏小亭。', '*殼縫裡閃過一抹珠光，旋即又緊緊閉合。'] },
      attackMsgs: ['$N猛地合殼，硬生生夾住$n的$l！', '$N吐出一團幻霧，霧中的浪頭化作尖刺打向$n的$l！', '$N噴出一股湍急的海水，衝擊$n的$l！'],
    },

    'tr-fallen-cultivator': {
      id: 'tr-fallen-cultivator',
      name: '墮魔散修',
      ids: ['fallen cultivator', 'cultivator', '墮魔散修', '散修', '魔修'],
      desc: '一個披頭散髮的中年修士，道袍被雷火燒得只剩破布，半邊臉布滿焦黑的雷紋。他渡劫失敗後道心崩毀，靈力倒行，從此墮入魔道，在荒原上遊蕩，見到修行之人便想奪其精元。',
      gender: 'male',
      level: 118,
      flags: [],
      skills: { unarmed: 118, dodge: 118, parry: 94 },
      chat: { chance: 0.02, lines: ['天要劫我？哈哈……那我便先劫了這天下修士！', '*抓起一把劫灰揚向空中，眼中閃過一絲瘋狂的血光。'] },
      attackMsgs: ['$N掌心翻湧起黑紅色的魔氣，一掌拍向$n的$l！', '$N身形如鬼魅般欺近，五指扣向$n的$l！', '$N引動體內殘存的雷力，一道黑雷劈向$n的$l！'],
      drops: [{ item: 'common/salve', chance: 0.2 }],
    },

    'tr-star-lion': {
      id: 'tr-star-lion',
      name: '焚星狻猊',
      ids: ['star lion', 'lion', '焚星狻猊', '狻猊', '獅'],
      desc: '一頭形似雄獅的巨獸，鬃毛如燃燒的星火，在暗處流轉著藍白色的光焰。牠守著天坑中的隕星吸納星力，身軀日漸壯大，一聲咆哮能震落坑壁的碎岩，鼻息足以把精鐵燒得通紅。',
      gender: 'male',
      level: 123,
      flags: ['animal'],
      skills: { unarmed: 123, dodge: 123, parry: 98 },
      chat: { chance: 0.02, lines: ['*伏在隕星旁閉目吐納，鬃毛上的星火一明一滅。', '*抖了抖燃燒的鬃毛，灑下一陣細碎的藍色火星。'] },
      attackMsgs: ['$N怒吼一聲撲上，巨爪拍向$n的$l！', '$N甩動燃燒的鬃毛，星火灼燙$n的$l！', '$N張開巨口，一口咬向$n的$l！'],
    },

    'tr-void-devourer': {
      id: 'tr-void-devourer',
      name: '太虛噬靈',
      ids: ['void devourer', 'devourer', '太虛噬靈', '噬靈'],
      desc: '一團不斷變換形狀的混沌之物，時而如巨大的水母，時而如張開的手掌，體內流轉著被它吞下的星光。它從裂隙中滲出，以修士的靈力為食，被它觸碰過的人，往往會忘記自己剛才想說的話。',
      gender: 'none',
      level: 128,
      flags: [],
      skills: { unarmed: 128, dodge: 128, parry: 102 },
      chat: { chance: 0.02, lines: ['*緩緩舒展成一張巨大的薄膜，體內的星光一閃一閃。', '*發出一陣像許多人同時低語的嗡鳴，又倏然沉寂。'] },
      attackMsgs: ['$N伸出無數混沌觸鬚，纏向$n的$l！', '$N身形一張，將$n的$l吞入一片虛無之中！', '$N體內星光爆散，化作冷芒刺向$n的$l！'],
    },

    'kunlun-guardian': {
      name: '守鏡道人',
      title: '崑崙鏡守護者',
      ids: ['mirror guardian', 'kunlun daoist', '守鏡道人', '崑崙道人', 'mirror keeper'],
      desc: '一位披著玄色道袍、面容古拙的老道人，在崑崙之巔的崑崙鏡旁盤膝而坐。他的道袍上繡著周天星斗，並未回頭，卻像早已知道你要從哪個方向走上來。',
      gender: 'male',
      level: 90,
      flags: ['nokill'],
      ask: {
        '崑崙鏡|崑崙之巔': '崑崙鏡能照見過去未來，也能照見修者心裡最不願面對的那一面。往南走可下五嶽祭壇，往東北去西方極樂；往下（down）是酆都地府。',
        '天外天|飛昇|酆都': '西方極樂往北可上天外天飛昇劫台，再往北是無盡太虛。往下方那條路通向酆都地府奈何橋；早有傳聞，秦皇陵裡埋著通往黃泉的契印。',
      },
      chat: { chance: 0.02, lines: ['*閉目調息，身周靈氣隱隱流轉。', '鏡中花，水中月，照見的都是自己的心。', '上山容易，下山難。'] },
    },

    // ---------- 蓬萊仙市・靈泉客棧 ----------
    'penglai-elder': {
      name: '蓬萊丹藥長老',
      title: '蓬萊仙市・丹藥長老',
      ids: ['penglai elder', 'pill elder', '蓬萊丹藥長老', '丹藥長老', '蓬萊長老'],
      desc: '丹爐旁站著一位鬚髮如雪的老者，青布道袍的袖口沾滿藥漬，腰間掛著一串磨得溫潤的藥葫蘆。他守著蓬萊仙市的丹爐已有百年，對各類靈藥與妖邪封印如數家珍。',
      gender: 'male',
      level: 210,
      skills: { spells: 210, force: 210, dodge: 170, parry: 175 },
      enable: { spells: 'spells', parry: 'parry', force: 'force' },
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['common/jindan-pill', 'common/yuanying-fruit', 'common/comet-core', 'common/neili-pill', 'common/jing-pill', 'common/salve'] },
      chat: {
        chance: 0.03,
        lines: [
          '*用玉匙舀起一撮丹粉湊近鼻端輕嗅，微微頷首。',
          '鎖妖塔的封印怕的不是妖力，是歲月。',
          '丹藥能養身，卻養不了道心。',
        ],
      },
      ask: {
        '鎮妖符|鎖妖塔|妖王|封印': '鎖妖塔第七層那頭鎮獄妖王掙斷了七條符鏈，只餘兩條。要鎮它，得先集齊三張鎮妖符，再以蓬萊丹火重畫符膽；老朽這就替你備好丹爐。',
        '丹藥|靈泉|蓬萊仙市': '蓬萊仙市南接東海龍宮，東面靈泉客棧有靈泉可洗風塵。若要買丹藥，用 list 看看、buy 即可。',
        '九重天劫|天劫|凌霄': '能走到天界南天門的人，問的多半不是丹藥，而是劫數。凌霄寶殿的雷部天將那一關，可不是單靠法寶就能混過去的。',
      },
    },

    'lingquan-innkeeper': {
      name: '靈泉掌櫃',
      title: '靈泉客棧掌櫃',
      ids: ['lingquan innkeeper', 'spring keeper', '靈泉掌櫃', '靈泉客棧掌櫃', '泉伯'],
      desc: '一位手腳麻利的中年掌櫃，肩上搭著乾淨的布巾，笑起來眼角擠出細紋。他背後的靈泉養活了整座客棧，也養得他一身好脾氣；來者是修真客也好、過路仙人也罷，只要付了房錢，都能在靈泉裡泡去一路風塵。',
      gender: 'male',
      level: 70,
      skills: { unarmed: 70, force: 70, dodge: 55, parry: 60 },
      enable: { unarmed: 'unarmed', parry: 'parry', force: 'force' },
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['common/dumpling', 'common/bread', 'common/waterskin', 'common/dry-ration', 'common/salve', 'common/jing-pill', 'common/neili-pill'] },
      chat: {
        chance: 0.03,
        lines: [
          '*把剛出鍋的藥膳端上桌，熱氣帶起淡淡靈草香。',
          '泡過靈泉再上路，腿腳都不一樣。',
          '往南沿石階下去，便能到東海龍宮的珊瑚門。',
        ],
      },
      ask: {
        '客棧|住宿|休息|靈泉': '樓上客房一日一點星團幣，打 rest 便能歇下；後院靈泉免費供住客泡腳。乾糧、傷藥、養精丹都在 list 裡，buy 就行。',
        '蓬萊仙市|丹藥|丹藥長老': '出客棧往西便是丹藥街，丹藥長老就在街心丹爐邊。若要進鎖妖塔或下東海龍宮，先跟他問清封印的事。',
      },
    },

    // ---------- 蜀山鎖妖塔 ----------
    'lock-tower-warden': {
      name: '巡塔妖卒',
      title: '鎖妖塔・巡塔妖卒',
      ids: ['tower warden', 'lock warden', '巡塔妖卒', '妖卒', '巡塔妖'],
      desc: '身披殘破骨甲的妖卒，眼眶裡燃著兩點幽綠鬼火，雙爪在石壁上刮出細碎火星。它們原是盤踞蜀山的老妖，被鎖妖塔鎮住後成了巡塔的奴僕，卻仍記得怎麼撕碎活人的咽喉。',
      gender: 'none',
      level: 190,
      skills: { unarmed: 190, force: 190, dodge: 160, parry: 170 },
      enable: { unarmed: 'unarmed', parry: 'parry', force: 'force' },
      gold: [2400, 5200],
      drops: [
        { item: 'lock-tower-seal', chance: 1 },
        { item: 'common/jindan-pill', chance: 0.5 },
        { item: 'common/neili-pill', chance: 0.5 },
      ],
      flags: ['elite'],
      chat: { chance: 0.03, lines: ['*喉間滾出一串含糊的低吼，骨甲縫裡滲出黑氣。', '塔……鎮不住……'] },
      abilities: [
        { name: '妖爪裂石', kind: 'damage', mult: 2.4, chance: 0.16, msg: '$N骨爪一沉，帶著腥風抓向$n胸口，石屑與黑氣一齊迸散！' },
      ],
    },

    'lock-tower-guardian': {
      name: '守塔妖將',
      title: '鎖妖塔・守關妖將',
      ids: ['tower guardian', 'lock guardian', '守塔妖將', '妖將', '守關妖將'],
      desc: '比尋常妖卒高出半個身子，渾身披著釘滿符釘的殘甲，手中巨刃比人還長。牠立在第四層封印陣中央，一步不移，彷彿那座裂了陣眼的石台就是牠最後的疆土。',
      gender: 'none',
      level: 220,
      skills: { blade: 220, unarmed: 210, force: 220, dodge: 180, parry: 200 },
      enable: { blade: 'blade', parry: 'parry', force: 'force' },
      gold: [6000, 10000],
      drops: [
        { item: 'lock-tower-seal', chance: 1 },
        { item: 'common/yuanying-fruit', chance: 0.5 },
        { item: 'common/comet-crystal', chance: 0.5 },
      ],
      flags: ['elite'],
      chat: { chance: 0.03, lines: ['*巨刃拖過石台，留下一道刺目的白痕。', '符在，陣在；陣在，吾在。'] },
      abilities: [
        { name: '殘甲巨刃', kind: 'damage', mult: 2.7, chance: 0.16, msg: '$N拖著巨刃一步踏前，刃鋒自下而上撩起，帶起一道悽厲的白光直劈$n！' },
        { name: '守關咆哮', kind: 'aoe', mult: 1.6, chance: 0.12, msg: '$N仰天咆哮，滿層妖氣化作無形氣浪向四周碾壓，石壁上的符紙同時獵獵作響！' },
      ],
    },

    'lock-tower-king': {
      name: '鎮獄妖王',
      title: '蜀山鎖妖塔・鎮獄妖王',
      ids: ['lock tower king', 'prison demon king', '鎮獄妖王', '妖王', '鎖妖塔妖王'],
      desc: '被九條符鏈鎖在塔心千年的妖王，軀體時而凝實、時而化作翻湧的黑霧。七條符鏈已被生生掙斷，只剩肩上兩條還在苦苦支撐；牠微微抬眼，整座鎖妖塔的妖氣都隨著那一息起伏。',
      gender: 'male',
      level: 255,
      skills: { unarmed: 255, force: 255, dodge: 230, parry: 235, blade: 245 },
      enable: { unarmed: 'unarmed', parry: 'parry', force: 'force' },
      gold: [20000, 32000],
      drops: [
        { item: 'zhenyao-pearl', chance: 1 },
        { item: 'common/comet-core', chance: 1 },
        { item: 'common/yuanying-fruit', chance: 1 },
        { item: 'lock-tower-seal', chance: 1 },
      ],
      flags: ['boss'],
      chat: { chance: 0.03, lines: ['*肩上符鏈發出不堪重負的呻吟，妖氣如潮水般漫過塔心。', '千年了……你們蜀山，就只會用鏈子說話？'] },
      abilities: [
        { name: '鎮獄妖爪', kind: 'damage', mult: 3.0, chance: 0.16, msg: '$N五指暴長數尺，黑氣凝成爪形，帶著撕裂空間的厲嘯直取$n心口！' },
        { name: '萬妖噬心', kind: 'aoe', mult: 1.8, chance: 0.14, msg: '$N仰首一嘯，塔心黑霧剎那間炸散，無數妖影張口撲向四周生靈！' },
      ],
    },

    // ---------- 東海龍宮 ----------
    'coral-guard': {
      name: '東海巡邏水將',
      title: '東海龍宮・巡邏水將',
      ids: ['coral guard', 'sea guard', '東海巡邏水將', '水將', '巡邏水將'],
      desc: '身披青碧鱗甲的東海巡邏水將，手持三叉珊瑚戟，腳踏水流立在珊瑚廊下。他們奉東海龍王之命守衛龍宮外圍，對擅闖者先喝問來意，若答不出便會挺戟相向。',
      gender: 'male',
      level: 175,
      skills: { blade: 175, unarmed: 170, force: 175, dodge: 160, parry: 165 },
      enable: { blade: 'blade', parry: 'parry', force: 'force' },
      gold: [2000, 4200],
      drops: [
        { item: 'common/yuanying-fruit', chance: 0.25 },
        { item: 'common/jindan-pill', chance: 0.5 },
        { item: 'common/comet-crystal', chance: 0.2 },
      ],
      flags: ['elite'],
      chat: { chance: 0.03, lines: ['*三叉戟往地上一頓，水波盪開一圈。', '龍宮重地，來者通名。'] },
      abilities: [
        { name: '珊瑚戟刺', kind: 'damage', mult: 2.3, chance: 0.16, msg: '$N三叉戟挾著水流直刺而出，戟尖的珊瑚光在半途炸開$n的護體真氣！' },
      ],
    },

    'east-sea-dragon-king': {
      name: '東海龍王',
      title: '東海龍宮・水晶龍王',
      ids: ['east sea dragon king', 'dragon king', '東海龍王', '龍王', '水晶龍王'],
      desc: '東海龍王端坐水晶龍王殿上，龍角分岔如珊瑚，長鬚垂至膝前，一身龍袍繡著四海潮紋。牠掌東海潮汐與水族興衰，談吐間海眼的水流都隨之應聲；心性卻如深海般難測，時而威嚴如雷，時而笑語如波。',
      gender: 'male',
      level: 300,
      skills: { spells: 300, force: 300, unarmed: 290, dodge: 260, parry: 270 },
      enable: { spells: 'spells', parry: 'parry', force: 'force' },
      gold: [30000, 45000],
      drops: [
        { item: 'dragon-king-scale', chance: 1 },
        { item: 'common/comet-core', chance: 1 },
        { item: 'common/yuanying-fruit', chance: 0.8 },
      ],
      flags: ['boss'],
      chat: { chance: 0.03, lines: ['*龍鬚無風自動，殿上夜明珠的光隨之一暗。', '東海不是什麼人都能來的地方。', '潮起潮落，自有定數。'] },
      ask: {
        '東海|龍宮|龍王|龍鱗': '此乃東海龍宮。水晶龍王殿後方是海眼，連通蓬萊仙島的潮脈；你若只為見識而來，本王不會為難，若要動手——龍宮可不是陸上的門派。',
        '鎖妖塔|妖王': '鎖妖塔在蓬萊仙島北面，塔裡那頭妖王比本王還早三千年。你想去鎮它，先問清楚自己扛不扛得住那股妖氣。',
      },
      abilities: [
        { name: '東海怒濤', kind: 'aoe', mult: 2.0, chance: 0.15, msg: '$N龍袍一揮，海眼深處掀起萬丈怒濤，墨藍水牆自殿頂傾瀉而下砸向四周！' },
        { name: '龍王吐息', kind: 'damage', mult: 3.2, chance: 0.16, msg: '$N張口噴出一道凝成實質的水藍龍息，所過之處空氣都結成冰晶，直貫$n！' },
      ],
    },

    // ---------- 天界・南天門・凌霄寶殿 ----------
    'erlang': {
      name: '二郎神',
      title: '天界・南天門守將',
      ids: ['erlang', 'erlang shen', '二郎神', '二郎真君', '二朗神'],
      desc: '二郎神楊戩披一領銀河戰甲，腰懸三尖兩刃刀，立在玉柱盤龍的南天門前。額間天眼一張一闔，似能照破三界虛妄；他神情冷峻，卻不是不講道理的神將，只問來者可曾想清楚為何而戰。',
      gender: 'male',
      level: 433,
      skills: { sword: 433, force: 433, dodge: 420, parry: 425, unarmed: 410, 'taiyi-force': 433, 'flying-sword': 433, 'shrink-earth': 420 },
      enable: { force: 'taiyi-force', sword: 'flying-sword', parry: 'flying-sword', dodge: 'shrink-earth' },
      weapon: 'taigu-sword',
      gold: [60000, 90000],
      drops: [
        { item: 'common/comet-core', chance: 0.8 },
        { item: 'common/yuanying-fruit', chance: 0.8 },
      ],
      flags: ['spar'],
      chat: {
        chance: 0.03,
        lines: [
          '*額間天眼微睜，一道淡金神光掃過來人周身。',
          '南天門後是凌霄寶殿，再往上，便是九重天劫。',
          '想問天劫，先問自己的心。',
        ],
      },
      ask: {
        '九重天劫|天劫|凌霄|問道': '九重天劫不是九道雷，是九重問心。凌霄寶殿鎮著雷部天將，你若要登殿問道，先問過張三豐、王重陽、掃地僧與獨孤求敗四位的道心，再來尋我。',
        '雷部|天將|哪吒': '哪吒守在凌霄寶殿，雷部天將也在那裡。你若能過他那一關，再到西方極樂問釋迦牟尼，九重天劫才算有了著落。',
      },
      abilities: [
        { name: '天眼・三尖兩刃', kind: 'damage', mult: 3.0, chance: 0.16, msg: '$N額間天眼暴睜，三尖兩刃刀破空而出，刀光如一道銀河直斬$n命門！' },
      ],
    },

    'nezha': {
      name: '哪吒',
      title: '天界・凌霄寶殿護法',
      ids: ['nezha', 'ne zha', '哪吒', '三太子', '哪吒三太子'],
      desc: '哪吒腳踏風火雙輪，身披蓮花鎧甲，手中火尖槍斜指地面，槍尖紅纓仍在輕輕飄動。他面龐稚氣未脫，眼神卻比天界任何老將都亮；說起話來快人快語，最不耐煩那些彎彎繞繞的規矩。',
      gender: 'male',
      level: 428,
      skills: { unarmed: 428, force: 428, dodge: 425, parry: 420, sword: 420, 'taiyi-force': 428, 'flying-sword': 420, 'shrink-earth': 425 },
      enable: { force: 'taiyi-force', sword: 'flying-sword', parry: 'flying-sword', dodge: 'shrink-earth' },
      gold: [50000, 80000],
      drops: [{ item: 'common/comet-core', chance: 0.7 }, { item: 'common/yuanying-fruit', chance: 0.8 }],
      flags: ['spar'],
      chat: {
        chance: 0.03,
        lines: [
          '*風火輪轉了半圈，赤紅殘影在白玉地上拖出一道光弧。',
          '雷部天將那傢伙只認戟不認人，你小心些。',
          '問路可以，動手也行，別磨蹭！',
        ],
      },
      ask: {
        '雷部|天將|天劫|凌霄': '殿中央那位就是雷部天將，戟上電光不是擺著好看的。你先跟他過一招，能站著走到佛祖面前，再說九重天劫。',
        '哪吒|風火輪|火尖槍': '我叫哪吒，陳塘關李靖的兒子。不過現在是天界護法，不是來管凡間閒事的——你若要問天劫，先贏過殿裡那位再說。',
      },
      abilities: [
        { name: '風火輪・火尖槍', kind: 'aoe', mult: 1.9, chance: 0.15, msg: '$N腳下風火輪驟然加速，火尖槍挽出一道赤紅槍花，烈焰繞著$n盤旋炸開！' },
        { name: '蓮花化身', kind: 'damage', mult: 2.8, chance: 0.14, msg: '$N周身蓮花鎧甲片片綻開，金光與火焰纏上槍尖，一槍直刺$n胸口！' },
      ],
    },

    'heaven-general': {
      name: '雷部神將',
      title: '凌霄寶殿・雷部神將',
      ids: ['heaven general', 'thunder general', '雷部神將', '雷將', '神將'],
      desc: '雷部神將按戟立在凌霄寶殿中央，青金甲冑上纏著細密的電弧，戟尖每一次輕顫，殿外的雲層便應聲亮起一線紫電。他不問來歷、不聽辯解，只認凌霄殿前這一場試煉。',
      gender: 'male',
      level: 438,
      skills: { blade: 438, force: 438, dodge: 425, parry: 430, unarmed: 420 },
      enable: { blade: 'blade', parry: 'parry', force: 'force' },
      weapon: 'taigu-sword',
      gold: [60000, 90000],
      drops: [
        { item: 'common/comet-core', chance: 1 },
        { item: 'common/yuanying-fruit', chance: 1 },
        { item: 'common/comet-crystal', chance: 0.8 },
      ],
      flags: ['elite'],
      chat: { chance: 0.02, lines: ['*戟尖電弧一閃，映得白玉階一片冷紫。', '過戟，再問天。'] },
      abilities: [
        { name: '九天雷戟', kind: 'damage', mult: 3.2, chance: 0.16, msg: '$N雷戟斜指天空，一道紫電自雲端貫入戟尖，化作雷矛直射$n！' },
        { name: '雷部天罰', kind: 'aoe', mult: 1.9, chance: 0.14, msg: '$N將雷戟往地上一頓，凌霄寶殿四周雲層同時炸響，暴烈雷光如雨落下！' },
      ],
    },

    'innkeeper': {
      name: '福伯',
      title: '同福客棧掌櫃',
      ids: ['innkeeper', 'keeper', 'fubo', '福伯', '同福掌櫃', '客棧掌櫃', '掌櫃'],
      desc: '一個微微發福、總是笑呵呵的中年掌櫃，袖口沾著一點麵粉。他在櫃檯後撥著算盤，另一手還不忘替客人添茶；據說他在生命之谷口開客棧已有二十年，認得每一位常來的修士。',
      gender: 'male',
      level: 15,
      flags: ['shopkeeper', 'nokill'],
      shop: { sells: ['common/dumpling', 'common/bread', 'common/waterskin', 'common/dry-ration', 'common/salve', 'common/jing-pill', 'common/neili-pill'] },
      ask: {
        '同福客棧|住宿|客房|休息': '客棧的客房一晚算你一點星團幣，包吃包住。要歇腳就打 rest；金創藥、養精丹、回氣丹和乾糧水袋，用 list 看看，buy 就能買。',
        '揚州|生命之谷|修真': '從谷口往北是揚州武廟，往東是蘇州劍池。這年頭修真的人多，肯停下來喝碗熱湯的卻少；你若不趕路，就坐下吃完再走。',
      },
      chat: { chance: 0.02, lines: ['*掀開蒸籠，白氣呼地湧上來。', '吃飽了才有力氣逆天修真啊。', '剛出爐的包子，要不要帶兩個上路？'] },
    },
  },

  items: {
    'yanwang-qi': {
      name: '閻王契',
      ids: ['yanwang qi', 'qi', 'contract', '閻王契', '地府契'],
      unit: '紙',
      desc: '一張以幽冥金墨書寫的陰司玉契，投入崑崙鏡即可破開三界隔閡、直抵酆都奈何橋，亦是南賢追查地宮異變的關鍵信物。',
      type: 'misc',
      value: 0,
      weight: 1,
      flags: ['quest'],
    },

    'taigu-sword': {
      name: '太古青霜劍',
      ids: ['taigu sword', 'sword', '太古青霜劍', '青霜劍', '劍'],
      unit: '柄',
      desc: '蘇州劍池干將爐以太古玄鐵煉製的高階修真仙劍，劍身隱有九孔靈槽，劍氣清冽。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 32 },
      value: 8500,
      weight: 3,
    },

    'lulu-sword': {
      name: '露露神劍',
      ids: ['lulu sword', 'sword', '露露神劍', '神劍'],
      unit: '柄',
      desc: '《金庸修真錄》傳說中的九孔不壞頂級神兵「露露神劍」！通體流轉七彩仙霞，出鞘時如龍吟鳳鳴，削鐵如泥、斬魔如草。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 42 },
      value: 30000,
      weight: 3,
    },

    'xuantian-robe': {
      name: '玄天修真道袍',
      ids: ['xuantian robe', 'robe', 'armor', '玄天修真道袍', '道袍'],
      unit: '件',
      desc: '以天蠶仙絲與八卦護體陣紋織就的修真法袍，能抵禦天雷與邪煞侵襲。',
      type: 'armor',
      armor: { slot: 'body', ac: 15 },
      value: 9200,
      weight: 2,
    },

    'tongxuan-armor': {
      name: '通玄神甲',
      ids: ['tongxuan armor', 'armor', '通玄神甲', '神甲'],
      unit: '套',
      desc: '唯有擊敗無盡太虛二轉守護天神望天涯、達成飛昇大圓滿者方能獲頒的傳世神裝「通玄神甲」！甲身流轉星河道韻，萬法難侵。',
      type: 'armor',
      armor: { slot: 'body', ac: 22 },
      value: 40000,
      weight: 4,
    },

    'bagua-jade': {
      name: '八卦護心玉',
      ids: ['bagua jade', 'jade', '八卦護心玉', '護心玉'],
      unit: '枚',
      desc: '刻著先天八卦的溫潤靈玉，可靜氣凝神、抵禦心魔干擾。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 5 },
      value: 5200,
      weight: 1,
    },

    'seven-color-necklace': {
      name: '七色瓔珞',
      ids: ['seven color necklace', 'necklace', '七色瓔珞', '瓔珞'],
      unit: '串',
      desc: '酆都森羅殿珍藏的佛道至寶「七色瓔珞」，七彩寶珠流光溢彩，護體真元渾厚無比。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 10 },
      value: 20000,
      weight: 1,
    },

    'dugu-sword-manual': {
      name: '《不敗劍魂殘卷》',
      ids: ['dugu manual', 'manual', '不敗劍魂殘卷', '劍譜'],
      unit: '卷',
      desc: '獨孤求敗留於劍塚的無招劍意心得，研讀可精進劍法造詣。',
      type: 'book',
      book: { skill: 'sword', max: 140 },
      value: 12000,
      weight: 1,
    },

    'yinyang-manual': {
      name: '《陰陽十二天秘錄》',
      ids: ['yinyang manual', 'manual', '陰陽十二天秘錄', '秘錄'],
      unit: '卷',
      desc: '蓬萊酒劍仙所傳《陰陽十二天》御劍心法，研讀可精進內功修為。',
      type: 'book',
      book: { skill: 'force', max: 140 },
      value: 12000,
      weight: 1,
    },

    // ---------- 金庸大宗師原著兵器、防裝與秘笈 ----------
    'zhenwu-sword': {
      name: '真武劍',
      ids: ['zhenwu sword', 'sword', '真武劍', '道劍', '劍'],
      unit: '柄',
      desc: '武當山真武殿鎮山寶劍，張三豐真人平日供奉佩帶之神兵，劍身古樸含光、道韻渾然天成。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 38 },
      value: 18000,
      weight: 3,
    },
    'wudang-sloppy-daopao': {
      name: '武當邋遢灰道袍',
      ids: ['wudang daopao', 'sloppy daopao', 'robe', '武當邋遢灰道袍', '邋遢道袍', '道袍'],
      unit: '件',
      desc: '寬大洗白且略帶幾處油漬的灰布舊道袍，張三豐真人不修邊幅、百年常著此袍，渾然不顯神仙架子。',
      type: 'armor',
      armor: { slot: 'body', ac: 17 },
      value: 11000,
      weight: 2,
    },
    'wudang-whisk': {
      name: '白馬尾拂塵',
      ids: ['white horsehair whisk', 'whisk', '白馬尾拂塵', '拂塵'],
      unit: '柄',
      desc: '張三豐偶執於手的雪白馬尾拂塵，輕揮間暗合太極圓轉生生不息之意。',
      type: 'armor',
      armor: { slot: 'accessory', ac: 7 },
      value: 8500,
      weight: 1,
    },
    'taiji-wooden-sword': {
      name: '太極木劍',
      ids: ['taiji wooden sword', 'wooden sword', 'sword', '太極木劍', '木劍'],
      unit: '柄',
      desc: '張三豐於真武殿現場演練太極劍法傳授張無忌所執的尋常木劍，以柔克剛，竟憑此木劍挫敗方東白手中倚天劍。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 30 },
      value: 6000,
      weight: 1,
    },
    'chongyang-sword': {
      name: '重陽全真劍',
      ids: ['chongyang sword', 'sword', '重陽全真劍', '全真劍', '劍'],
      unit: '柄',
      desc: '中神通王重陽開創全真一脈時所佩的三尺純陽古劍，劍氣清正宏大，昔日華山論劍以此壓服四絕。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 33 },
      value: 9500,
      weight: 3,
    },
    'chongyang-crown': {
      name: '重陽道冠',
      ids: ['chongyang crown', 'crown', 'hat', '重陽道冠', '道冠'],
      unit: '頂',
      desc: '終南山活死人墓與重陽宮祖師王重陽所戴青玉道冠，古樸莊嚴。',
      type: 'armor',
      armor: { slot: 'head', ac: 5 },
      value: 4500,
      weight: 1,
    },
    'chongyang-daopao': {
      name: '重陽青布道袍',
      ids: ['chongyang daopao', 'daopao', 'robe', '重陽青布道袍', '青布道袍', '道袍'],
      unit: '件',
      desc: '全真教祖師王重陽常著的寬大青布道袍，蘊含醇厚先天純陽真氣。',
      type: 'armor',
      armor: { slot: 'body', ac: 15 },
      value: 9200,
      weight: 2,
    },
    'xisui-sutra': {
      name: '《洗髓經》',
      ids: ['xisui sutra', 'xisui', 'sutra', 'book', '洗髓經'],
      unit: '冊',
      desc: '藏經閣書架上一冊不起眼的舊經，梵文經句旁以蠅頭小楷譯註，講的是滌盪骨髓、澄淨真元的內功法門。書頁乾乾淨淨，像是有人每天替它拂去灰塵。',
      type: 'book',
      book: { skill: 'xisui-jing', max: 140 },
      value: 12000,
      weight: 1,
    },
    'taiji-scroll': {
      name: '《太極心法》竹簡',
      ids: ['taiji scroll', 'taiji', 'scroll', 'book', '太極心法', '竹簡'],
      unit: '卷',
      desc: '一卷擱在太極石台上的舊竹簡，張三豐隨手刻下的內功心法，字跡圓轉如行雲，通篇講的是以靜制動、陰陽互濟。竹簡末端刻著一行小字：「用意不用力。」',
      type: 'book',
      book: { skill: 'taiji-xinfa', max: 140 },
      value: 11000,
      weight: 1,
    },
    'xiantian-manual': {
      name: '《先天功心訣》',
      ids: ['xiantian manual', 'manual', 'book', '先天功心訣', '先天功'],
      unit: '冊',
      desc: '中神通王重陽獨步天下的道門至高內功《先天功》秘錄，生生不息、純陽無匹，昔年曾以此與南帝交換一陽指。',
      type: 'book',
      book: { skill: 'xiantian-gong', max: 130 },
      value: 11000,
      weight: 1,
    },
    'dugu-wooden-sword': {
      name: '劍塚枯木劍',
      ids: ['dugu wooden sword', 'wooden sword', 'sword', '劍塚枯木劍', '枯木劍', '木劍'],
      unit: '柄',
      desc: '劍魔獨孤求敗四十歲後「不滯於物，草木竹石均可為劍」之境所執枯木劍，雖無金鐵之堅，卻蘊無劍勝有劍的無雙劍意。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 38 },
      value: 16000,
      weight: 1,
    },
    'dugu-tattered-robe': {
      name: '劍魔殘破青衫',
      ids: ['dugu tattered robe', 'tattered robe', 'robe', '劍魔殘破青衫', '殘破青衫', '青衫'],
      unit: '件',
      desc: '沾滿劍塚山嵐與歲月痕跡的殘破青布長衫，衣角隱有凌厲無匹的劍氣餘韻。',
      type: 'armor',
      armor: { slot: 'body', ac: 16 },
      value: 10500,
      weight: 2,
    },
    'ziwei-soft-sword': {
      name: '紫薇軟劍',
      ids: ['ziwei soft sword', 'soft sword', 'sword', '紫薇軟劍', '軟劍', '劍'],
      unit: '柄',
      desc: '劍塚石刻所載獨孤求敗三十歲前所用名劍，「誤傷義士不祥，乃棄之深谷」，劍身柔韌如蛇、紫芒流轉。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 36 },
      value: 14000,
      weight: 2,
    },
    'dugu-sharp-sword': {
      name: '獨孤青光利劍',
      ids: ['dugu sharp sword', 'sharp sword', 'sword', '獨孤青光利劍', '青光利劍', '利劍', '劍'],
      unit: '柄',
      desc: '劍塚第一劍，長約四尺、青光閃閃，石下銘曰「凌厲剛猛，無堅不摧，弱冠前以之與河朔群雄爭鋒」。',
      type: 'weapon',
      weapon: { skill: 'sword', damage: 34 },
      value: 11500,
      weight: 3,
    },
    'sutra-bamboo-broom': {
      name: '藏經閣竹掃帚',
      ids: ['sutra bamboo broom', 'bamboo broom', 'broom', 'staff', '藏經閣竹掃帚', '竹掃帚', '掃帚'],
      unit: '把',
      desc: '少林藏經閣無名老僧每日弓身掃地所執的破舊竹掃帚，看似凡俗雜役之物，在神僧手中卻自帶金剛伏魔禪意。',
      type: 'weapon',
      weapon: { skill: 'staff', damage: 36 },
      value: 14000,
      weight: 2,
    },
    'faded-blue-monk-robe': {
      name: '敝舊青布僧袍',
      ids: ['faded blue monk robe', 'monk robe', 'robe', '敝舊青布僧袍', '青布僧袍', '僧袍'],
      unit: '件',
      desc: '洗得褪色發舊的少林雜役青布僧袍，掃地僧披之靜立藏經閣四十餘年，周身三尺自然生出無形護體氣牆。',
      type: 'armor',
      armor: { slot: 'body', ac: 18 },
      value: 15000,
      weight: 2,
    },
    // ---------- 蜀山鎖妖塔・東海龍宮・天界考驗新增物品 ----------
    'lock-tower-seal': {
      name: '鎮妖符',
      ids: ['lock tower seal', 'seal', 'talisman', '鎮妖符', '鎮魔符', '妖符'],
      unit: '張',
      desc: '蜀山鎖妖塔歷代掌門以丹火重畫的鎮妖符，符紙邊緣泛著暗金，朱砂紋路隱隱流轉。集齊三張，便可請蓬萊丹藥長老封住鎮獄妖王最後兩條符鏈。',
      type: 'misc',
      value: 0,
      weight: 0,
      flags: ['quest'],
    },

    'zhenyao-pearl': {
      name: '鎮獄妖丹',
      ids: ['zhenyao pearl', 'demon pearl', '鎮獄妖丹', '妖丹', '鎮獄珠'],
      unit: '顆',
      desc: '鎮獄妖王千年妖力凝成的妖丹，漆黑中透著一點暗金，握在手中能感到沉甸甸的妖氣與封印之力彼此糾纏。',
      type: 'misc',
      value: 28000,
      weight: 1,
    },

    'dragon-king-scale': {
      name: '東海龍鱗',
      ids: ['east sea dragon scale', 'dragon scale', 'dragon king scale', '東海龍鱗', '龍鱗'],
      unit: '片',
      desc: '東海龍王蛻下的護心龍鱗，幽藍如深海寒鐵，鱗面潮紋流轉不息，是煉製水屬法寶與高階護具的稀世材料。',
      type: 'misc',
      value: 22000,
      weight: 1,
    },

    'heaven-trial-seal': {
      name: '九重天劫印',
      ids: ['heaven trial seal', 'tribulation seal', '九重天劫印', '天劫印'],
      unit: '枚',
      desc: '雷部天將所鎮的凌霄試煉印，印面刻著九道相疊的雲雷紋。唯有通過四問與凌霄雷戟試煉者，方能得此印為證，前往大雷音寺聆聽九重天劫。',
      type: 'misc',
      value: 36000,
      weight: 1,
    },

    'lingxiao-robe': {
      name: '凌霄問道袍',
      ids: ['lingxiao robe', 'heaven robe', '凌霄問道袍', '問道袍', '凌霄袍'],
      unit: '件',
      desc: '以凌霄寶殿雲霞與雷部殘光織成的問道法袍，衣袂間似有星河流轉，披上身時心念自清，天劫雷火難侵。',
      type: 'armor',
      armor: { slot: 'body', ac: 30 },
      value: 65000,
      weight: 4,
    },

  },

  story: {
    title: '太虛飛昇',
    giver: 'nanxian',
    topic: '飛昇|修真|轉世|劇情|任務',
    min: 70,
    intro: '欲破武道極限、踏入《金庸修真錄》的二轉飛昇之境，須先由武入道、斬盡三界劫數！先往西邊武當山凌霄宮拜會「張三豐」真人，請教破除心魔與修仙的法門吧。',
    steps: [
      {
        title: '武當問道',
        desc: '前往武當山凌霄宮，向「張三豐」真人打聽「太極」與「心魔」之道。',
        goal: { type: 'ask', npc: 'zhang-sanfeng', topic: '太極|修仙|心魔' },
        done: '張三豐真人指點了「守心如鏡，以靜破妄」的玄機，囑你速上五嶽祭壇泰山幻境斬除「心魔」。',
        reward: { exp: 6000, gold: 1500 },
      },
      {
        title: '泰山斬心魔',
        desc: '登上揚州武廟北方的五嶽祭壇泰山幻境，擊敗劫難化身「心魔（xinmo）」。',
        goal: { type: 'kill', target: 'xinmo', count: 1 },
        done: '心魔慘嚎消散，東嶽泰山府君頷首認可你的道心！快進入西邊秦皇陵紫禁地宮，擊敗「詭異法師・丁一」並奪回「閻王契」。',
        reward: { exp: 16000, pot: 4000, gold: 4000 },
      },
      {
        title: '地宮伏詭修',
        desc: '深入秦皇陵紫禁地宮，擊敗「詭異法師・丁一」。',
        goal: { type: 'kill', target: 'ding-yi', count: 1 },
        done: '詭異法師丁一伏誅！帶上地宮中的「閻王契」回揚州武廟交給「南賢」驗明三界印記吧。',
        reward: { exp: 22000, pot: 5500, gold: 6000 },
      },
      {
        title: '查驗閻王契',
        desc: '將秦皇陵取得的「閻王契」交給揚州武廟的「南賢」（give qi to nanxian）。',
        goal: { type: 'give', npc: 'nanxian', item: 'yanwang-qi' },
        done: '南賢點亮閻王契金印：「印契已開！即刻登上北方崑崙之巔，借崑崙鏡往下直闖酆都森羅殿，擊敗十殿首座『秦廣王』破除輪迴之鎖！」',
        reward: { exp: 15000, pot: 3500, gold: 4000 },
      },
      {
        title: '闖森羅破輪迴',
        desc: '由崑崙鏡往下踏入酆都地府森羅殿，擊敗「秦廣王」。',
        goal: { type: 'kill', target: 'qinguang-wang', count: 1 },
        done: '秦廣王合上生死簿長笑稱善，三界輪迴之鎖豁然解開！返回崑崙之巔往上登西方極樂大雷音寺，拜見「釋迦牟尼」求賜五字真言吧。',
        reward: { exp: 32000, pot: 7500, gold: 10000 },
      },
      {
        title: '極樂求真言',
        desc: '由崑崙鏡往上前往西方極樂大雷音寺，向「釋迦牟尼」請教「無盡太虛」與「望天涯」。',
        goal: { type: 'ask', npc: 'shakyamuni', topic: '真言|無盡太虛|望天涯' },
        done: '三界法王賜下五字真言金光護體，指向北方飛昇劫台盡頭的無盡太虛——二轉守護天神「望天涯」正等候你的終極挑戰！',
        reward: { exp: 12000, gold: 4000 },
      },
      {
        title: '無盡太虛二轉關',
        desc: '穿過飛昇劫台踏入無盡太虛，擊敗終極天神「二轉守護天神・望天涯」。',
        goal: { type: 'duel', target: 'wang-tianya', count: 1 },
        done: '辟邪劍影、六脈神劍與怒海狂濤盡數為你所破！望天涯拱手長笑，星河霞光灌頂而下——二轉飛昇之關已破！速回揚州武廟向南賢覆命吧！',
        reward: { exp: 65000, pot: 15000, gold: 22000 },
      },
      {
        title: '飛昇大圓滿',
        desc: '回到揚州武廟南賢閣，向「南賢」回報「飛昇」結局。',
        goal: { type: 'ask', npc: 'nanxian', topic: '飛昇|太虛|結局' },
        done: '南賢撫掌大笑，將無上至寶「通玄神甲」鄭重授於你手——自此跳出三界、劍嘯太虛，成就一代「太虛真仙」！',
        reward: { exp: 25000, gold: 12000, items: ['tongxuan-armor'], title: '太虛真仙' },
      },
    ],
    finale: '揚州武廟金鐘九響，崑崙鏡與無盡太虛同放仙霞。你由武入道、連破心魔與森羅二轉天關，名號響徹整個《金庸修真錄》三界！',
    thanks: '太虛真仙駕臨武廟，江湖與仙界皆以汝為楷模！',
  },

  stories: [
    {
      id: 'w-xiuzhen-side-weapon',
      title: '神劍蒙塵',
      giver: 'zhang-sanfeng',
      topic: '兵器情報|神兵',
      min: 83,
      levels: '83–98',
      intro: '張三豐撫著拂塵，眉間少見地皺了一下：「劍本無善惡，落在誰手裡才分清濁。那柄九孔不壞的露露神劍，如今被丁一藏在秦皇陵地宮裡養煞，再擱下去，靈性都要被符籙磨光。你先去蘇州劍池問干將莫邪，那劍的底細他最清楚。」',
      steps: [
        {
          title: '劍池問劍',
          desc: '從凌霄宮往東下山經揚州武廟，南下生命之谷再往東，到蘇州劍池・干將爐向干將莫邪打聽（ask 干將莫邪 about 露露神劍）。',
          goal: { type: 'ask', npc: 'w-xiuzhen/ganjiang', topic: '露露神劍|九孔神兵' },
          done: '干將莫邪放下鐵錘：「那劍九孔各鑲一枚靈石，丁一拿陰雷符封住劍孔，劍氣出不來，他的雷咒便壓得住人。地宮在泰山祭壇西邊，壇前心魔遊蕩，繞著走。」',
          reward: { exp: 7040, pot: 2200, gold: 2200 },
        },
        {
          title: '紫禁地宮',
          desc: '由劍池回揚州武廟，北上五嶽祭壇・泰山幻境，再往西進秦皇陵・紫禁地宮，擊敗詭異法師・丁一。地宮裡的燕飛也會主動出手，先調好氣血。',
          goal: { type: 'kill', target: 'w-xiuzhen/ding-yi', count: 1 },
          done: '丁一的符籙一張張燒成灰，劍孔裡的陰雷隨之散盡。露露神劍發出一聲清越長鳴，自己落進你手裡，劍身七彩流轉，像是剛從長眠中醒來。',
          reward: { exp: 35200, pot: 8800, gold: 10560, items: ['w-xiuzhen/lulu-sword'] },
        },
        {
          title: '凌霄覆命',
          desc: '帶著露露神劍回武當山・凌霄宮，把地宮裡的經過告訴張三豐（ask 張三豐 about 覆命）。',
          goal: { type: 'ask', npc: 'w-xiuzhen/zhang-sanfeng', topic: '覆命|消息|回報' },
          done: '張三豐接過神劍端詳片刻，又原樣遞回：「劍醒了，人也得醒著。往後拔它之前，先問問自己為何拔。」指尖在劍脊上輕輕一抹，最後一絲陰氣也散了。',
          reward: { exp: 7040, pot: 2200, gold: 2200 },
        },
      ],
      finale: '露露神劍重見天光，蘇州劍池的爐火為之一旺。武當山上都在傳，地宮裡那九道封劍陰雷，是被一個晚輩劈散的。',
      thanks: '劍在你手上，老道放心。',
    },
    {
      id: 'w-xiuzhen-side-armor',
      title: '森羅瓔珞',
      giver: 'taishan-fujun',
      topic: '防具情報|寶甲',
      min: 100,
      levels: '100–115',
      intro: '泰山府君望向北方雪峰，沉聲道：「森羅殿裡那串七色瓔珞，本是佛門供物，不知何年落進陰司，被秦廣王掛在頸上鎮殿。佛寶困在鬼域，兩邊都不得安寧。你先登崑崙鏡上大雷音寺，問明它的來由，再下酆都取回。」',
      steps: [
        {
          title: '雷音問寶',
          desc: '從泰山幻境往北登崑崙之巔，由崑崙鏡往上到西方極樂・大雷音寺，向釋迦牟尼請教（ask 釋迦牟尼 about 七色瓔珞）。',
          goal: { type: 'ask', npc: 'w-xiuzhen/shakyamuni', topic: '七色瓔珞|佛寶' },
          done: '佛祖垂目微笑：「瓔珞七珠，各映一道。秦廣王以生死簿鎮住它，珠光便只護他一人。見他翻簿疾書，便是勾魂筆將落，先護住心脈。」',
          reward: { exp: 8400, pot: 2625, gold: 2625 },
        },
        {
          title: '森羅取瓔',
          desc: '回崑崙之巔順鏡光往下進酆都地府・奈何橋，再往北入森羅殿・輪迴司擊敗秦廣王。橋頭的四聖獸陰靈會成對撲來，小心被圍。',
          goal: { type: 'kill', target: 'w-xiuzhen/qinguang-wang', count: 1 },
          done: '秦廣王的判官筆斷成兩截，頸間瓔珞的繫繩應聲而解。七顆寶珠落進你掌心，陰氣一觸即退，珠光溫溫地亮著，彷彿終於找到了該護的人。',
          reward: { exp: 42000, pot: 10500, gold: 12600, items: ['w-xiuzhen/seven-color-necklace'] },
        },
        {
          title: '泰山覆命',
          desc: '帶著七色瓔珞回五嶽祭壇・泰山幻境，向東嶽泰山府君說明森羅殿的事（ask 泰山府君 about 回報）。',
          goal: { type: 'ask', npc: 'w-xiuzhen/taishan-fujun', topic: '覆命|消息|回報' },
          done: '府君看了瓔珞一眼，神色稍緩：「佛寶離了鬼域，陰司那頭的帳，本君自會去記。你戴著它，往後下酆都、過天劫，心魔也要多掂量三分。」',
          reward: { exp: 8400, pot: 2625, gold: 2625 },
        },
      ],
      finale: '七色瓔珞離開森羅殿那一夜，泰山祭壇上的黑氣淡了幾分，連壇前的心魔都安靜了好一陣子。',
      thanks: '佛寶歸人，陰陽兩安，本君記你一功。',
    },
    {
      id: 'w-xiuzhen-side-book',
      title: '劍塚殘卷',
      giver: 'sweeping-monk',
      topic: '秘笈情報|武學秘笈',
      min: 95,
      levels: '95–110',
      intro: '掃地僧停下竹掃，緩緩道：「藏經閣收盡天下經卷，獨缺一部。終南山後的劍塚裡，獨孤求敗的劍魂把畢生劍意寫成殘卷，壓在劍匣底下不給人看。老衲只怕它隨劍魂一同散去。施主先去蓬萊問書中仙，他讀過的字比老衲掃過的灰還多。」',
      steps: [
        {
          title: '蓬萊問字',
          desc: '從藏經閣往東渡海到蓬萊仙島・醉仙亭，向書中仙打聽劍塚那部殘卷（ask 書中仙 about 劍魂殘卷）。',
          goal: { type: 'ask', npc: 'w-xiuzhen/book-immortal', topic: '劍魂殘卷|不敗劍魂' },
          done: '書中仙羽扇一停：「我去劍塚討過一回，只瞥見卷首三行，字字都像劍痕。他嫌來人劍不夠快，才不肯借。與他過招別只想著守，守得越緊，他的劍越沒有破綻。」',
          reward: { exp: 8000, pot: 2500, gold: 2500 },
        },
        {
          title: '劍塚試劍',
          desc: '渡海回少林，西行經揚州武廟到武當山，往北過終南山・重陽宮，進深谷・獨孤劍塚擊敗獨孤求敗。他不先動手，但出手極快。',
          goal: { type: 'duel', target: 'w-xiuzhen/dugu-qiubai', count: 1 },
          done: '最後一招交錯，劍魂手中的枯木劍斷成兩截。他望著斷劍良久，從劍匣底抽出一卷泛黃的殘卷拋給你，轉身面向石碑，不再言語。',
          reward: { exp: 40000, pot: 10000, gold: 12000, items: ['w-xiuzhen/dugu-sword-manual'] },
        },
        {
          title: '藏經閣覆命',
          desc: '帶著殘卷回嵩山少林・藏經閣，把劍塚的事說給掃地僧聽（ask 掃地僧 about 覆命）。',
          goal: { type: 'ask', npc: 'w-xiuzhen/sweeping-monk', topic: '覆命|消息|回報' },
          done: '掃地僧接過殘卷，只翻了一頁便合上遞還：「劍意抄在紙上是死的，練在身上才是活的。施主拿去練，便是替他把書留住了。」說罷又低頭掃地。',
          reward: { exp: 8000, pot: 2500, gold: 2500 },
        },
      ],
      finale: '劍塚的石碑前少了一卷書，多了一道新的劍痕。藏經閣裡，掃地僧在書架的空位上擺了一小截枯枝。',
      thanks: '阿彌陀佛，那卷書在施主手上，比壓在劍匣裡好。',
    },
    {
      id: 'w-xiuzhen-lock-tower',
      title: '鎖妖塔鎮魔',
      giver: 'wine-sword-immortal',
      topic: '鎖妖塔|蜀山|妖氣|鎮魔|任務',
      min: 180,
      levels: '180–260',
      intro: '酒劍仙仰頭灌下一口仙釀，葫蘆卻在半空停住：「蓬萊北面那座蜀山鎖妖塔，近來妖氣沖得連雲海都發黑。第七層的鎮獄妖王已掙斷七條符鏈，只剩兩條撐著。你若有膽，先去塔門瞧瞧；塔裡巡塔妖卒身上帶著鎮妖符，集齊三張，再找仙市裡的蓬萊丹藥長老重畫符膽。別逞強，第四層那守塔妖將可不是紙糊的。」',
      steps: [
        {
          title: '醉仙亭問塔',
          desc: '在蓬萊仙島・醉仙亭向「酒劍仙」打聽鎖妖塔的妖氣與封印（ask 酒劍仙 about 鎖妖塔）。',
          goal: { type: 'ask', npc: 'w-xiuzhen/wine-sword-immortal', topic: '鎖妖塔|妖氣|封印' },
          done: '酒劍仙用葫蘆嘴指了指北面黑霧：「塔門就在醉仙亭正北。第一層有妖卒巡塔，你順手從牠們身上取鎮妖符；第四層的守塔妖將攔著上樓的路，第七層才是鎮獄妖王。集齊三張符，去南面仙市找蓬萊丹藥長老。」',
          reward: { exp: 30000, pot: 8000, gold: 8000 },
        },
        {
          title: '踏入鎖妖塔',
          desc: '從醉仙亭往北，踏入蜀山鎖妖塔第一層・鎮門（往北進塔）。',
          goal: { type: 'enter', room: 'w-xiuzhen/lock-tower-1' },
          done: '塔門在你身後轟然合攏，石壁上的鎮妖符紋一齊亮了一瞬，又暗了下去。塔內寒氣順著腳底往上爬，遠處傳來鎖鏈拖過石階的聲響。',
          reward: { exp: 32000, pot: 8000, gold: 8000 },
        },
        {
          title: '破守塔妖將',
          desc: '沿鎖妖塔盤旋石階往上到第四層・守關台，擊敗守塔妖將。',
          goal: { type: 'kill', target: 'w-xiuzhen/lock-tower-guardian', count: 1 },
          done: '守塔妖將的殘甲寸寸碎裂，巨刃落地發出沉悶的一聲。牠身後通往第五層的石階終於露了出來，陣眼殘存的光也穩了些。',
          reward: { exp: 60000, pot: 15000, gold: 16000 },
        },
        {
          title: '集鎮妖符',
          desc: '在鎖妖塔各層擊敗巡塔妖卒，收集 3 張鎮妖符。',
          goal: { type: 'collect', item: 'w-xiuzhen/lock-tower-seal', count: 3 },
          done: '三張鎮妖符在你掌中疊成一摞，符紙邊緣的暗金紋路彼此呼應，隱隱拼出一個完整的「鎮」字。塔壁上的妖氣似乎都往後退了半寸。',
          reward: { exp: 60000, pot: 15000, gold: 16000 },
        },
        {
          title: '丹藥長老封符',
          desc: '帶著鎮妖符回蓬萊仙市・丹藥街，交給蓬萊丹藥長老重畫符膽（give 鎮妖符 to 蓬萊丹藥長老）。',
          goal: { type: 'give', npc: 'w-xiuzhen/penglai-elder', item: 'w-xiuzhen/lock-tower-seal' },
          done: '蓬萊丹藥長老接過符紙，在丹爐上飛快一燎，又以丹火在符膽處點了三下：「成了。這道符膽能暫鎖妖王一條鏈；你上第七層時，趁它肩上符鏈還亮著，先破它妖爪。記住，妖王喘氣時便是下一擊要落，別硬接。」',
          reward: { exp: 50000, pot: 12000, gold: 14000 },
        },
        {
          title: '鎮獄妖王',
          desc: '回到蜀山鎖妖塔，一路往上升到第七層・鎮獄殿，擊敗鎮獄妖王。',
          goal: { type: 'kill', target: 'w-xiuzhen/lock-tower-king', count: 1 },
          done: '最後一條符鏈在妖王肩頭崩斷，卻不是向外的束縛，而是你以丹火重畫的符膽反鎖住了牠的妖心。鎮獄妖王仰天長嘯，黑霧自塔心翻湧而出，又在月光中寸寸消散，只餘一顆暗金妖丹靜靜落在石台上。',
          reward: { exp: 120000, pot: 30000, gold: 36000, items: ['w-xiuzhen/zhenyao-pearl', 'common/comet-core'], title: '鎖妖鎮魔使' },
        },
      ],
      finale: '蜀山鎖妖塔的妖氣自塔頂散盡，蓬萊仙島的雲海重新透出天光。丹藥街的丹爐沸了一整夜，酒劍仙把那顆鎮獄妖丹掛在葫蘆旁，逢人便說這是個不知天高地厚的後生從第七層帶下來的。',
      thanks: '酒劍仙晃了晃葫蘆：「妖王鎮住了，塔也安靜了。往後若想問九重天劫，去天界南天門找二郎神吧。」',
    },
    {
      id: 'w-xiuzhen-heaven-trial',
      title: '九重天劫・問道凌霄',
      giver: 'erlang',
      topic: '九重天劫|問道凌霄|凌霄天劫|任務',
      min: 300,
      levels: '300–445',
      intro: '二郎神立在南天門前，額間天眼微睜，目光掃過來人周身：「九重天劫不是九道雷，而是九重問心。凌霄寶殿鎮著雷部天將，你若要登殿問道，先去問過四位道友：武當張三豐、全真王重陽、少林掃地僧，以及劍塚獨孤求敗。四問過後，回凌霄寶殿過雷部天將那一關，再到西方極樂大雷音寺見釋迦牟尼。去吧，天門已為你開了一線。」',
      steps: [
        {
          title: '南天門問劫',
          desc: '在天界・南天門向二郎神請問九重天劫與凌霄試煉（ask 二郎神 about 九重天劫）。',
          goal: { type: 'ask', npc: 'w-xiuzhen/erlang', topic: '九重天劫|天界考驗|凌霄' },
          done: '二郎神抬手一指西方：「先回武當山問張三豐。他守的是『心』；王重陽守的是『氣』；掃地僧守的是『因果』；獨孤求敗守的是『劍』。四問缺一不可。」',
          reward: { exp: 50000, pot: 12000, gold: 12000 },
        },
        {
          title: '武當問心',
          desc: '回武當山・凌霄宮，向張三豐請問九重天劫的「問心」一關（ask 張三豐 about 九重天劫）。',
          goal: { type: 'ask', npc: 'w-xiuzhen/zhang-sanfeng', topic: '九重天劫|問心|天劫' },
          done: '張三豐拂塵輕掃，太極石台上的陰陽魚緩緩轉動：「劫雷落時，心中先起一念。念若不動，雷便只是雷。記住，是以靜制動。」',
          reward: { exp: 55000, pot: 14000, gold: 14000 },
        },
        {
          title: '重陽問道',
          desc: '前往終南山・重陽宮，向王重陽請教先天一氣如何面對九重天劫（ask 王重陽 about 九重天劫）。',
          goal: { type: 'ask', npc: 'w-xiuzhen/wang-chongyang', topic: '九重天劫|九重|問道|天劫' },
          done: '王重陽負手望向終南雲海：「先天一氣不在硬抗，在與天地同息。雷劫來時，別把自己的氣先亂了。」',
          reward: { exp: 55000, pot: 14000, gold: 14000 },
        },
        {
          title: '少林問因果',
          desc: '回嵩山少林・藏經閣，向掃地僧請教九重天劫中的因果一關（ask 掃地僧 about 九重天劫）。',
          goal: { type: 'ask', npc: 'w-xiuzhen/sweeping-monk', topic: '九重天劫|九重|因果|天劫' },
          done: '掃地僧放下竹掃，合十道：「施主一路走來，所殺所救、所執所捨，皆在劫中。雷部天將那一戟，問的不是武功，是施主敢不敢認自己的因果。」',
          reward: { exp: 60000, pot: 15000, gold: 15000 },
        },
        {
          title: '劍塚問劍',
          desc: '前往深谷・獨孤劍塚，向獨孤求敗請教九重天劫中的「問劍」（ask 獨孤求敗 about 九重天劫）。',
          goal: { type: 'ask', npc: 'w-xiuzhen/dugu-qiubai', topic: '九重天劫|無劍|問劍|天劫' },
          done: '獨孤求敗看著塚前枯木劍，許久才道：「無劍勝有劍，不是手中無劍，是心中無懼。去吧，雷部天將的戟，破不了坦然一劍。」',
          reward: { exp: 65000, pot: 16000, gold: 16000 },
        },
        {
          title: '凌霄破雷部',
          desc: '由南天門走過金橋，進入天界・凌霄寶殿，擊敗守在殿前的雷部天將。',
          goal: { type: 'kill', target: 'w-xiuzhen/heaven-general', count: 1 },
          done: '雷部天將的雷戟在最後一擊中折斷，漫天電光如潮水般退回雲層。他單膝跪地，抬手一引，凌霄寶殿的雲門緩緩打開：「四問已過，戟關已破。去西方極樂，謁見佛祖吧。」',
          reward: { exp: 130000, pot: 32000, gold: 40000 },
        },
        {
          title: '靈山問道',
          desc: '回到西方極樂・大雷音寺，向釋迦牟尼請問九重天劫的最終一問（ask 釋迦牟尼 about 九重天劫）。',
          goal: { type: 'ask', npc: 'w-xiuzhen/shakyamuni', topic: '九重天劫|九重|天劫|凌霄|問道' },
          done: '釋迦牟尼垂目微笑，九品蓮台湧出無量金光：「四問已過，雷關已破，汝心已明。九重天劫不在天上，在汝每一步不曾退轉的路上。」金光凝成一件凌霄問道袍與一枚九重天劫印，緩緩落在你手中。',
          reward: { exp: 150000, pot: 35000, gold: 50000, items: ['w-xiuzhen/lingxiao-robe', 'w-xiuzhen/heaven-trial-seal', 'common/comet-core'], title: '凌霄問道者' },
        },
      ],
      finale: '凌霄寶殿的雲門大開，一道金橋自南天門延伸至西方極樂。二郎神按刀而立，哪吒踏輪大笑；雷部天將收戟入鞘，與你隔空一禮。九重天劫未落，可你的道心已先過了一重。',
      thanks: '二郎神額間天眼微收，難得露出一點笑意：「九重天劫，你已過了最難的一問。往後的路，自己走吧。」',
    },
  ],
};

// v80：w-xiuzhen side 尋寶線多樣化＋重複 Boss 去重（獨孤求敗仍為劍塚線唯一目標）。
{
  const allLines = () => [zoneData.story, ...(zoneData.stories || [])].filter(Boolean);
  const lineOf = (id) => allLines().find((l) => l.id === id);
  const setLine = (id, patch) => { const l = lineOf(id); if (l) Object.assign(l, patch); };
  const addSpawn = (roomKey, npcKey) => {
    const r = zoneData.rooms?.[roomKey];
    if (!r) return;
    r.spawns ||= [];
    if (!r.spawns.some((s) => s && (s.npc === npcKey || s.npc === `w-xiuzhen/${npcKey}`))) r.spawns.push({ npc: npcKey, max: 1 });
  };

  Object.assign(zoneData.items, {
    'phantom-thunder-iron': { name: '陰雷玄鐵', ids: ['phantom thunder iron', 'thunder iron', '陰雷玄鐵', '玄鐵'], unit: '塊', type: 'misc', value: 2200, weight: 2, desc: '古劍塚地脈深處凝成的玄黑鐵塊，表面總有一線細微雷光游走。干將莫邪說，露露神劍的九孔劍身缺的正是這一口陰雷玄鐵。' },
    'samsara-jade': { name: '森羅佛光玉', ids: ['samsara jade', 'buddha light jade', '森羅佛光玉', '佛光玉'], unit: '枚', type: 'misc', value: 2400, weight: 1, desc: '森羅殿輪迴司供奉多年的佛光玉，玉中封著一線不滅的往生佛光，觸手溫潤，能讓人心神安定；它是七色瓔珞最關鍵的一顆主珠。' },
  });

  Object.assign(zoneData.npcs, {
    'samsara-warden': {
      name: '森羅判官 鬼筆', title: '森羅殿・輪迴司判官',
      ids: ['samsara warden', 'guibi', '鬼筆', '森羅判官', '森羅判官 鬼筆'], gender: 'male', level: 220,
      desc: '一名身穿玄青官袍、頭戴高冠的判官，手中一支朱砂大筆比人還高，筆尖不沾墨卻時時滴著暗紅朱砂。他曾是秦廣王座下最鐵面無私的判官，如今守著那枚森羅佛光玉，等著真正能承受七色瓔珞佛光的人。',
      flags: ['elite', 'spar'], skills: { spells: 220, blade: 215, parry: 210, force: 220, dodge: 195 },
      enable: { spells: 'spells', blade: 'blade', parry: 'parry', force: 'force' },
      abilities: [
        { name: '朱筆勾魂', kind: 'damage', mult: 2.6, chance: 0.16, msg: '$N手中朱筆一揮，暗紅筆鋒在半空勾出一道森羅符文，朝$n的$l重重劃落！' },
        { name: '輪迴判', kind: 'busy', rounds: 2, chance: 0.1, msg: '$N高舉朱筆宣判，$n只覺眼前閃過無數前塵舊影，腳步不由得慢了半分！' },
      ],
      drops: [{ item: 'samsara-jade', chance: 0.5 }, { item: 'common/neili-pill', chance: 0.35 }],
      chat: { chance: 0.03, lines: ['善惡到頭終有報，只是時候未到。', '佛光玉不是誰都能拿；心若不正，玉會先燙手。'] },
    },
  });

  addSpawn('shaolin', 'samsara-warden');

  setLine('w-xiuzhen-side-weapon', {
    intro: '張三豐拂塵一擺，望向蘇州方向：「露露神劍的九孔劍身，是干將莫邪一生心血；可劍成之後鋒芒太盛，反傷持劍人的靈台。要重鑄它，需以古劍塚地脈深處的陰雷玄鐵為引，再經干將爐火淬鍊。你先去蘇州劍池問干將莫邪，他手裡還留著一塊玄鐵。」',
    steps: [
      {
        title: '劍池問劍', desc: '到蘇州劍池・干將爐，向干將莫邪打聽露露神劍與陰雷玄鐵的事（ask 干將莫邪 about 露露神劍）。',
        goal: { type: 'ask', npc: 'w-xiuzhen/ganjiang', topic: '露露神劍|九孔神兵' },
        done: '干將莫邪自爐底夾出一塊玄黑鐵塊，鐵面上細微雷光一跳一跳：「這正是陰雷玄鐵。你拿去回報張真人，就說露露神劍缺的九孔，我會用這塊玄鐵與他的太極勁一起補上。」',
        reward: { exp: 7040, pot: 2200, gold: 2200, items: ['w-xiuzhen/phantom-thunder-iron'] },
      },
      {
        title: '陰雷玄鐵', desc: '你已從干將莫邪手中取得陰雷玄鐵，帶著它回武當山・凌霄宮（collect 會自動認列）。',
        goal: { type: 'collect', item: 'w-xiuzhen/phantom-thunder-iron', count: 1 },
        done: '陰雷玄鐵握在掌中，一線雷光順著指尖一閃而沒，像劍在輕輕呼吸。',
      },
      {
        title: '凌霄覆命', desc: '回武當山・凌霄宮，把陰雷玄鐵交給張三豐（give 張三豐 陰雷玄鐵）。',
        goal: { type: 'give', npc: 'w-xiuzhen/zhang-sanfeng', item: 'w-xiuzhen/phantom-thunder-iron' },
        done: '張三豐接過玄鐵，拂塵一揮，太極勁勻勻裹住鐵塊。他與干將莫邪合力將玄鐵嵌入露露神劍的九孔之中，雷光沿劍身游走一圈，終於安靜下來。他將劍遞還：「劍鋒仍在，靈台已清。往後它傷的，只會是該傷之人。」',
        reward: { exp: 42240, pot: 11000, gold: 12760, items: ['w-xiuzhen/lulu-sword'] },
      },
    ],
    finale: '蘇州劍池的水面連續震了三下，又歸於平靜。干將莫邪說，隔著爐火都能聽見露露神劍的劍鳴，比從前清亮多了。',
    thanks: '張三豐撫鬚而笑：「劍者，心之器也；心清則劍正。真人這回不只在鑄劍，也在鑄心。」',
  });

  setLine('w-xiuzhen-side-armor', {
    intro: '東嶽泰山府君負手站在祭壇前，望著天邊：「七色瓔珞原是大雷音寺的佛寶，以七枚佛光玉串成，能安神定魄。秦廣王故去後，其中的森羅佛光玉被森羅殿判官鬼筆帶走，如今他守著那枚玉在少林藏經閣掛單。你先去大雷音寺問釋迦牟尼佛，佛光玉的來歷，他比誰都清楚。」',
    steps: [
      {
        title: '雷音問寶', desc: '前往西方極樂・大雷音寺，向釋迦牟尼佛打聽七色瓔珞與森羅佛光玉的事（ask 釋迦牟尼 about 七色瓔珞）。',
        goal: { type: 'ask', npc: 'w-xiuzhen/shakyamuni', topic: '七色瓔珞|佛寶' },
        done: '釋迦牟尼佛垂目微笑：「森羅佛光玉本是輪迴司的一點佛光，鬼筆執念太重，把它帶在身上太久，反倒不肯交給旁人。你且帶這枚佛光玉的玉芯去，讓他看看佛光本來的樣子；再以武會他，他自會明白。」佛前一枚溫潤的玉芯落入你掌心。',
        reward: { exp: 8400, pot: 2625, gold: 2625, items: ['w-xiuzhen/samsara-jade'] },
      },
      {
        title: '森羅佛光玉', desc: '你已從釋迦牟尼佛處取得森羅佛光玉，帶著它前往嵩山少林・藏經閣（collect 會自動認列）。',
        goal: { type: 'collect', item: 'w-xiuzhen/samsara-jade', count: 1 },
        done: '佛光玉在掌中泛起一層柔和的暖光，四周的風好像都輕了下來。',
      },
      {
        title: '藏經閣試筆', desc: '到嵩山少林・藏經閣，與森羅判官「鬼筆」切磋（duel 鬼筆；fight／切磋）。他的朱筆能勾魂，穩住心神再接招。',
        goal: { type: 'duel', target: 'w-xiuzhen/samsara-warden', count: 1 },
        done: '朱筆在半空劃出一道暗紅痕跡，終於重重落在青石地上。鬼筆單膝跪倒，伸手按住胸口那枚發燙的佛光玉，又看向你掌中的玉芯，沉默良久，才將玉遞出：「判官只判生死，不該扣著這點佛光不肯放。拿去吧……七色瓔珞少了它，終究不圓滿。」',
        reward: { exp: 50400, pot: 13125, gold: 16380, items: ['w-xiuzhen/seven-color-necklace'] },
      },
    ],
    finale: '藏經閣的經聲停了一拍。鬼筆把朱筆插回腰後，對著佛光玉消失的方向合掌一禮；泰山府君說，森羅殿的判官終於判了自己一回。',
    thanks: '東嶽泰山府君微微頷首：「七色瓔珞圓滿了，森羅殿的執念也散了。這回你渡的不只是寶，還是人。」',
  });

  setLine('w-xiuzhen-side-book', {
    intro: '掃地僧放下掃帚，望向蓬萊方向：「劍魔獨孤求敗一生求敗，最後留下『劍魂殘卷』藏在劍塚深處。書中仙曾與他論劍，最清楚那卷劍譜藏在哪裡。要取此卷，得先入劍塚，勝過守塚的那道不敗劍魂——獨孤求敗本人。」',
    steps: [
      {
        title: '蓬萊問字', desc: '到蓬萊仙島・醉仙亭，向書中仙打聽劍魂殘卷與不敗劍魂的事（ask 書中仙 about 劍魂殘卷）。',
        goal: { type: 'ask', npc: 'w-xiuzhen/book-immortal', topic: '劍魂殘卷|不敗劍魂' },
        done: '書中仙放下手中書卷，眼神忽然清亮：「獨孤求敗的劍魂，就守在那座無人敢入的劍塚裡。他一生求一敗而不可得，你若能接下他的劍，他便會把劍魂殘卷交給你。去吧，先踏入劍塚，才有資格向他問劍。」',
      },
      {
        title: '劍塚試劍', desc: '前往深谷・獨孤劍塚，踏入劍魂所在的劍塚深處（enter 獨孤劍塚）。',
        goal: { type: 'enter', room: 'w-xiuzhen/sword-tomb' },
        done: '劍塚裡插滿了無名古劍，風穿過劍身發出細細的低鳴。最深處那道披著舊袍的身影緩緩抬起頭，眼裡沒有戰意，只有一線等待了很久的孤寂。',
      },
      {
        title: '不敗劍魂', desc: '在獨孤劍塚與獨孤求敗切磋（duel 獨孤求敗；fight／切磋）。他的劍道無招無式，勝在一個「悟」字。',
        goal: { type: 'duel', target: 'w-xiuzhen/dugu-qiubai', count: 1 },
        done: '最後一劍擦著你肩頭而過，獨孤求敗卻收回了劍。他看了你許久，忽然笑了：「三十年了，總算有人肯站到這裡，接下我這一劍。劍魂殘卷在這裡，拿去吧。劍道沒有不敗，只有不斷求敗的人。」',
        reward: { exp: 48000, pot: 12500, gold: 14500, items: ['w-xiuzhen/dugu-sword-manual'] },
      },
    ],
    finale: '劍塚裡的古劍在暮色中各自輕鳴，像替那個一生求敗的劍魔送行。掃地僧說，獨孤求敗這次敗了，卻敗得比從前都高興。',
    thanks: '掃地僧合掌一禮：「劍魂有繼，殘卷有主。施主這回入塚，帶走的不只是一部劍譜。」',
  });
}

applyRouteFixes('w-xiuzhen', zoneData);
export default zoneData;

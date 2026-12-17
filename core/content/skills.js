import { applyPerformRenames, PERFORM_PATCHES } from './perform-renames.js';
// 武功定義。basic = 基本功；special = 特殊功（可 enable 到 cats 裡的類別）。
// actions：攻擊敘述，$N 攻擊者 $n 目標 $w 武器 $l 部位。performs：絕招。

export const BODY_PARTS = ['頭部', '頸部', '胸口', '後心', '左肩', '右肩', '左臂', '右臂', '腰間', '小腹', '左腿', '右腿'];

export const DEFAULT_DODGE = ['但是$n身子一側，閃了開去。', '可是$n往旁邊一躍，躲過了這一招。', '$n腳步輕移，讓這一招落了空。'];
export const DEFAULT_PARRY_WEAPON = ['$n舉起$w一格，架開了這一招。', '$n手中$w斜斜一撥，化解了攻勢。'];
export const DEFAULT_PARRY_HAND = ['$n雙掌一封，硬生生擋下了這一擊。', '$n側身用手臂一格，卸去了力道。'];

const skills = {
  // ---------- 基本功 ----------
  force: { name: '基本內功', type: 'basic' },
  sword: {
    name: '基本劍法', type: 'basic',
    actions: ['$N手中$w一挺，直刺$n的$l。', '$N揮動$w，斜斜劈向$n的$l。', '$N將$w一抖，劍尖點向$n的$l。'],
  },
  unarmed: {
    name: '基本拳腳', type: 'basic',
    actions: ['$N揮拳打向$n的$l。', '$N一腳踢向$n的$l。', '$N雙掌齊出，拍向$n的$l。'],
  },
  blade: {
    name: '基本刀法', type: 'basic',
    actions: ['$N掄起$w，一刀劈向$n的$l。', '$N手中$w橫掃，刀光捲向$n的$l。', '$N反手一撩，$w由下往上削向$n的$l。'],
  },
  whip: {
    name: '基本鞭法', type: 'basic',
    actions: ['$N手腕一抖，$w像毒蛇般竄向$n的$l。', '$N將$w舞成一圈，鞭梢抽向$n的$l。', '$N一甩$w，捲向$n的$l。'],
  },
  staff: {
    name: '基本杖法', type: 'basic', desc: '杖、棍、槍、戟等長兵器的根基。',
    actions: ['$N雙手握住$w，當頭砸向$n的$l。', '$N一挺$w，直戳$n的$l。', '$N將$w掄圓了，橫掃$n的$l。'],
  },
  dodge: { name: '基本輕功', type: 'basic' },
  parry: { name: '基本招架', type: 'basic' },
  spells: {
    name: '基本魔導', type: 'basic',
    actions: ['$N低聲念誦咒文，一團光彈射向$n的$l。', '$N指尖迸出一道電光，打向$n的$l。'],
  },
  pilot: { name: '機甲駕駛', type: 'basic' },
  literate: { name: '讀書識字', type: 'basic' },

  // ---------- 格利斯騎士團 ----------
  'knight-force': { name: '騎士心法', type: 'special', cats: ['force'], family: 'knight', dazuo: 1.0, desc: '騎士血統覺醒的呼吸法，讓氣血在體內奔流如潮。' },
  'starlight-sword': {
    name: '星光劍法', type: 'special', cats: ['sword', 'parry'], family: 'knight',
    desc: '格利斯騎士團的正統劍術，脫胎自古代光劍（Spad）的運用，講究一擊必殺。',
    actions: [
      '$N使出一招「{HIW}流星初現{NOR}」，手中$w化作一道銀光，直取$n的$l！',
      '$N腳下一踏，一招「{HIW}雙星交會{NOR}」，$w劃出兩道交錯的光弧斬向$n的$l。',
      '$N沉肩坐馬，一式「{HIW}恆星墜落{NOR}」，$w自上而下重重劈向$n的$l。',
      '$N身形如電，「{HIW}星河倒懸{NOR}」，$w由下往上一挑，直取$n的$l。',
    ],
    parryMsgs: ['$n將$w橫在身前，一招「星環」，劍光流轉，盪開了攻勢。'],
    performs: {
      duanxing: { name: '斷星斬', kind: 'damage', mult: 2.5, cost: 60, minLevel: 30, msg: '{HIW}$N雙手握劍高舉過頂，劍身迸發刺眼的白光——「斷星斬」！$w挾著破空之聲斬落！{NOR}' },
      liuguang: { name: '流光連擊', kind: 'multi', hits: 3, cost: 80, minLevel: 50, msg: '{HIC}$N的身影忽然模糊——「流光連擊」！$w化作三道流光，從三個方向同時襲向$n！{NOR}' },
    },
  },
  'knight-lance': {
    name: '騎士槍術', type: 'special', cats: ['staff', 'parry'], family: 'knight',
    desc: '騎士團的長槍技，源自 MH 長槍的運用，衝鋒時勢不可擋。',
    actions: [
      '$N挺起$w，一式「{HIW}破陣衝鋒{NOR}」，槍尖直取$n的$l！',
      '$N槍身一抖，「{HIW}星環迴旋{NOR}」，$w掃向$n的$l。',
      '$N沉槍下壓，一招「{HIW}落星{NOR}」，$w砸向$n的$l。',
    ],
    parryMsgs: ['$n將$w一轉，槍桿撥開了攻勢。'],
    performs: {
      tuji: { name: '騎士突擊', kind: 'damage', mult: 2.4, cost: 55, minLevel: 30, msg: '{HIW}$N後退半步再猛然前衝——「騎士突擊」！$w如流星般貫向$n！{NOR}' },
      huixuan: { name: '迴旋槍陣', kind: 'aoe', mult: 1.5, cost: 75, minLevel: 50, msg: '{HIW}$N將$w舞成一輪光盤——「迴旋槍陣」！槍影掃過四周！{NOR}' },
    },
  },
  'knight-step': {
    name: '騎士步法', type: 'special', cats: ['dodge'], family: 'knight',
    dodgeMsgs: ['$n踏出騎士步法的「迴旋步」，身形一轉，讓攻擊擦身而過。', '$n重心一沉，向後滑出半丈，恰恰避開。'],
  },

  // ---------- 王立魔導院 ----------
  'mage-force': { name: '魔導心法', type: 'special', cats: ['force'], family: 'mage', dazuo: 1.1, desc: '以冥想引導星辰之力入體，內力溫潤綿長。' },
  'star-thunder': {
    name: '星雷魔導', type: 'special', cats: ['spells', 'parry'], family: 'mage',
    desc: '王立魔導院的攻擊魔導，引動高空的星雷轟擊敵人。',
    actions: [
      '$N舉手畫出一道魔導陣，「{HIB}星雷{NOR}」轟然落下，劈向$n的$l！',
      '$N掌心凝出一顆藍白色的雷球，一招「掌心雷」，猛地擲向$n的$l。',
      '$N低吟咒文，「雷蛇遊走」，數道細小的電蛇沿著地面竄向$n的$l。',
    ],
    parryMsgs: ['$n身前浮現一面半透明的魔導盾，擋下了這一擊。'],
    performs: {
      leibao: { name: '星雷爆', kind: 'aoe', mult: 1.8, cost: 80, minLevel: 30, msg: '{HIB}$N雙手合十再猛然張開，頭頂的空氣劈啪作響——「星雷爆」！雷光如雨灑向四周！{NOR}' },
      bingfu: { name: '冰縛', kind: 'busy', rounds: 3, cost: 50, minLevel: 40, msg: '{HIC}$N指尖一彈，寒氣化作冰鏈纏向$n的雙腳——「冰縛」！{NOR}' },
    },
  },
  'void-step': {
    name: '虛空步', type: 'special', cats: ['dodge'], family: 'mage',
    dodgeMsgs: ['$n的身影像水面倒影般一晃，攻擊穿過了殘像。', '$n腳下浮現一圈微光，人已經在三步之外。'],
  },

  // ---------- 太一宗（修真） ----------
  'taiyi-force': { name: '太一玄功', type: 'special', cats: ['force'], family: 'taiyi', dazuo: 1.5, breakthrough: 35, desc: '太一宗鎮派心法，相傳參悟自超帝國遺留的星盤，打坐與突破都事半功倍（突破境界成功率 +35%）。' },
  'flying-sword': {
    name: '御劍術', type: 'special', cats: ['sword', 'parry'], family: 'taiyi',
    desc: '以神識御使飛劍，劍隨心走，千里之外取人首級。',
    actions: [
      '$N捏了個劍訣，一式「御劍飛仙」，$w嗡的一聲離手飛出，繞著$n的$l急轉一圈。',
      '$N袖袍一拂，「青虹貫日」，$w化作一道青虹，直刺$n的$l。',
      '$N心念一動，「一劍化三清」，$w在空中一分為三，三道劍影射向$n的$l。',
    ],
    parryMsgs: ['$n身前的$w自行旋轉，結成一面劍幕。'],
    performs: {
      chuanxin: { name: '飛劍穿心', kind: 'damage', mult: 2.8, cost: 70, minLevel: 30, msg: '{HIG}$N咬破指尖在劍身一抹，$w化為一道青芒——「飛劍穿心」！{NOR}' },
      wanjian: { name: '萬劍歸宗', kind: 'aoe', mult: 2.0, cost: 120, minLevel: 60, msg: '{HIG}$N雙手結印，天空中憑空浮現無數劍影——「萬劍歸宗」！劍雨傾盆而下！{NOR}' },
    },
  },
  'taiyi-blade': {
    name: '太一斬月刀', type: 'special', cats: ['blade', 'parry'], family: 'taiyi',
    desc: '太一宗的刀法，一刀一式皆合周天星辰，刀光如月。',
    actions: [
      '$N刀勢一沉，「{HIC}斬月{NOR}」，$w一刀劈向$n的$l！',
      '$N身隨刀走，「{HIC}星移{NOR}」，$w刀光連閃，削向$n的$l。',
      '$N橫刀一拖，「{HIC}雲斷{NOR}」，$w掃向$n的$l。',
    ],
    parryMsgs: ['$n刀背一磕，盪開了來勢。'],
    performs: {
      zhanyue: { name: '一刀斬月', kind: 'damage', mult: 2.7, cost: 65, minLevel: 30, msg: '{HIC}$N雙手握刀高舉，刀身映出一彎冷月——「一刀斬月」！{NOR}' },
      daoqi: { name: '刀氣縱橫', kind: 'multi', hits: 3, cost: 80, minLevel: 50, msg: '{HIC}$N連劈三刀——「刀氣縱橫」！三道月牙般的刀氣交錯飛向$n！{NOR}' },
    },
  },
  'shrink-earth': {
    name: '縮地成寸', type: 'special', cats: ['dodge'], family: 'taiyi',
    dodgeMsgs: ['$n一步跨出，地面彷彿縮短了，人已不在原處。', '$n身形一淡，下一瞬出現在數丈之外。'],
  },

  // ---------- 流雲門（武俠） ----------
  'liuyun-force': { name: '流雲心經', type: 'special', cats: ['force'], family: 'liuyun', dazuo: 1.2, breakthrough: 15, desc: '流雲門內功，內息如行雲流水，生生不息；氣脈通暢，衝關時不易岔氣（突破境界成功率 +15%）。' },
  'liuyun-palm': {
    name: '流雲掌', type: 'special', cats: ['unarmed', 'parry'], family: 'liuyun',
    desc: '掌法如流雲出岫，看似輕柔，後勁卻綿延不絕。',
    actions: [
      '$N一招「{HIW}雲起{NOR}」，雙掌輕飄飄地按向$n的$l。',
      '$N左掌虛晃，右掌一式「{HIW}雲捲殘陽{NOR}」拍向$n的$l。',
      '$N掌影翻飛，「{HIW}千層雲{NOR}」層層疊疊地罩住$n的$l。',
    ],
    parryMsgs: ['$n雙掌劃圓，一招「雲手」將來勢引向一旁。'],
    performs: {
      yunshou: { name: '雲手點穴', kind: 'busy', rounds: 3, cost: 40, minLevel: 30, msg: '{HIY}$N欺身而上，一招「雲手點穴」，雙手如雲般繞過$n的防守，指尖點向$n的穴道！{NOR}' },
      paiyun: { name: '排雲掌', kind: 'damage', mult: 3.0, cost: 90, minLevel: 50, msg: '{HIY}$N深吸一口氣，全身內力灌注右掌——「排雲掌」！掌風如排山倒海！{NOR}' },
    },
  },
  'cloud-whip': {
    name: '流雲鞭法', type: 'special', cats: ['whip', 'parry'], family: 'liuyun',
    desc: '流雲門的軟兵器功夫，鞭隨雲走，以柔克剛。',
    actions: [
      '$N手腕輕轉，「{HIW}雲捲{NOR}」$w纏向$n的$l。',
      '$N一抖$w，「{HIW}流雲飛袖{NOR}」鞭梢點向$n的$l。',
      '$N旋身一甩，「{HIW}雲海翻波{NOR}」，$w抽向$n的$l。',
    ],
    parryMsgs: ['$n將$w舞成一團雲霧，擋下了攻勢。'],
    performs: {
      chansi: { name: '纏絲鎖', kind: 'busy', rounds: 3, cost: 45, minLevel: 30, msg: '{HIY}$N的$w像活物一般纏上$n的手腳——「纏絲鎖」！{NOR}' },
      bianying: { name: '鞭影千重', kind: 'multi', hits: 3, cost: 80, minLevel: 50, msg: '{HIY}$N的$w化出千重鞭影——「鞭影千重」！從四面八方抽向$n！{NOR}' },
    },
  },
  'cloud-step': {
    name: '踏雲步', type: 'special', cats: ['dodge'], family: 'liuyun', dodgeBonus: 1.2,
    dodgeMsgs: ['$n足尖一點，身子如一片雲般飄起，攻擊從腳下掠過。', '$n一個「雲裡翻身」，輕輕巧巧地落在一旁。'],
  },

  // ---------- 逍遙派秘笈（琅嬛福地的帛卷，不限門派，study 學會） ----------
  'beiming-shengong': {
    name: '北冥神功', type: 'special', cats: ['force'], school: 'xiaoyao', dazuo: 1.3,
    absorb: 5.4, absorbMax: 8.1, grow: true, absorbGrow: 1.8, absorbGrowMax: 2.7, capBonus: 1.5, breakthrough: 45,
    desc: '逍遙派的無上內功：每回合打中敵人時（發動機率 30%～50%）吸取對方內力化為己用，戰鬥吸取效率是吸星大法的 3 倍（0 級 540%、200 級 810%；雙方等級差在 5 級以內每回合一成、你高出 5 級以上三成、對方高出 5 級以上半成，最多吸到對方只剩一成）；內力滿溢時拓寬丹田、提升內力上限（拓寬的吸取效率等同吸星大法，即 180%～270%），上限比一般內功高五成，突破境界成功率 +45%。',
  },
  'qiankun-danuoyi': {
    name: '乾坤大挪移', type: 'special', cats: ['parry'], school: 'mingjiao',
    desc: '明教的鎮教神功：被打中時（發動機率 30%～50%）把七成力道卸開、蓄到自己的下一擊，自己只受三成。',
    parryMsgs: ['$n手掌輕輕一引，$w的力道竟被帶向一旁。', '$n身形微側，掌心一轉，把這一擊的勁力挪了開去。'],
  },
  'douzhuan-xingyi': {
    name: '斗轉星移', type: 'special', cats: ['dodge'], school: 'murong',
    desc: '姑蘇慕容家的絕技：對方施展絕招時（發動機率 30%～50%）閃開這一招，並把五成力道化為絕招反擊回去。',
    dodgeMsgs: ['$n身形一轉，像是早就知道這一招會從哪裡來。', '$n腳下斜踏半步，這一招擦著衣角落了空。'],
  },
  'lingbo-weibu': {
    name: '凌波微步', type: 'special', cats: ['dodge'], school: 'xiaoyao', dodgeBonus: 1.3,
    desc: '依卦象方位踏出的步法，進退之間全無定勢，對手往往連衣角都碰不到。',
    dodgeMsgs: ['$n腳下踏著卦象方位一斜，身形飄然避開，這一招只掃到一片殘影。', '$n凌空一轉，步子細碎輕盈，轉眼已到了三尺之外。'],
  },

  // ---------- 武俠內功秘笈（各異界的秘笈，不限門派，study 學會） ----------
  // breakthrough：突破境界的成功率加成（%），依各門內功的特色自訂；同時激發多門時以最好的為主，再乘上多門內功加乘
  'yijin-jing': {
    name: '易筋經', type: 'special', cats: ['force'], school: 'shaolin', dazuo: 1.4, breakthrough: 37,
    desc: '少林鎮寺之寶，達摩祖師所傳。易筋者，脫胎換骨、伐毛洗髓，練成後百病不生、經脈如鐵，衝關破境如水到渠成（突破境界成功率 +37%）。',
  },
  'xisui-jing': {
    name: '洗髓經', type: 'special', cats: ['force'], school: 'shaolin', dazuo: 1.4, breakthrough: 37,
    desc: '與易筋經並稱少林二經，易筋練外、洗髓練內，滌盡骨髓中的雜質，使真元純淨無瑕（突破境界成功率 +37%）。',
  },
  'xiantian-gong': {
    name: '先天功', type: 'special', cats: ['force'], school: 'quanzhen', dazuo: 1.35, breakthrough: 27,
    desc: '中神通王重陽的道門至高內功，純陽無匹、生生不息，返本歸元直追先天（突破境界成功率 +27%）。',
  },
  'jiuyang-shengong': {
    name: '九陽神功', type: 'special', cats: ['force'], school: 'mingjiao', dazuo: 1.35, breakthrough: 26,
    desc: '崑崙白猿腹中所藏的九陽真經，至陽至剛、百毒不侵；「他強由他強，清風拂山岡」，真氣自生、源源不絕（突破境界成功率 +26%）。',
  },
  'jiuyin-zhenjing': {
    name: '九陰真經', type: 'special', cats: ['force'], school: 'taohua', dazuo: 1.3, breakthrough: 25,
    desc: '黃裳遍覽道藏所悟的天下武學總綱，正練之下陰陽調和、內外兼修，「天之道，損有餘而補不足」（突破境界成功率 +25%）。',
  },
  'xiaowuxiang-gong': {
    name: '小無相功', type: 'special', cats: ['force'], school: 'xiaoyao', dazuo: 1.25, breakthrough: 24,
    desc: '逍遙派的道家內功，無形無相、不著痕跡，內息圓轉如意，破關時幾無阻滯（突破境界成功率 +24%）。',
  },
  'taiji-xinfa': {
    name: '太極心法', type: 'special', cats: ['force'], school: 'wudang', dazuo: 1.3, breakthrough: 23,
    desc: '張三豐由武入道所創的武當內功，以靜制動、以柔克剛，陰陽二氣圓轉不息（突破境界成功率 +23%）。',
  },
  'nilian-jiuyin': {
    name: '逆練九陰真經', type: 'special', cats: ['force'], school: 'baituo', dazuo: 1.3, breakthrough: 22,
    desc: '歐陽鋒依竄改的九陰真經倒轉經脈練成的怪異神功；雖是逆練，畢竟脫胎自九陰真經，根基深厚（突破境界成功率 +22%）。',
  },
  'longxiang-gong': {
    name: '龍象般若功', type: 'special', cats: ['force'], school: 'mizong', dazuo: 1.2, breakthrough: 21,
    desc: '西域密宗護法神功，共分十三層，每進一層倍增龍象巨力；根基極厚，但層層關隘須硬闖（突破境界成功率 +21%）。',
  },
  'zixia-shengong': {
    name: '紫霞神功', type: 'special', cats: ['force'], school: 'huashan', dazuo: 1.2, breakthrough: 18,
    desc: '華山派鎮派內功，「華山九功，紫霞第一」。運功時面現紫氣，內力綿長醇厚（突破境界成功率 +18%）。',
  },
  'hanbing-zhenqi': {
    name: '寒冰真氣', type: 'special', cats: ['force'], school: 'songshan', dazuo: 1.1, breakthrough: 9,
    desc: '左冷禪苦心創製的至陰至寒內功，專克吸星大法；寒氣凝滯，衝關時進境緩慢（突破境界成功率 +9%）。',
  },
  'huagong-dafa': {
    name: '化功大法', type: 'special', cats: ['force'], school: 'xingxiu', dazuo: 1.0, breakthrough: 3,
    desc: '丁春秋自北冥神功衍化而來的陰毒內功，以毒質消融敵手真氣；毒性積在經脈裡，衝關時反成拖累（突破境界成功率 +3%）。',
  },
  'yunv-xinjing': {
    name: '玉女心經', type: 'special', cats: ['force'], school: 'gumu', dazuo: 1.25, breakthrough: 19,
    desc: '古墓派林朝英所創的內功，十二少、十二多，清心寡欲、內息清涼如水（突破境界成功率 +19%）。',
  },
  'luohan-fumo': {
    name: '羅漢伏魔神功', type: 'special', cats: ['force'], school: 'shaolin', dazuo: 1.3, breakthrough: 17,
    desc: '少林降魔護法的內功，行氣經脈圖曾被繪在十八尊泥人身上；剛猛中正、伏魔降妖（突破境界成功率 +17%）。',
  },
  'xixing-dafa': {
    name: '吸星大法', type: 'special', cats: ['force'], school: 'riyue', dazuo: 1.0, breakthrough: 5,
    absorb: 1.8, absorbMax: 2.7,
    desc: '日月神教任我行的獨門內功，由北冥神功殘篇化出的吸功心法：戰鬥中打中敵人時（發動機率 30%～50%）吸取對方內力補充自身內力；吸取效率為 180%～270%（功夫越高越多），是北冥神功戰鬥吸取效率的三分之一，但不能拓寬丹田、提升內力上限。吸來的異種真氣積在體內，衝關時常生反噬（突破境界成功率 +5%）。',
  },
  'nazhen-shenjue': {
    name: '納真神訣', type: 'special', cats: ['force'], school: 'sanren', dazuo: 1.3, breakthrough: 16,
    desc: '苦境江湖人人討教的回內神技，講究吐納歸元、氣雙流轉，是走江湖最實用的保命心法（突破境界成功率 +16%）。',
  },
  'zhuhuang-baodian': {
    name: '朱皇寶典', type: 'special', cats: ['force'], school: 'yidu', dazuo: 1.2, breakthrough: 14,
    desc: '異度魔界戰神銀鍠朱武的武學心要，魔氣沉雄、收放由心（突破境界成功率 +14%）。',
  },
  'haotian-shengong': {
    name: '昊天神功', type: 'special', cats: ['force'], school: 'rumen', dazuo: 1.25, breakthrough: 20,
    desc: '儒門正大浩然的內功，氣如昊天、堂堂正正，養得一身浩然之氣（突破境界成功率 +20%）。',
  },
  'tianmo-xinfa': {
    name: '天魔心法', type: 'special', cats: ['force'], school: 'tianmo', dazuo: 1.15, breakthrough: 8,
    desc: '魔界的護體心法，運起時魔氣層層收緊、凝實如甲；然而魔氣暴戾，衝關時心魔易生（突破境界成功率 +8%）。',
  },
  'jiuxie-yushen': {
    name: '九邪御神訣', type: 'special', cats: ['force'], school: 'shenzu', dazuo: 1.2, breakthrough: 6,
    desc: '天外神族的禁術心訣，一運功便氣勁暴漲，出手更沉更狠；但邪氣反噬，難求正果（突破境界成功率 +6%）。',
  },
  'sanfen-guiyuan': {
    name: '三分歸元氣', type: 'special', cats: ['force'], school: 'tianxia', dazuo: 1.25, breakthrough: 13,
    desc: '天下會幫主雄霸的成名內功，天、地、人三氣歸元，凝於一掌便能開山裂石（突破境界成功率 +13%）。',
  },
  'paiyun-zhang': {
    name: '排雲掌', type: 'special', cats: ['unarmed', 'parry'], school: 'tianxia',
    desc: '天下會雄霸三絕之一，步驚雲賴以成名的掌法：掌勢如排山倒海，一掌既出，雲層為之翻湧。',
    actions: [
      '$N雙掌一翻，使出「排雲掌」的「排雲掌」，掌風如雲海翻湧拍向$n的$l。',
      '$N步踏中宮，雙掌連環推出，使出「排雲掌」的「雲海翻騰」罩向$n的$l。',
      '$N沉肩墜肘，一掌自下而上，使出「排雲掌」的「排山倒海」擊向$n的$l。',
    ],
    parryMsgs: ['$n雙掌一錯，以「排雲掌」的柔勁化開來招。'],
    performs: {
      paiyun: { name: '排雲掌', kind: 'damage', mult: 2.8, cost: 65, minLevel: 40, msg: '{HIY}$N雙掌一翻，使出「排雲掌」的絕招「排雲掌」，掌風如怒濤般拍向$n的$l！{NOR}' },
      yunhai: { name: '雲海翻騰', kind: 'multi', hits: 3, cost: 90, minLevel: 70, msg: '{HIY}$N雙掌連環拍出，使出「排雲掌」的絕招「雲海翻騰」，重重掌影如雲海壓向$n的$l！{NOR}' },
      paishan: { name: '排山倒海', kind: 'aoe', mult: 1.8, cost: 100, minLevel: 90, msg: '{HIY}$N雙掌平推，使出「排雲掌」的絕招「排山倒海」，掌風如狂潮掃向四週！{NOR}' },
    },
  },
  'fengshen-tui': {
    name: '風神腿', type: 'special', cats: ['unarmed', 'dodge'], school: 'tianxia',
    desc: '天下會雄霸三絕之一，聶風的成名腿法：身隨風起，腿如疾風，迅捷飄忽、一發難收。',
    actions: [
      '$N身形一拔，使出「風神腿」的「風神腿」，腿影如風連環踢向$n的$l。',
      '$N腰身一擰，使出「風神腿」的「神風動」，一記橫掃踢向$n的$l。',
      '$N借風旋身，使出「風神腿」的「風捲殘雲」，腿風逼向$n的$l。',
    ],
    dodgeMsgs: ['$n足尖一點，身形隨風飄開，這一招落了個空。'],
    performs: {
      fengshen: { name: '風神腿', kind: 'damage', mult: 2.7, cost: 60, minLevel: 40, msg: '{HIC}$N身形一拔，使出「風神腿」的絕招「風神腿」，腿影如疾風掃向$n的$l！{NOR}' },
      shenfeng: { name: '神風動', kind: 'multi', hits: 3, cost: 85, minLevel: 70, msg: '{HIC}$N腰身一擰，使出「風神腿」的絕招「神風動」，連環三腿踢向$n的$l！{NOR}' },
      fengjuan: { name: '風捲殘雲', kind: 'aoe', mult: 1.7, cost: 100, minLevel: 90, msg: '{HIC}$N旋身而起，使出「風神腿」的絕招「風捲殘雲」，腿風如旋風掃向四週！{NOR}' },
    },
  },
  'bingxin-jue': {
    name: '冰心訣', type: 'special', cats: ['force'], school: 'tianxia', dazuo: 1.2, breakthrough: 20,
    desc: '聶風平定麒麟血與入魔之心的家傳心訣，心若冰清、天塌不驚；練之可穩固內息、明心見性（突破境界成功率 +20%）。',
  },
  'aohan-liujue': {
    name: '傲寒六訣', type: 'special', cats: ['blade', 'parry'], school: 'tianxia',
    desc: '聶家祖傳刀法，以雪飲刀使出的六訣寒刀：冰封三尺、雪窖冰天、寒梅傲雪，刀勢冷冽如北地霜雪。',
    actions: [
      '$N手中$w一揮，使出「傲寒六訣」的「冰封三尺」，寒氣凝刃直劈$n的$l。',
      '$N手中$w一轉，使出「傲寒六訣」的「雪窖冰天」，一片寒芒罩向$n的$l。',
      '$N手中$w一收一放，使出「傲寒六訣」的「寒梅傲雪」，刀光削向$n的$l。',
    ],
    parryMsgs: ['$n刀背一沉，以「傲寒六訣」的寒勁盪開來招。'],
    performs: {
      bingfeng: { name: '冰封三尺', kind: 'damage', mult: 2.8, cost: 65, minLevel: 40, msg: '{HIC}$N手中$w一揮，使出「傲寒六訣」的絕招「冰封三尺」，凜冽刀氣直劈$n的$l！{NOR}' },
      xuejiao: { name: '雪窖冰天', kind: 'aoe', mult: 1.8, cost: 100, minLevel: 70, msg: '{HIC}$N刀勢一展，使出「傲寒六訣」的絕招「雪窖冰天」，寒芒如暴雪掃向四週！{NOR}' },
      hanmei: { name: '寒梅傲雪', kind: 'multi', hits: 3, cost: 85, minLevel: 90, msg: '{HIC}$N手中$w連揮，使出「傲寒六訣」的絕招「寒梅傲雪」，三點寒星分取$n的$l！{NOR}' },
    },
  },
  'huojia-jianfa': {
    name: '霍家劍法', type: 'special', cats: ['sword', 'parry'], school: 'tianxia',
    desc: '步驚雲承自霍家的劍法，劍勢沉雄、後發先至；霍家滅門之恨盡化劍上寒光。',
    actions: [
      '$N手中$w一抖，使出「霍家劍法」的「霍家劍法」，劍光直取$n的$l。',
      '$N手中$w一抖，使出「霍家劍法」的「劍留痕」，一劍點向$n的$l。',
      '$N手中$w一回，使出「霍家劍法」的「霍氏劍氣」，劍氣逼向$n的$l。',
    ],
    parryMsgs: ['$n長劍斜挑，以「霍家劍法」的劍勢化開來招。'],
    performs: {
      huojia: { name: '霍家劍法', kind: 'damage', mult: 2.6, cost: 60, minLevel: 40, msg: '{HIY}$N手中$w一抖，使出「霍家劍法」的絕招「霍家劍法」，劍光如電直取$n的$l！{NOR}' },
      jianqi: { name: '霍氏劍氣', kind: 'multi', hits: 3, cost: 85, minLevel: 70, msg: '{HIY}$N手中$w連揮，使出「霍家劍法」的絕招「霍氏劍氣」，三道劍氣交錯射向$n的$l！{NOR}' },
      jingyun: { name: '驚雲一劍', kind: 'damage', mult: 3.1, cost: 100, minLevel: 90, msg: '{HIY}$N手中$w高舉，使出「霍家劍法」的絕招「驚雲一劍」，一劍劈落如驚雷破雲！{NOR}' },
    },
  },
  'qilin-bi': {
    name: '麒麟臂', type: 'special', cats: ['unarmed', 'parry'], school: 'tianxia',
    desc: '步驚雲的麒麟臂：火麒麟之血與臂骨相融，臂上鱗紋泛赤，一拳轟出如烈火崩山。',
    actions: [
      '$N左臂泛起赤紅火光，使出「麒麟臂」的「麒麟臂」，一拳轟向$n的$l。',
      '$N臂上鱗紋一亮，使出「麒麟臂」的「麒麟烈焰」，灼熱拳風撲向$n的$l。',
      '$N吐氣開聲，使出「麒麟臂」的「火麟崩山」，重拳砸向$n的$l。',
    ],
    parryMsgs: ['$n臂上鱗光一閃，以「麒麟臂」硬撼來招。'],
    performs: {
      qilin: { name: '麒麟臂', kind: 'damage', mult: 3.0, cost: 70, minLevel: 40, msg: '{HIR}$N左臂泛起赤紅火光，使出「麒麟臂」的絕招「麒麟臂」，一拳轟向$n的$l！{NOR}' },
      qilinyan: { name: '麒麟烈焰', kind: 'aoe', mult: 1.9, cost: 100, minLevel: 70, msg: '{HIR}$N臂上鱗紋大亮，使出「麒麟臂」的絕招「麒麟烈焰」，烈焰拳風掃向四週！{NOR}' },
      bengshan: { name: '火麟崩山', kind: 'damage', mult: 3.4, cost: 110, minLevel: 90, msg: '{HIR}$N吐氣開聲，使出「麒麟臂」的絕招「火麟崩山」，重拳如山崩砸向$n的$l！{NOR}' },
    },
  },
  'shiri-jianfa': {
    name: '蝕日劍法', type: 'special', cats: ['sword', 'parry'], school: 'tianxia',
    desc: '斷浪的成名劍法，劍勢如烈日蝕空、焚風撲面，與火麟劍相輔相成。',
    actions: [
      '$N手中$w一橫，使出「蝕日劍法」的「蝕日劍法」，劍氣如烈日掃向$n的$l。',
      '$N手中$w一挑，使出「蝕日劍法」的「烈日焚天」，灼熱劍芒刺向$n的$l。',
      '$N手中$w一旋，使出「蝕日劍法」的「火麟噬日」，劍光吞向$n的$l。',
    ],
    parryMsgs: ['$n長劍一橫，以「蝕日劍法」的劍勢架開來招。'],
    performs: {
      shiri: { name: '蝕日劍法', kind: 'damage', mult: 2.7, cost: 65, minLevel: 40, msg: '{HIY}$N手中$w一橫，使出「蝕日劍法」的絕招「蝕日劍法」，劍氣如烈日掃向$n的$l！{NOR}' },
      lien: { name: '烈日焚天', kind: 'aoe', mult: 1.8, cost: 100, minLevel: 70, msg: '{HIR}$N劍尖一挑，使出「蝕日劍法」的絕招「烈日焚天」，灼熱劍芒如日輪炸向四週！{NOR}' },
      huolin: { name: '火麟噬日', kind: 'damage', mult: 3.2, cost: 105, minLevel: 90, msg: '{HIR}$N旋身出劍，使出「蝕日劍法」的絕招「火麟噬日」，劍光如火麟吞日直取$n的$l！{NOR}' },
    },
  },
  'wanjian-guizong': {
    name: '萬劍歸宗', type: 'special', cats: ['sword', 'parry'], school: 'wuming',
    desc: '無名的絕世劍道：以神御劍，萬劍歸宗。劍氣所至，如萬流歸海，無堅不摧。',
    actions: [
      '$N手中$w一振，使出「萬劍歸宗」的「萬劍歸宗」，劍氣如潮湧向$n的$l。',
      '$N手中$w一引，使出「萬劍歸宗」的「無名劍氣」，無形劍意直取$n的$l。',
      '$N手中$w一振，身劍合一，使出「萬劍歸宗」的「萬流歸海」，一點寒光刺向$n的$l。',
    ],
    parryMsgs: ['$n手中$w一劃，以「萬劍歸宗」的劍意卸開來招。'],
    performs: {
      wanjian: { name: '萬劍歸宗', kind: 'aoe', mult: 2.2, cost: 120, minLevel: 60, msg: '{HIY}$N手中$w高舉，使出「萬劍歸宗」的絕招「萬劍歸宗」，萬道劍影如暴雨傾瀉，掃向$n與四週！{NOR}' },
      jianqi: { name: '無名劍氣', kind: 'multi', hits: 3, cost: 90, minLevel: 40, msg: '{HIY}$N並指如劍，使出「萬劍歸宗」的絕招「無名劍氣」，三道無形劍氣射向$n的$l！{NOR}' },
    },
  },
  'moming-jianfa': {
    name: '莫名劍法', type: 'special', cats: ['sword', 'parry'], school: 'wuming',
    desc: '無名自創的劍法，劍意似有若無、莫名難測；看似平平無奇，實則每一劍都藏著後著。',
    actions: [
      '$N手中$w輕描淡寫地一遞，使出「莫名劍法」的「莫名劍法」，劍尖點向$n的$l。',
      '$N手中$w一轉，使出「莫名劍法」的「無名一劍」，劍光直取$n的$l。',
      '$N手中$w一抖，使出「莫名劍法」的「莫名劍氣」，無形劍氣削向$n的$l。',
    ],
    parryMsgs: ['$n手中$w一帶，以「莫名劍法」的劍意化開來招。'],
    performs: {
      moming: { name: '莫名劍法', kind: 'damage', mult: 2.8, cost: 65, minLevel: 40, msg: '{HIY}$N手中$w一遞，使出「莫名劍法」的絕招「莫名劍法」，劍意似有若無，直取$n的$l！{NOR}' },
      wuming: { name: '無名一劍', kind: 'damage', mult: 3.3, cost: 105, minLevel: 70, msg: '{HIY}$N手中$w高舉，使出「莫名劍法」的絕招「無名一劍」，一劍落下如天外飛仙！{NOR}' },
      momingqi: { name: '莫名劍氣', kind: 'multi', hits: 3, cost: 85, minLevel: 85, msg: '{HIY}$N手中$w連揮，使出「莫名劍法」的絕招「莫名劍氣」，三道劍氣分取$n的$l！{NOR}' },
    },
  },
  'shengling-jianfa': {
    name: '聖靈劍法', type: 'special', cats: ['sword', 'parry'], school: 'jianzong',
    desc: '劍聖獨孤劍的成名劍法，劍勢如聖靈降世；最後一劍「劍二十三」，相傳已超越人力極限。',
    actions: [
      '$N手中$w一橫，使出「聖靈劍法」的「聖靈劍法」，劍氣如聖光掃向$n的$l。',
      '$N手中$w一挑，使出「聖靈劍法」的「聖靈劍氣」，凌厲劍意刺向$n的$l。',
      '$N手中$w一舉，周身劍意暴漲，使出「聖靈劍法」的「劍二十三」，一劍破空斬向$n的$l。',
    ],
    parryMsgs: ['$n手中$w一立，以「聖靈劍法」的劍勢架開來招。'],
    performs: {
      shengling: { name: '聖靈劍法', kind: 'damage', mult: 2.9, cost: 70, minLevel: 40, msg: '{HIY}$N手中$w一橫，使出「聖靈劍法」的絕招「聖靈劍法」，劍氣如聖光直取$n的$l！{NOR}' },
      shenglingqi: { name: '聖靈劍氣', kind: 'multi', hits: 3, cost: 95, minLevel: 70, msg: '{HIY}$N手中$w連揮，使出「聖靈劍法」的絕招「聖靈劍氣」，三道劍氣射向$n的$l！{NOR}' },
      jian23: { name: '劍二十三', kind: 'damage', mult: 4.0, cost: 140, minLevel: 90, msg: '{HIR}$N周身劍意暴漲，使出「聖靈劍法」的絕招「劍二十三」，一劍破空、天地失色，直斬$n的$l！{NOR}' },
    },
  },
  'wushen-juegong': {
    name: '無神絕功', type: 'special', cats: ['unarmed', 'parry'], school: 'wushen',
    desc: '無神絕宮絕無神的獨門絕功，拳掌之間蘊含霸道無匹的無神真氣；配合不滅金身，攻守皆為極致。',
    actions: [
      '$N雙掌一合，使出「無神絕功」的「無神絕功」，掌力如山壓向$n的$l。',
      '$N欺身而上，使出「無神絕功」的「殺拳」，一拳轟向$n的$l。',
      '$N吐氣開聲，使出「無神絕功」的「無神崩天」，重掌砸向$n的$l。',
    ],
    parryMsgs: ['$n雙臂一橫，以「無神絕功」的護體真氣硬接來招。'],
    performs: {
      wushen: { name: '無神絕功', kind: 'damage', mult: 2.9, cost: 70, minLevel: 40, msg: '{HIR}$N雙掌一合，使出「無神絕功」的絕招「無神絕功」，霸道掌力如山壓向$n的$l！{NOR}' },
      shaquan: { name: '殺拳', kind: 'multi', hits: 3, cost: 90, minLevel: 70, msg: '{HIR}$N欺身而上，使出「無神絕功」的絕招「殺拳」，連環三拳轟向$n的$l！{NOR}' },
      bengtian: { name: '無神崩天', kind: 'aoe', mult: 2.0, cost: 110, minLevel: 90, msg: '{HIR}$N吐氣開聲，使出「無神絕功」的絕招「無神崩天」，無神真氣如狂濤掃向$n與四週！{NOR}' },
    },
  },
  'bumie-jinshen': {
    name: '不滅金身', type: 'special', cats: ['force'], school: 'wushen', dazuo: 1.3, breakthrough: 25,
    desc: '無神絕宮的護體神功，真氣凝成金身、刀槍難傷；練至深處，氣血與內息綿綿不絕（突破境界成功率 +25%）。',
  },
  'shengxin-jue': {
    name: '聖心訣', type: 'special', cats: ['force'], school: 'tianmen', dazuo: 1.4, breakthrough: 30,
    desc: '天門之主帝釋天的根本心法，聖心流轉、生生不息；傳說修至大成可窺天人之境（突破境界成功率 +30%）。',
  },
  'tianji-jianfa': {
    name: '天極劍法', type: 'special', cats: ['sword', 'parry'], school: 'tianmen',
    desc: '帝釋天的劍法，以聖心訣馭劍，劍勢直指天極；一劍出而天地變色。',
    actions: [
      '$N手中$w斜指蒼穹，使出「天極劍法」的「天極劍法」，劍光直取$n的$l。',
      '$N手中$w一沉，使出「天極劍法」的「天極滅世」，無匹劍壓罩向$n的$l。',
      '$N手中$w反手一削，使出「天極劍法」的「地極劍氣」，劍氣貼地削向$n的$l。',
    ],
    parryMsgs: ['$n手中$w一轉，以「天極劍法」的劍勢化開來招。'],
    performs: {
      tianji: { name: '天極劍法', kind: 'damage', mult: 3.0, cost: 75, minLevel: 40, msg: '{HIM}$N手中$w斜指蒼穹，使出「天極劍法」的絕招「天極劍法」，劍光如天極降世直取$n的$l！{NOR}' },
      diji: { name: '地極劍氣', kind: 'multi', hits: 3, cost: 100, minLevel: 70, msg: '{HIM}$N手中$w連揮，使出「天極劍法」的絕招「地極劍氣」，三道劍氣貼地射向$n的$l！{NOR}' },
      tianjimie: { name: '天極滅世', kind: 'aoe', mult: 2.3, cost: 140, minLevel: 90, msg: '{HIM}$N手中$w高舉，使出「天極劍法」的絕招「天極滅世」，無匹劍壓如天崩般掃向$n與四週！{NOR}' },
    },
  },
  'pojun-jianfa': {
    name: '破軍劍法', type: 'special', cats: ['sword', 'parry'], school: 'jianzong',
    desc: '劍宗大師兄破軍的劍法，劍勢剛猛無匹、專破萬法；一劍既出，如破軍星降世，千軍辟易。',
    actions: [
      '$N手中$w一沉，使出「破軍劍法」的「破軍劍法」，劍勢如破軍星直劈$n的$l。',
      '$N手中$w一偏，使出「破軍劍法」的「破軍七殺」，連環劍光罩向$n的$l。',
      '$N手中$w一橫，大喝一聲，使出「破軍劍法」的「劍破千軍」，一劍橫掃$n的$l。',
    ],
    parryMsgs: ['$n手中$w一橫，以「破軍劍法」的剛勁震開來招。'],
    performs: {
      pojun: { name: '破軍劍法', kind: 'damage', mult: 2.8, cost: 65, minLevel: 40, msg: '{HIY}$N手中$w一沉，使出「破軍劍法」的絕招「破軍劍法」，劍勢如破軍星直劈$n的$l！{NOR}' },
      qisha: { name: '破軍七殺', kind: 'multi', hits: 3, cost: 95, minLevel: 70, msg: '{HIY}$N手中$w連揮，使出「破軍劍法」的絕招「破軍七殺」，三道劍光分取$n的$l！{NOR}' },
      poqian: { name: '劍破千軍', kind: 'aoe', mult: 2.0, cost: 115, minLevel: 90, msg: '{HIY}$N手中$w橫掃，使出「破軍劍法」的絕招「劍破千軍」，劍氣如潮掃向$n與四週！{NOR}' },
    },
  },
  'juexin-jianfa': {
    name: '絕心劍法', type: 'special', cats: ['sword', 'parry'], school: 'wushen',
    desc: '無神絕宮少主絕心所創的劍法，劍走偏鋒、陰冷狠厲；每一劍都像毒蛇吐信，專尋敵手破綻。',
    actions: [
      '$N手中$w一顫，使出「絕心劍法」的「絕心一劍」，劍光如毒蛇吐信直取$n的$l。',
      '$N側身斜掠，手中$w反手削出，使出「絕心劍法」的「冷月無聲」，劍鋒悄無聲息地切向$n的$l。',
      '$N眼神一寒，手中$w連抖，使出「絕心劍法」的「誅心七刺」，七點寒星罩向$n的$l。',
    ],
    parryMsgs: ['$n手中$w斜挑，以「絕心劍法」的陰冷劍意卸開來招。'],
    performs: {
      juexin: { name: '絕心一劍', kind: 'damage', mult: 2.8, cost: 65, minLevel: 40, msg: '{HIM}$N手中$w一顫，使出「絕心劍法」的絕招「絕心一劍」，劍光如毒蛇吐信直取$n的$l！{NOR}' },
      lengyue: { name: '冷月無聲', kind: 'multi', hits: 3, cost: 85, minLevel: 70, msg: '{HIM}$N側身斜掠，手中$w連削三劍，使出「絕心劍法」的絕招「冷月無聲」，三道冷芒分取$n的$l！{NOR}' },
      zhuxin: { name: '誅心七刺', kind: 'damage', mult: 3.3, cost: 105, minLevel: 90, msg: '{HIR}$N眼神一寒，手中$w疾抖，使出「絕心劍法」的絕招「誅心七刺」，七點寒星直取$n的$l！{NOR}' },
    },
  },
  'fengshan-force': {
    name: '封山心法', type: 'special', cats: ['force'], school: 'fengshan', dazuo: 1.2, breakthrough: 12,
    desc: '封山劍派歷代劍廬弟子吐納山嵐寒氣所成的內功，劍意清冷、內息沉穩（突破境界成功率 +12%）。',
  },
  'yufa-force': {
    name: '御法心法', type: 'special', cats: ['force'], school: 'yufa', dazuo: 1.3, breakthrough: 15,
    desc: '御法宗以符籙導引天地靈氣入體的修行法門，氣脈通明、術法綿長（突破境界成功率 +15%）。',
  },

  // ---------- 新門派的內功（東方故事、異想世界、再戰江湖、俠客古道、風雲城、金庸修真錄、苦境武林） ----------
  'baixiang-force': {
    name: '白象心法', type: 'special', cats: ['force'], school: 'baixiang', dazuo: 1.15, breakthrough: 10,
    desc: '白象寺的護國禪功，吐納如象步沉穩，氣血厚實、心定神安（突破境界成功率 +10%）。',
  },
  'tianchao-force': {
    name: '天朝心法', type: 'special', cats: ['force'], school: 'tianchao', dazuo: 1.1, breakthrough: 11,
    desc: '天朝禁衛世代相傳的軍中內功，真氣收斂如金烏斂翅，臨陣不亂（突破境界成功率 +11%）。',
  },
  'xueting-force': {
    name: '雪亭心法', type: 'special', cats: ['force'], school: 'xueting', dazuo: 1.1, breakthrough: 9,
    desc: '雪亭鏢局走鏢人養氣的功夫，內息綿長耐走，風雪長途也不覺疲累（突破境界成功率 +9%）。',
  },
  'tianjian-force': {
    name: '天劍心法', type: 'special', cats: ['force'], school: 'tianjian', dazuo: 1.2, breakthrough: 14,
    desc: '天劍派以劍意入道的內功，心靜則劍明、氣純則劍利，破關時劍心通明（突破境界成功率 +14%）。',
  },
  'huangji-force': {
    name: '皇極真氣', type: 'special', cats: ['force'], school: 'huangji', dazuo: 1.25, breakthrough: 16,
    desc: '皇極門的霸道真氣，龍氣沉於丹田、一發如春雷破土，衝關時氣勢如虹（突破境界成功率 +16%）。',
  },
  'yongchun-force': {
    name: '詠春養生功', type: 'special', cats: ['force'], school: 'jiangjin', dazuo: 1.05, breakthrough: 8,
    desc: '江津武館的養生吐納，配合詠春拳的沉肘落膊，氣歸丹田、長養筋骨（突破境界成功率 +8%）。',
  },
  'hengshan-force': {
    name: '衡山心法', type: 'special', cats: ['force'], school: 'hengshan', dazuo: 1.1, breakthrough: 7,
    desc: '衡山派內功如瀟湘夜雨，綿密悠長，於琴音簫韻中養氣（突破境界成功率 +7%）。',
  },
  'hengshan2-force': {
    name: '恆山心法', type: 'special', cats: ['force'], school: 'hengshan2', dazuo: 1.1, breakthrough: 6,
    desc: '恆山派佛門內功，清靜守一，內息如見性峰般平穩（突破境界成功率 +6%）。',
  },
  'taishan-force': {
    name: '泰山心法', type: 'special', cats: ['force'], school: 'taishan', dazuo: 1.15, breakthrough: 9,
    desc: '泰山派道門內功，穩重如山，一步一階、根基扎實（突破境界成功率 +9%）。',
  },
  'qingcheng-force': {
    name: '青城心法', type: 'special', cats: ['force'], school: 'qingcheng', dazuo: 1.1, breakthrough: 8,
    desc: '青城派松風內功，清涼透骨、動靜相生（突破境界成功率 +8%）。',
  },
  'gaibang-force': {
    name: '混元一氣功', type: 'special', cats: ['force'], school: 'gaibang', dazuo: 1.2, breakthrough: 18,
    desc: '丐幫的混元一氣功，行遍江湖、寒暑不侵，真氣渾厚如一（突破境界成功率 +18%）。',
  },
  'lingjiu-force': {
    name: '靈鷲心法', type: 'special', cats: ['force'], school: 'lingjiu', dazuo: 1.25, breakthrough: 17,
    desc: '靈鷲宮的內功，承自逍遙一脈而更偏陰寒，內息流轉如縹緲雲霧（突破境界成功率 +17%）。',
  },
  'wudu-force': {
    name: '五毒心法', type: 'special', cats: ['force'], school: 'wudu', dazuo: 1.05, breakthrough: 5,
    desc: '五毒教以毒養氣的內功，真氣帶著微毒，百毒不侵卻也易生滯礙（突破境界成功率 +5%）。',
  },
  'wushuang-force': {
    name: '無雙心法', type: 'special', cats: ['force'], school: 'wushuang', dazuo: 1.2, breakthrough: 12,
    desc: '無雙城的內功，劍意與真氣合而為一，沉雄凌厲（突破境界成功率 +12%）。',
  },
  'jinshi-force': {
    name: '金獅心法', type: 'special', cats: ['force'], school: 'jinshi', dazuo: 1.1, breakthrough: 10,
    desc: '金獅鏢局走鏢人練的內功，氣沉丹田、力貫雙臂，扛得起金獅旗（突破境界成功率 +10%）。',
  },
  'zhonghua-force': {
    name: '中華劍心', type: 'special', cats: ['force'], school: 'zhonghua', dazuo: 1.35, breakthrough: 26,
    desc: '中華閣無名所傳的劍道心法：以心御劍、以靜制動，萬念歸一而劍意自生（突破境界成功率 +26%）。',
  },
  'shushan-force': {
    name: '蜀山心法', type: 'special', cats: ['force'], school: 'shushan', dazuo: 1.4, breakthrough: 23,
    desc: '蜀山派的仙家吐納，引山川靈氣入體，氣脈清靈、直指大道（突破境界成功率 +23%）。',
  },
  'penglai-force': {
    name: '蓬萊仙氣', type: 'special', cats: ['force'], school: 'penglai', dazuo: 1.35, breakthrough: 21,
    desc: '蓬萊仙島的採氣法，吐納海風與日精月華，飄然有出塵之姿（突破境界成功率 +21%）。',
  },
  'fomen-force': {
    name: '佛門心法', type: 'special', cats: ['force'], school: 'fomen', dazuo: 1.35, breakthrough: 20,
    desc: '佛門的禪定內功，以慈悲心化戾氣，真氣平和而深厚（突破境界成功率 +20%）。',
  },
  'xuanzong-force': {
    name: '玄宗心法', type: 'special', cats: ['force'], school: 'xuanzong', dazuo: 1.4, breakthrough: 24,
    desc: '玄宗道門內功，以陣法之理行氣，周天運轉如星斗列位（突破境界成功率 +24%）。',
  },
  'daozong-force': {
    name: '刀宗心法', type: 'special', cats: ['force'], school: 'daozong', dazuo: 1.2, breakthrough: 15,
    desc: '刀宗以刀入道的內功，真氣鋒銳如刀、一往無前（突破境界成功率 +15%）。',
  },

  // ---------- 西洋奇幻世界的修練法（非武俠派系，沒有突破加成） ----------
  'priest-force': {
    name: '聖光祝禱', type: 'special', cats: ['force'], school: 'priest', dazuo: 1.15,
    desc: '牧師公會的祈禱法門，以信仰引聖光入體，傷口在祝禱中慢慢癒合。',
  },
  'lost-knight-force': {
    name: '騎士誓約', type: 'special', cats: ['force'], school: 'lost-knight', dazuo: 1.1,
    desc: '騎士公會的誓約鬥氣，把守護之念化為貼身的光鎧，揮劍時沉穩有力。',
  },
  'battle-aura': {
    name: '戰士鬥氣', type: 'special', cats: ['force'], school: 'warrior', dazuo: 1.0,
    desc: '坦格拉美亞戰士公會的鬥氣鍛鍊法，把體力壓縮成貼身的鬥氣，揮動長兵時虎虎生風。',
  },
  'arcane-meditation': {
    name: '奧術冥想', type: 'special', cats: ['force'], school: 'arcane', dazuo: 1.2,
    desc: '法師公會的入門冥想術，在心中描繪魔法陣，讓魔力一點一滴流進體內。',
  },
  'holy-prayer': {
    name: '聖光禱言', type: 'special', cats: ['force'], school: 'temple', dazuo: 1.15,
    desc: '光明神殿的晨昏禱言，以信仰引聖光入體，傷口在禱詞中慢慢癒合。',
  },
  'shadow-breath': {
    name: '暗影吐納', type: 'special', cats: ['force'], school: 'thieves', dazuo: 1.05,
    desc: '盜賊公會在暗巷裡口耳相傳的呼吸法，氣息細不可聞，讓人在陰影裡待得更久。',
  },

  // ---------- 異想世界：皇極門（龍青天的《驚蟄拳譜》study 學會） ----------
  'huangji-fist': {
    name: '皇極驚天拳', type: 'special', cats: ['unarmed', 'parry'], school: 'huangji',
    desc: '皇極門的霸道拳法，龍青天走火入魔時寫成《驚蟄拳譜》：沉肩蓄勁、一發如春雷破土，拳勁裡挾著龍氣。',
    actions: [
      '$N沉肩蓄勁，一招「驚蟄」，拳頭如春雷破土般轟向$n的$l！',
      '$N雙拳齊出，「皇極碎山河」重擊$n的$l！',
      '$N身形一矮，「皇極空斬破」貼地掃向$n的$l。',
      '$N龍氣灌注右拳，一式「龍吟九霄」直搗$n的$l！',
    ],
    parryMsgs: ['$n雙臂一振，一招「龍氣護體」，硬生生震開了這一擊。'],
    performs: {
      jingzhe: { name: '驚蟄一擊', kind: 'damage', mult: 2.6, cost: 60, minLevel: 30, msg: '{HIY}$N深吸一口氣，全身勁力沉入右拳——「驚蟄一擊」！拳風如春雷乍響，直轟$n！{NOR}' },
      huishifang: { name: '皇極毀十方', kind: 'aoe', mult: 1.6, cost: 85, minLevel: 50, msg: '{HIY}$N龍氣狂湧，一式「皇極毀十方」，拳勁震盪四方！{NOR}' },
    },
  },

  // ---------- NPC 專用 ----------
  'beast-claw': {
    name: '獸爪', type: 'special', cats: ['unarmed'],
    actions: ['$N低吼一聲，撲向$n的$l狠狠一咬！', '$N揮出利爪，抓向$n的$l。', '$N猛地一撞，衝向$n的$l。'],
    performs: {
      pounce: { name: '猛撲', kind: 'damage', mult: 2.5, cost: 30, minLevel: 20, msg: '{HIY}$N後肢一蹬，使出「猛撲」，身子如離弦之箭射向$n，利爪直取$n的$l！{NOR}' },
      rend: { name: '裂爪撕咬', kind: 'damage', mult: 2.3, cost: 28, minLevel: 35, msg: '{HIY}$N低吼一聲，使出「裂爪撕咬」，雙爪交錯撕向$n的$l，接著狠狠咬下！{NOR}' },
    },
  },
  'machine-strike': {
    name: '機兵打擊', type: 'special', cats: ['unarmed'],
    actions: ['$N的機械臂發出嘎吱聲，重重砸向$n的$l。', '$N的感測器紅光一閃，一道光束射向$n的$l。', '$N的鋼爪高速旋轉，削向$n的$l。'],
    performs: {
      overload: { name: '過載衝擊', kind: 'damage', mult: 2.6, cost: 40, minLevel: 25, msg: '{HIY}$N的核心忽然亮起紅光，液壓臂帶著過載的轟鳴使出「過載衝擊」，砸向$n的$l！{NOR}' },
      saw: { name: '迴旋鋼爪', kind: 'damage', mult: 2.2, cost: 32, minLevel: 45, msg: '{HIY}$N的鋼爪高速旋轉，使出「迴旋鋼爪」，帶著刺耳的金屬聲削向$n的$l！{NOR}' },
    },
  },
  'wild-fist': {
    name: '野路拳', type: 'special', cats: ['unarmed'],
    actions: ['$N掄起拳頭，沒頭沒腦地砸向$n的$l。', '$N一記髒招，偷踢$n的$l。'],
    performs: {
      heihu: { name: '黑虎掏心', kind: 'damage', mult: 2.4, cost: 28, minLevel: 15, msg: '{HIY}$N拳頭一沉，一式「黑虎掏心」直搗$n的$l！{NOR}' },
      kaoda: { name: '貼身靠打', kind: 'damage', mult: 2.2, cost: 26, minLevel: 30, msg: '{HIY}$N忽然貼身欺近，肩肘並用，使出「貼身靠打」撞向$n的$l！{NOR}' },
    },
  },
};

applyPerformRenames(skills, PERFORM_PATCHES.skills);

export default skills;

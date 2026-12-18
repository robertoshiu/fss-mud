// 模擬玩家：在各世界自行遊走練功的「玩家」。
// - 在門派所屬的世界（zone，或 zones 列出的幾個區域）裡走動，找比自己弱一點的怪物練功
// - 學的是該區域門派的功法（多數有內功，部分門派還有輕功、招架、兵器的特殊功）
// - 全世界常駐、每個門派最多 2 名（共 130 名，65 個門派）；不會主動攻擊玩家；等級已放開玩家 +3 限制
// - 死了會公告，屍體留在原地，身上的東西全部掉出來；過一陣子重新出現
// - 裝備與門派相符：兵器、防具、秘笈（20% 掉落）、信物（15% 掉落，見 bonusDrops）
// 這個檔案產生一個沒有房間的區域「sim」：NPC 原型與新的內功秘笈都放在這裡。

import { SIM_GEAR } from './sect-gear.js';
import { EXTRA_SIM_SECTS } from './extra-sects.js';
import { FANREN_SIM_SECTS } from './fanren-sects.js';

const SIM_NOTE = '（這是一位模擬玩家：inspect 可以查看完整狀態與可掉落物品。不會主動攻擊你。）';

// 星團本土（王都與周邊）：王國的門派在這幾個區域走動
const HOME = ['village', 'capital', 'mountains', 'wilds', 'eastwood', 'ruins', 'hasuha', 'abyss', 'peak'];

// cat：出手用的武功類別（決定兵器與攻擊敘述）；force：內功（可以沒有）；extra：其他激發的特殊功（類別 → 武功）
// manual：本門內功秘笈（掉落機率 20%）；moves：沒有特殊兵器功夫的門派，用招式名稱寫攻擊敘述
// weapon / wear：門派兵器與防具（死後留在屍體裡，可撿）；bonusDrops：信物等額外掉落
// zones：活動的區域（不寫就是 zone 一個）；levels：生成等級範圍（不寫就看那個世界練功路線的怪物等級）
// members：[{ key, name, eng, gender }]；mem：簡寫 [['名字', 'm'|'f'], …]，英文代號自動用門派代號加編號
export const SIM_SECTS = [
  // ---------- 星團本土（王都與周邊） ----------
  {
    id: 'knight', zone: 'capital', zones: HOME, levels: [5, 100], name: '格利斯騎士團', force: 'knight-force', cat: 'sword', weapon: 'common/spad', wear: ['common/knight-armor'],
    manual: 'capital/knight-manual', bonusDrops: [{ item: 'capital/knight-oath-token', chance: 0.15 }],
    extra: { sword: 'starlight-sword', parry: 'starlight-sword', dodge: 'knight-step' },
    members: [{ key: 'arthur', name: '亞瑟', eng: 'Arthur', gender: 'male' }, { key: 'elaine', name: '伊蓮', eng: 'Elaine', gender: 'female' }],
  },
  {
    id: 'mage', zone: 'capital', zones: HOME, levels: [5, 100], name: '王立魔導院', force: 'mage-force', cat: 'spells', weapon: 'common/wand', wear: ['common/robe'],
    manual: 'capital/mage-manual', bonusDrops: [{ item: 'capital/mage-token', chance: 0.15 }],
    extra: { spells: 'star-thunder', parry: 'star-thunder', dodge: 'void-step' },
    members: [{ key: 'merlin', name: '梅林', eng: 'Merlin', gender: 'male' }, { key: 'sylvia', name: '希爾薇', eng: 'Sylvia', gender: 'female' }],
  },
  {
    id: 'taiyi', zone: 'mountains', zones: HOME, levels: [5, 100], name: '太一宗', force: 'taiyi-force', cat: 'sword', weapon: 'common/steel-sword', wear: ['common/robe'],
    manual: 'mountains/taiyi-manual', bonusDrops: [{ item: 'mountains/taiyi-token', chance: 0.15 }],
    extra: { sword: 'flying-sword', parry: 'flying-sword', dodge: 'shrink-earth' },
    members: [{ key: 'qingxu', name: '清虛', eng: 'Qingxu', gender: 'male' }, { key: 'lingyue', name: '凌月', eng: 'Lingyue', gender: 'female' }],
  },
  {
    id: 'liuyun', zone: 'mountains', zones: HOME, levels: [5, 100], name: '流雲門', force: 'liuyun-force', cat: 'unarmed', weapon: 'mountains/liuyun-focus', wear: ['common/cloth', 'common/boots'],
    manual: 'mountains/liuyun-manual', bonusDrops: [{ item: 'mountains/liuyun-token', chance: 0.15 }],
    extra: { unarmed: 'liuyun-palm', parry: 'liuyun-palm', dodge: 'cloud-step' },
    members: [{ key: 'xiaofeng', name: '曉風', eng: 'Xiaofeng', gender: 'male' }, { key: 'yunxiu', name: '岫雲', eng: 'Xiuyun', gender: 'female' }],
  },

  // ---------- 俠客古道 ----------
  {
    id: 'shaolin', zone: 'w-xiake', name: '少林派', force: 'luohan-fumo', cat: 'unarmed', weapon: 'w-xiake/shaolin-beads', wear: ['w-xiake/shaolin-warrior-robe'],
    manual: 'w-xiake/shaolin-manual', bonusDrops: [{ item: 'w-xiake/yijin-page', chance: 0.05 }, { item: 'w-xiake/shaolin-token', chance: 0.15 }],
    moves: ['「羅漢拳」', '「韋陀掌」', '「大力金剛指」', '「伏虎拳」'],
    members: [{ key: 'xuanjing', name: '玄淨', eng: 'Xuanjing', gender: 'male' }, { key: 'huiming', name: '慧明', eng: 'Huiming', gender: 'male' }],
  },
  {
    id: 'gumu', zone: 'w-xiake', name: '古墓派', force: 'yunv-xinjing', cat: 'sword', weapon: 'common/steel-sword', wear: ['common/cloth'],
    manual: 'sim/yunv-manual', bonusDrops: [{ item: 'w-xiake/gumu-token', chance: 0.15 }],
    moves: ['「玉女素心劍」', '「浪跡天涯」', '「花前月下」', '「清飲小酌」'],
    members: [{ key: 'qingshuang', name: '清霜', eng: 'Qingshuang', gender: 'female' }, { key: 'muyao', name: '暮遙', eng: 'Muyao', gender: 'female' }],
  },
  {
    id: 'xiaoyao', zone: 'w-xiake', name: '逍遙派', force: 'xiaowuxiang-gong', cat: 'unarmed', weapon: 'w-xiake/xiaoyao-jade-ring', wear: ['w-xiake/xiaoyao-cloud-robe'],
    extra: { dodge: 'lingbo-weibu' }, manual: 'w-xiake/xiaoyao-manual', bonusDrops: [{ item: 'w-xiake/xiaoyao-token', chance: 0.15 }],
    moves: ['「天山六陽掌」', '「天山折梅手」', '「陽歌鈞天」', '「白虹掌力」'],
    members: [{ key: 'suhe', name: '蘇鶴', eng: 'Suhe', gender: 'male' }, { key: 'liqing', name: '李青', eng: 'Liqing', gender: 'female' }],
  },
  {
    id: 'mingjiao', zone: 'w-xiake', name: '明教', force: 'jiuyang-shengong', cat: 'unarmed', weapon: 'w-xiake/mingjiao-bronze-token', wear: ['w-xiake/mingjiao-flame-robe'],
    extra: { parry: 'qiankun-danuoyi' }, manual: 'w-xiake/mingjiao-manual', bonusDrops: [{ item: 'w-xiake/mingjiao-token', chance: 0.15 }],
    moves: ['「聖火令武功」', '「寒冰綿掌」', '「七傷拳」', '「鷹爪擒拿手」'],
    members: [{ key: 'yinlie', name: '殷烈', eng: 'Yinlie', gender: 'male' }, { key: 'xiaozhao', name: '曉昭', eng: 'Xiaozhao', gender: 'female' }],
  },

  // ---------- 再戰江湖 ----------
  {
    id: 'huashan', zone: 'w-jianghu', name: '華山派', force: 'zixia-shengong', cat: 'sword', weapon: 'common/steel-sword', wear: ['common/cloth'],
    manual: 'w-jianghu/zixia-manual', bonusDrops: [{ item: 'w-jianghu/huashan-qi-token', chance: 0.15 }],
    moves: ['「有鳳來儀」', '「蒼松迎客」', '「白虹貫日」', '「金雁橫空」'],
    members: [{ key: 'yuehan', name: '岳寒', eng: 'Yuehan', gender: 'male' }, { key: 'ningshan', name: '寧珊', eng: 'Ningshan', gender: 'female' }],
  },
  {
    id: 'songshan', zone: 'w-jianghu', name: '嵩山派', force: 'hanbing-zhenqi', cat: 'sword', weapon: 'w-jianghu/songshan-frost-sword', wear: ['w-jianghu/songshan-taihao-garb'],
    manual: 'w-jianghu/songshan-manual', bonusDrops: [{ item: 'w-jianghu/songshan-token', chance: 0.15 }],
    moves: ['「天外玉龍」', '「千古人龍」', '「疊翠浮嵐」', '「萬岳朝宗」'],
    members: [{ key: 'zuojun', name: '左峻', eng: 'Zuojun', gender: 'male' }, { key: 'feibin', name: '費斌', eng: 'Feibin', gender: 'male' }],
  },
  {
    id: 'riyue', zone: 'w-jianghu', name: '日月神教', force: 'xixing-dafa', cat: 'sword', weapon: 'w-jianghu/riyue-shortsword', wear: ['w-jianghu/riyue-robe'],
    manual: 'w-jianghu/riyue-manual', bonusDrops: [{ item: 'w-jianghu/riyue-token', chance: 0.15 }],
    moves: ['「吸星掌」', '「天外飛仙」', '「日月同輝」', '「千秋萬載」'],
    members: [{ key: 'renying', name: '任鷹', eng: 'Renying', gender: 'male' }, { key: 'xiangqing', name: '向晴', eng: 'Xiangqing', gender: 'female' }],
  },

  // ---------- 苦境武林 ----------
  {
    id: 'sanren', zone: 'w-pili', name: '苦境散人', force: 'nazhen-shenjue', cat: 'sword', weapon: 'w-pili/sanren-sword', wear: ['w-pili/sanren-robe'],
    manual: 'w-pili/sanren-manual', bonusDrops: [{ item: 'w-pili/sanren-token', chance: 0.15 }],
    moves: ['「一劍封禪」', '「氣雙流」', '「歸元式」', '「雲遊劍」'],
    members: [{ key: 'qiuyu', name: '秋雨', eng: 'Qiuyu', gender: 'male' }, { key: 'yeqing', name: '青葉', eng: 'Qingye', gender: 'female' }],
  },
  {
    id: 'yidu', zone: 'w-pili', name: '異度魔界', force: 'zhuhuang-baodian', cat: 'blade', weapon: 'w-pili/yidu-blade', wear: ['w-pili/yidu-robe'],
    manual: 'w-pili/yidu-manual', bonusDrops: [{ item: 'w-pili/yidu-token', chance: 0.15 }],
    moves: ['「赤睛天火」', '「鬼刀斬」', '「魔焰滔天」', '「異度刀」'],
    members: [{ key: 'chiyan', name: '赤魘', eng: 'Chiyan', gender: 'male' }, { key: 'guiying', name: '鬼影', eng: 'Guiying', gender: 'female' }],
  },
  {
    id: 'rumen', zone: 'w-pili', name: '儒門', force: 'haotian-shengong', cat: 'sword', weapon: 'common/steel-sword', wear: ['common/robe'],
    manual: 'sim/haotian-manual', bonusDrops: [{ item: 'w-pili/rumen-token', chance: 0.15 }],
    moves: ['「浩然劍」', '「儒風」', '「昊天正氣」', '「春秋筆法」'],
    members: [{ key: 'wenshu', name: '溫書', eng: 'Wenshu', gender: 'male' }, { key: 'mingru', name: '明儒', eng: 'Mingru', gender: 'male' }],
  },
  {
    id: 'tianmo', zone: 'w-pili', name: '魔界', force: 'tianmo-xinfa', cat: 'unarmed', weapon: 'w-pili/tianmo-claw', wear: ['w-pili/tianmo-robe'],
    manual: 'w-pili/tianmo-manual', bonusDrops: [{ item: 'w-pili/tianmo-token', chance: 0.15 }],
    moves: ['「魔源心極」', '「天魔掌」', '「萬魔朝宗」', '「血魔爪」'],
    members: [{ key: 'xuemo', name: '血魔', eng: 'Xuemo', gender: 'male' }, { key: 'yinji', name: '陰姬夫人', eng: 'Yinji', gender: 'female' }],
  },
  {
    id: 'shenzu', zone: 'w-pili', name: '天外神族', force: 'jiuxie-yushen', cat: 'blade', weapon: 'w-pili/shenzu-blade', wear: ['w-pili/shenzu-armor'],
    manual: 'w-pili/shenzu-manual', bonusDrops: [{ item: 'w-pili/shenzu-token', chance: 0.15 }],
    moves: ['「計都破日斬」', '「斬狼焚地訣」', '「神威」', '「天都刀」'],
    members: [{ key: 'tianjiang', name: '天將', eng: 'Tianjiang', gender: 'male' }, { key: 'shenwei', name: '神衛', eng: 'Shenwei', gender: 'male' }],
  },

  // ---------- 金庸修真錄 ----------
  {
    id: 'wudang', zone: 'w-xiuzhen', name: '武當派', force: 'taiji-xinfa', cat: 'sword', weapon: 'common/steel-sword', wear: ['common/robe'],
    manual: 'w-xiuzhen/taiji-scroll', bonusDrops: [{ item: 'w-xiuzhen/wudang-token', chance: 0.15 }],
    moves: ['「太極劍」', '「三環套月」', '「大魁星」', '「燕子抄水」'],
    members: [{ key: 'songyuan', name: '宋遠山', eng: 'Songyuan', gender: 'male' }, { key: 'yinxiu', name: '殷秀', eng: 'Yinxiu', gender: 'female' }],
  },
  {
    id: 'quanzhen', zone: 'w-xiuzhen', name: '全真教', force: 'xiantian-gong', cat: 'sword', weapon: 'w-xiuzhen/quanzhen-tiangang-sword', wear: ['w-xiuzhen/quanzhen-gold-robe'],
    manual: 'w-xiuzhen/quanzhen-manual', bonusDrops: [{ item: 'w-xiuzhen/quanzhen-token', chance: 0.15 }],
    moves: ['「全真劍法」', '「天罡北斗陣」', '「同歸劍」', '「定陽針」'],
    members: [{ key: 'qiuzhen', name: '丘真', eng: 'Qiuzhen', gender: 'male' }, { key: 'wangling', name: '王翎', eng: 'Wangling', gender: 'female' }],
  },

  // ---------- 風雲城 ----------
  {
    id: 'tianxia', zone: 'w-fengyun', name: '天下會', force: 'sanfen-guiyuan', cat: 'unarmed', weapon: 'w-fengyun/tianxia-gauntlets', wear: ['w-fengyun/tianxia-robe'],
    manual: 'sim/sanfen-manual', bonusDrops: [{ item: 'w-fengyun/tianxia-token', chance: 0.15 }],
    moves: ['「三分歸元氣」', '「排雲掌」', '「風神腿」', '「天霜拳」'],
    members: [{ key: 'xiongba', name: '天霸', eng: 'Tianba', gender: 'male' }, { key: 'kongci', name: '慈心', eng: 'Cixin', gender: 'female' }],
  },

  // ---------- 萬王之王（坦格拉美亞） ----------
  {
    id: 'warrior', zone: 'w-kok', name: '戰士公會', force: 'battle-aura', cat: 'staff', weapon: 'common/steel-spear', wear: ['common/leather-armor', 'common/helmet'],
    manual: 'sim/aura-manual', bonusDrops: [{ item: 'w-kok/warrior-token', chance: 0.15 }],
    moves: ['「旋風斬」', '「重擊」', '「衝鋒」', '「破甲突刺」'],
    members: [{ key: 'garon', name: '加隆', eng: 'Garon', gender: 'male' }, { key: 'brenna', name: '布蕾娜', eng: 'Brenna', gender: 'female' }],
  },
  {
    id: 'arcane', zone: 'w-kok', name: '法師公會', force: 'arcane-meditation', cat: 'spells', weapon: 'w-kok/arcane-star-staff', wear: ['w-kok/arcane-robe'],
    manual: 'w-kok/arcane-manual', bonusDrops: [{ item: 'w-kok/arcane-token', chance: 0.15 }],
    moves: ['「火球術」', '「冰錐術」', '「魔法飛彈」', '「閃電鏈」'],
    members: [{ key: 'aldric', name: '艾德里克', eng: 'Aldric', gender: 'male' }, { key: 'mirabel', name: '米拉貝', eng: 'Mirabel', gender: 'female' }],
  },

  // ---------- 失落的國度 ----------
  {
    id: 'temple', zone: 'w-lost', name: '光明神殿', force: 'holy-prayer', cat: 'staff', weapon: 'w-lost/temple-cross', wear: ['w-lost/temple-robe'],
    manual: 'sim/prayer-manual', bonusDrops: [{ item: 'w-lost/temple-token', chance: 0.15 }],
    moves: ['「聖光打擊」', '「審判之錘」', '「驅邪」', '「神聖震擊」'],
    members: [{ key: 'lucien', name: '路西安', eng: 'Lucien', gender: 'male' }, { key: 'seraphine', name: '瑟菲娜', eng: 'Seraphine', gender: 'female' }],
  },
  {
    id: 'thieves', zone: 'w-lost', name: '盜賊公會', force: 'shadow-breath', cat: 'blade', weapon: 'w-lost/thieves-dagger', wear: ['w-lost/thieves-cloak'],
    manual: 'w-lost/thieves-manual', bonusDrops: [{ item: 'w-lost/thieves-token', chance: 0.15 }],
    moves: ['「背刺」', '「影襲」', '「割喉」', '「煙霧突擊」'],
    members: [{ key: 'vex', name: '維克斯', eng: 'Vex', gender: 'male' }, { key: 'nyx', name: '妮克絲', eng: 'Nyx', gender: 'female' }],
  },

  // ---------- 星團本土：王國的其他團體（只用基本功，招式寫在 moves） ----------
  { id: 'mercenary', zone: 'capital', zones: HOME, levels: [5, 90], name: '傭兵公會', cat: 'blade', weapon: 'common/iron-blade', wear: ['common/leather-armor'],
    moves: ['「破陣斬」', '「迴旋劈」', '「盾擊」', '「蠻牛衝撞」'], mem: [['巴洛克', 'm'], ['琳恩', 'f']] },
  { id: 'relic', zone: 'ruins', zones: HOME, levels: [10, 90], name: '遺跡獵人', cat: 'whip', weapon: 'common/leather-whip', wear: ['common/leather-armor', 'common/boots'],
    moves: ['「蛇行鞭」', '「纏索」', '「回身抽擊」', '「捲地鞭」'], mem: [['艾瑞絲', 'f'], ['托比', 'm']] },
  { id: 'drifter', zone: 'wilds', zones: HOME, levels: [5, 80], name: '星際流浪者', cat: 'unarmed', weapon: 'common/knuckles', wear: ['common/cloth', 'common/boots'],
    moves: ['「流星踢」', '「迴旋肘」', '「無重力拳」', '「彗尾掃」'], mem: [['卡蘭', 'm'], ['諾娃', 'f']] },
  { id: 'royalguard', zone: 'capital', zones: HOME, levels: [15, 100], name: '王國近衛軍', cat: 'staff', weapon: 'common/steel-spear', wear: ['common/knight-armor', 'common/helmet'],
    moves: ['「近衛突刺」', '「槍陣橫掃」', '「守城式」', '「破鋒」'], mem: [['雷歐', 'm'], ['薇拉', 'f']] },
  { id: 'mhschool', zone: 'hasuha', zones: HOME, levels: [10, 90], name: '機甲學院', cat: 'unarmed', weapon: 'common/knuckles', wear: ['common/leather-armor', 'common/gloves'],
    moves: ['「推進拳」', '「裝甲肘」', '「關節技」', '「噴射踢」'], mem: [['傑諾', 'm'], ['蜜拉', 'f']] },

  // ---------- 俠客古道：其他金庸門派 ----------
  { id: 'gaibang', zone: 'w-xiake', name: '丐幫', force: 'gaibang-force', cat: 'unarmed', weapon: 'w-xiake/gaibang-wristguards', wear: ['w-xiake/gaibang-shortgarb'],
    manual: 'w-xiake/gaibang-manual', bonusDrops: [{ item: 'w-xiake/gaibang-token', chance: 0.15 }],
    moves: ['「亢龍有悔」', '「見龍在田」', '「飛龍在天」', '「打狗棒法」'], mem: [['魯大有', 'm'], ['小青', 'f']] },
  { id: 'emei', zone: 'w-xiake', name: '峨嵋派', cat: 'sword', weapon: 'common/steel-sword', wear: ['common/robe'],
    moves: ['「金頂綿掌」', '「峨嵋劍法」', '「佛光普照」', '「截手九式」'], mem: [['靜玄', 'f'], ['丁敏', 'f']] },
  { id: 'kongtong', zone: 'w-xiake', name: '崆峒派', cat: 'unarmed', weapon: 'common/knuckles', wear: ['common/cloth'],
    moves: ['「七傷拳」', '「崆峒伏虎」', '「金剛拳」', '「傷心拳」'], mem: [['唐文', 'm'], ['宗維', 'm']] },
  { id: 'taohua', zone: 'w-xiake', name: '桃花島', force: 'jiuyin-zhenjing', cat: 'sword', weapon: 'w-xiake/taohua-falling-sword', wear: ['w-xiake/taohua-island-robe'],
    manual: 'w-xiake/taohua-manual', bonusDrops: [{ item: 'w-xiake/taohua-token', chance: 0.15 }],
    moves: ['「落英神劍」', '「玉簫劍法」', '「彈指神通」', '「碧海潮生」'], mem: [['陸冠', 'm'], ['程瑤', 'f']] },
  { id: 'baituo', zone: 'w-xiake', name: '白駝山', force: 'nilian-jiuyin', cat: 'staff', weapon: 'common/quarterstaff', wear: ['common/cloth'],
    manual: 'w-xiake/reversed-jiuyin', moves: ['「蛤蟆功」', '「靈蛇杖法」', '「神駝雪山掌」', '「逆轉經脈」'], mem: [['歐陽燁', 'm'], ['白駝女', 'f']] },
  { id: 'xingxiu', zone: 'w-xiake', name: '星宿派', force: 'huagong-dafa', cat: 'unarmed', weapon: 'common/knuckles', wear: ['common/cloth'],
    manual: 'w-xiake/huagong-manual', moves: ['「抽髓掌」', '「腐屍毒」', '「三陰蜈蚣爪」', '「煉心彈」'], mem: [['摘星子', 'm'], ['紫兒', 'f']] },
  { id: 'shenlong', zone: 'w-xiake', name: '神龍教', cat: 'unarmed', weapon: 'common/knuckles', wear: ['common/cloth'],
    moves: ['「英雄三招」', '「美人三招」', '「神龍擺尾」', '「化骨綿掌」'], mem: [['許雪娘', 'm'], ['方綺', 'f']] },
  { id: 'lingjiu', zone: 'w-xiake', name: '靈鷲宮', force: 'lingjiu-force', cat: 'unarmed', weapon: 'w-xiake/lingjiu-cold-ring', wear: ['w-xiake/lingjiu-palace-robe'],
    manual: 'w-xiake/lingjiu-manual', bonusDrops: [{ item: 'w-xiake/lingjiu-token', chance: 0.15 }],
    moves: ['「天山折梅手」', '「天山六陽掌」', '「生死符」', '「八荒六合」'], mem: [['梅霜', 'f'], ['竹劍', 'f']] },
  { id: 'wudu', zone: 'w-xiake', name: '五毒教', force: 'wudu-force', cat: 'whip', weapon: 'w-xiake/wudu-scorpion-whip', wear: ['w-xiake/wudu-sect-robe'],
    manual: 'w-xiake/wudu-manual', bonusDrops: [{ item: 'w-xiake/wudu-token', chance: 0.15 }],
    moves: ['「千蛛萬毒手」', '「金蛇鞭」', '「蝕骨針」', '「五毒神掌」'], mem: [['藍鳳', 'f'], ['岑其', 'm']] },
  { id: 'dali', zone: 'w-xiake', name: '大理段氏', cat: 'unarmed', weapon: 'common/knuckles', wear: ['common/robe'],
    moves: ['「一陽指」', '「六脈神劍」', '「少商劍」', '「中衝劍」'], mem: [['段慶', 'm'], ['木婉兒', 'f']] },
  { id: 'xueshan', zone: 'w-xiake', name: '雪山派', cat: 'sword', weapon: 'common/iron-sword', wear: ['common/leather-armor'],
    moves: ['「雪山劍法」', '「老枝橫斜」', '「雪泥鴻爪」', '「梅雪爭春」'], mem: [['白萬', 'm'], ['花萬紫', 'f']] },

  // ---------- 再戰江湖：五嶽與青城 ----------
  { id: 'hengshan', zone: 'w-jianghu', name: '衡山派', force: 'hengshan-force', cat: 'sword', weapon: 'w-jianghu/hengshan-qin-sword', wear: ['w-jianghu/hengshan-green-robe'],
    manual: 'w-jianghu/hengshan-manual', bonusDrops: [{ item: 'w-jianghu/hengshan-token', chance: 0.15 }],
    moves: ['「百變千幻衡山雲霧十三式」', '「一劍落九雁」', '「泉鳴芙蓉」', '「鶴翔紫蓋」'], mem: [['向大年', 'm'], ['曲非煙', 'f']] },
  { id: 'hengshan2', zone: 'w-jianghu', name: '恆山派', force: 'hengshan2-force', cat: 'sword', weapon: 'w-jianghu/hengshan2-sword', wear: ['w-jianghu/hengshan2-robe'],
    manual: 'w-jianghu/hengshan2-manual', bonusDrops: [{ item: 'w-jianghu/hengshan2-token', chance: 0.15 }],
    moves: ['「恆山劍法」', '「萬花劍」', '「金針渡劫」', '「天紳倒懸」'], mem: [['儀和', 'f'], ['儀清', 'f']] },
  { id: 'taishan', zone: 'w-jianghu', name: '泰山派', force: 'taishan-force', cat: 'sword', weapon: 'w-jianghu/taishan-daizong-sword', wear: ['w-jianghu/taishan-jade-robe'],
    manual: 'w-jianghu/taishan-manual', bonusDrops: [{ item: 'w-jianghu/taishan-token', chance: 0.15 }],
    moves: ['「岱宗如何」', '「泰山十八盤」', '「快活三」', '「七星落長空」'], mem: [['天乙', 'm'], ['遲百城', 'm']] },
  { id: 'qingcheng', zone: 'w-jianghu', name: '青城派', force: 'qingcheng-force', cat: 'sword', weapon: 'w-jianghu/qingcheng-sword', wear: ['w-jianghu/qingcheng-robe'],
    manual: 'w-jianghu/qingcheng-manual', bonusDrops: [{ item: 'w-jianghu/qingcheng-token', chance: 0.15 }],
    moves: ['「松風劍法」', '「摧心掌」', '「青城鬼影」', '「三峽十八彎」'], mem: [['于人豪', 'm'], ['羅人英', 'm']] },

  // ---------- 苦境武林：其他流派 ----------
  { id: 'fomen', zone: 'w-pili', name: '佛門', force: 'fomen-force', cat: 'unarmed', weapon: 'w-pili/fomen-beads', wear: ['w-pili/fomen-kasaya'],
    manual: 'w-pili/fomen-manual', bonusDrops: [{ item: 'w-pili/fomen-token', chance: 0.15 }],
    moves: ['「大慈大悲掌」', '「菩提印」', '「卍字佛印」', '「佛心禪定」'], mem: [['了悟', 'm'], ['明心', 'm']] },
  { id: 'xuanzong', zone: 'w-pili', name: '玄宗', force: 'xuanzong-force', cat: 'sword', weapon: 'w-pili/xuanzong-sixstring-sword', wear: ['w-pili/xuanzong-white-robe'],
    manual: 'w-pili/xuanzong-manual', bonusDrops: [{ item: 'w-pili/xuanzong-token', chance: 0.15 }],
    moves: ['「太極八卦陣」', '「道玄劍」', '「兩儀劍式」', '「六絃劍氣」'], mem: [['紫玄', 'm'], ['青絃', 'f']] },
  { id: 'daozong', zone: 'w-pili', name: '刀宗', force: 'daozong-force', cat: 'blade', weapon: 'w-pili/daozong-blade', wear: ['w-pili/daozong-garb'],
    manual: 'w-pili/daozong-manual', bonusDrops: [{ item: 'w-pili/daozong-token', chance: 0.15 }],
    moves: ['「千刃斬」', '「刀狂劍痴」', '「斷水流」', '「無鋒刀」'], mem: [['寒鋒', 'm'], ['刃姬', 'f']] },

  // ---------- 金庸修真錄：仙門 ----------
  { id: 'shushan', zone: 'w-xiuzhen', name: '蜀山派', force: 'shushan-force', cat: 'sword', weapon: 'w-xiuzhen/shushan-immortal-sword', wear: ['w-xiuzhen/shushan-robe'],
    manual: 'w-xiuzhen/shushan-manual', bonusDrops: [{ item: 'w-xiuzhen/shushan-token', chance: 0.15 }],
    moves: ['「萬劍訣」', '「天劍」', '「御劍伏魔」', '「劍掃八荒」'], mem: [['逍遙生', 'm'], ['靈兒', 'f']] },
  { id: 'penglai', zone: 'w-xiuzhen', name: '蓬萊仙島', force: 'penglai-force', cat: 'sword', weapon: 'w-xiuzhen/penglai-fairy-sword', wear: ['w-xiuzhen/penglai-feather-robe'],
    manual: 'w-xiuzhen/penglai-manual', bonusDrops: [{ item: 'w-xiuzhen/penglai-token', chance: 0.15 }],
    moves: ['「醉仙望月步」', '「陰陽十二天」', '「醉臥沙場」', '「仙風雲體」'], mem: [['酒小仙', 'm'], ['書小仙', 'f']] },

  // ---------- 風雲城 ----------
  { id: 'wushuang', zone: 'w-fengyun', name: '無雙城', force: 'wushuang-force', cat: 'sword', weapon: 'w-fengyun/wushuang-sword', wear: ['w-fengyun/wushuang-battle-robe'],
    manual: 'w-fengyun/wushuang-manual', bonusDrops: [{ item: 'w-fengyun/wushuang-token', chance: 0.15 }],
    moves: ['「無雙劍法」', '「傾城之戀」', '「劍二十三」', '「無雙無對」'], mem: [['鳴風', 'm'], ['明月', 'f']] },

  // ---------- 異想世界 ----------
  { id: 'tianjian', zone: 'w-dream', name: '天劍派', force: 'tianjian-force', cat: 'sword', weapon: 'w-dream/tianjian-sword', wear: ['w-dream/tianjian-robe'],
    manual: 'w-dream/tianjian-manual', bonusDrops: [{ item: 'w-dream/tianjian-token', chance: 0.15 }],
    moves: ['「以心御劍」', '「天劍式」', '「劍心通明」', '「流光一閃」'], mem: [['雲飛', 'm'], ['雪晴', 'f']] },
  { id: 'yufa', zone: 'w-dream', name: '御法宗', force: 'yufa-force', cat: 'spells', weapon: 'w-dream/yufa-sword', wear: ['w-dream/yufa-robe'],
    manual: 'w-dream/yufa-manual', bonusDrops: [{ item: 'w-dream/yufa-token', chance: 0.15 }],
    moves: ['「五雷符」', '「封魔印」', '「太乙神火」', '「天罡咒」'], mem: [['張小符', 'm'], ['晴子', 'f']] },
  { id: 'huangji', zone: 'w-dream', name: '皇極門', force: 'huangji-force', cat: 'unarmed', weapon: 'w-dream/huangji-gauntlets', wear: ['w-dream/huangji-robe'],
    extra: { unarmed: 'huangji-fist', parry: 'huangji-fist' }, manual: 'w-dream/huangji-manual', bonusDrops: [{ item: 'w-dream/huangji-token', chance: 0.15 }],
    mem: [['龍青川', 'm'], ['鳳鳴', 'f']] },

  // ---------- 東方故事 ----------
  { id: 'xueting', zone: 'w-eastern', name: '雪亭鏢局', force: 'xueting-force', cat: 'blade', weapon: 'w-eastern/xueting-blade', wear: ['w-eastern/xueting-garb'],
    manual: 'w-eastern/xueting-manual', bonusDrops: [{ item: 'w-eastern/xueting-token', chance: 0.15 }],
    moves: ['「八方刀」', '「鏢旗斬」', '「雪亭三疊」', '「趟子手」'], mem: [['林大鏢頭', 'm'], ['小雪', 'f']] },
  { id: 'tianchao', zone: 'w-eastern', name: '天朝禁衛', force: 'tianchao-force', cat: 'staff', weapon: 'w-eastern/tianchao-spear', wear: ['w-eastern/tianchao-armor'],
    manual: 'w-eastern/tianchao-manual', bonusDrops: [{ item: 'w-eastern/tianchao-token', chance: 0.15 }],
    moves: ['「禁衛槍」', '「龍騰式」', '「金甲突刺」', '「護駕橫掃」'], mem: [['趙統領', 'm'], ['錢校尉', 'm']] },

  // ---------- 新增 11 個門派的模擬玩家（封山、白象、江津、俠客全真、金獅、牧師、盜賊、
  //            失落戰士、失落騎士、失落法師、金庸少林）：合計 65 派、130 名 ----------
  { id: 'fengshan', zone: 'w-eastern', name: '封山派', force: 'fengshan-force', cat: 'sword', weapon: 'w-eastern/fengshan-sword', wear: ['w-eastern/fengshan-robe'],
    manual: 'w-eastern/fengshan-manual', bonusDrops: [{ item: 'w-eastern/fengshan-token', chance: 0.15 }],
    moves: ['「封山劍法」', '「玄蘇劍氣」', '「松濤不絕」', '「封山鎖雲」'], mem: [['柳明', 'm'], ['林遠', 'm']] },
  { id: 'baixiang', zone: 'w-eastern', name: '白象寺', force: 'baixiang-force', cat: 'unarmed', weapon: 'w-eastern/baixiang-beads', wear: ['w-eastern/baixiang-kasaya'],
    manual: 'w-eastern/baixiang-manual', bonusDrops: [{ item: 'w-eastern/baixiang-token', chance: 0.15 }],
    moves: ['「白象點頭」', '「佛光掌」', '「象鼻捲雲」', '「白象推山」'], mem: [['無相子', 'm'], ['無我', 'm']] },
  { id: 'jiangjin', zone: 'w-dream', name: '江津武館', force: 'yongchun-force', cat: 'unarmed', weapon: 'w-dream/jiangjin-gloves', wear: ['w-dream/jiangjin-uniform'],
    manual: 'w-dream/jiangjin-manual', bonusDrops: [{ item: 'w-dream/jiangjin-token', chance: 0.15 }],
    moves: ['「攤手」', '「膀手」', '「日字衝拳」', '「黐手連環」'], mem: [['梁小虎', 'm'], ['陳九', 'm']] },
  { id: 'xiake-quanzhen', zone: 'w-xiake', name: '全真教', force: 'xiantian-gong', cat: 'sword', weapon: 'w-xiake/xiake-quanzhen-star-sword', wear: ['w-xiake/xiake-quanzhen-purple-robe'],
    manual: 'w-xiake/xiake-quanzhen-manual', bonusDrops: [{ item: 'w-xiake/xiake-quanzhen-token', chance: 0.15 }],
    moves: ['「天罡北斗劍」', '「同歸劍」', '「定陽針」', '「全真劍法」'], mem: [['尹志平', 'm'], ['趙志敬', 'm']] },
  { id: 'jinshi', zone: 'w-fengyun', name: '金獅鏢局', force: 'jinshi-force', cat: 'blade', weapon: 'w-fengyun/jinshi-blade', wear: ['w-fengyun/jinshi-garb'],
    manual: 'w-fengyun/jinshi-manual', bonusDrops: [{ item: 'w-fengyun/jinshi-token', chance: 0.15 }],
    moves: ['「獅吼刀」', '「金獅擺尾」', '「鏢旗斬」', '「厚背劈山」'], mem: [['石勇', 'm'], ['金彪', 'm']] },
  { id: 'zhonghua', zone: 'w-fengyun', name: '中華閣', force: 'zhonghua-force', cat: 'sword', weapon: 'w-fengyun/zhonghua-sword', wear: ['w-fengyun/zhonghua-robe'],
    manual: 'w-fengyun/zhonghua-manual', bonusDrops: [{ item: 'w-fengyun/zhonghua-token', chance: 0.15 }],
    moves: ['「萬劍歸宗」', '「莫名劍法」', '「無名劍氣」', '「萬流歸海」'], mem: [['岑墨', 'm'], ['晏清', 'f']] },
  { id: 'wushen', zone: 'w-fengyun', name: '無神絕宮', force: 'bumie-jinshen', cat: 'unarmed', weapon: 'w-fengyun/wushen-war-gauntlets', wear: ['w-fengyun/wushen-heavy-armor'],
    manual: 'w-fengyun/wushen-golden-manual', bonusDrops: [{ item: 'w-fengyun/wushen-palace-token', chance: 0.15 }],
    moves: ['「無神絕功」', '「殺拳」', '「無神崩天」', '「絕心一劍」'], mem: [['屠鋒', 'm'], ['厲雪', 'f']] },
  { id: 'tianmen', zone: 'w-fengyun', name: '天門', force: 'shengxin-jue', cat: 'sword', weapon: 'w-fengyun/tianmen-star-sword', wear: ['w-fengyun/tianmen-star-robe'],
    manual: 'w-fengyun/tianmen-sacred-manual', bonusDrops: [{ item: 'w-fengyun/tianmen-star-token', chance: 0.15 }],
    moves: ['「天極劍法」', '「地極劍氣」', '「天極滅世」', '「破軍七殺」'], mem: [['星衡', 'm'], ['玄霜', 'f']] },
  { id: 'priest', zone: 'w-kok', name: '牧師公會', force: 'priest-force', cat: 'staff', weapon: 'w-kok/priest-staff', wear: ['w-kok/priest-robe'],
    manual: 'w-kok/priest-manual', bonusDrops: [{ item: 'w-kok/priest-token', chance: 0.15 }],
    moves: ['「聖光祝禱」', '「治癒之手」', '「神聖震擊」', '「驅邪審判」'], mem: [['明維斯特', 'm'], ['愛凡斯', 'f']] },
  { id: 'kok-thieves', zone: 'w-kok', name: '盜賊公會', force: 'shadow-breath', cat: 'blade', weapon: 'w-kok/kok-thieves-dagger', wear: ['w-kok/kok-thieves-garb'],
    manual: 'w-kok/kok-thieves-manual', bonusDrops: [{ item: 'w-kok/kok-thieves-token', chance: 0.15 }],
    moves: ['「夜梟撲擊」', '「無聲割喉」', '「暗巷背刺」', '「影遁」'], mem: [['影手', 'm'], ['黑貓', 'f']] },
  { id: 'lost-warrior', zone: 'w-lost', name: '戰士公會', force: 'battle-aura', cat: 'blade', weapon: 'w-lost/lost-warrior-axe', wear: ['w-lost/lost-warrior-armor'],
    manual: 'w-lost/lost-warrior-manual', bonusDrops: [{ item: 'w-lost/lost-warrior-token', chance: 0.15 }],
    moves: ['「旋風巨斧」', '「破甲重斬」', '「狂戰怒吼」', '「裂地劈」'], mem: [['巴爾', 'm'], ['泰格', 'm']] },
  { id: 'lost-knight', zone: 'w-lost', name: '騎士公會', force: 'lost-knight-force', cat: 'sword', weapon: 'w-lost/lost-knight-sword', wear: ['w-lost/lost-knight-armor'],
    manual: 'w-lost/lost-knight-manual', bonusDrops: [{ item: 'w-lost/lost-knight-token', chance: 0.15 }],
    moves: ['「騎士誓約斬」', '「聖盾反擊」', '「長劍突刺」', '「守護十字」'], mem: [['加文', 'm'], ['雷恩', 'm']] },
  { id: 'lost-arcane', zone: 'w-lost', name: '法師公會', force: 'arcane-meditation', cat: 'spells', weapon: 'w-lost/lost-arcane-staff', wear: ['w-lost/lost-arcane-robe'],
    manual: 'w-lost/lost-arcane-manual', bonusDrops: [{ item: 'w-lost/lost-arcane-token', chance: 0.15 }],
    moves: ['「奧術飛彈」', '「冰霜新星」', '「秘法洪流」', '「失落咒印」'], mem: [['索丹', 'm'], ['米娜', 'f']] },
  { id: 'xiuzhen-shaolin', zone: 'w-xiuzhen', name: '少林派', force: 'yijin-jing', cat: 'unarmed', weapon: 'w-xiuzhen/xiuzhen-shaolin-knuckles', wear: ['w-xiuzhen/xiuzhen-shaolin-kasaya'],
    manual: 'w-xiuzhen/xiuzhen-shaolin-manual', bonusDrops: [{ item: 'w-xiuzhen/xiuzhen-shaolin-token', chance: 0.15 }],
    moves: ['「易筋金剛指」', '「羅漢伏魔拳」', '「洗髓樁功」', '「少林長拳」'], mem: [['澄空', 'm'], ['澄明', 'm']] },
];

// 新的內功秘笈（沒有固定出處，由模擬玩家掉落）
// ---------- 78 門派擴充：新增 15 個門派的模擬玩家＋星際賞金獵人團（共 +16 團） ----------
SIM_SECTS.push(...EXTRA_SIM_SECTS);
for (const s of EXTRA_SIM_SECTS) if (s.zone === 'capital') { s.zones = HOME; s.levels = [5, 100]; }
// 《凡人修仙傳・人界篇》54 位模擬玩家（19 派）：加總後 222 位。
SIM_SECTS.push(...FANREN_SIM_SECTS);

// 7 個原本只有模擬玩家的門派轉正：改用正式門派的內功、兵器、防裝、秘笈與信物掉落（SIM_GEAR 已存在）。
const CONVERTED_SIM_INFO = {
  emei: 'emei-force', kongtong: 'kongtong-force', baituo: 'nilian-jiuyin', xingxiu: 'huagong-dafa',
  shenlong: 'shenlong-force', dali: 'dali-force', xueshan: 'xueshan-force',
};
for (const [id, force] of Object.entries(CONVERTED_SIM_INFO)) {
  const s = SIM_SECTS.find((x) => x.id === id);
  if (!s) continue;
  s.force = force;
  s.weapon = `w-xiake/${id}-weapon`;
  s.wear = [`w-xiake/${id}-robe`];
  s.manual = `w-xiake/${id}-manual`;
  s.bonusDrops = [{ item: `w-xiake/${id}-token`, chance: 0.15 }];
}

const MANUALS = {
  'luohan-manual': ['《羅漢伏魔神功》秘本', ['luohan manual', 'book', '羅漢伏魔神功'], 'luohan-fumo', '少林寺羅漢堂代代相傳的行氣經脈圖，與俠客島十八泥人身上的圖形如出一轍。'],
  'yunv-manual': ['《玉女心經》抄本', ['yunv manual', 'book', '玉女心經'], 'yunv-xinjing', '古墓派的內功心經，開篇便是「十二少、十二多」的養生正訣，字跡清麗。'],
  'xixing-manual': ['《吸星大法》殘譜', ['xixing manual', 'book', '吸星大法'], 'xixing-dafa', '刻在鐵板上的吸星大法拓本，首句寫著「當今之世，吸星大法……」，後頭幾行卻被人刮掉了。'],
  'nazhen-manual': ['《納真神訣》', ['nazhen manual', 'book', '納真神訣'], 'nazhen-shenjue', '苦境江湖流傳最廣的回內心法，紙張早被前人翻得起毛，邊上寫滿各家的心得。'],
  'haotian-manual': ['《昊天神功》', ['haotian manual', 'book', '昊天神功'], 'haotian-shengong', '儒門的內功典籍，每一頁都端端正正，像是一筆一劃抄寫給後輩的課本。'],
  'tianmo-manual': ['《天魔心法》', ['tianmo manual', 'book', '天魔心法'], 'tianmo-xinfa', '以魔血書寫的心法，翻開時一股陰冷的魔氣撲面而來。'],
  'jiuxie-manual': ['《九邪御神訣》', ['jiuxie manual', 'book', '九邪御神訣'], 'jiuxie-yushen', '天外神族的禁術心訣，金箔上的字句會隨著讀者的呼吸忽明忽暗。'],
  'sanfen-manual': ['《三分歸元氣》', ['sanfen manual', 'book', '三分歸元氣'], 'sanfen-guiyuan', '天下會內堂流出的心法抄本，扉頁蓋著一枚「天下」朱印。'],
  'aura-manual': ['《戰士鬥氣》手冊', ['aura manual', 'book', '戰士鬥氣'], 'battle-aura', '戰士公會發給新進成員的訓練手冊，頁角沾著汗漬與血跡。'],
  'arcane-manual': ['《奧術冥想》筆記', ['arcane manual', 'book', '奧術冥想'], 'arcane-meditation', '法師學徒的冥想筆記，空白處畫滿了練習用的魔法陣。'],
  'prayer-manual': ['《聖光禱言》', ['prayer manual', 'book', '聖光禱言'], 'holy-prayer', '光明神殿的小本禱文，燙金的封面已經被手指磨得發亮。'],
  'shadow-manual': ['《暗影吐納》', ['shadow manual', 'book', '暗影吐納'], 'shadow-breath', '一張摺得很小的羊皮紙，字寫得極細，要湊到燭火邊才看得清楚。'],
};

const CAT_NOUN = { sword: '$w', blade: '$w', spells: '$w', unarmed: '雙掌' };

function attackMsgs(sect) {
  if (!sect.moves) return null;
  const w = CAT_NOUN[sect.cat] || '$w';
  const [a, b, c, d] = sect.moves;
  return [
    `$N使出${sect.name}的${a}，${w}直取$n的$l！`,
    `$N身形一晃，一招${b}，攻向$n的$l。`,
    `$N運起${sect.name}內功，${c}${w === '雙掌' ? '掌風' : '$w'}掃向$n的$l！`,
    `$N腳下一錯，${d}打向$n的$l。`,
  ];
}

function buildZone() {
  const npcs = {};
  const items = {};
  for (const [key, [name, ids, skill, desc]] of Object.entries(MANUALS)) {
    items[key] = { name, ids, unit: '冊', type: 'book', book: { skill, max: 140 }, value: 9000, weight: 1, desc };
  }
  for (const s of SIM_SECTS) {
    const special = { ...(s.force ? { [s.force]: 10 } : {}), ...Object.fromEntries(Object.values(s.extra || {}).map((sp) => [sp, 10])) };
    const enable = { ...(s.force ? { force: s.force } : {}), ...(s.extra || {}) };
    for (const m of s.members) {
      npcs[`${s.id}-${m.key}`] = {
        name: m.name,
        title: `〔模擬玩家〕${s.name}弟子`,
        ids: [m.eng.toLowerCase(), m.name, `${m.eng.toLowerCase()} sim`, 'sim', '模擬玩家'],
        desc: `一位${s.name}的${m.gender === 'female' ? '女' : ''}弟子，正在這一帶四處找對手練功，身上的兵器與行囊看得出走過不少路。${SIM_NOTE}`,
        gender: m.gender,
        level: 10,
        skills: { force: 10, dodge: 10, parry: 10, [s.cat]: 10, ...special },
        enable,
        weapon: s.weapon,
        // 第二人（若 SIM_GEAR 有配裝）穿 wear2，第一人與沒有配裝的團體照原本 wear。
        wear: (s.wear2 && s.members.indexOf(m) === 1 ? s.wear2 : s.wear) || [],
        attackMsgs: attackMsgs(s),
        drops: [
          ...(s.manual ? [{ item: s.manual, chance: 0.2 }] : []),
          ...(s.bonusDrops || []),
          { item: 'common/salve', chance: 0.4 },
          { item: 'common/neili-pill', chance: 0.25 },
          { item: 'common/dry-ration', chance: 0.3 },
        ],
        flags: ['sim'],
        sim: { sect: s.id, member: m.key },
      };
    }
  }
  return { id: 'sim', name: '模擬玩家', npcs, items, rooms: {} };
}

// 簡寫的成員（mem）展開成 members：英文代號用門派代號加編號
for (const s of SIM_SECTS) {
  if (s.mem) s.members = s.mem.map(([name, g], i) => ({ key: `m${i + 1}`, name, eng: `${s.id}${i + 1}`, gender: g === 'f' ? 'female' : 'male' }));
}

// 65 個模擬玩家團體各配 2 雙護手、2 雙靴與 1 件配飾：第一人穿甲、第二人穿乙，兩人都帶配飾；
// 原本若穿過同槽的舊裝備（例如 common/boots、common/gloves）會被新裝備取代，避免同槽重複。
for (const s of SIM_SECTS) {
  const g = SIM_GEAR[s.id];
  if (!g) continue;
  const keep = (s.wear || []).filter((id) => !g.replace.includes(id));
  s.wear = [...keep, g.hands[0], g.boots[0], g.accessory];
  s.wear2 = [...keep, g.hands[1], g.boots[1], g.accessory];
}

export default buildZone();

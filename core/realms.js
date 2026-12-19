// 修真境界表與門派資料（entity 與各 daemon 共用）。
// 星團四派與九個異界原有的九派寫在這裡；各異界新增的 40 個當地門派在 content/sects.js，
// 由這裡合併進 FAMILIES／SCHOOLS，讓所有 daemon 看到的都是同一份 53 派資料。

import { SECT_FAMILIES, SECT_SCHOOLS } from './content/sects.js';
import { FANREN_REALMS, FANREN_LADDER, FANREN_LEVEL_CAP, fanrenRealmOf, fanrenStageOf, fanrenSubStage, fanrenRealmGap, fanrenLevelGap } from './fanren-realms.js';
import { FANREN_SECT_FAMILIES } from './content/fanren-sects.js';

// 門派規模較大的四個世界：每個世界可多拜一個師門（最多同時兩位師父）；其他區域仍只收一位。
// 星團與其餘異界維持一位；總上限 = 11 個區域的基本名額 + 4 個加拜名額 = 15 門師門。
export const EXTRA_SECT_WORLDS = Object.freeze(['苦境武林', '俠客古道', '風雲城', '凡人修仙・人界篇']);
export const SECT_SLOTS_PER_REGION = 2;
export const sectLimit = (region) => (EXTRA_SECT_WORLDS.includes(region) ? SECT_SLOTS_PER_REGION : 1);
export const SECT_TOTAL_SLOTS = 11 + EXTRA_SECT_WORLDS.length;

// attrBonus：所有屬性（膂力、悟性、根骨、身法、福緣）的有效值加成；basicBonus：所有基本功的有效等級加成；
// mult：技能上限的境界倍率（與 basicBonus 相同數字，1 + basicBonus）。
// 有效屬性只算玩家，NPC 維持原本以 level 為準的平衡；attrs 仍存基礎值，加成由境界即時計算。
export const REALMS = [
  { id: 'mortal', name: '凡人', exp: 0, neili: 0, hp: 0, jing: 0, mult: 1.0, attrBonus: 0, basicBonus: 0, minLevel: 1, entryLevel: 1 },
  { id: 'lianqi', name: '練氣', exp: 1000, neili: 100, hp: 40, jing: 20, mult: 1.1, attrBonus: 0.2, basicBonus: 0.1, minLevel: 1, entryLevel: 1 },
  { id: 'zhuji', name: '築基', exp: 10000, neili: 300, hp: 120, jing: 60, mult: 1.15, attrBonus: 0.3, basicBonus: 0.15, item: 'zhuji', minLevel: 229, entryLevel: 230 },
  { id: 'jindan', name: '金丹', exp: 60000, neili: 600, hp: 300, jing: 120, mult: 1.25, attrBonus: 0.5, basicBonus: 0.25, item: 'jindan', trial: 'common/thunder-spirit', minLevel: 458, entryLevel: 459 },
  { id: 'yuanying', name: '元嬰', exp: 250000, neili: 1200, hp: 600, jing: 250, mult: 1.35, attrBonus: 0.7, basicBonus: 0.35, item: 'yuanying', trial: 'common/heart-demon', minLevel: 665, entryLevel: 666 },
  { id: 'huashen', name: '化神', exp: 1000000, neili: 2400, hp: 1200, jing: 500, mult: 1.45, attrBonus: 0.9, basicBonus: 0.45, item: 'huashen', trial: 'common/star-tribulation', minLevel: 986, entryLevel: 987 },
  // 459 級重構：化神之上再開三階（煉虛／合體／大乘），原始 exp 曲線 cbrt(exp*10+1000) 的
  // 參考頂點 L459 約為 exp 9,670,257；境界倍率仍作用在技能上限與有效屬性上。
  // 突破材料與天劫沿用既有「彗星核晶」與「星劫」，避免在這一階新增不可取得的物品或怪物。
  { id: 'lianxu', name: '煉虛', exp: 2500000, neili: 4800, hp: 2400, jing: 1000, mult: 1.55, attrBonus: 1.1, basicBonus: 0.55, item: 'huashen', trial: 'common/star-tribulation', minLevel: 1110, entryLevel: 1111 },
  { id: 'heti', name: '合體', exp: 5000000, neili: 9600, hp: 4800, jing: 2000, mult: 1.65, attrBonus: 1.3, basicBonus: 0.65, item: 'huashen', trial: 'common/star-tribulation', minLevel: 1368, entryLevel: 1369 },
  { id: 'daxing', name: '大乘', exp: 9000000, neili: 19200, hp: 9600, jing: 4000, mult: 1.8, attrBonus: 1.6, basicBonus: 0.8, item: 'huashen', trial: 'common/star-tribulation', minLevel: 1687, entryLevel: 1688 },
];

export const FAMILIES = {
  knight: {
    name: '格利斯騎士團', world: '星團', force: 'knight-force',
    ranks: ['見習騎士', '騎士', '上級騎士', '天位騎士', '聖騎士', '劍聖候補'],
    home: 'capital/knight-hall',
  },
  mage: {
    name: '王立魔導院', world: '星團', force: 'mage-force',
    ranks: ['魔導學徒', '魔導士', '上級魔導士', '大魔導', '魔導賢者', '魔導聖'],
    home: 'capital/mage-tower',
  },
  taiyi: {
    name: '太一宗', world: '星團', force: 'taiyi-force',
    ranks: ['外門弟子', '練氣士', '築基修士', '金丹真人', '元嬰真君', '化神尊者'],
    home: 'mountains/taiyi-hall',
  },
  liuyun: {
    name: '流雲門', world: '星團', force: 'liuyun-force',
    ranks: ['流雲門下', '少俠', '大俠', '一派宗師', '武林名宿', '武道傳說'],
    home: 'mountains/liuyun-hall',
  },
  // ---------- 九個異界原有的入門門派（每個異界至少一個可拜師的當地門派） ----------
  fengshan: {
    name: '封山劍派', world: '東方故事', force: 'fengshan-force',
    ranks: ['劍童', '外門弟子', '內門弟子', '真傳弟子', '劍廬長老', '封山掌門'],
    home: 'w-eastern/east-temple',
  },
  yufa: {
    name: '御法宗', world: '異想世界', force: 'yufa-force',
    ranks: ['道童', '外門術士', '內門法師', '真傳弟子', '御法長老', '御法宗主'],
    home: 'w-dream/clock-tower',
  },
  huashan: {
    name: '華山派', world: '再戰江湖', force: 'zixia-shengong',
    ranks: ['華山弟子', '外門弟子', '內門弟子', '真傳弟子', '華山長老', '華山掌門'],
    home: 'w-jianghu/zhengqi-hall',
  },
  gumu: {
    name: '古墓派', world: '俠客古道', force: 'yunv-xinjing',
    ranks: ['古墓弟子', '外門弟子', '內門弟子', '真傳弟子', '古墓長老', '古墓掌門'],
    home: 'w-xiake/tomb-hall',
  },
  tianxia: {
    name: '天下會', world: '風雲城', force: 'sanfen-guiyuan', alignment: '反派',
    ranks: ['天下會眾', '堂主', '香主', '護法', '副幫主', '幫主'],
    home: 'w-fengyun/entry',
  },
  warrior: {
    name: '戰士公會', world: '坦格拉美亞', force: 'battle-aura',
    ranks: ['見習戰士', '戰士', '精英戰士', '公會幹部', '公會長老', '會長'],
    home: 'w-kok/adv-house',
  },
  temple: {
    name: '光明神殿', world: '失落的國度', force: 'holy-prayer',
    ranks: ['見習祭司', '祭司', '高階祭司', '神殿長老', '大祭司', '教皇'],
    home: 'w-lost/bell-tower',
  },
  wudang: {
    name: '武當派', world: '金庸修真錄', force: 'taiji-xinfa',
    ranks: ['武當弟子', '外門弟子', '內門弟子', '真傳弟子', '武當長老', '武當掌門'],
    home: 'w-xiuzhen/wudang',
  },
  rumen: {
    name: '儒門', world: '苦境武林', force: 'haotian-shengong',
    ranks: ['儒生', '門生', '儒士', '儒門長老', '儒門執事', '儒門龍首'],
    home: 'w-pili/haofa-hall',
  },

  // ---------- 各異界新增的 40 個當地門派（東方故事 3、異想世界 3、再戰江湖 6、俠客古道 8、風雲城 2、坦格拉美亞 3、失落的國度 4、金庸修真錄 4、苦境武林 7） ----------
  ...SECT_FAMILIES,
  ...FANREN_SECT_FAMILIES,
};

export const NO_FAMILY_RANKS = ['平民', '習武之人', '江湖好手', '一方高手', '絕世高手', '傳說強者', '煉虛真人', '合體尊者', '大乘仙人'];

// 不屬於上列門派的武功流派（秘笈武功的 school），內功加成同流派時用；異界門派的內功也走 school
export const SCHOOLS = {
  xiaoyao: '逍遙派',
  mingjiao: '明教',
  murong: '姑蘇慕容',
  shaolin: '少林派',
  quanzhen: '全真教',
  mizong: '密宗',
  huashan: '華山派',
  baituo: '白駝山',
  songshan: '嵩山派',
  xingxiu: '星宿派',
  wudang: '武當派',
  taohua: '桃花島',
  gumu: '古墓派',
  riyue: '日月神教',
  sanren: '苦境散人',
  yidu: '異度魔界',
  rumen: '儒門',
  tianmo: '魔界',
  shenzu: '天外神族',
  tianxia: '天下會',
  warrior: '戰士公會',
  arcane: '法師公會',
  temple: '光明神殿',
  thieves: '盜賊公會',
  huangji: '皇極門',
  fengshan: '封山劍派',
  yufa: '御法宗',
  // 新門派內功的流派（content/sects.js）
  ...SECT_SCHOOLS,
};

export const ORIGINS = {
  noble: { name: '星團貴族', desc: '出身沒落貴族，帶著一筆家產（多 500 星團幣）。' },
  commoner: { name: '王國平民', desc: '平凡人家長大，自小跟著長輩練過吐納（基本內功 +5）。' },
  drifter: { name: '星際流浪者', desc: '在各星系間漂泊，身手靈活（基本輕功 +5）。' },
};
export { FANREN_REALMS, FANREN_LADDER, FANREN_LEVEL_CAP, fanrenRealmOf, fanrenStageOf, fanrenSubStage, fanrenRealmGap, fanrenLevelGap };

// 新增的異界師門內容：53 個可拜師師門＝星團 4 派＋原有異界 9 派＋這裡的 40 派。
// 這個檔案只放資料與安裝程式：
//   SECT_FAMILIES  43 個新門派（名稱、區域、內功、6 個稱號、home）
//   SECT_MASTERS   40 位入門師父（29 位既有 NPC＋11 位新 NPC），全部 rank 1、非 public
//   SECT_LODGES    18 處新休息處
//   SECT_SCHOOLS   新內功的流派名稱
//   installSects(zones)  把師父掛到 NPC、新 NPC 放進房間生怪、補 ask['拜師|入門|加入']（師父不再 nokill）
// 由 core/content/index.js 在載入內容時呼叫；idempotent，重複呼叫不會重複生怪或重複掛師父。

import skills from './skills.js';
import { FAMILY_DESC, SECT_LORE, NEW_NPC_LORE } from './sect-lore.js';
import { SECT_ARTS, MASTER_ARTS } from './sect-arts.js';
import { RANK2_PLAN, STAR_RANK2_ARTS } from './rank2-plan.js';
import { RELATED_ARTS, NPC_ARTS } from './related-arts.js';
import {
  EXTRA_SECT_FAMILIES, EXTRA_FAMILY_DESC, EXTRA_SECT_LORE, EXTRA_SECT_SCHOOLS,
  EXTRA_SECT_ARTS, EXTRA_SECT_MASTERS,
} from './extra-sects.js';
import { FANREN_SECT_FAMILIES, FANREN_SECT_MASTERS, FANREN_SECT_LODGES } from './fanren-sects.js';

// 舊 13 派（星團 4 派＋舊異界 9 派）的名稱與內功：不從 realms.js import，避免與 realms→sects 的循環 import
// 在單機 bundle 的 CommonJS 轉換下拿到 undefined。新 43 派仍用 SECT_FAMILIES。
const OLD_FAMILY_INFO = {
  knight: { name: '格利斯騎士團', force: 'knight-force' }, mage: { name: '王立魔導院', force: 'mage-force' },
  taiyi: { name: '太一宗', force: 'taiyi-force' }, liuyun: { name: '流雲門', force: 'liuyun-force' },
  fengshan: { name: '封山劍派', force: 'fengshan-force' }, yufa: { name: '御法宗', force: 'yufa-force' },
  huashan: { name: '華山派', force: 'zixia-shengong' }, gumu: { name: '古墓派', force: 'yunv-xinjing' },
  tianxia: { name: '天下會', force: 'sanfen-guiyuan' }, warrior: { name: '戰士公會', force: 'battle-aura' },
  temple: { name: '光明神殿', force: 'holy-prayer' }, wudang: { name: '武當派', force: 'taiji-xinfa' },
  rumen: { name: '儒門', force: 'haotian-shengong' },
};

// 新特殊功夫先併進 skills，installSects 與 world 都看得到（既有功夫不覆蓋）。
for (const [id, def] of Object.entries(SECT_ARTS)) if (!skills[id]) skills[id] = def;

// 78 門派擴充（22 個新門派）：武功與簡介／問答先併入共用資料；門派／師父／計畫在下方 SECT_* 定義後併入。
for (const [id, def] of Object.entries(EXTRA_SECT_ARTS)) {
  if (!skills[id]) skills[id] = def;
  // 新內功比照既有 43 派：只放進 skills（不列在 SECT_ARTS，SECT_ARTS 僅收特殊招式）。
  if (!def.cats?.includes('force') && !SECT_ARTS[id]) SECT_ARTS[id] = def;
}
Object.assign(FAMILY_DESC, EXTRA_FAMILY_DESC);
Object.assign(SECT_LORE, EXTRA_SECT_LORE);
for (const [id, def] of Object.entries(RELATED_ARTS)) if (!skills[id]) skills[id] = def;

const ART_BASIC_CATS = ['force', 'sword', 'blade', 'whip', 'staff', 'unarmed', 'dodge', 'parry', 'spells', 'literate', 'pilot'];
const ART_ENABLE_CATS = ['force', 'sword', 'blade', 'whip', 'staff', 'unarmed', 'dodge', 'parry', 'spells'];

// 把特殊功夫寫進 NPC 的 skills／enable：師父與相關人士在戰鬥、切磋時才會真的使出這些功夫。
// 既有 skills（例如星團四派、白駝山、桃花島叛徒）與既有 enable 一律保留，只補缺。
function applyArtsToProto(proto, arts, forceId = null) {
  const level = proto.level || 100;
  if (!proto.skills) {
    proto.skills = {};
    if (proto.master) {
      for (const [k, v] of Object.entries(proto.master.teaches || {})) proto.skills[k] = v;
    } else {
      proto.skills = { unarmed: level, dodge: level, parry: level, force: level };
    }
  }
  if (!proto.enable) proto.enable = {};
  for (const id of arts) {
    const def = skills[id];
    if (!def) throw new Error(`applyArtsToProto: 找不到功夫 ${id}`);
    if (!proto.skills[id]) proto.skills[id] = level;
    for (const cat of def.cats || []) if (ART_BASIC_CATS.includes(cat) && !proto.skills[cat]) proto.skills[cat] = level;
  }
  if (forceId && !proto.enable.force) proto.enable.force = forceId;
  // 這次 mapping 指定的功夫優先成為該類主招式（可覆蓋 NPC 原本的 enable），
  // 但同一類只取第一門；mapping 沒碰到的類別（例如原有的 lightfoot／spells）保留。
  const applied = new Set();
  for (const id of arts) {
    for (const cat of skills[id].cats || []) {
      if (!ART_ENABLE_CATS.includes(cat) || applied.has(cat)) continue;
      proto.enable[cat] = id;
      applied.add(cat);
    }
  }
  // 師父沒在 mapping 裡列出本門內功時，從他教過的功夫裡挑一門 force 來激發。
  if (!proto.enable.force && proto.master) {
    const f = Object.keys(proto.master.teaches || {}).find((k) => (skills[k]?.cats || []).includes('force'));
    if (f) proto.enable.force = f;
  }
  return proto;
}

// 43 個新門派。home 是入門師父所在的房間；每個門派 6 個稱號，對應凡人到化神六個境界。
export const SECT_FAMILIES = {
  // ---------- 東方故事（3，加原有封山劍派共 4） ----------
  baixiang: {
    name: '白象寺', world: '東方故事', force: 'baixiang-force',
    ranks: ['沙彌', '弟子', '護寺武僧', '羅漢堂弟子', '長老', '方丈'],
    home: 'w-eastern/east-temple',
  },
  tianchao: {
    name: '天朝禁衛', world: '東方故事', force: 'tianchao-force',
    ranks: ['新兵', '衛士', '隊長', '統領', '大將軍', '兵馬元帥'],
    home: 'w-eastern/ferry',
  },
  xueting: {
    name: '雪亭鏢局', world: '東方故事', force: 'xueting-force',
    ranks: ['雜役', '學徒', '鏢師', '副總鏢頭', '總鏢頭', '局主'],
    home: 'w-eastern/entry',
  },

  // ---------- 異想世界（3，加原有御法宗共 4） ----------
  tianjian: {
    name: '天劍派', world: '異想世界', force: 'tianjian-force',
    ranks: ['試劍弟子', '外門弟子', '內門弟子', '真傳弟子', '長老', '掌門'],
    home: 'w-dream/bedchamber',
  },
  huangji: {
    name: '皇極門', world: '異想世界', force: 'huangji-force',
    ranks: ['外門弟子', '內門弟子', '真傳弟子', '護法', '長老', '門主'],
    home: 'w-dream/plaza',
  },
  jiangjin: {
    name: '江津武館', world: '異想世界', force: 'yongchun-force',
    ranks: ['學徒', '弟子', '武師', '教頭', '總教頭', '館主'],
    home: 'w-dream/plaza',
  },

  // ---------- 再戰江湖（6，加原有華山派共 7） ----------
  songshan: {
    name: '嵩山派', world: '再戰江湖', force: 'hanbing-zhenqi',
    ranks: ['弟子', '外門弟子', '內門弟子', '真傳弟子', '長老', '掌門'],
    home: 'w-jianghu/entry',
  },
  riyue: {
    name: '日月神教', world: '再戰江湖', force: 'xixing-dafa',
    ranks: ['教眾', '香主', '堂主', '護法', '長老', '教主'],
    home: 'w-jianghu/bamboo',
  },
  hengshan: {
    name: '衡山派', world: '再戰江湖', force: 'hengshan-force',
    ranks: ['弟子', '外門弟子', '內門弟子', '真傳弟子', '長老', '掌門'],
    home: 'w-jianghu/huiyan-tower',
  },
  hengshan2: {
    name: '恆山派', world: '再戰江湖', force: 'hengshan2-force',
    ranks: ['弟子', '外門弟子', '內門弟子', '真傳弟子', '長老', '掌門'],
    home: 'w-jianghu/hengshan-north',
  },
  taishan: {
    name: '泰山派', world: '再戰江湖', force: 'taishan-force',
    ranks: ['弟子', '外門弟子', '內門弟子', '真傳弟子', '長老', '掌門'],
    home: 'w-jianghu/taishan-summit',
  },
  qingcheng: {
    name: '青城派', world: '再戰江湖', force: 'qingcheng-force',
    ranks: ['弟子', '外門弟子', '內門弟子', '真傳弟子', '長老', '掌門'],
    home: 'w-jianghu/entry',
  },

  // ---------- 俠客古道（8，加原有古墓派共 9 大門派） ----------
  shaolin: {
    name: '少林派', world: '俠客古道', force: 'luohan-fumo',
    ranks: ['沙彌', '弟子', '武僧', '真傳弟子', '首座', '方丈'],
    home: 'w-xiake/banruo-hall',
  },
  xiaoyao: {
    name: '逍遙派', world: '俠客古道', force: 'xiaowuxiang-gong',
    ranks: ['門人', '弟子', '真傳', '長老', '掌門', '老祖'],
    home: 'w-xiake/zhenlong-hut',
  },
  mingjiao: {
    name: '明教', world: '俠客古道', force: 'jiuyang-shengong',
    ranks: ['教眾', '香主', '堂主', '護法', '光明使', '教主'],
    home: 'w-xiake/guangming-top',
  },
  gaibang: {
    name: '丐幫', world: '俠客古道', force: 'gaibang-force',
    ranks: ['弟子', '一袋弟子', '三袋弟子', '五袋弟子', '八袋長老', '幫主'],
    home: 'w-xiake/teahouse',
  },
  taohua: {
    name: '桃花島', world: '俠客古道', force: 'jiuyin-zhenjing',
    ranks: ['弟子', '門人', '傳人', '執事', '長老', '島主'],
    home: 'w-xiake/peach-pavilion',
  },
  lingjiu: {
    name: '靈鷲宮', world: '俠客古道', force: 'lingjiu-force',
    ranks: ['宮婢', '弟子', '使者', '護法', '長老', '尊主'],
    home: 'w-xiake/lingjiu-hall',
  },
  wudu: {
    name: '五毒教', world: '俠客古道', force: 'wudu-force',
    ranks: ['教眾', '弟子', '使者', '護法', '長老', '教主'],
    home: 'w-xiake/wudu-altar',
  },
  'xiake-quanzhen': {
    name: '全真教', world: '俠客古道', force: 'xiantian-gong',
    ranks: ['道童', '弟子', '門人', '真傳', '長老', '掌教'],
    home: 'w-xiake/chongyang-palace',
  },

  // ---------- 風雲城（5，加原有天下會共 6；正派／反派／中立） ----------
  wushuang: {
    name: '無雙城', world: '風雲城', force: 'wushuang-force', alignment: '正派',
    ranks: ['城衛', '弟子', '統領', '長老', '副城主', '城主'],
    home: 'w-fengyun/stands',
  },
  jinshi: {
    name: '金獅鏢局', world: '風雲城', force: 'jinshi-force', alignment: '中立',
    ranks: ['夥計', '趟子手', '鏢師', '副總鏢頭', '總鏢頭', '局主'],
    home: 'w-fengyun/tea-pavilion',
  },
  zhonghua: {
    name: '中華閣', world: '風雲城', force: 'zhonghua-force', alignment: '正派',
    ranks: ['閣中童子', '外門弟子', '內門弟子', '真傳弟子', '長老', '閣主'],
    home: 'w-fengyun/zhonghua-pavilion',
  },
  wushen: {
    name: '無神絕宮', world: '風雲城', force: 'bumie-jinshen', alignment: '反派',
    ranks: ['宮中僕役', '外門弟子', '內門弟子', '絕宮護法', '長老', '宮主'],
    home: 'w-fengyun/wushen-palace',
  },
  tianmen: {
    name: '天門', world: '風雲城', force: 'shengxin-jue', alignment: '反派',
    ranks: ['天門門徒', '天門衛士', '天門使者', '天門護法', '長老', '門主'],
    home: 'w-fengyun/tianmen',
  },

  // ---------- 坦格拉美亞（3，加原有戰士公會共 4） ----------
  arcane: {
    name: '法師公會', world: '坦格拉美亞', force: 'arcane-meditation',
    ranks: ['學徒', '見習法師', '法師', '高階法師', '導師', '會長'],
    home: 'w-kok/adv-house',
  },
  priest: {
    name: '牧師公會', world: '坦格拉美亞', force: 'priest-force',
    ranks: ['學徒', '見習牧師', '牧師', '高階牧師', '導師', '會長'],
    home: 'w-kok/adv-house',
  },
  'kok-thieves': {
    name: '盜賊公會', world: '坦格拉美亞', force: 'shadow-breath',
    ranks: ['外圍小偷', '見習盜賊', '好手', '老練盜賊', '接引使', '首領'],
    home: 'w-kok/tavern',
  },

  // ---------- 失落的國度（4，加原有光明神殿共 5） ----------
  thieves: {
    name: '盜賊公會', world: '失落的國度', force: 'shadow-breath',
    ranks: ['外圍小偷', '見習盜賊', '好手', '老練盜賊', '接引使', '首領'],
    home: 'w-lost/entry',
  },
  'lost-warrior': {
    name: '戰士公會', world: '失落的國度', force: 'battle-aura',
    ranks: ['見習戰士', '戰士', '精英戰士', '隊長', '長老', '會長'],
    home: 'w-lost/archive',
  },
  'lost-knight': {
    name: '騎士公會', world: '失落的國度', force: 'lost-knight-force',
    ranks: ['見習騎士', '騎士', '精英騎士', '隊長', '長老', '會長'],
    home: 'w-lost/archive',
  },
  'lost-arcane': {
    name: '法師公會', world: '失落的國度', force: 'arcane-meditation',
    ranks: ['學徒', '見習法師', '法師', '高階法師', '導師', '會長'],
    home: 'w-lost/archive',
  },

  // ---------- 金庸修真錄（4，加原有武當派共 5） ----------
  quanzhen: {
    name: '全真教', world: '金庸修真錄', force: 'xiantian-gong',
    ranks: ['道童', '弟子', '門人', '真傳', '長老', '掌教'],
    home: 'w-xiuzhen/zhongnan',
  },
  'xiuzhen-shaolin': {
    name: '少林派', world: '金庸修真錄', force: 'yijin-jing',
    ranks: ['沙彌', '弟子', '武僧', '真傳弟子', '首座', '方丈'],
    home: 'w-xiuzhen/shaolin',
  },
  shushan: {
    name: '蜀山派', world: '金庸修真錄', force: 'shushan-force',
    ranks: ['道童', '弟子', '門人', '真傳', '長老', '掌門'],
    home: 'w-xiuzhen/entry',
  },
  penglai: {
    name: '蓬萊仙島', world: '金庸修真錄', force: 'penglai-force',
    ranks: ['學徒', '弟子', '修士', '真傳', '長老', '島主'],
    home: 'w-xiuzhen/penglai',
  },

  // ---------- 苦境武林（7，加原有儒門共 8） ----------
  sanren: {
    name: '苦境散人', world: '苦境武林', force: 'nazhen-shenjue',
    ranks: ['遊俠', '俠客', '高手', '名宿', '宗師', '傳說'],
    home: 'w-pili/liuli',
  },
  yidu: {
    name: '異度魔界', world: '苦境武林', force: 'zhuhuang-baodian',
    ranks: ['兵卒', '戰士', '將軍', '魔將', '三殿之主', '之主'],
    home: 'w-pili/entry',
  },
  tianmo: {
    name: '魔界', world: '苦境武林', force: 'tianmo-xinfa',
    ranks: ['兵卒', '戰士', '隊長', '將軍', '長老', '之主'],
    home: 'w-pili/liangxin-house',
  },
  shenzu: {
    name: '天外神族', world: '苦境武林', force: 'jiuxie-yushen',
    ranks: ['新兵', '戰士', '護衛', '統領', '長老', '之主'],
    home: 'w-pili/haofa-hall',
  },
  fomen: {
    name: '佛門', world: '苦境武林', force: 'fomen-force',
    ranks: ['沙彌', '弟子', '行者', '護法', '長老', '教主'],
    home: 'w-pili/bodhi-academy',
  },
  xuanzong: {
    name: '玄宗', world: '苦境武林', force: 'xuanzong-force',
    ranks: ['道童', '弟子', '門人', '六絃', '長老', '之首'],
    home: 'w-pili/xuanzong-camp',
  },
  daozong: {
    name: '刀宗', world: '苦境武林', force: 'daozong-force',
    ranks: ['外門弟子', '內門弟子', '真傳弟子', '護法', '長老', '宗主'],
    home: 'w-pili/entry',
  },
};

// 新內功的流派名稱（school）。新門派的內功一律用 school 而不是 family，
// 這樣 learn 不會被「本門武功」擋住，同門的內功加成也照樣生效。
// 既有 SCHOOLS 已經有的（例如 huangji、songshan、shaolin、quanzhen）不重複列。
export const SECT_SCHOOLS = {
  baixiang: '白象寺',
  tianchao: '天朝禁衛',
  xueting: '雪亭鏢局',
  tianjian: '天劍派',
  jiangjin: '江津武館',
  hengshan: '衡山派',
  hengshan2: '恆山派',
  taishan: '泰山派',
  qingcheng: '青城派',
  gaibang: '丐幫',
  lingjiu: '靈鷲宮',
  wudu: '五毒教',
  wushuang: '無雙城',
  jinshi: '金獅鏢局',
  zhonghua: '中華閣',
  wushen: '無神絕宮',
  tianmen: '天門',
  priest: '牧師公會',
  'lost-knight': '騎士公會',
  shushan: '蜀山派',
  penglai: '蓬萊仙島',
  fomen: '佛門',
  xuanzong: '玄宗',
  daozong: '刀宗',
};

// 43 位入門師父（全部 rank 1、非 public）；另有風雲城的雄霸、劍聖分別同掛天下會、無雙城入門師父。
// 既有 NPC：{ family, npc, room, level, cat, extraTeaches? }；新 NPC：改給 newNpc，npc id 由 room 的區域與 newNpc.key 組成。
export const SECT_MASTERS = [
  // ---------- 東方故事 ----------
  { family: 'baixiang', npc: 'w-eastern/monk', room: 'w-eastern/east-temple', level: 85, cat: 'unarmed' },
  { family: 'tianchao', npc: 'w-eastern/sage', room: 'w-eastern/ferry', level: 120, cat: 'staff' },
  {
    family: 'xueting', room: 'w-eastern/entry', level: 85, cat: 'blade',
    newNpc: {
      key: 'xueting-master', name: '雷震天', title: '雪亭鏢局總鏢頭', gender: 'male',
      ids: ['lei zhentian', 'leizhentian', '雷震天', '總鏢頭', '雪亭鏢局'],
      desc: '雪亭鏢局總鏢頭，虎背熊腰、聲若洪鐘，一柄厚背刀走遍天朝南北，最重然諾。',
    },
  },

  // ---------- 異想世界 ----------
  { family: 'tianjian', npc: 'w-dream/maid', room: 'w-dream/bedchamber', level: 100, cat: 'sword' },
  {
    family: 'huangji', room: 'w-dream/plaza', level: 85, cat: 'unarmed',
    extraTeaches: { 'huangji-fist': 85 },
    newNpc: {
      key: 'huangji-master', name: '龍青雲', title: '皇極門門主', gender: 'male',
      ids: ['long qingyun', 'longqingyun', '龍青雲', '皇極門', '門主'],
      desc: '皇極門現任門主，龍青天之父，將家傳《龍訣》修至「龍魂不死身」，皇極驚天拳已得《皇極驚世錄》真傳。',
    },
  },
  { family: 'jiangjin', npc: 'w-dream/cat', room: 'w-dream/plaza', level: 80, cat: 'unarmed' },

  // ---------- 再戰江湖 ----------
  {
    family: 'songshan', room: 'w-jianghu/entry', level: 90, cat: 'sword',
    newNpc: {
      key: 'songshan-master', name: '樂厚', title: '嵩山派十三太保', gender: 'male',
      ids: ['le hou', 'lehou', '樂厚', '大陰陽手', '嵩山派'],
      desc: '嵩山派十三太保之一，人稱「大陰陽手」，奉左冷禪之命在臨安城隍廟亭招收新血。',
    },
  },
  { family: 'riyue', npc: 'w-jianghu/renying', room: 'w-jianghu/bamboo', level: 100, cat: 'sword' },
  { family: 'hengshan', npc: 'w-jianghu/mo-da', room: 'w-jianghu/huiyan-tower', level: 165, cat: 'sword' },
  { family: 'hengshan2', npc: 'w-jianghu/dingxian', room: 'w-jianghu/hengshan-north', level: 170, cat: 'sword' },
  { family: 'taishan', npc: 'w-jianghu/tianmen', room: 'w-jianghu/taishan-summit', level: 160, cat: 'sword' },
  {
    family: 'qingcheng', room: 'w-jianghu/entry', level: 85, cat: 'sword',
    newNpc: {
      key: 'qingcheng-master', name: '侯人英', title: '青城派大師兄', gender: 'male',
      ids: ['hou renying', 'hourenying', '侯人英', '青城四秀', '青城派'],
      desc: '青城派掌門余滄海座下大弟子，「青城四秀」之首，奉師命在臨安一帶行走。',
    },
  },

  // ---------- 俠客古道（九大門派） ----------
  {
    family: 'shaolin', npc: 'w-xiake/chengguan', room: 'w-xiake/banruo-hall', level: 115, cat: 'unarmed',
    extraTeaches: { 'yijin-jing': 115 },
  },
  {
    family: 'xiaoyao', npc: 'w-xiake/wuyazi', room: 'w-xiake/zhenlong-hut', level: 200, cat: 'unarmed',
    extraTeaches: { 'lingbo-weibu': 200 },
  },
  {
    family: 'mingjiao', npc: 'w-xiake/zhang-wuji', room: 'w-xiake/guangming-top', level: 200, cat: 'unarmed',
    extraTeaches: { 'qiankun-danuoyi': 200 },
  },
  {
    family: 'gaibang', npc: 'w-xiake/hong-qigong', room: 'w-xiake/teahouse', level: 200, cat: 'unarmed',
    extraTeaches: { staff: 200 },
  },
  { family: 'taohua', npc: 'w-xiake/huang-yaoshi', room: 'w-xiake/peach-pavilion', level: 200, cat: 'sword' },
  { family: 'lingjiu', npc: 'w-xiake/tianshan-tonglao', room: 'w-xiake/lingjiu-hall', level: 200, cat: 'unarmed' },
  {
    family: 'wudu', npc: 'w-xiake/he-tieshou', room: 'w-xiake/wudu-altar', level: 200, cat: 'whip',
    extraTeaches: { unarmed: 200 },
  },
  { family: 'xiake-quanzhen', npc: 'w-xiake/qiu-chuji', room: 'w-xiake/chongyang-palace', level: 200, cat: 'sword' },

  // ---------- 風雲城 ----------
  {
    family: 'wushuang', room: 'w-fengyun/stands', level: 95, cat: 'sword',
    newNpc: {
      key: 'wushuang-master', name: '獨孤一方', title: '無雙城城主', gender: 'male',
      ids: ['dugu yifang', 'duguyifang', '獨孤一方', '無雙城', '城主'],
      desc: '無雙城城主，獨門無雙劍法名震江湖，神色冷峻如城頭寒月。',
    },
  },
  { family: 'jinshi', npc: 'w-fengyun/porter', room: 'w-fengyun/tea-pavilion', level: 60, cat: 'blade' },
  { family: 'zhonghua', npc: 'w-fengyun/wu-ming', room: 'w-fengyun/zhonghua-pavilion', level: 200, cat: 'sword' },
  { family: 'wushen', npc: 'w-fengyun/jue-wushen', room: 'w-fengyun/wushen-palace', level: 180, cat: 'unarmed' },
  { family: 'tianmen', npc: 'w-fengyun/di-shitian', room: 'w-fengyun/tianmen', level: 220, cat: 'sword' },

  // ---------- 坦格拉美亞 ----------
  {
    family: 'arcane', room: 'w-kok/adv-house', level: 90, cat: 'spells',
    newNpc: {
      key: 'arcane-master', name: '克隆德維', title: '法師公會導師', gender: 'male',
      ids: ['clondevi', 'ke longdewei', '克隆德維', '法師公會', '導師'],
      desc: '法師公會導師，史坎布雷的魔法師，在冒險者之家傳授新手法術。',
    },
  },
  {
    family: 'priest', room: 'w-kok/adv-house', level: 90, cat: 'staff',
    newNpc: {
      key: 'priest-master', name: '羅得斯', title: '牧師公會牧師', gender: 'male',
      ids: ['rodux', 'luo desi', '羅得斯', '牧師公會', '牧師'],
      desc: '牧師公會牧師，白衣素淨、掌中聖光溫和，總在冒險者之家為旅人祝禱。',
    },
  },
  {
    family: 'kok-thieves', room: 'w-kok/tavern', level: 85, cat: 'blade',
    newNpc: {
      key: 'thief-master', name: '夜梟', title: '盜賊公會接引使', gender: 'male',
      ids: ['ye xiao', 'yexiao', '夜梟', '盜賊公會', '接引使'],
      desc: '盜賊公會接引使，披著夜色斗篷、腰掛短匕，在綠色矮人酒吧角落打量生面孔。',
    },
  },

  // ---------- 失落的國度 ----------
  {
    family: 'thieves', room: 'w-lost/entry', level: 85, cat: 'blade',
    newNpc: {
      key: 'thief-master', name: '影匕', title: '盜賊公會接引人', gender: 'male',
      ids: ['ying bi', 'yingbi', '影匕', '盜賊公會', '接引人'],
      desc: '盜賊公會接引人，身影瘦削、匕首不離身，在新手渡口暗處引領新人入行。',
    },
  },
  { family: 'lost-warrior', npc: 'w-lost/rotar', room: 'w-lost/archive', level: 150, cat: 'blade' },
  { family: 'lost-knight', npc: 'w-lost/louie', room: 'w-lost/archive', level: 150, cat: 'sword' },
  { family: 'lost-arcane', npc: 'w-lost/chronicler', room: 'w-lost/archive', level: 160, cat: 'spells' },

  // ---------- 金庸修真錄 ----------
  { family: 'quanzhen', npc: 'w-xiuzhen/wang-chongyang', room: 'w-xiuzhen/zhongnan', level: 85, cat: 'sword' },
  {
    family: 'xiuzhen-shaolin', npc: 'w-xiuzhen/sweeping-monk', room: 'w-xiuzhen/shaolin', level: 200, cat: 'unarmed',
    extraTeaches: { staff: 200 },
  },
  {
    family: 'shushan', room: 'w-xiuzhen/entry', level: 100, cat: 'sword',
    newNpc: {
      key: 'shushan-master', name: '清微', title: '蜀山派掌門', gender: 'male',
      ids: ['qingwei', '清微', '蜀山派', '掌門'],
      desc: '蜀山派掌門，道袍飄逸、背負仙劍，於生命之谷新手學堂招收有仙緣的弟子。',
    },
  },
  { family: 'penglai', npc: 'w-xiuzhen/book-immortal', room: 'w-xiuzhen/penglai', level: 110, cat: 'sword' },

  // ---------- 苦境武林 ----------
  { family: 'sanren', npc: 'w-pili/su-huanzhen', room: 'w-pili/liuli', level: 200, cat: 'sword' },
  { family: 'yidu', npc: 'w-pili/zhuwen-cangri', room: 'w-pili/entry', level: 200, cat: 'blade' },
  { family: 'tianmo', npc: 'w-pili/bai-wugou', room: 'w-pili/liangxin-house', level: 200, cat: 'unarmed' },
  {
    family: 'shenzu', npc: 'w-pili/tianji', room: 'w-pili/haofa-hall', level: 200, cat: 'blade',
    extraTeaches: { sword: 200 },
  },
  { family: 'fomen', npc: 'w-pili/laofo', room: 'w-pili/bodhi-academy', level: 200, cat: 'unarmed' },
  { family: 'xuanzong', npc: 'w-pili/cang', room: 'w-pili/xuanzong-camp', level: 200, cat: 'sword' },
  {
    family: 'daozong', room: 'w-pili/entry', level: 120, cat: 'blade',
    newNpc: {
      key: 'daozong-master', name: '斷岳', title: '刀宗宗主', gender: 'male',
      ids: ['duan yue', 'duanyue', '斷岳', '刀宗', '宗主'],
      desc: '刀宗宗主，身軀魁偉、肩上扛著一柄無鞘重刀，在公開亭下等著敢接下刀宗傳承的人。',
    },
  },
];

// ---------- 78 門派擴充：7 個既有模擬玩家門派轉正＋15 個新門派（EXTRA_SECT_*）----------
// 新門派 rank1 師父由 installSects 建立；rank2 由 RANK2_PLAN（rank2-plan.js 已併入 EXTRA_RANK2_PLAN）建立。
Object.assign(SECT_FAMILIES, EXTRA_SECT_FAMILIES);
Object.assign(SECT_SCHOOLS, EXTRA_SECT_SCHOOLS);
SECT_MASTERS.push(...EXTRA_SECT_MASTERS);
// 《凡人修仙傳・人界篇》19 派（v94）：同樣在 installSects 之前併入，讓 19 位掌門成為 rank1 入門師父。
Object.assign(SECT_FAMILIES, FANREN_SECT_FAMILIES);
SECT_MASTERS.push(...FANREN_SECT_MASTERS);

// ---------- 二階掌門計畫（RANK2_PLAN）----------
// 52 個原本只有 rank1 的門派：P 由原掌門升 rank2、rank1 換人／新增大弟子；A 由既有角色任 rank2；
// N 新增掌門 rank2。風雲城：秦霜→雄霸、獨孤一方→劍聖、劍晨→無名、絕心→絕無神、破軍→帝釋天。
// 先把 P 類新門派的 SECT_MASTERS 入門師父換成「最終 rank1」（新面孔或既有師兄），
// 再把每個二階掌門的招牌武功併進 MASTER_ARTS，讓 installSectArts 一併教／會。
for (const plan of RANK2_PLAN) {
  const f1 = plan.finalRank1;
  const idx = SECT_MASTERS.findIndex((s) => s.family === plan.family);
  if (idx >= 0) {
    const oldSpec = SECT_MASTERS[idx];
    const oldId = oldSpec.newNpc ? `${oldSpec.room.split('/')[0]}/${oldSpec.newNpc.key}` : oldSpec.npc;
    if (f1.npcId !== oldId) {
      const base = { family: plan.family, room: f1.room || oldSpec.room, level: f1.level || oldSpec.level, cat: oldSpec.cat, extraTeaches: oldSpec.extraTeaches };
      if (f1.newNpc) {
        base.newNpc = {
          key: f1.key, name: f1.name, title: f1.title, gender: f1.gender || 'male',
          ids: [f1.name], desc: `${f1.title || ''}${f1.name}，${plan.name}新一代入門師父，在此接引有志投身本門的弟子。`,
        };
      } else base.npc = f1.npcId;
      SECT_MASTERS[idx] = base;
    }
  }
  if (f1.arts?.length && !MASTER_ARTS[f1.npcId]) MASTER_ARTS[f1.npcId] = [...f1.arts];
  if (plan.finalRank2.arts?.length && !MASTER_ARTS[plan.finalRank2.npcId]) MASTER_ARTS[plan.finalRank2.npcId] = [...plan.finalRank2.arts];
}
for (const [id, arts] of Object.entries(STAR_RANK2_ARTS)) if (!MASTER_ARTS[id]) MASTER_ARTS[id] = [...arts];

// 給新二階掌門／新入門師父的原創短詩（v39 也檢查 poems）。依名字與門派生成，不覆蓋既有人物詩。
function rank2Poem(name, title, familyName, seed = 0) {
  const tail = ['一襟風雨任平生。', '且將肝膽照江湖。', '不負師門萬里名。', '劍膽琴心照汗青。'];
  return [`${familyName}薪火照${name}，`, tail[seed % tail.length], title ? `${title}，` : '', '一招一式寫丹心。'].filter(Boolean);
}

// 21 處新休息處（與 core/content/lodges.js 合併使用）。
export const SECT_LODGES = {
  'w-dream/bedchamber': { kind: 'sect', place: '天劍派的靜室' },
  'w-jianghu/bamboo': { kind: 'sect', place: '晚月莊的客房' },
  'w-jianghu/huiyan-tower': { kind: 'sect', place: '回雁樓的客房' },
  'w-jianghu/hengshan-north': { kind: 'sect', place: '見性峰的客房' },
  'w-jianghu/taishan-summit': { kind: 'sect', place: '玉皇頂的客房' },
  'w-xiake/banruo-hall': { kind: 'sect', place: '般若堂的禪房' },
  'w-xiake/zhenlong-hut': { kind: 'sect', place: '木屋的客房' },
  'w-xiake/guangming-top': { kind: 'sect', place: '光明頂的客房' },
  'w-xiake/teahouse': { kind: 'temple', place: '揚州武廟的廂房' },
  'w-xiake/peach-pavilion': { kind: 'sect', place: '桃花島的客房' },
  'w-xiake/wudu-altar': { kind: 'sect', place: '五毒教的客房' },
  'w-fengyun/stands': { kind: 'sect', place: '風雲閣的客房' },
  'w-kok/tavern': { kind: 'house', place: '綠色矮人酒吧樓上的客房' },
  'w-lost/archive': { kind: 'sect', place: '光明聖殿旁的客房' },
  'w-xiuzhen/shaolin': { kind: 'sect', place: '藏經閣的禪房' },
  'w-xiuzhen/penglai': { kind: 'sect', place: '蓬萊仙島的客房' },
  'w-pili/liuli': { kind: 'sect', place: '琉璃仙境的客房' },
  'w-pili/liangxin-house': { kind: 'sect', place: '涼心居的客房' },
  'w-fengyun/zhonghua-pavilion': { kind: 'sect', place: '中華閣的客房' },
  'w-fengyun/wushen-palace': { kind: 'sect', place: '無神絕宮的廂房' },
  'w-fengyun/tianmen': { kind: 'sect', place: '天門地宮的靜室' },
  // 二階掌門所在的五處房間（晴明、左冷禪、東方不敗、逍遙子、銀鍠朱武）也備有客房，弟子可在此休息。
  'w-dream/rift-edge': { kind: 'sect', place: '御法宗宗主的靜室' },
  'w-jianghu/fengshan-terrace': { kind: 'sect', place: '封禪台的客房' },
  'w-jianghu/cliff-top': { kind: 'sect', place: '黑木崖頂的客房' },
  'w-xiake/xiaoyao-valley': { kind: 'sect', place: '逍遙谷的客房' },
  'w-pili/demon-palace': { kind: 'sect', place: '魔界宮殿的客房' },
};
Object.assign(SECT_LODGES, FANREN_SECT_LODGES);

// 給新師父的通用「拜師」回答；既有 ask 條目一律保留。
// Npc.say 會自動加上「」，所以這裡不放引號。
const MASTER_ASK = (family, forceName) => `${family.name}收徒不問出身，想學本門${forceName}與基本功，向我拜師（bai）即可。`;

// 自動組出 master.teaches：內功、主修基本功、招架、輕功、讀書識字、本門內功，再加上 extraTeaches。
// 沒有 force 的門派（目前沒有）就不放 force／內功鍵。
export function autoTeaches(spec, family) {
  const L = spec.level;
  const t = {};
  if (family.force) {
    t.force = L;
    t[family.force] = L;
  }
  if (spec.cat) t[spec.cat] = L;
  t.parry = L;
  t.dodge = Math.max(40, L - 10);
  t.literate = Math.min(100, Math.max(40, L - 30));
  return { ...t, ...(spec.extraTeaches || {}) };
}

function ensureAsk(proto, family, forceName) {
  if (!proto.ask || typeof proto.ask !== 'object') proto.ask = {};
  if (!proto.ask['拜師|入門|加入']) proto.ask['拜師|入門|加入'] = MASTER_ASK(family, forceName);
}

// 把原作向對白／門派問答補進師父；既有 ask、chat 一律保留，只補缺。
function mergeAsk(proto, ask) {
  if (!ask || typeof ask !== 'object') return;
  if (!proto.ask || typeof proto.ask !== 'object') proto.ask = {};
  for (const [key, text] of Object.entries(ask)) if (!proto.ask[key] && text) proto.ask[key] = text;
}

function mergeChat(proto, lines) {
  if (!Array.isArray(lines) || !lines.length) return;
  if (!proto.chat || typeof proto.chat !== 'object') proto.chat = { chance: 0.04, lines: [] };
  if (!Array.isArray(proto.chat.lines)) proto.chat.lines = [];
  const have = new Set(proto.chat.lines);
  for (const line of lines) {
    if (line && !have.has(line)) {
      proto.chat.lines.push(line);
      have.add(line);
    }
  }
  if (!proto.chat.chance) proto.chat.chance = 0.04;
}

// 把 40 位師父裝進各區域內容。zones 是 { 'w-eastern': wEastern, ... }。
// 可重複呼叫：已存在的 NPC／生怪不會重複加入，師父與 ask 會寫成同一份內容。
export function installSects(zones) {
  for (const spec of SECT_MASTERS) {
    const family = SECT_FAMILIES[spec.family];
    if (!family) throw new Error(`installSects: 未知門派 ${spec.family}`);
    const zoneId = spec.room.split('/')[0];
    const roomKey = spec.room.slice(zoneId.length + 1);
    const zone = zones[zoneId];
    if (!zone) throw new Error(`installSects: 找不到區域 ${zoneId}`);
    if (!zone.rooms?.[roomKey]) throw new Error(`installSects: 找不到房間 ${spec.room}`);
    const room = zone.rooms[roomKey];
    if (!zone.npcs || typeof zone.npcs !== 'object') zone.npcs = {};
    const fullId = spec.newNpc ? `${zoneId}/${spec.newNpc.key}` : spec.npc;

    let key;
    if (spec.newNpc) {
      key = spec.newNpc.key;
      const n = spec.newNpc;
      if (!zone.npcs[key]) {
        zone.npcs[key] = {
          name: n.name,
          title: n.title,
          ids: [...(n.ids || [])],
          desc: n.desc || `${n.title || ''}${n.name}。`,
          gender: n.gender || 'male',
          level: spec.level,
          flags: [],
        };
      }
      // 新 NPC：房間生怪（最多 1 隻）；已經有就不重複加。
      if (!Array.isArray(room.spawns)) room.spawns = [];
      const npcId = `${zoneId}/${key}`;
      const already = room.spawns.some((s) => (s.npc || s.item) === key || (s.npc || s.item) === npcId);
      if (!already) room.spawns.push({ npc: key, max: 1 });
    } else {
      key = spec.npc.slice(spec.npc.indexOf('/') + 1);
      if (!zone.npcs[key]) throw new Error(`installSects: 找不到既有 NPC ${spec.npc}`);
    }

    const proto = zone.npcs[key];
    const forceName = family.force ? skills[family.force]?.name || family.name : family.name;
    proto.master = {
      family: spec.family,
      rank: 1,
      teaches: spec.teaches ? { ...spec.teaches } : autoTeaches(spec, family),
    };
    ensureAsk(proto, family, forceName);
    // 新 NPC：用原作向描述、對白與問答；既有師父：只補門派問答與新對白，不覆蓋原本內容。
    const npcLore = spec.newNpc ? NEW_NPC_LORE[fullId] : null;
    if (npcLore) {
      if (npcLore.desc) proto.desc = npcLore.desc;
      mergeChat(proto, npcLore.chat);
      mergeAsk(proto, npcLore.ask);
    }
    const lore = SECT_LORE[spec.family];
    if (lore) {
      mergeAsk(proto, lore.ask);
      mergeChat(proto, lore.chat);
    }
  }
  // 52 個缺二階掌門的門派：裝上 rank2 與 P 類最終 rank1。
  installRank2Plan(zones);
  // 師父不需要 nokill：所有師父（含舊 13 派與星團四派）都拿掉 nokill；
  // 高階對手（>50 級）能否動手改由 combat.isProtected 判斷，擊殺照樣公告。
  for (const zone of Object.values(zones)) {
    for (const proto of Object.values(zone.npcs || {})) {
      if (proto.master && Array.isArray(proto.flags)) proto.flags = proto.flags.filter((f) => f !== 'nokill');
    }
  }
  return zones;
}

// 把 53 位師父的特殊功夫寫進 master.teaches（等級用師父等級；重複呼叫 idempotent）。
export function installSectArts(zones) {
  let count = 0;
  for (const [npcId, arts] of Object.entries(MASTER_ARTS)) {
    const zi = npcId.indexOf('/');
    const proto = zones[npcId.slice(0, zi)]?.npcs?.[npcId.slice(zi + 1)];
    if (!proto?.master) throw new Error(`installSectArts: 找不到師父 ${npcId}`);
    for (const art of arts) {
      if (!skills[art]) throw new Error(`installSectArts: ${npcId} 要教的 ${art} 不存在`);
      // 既有課程（例如本門內功）保留原本設定的上限，只補上沒教過的特殊功夫。
      if (!proto.master.teaches[art]) proto.master.teaches[art] = proto.level || 100;
      // 師父教這門特殊功夫，也要教它需要的基本功（例如教玉蜂針就教基本拳腳、教太極劍就教基本劍法），
      // 否則弟子拿著特殊功夫卻沒有基本功可練，永遠學不上去。
      for (const cat of skills[art]?.cats || []) {
        if (['sword', 'blade', 'whip', 'staff', 'unarmed', 'dodge', 'parry', 'spells', 'literate', 'pilot'].includes(cat) && !proto.master.teaches[cat]) {
          proto.master.teaches[cat] = proto.level || 100;
        }
      }
      count++;
    }
    // 師父本人也要真的會用（不只是教）：skills＋enable（打狗棒法、降龍十八掌、太極劍…）。
    applyArtsToProto(proto, arts);
  }
  return count;
}

// 把 RANK2_PLAN 的 52 位二階掌門（以及 P 類換上的最終 rank1）裝進 zones。
// 可重複呼叫：新 NPC 不重複建立、生怪不重複；既有角色的 master 會升到 rank2；aggressive 一律拿掉讓弟子能拜師。
export function installRank2Plan(zones) {
  for (let pi = 0; pi < RANK2_PLAN.length; pi++) {
    const plan = RANK2_PLAN[pi];
    const family = SECT_FAMILIES[plan.family] || OLD_FAMILY_INFO[plan.family];
    if (!family) throw new Error(`installRank2Plan: 未知門派 ${plan.family}`);
    const oldProto = (() => {
      const [z, k] = String(plan.oldRank1Id).split('/');
      return zones[z]?.npcs?.[k] || null;
    })();
    const forceName = family.force ? skills[family.force]?.name || family.name : family.name;
    const applyRole = (role, rank) => {
      if (!role) return;
      let proto;
      // 原本由 SECT_MASTERS 建立的 newNpc 入門師父（例如黃極、天劍、封山劍廬的舊掌門）升任 rank2 時，
      // 該 proto 不在原始 zones 裡；SECT_MASTERS 已被換成最終 rank1，所以這裡要按計畫補建。
      let create = !!role.newNpc;
      if (!create) { const [z, k] = String(role.npcId).split('/'); if (!zones[z]?.npcs?.[k]) create = true; }
      if (create) {
        const zoneId = role.room.split('/')[0];
        const roomKey = role.room.slice(zoneId.length + 1);
        const zone = zones[zoneId];
        const room = zone?.rooms?.[roomKey];
        if (!zone || !room) throw new Error(`installRank2Plan: 找不到房間 ${role.room}`);
        if (!zone.npcs || typeof zone.npcs !== 'object') zone.npcs = {};
        const key = role.key || role.npcId.split('/')[1];
        if (!zone.npcs[key]) {
          zone.npcs[key] = {
            name: role.name, title: role.title, ids: [role.name],
            desc: `${role.title || ''}${role.name}，${plan.name}${rank === 2 ? '的二階掌門' : '的新一代入門師父'}。`,
            gender: role.gender || (/娘|姑|師太|夫人|仙子|女/.test(role.name) ? 'female' : 'male'),
            level: role.level || 100, flags: [],
          };
        }
        if (!Array.isArray(room.spawns)) room.spawns = [];
        const full = `${zoneId}/${key}`;
        if (!room.spawns.some((s) => (s.npc || s.item) === key || (s.npc || s.item) === full)) room.spawns.push({ npc: key, max: 1 });
        proto = zone.npcs[key];
      } else {
        const [z, k] = String(role.npcId).split('/');
        proto = zones[z]?.npcs?.[k];
        if (!proto) throw new Error(`installRank2Plan: 找不到既有 NPC ${role.npcId}`);
      }
      if (!proto) return;
      // 原本由 SECT_MASTERS 建立的 newNpc 師父（如皇極門龍青雲）升任 rank2 時，仍套用原本的完整原作設定。
      const npcLore = NEW_NPC_LORE[role.npcId];
      if (npcLore) {
        if (npcLore.desc) proto.desc = npcLore.desc;
        mergeChat(proto, npcLore.chat);
        mergeAsk(proto, npcLore.ask);
      }
      // 既有角色（A/舊掌門）依計畫更新稱號；新角色已在建立時設定。
      if (role.title && proto.title !== role.title) proto.title = role.title;
      if (Array.isArray(proto.flags)) proto.flags = proto.flags.filter((x) => x !== 'aggressive');
      // 新角色或補缺詩；v39 檢查 rank1 的 poem；二階也一併補。
      if ((role.newNpc || role.needPoem || !proto.poem || !proto.poem.length) && (!proto.poem || !proto.poem.length)) {
        proto.poem = rank2Poem(proto.name, proto.title, family.name, pi + rank);
      }
      // 已正確設定為同門同階（例如保留的 rank1 秦霜、獨孤一方）就只補問答，不重設 master。
      if (proto.master?.family === plan.family && proto.master.rank === rank) {
        ensureAsk(proto, family, forceName);
        return;
      }
      // 由原 rank1 的 teachings 複製基本／內功／主修，讓新入門也能教本門 force 與基本功；
      // 原 rank1 已升 rank2 時保留他自己現有的 teaches，再加入新武學由 installSectArts 補。
      const base = { ...(oldProto?.master?.teaches || {}), ...(proto.master?.teaches || {}) };
      if (family.force) {
        const lv = proto.level || role.level || (oldProto?.level || 100);
        base.force = lv;
        base[family.force] = lv;
      }
      proto.master = {
        family: plan.family, rank,
        ...(rank === 2 ? { minExp: 5000, minContrib: 20 } : {}),
        teaches: base,
      };
      ensureAsk(proto, family, forceName);
      const lore = SECT_LORE[plan.family];
      if (lore) { mergeAsk(proto, lore.ask); mergeChat(proto, lore.chat); }
    };
    applyRole(plan.finalRank1, 1);
    applyRole(plan.finalRank2, 2);
  }
  return zones;
}

// 相關人士（非 53 位入門師父）：依原作設定也該會本派／家傳武功的既有 NPC。
export function installRelatedArts(zones) {
  let count = 0;
  for (const [npcId, arts] of Object.entries(NPC_ARTS)) {
    const zi = npcId.indexOf('/');
    const proto = zones[npcId.slice(0, zi)]?.npcs?.[npcId.slice(zi + 1)];
    if (!proto) throw new Error(`installRelatedArts: 找不到 NPC ${npcId}`);
    // 有些人（岳不群、東方不敗、楊逍、黃蓉、虛竹等）已成為二階掌門；其 NPC_ARTS 已併入 MASTER_ARTS，由 installSectArts 教／會。
    if (proto.master) continue;
    applyArtsToProto(proto, arts);
    count++;
  }
  return count;
}

// 讓野獸／機兵 NPC 真的使出獸爪、機兵打擊、野路拳的絕招（低頻率，作為戰鬥節奏變化）。
// 只補沒有同名 ability 的 NPC；原有菁英／首領招式順序不變，新招式排在最後。
const MONSTER_ABILITY_CHANCES = {
  'beast-claw': { pounce: 0.12, rend: 0.1 },
  'machine-strike': { overload: 0.1, saw: 0.12 },
  'wild-fist': { heihu: 0.12, kaoda: 0.1 },
};

export function installMonsterPerforms(zones) {
  for (const zone of Object.values(zones || {})) {
    for (const proto of Object.values(zone?.npcs || {})) {
      if (!proto?.skills || !proto.enable || proto.master) continue;
      for (const [art, chances] of Object.entries(MONSTER_ABILITY_CHANCES)) {
        if (proto.enable.unarmed !== art || (proto.skills[art] || 0) <= 0) continue;
        proto.abilities ||= [];
        for (const [key, chance] of Object.entries(chances)) {
          const pf = skills[art]?.performs?.[key];
          if (!pf || proto.abilities.some((ab) => ab.name === pf.name)) continue;
          proto.abilities.push({
            name: pf.name, kind: pf.kind, mult: pf.mult, chance,
            msg: String(pf.msg || '').replace(/\{HIY\}|\{NOR\}/g, ''),
          });
        }
      }
    }
  }
  return zones;
}

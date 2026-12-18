// 全本傳三級 aura（v98）：純武俠／丹武中轉・高武先天／凡人人界／獨立靈界。
// 只做資料與 zone overlay；世界 load 會把 z.aura 保留到 w.zones.get(id).aura。
export const AURAS = Object.freeze({
  mortal_wuxia: {
    id: 'mortal_wuxia', name: '純武俠', short: '武俠',
    desc: '金庸／古龍／風雲等純武俠諸界：靈氣稀薄，關閉修仙戰鬥系統，只憑武學與內功行走江湖。',
    cultivation: false, battle: 'martial', jingzhe: false, systems: false,
  },
  xiuzhen_hybrid: {
    id: 'xiuzhen_hybrid', name: '丹武中轉', short: '丹武',
    desc: '《金庸修真錄》丹武中轉：武學內功可折算「武道真元抗性」，修仙系統全面互通；書中仙可啟靈、洗脈。',
    cultivation: true, battle: 'hybrid', jingzhe: false, systems: true,
  },
  pili_high_martial: {
    id: 'pili_high_martial', name: '高武先天', short: '高武',
    desc: '苦境高武先天：儒道釋三教先天功體與修仙全面互通，辟邪神雷對魔染目標 +40%，保留苦境門派文化。',
    cultivation: true, battle: 'high_martial', jingzhe: false, systems: true,
  },
  mortal_thin: {
    id: 'mortal_thin', name: '凡人人界', short: '人界',
    desc: '凡人修仙傳・人界篇：靈氣稀薄但完整修仙；《驚蟄十二變》完整變身不可用，真靈古羽／精血殘片留待飛昇。',
    cultivation: true, battle: 'mortal_thin', jingzhe: false, systems: true,
  },
  spirit_rich: {
    id: 'spirit_rich', name: '獨立靈界', short: '靈界',
    desc: '獨立靈界續作：靈氣濃郁，修仙系統全開，《驚蟄十二變》完整變身可用；由飛昇玉簡匯入。',
    cultivation: true, battle: 'spirit', jingzhe: true, systems: true,
  },
});

export const AURA_RULES = Object.freeze({
  mortal_wuxia: { systems: false, cultivation: false, jingzhe: false, battle: 'martial', message: '此界靈氣稀薄／純武俠諸界關閉修仙系統，請往 w-xiuzhen、w-pili 或 w-fanren-human。' },
  xiuzhen_hybrid: { systems: true, cultivation: true, jingzhe: false, battle: 'hybrid', hybrid: true },
  pili_high_martial: { systems: true, cultivation: true, jingzhe: false, battle: 'high_martial', hybrid: true, bixie: true },
  mortal_thin: { systems: true, cultivation: true, jingzhe: false, battle: 'mortal_thin', hybrid: true, bixie: true },
  spirit_rich: { systems: true, cultivation: true, jingzhe: true, battle: 'spirit', hybrid: true, bixie: true },
});

// 明確指定；其餘傳入的 zone 一律歸 xiuzhen_hybrid（星團／王都等「合理」預設）。
export const MORTAL_WUXIA_ZONES = Object.freeze([
  'w-xiake', 'w-jianghu', 'w-fengyun', 'w-eastern', 'w-dream', 'w-kok', 'w-lost',
]);
const EXPLICIT_AURAS = Object.freeze({
  'w-xiuzhen': 'xiuzhen_hybrid',
  'w-pili': 'pili_high_martial',
  'w-fanren-human': 'mortal_thin',
});

export function auraForZone(zoneId) {
  if (EXPLICIT_AURAS[zoneId]) return EXPLICIT_AURAS[zoneId];
  if (MORTAL_WUXIA_ZONES.includes(zoneId)) return 'mortal_wuxia';
  return 'xiuzhen_hybrid';
}

// 可傳入 zone 物件 map、zone 陣列，或單一 zone；只寫 z.aura，不碰 world/rooms。
export function installAuras(zones) {
  if (!zones) return [];
  const list = Array.isArray(zones) ? zones : (zones instanceof Map ? [...zones.values()] : Object.values(zones));
  const out = [];
  for (const z of list) {
    if (!z || typeof z !== 'object' || !z.id) continue;
    z.aura = auraForZone(z.id);
    out.push(z.id);
  }
  return out;
}

export default AURAS;

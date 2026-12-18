// 《凡人修仙傳・人界篇》等級階梯（v94–v97 整合定案）。
// 本傳 L1–L458 武俠主體（練氣～築基）100% 不動；L459 起進入修真結丹／元嬰／化神。
// 既有 legacy REALMS（九階玩家突破表）保留作舊存檔相容；本檔是「境界階段／初期起跳」
// 的唯一顯示與檢核依據，供 fanren daemon、combat 大境界壓制、ascend export 共用。

export const FANREN_LEVEL_CAP = 1110;
export const UNIFIED_LEVEL_CAP = 4599;

// 三個高階大境界：初期起跳門檻、圓滿上限、境界壓制係數（同階 diff clamp ±45）。
export const FANREN_REALMS = [
  { id: 'jiedan', name: '結丹', min: 459, max: 665, mult: 2.0, suppress: 1.18, item: 'fanren/jindan', stages: ['初期', '中期', '後期', '圓滿'] },
  { id: 'yuanying', name: '元嬰', min: 666, max: 986, mult: 2.35, suppress: 1.42, item: 'fanren/yuanying', stages: ['初期', '中期', '後期', '圓滿'] },
  { id: 'huashen', name: '化神', min: 987, max: 1110, mult: 2.85, suppress: 1.72, item: 'fanren/huashen', stages: ['初期', '中期', '後期', '圓滿'] },
];

// 全階梯（統一顯示用修仙境界：L1–L4599；保留 FANREN_LEVEL_CAP=1110 供既有凡人驗證與測試相容）。
export const FANREN_LADDER = [
  { id: 'lianqi', name: '練氣', min: 1, max: 229, stages: ['初期', '中期', '後期', '圓滿'] },
  { id: 'zhuji', name: '築基', min: 230, max: 458, stages: ['初期', '中期', '後期', '圓滿'] },
  ...FANREN_REALMS,
  { id: 'lianxu', name: '煉虛', min: 1111, max: 1368, stages: ['初期', '中期', '後期', '圓滿'] },
  { id: 'heti', name: '合體', min: 1369, max: 1687, stages: ['初期', '中期', '後期', '圓滿'] },
  { id: 'daxing', name: '大乘', min: 1688, max: UNIFIED_LEVEL_CAP, stages: ['初期', '中期', '後期', '圓滿'] },
];

export const FANREN_SUBSTAGE_THRESHOLDS = Object.freeze({
  lianqi: [1, 60, 120, 180],
  zhuji: [230, 290, 350, 410],
  jiedan: [459, 500, 560, 620],
  yuanying: [666, 720, 800, 900],
  huashen: [987, 1020, 1060, 1090],
  lianxu: [1111, 1175, 1240, 1305],
  heti: [1369, 1450, 1530, 1610],
  daxing: [1688, 2200, 3000, 4000],
});

export function fanrenRealmOf(level) {
  const L = Math.max(1, Math.min(UNIFIED_LEVEL_CAP, Math.round(Number(level) || 1)));
  return FANREN_LADDER.find((r) => L >= r.min && L <= r.max) || FANREN_LADDER[FANREN_LADDER.length - 1];
}

export function fanrenSubStage(level) {
  const L = Math.max(1, Math.min(UNIFIED_LEVEL_CAP, Math.round(Number(level) || 1)));
  const realm = fanrenRealmOf(L);
  const th = FANREN_SUBSTAGE_THRESHOLDS[realm.id];
  if (!th) return L <= 229 ? '初期' : '中期';
  let idx = 0;
  for (let i = 0; i < th.length; i++) if (L >= th[i]) idx = i;
  return realm.stages[idx];
}

export function fanrenStageOf(level) {
  const realm = fanrenRealmOf(level);
  return `${realm.name}${fanrenSubStage(level)}`;
}

export function fanrenRealmIndex(level) {
  return FANREN_LADDER.findIndex((r) => r.id === fanrenRealmOf(level).id);
}

export function fanrenRealmGap(aLevel, bLevel) {
  return fanrenRealmIndex(aLevel) - fanrenRealmIndex(bLevel);
}

// 同階相對等級差 clamp(diff, -45, +45)；跨大境界另乘大境界壓制係數。
export function fanrenLevelGap(aLevel, bLevel) {
  const gap = fanrenRealmGap(aLevel, bLevel);
  const raw = Math.max(-45, Math.min(45, Math.round(Number(aLevel) - Number(bLevel))));
  if (gap === 0) return raw;
  const higher = gap > 0 ? fanrenRealmOf(aLevel) : fanrenRealmOf(bLevel);
  const base = higher.suppress || 1.2;
  return gap > 0 ? raw + 45 * (base - 1) * 4 : raw - 45 * (base - 1) * 4;
}

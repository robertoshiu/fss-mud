// 《凡人修仙傳》越級跳級與大境界瓶頸：相容入口（實作在 core/daemons/leveling.js）。
import leveling from './daemons/leveling.js';
export default leveling;
export const REALM_CAPS = leveling.REALM_CAPS;
export const REALM_BRACKETS = leveling.REALM_BRACKETS || leveling.REALM_CAPS;
export const MAX_LEAPFROG = leveling.MAX_LEAPFROG;
export const LEAPFROG_RATE = leveling.LEAPFROG_RATE;
export const MIN_LEAPFROG_DIFF = leveling.MIN_LEAPFROG_DIFF;
export const MIN_DAMAGE_SHARE = leveling.MIN_DAMAGE_SHARE;
export const BREAKTHROUGH_BUFFER = leveling.BREAKTHROUGH_BUFFER;
export const BREAKTHROUGH_BONUS_MAX = leveling.BREAKTHROUGH_BONUS_MAX;
export const getCurrentRealmCap = (...a) => leveling.getCurrentRealmCap(...a);
export const getRealmKey = (...a) => leveling.getRealmKey(...a);
export const getRealmInfo = (...a) => leveling.getRealmInfo(...a);
export const smallGapMultiplier = (...a) => leveling.smallGapMultiplier(...a);
export const onEnemyDefeated = (...a) => leveling.onEnemyDefeated(...a);
export const advanceRealmPercent = (...a) => leveling.advanceRealmPercent(...a);

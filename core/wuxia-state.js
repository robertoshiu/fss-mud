// 俠客古道三系統（押鏢 escort／左右互搏 hubo／奇經八脈 meridian）的玩家存檔欄位。
//
// 存檔相容：不另改 core/entity.js 的巨大建構子，而是把狀態放在既有的
// p.quests.wuxia（quests 整包會被 Player.toJSON 存下），並在 Player.prototype
// 上定義 p.hubo／p.huboLearned／p.meridians／p.escort／p.escortCooldown／
// p.escortDone 存取器；如此舊存檔讀入時會自動補預設值，toJSON 也會帶出
// 這些頂層欄位，Player.fromJSON 後仍可讀回相同狀態。
import { Player } from './entity.js';

export const WUXIA_KEY = 'wuxia';

export function getWuxia(p) {
  if (!p) return null;
  if (!p.quests || typeof p.quests !== 'object') {
    p.quests = { main: { step: 0, progress: {} }, sect: null, bounty: null, done: [] };
  }
  let s = p.quests[WUXIA_KEY];
  if (!s || typeof s !== 'object' || Array.isArray(s)) s = p.quests[WUXIA_KEY] = {};
  if (typeof s.hubo !== 'boolean') s.hubo = !!s.hubo;
  if (typeof s.huboLearned !== 'boolean') s.huboLearned = !!(s.huboLearned || s.hubo);
  if (!s.meridians || typeof s.meridians !== 'object' || Array.isArray(s.meridians)) s.meridians = {};
  if (s.escort !== null && s.escort !== undefined && (typeof s.escort !== 'object' || Array.isArray(s.escort))) s.escort = null;
  if (s.escort === undefined) s.escort = null;
  if (s.escort && !Array.isArray(s.escort.mobs)) s.escort.mobs = [];
  if (!Number.isFinite(s.escortCooldown)) s.escortCooldown = 0;
  if (!Number.isFinite(s.escortDone)) s.escortDone = 0;
  return s;
}

let defined = false;
export function defineWuxiaFields() {
  if (defined || !Player?.prototype) return;
  defined = true;
  const proto = Player.prototype;
  const def = (name, get, set) => {
    if (Object.prototype.hasOwnProperty.call(proto, name)) return;
    Object.defineProperty(proto, name, { configurable: true, enumerable: true, get, set });
  };
  def('hubo', function () { return !!getWuxia(this).hubo; }, function (v) { getWuxia(this).hubo = !!v; });
  def('huboLearned', function () { const s = getWuxia(this); return !!(s.huboLearned || s.hubo); }, function (v) {
    const s = getWuxia(this); s.huboLearned = !!v; if (!v) s.hubo = false;
  });
  def('meridians', function () { return getWuxia(this).meridians; }, function (v) {
    const s = getWuxia(this);
    s.meridians = v && typeof v === 'object' && !Array.isArray(v) ? { ...v } : {};
  });
  def('escort', function () { return getWuxia(this).escort || null; }, function (v) {
    const s = getWuxia(this);
    if (!v || typeof v !== 'object') { s.escort = null; return; }
    s.escort = { ...v, mobs: Array.isArray(v.mobs) ? [...v.mobs] : [] };
  });
  def('escortCooldown', function () { return getWuxia(this).escortCooldown || 0; }, function (v) { getWuxia(this).escortCooldown = Number.isFinite(Number(v)) ? Number(v) : 0; });
  def('escortDone', function () { return getWuxia(this).escortDone || 0; }, function (v) { getWuxia(this).escortDone = Math.max(0, Math.floor(Number(v) || 0)); });

  // toJSON 頂層也帶欄位（實際載入仍由 quests.wuxia 還原，雙重保險）。
  const orig = proto.toJSON;
  if (typeof orig === 'function' && !orig.__wuxiaWrapped) {
    const wrapped = function () {
      const o = orig.call(this);
      if (!o || typeof o !== 'object') return o;
      const s = getWuxia(this);
      o.hubo = !!s.hubo;
      o.huboLearned = !!(s.huboLearned || s.hubo);
      o.meridians = { ...s.meridians };
      o.escort = s.escort ? { ...s.escort, mobs: [...(s.escort.mobs || [])] } : null;
      o.escortCooldown = s.escortCooldown || 0;
      o.escortDone = s.escortDone || 0;
      return o;
    };
    wrapped.__wuxiaWrapped = true;
    proto.toJSON = wrapped;
  }
}

// 任何 import 這支模組的入口（daemon／測試）都會立刻掛上欄位。
defineWuxiaFields();

export { Player };

// 單機版 JSON 存檔匯出／匯入的純函式（不碰 DOM、不碰 localStorage，Node 也可測試）。
// 由 web/local.js 呼叫；多人的 WebSocket 版完全不會載入這個模組的寫入邏輯。
//
// 封裝格式：
// {
//   app: 'fss-mud', kind: 'single-player-save', version: 1, exportedAt: ISO,
//   payload: { prefix: 'fss-mud:', entries: { 'fss-mud:p:<id>': '<JSON 字串>', 'fss-mud:state': '<JSON 字串>', ... }, counts: {...} },
//   checksum: '<FNV-1a 32-bit hex>'
// }
// entries 的值維持 localStorage 原本的字串內容，因此可以完整還原；checksum 對 payload 的穩定序列化計算。

import { EDITION } from './edition.js';
import { savePrefixOf } from './brand.js';

export const SAVE_APP = 'fss-mud';
export const SAVE_KIND = 'single-player-save';
export const SAVE_VERSION = 1;
export const SAVE_PREFIX = savePrefixOf(EDITION);

// localStorage 中屬於「存檔」的鍵：角色、世界狀態、上次登入角色。
// fss-mud:ui:*（字級／面板等偏好）與 fss-mud:probe 不匯出，也不在匯入時被清掉。
export function isManagedSaveKey(key) {
  const k = String(key || '');
  return k === `${SAVE_PREFIX}state` || k === `${SAVE_PREFIX}last` || k.startsWith(`${SAVE_PREFIX}p:`);
}

export function isPlayerSaveKey(key) {
  return String(key || '').startsWith(`${SAVE_PREFIX}p:`);
}

// 穩定的 JSON 序列化（物件鍵排序），讓同一份 payload 在不同環境算出相同 checksum。
export function stableStringify(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map((v) => stableStringify(v)).join(',')}]`;
  const keys = Object.keys(value).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${stableStringify(value[k])}`).join(',')}}`;
}

// FNV-1a 32-bit：純 JS、瀏覽器與 Node 都可用，足够做存檔完整性／誤改偵測（不是密碼學簽章）。
export function fnv1a(text) {
  const s = String(text);
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

export function checksumOf(payload) {
  return fnv1a(stableStringify(payload));
}

// 接受 localStorage 的 entries map（key -> 字串），也接受實作 getItem(key) 的 Storage-like 物件。
function readRawEntries(input) {
  if (input && typeof input.getItem === 'function' && !Array.isArray(input)) {
    const raw = {};
    if (typeof input.length === 'number') {
      for (let i = 0; i < input.length; i++) {
        const k = input.key(i);
        if (typeof k === 'string') raw[k] = input.getItem(k);
      }
    } else {
      // 只有 getItem 的簡易 storage：用已知前綴逐一嘗試不太可行；要求呼叫端傳 entries map。
      throw new Error('Storage-like 物件需要可列舉的 key()/length，或請直接傳 entries 物件。');
    }
    return raw;
  }
  return input && typeof input === 'object' ? input : {};
}

export function collectSaveEntries(input) {
  const raw = readRawEntries(input);
  const entries = {};
  const keys = Object.keys(raw).filter((k) => isManagedSaveKey(k)).sort();
  for (const k of keys) {
    const v = raw[k];
    if (typeof v === 'string') entries[k] = v;
    else if (v !== undefined && v !== null) entries[k] = JSON.stringify(v);
  }
  return entries;
}

function validateRawEntries(entries, prefix = SAVE_PREFIX) {
  if (!entries || typeof entries !== 'object' || Array.isArray(entries)) throw new Error('存檔的 entries 必須是物件。');
  const players = [];
  for (const [key, value] of Object.entries(entries)) {
    if (!isManagedSaveKey(key)) throw new Error(`存檔含不支援的鍵：${key}`);
    if (typeof value !== 'string') throw new Error(`存檔鍵 ${key} 的值必須是字串。`);
    if (isPlayerSaveKey(key)) {
      const localId = key.slice(`${prefix}p:`.length);
      if (!localId) throw new Error('角色存檔鍵缺少角色 id。');
      let data;
      try { data = JSON.parse(value); } catch { throw new Error(`角色存檔 ${key} 不是合法 JSON。`); }
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error(`角色存檔 ${key} 格式錯誤。`);
      if (typeof data.name !== 'string' || !data.name.trim()) throw new Error(`角色存檔 ${localId} 缺少名字。`);
      if (data.id !== undefined && String(data.id) !== localId) throw new Error(`角色存檔 ${localId} 的 id 不一致。`);
      players.push(localId);
    } else if (key === `${prefix}state`) {
      let state;
      try { state = JSON.parse(value); } catch { throw new Error('世界狀態 state 不是合法 JSON。'); }
      if (!state || typeof state !== 'object' || Array.isArray(state)) throw new Error('世界狀態 state 格式錯誤。');
    }
  }
  if (!players.length) throw new Error('存檔中沒有任何角色，無法匯入。');
  // last 可能排在 p: 之前（鍵排序），所以等所有角色收集完再檢查。
  if (entries[`${prefix}last`] !== undefined) {
    const last = entries[`${prefix}last`];
    // BrowserStorage 的 last 直接存角色 id 字串（不是 JSON 編碼字串），維持原樣。
    if (typeof last !== 'string') throw new Error('last 必須是字串。');
    if (last && !players.includes(last)) throw new Error(`last 指向不存在的角色：${last}`);
  }
  return { players, counts: { players: players.length, hasState: entries[`${prefix}state`] !== undefined } };
}

// 從 localStorage entries 建立可下載的存檔物件；沒有角色時丟錯（不產生空包）。
export function buildSavePackage(input, { now = new Date(), prefix = SAVE_PREFIX } = {}) {
  const entries = collectSaveEntries(input);
  if (prefix !== SAVE_PREFIX) throw new Error(`不支援的存檔前綴：${prefix}`);
  const meta = validateRawEntries(entries, prefix);
  const payload = {
    prefix,
    entries,
    counts: { players: meta.players.length, hasState: entries[`${prefix}state`] !== undefined },
  };
  return {
    app: SAVE_APP,
    kind: SAVE_KIND,
    version: SAVE_VERSION,
    exportedAt: new Date(now).toISOString(),
    payload,
    checksum: checksumOf(payload),
  };
}

export function serializeSavePackage(pkg) {
  return JSON.stringify(pkg, null, 2);
}

export function buildSaveJson(input, opts = {}) {
  return serializeSavePackage(buildSavePackage(input, opts));
}

// 不丟錯的驗證；回傳 { ok, error?, package?, players?, counts? }。
export function validateSavePackage(input) {
  try {
    let pkg = input;
    if (typeof input === 'string') {
      try { pkg = JSON.parse(input); } catch { throw new Error('不是合法的 JSON 檔。'); }
    }
    if (!pkg || typeof pkg !== 'object' || Array.isArray(pkg)) throw new Error('存檔格式不是物件。');
    if (pkg.app !== SAVE_APP) throw new Error(`不是 ${SAVE_APP} 的存檔（app 不符）。`);
    if (pkg.kind !== SAVE_KIND) throw new Error('這不是單機版 JSON 存檔（kind 不符）。');
    if (pkg.version !== SAVE_VERSION) throw new Error(`不支援的存檔版本：${pkg.version}（目前支援 ${SAVE_VERSION}）。`);
    if (!pkg.payload || typeof pkg.payload !== 'object' || Array.isArray(pkg.payload)) throw new Error('存檔缺少 payload。');
    if (pkg.payload.prefix !== SAVE_PREFIX) throw new Error('存檔前綴不符（這是另一個版本的存檔），拒絕匯入。');
    if (typeof pkg.checksum !== 'string' || !/^[0-9a-f]{8}$/.test(pkg.checksum)) throw new Error('存檔缺少有效的 checksum。');
    if (pkg.checksum !== checksumOf(pkg.payload)) throw new Error('存檔校驗碼不符，資料可能已損壞或被修改。');
    const meta = validateRawEntries(pkg.payload.entries, SAVE_PREFIX);
    return { ok: true, package: pkg, players: meta.players, counts: meta.counts };
  } catch (e) {
    return { ok: false, error: e?.message || String(e) };
  }
}

export function parseSavePackage(input) {
  const r = validateSavePackage(input);
  if (!r.ok) throw new Error(r.error);
  return r.package;
}

// 純函式還原：不修改 currentEntries；先把封包完整驗證完才建立新 map。
// 只替換受管理的角色／state／last，保留 fss-mud:ui:*、probe 等非存檔鍵。
export function mergeSaveEntries(currentEntries, input) {
  const pkg = parseSavePackage(input);
  const current = currentEntries && typeof currentEntries === 'object' ? currentEntries : {};
  const next = {};
  for (const [k, v] of Object.entries(current)) {
    if (isManagedSaveKey(k)) continue;
    next[k] = v;
  }
  for (const [k, v] of Object.entries(pkg.payload.entries)) next[k] = v;
  return next;
}

// 方便測試／呼叫端：回傳新 entries 與封包資訊，絕不直接動 currentEntries。
export function importSaveEntries(currentEntries, input) {
  const pkg = parseSavePackage(input);
  const entries = mergeSaveEntries(currentEntries, pkg);
  return { entries, package: pkg, players: Object.keys(pkg.payload.entries).filter(isPlayerSaveKey).map((k) => k.slice(`${SAVE_PREFIX}p:`.length)) };
}

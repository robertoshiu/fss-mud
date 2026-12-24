// 網頁外殼：在瀏覽器裡直接跑遊戲核心，存檔放在 localStorage。由 tools/bundle.mjs 打包進 dist/fss-mud.html。

import { createWorld, restoreState } from '../core/index.js';
import { Session } from '../core/session.js';
import { EDITION } from './edition.js';
import { MemoryStorage } from '../core/storage-memory.js';
import {
  SAVE_PREFIX, buildSavePackage, serializeSavePackage, buildSaveJson, parseSavePackage,
  mergeSaveEntries, isManagedSaveKey, isPlayerSaveKey,
} from './save-transfer.js';

const PREFIX = SAVE_PREFIX;

function hasLocalStorage() {
  try {
    const k = PREFIX + 'probe';
    localStorage.setItem(k, '1');
    localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

function storageQuotaError(e) {
  const quota = e?.name === 'QuotaExceededError' || e?.code === 22 || e?.code === 1014;
  return new Error(quota
    ? '瀏覽器儲存空間不足（localStorage 已滿），這次進度沒有寫入；請先按「匯出」備份，並刪除不需要的舊存檔。'
    : `無法寫入 localStorage：${e?.message || e}`);
}

export class BrowserStorage extends MemoryStorage {
  constructor() {
    super({ passwordless: true });
    this.persistent = hasLocalStorage();
  }

  async loadPlayer(id) {
    if (!this.persistent) return super.loadPlayer(id);
    const s = localStorage.getItem(`${PREFIX}p:${id}`);
    return s ? JSON.parse(s) : null;
  }

  async savePlayer(id, data) {
    if (!this.persistent) return super.savePlayer(id, data);
    try {
      localStorage.setItem(`${PREFIX}p:${id}`, JSON.stringify(data));
      localStorage.setItem(`${PREFIX}last`, id);
    } catch (e) {
      throw storageQuotaError(e);
    }
  }

  async loadState() {
    if (!this.persistent) return super.loadState();
    const s = localStorage.getItem(`${PREFIX}state`);
    return s ? JSON.parse(s) : null;
  }

  async saveState(obj) {
    if (!this.persistent) return super.saveState(obj);
    try {
      localStorage.setItem(`${PREFIX}state`, JSON.stringify(obj));
    } catch (e) {
      throw storageQuotaError(e);
    }
  }

  lastId() {
    return this.persistent ? localStorage.getItem(`${PREFIX}last`) : null;
  }
}

// ---------- 單機 JSON 存檔匯出／匯入 ----------
// 純格式／校驗邏輯在 web/save-transfer.js；這裡只負責 localStorage 快照、覆寫與重新載入。
// 寫入前一定先完成 parseSavePackage（格式、角色 JSON、state JSON、checksum）驗證；
// 驗證失敗時不呼叫任何 localStorage.setItem/removeItem，既有存檔完整保留。

function snapshotManagedEntries() {
  if (!hasLocalStorage()) return {};
  const entries = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (typeof k === 'string' && isManagedSaveKey(k)) entries[k] = localStorage.getItem(k);
    }
  } catch {
    return {};
  }
  return entries;
}

function writeManagedEntries(nextManaged) {
  const before = snapshotManagedEntries();
  try {
    for (const k of Object.keys(before)) {
      if (!Object.prototype.hasOwnProperty.call(nextManaged, k)) localStorage.removeItem(k);
    }
    for (const [k, v] of Object.entries(nextManaged)) {
      if (typeof v === 'string') localStorage.setItem(k, v);
    }
  } catch (e) {
    // localStorage 寫入中途失敗（配額／隱私模式）：盡力還原到匯入前的快照。
    try {
      for (const k of Object.keys(snapshotManagedEntries())) {
        if (!Object.prototype.hasOwnProperty.call(before, k)) localStorage.removeItem(k);
      }
      for (const [k, v] of Object.entries(before)) localStorage.setItem(k, v);
    } catch {}
    throw new Error('無法寫入 localStorage，已保留原本存檔。');
  }
}

// 同步匯出目前 localStorage 內的存檔為封包物件；沒有角色或 localStorage 不可用時丟錯（不產生空包）。
export function exportSave() {
  if (!hasLocalStorage()) throw new Error('此瀏覽器不允許 localStorage，無法匯出存檔。');
  return buildSavePackage(snapshotManagedEntries(), { now: new Date() });
}

export function exportSaveJson() {
  return serializeSavePackage(exportSave());
}

// 同步匯入：驗證失敗（格式／checksum／角色 JSON）直接 throw，且不會改動既有存檔。
// 驗證成功才覆寫角色、state、last；fss-mud:ui:* 等偏好鍵不受影響。
export function importSave(json, { reload = true } = {}) {
  if (!hasLocalStorage()) throw new Error('此瀏覽器不允許 localStorage，無法匯入存檔。');
  const pkg = parseSavePackage(json); // ← 先完整驗證；這裡丟錯時尚未寫入任何東西
  const current = snapshotManagedEntries();
  const next = mergeSaveEntries(current, pkg);
  // 若封包沒有 last（例如手動整理過的存檔），以第一個角色作為上次登入角色。
  if (!next[`${PREFIX}last`]) {
    const first = Object.keys(next).filter(isPlayerSaveKey).sort()[0];
    if (first) next[`${PREFIX}last`] = first.slice(`${PREFIX}p:`.length);
  }
  // 記憶體中的世界仍是匯入前的舊進度：先停掉自動存檔與世界迴圈，避免重新載入瞬間
  // beforeunload／visibilitychange 又把舊存檔寫回，反而蓋掉剛匯入的存檔。
  const wasRunning = !!world;
  suppressAutoSave = true;
  world?.stop?.();
  try {
    writeManagedEntries(next);
  } catch (e) {
    suppressAutoSave = false;
    if (wasRunning) world?.start?.();
    throw e;
  }
  const result = {
    ok: true,
    exportedAt: pkg.exportedAt,
    players: Object.keys(next).filter(isPlayerSaveKey).map((k) => k.slice(`${PREFIX}p:`.length)),
    last: next[`${PREFIX}last`] || null,
  };
  if (reload && typeof window !== 'undefined' && typeof window.location?.reload === 'function') window.location.reload();
  return result;
}

export const importSaveJson = importSave;

function triggerDownload(filename, text) {
  const blob = new Blob([text], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// UI 按鈕入口：先 flush 目前世界，再下載 .json。
export async function downloadSaveFile() {
  if (world) await world.saveAll().catch(() => {});
  const json = exportSaveJson();
  const d = new Date();
  const p2 = (n) => String(n).padStart(2, '0');
  const stamp = `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}-${p2(d.getHours())}${p2(d.getMinutes())}${p2(d.getSeconds())}`;
  triggerDownload(`fss-mud${EDITION === 'full' ? '' : `-${EDITION}`}-save-${stamp}.json`, json);
  return json;
}

let world = null;
let ready = null;
// 匯入存檔後、重新載入前為 true：阻止 beforeunload／visibilitychange 把舊世界寫回 localStorage。
let suppressAutoSave = false;

function boot() {
  if (world) return ready;
  const storage = new BrowserStorage();
  world = createWorld({ storage, edition: EDITION, config: { cometEveryMin: 60, cometLastMin: 10 }, logger: (...a) => console.warn('[world]', ...a) });
  ready = restoreState(world).then(() => {
    world.start();
    const save = () => {
      if (suppressAutoSave) return;
      return world.saveAll().catch(() => {});
    };
    window.addEventListener('beforeunload', save);
    document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && save());
  });
  return ready;
}

export function connect(onMessage) {
  const conn = {
    cols: 80,
    panels: true,
    send: (text) => onMessage({ t: 'out', text }),
    data: (t, d) => onMessage({ t, d }),
    echo: (on) => onMessage({ t: 'echo', on }),
    close() {},
  };
  let session = null;
  const queue = [];
  boot().then(() => {
    session = new Session(world, conn);
    session.start();
    const last = world.storage.lastId();
    if (last) conn.send(`{CYN}（單機模式：資料存在這個瀏覽器裡。上次的角色代號是 ${last}，直接登入即可繼續。若這是別台裝置的存檔，可用上方「匯入存檔」還原。）{NOR}\n`);
    else if (!world.storage.persistent) conn.send('{HIR}（這個瀏覽器不允許 localStorage，關掉頁面後進度不會保留。）{NOR}\n');
    for (const t of queue.splice(0)) session.input(t);
  });
  return {
    send(text) {
      if (session) session.input(text);
      else queue.push(text);
    },
    resize(cols) {
      if (cols >= 20 && cols <= 400) conn.cols = Math.floor(cols);
    },
  };
}

if (typeof window !== 'undefined') {
  window.FSS_LOCAL = {
    connect,
    // 存檔匯出／匯入：按鈕、 console 或自動化測試都可直接呼叫。
    exportSave,
    exportSaveJson,
    importSave,
    importSaveJson,
    downloadSaveFile,
    exportSaveFile: downloadSaveFile,
  };
}

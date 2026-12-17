// 鹿鼎記補遺 aggregator（v89–v91）：三個子模組只新增／調整自己的內容，不覆蓋既有資料。
import { applyLudingOrgs } from './luding-orgs.js';
import { applyLudingMainline } from './luding-mainline.js';
import { applyLudingSide } from './luding-side.js';

export function applyLudingExtras(zone) {
  if (!zone || typeof zone !== 'object') return zone;
  for (const fn of [applyLudingOrgs, applyLudingMainline, applyLudingSide]) {
    if (typeof fn === 'function') fn(zone);
  }
  return zone;
}

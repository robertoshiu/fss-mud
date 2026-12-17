// 金庸十四部人物補遺 aggregator（v84）：四個子模組各自只新增／調整自己的內容，不覆蓋既有資料。
import { installJinyongArts } from './jinyong-arts.js';
import { applyJinyongBlank } from './jinyong-blank.js';
import { applyJinyongYitian } from './jinyong-yitian.js';
import { applyJinyongShediao } from './jinyong-shediao.js';
import { applyJinyongBixue } from './jinyong-bixue.js';

export function applyJinyongExtras(zone) {
  if (!zone || typeof zone !== 'object') return zone;
  if (zone.id === 'w-xiake') installJinyongArts(zone);
  for (const fn of [applyJinyongBlank, applyJinyongYitian, applyJinyongShediao, applyJinyongBixue]) {
    if (typeof fn === 'function') fn(zone);
  }
  return zone;
}

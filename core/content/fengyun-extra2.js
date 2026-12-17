// 風雲補遺 aggregator（v92–v93）：角色／場景與劇情／武學各自獨立，不覆蓋既有內容。
import { applyFengyunRoster2 } from './fengyun-roster2.js';
import { applyFengyunStories2 } from './fengyun-stories2.js';

export function applyFengyunExtras2(zone) {
  if (!zone || typeof zone !== 'object') return zone;
  applyFengyunRoster2(zone);
  applyFengyunStories2(zone);
  return zone;
}

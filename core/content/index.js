// 世界內容總表：所有區域、武功、表情、說明。

import common from './zones/common.js';
import village from './zones/village.js';
import capital from './zones/capital.js';
import mountains from './zones/mountains.js';
import wilds from './zones/wilds.js';
import ruins from './zones/ruins.js';
import ghost from './zones/ghost.js';
import starport from './zones/starport.js';
import tower from './zones/tower.js';
import eastwood from './zones/eastwood.js';
import abyss from './zones/abyss.js';
import peak from './zones/peak.js';
import hasuha from './zones/hasuha.js';
import fillmore from './zones/fillmore.js';
import gate from './zones/gate.js';
import wPili from './zones/w-pili.js';
import wEastern from './zones/w-eastern.js';
import wDream from './zones/w-dream.js';
import wJianghu from './zones/w-jianghu.js';
import wXiake from './zones/w-xiake.js';
import wFengyun from './zones/w-fengyun.js';
import wLost from './zones/w-lost.js';
import wKok from './zones/w-kok.js';
import wXiuzhen from './zones/w-xiuzhen.js';
import fanrenWorld from './fanren-world.js';
import sims from './sims.js';
import skills from './skills.js';
import emotes from './emotes.js';
import help from './help.js';
import poems from './poems.js';
import LODGES from './lodges.js';
import { SECT_LODGES, installSects, installSectArts, installRelatedArts, installMonsterPerforms } from './sects.js';
import { installRelatedManuals } from './related-arts.js';
import { FAMILY_DESC } from './sect-lore.js';
import { installSectItems } from './sect-items.js';
import { installLevelLoot } from './level-loot.js';
import { installLevelRebalance } from './level-rebalance.js';
import { FAMILIES } from '../realms.js';
import { installFanrenArts } from './fanren-arts.js';
import { installAuras } from './aura.js';
import { installXiuzhenBridge } from './xiuzhen-bridge.js';
import { applyAllPerformRenames } from './perform-renames.js';
import { applyOuterStories } from './outer-stories.js';
import { installWeaponSchools } from './weapon-schools.js';
import { installTrainingGrounds } from './training-grounds.js';

// 《凡人修仙傳・人界篇》19 派內功／21 門鎮派武學（v94）：在 SECT_ZONES 與 installSects 之前注入 skills。
installFanrenArts(skills);

// 新門派的休息處合併進 LODGES（同一個物件，service 與測試都看得到）。
Object.assign(LODGES, SECT_LODGES);

// 把新門派的入門師父掛到既有 NPC、新師父放進房間生怪（寫入的是上面 import 的區域內容）。
const SECT_ZONES = {
  capital,
  mountains,
  'w-eastern': wEastern,
  'w-dream': wDream,
  'w-jianghu': wJianghu,
  'w-xiake': wXiake,
  'w-fengyun': wFengyun,
  'w-kok': wKok,
  'w-lost': wLost,
  'w-xiuzhen': wXiuzhen,
  'w-pili': wPili,
  'w-fanren-human': fanrenWorld,
  // 模擬玩家的手套／靴子／配飾也要注入這三個基礎區域（遺跡獵人、星際流浪者、機甲學院）。
  ruins,
  wilds,
  hasuha, fillmore,
};
// v98：全本傳三級 aura 與《金庸修真錄》丹武中轉／書中仙 overlay（在 installSects 前套用，不改既有 install 順序）。
installAuras(SECT_ZONES);
installXiuzhenBridge(SECT_ZONES);
installSects(SECT_ZONES);
installSectArts(SECT_ZONES);
installRelatedArts(SECT_ZONES);
installMonsterPerforms({
  eastwood, abyss, peak, hasuha, fillmore, ruins, wilds, village, gate, ghost, starport, capital, mountains,
  'w-eastern': wEastern, 'w-dream': wDream, 'w-jianghu': wJianghu, 'w-xiake': wXiake,
  'w-fengyun': wFengyun, 'w-kok': wKok, 'w-lost': wLost, 'w-xiuzhen': wXiuzhen, 'w-pili': wPili, sim: sims,
});
installSectItems(SECT_ZONES);
installRelatedManuals(SECT_ZONES);
// 原作戰力重構（等級上限 459、二階掌門與高階人物上調、T8 黃裳／童貫、棄天帝本體）：
// 必須在掉落分級之前套用，讓 installLevelLoot 與 world.validate 都看到新等級與新 NPC。
const REBALANCE_ZONES = {
  common, village, capital, mountains, wilds, ruins, ghost, starport, tower, eastwood,
  abyss, peak, hasuha, fillmore, gate, 'w-eastern': wEastern, 'w-dream': wDream, 'w-jianghu': wJianghu,
  'w-xiake': wXiake, 'w-fengyun': wFengyun, 'w-kok': wKok, 'w-lost': wLost,
  'w-xiuzhen': wXiuzhen, 'w-pili': wPili, sim: sims,
  'w-fanren-human': fanrenWorld,
};
installLevelRebalance(REBALANCE_ZONES, skills);
// 所有武功檔（含 extra-sects、jinyong-arts、fengyun-arts2、gulong-arts、fanren-arts）合併完畢後統一套用更名補丁。
applyAllPerformRenames(skills);
// L140–459 練功地：接在既有死路後面的 12 個環狀練功區（48 房）與銜接等級空窗的兵器。
// 放在戰力重構之後、掉落分級之前：等級照這裡寫的，掉落和其他怪物一樣依等級帶分配。
installTrainingGrounds({ capital, 'w-xiake': wXiake, 'w-jianghu': wJianghu, 'w-eastern': wEastern, 'w-fengyun': wFengyun, 'w-xiuzhen': wXiuzhen, 'w-pili': wPili });
// 所有可擊殺角色（含野獸、NPC、師父、模擬玩家）依等級帶平均分配新防具與既有裝備掉落。
installLevelLoot({
  common, village, capital, mountains, wilds, ruins, ghost, starport, tower, eastwood,
  abyss, peak, hasuha, fillmore, gate, 'w-eastern': wEastern, 'w-dream': wDream, 'w-jianghu': wJianghu,
  'w-xiake': wXiake, 'w-fengyun': wFengyun, 'w-kok': wKok, 'w-lost': wLost,
  'w-xiuzhen': wXiuzhen, 'w-pili': wPili, sim: sims,
  'w-fanren-human': fanrenWorld,
});
// 星團本土六個外圍區域（mountains／wilds／ruins／eastwood／abyss／peak）支線、獎勵物品與遺跡友善 NPC：
// 在所有 install 流程之後套用，避免新 NPC／物品被戰力重構或掉落分級改寫。
applyOuterStories({ mountains, wilds, ruins, eastwood, abyss, peak });
// 弱勢武器流派擴充（鞭／杖槍／法寶／光劍）：新武功與各坊市商店的學習秘笈。
installWeaponSchools(skills, { 'w-fanren-human': fanrenWorld, fillmore });
// 門派簡介（help family 會顯示）；舊 13 派與新 40 派都補。
for (const [id, desc] of Object.entries(FAMILY_DESC)) if (FAMILIES[id] && desc) FAMILIES[id].desc = desc;

export default {
  zones: [common, village, capital, mountains, wilds, ruins, ghost, starport, tower, eastwood, abyss, peak, hasuha, fillmore, gate, wEastern, wDream, wJianghu, wXiake, wFengyun, wLost, wPili, wKok, wXiuzhen, fanrenWorld, sims],
  skills,
  emotes,
  help,
  poems,
};

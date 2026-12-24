// 建立世界：註冊 daemon、指令、載入內容。伺服器版與單機版共用。

import { World } from './world.js';
import { Session } from './session.js';
import { getContent } from './content/build.js';
import skills from './daemons/skills.js';
import combat from './daemons/combat.js';
import life from './daemons/life.js';
import death from './daemons/death.js';
import move from './daemons/move.js';
import login from './daemons/login.js';
import rank from './daemons/rank.js';
import channel from './daemons/channel.js';
import emote from './daemons/emote.js';
import nature from './daemons/nature.js';
import cultivate from './daemons/cultivate.js';
import quest from './daemons/quest.js';
import fatima from './daemons/fatima.js';
import mecha from './daemons/mecha.js';
import nation from './daemons/nation.js';
import social from './daemons/social.js';
import nav from './daemons/nav.js';
import team from './daemons/team.js';
import tower from './daemons/tower.js';
import story from './daemons/story.js';
import items from './daemons/items.js';
import guide from './daemons/guide.js';
import ui from './daemons/ui.js';
import here from './daemons/here.js';
import duel from './daemons/duel.js';
import service from './daemons/service.js';
import require from './daemons/require.js';
import sim from './daemons/sim.js';
import shikigami from './daemons/shikigami.js';
import track from './daemons/track.js';
import wuxia from './daemons/wuxia.js';
import escort from './daemons/escort.js';
import jobtree from './daemons/jobtree.js';
import enchant from './daemons/enchant.js';
import formation from './daemons/formation.js';
import treasure from './daemons/treasure.js';
import std from './commands/std.js';
import usr from './commands/usr.js';
import skillCmds from './commands/skill.js';
import worldCmds from './commands/world.js';
import wiz from './commands/wiz.js';
import navCmds from './commands/nav.js';
import shikigamiCmds from './commands/shikigami.js';
import trackCmds from './commands/track.js';
import wuxiaCmds from './commands/wuxia.js';
import kokCmds from './commands/kok.js';
import treasureCmds from './commands/treasure.js';
import rankingCmds from './commands/ranking.js';
import weilu from './daemons/weilu.js';
import weiluCmds from './commands/weilu.js';
import fanren from './daemons/fanren.js';
import fanrenCmds from './commands/fanren.js';
import leveling from './daemons/leveling.js';
import levelingCmds from './commands/leveling.js';
import sect from './daemons/sect.js';
import sectCmds from './commands/sect.js';
import security from './daemons/security.js';
import securityCmds from './commands/security.js';

export function createWorld(opts = {}) {
  const edition = opts.edition || opts.config?.edition || opts.content?.edition;
  const w = new World({ ...opts, config: { ...(opts.config || {}), edition } });
  const daemons = { skills, combat, life, death, move, login, rank, channel, emote, nature, cultivate, quest, fatima, mecha, nation, social, nav, team, tower, story, items, guide, ui, here, duel, service, require, sim, shikigami, track, wuxia, escort, jobtree, enchant, formation, treasure, weilu, fanren, leveling, sect, security };
  for (const [name, d] of Object.entries(daemons)) w.registerDaemon(name, Object.create(d));
  for (const list of [std, usr, skillCmds, worldCmds, navCmds, wiz, shikigamiCmds, trackCmds, wuxiaCmds, kokCmds, treasureCmds, rankingCmds, weiluCmds, fanrenCmds, levelingCmds, sectCmds, securityCmds]) w.registerCommands(list.filter((c) => !w.ed.disabledCommands.includes(c.name)));
  w.load(opts.content || getContent(w.ed.id));
  // 遺跡寶箱／開鎖工具：在房間與模擬玩家生成後以 runtime 注入既有房間（不改 zone 原始檔）。
  w.d.treasure.install(w);
  return w;
}

// 讀入存檔的世界狀態（國家、據點、排行榜、劍聖…）
export async function restoreState(w) {
  const s = await w.storage.loadState();
  if (s) Object.assign(w.state, s);
  if (!w.state.epoch) w.state.epoch = Date.now();
  if (w.state.comet?.active === undefined) w.state.comet = null;
  w.d.nation.restoreGuards();
}

export { World, Session };

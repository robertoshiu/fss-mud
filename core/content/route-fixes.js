// 任務與地圖路線倒置 Phase 1（設計書 §3）：
// 主幹道無「無條件主動怪」；前哨接任 → 深入敵區 → 終點決戰。
// 這裡只調整「生怪房／proto 的條件敵對」，不改 NPC 等級、不改任務資料。
// 條件式 aggressiveWhen 由 core/daemons/life.js 的 canAggro() 判斷：
//   { story:'劇情線 id', minStep, maxStep }（step 是 0 起的目前步驟，含端點）
//   { any:[cond,...] } 可組合多條劇情線。
// NPC 仍保留 flags 的 aggressive，因此劇情內條件成立時照常主動出手；條件外視為中立。

const spawnKey = (s) => s?.npc || s?.item || s?.id || null;
const matchSpawn = (zone, s, npcKey) => {
  if (!s) return false;
  const key = spawnKey(s);
  return key === npcKey || key === `${zone.id}/${npcKey}`;
};
const findSpawn = (zone, roomKey, npcKey) => {
  const room = zone.rooms?.[roomKey];
  if (!room) throw new Error(`route-fixes: room not found ${zone.id}/${roomKey}`);
  const spawns = (room.spawns ||= []);
  return spawns.find((s) => matchSpawn(zone, s, npcKey));
};

const findProto = (zone, npcKey) => {
  const p = zone.npcs?.[npcKey];
  if (!p) throw new Error(`route-fixes: npc proto not found ${zone.id}/${npcKey}`);
  return p;
};

export function applyRouteFixes(zoneId, zone) {
  const ops = ROUTE_FIXES[zoneId];
  if (!ops) return;
  for (const [op, key, a, b] of ops) {
    if (op === 'move') {
      const from = zone.rooms?.[a];
      const to = zone.rooms?.[b];
      if (!from || !to) throw new Error(`route-fixes: move rooms missing ${zoneId}:${key} ${a}->${b}`);
      const spawns = (from.spawns ||= []);
      const idx = spawns.findIndex((s) => matchSpawn(zone, s, key));
      if (idx < 0) throw new Error(`route-fixes: spawn not found ${zoneId}/${a}:${key}`);
      const [spawn] = spawns.splice(idx, 1);
      const dest = (to.spawns ||= []);
      const existing = dest.find((s) => s && spawnKey(s) === spawnKey(spawn));
      if (existing) existing.max = (existing.max || 1) + (spawn.max || 1);
      else dest.push({ ...spawn });
    } else if (op === 'remove') {
      const room = zone.rooms?.[a];
      if (!room) throw new Error(`route-fixes: remove room missing ${zoneId}/${a}`);
      const spawns = (room.spawns ||= []);
      const idx = spawns.findIndex((s) => matchSpawn(zone, s, key));
      if (idx < 0) throw new Error(`route-fixes: spawn not found ${zoneId}/${a}:${key}`);
      spawns.splice(idx, 1);
    } else if (op === 'max') {
      const spawn = findSpawn(zone, a, key);
      if (!spawn) throw new Error(`route-fixes: spawn not found for max ${zoneId}/${a}:${key}`);
      spawn.max = (spawn.max || 1) + b;
    } else if (op === 'cond') {
      const proto = findProto(zone, key);
      proto.aggressiveWhen = a;
    } else if (op === 'neutral') {
      const proto = findProto(zone, key);
      proto.flags = (proto.flags || []).filter((f) => f !== 'aggressive');
    } else {
      throw new Error(`route-fixes: unknown op ${op}`);
    }
  }
  // 主動怪退到旁支後，原本的主幹道房可能只剩出口；補一塊可 look 的指路牌，維持城鎮／官道的市井感。
  for (const roomKey of FURNISH_ROOMS[zoneId] || []) {
    const room = zone.rooms?.[roomKey];
    if (!room || (room.spawns || []).length) continue;
    (room.spawns ||= []).push({ item: 'common/road-sign', max: 1 });
  }
}

const FURNISH_ROOMS = {
  'w-dream': ['castle-gate', 'clock-town'],
  'w-fengyun': ['arena', 'cloud-ladder', 'gate-plaza', 'wind-eye'],
  'w-jianghu': ['shaolin-gate'],
  'w-kok': ['north-gate'],
  'w-lost': ['mist-marsh'],
  'w-pili': ['bamboo', 'fengling', 'wasteland'],
  'w-xiake': ['lingjiu-gate', 'miao-road', 'tianshan-foot'],
};

export const ROUTE_FIXES = {
  // ── w-lost：鬼魅森林不再封死唯一出口；主幹道／聖堂鐘樓線安全 ──
  'w-lost': [
    // 鬼魅幽影（鬼魅森林）退出 mist-marsh／royal-library 主幹道，改駐側翼古墓與外圍沼道。
    ['move', 'mist-shade', 'mist-marsh', 'catacombs'],
    ['move', 'mist-shade', 'royal-library', 'train-58'],
    // 坎德斯亡兵是主幹道守兵，改為可挑戰但不主動撲人。
    ['neutral', 'drowned-soldier'],
    // 闇黑騎士只在「淨化王道亡騎」擊殺步驟主動；其餘時候讓路給鐘樓／聖堂。
    ['cond', 'death-knight', { story: 'w-lost', minStep: 0, maxStep: 0 }],
    // 聖堂石像鬼只在「奪回聖鐘鐘舌」收集步驟主動；收集完退開，讓玩家上鐘樓覆命。
    ['cond', 'gargoyle', { story: 'w-lost', minStep: 1, maxStep: 1 }],
  ],

  // ── w-fengyun：城內主幹道／中心廣場無無條件主動怪；天門參拜路線暢通 ──
  'w-fengyun': [
    // 狼山悍匪退回狼山黑松嶺（城外），不再守城西長街。
    ['remove', 'cloud-harpy', 'cloud-ladder'],
    // 金錢幫死士退出中心廣場與探花詩台，移入金錢幫黃衣室（旁支）。
    ['remove', 'lost-challenger', 'gate-plaza'],
    ['move', 'lost-challenger', 'arena', 'ring-earth'],
    // 蝙蝠島暗衛退出興雲莊書閣（通往中華閣無名），留蝙蝠島暗室。
    ['remove', 'storm-puppet', 'sutra-pavilion'],
    // 西方魔教刺客退到紫禁之巔，太和殿階／天門可安全通行。
    ['move', 'gale-fiend', 'wind-eye', 'summit'],
  ],

  // ── w-dream：御法宗外門鎮無刀手封路；張天師／晴明路線安全 ──
  'w-dream': [
    // 絕刀盟刀手移入影魔塔・絕刀殿（絕刀盟旁支），外門鎮與天劍派山門讓路。
    ['move', 'clockwork-soldier', 'castle-gate', 'hourglass'],
    ['move', 'clockwork-soldier', 'clock-town', 'hourglass'],
    // 影魔侍從退出魔界之門（晴明所在），移入絕刀殿外圍。
    ['move', 'nightmare-shade', 'rift-edge', 'hourglass'],
    // 龍泉妖魅退出龍泉湖／影魔塔下主路，移到迷藏林支線（掉落物不變）。
    ['move', 'moon-jelly', 'moon-lake', 'candy-forest'],
    ['move', 'moon-jelly', 'star-desert', 'syrup-falls'],
  ],

  // ── w-xiuzhen：五嶽祭壇心魔移旁支試煉，大雷音寺路線安全 ──
  'w-xiuzhen': [
    ['move', 'xinmo', 'taishan-altar', 'qin-tomb'],
  ],

  // ── w-kok：紅石城神殿前主路不再被動態騎士封死 ──
  'w-kok': [
    ['move', 'bandit-knight', 'north-gate', 'shiver-forest'],
  ],

  // ── w-jianghu：衡山城／長江北渡口／泰山主幹道安全；五嶽線 step2/4/5 可完成 ──
  'w-jianghu': [
    // 叛派弟子只在主線 step0「揪出叛派」主動；其餘故事（含五嶽線問劉正風）不堵路。
    ['cond', 'renegade', { story: 'w-jianghu', minStep: 0, maxStep: 0 }],
    // 神教教眾／黑木崖守衛退出黑木崖下（向問天），移入風雷關深處；長江北渡口不再有無條件主動怪。
    ['move', 'cult-disciple', 'crossroads', 'cliff-gate'],
    ['move', 'cult-disciple', 'blackwood-foot', 'cliff-gate'],
    ['remove', 'cliff-guard', 'blackwood-foot'],
    // 少林叛僧退出少林山門，改駐嵩山峻極禪院深處；方證大師可安全參見。
    ['move', 'renegade-monk', 'shaolin-gate', 'songshan-temple'],
    // 嵩山派弟子只在五嶽線 step3「懸空寺」主動；衡山城／十八盤的巡邏 spawn 收回峻極禪院，
    // 並補足 max 讓 step3 的 4 名擊殺目標一次到位。
    ['cond', 'songshan-disciple', { story: 'w-jianghu-wuyue', minStep: 3, maxStep: 3 }],
    ['remove', 'songshan-disciple', 'hengshan-town'],
    ['remove', 'songshan-disciple', 'taishan-path'],
    ['max', 'songshan-disciple', 'songshan-temple', 3],
    // 丁勉在五嶽線 step4（第 5 步「十八盤」）才主動敵對；問劉正風／定閒／天門時不堵泰山十八盤。
    ['cond', 'ding-mian', { story: 'w-jianghu-wuyue', minStep: 4, maxStep: 4 }],
    // 費彬在五嶽線 step1（第 2 步「衡山城外」）或護手支線 step1 才主動；step0 問劉正風／曲洋時中立。
    ['cond', 'fei-bin', { any: [
      { story: 'w-jianghu-wuyue', minStep: 1, maxStep: 1 },
      { story: 'w-jianghu-side-armor', minStep: 1, maxStep: 1 },
    ] }],
  ],

  // ── w-xiake：神龍島／靈鷲宮／五毒教／絕情谷／古墓／雅克薩動線全面倒置修正 ──
  'w-xiake': [
    // 神龍島：蘇荃與發任務的陸高軒退到安全前哨「東海・舟行」（sea-route，往沙灘前的中繼）；
    // 神龍殿只留洪安通與教眾，動線：舟行問蘇荃 → 沙灘胖瘦頭陀 → 神龍殿洪安通。
    ['move', 'su-quan', 'shenlong-hall', 'sea-route'],
    ['move', 'lu-gaoxuan', 'shenlong-hall', 'sea-route'],
    // 西關劫匪只在主線 step1「西關破匪」主動；交鏢去襄陽（step2）時讓路。
    ['cond', 'bandit', { story: 'w-xiake', minStep: 1, maxStep: 1 }],
    // 西夏一品堂殺手退出亂石山道，集中到慕容暗巷（旁支）。
    ['move', 'killer', 'mountain-road', 'mansion-wall'],
    // 白駝山蛇奴／毒蛇／歐陽克／歐陽鋒只在主線 step5–6 蛇谷、決戰西毒主動；
    // 其餘故事（五毒教、靈鷲宮等）經過崑崙山道時不封路。
    ['cond', 'snake-servant', { story: 'w-xiake', minStep: 5, maxStep: 6 }],
    ['cond', 'venom-snake', { story: 'w-xiake', minStep: 5, maxStep: 6 }],
    ['cond', 'ouyang-ke', { story: 'w-xiake', minStep: 5, maxStep: 6 }],
    ['cond', 'ouyang-feng', { story: 'w-xiake', minStep: 5, maxStep: 6 }],
    // 絕情谷綠衣弟子與公孫止只在賞善罰惡 step0「絕情谷罰惡」主動；step1 問公孫綠萼時中立。
    ['cond', 'manor-disciple', { story: 'w-xiake-shanfa', minStep: 0, maxStep: 0 }],
    ['cond', 'gongsun-zhi', { story: 'w-xiake-shanfa', minStep: 0, maxStep: 0 }],
    // 李莫愁不再主動堵活死人墓墓道（仍可挑戰／擊殺；古墓線送丹給楊過可安全通行）。
    ['neutral', 'li-mochou'],
    // 烏老大／洞島群豪退出靈鷲宮宮門與天山腳直達大殿的路，改駐縹緲峰斷崖（旁支）。
    ['move', 'island-rebel', 'tianshan-foot', 'piaomiao-cliff'],
    ['move', 'island-rebel', 'lingjiu-gate', 'piaomiao-cliff'],
    ['move', 'wu-laoda', 'lingjiu-gate', 'piaomiao-cliff'],
    // 崆峒派弟子／韋一笑退出崑崙山道（通往天山／靈鷲宮與光明頂的主幹道），
    // 移入圍攻營與絕情谷鱷魚潭旁支（避免擋在光明頂秘道成昆的必經路）。
    ['move', 'kongtong-disciple', 'kunlun-pass', 'siege-camp'],
    ['move', 'wei-yixiao', 'kunlun-pass', 'croc-pit'],
    // 瘴林金蠍與五毒蟾蜍退入萬蛇窟（五毒教旁支）；金蠍尾掉落不變，step6 collect 仍可完成。
    ['move', 'golden-scorpion', 'miao-road', 'snake-cave'],
    ['move', 'poison-toad', 'miao-road', 'snake-cave'],
    // 羅剎兵／羅剎將軍只在雅克薩 step0–1 主動；step2 問蘇菲亞時讓路。
    ['cond', 'luosha-soldier', { story: 'w-xiake-yakesa', minStep: 0, maxStep: 1 }],
    ['cond', 'luosha-general', { story: 'w-xiake-yakesa', minStep: 0, maxStep: 1 }],
  ],

  // ── w-pili：煙雨長堤／不歸路／封靈島／天都／昊法修堂主幹道安全；滅境海殤君可達 ──
  'w-pili': [
    // 血榜殺手退出煙雨長堤與不歸路，移入葦蕩／落下孤燈旁支。
    ['move', 'blood-assassin', 'lake-dike', 'wild-reed'],
    ['move', 'blood-assassin', 'bamboo', 'luoxia-lamp'],
    // 炎熇兵燹退入海鯨島；封靈島炎熇台不再封死通往西丘／滅境海殤君的路。
    ['move', 'bingxian', 'fengling', 'haijing-isle'],
    // 封靈島與荒原的異度魔兵 spawn 收回深處魔城（火城／紅谷等原有 spawn 保留）。
    ['remove', 'demon-soldier', 'fengling'],
    ['remove', 'demon-soldier', 'wasteland'],
    // 劇場傀儡只在三劫線 step4（永夜劇場決戰地冥）主動；德風古道平時可安全通往昊法修堂，
    // 同時保留師門差事「劇場傀儡生在德風古道」的資料一致性。
    ['cond', 'theater-puppet', { story: 'w-pili-sanjie', minStep: 4, maxStep: 4 }],
    // 天都兵退回天都武君殿；君曼睩所在城門安全。
    ['move', 'tiandu-soldier', 'tiandu-gate', 'tiandu-hall'],
    // 歐陽家將／玉天璣只在英雄榜 step0「猜心園」主動；其他時候讓路給千邪洞（秦假仙）。
    ['cond', 'ouyang-guard', { story: 'w-pili-yingxiong', minStep: 0, maxStep: 0 }],
    ['cond', 'yu-tianji', { story: 'w-pili-yingxiong', minStep: 0, maxStep: 0 }],
    // 魔域鬼卒在英雄榜 step5「靈魅殿」與 step6「第四魔域」主動；血靈魔尊只在 step5、七重冥王只在 step6。
    ['cond', 'domain-ghoul', { story: 'w-pili-yingxiong', minStep: 5, maxStep: 6 }],
    ['cond', 'xueling-mozun', { story: 'w-pili-yingxiong', minStep: 5, maxStep: 5 }],
    ['cond', 'qichong-mingwang', { story: 'w-pili-yingxiong', minStep: 6, maxStep: 6 }],
    // 玄都魔衛只在魔劫線深入魔域（step0–4）主動；前往涼心居找白無垢時不堵玄都。
    ['cond', 'xuandu-guard', { story: 'w-pili-tianmo', minStep: 0, maxStep: 4 }],
  ],
};

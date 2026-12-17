// MAIN 第三章「萬界歸一」的終盤 Boss 與懸賞替補（v82）。
// 以 runtime installer 注入既有 fillmore 房間與世界，不改任何 zone 原檔；
// 由 quest.init 包裝 world.load 後呼叫（也导出供測試直接使用）。
import { NEW_GEAR_CHANCE, EXISTING_GEAR_CHANCE } from './level-loot.js';

export const MAIN_EXPANSION_ITEMS = {
  'star-sea-crown': {
    name: '星海遺冠', ids: ['star sea crown', 'star-sea-crown', '星海遺冠', '星海冠'], unit: '頂',
    desc: '由彗星本源凝成的星海遺冠，冠沿流轉著九個世界的微光。戴上它，彷彿能聽見萬界星門深處傳來的潮聲。',
    type: 'armor', armor: { slot: 'accessory', ac: 20 }, value: 160000, weight: 2,
  },
  'comet-source': {
    name: '彗星本源', ids: ['comet source', 'star source', '彗星本源', '本源'], unit: '枚',
    desc: '超維星影體內凝結的一枚本源結晶，裡面封存著史坦德彗星穿越萬界時留下的最初一縷光。',
    type: 'misc', value: 80000, weight: 1,
  },
  'comet-blade': {
    name: '彗星殘刃', ids: ['comet blade', 'star blade', '彗星殘刃', '殘刃'], unit: '柄',
    desc: '由彗星碎片鍛成的長劍，劍身如夜空中一線冷光；尋常兵器與它相觸，便會被星輝削去鋒芒。',
    type: 'weapon', weapon: { skill: 'sword', damage: 42 }, value: 60000, weight: 2,
  },
};

const COMET_ASKS = {
  '彗星本源|超維星影|星海|本源|萬界': '吾乃彗星本源中超維星影所化，是史坦德彗星穿越萬界時留下的最初殺意。九重光環、萬界星門、諸界英靈——都不過是吾醒來的養分。',
  '萬界|星門|星團|異界': '萬界星門連接著九個世界，而吾能從每一道回聲中學到新的形態。想站在萬界巔峰，就必須先擊敗吾。',
  '棄天帝|六天|神魔|宗師': '棄天帝、六天之神、諸界宗師……在彗星本源面前，神與魔、生與死，都不過是一瞬的光。',
};

function cometNpc({ key, name, title, level, desc, flags, weapon = 'comet-blade', drops, ask = true }) {
  return {
    name, title, ids: [key, 'comet ' + key, name], gender: 'none', level,
    desc,
    flags,
    skills: { sword: level, dodge: Math.max(1, level - 10), parry: Math.max(1, level - 5), force: level, unarmed: Math.max(1, level - 20), 'flying-sword': level, 'cloud-step': Math.max(1, level - 10) },
    enable: { sword: 'flying-sword', parry: 'flying-sword', dodge: 'cloud-step', force: 'force' },
    weapon,
    abilities: [
      { name: '超維星爆', kind: 'damage', mult: 3.2, chance: 0.14, charge: true, warn: '$N周身星光向掌心收束，九道星環在背後緩緩轉動——一線足以貫穿萬界的星光正在凝聚……', msg: '$N一掌推出，超維星爆化作一道貫穿天地的白虹，直取$n的$l！' },
      { name: '星海潮湧', kind: 'aoe', mult: 1.9, chance: 0.11, msg: '$N身后的星海骤然翻涌，无数星光如潮水般卷向四周，$n避无可避！' },
      ...(level >= 400 ? [{ name: '萬界歸一', kind: 'multi', hits: 3, mult: 1.0, chance: 0.1, msg: '$N雙手一合，九個世界的星光在掌間瞬間歸一，三道凝實星芒接連轟向$n的$l！' }] : []),
    ],
    drops,
    _levelLoot: true,
    chat: { chance: 0.03, lines: ['*星海在你耳邊低語。', '*超維星影靜靜注視著你，像在看一粒塵埃。', '萬界之上，仍有更深的黑暗。'] },
    ask: ask ? { ...COMET_ASKS, '超維星影|彗星本源': '超維星影是彗星本源在萬界回聲中凝出的形體；擊敗它，才算真正站在萬界巔峰。' } : undefined,
  };
}

export const MAIN_EXPANSION_NPCS = {
  'fillmore/comet-overlord': cometNpc({
    key: 'comet-overlord', name: '彗星本源・超維星影', title: '萬界巔峰・彗星本源', level: 420,
    desc: '紅岩高地深處，一團不屬於任何世界的星光在半空緩緩旋轉，星光中央立著一道由九界回聲凝成的人形——超維星影。它的面貌不斷變換：時而是棄天帝的毀滅神威，時而是三先天的劍光，時而是萬界宗師的孤傲背影；它睜開眼時，整座費摩爾皇都的星空都為之一暗。',
    flags: ['boss'], drops: [
      { item: 'star-sea-crown', chance: 1 },
      { item: 'comet-source', chance: 1 },
      { item: 'comet-blade', chance: 1 },
      { item: 'common/comet-core', chance: 1 },
      // v48 掉落規範：420 級（band 6）新防具＋既有防具。
      { item: 'w-fengyun/jinqian-gloves-b', chance: NEW_GEAR_CHANCE },
      { item: 'w-jianghu/worn-blue-gown', chance: EXISTING_GEAR_CHANCE },
    ],
  }),
  'fillmore/comet-herald': cometNpc({
    key: 'comet-herald', name: '超維星影・星骸副將', title: '彗星本源副將', level: 420,
    desc: '由超維星影散落星骸凝聚而成的副將，身披星光甲冑，手持一柄彗星殘刃。它不像本體那般不可名狀，卻同樣帶著令人窒息的星海威壓；凡是靠近紅岩高地最深處的人，都會先被它攔下。',
    flags: ['elite', 'spar'], drops: [
      { item: 'comet-source', chance: 0.6 },
      { item: 'comet-blade', chance: 0.25 },
      { item: 'common/comet-core', chance: 0.4 },
      { item: 'w-fengyun/jinqian-gloves-b', chance: NEW_GEAR_CHANCE },
      { item: 'w-jianghu/worn-blue-gown', chance: EXISTING_GEAR_CHANCE },
    ],
  }),
  'fillmore/comet-warden': cometNpc({
    key: 'comet-warden', name: '超維星影・星門守衛', title: '彗星本源守衛', level: 390,
    desc: '曾在萬界星門深處吸收過無盡回聲的星光守衛，身軀由半透明的星屑構成，手中長刃每次揮動都帶起九界的光影。它負責看守競技場地下的星門裂縫，不讓任何人打擾本體的甦醒。',
    flags: ['elite', 'spar'], drops: [
      { item: 'comet-blade', chance: 0.2 },
      { item: 'common/comet-core', chance: 0.35 },
      { item: 'hasuha/mhschool-gloves-b', chance: NEW_GEAR_CHANCE },
      { item: 'w-eastern/fengshan-robe', chance: EXISTING_GEAR_CHANCE },
    ],
  }),
  'fillmore/comet-stalker': cometNpc({
    key: 'comet-stalker', name: '彗星餘燼・追獵者', title: '彗星本源追獵者', level: 301,
    desc: '由彗星餘燼中誕生的追獵者，身形飄忽如夜色裡的一道流光。它沿著星門裂縫追蹤所有帶著異界氣息的人，據說被它盯上的人，連影子都會被星火灼出焦痕。',
    flags: ['elite', 'spar'], drops: [
      { item: 'common/comet-core', chance: 0.25 },
      { item: 'common/yuanying-fruit', chance: 0.4 },
      { item: 'w-dream/huangji-gloves-b', chance: NEW_GEAR_CHANCE },
      { item: 'w-eastern/xueyin-villa-robe', chance: EXISTING_GEAR_CHANCE },
    ],
  }),
  'fillmore/comet-beast': cometNpc({
    key: 'comet-beast', name: '彗星獸・星殼巨獸', title: '彗星本源妖獸', level: 230,
    desc: '一頭蜷伏在競技場地下星門裂縫旁的巨獸，背甲由彗星碎片層層堆疊而成，每一片甲殼裡都封著一顆微弱的星火。牠平時沉睡不動，一旦被驚醒，便會用星殼撞碎來者的兵刃。',
    flags: ['animal', 'elite'], drops: [
      { item: 'common/comet-crystal', chance: 0.5 },
      { item: 'common/rare-hide', chance: 0.3 },
      { item: 'common/comet-core', chance: 0.15 },
      { item: 'w-pili/daozong-gloves-b', chance: NEW_GEAR_CHANCE },
      { item: 'w-fengyun/baijian-robe', chance: EXISTING_GEAR_CHANCE },
    ],
  }),
};

export const MAIN_EXPANSION_SPAWNS = {
  'fillmore/red-rock': ['fillmore/comet-overlord', 'fillmore/comet-herald'],
  'fillmore/arena-undercroft': ['fillmore/comet-warden', 'fillmore/comet-stalker', 'fillmore/comet-beast'],
};

export function installMainExpansion(world) {
  if (!world || !world.protos || !world.rooms) return world;
  for (const [id, it] of Object.entries(MAIN_EXPANSION_ITEMS)) {
    const full = `fillmore/${id}`;
    if (!world.protos.has(full)) {
      world.protos.set(full, { ...it, id: full, kind: 'item', zone: 'fillmore' });
    }
  }
  for (const [full, npc] of Object.entries(MAIN_EXPANSION_NPCS)) {
    if (!world.protos.has(full)) {
      world.protos.set(full, { ...npc, id: full, zone: 'fillmore', kind: 'npc' });
    }
  }
  for (const [roomId, ids] of Object.entries(MAIN_EXPANSION_SPAWNS)) {
    const room = world.room(roomId);
    if (!room) continue;
    room.spawns ||= [];
    for (const full of ids) {
      if (!room.spawns.some((s) => s && s.id === full)) {
        room.spawns.push({ kind: 'npc', id: full, max: 1 });
      }
      // resetZone 已在 world.load 裡跑過，這裡直接生成尚未存在的實體。
      const exists = [...world.livings].some((l) => l && l.protoId === full && l.home === roomId && l.env);
      if (!exists) {
        const npc = world.clone(full);
        npc.home = roomId;
        npc.moveTo(room);
      }
    }
  }
  return world;
}

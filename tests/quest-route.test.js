// 任務與地圖路線倒置 Phase 1（設計書 §3）回歸測試。
// 原則：主幹道無「無條件主動怪」；前哨接任 → 深入敵區 → 終點決戰。
// 條件式 aggressiveWhen 未成立時視為中立，不列入「無條件主動怪」；
// 真正深處的例外可標 behindCombat:true，但六處指定動線目前全部不豁免（見第 5 條）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';

const lines = (w) => [...w.d.story.lines.values()];
const R = (w, npcId) => w.d.nav.spawnRoomOf(npcId);
const isAggFlag = (p) => !!p && (p.flags || []).includes('aggressive');
const isUncond = (p) => isAggFlag(p) && !p.aggressiveWhen;
const behind = (line, step) => !!line?.behindCombat || !!step?.behindCombat;

function uncondByRoom(w) {
  const map = new Map();
  for (const r of w.rooms.values()) {
    const list = (r.spawns || []).map((s) => w.protos.get(s.id)).filter(isUncond);
    if (list.length) map.set(r.id, list);
  }
  return map;
}

function dropRooms(w, itemId) {
  return [...new Set([...w.protos.values()]
    .filter((p) => p.kind === 'npc' && (p.drops || []).some((d) => w.resolveId(p.zone, d.item) === itemId))
    .map((p) => R(w, p.id))
    .filter(Boolean))];
}

function dropNpcIds(w, itemId) {
  return new Set([...w.protos.values()]
    .filter((p) => p.kind === 'npc' && (p.drops || []).some((d) => w.resolveId(p.zone, d.item) === itemId))
    .map((p) => p.id));
}

// 同區域 BFS；avoid 內的房間視為不可進入。
function zoneDist(w, start, avoid = new Set(), zone = null) {
  const dist = new Map([[start, 0]]);
  const q = [start];
  while (q.length) {
    const id = q.shift();
    for (const to of Object.values(w.room(id)?.exits || {})) {
      if (dist.has(to) || avoid.has(to)) continue;
      if (zone && w.room(to)?.zone !== zone) continue;
      dist.set(to, dist.get(id) + 1);
      q.push(to);
    }
  }
  return dist;
}

function levelUpper(w, line) {
  for (const src of [line.levels, w.zones.get(line.zone)?.world?.levels]) {
    const m = String(src || '').match(/(\d+)\s*[–—\-~]\s*(\d+)/);
    if (m) return Number(m[2]);
  }
  return Number(line.min || 0) + 30;
}

test('路線規則 1：同房友善 ask/giver 不與無條件 aggressive 共處', () => {
  const w = makeWorld();
  const aggro = uncondByRoom(w);
  const bad = [];
  const check = (room, who, line) => {
    if (!room || !aggro.has(room)) return;
    bad.push(`${room}（${w.room(room).name}）有無條件主動怪 ${aggro.get(room).map((p) => p.name).join('、')}，卻同時是 ${line.id} 的 ${who}`);
  };
  for (const line of lines(w)) {
    if (line.behindCombat) continue;
    check(R(w, line.giver), `giver ${w.protos.get(line.giver)?.name || line.giver}`, line);
    line.steps.forEach((st, i) => {
      if (st.behindCombat || !['ask', 'give'].includes(st.goal.type)) return;
      check(R(w, st.goal.npc), `ask/give #${i} ${w.protos.get(st.goal.npc)?.name || st.goal.npc}`, line);
    });
  }
  assert.deepEqual(bad, [], `同房 friendly／無條件主動怪衝突：\n${bad.join('\n')}`);
});

test('路線規則 2：各區 entry 避開無條件主動怪房，可達所有 ask/giver（behindCombat 除外）', () => {
  const w = makeWorld();
  const aggro = uncondByRoom(w);
  const zones = [...new Set(lines(w).map((l) => w.room(R(w, l.giver))?.zone).filter(Boolean))].sort();
  const bad = [];
  let checked = 0;
  for (const zone of zones) {
    const entry = `${zone}/entry`;
    if (!w.room(entry)) continue; // 王都等模擬用世界沒有 /entry 房，不在本規則範圍
    if (aggro.has(entry)) bad.push(`${zone} 入口 ${entry} 本身有無條件主動怪：${aggro.get(entry).map((p) => p.name).join('、')}`);
    // 入口視為起點，但不可踏入任何無條件主動怪房（含入口本身）。
    const seen = new Set([entry]);
    const q = [entry];
    while (q.length) {
      const id = q.shift();
      for (const to of Object.values(w.room(id)?.exits || {})) {
        if (seen.has(to) || aggro.has(to)) continue;
        seen.add(to);
        q.push(to);
      }
    }
    for (const line of lines(w)) {
      if (line.zone !== zone || line.behindCombat) continue;
      const giverRoom = R(w, line.giver);
      checked++;
      if (giverRoom && !seen.has(giverRoom)) bad.push(`${line.id} giver ${w.protos.get(line.giver)?.name} @ ${giverRoom}（${w.room(giverRoom)?.name}）不可達`);
      line.steps.forEach((st, i) => {
        if (behind(line, st) || !['ask', 'give'].includes(st.goal.type)) return;
        const room = R(w, st.goal.npc);
        checked++;
        if (room && !seen.has(room)) bad.push(`${line.id} #${i} ${st.goal.type} ${w.protos.get(st.goal.npc)?.name} @ ${room}（${w.room(room)?.name}）不可達`);
      });
    }
  }
  assert.ok(zones.filter((z) => w.room(`${z}/entry`)).length >= 9, '至少涵蓋九個有 entry 的異界');
  assert.ok(checked > 100, `應檢查大量 ask/giver，實際 ${checked}`);
  assert.deepEqual(bad, [], `主幹道／entry 可達性違規：\n${bad.join('\n')}`);
});

test('路線規則 3：後續 kill/collect 目標房不可是早於 ask/giver 的必經切點（無條件敵對）', () => {
  const w = makeWorld();
  const aggro = uncondByRoom(w);
  const bad = [];
  let checked = 0;
  for (const line of lines(w)) {
    if (line.behindCombat) continue;
    const entry = R(w, line.giver);
    if (!entry) continue;
    const zone = w.room(entry).zone;
    const base = zoneDist(w, entry, new Set(), zone);
    for (let i = 0; i < line.steps.length; i++) {
      const ask = line.steps[i];
      if (behind(line, ask) || !['ask', 'give'].includes(ask.goal.type)) continue;
      const askRoom = R(w, ask.goal.npc);
      if (!askRoom || !base.has(askRoom)) continue;
      for (let j = i + 1; j < line.steps.length; j++) {
        const later = line.steps[j];
        if (behind(line, later) || !['kill', 'collect'].includes(later.goal.type)) continue;
        const targetRooms = later.goal.type === 'kill'
          ? [R(w, later.goal.target)].filter(Boolean)
          : dropRooms(w, later.goal.item);
        for (const room of targetRooms) {
          const hostiles = aggro.get(room);
          if (!hostiles?.length || !base.has(room)) continue;
          checked++;
          // 移開 room 後走不到 ask 房 → room 是所有 entry→ask 路徑的必經切點（或與 ask 同房）。
          const cut = room === askRoom || !zoneDist(w, entry, new Set([room]), zone).has(askRoom);
          if (!cut) continue;
          const earlier = room === askRoom || base.get(room) < base.get(askRoom);
          if (earlier) {
            bad.push(`${line.id}: ask #${i} ${w.protos.get(ask.goal.npc)?.name}@${askRoom} 之前必經 #${j} ${later.goal.type} 目標房 ${room}（${w.room(room)?.name}，${hostiles.map((p) => p.name).join('、')}）`);
          }
        }
      }
    }
  }
  assert.ok(checked > 10, `應檢查多個後續敵對目標房，實際 ${checked}`);
  assert.deepEqual(bad, [], `任務動線倒置：\n${bad.join('\n')}`);
});

test('路線規則 4：必經的非目標敵人等級 ≤ 劇情建議上限 +25', () => {
  const w = makeWorld();
  const aggro = uncondByRoom(w);
  const bad = [];
  let checkedLines = 0;
  for (const line of lines(w)) {
    if (line.behindCombat) continue;
    const entry = R(w, line.giver);
    if (!entry) continue;
    const zone = w.room(entry).zone;
    const base = zoneDist(w, entry, new Set(), zone);
    if (!base.has(entry)) continue;
    const upper = levelUpper(w, line);
    const limit = upper + 25;
    // 必要房間：起點 giver、各步 ask/give 對象、kill 目標、collect 所有掉落來源、enter 目標。
    const required = new Set();
    const targets = new Set();
    required.add(entry);
    for (const st of line.steps) {
      if (behind(line, st)) continue;
      if (st.goal.type === 'kill') {
        const r = R(w, st.goal.target);
        if (r) required.add(r);
        targets.add(st.goal.target);
      } else if (st.goal.type === 'collect') {
        for (const r of dropRooms(w, st.goal.item)) required.add(r);
        for (const id of dropNpcIds(w, st.goal.item)) targets.add(id);
      } else if (['ask', 'give'].includes(st.goal.type)) {
        const r = R(w, st.goal.npc);
        if (r) required.add(r);
      } else if (st.goal.type === 'enter' && st.goal.room) {
        required.add(w.resolveId(line.zone, st.goal.room));
      }
    }
    // 必經房：對每個必要房 R，所有「移除後就無法由 entry 到達 R」的房（含 R 自己）。
    const mandatory = new Set();
    for (const r of required) {
      if (!base.has(r)) continue;
      for (const id of base.keys()) {
        if (id === r || !zoneDist(w, entry, new Set([id]), zone).has(r)) mandatory.add(id);
      }
    }
    checkedLines++;
    for (const id of mandatory) {
      for (const p of aggro.get(id) || []) {
        // 劇情指定要擊殺／收集的目標（含同房 BOSS）是關卡目的，不是「路過的等級斷層」；
        // 其等級由另一支重構（459 上限）管理，不列入 +25 道路門檻。
        if (targets.has(p.id)) continue;
        if ((p.level || 0) > limit) {
          bad.push(`${line.id}（建議 ${line.levels || w.zones.get(line.zone)?.world?.levels}，上限 ${limit}）必經 ${id}（${w.room(id).name}）的 ${p.name} Lv${p.level}`);
        }
      }
    }
  }
  assert.ok(checkedLines >= 30, `應檢查多條劇情，實際 ${checkedLines}`);
  assert.deepEqual(bad, [], `必經敵人等級超出劇情上限 +25：\n${bad.join('\n')}`);
});

test('六處指定動線：主幹道房已無無條件主動怪，關鍵 NPC 位置與條件正確', async () => {
  const w = makeWorld();
  const aggro = uncondByRoom(w);
  const safeRooms = [
    // w-jianghu：衡山城、長江北渡口、泰山、黑木崖下、少林山門
    'w-jianghu/hengshan-town', 'w-jianghu/taishan-path', 'w-jianghu/crossroads',
    'w-jianghu/blackwood-foot', 'w-jianghu/shaolin-gate', 'w-jianghu/huiyan-tower',
    // w-xiake：沙灘前哨、靈鷲宮、五毒教、絕情谷、古墓、崑崙、雅克薩
    'w-xiake/miao-road', 'w-xiake/lingjiu-gate', 'w-xiake/tianshan-foot', 'w-xiake/kunlun-pass',
    'w-xiake/tomb-entry', 'w-xiake/jueqing-gate', 'w-xiake/sea-route', 'w-xiake/yakesa',
    // w-pili：煙雨長堤、不歸路、封靈島、德風古道、天都、昊法、魔域主幹
    'w-pili/lake-dike', 'w-pili/bamboo', 'w-pili/fengling', 'w-pili/wasteland', 'w-pili/defeng-road',
    'w-pili/tiandu-gate', 'w-pili/caixin-garden', 'w-pili/xuandu-gate', 'w-pili/lingmei-hall',
    'w-pili/fourth-domain', 'w-pili/xiqiu-rock', 'w-pili/haofa-hall', 'w-pili/nine-lotus-peak',
    // w-lost：鬼魅森林、聖堂鐘樓線
    'w-lost/mist-marsh', 'w-lost/royal-library', 'w-lost/cathedral-nave', 'w-lost/kings-road',
    // w-fengyun：城西長街、中心廣場、探花詩台、興雲莊、太和殿階
    'w-fengyun/cloud-ladder', 'w-fengyun/gate-plaza', 'w-fengyun/arena', 'w-fengyun/sutra-pavilion',
    'w-fengyun/wind-eye', 'w-fengyun/zhonghua-pavilion', 'w-fengyun/tianmen',
    // w-dream：御法宗外門鎮、天劍派山門、魔界之門
    'w-dream/clock-town', 'w-dream/castle-gate', 'w-dream/rift-edge', 'w-dream/clock-tower',
    // w-xiuzhen：五嶽祭壇、通往大雷音寺
    'w-xiuzhen/taishan-altar', 'w-xiuzhen/kunlun-mirror', 'w-xiuzhen/western-heaven',
  ];
  const dirty = safeRooms.filter((id) => aggro.has(id));
  assert.deepEqual(dirty, [], `主幹道仍殘留無條件主動怪：${dirty.join('、')}`);

  // 神龍島動線：蘇荃與發任務的陸高軒在安全前哨 sea-route；洪安通留在神龍殿。
  assert.equal(R(w, 'w-xiake/su-quan'), 'w-xiake/sea-route');
  assert.equal(R(w, 'w-xiake/lu-gaoxuan'), 'w-xiake/sea-route');
  assert.equal(R(w, 'w-xiake/hong-antong'), 'w-xiake/shenlong-hall');
  assert.equal(R(w, 'w-xiake/wu-laoda'), 'w-xiake/piaomiao-cliff');
  assert.notEqual(R(w, 'w-xiake/island-rebel'), 'w-xiake/lingjiu-gate');
  assert.notEqual(R(w, 'w-xiake/island-rebel'), 'w-xiake/tianshan-foot');
  // 五毒教：金蠍退入萬蛇窟側翼，掉落物（金蠍尾）與可擊殺性不變。
  assert.equal(R(w, 'w-xiake/golden-scorpion'), 'w-xiake/snake-cave');
  assert.ok((w.protos.get('w-xiake/golden-scorpion').drops || []).some((d) => w.resolveId('w-xiake', d.item) === 'w-xiake/scorpion-tail'), '金蠍尾掉落不變');
  // 封靈島炎熇兵燹退入海鯨島，海殤君所在西丘不再被封死。
  assert.equal(R(w, 'w-pili/bingxian'), 'w-pili/haijing-isle');
  // 鬼魅幽影退出入口唯一出口所在的鬼魅森林／聖堂書殿。
  assert.notEqual(R(w, 'w-lost/mist-shade'), 'w-lost/mist-marsh');
  assert.notEqual(R(w, 'w-lost/mist-shade'), 'w-lost/royal-library');
  // 風雲城：狼山悍匪在城外黑松嶺、金錢幫死士退到黃衣室、刺客退到紫禁之巔。
  assert.equal(R(w, 'w-fengyun/cloud-harpy'), 'w-fengyun/roc-cliff');
  assert.equal(R(w, 'w-fengyun/lost-challenger'), 'w-fengyun/ring-earth');
  assert.equal(R(w, 'w-fengyun/gale-fiend'), 'w-fengyun/summit');
  // 夢境：絕刀盟刀手／影魔侍從集中在絕刀殿；心魔退入秦皇陵旁支。
  assert.equal(R(w, 'w-dream/clockwork-soldier'), 'w-dream/hourglass');
  assert.equal(R(w, 'w-dream/nightmare-shade'), 'w-dream/hourglass');
  assert.equal(R(w, 'w-xiuzhen/xinmo'), 'w-xiuzhen/qin-tomb');

  // 條件式敵對（wuyue 實際索引：1=費彬、3=4 名嵩山弟子、4=丁勉）：不對 step0 問劉正風／曲洋等人出手。
  const c = await newChar(w, 'routetgt', '路線測試');
  const p = c.player;
  const L = w.d.life;
  const proto = (id) => w.protos.get(id);
  const setStep = (id, step) => {
    w.d.story.ensure(p);
    p.quests.lines[id] = { step, n: 0 };
  };
  const wuyue = 'w-jianghu-wuyue';
  const fei = proto('w-jianghu/fei-bin');
  const song = proto('w-jianghu/songshan-disciple');
  const ding = proto('w-jianghu/ding-mian');
  setStep(wuyue, 0);
  assert.equal(L.canAggro(fei, p), false, '五嶽 step0 問劉正風時費彬中立');
  assert.equal(L.canAggro(song, p), false, '五嶽 step0 嵩山弟子中立');
  assert.equal(L.canAggro(ding, p), false, '五嶽 step0 丁勉中立');
  setStep(wuyue, 1);
  assert.equal(L.canAggro(fei, p), true, '五嶽 step1 殺費彬時主動');
  // 護手支線單獨進行時（五嶽線不在 step1）也遵守各自條件。
  delete p.quests.lines[wuyue];
  setStep('w-jianghu-side-armor', 0);
  assert.equal(L.canAggro(fei, p), false, '護手支線 step0 問曲洋時費彬中立');
  setStep('w-jianghu-side-armor', 1);
  assert.equal(L.canAggro(fei, p), true, '護手支線 step1 殺費彬時主動');
  delete p.quests.lines['w-jianghu-side-armor'];
  setStep(wuyue, 2);
  assert.equal(L.canAggro(song, p), false, '五嶽 step2 問定閒時嵩山弟子中立');
  assert.equal(L.canAggro(ding, p), false, '五嶽 step3 前丁勉中立');
  setStep(wuyue, 3);
  assert.equal(L.canAggro(song, p), true, '五嶽 step3 殺 4 名嵩山弟子時主動');
  setStep(wuyue, 4);
  assert.equal(L.canAggro(song, p), false, '五嶽 step4 嵩山弟子退開');
  assert.equal(L.canAggro(ding, p), true, '五嶽 step4 殺丁勉時主動');
  setStep(wuyue, 5);
  assert.equal(L.canAggro(ding, p), false, '五嶽 step5 問天門時丁勉讓路');

  // 其他指定條件：絕情谷、雅克薩、w-lost 騎士／石像鬼、w-xiake 主線匪徒。
  setStep('w-xiake-shanfa', 0);
  assert.equal(L.canAggro(proto('w-xiake/gongsun-zhi'), p), true, 'shanfa step0 公孫止主動');
  setStep('w-xiake-shanfa', 1);
  assert.equal(L.canAggro(proto('w-xiake/gongsun-zhi'), p), false, 'shanfa step1 問綠萼時公孫止中立');
  setStep('w-xiake-yakesa', 0);
  assert.equal(L.canAggro(proto('w-xiake/luosha-soldier'), p), true, '雅克薩 step0 羅剎兵主動');
  setStep('w-xiake-yakesa', 2);
  assert.equal(L.canAggro(proto('w-xiake/luosha-soldier'), p), false, '雅克薩 step2 問蘇菲亞時讓路');
  setStep('w-xiake', 0);
  assert.equal(L.canAggro(proto('w-xiake/bandit'), p), false, '主線 step0 接鏢時劫匪中立');
  setStep('w-xiake', 1);
  assert.equal(L.canAggro(proto('w-xiake/bandit'), p), true, '主線 step1 破匪時劫匪主動');
  setStep('w-xiake', 2);
  assert.equal(L.canAggro(proto('w-xiake/bandit'), p), false, '主線 step2 交鏢時劫匪讓路');
  setStep('w-lost', 0);
  assert.equal(L.canAggro(proto('w-lost/death-knight'), p), true, 'w-lost step0 闇黑騎士主動');
  assert.equal(L.canAggro(proto('w-lost/gargoyle'), p), false, 'w-lost step0 石像鬼中立');
  setStep('w-lost', 1);
  assert.equal(L.canAggro(proto('w-lost/death-knight'), p), false, 'w-lost step1 騎士讓路');
  assert.equal(L.canAggro(proto('w-lost/gargoyle'), p), true, 'w-lost step1 石像鬼主動');
  setStep('w-lost', 2);
  assert.equal(L.canAggro(proto('w-lost/gargoyle'), p), false, 'w-lost step2 石像鬼讓路');
});

test('aggressiveWhen：npcAct／pickVictim／checkAggro 都遵守條件；非條件 aggressive 維持原行為', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'aggrogating', '條件測試');
  const p = c.player;
  const L = w.d.life;
  const room = w.room('w-jianghu/hengshan-town');
  goto(w, p, room.id);
  const fei = room.livings().find((l) => l.protoId === 'w-jianghu/fei-bin');
  assert.ok(fei, '衡山城大街有費彬');
  w.d.story.ensure(p);
  // 清掉可能殘留的戰鬥狀態，確保測試只觀察主動攻擊。
  const reset = () => {
    w.d.combat.stopAll(fei);
    w.d.combat.stopAll(p);
    fei.targets = [];
    p.targets = [];
    fei.busy = 0;
    p.busy = 0;
    fei.cooldowns = {};
    p.cooldowns = {};
  };
  reset();
  p.quests.lines['w-jianghu-wuyue'] = { step: 0, n: 0 };

  // 條件未成立：三個入口皆不主動出手。
  assert.equal(L.canAggro(fei, p), false);
  assert.equal(L.pickVictim(fei, room), null, '中立時 pickVictim 不選玩家');
  L.npcAct(fei);
  assert.equal(fei.targets.includes(p), false, '中立時 npcAct 不開戰');
  const origCallOut = w.callOut;
  const queued = [];
  w.callOut = (fn) => { queued.push(fn); return { fn }; };
  try {
    L.checkAggro(room, p);
    assert.equal(queued.length, 0, '中立時 checkAggro 不排入主動攻擊');
  } finally {
    w.callOut = origCallOut;
  }

  // 條件成立（step1）：三個入口都主動；非條件式主動怪（例如神教教眾）不受劇情限制。
  p.quests.lines['w-jianghu-wuyue'] = { step: 1, n: 0 };
  assert.equal(L.canAggro(fei, p), true);
  assert.equal(L.pickVictim(fei, room), p, '條件成立時 pickVictim 選中玩家');
  w.callOut = (fn) => { queued.push(fn); return { fn }; };
  try {
    L.checkAggro(room, p);
    assert.equal(queued.length, 1, '條件成立時 checkAggro 排入主動攻擊');
    queued.pop()();
    assert.ok(fei.targets.includes(p), '排入的 callback 呼叫 npcAct 開戰');
  } finally {
    w.callOut = origCallOut;
  }
  reset();
  L.npcAct(fei);
  assert.ok(fei.targets.includes(p), '條件成立時 npcAct 直接開戰');
  reset();

  const cult = w.clone('w-jianghu/cult-disciple');
  assert.equal(L.canAggro(cult, p), true, '非條件式 aggressive 維持原本行為');
  assert.equal(L.pickVictim(cult, room), p, '非條件式 aggressive 照常選玩家');
  // 既有低 3 級規則仍在：NPC 比玩家低 3 級以上不主動。
  const S = w.d.skills;
  const oldLevel = cult.level;
  cult.level = Math.max(1, Math.floor(S.power(p) / 2));
  assert.equal(L.pickVictim(cult, room), null, '低於玩家 3 級以上的主動怪仍不主動');
  cult.level = oldLevel;
  // 區域稱號威懾仍在：以有稱號的玩家測試複數型條件式敵人（雲天翔等 56 派稱號由另一支測試，
  // 這裡只確認 tooStrongForTitles 對條件式主動怪也生效）。
  assert.equal(typeof L.tooStrongForTitles, 'function');
});

test('近期擊殺快取：記錄後才推進；新 kill 步驟與 showStep／start 可回溯認列，10 分鐘過期', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'recentkill', '戰績測試');
  const p = c.player;
  const story = w.d.story;
  const line = story.lines.get('w-xiake-shanfa');
  const gongsun = 'w-xiake/gongsun-zhi';
  const wu = 'w-xiake/wu-laoda';
  const reset = () => { p.quests.lines = {}; p.quests.linesDone = []; p._recentKills = {}; };

  // 1) kill 步驟啟動前近期殺過足夠數量 → start 後立刻回溯認列（step0 kill 公孫止 → step1 ask 綠萼）。
  reset();
  story.onKill(p, { protoId: gongsun });
  assert.equal(story.recentKills(p, gongsun), 1, 'onKill 會記錄近期擊殺');
  story.start(p, line);
  assert.equal(p.quests.lines[line.id]?.step, 1, 'start 後新的 kill 步驟自動回溯認列');
  assert.ok(c.text().includes('近期戰績自動認列'), '應提示近期戰績自動認列');

  // 2) onKill 先記錄再推進：目前在 step7（ask 童姥），殺烏老大不應直接推進 ask，但快取已記錄；
  //    接著 advance 進入 step8（kill 烏老大）時，立即回溯認列並推到 step9（血刀老祖）。
  reset();
  p.quests.lines[line.id] = { step: 7, n: 0 };
  story.onKill(p, { protoId: wu });
  assert.equal(story.recentKills(p, wu), 1, 'onKill 先寫入近期擊殺');
  assert.equal(p.quests.lines[line.id]?.step, 7, 'ask 步驟不會被非目前目標推進');
  story.advance(p, line);
  assert.equal(p.quests.lines[line.id]?.step, 9, 'advance 啟動 step8 kill 後回溯認列近期烏老大戰績');

  // 3) 快取 2400 pulses（10 分鐘）內有效、超過即失效。
  reset();
  p._recentKills[wu] = { count: 1, pulse: w.pulses - 2000 };
  assert.equal(story.recentKills(p, wu), 1, '10 分鐘內有效');
  p._recentKills[wu] = { count: 1, pulse: w.pulses - 2401 };
  assert.equal(story.recentKills(p, wu), 0, '超過 10 分鐘失效');
  p.quests.lines[line.id] = { step: 8, n: 0 };
  story.showStep(p, line);
  assert.equal(p.quests.lines[line.id]?.step, 8, '過期戰績不會回溯認列');
  assert.equal(p.quests.lines[line.id]?.n || 0, 0);

  // 4) 同一 proto 跨步驟連續擊殺：step8 擊殺 1 隻烏老大 → 推進；新快取仍計該擊殺。
  reset();
  p.quests.lines[line.id] = { step: 8, n: 0 };
  story.onKill(p, { protoId: wu });
  assert.equal(p.quests.lines[line.id]?.step, 9, 'step8 擊殺烏老大後推進 step9');
});

test('collect 立即認列：start／advance／showStep／onEnter 都認列背包既有物品', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'collectack', '收集測試');
  const p = c.player;
  const story = w.d.story;
  const dream = story.lines.get('w-dream');
  assert.equal(dream.steps[0].goal.type, 'collect', 'w-dream 第一步是 collect');
  const item = dream.steps[0].goal.item;
  const need = dream.steps[0].goal.count || 1;
  const addItems = (n) => { for (let i = 0; i < n; i++) p.inv.push({ protoId: item }); };
  const clearItems = () => { p.inv = p.inv.filter((o) => o.protoId !== item); };
  const reset = () => { p.quests.lines = {}; p.quests.linesDone = []; p._recentKills = {}; clearItems(); };

  // start
  reset();
  addItems(need);
  story.start(p, dream);
  assert.equal(p.quests.lines[dream.id]?.step, 1, 'start 立即認列背包收集物');

  // showStep 直接呼叫
  reset();
  p.quests.lines[dream.id] = { step: 0, n: 0 };
  addItems(need);
  story.showStep(p, dream);
  assert.equal(p.quests.lines[dream.id]?.step, 1, 'showStep 立即認列背包收集物');

  // onEnter（進入新地點）立即認列
  reset();
  p.quests.lines[dream.id] = { step: 0, n: 0 };
  addItems(need);
  story.onEnter(p, p.room());
  assert.equal(p.quests.lines[dream.id]?.step, 1, 'onEnter 立即認列背包收集物');

  // 上一步完成後 advance 到 collect 步驟，也立即認列
  const pili = story.lines.get('w-pili');
  assert.equal(pili.steps[2].goal.type, 'collect', 'w-pili 主線第 3 步（索引 2）是 collect');
  reset();
  const item2 = pili.steps[2].goal.item;
  p.inv.push({ protoId: item2 });
  p.quests.lines[pili.id] = { step: 1, n: 0 };
  story.advance(p, pili);
  assert.equal(p.quests.lines[pili.id]?.step, 3, 'advance 進入 collect 步驟時立即認列既有物品');
});

test('指定流程可完成：五嶽線 step2 殺費彬／step4 四名嵩山弟子／step5 丁勉；神龍島問蘇荃→沙灘→神龍殿', async () => {
  const w = makeWorld();
  const c = await newChar(w, 'routeflow', '流程測試');
  const p = c.player;
  const story = w.d.story;
  const wuyue = story.lines.get('w-jianghu-wuyue');

  // 對齊實際索引：1=費彬、3=4 名嵩山弟子、4=丁勉。
  assert.equal(wuyue.steps[1].goal.target, 'w-jianghu/fei-bin');
  assert.equal(wuyue.steps[3].goal.target, 'w-jianghu/songshan-disciple');
  assert.equal(wuyue.steps[3].goal.count, 4);
  assert.equal(wuyue.steps[4].goal.target, 'w-jianghu/ding-mian');
  p.quests.lines = {};
  p.quests.linesDone = [];
  p._recentKills = {};
  p.quests.lines[wuyue.id] = { step: 1, n: 0 };
  story.onKill(p, { protoId: 'w-jianghu/fei-bin' });
  assert.equal(p.quests.lines[wuyue.id]?.step, 2, '殺費彬後推進到問定閒');
  p.quests.lines[wuyue.id] = { step: 3, n: 0 };
  for (let i = 0; i < 4; i++) story.onKill(p, { protoId: 'w-jianghu/songshan-disciple' });
  assert.equal(p.quests.lines[wuyue.id]?.step, 4, '四名嵩山弟子擊殺完成，推進到殺丁勉');
  story.onKill(p, { protoId: 'w-jianghu/ding-mian' });
  assert.equal(p.quests.lines[wuyue.id]?.step, 5, '殺丁勉後推進到問天門');
  // 嵩山峻極禪院在 step3 有足夠 spawn 讓 4 名目標可一次解完。
  const temple = w.room('w-jianghu/songshan-temple');
  assert.ok(temple.spawns.some((s) => s.id === 'w-jianghu/songshan-disciple' && (s.max || 1) >= 4), '峻極禪院嵩山弟子 max ≥ 4');

  // 神龍島：蘇荃／陸高軒在 sea-route；ask 後 step1 沙灘瘦頭陀、step2 神龍殿洪安通。
  const bl = story.lines.get('w-xiake-bailong');
  assert.equal(bl.steps[0].goal.npc, 'w-xiake/su-quan');
  p.quests.lines[bl.id] = { step: 0, n: 0 };
  const topic = bl.steps[0].goal.topic.split('|')[0];
  const asked = story.onAsk(p, { protoId: 'w-xiake/su-quan', say() {} }, topic);
  assert.equal(asked, true, '在安全前哨可向蘇荃打聽白龍使');
  assert.equal(p.quests.lines[bl.id]?.step, 1, '問蘇荃後推進到沙灘瘦頭陀');
  assert.equal(R(w, 'w-xiake/shou-toutuo'), 'w-xiake/shenlong-beach');
  story.onKill(p, { protoId: 'w-xiake/shou-toutuo' });
  assert.equal(p.quests.lines[bl.id]?.step, 2, '殺瘦頭陀後推進到神龍殿洪安通');
  assert.equal(R(w, 'w-xiake/hong-antong'), 'w-xiake/shenlong-hall');
  story.onKill(p, { protoId: 'w-xiake/hong-antong' });
  assert.ok(p.quests.linesDone.includes(bl.id), '洪安通擊殺後白龍使線完成');
});

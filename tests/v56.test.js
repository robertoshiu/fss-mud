import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld } from './helpers.js';

const OPP = {
  north: 'south', south: 'north', east: 'west', west: 'east', up: 'down', down: 'up',
  northeast: 'southwest', southwest: 'northeast', northwest: 'southeast', southeast: 'northwest',
  enter: 'out', out: 'enter',
};

// 既定例外：復生之門的 out 是單向回人間（死後復生流程）；星港客艙只能由 fly 進入。
const ONE_WAY_OK = new Set(['ghost/gate:out->village/temple']);
const UNREACHABLE_OK = new Set(['starport/cabin']);

const DIR_RE = {
  north: /北/, south: /南/, east: /東/, west: /西/, up: /上|up/i, down: /下|down/i,
  northeast: /東北/, northwest: /西北/, southeast: /東南/, southwest: /西南/,
};

test('全地圖連接徹查：781 房出口存在、同區與跨區互逆（既定例外除外）、所有房間可達（fly 客艙除外）、風雲城描述與出口一致', () => {
  const w = makeWorld();
  const rooms = [...w.rooms.values()];
  assert.equal(rooms.length, 781);
  const zoneIds = [...new Set(rooms.map((r) => r.zone))];
  assert.equal(zoneIds.length, 23);

  const byId = new Map(rooms.map((r) => [r.id, r]));
  const dangling = [];
  const sameOneWay = [];
  const crossOneWay = [];
  for (const r of rooms) {
    assert.ok(Object.keys(r.exits || {}).length > 0 || r.id === 'starport/cabin', `${r.id} 至少有一個出口（客艙除外）`);
    for (const [dir, to] of Object.entries(r.exits || {})) {
      const t = byId.get(to);
      if (!t) {
        dangling.push(`${r.id}.${dir}→${to}`);
        continue;
      }
      const opposite = OPP[dir];
      const back = opposite ? t.exits?.[opposite] : undefined;
      const key = `${r.id}:${dir}->${to}`;
      if (back !== r.id) {
        if (t.zone === r.zone) sameOneWay.push(`${r.id}.${dir}→${to}`);
        else if (!ONE_WAY_OK.has(key)) crossOneWay.push(`${r.id}.${dir}→${to}`);
      }
    }
  }
  assert.deepEqual(dangling, [], '所有出口目標都存在');
  assert.deepEqual(sameOneWay, [], '所有同區出口都雙向互逆');
  assert.deepEqual(crossOneWay, [], '所有跨區出口都雙向互逆（復生之門 out 除外）');

  // 各區由入口（沒有 entry 時取第一個房間）可走到所有房間；只有星港客艙由 fly 進入。
  const unreachable = [];
  for (const zoneId of zoneIds) {
    const zrooms = rooms.filter((r) => r.zone === zoneId);
    if (!zrooms.length) continue;
    const start = zrooms.find((r) => r.id === `${zoneId}/entry`) || zrooms[0];
    const seen = new Set([start.id]);
    const queue = [start.id];
    while (queue.length) {
      const cur = byId.get(queue.shift());
      for (const to of Object.values(cur.exits || {})) {
        if (to.startsWith(`${zoneId}/`) && byId.has(to) && !seen.has(to)) {
          seen.add(to);
          queue.push(to);
        }
      }
    }
    for (const r of zrooms) if (!seen.has(r.id) && !UNREACHABLE_OK.has(r.id)) unreachable.push(r.id);
  }
  assert.deepEqual(unreachable, [], '除 fly 客艙外，所有房間都能從區域入口走到');

  // 風雲城：興雲莊不再與風雲閣直連，改由中心廣場西北進出；白雲島→紫禁皇城→無神絕宮、天門往北。
  const ex = (id) => w.room(`w-fengyun/${id}`).exits;
  const desc = (id) => w.room(`w-fengyun/${id}`).desc;
  assert.equal(ex('gate-plaza').northwest, 'w-fengyun/sutra-pavilion');
  assert.equal(ex('sutra-pavilion').southeast, 'w-fengyun/gate-plaza');
  assert.equal(ex('stands').north, 'w-fengyun/baijian-courtyard', '風雲閣北面改通拜劍山莊問劍庭，不再直通興雲莊');
  assert.equal(ex('sutra-pavilion').south, undefined, '興雲莊不再往南直通風雲閣');
  assert.equal(ex('sutra-pavilion').east, 'w-fengyun/zhonghua-pavilion');
  assert.equal(ex('zhonghua-pavilion').west, 'w-fengyun/sutra-pavilion');
  assert.equal(ex('thunder-pool').east, 'w-fengyun/wind-eye');
  assert.equal(ex('wind-eye').west, 'w-fengyun/thunder-pool');
  assert.equal(ex('wind-eye').east, 'w-fengyun/wushen-palace');
  assert.equal(ex('wushen-palace').west, 'w-fengyun/wind-eye');
  assert.equal(ex('wind-eye').north, 'w-fengyun/tianmen');
  assert.equal(ex('tianmen').south, 'w-fengyun/wind-eye');

  // 風雲城所有出口方位都要在房間描述裡看得到（不再有「描述說往南、出口卻往別處」）。
  const missingDesc = [];
  for (const r of rooms.filter((x) => x.zone === 'w-fengyun')) {
    for (const dir of Object.keys(r.exits || {})) {
      if (!DIR_RE[dir]?.test(r.desc || '')) missingDesc.push(`${r.id}.${dir} 未在描述中寫出方向`);
    }
  }
  assert.deepEqual(missingDesc, [], '風雲城每個出口的方向都在描述中');

  // 具體文字修正：不再指向錯誤房間或錯誤方位。
  assert.match(desc('entry'), /北面通往城西長街/);
  assert.match(desc('entry'), /金獅鏢局・千金肆/);
  assert.doesNotMatch(desc('entry'), /風雲西街|千金樓/);
  assert.match(desc('gate-plaza'), /西北邊.*興雲莊/);
  assert.doesNotMatch(desc('stands'), /興雲莊|北邊/);
  assert.ok(!desc('sutra-pavilion').includes('風雲閣'), '興雲莊描述不再提到風雲閣');
  assert.doesNotMatch(desc('sutra-pavilion'), /(?<!東)南邊/, '興雲莊描述不再寫正南邊（只剩東南邊）');
  assert.match(desc('sutra-pavilion'), /東南邊回中心廣場/);
  assert.match(desc('sutra-pavilion'), /東邊.*中華閣/);
  assert.doesNotMatch(desc('arena'), /正北/);
  assert.match(desc('arena'), /往上（up）/);
  assert.match(desc('ring-heaven'), /往上（up）/);
  assert.match(desc('puppet-hall'), /往上（up）/);
  assert.doesNotMatch(desc('puppet-hall'), /往東海/);
  assert.match(desc('thunder-pool'), /東邊海道直達紫禁皇城/);
  assert.match(desc('wind-eye'), /西邊海道通往白雲島/);
  assert.match(desc('wind-eye'), /東邊通往無神絕宮/);
  assert.match(desc('wind-eye'), /北邊通往.*天門/);
  assert.match(desc('tianmen'), /北苑.*地下神殿/);
  assert.doesNotMatch(desc('tianmen'), /地底深處/);
  assert.match(desc('wushen-palace'), /西邊回紫禁皇城/);

  // 主線任務提示同步改路：中心廣場往西北進興雲莊，不再寫「從風雲閣往北」。
  const storyText = JSON.stringify([...w.d.story.lines.values()].map((l) => l.steps));
  assert.ok(storyText.includes('從中心廣場往西北進入興雲莊'), '劇情提示已改為中心廣場往西北進興雲莊');
  assert.ok(storyText.includes('從城外西北的興雲莊穿過蝙蝠島暗室'), '劇情提示已改為城外西北興雲莊');
  assert.ok(!storyText.includes('從風雲閣往北進入興雲莊'), '不再指示從風雲閣往北');
});

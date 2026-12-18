// SECT_D：師門索引與查詢層（供 sect 指令、help family、nav 尋路、UI 師門面板共用）。
// 所有資料由 FAMILIES、w.protos、w.rooms、w.content.skills、LODGES 動態組裝並快取。

import { FAMILIES, EXTRA_SECT_WORLDS, SECT_TOTAL_SLOTS, sectLimit } from '../realms.js';
import { EXTRA_FAMILY_DESC } from '../content/extra-sects.js';
import { SECT_ITEMS } from '../content/sect-items.js';
import LODGES from '../content/lodges.js';

export const SECT_CONTRIB_COSTS = Object.freeze({ rank2: 20, manual: 12, token: 8, comet: 6, title: 30 });

const CAT_LABEL = {
  force: '內功', unarmed: '拳腳', sword: '劍法', blade: '刀法', staff: '棍／槍',
  dodge: '輕功', parry: '招架', spells: '法術', throwing: '暗器', dagger: '短兵',
};

export default {
  init(world) {
    this.world = world;
    this._cache = null;
    this._cacheKey = '';
  },

  _skillPerforms(skillDef) {
    const out = [];
    for (const [key, pf] of Object.entries(skillDef?.performs || {})) {
      if (!pf?.name) continue;
      out.push({
        key,
        name: pf.name,
        kind: pf.kind || 'dmg',
        cost: Number(pf.cost) || 0,
        minLevel: Number(pf.minLevel) || 1,
      });
    }
    return out;
  },

  transportInfo(roomId) {
    const nav = this.world?.d?.nav;
    if (!roomId || !nav) return { kind: 'local', label: '未知', cmd: null, planetName: '星團' };
    const p = nav.planet(roomId);
    const planetName = nav.planetName(p) || '星團';
    if (p === 'delta') {
      return { kind: 'delta', label: '星團本土（可直接 travel）', cmd: null, planetName };
    }
    if (p.startsWith('world:')) {
      const zoneId = p.slice(6);
      const wInfo = (nav.worlds?.() || []).find((x) => x.zone === zoneId);
      const key = wInfo?.key || zoneId.replace(/^w-/, '');
      return {
        kind: 'portal',
        label: `異界「${planetName}」（星門 portal ${key}）`,
        cmd: `portal ${key}`,
        key,
        planetName,
      };
    }
    return {
      kind: 'fly',
      label: `外星系「${planetName}」（星港 fly ${p}）`,
      cmd: `fly ${p}`,
      key: p,
      planetName,
    };
  },

  _buildIndex() {
    const w = this.world;
    const key = `${w.protos.size}:${w.rooms.size}:${Object.keys(w.content?.skills || {}).length}`;
    if (this._cache && this._cacheKey === key) return this._cache;

    const skills = w.content?.skills || {};
    const nav = w.d.nav;
    const worldOrder = ['星團', ...((nav?.worlds?.() || []).map((x) => x.name))];
    const orderIdx = (worldName) => {
      const idx = worldOrder.indexOf(worldName);
      return idx >= 0 ? idx : worldOrder.length;
    };

    // 先依 family 整理所有門派師父 proto
    const mastersByFamily = new Map();
    for (const proto of w.protos.values()) {
      if (proto.kind !== 'npc' || !proto.master || proto.master.public) continue;
      const fid = proto.master.family;
      if (!fid) continue;
      if (!mastersByFamily.has(fid)) mastersByFamily.set(fid, []);
      mastersByFamily.get(fid).push(proto);
    }

    // 整理每個門派對應的道具／秘笈／信物
    const itemsByFamily = new Map();
    const pushItem = (fid, proto) => {
      if (!fid || !proto) return;
      if (!itemsByFamily.has(fid)) itemsByFamily.set(fid, new Map());
      itemsByFamily.get(fid).set(proto.id, proto);
    };
    const famEntries = Object.entries(FAMILIES);
    for (const proto of w.protos.values()) {
      if (proto.kind !== 'item') continue;
      const pid = String(proto.id);
      if (proto.book?.skill) {
        const sk = skills[proto.book.skill];
        if (sk?.family && FAMILIES[sk.family]) pushItem(sk.family, proto);
        else if (sk?.school && FAMILIES[sk.school]) pushItem(sk.school, proto);
      }
      for (const [fid, fam] of famEntries) {
        const zoneId = (fam.home || '').split('/')[0];
        if (!zoneId) continue;
        const shortFid = fid.replace(/^fr-/, '');
        if (pid.startsWith(`${zoneId}/${fid}-`) || (shortFid !== fid && pid.startsWith(`${zoneId}/${shortFid}-`))) {
          pushItem(fid, proto);
        }
      }
    }

    const list = [];
    const byId = new Map();
    for (const [id, fam] of famEntries) {
      const worldName = fam.world || '星團';
      const rawMasters = mastersByFamily.get(id) || [];
      const masters = rawMasters.map((mp) => {
        const roomId = nav?.spawnRoomOf?.(mp.id) || fam.home || null;
        const roomName = roomId ? (w.room(roomId)?.name || roomId) : '未知';
        const rank = mp.master.rank === 2 ? 2 : 1;
        const teaches = Object.entries(mp.master.teaches || {}).map(([sid, max]) => {
          const def = skills[sid];
          if (!def) return null;
          return {
            id: sid,
            name: def.name || sid,
            type: def.type || 'special',
            cats: def.cats || [],
            catText: (def.cats || []).map((c) => CAT_LABEL[c] || c).join('／'),
            max: Number(max) || 0,
            performs: this._skillPerforms(def),
          };
        }).filter(Boolean);
        return {
          id: mp.id,
          name: mp.name,
          engName: mp.engName || mp.ids?.[0] || mp.name,
          ids: mp.ids || [mp.name],
          rank,
          level: mp.level || 1,
          minExp: mp.master.minExp || 0,
          minContrib: mp.master.minContrib ?? (rank === 2 ? SECT_CONTRIB_COSTS.rank2 : 0),
          roomId,
          roomName,
          transport: this.transportInfo(roomId),
          teaches,
          drops: (mp.drops || []).map((d) => w.resolveId(mp.zone, d.item)).filter((ref) => ref && w.protos.has(ref)),
        };
      }).sort((a, b) => (a.rank - b.rank) || (a.level - b.level));

      const rank1 = masters.filter((m) => m.rank !== 2);
      const rank2 = masters.filter((m) => m.rank === 2);

      // 彙整本派武功（含內功、師父傳授與歸屬 family 的特殊武學）
      const skillMap = new Map();
      const upsertSkill = (sid, patch = {}) => {
        const def = skills[sid];
        if (!def) return;
        const cur = skillMap.get(sid) || {
          id: sid,
          name: def.name || sid,
          type: def.type || 'special',
          cats: def.cats || [],
          catText: (def.cats || []).map((c) => CAT_LABEL[c] || c).join('／'),
          desc: def.desc || '',
          max: 0,
          rankRequired: 1,
          learnedFrom: [],
          performs: this._skillPerforms(def),
          isFamilyForce: sid === fam.force,
        };
        if ((patch.max || 0) > cur.max) cur.max = patch.max;
        if (patch.rankRequired && (!cur.learnedFrom.length || patch.rankRequired < cur.rankRequired)) {
          cur.rankRequired = patch.rankRequired;
        }
        if (patch.masterName && !cur.learnedFrom.includes(patch.masterName)) cur.learnedFrom.push(patch.masterName);
        skillMap.set(sid, cur);
      };
      if (fam.force) upsertSkill(fam.force, { isFamilyForce: true });
      for (const m of masters) {
        for (const t of m.teaches) {
          const def = skills[t.id];
          if (def?.type === 'basic') continue;
          if (def?.family && def.family !== id) continue;
          upsertSkill(t.id, { max: t.max, rankRequired: m.rank, masterName: m.name });
        }
      }
      for (const [sid, def] of Object.entries(skills)) {
        if (def?.family === id) upsertSkill(sid);
      }

      // 整理休息處
      let lodge = null;
      for (const rid of [fam.home, ...masters.map((m) => m.roomId)]) {
        if (rid && LODGES[rid]) {
          lodge = { roomId: rid, roomName: w.room(rid)?.name || rid, ...LODGES[rid] };
          break;
        }
      }

      // 整理門派物品
      const collected = itemsByFamily.get(id) || new Map();
      for (const m of masters) {
        for (const dropId of m.drops) {
          const dp = w.protos.get(dropId);
          if (dp) collected.set(dropId, dp);
        }
      }
      const itemsAll = [...collected.values()].map((it) => ({
        id: it.id,
        name: it.name,
        type: it.type || 'misc',
        value: it.value || 0,
        bookSkill: it.book?.skill || null,
      }));
      const manual = itemsAll.find((x) => x.type === 'book' && x.bookSkill === fam.force)
        || itemsAll.find((x) => x.type === 'book')
        || null;
      const token = itemsAll.find((x) => x.type === 'misc' && /token|徽|令|印|牌|佛珠|布袋|玉符|玉佩/.test(`${x.name} ${x.id}`))
        || itemsAll.find((x) => x.type === 'misc')
        || null;
      const gear = itemsAll.filter((x) => x.type === 'weapon' || x.type === 'armor');

      const forceDef = fam.force ? skills[fam.force] : null;
      const primaryRoomId = rank1[0]?.roomId || rank2[0]?.roomId || fam.home || null;
      const entry = {
        id,
        name: fam.name,
        world: worldName,
        alignment: fam.alignment || null,
        desc: fam.desc || EXTRA_FAMILY_DESC[id] || fam.feature || '',
        feature: fam.feature || null,
        roots: Array.isArray(fam.roots) ? fam.roots : null,
        ranks: fam.ranks || [],
        force: fam.force ? { id: fam.force, name: forceDef?.name || fam.force, desc: forceDef?.desc || '' } : null,
        home: fam.home || null,
        homeName: fam.home ? (w.room(fam.home)?.name || fam.home) : null,
        primaryRoomId,
        primaryRoomName: primaryRoomId ? (w.room(primaryRoomId)?.name || primaryRoomId) : '未知',
        transport: this.transportInfo(primaryRoomId),
        lodge,
        masters,
        rank1,
        rank2,
        skills: [...skillMap.values()].sort((a, b) => Number(b.isFamilyForce) - Number(a.isFamilyForce) || a.rankRequired - b.rankRequired),
        items: { manual, token, gear, all: itemsAll },
        title: `${fam.name}薪火傳人`,
        limit: sectLimit(worldName),
      };
      list.push(entry);
      byId.set(id, entry);
    }

    list.sort((a, b) => orderIdx(a.world) - orderIdx(b.world));
    const worldsMap = new Map();
    for (const s of list) {
      if (!worldsMap.has(s.world)) {
        worldsMap.set(s.world, { world: s.world, limit: sectLimit(s.world), sects: [] });
      }
      worldsMap.get(s.world).sects.push(s);
    }

    this._cache = { list, byId, worlds: [...worldsMap.values()] };
    this._cacheKey = key;
    return this._cache;
  },

  all() {
    return this._buildIndex().list;
  },

  get(familyId) {
    return this._buildIndex().byId.get(familyId) || null;
  },

  worlds() {
    return this._buildIndex().worlds;
  },

  // 依關鍵字查世界（支援世界中文名、w-xxx zone key、部分關鍵字）
  findWorld(query) {
    const q = String(query || '').trim();
    if (!q) return null;
    const lower = q.toLowerCase();
    const worlds = this.worlds();
    const exact = worlds.find((wg) => wg.world === q || wg.world.toLowerCase() === lower);
    if (exact) return exact;
    const navWorld = (this.world?.d?.nav?.worlds?.() || []).find((nw) => nw.key?.toLowerCase() === lower || nw.zone?.toLowerCase() === lower);
    if (navWorld) return worlds.find((wg) => wg.world === navWorld.name) || null;
    const part = worlds.filter((wg) => wg.world.includes(q) || wg.world.toLowerCase().includes(lower));
    return part.length === 1 ? part[0] : null;
  },

  // 依門派 id / 門派名 / 師父名（精確→部分）查詢師門；回傳 { sect, matches, matchedMaster }
  find(query) {
    const q = String(query || '').trim();
    if (!q) return { sect: null, matches: [], matchedMaster: null };
    const lower = q.toLowerCase();
    const list = this.all();

    // 1. 精確匹配 familyId 或門派名稱
    const exactSect = list.find((s) => s.id.toLowerCase() === lower || s.name === q);
    if (exactSect) return { sect: exactSect, matches: [exactSect], matchedMaster: null };

    // 2. 精確匹配師父名稱／id
    for (const s of list) {
      const m = s.masters.find((mm) => mm.name === q || mm.id.toLowerCase() === lower || mm.engName.toLowerCase() === lower || mm.ids.some((i) => i.toLowerCase() === lower));
      if (m) return { sect: s, matches: [s], matchedMaster: m };
    }

    // 3. 部分匹配門派名或 id
    const partSects = list.filter((s) => s.name.includes(q) || s.id.toLowerCase().includes(lower));
    if (partSects.length === 1) return { sect: partSects[0], matches: partSects, matchedMaster: null };
    if (partSects.length > 1) return { sect: null, matches: partSects, matchedMaster: null };

    // 4. 部分匹配師父名
    const byMaster = [];
    for (const s of list) {
      const m = s.masters.find((mm) => mm.name.includes(q) || mm.engName.toLowerCase().includes(lower) || mm.ids.some((i) => i.toLowerCase().includes(lower)));
      if (m) byMaster.push({ sect: s, master: m });
    }
    if (byMaster.length === 1) return { sect: byMaster[0].sect, matches: [byMaster[0].sect], matchedMaster: byMaster[0].master };
    if (byMaster.length > 1) return { sect: null, matches: byMaster.map((x) => x.sect), matchedMaster: null };

    return { sect: null, matches: [], matchedMaster: null };
  },

  // 供 nav.resolve 使用：把門派名／familyId／師父名解析成房間 ID
  resolveRoom(word, herePlanet = null) {
    const q = String(word || '').trim();
    if (!q) return null;
    const lower = q.toLowerCase();
    const list = this.all();
    const nav = this.world?.d?.nav;
    const sortByHere = (items, roomOf) => [...items].sort((a, b) => {
      const ra = roomOf(a);
      const rb = roomOf(b);
      const pa = ra && nav ? nav.planet(ra) === herePlanet : false;
      const pb = rb && nav ? nav.planet(rb) === herePlanet : false;
      return Number(pb) - Number(pa);
    });

    // 精確門派
    const exactSect = list.find((s) => s.id.toLowerCase() === lower || s.name === q);
    if (exactSect?.primaryRoomId) return exactSect.primaryRoomId;

    // 精確師父（可能同世界或跨世界有師父）
    const exactMasters = [];
    for (const s of list) {
      for (const m of s.masters) {
        if (m.name === q || m.id.toLowerCase() === lower || m.engName.toLowerCase() === lower) {
          exactMasters.push(m);
        }
      }
    }
    if (exactMasters.length) {
      const picked = sortByHere(exactMasters, (m) => m.roomId)[0];
      if (picked?.roomId) return picked.roomId;
    }

    // 部分門派
    const partSects = sortByHere(
      list.filter((s) => s.name.includes(q) || s.id.toLowerCase().includes(lower)),
      (s) => s.primaryRoomId,
    );
    if (partSects[0]?.primaryRoomId) return partSects[0].primaryRoomId;

    // 部分師父
    const partMasters = [];
    for (const s of list) {
      for (const m of s.masters) {
        if (m.name.includes(q) || m.engName.toLowerCase().includes(lower)) partMasters.push(m);
      }
    }
    if (partMasters.length) {
      const picked = sortByHere(partMasters, (m) => m.roomId)[0];
      if (picked?.roomId) return picked.roomId;
    }
    return null;
  },

  // 簡要規則摘要（給 help family 無參數模式使用，避免洗版）
  rulesSummary(me) {
    const joined = me?.sectList?.() || [];
    return `{HIY}◎ 師門拜師與進階規則摘要 ◎{NOR}
  ・拜師入門：找各派入門師父（rank 1）輸入 {HIW}bai 〈師父〉{NOR}，即可拜入（不限經驗；可 ask 師父 about 拜師）。
  ・名額上限：星團與多數異界每區可拜 1 門；{HIY}${EXTRA_SECT_WORLDS.join('、')}{NOR} 門派較大，各可多拜 1 門（每區最多 2 門）；全服最多同時保有 {HIY}${SECT_TOTAL_SLOTS} 門{NOR}師門（你目前已拜 ${joined.length}/${SECT_TOTAL_SLOTS} 門）。
  ・二階掌門：本門師門貢獻達 {HIY}${SECT_CONTRIB_COSTS.rank2} 點{NOR}、經驗達標（通常 5000+）後再 {HIW}bai 〈掌門〉{NOR}，成為親傳弟子並解鎖高階武學。
  ・師門貢獻：接師門任務（ask 師父 about 任務，可多派同時進行）累積；在師父面前 {HIW}contribute exchange{NOR} 可換秘笈（${SECT_CONTRIB_COSTS.manual}）、信物（${SECT_CONTRIB_COSTS.token}）、彗星碎晶（${SECT_CONTRIB_COSTS.comet}）、專屬稱號（${SECT_CONTRIB_COSTS.title}）。
  ・區域威懾：每多 1 個該區稱號，該區複數型主動怪高出你 10 級以內不主動出手（score 可查當前威懾級距）。
  ・叛師規則：{HIW}betray 〈門派或世界〉 yes{NOR}；原門派已學武功與絕招全部保留，日後亦可重新拜入。

{HIC}▶ 快速查詢各派師父、房間、武功與一鍵尋路：{NOR}
  ・{LINK=sect|cmd}sect{/LINK}                    依世界總覽師門與各區剩餘名額
  ・{HIW}sect 〈世界名〉{NOR}           只列該世界所有師門與師父位置（如：sect 苦境武林）
  ・{HIW}sect 〈門派或師父名〉{NOR}     單一師門詳情卡（簡介、師父、房間、武功絕招、裝備、travel 連結）
  ・{HIW}travel 〈門派或師父名〉{NOR}   直接自動導航前往該門派師父所在地
  ・{LINK=sect all|cmd}sect all{/LINK}（或 {HIW}help family all{/LINK}）顯示全 78 派完整文字名單\n`;
  },

  // 給 sect <世界> / sect / sect <門派> 格式化文字輸出
  formatOverview(me) {
    const worlds = this.worlds();
    const joinedSet = new Set((me?.sectList?.() || []).map((s) => s.family));
    let o = `{HIY}◎ 星團與九大異界師門總覽（共 ${this.all().length} 派，已拜 ${joinedSet.size}/${SECT_TOTAL_SLOTS} 門）◎{NOR}\n`;
    for (const wg of worlds) {
      const usedInWorld = (me?.sectsInRegion?.(wg.world) || []).length;
      const quotaTag = wg.limit > 1 ? `可拜 ${wg.limit} 門` : '可拜 1 門';
      const usedTag = usedInWorld > 0 ? `｜已拜 ${usedInWorld}/${wg.limit}` : '';
      o += `\n{HIY}▸ ${wg.world}（${wg.sects.length} 派｜${quotaTag}${usedTag}）{NOR}  {LINK=sect ${wg.world}|cmd}篩選本界{/LINK}\n`;
      for (const s of wg.sects) {
        const mark = joinedSet.has(s.id) ? '{HIG}[已拜]{NOR} ' : '       ';
        const r1 = s.rank1.map((m) => m.name).join('、') || '（無）';
        const r2 = s.rank2.map((m) => m.name).join('、') || '（無）';
        const align = s.alignment ? `[${s.alignment}]` : '';
        o += `  ${mark}{LINK=sect ${s.id}|cmd}${s.name}{/LINK}${align}（${s.id}）  入門：${r1} → 掌門：${r2}  〔${s.primaryRoomName}〕\n`;
      }
    }
    o += '\n{CYN}用法：sect 〈世界名〉｜sect 〈門派／師父名〉｜travel 〈門派／師父名〉｜help family 看規則。{NOR}\n';
    return o;
  },

  formatWorld(me, wg) {
    const joinedSet = new Set((me?.sectList?.() || []).map((s) => s.family));
    const used = (me?.sectsInRegion?.(wg.world) || []).length;
    let o = `{HIY}◎ ${wg.world}・師門一覽（共 ${wg.sects.length} 派｜已拜 ${used}/${wg.limit} 門）◎{NOR}\n`;
    for (const s of wg.sects) {
      const mark = joinedSet.has(s.id) ? '{HIG}[已拜]{NOR} ' : '';
      const r1 = s.rank1.map((m) => `${m.name}(Lv${m.level})`).join('、') || '無';
      const r2 = s.rank2.map((m) => `${m.name}(Lv${m.level})`).join('、') || '無';
      o += `\n  ${mark}{HIY}{LINK=sect ${s.id}|cmd}${s.name}{/LINK}{NOR}（${s.id}）${s.alignment ? `【${s.alignment}】` : ''}\n`;
      if (s.desc) o += `    簡介：${s.desc}\n`;
      if (s.roots) o += `    靈根：${s.roots.join('、')}\n`;
      o += `    入門師父：${r1}　二階掌門：${r2}\n`;
      o += `    位置：${s.primaryRoomName}（${s.primaryRoomId || '—'}｜${s.transport.label}）`;
      if (s.primaryRoomId) o += `  {LINK=travel ${s.primaryRoomId}|dir}前往{/LINK} {LINK=path ${s.primaryRoomId}|dir}看路線{/LINK}`;
      o += '\n';
      if (s.force) o += `    內功：${s.force.name}\n`;
    }
    return o;
  },

  formatDetail(me, s, matchedMaster = null) {
    const mem = me?.sectForFamily?.(s.id);
    const usedInWorld = (me?.sectsInRegion?.(s.world) || []).length;
    let o = `{HIY}◎ ${s.name}（${s.id}）◎{NOR}\n`;
    o += `  所屬世界：${s.world}${s.alignment ? `｜陣營：${s.alignment}` : ''}｜本區名額：已拜 ${usedInWorld}/${s.limit} 門\n`;
    o += `  拜入狀態：${mem ? `{HIG}已拜入（師父：${this.world.protos.get(mem.master)?.name || mem.master}｜貢獻 ${mem.contrib}）{NOR}` : '尚未拜入'}\n`;
    if (s.desc) o += `  門派簡介：${s.desc}\n`;
    if (s.feature && s.feature !== s.desc) o += `  門派特色：${s.feature}\n`;
    if (s.roots) o += `  靈根需求：${s.roots.join('、')}\n`;
    if (s.ranks.length) o += `  階級稱號：${s.ranks.join(' → ')}\n`;
    if (s.lodge) {
      o += `  門派休息處：${s.lodge.place}（${s.lodge.roomName}｜${s.lodge.roomId}）\n`;
    }
    if (matchedMaster) {
      o += `  {CYN}（由師父「${matchedMaster.name}」對應至本派）{NOR}\n`;
    }

    o += '\n{HIY}〔師父定位與交通〕{NOR}\n';
    if (!s.masters.length) {
      o += '  （尚無師父資料）\n';
    } else {
      for (const m of s.masters) {
        const tier = m.rank === 2 ? '二階掌門' : '入門師父';
        const req = m.rank === 2 ? `（需貢獻 ${m.minContrib}、經驗 ${m.minExp}）` : '（不限經驗可直接 bai）';
        const navLinks = m.roomId ? `  {LINK=travel ${m.roomId}|dir}前往{/LINK} {LINK=path ${m.roomId}|dir}看路線{/LINK}` : '';
        o += `  ・【${tier}】{HIW}${m.name}{NOR}（Lv${m.level}）${req}\n`;
        o += `    所在房間：${m.roomName}（${m.roomId || '—'}）｜${m.transport.label}${navLinks}\n`;
      }
    }

    o += '\n{HIY}〔傳授武功與絕招〕{NOR}\n';
    if (s.force) {
      o += `  ・【本門內功】{HIC}${s.force.name}{NOR}（${s.force.id}）${s.force.desc ? `：${s.force.desc}` : ''}\n`;
    }
    for (const sk of s.skills) {
      if (sk.isFamilyForce) continue;
      const tier = sk.rankRequired === 2 ? '[二階] ' : '';
      const fromText = sk.learnedFrom.length ? `｜師承：${sk.learnedFrom.join('、')}` : '';
      const maxText = sk.max ? `（上限 ${sk.max} 級）` : '';
      o += `  ・${tier}{HIG}${sk.name}{NOR}（${sk.id}${sk.catText ? `｜${sk.catText}` : ''}）${maxText}${fromText}\n`;
      if (sk.performs.length) {
        o += `    絕招：${sk.performs.map((pf) => `${pf.name}（Lv${pf.minLevel}，內力 ${pf.cost}）`).join('、')}\n`;
      }
    }

    o += '\n{HIY}〔門派道具與貢獻兌換〕{NOR}\n';
    const ex = [];
    if (s.items.manual) ex.push(`秘笈：${s.items.manual.name}（${SECT_CONTRIB_COSTS.manual} 點）`);
    if (s.items.token) ex.push(`信物：${s.items.token.name}（${SECT_CONTRIB_COSTS.token} 點）`);
    ex.push(`彗星碎晶（${SECT_CONTRIB_COSTS.comet} 點）`);
    ex.push(`專屬稱號「${s.title}」（${SECT_CONTRIB_COSTS.title} 點）`);
    o += `  ・貢獻兌換（contribute exchange）：${ex.join('、')}\n`;
    if (s.items.gear.length) {
      o += `  ・相關裝備：${s.items.gear.slice(0, 8).map((g) => g.name).join('、')}\n`;
    }
    return o;
  },
};

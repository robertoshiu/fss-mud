// 房景的地貌判定：房名關鍵字 → 房間旗標 → 描述關鍵字 → 區域預設。
// 推錯的寫進下面的 PINNED。畫法在 web/scene.js。

export const TERRAINS = ['城街', '屋內', '原野', '水畔', '山嶺', '竹林', '洞窟', '雪原', '異域'];

// 指定的房間：[地貌, 擺設]
const PINNED = {
  'liuxi/square': ['城街', '柳'], 'liuxi/street': ['城街', '市'], 'liuxi/shrine': ['城街', '殿'], 'liuxi/east-road': ['原野', ''], 'liuxi/old-road': ['山嶺', ''],
  'liuxi/kiln': ['洞窟', ''], 'liuxi/field': ['原野', '田'], 'liuxi/clinic': ['屋內', '店'], 'liuxi/dojo': ['屋內', '武'], 'liuxi/stockade': ['屋內', '武'],
  'gate/hall': ['異域', '天'], 'w-xiake/entry': ['水畔', '港'], 'w-eastern/entry': ['城街', '驛'], 'w-jianghu/entry': ['城街', '驛'],
  'capital/hangar': ['屋內', '機'], 'village/crash-site': ['原野', '漠'],
};

// 整個名字裡只要出現就算，不管最後一段是什麼
const STRONG = [['異域', /太虛|星骸海|天界|冥界|魔域/], ['城街', /廣場|大街|長街/], ['洞窟', /凌雲窟|迷宮|地宮/], ['竹林', /竹海/]];

// 依序比對，先中先贏。out：只在室外適用；in：只在室內適用
const RULES = [
  ['雪原', /雪|冰(?!心|人)|霜嶺|寒潭|凍/, 'out'],
  ['異域', /虛空|太虛|星骸|魔域|魔界|冥界|幽冥|黃泉|奈何|酆都|森羅|地府|裂隙|虛數|星海|天外|九重天|雲階|南天門|凌霄|瑤池|死國|異度|深淵|彗星|夢境|幻境|靈界|鏡之間|復生/],
  ['洞窟', /洞|窟|墓|(?<!丘)陵(?!園)|牢|獄|地宮|密道|地道|地底|地下|礦|窯|塚|礦坑|石室|秘道|巢穴|淵底|迷宮|下水道|甬道/],
  ['水畔', /江(?!湖)|河(?!洛)|湖|(?<![雲山竹天])海|(?<!柳)溪|(?<!雲)渡(?!劫)|碼頭|池|泉|潭|洲|礁|港|橋|灘|瀑|舟|船|水榭|島|浦|岸|澤|沼/, 'out'],
  ['竹林', /竹|(?<![少武])林|森|桃花(?!扇)|杏子|樹|藤|叢/, 'out'],
  ['城街', /街|城|廣場|市|門(?!派)|鎮|村|大道|巷|坊|集|驛|寨|營|衙|宮|殿|府|莊|樓|臺|台|院|堂|閣|館|祠|廟|寺|觀|庵|亭|壇|場|哨|牌坊/, 'out'],
  ['山嶺', /山|峰|崖|嶺|坡|谷|頂|岩|壁|峽|石階|棧道|巔|隘|關|懸|磴|脊/, 'out'],
  ['原野', /原|野|草|田|漠|沙|丘|荒|道|徑|路|郊|園|圃|牧|坪|地/, 'out'],
];
// 山門前、山道上的建築：名字有山也有殿時，看最後一段
const last = (name) => String(name).split(/[・·]/).pop();

const ZONE_DEFAULT = {
  village: '原野', capital: '城街', mountains: '山嶺', wilds: '原野', ruins: '洞窟', starport: '城街', tower: '屋內', eastwood: '竹林',
  abyss: '洞窟', peak: '山嶺', hasuha: '城街', fillmore: '城街', gate: '異域', ghost: '異域', liuxi: '城街', 'w-xiuzhen': '山嶺',
};

// 小道具：同一種地貌裡再分出不同的擺設
const PROPS = {
  屋內: [
    ['牢', /牢|獄|囚/], ['廟', /廟|殿|寺|祠|庵|觀|壇|佛|神|靈堂|教堂|聖/], ['書', /書|經|學|塾|藏|翰|卷|圖/], ['武', /武|練|兵|劍|刀|鏢|鍛|鐵|鑄|校/],
    ['機', /機庫|工房|艙|控制|MH|機房|實驗|星港|船塢|整備/], ['店', /店|舖|鋪|莊|行|藥|醫|堂|市|坊|當|錢/], ['酒', /客棧|酒|樓|茶|館|食|宴|廚/],
  ],
  城街: [['門', /門|關|牌坊|隘/], ['寨', /寨|營|哨|鏢/], ['市', /市|集|坊|街|廣場|碼頭/], ['驛', /驛|站/], ['殿', /宮|殿|府|寺|廟|觀|閣|樓|塔|臺|台|衙|祠|壇/]],
  水畔: [['橋', /橋/], ['瀑', /瀑|泉/], ['港', /港|碼頭|海|渡|船|礁|島/]],
  原野: [['漠', /漠|沙|戈壁|荒原|焦/], ['田', /田|麥|圃|農|稻/]],
  竹林: [['竹', /竹|篁/], ['桃', /桃|梅|花|杏/], ['楓', /楓/], ['枯', /枯|焦|荊棘|雷|隕|晶/], ['林', /./]],
  山嶺: [['亭', /亭|閣|觀|寺|宮|廟|劍廬|殿|台|臺/], ['崖', /崖|巔|頂|峰|懸/]],
  洞窟: [['墓', /墓|陵|塚|棺|秦皇/], ['牢', /牢|獄/], ['水', /水|池|潭|海|沉/]],
  異域: [['天', /天|雲|凌霄|瑤|星|虛/]],
};

const WEST = new Set(['w-kok', 'w-lost']);

// zone：{ id, world }；回傳 { terrain, prop, style }
export function sceneOf(room, zone) {
  const name = String(room.name);
  const tail = last(name);
  const pin = PINNED[room.id];
  const out = !!room.outdoor;
  const ok = ([, , where]) => !where || (where === 'out') === out;
  const find = (text) => RULES.find((r) => ok(r) && r[1].test(text))?.[0];
  let terrain = pin?.[0] || STRONG.find(([, re]) => re.test(name) && (out || !/莊|殿|樓/.test(tail)))?.[0];
  if (!terrain && room.has?.('water') && out && /江|河|湖|海|溪|池|潭|渡/.test(name)) terrain = '水畔';
  terrain ||= find(tail) || (tail !== name ? find(name) : null);
  // 名字看不出來：室內就是屋內；室外看描述的第一句，再看區域
  if (!terrain) terrain = out ? find(String(room.desc || '').split('。')[0]) || ZONE_DEFAULT[room.zone] || '原野' : ZONE_DEFAULT[room.zone] === '洞窟' ? '洞窟' : '屋內';
  if (terrain === '屋內' && out && !pin) terrain = '城街';
  const prop = pin ? pin[1] : (PROPS[terrain] || []).find(([, re]) => re.test(tail))?.[0] || (PROPS[terrain] || []).find(([, re]) => re.test(name))?.[0] || '';
  const style = /諾頓|諾達尼亞|聖騎士/.test(name) || WEST.has(room.zone) ? 'west' : zone?.world || room.zone === 'liuxi' || room.zone === 'ghost' ? 'east' : 'star';
  return { terrain, prop, style };
}

// 等角地圖的高度：離平地越遠的山路越高。只看同一區的連線，不需要另外標資料。
// 山地＝地貌是山嶺、雪原，或名字裡有山、寨之類；其餘是平地（高度 0，水邊略低）。
const HIGH = /山(?!門)|嶺|峰|崖|巔|寨|天梯|棧道/;
export function altitudes(rooms, sceneById) {
  const ids = new Set(rooms.map((r) => r.id));
  const high = (r) => ['山嶺', '雪原'].includes(sceneById.get(r.id).terrain) || HIGH.test(last(r.name));
  // 無向連線：上下樓不算（那是另一層）
  const near = new Map(rooms.map((r) => [r.id, new Set()]));
  for (const r of rooms) {
    for (const [dir, to] of Object.entries(r.exits)) {
      if (dir === 'up' || dir === 'down' || !ids.has(to)) continue;
      near.get(r.id).add(to);
      near.get(to).add(r.id);
    }
  }
  const depth = new Map();
  let ring = rooms.filter((r) => !high(r)).map((r) => r.id);
  for (const id of ring) depth.set(id, 0);
  while (ring.length) {
    const next = [];
    for (const id of ring) for (const to of near.get(id)) if (!depth.has(to)) { depth.set(to, depth.get(id) + 1); next.push(to); }
    ring = next;
  }
  // 整區都是山（沒有平地可以量）：一律當作第一階
  return new Map(rooms.map((r) => {
    const d = depth.get(r.id) ?? 1;
    return [r.id, d ? Math.min(1.6, Math.round((0.35 + (d - 1) * 0.28) * 100) / 100) : sceneById.get(r.id).terrain === '水畔' ? -0.08 : 0];
  }));
}

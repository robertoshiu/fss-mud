// 萬界星門：王都中央廣場往下。用 portal 〈代號〉 前往各異界（異界區域檔有 world 欄位就會自動列入）。
// 大廳有錢莊分號與懸賞榜；往下是主線最終章「彗星之源」的星門深處。

export default {
  id: 'gate',
  name: '萬界星門',
  reset: 900,
  rooms: {
    hall: {
      name: '萬界星門',
      desc: '中央廣場底下挖出了一座超帝國時代的圓形殿堂，殿心立著一道由九重光環構成的巨門。每一重光環裡都映著一座經典中文 MUD 的異界：雪亭四洲、臨安江湖、風雲城郭、沉沒坎德斯、異想魔門、揚州古道、苦境武林、坦格拉美亞、太虛修真。殿堂一角擺著錢莊分號的櫃檯與一面懸賞榜，往異界的旅人都在這裡存放行囊。巨門底下有一道往下的螺旋階梯，階梯盡頭透出彗星般的藍白光。（輸入 portal 查看異界、stories 查看劇情線）',
      exits: { up: 'capital/plaza', down: 'depths' },
      flags: ['city', 'safe', 'bank'],
      spawns: [{ npc: 'warden', max: 1 }, { npc: 'teller', max: 1 }],
      details: {
        '光環|巨門|星門': '九重光環緩緩轉動，靠近時會聽見另一個世界的聲音——馬蹄、刀劍、龍吟、仙雷、風雷與鐘聲。',
        '櫃檯|錢莊': '格利斯錢莊在這裡開的分號，存款與倉庫和王都本號相通（deposit、withdraw、store、retrieve）。',
        '懸賞榜|榜': '榜上貼滿了各異界的委託，向帳房打聽懸賞（ask teller about 懸賞）。',
        '階梯|螺旋階梯': '階梯一路往下，越往下越冷，石壁上結著發光的霜。',
      },
    },
    depths: {
      name: '星門深處',
      desc: '螺旋階梯的盡頭是一座倒懸的穹頂，九重光環的根部全都扎進這裡，像樹根一樣纏著一團不斷脈動的藍白光核——那是史坦德彗星落下的碎片。光核周圍的空間像水面一樣起伏，偶爾浮現出你在各個異界見過的景色。光核前站著一道與你一模一樣的影子。',
      exits: { up: 'hall' },
      flags: ['indoor'],
      spawns: [{ npc: 'comet-shade', max: 1 }],
      details: { '光核|碎片|彗星': '光核的脈動和你懷裡晶片碎片的光一明一滅，節奏完全一致。' },
    },
  },
  npcs: {
    warden: {
      name: '守門人諾瓦', ids: ['warden', '守門人', '諾瓦'], title: '萬界星門', gender: 'female', level: 150,
      desc: '一位披著星紋斗篷的女子，眼睛是兩枚緩緩旋轉的光環。據說她從超帝國時代就守在這裡，見過無數個世界的興亡。',
      flags: ['nokill'],
      ask: {
        '星門|異界|portal': '這道門能通往九個彼此不相干的世界。站在這裡輸入 portal 看清單，portal 〈代號〉 就能過去；到了那邊，回到入口輸入 portal home 就會回來。',
        '劇情|故事|stories': '每個世界都有一段等著有緣人的故事。輸入 stories 看看，然後去找那邊的人打聽。',
        '危險|等級': '那些世界的敵人不會因為你是外來者而手下留情。看清楚建議等級再走。復活點不會改變，死了還是會回到星團這邊。',
        '彗星|碎片|源頭|深處': '彗星每隔四千年經過一次，每次都在這裡落下一點東西。超帝國的人用它點亮了星門，卻從來沒弄懂它到底想要什麼。底下那團光，會模仿走近它的人。',
      },
    },
    teller: {
      name: '帳房艾洛', ids: ['teller', '帳房', '艾洛', 'banker'], title: '格利斯錢莊星門分號', gender: 'male', level: 30,
      desc: '一個戴著單片眼鏡的年輕帳房，算盤打得飛快。他的櫃檯和王都錢莊本號用超帝國的通訊晶片連著，帳目一筆不差。',
      flags: ['nokill', 'banker', 'bounty'],
      ask: {
        '錢莊|存錢|倉庫': '這裡和王都本號相通：deposit 存錢、withdraw 領錢、store 寄存物品、retrieve 取回，storage 看倉庫清單。',
      },
    },
    'comet-shade': {
      name: '彗星之影', ids: ['comet shade', 'shade', '彗星之影', '影子'], title: '星門深處', gender: 'none', level: 115,
      desc: '一道和你一模一樣的影子，身上流轉著你走過的每一個異界的光——刀光、劍氣、雷火、龍息。它用你的招式、你的呼吸，靜靜看著你。',
      flags: ['boss'],
      attackMsgs: [
        '$N使出了$n在異界學來的招式，一模一樣地打向$n的$l！',
        '$N身上閃過另一個世界的光，一掌拍向$n的$l。',
        '$N像鏡子一樣映出$n的破綻，一擊直取$n的$l！',
      ],
      abilities: [
        { name: '萬界回響', kind: 'damage', mult: 2.8, chance: 0.15, charge: true,
          warn: '$N身上九重光環同時亮起，九個世界的力量正往它掌心匯聚……',
          msg: '$N把九個世界的力量一口氣砸在$n身上，四周的景色像碎鏡一樣片片剝落！' },
        { name: '星塵環', kind: 'aoe', mult: 1.5, chance: 0.12,
          msg: '$N周身爆開一圈彗星的冰塵，像刀片一樣掃過所有人！' },
        { name: '異界殘影', kind: 'summon', npc: 'comet-echo', count: 2, once: true, below: 0.6, chance: 0.6,
          msg: '光核一陣脈動，兩道來自異界的殘影從穹頂的水面裡走了出來！' },
        { name: '彗核燃燒', kind: 'enrage', mult: 1.4, below: 0.3, once: true, chance: 1,
          msg: '$N不再模仿任何人，身體化作一團燃燒的藍白彗火——這才是它的真面目！' },
      ],
      drops: [
        { item: 'common/comet-crystal', chance: 1 },
        { item: 'common/comet-crystal', chance: 0.5 },
        { item: 'common/jindan-pill', chance: 0.2 },
      ],
    },
    'comet-echo': {
      name: '異界殘影', ids: ['echo', '殘影', '異界殘影'], gender: 'none', level: 80,
      desc: '一道從光核裡走出來的殘影，模樣在劍客、騎士、修士之間不停變換。',
      flags: ['aggressive'],
      attackMsgs: ['$N換成一名劍客的模樣，一劍刺向$n的$l！', '$N化作一名修士，掐訣打出一道雷光，擊向$n的$l。'],
    },
  },
  items: {
    'comet-heart': {
      name: '彗心星環', ids: ['comet heart', 'ring', '彗心星環', '星環'], unit: '枚', type: 'armor',
      armor: { slot: 'accessory', ac: 6 }, quality: 'legend', mods: { hp: 200, ward: 6, crit: 6 },
      value: 4000, weight: 1,
      desc: '彗星之影消散後留下的一枚光環，環內有九道細細的光在流轉，各自映著一個異界。戴上它，彷彿能同時聽見九個世界的心跳。',
    },
  },
};

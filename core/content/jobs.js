// 打工地點：在這些房間輸入 work 可以賺點小錢（每次耗一些精神，間隔約十秒）。
// pay 是基本工資範圍，實際再加上「實力 × 1.2」；verb 是自己看到的敘述，other 是旁人看到的。

export default {
  'village/west-field': { name: '幫忙收麥', jing: 8, pay: [10, 22], verb: '你彎著腰幫農家割了一陣子麥子，汗水浸透了衣裳', other: '彎著腰在麥田裡割麥子。' },
  'village/farmhouse': { name: '劈柴挑水', jing: 8, pay: [10, 22], verb: '你在農舍後院劈了一堆柴，又挑滿了兩缸水', other: '正在後院劈柴，木屑亂飛。' },
  'village/store': { name: '搬貨', jing: 8, pay: [12, 24], verb: '你幫老闆娘把一車貨搬進倉庫，一一上架', other: '扛著貨箱進進出出。' },
  'capital/market': { name: '幫攤販吆喝', jing: 10, pay: [20, 40], verb: '你在西市集幫攤販吆喝招客，嗓子都喊啞了', other: '站在攤子前大聲吆喝。' },
  'capital/tavern': { name: '跑堂', jing: 10, pay: [20, 40], verb: '你在流星酒館跑了一輪堂，端菜送酒腳不沾地', other: '端著托盤在酒館裡穿梭。' },
  'capital/hangar': { name: '擦拭機甲', jing: 12, pay: [30, 55], verb: '你爬上練習機，把裝甲縫隙裡的砂塵擦得一乾二淨', other: '掛在 MH 的裝甲上擦拭零件。' },
  'eastwood/hunter-cabin': { name: '幫獵人剝皮曬肉', jing: 10, pay: [18, 36], verb: '你幫獵人處理今天的獵物，把獸皮攤開晾好', other: '蹲在獵人小屋前處理獵物。' },
  'hasuha/port': { name: '卸貨', jing: 14, pay: [50, 90], verb: '你在星港碼頭幫忙卸下一整艙的貨櫃', other: '在碼頭上扛著貨櫃來回奔走。' },
  'hasuha/inn': { name: '打掃客房', jing: 12, pay: [40, 70], verb: '你把星錨旅店的客房一間間打掃乾淨', other: '提著水桶在旅店裡打掃。' },
  'w-xiake/escort': { name: '鏢局打雜', jing: 14, pay: [60, 110], verb: '你幫福威鏢局清點鏢車、上油打蠟', other: '在鏢局裡清點鏢車。' },
  'w-jianghu/inn': { name: '春風樓跑堂', jing: 14, pay: [50, 100], verb: '你在春風樓忙了一輪，客人賞了幾枚銅錢', other: '在春風樓裡端菜倒酒。' },
  'w-xiake/tavern': { name: '醉仙樓幫廚', jing: 14, pay: [60, 110], verb: '你在醉仙樓的後廚切了一整盆菜，連黃蓉都點了點頭', other: '在醉仙樓後廚忙著切菜。' },
};

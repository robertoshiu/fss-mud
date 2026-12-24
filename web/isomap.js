// 等角地圖的底圖：把每間房畫成一塊有高度、有地貌的地塊。獨立的傳統 script，掛在 window.FSS_ISO。
// 每種地塊只算一次、存成小圖，拖曳時重複貼上，所以一百多間房也順。
// 位置、手勢、點選、文字標記都在 client.js；這裡只負責畫。
(() => {
  'use strict';
  // 地圖座標 → 畫面單位（和 SVG 的 viewBox 同一套單位）
  const A = 46; // 往東一格：右 A、下 B
  const B = 26;
  const H = 34; // 高度 1 的單位
  const T = 0.33; // 地塊半邊長（格）
  const project = (gx, gy, alt = 0) => [(gx - gy) * A, (gx + gy) * B - alt * H];

  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => {
    const P = rgb(a);
    const Q = rgb(b);
    return `#${P.map((v, i) => Math.round(v + (Q[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
  };
  const rnd = (seed) => {
    let h = 2166136261;
    for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return () => {
      h = Math.imul(h ^ (h >>> 15), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  };

  const TOP = { 城街: '#9db3a6', 屋內: '#c9a567', 原野: '#8a9a5b', 水畔: '#3f8fa0', 山嶺: '#7c8c84', 竹林: '#5a8a5a', 洞窟: '#6e6152', 雪原: '#e6eeec', 異域: '#4a4458' };
  const topOf = (t, p) => (t === '原野' && p === '漠' ? '#c99a5e' : t === '原野' && p === '田' ? '#d9b84f' : t === '異域' && p === '天' ? '#dfe6e6' : t === '城街' && p === '寨' ? '#8c5a3c' : TOP[t] || TOP.原野);

  // ---------- 幾何 ----------
  // 地塊座標：x 東、y 南、z 上，地塊佔 -0.5～0.5。面的點序由外側看為逆時針，用來判斷朝向
  function geometry(terrain, prop, style, v) {
    const R = rnd(`${terrain}|${prop}|${style}|${v}`);
    const F = [];
    const face = (pts, col, lit = false) => F.push({ pts, col, lit });
    const box = (x0, y0, z0, x1, y1, z1, col, side = mix(col, '#1a2020', 0.3), lid = true) => {
      if (lid) face([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], col);
      face([[x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0]], side);
      face([[x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [x1, y0, z0]], side);
      // 背面兩側：等角時會自動略過，轉得動的沙盤（diorama.js）才看得到
      face([[x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y0, z0]], side);
      face([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], side);
    };
    const hip = (x0, y0, x1, y1, z, h, col, o = 0.06) => {
      const my = (y0 + y1) / 2;
      const rx = (x1 - x0) * 0.24;
      x0 -= o; y0 -= o; x1 += o; y1 += o;
      const [a, b, c, d, p, q] = [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [x0 + rx, my, z + h], [x1 - rx, my, z + h]];
      face([d, p, q, c], col);
      face([c, q, b], col);
      face([b, q, p, a], col);
      face([a, p, d], col);
    };
    const gable = (x0, y0, x1, y1, z, h, col, wall) => {
      const mx = (x0 + x1) / 2;
      face([[x1 + 0.04, y1 + 0.04, z - 0.02], [mx, y1 + 0.04, z + h], [mx, y0 - 0.04, z + h], [x1 + 0.04, y0 - 0.04, z - 0.02]], col);
      face([[x0, y1, z], [mx, y1, z + h], [x1, y1, z]], wall);
      face([[x0 - 0.04, y0 - 0.04, z - 0.02], [mx, y0 - 0.04, z + h], [mx, y1 + 0.04, z + h], [x0 - 0.04, y1 + 0.04, z - 0.02]], col);
      face([[x1, y0, z], [mx, y0, z + h], [x0, y0, z]], wall);
    };
    const cone = (x, y, z, r, h, col, n = 6, off = 0.3) => {
      const p = [...Array(n)].map((_, i) => [x + r * Math.cos(off + i * 2 * Math.PI / n), y + r * Math.sin(off + i * 2 * Math.PI / n), z]);
      p.forEach((a, i) => face([a, p[(i + 1) % n], [x, y, z + h]], col));
    };
    // 圓球狀樹冠：上下兩個錐
    const puff = (x, y, z, r, col) => {
      const n = 7;
      const p = [...Array(n)].map((_, i) => [x + r * Math.cos(i * 2 * Math.PI / n), y + r * Math.sin(i * 2 * Math.PI / n), z + r * 0.7]);
      p.forEach((a, i) => { const b = p[(i + 1) % n]; face([a, b, [x, y, z + r * 1.7]], col); face([b, a, [x, y, z]], mix(col, '#14241c', 0.25)); });
    };
    const win = (x, y1, z, w, h) => face([[x - w / 2, y1 + 0.004, z], [x - w / 2, y1 + 0.004, z + h], [x + w / 2, y1 + 0.004, z + h], [x + w / 2, y1 + 0.004, z]], '#3a2a1c', true);
    const roofE = ['#2f5a5c', '#3b6a62', '#35505a'][v % 3];
    const roofW = ['#7a3f34', '#5a4a6a', '#4a5a78'][v % 3];
    const hut = (x, y, w, d, h, roof = style === 'east' ? roofE : roofW, wall = style === 'east' ? '#e8d9b4' : '#cfcabf') => {
      box(x - w / 2, y - d / 2, 0, x + w / 2, y + d / 2, h, wall, mix(wall, '#3a2a1c', 0.22), false);
      win(x, y + d / 2, 0, w * 0.22, h * 0.7);
      if (style === 'east') hip(x - w / 2, y - d / 2, x + w / 2, y + d / 2, h, h * 0.75, roof);
      else gable(x - w / 2, y - d / 2, x + w / 2, y + d / 2, h, h * 0.95, roof, wall);
    };
    const tower = (x, y, w, tiers, roof) => {
      let z = 0;
      for (let i = 0; i < tiers; i++) {
        const k = w * (1 - i * 0.18) / 2;
        const F0 = F.length;
        box(x - k, y - k, z, x + k, y + k, z + w * 0.42, '#e8d9b4', mix('#e8d9b4', '#3a2a1c', 0.22), false);
        win(x, y + k, z + 0.03, w * 0.2, w * 0.26);
        hip(x - k, y - k, x + k, y + k, z + w * 0.42, i === tiers - 1 ? w * 0.42 : w * 0.24, roof);
        for (let j = F0; j < F.length; j++) F[j].tier = i;
        z += w * 0.52;
      }
    };
    const spire = (x, y, r, h, col) => {
      box(x - r, y - r, 0, x + r, y + r, h, '#c4c0b6', mix('#c4c0b6', '#2a2a34', 0.28), false);
      win(x, y + r, h * 0.55, r * 0.7, r * 0.9);
      const F0 = F.length;
      if (style === 'star') { box(x - r * 1.15, y - r * 1.15, h, x + r * 1.15, y + r * 1.15, h + r * 0.5, '#7fb8d8', mix('#7fb8d8', '#1a2a4a', 0.3)); box(x - 0.012, y - 0.012, h + r * 0.5, x + 0.012, y + 0.012, h + r * 2.4, '#dfe9ee'); } else cone(x, y, h, r * 1.7, r * 3.2, col, 4, Math.PI / 4);
      for (let j = F0; j < F.length; j++) F[j].tier = 1;
    };
    const tree = (x, y, k = 1, c = '#3f8a56') => { box(x - 0.022 * k, y - 0.022 * k, 0, x + 0.022 * k, y + 0.022 * k, 0.16 * k, '#5b3a22'); const F0 = F.length; cone(x, y, 0.1 * k, 0.16 * k, 0.26 * k, c); cone(x, y, 0.25 * k, 0.115 * k, 0.24 * k, mix(c, '#ffffff', 0.1)); for (let j = F0; j < F.length; j++) F[j].tier = 1; };
    const round = (x, y, k, c) => { box(x - 0.025 * k, y - 0.025 * k, 0, x + 0.025 * k, y + 0.025 * k, 0.2 * k, '#5b3a22'); const F0 = F.length; puff(x, y, 0.14 * k, 0.2 * k, c); for (let j = F0; j < F.length; j++) F[j].tier = 1; };
    const dead = (x, y, k) => { box(x - 0.018, y - 0.018, 0, x + 0.018, y + 0.018, 0.42 * k, '#4a4038'); box(x, y - 0.012, 0.26 * k, x + 0.13 * k, y + 0.012, 0.29 * k, '#4a4038'); box(x - 0.11 * k, y - 0.012, 0.18 * k, x, y + 0.012, 0.21 * k, '#4a4038'); };
    const reeds = () => { box(-0.5, -0.5, -0.06, -0.3, 0.5, 0.03, '#8a9a5b'); for (let i = 0; i < 5; i++) cone(-0.4 + R() * 0.08, -0.4 + i * 0.2, 0.03, 0.03, 0.26, '#8fb06a', 4); };
    const p = prop;

    if (terrain === '屋內') {
      if (style === 'star') { box(-0.34, -0.3, 0, 0.34, 0.24, 0.26, '#a9b6c4', '#6f7f92'); win(0, 0.24, 0.03, 0.2, 0.18); box(-0.2, -0.2, 0.26, 0.2, 0.12, p === '機' ? 0.5 : 0.36, '#c2ccd6', '#7f8da0'); if (p === '機') box(-0.02, -0.06, 0.5, 0.02, -0.02, 0.74, '#dfe9ee'); } else if (p === '廟') { if (style === 'east') tower(0, -0.04, 0.52, 2, '#b8301c'); else { hut(0, 0.02, 0.44, 0.44, 0.3); spire(-0.26, -0.2, 0.09, 0.5, roofW); } } else hut(0, -0.05, 0.62, 0.48, 0.28, p === '酒' ? '#8a4a2c' : p === '牢' ? '#3a3f42' : p === '武' ? '#5a2a22' : undefined);
      if (p === '酒' && style === 'east') { box(0.34, 0.26, 0, 0.36, 0.28, 0.44, '#5b3a22'); face([[0.36, 0.28, 0.24], [0.36, 0.28, 0.42], [0.48, 0.28, 0.4], [0.48, 0.28, 0.26]], '#d8432b'); } else if (p === '武') for (let i = 0; i < 3; i++) box(0.28 + i * 0.07, 0.34, 0, 0.3 + i * 0.07, 0.36, 0.24, '#7a4a2c'); else if (v % 2 && style !== 'star') tree(0.36, 0.34, 0.65);
    } else if (terrain === '城街') {
      if (p === '門') { box(-0.5, -0.1, 0, -0.14, 0.1, 0.34, '#a8a692'); box(0.14, -0.1, 0, 0.5, 0.1, 0.34, '#a8a692'); const F0 = F.length; box(-0.2, -0.12, 0.34, 0.2, 0.12, 0.52, '#e8d9b4', undefined, false); if (style === 'east') hip(-0.2, -0.12, 0.2, 0.12, 0.52, 0.18, roofE); else gable(-0.2, -0.12, 0.2, 0.12, 0.52, 0.2, roofW, '#cfcabf'); for (let j = F0; j < F.length; j++) F[j].tier = 1; } else if (p === '殿') { box(-0.4, -0.4, 0, 0.4, 0.36, 0.06, '#c8c4b0'); if (style === 'east') tower(0, -0.05, 0.5, 2 + v % 2, '#b8301c'); else { hut(0, 0, 0.4, 0.4, 0.34); spire(-0.28, 0.1, 0.09, 0.56, roofW); spire(0.28, -0.12, 0.09, 0.56, roofW); } } else if (p === '市') for (const [x, y, c] of [[-0.22, -0.24, '#d8432b'], [0.24, -0.2, '#e0b86e'], [-0.2, 0.24, '#48716f'], [0.24, 0.24, '#d8432b']]) { box(x - 0.12, y - 0.08, 0, x + 0.12, y + 0.08, 0.1, '#8a5a3c'); const F0 = F.length; box(x - 0.15, y - 0.12, 0.2, x + 0.15, y + 0.12, 0.23, c); for (let j = F0; j < F.length; j++) F[j].tier = 1; } else if (p === '寨') { for (let i = 0; i < 7; i++) if (i !== 3) cone(-0.45 + i * 0.15, 0.44, 0, 0.055, 0.32, '#6d3b22', 5); hut(0, -0.14, 0.56, 0.36, 0.26, '#3a1d14', '#7a4a2c'); box(0.4, -0.42, 0, 0.43, -0.39, 0.8, '#3a1d14'); face([[0.43, -0.1, 0.58], [0.43, -0.1, 0.72], [0.43, -0.4, 0.78], [0.43, -0.4, 0.56]], '#d8432b'); } else if (p === '柳') { round(-0.04, -0.06, 1.9, '#5fa463'); box(0.22, 0.2, 0, 0.4, 0.38, 0.08, '#c8c4b0'); } else if (p === '驛') { hut(-0.12, -0.2, 0.5, 0.32, 0.22, '#b8301c'); box(0.12, 0.18, 0.06, 0.38, 0.34, 0.2, '#8a5a3c'); box(-0.1, 0.22, 0, 0.04, 0.3, 0.16, '#5b4030'); } else { hut(-0.2, -0.22, 0.42, 0.3, 0.2); hut(0.26, 0.2, 0.3, 0.26, 0.17, style === 'east' ? '#5a6a4a' : undefined); if (v === 2) tree(-0.3, 0.32, 0.7); else if (style === 'star') spire(0.34, -0.34, 0.06, 0.4, roofW); }
    } else if (terrain === '原野') {
      if (p === '田') { for (let i = 0; i < 5; i++) box(-0.42, -0.42 + i * 0.18, 0, 0.42, -0.33 + i * 0.18, 0.07, '#ecd06a', '#b9922f'); } else if (p === '漠') { cone(-0.12, -0.1, 0, 0.4, 0.18, '#d9ad70', 7); cone(0.26, 0.22, 0, 0.24, 0.1, '#d0a062', 7); if (v % 2) dead(0.3, -0.3, 1); } else { tree(-0.3, -0.28, 0.85); if (v) round(0.3, -0.26, 0.7, '#6f9a4e'); if (v === 2) tree(-0.34, 0.32, 0.6); box(0.1, 0.24, 0, 0.2, 0.32, 0.05, '#9a9a88'); }
    } else if (terrain === '水畔') {
      if (p === '橋') { for (let i = 0; i < 6; i++) { const z = 0.06 + Math.sin((i + 0.5) / 6 * Math.PI) * 0.16; box(-0.5 + i / 6, -0.1, z - 0.05, -0.5 + (i + 1) / 6, 0.1, z, '#c4a878', '#7a5a3c'); } } else if (p === '瀑') { box(-0.5, -0.5, 0, 0.5, -0.24, 0.62, '#7c8c84'); face([[-0.14, -0.236, 0], [-0.14, -0.236, 0.62], [0.14, -0.236, 0.62], [0.14, -0.236, 0]], '#e6f4f2'); tree(-0.38, -0.36, 0.01); } else if (p === '港') { box(-0.5, -0.5, -0.06, -0.12, 0.5, 0.05, '#9a7448', '#5b3a22'); box(-0.42, -0.4, 0.05, -0.26, -0.24, 0.2, '#8a5a3c'); box(0.06, -0.12, -0.02, 0.4, 0.1, 0.07, '#5b3a22'); box(0.22, -0.02, 0.07, 0.24, 0, 0.52, '#3a2a1c'); face([[0.23, 0.2, 0.14], [0.23, -0.01, 0.5], [0.23, -0.01, 0.14]], '#efe6cf'); } else { reeds(); if (v === 1) box(0.08, 0, -0.03, 0.34, 0.12, 0.04, '#5b3a22'); }
    } else if (terrain === '山嶺') {
      if (p === '崖') { box(-0.5, -0.5, 0, 0.1, 0.1, 0.44, '#8f9e95', '#5f6e68'); tree(-0.2, -0.2, 0.01); const F0 = F.length; cone(-0.24, -0.24, 0.44, 0.2, 0.4, '#a9b6ae', 5); for (let j = F0; j < F.length; j++) F[j].tier = 1; } else if (p === '亭') { for (const [x, y] of [[-0.16, 0.16], [0.16, 0.16], [0.16, -0.16]]) box(x - 0.02, y - 0.02, 0, x + 0.02, y + 0.02, 0.26, '#7a2418'); const F0 = F.length; cone(0, 0, 0.26, 0.34, 0.24, '#2f5a5c', 4, Math.PI / 4); for (let j = F0; j < F.length; j++) F[j].tier = 1; tree(-0.36, 0.34, 0.7); } else { cone(-0.12, -0.16, 0, 0.32, 0.5 + v * 0.1, '#8f9e95', 5, R() * 3); cone(0.26, -0.26, 0, 0.2, 0.34, '#7c8c84', 5, R() * 3); tree(0.32, 0.3, 0.7); }
    } else if (terrain === '竹林') {
      const spots = [[-0.3, -0.3], [0.04, -0.34], [0.32, -0.26], [-0.34, 0.04], [0.34, 0.1], [-0.26, 0.34], [0.12, 0.34]];
      if (p === '竹') for (let i = 0; i < 14; i++) { const x = -0.42 + R() * 0.84; const y = -0.42 + R() * 0.84; const z = 0.4 + R() * 0.2; box(x - 0.014, y - 0.014, 0, x + 0.014, y + 0.014, z, '#7cc07a'); const F0 = F.length; cone(x, y, z - 0.1, 0.075, 0.26, '#3f8a56', 4); for (let j = F0; j < F.length; j++) F[j].tier = 1; } else for (const [x, y] of spots) { const k = 0.75 + R() * 0.45; if (p === '桃') round(x, y, k, '#e79aa8'); else if (p === '楓') round(x, y, k, '#d8582f'); else if (p === '枯') dead(x, y, k); else if (R() > 0.4) tree(x, y, k * 1.1, '#3f7a50'); else round(x, y, k, '#5a9a5a'); }
    } else if (terrain === '洞窟') {
      if (style === 'star') { box(-0.36, -0.36, 0, 0.36, 0.2, 0.34, '#6f7c90', '#465266'); face([[-0.12, 0.204, 0], [-0.12, 0.204, 0.24], [0.12, 0.204, 0.24], [0.12, 0.204, 0]], '#7fd1ff', true); box(-0.3, 0.3, 0, 0.3, 0.34, 0.03, '#7fd1ff'); } else { cone(0, -0.12, 0, 0.44, 0.5, v ? '#7d7264' : '#8a5a3c', 7); face([[-0.12, 0.262, 0], [-0.1, 0.2, 0.18], [0.1, 0.2, 0.18], [0.12, 0.262, 0]], '#14100e'); if (p === '墓') box(0.26, 0.26, 0, 0.36, 0.3, 0.2, '#b9b4a2'); if (p === '水') box(-0.42, 0.3, 0, 0.1, 0.46, 0.01, '#3f8fa0'); if (p === '牢') for (let i = 0; i < 4; i++) box(-0.09 + i * 0.055, 0.262, 0, -0.075 + i * 0.055, 0.275, 0.19, '#2a3236'); }
    } else if (terrain === '雪原') {
      if (v === 0) cone(-0.14, -0.16, 0, 0.32, 0.5, '#f4f8f8', 5, 1);
      tree(0.28, -0.24, 0.95, '#4f8a74');
      if (v) tree(-0.28, -0.28, 0.8, '#4f8a74');
      cone(0.3, 0.28, 0, 0.1, 0.22, '#a9d8e4', 4);
    } else if (p === '天') {
      if (style === 'star') { box(-0.3, -0.04, 0, -0.22, 0.04, 0.62, '#9fd8ff'); box(0.22, -0.04, 0, 0.3, 0.04, 0.62, '#9fd8ff'); const F0 = F.length; box(-0.3, -0.04, 0.62, 0.3, 0.04, 0.7, '#cfeeff'); for (let j = F0; j < F.length; j++) F[j].tier = 1; face([[-0.22, 0, 0], [-0.22, 0, 0.62], [0.22, 0, 0.62], [0.22, 0, 0]], '#7fd1ff', true); } else { puff(-0.3, 0.26, 0, 0.16, '#f4f1e8'); puff(0.3, 0.3, 0, 0.13, '#f4f1e8'); puff(0.34, -0.28, 0, 0.16, '#f4f1e8'); if (v) tower(-0.06, -0.12, 0.38, 2, '#b8301c'); }
    } else { cone(-0.1, -0.14, 0, 0.16, 0.6, '#6a5a86', 5); cone(0.2, 0.06, 0, 0.12, 0.4, '#8a5a8a', 5); box(-0.44, 0.2, 0.005, 0.4, 0.26, 0.012, '#ff7452'); }
    return F;
  }

  // ---------- 著色 ----------
  const SUN = [0.35, 0.62, 0.7];
  const NIGHT = '#0c1c34';
  function shade(col, n, night, lit) {
    if (lit) return night ? '#ffc46b' : col;
    const k = 0.56 + 0.52 * Math.max(0, n[0] * SUN[0] + n[1] * SUN[1] + n[2] * SUN[2]);
    const c = k < 1 ? mix('#0b1a1c', col, k) : mix(col, '#ffffff', Math.min(0.18, k - 1));
    return night ? mix(c, NIGHT, 0.5) : c;
  }
  const normal = ([a, b, c]) => {
    const u = b.map((q, i) => q - a[i]);
    const w = c.map((q, i) => q - a[i]);
    const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const l = Math.hypot(...n) || 1;
    return n.map((q) => q / l);
  };
  const U = 2 * T; // 地塊邊長（格）
  const local = ([x, y, z]) => [(x - y) * U * A, (x + y) * U * B - z * U * A];
  // 地上的東西：朝後的面不畫，其餘由遠到近
  function decor(terrain, prop, style, v, night) {
    const out = [];
    for (const f of geometry(terrain, prop, style, v)) {
      let n = normal(f.pts);
      if (f.pts.every((q) => Math.abs(q[2] - f.pts[0][2]) < 1e-6)) n = [0, 0, 1];
      if (n[0] + n[1] + n[2] * 0.9 < -0.02) continue;
      const c = f.pts.reduce((s, q) => [s[0] + q[0], s[1] + q[1], s[2] + q[2]], [0, 0, 0]).map((q) => q / f.pts.length);
      out.push({ key: c[0] + c[1] + c[2] * 0.55 + (f.tier || 0) * 0.12, pts: f.pts.map(local), col: shade(f.col, n, night, f.lit) });
    }
    return out.sort((a, b) => a.key - b.key);
  }

  // ---------- 小圖快取 ----------
  const SW = 72; // 小圖涵蓋的範圍（單位）
  const UP = 74;
  const DOWN = 22;
  const cache = new Map();
  function sprite(r, night, px) {
    // 縮放分段：同一段共用一張，連續縮放時不必一直重畫
    const step = Math.pow(1.3, Math.ceil(Math.log(Math.max(0.4, px)) / Math.log(1.3)));
    const key = `${r.terrain}|${r.prop}|${r.style}|${r.v}|${night ? 1 : 0}|${step.toFixed(3)}`;
    let c = cache.get(key);
    if (c) return c;
    if (cache.size > 400) cache.clear();
    c = document.createElement('canvas');
    c.width = Math.ceil(SW * step);
    c.height = Math.ceil((UP + DOWN) * step);
    const g = c.getContext('2d');
    g.setTransform(step, 0, 0, step, SW / 2 * step, UP * step);
    g.lineJoin = 'round';
    const poly = (pts, col) => {
      g.beginPath();
      pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.closePath();
      g.fillStyle = col;
      g.fill();
      g.strokeStyle = col; // 補掉相鄰面之間的細縫
      g.lineWidth = 0.35;
      g.stroke();
    };
    poly([[-0.5, -0.5, 0], [0.5, -0.5, 0], [0.5, 0.5, 0], [-0.5, 0.5, 0]].map(local), shade(topOf(r.terrain, r.prop), [0, 0, 1], night));
    for (const f of decor(r.terrain, r.prop, r.style, r.v, night)) poly(f.pts, f.col);
    cache.set(key, c);
    return c;
  }

  // ---------- 畫整張 ----------
  // rooms：[{ id, gx, gy, alt, k（同格擠在一起時縮小）, terrain, prop, style, faint, lift }]；links：[{ a, b, dash }]
  function prepare(rooms, links) {
    const by = new Map();
    for (const r of rooms) {
      const h = rnd(r.id)();
      by.set(r.id, { ...r, v: Math.floor(h * 3), at: project(r.gx, r.gy, r.alt + (r.lift || 0)), front: [] });
    }
    for (const l of links) {
      const a = by.get(l.a);
      const b = by.get(l.b);
      if (!a || !b) continue;
      // 路畫在「比較靠前」那塊地之前：蓋得住後面的山壁，又被前面的地塊蓋住
      const [back, near] = a.gx + a.gy <= b.gx + b.gy ? [a, b] : [b, a];
      near.front.push({ from: back, to: near, dash: l.dash });
    }
    return [...by.values()].sort((a, b) => (a.faint ? 0 : 1) - (b.faint ? 0 : 1) || a.gx + a.gy - b.gx - b.gy || a.gx - b.gx);
  }

  function draw(canvas, scene, view) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.round(view.w * dpr);
    const Hh = Math.round(view.h * dpr);
    if (canvas.width !== W || canvas.height !== Hh) {
      canvas.width = W;
      canvas.height = Hh;
    }
    const g = canvas.getContext('2d');
    const s = view.scale * dpr;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, W, Hh);
    if (!scene) return 0;
    const ox = W / 2 - view.cx * s;
    const oy = Hh / 2 - view.cy * s;
    g.setTransform(s, 0, 0, s, ox, oy);
    const x0 = view.cx - view.w / view.scale / 2 - 60;
    const x1 = view.cx + view.w / view.scale / 2 + 60;
    const y0 = view.cy - view.h / view.scale / 2 - 90;
    const y1 = view.cy + view.h / view.scale / 2 + 90;
    const night = !!view.night;
    const road = night ? mix('#d8cba4', NIGHT, 0.5) : '#d8cba4';
    let n = 0;
    for (const r of scene) {
      const [x, y] = r.at;
      for (const l of r.front) {
        const { from: a, to: b } = l;
        if (Math.max(a.at[0], b.at[0]) < x0 || Math.min(a.at[0], b.at[0]) > x1 || Math.max(a.at[1], b.at[1]) < y0 || Math.min(a.at[1], b.at[1]) > y1) continue;
        const len = Math.hypot(b.gx - a.gx, b.gy - a.gy);
        if (len < 0.01) continue; // 疊在同一點（例如上下樓），沒有路可畫
        const ux = (b.gx - a.gx) / len;
        const uy = (b.gy - a.gy) / len;
        const edge = T / Math.max(Math.abs(ux), Math.abs(uy)) * 0.94;
        const ha = a.alt + (a.lift || 0);
        const hb = b.alt + (b.lift || 0);
        const p = project(a.gx + ux * edge * a.k, a.gy + uy * edge * a.k, ha);
        const q = project(b.gx - ux * edge * b.k, b.gy - uy * edge * b.k, hb);
        const w = project(-uy * 0.07, ux * 0.07);
        if (l.dash) {
          g.setLineDash([5, 4]);
          g.strokeStyle = road;
          g.lineWidth = 3;
          g.beginPath();
          g.moveTo(...p);
          g.lineTo(...q);
          g.stroke();
          g.setLineDash([]);
        } else {
          g.fillStyle = road;
          g.beginPath();
          g.moveTo(p[0] + w[0], p[1] + w[1]);
          g.lineTo(q[0] + w[0], q[1] + w[1]);
          g.lineTo(q[0] - w[0], q[1] - w[1]);
          g.lineTo(p[0] - w[0], p[1] - w[1]);
          g.closePath();
          g.fill();
        }
      }
      if (x < x0 || x > x1 || y < y0 || y > y1 + r.alt * H) continue;
      n++;
      g.globalAlpha = r.faint ? 0.2 : 1;
      // 地塊的兩面側壁，一路到地面
      const hw = U * A * r.k;
      const hh = U * B * r.k;
      const drop = Math.max(0, r.alt) * H + 9;
      const col = topOf(r.terrain, r.prop);
      g.fillStyle = shade(mix(col, '#1a2020', 0.3), [0, 1, 0], night);
      g.beginPath();
      g.moveTo(x - hw, y);
      g.lineTo(x, y + hh);
      g.lineTo(x, y + hh + drop);
      g.lineTo(x - hw, y + drop);
      g.fill();
      g.fillStyle = shade(mix(col, '#1a2020', 0.3), [1, 0, 0], night);
      g.beginPath();
      g.moveTo(x + hw, y);
      g.lineTo(x, y + hh);
      g.lineTo(x, y + hh + drop);
      g.lineTo(x + hw, y + drop);
      g.fill();
      const c = sprite(r, night, s * r.k);
      g.drawImage(c, x - SW / 2 * r.k, y - UP * r.k, SW * r.k, (UP + DOWN) * r.k);
      g.globalAlpha = 1;
    }
    return n;
  }

  // 地塊上緣的菱形（給 SVG 的點選範圍與外框用）
  const diamond = (x, y, k = 1) => [[x, y - U * B * k], [x + U * A * k, y], [x, y + U * B * k], [x - U * A * k, y]];
  window.FSS_ISO = { A, B, H, T, project, prepare, draw, diamond, geometry, normal, topOf, mix, rgb, terrains: Object.keys(TOP) };
})();

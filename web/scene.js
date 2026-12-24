// 房景：由「地貌、擺設、風格、時辰、天氣、房間代號」算出分層的 SVG，不需要任何圖檔。
// 代號當亂數種子，所以同一間房每次都一樣。獨立的傳統 script，掛在 window.FSS_SCENE；
// client.js 只負責放進畫面。地貌怎麼判定見 core/content/terrain.js。
(() => {
  'use strict';
  const rnd = (seed) => {
    let h = 2166136261;
    for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return () => {
      h = Math.imul(h ^ (h >>> 15), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  };
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => {
    const A = rgb(a);
    const B = rgb(b);
    return `#${A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
  };
  const n1 = (n) => +n.toFixed(1);
  const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}"${extra}/>`;
  const rect = (x, y, w, h, fill) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${fill}"/>`;
  const ROUND = ' stroke-linecap="round"';

  // ---------- 天色 ----------
  // [時辰, 天頂, 天邊, 遠景, 近景, 燈火]；0＝子時，十二時辰一輪
  const SKY = [
    [0, '#10233a', '#365f73', '#27495a', '#0a1a22', 1], [2, '#17304a', '#4b727c', '#30525d', '#0b1c24', 1],
    [3, '#2c4a63', '#f0a878', '#5a6470', '#13242a', 0.6], [5, '#5fa3b5', '#d8ebe0', '#6f9a9c', '#1c3b3d', 0],
    [7, '#68aebb', '#e4efdc', '#77a19d', '#1f4240', 0], [9, '#3f5a78', '#ef8a5a', '#6a5560', '#1b2329', 0.7],
    [10, '#1d3049', '#7d5866', '#36424f', '#0d1a22', 1], [12, '#10233a', '#365f73', '#27495a', '#0a1a22', 1]];
  function skyAt(h) {
    let i = 0;
    while (i < SKY.length - 2 && SKY[i + 1][0] <= h) i++;
    const [A, B] = [SKY[i], SKY[i + 1]];
    const t = (h - A[0]) / (B[0] - A[0]);
    return { top: mix(A[1], B[1], t), low: mix(A[2], B[2], t), far: mix(A[3], B[3], t), ink: mix(A[4], B[4], t), lamp: A[5] + (B[5] - A[5]) * t };
  }

  // ---------- 零件 ----------
  function ridge(R, y, amp, col) {
    let p = `M-60 420L-60 ${y}`;
    let x = -60;
    let up = R() > 0.5;
    while (x < 880) {
      const w = 46 + R() * 90;
      const h = y - (up ? amp * (0.45 + R() * 0.55) : amp * R() * 0.25);
      p += `Q${n1(x + w * 0.5)} ${n1(h + (up ? 4 : -4))} ${n1(x + w)} ${n1(h)}`;
      x += w;
      up = !up;
    }
    return path(`${p}L880 420Z`, col);
  }
  const ground = (y, col) => path(`M-60 ${y}Q200 ${y - 14} 420 ${y}T880 ${y - 4}V440H-60Z`, col);

  function windows(x, y, w, h, wall, glass, lamp) {
    const n = Math.max(1, Math.round(w / 38));
    let s = '';
    for (let i = 0; i < n; i++) {
      const wx = x + w * (i + 0.5) / n - 7;
      s += `<rect x="${n1(wx)}" y="${n1(y - h * 0.72)}" width="14" height="${n1(h * 0.42)}" fill="${lamp > 0.3 ? '#ffc46b' : glass}" opacity="${lamp > 0.3 ? n1(lamp) : 0.7}"/>`
        + line(`M${n1(wx + 7)} ${n1(y - h * 0.72)}v${n1(h * 0.42)}M${n1(wx)} ${n1(y - h * 0.5)}h14`, wall, 1.6);
    }
    return s;
  }
  // 飛簷
  function eave(x, y, w, rh, roof) {
    const o = w * 0.16;
    return path(`M${n1(x - o)} ${n1(y + 5)}Q${n1(x + w * 0.06)} ${n1(y - 3)} ${n1(x + w * 0.2)} ${n1(y - rh)}H${n1(x + w * 0.8)}Q${n1(x + w * 0.94)} ${n1(y - 3)} ${n1(x + w + o)} ${n1(y + 5)}Z`, roof)
      + line(`M${n1(x + w * 0.17)} ${n1(y - rh)}H${n1(x + w * 0.83)}`, mix(roof, '#ffffff', 0.25), 3);
  }
  function house(st, x, y, w, h, wall, roof, lamp, dark) {
    const body = rect(x, y - h, w, h, wall) + `<path d="M${n1(x + w * 0.6)} ${n1(y - h)}h${n1(w * 0.4)}v${n1(h)}h${n1(-w * 0.4)}Z" fill="${dark}" opacity=".35"/>` + windows(x, y, w, h, wall, dark, lamp);
    if (st === 'east') return body + eave(x, y - h, w, h * 0.62, roof);
    // 西式：山牆屋頂加煙囪
    const rh = Math.min(h * 0.95, w * 0.6);
    return rect(x + w * 0.72, y - h - rh * 0.8, w * 0.1, rh * 0.7, dark) + body + path(`M${n1(x - 7)} ${n1(y - h + 3)}L${n1(x + w * 0.5)} ${n1(y - h - rh)}L${n1(x + w + 7)} ${n1(y - h + 3)}Z`, roof);
  }
  function pagoda(x, y, w, tiers, wall, roof, lamp, dark) {
    let s = '';
    for (let i = 0; i < tiers; i++) {
      const k = 1 - i * 0.16;
      const tw = w * k;
      const th = w * 0.36 * k;
      s += rect(x - tw / 2, y - th, tw, th, wall) + windows(x - tw / 2, y, tw, th, wall, dark, lamp) + eave(x - tw / 2, y - th, tw, w * 0.16, roof);
      y -= th + w * 0.13;
    }
    return s + line(`M${x} ${n1(y + 4)}v${n1(-w * 0.32)}`, roof, 5);
  }
  function spire(x, y, w, h, wall, roof, lamp, dark, star) {
    return rect(x - w / 2, y - h, w, h, wall) + rect(x, y - h, w / 2, h, dark) + (lamp > 0.3 ? rect(x - 5, y - h * 0.8, 10, 20, '#ffc46b') : rect(x - 5, y - h * 0.8, 10, 20, dark))
      + (star ? `<path d="M${n1(x - w * 0.62)} ${n1(y - h)}a${n1(w * 0.62)} ${n1(w * 0.62)} 0 0 1 ${n1(w * 1.24)} 0Z" fill="${roof}"/>` + line(`M${x} ${n1(y - h - w * 0.6)}v${n1(-w * 0.7)}`, roof, 3)
        : path(`M${n1(x - w * 0.66)} ${n1(y - h)}L${x} ${n1(y - h - w * 1.7)}L${n1(x + w * 0.66)} ${n1(y - h)}Z`, roof));
  }
  function willow(R, x, y, h, ink, leaf, lite) {
    let s = path(`M${x - 13} ${y}C${x - 4} ${y - h * 0.4} ${x - 20} ${y - h * 0.6} ${x + 6} ${y - h * 0.86}L${x + 18} ${y - h * 0.84}C${x + 2} ${y - h * 0.55} ${x + 14} ${y - h * 0.36} ${x + 16} ${y}Z`, ink);
    for (const [dx, dy, r] of [[-0.3, 0.8, 0.2], [0.02, 0.9, 0.27], [0.32, 0.8, 0.2], [-0.14, 0.76, 0.2], [0.18, 0.76, 0.2]]) s += `<ellipse cx="${n1(x + 10 + dx * h)}" cy="${n1(y - dy * h)}" rx="${n1(r * h)}" ry="${n1(r * h * 0.52)}" fill="${mix(leaf, ink, 0.22)}"/>`;
    // 枝條依顏色併成三條 path，元素少很多
    const strands = ['', '', ''];
    const N = lite ? 30 : 60;
    for (let i = 0; i < N; i++) {
      const k = (-1 + 2 * i / (N - 1)) * (0.86 + R() * 0.2);
      const bx = x + 10 + k * h * 0.58;
      const top = y - h * (0.97 - k * k * 0.16);
      const L = h * (0.3 + R() * 0.42);
      strands[i % 3] += `M${n1(x + 10 + k * h * 0.26)} ${n1(top + 8)}C${n1(x + 10 + k * h * 0.46)} ${n1(top - 6)} ${n1(bx)} ${n1(top + L * 0.3)} ${n1(bx + (R() - 0.5) * 12)} ${n1(top + L)}`;
    }
    return s + strands.map((d, i) => line(d, i ? leaf : mix(leaf, '#ffffff', 0.16), 2.4 + i * 0.7, ROUND)).join('');
  }
  function pine(x, y, h, ink, leaf) {
    let s = path(`M${x - 6} ${y}Q${x + 8} ${y - h * 0.5} ${x - 2} ${y - h}h7Q${x + 18} ${y - h * 0.5} ${x + 8} ${y}Z`, ink);
    let d = '';
    for (const [dx, dy, k] of [[0.4, 0.62, 1], [-0.42, 0.74, 0.9], [0.24, 0.9, 0.8], [-0.1, 1.04, 0.62]]) {
      const cx = x + dx * h * 0.6;
      const cy = y - dy * h;
      const r = h * 0.3 * k;
      d += `M${n1(cx - r)} ${n1(cy + 5)}q${n1(r * 0.3)} ${n1(-r * 0.5)} ${n1(r * 0.7)} ${n1(-r * 0.36)}q${n1(r * 0.5)} ${n1(-r * 0.4)} ${n1(r * 0.8)} ${n1(r * 0.06)}q${n1(r * 0.4)} 0 ${n1(r * 0.5)} ${n1(r * 0.34)}Z`;
    }
    s += path(d, leaf);
    return s;
  }
  function fir(x, y, h, leaf, snow) {
    let a = '';
    let b = '';
    for (let k = 0; k < 3; k++) {
      const top = y - h * 0.46 - k * h * 0.26;
      const w = h * (0.42 - k * 0.1);
      const base = y - k * h * 0.26;
      a += `M${n1(x - w)} ${n1(base)}h${n1(w * 2)}L${x} ${n1(top)}Z`;
      b += `M${n1(x - w * 0.5)} ${n1(base - h * 0.23)}L${x} ${n1(top)}L${n1(x + w * 0.36)} ${n1(base - h * 0.3)}Z`;
    }
    return path(a, leaf) + (snow ? path(b, snow) : '');
  }
  // 闊葉樹；blossom 有值時當花樹
  function tree(R, x, y, h, ink, leaf) {
    let s = path(`M${n1(x - h * 0.05)} ${y}Q${x} ${n1(y - h * 0.4)} ${n1(x - h * 0.16)} ${n1(y - h * 0.62)}L${n1(x - h * 0.1)} ${n1(y - h * 0.64)}Q${n1(x + h * 0.02)} ${n1(y - h * 0.5)} ${n1(x + h * 0.03)} ${n1(y - h * 0.56)}Q${n1(x + h * 0.1)} ${n1(y - h * 0.62)} ${n1(x + h * 0.2)} ${n1(y - h * 0.66)}Q${n1(x + h * 0.08)} ${n1(y - h * 0.4)} ${n1(x + h * 0.07)} ${y}Z`, ink);
    for (let i = 0; i < 7; i++) s += `<ellipse cx="${n1(x + (R() - 0.5) * h * 0.72)}" cy="${n1(y - h * (0.62 + R() * 0.34))}" rx="${n1(h * (0.16 + R() * 0.1))}" ry="${n1(h * (0.11 + R() * 0.06))}" fill="${mix(leaf, i % 2 ? ink : '#ffffff', 0.12)}"/>`;
    return s;
  }
  function deadTree(R, x, y, h, ink) {
    let d = `M${x} ${y}Q${n1(x + h * 0.06)} ${n1(y - h * 0.4)} ${n1(x - h * 0.02)} ${n1(y - h)}`;
    for (let i = 0; i < 5; i++) {
      const t = 0.35 + i * 0.13;
      const dir = i % 2 ? 1 : -1;
      d += `M${n1(x + h * 0.02)} ${n1(y - h * t)}q${n1(dir * h * 0.14)} ${n1(-h * 0.04)} ${n1(dir * h * (0.2 + R() * 0.1))} ${n1(-h * (0.16 + R() * 0.1))}`;
    }
    return line(d, ink, n1(h * 0.045), ROUND);
  }
  function bamboo(R, x, y, h, col) {
    const n = 9;
    const lean = (R() - 0.5) * 24;
    let stem = '';
    let leaf = '';
    for (let i = 0; i < n; i++) stem += `M${n1(x + lean * i / n)} ${n1(y - h * i / n)}L${n1(x + lean * (i + 0.9) / n)} ${n1(y - h * (i + 0.9) / n)}`;
    for (let i = 3; i < 9; i++) {
      const X = x + lean * i / n;
      const Y = y - h * i / n;
      const d = R() > 0.5 ? 1 : -1;
      leaf += `M${n1(X)} ${n1(Y)}q${14 * d} -4 ${34 * d} ${n1(10 + R() * 8)}q${-18 * d} 1 ${-34 * d} -8ZM${n1(X)} ${n1(Y)}q${8 * d} 8 ${20 * d} 26q${-14 * d} -8 ${-20 * d} -26Z`;
    }
    return line(stem, col, n1(6 + R() * 5)) + path(leaf, col);
  }
  const lantern = (x, y, lamp, k = 1) => line(`M${x} ${y - 26 * k}v${26 * k}`, '#1a0f0b', 3 * k)
    + path(`M${n1(x - 24 * k)} ${y}h${n1(48 * k)}q${n1(14 * k)} ${n1(26 * k)} 0 ${n1(54 * k)}h${n1(-48 * k)}q${n1(-14 * k)} ${n1(-28 * k)} 0 ${n1(-54 * k)}Z`, mix('#d8432b', '#ffb45e', lamp * 0.5))
    + path(`M${n1(x - 18 * k)} ${n1(y - 4 * k)}h${n1(36 * k)}v${n1(6 * k)}h${n1(-36 * k)}ZM${n1(x - 18 * k)} ${n1(y + 52 * k)}h${n1(36 * k)}v${n1(6 * k)}h${n1(-36 * k)}Z`, '#d9a35a');
  const flame = (x, y, k = 1) => path(`M${x} ${y}q${n1(-22 * k)} ${n1(-22 * k)} 0 ${n1(-56 * k)}q${n1(22 * k)} ${n1(34 * k)} 0 ${n1(56 * k)}Z`, '#ff9a3d') + path(`M${x} ${y - 2}q${n1(-10 * k)} ${n1(-12 * k)} 0 ${n1(-30 * k)}q${n1(10 * k)} ${n1(18 * k)} 0 ${n1(30 * k)}Z`, '#ffe08a');

  // 面向左的馬，(x, y) 是腳下中央
  const horse = (x, y, col) => path(`M${x - 34} ${y - 58}Q${x} ${y - 72} ${x + 36} ${y - 60}Q${x + 46} ${y - 46} ${x + 36} ${y - 32}Q${x} ${y - 22} ${x - 34} ${y - 32}Z`, col)
    + path(`M${x - 40} ${y - 36}Q${x - 52} ${y - 66} ${x - 50} ${y - 92}L${x - 34} ${y - 98}Q${x - 26} ${y - 74} ${x - 8} ${y - 62}L${x - 14} ${y - 34}Z`, col)
    + path(`M${x - 36} ${y - 104}l-5 -10 -4 9L${x - 72} ${y - 82}l3 9 9 1 24-10Z`, col)
    + path(`M${x - 34} ${y - 38}l-4 38h8l8-36ZM${x - 18} ${y - 34}l2 34h8l2-34ZM${x + 14} ${y - 34}l-2 34h8l6-34ZM${x + 26} ${y - 40}l6 40h8l0-42Z`, col)
    + line(`M${x + 38} ${y - 54}q14 8 8 34`, col, 6, ROUND);

  // ---------- 室內 ----------
  function interior(R, c, prop, style, sky, lite) {
    const L = [];
    const hue = style === 'east' ? ['#6d3b22', '#5a3a2a', '#70482a', '#5b3127'][Math.floor(R() * 4)] : style === 'star' ? ['#4a5568', '#46566a', '#54506a'][Math.floor(R() * 3)] : ['#6b6458', '#5d5a60', '#706050'][Math.floor(R() * 3)];
    const lampOn = Math.max(c.lamp, 0.25);
    const wood = mix(hue, '#1a0f0b', c.lamp * 0.55);
    const dark = mix(wood, '#000000', 0.35);
    const lite2 = mix(wood, '#d9a35a', 0.25);
    const flip = R() > 0.5;
    const F = (s) => (flip ? `<g transform="translate(800 0) scale(-1 1)">${s}</g>` : s);
    const jail = prop === '牢';
    L.push(['窗外', 0, sky]);
    // 牆與窗：圓窗、方窗、拱窗
    const shape = jail ? 'slit' : style !== 'east' ? 'arch' : ['rect', 'moon', 'rect'][Math.floor(R() * 3)];
    const cx = prop === '廟' || prop === '機' ? 400 : 330 + R() * 140;
    const hole = { rect: `M${n1(cx - 150)} 70V250H${n1(cx + 150)}V70Z`, moon: `M${n1(cx - 105)} 160a105 105 0 1 0 210 0a105 105 0 1 0 -210 0Z`, arch: `M${n1(cx - 80)} 250V130Q${n1(cx - 80)} 50 ${n1(cx)} 50T${n1(cx + 80)} 130V250Z`, slit: `M${n1(cx - 34)} 70V130H${n1(cx + 34)}V70Z` }[shape];
    let bars = '';
    if (shape === 'rect') { for (let i = 1; i < 8; i++) bars += `M${n1(cx - 150 + i * 37.5)} 70V250`; for (let j = 1; j < 4; j++) bars += `M${n1(cx - 150)} ${70 + j * 45}H${n1(cx + 150)}`; }
    if (shape === 'moon') bars = `M${n1(cx)} 55V265M${n1(cx - 105)} 160H${n1(cx + 105)}M${n1(cx - 74)} 86L${n1(cx + 74)} 234M${n1(cx + 74)} 86L${n1(cx - 74)} 234`;
    if (shape === 'arch') bars = `M${n1(cx)} 50V250M${n1(cx - 80)} 150H${n1(cx + 80)}`;
    if (shape === 'slit') bars = `M${n1(cx - 17)} 70V130M${n1(cx)} 70V130M${n1(cx + 17)} 70V130`;
    let wall = path(`M-60-20H880V440H-60Z${hole}`, wood, ' fill-rule="evenodd"') + line(bars, dark, shape === 'arch' ? 5 : 6) + line(hole, dark, 10);
    if (style !== 'east' || jail) { let b = ''; for (let y = 20; y < 300; y += 36) for (let x = (y / 36 % 2 ? -20 : 20); x < 820; x += 80) if (R() > 0.55 && (x < cx - 170 || x > cx + 110)) b += `M${x} ${y}h60v22h-60Z`; wall += path(b, dark, ' opacity=".35"'); }
    const shelf = (x) => {
      let s = rect(x, 80, 96, 180, dark);
      for (let k = 0; k < 4; k++) for (let q = 0; q < 3; q++) s += rect(x + 7 + q * 29, 88 + k * 43, 24, 36, wood) + `<circle cx="${x + 19 + q * 29}" cy="${106 + k * 43}" r="3" fill="#d9a35a"/>`;
      return s;
    };
    const jars = (x) => { let s = ''; for (let i = 0; i < 4; i++) s += path(`M${x + i * 38} 262q-6-34 4-44h16q10 10 4 44Z`, mix('#7a4a2c', dark, i % 2 * 0.4)) + rect(x + 4 + i * 38, 210, 16, 10, '#b8301c'); return rect(x - 12, 262, 176, 8, dark) + s; };
    const books = (x) => { let s = rect(x, 70, 130, 194, dark); for (let k = 0; k < 4; k++) { let bx = x + 6; while (bx < x + 118) { const w = 7 + R() * 9; const h = 26 + R() * 12; s += rect(bx, 114 + k * 47 - h, w, h, ['#b8301c', '#d9a35a', '#48716f', '#8a6b4a'][Math.floor(R() * 4)]); bx += w + 1.5; } } return s; };
    const rack = (x) => { let s = rect(x, 200, 150, 8, dark) + rect(x, 130, 150, 6, dark); for (let i = 0; i < 5; i++) { const X = x + 16 + i * 30; s += line(`M${X} 262L${X + 6} 84`, mix('#8a5a3c', dark, 0.2), 5, ROUND) + path(`M${X + 6} 84l-6-${22 + i % 3 * 8} 14 ${20 + i % 2 * 6}Z`, '#c9d6d4'); } return s; };
    const side = { 店: shelf(64) + shelf(640), 酒: jars(50) + shelf(650), 書: books(40) + books(630), 武: rack(40) + rack(620), 廟: '', 機: '', 牢: '' }[prop] ?? (R() > 0.5 ? shelf(64) : books(44)) + `<g>${rect(660, 90, 76, 150, '#e8dcc0')}${line('M676 214Q700 120 722 150', '#3a4a48', 5, ROUND)}${rect(654, 84, 88, 8, dark)}${rect(654, 238, 88, 8, dark)}</g>`;
    L.push(['牆面', 0.35, wall + F(side)]);
    // 中央擺設
    const floor = path('M-60 312H880V440H-60Z', mix(dark, '#000000', 0.2));
    const table = path('M210 300H590L616 322H184Z', lite2) + path('M200 322H600V336H200ZM220 336h18v70h-18ZM562 336h18v70h-18Z', wood);
    const bowl = path('M372 300q-12-24 8-28h38q20 4 8 28Z', '#d8e4dc') + line('M394 272q-6-14 4-22m8 22q-6-14 4-22', '#ffffff', 2, ' opacity=".5"');
    const wine = path('M300 300q-14-34 2-44h18q16 10 2 44Z', '#7a4a2c') + rect(303, 246, 16, 12, '#b8301c') + path('M350 300q-8-16 4-18h16q12 2 4 18Z', '#d8e4dc');
    let mid = floor;
    if (prop === '廟') {
      const statue = style === 'east' ? path('M400 96q26 0 26 30-2 18 14 28 40 16 40 86h-160q0-70 40-86 16-10 14-28 0-30 26-30Z', '#d9a35a') + `<circle cx="400" cy="120" r="54" fill="none" stroke="#e9c27c" stroke-width="5" opacity=".6"/>`
        : path('M400 70l16 40 20 130h-72l20-130Z', '#c9d6d4') + path('M400 34l16 24-16 24-16-24Z', '#e0b86e') + `<circle cx="400" cy="58" r="34" fill="none" stroke="#e0b86e" stroke-width="4"/>`;
      mid += path('M250 300V240H550V300H590V336H210V300Z', dark) + statue + path('M330 312h140v-22q-70-14-140 0Z', '#8a5a3c') + [364, 400, 436].map((x) => line(`M${x} 292v-34`, '#d8432b', 3) + `<circle cx="${x}" cy="256" r="3" fill="#ffc46b"/>`).join('') + [250, 550].map((x) => rect(x - 7, 252, 14, 50, '#e8dcc0') + flame(x, 254, 0.5)).join('');
    } else if (prop === '武') mid += [180, 610].map((x, i) => rect(x - 12, 170, 24, 210, '#7a4a2c') + path(`M${x - 46} 206h92v12h-92ZM${x - 40} 254h80v12h-80Z`, '#6d3b22') + (i ? '' : path(`M${x - 14} 176h28v34h-28Z`, '#c9a567'))).join('') + path('M250 400L300 340H500L550 400Z', mix('#b8301c', dark, 0.35));
    else if (prop === '牢') { let s = ''; for (let x = 40; x < 800; x += 58) s += rect(x, -20, 11, 420, '#1d2528'); mid += path('M80 380q120-40 240 0t240-6 180 6v60H80Z', '#6b5a34') + s + rect(-60, 120, 940, 12, '#1d2528') + rect(-60, 330, 940, 12, '#1d2528'); }
    else if (prop === '機') mid += path('M400 60l34 22 8 44 46 10 18 92-22 6-20-62-14 10 18 160h-46l-22-112-22 112h-46l18-160-14-10-20 62-22-6 18-92 46-10 8-44Z', mix('#8fa3b8', '#1a2230', 0.25 + c.lamp * 0.2)) + rect(388, 92, 24, 6, '#ff7452') + line('M150 60V400M650 60V400M150 120H270M530 120H650M150 240H290M510 240H650', dark, 9);
    else if (prop === '店') mid += table + bowl + `<g>${rect(470, 282, 70, 18, '#3a1d14')}${line('M476 288h58M476 294h58', '#d9a35a', 2)}</g>`;
    else if (prop === '酒') mid += table + wine + path('M462 300q-14-34 2-44h18q16 10 2 44Z', '#5b3127') + rect(465, 246, 16, 12, '#b8301c');
    else if (prop === '書') mid += table + path('M330 296l70-10 70 10v6H330Z', '#efe6cf') + line('M400 287v14', dark, 2) + rect(520, 262, 8, 38, '#e8dcc0') + flame(524, 264, 0.36);
    else mid += table + (R() > 0.5 ? bowl : wine);
    L.push(['擺設', 0.75, F(mid)]);
    let fg = rect(-60, -20, 940, 40, mix(dark, '#000000', 0.45)) + rect(18, -20, 34, 460, mix(dark, '#000000', 0.45)) + rect(748, -20, 34, 460, mix(dark, '#000000', 0.45));
    if (jail) fg = rect(-60, -20, 940, 26, '#0b1112');
    else if (style === 'east') fg += lantern(170, 48, lampOn) + lantern(630, 48, lampOn);
    else fg += [150, 650].map((x) => line(`M${x} 20v40`, '#0b1112', 3) + `<circle cx="${x}" cy="72" r="16" fill="${style === 'star' ? '#bfe8ff' : '#ffd08a'}" opacity="${n1(0.55 + lampOn * 0.45)}"/>`).join('');
    L.push(['前景', 1.2, fg]);
    return lite ? L : L;
  }

  // ---------- 主函式 ----------
  let uid = 0;
  function layers({ terrain = '原野', prop = '', style = 'east', hour = 6, weather = '晴朗', seed = '', lite = false } = {}) {
    const R = rnd(`${seed}|${terrain}|${prop}`);
    const h = ((Number(hour) || 0) % 12 + 12) % 12;
    const c = skyAt(h);
    const night = c.lamp > 0.55;
    const dull = weather === '雷雨' ? 0.55 : /雨|霧|雲/.test(weather) ? 0.32 : 0;
    const G = mix('#5b6f74', '#101c22', night ? 0.75 : 0.1);
    const top = mix(c.top, G, dull);
    const low = mix(c.low, G, dull * 0.8);
    let far = mix(c.far, G, dull * 0.6);
    const snow = terrain === '雪原';
    const ink = c.ink;
    const m2 = mix(far, ink, 0.35);
    const m3 = mix(far, ink, 0.68);
    const leaf = mix(mix('#4f9a62', ink, 0.25), ink, c.lamp * 0.7);
    const L = [];
    const add = (name, depth, s) => L.push([name, depth, s]);
    // 天空：日月、星、星團版多一顆帶環的行星
    const sun = h > 2.6 && h < 9.8;
    const prog = sun ? (h - 2.6) / 7.2 : ((h + 2.2) % 12) / 4.8;
    const sx = 90 + prog * 620;
    const sy = 172 - Math.sin(prog * Math.PI) * 84;
    const id = `sky${++uid}`;
    let sky = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset=".72" stop-color="${low}"/></linearGradient></defs><rect x="-60" y="-20" width="920" height="460" fill="url(#${id})"/>`;
    const RS = rnd(`${seed}|stars`);
    if (c.lamp > 0.85 && !dull) { let s = ''; for (let i = 0; i < (lite ? 24 : 48); i++) { const r = n1(0.7 + RS() * 1.1); s += `M${n1(RS() * 800)} ${n1(20 + RS() * 170)}m-${r} 0a${r} ${r} 0 1 0 ${n1(r * 2)} 0a${r} ${r} 0 1 0 -${n1(r * 2)} 0`; } sky += path(s, '#ffffff', ' opacity=".75"'); }
    if (dull < 0.5) sky += `<circle cx="${n1(sx)}" cy="${n1(sy)}" r="${sun ? 27 : 23}" fill="${sun ? mix('#fff6d8', '#ff8a4c', Math.abs(prog - 0.5) * 1.5) : '#f3f1dc'}" opacity="${dull ? 0.45 : 1}"/>`;
    if (style === 'star' && dull < 0.5) { const px = n1(180 + RS() * 440); const col = mix(top, '#ffffff', night ? 0.22 : 0.3); sky += `<circle cx="${px}" cy="96" r="34" fill="${col}"/><path d="M${px} 62a34 34 0 0 1 0 68a46 46 0 0 0 0-68Z" fill="${mix(col, top, 0.4)}"/>` + `<ellipse cx="${px}" cy="96" rx="62" ry="12" transform="rotate(-16 ${px} 96)" fill="none" stroke="${mix(col, '#ffffff', 0.3)}" stroke-width="3"/>`; }
    if (terrain === '屋內') return interior(R, c, prop, style, sky + ridge(R, 250, 70, far) + (style === 'east' && R() > 0.4 ? willow(R, 470, 310, 200, m3, leaf, true) : ''), lite);

    if (terrain !== '洞窟') {
      const high = terrain === '山嶺' || snow;
      const c1 = snow ? mix(far, '#ffffff', night ? 0.12 : 0.45) : mix(far, low, 0.35);
      const c2 = snow ? mix(far, '#ffffff', night ? 0.2 : 0.62) : far;
      add('天色', 0, sky);
      if (terrain === '原野' && prop === '漠') add('遠景', 0.15, path('M-60 420V268Q80 220 220 262T520 250T880 268V420Z', mix('#c9925a', far, 0.55)) + path('M-60 420V292Q160 250 330 290T700 280T880 296V420Z', mix('#c9925a', far, 0.35)));
      else if (terrain === '水畔' && prop === '港') add('遠景', 0.15, rect(-60, 262, 940, 40, mix(low, m2, 0.35)) + ridge(R, 268, 46, mix(far, low, 0.4)));
      else add('遠山', 0.15, ridge(R, high ? 230 : 250, high ? 165 : 90, c1) + ridge(R, 272, 80, c2));
    }

    if (terrain === '城街') {
      const roof2 = mix(m2, ink, 0.4);
      let a = '';
      for (let x = -40; x < 820;) { const w = 64 + R() * 62; a += house(style, x, 306, w, 32 + R() * 26, m2, roof2, c.lamp, m3); x += w + 12 + R() * 28; }
      if (style !== 'east') for (let i = 0; i < 2; i++) a += spire(150 + i * 420 + R() * 120, 306, 34, 110 + R() * 40, m2, roof2, c.lamp, m3, style === 'star');
      add('中景', 0.4, a);
      let b = ground(338, mix(m3, ink, 0.25));
      const wall = mix(m3, '#e8d9b4', night ? 0.05 : 0.16);
      if (prop === '門') {
        const arch = 'M340 344V250Q340 206 400 206T460 250V344Z';
        b += path(`M-60 344V196H880V344Z${arch}`, m3, ' fill-rule="evenodd"') + path(Array.from({ length: 24 }, (_, i) => `M${-60 + i * 40} 196v-16h22v16Z`).join(''), m3) + (style === 'east' ? pagoda(400, 188, 250, 2, wall, ink, c.lamp, ink) : [240, 560].map((x) => spire(x, 344, 74, 210, m3, ink, c.lamp, ink, style === 'star')).join('')) + line('M340 344V250Q340 206 400 206T460 250V344', ink, 8);
      } else if (prop === '殿') {
        b += style === 'east' ? path('M210 344l20-16H570l20 16Z', mix(m3, '#ffffff', 0.2)) + pagoda(400, 328, 270, R() > 0.5 ? 3 : 2, wall, ink, c.lamp, ink) + house(style, 30, 344, 120, 54, m3, ink, c.lamp, ink) + house(style, 650, 344, 120, 54, m3, ink, c.lamp, ink)
          : spire(300, 344, 80, 200, m3, ink, c.lamp, ink, style === 'star') + spire(500, 344, 80, 200, m3, ink, c.lamp, ink, style === 'star') + house(style, 300, 344, 200, 120, wall, ink, c.lamp, ink);
      } else if (prop === '寨') {
        let p = ''; for (let x = -50; x < 860; x += 24) if (x < 330 || x > 460) p += `M${x} 350V262l10-18 10 18V350Z`;
        b += path(p, mix('#6d3b22', ink, 0.45)) + [250, 540].map((x) => line(`M${x} 350L${x + 14} 170M${x + 76} 350L${x + 62} 170M${x + 8} 270h60`, ink, 7) + rect(x, 150, 76, 32, mix('#6d3b22', ink, 0.3)) + path(`M${x - 12} 152L${x + 38} 116L${x + 88} 152Z`, ink)).join('') + line('M640 170V70', ink, 5) + path('M642 72q34 10 64-2v40q-30 12-64 2Z', '#d8432b');
      } else {
        b += house(style, 10 + R() * 30, 344, 150 + R() * 40, 60 + R() * 16, m3, ink, c.lamp, ink) + house(style, 560 + R() * 30, 344, 180 + R() * 40, 66 + R() * 20, m3, ink, c.lamp, ink);
      }
      add('近景', 0.7, b);
      let f = ground(372, ink);
      if (prop === '市') {
        for (let i = 0; i < 3; i++) { const x = 60 + i * 250 + R() * 70; const col = ['#d8432b', '#d9a35a', '#48716f'][Math.floor(R() * 3)]; f += line(`M${n1(x)} 384V306M${n1(x + 116)} 384V306`, ink, 5) + path(`M${n1(x - 12)} 312L${n1(x + 14)} 280H${n1(x + 102)}L${n1(x + 128)} 312Z`, mix(col, ink, 0.15 + c.lamp * 0.35)) + rect(x + 2, 350, 112, 30, mix('#8a5a3c', ink, 0.4)) + [0, 1, 2, 3, 4].map((k) => `<circle cx="${n1(x + 16 + k * 20)}" cy="346" r="8" fill="${mix(['#d9a35a', '#93b46a', '#d8432b'][k % 3], ink, 0.2 + c.lamp * 0.3)}"/>`).join(''); }
        if (style === 'east') f += lantern(300, 236, c.lamp, 0.5) + lantern(556, 230, c.lamp, 0.5);
      } else if (prop === '驛') {
        f += path('M470 372h150v-14H470Z', mix('#6d3b22', ink, 0.3)) + path('M486 358v-62q60-34 118 0v62Z', mix('#8a5a3c', ink, 0.35)) + [500, 590].map((x) => `<circle cx="${x}" cy="378" r="22" fill="none" stroke="${mix('#8a5a3c', ink, 0.2)}" stroke-width="6"/>` + line(`M${x - 20} 378h40M${x} 358v40`, mix('#8a5a3c', ink, 0.2), 3)).join('')
          + horse(392, 392, mix('#3a2a20', ink, 0.3)) + line('M432 346L486 346', ink, 4);
      } else if (prop === '門' || prop === '殿' || prop === '寨') f += [130, 670].map((x) => (style === 'east' ? path(`M${x - 24} 392v-14h48v14ZM${x - 16} 378q-10-40 6-52 10-12 22 0 16 12 6 52Z`, mix(m3, '#c9c4b0', night ? 0.1 : 0.3)) : line(`M${x} 392V270`, ink, 7) + `<circle cx="${x}" cy="262" r="13" fill="${night ? '#ffd08a' : mix(ink, '#ffffff', 0.3)}"/>`)).join('');
      else if (style === 'east' && (prop === '柳' || R() > 0.45)) f += willow(R, 400, 384, 250, ink, leaf, lite);
      else f += tree(R, 130 + R() * 80, 392, 190, ink, leaf) + (R() > 0.4 ? tree(R, 640 + R() * 60, 396, 150, ink, leaf) : '');
      add('前景', 1.2, f);
    } else if (terrain === '原野') {
      const desert = prop === '漠';
      const base = desert ? '#cf9a5e' : prop === '田' ? '#dcb84c' : ['#8fae5a', '#a3a85a', '#7fa564'][Math.floor(R() * 3)];
      const field = mix(base, ink, c.lamp * 0.62 + dull * 0.2);
      add('中景', 0.4, ground(300, mix(field, far, 0.45)) + (desert ? '' : [110 + R() * 40, 180, 560, 640 + R() * 60].map((x, i) => pine(n1(x), 306, 56 + i % 2 * 24, m2, mix(leaf, far, 0.35))).join('')) + (prop === '田' ? house(style, 300 + R() * 90, 304, 84, 28, mix(m2, '#e8d9b4', 0.3), m3, c.lamp, m3) : ''));
      let a = '';
      let b = '';
      if (!desert) {
        const tall = prop === '田' ? 1 : 0.55;
        for (let i = 0; i < (lite ? 60 : 130); i++) { const x = R() * 860 - 30; const hh = (20 + R() * 20) * tall; a += `M${n1(x)} 360q3-${n1(hh * 0.6)} ${n1(4 + R() * 6)}-${n1(hh)}`; }
        for (let i = 0; i < (lite ? 40 : 80); i++) { const x = R() * 860 - 30; const hh = (56 + R() * 44) * tall; b += `M${n1(x)} 440q4-${n1(hh * 0.6)} ${n1(8 + R() * 14)}-${n1(hh)}`; }
      }
      const px = 330 + R() * 120;
      add('田野', 0.75, ground(338, field) + (desert ? path(`M-60 440V372Q180 316 380 366T880 350V440Z`, mix(field, '#ffffff', 0.12)) + path('M380 366Q500 330 640 348T880 350V440H300Q360 400 380 366Z', mix(field, ink, 0.18)) : path(`M${n1(px)} 440Q${n1(px + 60)} 380 ${n1(px + 26)} 338h16Q${n1(px + 96)} 380 ${n1(px + 60)} 440Z`, mix('#c9a567', ink, c.lamp * 0.5))) + line(a, mix(field, '#ffffff', 0.25), 3));
      add('前景', 1.25, desert ? deadTree(R, 640 + R() * 80, 410, 150, mix(field, ink, 0.75)) + path(`M90 410q20-40 60-30t70 20 20 30Z`, mix(field, ink, 0.6)) : line(b, mix(field, ink, 0.45), 5, ROUND) + (R() > 0.5 ? tree(R, 700, 420, 200, ink, leaf) : ''));
    } else if (terrain === '水畔') {
      const wc = mix(low, m2, 0.45);
      let w = rect(-60, 282, 940, 160, wc);
      let hi = '';
      let lo = '';
      for (let i = 0; i < 34; i++) { const y = 290 + R() * 120; const d = `M${n1(R() * 800)} ${n1(y)}h${n1(20 + R() * 90 * (y - 280) / 120)}`; if (R() > 0.4) hi += d; else lo += d; }
      w += line(hi, mix(low, '#ffffff', 0.35), 2, ' opacity=".55"') + line(lo, m3, 2, ' opacity=".55"');
      if (dull < 0.5) w += path(`M${n1(sx - 12)} 284h24l10 130h-44Z`, '#fff3cf', ' opacity=".22"');
      add('水面', 0.35, w);
      let m = '';
      if (prop === '橋') m = path('M120 344Q400 150 680 344H630Q400 214 170 344Z', mix(m3, '#c9c4b0', 0.2)) + line('M120 334Q400 140 680 334', ink, 5) + line(Array.from({ length: 11 }, (_, i) => { const t = i / 10; const x = 120 + t * 560; const y = 334 - 97 * 4 * t * (1 - t); return `M${n1(x)} ${n1(y + 14)}v-20`; }).join(''), ink, 4);
      else if (prop === '瀑') m = path('M120 440Q214 360 226 150Q286 84 340 110L352 300H452L462 104Q540 76 584 160Q600 350 700 440Z', m3) + path('M226 150Q286 84 340 110L344 150Q280 130 226 190Z', mix(m3, '#ffffff', 0.14)) + path('M340 108Q400 92 462 104L456 330H348Z', mix(low, '#ffffff', 0.7)) + line('M362 110V320M386 104V326M412 102V324M438 104V322', mix(low, '#ffffff', 0.35), 5, ' opacity=".7"') + `<ellipse cx="402" cy="336" rx="96" ry="16" fill="#ffffff" opacity=".5"/>`;
      else if (prop === '港') m = path('M420 300q110 26 230 0l-30 44q-90 14-170 0Z', ink) + line('M500 302V130M580 304V160', ink, 6) + path('M504 138q64 40 60 120h-60ZM496 150q-54 34-52 104h52ZM584 168q46 34 44 92h-44Z', mix('#e8dcc0', far, night ? 0.55 : 0.2)) + (style === 'star' ? spire(120, 330, 46, 150, m3, ink, 1, ink, true) : '');
      else m = path('M470 316q70 20 150 0l-16 26q-58 10-118 0Z', ink) + path('M520 318v-34q28-20 56 0v36Z', m3) + line('M600 320L650 210', ink, 4);
      add('中景', 0.6, m);
      let reeds = '';
      let tips = '';
      for (let i = 0; i < (lite ? 24 : 46); i++) { const x = R() < 0.6 ? R() * 260 - 30 : 620 + R() * 220; const hh = 60 + R() * 90; const ex = x + 14 + R() * 20; reeds += `M${n1(x)} 420Q${n1(x + 6)} ${n1(420 - hh * 0.6)} ${n1(ex)} ${n1(420 - hh)}`; if (i % 4 === 0) tips += `<ellipse cx="${n1(ex)}" cy="${n1(420 - hh)}" rx="4" ry="14" fill="${mix(ink, '#d9a35a', 0.45)}"/>`; }
      add('前景', 1.2, ground(392, ink) + (prop === '港' ? path('M-60 440V372H300V386H-60ZM0 386h16v54H0ZM120 386h16v54h-16ZM240 386h16v54h-16Z', mix('#6d3b22', ink, 0.45)) + rect(40, 336, 40, 36, mix('#8a5a3c', ink, 0.4)) + rect(86, 346, 32, 26, mix('#8a5a3c', ink, 0.25)) : line(reeds, mix(ink, leaf, 0.4), 3) + tips));
    } else if (terrain === '山嶺') {
      add('中景', 0.4, ridge(R, 318, 130, m2));
      const X = 300 + R() * 90;
      let mid = ridge(R, 366, 70, m3) + line(`M${n1(X)} 440Q${n1(X + 90)} 380 ${n1(X + 50)} 346T${n1(X + 140)} 300q30-18 20-46`, mix(low, m3, 0.35), 11, ROUND);
      if (prop === '亭') mid += rect(520, 236, 8, 60, ink) + rect(590, 236, 8, 60, ink) + eave(510, 238, 98, 38, ink) + rect(500, 294, 120, 8, ink);
      if (prop === '崖') mid += path('M470 440V210Q520 190 600 200L880 176V440Z', mix(m3, ink, 0.3)) + path('M470 210Q520 190 600 200L880 176V196Q640 214 540 224Z', mix(m3, '#ffffff', 0.14));
      add('山道', 0.7, mid);
      add('前景', 1.2, path('M-60 440V300Q60 290 130 350T330 440Z', ink) + path('M880 440V340Q760 340 690 390T600 440Z', ink) + pine(96, 336, 170 + n1(R() * 40), ink, mix(leaf, ink, 0.45)) + (prop === '崖' ? '' : pine(742, 372, 110 + n1(R() * 40), ink, mix(leaf, ink, 0.45))));
    } else if (terrain === '竹林') {
      if (prop === '竹') {
        const many = (n, y, hh, col) => { let s = ''; for (let i = 0; i < n; i++) s += bamboo(R, n1(R() * 860 - 30), y, hh + R() * 60, col); return s; };
        add('遠竹', 0.4, many(lite ? 10 : 22, 360, 330, mix(leaf, low, 0.42)));
        add('近竹', 0.75, ground(372, mix(m3, ink, 0.4)) + many(lite ? 6 : 12, 400, 420, mix(leaf, ink, 0.2)));
        add('前景', 1.3, ground(402, ink) + [30, 88, 700, 772].map((x) => bamboo(R, x, 440, 520, mix(leaf, ink, 0.68))).join(''));
      } else {
        const col = { 桃: '#e79aa8', 楓: '#d8582f', 枯: '#6b6a58' }[prop] || '#4f8a5a';
        const lf = mix(mix(col, ink, 0.12), ink, c.lamp * 0.6);
        const one = (x, y, hh, k) => (prop === '枯' ? deadTree(R, x, y, hh, mix(ink, far, k)) : prop === '林' && R() > 0.4 ? fir(x, y, hh, mix(lf, far, k)) : tree(R, x, y, hh, mix(ink, far, k), mix(lf, far, k)));
        const row = (n, y, hh, k) => { let s = ''; for (let i = 0; i < n; i++) s += one(n1((i + R() * 0.8) * 860 / n - 20), y, n1(hh * (0.8 + R() * 0.4)), k); return s; };
        add('遠林', 0.4, row(lite ? 6 : 10, 316, 130, 0.5));
        add('近林', 0.75, ground(352, mix(m3, ink, 0.35)) + row(lite ? 4 : 6, 366, 200, 0.2));
        add('前景', 1.3, ground(400, ink) + one(60, 430, 330, 0) + one(750, 430, 300, 0) + (prop === '桃' || prop === '楓' ? path(Array.from({ length: 26 }, () => `M${n1(R() * 800)} ${n1(330 + R() * 90)}q4-5 8 0q-4 5-8 0Z`).join(''), lf) : ''));
      }
    } else if (terrain === '洞窟') {
      const st = mix(style === 'star' ? '#2f3a4c' : ['#2a3a3f', '#3a3430', '#33323f'][Math.floor(R() * 3)], '#0b1417', 0.35);
      const lit = mix(st, '#7a8a8c', 0.3);
      if (style === 'star') {
        add('甬道', 0, rect(-60, -20, 940, 460, mix(st, '#000000', 0.4)) + path('M320 130H480L520 300H280Z', '#9fd8ff', ' opacity=".35"'));
        add('艙壁', 0.4, path('M-60-20H880V440H-60ZM320 120V310H480V120Z', lit, ' fill-rule="evenodd"') + line('M320 120L-60-20M480 120L880-20M320 310L-60 440M480 310L880 440', st, 8) + line('M200 74V362M600 74V362M80 30V400M720 30V400', st, 6) + [200, 600].map((x) => rect(x - 6, 170, 12, 60, '#7fd1ff')).join(''));
      } else {
        add('洞口', 0, sky + ridge(R, 270, 80, far));
        const ox = 300 + R() * 60;
        add('岩壁', 0.4, path(`M-60-20H880V440H-60ZM${n1(ox)} 330Q${n1(ox - 30)} 190 ${n1(ox + 40)} 130T${n1(ox + 180)} 120Q${n1(ox + 260)} 180 ${n1(ox + 230)} 330Z`, lit, ' fill-rule="evenodd"'));
      }
      let tip = '';
      for (let i = 0; i < 16; i++) { const x = i * 54 - 20 + R() * 20; tip += `M${n1(x - 20)}-20h44L${n1(x + 4)} ${n1(36 + R() * 86)}Z`; }
      let mid = (style === 'star' ? '' : path(tip, st)) + path('M-60 330Q180 306 400 336T880 326V440H-60Z', st);
      const torch = (x) => path(`M${x} 356q-8-40 0-60h10q8 20 0 60Z`, '#6d3b22') + flame(x + 5, 300);
      if (prop === '墓') mid += path('M250 372V330H550V372Z', mix(st, '#c9c4b0', 0.25)) + path('M236 330L262 306H538L564 330Z', mix(st, '#c9c4b0', 0.4)) + torch(170) + torch(620);
      else if (prop === '牢') { let s = ''; for (let x = 60; x < 780; x += 60) s += rect(x, -20, 11, 400, '#11181a'); mid += s + rect(-60, 110, 940, 12, '#11181a') + torch(30); }
      else if (prop === '水') mid += path('M120 352Q400 326 690 352Q720 392 400 404T120 352Z', mix('#3f8fa0', st, 0.3)) + line('M220 362h90M420 380h120M360 354h60', '#bfe8ee', 2.4, ' opacity=".6"') + torch(660);
      else { mid += style === 'star' ? '' : torch(170 + Math.floor(R() * 40)); if (R() > 0.5) mid += path('M560 372l16-62 14 40 18-74 20 96Z', mix(style === 'star' ? '#7fd1ff' : '#8fd3c6', st, 0.25)); }
      add('洞中', 0.75, mid);
      add('前景', 1.3, path('M-60-20H90Q20 140 70 260T-20 440H-60ZM880-20H720Q800 120 740 250T840 440H880Z', '#070d0f'));
    } else if (snow) {
      const sn = mix('#eef6f5', '#2c4654', c.lamp * 0.72);
      add('雪丘', 0.45, ground(312, mix(sn, far, 0.35)));
      let t = '';
      for (let i = 0; i < 4; i++) t += fir(n1(90 + i * 180 + R() * 90), 356, n1(90 + R() * 60), mix(leaf, ink, 0.5), sn);
      add('近雪', 0.8, ground(350, mix(sn, far, 0.12)) + t);
      add('前景', 1.2, ground(394, sn) + (R() > 0.5 ? path('M560 440l8-40 10 22 14-54 12 36 8-18 10 54Z', mix('#9fd3e0', sn, 0.4)) : deadTree(R, 680, 412, 140, ink)));
    } else {
      // 異域
      if (prop === '天') {
        const cl = mix('#f4efe2', far, night ? 0.6 : 0.2);
        const cloud = (y, col, o) => path(`M-60 ${y}q40-40 90-20q30-44 90-18q50-34 100 4q60-30 110 4q40-40 100-8q60-34 110 6q50-30 100 0q60-30 120 4q60-20 180 10V440H-60Z`, col, ` opacity="${o}"`);
        add('雲宮', 0.35, style === 'star' ? `<circle cx="400" cy="210" r="96" fill="none" stroke="#9fd8ff" stroke-width="10"/><circle cx="400" cy="210" r="86" fill="#bfe8ff" opacity=".28"/>` + line('M304 306h192', '#9fd8ff', 8) : pagoda(400, 296, 210, 3, mix(m2, '#f0d59a', 0.35), mix('#b8301c', far, 0.25), 1, m3) + cloud(300, cl, 0.75));
        add('雲海', 0.75, cloud(338, cl, 0.85));
        add('前景', 1.25, cloud(386, mix(cl, '#ffffff', 0.2), 1));
      } else {
        add('裂隙', 0.25, path('M420-20L392 60 440 96 404 170 452 214 430 280 470 214 440 172 486 100 452 58 480-20Z', '#b8301c') + path('M438-20L420 58 456 98 424 170 456 212 444 256 460 212 436 172 470 100 440 58 456-20Z', '#ff9a6b'));
        let r1 = '';
        let r2 = '';
        for (let i = 0; i < 5; i++) { const x = 90 + i * 155 + R() * 50; const y = 130 + R() * 130; const s = 0.5 + R() * 0.7; const T = `M${n1(x - 60 * s)} ${n1(y)}L${n1(x - 20 * s)} ${n1(y - 20 * s)}L${n1(x + 40 * s)} ${n1(y - 14 * s)}L${n1(x + 62 * s)} ${n1(y + 4 * s)}`; r1 += `${T}L${n1(x + 10 * s)} ${n1(y + 60 * s)}L${n1(x - 24 * s)} ${n1(y + 44 * s)}Z`; r2 += `${T}L${n1(x)} ${n1(y + 10 * s)}Z`; }
        add('浮石', 0.6, path(r1, m3) + path(r2, mix(m2, '#ffffff', 0.12)));
        add('前景', 1.2, path('M-60 440V360L40 340 120 372 210 350 300 392 420 372 520 398 640 356 720 376 800 346 880 366V440Z', ink) + path('M596 366l10-104 18-18 18 18 6 98Z', mix(ink, m3, 0.5)) + rect(612, 282, 20, 52, '#b8301c'));
      }
    }

    // 天氣
    if (terrain !== '洞窟') {
      let wx = '';
      const RW = rnd(`${seed}|${weather}`);
      if (/雨/.test(weather) && !snow) { let d = ''; const len = weather === '雷雨' ? 30 : 18; for (let i = 0; i < (weather === '雷雨' ? 120 : 60) / (lite ? 2 : 1); i++) d += `M${n1(RW() * 900 - 30)} ${n1(RW() * 420 - 20)}l${n1(-len * 0.32)} ${len}`; wx += line(d, '#dcecee', 1.5, ' opacity=".5"'); }
      if (weather === '雷雨') { const x = 180 + RW() * 440; wx += path(`M${n1(x)}-10l-40 100 32 2-54 98 18-78-30-2 36-120Z`, '#fdf6d2'); }
      if (weather === '起霧') for (const [y, o] of [[210, 0.4], [280, 0.5], [340, 0.42]]) wx += path(`M-60 ${y}q120-34 240-6t240-4 240 2 240-8v60q-180 22-300 4t-300 6-360-8Z`, mix(low, '#e6eeec', 0.4), ` opacity="${o}"`);
      if (snow) { let d = ''; for (let i = 0; i < (lite ? 30 : 64); i++) { const r = n1(1 + RW() * 2); d += `M${n1(RW() * 800)} ${n1(RW() * 400)}m-${r} 0a${r} ${r} 0 1 0 ${n1(r * 2)} 0a${r} ${r} 0 1 0 -${n1(r * 2)} 0`; } wx += path(d, '#ffffff', ' opacity=".8"'); }
      if (wx) add('天氣', 1.5, wx);
    }
    return L;
  }

  // 取景：一般看整個畫面；很扁的橫幅（手機標題）取中段，才留得住屋頂與天空
  const view = (wide) => `viewBox="${wide ? '20 104 760 250' : '20 20 760 380'}" preserveAspectRatio="xMidY${wide ? 'Mid' : 'Max'} slice" aria-hidden="true" focusable="false"`;
  window.FSS_SCENE = {
    layers,
    // 一張 SVG（手機、精簡畫質）
    flat: (spec, wide = false) => `<svg ${view(wide)}>${layers(spec).map(([, , g]) => g).join('')}</svg>`,
    // 每層一張 SVG，各自位移：滑鼠移動時只要合成、不用重畫
    deep: (spec, wide = false) => layers(spec).map(([, d, g]) => `<svg class="sl" data-d="${d}" ${view(wide)}>${g}</svg>`).join(''),
  };
})();

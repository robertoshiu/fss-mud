// 立體羅盤與三個時刻（登入、突破、令牌合一）的圖。獨立的傳統 script，掛在 window.FSS_COMPASS。
// 立體只用 CSS 分層（樣式在 client.css 的 .lp-*），不需要顯示卡；顏色取自介面的色票，兩個版本自動不同。
// 這裡只負責畫；什麼時候演、怎麼跳過都在 client.js。
(() => {
  'use strict';
  const f1 = (n) => +n.toFixed(1);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => {
    const B = rgb(b);
    return `#${rgb(a).map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
  };
  let uid = 0; // 漸層 id 不能重複：同一頁可能有兩個羅盤

  // 由色票算出一套漆色：底盤（漆）、盤面（金屬）、天池（面板色）、紅線
  function palette(get, art) {
    const v = (k, d) => (/^#[0-9a-f]{6}$/i.test(get(k) || '') ? get(k) : d);
    const star = art === 'star';
    const metal = v('act', '#e0b86e'); // 武俠版是黃銅，星團版是冷光
    const deep = star ? '#0a1a36' : '#2a1205'; // 金屬的暗面
    const lac = v('rite', '#5d190f');
    return {
      metal, metalHi: mix(metal, '#ffffff', 0.42), metalLo: mix(metal, deep, star ? 0.52 : 0.36), edge: mix(metal, deep, star ? 0.7 : 0.5), etch: star ? '#0b1c38' : mix(metal, '#120a02', 0.8),
      lac, lacHi: mix(lac, '#ffffff', 0.16), lacLo: mix(lac, '#000000', 0.35), pool: v('panel', '#17383b'), ink: v('ink', '#e6f1eb'), sink: v('sink', '#071214'),
      // 標記色：武俠版朱砂，星團版恆星金（上面壓深字）
      red: star ? v('gold', '#e6c36a') : mix(v('bad', '#ff8a6b'), '#b01800', 0.55), stone: '#7d908d', stoneLo: '#5f7270',
    };
  }

  const pol = (r, deg) => [f1(300 + r * Math.sin(deg * Math.PI / 180)), f1(300 - r * Math.cos(deg * Math.PI / 180))];
  const MARKS = {
    luopan: { ring: '子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬', on: '壬申' }, // 二十四山
    star: { ring: '子丑寅卯辰巳午未申酉戌亥', on: '' }, // 十二時辰
  };
  const GUA = ['010', '001', '100', '011', '101', '000', '110', '111'];

  const short = (s) => {
    const a = [...String(s).split('・')[0]];
    return a.length > 6 ? a.slice(0, 5).join('') : a.join('');
  };
  function dial(C, art, worlds, id) {
    const m = MARKS[art] || MARKS.luopan;
    const n = [...m.ring].length;
    const step = 360 / n;
    let s = `<defs><linearGradient id="lpm${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.metalHi}"/><stop offset=".5" stop-color="${C.metal}"/><stop offset="1" stop-color="${C.metalLo}"/></linearGradient></defs><circle cx="300" cy="300" r="292" fill="url(#lpm${id})"/>`;
    let ticks = '';
    let major = '';
    for (let i = 0; i < 360; i += 3) {
      const seg = `M${pol(290, i)}L${pol(i % 15 ? 281 : 272, i)}`;
      if (i % 15) ticks += seg;
      else major += seg;
    }
    s += `<path d="${ticks}" stroke="${C.etch}" stroke-width="1.2"/><path d="${major}" stroke="${C.etch}" stroke-width="2.4"/>`;
    for (const r of [268, 218, 158]) s += `<circle cx="300" cy="300" r="${r}" fill="none" stroke="${C.etch}" stroke-width="2"/>`;
    [...m.ring].forEach((c, i) => {
      const deg = i * step;
      const [x, y] = pol(188, deg);
      const on = m.on.includes(c);
      if (on) s += `<path d="M${pol(217, deg - step / 2)}A217 217 0 0 1 ${pol(217, deg + step / 2)}L${pol(159, deg + step / 2)}A159 159 0 0 0 ${pol(159, deg - step / 2)}Z" fill="${C.red}"/>`;
      s += `<path d="M${pol(218, deg + step / 2)}L${pol(158, deg + step / 2)}" stroke="${C.etch}" stroke-width="1.4"/><text x="${x}" y="${y}" transform="rotate(${f1(deg)} ${x} ${y})" font-size="${n > 12 ? 32 : 40}" font-weight="700" fill="${on ? '#ffffff' : C.etch}" text-anchor="middle" dominant-baseline="central">${c}</text>`;
    });
    worlds.forEach((name, i) => {
      const deg = i * 360 / worlds.length;
      const [x, y] = pol(243, deg);
      const t = short(name);
      const w = Math.min(2 * Math.PI * 243 / worlds.length - 8, [...t].length * 25 + 26);
      s += `<g class="lp-w" data-i="${i}" transform="rotate(${f1(deg)} ${x} ${y})"><rect x="${f1(x - w / 2)}" y="${f1(y - 19)}" width="${f1(w)}" height="38" rx="19" fill="${C.pool}"/><text x="${x}" y="${y + 1}" font-size="25" font-weight="700" fill="${C.ink}" text-anchor="middle" dominant-baseline="central">${esc(t)}</text></g>`;
    });
    return s;
  }
  function pool(C, art) {
    let s = `<circle cx="300" cy="300" r="156" fill="${C.pool}"/><circle cx="300" cy="300" r="154" fill="none" stroke="${C.metalHi}" stroke-width="3"/>`;
    if (art === 'star') {
      for (const [rx, a] of [[140, 20], [118, -40], [96, 80]]) s += `<ellipse cx="300" cy="300" rx="${rx}" ry="${f1(rx * 0.42)}" transform="rotate(${a} 300 300)" fill="none" stroke="${C.metal}" stroke-width="3" opacity=".7"/>`;
      return `${s}<circle cx="300" cy="300" r="46" fill="${C.sink}" stroke="${C.metalHi}" stroke-width="4"/>`;
    }
    GUA.forEach((bits, i) => {
      let g = '';
      [...bits].forEach((b, k) => {
        const y = 204 - k * 15;
        g += b === '1' ? `M272 ${y}h56v8h-56Z` : `M272 ${y}h24v8h-24ZM304 ${y}h24v8h-24Z`;
      });
      s += `<path d="${g}" transform="rotate(${i * 45} 300 300)" fill="${C.metalHi}"/>`;
    });
    return `${s}<circle cx="300" cy="300" r="74" fill="${mix(C.ink, C.metal, 0.12)}" stroke="${C.metalHi}" stroke-width="5"/>`;
  }
  const S6 = (inner) => `<svg viewBox="0 0 600 600" aria-hidden="true">${inner}</svg>`;

  // 把羅盤裝進 el（正方形的盒子）。回傳 { tilt(rx, rz), to(i), needle(deg) }
  function build(el, { art = 'luopan', worlds = [], get = () => '' } = {}) {
    const C = palette(get, art);
    const id = ++uid;
    const studs = [[52, 52], [548, 52], [52, 548], [548, 548]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="${C.metal}"/><circle cx="${x}" cy="${y}" r="8" fill="${C.lacLo}"/>`).join('');
    const ly = (z, inner, cls = '') => `<div class="lp-ly ${cls}" style="--lp-z:${z}">${S6(inner)}</div>`;
    const wall = (n, col) => `<i class="lp-wall ${n}" style="background:${col}"></i>`;
    el.innerHTML = `<div class="lp-obj"><i class="lp-shadow" style="background:radial-gradient(closest-side, ${C.sink} 55%, transparent)"></i>`
      + ly(0, `<defs><linearGradient id="lpl${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.lacHi}"/><stop offset="1" stop-color="${C.lac}"/></linearGradient></defs><rect x="4" y="4" width="592" height="592" rx="22" fill="url(#lpl${id})"/><rect x="18" y="18" width="564" height="564" rx="14" fill="none" stroke="${C.metal}" stroke-width="3"/>${studs}`)
      + wall('n', C.lacLo) + wall('s', C.lac) + wall('e', C.lacLo) + wall('w', C.lacHi)
      + `<div class="lp-spin">${[4, 7, 10, 13, 16].map((z) => `<i class="lp-disc" style="--lp-z:${z};background:${C.edge}"></i>`).join('')}${ly(19, dial(C, art, worlds, id))}${ly(30, pool(C, art))}</div>`
      + ly(38, `<path d="M300 236L310 300L290 300Z" fill="${C.red}"/><path d="M300 364L310 300L290 300Z" fill="${art === 'star' ? C.ink : C.pool}"/><circle cx="300" cy="300" r="8" fill="${C.metalHi}"/>`, 'lp-needle')
      + ly(46, `<path d="M300 6V594M6 300H594" stroke="${C.red}" stroke-width="2.4"/>`) + '</div>';
    const obj = el.querySelector('.lp-obj');
    const spin = el.querySelector('.lp-spin');
    let a = 0;
    const api = {
      tilt(rx, rz) {
        obj.style.setProperty('--lp-rx', `${rx}deg`);
        obj.style.setProperty('--lp-rz', `${rz}deg`);
      },
      // 轉盤到第 i 個世界：對準北方紅線，走近的那一邊
      to(i) {
        const want = -i * 360 / Math.max(1, worlds.length);
        let d = (want - a) % 360;
        if (d > 180) d -= 360;
        if (d < -180) d += 360;
        a += d;
        spin.style.setProperty('--lp-a', `${a}deg`);
        for (const g of el.querySelectorAll('.lp-w')) {
          const on = Number(g.dataset.i) === i;
          g.classList.toggle('on', on);
          g.firstChild.setAttribute('fill', on ? C.red : C.pool);
          g.lastChild.setAttribute('fill', on && art === 'star' ? C.sink : C.ink);
        }
      },
      needle: (deg) => el.querySelector('.lp-needle').style.setProperty('--lp-a', `${deg}deg`),
      size: () => el.style.setProperty('--lp-u', (el.clientWidth / 460).toFixed(3)), // 厚度跟著大小
    };
    api.size();
    api.tilt(0, 0);
    return api;
  }

  // 突破：每一階疊一層盤，棋子站在最上層。tier＝新的階數（1 起算），最後一層由上落下
  function realm(piece, tier, get, art) {
    const C = palette(get, art);
    const n = Math.max(1, Math.min(8, tier));
    const gap = n > 5 ? 20 : 26;
    let s = `<ellipse cx="200" cy="322" rx="172" ry="42" fill="${C.sink}" opacity=".6"/>`;
    for (let i = 0; i < n; i++) {
      const y = 296 - i * gap;
      const r = 150 - i * 12;
      const last = i === n - 1;
      const top = last ? C.metal : mix(C.metal, C.metalLo, 0.75);
      const side = last ? C.edge : mix(C.edge, '#000000', 0.25);
      const ry = f1(r * 0.3);
      s += `<g class="${last ? 'mo-drop' : ''}"><path d="M${200 - r} ${y}v16a${r} ${ry} 0 0 0 ${r * 2} 0v-16Z" fill="${side}"/><ellipse cx="200" cy="${y}" rx="${r}" ry="${ry}" fill="${top}"/><ellipse cx="200" cy="${y}" rx="${f1(r * 0.82)}" ry="${f1(r * 0.246)}" fill="none" stroke="${C.etch}" stroke-width="1.6"/><ellipse cx="200" cy="${y}" rx="${f1(r * 0.6)}" ry="${f1(r * 0.18)}" fill="${C.pool}"/></g>`;
    }
    const y = 296 - (n - 1) * gap;
    s += `<ellipse class="mo-wave" cx="200" cy="${y}" rx="${150 - (n - 1) * 12}" ry="${f1((150 - (n - 1) * 12) * 0.3)}" fill="none" stroke="${C.metalHi}" stroke-width="4"/>`;
    s += `<g class="mo-ride"><g transform="translate(${200 - 42} ${y - 88}) scale(.7)">${piece}</g></g>`;
    return `<svg viewBox="0 0 400 370" aria-hidden="true">${s}</svg>`;
  }

  // 令牌合一：兩半鐵牌由左右靠近、咬合，正面浮出羅盤刻度
  function token(get, art) {
    const C = palette(get, art);
    const half = (right) => `<g class="mo-half ${right ? 'r' : 'l'}"><path d="${right ? 'M0-138H78L108-102V66L0 138 18 90-18 48 18 6-18-42 18-90Z' : 'M0-138H-78L-108-102V66L0 138 18 90-18 48 18 6-18-42 18-90Z'}" fill="${right ? C.stone : C.stoneLo}" stroke="${C.metal}" stroke-width="5" stroke-linejoin="round"/><path d="${right ? 'M30-116H70L90-92V54L30 96' : 'M-30-116H-70L-90-92V54L-30 96'}" fill="none" stroke="${C.sink}" stroke-opacity=".45" stroke-width="3"/></g>`;
    let ticks = '';
    for (let i = 0; i < 24; i++) {
      const p = i * Math.PI / 12;
      ticks += `M${f1(78 * Math.sin(p))} ${f1(-78 * Math.cos(p))}L${f1((i % 3 ? 86 : 92) * Math.sin(p))} ${f1(-(i % 3 ? 86 : 92) * Math.cos(p))}`;
    }
    return `<svg viewBox="-220 -170 440 340" aria-hidden="true"><ellipse cx="0" cy="152" rx="120" ry="14" fill="${C.sink}" opacity=".6"/>${half(false)}${half(true)}`
      + `<circle class="mo-flash" r="120" fill="${C.metalHi}"/>`
      + `<g class="mo-face"><circle r="70" fill="${C.lac}" stroke="${C.metalHi}" stroke-width="5"/><path d="${ticks}" stroke="${C.metalHi}" stroke-width="4"/><text font-size="78" font-weight="700" fill="${C.metalHi}" text-anchor="middle" dominant-baseline="central" y="3">令</text></g></svg>`;
  }

  window.FSS_COMPASS = { build, realm, token, arts: Object.keys(MARKS) };
})();

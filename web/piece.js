// 棋子：一個字、一種棋形代表一個人。獨立的傳統 script，掛在 window.FSS_PIECE。
// 羅盤版（luopan）：木與漆——自己銅綠、友善木色、敵人朱砂、首領雙框加朱頂。
// 星盤版（star）：金屬與冷光——六角盤面，自己深藍、友善淡金、敵人緋紅、首領雙框加冷光頂。
// 兩種都一樣：野獸是八角，棋形比顏色先認得出來。
(() => {
  'use strict';
  // [面, 側, 字]
  const LUOPAN = {
    me: ['#2c7a73', '#123f3d', '#f1faf4'], player: ['#dcebe2', '#6f9488', '#143a34'], sim: ['#c9d6d8', '#6b7f86', '#22343a'],
    folk: ['#f1e2bd', '#b98f4f', '#2a2013'], foe: ['#c8321d', '#6f170b', '#fff1d8'], beast: ['#b3946a', '#5d4727', '#1d140a'],
    boss: ['#3a120b', '#160503', '#f0cf84'],
  };
  const STAR = {
    me: ['#1f5f96', '#0c2947', '#eaf6ff'], player: ['#dde7f2', '#73869f', '#152641'], sim: ['#a9b7ca', '#55657d', '#111c30'],
    folk: ['#ecdfb4', '#93794a', '#2b2410'], foe: ['#ab2f4b', '#54101f', '#ffe9ee'], beast: ['#5d9187', '#254a43', '#071a16'],
    boss: ['#1b1136', '#070413', '#f0d58c'],
  };
  const SKIN = { luopan: LUOPAN, star: STAR };
  const f = (n) => n.toFixed(1);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const ngon = (n, turn, r, y) => Array.from({ length: n }, (_, i) => `${f(60 + r * Math.cos((i + turn) * 2 * Math.PI / n))},${f(y + r * 0.94 * Math.sin((i + turn) * 2 * Math.PI / n))}`).join(' ');
  function draw(glyph, kind, art = 'luopan') {
    const star = art === 'star';
    const set = SKIN[art] || LUOPAN;
    const [top, side, ink] = set[kind] || set.folk;
    const disc = (r, y, at) => (kind === 'beast' ? `<polygon points="${ngon(8, 0.5, r + 2, y)}" ${at}/>` : star ? `<polygon points="${ngon(6, 0, r + 3, y)}" stroke-linejoin="round" ${at}/>` : `<ellipse cx="60" cy="${y}" rx="${r}" ry="${f(r * 0.94)}" ${at}/>`);
    const boss = kind === 'boss';
    return `<svg class="piece" viewBox="0 0 120 134" aria-hidden="true"><ellipse cx="64" cy="118" rx="52" ry="13" fill="#020a0b" opacity=".5"/>`
      + disc(50, 72, `fill="${side}"`) + disc(50, 64, `fill="${side}"`) + disc(50, 56, `fill="${top}"`)
      + (star ? disc(50, 64, 'fill="none" stroke="#9fd8ff" stroke-opacity=".75" stroke-width="1.6"') + disc(50, 56, `fill="${top}"`) + '<path d="M12 46L35 12H70" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
        : '<path d="M24 34Q38 12 64 11" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none" stroke-linecap="round"/>')
      + disc(41, 56, `fill="none" stroke="${ink}" stroke-width="2.4"`)
      + (boss ? `${disc(35, 56, `fill="none" stroke="${ink}" stroke-width="1.6"`)}<path d="M60-3l7 9-7 9-7-9Z" fill="${star ? '#9fd8ff' : '#ff7452'}"/>` : '')
      + `<text x="60" y="58" font-size="${boss ? 46 : 52}" font-weight="700" fill="${ink}" text-anchor="middle" dominant-baseline="central">${esc(glyph)}</text></svg>`;
  }
  window.FSS_PIECE = { draw, kinds: Object.keys(LUOPAN), arts: Object.keys(SKIN) };
})();

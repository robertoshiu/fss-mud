// 棋子：一個字、一種棋形代表一個人。獨立的傳統 script，掛在 window.FSS_PIECE。
// 自己＝銅綠、友善＝木色、敵人＝朱砂、野獸＝八角、首領＝雙框加朱頂、其他玩家＝墨綠。
(() => {
  'use strict';
  // [面, 側, 字]
  const KIND = {
    me: ['#2f7f78', '#123f3d', '#f1faf4'], player: ['#dcebe2', '#6f9488', '#143a34'], sim: ['#c9d6d8', '#6b7f86', '#22343a'],
    folk: ['#f1e2bd', '#b98f4f', '#2a2013'], foe: ['#c8321d', '#6f170b', '#fff1d8'], beast: ['#b3946a', '#5d4727', '#1d140a'],
    boss: ['#3a120b', '#160503', '#f0cf84'],
  };
  const f = (n) => n.toFixed(1);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const oct = (r, y) => Array.from({ length: 8 }, (_, i) => `${f(60 + r * Math.cos((i + 0.5) * Math.PI / 4))},${f(y + r * 0.94 * Math.sin((i + 0.5) * Math.PI / 4))}`).join(' ');
  function draw(glyph, kind) {
    const [top, side, ink] = KIND[kind] || KIND.folk;
    const disc = (r, y, at) => (kind === 'beast' ? `<polygon points="${oct(r + 2, y)}" ${at}/>` : `<ellipse cx="60" cy="${y}" rx="${r}" ry="${f(r * 0.94)}" ${at}/>`);
    const boss = kind === 'boss';
    return `<svg class="piece" viewBox="0 0 120 134" aria-hidden="true"><ellipse cx="64" cy="118" rx="52" ry="13" fill="#020a0b" opacity=".5"/>`
      + disc(50, 72, `fill="${side}"`) + disc(50, 64, `fill="${side}"`) + disc(50, 56, `fill="${top}"`)
      + '<path d="M24 34Q38 12 64 11" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none" stroke-linecap="round"/>'
      + disc(41, 56, `fill="none" stroke="${ink}" stroke-width="2.4"`)
      + (boss ? `${disc(35, 56, `fill="none" stroke="${ink}" stroke-width="1.6"`)}<path d="M60-3l7 9-7 9-7-9Z" fill="#ff7452"/>` : '')
      + `<text x="60" y="58" font-size="${boss ? 46 : 52}" font-weight="700" fill="${ink}" text-anchor="middle" dominant-baseline="central">${esc(glyph)}</text></svg>`;
  }
  window.FSS_PIECE = { draw, kinds: Object.keys(KIND) };
})();

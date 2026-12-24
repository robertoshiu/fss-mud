// 各版本的色票。原版（full）的色票直接寫在 client.css 最前面；這裡放其他版本，
// 由 web/brand.js 換掉 client.css 的那一段。欄位必須和 client.css 完全一致（tests/v110.test.js 會檢查）。
//
// 介面色 17 個：
//   bg 主底　bg2 側欄與橫列　panel 卡片與按鈕　sink 凹槽與輸入框　line 分隔線　ink 內文　dim 次要文字
//   gold 焦點、任務與金錢　gold2 焦點的框線　accent 內力與補充說明　good 安全　bad 危險　warn 小心　rite 頂列與儀式
//   act 可以按的　act2 可以按的框線　place 地點名稱（武俠版與 gold、gold2、accent 同色，星團版不同）
// 文字色 8 個：blue、pink 給稀有與劇情標籤；t-* 是遊戲文字的暗色調（{RED}{GRN}{YEL}{BLU}{MAG}{CYN}）。
export const THEMES = {
  wuxia: {
    bg: '#0b1a1c', bg2: '#10272a', panel: '#17383b', sink: '#071214', line: '#48716f',
    ink: '#e6f1eb', dim: '#a3bdb6', gold: '#e0b86e', gold2: '#b08a48', accent: '#8fd3c6',
    good: '#93d68c', bad: '#ff8a6b', warn: '#ffb454', rite: '#5d190f', act: '#e0b86e', act2: '#b08a48', place: '#8fd3c6',
    blue: '#9cc4f5', pink: '#f0a8c4', 't-red': '#ee8c74', 't-grn': '#74b56e', 't-yel': '#c9a35a',
    't-blu': '#82a8dc', 't-mag': '#cf8bab', 't-cyn': '#5fb3ad',
  },
};

export const themeCss = (t) => Object.entries(t).map(([k, v]) => `  --${k}: ${v};`).join('\n');

// 標題字型。file 是相對於網頁的路徑：伺服器直接提供，打包時內嵌成 data URI。
export const FONTS = {
  wuxia: { family: 'Luopan Kai', file: 'fonts/wuxia-kai.woff2', fallback: '"LXGW WenKai TC", "BiauKai", "DFKai-SB", "KaiTi", var(--sans)' },
};

// 標誌與圖示。原版的星與軌道直接寫在 client.html 與 icon.svg；其他版本放這裡。
// 武俠版：二十四格的羅盤，壬、申兩格亮起來（正北偏西一格、西南偏西）。
const wedge = (deg, r0, r1, half = 9) => {
  const p = (r, a) => `${(24 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)} ${(24 - r * Math.cos((a * Math.PI) / 180)).toFixed(2)}`;
  return `M${p(r1, deg - half)}A${r1} ${r1} 0 0 1 ${p(r1, deg + half)}L${p(r0, deg + half)}A${r0} ${r0} 0 0 0 ${p(r0, deg - half)}Z`;
};
const luopan = (line, hot, pin) => `<circle cx="24" cy="24" r="21.5" fill="none" stroke="${line}" stroke-width="2.6"/><circle cx="24" cy="24" r="12" fill="none" stroke="${line}" stroke-width="1.8"/><path d="${[45, 105, 165, 195, 285].map((d) => wedge(d, 14, 19.5, 2.2)).join('')}" fill="${line}"/><path d="${wedge(345, 13.4, 20, 12)}${wedge(240, 13.4, 20, 12)}" fill="${hot}"/><path d="M24 14.5L27 24H21Z" fill="${hot}"/><path d="M24 33.5L27 24H21Z" fill="${pin}"/>`;
export const MARKS = { wuxia: `<svg viewBox="0 0 48 48">${luopan('currentColor', 'var(--bad)', 'var(--ink)')}</svg>` };
export const ICONS = { wuxia: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="96" fill="#5d190f"/><g transform="translate(64 64) scale(8)">${luopan('#e0b86e', '#ff7452', '#e6f1eb')}</g></svg>\n` };

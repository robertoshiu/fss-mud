// 各版本的色票。原版（full）的色票直接寫在 client.css 最前面；這裡放其他版本，
// 由 web/brand.js 換掉 client.css 的那一段。欄位必須和 client.css 完全一致（tests/v110.test.js 會檢查）。
//
// 介面色 14 個：
//   bg 主底　bg2 側欄與橫列　panel 卡片與按鈕　sink 凹槽與輸入框　line 分隔線　ink 內文　dim 次要文字
//   gold 可操作與選取　gold2 選取的框線　accent 地點與連結　good 安全　bad 危險　warn 小心　rite 頂列與儀式
// 文字色 8 個：blue、pink 給稀有與劇情標籤；t-* 是遊戲文字的暗色調（{RED}{GRN}{YEL}{BLU}{MAG}{CYN}）。
export const THEMES = {
  wuxia: {
    bg: '#0b1a1c', bg2: '#10272a', panel: '#17383b', sink: '#071214', line: '#48716f',
    ink: '#e6f1eb', dim: '#a3bdb6', gold: '#e0b86e', gold2: '#b08a48', accent: '#8fd3c6',
    good: '#93d68c', bad: '#ff8a6b', warn: '#ffb454', rite: '#5d190f',
    blue: '#9cc4f5', pink: '#f0a8c4', 't-red': '#ee8c74', 't-grn': '#74b56e', 't-yel': '#c9a35a',
    't-blu': '#82a8dc', 't-mag': '#cf8bab', 't-cyn': '#5fb3ad',
  },
};

export const themeCss = (t) => Object.entries(t).map(([k, v]) => `  --${k}: ${v};`).join('\n');

// 標題字型。file 是相對於網頁的路徑：伺服器直接提供，打包時內嵌成 data URI。
export const FONTS = {
  wuxia: { family: 'Luopan Kai', file: 'fonts/wuxia-kai.woff2', fallback: '"LXGW WenKai TC", "BiauKai", "DFKai-SB", "KaiTi", var(--sans)' },
};

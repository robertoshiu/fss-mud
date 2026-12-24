// 把網頁客戶端（client.html／client.js／manifest）換成指定版本的名稱與用語。
// 伺服器（server/http.js）與打包器（tools/bundle.mjs）共用；原版原封不動。

import { FONTS, ICONS, MARKS, THEMES, themeCss } from './themes.js';

const must = (text, from, to, file) => {
  if (!text.includes(from)) throw new Error(`brand：${file} 找不到「${from.slice(0, 40)}」，客戶端改過了，請同步更新 web/brand.js`);
  return text.split(from).join(to);
};

// 各版本 localStorage 的前綴：同一個網域放兩個版本時，存檔與偏好不會互相覆蓋
export const savePrefixOf = (id) => (id === 'full' ? 'fss-mud:' : `fss-mud-${id}:`);

// client.css 開頭的色票區塊
const THEME_RE = /(:root \{\n)(?: {2}--[\w-]+: #[0-9a-f]{6};\n)+(\})/;

export function brand(ed, file, text) {
  if (!ed || ed.id === 'full') return text;
  const c = ed.client;
  const rep = (from, to) => { text = must(text, from, to, file); };
  if (file === 'client.html') {
    text = text.replace(/(<span class="mark" aria-hidden="true">)[\s\S]*?(<\/span>)/, `$1${MARKS[ed.id]}$2`);
    rep('<title>星團群俠錄</title>', `<title>${ed.title}</title>`);
    rep('<h1>星團群俠錄</h1>', `<h1>${ed.title}</h1>`);
    rep('apple-mobile-web-app-title" content="星團群俠錄"', `apple-mobile-web-app-title" content="${ed.title}"`);
    rep('究加太陽星團・星團曆 2988', ed.subtitle);
    text = text.replace(/(<meta name="claude:search" content=")[^"]*/, `$1${c.search}`);
    rep('<button type="button" data-cmd="fatima">法提瑪</button>', '<button type="button" data-cmd="sects">師門</button>');
    rep('content="#0b0f1a"', `content="${THEMES[ed.id].rite}"`);
    rep('星團幣', c.money);
    rep('傳送星門', c.gate);
    rep('<span>MH</span>', '<span></span>');
    rep('<label>MH</label>', '<label></label>');
  } else if (file === 'client.js') {
    rep('fss-mud:ui:', `${savePrefixOf(ed.id)}ui:`);
    rep('100 星團幣', `100 ${c.money}`);
    rep('星團幣', c.money);
    rep("'星團'", `'${ed.homeName}'`);
    rep("S.room?.area === 'gate'", `S.room?.area === '${ed.gateRoom.split('/')[0]}'`);
    rep("pi.roomId === 'gate/hall'", `pi.roomId === '${ed.gateRoom}'`);
    rep('回萬界星門', c.gateBack);
    rep('開星門', c.gateOpen);
    rep("const ART = 'star'", `const ART = '${c.art}'`);
    rep('傳送星門', c.gate);
    rep('前往星門', `前往${c.gate}`);
    rep("'星門'", `'${c.gate}'`);
  } else if (file === 'client.css') {
    if (!THEME_RE.test(text)) throw new Error('brand：client.css 找不到色票區塊');
    text = text.replace(THEME_RE, (_, a, b) => `${a}${themeCss(THEMES[ed.id])}\n${b}`);
    const font = FONTS[ed.id];
    if (font) {
      text = must(text, '--title: var(--sans);', `--title: "${font.family}", ${font.fallback};`, file);
      text += `\n/* 標題字型：只收房名、人名、招式用得到的字（tools/font.py） */\n@font-face { font-family: "${font.family}"; font-weight: 700; font-display: swap; src: url("${font.file}") format("woff2"); }\n`;
    }
  } else if (file === 'icon.svg') {
    text = ICONS[ed.id];
  } else if (file === 'manifest.webmanifest') {
    const m = JSON.parse(text);
    const bg = THEMES[ed.id].bg;
    text = `${JSON.stringify({ ...m, background_color: bg, theme_color: THEMES[ed.id].rite, name: ed.title, short_name: ed.title, description: c.description }, null, 2)}\n`;
  }
  return text;
}

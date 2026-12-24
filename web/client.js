// 網頁客戶端：伺服器版走 WebSocket；單機版由 local.js 提供 window.FSS_LOCAL。支援手機與平板。
// 側欄（手機上是從下方拉起的面板）有背包、武功、任務、商店、地圖分頁；資料格式見 docs/client-protocol.md。
(() => {
  const $ = (s) => document.querySelector(s);
  const out = $('#out');
  const input = $('#cmd');
  const side = $('#side');
  const scrim = $('#scrim');
  const pop = $('#pop');
  const feed = $('#side-feed');
  const svg = $('#map-svg');
  // 輸出區分頁：每頁約 80 行，最多保留 30 頁（約 2400 行）；畫面外的頁面用 content-visibility 跳過排版
  const PAGE_LINES = 80;
  const MAX_PAGES = 30;
  const TOKENS = /(\{(?:RED|HIR|GRN|HIG|YEL|HIY|BLU|HIB|MAG|HIM|CYN|HIC|WHT|HIW|NOR)\}|\{LINK=[^{}]*\}|\{\/LINK\})/;
  const STRIP = /\{(?:[A-Z]{3}|LINK=[^{}]*|\/LINK)\}/g;
  // 手機或很矮的螢幕：狀態變成一個分頁（與 client.css 的同名媒體查詢一致）
  const STATUS_TAB_QUERY = '(max-width: 639px), (max-height: 560px)';
  const history = [];
  let hIndex = 0;
  let transport = null;
  let passwordMode = false;

  // 伺服器推來的面板資料；ready 表示已經登入（收到 vitals／room 之後才送隱藏請求）
  const S = { ready: false, vitals: null, roomId: null, inv: null, skills: null, quest: null, shop: null, here: null, sr: false };
  // 收到資料但分頁沒在畫面上：先記著，切過去時再畫（戰鬥中每回合都有新資料，平板上重建隱藏分頁很浪費）
  const dirty = new Set();

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const arr = (v) => (Array.isArray(v) ? v : []);
  const fmt = (n) => (Number(n) || 0).toLocaleString();
  const num = (n) => Math.round((Number(n) || 0) * 10) / 10;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const isPhone = () => window.matchMedia('(max-width: 639px)').matches;
  const statusIsTab = () => window.matchMedia(STATUS_TAB_QUERY).matches;
  const store = {
    get(k) {
      try {
        return localStorage.getItem(`fss-mud:ui:${k}`);
      } catch {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(`fss-mud:ui:${k}`, v);
      } catch {}
    },
  };

  // 建 DOM 的小工具。子節點的字串一律變成文字節點、屬性一律用 setAttribute，伺服器來的文字不會被當成 HTML。
  function setProps(el, props) {
    if (!props) return;
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (typeof v === 'function') el.addEventListener(k.replace(/^on/, ''), v);
      else el.setAttribute(k, v === true ? '' : String(v));
    }
  }
  function addKids(el, kids) {
    for (const c of kids.flat(Infinity)) if (c != null && c !== false) el.append(c instanceof Node ? c : String(c));
    return el;
  }
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    setProps(el, props);
    return addKids(el, kids);
  }
  function sv(tag, props, ...kids) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    setProps(el, props);
    return addKids(el, kids);
  }
  const empty = (text) => h('p', { class: 'empty' }, text);

  // {HIR}紅字{NOR}、{LINK=look boar|npc}野豬{/LINK} → HTML
  function markup(text) {
    const parts = String(text).split(TOKENS);
    let html = '';
    let color = false;
    let inLink = false;
    for (const p of parts) {
      if (!p) continue;
      if (p.startsWith('{LINK=')) {
        const [cmd, kind = 'dir'] = p.slice(6, -1).split('|');
        html += `<a class="cmd" role="button" tabindex="0" data-cmd="${esc(cmd)}" data-kind="${esc(kind)}">`;
        inLink = true;
      } else if (p === '{/LINK}') {
        if (inLink) html += '</a>';
        inLink = false;
      } else if (/^\{[A-Z]{3}\}$/.test(p)) {
        if (inLink) continue;
        if (color) html += '</span>';
        color = p !== '{NOR}';
        if (color) html += `<span class="c-${p.slice(1, -1)}">`;
      } else html += esc(p);
    }
    if (inLink) html += '</a>';
    if (color) html += '</span>';
    return html;
  }

  const nearBottom = () => out.scrollHeight - out.scrollTop - out.clientHeight < 80;
  const toBottom = () => {
    out.scrollTop = out.scrollHeight;
  };

  // 同一個畫格裡收到的訊息合併成一次 DOM 寫入與一次捲動。
  // Safari 每次讀 scrollHeight 都會強制重新排版，逐則寫入在戰鬥洗版時會卡頓。
  let page = null;
  let pageLines = 0;
  let endedNewline = true;
  let pending = [];
  let flushQueued = false;
  let wantBottom = false;

  function print(text, cls) {
    pending.push([String(text), cls || '']);
    // 分頁在背景很久（rAF 暫停）時，只留最後一段，反正舊的也會被分頁上限丟掉
    if (pending.length > 4000) pending.splice(0, pending.length - 3000);
    if (!flushQueued) {
      flushQueued = true;
      requestAnimationFrame(flush);
      // 背景分頁暫停 rAF 時也要寫出去（例如切到別的 App 再回來）
      setTimeout(flush, 150);
    }
    if (cls !== 'echo') feedPush(text);
  }

  function newPage() {
    // 最新的兩頁一直完整排版；更舊的才交給 content-visibility 跳過（它們已經排過一次，高度會被記住）
    const older = out.children[out.children.length - 2];
    if (older) older.classList.add('old');
    page = document.createElement('div');
    page.className = 'page';
    out.appendChild(page);
    pageLines = 0;
    while (out.children.length > MAX_PAGES) out.removeChild(out.firstElementChild);
  }

  function flush() {
    if (!flushQueued) return;
    flushQueued = false;
    if (!pending.length) return;
    const stick = wantBottom || nearBottom();
    wantBottom = false;
    const batch = pending;
    pending = [];
    let span = null;
    let spanCls = null;
    for (const [text, cls] of batch) {
      // 只在上一則以換行結束時換頁，版面才會和連續輸出一模一樣
      if (!page || (pageLines >= PAGE_LINES && endedNewline)) {
        newPage();
        span = null;
      }
      if (!span || spanCls !== cls) {
        span = document.createElement('span');
        if (cls) span.className = cls;
        spanCls = cls;
        page.appendChild(span);
      }
      span.insertAdjacentHTML('beforeend', markup(text));
      for (let i = text.indexOf('\n'); i >= 0; i = text.indexOf('\n', i + 1)) pageLines++;
      if (text) endedNewline = text.endsWith('\n');
    }
    if (stick) {
      toBottom();
      // 下一個畫格再貼底一次：頁面高度在那時才會定案
      requestAnimationFrame(() => {
        if (out.scrollHeight - out.scrollTop - out.clientHeight < 600) toBottom();
      });
    }
  }

  // 手機面板蓋住輸出區時，把最新的幾行回應顯示在分頁列下方，連續操作也看得到結果
  let feedLines = [];
  let feedTimer = 0;
  function feedPush(text) {
    if (!isPhone() || !side.classList.contains('open')) return;
    const lines = String(text).replace(STRIP, '').split('\n').map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return;
    feedLines = feedLines.concat(lines).slice(-3);
    feed.textContent = feedLines.join('\n');
    feed.hidden = false;
    clearTimeout(feedTimer);
    feedTimer = setTimeout(() => {
      feed.hidden = true;
      feedLines = [];
    }, 8000);
  }

  const ratio = (cur, max) => (max > 0 ? Math.max(0, Math.min(1, cur / max)) : 0);
  // 血條用 transform 縮放（只需要合成，不必重新排版）；數值沒變就不寫，免得 Safari 重算版面
  function setFill(el, cur, max) {
    if (!el) return;
    const v = `scaleX(${ratio(Number(cur) || 0, Number(max) || 0).toFixed(3)})`;
    if (el.style.transform !== v) el.style.transform = v;
  }
  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }

  const statEls = new Map();
  function setStat(k, cur, max) {
    if (!statEls.has(k)) {
      const el = document.querySelector(`.stat[data-k="${k}"]`);
      statEls.set(k, el && { fill: el.querySelector('.fill'), num: el.querySelector('.num') });
    }
    const e = statEls.get(k);
    if (!e) return;
    setFill(e.fill, cur, max);
    setText(e.num, `${cur}/${max}`);
  }

  // 面板裡的進度條；有 label 時是給螢幕閱讀器的 progressbar，沒有時純裝飾
  function bar(cur, max, cls, label) {
    const c = Number(cur) || 0;
    const m = Number(max) || 0;
    const fill = h('i', { class: `fill ${cls}` });
    setFill(fill, c, m);
    const attrs = label
      ? { class: 'track', role: 'progressbar', 'aria-label': label, 'aria-valuemin': 0, 'aria-valuemax': m, 'aria-valuenow': Math.min(c, m) }
      : { class: 'track', 'aria-hidden': 'true' };
    return h('div', attrs, fill);
  }

  function onVitals(d) {
    const wasFighting = !!S.vitals?.fighting;
    const oldGold = S.vitals?.gold;
    const oldPower = S.vitals?.power;
    S.vitals = d;
    document.body.classList.toggle('fighting', !!d.fighting);
    // 實力變了，地圖上的危險框也要重畫
    if (oldPower !== undefined && d.power !== oldPower && M.data) paint('map');
    setText($('#who-name'), d.name || '—');
    setText($('#lv'), String(d.power ?? '—'));
    setText($('#who-realm'), `${d.realm || ''}${d.fighting ? '・戰鬥中' : ''}`);
    setStat('hp', d.hp, d.maxHp);
    setStat('jing', d.jing, d.maxJing);
    setStat('neili', d.neili, d.maxNeili);
    setStat('food', d.food, d.maxFood);
    setStat('water', d.water, d.maxWater);
    document.querySelector('.stat.mech').hidden = !d.mech;
    if (d.mech) setStat('mech', d.mech.hp, d.mech.maxHp);
    const mini = document.querySelectorAll('.mini-bar');
    const vals = [[d.hp, d.maxHp, '氣血'], [d.jing, d.maxJing, '精神'], [d.neili, d.maxNeili, '內力']];
    vals.forEach(([c, m, n], i) => {
      setFill(mini[i].querySelector('.fill'), c, m);
      setText(mini[i].querySelector('span'), `${n} ${c}/${m}`);
    });
    if (mini[3].hidden !== !d.mech) mini[3].hidden = !d.mech;
    if (d.mech) {
      setFill(mini[3].querySelector('.fill'), d.mech.hp, d.mech.maxHp);
      setText(mini[3].querySelector('span'), `MH ${d.mech.hp}`);
    }
    onFoe(d);
    setText($('#exp'), Number(d.exp || 0).toLocaleString());
    setText($('#pot'), String(d.pot ?? 0));
    setText($('#gold'), String(d.gold ?? 0));
    // 進出戰鬥會改變絕招能不能按；錢變了要重算商店買不買得起
    if (!!d.fighting !== wasFighting && S.skills) paint('skills');
    if (!!d.fighting !== wasFighting) renderScene();
    if (d.gold !== oldGold && S.shop) paint('shop');
    updateCtxChip();
  }

  // 戰鬥中：顯示敵人血條，快捷列換成戰鬥指令與可用的絕招。
  // 門派絕招太多時，依「招式類別」分頁：戰鬥快捷列與武功面板都用同一組類別頁籤。
  const PERF_CAT_ORDER = ['sword', 'blade', 'whip', 'staff', 'spells', 'unarmed', 'force', 'dodge', 'parry'];
  const PERF_CAT_NAMES = { sword: '劍法', blade: '刀法', whip: '鞭法', staff: '杖法', spells: '魔導', unarmed: '拳腳', force: '內功', dodge: '輕功', parry: '招架', pilot: '駕駛', literate: '讀書' };
  const perfCatLabel = (c) => PERF_CAT_NAMES[c] || String(c);
  const perfCatOf = (p) => p?.cat || String(p?.key || '').split('.')[0] || 'other';
  const perfCategories = (performs) => {
    const cats = [];
    for (const p of arr(performs)) {
      const c = perfCatOf(p);
      if (!cats.includes(c)) cats.push(c);
    }
    return cats.sort((a, b) => {
      const ia = PERF_CAT_ORDER.indexOf(a);
      const ib = PERF_CAT_ORDER.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
  };
  let lastPerforms = '';
  let lastTabsKey = '';
  let lastPerformData = [];
  let performCat = '';
  let skillPerfCat = '';

  // 每秒冷卻倒數只更新既有按鈕的樣式與文字，不重建 #perform-chips 的 DOM，
  // 才不會把橫向快捷列的捲動位置歸零。
  function renderCombatPerforms() {
    const performs = lastPerformData;
    const cats = perfCategories(performs);
    if (!cats.includes(performCat)) performCat = cats[0] || '';
    const shown = performs.filter((p) => perfCatOf(p) === performCat);
    const tabsKey = `${performCat}|${cats.map((c) => `${c}:${performs.filter((p) => perfCatOf(p) === c).length}`).join(',')}`;
    if (tabsKey !== lastTabsKey) {
      lastTabsKey = tabsKey;
      $('#perform-tabs').innerHTML = cats.map((c) => {
        const n = performs.filter((p) => perfCatOf(p) === c).length;
        return `<button type="button" role="tab" aria-selected="${c === performCat}" data-pcat="${esc(c)}" class="${c === performCat ? 'on' : ''}">${esc(perfCatLabel(c))} <span class="cnt">${n}</span></button>`;
      }).join('');
    }
    const box = $('#perform-chips');
    const key = `${performCat}|${shown.map((p) => p.key).join('|')}`;
    if (key !== lastPerforms) {
      lastPerforms = key;
      box.innerHTML = shown.map((p) =>
        `<button type="button" data-pf="${esc(p.key)}" class="${p.wait || !p.ok ? 'cd' : ''}">${esc(p.name)}</button>`).join('');
    }
    const btns = box.children;
    for (let i = 0; i < shown.length && i < btns.length; i++) {
      const p = shown[i];
      const b = btns[i];
      const cls = p.wait || !p.ok ? 'cd' : '';
      if (b.className !== cls) b.className = cls;
      const text = `${p.name}${p.wait ? ` ${p.wait}s` : ''}`;
      if (b.textContent !== text) b.textContent = text;
    }
  }

  function onFoe(d) {
    const t = d.target;
    $('#foe').hidden = !t;
    if (t) {
      const pctv = Math.max(0, Math.round((t.hp / Math.max(1, t.maxHp)) * 100));
      const tag = t.rank === 'boss' ? '《首領》' : t.rank === 'elite' ? '《菁英》' : '';
      const html = `${esc(tag + t.name)}${t.charging ? ` <span class="warn"><span aria-hidden="true">⚠</span> 蓄力：${esc(t.charging)}</span>` : ''}`;
      const fn = $('#foe-name');
      if (fn.dataset.h !== html) {
        fn.innerHTML = html;
        fn.dataset.h = html;
      }
      setFill($('#foe-fill'), pctv, 100);
      setText($('#foe-pct'), `${pctv}%`);
    }
    const fighting = !!d.fighting;
    $('#combat-chips').hidden = !fighting;
    $('#chips').hidden = fighting;
    updateChipsFade($('#chips'));
    updateChipsFade($('#combat-chips'));
    if (!fighting) {
      lastPerforms = '';
      lastTabsKey = '';
      lastPerformData = [];
      return;
    }
    lastPerformData = arr(d.performs);
    renderCombatPerforms();
  }
  $('#perform-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-pcat]');
    if (!b) return;
    performCat = b.dataset.pcat;
    lastPerforms = '';
    renderCombatPerforms();
  });
  $('#perform-chips').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-pf]');
    if (b) send(`perform ${b.dataset.pf}`);
  });

  // 橫向快捷列隱藏了原生捲軸：用左右漸層遮罩提示還能往兩側滑動（fade-l／fade-r）。
  function updateChipsFade(el) {
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.classList.toggle('fade-l', max > 2 && el.scrollLeft > 2);
    el.classList.toggle('fade-r', max > 2 && el.scrollLeft < max - 2);
  }
  for (const el of [$('#chips'), $('#combat-chips')]) {
    if (!el) continue;
    el.addEventListener('scroll', () => updateChipsFade(el), { passive: true });
    if (typeof ResizeObserver === 'function') new ResizeObserver(() => updateChipsFade(el)).observe(el);
    else window.addEventListener('resize', () => updateChipsFade(el));
    updateChipsFade(el);
  }

  // ---------- 圖示 ----------
  // 48 格線、2px 圓頭線條，顏色繼承文字。key 對應背包的 icon 與房間動作
  const ICONS = {
    sword: 'M38 6L18 28M38 6l-2 9-15 16M13 25l11 11M17 31L8 40', blade: 'M40 8Q34 26 20 32l-5-5Q22 14 40 8ZM12 24l12 12M16 32l-8 8',
    whip: 'M8 40l9-9M14 28l6 6M19 29Q34 22 24 14T38 8', staff: 'M8 40L32 16M30 10l12-4-4 12-7 1ZM27 15l6 6M25 21q-4 0-6 4',
    unarmed: 'M12 22v-6q0-4 4-4t4 4v4-8q0-4 4-4t4 4v8-6q0-4 4-4t4 4v14q0 10-11 10T12 32ZM12 24h10', armor: 'M17 8l7 5 7-5 9 7-5 8-4-2v19H17V21l-4 2-5-8ZM24 13v27',
    boots: 'M16 8h13v18q0 4 6 5t6 5v4H14q0-10 2-14ZM14 34h27M16 14h13', pill: 'M19 10h10v6q8 4 8 13T24 41 11 38 11 29 19 16ZM17 10h14M18 28h12',
    food: 'M7 22h34q0 15-12 18H19Q7 37 7 22ZM16 15q-3-4 0-8M24 15q-3-4 0-8M32 15q-3-4 0-8',
    book: 'M12 8h22q3 0 3 3v29H15q-4 0-4-4V9ZM11 35q0-3 4-3h22M18 14v12', token: 'M16 7h16l4 6v22l-12 7-12-7V13ZM24 7V3M19 18h10M24 18v14M19 26h10',
    bag: 'M17 15q-9 9-9 17 0 9 9 9h14q9 0 9-9 0-8-9-17ZM17 15l-3-8h20l-3 8ZM15 15h18', water: 'M24 6Q11 22 11 30a13 12 0 0 0 26 0Q37 22 24 6ZM18 31q0 5 6 6',
    rest: 'M31 8A17 17 0 1 0 41 30 14 14 0 0 1 31 8Z', work: 'M10 40L30 18M22 10q12-4 18 10l-5 2q-4-8-13-12Z',
    portal: 'M6 14h22v16H6ZM28 20h7l6 6v4H28M6 30h36M14 36a4 4 0 1 0 .1 0ZM34 36a4 4 0 1 0 .1 0Z', shop: 'M8 18l4-10h24l4 10v2a5 5 0 0 1-10.6 2 5 5 0 0 1-10.8 0A5 5 0 0 1 8 20ZM11 25v15h26V25M20 40V31h8v9',
  };
  const ico = (k) => (ICONS[k] ? sv('svg', { class: 'ico', viewBox: '0 0 48 48', 'aria-hidden': 'true' }, sv('path', { d: ICONS[k] })) : null);

  // 這個版本的造型：star 星盤、luopan 羅盤（棋子、方向鍵中心、立體羅盤、沙盤共用；由 brand.js 替換）
  const ART = 'star';

  // ---------- 羅盤方向鍵 ----------
  // 側欄與手機底部各一個；格子只建一次，之後只改狀態，焦點才不會在走路時跳掉
  const PAD_DIRS = [['north', '北'], ['northeast', '東北'], ['east', '東'], ['southeast', '東南'], ['south', '南'], ['southwest', '西南'], ['west', '西'], ['northwest', '西北']];
  const EXTRA_DIRS = [['up', '上'], ['down', '下'], ['enter', '進'], ['out', '出']];
  const DIR_LABEL = Object.fromEntries([...PAD_DIRS, ...EXTRA_DIRS]);
  const padKeys = []; // { dir, el, wedge }
  function goDir(dir) {
    send(dir);
    if (isPhone()) setPanel(false);
  }
  function createPad(host, extraHost) {
    const at = (r, a) => `${(130 + r * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(130 - r * Math.cos(a * Math.PI / 180)).toFixed(1)}`;
    const svg = sv('svg', { class: 'pad', viewBox: '0 0 260 260', role: 'group', 'aria-label': '方向羅盤，可用方向鍵移動' },
      sv('circle', { class: 'pad-rim', cx: 130, cy: 130, r: 129 }));
    PAD_DIRS.forEach(([dir, label], i) => {
      const a = i * 45;
      const g = sv('g', { class: `pad-key${i % 2 ? ' dia' : ''}`, 'data-dir': dir, role: 'button', tabindex: -1, 'aria-disabled': 'true', onclick: () => g.classList.contains('on') && goDir(dir) },
        sv('title'),
        sv('path', { d: `M${at(121, a - 21.4)}A121 121 0 0 1 ${at(121, a + 21.4)}L${at(53, a + 21)}A53 53 0 0 0 ${at(53, a - 21)}Z` }),
        sv('text', { x: at(87, a).split(' ')[0], y: at(87, a).split(' ')[1] }, label));
      svg.append(g);
      padKeys.push({ dir, el: g, wedge: true });
    });
    svg.append(sv('g', { class: 'pad-look', role: 'button', tabindex: 0, 'aria-label': '看看四周', onclick: () => send('look') },
      sv('circle', { cx: 130, cy: 130, r: 46 }), ART === 'star'
        ? [sv('ellipse', { class: 'pad-orbit', cx: 130, cy: 130, rx: 37, ry: 14, transform: 'rotate(-24 130 130)' }), sv('path', { class: 'pad-star', d: 'M130 98l8 24 24 8-24 8-8 24-8-24-24-8 24-8Z' })]
        : [sv('path', { class: 'needle-n', d: 'M130 94l8 36h-16Z' }), sv('path', { class: 'needle-s', d: 'M130 166l8-36h-16Z' })]));
    svg.addEventListener('keydown', (e) => {
      const g = e.target.closest('[role="button"]');
      if (g && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        g.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        return;
      }
      const dir = { ArrowUp: 'north', ArrowDown: 'south', ArrowLeft: 'west', ArrowRight: 'east' }[e.key];
      if (!dir) return;
      e.preventDefault();
      if (S.room && arr(S.room.exits).includes(dir)) goDir(dir);
    });
    host.append(svg);
    for (const [dir, label] of EXTRA_DIRS) {
      const b = h('button', { type: 'button', class: 'extra-dir', 'data-dir': dir, hidden: true, onclick: () => goDir(dir) }, label);
      extraHost.append(b);
      padKeys.push({ dir, el: b, wedge: false });
    }
  }
  function updatePads() {
    const exits = new Set(arr(S.room?.exits));
    const danger = S.room?.danger || {};
    const to = Object.fromEntries(arr(S.here?.id === S.room?.id ? S.here?.exits : []).map((x) => [x.dir, x.name]));
    let lost = null;
    for (const { dir, el, wedge } of padKeys) {
      const on = exits.has(dir);
      // 出口通往危險區域：紅＝遠比你強、會主動追殺；橘＝比你強一些
      const lv = on ? danger[dir] : null;
      const tip = `往${DIR_LABEL[dir]}${to[dir] ? `：${to[dir]}` : ''}${lv === 'deadly' ? '（危險：那裡的敵人遠比你強，會主動追殺）' : lv === 'risky' ? '（小心：那裡的敵人比你強一些）' : ''}`;
      el.classList.toggle('on', on);
      el.classList.toggle('deadly', lv === 'deadly');
      el.classList.toggle('risky', lv === 'risky');
      el.setAttribute('aria-label', on ? tip : `往${DIR_LABEL[dir]}沒有路`);
      if (wedge) {
        if (!on && document.activeElement === el) lost = el.ownerSVGElement;
        el.setAttribute('aria-disabled', String(!on));
        el.setAttribute('tabindex', on ? '0' : '-1');
        setText(el.querySelector('title'), on ? tip : '');
      } else {
        el.hidden = !on;
        el.title = tip;
      }
    }
    // 剛走的方向在新房間沒有路：焦點移到羅盤中央，方向鍵還能繼續用
    lost?.querySelector('.pad-look')?.focus({ preventScroll: true });
  }

  // ---------- 房間卡 ----------
  const HERE_ACTS = {
    rest: ['休息', 'rest', 'rest'], work: ['打工', 'work', 'work'], fill: ['裝水', 'fill', 'water'],
    portal: ['星門', null, 'portal'],
  };
  const KIND_SR = { boss: '首領', beast: '野獸', foe: '敵人', folk: '', sim: '模擬玩家', player: '玩家' };
  let descOpen = store.get('desc') === '1';
  let hereRoom = null;

  function personMenu(anchor, p) {
    const k = p.key;
    if (p.kind === 'player' || p.kind === 'sim') return openPop(anchor, p.name, ACTIONS[p.kind](k), p.title);
    const can = new Set(arr(p.can));
    const hostile = p.kind === 'foe' || p.kind === 'beast' || p.kind === 'boss';
    const acts = [
      p.quest && [p.quest.label, p.quest.cmd],
      hostile && can.has('kill') && ['動手', `kill ${k}`],
      can.has('shop') && ['買賣', 'shop', 'tab'],
      can.has('talk') && ['打聽…', `ask ${k} about `, true],
      ['看', `look ${k}`],
      can.has('consider') && ['估量', `consider ${k}`],
      can.has('bai') && ['拜師', `bai ${k}`],
      can.has('learn') && ['學武功', 'skills', 'tab'],
      can.has('skills') && ['會什麼武功', `skills ${k}`],
      can.has('fight') && ['切磋', `fight ${k}`],
      !hostile && can.has('kill') && ['動手', `kill ${k}`, 'confirm'],
    ].filter(Boolean);
    openPop(anchor, p.count > 1 ? `${p.name} ×${p.count}` : p.name, acts, [p.title, p.level ? `${p.level} 級` : '', p.state].filter(Boolean).join('・'));
  }

  // 棋子的畫法在 piece.js
  function piece(glyph, kind) {
    const box = h('span', { class: 'glyph', 'aria-hidden': 'true' });
    box.innerHTML = window.FSS_PIECE ? window.FSS_PIECE.draw(glyph, kind, ART) : esc(glyph);
    return box;
  }

  function personChip(p) {
    return h('button', { type: 'button', class: `who-chip k-${p.kind}`, 'data-fk': `p:${p.key}`, 'aria-haspopup': 'menu', onclick: (e) => personMenu(e.currentTarget, p) },
      piece(p.glyph, p.kind),
      h('span', { class: 'who-text' },
        h('span', { class: `who-n${p.diff ? ` c-${p.diff}` : ''}` }, p.name, p.count > 1 ? ` ×${p.count}` : ''),
        h('small', null, KIND_SR[p.kind] ? h('span', { class: 'sr-only' }, KIND_SR[p.kind]) : null, [p.level ? `${p.level} 級` : '', p.state].filter(Boolean).join('・') || p.title || '\u00a0')),
      p.mark ? h('b', { class: 'mark', 'aria-label': p.mark.includes('?') ? '任務要找這個人' : '有事相求' }, p.mark.includes('?') ? '?' : '!') : null);
  }

  // ---------- 戰況 ----------
  // 戰鬥中房間卡換成對戰場：我方在左、敵方在右。棋子的元素一直沿用，動畫才不會被重畫打斷
  const arena = $('#arena');
  const units = new Map(); // key → { el, … }
  const LUNGE = 260;
  let arenaOff = 0;
  const big = (n) => (n >= 1e8 ? `${(n / 1e8).toFixed(1)} 億` : n >= 1e5 ? `${(n / 1e4).toFixed(1)} 萬` : String(n));

  function unitEl(u, side) {
    const R = sv('svg', { class: 'ch-ring', viewBox: '0 0 120 120', 'aria-hidden': 'true' }, sv('circle', { class: 'ch-bg', cx: 60, cy: 60, r: 54, pathLength: 100 }), sv('circle', { class: 'ch-on', cx: 60, cy: 60, r: 54, pathLength: 100 }));
    const body = h('span', { class: 'u-body' }, piece(u.glyph, u.kind), h('span', { class: 'u-guard', 'aria-hidden': 'true' }, '守'));
    const fill = h('i', { class: 'fill' });
    const el = h('button', { type: 'button', class: `unit s-${side} k-${u.kind}`, onclick: () => {
      const p = arr(S.here?.people).find((x) => x.key === u.key);
      if (p) personMenu(el, p);
      else if (u.kind === 'me') openPop(el, u.name, [['狀態', 'score']]);
    } }, h('span', { class: 'u-stand' }, body), h('span', { class: 'u-plate', 'aria-hidden': 'true' }, h('b', { class: 'u-name' }), h('span', { class: 'u-bar' }, fill), h('small', { class: 'u-note' })));
    return { el, body, fill, ring: R, stand: el.firstChild, side, ringId: '' };
  }

  function drawUnit(x, u, lead) {
    const pc = u.hp <= 0 ? 0 : Math.max(1, Math.round((u.hp / Math.max(1, u.maxHp)) * 100));
    const c = u.charging;
    x.el.classList.toggle('lead', lead);
    x.el.classList.toggle('guard', !!u.guard);
    x.el.classList.toggle('down', !!u.down);
    x.el.classList.toggle('charging', !!c);
    const rank = u.rank === 'boss' ? '《首領》' : u.rank === 'elite' ? '《菁英》' : '';
    setText(x.el.querySelector('.u-name'), u.kind === 'me' ? '你' : u.name);
    setFill(x.fill, pc, 100);
    const note = c ? `蓄力：${c.name}` : u.down ? '昏迷' : u.busy ? '動彈不得' : u.guard ? '防禦中' : `${pc}%`;
    setText(x.el.querySelector('.u-note'), note);
    x.el.setAttribute('aria-label', `${rank}${u.kind === 'me' ? '你' : u.name}，氣血 ${pc}%${note.endsWith('%') ? '' : `，${note}`}`);
    // 蓄力環：走完就是出手。伺服器給剩餘毫秒，已走的部分用負延遲補上；同一次蓄力不重來
    const id = c ? c.id : '';
    if (id !== x.ringId) {
      x.ringId = id;
      x.ring.remove();
      if (c) {
        const held = c.left === null;
        x.ring.classList.toggle('held', held);
        x.ring.dataset.k = `${u.key}:${id}`;
        x.ring.dataset.left = held ? '' : c.left;
        x.ring.style.setProperty('--ring', `${held ? 2000 : c.total}ms`);
        x.ring.style.setProperty('--ring-skip', `${held ? -1000 : c.left - c.total}ms`);
        x.stand.append(x.ring);
      }
    }
  }

  const go = (el, frames, duration) => (CALM.matches || !el.animate ? null : el.animate(frames, { duration, easing: 'ease-out' }));
  function playFx(f) {
    const a = units.get(f.from);
    const t = units.get(f.to);
    if (!t) return;
    const dir = t.side === 'foe' ? 1 : -1; // 往外退的方向
    if (a && a !== t && f.kind !== 'down') go(a.body, [{ transform: 'none' }, { transform: `translate(${dir * 34}%,-14%) rotate(${dir * 8}deg)`, offset: 0.4 }, { transform: 'none' }], LUNGE);
    if (f.kind === 'down') {
      t.dying = true;
      t.el.classList.add('out');
      return;
    }
    if (f.kind === 'hit') go(t.body, [{ transform: 'none' }, { transform: `translateX(${dir * (f.guard ? 5 : 16)}%) rotate(${dir * (f.guard ? 1 : 7)}deg)`, offset: 0.35 }, { transform: `translateX(${dir * -5}%)`, offset: 0.7 }, { transform: 'none' }], 340);
    if (f.kind === 'dodge') go(t.body, [{ transform: 'none' }, { transform: `translate(${dir * 24}%,10%)`, offset: 0.4 }, { transform: 'none' }], 340);
    const word = f.kind === 'dodge' ? '閃' : f.kind === 'parry' ? '架' : f.kind === 'heal' ? `+${big(f.dmg)}` : `${f.guard ? '擋 ' : ''}${big(f.dmg)}`;
    const n = h('b', { class: `u-dmg ${f.kind}${f.crit ? ' crit' : ''}${f.guard ? ' guarded' : ''}`, 'aria-hidden': 'true' }, word);
    // 同一個人連續挨打：數字左右錯開
    n.style.setProperty('--hit-x', `${((t.nth = ((t.nth || 0) + 1) % 3) - 1) * 34}%`);
    t.stand.append(n);
    go(n, [{ opacity: 0, transform: 'translateY(30%) scale(.7)' }, { opacity: 1, transform: 'translateY(0) scale(1.1)', offset: 0.12 }, { opacity: 1, transform: 'translateY(-30%)', offset: 0.6 }, { opacity: 0, transform: 'translateY(-80%)' }], 950);
    setTimeout(() => n.remove(), 930);
  }

  function setArena(on) {
    if (arena.hidden !== on) return;
    const stick = nearBottom();
    arena.hidden = !on;
    document.body.classList.toggle('duel', on);
    if (!on) {
      for (const x of units.values()) x.el.remove();
      units.clear();
    }
    renderScene();
    if (stick) toBottom();
  }

  function onBattle(d) {
    clearTimeout(arenaOff);
    if (S.sr || !d) return setArena(false);
    if (!d.over) {
      setArena(true);
      // 窄畫面或人多時：主將照常，其他人縮成小棋格（點了看名字）；放不下的只報人數
      const narrow = arena.clientWidth < 700;
      const pals = arr(d.allies).slice(0, narrow ? 2 : 6);
      const foes = arr(d.foes).slice(0, !narrow ? 8 : arena.clientWidth <= 520 && pals.length ? 5 : 7);
      arena.classList.toggle('crowd', narrow || foes.length + pals.length > 5);
      const rows = [[d.me, 'ally', true], ...pals.map((u) => [u, 'ally', false]), ...foes.map((u, i) => [u, 'foe', i === 0])];
      const live = new Set(rows.map(([u]) => u.key));
      for (const [u, side, lead] of rows) {
        let x = units.get(u.key);
        if (!x || x.side !== side) {
          x?.el.remove();
          x = unitEl(u, side);
          units.set(u.key, x);
        }
        drawUnit(x, u, lead);
      }
      // 倒下的先演完再收走；走掉的直接收走。順序有變才搬動元素
      for (const [k, x] of units) {
        if (live.has(k)) continue;
        x.gone = true;
        setTimeout(() => { if (units.get(k) === x && x.gone) { units.delete(k); x.el.remove(); } }, arr(d.fx).some((f) => f.kind === 'down' && f.to === k) ? 800 : 0);
      }
      for (const u of live) units.get(u).gone = false;
      for (const side of ['ally', 'foe']) {
        const camp = $(`#camp-${side}`);
        const order = rows.filter((r) => r[1] === side).map(([u]) => units.get(u.key).el);
        let at = camp.firstChild;
        for (const el of order) {
          while (at && !order.includes(at)) at = at.nextSibling;
          if (at === el) at = at.nextSibling;
          else camp.insertBefore(el, at);
        }
      }
      const rest = d.more + arr(d.foes).length - foes.length;
      arena.dataset.more = rest ? `還有 ${rest} 個敵人` : '';
      const threat = arr(d.foes).some((u) => u.charging);
      $('#btn-defend').classList.toggle('urge', threat && !d.me.guard);
    } else {
      $('#btn-defend').classList.remove('urge');
      for (const x of units.values()) { x.ring.remove(); x.ringId = ''; }
      // 留一點時間看清楚最後一擊
      arenaOff = setTimeout(() => setArena(false), units.size ? 1300 : 0);
    }
    // 蓄力的那一擊最先演，和環走完的時刻對齊；其他依序錯開，全部在 1 秒內演完
    const fx = arr(d.fx).filter((f) => units.has(f.to)).sort((a, b) => (b.special ? 1 : 0) - (a.special ? 1 : 0));
    const gap = Math.min(150, 900 / Math.max(1, fx.length));
    fx.forEach((f, i) => (i ? setTimeout(() => playFx(f), i * gap) : playFx(f)));
    return undefined;
  }

  // ---------- 時刻 ----------
  // 登入、突破、令牌合一：最多 1.6 秒，點一下或按任何鍵就跳過；圖在 compass.js
  const COMP = window.FSS_COMPASS || null;
  const cssVar = (k) => getComputedStyle(document.documentElement).getPropertyValue(`--${k}`).trim();
  const moBox = $('#moment');
  const moQueue = [];
  let moTimer = 0;
  let moOn = false;
  function moment(m) {
    if (!COMP || S.sr || document.hidden) return;
    moQueue.push(m);
    if (!moOn) nextMoment();
  }
  function nextMoment() {
    clearTimeout(moTimer);
    const m = moQueue.shift();
    moOn = !!m;
    moBox.hidden = !m;
    moBox.replaceChildren(); // 收起時連元素一起移除，不留動畫
    if (!m) return;
    const ms = m.ms || 1600;
    const art = h('div', { class: 'mo-art' });
    moBox.className = `moment ${m.kind}`;
    moBox.style.setProperty('--mo', `${ms}ms`);
    moBox.append(art, h('p', { class: 'mo-t' }, m.title), m.sub ? h('p', { class: 'mo-s' }, m.sub) : null);
    if (m.kind === 'login') {
      const c = COMP.build(art, { art: ART, get: cssVar });
      c.needle(-140);
      // 先平放，下一個畫格才立起來，過場才會動；減少動態時直接是立好的樣子
      const up = () => {
        c.tilt(54, -26);
        c.needle(0);
      };
      if (CALM.matches) up();
      else requestAnimationFrame(() => requestAnimationFrame(up));
    } else if (m.kind === 'realm') art.innerHTML = COMP.realm(window.FSS_PIECE ? window.FSS_PIECE.draw(m.glyph, 'me', ART).replace(/<\/?svg[^>]*>/g, '') : '', m.tier, cssVar, ART);
    else art.innerHTML = COMP.token(cssVar, ART);
    moTimer = setTimeout(nextMoment, ms);
  }
  moBox.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    nextMoment();
  });
  window.addEventListener('keydown', () => moOn && nextMoment(), true); // 不攔截按鍵，照樣打進輸入框
  function onMoment(d) {
    if (d.kind === 'realm') moment({ kind: 'realm', title: d.name, sub: '突破境界', tier: d.tier, glyph: d.glyph });
    else if (d.kind === 'token') moment({ kind: 'token', title: d.name, sub: '兩半合一' });
  }

  // ---------- 選世界的羅盤 ----------
  const FIT_TEXT = { ok: '適合你', hard: '偏難', easy: '已超過', danger: '危險' };
  const wBox = $('#worlds');
  const W = { list: [], i: 0, warn: null, dial: null, level: 0 };
  function pickWorld(i) {
    W.i = i;
    W.dial?.to(i);
    [...$('#worlds-list').children].forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    const x = W.list[i];
    const warned = W.warn === x.key;
    $('#worlds-say').className = `worlds-say ${x.fit}`;
    setText($('#worlds-say'), warned ? `${x.name}建議 ${x.levels} 級，你 ${W.level} 級，裡面隨便一個敵人都能要你的命。確定要去嗎？` : `${x.name}：建議 ${x.levels} 級，你 ${W.level} 級，${FIT_TEXT[x.fit]}。`);
    setText($('#worlds-ok'), warned ? '還是要去' : '前往');
  }
  function onWorlds(d) {
    const open = wBox.open;
    // 打指令前往時的警告寫在文字紀錄裡；對話框沒開就不要跳出來
    if (S.sr || !wBox.showModal || !arr(d.list).length || (d.warn && !open)) return;
    W.list = d.list;
    W.warn = d.warn;
    W.level = d.level;
    if (open) return pickWorld(Math.max(0, W.list.findIndex((x) => x.key === d.warn)));
    $('#worlds-list').replaceChildren(...W.list.map((x, i) => h('button', { type: 'button', class: x.fit, 'aria-pressed': 'false', onclick: () => pickWorld(i) }, h('b', null, x.name), h('small', null, `${x.levels} 級・${FIT_TEXT[x.fit]}`))));
    closePop();
    wBox.showModal();
    const box = $('#worlds-dial');
    box.replaceChildren();
    W.dial = COMP ? COMP.build(box, { art: ART, worlds: W.list.map((x) => x.name), get: cssVar }) : null;
    W.dial?.tilt(42, 0);
    const best = ['ok', 'hard', 'easy', 'danger'].map((f) => W.list.findIndex((x) => x.fit === f)).find((i) => i >= 0);
    pickWorld(best ?? 0);
    $('#worlds-list').children[W.i]?.focus({ preventScroll: true });
    return undefined;
  }
  $('#worlds-ok').addEventListener('click', () => send(`portal ${W.list[W.i].key}`));
  $('#worlds-close').addEventListener('click', () => wBox.close());
  wBox.addEventListener('click', (e) => e.target === wBox && wBox.close()); // 點外面
  wBox.addEventListener('close', () => {
    $('#worlds-dial').replaceChildren();
    W.dial = null;
  });

  // ---------- 房景 ----------
  // 畫法在 scene.js；這裡管什麼時候畫、畫多細。等級：2 分層視差、1 精簡、0 關閉
  const HOVER = window.matchMedia('(hover: hover) and (pointer: fine)');
  const CALM = window.matchMedia('(prefers-reduced-motion: reduce)');
  let sceneSet = store.get('scene') || 'auto'; // auto | lite | off
  let sceneLite = !!navigator.connection?.saveData;
  let sceneKey = '';
  let slow = 0;
  const sceneOff = () => !window.FSS_SCENE || sceneSet === 'off' || S.sr;
  function renderScene() {
    const box = $('#here-scene');
    const d = S.here;
    const off = sceneOff() || !d?.scene;
    box.hidden = off;
    $('#here').classList.toggle('pic', !off);
    if (off) {
      sceneKey = '';
      box.replaceChildren();
      return;
    }
    // 沒有顯示（鍵盤升起、手機戰鬥中）就先不畫，顯示時再補
    const w = box.clientWidth;
    const ht = box.clientHeight;
    if (!w || !ht) return;
    const lite = sceneSet === 'lite' || sceneLite;
    const wide = w / ht > 2.7;
    const deep = !lite && HOVER.matches && !CALM.matches;
    const spec = { ...d.scene, hour: d.hour, weather: d.weather, seed: d.id, lite };
    const key = JSON.stringify([spec, wide, deep]);
    if (key === sceneKey) return;
    sceneKey = key;
    const el = h('div', { class: 'sc' });
    el.innerHTML = window.FSS_SCENE[deep ? 'deep' : 'flat'](spec, wide);
    const old = [...box.children];
    box.append(el);
    // 新景淡入蓋住舊景，再移除舊的
    if (old.length && !CALM.matches) {
      el.classList.add('in');
      setTimeout(() => old.forEach((x) => x.remove()), 240);
    } else old.forEach((x) => x.remove());
    if (sceneSet === 'auto') watchFrames();
  }
  // 換景後量 0.4 秒的畫格；連續三次平均低於 30 格就自動換精簡，還是慢就關掉
  function watchFrames() {
    const t0 = performance.now();
    let n = 0;
    const tick = (t) => {
      n++;
      if (t - t0 < 400) return requestAnimationFrame(tick);
      if (document.hidden) return undefined;
      slow = (t - t0) / n > 33.4 ? slow + 1 : 0;
      if (slow < 3) return undefined;
      slow = 0;
      if (!sceneLite) sceneLite = true;
      else setScene('off');
      sceneKey = '';
      return renderScene();
    };
    requestAnimationFrame(tick);
  }
  function setScene(v) {
    sceneSet = v;
    store.set('scene', v);
    sceneKey = '';
    renderScene();
  }
  $('#here').addEventListener('pointermove', (e) => {
    if (!HOVER.matches || CALM.matches) return;
    const r = $('#here').getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    for (const l of document.querySelectorAll('#here-scene .sl')) l.style.transform = `translate3d(${(-x * l.dataset.d * 22).toFixed(1)}px,0,0)`;
  });
  if (window.ResizeObserver) new ResizeObserver(() => renderScene()).observe($('#here-scene'));

  function renderHere() {
    const d = S.here;
    $('#here').hidden = !d;
    if (!d) return;
    renderScene();
    const box = $('#here-body');
    if (d.id !== hereRoom) {
      hereRoom = d.id;
      box.scrollTop = 0;
    }
    const acts = arr(d.can).map((c) => {
      const def = HERE_ACTS[c];
      if (!def) return null;
      const cmd = c === 'portal' ? (S.room?.area === 'gate' ? 'portal' : 'portal home') : def[1];
      const cost = c === 'rest' ? (d.restCost ? `（${d.restCost}）` : '') : '';
      return h('button', { type: 'button', class: 'act', 'data-fk': `h:${c}`, onclick: () => send(cmd) }, ico(def[2]), `${def[0]}${cost}`);
    });
    if (S.shop) acts.push(h('button', { type: 'button', class: 'act', 'data-fk': 'h:shop', onclick: () => openTab('shop') }, ico('shop'), '買賣'));
    const things = arr(d.things).map((t) => h('button', {
      type: 'button', class: `thing q-${qual(t.quality)}`, 'data-fk': `t:${t.key}`, 'aria-haspopup': 'menu',
      onclick: (e) => openPop(e.currentTarget, t.name, t.fixed ? [['看', `look ${t.key}`]] : ACTIONS[t.kind](t.key)),
    }, h('span', { class: 'name' }, t.name, t.count > 1 ? ` ×${t.count}` : '')));
    const exits = arr(d.exits).map((x) => h('button', {
      type: 'button', class: `exit${x.danger ? ` ${x.danger}` : ''}`, 'data-fk': `x:${x.dir}`, onclick: () => goDir(x.dir),
      'aria-label': `往${DIR_LABEL[x.dir] || x.dir}到${x.name}${x.danger ? `，危險，約 ${x.level} 級` : ''}`,
    }, h('b', null, DIR_LABEL[x.dir] || x.dir), ` ${x.name}`, x.danger ? h('small', null, ` ${x.level} 級`) : null));
    rerender(box, [
      h('div', { class: 'here-head' },
        h('h2', { class: 'here-name' }, d.name),
        h('p', { class: 'here-meta' }, [d.zone, d.when, ...arr(d.tags)].filter(Boolean).join('・')),
        h('button', { type: 'button', class: 'here-more', 'data-fk': 'more', 'aria-label': descOpen ? '收起描述' : '看完整描述', 'aria-expanded': String(descOpen), onclick: () => { descOpen = !descOpen; store.set('desc', descOpen ? '1' : '0'); renderHere(); } }, descOpen ? '收起' : '全文')),
      h('p', { class: `here-desc${descOpen ? ' open' : ''}` }, d.desc),
      h('div', { class: 'here-row' }, arr(d.people).map(personChip), acts, things),
      h('div', { class: 'here-exits', role: 'group', 'aria-label': '出口' }, exits.length ? exits : h('span', { class: 'note' }, '這裡沒有明顯的出路。')),
    ]);
    const p = box.querySelector('.here-desc');
    box.querySelector('.here-more').hidden = !descOpen && p.scrollHeight <= p.clientHeight + 2;
  }

  function onHere(d) {
    const stick = nearBottom();
    S.here = d;
    renderHere();
    if (iso() && M.data && tabShown('map') && isNight() !== isoNight) mapView(); // 天黑、天亮
    updatePads();
    if (stick) toBottom();
  }

  function onRoom(d) {
    S.room = d;
    updateCtxChip();
    updatePads();
    const id = d.id != null ? String(d.id) : null;
    if (id !== S.roomId) {
      S.roomId = id;
      if (wBox.open) wBox.close(); // 出發了
      mapOnMove();
    }
  }

  // 剛登入：補要一次目前分頁的資料
  function markReady() {
    if (S.ready) return;
    S.ready = true;
    if (DATA_TABS.has(curTab) && panelVisible()) requestData(curTab);
    cardMode();
    sendQuiet('ui here');
  }
  // 畫面上有房間卡，走路時文字紀錄就不必重印整段描述；報讀模式要靠文字紀錄朗讀，維持完整
  const cardMode = () => sendQuiet(`ui card ${S.sr ? 'off' : 'on'}`);

  function onData(t, d) {
    if (t === 'vitals') {
      markReady();
      onVitals(d);
    } else if (t === 'room') {
      markReady();
      onRoom(d);
    } else if (t === 'inv') {
      markReady();
      S.inv = d || null;
      paint('inv');
      if (S.shop) paint('shop');
    } else if (t === 'skills') {
      markReady();
      S.skills = d || null;
      paint('skills');
    } else if (t === 'quest') {
      markReady();
      S.quest = d || null;
      paint('quest');
    } else if (t === 'sects') {
      markReady();
      S.sects = d || null;
      paint('sects');
    } else if (t === 'shop') onShop(d || null);
    else if (t === 'map') {
      markReady();
      setMap(d || null);
    } else if (t === 'here') {
      markReady();
      onHere(d || null);
    } else if (t === 'battle') {
      markReady();
      onBattle(d || null);
    } else if (t === 'moment') onMoment(d || {});
    else if (t === 'worlds') {
      markReady();
      onWorlds(d || {});
    } else if (t === 'mode') onMode(d || {});
  }

  function onMessage(m) {
    if (!m) return;
    if (m.t === 'out') return print(m.text);
    if (m.t === 'echo') {
      passwordMode = !m.on;
      input.type = passwordMode ? 'password' : 'text';
      return;
    }
    // 面板畫壞了也不要影響文字輸出
    try {
      onData(m.t, m.d);
    } catch (err) {
      console.error('[fss-mud] 處理資料失敗', m.t, err);
    }
  }

  function setConn(on, text) {
    $('#conn').classList.toggle('on', on);
    $('#conn-text').textContent = text;
    $('#conn').title = text;
  }

  // 一般送出：指令會印在輸出區，讓玩家知道發生了什麼
  function send(text) {
    if (!transport) return connect();
    if (passwordMode) print('\n');
    else print(`${text}\n`, 'echo');
    transport.send(text);
    wantBottom = true;
  }

  // 隱藏請求（例如 ui inv）：不印出來；還沒登入或正在輸入密碼時不送，免得被當成名字或密碼
  function sendQuiet(text) {
    if (!transport || !S.ready || passwordMode) return false;
    transport.send(text);
    return true;
  }
  // 同一個分頁短時間內只要一次（例如拉起面板後又點了同一個分頁）
  let lastReq = '';
  let lastReqAt = 0;
  function requestData(t) {
    const now = Date.now();
    if (t === lastReq && now - lastReqAt < 800) return false;
    if (!sendQuiet(`ui ${t}`)) return false;
    lastReq = t;
    lastReqAt = now;
    return true;
  }

  // 面板按鈕送出的動作：照常印出；走路類（travel）在手機上順便收起面板
  function act(cmd, walk) {
    send(cmd);
    if (walk && isPhone()) setPanel(false);
  }

  // 依輸出區寬度估算一行能放幾個半形字，回報給伺服器（小地圖會跟著縮放）
  function reportCols() {
    const probe = document.createElement('span');
    probe.textContent = 'MMMMMMMMMM';
    probe.style.visibility = 'hidden';
    out.appendChild(probe);
    const cw = probe.getBoundingClientRect().width / 10 || 8;
    probe.remove();
    const style = getComputedStyle(out);
    const inner = out.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const cols = Math.max(20, Math.floor(inner / cw));
    transport?.resize?.(cols);
  }

  function connectWs() {
    const proto = location.protocol === 'https:' ? 'wss' : 'ws';
    const ws = new WebSocket(`${proto}://${location.host}/ws`);
    setConn(false, '連線中…');
    ws.onopen = () => {
      setConn(true, '已連線');
      reportCols();
    };
    ws.onmessage = (e) => {
      let m;
      try {
        m = JSON.parse(e.data);
      } catch {
        return print(String(e.data));
      }
      onMessage(m);
    };
    ws.onclose = () => {
      setConn(false, '連線中斷');
      print('\n{HIR}── 與伺服器的連線中斷了。按送出重新連線。──{NOR}\n');
      transport = null;
      S.ready = false;
    };
    transport = {
      send: (t) => ws.readyState === 1 && ws.send(JSON.stringify({ t: 'cmd', text: t })),
      resize: (cols) => ws.readyState === 1 && ws.send(JSON.stringify({ t: 'naws', cols })),
    };
  }

  function connect() {
    S.ready = false;
    if (window.FSS_LOCAL) {
      transport = window.FSS_LOCAL.connect(onMessage);
      setConn(true, '單機模式');
      reportCols();
    } else connectWs();
  }

  // ---------- 面板（手機上從下方拉起）----------
  const panelVisible = () => !isPhone() || side.classList.contains('open');
  function setPanel(open) {
    const was = side.classList.contains('open');
    side.classList.toggle('open', open);
    scrim.hidden = !open;
    document.querySelectorAll('.panel-btn').forEach((b) => b.setAttribute('aria-expanded', String(open)));
    if (!open) {
      feed.hidden = true;
      feedLines = [];
    }
    if (open && !was) paintDirty();
    if (open && !was && curTab === 'map') requestAnimationFrame(mapFit);
  }
  document.querySelectorAll('.panel-btn').forEach((b) => b.addEventListener('click', () => {
    const open = !side.classList.contains('open');
    setPanel(open);
    if (open && DATA_TABS.has(curTab)) requestData(curTab);
  }));
  scrim.addEventListener('click', () => setPanel(false));
  $('#side-close').addEventListener('click', () => setPanel(false));
  side.addEventListener('scroll', () => {
    if (!pop.hidden) closePop();
  }, { passive: true });

  // ---------- 分頁 ----------
  const TABS = ['status', 'inv', 'skills', 'quest', 'sects', 'shop', 'map'];
  const DATA_TABS = new Set(['inv', 'skills', 'quest', 'sects', 'shop', 'map']);
  const tabBtn = (t) => document.getElementById(`tab-${t}`);
  const tabPanel = (t) => document.getElementById(`tp-${t}`);
  const tabShown = (t) => curTab === t && panelVisible();
  function paint(t) {
    if (!tabShown(t)) {
      dirty.add(t);
      return;
    }
    dirty.delete(t);
    if (t === 'inv') renderInv();
    else if (t === 'skills') renderSkills();
    else if (t === 'quest') renderQuest();
    else if (t === 'sects') renderSects();
    else if (t === 'shop') renderShop();
    else if (t === 'map') {
      mapRender();
      mapFit();
    }
  }
  function paintDirty() {
    if (dirty.has(curTab)) paint(curTab);
  }
  let curTab = store.get('tab');
  if (!TABS.includes(curTab) || curTab === 'shop') curTab = statusIsTab() ? 'status' : 'inv';
  let lastDataTab = DATA_TABS.has(curTab) ? curTab : 'inv';

  function applyTabs() {
    const st = statusIsTab();
    if (curTab === 'status' && !st) curTab = lastDataTab === 'shop' && !S.shop ? 'inv' : lastDataTab;
    for (const t of TABS) {
      const sel = t === curTab;
      const b = tabBtn(t);
      b.setAttribute('aria-selected', String(sel));
      b.tabIndex = sel ? 0 : -1;
      // 寬螢幕的狀態區一直顯示，不算分頁
      tabPanel(t).hidden = t === 'status' ? st && !sel : !sel;
    }
    // 寬螢幕的狀態區不是分頁，對螢幕閱讀器報成一般區塊
    const sp = tabPanel('status');
    sp.setAttribute('role', st ? 'tabpanel' : 'region');
    if (st) {
      sp.setAttribute('aria-labelledby', 'tab-status');
      sp.removeAttribute('aria-label');
    } else {
      sp.removeAttribute('aria-labelledby');
      sp.setAttribute('aria-label', '角色狀態');
    }
    // 商店分頁只在有商人時出現；正在看的時候商人不見了，保留到切走為止（顯示「這裡沒有商人」）
    tabBtn('shop').hidden = !S.shop && curTab !== 'shop';
  }

  function selectTab(t, focus) {
    if (!TABS.includes(t) || (t === 'status' && !statusIsTab())) return;
    closePop();
    curTab = t;
    if (DATA_TABS.has(t)) lastDataTab = t;
    store.set('tab', t);
    tabBtn(t).classList.remove('ping');
    applyTabs();
    paintDirty();
    if (focus) tabBtn(t).focus();
    revealPanel(t);
    if (t === 'map') requestAnimationFrame(mapFit);
    // 切到某分頁時請伺服器重送一次（隱藏指令，不印出）
    if (DATA_TABS.has(t) && panelVisible()) requestData(t);
  }

  // 側欄上方的狀態區很高：選了分頁卻看不到內容時，把側欄往下捲到至少露出一段內容
  function revealPanel(t) {
    if (isPhone() || t === 'status') return;
    const top = tabPanel(t).getBoundingClientRect().top - side.getBoundingClientRect().top;
    const want = side.clientHeight - Math.min(320, side.clientHeight * 0.55);
    if (top > want) side.scrollTop += top - want;
  }

  // 快捷列的「背包」「地圖」等：手機上拉起面板並切到那個分頁
  function openTab(t) {
    if (isPhone() && !side.classList.contains('open')) setPanel(true);
    selectTab(t);
  }

  $('#tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[role="tab"]');
    if (b) selectTab(b.dataset.tab);
  });
  $('#tabs').addEventListener('keydown', (e) => {
    const vis = TABS.filter((t) => !tabBtn(t).hidden && tabBtn(t).getClientRects().length > 0);
    let i = vis.indexOf(curTab);
    if (e.key === 'ArrowRight') i = (i + 1) % vis.length;
    else if (e.key === 'ArrowLeft') i = (i - 1 + vis.length) % vis.length;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = vis.length - 1;
    else return;
    e.preventDefault();
    selectTab(vis[i], true);
  });
  // ---------- 主快捷列：情境按鈕與「更多」 ----------
  // 情境優先序：魂魄 → 商店 → 受傷又能休息 → 一般（看）
  function updateCtxChip() {
    const b = $('#chip-ctx');
    if (!b) return;
    const v = S.vitals || {};
    const room = S.room || {};
    const can = arr(room.can);
    const exits = arr(room.exits);
    const hurt = v.maxHp && v.hp < v.maxHp * 0.7;
    const [text, cmd, tab] = v.ghost ? ['復生', exits.includes('north') ? 'north' : 'out']
      : S.shop ? ['商店', '', 'shop']
        : hurt && can.includes('rest') ? ['休息', 'rest']
          : ['看', 'look'];
    setText(b, text);
    b.dataset.cmd = cmd;
    b.dataset.ctxTab = tab || '';
  }

  const MORE = [
    ['下一步', 'next'], ['攻略', 'guide'], ['練功清單', 'hunt'], ['補給', 'supply'],
    ['背包', 'inv', 'tab'], ['武功', 'skills', 'tab'], ['任務清單', 'quest', 'tab'], ['師門', 'sects', 'tab'], ['地圖', 'map', 'tab'],
    ['狀態', 'score'], ['撿全部', 'get all'], ['地標導航', 'travel'], ['回城', 'recall'],
    ['打坐…', 'dazuo ', true], ['說…', 'say ', true], ['閒聊…', 'chat ', true], ['系統', 'features'], ['說明', 'help'],
  ];
  $('#chip-more')?.addEventListener('click', (e) => {
    if (!pop.hidden) return closePop();
    const can = arr(S.room?.can);
    const here = [can.includes('rest') && ['休息', 'rest'], can.includes('work') && ['打工', 'work'], can.includes('fill') && ['裝水', 'fill'], can.includes('portal') && ['星門', S.room?.area === 'gate' ? 'portal' : 'portal home']].filter(Boolean);
    const pic = window.FSS_SCENE ? [sceneSet === 'off' ? ['房景：開', () => setScene('auto')] : sceneSet === 'lite' ? ['房景：關', () => setScene('off')] : ['房景：精簡', () => setScene('lite')]] : [];
    openPop(e.currentTarget, '更多指令', [...here, ...MORE, ...pic]);
  });
  $('#chip-ctx')?.addEventListener('click', () => {
    const b = $('#chip-ctx');
    if (b.dataset.ctxTab) openTab(b.dataset.ctxTab);
    else send(b.dataset.cmd);
  });
  document.querySelectorAll('.chips [data-tab]').forEach((b) => b.addEventListener('click', () => openTab(b.dataset.tab)));

  // 重畫分頁內容；焦點原本在裡面的話，畫完放回同一個按鈕（伺服器在每個動作後都會推新資料）
  function rerender(box, nodes) {
    const a = document.activeElement;
    const fk = a && a !== document.body && box.contains(a) ? a.getAttribute('data-fk') : null;
    const had = a && a !== document.body && box.contains(a);
    box.replaceChildren(...nodes.flat(Infinity).filter((n) => n != null && n !== false));
    if (!had) return;
    const el = fk ? [...box.querySelectorAll('[data-fk]')].find((x) => x.getAttribute('data-fk') === fk) : null;
    if (el && !el.disabled) el.focus({ preventScroll: true });
    // 從房間卡走到下一間房：焦點留在卡片的第一個出口
    else if (box.id === 'here-body') box.querySelector('.exit')?.focus({ preventScroll: true });
    else if (box.id && box.id.startsWith('tp-')) tabBtn(box.id.slice(3))?.focus({ preventScroll: true });
  }

  // 停用的按鈕旁邊加一行說明
  let noteSeq = 0;
  function noted(btn, text) {
    if (!text) return [btn];
    const id = `note-${++noteSeq}`;
    btn.setAttribute('aria-describedby', id);
    return [btn, h('p', { class: 'note', id }, text)];
  }

  // ---------- 點選人物、物品時的動作選單 ----------
  const ACTIONS = {
    npc: (k) => [['看', `look ${k}`], ['打聽…', `ask ${k} about `, true], ['估量', `consider ${k}`], ['切磋', `fight ${k}`], ['殺', `kill ${k}`], ['拜師', `bai ${k}`], ['學…', `learn ${k} `, true], ['武功', `skills ${k}`]],
    sim: (k) => [['看', `look ${k}`], ['完整狀態', `inspect ${k}`], ['結盟討伐…', `ally ${k} `, true], ['估量', `consider ${k}`], ['切磋', `fight ${k}`], ['殺', `kill ${k}`]],
    player: (k) => [['看', `look ${k}`], ['私聊…', `tell ${k} `, true], ['給星團幣…', `give ${k} 100 星團幣`, true], ['切磋', `fight ${k}`], ['結拜', `swear ${k}`]],
    item: (k) => [['看', `look ${k}`], ['撿起', `get ${k}`]],
    corpse: (k) => [['看', `look ${k}`], ['拿全部', `get all from ${k}`]],
  };

  function closePop() {
    pop.hidden = true;
  }

  // actions：[文字, 指令, 模式]。模式 true＝填進輸入框；'walk'＝送出後收起手機面板；'confirm'＝先問一次；'cancel'＝只關選單
  function openPop(anchor, title, actions, sub) {
    const kids = [h('div', { class: 'pop-title' }, title)];
    if (sub) kids.push(h('div', { class: 'pop-sub' }, sub));
    if (!actions.length) kids.push(h('div', { class: 'pop-sub' }, '現在沒有可以做的事。'));
    for (const a of actions) kids.push(h('button', { type: 'button', role: 'menuitem', onclick: () => runAction(anchor, title, a) }, a[0]));
    pop.replaceChildren(...kids);
    pop.hidden = false;
    const r = anchor.getBoundingClientRect();
    const pr = pop.getBoundingClientRect();
    const x = Math.max(8, Math.min(window.innerWidth - pr.width - 8, r.left));
    let y = r.bottom + 6;
    if (y + pr.height > window.innerHeight - 8) y = Math.max(8, r.top - pr.height - 6);
    pop.style.left = `${x}px`;
    pop.style.top = `${y}px`;
    pop.querySelector('button')?.focus({ preventScroll: true });
  }

  function runAction(anchor, title, [label, cmd, mode]) {
    closePop();
    if (mode === 'confirm') return openPop(anchor, `確定要${label}「${title}」嗎？`, [[label, cmd], ['取消', null, 'cancel']]);
    if (mode !== true && anchor?.isConnected) anchor.focus?.({ preventScroll: true });
    if (mode === 'cancel' || cmd == null) return;
    if (typeof cmd === 'function') {
      cmd();
      return;
    }
    if (mode === 'tab') return openTab(cmd);
    if (mode === true) {
      input.value = cmd;
      if (isPhone()) setPanel(false);
      input.focus();
      return;
    }
    act(cmd, mode === 'walk');
  }

  function activateLink(a) {
    const cmd = a.dataset.cmd;
    const kind = a.dataset.kind;
    if (kind === 'dir' || !ACTIONS[kind]) return send(cmd);
    // 人還在眼前：用房間卡那份選單（有任務話題、會標出危險的動作）
    const who = kind === 'npc' && arr(S.here?.people).find((p) => p.name === a.textContent.replace(/\(.*$/, ''));
    if (who) return personMenu(a, who);
    const key = cmd.replace(/^look\s+/, '');
    openPop(a, a.textContent, ACTIONS[kind](key));
  }

  out.addEventListener('click', (e) => {
    const a = e.target.closest('a.cmd');
    if (a) {
      e.preventDefault();
      return activateLink(a);
    }
    if (!window.getSelection().toString() && !isPhone()) input.focus();
  });
  out.addEventListener('keydown', (e) => {
    const a = e.target.closest?.('a.cmd');
    if (a && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      activateLink(a);
    }
  });
  document.addEventListener('pointerdown', (e) => {
    if (!pop.hidden && !pop.contains(e.target) && !e.target.closest('a.cmd, #chip-more')) closePop();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePop();
      setPanel(false);
    }
  });

  // ---------- 背包 ----------
  const QUALITY = { common: '普通', fine: '精良', rare: '稀有', legend: '傳說' };
  const qual = (q) => (QUALITY[q] ? q : 'common');
  const qualSr = (q) => (qual(q) !== 'common' ? h('span', { class: 'sr-only' }, `（${QUALITY[q]}）`) : null);
  const SLOT_ORDER = ['weapon', 'offhand', 'head', 'body', 'hands', 'feet', 'accessory', 'accessory2'];
  const SLOT_NAMES = { weapon: '右手', offhand: '左手', head: '頭部', body: '身體', hands: '手部', feet: '腳部', accessory: '飾品一', accessory2: '飾品二' };
  const TYPE_NAMES = { weapon: '兵器', armor: '防具', food: '食物', drink: '飲品', book: '書籍', pill: '丹藥', misc: '雜物', corpse: '屍體' };

  // 背包分類頁籤
  const INV_TABS = [['all', '全部'], ['weapon', '兵器'], ['armor', '防具'], ['consume', '丹藥食物'], ['book', '秘笈書籍'], ['misc', '其他']];
  let invTab = 'all';
  function invCat(it) {
    if (it.type === 'weapon' || it.slot === 'weapon' || it.slot === 'offhand') return 'weapon';
    if (it.type === 'armor') return 'armor';
    if (it.type === 'food' || it.type === 'drink' || it.type === 'pill') return 'consume';
    if (it.type === 'book' || arr(it.actions).includes('study')) return 'book';
    return 'misc';
  }
  // action → [按鈕文字, 指令, 填進輸入框]
  const ITEM_ACTIONS = {
    wield: ['持握', (k) => `wield ${k}`],
    wear: ['穿上', (k) => `wear ${k}`],
    remove: ['卸下', (k) => `remove ${k}`],
    eat: ['吃', (k) => `eat ${k}`],
    drink: ['喝', (k) => `drink ${k}`],
    study: ['研讀', (k) => `study ${k} 10`],
    look: ['細看', (k) => `look ${k}`],
    drop: ['丟掉', (k) => `drop ${k}`],
    sell: ['賣掉', (k) => `sell ${k}`],
    sellall: ['全部賣掉', (k) => `sell ${k} all`],
    store: ['存入倉庫', (k) => `store ${k}`],
    give: ['交給…', (k) => `give ${k} to `, true],
    enhance: ['強化', (k) => `enhance ${k}`],
  };

  function itemMenu(anchor, it) {
    const precious = it.quality === 'rare' || it.quality === 'legend';
    const acts = arr(it.actions).map((a) => {
      const def = ITEM_ACTIONS[a];
      if (!def) return [String(a), `${a} ${it.key}`];
      // 稀有以上的東西丟掉或賣掉前先確認
      const mode = def[2] || (precious && (a === 'drop' || a === 'sell' || a === 'sellall') ? 'confirm' : undefined);
      return [def[0], def[1](it.key), mode];
    });
    const sub = [
      it.stats,
      it.req ? `需求：${it.req}${it.reqOk === false ? '（不符）' : ''}` : '',
      it.weight != null ? `重 ${num(it.weight)}` : '',
      it.value != null ? `值 ${fmt(it.value)}` : '',
    ].filter(Boolean).join('・');
    openPop(anchor, it.count > 1 ? `${it.name} ×${it.count}` : String(it.name ?? ''), acts, sub);
  }

  function itemRow(it) {
    const bad = !!it.req && it.reqOk === false;
    const typeTag = it.equipped
      ? h('span', { class: 'tag slot' }, SLOT_NAMES[it.slot] || '裝備')
      : TYPE_NAMES[it.type] ? h('span', { class: 'tag' }, TYPE_NAMES[it.type]) : null;
    return h('li', null, h('button', {
      type: 'button', class: `row item q-${qual(it.quality)}${bad ? ' bad' : ''}`, 'aria-haspopup': 'menu', 'data-fk': `it:${it.key}`,
      onclick: (e) => itemMenu(e.currentTarget, it),
    },
    h('span', { class: 'it-ico' }, ico(it.icon) || ico('bag')),
    h('span', { class: 'row-main' },
      typeTag,
      h('span', { class: 'name' }, it.name),
      qualSr(it.quality),
      it.count > 1 ? h('span', { class: 'count' }, `×${it.count}`) : null,
      it.quest ? h('span', { class: 'tag quest' }, '劇情') : null),
    it.stats ? h('span', { class: 'row-sub' }, it.stats) : null,
    it.req ? h('span', { class: `row-req${bad ? ' bad' : ''}` }, `需求：${it.req}${bad ? '（不符）' : ''}`) : null));
  }

  function renderInv() {
    const box = tabPanel('inv');
    const d = S.inv;
    if (!d) return rerender(box, [empty('尚未取得背包資料。')]);
    const all = arr(d.items);
    const counts = { all: all.length };
    for (const it of all) counts[invCat(it)] = (counts[invCat(it)] || 0) + 1;
    if (invTab !== 'all' && !counts[invTab]) invTab = 'all';
    const items = invTab === 'all' ? all : all.filter((it) => invCat(it) === invTab);
    const tabs = h('div', { class: 'inv-tabs', role: 'tablist', 'aria-label': '背包分類' },
      INV_TABS.filter(([k]) => k === 'all' || counts[k]).map(([k, label]) => h('button', {
        type: 'button', role: 'tab', class: k === invTab ? 'on' : '', 'aria-selected': String(k === invTab), 'data-fk': `invtab:${k}`,
        onclick: () => { invTab = k; renderInv(); },
      }, `${label} ${counts[k] || 0}`)));
    const slotIdx = (s) => (SLOT_ORDER.includes(s) ? SLOT_ORDER.indexOf(s) : 99);
    const worn = items.filter((it) => it.equipped).sort((a, b) => slotIdx(a.slot) - slotIdx(b.slot));
    const rest = items.filter((it) => !it.equipped);
    const w = Number(d.weight) || 0;
    const mw = Number(d.maxWeight) || 0;
    const heavy = mw > 0 && w / mw >= 0.9;
    const hints = [d.canSell ? '這裡可以賣東西：東西上有「賣掉」的才收，同樣的有好幾個可以「全部賣掉」。' : '', d.canStore ? '這裡是錢莊，可以把東西存進倉庫。' : ''].filter(Boolean);
    const nodes = [
      h('div', { class: 'card' },
        h('div', { class: 'money' }, h('span', null, '星團幣 ', h('b', null, fmt(d.gold))), h('span', null, '存款 ', h('b', null, fmt(d.bank)))),
        h('div', { class: 'stat' },
          h('label', null, '負重'),
          bar(w, mw, `wt${heavy ? ' heavy' : ''}`, '負重'),
          h('span', { class: `num${heavy ? ' bad' : ''}` }, `${num(w)}/${num(mw)}`)),
        hints.map((t) => h('p', { class: 'hint' }, t))),
      tabs,
      h('h2', { class: 'sec-title' }, `已裝備（${worn.length}）`),
      worn.length ? h('ul', { class: 'list' }, worn.map(itemRow)) : empty(invTab === 'all' ? '身上沒有裝備。' : '這一類沒有裝備中的東西。'),
      h('h2', { class: 'sec-title' }, `隨身物品（${rest.length}）`),
      rest.length ? h('ul', { class: 'list' }, rest.map(itemRow)) : empty(invTab === 'all' ? '背包是空的。' : '這一類沒有其他東西。'),
    ];
    if (Array.isArray(d.storage)) {
      nodes.push(
        h('h2', { class: 'sec-title' }, `錢莊倉庫（${d.storage.length}）`),
        d.storage.length
          ? h('ul', { class: 'list' }, d.storage.map((it) => h('li', { class: `card srow q-${qual(it.quality)}` },
            h('div', { class: 'srow-text' },
              h('span', { class: 'name' }, it.name),
              qualSr(it.quality),
              it.stats ? h('span', { class: 'row-sub' }, it.stats) : null),
            h('button', { type: 'button', 'data-fk': `st:${it.key}`, 'aria-label': `取出${it.name}`, onclick: () => send(`retrieve ${it.key}`) }, '取出'))))
          : empty('倉庫是空的。'),
      );
    }
    rerender(box, nodes);
  }

  // ---------- 武功 ----------
  // 激發類別的短名；不在表裡的就用同 id 基本功的名字
  const CAT_NAMES = { force: '內功', sword: '劍法', blade: '刀法', whip: '鞭法', staff: '杖法', unarmed: '拳腳', dodge: '輕功', parry: '招架', spells: '魔導', pilot: '駕駛', literate: '讀書' };

  function learnWhy(t, d) {
    if (t.why || t.reason) return String(t.why || t.reason);
    if (t.max != null && t.level >= t.max) return '已經學到師父能教的程度了。';
    if (d.cap != null && t.level >= d.cap) return `已達目前的技能上限 ${d.cap}，先提升境界或經驗。`;
    if (d.pot != null && d.pot <= 0) return '潛能不足，先去歷練累積潛能。';
    if (d.jing != null && d.maxJing && d.jing < d.maxJing * 0.1) return '精神不足，先休息一下。';
    return '目前不能向這位師父學這門功夫。';
  }

  function enableBtn(s, catName) {
    const on = arr(s.enabledAs);
    const acts = arr(s.cats).map((c) => (on.includes(c)
      ? [`取消激發（${catName(c)}）`, `enable ${c} ${s.id} off`]
      : [`激發為${catName(c)}`, `enable ${c} ${s.id}`]));
    // 只有一種類別就直接一鍵完成，多種才跳選單
    if (acts.length === 1) return h('button', { type: 'button', 'data-fk': `en:${s.id}`, onclick: () => send(acts[0][1]) }, acts[0][0]);
    return h('button', { type: 'button', 'data-fk': `en:${s.id}`, 'aria-haspopup': 'menu', onclick: (e) => openPop(e.currentTarget, String(s.name ?? ''), acts) }, '激發為…');
  }

  function renderSkills() {
    const box = tabPanel('skills');
    const d = S.skills;
    if (!d) return rerender(box, [empty('尚未取得武功資料。')]);
    const skills = arr(d.skills);
    const basics = skills.filter((s) => s.type !== 'special');
    const specials = skills.filter((s) => s.type === 'special');
    const catName = (c) => CAT_NAMES[c] || basics.find((s) => s.id === c)?.name || String(c);
    const cap = d.cap;
    const fighting = !!S.vitals?.fighting;

    const skillRow = (s) => {
      const lv = Number(s.level) || 0;
      const on = arr(s.enabledAs);
      const kids = [
        h('div', { class: 'row-main' },
          h('span', { class: 'name' }, s.name),
          on.length ? h('span', { class: 'tag on' }, `已激發：${on.map(catName).join('、')}`) : null,
          cap != null && lv >= cap ? h('span', { class: 'tag warn' }, '已達上限') : null,
          h('span', { class: 'lv' }, `${lv} 級`)),
        bar(clamp(Number(s.pct) || 0, 0, 100), 100, 'xp', `${s.name}升級進度`),
      ];
      if (s.type === 'special') {
        const practice = h('button', { type: 'button', 'data-fk': `pr:${s.id}`, disabled: !s.canPractice, onclick: () => send(`practice ${s.id} 10`) }, '練 10 次');
        const btns = [practice];
        if (arr(s.cats).length) btns.push(enableBtn(s, catName));
        const why = s.canPractice ? '' : on.length ? '基本功不夠高或已達上限，暫時不能練。' : '要先激發成某一類武功才能練。';
        const [, note] = noted(practice, why);
        kids.push(h('div', { class: 'btns' }, btns), note);
      }
      return h('li', { class: 'card' }, kids);
    };

    const nodes = [
      h('div', { class: 'card' },
        h('div', { class: 'money' },
          h('span', null, '技能上限 ', h('b', null, cap ?? '—')),
          h('span', null, '潛能 ', h('b', null, fmt(d.pot)))),
        h('div', { class: 'stat' },
          h('label', null, '精神'),
          bar(d.jing, d.maxJing, 'jing', '精神'),
          h('span', { class: 'num' }, `${d.jing ?? 0}/${d.maxJing ?? 0}`))),
    ];

    // 這個房間的師父（玩家來這裡多半就是要學，所以放前面）
    const masters = arr(d.masters);
    for (const m of masters) {
      const teaches = arr(m.teaches);
      nodes.push(h('h2', { class: 'sec-title' }, '向 ', h('b', null, m.name), ' 學藝'));
      nodes.push(teaches.length
        ? h('ul', { class: 'list' }, teaches.map((t) => {
          const no = t.canLearn === false;
          const btn = h('button', { type: 'button', 'data-fk': `le:${m.key}:${t.id}`, disabled: no, onclick: () => send(`learn ${m.key} ${t.id} 10`) }, '學 10 次');
          const [, note] = noted(btn, no ? learnWhy(t, d) : '');
          return h('li', { class: 'card srow' },
            h('div', { class: 'srow-text' },
              h('span', { class: 'row-main' }, h('span', { class: 'name' }, t.name), h('span', { class: 'lv' }, `${t.level ?? 0}／${t.max ?? '?'} 級`)),
              note),
            btn);
        }))
        : empty(`${m.name}沒有可以教你的功夫。`));
    }

    nodes.push(h('h2', { class: 'sec-title' }, `基本功夫（${basics.length}）`));
    nodes.push(basics.length ? h('ul', { class: 'list' }, basics.map(skillRow)) : empty('還沒學會任何基本功夫。'));
    nodes.push(h('h2', { class: 'sec-title' }, `特殊功夫（${specials.length}）`));
    nodes.push(specials.length ? h('ul', { class: 'list' }, specials.map(skillRow)) : empty('還沒學會任何特殊功夫。'));
    if (!masters.length) nodes.push(h('p', { class: 'note' }, '這裡沒有可以教你武功的師父。'));

    const performs = arr(d.performs);
    if (performs.length) {
      nodes.push(h('h2', { class: 'sec-title' }, `絕招（${performs.length}）`));
      const pCats = perfCategories(performs);
      if (!pCats.includes(skillPerfCat)) skillPerfCat = pCats[0] || '';
      nodes.push(h('div', { class: 'inv-tabs', role: 'tablist', 'aria-label': '絕招類別' }, pCats.map((cat) => {
        const n = performs.filter((p) => perfCatOf(p) === cat).length;
        return h('button', {
          type: 'button', role: 'tab', 'aria-selected': String(cat === skillPerfCat), class: cat === skillPerfCat ? 'on' : '', 'data-fk': `spcat:${cat}`,
          onclick: () => { skillPerfCat = cat; paint('skills'); },
        }, `${perfCatLabel(cat)} ${n}`);
      })));
      nodes.push(h('ul', { class: 'list' }, performs.filter((p) => perfCatOf(p) === skillPerfCat).map((p) => {
        const wait = Number(p.wait) || 0;
        const blocked = wait > 0 || p.ok === false;
        const state = wait > 0 ? `冷卻 ${wait} 秒` : p.ok === false ? '條件不符' : '可以施展';
        return h('li', { class: 'card srow' },
          h('div', { class: 'srow-text' },
            h('span', { class: 'row-main' }, h('span', { class: 'name' }, p.name), h('span', { class: `tag ${blocked ? 'warn' : 'on'}` }, state)),
            h('span', { class: 'row-sub' }, `耗內力 ${p.cost ?? 0}${fighting ? '' : '・戰鬥中才能施展'}`)),
          h('button', { type: 'button', 'data-fk': `pf:${p.key}`, disabled: !fighting || blocked, onclick: () => send(`perform ${p.key}`) }, '施展'));
      })));
    }
    const locked = arr(d.lockedPerforms);
    if (locked.length) {
      nodes.push(h('h2', { class: 'sec-title' }, `還沒練成的絕招（${locked.length}）`));
      nodes.push(h('ul', { class: 'list' }, locked.map((p) => h('li', { class: 'card srow' },
        h('div', { class: 'srow-text' },
          h('span', { class: 'row-main' }, h('span', { class: 'name' }, p.name), h('span', { class: 'tag' }, p.skill)),
          h('span', { class: 'row-sub' }, p.need))))));
    } else if (!performs.length) {
      nodes.push(h('p', { class: 'note' }, '絕招來自門派的特殊功夫：拜師、learn 學會，練到指定等級就能施展（help perform）。'));
    }
    rerender(box, nodes);
  }

  // ---------- 任務 ----------
  const KIND = { main: '主線', sect: '門派', bounty: '懸賞', story: '劇情', side: '可接' };
  // 任務分頁：進行中（各世界接了的任務＋所在世界可接的）、每個世界、已完成
  // 記住上次畫任務分頁時玩家在哪個世界：換世界時要回到「進行中」，
  // 不然之前點過的世界頁籤會留著，把別的世界接了的任務（例如東方故事那兩件）藏起來。
  let questTab = 'active';
  let questHere = null;

  function questCard(e) {
    const g = e.guide && typeof e.guide === 'object' ? e.guide : null;
    const gRow = (label, key, text) => (text ? h('div', { class: `qguide-row qguide-${key}` },
      h('span', { class: 'qguide-k' }, label), h('span', { class: 'qguide-v' }, text)) : null);
    return h('li', { class: 'card' },
      h('div', { class: 'row-main' },
        h('span', { class: `tag k-${KIND[e.kind] ? e.kind : 'other'}` }, KIND[e.kind] || (e.kind === 'done' ? '完成' : '任務')),
        h('span', { class: 'name' }, e.title),
        e.world ? h('span', { class: 'lv' }, e.world) : null,
        e.step != null && e.total != null ? h('span', { class: 'lv' }, `第 ${e.step}／${e.total} 步`) : null),
      e.desc ? h('p', { class: 'qdesc' }, e.desc) : null,
      g ? h('div', { class: 'qguide' },
        gRow('位置與導航', 'location', g.location),
        gRow('建議實力與隊伍', 'level', g.level),
        gRow('執行指令', 'command', g.command),
        gRow('前置與替代解', 'prerequisite', g.prerequisite)) : null,
      e.progress ? h('div', null, h('span', { class: 'tag on' }, `進度 ${e.progress}`)) : null);
  }

  function renderQuest() {
    const box = tabPanel('quest');
    const d = S.quest;
    if (!d) return rerender(box, [empty('尚未取得任務資料。')]);
    if (d.here !== questHere) {
      questHere = d.here;
      questTab = 'active';
    }
    const entries = arr(d.entries);
    const done = arr(d.done);
    const active = entries.filter((e) => e.kind !== 'side' || e.world === d.here);
    // 世界分類用伺服器給的完整清單（含目前所在世界與所有有劇情的世界），
    // 不從 entries 反推：某個世界（例如東方故事）目前沒有進行中／可接任務時，頁籤才不會整格消失。
    const worlds = [...new Set([...arr(d.worlds), '星團', d.here, ...entries.map((e) => e.world), ...done.map((e) => e.world)].filter(Boolean))];
    // 世界頁籤除了進行中／可接，也列出該世界已完成的劇情；主線各步仍只收在「已完成」
    const doneStories = done.filter((e) => !/^主線：/.test(e.title || ''));
    const forWorld = (x) => [...entries.filter((e) => e.world === x), ...doneStories.filter((e) => e.world === x)];
    const doneHere = doneStories.filter((e) => e.world === d.here);
    const tabs = [['active', '進行中', active.length], ...worlds.map((x) => [`w:${x}`, x, forWorld(x).length]), ['done', '已完成', done.length]];
    if (!tabs.some(([k]) => k === questTab)) questTab = 'active';
    const shown = questTab === 'active' ? active : questTab === 'done' ? done : forWorld(questTab.slice(2));
    const tabBar = h('div', { class: 'inv-tabs', role: 'tablist', 'aria-label': '任務分類' },
      tabs.map(([k, label, n]) => h('button', {
        type: 'button', role: 'tab', class: k === questTab ? 'on' : '', 'aria-selected': String(k === questTab), 'data-fk': `qtab:${k}`,
        onclick: () => { questTab = k; renderQuest(); },
      }, `${label} ${n}`)));
    const travel = h('button', { type: 'button', class: 'primary wide', 'data-fk': 'q:travel', disabled: !d.canTravel, onclick: () => act('travel quest', true) }, '導航到目標');
    const none = questTab === 'done' ? '還沒有完成的任務。' : questTab === 'active' ? '目前沒有進行中的任務。' : '這個世界目前沒有任務。';
    rerender(box, [
      tabBar,
      shown.length ? h('ul', { class: 'list' }, shown.map(questCard)) : empty(none),
      questTab === 'done' ? null : noted(travel, d.canTravel ? '' : '目前沒有可以自動導航的目標。'),
      questTab === 'active' && d.next ? h('div', { class: 'card next' }, h('div', { class: 'row-main' }, h('span', { class: 'tag on' }, '下一步')), h('p', null, d.next)) : null,
      questTab === 'active' && doneHere.length ? h('p', { class: 'note' }, `「${d.here}」另有 ${doneHere.length} 件已完成的劇情，可切到「${d.here}」或「已完成」頁籤查看。`) : null,
    ]);
  }

  // ---------- 師門 ----------
  let sectTab = null;
  let sectHere = null;
  let sectFilter = '';

  function sectCard(s) {
    const masterRow = (tier, m) => h('div', { class: 'sect-master' },
      h('span', { class: 'sect-m-info' },
        h('span', { class: 'tag' }, tier),
        h('b', null, m.name),
        ` Lv${m.level}・${m.roomName || '未知'}`),
      m.roomId ? h('span', { class: 'sect-m-btns' },
        h('button', { type: 'button', 'data-fk': `st:${s.id}:${m.id}`, onclick: () => act(`travel ${m.roomId}`, true) }, '前往'),
        h('button', { type: 'button', 'data-fk': `sp:${s.id}:${m.id}`, onclick: () => send(`path ${m.roomId}`) }, '路線')) : null);

    const skillLines = arr(s.skills).slice(0, 4).map((sk) => {
      const pfs = arr(sk.performs);
      return `${sk.name}${pfs.length ? `（${pfs.join('、')}）` : ''}`;
    });
    const moreSkills = arr(s.skills).length > 4 ? ` 等 ${arr(s.skills).length} 門` : '';

    return h('li', { class: 'card' },
      h('div', { class: 'row-main' },
        s.joined ? h('span', { class: 'tag on' }, `已拜・貢獻 ${s.contrib}`) : null,
        s.alignment ? h('span', { class: `tag ${s.alignment === '反派' ? 'warn' : 'slot'}` }, s.alignment) : null,
        h('span', { class: 'name' }, s.name),
        h('span', { class: 'lv' }, s.world)),
      s.desc ? h('p', { class: 'qdesc' }, s.desc) : null,
      s.roots ? h('div', { class: 'row-sub' }, `靈根要求：${arr(s.roots).join('、')}`) : null,
      s.transport ? h('div', { class: 'row-sub' }, `交通：${s.transport}`) : null,
      h('div', { class: 'sect-masters' },
        arr(s.rank1).map((m) => masterRow('入門', m)),
        arr(s.rank2).map((m) => masterRow('掌門', m))),
      (s.force || skillLines.length) ? h('div', { class: 'qguide' },
        s.force ? h('div', { class: 'qguide-row' }, h('span', { class: 'qguide-k' }, '內功'), h('span', { class: 'qguide-v' }, s.force)) : null,
        skillLines.length ? h('div', { class: 'qguide-row' }, h('span', { class: 'qguide-k' }, '傳授武學'), h('span', { class: 'qguide-v' }, `${skillLines.join('；')}${moreSkills}`)) : null,
        (s.manual || s.token) ? h('div', { class: 'qguide-row' }, h('span', { class: 'qguide-k' }, '貢獻兌換'), h('span', { class: 'qguide-v' }, [s.manual && `秘笈 ${s.manual}(12)`, s.token && `信物 ${s.token}(8)`, `稱號「${s.title}」(30)`].filter(Boolean).join('｜'))) : null) : null,
      h('div', { class: 'btns' },
        h('button', { type: 'button', 'data-fk': `sd:${s.id}`, onclick: () => send(`sect ${s.id}`) }, '查看文字詳情')));
  }

  function renderSects() {
    const box = tabPanel('sects');
    const d = S.sects;
    if (!d) return rerender(box, [empty('尚未取得師門資料。')]);
    if (d.here !== sectHere) {
      sectHere = d.here;
      sectTab = d.here ? `w:${d.here}` : 'joined';
    }
    const sects = arr(d.sects);
    const worlds = arr(d.worlds);
    const joined = sects.filter((s) => s.joined);
    const tabs = [
      ['joined', '已拜入', joined.length],
      ['all', '全部', sects.length],
      ...worlds.map((w) => [`w:${w.name}`, w.name, w.count]),
    ];
    if (!tabs.some(([k]) => k === sectTab)) sectTab = joined.length ? 'joined' : (worlds[0] ? `w:${worlds[0].name}` : 'all');

    const q = sectFilter.trim().toLowerCase();
    const base = sectTab === 'joined' ? joined : sectTab === 'all' ? sects : sects.filter((s) => s.world === sectTab.slice(2));
    const shown = q
      ? sects.filter((s) => s.name.toLowerCase().includes(q)
        || s.id.toLowerCase().includes(q)
        || s.world.toLowerCase().includes(q)
        || arr(s.rank1).concat(arr(s.rank2)).some((m) => m.name.toLowerCase().includes(q))
        || arr(s.skills).some((sk) => sk.name.toLowerCase().includes(q) || arr(sk.performs).some((pf) => pf.toLowerCase().includes(q))))
      : base;

    const searchInput = h('input', {
      type: 'search',
      class: 'sect-search',
      'data-fk': 'sect:search',
      value: sectFilter,
      placeholder: '搜尋門派、師父、武功或絕招名…',
      'aria-label': '搜尋師門',
      oninput: (e) => {
        sectFilter = e.target.value;
        renderSects();
      },
    });
    const tabBar = h('div', { class: 'inv-tabs', role: 'tablist', 'aria-label': '師門世界分類' },
      tabs.map(([k, label, n]) => h('button', {
        type: 'button', role: 'tab', class: k === sectTab && !q ? 'on' : '', 'aria-selected': String(k === sectTab && !q), 'data-fk': `stab:${k}`,
        onclick: () => { sectFilter = ''; sectTab = k; renderSects(); },
      }, `${label} ${n}`)));

    const activeWorldInfo = sectTab.startsWith('w:') ? worlds.find((w) => w.name === sectTab.slice(2)) : null;
    const summaryLine = activeWorldInfo
      ? `${activeWorldInfo.name}名額：已拜 ${activeWorldInfo.used}/${activeWorldInfo.limit} 門（全服 ${d.joinedCount}/${d.totalSlots} 門）`
      : `全服師門進度：已拜 ${d.joinedCount}/${d.totalSlots} 門（苦境武林、俠客古道、風雲城可拜 2 門）`;

    rerender(box, [
      h('p', { class: 'note' }, summaryLine),
      searchInput,
      tabBar,
      shown.length ? h('ul', { class: 'list' }, shown.map(sectCard)) : empty(q ? `找不到符合「${sectFilter}」的師門。` : sectTab === 'joined' ? '目前還沒有拜入任何師門，請點上方各世界分頁查看師父位置。' : '這個分類目前沒有師門。'),
    ]);
  }

  // ---------- 商店 ----------
  function onShop(d) {
    const had = !!S.shop;
    S.shop = d && typeof d === 'object' ? d : null;
    if (S.shop && !had && curTab !== 'shop') tabBtn('shop').classList.add('ping');
    if (!S.shop) tabBtn('shop').classList.remove('ping');
    paint('shop');
    applyTabs();
    updateCtxChip();
    if (S.here) renderHere();
  }

  function renderShop() {
    const box = tabPanel('shop');
    const d = S.shop;
    if (!d) return rerender(box, [empty('這裡沒有商人。')]);
    const gold = S.vitals?.gold ?? S.inv?.gold;
    const items = arr(d.items);
    const keeper = d.keeper || '商人';
    rerender(box, [
      h('h2', { class: 'sec-title' }, h('b', null, keeper), ' 的貨架'),
      gold != null ? h('div', { class: 'money' }, h('span', null, '身上的星團幣 ', h('b', null, fmt(gold)))) : null,
      items.length
        ? h('ul', { class: 'list' }, items.map((it) => {
          const price = Number(it.price) || 0;
          const poor = gold != null && price > gold;
          return h('li', { class: 'card' },
            h('div', { class: 'row-main' },
              h('span', { class: 'name' }, it.name),
              h('span', { class: `price${poor ? ' bad' : ''}` }, `${fmt(price)} 星團幣`, poor ? h('span', { class: 'sr-only' }, '（錢不夠）') : null)),
            it.stats ? h('div', { class: 'row-sub' }, it.stats) : null,
            h('div', { class: 'btns' },
              h('button', { type: 'button', 'data-fk': `b1:${it.ref}`, 'aria-label': `買一個${it.name}`, onclick: () => send(`buy ${it.ref}`) }, '買'),
              h('button', { type: 'button', 'data-fk': `b5:${it.ref}`, 'aria-label': `買五個${it.name}`, onclick: () => send(`buy ${it.ref} 5`) }, '買 5')));
        }))
        : empty(`${keeper}現在沒有東西可賣。`),
    ]);
  }

  // ---------- 圖形地圖 ----------
  const CELL = 40; // 一格的寬度（SVG 單位）
  const RS = 14; // 房間方塊的邊長
  const DIR_VEC = { north: [0, -1], south: [0, 1], east: [1, 0], west: [-1, 0], northeast: [1, -1], northwest: [-1, -1], southeast: [1, 1], southwest: [-1, 1] };
  const DIR_CN = { north: '北', south: '南', east: '東', west: '西', northeast: '東北', northwest: '西北', southeast: '東南', southwest: '西南', up: '上', down: '下', enter: '進', out: '出' };
  const DIR_ORDER = Object.keys(DIR_CN);
  const M = { data: null, zone: null, byId: new Map(), pos: new Map(), floors: [0], viewZ: 0, cx: 0, cy: 0, scale: 1, w: 300, h: 260, fitPending: false, asked: null, listOn: store.get('maplist') === '1' };
  // 等角（預設）或平面；沒有 canvas 引擎時一律平面
  const ISO = window.FSS_ISO || null;
  let mapMode = ['flat', 'solid'].includes(store.get('mapmode')) ? store.get('mapmode') : 'iso';
  const iso = () => !!ISO && mapMode !== 'flat';
  // 立體（沙盤）：和等角共用資料，只換畫法。沒有 WebGL 或太慢就退回等角
  const glCv = $('#map-gl');
  let dio = null;
  let noSolid = !window.FSS_DIORAMA;
  const solid = () => {
    if (mapMode !== 'solid') return false;
    if (dio) return true;
    if (!noSolid) {
      try {
        dio = new window.FSS_DIORAMA.Diorama(glCv);
        return true;
      } catch (err) {
        console.warn('[fss-mud] 沙盤無法使用', err);
        noSolid = true;
      }
    }
    mapMode = 'iso';
    return false;
  };
  const LIFT = 1.9; // 等角時上下樓層錯開的高度
  const mapCv = $('#map-cv');
  const zOf = (r) => Number(r?.z) || 0;
  const floorName = (z) => (z === 0 ? '地面' : z > 0 ? `上 ${z} 層` : `地下 ${-z} 層`);
  const shortName = (s) => {
    const a = [...String(s ?? '')];
    return a.length > 6 ? `${a.slice(0, 5).join('')}…` : a.join('');
  };
  const dirIdx = (d) => (DIR_ORDER.includes(d) ? DIR_ORDER.indexOf(d) : 99);
  const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

  function exitText(r) {
    return Object.keys(r.exits || {}).sort((a, b) => dirIdx(a) - dirIdx(b)).map((dir) => {
      const t = M.byId.get(String(r.exits[dir]));
      return `${DIR_CN[dir] || dir}（${t ? t.name : '區外'}）`;
    }).join('、');
  }

  function setMap(d) {
    const rooms = arr(d?.rooms).filter((r) => r && r.id != null);
    const zone = rooms.length ? d.zone ?? d.name ?? '' : null;
    if (zone !== M.zone) M.fitPending = true;
    M.zone = zone;
    M.data = rooms.length ? d : null;
    M.byId = new Map(rooms.map((r) => [String(r.id), r]));
    layoutMap();
    M.floors = rooms.length ? [...new Set(rooms.map(zOf))].sort((a, b) => a - b) : [0];
    const cur = M.byId.get(S.roomId);
    M.viewZ = cur ? zOf(cur) : M.floors.includes(0) ? 0 : M.floors[0];
    M.asked = null;
    paint('map');
  }

  // 房間在畫面上的位置：平面是方格，等角是投影後的地塊中心
  function layoutMap() {
    const rooms = [...M.byId.values()];
    M.pos = new Map();
    M.grid = new Map();
    // 同一格有好幾間房：沿對角線錯開
    const groups = new Map();
    for (const r of rooms) {
      const k = `${Number(r.x) || 0},${Number(r.y) || 0},${zOf(r)}`;
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(r);
    }
    for (const g of groups.values()) {
      g.forEach((r, i) => {
        if (iso()) {
          // 橫著錯開、縮小一點，兩塊都點得到
          const d = (i - (g.length - 1) / 2) * 0.46;
          const at = { gx: (Number(r.x) || 0) + d, gy: (Number(r.y) || 0) - d, alt: Number(r.alt) || 0, k: g.length > 1 ? 0.66 : 1 };
          M.grid.set(String(r.id), at);
          return M.pos.set(String(r.id), [...ISO.project(at.gx, at.gy, at.alt), g.length]);
        }
        const off = (i - (g.length - 1) / 2) * 0.36 * CELL;
        return M.pos.set(String(r.id), [(Number(r.x) || 0) * CELL + off, (Number(r.y) || 0) * CELL + off, g.length]);
      });
    }
  }

  function mapBounds(z) {
    let b = null;
    for (const r of M.byId.values()) {
      if (zOf(r) !== z) continue;
      const [x, y] = M.pos.get(String(r.id));
      if (!b) b = { x0: x, y0: y, x1: x, y1: y };
      else {
        b.x0 = Math.min(b.x0, x);
        b.y0 = Math.min(b.y0, y);
        b.x1 = Math.max(b.x1, x);
        b.y1 = Math.max(b.y1, y);
      }
    }
    return b;
  }

  function mapMeasure() {
    const r = $('#map-wrap').getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      M.w = r.width;
      M.h = r.height;
      return true;
    }
    return false;
  }

  // 畫布比看得到的範圍大：每邊多三成。拖曳時只平移整層，快露出邊緣或放手時才重畫
  const OVER = 0.3;
  const stage = $('#map-stage');
  let drawn = null;
  let lastScale = 0;
  let viewQueued = false;
  function mapView(panning = false) {
    if (solid()) return drawSolid();
    if (panning && drawn && drawn.scale === M.scale) {
      const tx = (drawn.cx - M.cx) * M.scale;
      const ty = (drawn.cy - M.cy) * M.scale;
      if (Math.abs(tx) < M.w * OVER && Math.abs(ty) < M.h * OVER) {
        stage.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0)`;
        return;
      }
    }
    stage.style.transform = '';
    drawn = { cx: M.cx, cy: M.cy, scale: M.scale };
    const vw = M.w * (1 + OVER * 2) / M.scale;
    const vh = M.h * (1 + OVER * 2) / M.scale;
    const vb = `${(M.cx - vw / 2).toFixed(1)} ${(M.cy - vh / 2).toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`;
    if (svg.getAttribute('viewBox') !== vb) svg.setAttribute('viewBox', vb);
    // 放大到看得清楚時才顯示每個地點的名字；字的大小維持在 13px（縮放倍率沒變就不動樣式）
    if (M.scale !== lastScale) {
      lastScale = M.scale;
      svg.classList.toggle('zoomed', iso() || M.scale >= 1.35);
      svg.style.setProperty('--lf', `${(13 / M.scale).toFixed(2)}px`);
      if (iso()) cullLabels();
    }
    if (iso()) drawIso();
  }
  const isNight = () => {
    const h = S.here?.hour;
    return h != null && (h <= 2 || h >= 10);
  };
  let isoNight = false;
  function drawIso() {
    isoNight = isNight();
    ISO.draw(mapCv, M.data ? M.iso : null, { cx: M.cx, cy: M.cy, scale: M.scale, w: M.w * (1 + OVER * 2), h: M.h * (1 + OVER * 2), night: isoNight });
  }
  // 等角時房名比較擠：重要的先放，會互相蓋住的先藏起來，放大就會出現
  function cullLabels() {
    const lf = 13 / M.scale;
    const taken = [];
    const boxOf = (l) => [l.x - l.wide * lf / 2 - 2, l.y, l.x + l.wide * lf / 2 + 2, l.y + l.rows * lf * 1.08];
    // 目前位置的房名永遠優先，再放圓牌（它們說的是「能做什麼」），最後是其他房名
    const me = (M.labels || []).find((l) => l.rank === 0);
    if (me) {
      me.el.classList.remove('cull');
      taken.push(boxOf(me));
    }
    const r = lf * 0.72;
    for (const b of M.badges || []) {
      const box = [b.x - r, b.y - r, b.x + r, b.y + r];
      const hit = (b.rank > 2 && M.scale < 1) || taken.some((t) => box[0] < t[2] && box[2] > t[0] && box[1] < t[3] && box[3] > t[1]);
      b.el.classList.toggle('cull', hit);
      if (!hit) taken.push(box);
    }
    // 縮得比較小的時候，只標目前位置、相鄰的房間和有標記的地方
    const all = M.scale >= 1.3;
    for (const l of M.labels || []) {
      if (l === me) continue;
      if (!all && l.rank > 3) {
        l.el.classList.add('cull');
        continue;
      }
      const box = boxOf(l);
      const hit = taken.some((t) => box[0] < t[2] && box[2] > t[0] && box[1] < t[3] && box[3] > t[1]);
      l.el.classList.toggle('cull', hit);
      if (!hit) taken.push(box);
    }
  }
  // ---------- 沙盤 ----------
  let glide = 0;
  const roomAt = (id) => {
    const g = M.grid.get(id);
    return [g.gx, g.gy, dio.height(g)];
  };
  function drawSolid() {
    if (!M.data || !dio.m) return;
    isoNight = isNight();
    dio.draw(isoNight);
    // 房名：重要的先放，會互相蓋住的先藏起來
    const m = dio.matrix();
    const taken = [];
    const max = dio.dist < 7 ? 30 : 16;
    for (const t of M.tags || []) {
      const at = dio.project([...roomAt(t.id).slice(0, 2), roomAt(t.id)[2] + 0.5], m);
      const [x, y] = at || [-99, -99];
      const box = [x - t.wide / 2, y - 24, x + t.wide / 2, y];
      const hit = !at || x < 0 || x > M.w || y < 20 || y > M.h || (t.rank && (taken.length >= max || taken.some((q) => box[0] < q[2] && box[2] > q[0] && box[1] < q[3] && box[3] > q[1])));
      t.el.hidden = hit;
      if (hit) continue;
      taken.push(box);
      t.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`;
    }
    const n = Math.atan2(-Math.sin(dio.yaw), Math.cos(dio.yaw) * Math.sin(dio.pitch)) * 180 / Math.PI;
    $('#map-north').style.setProperty('--north', `${n.toFixed(1)}deg`);
  }
  // 鏡頭滑到指定的房間
  function lookAt(to) {
    cancelAnimationFrame(glide);
    const from = [...dio.at];
    if (CALM.matches || M.fitPending || Math.hypot(to[0] - from[0], to[1] - from[1]) > 12) {
      dio.at = to;
      return drawSolid();
    }
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 320);
      const e = 1 - (1 - k) ** 3;
      dio.at = from.map((v, i) => v + (to[i] - v) * e);
      drawSolid();
      if (k < 1 && !glCv.hidden) glide = requestAnimationFrame(step);
    };
    glide = requestAnimationFrame(step);
    return undefined;
  }
  function solidLoad() {
    const col = { ' deadly': cssVar('bad'), ' risky': cssVar('warn') };
    const rooms = M.iso.filter((r) => !r.faint).map((r) => {
      const room = M.byId.get(r.id);
      return { ...r, edge: room.questTarget ? cssVar('gold') : col[dangerClass(room)] || '' };
    });
    if (!rooms.length) return;
    const board = ART === 'star' ? { rim: ISO.mix(cssVar('rite'), cssVar('act'), 0.3), felt: ISO.mix(cssVar('sink'), cssVar('panel'), 0.75), grid: ISO.mix(cssVar('panel'), cssVar('act'), 0.45) }
      : { rim: ISO.mix(cssVar('rite'), cssVar('bad'), 0.12), felt: ISO.mix(cssVar('panel'), cssVar('good'), 0.18) };
    dio.load(rooms, board, `${M.zone}|${M.viewZ}|${rooms.map((r) => r.id + r.edge).join()}`);
    const near = new Set(Object.values(M.byId.get(S.roomId)?.exits || {}).map(String));
    M.tags = rooms.map((r) => {
      const room = M.byId.get(r.id);
      const flag = roomFlags(room)[0];
      const name = shortName(String(room.name ?? '').split('・').pop());
      const me = r.id === S.roomId;
      const f = flag && flag[0] !== '安' ? flag[0] : '';
      return { id: r.id, rank: me ? 0 : room.questTarget ? 1 : near.has(r.id) || room.portal ? 2 : f ? 3 : 5, wide: [...name].length * 14 + (f ? 24 : 0) + 10, el: h('span', { class: `tag3${me ? ' me' : ''}` }, f && !me ? h('b', null, f) : null, name) };
    }).sort((a, b) => a.rank - b.rank);
    $('#map-tags').replaceChildren(...M.tags.map((t) => t.el));
  }
  // 拖曳時平均超過 33 毫秒一格（連續 60 格）：退回等角，並記住
  let slowFrames = [];
  let lastFrame = 0;
  function solidFrame() {
    const t = performance.now();
    if (t - lastFrame < 250) slowFrames.push(t - lastFrame);
    lastFrame = t;
    if (slowFrames.length < 60) return;
    const avg = slowFrames.reduce((a, b) => a + b, 0) / slowFrames.length;
    slowFrames = [];
    if (avg > 33.4) {
      setMapMode('iso');
      setText($('#map-how'), '立體地圖在這台裝置上比較吃力，已經改回等角。拖曳移動、雙指或滾輪縮放，點地點可以自動走過去。');
    }
  }
  // 單指（左鍵）轉動，雙指（右鍵）移動，捏合與滾輪縮放；沒移動就是點選
  const fingers = new Map();
  let turn = null;
  let solidQueued = false;
  function queueSolid() {
    if (solidQueued) return;
    solidQueued = true;
    requestAnimationFrame(() => {
      solidQueued = false;
      if (!solid()) return;
      drawSolid();
      if (turn?.moved) solidFrame();
    });
  }
  function solidPan(dx, dy) {
    const k = 2 * Math.tan(0.34) * (dio.far || dio.dist) / Math.max(1, M.h);
    const c = Math.cos(dio.yaw);
    const n = Math.sin(dio.yaw);
    const u = dy * k / Math.sin(dio.pitch);
    const b = dio.m.bounds;
    dio.at = [clamp(dio.at[0] - c * dx * k + n * u, b.x0 - 1, b.x1 + 1), clamp(dio.at[1] - n * dx * k - c * u, b.y0 - 1, b.y1 + 1), dio.at[2]];
  }
  const mid = () => {
    const p = [...fingers.values()];
    return p.length < 2 ? [p[0][0], p[0][1], 0] : [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2, Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) || 1];
  };
  glCv.addEventListener('contextmenu', (e) => e.preventDefault());
  glCv.addEventListener('pointerdown', (e) => {
    cancelAnimationFrame(glide);
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    try {
      glCv.setPointerCapture(e.pointerId);
    } catch {}
    lastFrame = 0;
    turn = { ...turn, moved: fingers.size > 1, pan: e.button === 2 || e.shiftKey, x: e.clientX, y: e.clientY, last: mid() };
  });
  glCv.addEventListener('pointermove', (e) => {
    if (!fingers.has(e.pointerId) || !turn || !dio?.m) return;
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    if (!turn.moved && Math.hypot(e.clientX - turn.x, e.clientY - turn.y) < 6) return;
    const [x, y, gap] = mid();
    const [px, py, pgap] = turn.last;
    turn.moved = true;
    turn.last = [x, y, gap];
    if (gap && pgap) dio.dist = clamp(dio.dist * pgap / gap, 3.2, 26);
    if (gap || turn.pan) solidPan(x - px, y - py);
    else {
      dio.yaw += (x - px) * 0.008;
      dio.pitch = clamp(dio.pitch + (y - py) * 0.006, 0.32, 1.4);
    }
    queueSolid();
  });
  const liftFinger = (e) => {
    if (!fingers.delete(e.pointerId)) return;
    if (fingers.size) {
      turn.last = mid();
      return;
    }
    const t = turn;
    turn = null;
    if (!t || t.moved || e.type !== 'pointerup' || e.button === 2) return;
    // 點到的是離指尖最近的房間
    const r = glCv.getBoundingClientRect();
    const m = dio.matrix();
    let best = null;
    for (const { id } of M.tags || []) {
      const at = roomAt(id);
      const p = dio.project([at[0], at[1], at[2] + 0.12], m);
      if (!p) continue;
      const d = Math.hypot(p[0] - (e.clientX - r.left), p[1] - (e.clientY - r.top));
      const reach = clamp(0.5 * M.h / (2 * Math.tan(0.34) * p[2]), 24, 60);
      if (d < reach && (!best || d < best.d)) best = { d, id, p };
    }
    if (!best) return;
    const pick = $('#map-pick');
    pick.style.transform = `translate(${best.p[0].toFixed(0)}px,${best.p[1].toFixed(0)}px)`;
    pick.setAttribute('data-id', best.id);
    mapTap(pick);
  };
  glCv.addEventListener('pointerup', liftFinger);
  glCv.addEventListener('pointercancel', liftFinger);
  glCv.addEventListener('wheel', (e) => {
    e.preventDefault();
    mapZoom(e.deltaY < 0 ? 1.12 : 1 / 1.12);
  }, { passive: false });
  glCv.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    dio = null;
    noSolid = true;
    if (mapMode === 'solid') setMapMode('iso');
  });

  // 拖曳與雙指縮放時每個畫格最多更新一次（Safari 每改一次 viewBox 就重畫整張 SVG）
  function queueView() {
    if (viewQueued) return;
    viewQueued = true;
    requestAnimationFrame(() => {
      viewQueued = false;
      mapView(!!gesture?.moved);
    });
  }

  // 置中在目前位置；不在地圖上就置中在這一層的中間
  function mapCenter(toMe = false) {
    if (solid()) {
      const me = M.byId.get(S.roomId);
      const b = dio.m?.bounds;
      if (!b) return;
      // 小區域整塊放得下：看著正中間，不必跟著人跑
      const small = !toMe && Math.max(b.x1 - b.x0, b.y1 - b.y0) <= 8 && dio.dist > 7;
      return lookAt(me && zOf(me) === M.viewZ && !small ? roomAt(S.roomId) : [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, 0]);
    }
    // 等角而且整區放得下：置中整張圖，不必跟著人跑
    const all = iso() && !toMe ? mapBounds(M.viewZ) : null;
    if (all && (all.x1 - all.x0 + 70) * M.scale <= M.w && (all.y1 - all.y0 + 70) * M.scale <= M.h) {
      M.cx = (all.x0 + all.x1) / 2;
      M.cy = (all.y0 + all.y1) / 2 - 6;
      return;
    }
    const p = M.pos.get(S.roomId);
    const cur = M.byId.get(S.roomId);
    if (p && zOf(cur) === M.viewZ) {
      M.cx = p[0];
      M.cy = p[1];
      return;
    }
    const b = mapBounds(M.viewZ);
    if (b) {
      M.cx = (b.x0 + b.x1) / 2;
      M.cy = (b.y0 + b.y1) / 2;
    }
  }

  function mapFit() {
    const measured = mapMeasure();
    if (measured && solid() && dio.m) {
      const b = dio.m.bounds;
      if (M.fitPending) dio.dist = clamp(Math.hypot(b.x1 - b.x0, b.y1 - b.y0) * 1.25 + 2.5, 5, 11.5);
      mapCenter();
      M.fitPending = false;
      return;
    }
    if (M.fitPending && measured && M.data) {
      // 第一次看到這個區域：縮放到整層大致放得下（太大的區域就維持可讀的大小，靠拖曳）
      const b = mapBounds(M.viewZ);
      if (b) {
        const s = iso() ? Math.min(M.w / (b.x1 - b.x0 + 80), M.h / (b.y1 - b.y0 + 120)) : Math.min(M.w / (b.x1 - b.x0 + CELL * 1.6), M.h / (b.y1 - b.y0 + CELL * 1.6));
        M.scale = iso() ? clamp(s, 0.72, 1.5) : clamp(s, 0.75, 1.6);
      }
      M.fitPending = false;
    }
    mapCenter();
    mapView();
  }

  // 危險度：會主動攻擊的敵人比玩家強 15 級以上畫紅框、5 級以上畫橘框
  function dangerClass(r) {
    const d = Number(r.danger) || 0;
    const p = Number(S.vitals?.power) || 0;
    if (!d || !p) return '';
    return d >= p + 15 ? ' deadly' : d >= p + 5 ? ' risky' : '';
  }

  // 房間的標記，重要的在前：地圖方格只放得下一個字，其餘在提示文字與清單裡
  function roomFlags(r) {
    const flags = [];
    if (r.questTarget) flags.push(['任', '目前任務目標']);
    if (r.portal) flags.push(['門', '傳送星門']);
    if (r.hasMaster) {
      const mList = arr(r.masterNames);
      flags.push(['師', mList.length ? `師父：${mList.join('、')}` : '有師父可拜師／學藝']);
    }
    if (r.hasShop) flags.push(['店', '有商店']);
    if (r.inn) flags.push(['宿', '可休息']);
    if (!r.questTarget && r.hasQuest) flags.push(['任', '有任務可接']);
    if (r.safe) flags.push(['安', '安全區']);
    return flags;
  }

  function roomNode(r, x, y, n, faint) {
    const id = String(r.id);
    const cur = id === S.roomId;
    const hit = n > 1 ? RS + 4 : CELL - 6;
    const dc = dangerClass(r);
    const flags = roomFlags(r);
    const tip = `${r.name ?? id}${faint ? `（${floorName(zOf(r))}）` : ''}${dc === ' deadly' ? '（危險！）' : dc === ' risky' ? '（小心）' : ''}${flags.length ? `　${flags.map(([, t]) => t).join('、')}` : ''}`;
    const flat = !iso();
    const k = flat ? 1 : M.grid.get(id).k;
    // 等角圖上「安全」太常見，只留在提示與清單
    if (!flat && flags[0]?.[0] === '安') flags.length = 0;
    const badges = faint || !flags.length ? null : sv('g', { class: 'm-badges' }, flat ? null : sv('circle', { cx: x, cy: y - 34 * k, r: 10 }), sv('text', { x, y: flat ? y : y - 34 * k }, flags[0][0]));
    return sv('g', { class: `m-room${cur ? ' cur' : ''}${faint ? ' faint' : ''}${dc}${r.inn ? ' inn' : ''}${r.portal ? ' portal' : ''}${r.questTarget ? ' quest-target' : ''}`, 'data-id': id },
      sv('title', null, tip),
      flat ? null : [sv('polygon', { class: 'hit', points: pts([...ISO.diamond(x, y, k * 1.15).slice(1), [x - 16 * k, y - 34 * k], [x + 16 * k, y - 34 * k]]) }),
        // 外框只畫靠前的兩邊，不會切過房子
        sv('polyline', { class: 'box', points: pts(ISO.diamond(x, y + 1, k * 1.04).slice(1)) }),
        cur ? sv('path', { class: 'm-pin', d: `M${x} ${y - 12}l8 -15a10 10 0 1 0 -16 0Z` }) : badges],
      !flat ? null : [sv('rect', { class: 'hit', x: x - hit / 2, y: y - hit / 2, width: hit, height: hit }),
      cur ? sv('circle', { class: 'm-ring', cx: x, cy: y, r: RS * 0.9 }) : null,
      sv('rect', { class: 'box', x: x - RS / 2, y: y - RS / 2, width: RS, height: RS, rx: 3 }),
      badges]);
  }

  function stairMark(x, y, up) {
    const cx = iso() ? x - 27 : x + RS / 2 + 5;
    const cy = iso() ? y + (up ? -7 : 7) : up ? y - RS / 2 + 2 : y + RS / 2 - 2;
    const a = 4;
    return sv('polygon', { class: 'm-stair', points: pts(up
      ? [[cx, cy - a], [cx - a, cy + a * 0.8], [cx + a, cy + a * 0.8]]
      : [[cx, cy + a], [cx - a, cy - a * 0.8], [cx + a, cy - a * 0.8]]) });
  }

  // 跨區出口：往外的短箭頭
  function arrowMark(x, y, v0) {
    const v = iso() ? ISO.project(v0[0], v0[1]) : v0;
    const len = Math.hypot(v[0], v[1]);
    const ux = v[0] / len;
    const uy = v[1] / len;
    const r0 = iso() ? len * 0.36 - 3 : RS / 2;
    const ex = x + ux * (r0 + 12);
    const ey = y + uy * (r0 + 12);
    return sv('g', { class: 'm-arrow' },
      sv('line', { x1: x + ux * (r0 + 3), y1: y + uy * (r0 + 3), x2: ex, y2: ey }),
      sv('polygon', { points: pts([[ex + ux * 5, ey + uy * 5], [ex - uy * 3.5, ey + ux * 3.5], [ex + uy * 3.5, ey - ux * 3.5]]) }));
  }

  function mapSummary() {
    const d = M.data;
    const cur = M.byId.get(S.roomId);
    const multi = M.floors.length > 1;
    let s = `${d.name || d.zone || ''}地圖，共 ${M.byId.size} 個地點${multi ? `、${M.floors.length} 層` : ''}。`;
    if (cur) {
      s += `你在${cur.name}${multi ? `（${floorName(zOf(cur))}）` : ''}`;
      const ex = exitText(cur);
      s += ex ? `，可以往${ex}。` : '。';
      if (multi && zOf(cur) !== M.viewZ) s += `現在顯示的是${floorName(M.viewZ)}。`;
    } else s += '你目前的位置不在這張地圖上。';
    return s;
  }

  function mapRender() {
    const d = M.data;
    const multi = M.floors.length > 1;
    const zi = M.floors.indexOf(M.viewZ);
    $('#map-empty').hidden = !!d;
    $('#map-name').textContent = d ? d.name || d.zone || '地圖' : '地圖';
    $('#map-floor').textContent = d && multi ? `・${floorName(M.viewZ)}` : '';
    const mp = $('#map-portal');
    if (mp) {
      const pi = d?.portalInfo;
      mp.hidden = !pi;
      if (pi) {
        const atPortal = S.roomId && pi.roomId && String(pi.roomId) === S.roomId;
        const btn = atPortal
          ? (pi.roomId === 'gate/hall'
            ? h('button', { type: 'button', onclick: () => act('portal', true) }, '開星門')
            : h('button', { type: 'button', onclick: () => act('portal home', true) }, '回萬界星門'))
          : (pi.cmd ? h('button', { type: 'button', onclick: () => act(pi.cmd, true) }, '前往星門') : null);
        mp.replaceChildren(h('span', null, `✦ ${pi.hint}`), ...(btn ? [btn] : []));
      }
    }
    $('#map-zup').hidden = !multi;
    $('#map-zdown').hidden = !multi;
    $('#map-zup').disabled = zi < 0 || zi >= M.floors.length - 1;
    $('#map-zdown').disabled = zi <= 0;
    const im = iso();
    const three = im && solid();
    mapCv.hidden = !im || !d;
    $('#map-stage').hidden = three;
    glCv.hidden = !three || !d;
    $('#map-tags').hidden = !three || !d;
    $('#map-north').classList.toggle('turn', three);
    setText($('#map-how'), three ? '拖曳轉動，雙指移動與縮放（滑鼠：右鍵拖曳移動、滾輪縮放），點地點可以自動走過去。' : '拖曳移動、雙指或滾輪縮放，點地點可以自動走過去。');
    $('#map-north').hidden = !im || !d;
    svg.classList.toggle('iso', im);
    const mb = $('#map-mode');
    mb.hidden = !ISO;
    const nm = nextMode();
    mb.textContent = MODE_CN[nm];
    mb.setAttribute('aria-label', `改用${MODE_CN[nm]}地圖`);
    if (!d) {
      svg.replaceChildren();
      if (im) drawIso();
      svg.setAttribute('aria-label', '尚未取得地圖');
      mapListRender();
      return;
    }
    const z = M.viewZ;
    const gOther = sv('g', { class: 'm-other' });
    const gLinks = sv('g', { class: 'm-links' });
    const gRooms = sv('g', { class: 'm-rooms' });
    const gMarks = sv('g', { class: 'm-marks' });
    const gLabels = sv('g', { class: 'm-labels' });
    const near = new Set(Object.values(M.byId.get(S.roomId)?.exits || {}).map(String));
    const isoRooms = [];
    const isoLinks = [];
    M.labels = [];
    M.badges = [];
    const seen = new Set();
    let curNode = null;
    let curLabel = null;
    for (const r of M.byId.values()) {
      const id = String(r.id);
      const [x, y0, n] = M.pos.get(id);
      const lift = im ? (zOf(r) - z) * LIFT : 0;
      const y = y0 - lift * (im ? ISO.H : 0);
      if (im) isoRooms.push({ id, ...M.grid.get(id), terrain: r.terrain || '原野', prop: r.prop || '', style: r.style || 'east', faint: zOf(r) !== z, lift });
      // 其他樓層淡淡地畫，不畫連線
      if (zOf(r) !== z) {
        gOther.append(roomNode(r, x, y, n, true));
        continue;
      }
      const marks = new Set();
      for (const [dir, raw] of Object.entries(r.exits || {})) {
        const to = String(raw);
        const t = M.byId.get(to);
        const v = DIR_VEC[dir];
        if (t && zOf(t) === z) {
          const key = id < to ? `${id}\n${to}` : `${to}\n${id}`;
          if (seen.has(key)) continue;
          seen.add(key);
          const [x2, y2] = M.pos.get(to);
          if (im) isoLinks.push({ a: id, b: to, dash: !v });
          else gLinks.append(sv('line', { class: v ? 'm-link' : 'm-link dash', x1: x, y1: y, x2, y2 }));
        } else if (dir === 'up' || dir === 'down' || t) {
          // 上下樓：小三角
          const up = dir === 'up' || (dir !== 'down' && zOf(t) > z);
          if (marks.has(up)) continue;
          marks.add(up);
          gMarks.append(stairMark(x, y, up));
        } else if (v) gMarks.append(arrowMark(x, y, v));
        else if (!marks.has('door')) {
          marks.add('door');
          gMarks.append(sv('circle', { class: 'm-door', cx: x - RS / 2 - 4, cy: y + RS / 2 + 4, r: 2.4 }));
        }
      }
      const node = roomNode(r, x, y, n, false);
      // 超過四個字就折成兩行，相鄰的房名才不會互相蓋住
      // 等角圖上「風雲城・南城門」只寫「南城門」：同一張圖都是同一座城
      const nm = String(shortName(im ? String(r.name ?? '').split('・').pop() : r.name));
      const cut = nm.length > 4 ? Math.ceil(nm.length / 2) : nm.length;
      const bd = im && node.querySelector('.m-badges');
      if (bd) M.badges.push({ el: bd, x, y: y - 34 * M.grid.get(id).k, rank: { 任: r.questTarget ? 0 : 4, 門: 1, 師: 2, 店: 3, 宿: 3 }[bd.textContent] ?? 5 });
      const label = sv('text', { class: id === S.roomId ? 'cur' : null, x, y: y + (im ? 16 : RS / 2 + 3) },
        sv('tspan', { x }, nm.slice(0, cut)), cut < nm.length ? sv('tspan', { x, dy: '1.05em' }, nm.slice(cut)) : null);
      if (im) M.labels.push({ el: label, x, y: y + 16, wide: cut, rows: cut < nm.length ? 2 : 1, rank: id === S.roomId ? 0 : r.questTarget ? 1 : near.has(id) || r.portal ? 2 : r.hasMaster ? 3 : r.hasShop || r.inn ? 4 : 5 });
      if (id === S.roomId) {
        curNode = node;
        curLabel = label;
      } else {
        gRooms.append(node);
        gLabels.append(label);
      }
    }
    // 目前位置最後畫，疊在最上面
    if (curNode) gRooms.append(curNode);
    if (curLabel) gLabels.append(curLabel);
    svg.replaceChildren(gOther, gLinks, gRooms, gMarks, gLabels);
    if (im) {
      M.iso = ISO.prepare(isoRooms, isoLinks);
      M.labels.sort((a, b) => a.rank - b.rank);
      M.badges.sort((a, b) => a.rank - b.rank);
      if (three) {
        solidLoad();
        glCv.setAttribute('aria-label', mapSummary());
      } else cullLabels();
      mapView();
    }
    svg.setAttribute('aria-label', mapSummary());
    mapListRender();
  }

  // 文字清單：地點名稱＋可以走的方向（螢幕閱讀器模式預設打開）
  function mapListRender() {
    const box = $('#map-list');
    box.hidden = !M.listOn;
    $('#map-listbtn').setAttribute('aria-pressed', String(M.listOn));
    if (!M.listOn) return;
    if (!M.data) return rerender(box, [empty('尚未取得地圖。')]);
    const multi = M.floors.length > 1;
    const here = (r) => String(r.id) === S.roomId;
    const rooms = [...M.byId.values()].sort((a, b) => here(b) - here(a) || zOf(b) - zOf(a) || (Number(a.y) || 0) - (Number(b.y) || 0) || (Number(a.x) || 0) - (Number(b.x) || 0));
    rerender(box, [
      h('h2', { class: 'sec-title' }, `地點清單（${rooms.length}）`),
      h('ul', null, rooms.map((r) => {
        const id = String(r.id);
        const ex = exitText(r);
        return h('li', { class: here(r) ? 'cur' : null },
          here(r)
            ? h('span', { class: 'map-here' }, `${r.name}（你在這裡）`)
            : h('button', { type: 'button', 'data-fk': `map:${id}`, 'aria-label': `走到${r.name}`, onclick: () => act(`travel ${id}`, true) }, r.name),
          multi ? h('span', { class: 'tag' }, floorName(zOf(r))) : null,
          roomFlags(r).map(([, t], i) => h('span', { class: i === 0 && (r.questTarget || r.portal) ? 'tag on' : 'tag' }, t)),
          h('span', { class: 'exits' }, ex ? `出口：${ex}` : '沒有出口'));
      })),
    ]);
  }

  // 移動了：跟著換樓層、置中
  function mapOnMove() {
    const cur = M.byId.get(S.roomId);
    if (cur) M.viewZ = zOf(cur);
    if (!tabShown('map')) {
      if (M.data) dirty.add('map');
      return;
    }
    else if (M.data && S.roomId && M.asked !== S.roomId && curTab === 'map' && panelVisible()) {
      // 走到地圖外（換區域但還沒收到新地圖）：補要一次
      M.asked = S.roomId;
      requestData('map');
    }
    mapRender();
    mapCenter();
    mapView();
  }

  function mapTap(g) {
    const id = g.getAttribute('data-id');
    const r = M.byId.get(id);
    if (!r) return;
    const ex = exitText(r);
    if (id === S.roomId) return openPop(g, `${r.name}（你在這裡）`, [['看看四周', 'look']], ex ? `出口：${ex}` : '');
    // 滑鼠點一下直接走；觸控先跳出名字確認，免得誤觸走遠路
    if (window.matchMedia('(pointer: fine)').matches) return act(`travel ${id}`, true);
    openPop(g, r.name, [['走過去', `travel ${id}`, 'walk']], M.floors.length > 1 ? floorName(zOf(r)) : '');
  }

  function mapZoom(f) {
    if (solid()) {
      dio.dist = clamp(dio.dist / f, 3.2, 26);
      return queueSolid();
    }
    M.scale = clamp(M.scale * f, 0.4, 3);
    mapView();
  }

  function mapFloor(dz) {
    const i = M.floors.indexOf(M.viewZ) + dz;
    if (i < 0 || i >= M.floors.length) return;
    M.viewZ = M.floors[i];
    mapRender();
    mapView();
  }

  $('#map-in').addEventListener('click', () => mapZoom(1.25));
  $('#map-out').addEventListener('click', () => mapZoom(0.8));
  $('#map-zup').addEventListener('click', () => mapFloor(1));
  $('#map-zdown').addEventListener('click', () => mapFloor(-1));
  $('#map-center').addEventListener('click', () => {
    const cur = M.byId.get(S.roomId);
    if (cur && zOf(cur) !== M.viewZ) {
      M.viewZ = zOf(cur);
      mapRender();
    }
    mapCenter(true);
    mapView();
  });
  // 等角 → 立體 → 平面 → 等角；按鈕寫的是下一種
  const MODE_CN = { iso: '等角', solid: '立體', flat: '平面' };
  function nextMode() {
    return mapMode === 'iso' ? (noSolid ? 'flat' : 'solid') : mapMode === 'solid' ? 'flat' : 'iso';
  }
  function setMapMode(m) {
    mapMode = m;
    solid(); // 開不起來會自己退回等角
    store.set('mapmode', mapMode);
    layoutMap();
    lastScale = 0;
    M.fitPending = true;
    mapRender();
    mapFit();
  }
  $('#map-mode').addEventListener('click', () => setMapMode(nextMode()));
  $('#map-listbtn').addEventListener('click', () => {
    M.listOn = !M.listOn;
    store.set('maplist', M.listOn ? '1' : '0');
    mapListRender();
  });

  // 拖曳平移、雙指縮放；沒移動就是點選
  const ptrs = new Map();
  let gesture = null;
  svg.addEventListener('pointerdown', (e) => {
    if (e.button > 0) return;
    ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    try {
      svg.setPointerCapture(e.pointerId);
    } catch {}
    if (ptrs.size === 1) gesture = { moved: false, target: e.target.closest?.('.m-room') || null, sx: e.clientX, sy: e.clientY, lx: e.clientX, ly: e.clientY };
    else if (gesture) {
      const [a, b] = [...ptrs.values()];
      gesture.moved = true;
      gesture.d0 = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
      gesture.s0 = M.scale;
    }
  });
  svg.addEventListener('pointermove', (e) => {
    if (!ptrs.has(e.pointerId) || !gesture) return;
    ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptrs.size >= 2) {
      const [a, b] = [...ptrs.values()];
      M.scale = clamp(gesture.s0 * (Math.hypot(a[0] - b[0], a[1] - b[1]) / gesture.d0), 0.4, 3);
      queueView();
      return;
    }
    if (!gesture.moved && Math.hypot(e.clientX - gesture.sx, e.clientY - gesture.sy) < 6) return;
    gesture.moved = true;
    M.cx -= (e.clientX - gesture.lx) / M.scale;
    M.cy -= (e.clientY - gesture.ly) / M.scale;
    gesture.lx = e.clientX;
    gesture.ly = e.clientY;
    queueView();
  });
  const endPtr = (e) => {
    if (!ptrs.delete(e.pointerId)) return;
    if (ptrs.size === 0) {
      const g = gesture;
      gesture = null;
      if (g?.moved) mapView();
      if (g && !g.moved && g.target && e.type === 'pointerup') mapTap(g.target);
    } else if (gesture) {
      const [p] = ptrs.values();
      gesture.lx = p[0];
      gesture.ly = p[1];
    }
  };
  // iPad Safari 的雙指手勢會觸發整頁縮放，在地圖上攔下來交給上面的 pointer 處理
  for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) svg.addEventListener(ev, (e) => e.preventDefault(), { passive: false });
  svg.addEventListener('pointerup', endPtr);
  svg.addEventListener('pointercancel', endPtr);
  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    mapZoom(e.deltaY < 0 ? 1.15 : 1 / 1.15);
  }, { passive: false });
  if (window.ResizeObserver) {
    new ResizeObserver(() => {
      if (!mapMeasure()) return;
      if (M.fitPending) mapFit();
      else mapView();
    }).observe($('#map-wrap'));
  }

  // ---------- 螢幕閱讀器模式 ----------
  function onMode(d) {
    S.sr = !!d.screenreader;
    document.body.classList.toggle('sr', S.sr);
    if (S.sr) {
      // 迷你血條、裝飾符號、純視覺的血條都藏起來；數字另有文字
      document.querySelectorAll('#mini, .brand .mark, .caret, .grip, .foe-bar, .side .vitals .track, #side-close span, .map-tools span')
        .forEach((el) => el.setAttribute('aria-hidden', 'true'));
      out.setAttribute('aria-relevant', 'additions');
      M.listOn = true;
    }
    if (S.ready) cardMode();
    if (S.sr) onBattle(null);
    renderScene();
    mapListRender();
  }

  // ---------- 輸入 ----------
  $('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value;
    input.value = '';
    if (!transport) return connect();
    if (text && !passwordMode) {
      if (history[history.length - 1] !== text) history.push(text);
      if (history.length > 200) history.shift();
    }
    hIndex = history.length;
    send(text);
  });

  const NUMPAD = { Numpad8: 'n', Numpad2: 's', Numpad4: 'w', Numpad6: 'e', Numpad7: 'nw', Numpad9: 'ne', Numpad1: 'sw', Numpad3: 'se', NumpadAdd: 'd', NumpadSubtract: 'u', Numpad5: 'look' };
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && !passwordMode) {
      if (hIndex > 0) input.value = history[--hIndex];
      e.preventDefault();
    } else if (e.key === 'ArrowDown' && !passwordMode) {
      hIndex = Math.min(history.length, hIndex + 1);
      input.value = history[hIndex] ?? '';
      e.preventDefault();
    } else if (NUMPAD[e.code] && input.value === '') {
      e.preventDefault();
      send(NUMPAD[e.code]);
    }
  });

  // 按鈕：data-cmd 直接送出、data-fill 填進輸入框（data-tab 見上面的分頁）
  document.querySelectorAll('[data-cmd]:not(#chip-ctx)').forEach((b) => b.addEventListener('click', () => {
    send(b.dataset.cmd);
    if (isPhone()) setPanel(false);
  }));
  document.querySelectorAll('[data-fill]').forEach((b) => b.addEventListener('click', () => {
    input.value = b.dataset.fill;
    input.focus();
  }));

  // ---------- 字體大小 ----------
  let fs = Number(store.get('fs')) || 0;
  if (fs && fs < 13) fs = 13; // 舊偏好可能存過更小的字級
  function applyFont() {
    if (fs) document.documentElement.style.setProperty('--fs', `${fs}px`);
    reportCols();
  }
  function bumpFont(d) {
    const cur = fs || parseFloat(getComputedStyle(out).fontSize) || 15;
    fs = Math.max(13, Math.min(22, cur + d));
    store.set('fs', String(fs));
    applyFont();
  }
  $('#font-up').addEventListener('click', () => bumpFont(1));
  $('#font-down').addEventListener('click', () => bumpFont(-1));

  // ---------- 單機版 JSON 存檔匯出／匯入 ----------
  // 只在 window.FSS_LOCAL 存在時顯示；伺服器版（WebSocket）不會出現，不會動到多人存檔。
  const saveExportBtn = $('#save-export');
  const saveImportBtn = $('#save-import');
  const saveFileInput = $('#save-file');
  if (window.FSS_LOCAL && saveExportBtn && saveImportBtn && saveFileInput) {
    saveExportBtn.hidden = false;
    saveImportBtn.hidden = false;
    saveExportBtn.addEventListener('click', async () => {
      if (saveExportBtn.disabled) return;
      saveExportBtn.disabled = true;
      const old = saveExportBtn.textContent;
      saveExportBtn.textContent = '匯出中…';
      try {
        await window.FSS_LOCAL.downloadSaveFile();
        print('\n{CYN}（已匯出單機存檔 JSON；檔案在瀏覽器的下載資料夾，內含所有角色與世界狀態。）{NOR}\n');
      } catch (e) {
        alert(`匯出存檔失敗：${e?.message || e}`);
      } finally {
        saveExportBtn.disabled = false;
        saveExportBtn.textContent = old;
      }
    });
    saveImportBtn.addEventListener('click', () => saveFileInput.click());
    saveFileInput.addEventListener('change', async () => {
      const file = saveFileInput.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        if (!window.confirm('匯入存檔會先驗證 JSON 格式與校驗碼；驗證成功後將覆蓋目前單機存檔並重新載入。確定要繼續嗎？')) return;
        // reload:false → 由這裡在成功後重新載入，失敗時留在原頁面顯示原因。
        await window.FSS_LOCAL.importSave(text, { reload: false });
        window.location.reload();
      } catch (e) {
        alert(`匯入失敗（原本的存檔沒有被更動）：${e?.message || e}`);
      } finally {
        saveFileInput.value = '';
      }
    });
  }

  // ---------- 視窗與虛擬鍵盤 ----------
  // iOS 的虛擬鍵盤不會縮小版面，改用 visualViewport 的高度，讓輸入框始終在鍵盤上方
  const vv = window.visualViewport;
  let appH = '';
  function fitViewport() {
    const h = vv ? `${Math.round(vv.height)}px` : '';
    if (vv && vv.offsetTop) window.scrollTo(0, 0);
    if (h === appH) return;
    // 鍵盤升降時 iOS 會連發幾十個事件；高度真的變了才改版面
    const stick = nearBottom();
    appH = h;
    document.body.style.setProperty('--app-h', h);
    // 鍵盤升起或螢幕很矮：收起描述與底部羅盤，把高度讓給文字紀錄
    document.body.classList.toggle('tight', !!vv && vv.height < 620);
    if (stick) toBottom();
  }
  let vvQueued = false;
  const queueFit = () => {
    if (vvQueued) return;
    vvQueued = true;
    requestAnimationFrame(() => {
      vvQueued = false;
      fitViewport();
    });
  };
  if (vv) {
    vv.addEventListener('resize', queueFit);
    vv.addEventListener('scroll', queueFit);
  }
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      reportCols();
      if (!isPhone()) setPanel(false);
      applyTabs();
    }, 200);
  });
  input.addEventListener('focus', () => setTimeout(toBottom, 300));

  createPad($('#side-pad'), $('#side-extra'));
  createPad($('#dock-pad'), $('#chips'));
  onRoom({ exits: [] });
  applyTabs();
  mapRender();
  applyFont();
  fitViewport();
  connect();
  if (!isPhone()) input.focus();
  // 開場：第一次 1.6 秒，之後 0.6 秒
  moment({ kind: 'login', title: $('.brand h1').textContent, sub: $('.brand .sub').textContent, ms: store.get('seen') ? 600 : 1600 });
  store.set('seen', '1');
})();

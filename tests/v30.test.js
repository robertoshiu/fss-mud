// 徹查所有特殊功夫的戰鬥敘述：出招、閃避、招架、絕招，靜態內容檢查加上實際跑一遍戰鬥。
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeWorld, newChar, goto } from './helpers.js';
import { resolveSpans, markMoves, fill } from '../core/text.js';

test('所有特殊功夫的戰鬥敘述（內容檢查）：有名稱、代換符號正確、色碼成對、空手不用兵器、絕招敘述含絕招名', () => {
const w = makeWorld();
const S = w.d.skills;
const ATTACK = ['sword', 'blade', 'whip', 'staff', 'unarmed', 'spells'];
const issues = [];
const add = (id, kind, msg) => issues.push(`${S.name(id)}(${id}) [${kind}] ${msg}`);
const learnableOf = (id) => !!(S.def(id)?.family || S.def(id)?.school);
const COLOR_OPEN = /\{(RED|HIR|GRN|HIG|YEL|HIY|BLU|HIB|MAG|HIM|CYN|HIC|WHT|HIW)\}/g;
function checkText(id, kind, t, { who, needName = true, weapon }) {
  if (needName && !/「[^」]+」/.test(S.named(t, id, who))) add(id, kind, `沒有名稱：${t}`);
  const left = t.replace(/\$[NnwlPp]/g, '');
  if (/\$/.test(left)) add(id, kind, `不明代換符號：${t}`);
  if (!t.includes('$n') && kind !== 'perform-msg') add(id, kind, `沒有 $n（看不出對誰）：${t}`);
  if (kind === 'action' && !t.includes('$N')) add(id, kind, `出招沒有 $N：${t}`);
  if ((kind === 'dodge' || kind === 'parry') && t.includes('$N') && !t.includes('$n')) add(id, kind, `防守句只有 $N：${t}`);
  if (weapon === false && t.includes('$w') && kind === 'action') add(id, kind, `空手功夫卻用了 $w：${t}`);
  if (weapon === true && learnableOf(id) && kind === 'action' && !t.includes('$w')) add(id, kind, `兵器功夫的出招沒寫出兵器（雙持時看不出是哪一手）：${t}`);
  const opens = (t.match(COLOR_OPEN) || []).length, nors = (t.match(/\{NOR\}/g) || []).length;
  if (opens !== nors) add(id, kind, `色碼沒有成對（開 ${opens}、關 ${nors}）：${t}`);
  // 實際渲染一次
  const out = resolveSpans(fill(markMoves(t), { N: '甲', n: '乙', w: '{C=YEL}劍{/C}', l: '胸口', P: '他', p: '他' }));
  if (/\$|\{C=|\{\/C\}/.test(out)) add(id, kind, `渲染殘留：${out}`);
}
for (const [id, d] of Object.entries(S.defs)) {
  if (d.type !== 'special') continue;
  const learnable = !!(d.family || d.school);
  const cats = d.cats || [];
  const atk = cats.find((c) => ATTACK.includes(c));
  const weapon = atk && atk !== 'unarmed' && atk !== 'spells';
  if (atk && !d.actions?.length) add(id, 'action', `能激發為${S.name(atk)}卻沒有出招敘述（會用基本功的敘述，看不出是哪一門）`);
  if (cats.includes('dodge') && !d.dodgeMsgs?.length) add(id, 'dodge', '能激發為輕功卻沒有閃避敘述');
  if (cats.includes('parry') && !d.parryMsgs?.length) add(id, 'parry', '能激發為招架卻沒有招架敘述');
  if (!cats.includes('dodge') && d.dodgeMsgs) add(id, 'dodge', '有閃避敘述但不能激發為輕功');
  if (!cats.includes('parry') && d.parryMsgs) add(id, 'parry', '有招架敘述但不能激發為招架');
  for (const t of d.actions || []) checkText(id, 'action', t, { who: '$N', needName: learnable, weapon });
  for (const t of d.dodgeMsgs || []) checkText(id, 'dodge', t, { who: '$n' });
  for (const t of d.parryMsgs || []) checkText(id, 'parry', t, { who: '$n' });
  for (const [k, pf] of Object.entries(d.performs || {})) {
    const t = pf.msg || '';
    if (!t) add(id, 'perform', `${k} 沒有敘述`);
    if (!t.includes(`「${pf.name}」`)) add(id, 'perform', `${k} 敘述裡沒有絕招名「${pf.name}」：${t}`);
    if (!t.includes('$N')) add(id, 'perform', `${k} 沒有 $N：${t}`);
    if (weapon === false && t.includes('$w')) add(id, 'perform', `${k} 空手絕招用了 $w：${t}`);
    if (!['damage', 'multi', 'aoe', 'busy'].includes(pf.kind)) add(id, 'perform', `${k} 未知種類 ${pf.kind}`);
    if (pf.cat && pf.cat !== cats[0]) add(id, 'perform', `${k} 類別 ${pf.cat} 與主類別 ${cats[0]} 不同`);
    checkText(id, 'perform-msg', t, { who: '$N', needName: true, weapon });
  }
}

  assert.deepEqual(issues, []);
});

test('所有特殊功夫的戰鬥敘述（實際戰鬥）：出招、每一招絕招、閃避、招架都看得到功夫名，沒有殘留符號', async () => {
const w = makeWorld();
const S = w.d.skills, C = w.d.combat;
const c = await newChar(w); const p = c.player;
// 這項測試會在極短時間內逐一施展所有特殊功夫的絕招；關掉指令節流，避免被「指令太快」干擾。
c.s.rateLimited = () => false;
p.exp = 5000000;
goto(w, p, 'village/woods');
for (const o of p.room().livings()) if (o !== p) w.removeLiving(o);
const WEAPON = { sword: 'common/steel-sword', blade: 'common/steel-saber', whip: 'common/leather-whip', staff: 'common/steel-spear', spells: 'common/wand' };
const ATTACK = ['sword', 'blade', 'whip', 'staff', 'unarmed', 'spells'];
let raw = [];
const tell = p.tell.bind(p);
p.tell = (s) => { raw.push(s); return tell(s); };
const issues = [];
const scan = (id, kind) => {
  const txt = raw.join('');
  for (const [re, why] of [[/\$[A-Za-z]/, '殘留代換符號'], [/\{C=|\{\/C\}/, '殘留內部色碼'], [/undefined|null|NaN/, '出現 undefined/null/NaN'], [/「」/, '空的「」'], [/，，|。。|，。/, '標點重複'], [/施展「[^」]+」，施展/, '重複施展'], [/空手.*\{YEL\}雙手/, '']]) if (why && re.test(txt)) issues.push(`${S.name(id)} [${kind}] ${why}：${txt.match(new RegExp(`.{0,30}${re.source}.{0,30}`))?.[0]}`);
  return txt;
};
const reset = () => { raw = []; p.hp = p.maxHp; p.neili = p.maxNeili = 100000; p.unconscious = 0; p.busy = 0; p.cooldowns = {}; };
const dummy = () => { const m = w.clone('village/wild-boar'); m.moveTo(p.room()); m.level = 20; return m; };
const strip = (t) => t.replace(/\{[A-Z]+\}/g, '');
let checked = 0;
for (const [id, d] of Object.entries(S.defs)) {
  if (d.type !== 'special') continue;
  for (const sp of Object.keys(p.skills)) delete p.skills[sp];
  p.enabled = {}; p.enabledSet = {};
  for (const k of ['force', 'dodge', 'parry', 'unarmed', 'sword', 'blade', 'whip', 'staff', 'spells']) p.skills[k] = 200;
  p.skills[id] = 150;
  for (const it of [...p.inv]) { it.equipped = null; it.moveTo(null); } p.equip = {};
  const atk = d.cats.find((x) => ATTACK.includes(x));
  if (atk && WEAPON[atk]) { const wp = w.clone(WEAPON[atk]); wp.moveTo(p); wp.equipped = 'weapon'; p.equip.weapon = wp; }
  for (const cat of d.cats) S.enableAdd(p, cat, id);
  checked++;
  // 出招
  if (atk) {
    reset();
    for (let i = 0; i < 30; i++) { const m = dummy(); C.attack(p, m, { noDefense: true }); w.removeLiving(m); }
    const t = strip(scan(id, '出招'));
    const names = [d.name, ...(d.actions || []).map((a) => strip(a).match(/「([^」]+)」/)?.[1]).filter(Boolean)];
    if (d.actions && (d.family || d.school) && !names.some((n) => t.includes(n))) issues.push(`${d.name} [出招] 實際輸出看不到功夫或招式名`);
    if (WEAPON[atk] && (d.actions || []).some((a) => a.includes('$w')) && !/\{YEL\}/.test(raw.join(''))) issues.push(`${d.name} [出招] 兵器沒有上色`);
    // 絕招
    for (const [k, pf] of Object.entries(d.performs || {})) {
      reset();
      const m = dummy(); m.hp = 999999;
      await c.cmd(`perform ${atk}.${k} ${m.ids[0]}`);
      const out = strip(scan(id, `絕招 ${pf.name}`) + c.text());
      if (!out.includes(pf.name)) issues.push(`${d.name} [絕招 ${pf.name}] 沒有施展出來：${out.slice(0, 120).replace(/\n/g, ' / ')}`);
      C.stopAll(p); w.removeLiving(m);
    }
  }
  // 閃避、招架
  for (const kind of ['dodge', 'parry']) {
    if (!d.cats.includes(kind)) continue;
    reset();
    const m = dummy(); m.level = 1;
    let hit = 0;
    for (let i = 0; i < 300 && hit < 5; i++) { p.hp = p.maxHp; const r = C.attack(m, p); if (r.result === kind || r.result === 'reflect') hit++; }
    const t = strip(scan(id, kind === 'dodge' ? '閃避' : '招架'));
    if (!hit) issues.push(`${d.name} [${kind}] 300 次都沒有${kind === 'dodge' ? '閃開' : '架開'}`);
    else if (!t.includes(d.name) && !(d[`${kind}Msgs`] || []).some((x) => { const n = x.match(/「([^」]+)」/)?.[1]; return n && t.includes(n); })) issues.push(`${d.name} [${kind}] 實際輸出看不到功夫或招式名`);
    C.stopAll(p); w.removeLiving(m);
  }
}

  assert.deepEqual([...new Set(issues)], []);
});

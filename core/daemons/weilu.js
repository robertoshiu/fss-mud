// 鹿鼎奇緣・韋小寶十組織履歷面板（v91）：依 titles 與 linesDone 動態判斷已解鎖／未解鎖，不另存進度。
// 由 weilu 指令與 ask 韋小寶 about 履歷 共用 resumeText(p)。

const DONE = (p, id) => (p?.quests?.linesDone || []).includes(id);
const HAS_TITLE = (p, title) => (p?.titles || []).includes(title);
const HAS_ANY_TITLE = (p, list) => list.some((t) => HAS_TITLE(p, t));

export const WEILU_ORGS = [
  {
    id: 'imperial-guard', name: '大清宮廷內務御前侍衛', job: '御前侍衛副總管（小桂子）', rep: '多隆（w-xiake/duolong）',
    unlock: (p) => HAS_ANY_TITLE(p, ['御前侍衛副總管', '御前侍衛']) || DONE(p, 'w-xiake-xiaoguizi'),
    how: '完成《小桂子》（w-xiake-xiaoguizi）取得御前侍衛副總管。',
  },
  {
    id: 'qing-court', name: '大清朝廷武職爵位', job: '一等忠勇伯 → 悔明大師 → 撫遠大將軍 → 一等鹿鼎公', rep: '康熙（w-xiake/kangxi）',
    unlock: (p) => HAS_ANY_TITLE(p, ['一等忠勇伯', '悔明大師', '撫遠大將軍', '一等鹿鼎公']) || DONE(p, 'w-xiake-luding-1') || DONE(p, 'w-xiake-luding-2'),
    how: '完成《麗春院設局》（一等忠勇伯、悔明大師）、雅克薩（撫遠大將軍）與《東寧降表》（一等鹿鼎公）。',
  },
  {
    id: 'pingxi', name: '平西王府', job: '平西王府座上賓・假公濟私八路統領', rep: '吳三桂（w-xiake/wu-sangui）、吳應熊',
    unlock: (p) => DONE(p, 'w-xiake-luding-1') || HAS_TITLE(p, '一等忠勇伯'),
    how: '完成《麗春院設局・假公濟私八路暴打鄭克塽》。',
  },
  {
    id: 'tiandihui', name: '天地會青木堂', job: '青木堂香主', rep: '陳近南（w-xiake/chen-jinnan）、徐天川',
    unlock: (p) => HAS_TITLE(p, '青木堂香主') || DONE(p, 'w-xiake-qingmu') || DONE(p, 'w-xiake-luding-2'),
    how: '完成《天地會青木堂》（或《東寧降表》總動員）取得青木堂香主。',
  },
  {
    id: 'shenlong', name: '神龍教白龍門', job: '白龍使', rep: '洪安通（w-xiake/hong-antong）、陸高軒',
    unlock: (p) => HAS_TITLE(p, '白龍使') || DONE(p, 'w-xiake-bailong'),
    how: '完成《神龍教白龍使》（w-xiake-bailong）。',
  },
  {
    id: 'muwang', name: '雲南沐王府', job: '沐王府外援・二度圍毆盟友', rep: '沐劍聲（w-xiake/mu-jiansheng）',
    unlock: (p) => DONE(p, 'w-xiake-qingmu') || DONE(p, 'w-xiake-luding-1') || DONE(p, 'w-xiake-luding-2'),
    how: '完成《天地會青木堂》或《麗春院設局》後，沐劍聲願為內應。',
  },
  {
    id: 'shaolin', name: '少林寺／五台山清涼寺', job: '悔明大師（少林背書）', rep: '澄觀（w-xiake/chengguan）、九難',
    unlock: (p) => HAS_TITLE(p, '悔明大師') || DONE(p, 'w-xiake-luding-1'),
    how: '完成《麗春院設局》取得「悔明大師」稱號。',
  },
  {
    id: 'wangwu', name: '王屋派', job: '王屋派恩人・司徒伯雷援兵', rep: '司徒伯雷（w-xiake/situ-bolei）',
    unlock: (p) => DONE(p, 'w-xiake-luding-1'),
    how: '完成《麗春院設局》，司徒伯雷率王屋弟子加入八路圍毆。',
  },
  {
    id: 'tiejian', name: '鐵劍門', job: '鐵劍門恩人・九難師太援兵', rep: '九難（w-xiake/jiunan）',
    unlock: (p) => DONE(p, 'w-xiake-luding-1'),
    how: '完成《麗春院設局》，九難師太以鐵劍門劍法替你壓陣。',
  },
  {
    id: 'eluosi', name: '羅剎國', job: '羅剎國駙馬・撫遠大將軍', rep: '蘇菲亞（w-xiake/sophia）、齊洛諾夫',
    unlock: (p) => HAS_TITLE(p, '撫遠大將軍') || DONE(p, 'w-xiake-yakesa'),
    how: '完成《雅克薩》（w-xiake-yakesa）取得撫遠大將軍，羅剎國封鎖後港。',
  },
];

export function weiluState(p) {
  const orgs = WEILU_ORGS.map((o) => ({ ...o, unlocked: !!o.unlock(p) }));
  return {
    orgs,
    unlockedCount: orgs.filter((o) => o.unlocked).length,
    total: orgs.length,
    titles: [...(p?.titles || [])],
  };
}

export function resumeText(p) {
  const st = weiluState(p);
  const lines = [];
  lines.push('{HIY}◎ 韋小寶履歷・鹿鼎奇緣十組織 ◎{NOR}');
  lines.push(`  {HIW}韋小寶{NOR}（韋爵爺）：${st.titles.length ? st.titles.join('、') : '尚無官職稱號（先完成《小桂子》《天地會青木堂》等相關劇情）'}`);
  lines.push(`  目前解鎖：${st.unlockedCount}/${st.total} 個組織`);
  for (const o of st.orgs) {
    const mark = o.unlocked ? '{HIG}已解鎖{NOR}' : '{YEL}未解鎖{NOR}';
    lines.push(`  ${o.unlocked ? '✔' : '○'} ${o.name}｜${mark}｜韋小寶職務：${o.job}｜代表：${o.rep}`);
    lines.push(`      解鎖：${o.how}`);
  }
  lines.push('  {CYN}提示：完成《麗春院設局・假公濟私八路暴打鄭克塽》《東寧降表・海陸空總動員連本帶利二度暴打鄭克塽》與雅克薩，可逐步補齊十組織履歷。{NOR}');
  return lines.join('\n') + '\n';
}

export default {
  init(world) {
    this.world = world;
  },
  orgs: WEILU_ORGS,
  state: weiluState,
  resumeText,
};

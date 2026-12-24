// 武俠版說明：整篇改寫講到星團設定的主題，其餘沿用原版（輸出時再套用語替換）。
import base from '../help.js';

const KEEP = ['attr', 'skill', 'team', 'set', 'friend', 'perform', 'features'];
const line = (text, re, to) => {
  if (!re.test(text)) throw new Error(`wuxia/help.js：原版說明改過，找不到 ${re}`);
  return text.replace(re, to);
};

const help = Object.fromEntries(KEEP.map((k) => [k, base[k]]));
help.attr = line(help.attr, /與法提瑪的青睞/, '');
help.skill = line(help.skill, /、機甲駕駛 pilot/, '');
help.combat = line(line(base.combat, /在星墜村打怪/, '在柳溪鎮打怪'), /^/, '');
help.guide = line(line(base.guide, /、MH 改裝、陣法合招、Fatima 共鳴/, '、陣法合招'), /、式神、/, '、');
help.guide = help.guide.replace(/、?KOK 二轉／附魔/g, '').replace(/、MH 改裝、陣法、共鳴/, '、陣法').replace(/、式神/g, '').replace(/、MH／Fatima/, '');
help.features = help.features.replace(/、features jobtree、features refit、features resonance/, '').replace(/、shikigami|、jobtree|、enchant|、refit|、resonance/g, '');

Object.assign(help, {
  index: `{HIC}◎ 江湖指南・目錄 ◎{NOR}
  help newbie    新手導覽（先看這個）
  help world     江湖形勢
  help attr      先天天賦與狀態值
  help skill     武功：學習、練習、激發、絕招
  help combat    戰鬥與死亡
  help realm     武學境界與突破
  help family    各地門派（輸入 sect 看路線）
  help law       江湖規矩（傷人與通緝）
  help channel   頻道與表情
  help travel    趕路、驛站、回城
  help team      組隊
  help worlds    五湖四海與江湖故事
  help items     裝備：使用需求、品質詞綴、強化、負重、倉庫
  help set       個人設定
  help friend    好友名單
  help spar      和名家切磋
  help sim       模擬玩家
  help perform   絕招怎麼練出來
  help enhance   裝備強化
  help supply    休息、補給、打工
  guide          攻略：現在這個階段該做什麼
  features       還有哪些江湖行事可做
  next           不知道該做什麼時看這個
  commands       列出所有指令；help 〈指令〉 看用法
`,
  newbie: `{HIY}◎ 新手導覽 ◎{NOR}
1. 看四周：look（l）。移動：n s e w（或 北 南 東 西）。小地圖：map。
2. 跟人說話：ask 〈人〉 about 〈話題〉，例如 ask 里正 about 劫鏢。
3. 主線：quest；travel quest 會自動走到目的地。
4. 學基本功：到柳溪武館 learn trainer sword 10，學完 wield 木劍。
5. 練功：hunt 看附近適合的對手，hunt go 走過去直接開打。名字亮綠好打、黃色相當、紅色危險。
   打不過就 flee；打完 loot 拿戰利品（set autoloot on 會自動拿）。
6. 肚子餓 eat 麵包，口渴 drink；井邊、溪邊可以 fill 水袋。受傷了到客棧或回春堂 rest。
7. 練到 15 級左右，到鎮北驛站輸入 portal 看能去哪裡，出門找門派拜師（bai 〈師父〉）。
8. 聊天：chat 〈話〉、newbie 〈話〉、say 〈話〉。
9. 存檔 save，離開 quit；每 5 分鐘也會自動存檔。
10. 不知道下一步？輸入 next。網頁版下方的「任務」「打怪」「更多」都可以直接點。
`,
  world: `{HIY}◎ 江湖形勢 ◎{NOR}
柳溪鎮是官道旁的一個小鎮，鎮北驛站有車馬通往各地：
  天朝與四洲（15 級起）：雪亭鎮、封山劍廬、六扇門，再往西是異族的諾頓大陸。
  臨安與五嶽（30 級起）：五嶽劍派、日月神教、晚月莊，恩怨最深。
  揚州與天下（35 級起）：全天下俠客的集散地，大理、少林、終南、桃花島、鹿鼎山都從這裡去。
  風雲城（45 級起）：天下會、無雙城、金錢幫，還有古龍筆下的浪子與名劍。
  武林神話（70 級起）：武當、少林、獨孤劍塚，傳說中的人物都還活著。
  苦境武林（80 級起）：素還真、一頁書與三教先天，對上異度魔界，神州存亡在此一戰。
三十年前，持壬申羅盤令的人忽然消失。如今令牌斷成兩半，又出現在這個小鎮上。
`,
  realm: `{HIY}◎ 武學境界 ◎{NOR}
未入流 → 後天 → 先天 → 宗師 → 大宗師 → 天人
  後天：經驗 1,000、內力上限 100
  先天：等級 229、經驗 10,000、內力上限 300、築基丹
  宗師：等級 458、經驗 60,000、內力上限 600、凝金丹，並過雷關
  大宗師：等級 665、經驗 250,000、內力上限 1,200、元嬰果，並過心關
  天人：等級 986、經驗 1,000,000、內力上限 2,400、彗星核晶，並過天關
輸入 breakthrough 突破。{HIY}先天以上請在剛到達那個等級時就先突破，再繼續升級{NOR}。成功率看根骨、福緣與內功。
失敗會走火入魔：內力歸零，十分鐘內氣血上限降低兩成。
突破後的加成（所有屬性 → 基本功夫 → 技能上限倍率）：
  後天：+20% → +10% → ×1.10　先天：+30% → +15% → ×1.15　宗師：+50% → +25% → ×1.25
頓悟：打倒高你 10 級以上的對手，直接跳升等級差的三成，單次最多 9 級。
輸入 realm 看目前進度。
`,
  law: `{HIY}◎ 江湖規矩 ◎{NOR}
  城裡不得私鬥；想和人過招用 fight，雙方同意才算數。
  無故殺害其他玩家會被通緝，衛兵見到就會出手，別人也能領你的賞金。
  經驗 1000 以下的新人不能殺害別人，也不會被別人殺害。
  到客棧 ask 掌櫃 about 罰金，繳交兩倍懸賞金可以撤銷通緝。
`,
  channel: base.channel.split('\n').map((l) => l.replace(/\s*nation 〈話〉\s*國家/, '')).join('\n'),
  travel: `{HIY}◎ 趕路 ◎{NOR}
  travel 〈地方〉      自動走過去（stop 停下）；travel 不加地名列出地標
  travel quest       前往目前任務的地點
  path 〈地方〉        只看路線
  hunt go            走到最近的對手面前直接開打
  portal             在驛站看能去哪些地方；portal 〈代號〉 出發
  portal home        在下車的地方搭車回柳溪鎮
  recall             捏碎神行符回到最近歇過腳的地方（十分鐘一次）
  areas              各地適合的等級
`,
  worlds: `{HIY}◎ 五湖四海與江湖故事 ◎{NOR}
到鎮北驛站輸入 portal，會依你的實力標示「適合、偏難、危險」。差太多時要再輸入一次才會出發。
每個地方都有好幾條江湖故事：
  名字旁有 ! 的人物有事相求，ask 他們就能接；綠色 ? 表示可以回報。
  stories 看所有故事與進度；quest 看手上的事；travel quest 直接過去。
主線「鐵牌記」後半要你完成這些故事，壬申羅盤令會一一記下。
`,
  items: line(line(base.items.replace(/^.*騎士團 騎士槍術.*\n/m, ''), /找鐵匠 enhance 〈裝備〉（王都鐵匠鋪、防具鋪，或各異界的鑄兵師）/, '找各地的鑄兵師 enhance 〈裝備〉'), /異界劇情結束後/, '江湖故事結束後'),
  supply: line(line(base.supply, /神殿或異界入口/, '寺廟或下車的地方'), /在麥田、農舍、雜貨鋪、王都西市集、流星酒館、機庫、獵人小屋、星港碼頭、各異界的鏢局酒樓輸入 work/, '在麥田、鏢局、酒樓輸入 work'),
  enhance: line(base.enhance, /（王都鐵匠鋪、防具鋪，或各異界的鑄兵師）/, '（各地的鑄兵師）'),
  spar: line(base.spar, /星墜村的教頭巴克，以及郭靖、洪七公、蕭峰、令狐沖、張三豐、李尋歡、素還真/, '柳溪武館的嚴館主，以及郭靖、洪七公、蕭峰、令狐沖、張三豐、李尋歡'),
  sim: (base.sim.split('\n').filter((l) => !/星團雷劫峰|異想世界|坦格拉美亞|失落的國度|王國本土/.test(l)).join('\n')).replace(/目前全世界共[^：]*：/, '他們分屬各地門派，例如：'),
});
// 「各地門派」由 sect 指令與門派資料動態列出，這裡只留通則
help.family = `{HIY}◎ 各地門派 ◎{NOR}
每個地方可以拜一位師父，揚州與風雲城可以多拜一位；不同地方可以同時有師門。
  sect             看所有門派、師父在哪裡、怎麼走
  look／ask 〈師父〉 about 拜師   先打聽條件
  bai 〈師父〉      拜師；skills 〈師父〉 看能學什麼；learn 〈師父〉 〈武功〉 〈次數〉
  ask 〈師父〉 about 任務   接師門任務，累積貢獻
  contribute       用貢獻換秘笈、信物與稱號；貢獻滿 20、經驗滿 5000 可拜二階掌門
  betray 〈地方或門派〉 yes   離開師門（會影響新師父教你的上限）
激發本門內功，同門派的招式、招架、輕功成功率提高三成以上。

`;

export default help;

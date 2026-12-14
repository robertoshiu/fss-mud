// 門派、寺廟、王宮附設的休息處：在這些房間也能 rest（和旅店一樣補滿，價錢相同，只是說法不同）。
// kind：temple＝寺廟掛單（收香油錢）、sect＝門派客房（收借宿費）、palace＝王宮值宿房。
// place 是休息時看到的地方，例如「你在{place}歇了一晚」。

export default {
  'capital/palace-court': { kind: 'palace', place: '王宮衛所的值宿房' },
  'capital/training-yard': { kind: 'sect', place: '騎士團的宿舍' },
  'capital/mage-library': { kind: 'sect', place: '圖書室後面的研修室' },
  'mountains/taiyi-hall': { kind: 'sect', place: '太一宗的客舍' },
  'mountains/liuyun-hall': { kind: 'sect', place: '流雲門的客房' },
  'mountains/practice-ground': { kind: 'sect', place: '練功坪旁的弟子寮' },
  'w-eastern/east-temple': { kind: 'temple', place: '白象禪院的寮房' },
  'w-jianghu/shaolin-hall': { kind: 'temple', place: '少林寺的寮房' },
  'w-jianghu/zhengqi-hall': { kind: 'sect', place: '華山派的客房' },
  'w-xiake/chongyang-palace': { kind: 'sect', place: '重陽宮的客堂' },
  'w-xiake/shaolin-gate': { kind: 'temple', place: '少林寺山門旁的客堂' },
  'w-xiake/lingjiu-hall': { kind: 'sect', place: '靈鷲宮的偏殿' },
  'w-pili/wansheng': { kind: 'temple', place: '大日殿的禪房' },
  'w-pili/xuanzong-camp': { kind: 'sect', place: '玄宗的營帳' },
  'w-pili/haofa-hall': { kind: 'sect', place: '昊法修堂的靜室' },
  'w-pili/bodhi-academy': { kind: 'sect', place: '菩提學院的學舍' },
  'w-xiuzhen/zhongnan': { kind: 'sect', place: '重陽宮的客堂' },
  'w-xiuzhen/western-heaven': { kind: 'temple', place: '大雷音寺的禪房' },
};

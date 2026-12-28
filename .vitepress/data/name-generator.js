export const TRADITIONS = [
  {
    id: 'daoist',
    icon: '☯',
    accent: '#4f9d9d',
    en: 'Daoist',
    zh: '道家',
    ja: '道家',
    desc: {
      en: 'Laozi & Zhuangzi — cosmic stillness, unbound freedom, mystery',
      zh: '《道德经》《庄子》——清虚玄妙、逍遥无拘',
      ja: '『老子』『荘子』——清虚・玄妙・逍遥自在'
    }
  },
  {
    id: 'confucian',
    icon: '礼',
    accent: '#c89b3c',
    en: 'Confucian',
    zh: '儒家',
    ja: '儒家',
    desc: {
      en: 'Analects & Mencius — noble virtue, resolve, righteous qi',
      zh: '《论语》《孟子》《礼记》——君子气节、浩然正气',
      ja: '『論語』『孟子』——君子の気節・浩然の気'
    }
  },
  {
    id: 'buddhist',
    icon: '禅',
    accent: '#b98b56',
    en: 'Buddhist & Zen',
    zh: '佛禅',
    ja: '仏教・禅',
    desc: {
      en: 'Sutras & Chan — emptiness, awakening, lotus beyond dust',
      zh: '《金刚经》《心经》《坛经》——空明觉悟、破妄出尘',
      ja: '『般若心経』『壇経』——空明・悟り・塵外'
    }
  },
  {
    id: 'chuci',
    icon: '兰',
    accent: '#9b6bb3',
    en: 'Songs of Chu',
    zh: '楚辞',
    ja: '楚辞',
    desc: {
      en: 'Qu Yuan & Nine Songs — star deities, fragrant herbs, mythic longing',
      zh: '《离骚》《九歌》——神祇浪漫、香草美人、奇诡壮丽',
      ja: '『離騒』『九歌』——神々への浪漫と幽玄の美'
    }
  },
  {
    id: 'tang',
    icon: '唐',
    accent: '#d96b43',
    en: 'Tang Poetry',
    zh: '唐诗',
    ja: '唐詩',
    desc: {
      en: 'Li Bai, Wang Wei & Du Fu — vast skies, frontier winds, bright moons',
      zh: '李白、王维、杜甫——盛唐气象、长风大漠、明月清泉',
      ja: '李白・王維・杜甫——盛唐の雄渾、辺塞と明月'
    }
  },
  {
    id: 'song',
    icon: '词',
    accent: '#6c8ebf',
    en: 'Song Ci',
    zh: '宋词',
    ja: '宋詞',
    desc: {
      en: 'Su Shi, Xin Qiji & Jiang Kui — misty rain, plum shadows, quiet grace',
      zh: '苏轼、辛弃疾、姜夔——烟雨清欢、疏影暗香、苍凉隽永',
      ja: '蘇軾・辛棄疾・姜夔——煙雨の風雅と繊細な余情'
    }
  },
  {
    id: 'wuxing',
    icon: '行',
    accent: '#c45c5c',
    en: 'Five Elements',
    zh: '五行',
    ja: '五行',
    desc: {
      en: 'Metal, Wood, Water, Fire & Earth — elemental forces of Chinese cosmology',
      zh: '金木水火土——相生相克、自然造化之力',
      ja: '木火土金水——万物を巡る五行の理'
    }
  },
  {
    id: 'wuxia',
    icon: '剑',
    accent: '#b83b3b',
    en: 'Wuxia Jianghu',
    zh: '武侠江湖',
    ja: '武侠・江湖',
    desc: {
      en: 'Wandering blades, snow & oaths — built for Where Winds Meet & Phantom Blade',
      zh: '孤鸿剑气、风雪江湖——适配《燕云十六声》《影之刃零》',
      ja: '孤高の剣客と江湖の義——『風燕伝』『影之刃零』向け'
    }
  },
  {
    id: 'myth',
    icon: '玄',
    accent: '#a30000',
    en: 'Dark Myth',
    zh: '山海志怪',
    ja: '山海・神魔',
    desc: {
      en: 'Classic of Mountains & Seas, star gods & demon-banishers — Black Myth vibe',
      zh: '《山海经》、星宿神魔与镇邪降妖——黑神话暗黑志怪风',
      ja: '『山海経』と星宿・降魔——『黒神話』系ダーク神話'
    }
  }
]

export const ELEMENTS = [
  { id: 'metal', hanzi: '金', accent: '#c9c2b5', en: 'Metal', zh: '金 · 锋锐', ja: '金・鋭気' },
  { id: 'wood', hanzi: '木', accent: '#5a9e6f', en: 'Wood', zh: '木 · 青岚', ja: '木・生気' },
  { id: 'water', hanzi: '水', accent: '#4d82b8', en: 'Water', zh: '水 · 幽澜', ja: '水・幽玄' },
  { id: 'fire', hanzi: '火', accent: '#d95338', en: 'Fire', zh: '火 · 炽焰', ja: '火・熾烈' },
  { id: 'earth', hanzi: '土', accent: '#b88c4a', en: 'Earth', zh: '土 · 镇岳', ja: '土・厚重' }
]

export const FORMATS = [
  {
    id: 'codename',
    en: '2-Char Alias',
    zh: '双字雅号',
    ja: '二字の雅号',
    hint: {
      en: 'Crisp & iconic for Steam / Discord / RPG',
      zh: '凝练好记，最适合作为游戏 ID 与代号',
      ja: '簡潔で覚えやすいゲームID向け'
    }
  },
  {
    id: 'fullname',
    en: 'Full Name',
    zh: '完整姓名',
    ja: 'フルネーム',
    hint: {
      en: 'Classical surname + given name for RPGs',
      zh: '古风姓氏 + 名，适合《燕云》等角色扮演',
      ja: '古風な姓＋名、RPGキャラメイク向け'
    }
  },
  {
    id: 'moniker',
    en: 'Title & Moniker',
    zh: '道号 / 江湖名号',
    ja: '道号・通り名',
    hint: {
      en: 'Name + Daoist, Zen, Scholar, or Jianghu title',
      zh: '附带散人、禅师、剑客、先生等东方名号',
      ja: '散人・禅師・剣客などの称号付き'
    }
  }
]

export const VIBES = [
  { id: 'all', en: 'Any Vibe', zh: '不限气质', ja: '指定なし' },
  { id: 'fierce', en: 'Fierce & Bold', zh: '刚烈霸气', ja: '剛烈・豪快' },
  { id: 'ethereal', en: 'Poetic & Ethereal', zh: '清雅灵动', ja: '清雅・幽玄' },
  { id: 'serene', en: 'Calm & Enigmatic', zh: '沉静孤高', ja: '静謐・孤高' }
]

export const SURNAMES = [
  { id: 'shen', hanzi: '沈', pinyin: 'Shěn', plain: 'Shen', pron: 'Shun', traditions: ['wuxia', 'song', 'tang', 'chuci', 'wuxing'] },
  { id: 'xie', hanzi: '谢', hanziJa: '謝', pinyin: 'Xiè', plain: 'Xie', pron: 'Shyeh', traditions: ['wuxia', 'song', 'tang', 'confucian'] },
  { id: 'lu', hanzi: '陆', hanziJa: '陸', pinyin: 'Lù', plain: 'Lu', pron: 'Loo', traditions: ['wuxia', 'song', 'confucian', 'wuxing'] },
  { id: 'su', hanzi: '苏', hanziJa: '蘇', pinyin: 'Sū', plain: 'Su', pron: 'Soo', traditions: ['song', 'tang', 'chuci', 'confucian'] },
  { id: 'yan', hanzi: '燕', pinyin: 'Yàn', plain: 'Yan', pron: 'Yahn', traditions: ['wuxia', 'tang', 'myth'] },
  { id: 'xiao', hanzi: '萧', hanziJa: '蕭', pinyin: 'Xiāo', plain: 'Xiao', pron: 'Shyow', traditions: ['wuxia', 'tang', 'song', 'chuci'] },
  { id: 'gu', hanzi: '顾', hanziJa: '顧', pinyin: 'Gù', plain: 'Gu', pron: 'Goo', traditions: ['confucian', 'song', 'wuxia'] },
  { id: 'chu', hanzi: '楚', pinyin: 'Chǔ', plain: 'Chu', pron: 'Choo', traditions: ['chuci', 'wuxia', 'tang'] },
  { id: 'wen', hanzi: '温', pinyin: 'Wēn', plain: 'Wen', pron: 'Wun', traditions: ['confucian', 'song', 'daoist'] },
  { id: 'lin', hanzi: '林', pinyin: 'Lín', plain: 'Lin', pron: 'Leen', traditions: ['daoist', 'buddhist', 'song', 'wuxing'] },
  { id: 'pei', hanzi: '裴', pinyin: 'Péi', plain: 'Pei', pron: 'Pay', traditions: ['tang', 'wuxia', 'confucian'] },
  { id: 'bai', hanzi: '白', pinyin: 'Bái', plain: 'Bai', pron: 'Bye', traditions: ['tang', 'daoist', 'wuxia', 'wuxing'] },
  { id: 'ye', hanzi: '叶', hanziJa: '葉', pinyin: 'Yè', plain: 'Ye', pron: 'Yeh', traditions: ['wuxia', 'song', 'wuxing'] },
  { id: 'qin', hanzi: '秦', pinyin: 'Qín', plain: 'Qin', pron: 'Chin', traditions: ['wuxia', 'myth', 'tang'] },
  { id: 'liu', hanzi: '柳', pinyin: 'Liǔ', plain: 'Liu', pron: 'Lyoh', traditions: ['song', 'tang', 'chuci'] },
  { id: 'ling', hanzi: '凌', pinyin: 'Líng', plain: 'Ling', pron: 'Leeng', traditions: ['wuxia', 'myth', 'wuxing'] },
  { id: 'mo', hanzi: '墨', pinyin: 'Mò', plain: 'Mo', pron: 'Mwoh', traditions: ['daoist', 'myth', 'wuxia'] },
  { id: 'xuan', hanzi: '玄', pinyin: 'Xuán', plain: 'Xuan', pron: 'Shwahn', traditions: ['daoist', 'myth', 'wuxing'] },
  { id: 'ji', hanzi: '纪', hanziJa: '紀', pinyin: 'Jì', plain: 'Ji', pron: 'Jee', traditions: ['confucian', 'tang', 'wuxia'] },
  { id: 'yu', hanzi: '虞', pinyin: 'Yú', plain: 'Yu', pron: 'Yoo', traditions: ['chuci', 'song', 'confucian'] },
  { id: 'shi', hanzi: '释', hanziJa: '釈', pinyin: 'Shì', plain: 'Shi', pron: 'Shr', traditions: ['buddhist'] },
  { id: 'hui', hanzi: '慧', pinyin: 'Huì', plain: 'Hui', pron: 'Hway', traditions: ['buddhist'] },
  { id: 'murong', hanzi: '慕容', pinyin: 'Mùróng', plain: 'Murong', pron: 'Moo-Rohng', traditions: ['wuxia', 'chuci', 'tang'] },
  { id: 'nangong', hanzi: '南宫', hanziJa: '南宮', pinyin: 'Nángōng', plain: 'Nangong', pron: 'Nahn-Gohng', traditions: ['daoist', 'myth', 'wuxia'] }
]

export const TITLES = [
  { id: 'sanren', hanzi: '散人', pinyin: 'Sǎnrén', plain: 'Sanren', pron: 'Sahn-Ren', traditions: ['daoist', 'song', 'wuxing'], en: 'Unbound Recluse', zh: '逍遥散人', ja: '逍遥の散人' },
  { id: 'daoren', hanzi: '道人', pinyin: 'Dàorén', plain: 'Daoren', pron: 'Dow-Ren', traditions: ['daoist', 'wuxing'], en: 'Daoist Adept', zh: '修道高人', ja: '道士' },
  { id: 'zhenren', hanzi: '真人', pinyin: 'Zhēnrén', plain: 'Zhenren', pron: 'Jen-Ren', traditions: ['daoist'], en: 'Perfected Immortal', zh: '得道真人', ja: '真人' },
  { id: 'xiansheng', hanzi: '先生', pinyin: 'Xiānshēng', plain: 'Xiansheng', pron: 'Shyahn-Shung', traditions: ['confucian', 'tang', 'song'], en: 'Venerable Master', zh: '儒雅先生', ja: '先生' },
  { id: 'jushi', hanzi: '居士', pinyin: 'Jūshì', plain: 'Jushi', pron: 'Jyoo-Shr', traditions: ['confucian', 'buddhist', 'song', 'tang'], en: 'Scholar-Recluse', zh: '隐逸居士', ja: '居士' },
  { id: 'jun', hanzi: '君', pinyin: 'Jūn', plain: 'Jun', pron: 'Jyoon', traditions: ['confucian', 'chuci'], en: 'Noble Sovereign', zh: '君子雅称', ja: '君' },
  { id: 'chanshi', hanzi: '禅师', hanziJa: '禅師', pinyin: 'Chánshī', plain: 'Chanshi', pron: 'Chahn-Shr', traditions: ['buddhist'], en: 'Zen Master', zh: '禅宗大师', ja: '禅師' },
  { id: 'xingzhe', hanzi: '行者', pinyin: 'Xíngzhě', plain: 'Xingzhe', pron: 'Sheeng-Juh', traditions: ['buddhist', 'myth', 'wuxia'], en: 'Pilgrim Walker', zh: '苦行僧 / 行者', ja: '行者' },
  { id: 'zhe', hanzi: '尊者', pinyin: 'Zūnzhě', plain: 'Zunzhe', pron: 'Dzoon-Juh', traditions: ['buddhist'], en: 'Venerable Arhat', zh: '觉悟尊者', ja: '尊者' },
  { id: 'jianke', hanzi: '剑客', hanziJa: '剣客', pinyin: 'Jiànkè', plain: 'Jianke', pron: 'Jyahn-Kuh', traditions: ['wuxia', 'tang', 'wuxing'], en: 'Swordsman', zh: '江湖剑客', ja: '剣客' },
  { id: 'langke', hanzi: '浪客', pinyin: 'Làngkè', plain: 'Langke', pron: 'Lahng-Kuh', traditions: ['wuxia', 'song', 'chuci'], en: 'Wandering Blade', zh: '江湖浪客', ja: '浪客' },
  { id: 'gongzi', hanzi: '公子', pinyin: 'Gōngzǐ', plain: 'Gongzi', pron: 'Gohng-Dz', traditions: ['chuci', 'song', 'wuxia'], en: 'Noble Youth', zh: '风雅公子', ja: '公子' },
  { id: 'cike', hanzi: '词客', hanziJa: '詞客', pinyin: 'Cíkè', plain: 'Cike', pron: 'Tsr-Kuh', traditions: ['song', 'tang', 'chuci'], en: 'Lyric Poet', zh: '风流词客', ja: '詞客' },
  { id: 'xingjun', hanzi: '星君', pinyin: 'Xīngjūn', plain: 'Xingjun', pron: 'Sheeng-Jyoon', traditions: ['myth', 'daoist', 'chuci'], en: 'Star Sovereign', zh: '星宿神君', ja: '星君' },
  { id: 'shenjun', hanzi: '神君', pinyin: 'Shénjūn', plain: 'Shenjun', pron: 'Shun-Jyoon', traditions: ['myth', 'wuxing'], en: 'Mythic Lord', zh: '镇守神君', ja: '神君' }
]

export const INPUT_HINTS = {
  alex: ['hero', 'blade', 'wind', 'honor'],
  alexander: ['hero', 'blade', 'king', 'honor'],
  arthur: ['king', 'noble', 'mountain', 'sword'],
  luna: ['moon', 'night', 'silver', 'water'],
  selene: ['moon', 'night', 'pure', 'light'],
  diana: ['moon', 'hunter', 'frost', 'clear'],
  kai: ['ocean', 'wave', 'wind', 'fire'],
  leo: ['fierce', 'sun', 'fire', 'noble'],
  max: ['grand', 'vast', 'mountain', 'fierce'],
  lucas: ['light', 'dawn', 'clear', 'sun'],
  luke: ['light', 'dawn', 'clear', 'virtue'],
  elena: ['light', 'moon', 'grace', 'flower'],
  claire: ['clear', 'bright', 'pure', 'mirror'],
  aurora: ['dawn', 'sun', 'cloud', 'sky'],
  nova: ['star', 'sky', 'fire', 'dawn'],
  ash: ['ember', 'fire', 'dust', 'smoke'],
  ember: ['ember', 'fire', 'flame', 'crimson'],
  blaze: ['fire', 'flame', 'crimson', 'sun'],
  phoenix: ['fire', 'bird', 'crimson', 'rebirth'],
  dragon: ['dragon', 'thunder', 'sky', 'cloud'],
  shadow: ['shadow', 'night', 'void', 'mist'],
  raven: ['night', 'shadow', 'lone', 'bird'],
  noir: ['night', 'dark', 'void', 'shadow'],
  void: ['void', 'empty', 'abyss', 'stillness'],
  frost: ['frost', 'snow', 'ice', 'cold'],
  winter: ['snow', 'frost', 'cold', 'mountain'],
  ice: ['frost', 'ice', 'cold', 'water'],
  snow: ['snow', 'white', 'frost', 'quiet'],
  storm: ['wind', 'thunder', 'wave', 'cloud'],
  wind: ['wind', 'sky', 'free', 'cloud'],
  rain: ['rain', 'mist', 'water', 'quiet'],
  mist: ['mist', 'cloud', 'mountain', 'dream'],
  zen: ['zen', 'stillness', 'empty', 'mirror'],
  sage: ['wisdom', 'virtue', 'calm', 'scholar'],
  lotus: ['lotus', 'pure', 'flower', 'zen'],
  blade: ['sword', 'blade', 'sharp', 'metal'],
  sword: ['sword', 'blade', 'honor', 'wuxia'],
  wolf: ['lone', 'fierce', 'mountain', 'night'],
  fox: ['spirit', 'mist', 'moon', 'dream'],
  ghost: ['spirit', 'night', 'abyss', 'shadow'],
  reaper: ['destiny', 'abyss', 'blade', 'night'],
  king: ['king', 'sovereign', 'sky', 'noble'],
  star: ['star', 'sky', 'cosmos', 'destiny'],
  ocean: ['ocean', 'wave', 'water', 'vast'],
  sea: ['ocean', 'wave', 'water', 'vast'],
  river: ['water', 'river', 'clear', 'drift'],
  mountain: ['mountain', 'earth', 'steady', 'peak'],
  stone: ['earth', 'steady', 'mountain', 'jade'],
  jade: ['jade', 'pure', 'noble', 'green'],
  plum: ['plum', 'flower', 'snow', 'fragrance'],
  orchid: ['orchid', 'flower', 'fragrance', 'noble'],
  bamboo: ['wood', 'green', 'calm', 'noble'],
  fire: ['fire', 'flame', 'sun', 'crimson'],
  flame: ['fire', 'flame', 'ember', 'crimson'],
  water: ['water', 'wave', 'calm', 'deep'],
  metal: ['metal', 'blade', 'sharp', 'frost'],
  wood: ['wood', 'forest', 'spring', 'wind'],
  earth: ['earth', 'mountain', 'steady', 'vast'],
  dark: ['night', 'shadow', 'abyss', 'dark'],
  light: ['light', 'bright', 'dawn', 'clear'],
  lone: ['lone', 'wander', 'bird', 'quiet'],
  wander: ['wander', 'free', 'wind', 'boat'],
  peace: ['calm', 'stillness', 'pure', 'zen'],
  truth: ['truth', 'wisdom', 'clear', 'mirror'],
  fate: ['destiny', 'star', 'cosmos', 'sky']
}

export const GAME_LINKS = {
  wukong: {
    path: '/projects/wukong',
    en: 'Black Myth: Wukong',
    zh: '黑神话：悟空',
    ja: '黒神話：悟空'
  },
  zhongkui: {
    path: '/projects/zhong-kui/lore',
    en: 'Black Myth: Zhong Kui',
    zh: '黑神话：钟馗',
    ja: '黒神話：鍾馗'
  },
  yanyun: {
    path: '/projects/yanyun',
    en: 'Where Winds Meet',
    zh: '燕云十六声',
    ja: '風燕伝'
  },
  phantomBlade: {
    path: '/projects/phantom-blade',
    en: 'Phantom Blade Zero',
    zh: '影之刃零',
    ja: '影之刃零'
  },
  wuchang: {
    path: '/projects/wuchang',
    en: 'WUCHANG: Fallen Feathers',
    zh: '明末：渊虚之羽',
    ja: '明末：ウツロノハネ'
  }
}

export const ARCHETYPE_TO_TRADITION = {
  destined: { tradition: 'myth', vibe: 'fierce' },
  judge: { tradition: 'confucian', vibe: 'fierce' },
  alchemist: { tradition: 'daoist', vibe: 'serene' },
  blade: { tradition: 'wuxia', vibe: 'fierce' },
  nameless: { tradition: 'buddhist', vibe: 'serene' },
  wanderer: { tradition: 'song', vibe: 'ethereal' }
}

/**
 * 108 curated classical Chinese gaming names across 9 traditions.
 * Compact helper keeps the file clean while guaranteeing exact citations & 3-locale parity.
 */
function n(
  id,
  hanzi,
  pinyin,
  plainPinyin,
  pronunciation,
  tradition,
  element,
  vibe,
  keywords,
  chars,
  source,
  meaning,
  epithet,
  gameFit,
  hanziJa
) {
  const jaName = hanziJa || hanzi
  const jaChars = [...jaName]
  return {
    id,
    hanzi,
    hanziJa: jaName,
    pinyin,
    plainPinyin,
    pronunciation,
    tradition,
    element,
    vibe,
    keywords,
    chars: chars.map(([c, p, en, zh, ja], idx) => ({
      c,
      cJa: jaChars[idx] || c,
      p,
      en,
      zh,
      ja
    })),
    source: { zh: source[0], en: source[1], ja: source[2] },
    meaning: { en: meaning[0], zh: meaning[1], ja: meaning[2] },
    epithet: { en: epithet[0], zh: epithet[1], ja: epithet[2] },
    gameFit
  }
}

export const CURATED_NAMES = [
  // ==================== 1. 道家 DAOIST (12) ====================
  n(
    'taichu', '太初', 'Tài Chū', 'Taichu', 'Tye-Choo', 'daoist', 'metal', 'serene',
    ['origin', 'void', 'cosmos', 'dawn', 'ancient', 'beginning'],
    [['太', 'tài', 'supreme / primordial', '至极、鸿蒙', '至高・太古'], ['初', 'chū', 'first beginning', '本源、开端', '始まり']],
    ['《庄子·天地》「泰初有无，无有无名」', 'Zhuangzi · Heaven & Earth — "In the Grand Beginning, there was non-being without name."', '『荘子・天地』「泰初に無有り、無有りて名無し」'],
    ['The primordial stillness before heaven, earth, or names came to be.', '万物未分、无名无形时的鸿蒙太初之境。', '天地も名も生まれる以前の、根源的な静寂。'],
    ['Primordial Origin', '鸿蒙太初', '太初の源'],
    ['wukong', 'wuchang']
  ),
  n(
    'fuyao', '扶摇', 'Fú Yáo', 'Fuyao', 'Foo-Yow', 'daoist', 'wood', 'fierce',
    ['wind', 'sky', 'soar', 'free', 'storm', 'bird'],
    [['扶', 'fú', 'lift / ride upward', '托举、乘风', '支え昇る'], ['摇', 'yáo', 'whirlwind / spiral', '盘旋直上', '旋風']],
    ['《庄子·逍遥游》「抟扶摇而上者九万里」', 'Zhuangzi · Free & Easy Wandering — "Riding the whirlwind ninety thousand miles into the sky."', '『荘子・逍遥遊』「扶揺に摶ちて上る者九万里」'],
    ['The spiraling cyclone that carries the giant Peng bird beyond mortal horizons.', '大鹏借以直上九万里的盘旋飓风，象征扶摇直上、挣脱桎梏。', '大鵬が九万里の彼方へ昇るための旋風。束縛を超える飛翔。'],
    ['Skyward Whirlwind', '九万扶摇', '九万里の旋風'],
    ['wukong', 'yanyun'], '扶揺'
  ),
  n(
    'qingming', '青冥', 'Qīng Míng', 'Qingming', 'Ching-Meeng', 'daoist', 'wood', 'ethereal',
    ['sky', 'vast', 'azure', 'abyss', 'cloud', 'high'],
    [['青', 'qīng', 'azure / verdant', '青苍、深碧', '青蒼'], ['冥', 'míng', 'boundless / deep', '幽深无际', '幽冥・果てしない']],
    ['《庄子·逍遥游》/ 唐代仙道诗句「脚著谢公屐，身登青云梯……青冥浩荡不见底」', 'Daoist & Tang Verse — "The boundless azure firmament stretches without bottom."', '道家・李白詩「青冥浩蕩として底を見ず」'],
    ['The bottomless azure firmament where immortals drift above the clouds.', '浩荡无际的青苍高天，道家仙游所向之境。', '底知れぬ蒼穹。仙人が雲外を遊ぶ果てしない高天。'],
    ['Azure Firmament', '浩荡青冥', '蒼穹の彼方'],
    ['wukong', 'yanyun']
  ),
  n(
    'xuanwei', '玄微', 'Xuán Wēi', 'Xuanwei', 'Shwahn-Way', 'daoist', 'water', 'serene',
    ['mystery', 'subtle', 'wisdom', 'dark', 'cosmos', 'truth'],
    [['玄', 'xuán', 'profound / dark mystery', '玄奥、幽微', '玄妙・深遠'], ['微', 'wēi', 'subtle / unseen', '精微、细察', '微細']],
    ['《道德经》第十五章「微妙玄通，深不可识」', 'Dao De Jing · Ch. 15 — "Subtle, mysterious, and profound—too deep to be fathomed."', '『道徳経』第十五章「微妙玄通、深くして識るべからず」'],
    ['A mind attuned to the subtle, unseen patterns beneath the surface of the world.', '洞察万物幽微变化、深不可测的玄通之智。', '万物の背後に潜む微細で深遠な理を見抜く眼差し。'],
    ['Subtle Mystery', '玄通微妙', '玄妙の理'],
    ['wukong', 'wuchang']
  ),
  n(
    'zhibai', '知白', 'Zhī Bái', 'Zhibai', 'Jr-Bye', 'daoist', 'metal', 'serene',
    ['light', 'shadow', 'balance', 'clarity', 'white', 'truth'],
    [['知', 'zhī', 'know / perceive', '明察、知晓', '知る・悟る'], ['白', 'bái', 'radiance / clarity', '光明、素白', '白・光明']],
    ['《道德经》第二十八章「知其白，守其黑，为天下式」', 'Dao De Jing · Ch. 28 — "Know the radiant white, yet keep to the quiet dark."', '『道徳経』第二十八章「其の白を知りて、其の黒を守る」'],
    ['One who understands glory and brilliance yet chooses quiet restraint.', '洞悉显耀光明，却甘守暗淡谦卑的道家处世智慧。', '栄光と光明を知りつつ、あえて静かな闇を守る境地。'],
    ['Keeper of Quiet Light', '知白守黑', '白を知り黒を守る'],
    ['wukong', 'phantomBlade']
  ),
  n(
    'qingxu', '清虚', 'Qīng Xū', 'Qingxu', 'Ching-Shyoo', 'daoist', 'water', 'ethereal',
    ['void', 'clear', 'pure', 'calm', 'spirit', 'wind'],
    [['清', 'qīng', 'pure / clear', '澄澈、无染', '清澄'], ['虚', 'xū', 'empty / open void', '虚静、空灵', '虚静・空霊']],
    ['《道德经》「致虚极，守静笃」/ 道家清虚之境', 'Dao De Jing — "Attain utmost emptiness; hold fast to deep stillness."', '『道徳経』「虚を致すこと極まり、静を守ること篤し」'],
    ['Crystal stillness of spirit—empty like a valley, reflecting all without clinging.', '澄澈空灵、物我两忘的清静虚明之境。', '澄み渡る空の静けさ。何も執着せず万象を映す心。'],
    ['Luminous Emptiness', '虚静清灵', '清虚の境'],
    ['wukong', 'wuchang'], '清虚'
  ),
  n(
    'wuya', '无涯', 'Wú Yá', 'Wuya', 'Woo-Yah', 'daoist', 'water', 'serene',
    ['boundless', 'ocean', 'wander', 'cosmos', 'free', 'vast'],
    [['无', 'wú', 'without / non-being', '无尽、虚无', '無・果てなき'], ['涯', 'yá', 'shore / limit', '边际、涯岸', '涯・果て']],
    ['《庄子·养生主》「吾生也有涯，而知也无涯」', 'Zhuangzi · Nourishing Life — "Our life has a limit, yet knowledge has none."', '『荘子・養生主』「吾が生や涯有りて、知や涯無し」'],
    ['Boundless as an horizonless sea—refusing to be caged by mortal limits.', '无边无际，指向超越肉身局限的浩瀚求索。', '果てしない大海のように、人の限界を超える探究心。'],
    ['Without Shore', '浩瀚无涯', '果てなき涯'],
    ['wukong', 'yanyun'], '無涯'
  ),
  n(
    'nanhua', '南华', 'Nán Huá', 'Nanhua', 'Nahn-Hwah', 'daoist', 'wood', 'ethereal',
    ['dream', 'butterfly', 'south', 'classic', 'free', 'sage'],
    [['南', 'nán', 'south / warmth', '南冥、向阳', '南'], ['华', 'huá', 'splendor / blossom', '华彩、菁华', '華・輝き']],
    ['唐玄宗敕封庄子为「南华真人」，《庄子》尊称《南华真经》', 'Imperial Title of Zhuangzi — "True Scripture of Southern Splendor (Nanhua)."', '荘子の尊称「南華真人」および『南華真経』より'],
    ['Named for Zhuangzi’s immortal moniker—dreaming butterflies and cosmic humor.', '庄子仙号与《南华真经》之名，自带蝴蝶梦与逍遥风骨。', '荘子の仙号に由来。胡蝶の夢と自在な風骨を宿す名。'],
    ['Southern Sage', '南华梦蝶', '南華の仙'],
    ['wukong', 'yanyun'], '南華'
  ),
  n(
    'xuantong', '玄同', 'Xuán Tóng', 'Xuantong', 'Shwahn-Tohng', 'daoist', 'earth', 'serene',
    ['harmony', 'dust', 'light', 'unity', 'void', 'peace'],
    [['玄', 'xuán', 'mystic / profound', '玄妙、幽深', '玄妙'], ['同', 'tóng', 'oneness / blend', '大同、和同', '調和・同一']],
    ['《道德经》第五十六章「和其光，同其尘，是谓玄同」', 'Dao De Jing · Ch. 56 — "Soften the glare, blend with the dust—this is Mystic Oneness."', '『道徳経』第五十六章「其の光を和らげ、其の塵に同じくす。是を玄同と謂う」'],
    ['Hiding one’s brilliance among mortals to walk in seamless harmony with the Dao.', '敛锋芒、入红尘，与万物浑然为一的至高境界。', '鋭い光を和らげ、俗世の塵に交わり道と一つになる境地。'],
    ['Mystic Oneness', '和光同尘', '和光同塵'],
    ['wukong', 'yanyun']
  ),
  n(
    'yunji', '云笈', 'Yún Jí', 'Yunji', 'Yoon-Jee', 'daoist', 'wood', 'ethereal',
    ['cloud', 'book', 'scroll', 'wisdom', 'sky', 'scholar'],
    [['云', 'yún', 'cloud / celestial', '流云、仙气', '雲'], ['笈', 'jí', 'book chest / satchel', '书箱、典籍', '書箱']],
    ['宋代道藏精华《云笈七签》，喻以云为匣收藏天书秘笈', 'Yunji Qiqian ("Seven Tablets in a Cloudy Satchel") — encyclopedic Daoist canon.', '道教の秘典『雲笈七籤』より。雲の箱に収めた天書。'],
    ['A satchel woven of clouds holding forbidden celestial scriptures.', '仙家以流云为匣所藏的秘笈天书，清雅而神秘。', '雲で織られた書箱に秘められた仙界の典籍。'],
    ['Cloud Satchel', '云匣天书', '雲の秘典'],
    ['wukong', 'wuchang'], '雲笈'
  ),
  n(
    'guixu', '归墟', 'Guī Xū', 'Guixu', 'Gway-Shyoo', 'daoist', 'water', 'fierce',
    ['abyss', 'ocean', 'void', 'return', 'deep', 'myth'],
    [['归', 'guī', 'return / converge', '归宿、汇聚', '帰る'], ['墟', 'xū', 'great abyss / ruin', '深壑、归墟', '大壑・廃墟']],
    ['《列子·汤问》「渤海之东不知几亿万里，有大壑焉……名曰归墟」', 'Liezi · Questions of Tang — "Beyond the eastern sea lies a bottomless abyss called Guixu, where all waters return."', '『列子・湯問』「大壑有り、実に惟れ底無きの谷、名づけて帰墟と曰う」'],
    ['The mythic bottomless trench of the eastern sea into which all rivers and stars flow.', '百川归海而不盈的上古无底神渊，幽深壮阔。', 'あらゆる海と天の川が注ぎ込むという底知れぬ神話の大淵。'],
    ['Abyss of Return', '百川归墟', '万水帰る大淵'],
    ['wuchang', 'wukong'], '帰墟'
  ),
  n(
    'supu', '素朴', 'Sù Pǔ', 'Supu', 'Soo-Poo', 'daoist', 'earth', 'serene',
    ['pure', 'unhewn', 'calm', 'wood', 'truth', 'simple'],
    [['素', 'sù', 'undyed silk / pure', '本色、洁白', '素・無垢'], ['朴', 'pǔ', 'unhewn timber', '未经雕琢之木', '朴・原木']],
    ['《道德经》第十九章「见素抱朴，少私寡欲」', 'Dao De Jing · Ch. 19 — "Embrace the undyed silk and the uncarved block."', '『道徳経』第十九章「素を見し朴を抱き、私を少なくし欲を寡なくす」'],
    ['Uncarved wood and undyed silk—strength drawn from unadorned authenticity.', '不事雕琢的本真之力，越是质朴越难以被摧折。', '飾らぬ原木と白絹のように、偽りなき本質の強さ。'],
    ['Uncarved Block', '见素抱朴', '素朴の本真'],
    ['wukong', 'yanyun']
  ),

  // ==================== 2. 儒家 CONFUCIAN (12) ====================
  n(
    'mingde', '明德', 'Míng Dé', 'Mingde', 'Meeng-Duh', 'confucian', 'fire', 'serene',
    ['virtue', 'light', 'bright', 'noble', 'honor', 'king'],
    [['明', 'míng', 'illuminate / bright', '彰明、光辉', '明らか'], ['德', 'dé', 'virtue / integrity', '品德、仁德', '徳']],
    ['《礼记·大学》「大学之道，在明明德」', 'The Great Learning — "The way of great learning lies in illuminating luminous virtue."', '『大学』「大学の道は、明徳を明らかにするに在り」'],
    ['Inner moral radiance that guides others without needing a crown.', '以自身光明之德照彻暗夜的君子风范。', '自らの清らかな徳で周囲を照らす君子のあり方。'],
    ['Luminous Virtue', '明明德者', '明徳の君子'],
    ['yanyun', 'zhongkui'], '明徳'
  ),
  n(
    'haoran', '浩然', 'Hào Rán', 'Haoran', 'How-Rahn', 'confucian', 'metal', 'fierce',
    ['righteous', 'vast', 'hero', 'brave', 'qi', 'honor'],
    [['浩', 'hào', 'vast / mighty', '浩大、磅礴', '浩大'], ['然', 'rán', 'steadfast state', '沛然之态', '然り']],
    ['《孟子·公孙丑上》「我善养吾浩然之气」', 'Mencius — "I am skilled at nourishing my vast, flood-like righteous qi."', '『孟子・公孫丑上』「我善く吾が浩然の気を養う」'],
    ['Unbreakable righteous spirit that fills heaven and earth and fears no tyrant.', '充塞天地、不屈于权贵与妖邪的正大气象。', '天地に満ち、いかなる邪悪にも屈しない正大の気。'],
    ['Righteous Tempest', '浩然正气', '浩然の気'],
    ['zhongkui', 'yanyun']
  ),
  n(
    'zhiyuan', '致远', 'Zhì Yuǎn', 'Zhiyuan', 'Jr-Ywahn', 'confucian', 'earth', 'serene',
    ['far', 'vision', 'calm', 'scholar', 'journey', 'steady'],
    [['致', 'zhì', 'attain / reach', '抵达、成就', '致す'], ['远', 'yuǎn', 'distant / far-reaching', '远大、高远', '遠大']],
    ['诸葛亮《诫子书》承儒家修身传统「非淡泊无以明志，非宁静无以致远」', 'Zhuge Liang’s Letter to His Son — "Without quiet stillness, one cannot reach far."', '諸葛亮『誡子書』「寧静に非ざれば以て遠きを致す無し」'],
    ['Far-reaching ambition forged through quiet discipline rather than noise.', '唯有沉潜宁静，方能抵达常人不可及的远方。', '静かな修養によってのみ到達できる遠大な志。'],
    ['Far Horizon', '宁静致远', '寧静致遠'],
    ['yanyun'], '致遠'
  ),
  n(
    'shendu', '慎独', 'Shèn Dú', 'Shendu', 'Shun-Doo', 'confucian', 'water', 'serene',
    ['lone', 'discipline', 'honor', 'shadow', 'quiet', 'truth'],
    [['慎', 'shèn', 'watchful / careful', '谨严、自省', '慎む'], ['独', 'dú', 'solitude / alone', '独处、独立', '独り']],
    ['《礼记·中庸》「莫见乎隐，莫显乎微，故君子慎其独也」', 'Doctrine of the Mean — "A noble person stays watchful even when utterly alone."', '『中庸』「故に君子は其の独りを慎むなり」'],
    ['Unwavering integrity when no one is watching—the quiet code of a lone guardian.', '无人注视时仍严守本心与原则的孤高自律。', '誰の目もない孤独の中でこそ貫かれる揺るぎない誠実。'],
    ['Vigilant in Solitude', '君子慎独', '慎独の志'],
    ['zhongkui', 'phantomBlade'], '慎独'
  ),
  n(
    'jingxing', '景行', 'Jǐng Xíng', 'Jingxing', 'Jeeng-Sheeng', 'confucian', 'earth', 'serene',
    ['mountain', 'road', 'noble', 'honor', 'great', 'path'],
    [['景', 'jǐng', 'grand / bright', '高大、光明', '大いなる'], ['行', 'xíng', 'high road / conduct', '大道、德行', '大道・行い']],
    ['《诗经·小雅》司马迁引赞孔子「高山仰止，景行行止」', 'Book of Songs (quoted for Confucius) — "High mountains we look up to; the great road we walk."', '『詩経・小雅』「高山は仰ぎ止め、景行は行い止む」'],
    ['The broad, sunlit highway of moral greatness that inspires travelers across ages.', '如高山般令人仰望的光明大道与德行典范。', '高き山のように仰ぎ見られる、光明なる大道。'],
    ['The High Road', '高山景行', '高山景行'],
    ['yanyun']
  ),
  n(
    'huaijin', '怀瑾', 'Huái Jǐn', 'Huaijin', 'Hwye-Jeen', 'confucian', 'metal', 'ethereal',
    ['jade', 'pure', 'noble', 'treasure', 'grace', 'virtue'],
    [['怀', 'huái', 'cherish / hold within', '怀抱、珍藏', '懐く'], ['瑾', 'jǐn', 'flawless jade', '美玉、高洁', '美玉']],
    ['儒家君子比德于玉，《楚辞》亦赞「怀瑾握瑜兮，穷不知所示」', 'Classical Jade Ethos — "Holding flawless jade within one’s bosom."', '『楚辞』および君子佩玉の伝統「瑾を懐き瑜を握る」'],
    ['Carrying flawless jade within—hidden brilliance and incorruptible character.', '身怀美玉、不随流俗的高洁君子气度。', '胸に美玉を抱くがごとく、濁世に染まらぬ高潔な品格。'],
    ['Keeper of Jade', '怀瑾握瑜', '美玉を抱く者'],
    ['yanyun'], '懐瑾'
  ),
  n(
    'duxing', '笃行', 'Dǔ Xíng', 'Duxing', 'Doo-Sheeng', 'confucian', 'earth', 'fierce',
    ['steady', 'action', 'resolve', 'path', 'honor', 'brave'],
    [['笃', 'dǔ', 'steadfast / earnest', '忠实、坚定', '篤い・誠実'], ['行', 'xíng', 'walk / practice', '力行、践履', '実践']],
    ['《礼记·中庸》「博学之，审问之，慎思之，明辨之，笃行之」', 'Doctrine of the Mean — "Study broadly, think carefully, discern clearly, and act steadfastly."', '『中庸』「之を明弁し、之を篤行す」'],
    ['Turning quiet conviction into resolute action without faltering.', '言出必行、踏实笃定的实干与信念之力。', '学びと熟慮の末に、迷いなく実践を貫く不動の意志。'],
    ['Steadfast Walker', '明辨笃行', '篤行の歩み'],
    ['yanyun', 'zhongkui'], '篤行'
  ),
  n(
    'keji', '克己', 'Kè Jǐ', 'Keji', 'Kuh-Jee', 'confucian', 'metal', 'fierce',
    ['discipline', 'blade', 'control', 'master', 'honor', 'will'],
    [['克', 'kè', 'conquer / master', '克制、胜己', '克つ'], ['己', 'jǐ', 'oneself', '自身、私欲', '己']],
    ['《论语·颜渊》「克己复礼为仁」', 'Analects · Yan Yuan — "To master oneself and return to propriety is true humanity."', '『論語・顔淵』「己に克ちて礼に復るを仁と為す」'],
    ['True mastery begins by conquering one’s own impulse and wrath.', '胜人者有力，自胜者强——极致克制的宗师气魄。', '他者を制する前にまず己を制する、厳格なる克己の精神。'],
    ['Self-Conqueror', '克己复礼', '克己の士'],
    ['phantomBlade', 'zhongkui']
  ),
  n(
    'xiuyuan', '修远', 'Xiū Yuǎn', 'Xiuyuan', 'Shyoh-Ywahn', 'confucian', 'wood', 'serene',
    ['journey', 'path', 'truth', 'quest', 'wander', 'far'],
    [['修', 'xiū', 'long / cultivate', '漫长、修身', '修める・長い'], ['远', 'yuǎn', 'distant / endless', '遥远、深远', '遠い']],
    ['《离骚》「路漫漫其修远兮，吾将上下而求索」与《大学》修身之义', 'Classical Quest Motif — "Long and distant is the road ahead; I will search high and low."', '「路漫漫として其れ修遠なり、吾将に上下して求索せんとす」'],
    ['Walking the long, unending road of self-cultivation and truth-seeking.', '前路漫漫而不改求索之心的行者名号。', '果てしない道を恐れず、真理を求めて歩み続ける求道者。'],
    ['Endless Quest', '上下求索', '修遠の求道'],
    ['yanyun', 'wukong'], '修遠'
  ),
  n(
    'zhiming', '知命', 'Zhī Mìng', 'Zhiming', 'Jr-Meeng', 'confucian', 'fire', 'serene',
    ['destiny', 'fate', 'wisdom', 'sky', 'calm', 'truth'],
    [['知', 'zhī', 'understand / accept', '洞悉、通达', '知る'], ['命', 'mìng', 'Mandate of Heaven', '天命、宿命', '天命']],
    ['《论语·为政》「五十而知天命」', 'Analects · Wei Zheng — "At fifty, I understood the Mandate of Heaven."', '『論語・為政』「五十にして天命を知る」'],
    ['Facing fate with clear eyes—knowing what Heaven decrees and what remains yours to forge.', '看透天命却仍尽人事的从容与通透。', '天命を悟り、恐れず自らの務めを全うする達観。'],
    ['Seer of Destiny', '洞悉天命', '天命を知る者'],
    ['wukong', 'zhongkui']
  ),
  n(
    'wenliang', '温良', 'Wēn Liáng', 'Wenliang', 'Wun-Lyahng', 'confucian', 'wood', 'ethereal',
    ['gentle', 'kind', 'noble', 'warm', 'grace', 'peace'],
    [['温', 'wēn', 'warm / gentle as jade', '温润如玉', '温厚'], ['良', 'liáng', 'good / virtuous', '良善、醇厚', '善良']],
    ['《论语·学而》「夫子温、良、恭、俭、让以得之」', 'Analects · Xue Er — "The Master wins trust through warmth, goodness, and restraint."', '『論語・学而』「夫子は温・良・恭・倹・譲以て之を得たり」'],
    ['Gentle as warm jade on the surface, yet unyielding in moral core.', '温润如玉、谦和有礼的翩翩君子风范。', '玉のように温やかで、芯に揺るぎない誠実を秘めた君子。'],
    ['Gentle Jade', '温良如玉', '温良の玉'],
    ['yanyun']
  ),
  n(
    'shouzhuo', '守拙', 'Shǒu Zhuō', 'Shouzhuo', 'Shoh-Jwoh', 'confucian', 'earth', 'serene',
    ['humble', 'steady', 'earth', 'calm', 'hermit', 'truth'],
    [['守', 'shǒu', 'guard / keep', '坚守、持正', '守る'], ['拙', 'zhuō', 'unadorned / honest', '质朴、不巧伪', '拙・飾らぬ']],
    ['陶渊明《归园田居》「开荒南野际，守拙归园田」', 'Tao Yuanming — "Guarding honest simplicity, I return to field and garden."', '陶淵明『帰園田居』「拙を守りて園田に帰る」'],
    ['Refusing cunning schemes to guard honest craft—the quiet pride of a hermit.', '宁守笨拙本心、不入机巧尘网的士人傲骨。', '小賢しい策を捨て、愚直なまでの誠実を貫く隠士の誇り。'],
    ['Guardian of Honesty', '抱朴守拙', '拙を守る隠士'],
    ['yanyun']
  ),

  // ==================== 3. 佛禅 BUDDHIST & ZEN (12) ====================
  n(
    'wuxiang', '无相', 'Wú Xiàng', 'Wuxiang', 'Woo-Shyahng', 'buddhist', 'water', 'serene',
    ['void', 'empty', 'zen', 'formless', 'illusion', 'shadow'],
    [['无', 'wú', 'without / empty', '虚空、超越', '無'], ['相', 'xiàng', 'outward form / illusion', '表象、执相', '相・形']],
    ['《金刚经》「若见诸相非相，即见如来」', 'Diamond Sutra — "See that all forms are not fixed forms, and you perceive the Tathagata."', '『金剛経』「若し諸相の非相を見れば、即ち如来を見る」'],
    ['Formless and ungraspable—seeing right through illusion like wind through smoke.', '不执着于一切外在皮相，破妄见真的禅宗高境。', 'あらゆる形や幻にとらわれず、真理を見通す無相の境地。'],
    ['The Formless', '破妄无相', '無相の行者'],
    ['wukong', 'wuchang'], '無相'
  ),
  n(
    'mingjing', '明镜', 'Míng Jìng', 'Mingjing', 'Meeng-Jeeng', 'buddhist', 'metal', 'serene',
    ['mirror', 'clear', 'zen', 'pure', 'light', 'stillness'],
    [['明', 'míng', 'bright / clear', '澄明、鉴照', '明らか'], ['镜', 'jìng', 'mirror', '心镜、映照', '鏡']],
    ['禅宗《六祖坛经》「身是菩提树，心如明镜台」', 'Platform Sutra — "The mind is like a bright mirror stand."', '『六祖壇経』「心は明鏡台の如し」'],
    ['A mind polished clear as a bronze mirror—reflecting every strike without ripple.', '尘埃不染、映照万法的禅心明镜。', '塵ひとつなく、すべてをありのままに映し出す明鏡の心。'],
    ['Clear Mirror', '心如明镜', '明鏡止水'],
    ['wukong', 'phantomBlade'], '明鏡'
  ),
  n(
    'bore', '般若', 'Bō Rě', 'Bore', 'Bwoh-Ruh', 'buddhist', 'fire', 'fierce',
    ['wisdom', 'zen', 'truth', 'blade', 'awakening', 'spirit'],
    [['般', 'bō', 'Sanskrit Prajñā (1)', '梵音译字', '梵語音訳'], ['若', 'rě', 'transcendent wisdom', '超凡大智', '超越的智慧']],
    ['《般若波罗蜜多心经》（注：古音读 Bō Rě，意为照破无明的究竟智慧）', 'Heart Sutra — Prajñā (pronounced Bō Rě): transcendent wisdom that cuts through delusion.', '『般若心経』——無明を断ち切る超越的智慧（中国語読みは Bō Rě）'],
    ['Transcendent wisdom sharp as a diamond blade, slicing through fear and illusion.', '照破无明与执念的究竟大智慧，亦带金刚伏魔之锐。', '迷いと執着を一刀両断する、金剛のごとき大智慧。'],
    ['Diamond Wisdom', '般若大智', '般若の智'],
    ['wukong', 'zhongkui']
  ),
  n(
    'qinglian', '青莲', 'Qīng Lián', 'Qinglian', 'Ching-Lyahn', 'buddhist', 'wood', 'ethereal',
    ['lotus', 'pure', 'flower', 'blue', 'poet', 'grace'],
    [['青', 'qīng', 'blue-green / pure', '青碧、清净', '青碧'], ['莲', 'lián', 'lotus blossom', '佛前净莲', '蓮華']],
    ['佛经「优钵罗花」（青莲）出尘不染，李白亦自号「青莲居士」', 'Utpala Blue Lotus of Buddhist Sutras — also the chosen art name of poet Li Bai.', '仏典の優鉢羅華（青蓮）。詩仙・李白の号「青蓮居士」にも通ず'],
    ['The mythic blue lotus blooming untainted above dark waters.', '出淤泥而不染的佛国青莲，兼得禅意与诗仙风流。', '濁世の泥から清らかに咲く仏典の青蓮華。'],
    ['Blue Lotus', '不染青莲', '清浄の青蓮'],
    ['wukong', 'yanyun'], '青蓮'
  ),
  n(
    'wugou', '无垢', 'Wú Gòu', 'Wugou', 'Woo-Goh', 'buddhist', 'water', 'ethereal',
    ['pure', 'clean', 'zen', 'white', 'snow', 'saint'],
    [['无', 'wú', 'free from', '净尽、无染', '無'], ['垢', 'gòu', 'defilement / dust', '尘垢、烦恼', '垢・煩悩']],
    ['《心经》「不生不灭，不垢不净」/ 维摩诘意译「无垢称」', 'Heart Sutra — "Neither defiled nor immaculate"; also the meaning of Vimalakirti.', '『般若心経』「不垢不浄」／維摩詰の漢訳「無垢称」'],
    ['Unstained by blood, dust, or worldly craving even amid chaos.', '身处红尘杀伐而心性皎然无染。', '混沌の中にありながらも煩悩に染まらぬ無垢の心。'],
    ['The Unstained', '皎然无垢', '無垢なる者'],
    ['wukong', 'wuchang'], '無垢'
  ),
  n(
    'yinian', '一念', 'Yī Niàn', 'Yinian', 'Ee-Nyahn', 'buddhist', 'fire', 'serene',
    ['thought', 'zen', 'moment', 'mind', 'awakening', 'destiny'],
    [['一', 'yī', 'single / one', '一瞬、归一', '一'], ['念', 'niàn', 'thought / instant', '心念、刹那', '念・刹那']],
    ['《六祖坛经》「前念迷即凡夫，后念悟即佛」/ 天台「一念三千」', 'Chan Teaching — "One deluded thought makes a mortal; one awakened thought, a Buddha."', '『壇経』「一念迷えば即ち凡夫、一念悟れば即ち仏」'],
    ['In a single split-second thought lies the difference between demon and Buddha.', '一念成魔，一念成佛——决断于瞬息之间的禅机。', 'わずか一念の刹那に、魔にも仏にも転じる禅の機微。'],
    ['Single Thought', '一念觉悟', '一念三千'],
    ['wukong', 'zhongkui']
  ),
  n(
    'jizhao', '寂照', 'Jì Zhào', 'Jizhao', 'Jee-Jow', 'buddhist', 'water', 'serene',
    ['stillness', 'light', 'quiet', 'calm', 'zen', 'moon'],
    [['寂', 'jì', 'deep stillness', '寂静、无波', '寂静'], ['照', 'zhào', 'illuminate / perceive', '观照、明澈', '照らす']],
    ['禅宗公案语「寂而常照，照而常寂」', 'Chan Maxim — "Utterly still yet ever illuminating; illuminating yet ever still."', '禅語「寂にして常に照らし、照らして常に寂なり」'],
    ['Silent as midnight snow, yet perceiving every movement with crystal clarity.', '心如止水却洞照十方，动静合一的禅定功夫。', '静寂の極みにありながら、万象を明晰に照らし出す境地。'],
    ['Silent Radiance', '寂而常照', '寂照の心'],
    ['wukong', 'phantomBlade']
  ),
  n(
    'fanyin', '梵音', 'Fàn Yīn', 'Fanyin', 'Fahn-Een', 'buddhist', 'metal', 'ethereal',
    ['sound', 'song', 'bell', 'peace', 'ocean', 'sacred'],
    [['梵', 'fàn', 'sacred / Brahma', '清净、佛国', '梵・清浄'], ['音', 'yīn', 'voice / resonance', '法音、钟声', '音・響き']],
    ['《妙法莲华经》「梵音海潮音，胜彼世间音」', 'Lotus Sutra — "The sacred voice, like the ocean tide, surpasses all worldly sounds."', '『法華経』「梵音・海潮音、彼の世間の音に勝る」'],
    ['A resonant sacred chime like the rising ocean tide, calming storms and spirits.', '清净悠远如海潮般涤荡人心的佛国法音。', '海潮のように澄み渡り、嵐を鎮める清浄な梵音。'],
    ['Tide of Sacred Sound', '梵音海潮', '海潮の梵音'],
    ['wukong']
  ),
  n(
    'mingxin', '明心', 'Míng Xīn', 'Mingxin', 'Meeng-Sheen', 'buddhist', 'fire', 'serene',
    ['heart', 'mind', 'clear', 'awakening', 'truth', 'zen'],
    [['明', 'míng', 'illuminate / see clearly', '洞明、觉醒', '明らか'], ['心', 'xīn', 'heart-mind', '本心、自性', '心']],
    ['禅宗纲领「直指人心，见性成佛」「明心见性」', 'Zen Principle — "Point directly to the human mind; see your true nature."', '禅宗の要諦「明心見性」より'],
    ['Cutting straight through noise to behold one’s own true heart.', '拨云见日、直抵本心的觉悟之名。', '迷いの雲を払い、自らの本心を直視する悟りの名。'],
    ['Awakened Heart', '明心见性', '明心見性'],
    ['wukong', 'yanyun']
  ),
  n(
    'qielan', '伽蓝', 'Qié Lán', 'Qielan', 'Chyeh-Lahn', 'buddhist', 'earth', 'fierce',
    ['guardian', 'temple', 'shield', 'monk', 'protector', 'sacred'],
    [['伽', 'qié', 'Sanskrit Saṅghā (1)', '梵语音译', '梵語音訳'], ['蓝', 'lán', 'monastery / guardian', '禅院、护法', '伽藍・護法']],
    ['梵语 Saṅghārāma 音译（读 Qié Lán），指清净禅院，亦称护法伽蓝尊者', 'Saṅghārāma (pronounced Qié Lán) — the sacred monastery and its fierce Dharmapala guardian.', '梵語サンガーラーマの音訳。清浄な寺院とそれを守る護法神'],
    ['Both the tranquil mountain temple and the iron-willed guardian who defends it.', '既是古刹清净地，亦指怒目金刚般的护法神将。', '静謐な古刹にして、邪悪を退ける護法神の名。'],
    ['Temple Guardian', '护法伽蓝', '護法の伽藍'],
    ['wukong', 'zhongkui'], '伽藍'
  ),
  n(
    'chenwai', '尘外', 'Chén Wài', 'Chenwai', 'Chun-Wye', 'buddhist', 'wood', 'ethereal',
    ['dust', 'free', 'wander', 'hermit', 'void', 'sky'],
    [['尘', 'chén', 'mortal dust / samsara', '红尘、俗世', '塵・俗世'], ['外', 'wài', 'beyond / outside', '超脱、之外', '外・彼方']],
    ['唐宋禅诗常见意象「身在尘中，心在尘外」', 'Chan Poetic Motif — "Walking in the world of dust, yet dwelling beyond it."', '禅詩の意象「身は塵中に在りて、心は塵外に遊ぶ」'],
    ['Stepping lightly beyond the wheel of worldly dust and restless striving.', '超然于名利恩怨之外的出尘行者。', '名利と恩讐の俗世から軽やかに離れた出塵の境地。'],
    ['Beyond the Dust', '超然尘外', '塵外の遊人'],
    ['wukong', 'yanyun'], '塵外'
  ),
  n(
    'due', '渡厄', 'Dù È', 'Due', 'Doo-Uh', 'buddhist', 'water', 'fierce',
    ['mercy', 'cross', 'storm', 'salvation', 'monk', 'dark'],
    [['渡', 'dù', 'ferry across / deliver', '普度、横渡', '渡す・救う'], ['厄', 'è', 'calamity / suffering', '苦厄、劫难', '厄災・苦難']],
    ['《般若波罗蜜多心经》「照见五蕴皆空，度一切苦厄」', 'Heart Sutra — "Delivering all beings across every affliction and calamity."', '『般若心経』「一切の苦厄を度す」'],
    ['Ferrying lost souls across suffering and calamity—compassion paired with grit.', '横渡劫难、救拔苦厄的悲悯与孤勇。', 'あらゆる苦厄と災禍を越えて衆生を導く慈悲と胆力。'],
    ['Cross of Calamity', '度一切苦厄', '苦厄を度す者'],
    ['wukong', 'wuchang']
  ),

  // ==================== 4. 楚辞 SONGS OF CHU (12) ====================
  n(
    'wangshu', '望舒', 'Wàng Shū', 'Wangshu', 'Wahng-Shoo', 'chuci', 'water', 'ethereal',
    ['moon', 'luna', 'chariot', 'night', 'silver', 'goddess'],
    [['望', 'wàng', 'gaze / full moon', '望月、瞻望', '望月'], ['舒', 'shū', 'glide / unhurried', '舒缓、御行', '舒やか']],
    ['《楚辞·离骚》「前望舒使先驱兮，后飞廉使奔属」', 'Songs of Chu · Li Sao — "I bid Wangshu, charioteer of the moon, ride ahead as my vanguard."', '『楚辞・離騒』「前に望舒をして先駆せしめ」'],
    ['The mythic charioteer who drives the moon across the night sky.', '为月驾车的上古神祇，清冷浪漫，自带月华流光。', '月の戦車を駆る神話の御者。静謐で幻想的な月の名。'],
    ['Moon Charioteer', '月御先驱', '月の御者'],
    ['yanyun', 'wukong']
  ),
  n(
    'lingjun', '灵均', 'Líng Jūn', 'Lingjun', 'Leeng-Jyoon', 'chuci', 'earth', 'ethereal',
    ['spirit', 'balance', 'poet', 'noble', 'sacred', 'grace'],
    [['灵', 'líng', 'numinous / spirit', '灵秀、神明', '霊妙'], ['均', 'jūn', 'harmonious plain / fair', '原野、均平', '均整・原野']],
    ['《楚辞·离骚》「名余曰正则兮，字余曰灵均」', 'Songs of Chu · Li Sao — "My given name is True Rule; my courtesy name is Spirit Balance (Lingjun)."', '『楚辞・離騒』「余に字して霊均と曰う」'],
    ['The courtesy name of Qu Yuan himself—spirit-touched, proud, and incorruptible.', '诗人屈原的字，兼具天地灵秀与不屈孤直的浪漫气节。', '屈原自身の字（あざな）。天地に調和する霊妙な気高さ。'],
    ['Spirit of Balance', '屈子灵均', '霊均の詩魂'],
    ['yanyun'], '霊均'
  ),
  n(
    'canglang', '沧浪', 'Cāng Láng', 'Canglang', 'Tsahng-Lahng', 'chuci', 'water', 'serene',
    ['water', 'wave', 'river', 'ocean', 'free', 'blue'],
    [['沧', 'cāng', 'deep blue-green', '苍茫青绿', '蒼い'], ['浪', 'làng', 'waves / currents', '波涛、水势', '波浪']],
    ['《楚辞·渔父》「沧浪之水清兮，可以濯吾缨；沧浪之水浊兮，可以濯吾足」', 'Songs of Chu · The Fisherman — "When the Canglang river runs clear, I wash my cap-strings; when muddy, my feet."', '『楚辞・漁父』「滄浪の水清まば、以て吾が纓を濯うべし」'],
    ['Waters shifting with the times—the badge of a free spirit who answers to no court.', '清浊自适、不为世俗所羁的江湖隐者之歌。', '世の清濁に縛られず自在に生きる隠者の河の名。'],
    ['Drifting Tide', '濯缨沧浪', '滄浪の水'],
    ['yanyun'], '滄浪'
  ),
  n(
    'yunzhong', '云中', 'Yún Zhōng', 'Yunzhong', 'Yoon-Johng', 'chuci', 'wood', 'ethereal',
    ['cloud', 'sky', 'god', 'thunder', 'mist', 'flight'],
    [['云', 'yún', 'cloud / sky', '行云、青云', '雲'], ['中', 'zhōng', 'amid / dwelling within', '居于云端', '中・只中']],
    ['《楚辞·九歌·云中君》「灵皇皇兮既降，猋远举兮云中」', 'Nine Songs · Lord Amid the Clouds — "Radiant the deity descends, then sweeps far away into the clouds."', '『楚辞・九歌・雲中君』「猋として遠く雲中に挙がる」'],
    ['The radiant Cloud Deity of Chu—appearing in a flash of glory, vanishing into mist.', '《九歌》中的云神，来如惊鸿，去入云海，华美难捉。', '『九歌』の雲神。閃光のように現れ雲海へと去る神格。'],
    ['Lord Amid Clouds', '云中神君', '雲中の君'],
    ['wukong', 'yanyun'], '雲中'
  ),
  n(
    'donghuang', '东皇', 'Dōng Huáng', 'Donghuang', 'Dohng-Hwahng', 'chuci', 'fire', 'fierce',
    ['king', 'sovereign', 'east', 'god', 'sky', 'star'],
    [['东', 'dōng', 'east / rising sun', '东方、日出', '東'], ['皇', 'huáng', 'august sovereign', '至高天帝', '皇・至高']],
    ['《楚辞·九歌·东皇太一》「吉日兮辰良，穆将愉兮上皇」', 'Nine Songs · Supreme Sovereign of the East — opening hymn to the highest celestial god of Chu.', '『楚辞・九歌・東皇太一』——楚の至高の天帝を讃える祭歌'],
    ['The supreme celestial sovereign of ancient Chu—commanding stars, drums, and ritual fire.', '楚地至高无上的天帝神号，庄严华丽、威压群星。', '古代楚における至高の天帝。星々と祭火を統べる威厳。'],
    ['Sovereign of the East', '东皇太一', '東皇太一'],
    ['wukong', 'zhongkui'], '東皇'
  ),
  n(
    'peilan', '佩兰', 'Pèi Lán', 'Peilan', 'Pay-Lahn', 'chuci', 'wood', 'ethereal',
    ['orchid', 'flower', 'fragrance', 'grace', 'noble', 'pure'],
    [['佩', 'pèi', 'wear at the belt', '佩带、君子之饰', '佩びる'], ['兰', 'lán', 'autumn orchid', '秋兰、高洁芳草', '蘭']],
    ['《楚辞·离骚》「纫秋兰以为佩」', 'Songs of Chu · Li Sao — "I weave autumn orchids into a pendant at my sash."', '『楚辞・離騒』「秋蘭を紉ぎて以て佩と為す」'],
    ['Wearing wild autumn orchids as armor of integrity—delicate in scent, unyielding in soul.', '以秋兰为佩，象征乱世中仍守芳华的孤傲气节。', '秋の蘭を腰に佩びる、高貴で折れぬ孤高の気品。'],
    ['Orchid Sash', '纫兰为佩', '秋蘭を佩びる者'],
    ['yanyun'], '佩蘭'
  ),
  n(
    'fusang', '扶桑', 'Fú Sāng', 'Fusang', 'Foo-Sahng', 'chuci', 'fire', 'fierce',
    ['sun', 'dawn', 'tree', 'fire', 'east', 'myth'],
    [['扶', 'fú', 'support / cradle', '承托、扶日', '支える'], ['桑', 'sāng', 'sacred mulberry tree', '神木扶桑', '桑の神木']],
    ['《楚辞·离骚》「饮余马于咸池兮，总余辔乎扶桑」', 'Songs of Chu · Li Sao — "I water my steeds at Xian Pool and tie my reins to the Fusang Sun-Tree."', '『楚辞・離騒』「余が轡を扶桑に総ぶ」'],
    ['The colossal eastern sun-tree where the golden crows of dawn take flight.', '东方日出之处的上古神木，炽烈辉煌、神话气息拉满。', '太陽が昇る東方の果てに聳える巨大な神木。'],
    ['Tree of Dawn', '日出扶桑', '日出づる扶桑'],
    ['wukong', 'wuchang']
  ),
  n(
    'qingshang', '清商', 'Qīng Shāng', 'Qingshang', 'Ching-Shahng', 'chuci', 'metal', 'ethereal',
    ['autumn', 'music', 'wind', 'clear', 'blade', 'melody'],
    [['清', 'qīng', 'crisp / clear', '清冽、明净', '清冽'], ['商', 'shāng', 'autumn musical note', '商音、秋声', '商の音・秋風']],
    ['《楚辞·九辩》与魏晋乐府，以五音「商」配秋风肃杀清越之音', 'Songs of Chu · Autumn Motif — "Qing Shang", the crisp autumn note of wind and strings.', '『楚辞』の秋気に通ずる五音「商」——清冽な秋の調べ'],
    ['The crisp, crystalline autumn note—melancholic as a guqin string, sharp as October wind.', '秋风起时的清越商音，既有琴瑟雅意，亦含金秋肃杀。', '秋の風のように澄み切り、鋭く響く古楽「商」の調べ。'],
    ['Autumn Chord', '秋风清商', '清商の調べ'],
    ['yanyun', 'phantomBlade']
  ),
  n(
    'qiongfang', '琼芳', 'Qióng Fāng', 'Qiongfang', 'Chyohng-Fahng', 'chuci', 'wood', 'ethereal',
    ['jade', 'flower', 'fragrance', 'beauty', 'grace', 'dream'],
    [['琼', 'qióng', 'fine red-white jade', '琼枝美玉', '美玉・瓊'], ['芳', 'fāng', 'fragrant blossom', '芳华、芬芳', '芳華']],
    ['《楚辞·离骚》「折琼枝以继佩……芳菲菲其弥章」', 'Songs of Chu · Li Sao — "Breaking a jade branch to lengthen my fragrant pendant."', '『楚辞・離騒』「瓊枝を折りて以て佩を継ぐ」'],
    ['Jade branches blooming with immortal fragrance—ethereal, rare, untouchable.', '如美玉雕琢的仙卉琼枝，芳华绝代。', '美玉の枝に咲く仙界の芳華。気高く触れがたい美。'],
    ['Jade Blossom', '琼枝芳华', '瓊枝の芳華'],
    ['yanyun'], '瓊芳'
  ),
  n(
    'zhaoge', '朝歌', 'Zhāo Gē', 'Zhaoge', 'Jow-Guh', 'chuci', 'fire', 'fierce',
    ['dawn', 'song', 'ancient', 'city', 'hero', 'flame'],
    [['朝', 'zhāo', 'morning / dawn', '清晓、朝日', '朝・暁'], ['歌', 'gē', 'hymn / battle song', '高歌、九歌', '歌・讃歌']],
    ['《楚辞·天问》与上古商都意象，「朝歌」兼含清晓祀神高歌与古都风云', 'Chu Hymns & Shang Capital — "Song of Dawn", echoing ancient rituals and fallen dynasties.', '『楚辞・天問』にも響く古都の名と、暁の祭歌の意象'],
    ['A hymn raised at first light—carrying the grandeur and tragedy of ancient dynasties.', '清晓高歌与上古风云交织，自带史诗与悲壮美感。', '暁に響く讃歌と古王朝の興亡を宿す叙事詩的な名。'],
    ['Hymn of Dawn', '清晓朝歌', '暁の歌'],
    ['wukong', 'wuchang']
  ),
  n(
    'jiuxiao', '九霄', 'Jiǔ Xiāo', 'Jiuxiao', 'Jyoh-Shyow', 'chuci', 'metal', 'fierce',
    ['sky', 'heaven', 'high', 'star', 'thunder', 'soar'],
    [['九', 'jiǔ', 'nine / highest', '极数、九重', '九重'], ['霄', 'xiāo', 'empyrean clouds', '云霄、天际', '雲霄']],
    ['《楚辞·远游》九重天游意象，后世称极高天界为「九霄」', 'Songs of Chu · Far-Off Journey — ascending beyond the Nine Empyrean Heavens.', '『楚辞・遠遊』の九重の天より——最高天「九霄」'],
    ['The ninth and highest firmament—above thunderclouds, beyond mortal reach.', '九重天外极高之处，雷霆与星辰皆在足下。', '雷雲も星辰も眼下に収める九重の最高天。'],
    ['Ninth Heaven', '凌越九霄', '九霄の彼方'],
    ['wukong']
  ),
  n(
    'ruomu', '若木', 'Ruò Mù', 'Ruomu', 'Rwoh-Moo', 'chuci', 'fire', 'ethereal',
    ['sunset', 'tree', 'west', 'glow', 'crimson', 'myth'],
    [['若', 'ruò', 'mythic / luminous', '上古神名', '神木の名'], ['木', 'mù', 'sacred tree', '神木、巨木', '木']],
    ['《楚辞·离骚》「折若木以拂日兮，聊逍遥以相羊」', 'Songs of Chu · Li Sao — "I break a bough of the Ruo Tree to brush the setting sun and wander free."', '『楚辞・離騒』「若木を折りて以て日を払い、聊か逍遥して相羊す」'],
    ['The glowing crimson tree at the western edge of the world that lights the dusk.', '昆仑极西之神木，花叶照耀黄昏，瑰丽奇幻。', '世界の西の果てで夕陽を照らす紅の神木。'],
    ['Dusk-Light Tree', '拂日若木', '夕陽を払う若木'],
    ['wukong', 'wuchang']
  ),

  // ==================== 5. 唐诗 TANG POETRY (12) ====================
  n(
    'changfeng', '长风', 'Cháng Fēng', 'Changfeng', 'Chahng-Fung', 'tang', 'wood', 'fierce',
    ['wind', 'wave', 'ocean', 'bold', 'free', 'hero'],
    [['长', 'cháng', 'mighty / far-sweeping', '万里、浩荡', '万里の'], ['风', 'fēng', 'gale / wind', '长风、豪情', '風']],
    ['李白《行路难》「长风破浪会有时，直挂云帆济沧海」', 'Li Bai · Hard Is the Road — "A time will come to ride the mighty wind and cleave the waves."', '李白『行路難』「長風浪を破るは時有るべし」'],
    ['The roaring gale that shatters surging waves—pure High Tang bravado.', '破浪前行的万里长风，满载盛唐少年的凌云意气。', '荒波を打ち砕く万里の長風。盛唐の豪放な意気。'],
    ['Wave-Breaker Gale', '长风破浪', '破浪の長風'],
    ['yanyun', 'wukong'], '長風'
  ),
  n(
    'guyan', '孤烟', 'Gū Yān', 'Guyan', 'Goo-Yahn', 'tang', 'fire', 'serene',
    ['smoke', 'desert', 'lone', 'frontier', 'sunset', 'quiet'],
    [['孤', 'gū', 'solitary / single', '孤直、独行', '孤高'], ['烟', 'yān', 'plume of smoke', '烽烟、炊烟', '煙・狼煙']],
    ['王维《使至塞上》「大漠孤烟直，长河落日圆」', 'Wang Wei · Mission to the Frontier — "Across the vast desert, a single plume of smoke rises straight."', '王維『使して塞上に至る』「大漠孤煙直く、長河落日円かなり」'],
    ['A solitary pillar of beacon smoke rising straight above an endless desert—stark and unforgettable.', '大漠落日间笔直升起的孤烟，苍茫寂寥而极具画面感。', '果てしない砂漠に真っ直ぐ昇る一筋の狼煙。'],
    ['Desert Plume', '大漠孤烟', '大漠の孤煙'],
    ['yanyun', 'phantomBlade'], '孤煙'
  ),
  n(
    'hanshan', '寒山', 'Hán Shān', 'Hanshan', 'Hahn-Shahn', 'tang', 'earth', 'serene',
    ['mountain', 'cold', 'autumn', 'hermit', 'zen', 'lone'],
    [['寒', 'hán', 'crisp / wintry', '清冷、深秋', '寒・凛冽'], ['山', 'shān', 'mountain peak', '孤峰、山林', '山']],
    ['杜牧《山行》「远上寒山石径斜」/ 唐代传奇隐士诗僧寒山', 'Du Mu · Mountain Walk — "Winding up the cold autumn mountain"; also the legendary Tang hermit-poet Hanshan.', '杜牧『山行』「遠く寒山に上れば石径斜めなり」／唐の詩僧・寒山'],
    ['A frost-kissed mountain path walked by laughing hermits and lone swordsmen.', '清寒高远的深秋山径，既有诗境，亦具寒山子般的隐逸风流。', '霜降りる秋の山路。俗世を笑い飛ばす隠士・寒山の響き。'],
    ['Cold Mountain', '石径寒山', '寒山の隠者'],
    ['yanyun', 'wukong']
  ),
  n(
    'canghai', '沧海', 'Cāng Hǎi', 'Canghai', 'Tsahng-Hye', 'tang', 'water', 'fierce',
    ['ocean', 'sea', 'vast', 'moon', 'pearl', 'blue'],
    [['沧', 'cāng', 'deep azure / vast', '苍茫无际', '蒼茫'], ['海', 'hǎi', 'great sea', '大海、胸襟', '大海']],
    ['李商隐《锦瑟》「沧海月明珠有泪」/ 李白「直挂云帆济沧海」', 'Li Shangyin & Li Bai — "Beneath the bright moon over the boundless sea, pearls weep."', '李商隠『錦瑟』「滄海月明珠涙有り」／李白「滄海を済らん」'],
    ['The vast, moonlit sea—holding both epic ambition and deep, luminous sorrow.', '既可容纳济海豪情，亦藏月明珠泪的盛唐深情。', '壮大な志と月夜の哀愁を併せ持つ果てなき大海。'],
    ['Boundless Sea', '月明沧海', '月明の滄海'],
    ['yanyun'], '滄海'
  ),
  n(
    'qiushui', '秋水', 'Qiū Shuǐ', 'Qiushui', 'Chyoh-Shway', 'tang', 'water', 'ethereal',
    ['water', 'autumn', 'clear', 'blade', 'sky', 'eye'],
    [['秋', 'qiū', 'autumn / crisp', '清秋、澄爽', '秋'], ['水', 'shuǐ', 'clear water / blade', '碧水、剑光', '水・刃光']],
    ['王勃《滕王阁序》「落霞与孤鹜齐飞，秋水共长天一色」', 'Wang Bo · Preface to Prince Teng’s Pavilion — "Autumn waters merge into one hue with the vast sky."', '王勃『滕王閣序』「秋水長天と共一色」'],
    ['Clear autumn water—used in classics for both luminous eyes and razor-sharp sword steel.', '澄澈如长天一色的秋水，古来亦常喻绝世宝剑之光。', '空と溶け合う澄んだ秋の水。古来、名剣の刃光にも喩えられる。'],
    ['Autumn Waters', '长天秋水', '長天の秋水'],
    ['yanyun', 'phantomBlade']
  ),
  n(
    'yunfan', '云帆', 'Yún Fān', 'Yunfan', 'Yoon-Fahn', 'tang', 'wood', 'ethereal',
    ['sail', 'cloud', 'ocean', 'wander', 'journey', 'free'],
    [['云', 'yún', 'cloud / lofty', '高云、飘逸', '雲'], ['帆', 'fān', 'sail', '风帆、远航', '帆']],
    ['李白《行路难》「直挂云帆济沧海」', 'Li Bai · Hard Is the Road — "Hoist the cloud-high sails straight across the boundless sea."', '李白『行路難』「直ちに雲帆を掛けて滄海を済らん」'],
    ['Sails lifted high as white clouds, setting out fearlessly across uncharted waters.', '高挂如云的远航之帆，昂扬洒脱，不畏风浪。', '白雲のごとき帆を掲げ、未知の大海へ漕ぎ出す気概。'],
    ['Cloud Sail', '直挂云帆', '滄海の雲帆'],
    ['yanyun'], '雲帆'
  ),
  n(
    'shuangtian', '霜天', 'Shuāng Tiān', 'Shuangtian', 'Shwahng-Tyahn', 'tang', 'metal', 'fierce',
    ['frost', 'sky', 'cold', 'autumn', 'blade', 'vast'],
    [['霜', 'shuāng', 'hoarfrost / iron chill', '秋霜、凛冽', '霜'], ['天', 'tiān', 'heaven / sky', '苍穹、寥廓', '天']],
    ['唐诗边塞与秋怀意象「霜天晓角」「霜天万里」', 'Tang Frontier Verse — "Frost-rimmed skies" where bugles echo across ten thousand miles.', '唐詩の辺塞意象「霜天」——凛冽たる秋空の広がり'],
    ['A vast, frost-bitten sky of razor-clean air and distant war horns.', '万里澄澈而凛冽逼人的霜天苍穹，大气冷峻。', '研ぎ澄まされた霜と凍てつく大空。壮大で凛冽な気配。'],
    ['Frost-Rimmed Sky', '万里霜天', '万里の霜天'],
    ['phantomBlade', 'yanyun']
  ),
  n(
    'xinghe', '星河', 'Xīng Hé', 'Xinghe', 'Sheeng-Huh', 'tang', 'water', 'ethereal',
    ['star', 'river', 'cosmos', 'night', 'sky', 'dream'],
    [['星', 'xīng', 'stars', '群星、星辉', '星'], ['河', 'hé', 'celestial river', '天河、银河', '河・天の川']],
    ['杜甫《阁夜》「五更鼓角声悲壮，三峡星河影动摇」', 'Du Fu · Night in the Tower — "Over the Three Gorges, the reflection of the River of Stars trembles."', '杜甫『閣夜』「三峡星河影動揺す」'],
    ['The Milky Way mirrored on rushing canyon waters—epic, nocturnal, and luminous.', '倒映在三峡波涛中的璀璨银河，壮阔而深邃。', '峡谷の水面に揺らめく天の川。壮麗で深い夜の詩境。'],
    ['River of Stars', '三峡星河', '星河の影'],
    ['yanyun', 'wukong']
  ),
  n(
    'mingyue', '明月', 'Míng Yuè', 'Mingyue', 'Meeng-Yweh', 'tang', 'water', 'ethereal',
    ['moon', 'bright', 'pine', 'night', 'clear', 'peace'],
    [['明', 'míng', 'luminous / clear', '皎洁、澄明', '明・澄む'], ['月', 'yuè', 'moon', '孤月、明月', '月']],
    ['王维《山居秋暝》「明月松间照，清泉石上流」', 'Wang Wei · Autumn Evening in the Mountains — "The bright moon shines among the pines; clear springs flow over stones."', '王維『山居秋暝』「明月松間を照らし、清泉石上を流る」'],
    ['Pure moonlight filtering through mountain pines—the quintessence of Tang serenity.', '松间明月、石上清泉，最经典也最隽永的东方美学符号。', '松林を照らす澄んだ明月。唐詩が誇る静謐の美。'],
    ['Pine-Lit Moon', '松间明月', '松間の明月'],
    ['yanyun']
  ),
  n(
    'jinghong', '惊鸿', 'Jīng Hóng', 'Jinghong', 'Jeeng-Hohng', 'tang', 'wood', 'ethereal',
    ['bird', 'swift', 'grace', 'flash', 'flight', 'blade'],
    [['惊', 'jīng', 'startled / swift flash', '惊艳、迅疾', '驚く・迅疾'], ['鸿', 'hóng', 'wild swan goose', '飞鸿、远影', '鴻・大鳥']],
    ['曹植《洛神赋》「翩若惊鸿」，盛唐诗家多用以喻剑舞与绝世身姿', 'Classical & Tang Verse — "Graceful and swift as a startled wild swan."', '『洛神賦』「翩として驚鴻の若し」——唐詩でも剣舞や美姿の喩え'],
    ['Swift, breathtaking, and gone in a heartbeat—like a sword-flash or swan taking wing.', '如受惊掠空的飞鸿，迅疾优雅、令人过目难忘。', '空へ舞い上がる鴻のように、鮮烈で優雅な一閃。'],
    ['Startled Swan', '翩若惊鸿', '翩然たる驚鴻'],
    ['yanyun', 'phantomBlade'], '驚鴻'
  ),
  n(
    'qianshan', '千山', 'Qiān Shān', 'Qianshan', 'Chyahn-Shahn', 'tang', 'earth', 'serene',
    ['mountain', 'snow', 'lone', 'vast', 'quiet', 'winter'],
    [['千', 'qiān', 'a thousand / endless', '重重、万里', '千・幾重'], ['山', 'shān', 'mountains', '群峰、寒山', '山々']],
    ['柳宗元《江雪》「千山鸟飞绝，万径人踪灭」', 'Liu Zongyuan · River Snow — "Across a thousand mountains no bird flies; on ten thousand paths no footprints remain."', '柳宗元『江雪』「千山鳥飛ぶこと絶え、万径人蹤滅す」'],
    ['A thousand snow-hushed peaks—pure solitude and unshaken resolve.', '千山飞雪中的绝对寂静，孤绝而不可撼动。', '雪に閉ざされた千の山々。絶対的な孤独と凛とした静寂。'],
    ['Thousand Peaks', '独钓千山', '雪の千山'],
    ['yanyun', 'phantomBlade']
  ),
  n(
    'baiyu', '白羽', 'Bái Yǔ', 'Baiyu', 'Bye-Yoo', 'tang', 'metal', 'fierce',
    ['arrow', 'feather', 'white', 'hunter', 'swift', 'stone'],
    [['白', 'bái', 'white / gleaming', '素白、雪羽', '白'], ['羽', 'yǔ', 'arrow fletching / wing', '箭羽、羽翼', '羽・矢羽']],
    ['卢纶《塞下曲》「平明寻白羽，没在石棱中」', 'Lu Lun · Frontier Song — "At dawn he searched for his white-feathered arrow—buried deep inside solid stone."', '盧綸『塞下曲』「平明に白羽を尋ぬれば、石稜の中に没す」'],
    ['The legendary white-feathered arrow shot straight into solid rock—deadly precision.', '没入石棱的塞下白羽箭，精准、凌厉、自带传奇色彩。', '岩をも貫いた伝説の白羽の矢。鋭利な一撃の象徴。'],
    ['Stone-Piercing Arrow', '没石白羽', '石を貫く白羽'],
    ['yanyun', 'wukong']
  ),

  // ==================== 6. 宋词 SONG CI (12) ====================
  n(
    'shuying', '疏影', 'Shū Yǐng', 'Shuying', 'Shoo-Eeng', 'song', 'wood', 'ethereal',
    ['shadow', 'plum', 'moon', 'grace', 'water', 'quiet'],
    [['疏', 'shū', 'sparse / delicate', '稀疏、清雅', '疎ら・繊細'], ['影', 'yǐng', 'shadow / silhouette', '梅影、月影', '影']],
    ['林逋《山园小梅》与姜夔词牌《疏影》「疏影横斜水清浅」', 'Lin Bu & Jiang Kui’s Ci Tune — "Sparse plum shadows slant across shallow, crystal water."', '林逋『山園小梅』・姜夔詞牌『疎影』「疎影横斜して水清浅」'],
    ['Delicate winter plum shadows slanting over clear water—understated, poetic, refined.', '清浅溪水上横斜的疏梅剪影，宋代极简美学的代表。', '澄んだ水に斜めに落ちる梅の影。宋代美学の極致。'],
    ['Sparse Plum Shadow', '横斜疏影', '横斜の疎影'],
    ['yanyun'], '疎影'
  ),
  n(
    'anxiang', '暗香', 'Àn Xiāng', 'Anxiang', 'Ahn-Shyahng', 'song', 'wood', 'ethereal',
    ['fragrance', 'plum', 'dusk', 'moon', 'shadow', 'subtle'],
    [['暗', 'àn', 'hidden / unseen', '幽微、暗自', '幽か・暗'], ['香', 'xiāng', 'fragrance / scent', '梅香、芳馨', '香り']],
    ['姜夔词牌《暗香》承林逋名句「暗香浮动月黄昏」', 'Jiang Kui’s Ci Tune "Anxiang" — "A hidden fragrance drifts beneath the twilight moon."', '姜夔『暗香』・林逋「暗香浮動す月黄昏」'],
    ['An unseen winter-plum fragrance drifting through dusk—subtle presence that lingers.', '黄昏月下幽微浮动的梅香，低调却难以忽视的魅力。', '月明かりの黄昏に漂う幽かな梅の香り。'],
    ['Hidden Fragrance', '月昏暗香', '黄昏の暗香'],
    ['yanyun', 'phantomBlade']
  ),
  n(
    'qingyu', '青玉', 'Qīng Yù', 'Qingyu', 'Ching-Yoo', 'song', 'earth', 'ethereal',
    ['jade', 'lantern', 'night', 'noble', 'green', 'quest'],
    [['青', 'qīng', 'celadon / azure', '青翠、温润', '青・翠'], ['玉', 'yù', 'jade', '美玉、案玉', '玉']],
    ['辛弃疾《青玉案·元夕》「众里寻他千百度，蓦然回首，那人却在，灯火阑珊处」', 'Xin Qiji · Green Jade Table — "Turning back amid fading lantern light, there they stood."', '辛棄疾『青玉案』「驀然として首を回らせば、灯火闌珊の処に在り」'],
    ['Standing apart where the festival lanterns dim—cool as celadon jade amid the crowd.', '出自辛弃疾千古名篇，闹市灯火阑珊处独守清绝。', '喧騒の灯火が消えゆく彼方に佇む、青玉のごとき静かな気品。'],
    ['Celadon Jade', '灯火青玉', '青玉の余韻'],
    ['yanyun']
  ),
  n(
    'yanyu', '烟雨', 'Yān Yǔ', 'Yanyu', 'Yahn-Yoo', 'song', 'water', 'serene',
    ['rain', 'mist', 'calm', 'wander', 'storm', 'free'],
    [['烟', 'yān', 'mist / haze', '烟岚、水雾', '煙・霧'], ['雨', 'yǔ', 'rain', '风雨、微雨', '雨']],
    ['苏轼《定风波》「竹杖芒鞋轻胜马，谁怕？一蓑烟雨任平生」', 'Su Shi · Calming the Waves — "A straw cloak in misty rain—let the storms of a lifetime come."', '蘇軾『定風波』「一蓑の煙雨、平生に任す」'],
    ['Walking unhurried through misty rain in a straw cloak, laughing off every tempest.', '任凭人生风雨而步履从容的东坡旷达气度。', '人生の嵐さえ蓑一つで飄々と歩み抜く蘇軾の達観。'],
    ['Misty Rain', '一蓑烟雨', '一蓑の煙雨'],
    ['yanyun', 'phantomBlade'], '煙雨'
  ),
  n(
    'qinghuan', '清欢', 'Qīng Huān', 'Qinghuan', 'Ching-Hwahn', 'song', 'wood', 'serene',
    ['joy', 'tea', 'calm', 'peace', 'simple', 'grace'],
    [['清', 'qīng', 'pure / quiet', '清淡、雅致', '清らか'], ['欢', 'huān', 'delight / joy', '欢愉、惬意', '歓び']],
    ['苏轼《浣溪沙》「雪沫乳花浮午盏，蓼茸蒿笋试春盘。人间有味是清欢」', 'Su Shi · Silk-Washing Stream — "The truest savor in this mortal world is quiet joy."', '蘇軾『浣渓沙』「人間味有るは是れ清歓」'],
    ['Finding quiet joy in simple tea and spring breeze after the noise of battle fades.', '褪去浮华后的清雅欢愉，温柔而有力量。', '華美を離れた一服の茶に宿る、静かで豊かな歓び。'],
    ['Quiet Delight', '人间清欢', '人世の清歓'],
    ['yanyun'], '清歓'
  ),
  n(
    'duanhong', '断鸿', 'Duàn Hóng', 'Duanhong', 'Dwahn-Hohng', 'song', 'metal', 'fierce',
    ['lone', 'bird', 'autumn', 'wander', 'blade', 'wind'],
    [['断', 'duàn', 'severed / lone', '孤绝、离散', '断つ・孤'], ['鸿', 'hóng', 'wild swan goose', '孤鸿、飞雁', '鴻']],
    ['辛弃疾《水龙吟》「落日楼头，断鸿声里，江南游子」', 'Xin Qiji · Water Dragon’s Chant — "Beneath the setting sun, amid the cry of a lone swan, a wanderer gazes south."', '辛棄疾『水龍吟』「落日楼頭、断鴻の声の裏」'],
    ['A lone wild goose crying across a crimson dusk—fierce pride and unspoken longing.', '落日余晖中独鸣的断鸿，豪迈苍凉，满腔英雄气。', '落日の空に響く孤高の鴻の声。蒼涼たる英雄の気概。'],
    ['Lone Swan at Dusk', '落日断鸿', '落日の断鴻'],
    ['yanyun', 'phantomBlade'], '断鴻'
  ),
  n(
    'shuanghua', '霜华', 'Shuāng Huá', 'Shuanghua', 'Shwahng-Hwah', 'song', 'metal', 'ethereal',
    ['frost', 'moon', 'silver', 'cold', 'splendor', 'snow'],
    [['霜', 'shuāng', 'frost / silver rime', '秋霜、清寒', '霜'], ['华', 'huá', 'luster / sheen', '光华、月华', '華・輝き']],
    ['宋词冷月意象（苏轼、周邦彦词「月浸霜华」「霜华满地」）', 'Song Ci Nocturne Motif — "Silver sheen of frost steeped in moonlight."', '宋詞の夜想意象「霜華」——月光に浸された銀の霜の輝き'],
    ['The shimmering silver glaze of moonlight and frost before dawn.', '月色浸染的清冷霜光，冷艳而高洁。', '月光に照らされて銀色に輝く夜明け前の霜。'],
    ['Silver Frostlight', '月浸霜华', '月下の霜華'],
    ['yanyun', 'phantomBlade'], '霜華'
  ),
  n(
    'weimang', '微茫', 'Wēi Máng', 'Weimang', 'Way-Mahng', 'song', 'water', 'serene',
    ['mist', 'vast', 'dream', 'water', 'distant', 'ink'],
    [['微', 'wēi', 'faint / elusive', '幽微、朦胧', '微か'], ['茫', 'máng', 'boundless haze', '苍茫、辽阔', '茫々']],
    ['宋词水墨意象（如「烟波微茫」「远山微茫」），空濛辽阔如南宋山水画', 'Song Ink-Wash Motif — "Faint and boundless" as distant mountains dissolved in mist.', '宋詞・南宋山水画の余白美「煙波微茫」より'],
    ['Ink-wash distance where misty river and twilight mountains dissolve into one.', '如南宋水墨留白般的烟波微茫，神秘空灵。', '水墨画の余白のように、霧と遠山が溶け合う果てしない景。'],
    ['Misty Horizon', '烟波微茫', '煙波微茫'],
    ['yanyun', 'wuchang']
  ),
  n(
    'guizhou', '归舟', 'Guī Zhōu', 'Guizhou', 'Gway-Joh', 'song', 'water', 'serene',
    ['boat', 'river', 'free', 'wander', 'ocean', 'peace'],
    [['归', 'guī', 'return / depart free', '归去、自在', '帰る'], ['舟', 'zhōu', 'skiff / lone boat', '一叶扁舟', '小舟']],
    ['苏轼《临江仙》「小舟从此逝，江海寄余生」', 'Su Shi · Immortal by the River — "From here my small skiff vanishes, entrusting my remaining years to rivers and seas."', '蘇軾『臨江仙』「小舟此より逝き、江海に余生を寄せん」'],
    ['A lone skiff drifting off into open rivers and seas—leaving every chain behind.', '一叶扁舟寄余生于江海，潇洒绝尘。', '一艘の小舟に身を任せ、江湖の彼方へ消える自由の象徴。'],
    ['Drifting Skiff', '江海归舟', '江海の帰舟'],
    ['yanyun'], '帰舟'
  ),
  n(
    'zuiyue', '醉月', 'Zuì Yuè', 'Zuiyue', 'Dzway-Yweh', 'song', 'water', 'ethereal',
    ['moon', 'wine', 'free', 'night', 'poet', 'wander'],
    [['醉', 'zuì', 'intoxicated / rapt', '微醺、沉醉', '酔う'], ['月', 'yuè', 'moonlight', '明月、夜色', '月']],
    ['宋词豪放与风雅意象（辛弃疾、柳永词中对月独酌之洒脱）', 'Song Lyric Motif — "Drunk on moonlight", raising a cup to the silent silver sky.', '宋詞の風雅な意象「酔月」——月光に酔いしれる孤高の酒興'],
    ['Intoxicated not by wine alone, but by crisp moonlight over quiet rooftops.', '对月独酌、忘却尘忧的浪漫不羁。', '酒ではなく澄んだ月光に酔いしれる、風雅で自由な魂。'],
    ['Moon-Drunk', '对酒醉月', '月光に酔う者'],
    ['yanyun', 'wukong'], '酔月'
  ),
  n(
    'tingyu', '听雨', 'Tīng Yǔ', 'Tingyu', 'Teeng-Yoo', 'song', 'water', 'serene',
    ['rain', 'listen', 'night', 'calm', 'quiet', 'memory'],
    [['听', 'tīng', 'listen quietly', '静听、聆听', '聴く'], ['雨', 'yǔ', 'falling rain', '夜雨、骤雨', '雨']],
    ['蒋捷《虞美人·听雨》「少年听雨歌楼上……而今听雨僧庐下」', 'Jiang Jie · Listening to the Rain — measuring a whole lifetime by the sound of falling rain.', '蔣捷『虞美人・聴雨』——雨音に人生の歳月を聴く名詞'],
    ['Listening calmly to night rain on eaves and blades—a whole life distilled into quiet poise.', '从少年歌楼到僧庐夜灯，听雨二字藏尽沧桑与定力。', '軒先を打つ雨音に歳月と静謐を聴き取る、深い余情の名。'],
    ['Rain Listener', '夜灯听雨', '夜雨を聴く者'],
    ['yanyun', 'phantomBlade'], '聴雨'
  ),
  n(
    'hanchan', '寒蝉', 'Hán Chán', 'Hanchan', 'Hahn-Chahn', 'song', 'metal', 'serene',
    ['autumn', 'dusk', 'quiet', 'cold', 'parting', 'pure'],
    [['寒', 'hán', 'autumn chill', '清寒、晚秋', '寒・晩秋'], ['蝉', 'chán', 'cicada (symbol of purity)', '高洁秋蝉', '蝉']],
    ['柳永《雨霖铃》「寒蝉凄切，对长亭晚，骤雨初歇」', 'Liu Yong · Bells in the Rain — "Autumn cicadas cry softly beside the pavilion as sudden rain clears."', '柳永『雨霖鈴』「寒蝉凄切たり、長亭の晩に対す」'],
    ['In Chinese lore the cicada drinks only dew—paired with autumn chill, a crisp symbol of aloofness.', '晚秋长亭的凄清蝉鸣，古人亦以蝉餐风饮露喻高洁。', '晩秋の別れと、露のみを飲むという高潔な蝉の意象。'],
    ['Autumn Cicada', '长亭寒蝉', '晩秋の寒蝉'],
    ['yanyun', 'phantomBlade'], '寒蝉'
  ),

  // ==================== 7. 五行 FIVE ELEMENTS (15: 3 each) ====================
  // Metal (3)
  n(
    'baihong', '白虹', 'Bái Hóng', 'Baihong', 'Bye-Hohng', 'wuxing', 'metal', 'fierce',
    ['metal', 'sword', 'blade', 'white', 'sun', 'sharp'],
    [['白', 'bái', 'white (Metal hue)', '西方白金', '白・金の象'], ['虹', 'hóng', 'arc / sword aura', '虹霓、剑气', '虹・剣気']],
    ['《战国策》「白虹贯日」——五行西方属金尚白，白虹喻贯日剑气', 'Stratagems of the Warring States — "A white rainbow pierces the sun" (Metal omen of lethal intent).', '『戦国策』「白虹日を貫く」——五行の「金」を象徴する鋭利な剣気'],
    ['A blinding arc of white metal-qi piercing the sun—omen of a decisive strike.', '白虹贯日，五行属金主肃杀锋锐，剑出必惊天。', '太陽を貫く白い虹。五行「金」の鋭利な殺気と決意の象徴。'],
    ['Sun-Piercing Arc', '白虹贯日', '日を貫く白虹'],
    ['phantomBlade', 'yanyun']
  ),
  n(
    'zhanshuang', '斩霜', 'Zhǎn Shuāng', 'Zhanshuang', 'Jahn-Shwahng', 'wuxing', 'metal', 'fierce',
    ['metal', 'blade', 'sword', 'frost', 'sharp', 'cold'],
    [['斩', 'zhǎn', 'cleave / sever', '斩断、凌厉', '斬る'], ['霜', 'shuāng', 'steel-bright frost', '秋霜、寒刃', '霜']],
    ['五行秋金应霜杀之气，铸剑史常以霜雪喻寒铁锋芒', 'Five Elements · Autumn Metal — forged cold as frost, cleaving through darkness.', '五行の秋・金気は霜に相応し、名剣の冷徹な刃を象徴'],
    ['Cold-forged Metal energy sharp enough to cleave frost in midair.', '金气凝霜，一剑斩破秋寒，冷冽果决。', '霜をも両断する冷徹な「金」の刃。迷いなき一閃。'],
    ['Frost Cleaver', '秋金斩霜', '霜を斬る刃'],
    ['phantomBlade', 'wuchang'], '斬霜'
  ),
  n(
    'xuanjun', '玄钧', 'Xuán Jūn', 'Xuanjun', 'Shwahn-Jyoon', 'wuxing', 'metal', 'serene',
    ['metal', 'heavy', 'iron', 'sky', 'balance', 'power'],
    [['玄', 'xuán', 'dark / tempered', '玄铁、深沉', '玄・黒鉄'], ['钧', 'jūn', 'thirty catties / heaven’s balance', '千钧、钧天', '鈞・重器']],
    ['古以「钧」为重衡与铸器之称，合玄铁沉雄之金德', 'Five Elements · Tempered Metal — "Jun" denotes heavy bronze weight and celestial balance.', '古の重器と天の均衡を指す「鈞」に黒鉄の「玄」を冠す金徳の名'],
    ['Dark tempered metal of immense weight—unhurried, balanced, impossible to parry.', '如千钧玄铁般沉稳厚重的金行之力。', '千鈞の黒鉄のごとく、重厚で揺るぎない「金」の力。'],
    ['Dark Crucible', '玄铁千钧', '黒鉄の千鈞'],
    ['wukong', 'phantomBlade'], '玄鈞'
  ),
  // Wood (3)
  n(
    'qinglan', '青岚', 'Qīng Lán', 'Qinglan', 'Ching-Lahn', 'wuxing', 'wood', 'ethereal',
    ['wood', 'mist', 'forest', 'green', 'wind', 'mountain'],
    [['青', 'qīng', 'verdant (Wood hue)', '东方青木', '青・木の象'], ['岚', 'lán', 'mountain mist', '山岚、青霭', '山嵐・霧']],
    ['五行东方属木尚青，山间晨岚生发草木灵气', 'Five Elements · Eastern Wood — verdant mountain mist teeming with living qi.', '五行の東方「木」は青を司り、山林に満ちる生気の霧を象る'],
    ['Verdant mountain mist rising through ancient pines—living, swift, renewing.', '东方青木之气化作山间晨岚，灵动而充满生机。', '東方の「木」の気が生む青き山霧。軽やかで尽きぬ生気。'],
    ['Verdant Mist', '青木山岚', '青き山嵐'],
    ['yanyun', 'wukong'], '青嵐'
  ),
  n(
    'cangwu', '苍梧', 'Cāng Wú', 'Cangwu', 'Tsahng-Woo', 'wuxing', 'wood', 'serene',
    ['wood', 'tree', 'forest', 'phoenix', 'ancient', 'noble'],
    [['苍', 'cāng', 'deep green / ancient', '苍翠、远古', '蒼翠'], ['梧', 'wú', 'parasol tree (wutong)', '梧桐神木', '梧桐']],
    ['《山海经》苍梧之野与凤凰「非梧桐不止」之典，木德高洁', 'Classic of Mountains & Seas — Cangwu Wilderness and the sacred parasol tree where only the phoenix perches.', '『山海経』の蒼梧の野と、鳳凰のみが宿る神木・梧桐の故事'],
    ['Ancient emerald parasol groves where only the phoenix condescends to rest.', '古木参天、凤凰来栖的苍梧之境，木德沉静而高洁。', '鳳凰のみが翼を休めるという古代の蒼き梧桐の森。'],
    ['Phoenix Grove', '苍梧栖凤', '鳳凰宿る蒼梧'],
    ['wukong', 'wuchang'], '蒼梧'
  ),
  n(
    'jingzhe', '惊蛰', 'Jīng Zhé', 'Jingzhe', 'Jeeng-Juh', 'wuxing', 'wood', 'fierce',
    ['wood', 'thunder', 'spring', 'storm', 'awakening', 'swift'],
    [['惊', 'jīng', 'awaken / startle', '春雷惊醒', '驚かす'], ['蛰', 'zhé', 'hibernating life', '蛰伏万物', '冬籠り']],
    ['二十四节气「惊蛰」——春雷震动，五行木气破土始发', 'Solar Term "Awakening of Insects" — first spring thunder unleashing Wood energy from the frozen earth.', '二十四節気「啓蟄（驚蟄）」——春雷が凍土を破り「木」の気が目覚める時'],
    ['First thunder of spring shattering winter silence—dormant power bursting awake.', '春雷一声破冻土，蛰伏已久的力量骤然苏醒。', '冬の静寂を破る最初の春雷。眠れる力が目覚める瞬間。'],
    ['Spring Thunder', '春雷惊蛰', '春雷の驚蟄'],
    ['wukong', 'phantomBlade'], '驚蟄'
  ),
  // Water (3)
  n(
    'xuanming', '玄冥', 'Xuán Míng', 'Xuanming', 'Shwahn-Meeng', 'wuxing', 'water', 'fierce',
    ['water', 'dark', 'winter', 'abyss', 'god', 'shadow'],
    [['玄', 'xuán', 'black-deep (Water hue)', '北方玄水', '玄・水の象'], ['冥', 'míng', 'deep / underworld', '幽冥、深渊', '幽冥']],
    ['《礼记·月令》「其神玄冥」——五行北方水神与冬神之尊号', 'Book of Rites — Xuanming, ancient sovereign deity of Winter and Northern Water.', '『礼記・月令』——五行の北方「水」と冬を司る古神・玄冥'],
    ['Ancient deity of Northern Water and Winter—deep, dark, and unstoppable as glacial tides.', '北方水德之主，幽深莫测，自带神明威压。', '北方の「水」と冬を統べる古神の名。深淵の如き威厳。'],
    ['Lord of Northern Waters', '玄冥水神', '北方の水神'],
    ['wukong', 'zhongkui']
  ),
  n(
    'canglan', '沧澜', 'Cāng Lán', 'Canglan', 'Tsahng-Lahn', 'wuxing', 'water', 'fierce',
    ['water', 'wave', 'ocean', 'storm', 'vast', 'blue'],
    [['沧', 'cāng', 'deep ocean blue', '沧海、深青', '蒼海'], ['澜', 'lán', 'mighty billows', '波澜、狂涛', '大波・瀾']],
    ['五行水德浩荡无羁，力挽狂澜之势', 'Five Elements · Surging Water — boundless ocean billows that sweep obstacles away.', '五行「水」の奔放な大波。あらゆる障壁を飲み込む勢い'],
    ['Surging indigo ocean swells—adaptable as water, overwhelming as a tsunami.', '浩渺奔涌的沧海巨澜，柔能克刚、势不可挡。', '果てしない大海のうねり。柔軟にして抗いがたい「水」の力。'],
    ['Surging Billows', '力挽沧澜', '蒼海の大瀾'],
    ['yanyun'], '滄瀾'
  ),
  n(
    'hantan', '寒潭', 'Hán Tán', 'Hantan', 'Hahn-Tahn', 'wuxing', 'water', 'serene',
    ['water', 'cold', 'deep', 'stillness', 'mirror', 'quiet'],
    [['寒', 'hán', 'icy / clear-cold', '清冽、冰寒', '寒・冷徹'], ['潭', 'tán', 'deep pool', '深潭、渊水', '深淵・潭']],
    ['苏轼「寒潭渡鹤影」——五行水静而深，沉冽映天', 'Five Elements · Still Water — a fathomless cold pool reflecting a crane’s passing shadow.', '「寒潭に鶴影を渡す」——静まり返った「水」の深淵'],
    ['A deep, icy mountain pool—dead calm on the surface, bottomless below.', '表面如镜、深不可测的寒潭之水，冷静克制。', '鏡のように静まり返り、底知れぬ深さを湛えた冷徹な水。'],
    ['Frozen Pool', '映鹤寒潭', '冷徹の寒潭'],
    ['phantomBlade', 'wuchang']
  ),
  // Fire (3)
  n(
    'zhuming', '朱明', 'Zhū Míng', 'Zhuming', 'Joo-Meeng', 'wuxing', 'fire', 'fierce',
    ['fire', 'sun', 'crimson', 'summer', 'light', 'flame'],
    [['朱', 'zhū', 'vermilion (Fire hue)', '南方朱火', '朱・火の象'], ['明', 'míng', 'radiance / blaze', '光明、炽盛', '光明']],
    ['《尔雅·释天》「夏为朱明」——五行南方离火光明炽盛之象', 'Erya Lexicon — "Summer is called Vermilion Radiance (Zhuming)", peak of Southern Fire.', '『爾雅』「夏を朱明と為す」——五行の南方「火」が極まる光明'],
    ['Peak summer blaze of Southern Fire—vermilion, radiant, driving every shadow back.', '南方离火极盛之象，赤色光明、烈烈生辉。', '南方の「火」が頂点に達する朱の輝き。あらゆる闇を焼き払う。'],
    ['Vermilion Radiance', '离火朱明', '朱明の烈火'],
    ['wukong', 'zhongkui']
  ),
  n(
    'chixiao', '赤霄', 'Chì Xiāo', 'Chixiao', 'Chr-Shyow', 'wuxing', 'fire', 'fierce',
    ['fire', 'sword', 'crimson', 'flame', 'sky', 'blade'],
    [['赤', 'chì', 'crimson / blazing', '赤焰、烈火', '赤・紅蓮'], ['霄', 'xiāo', 'empyrean sky', '云霄、长空', '雲霄']],
    ['中国古代十大名剑之一「赤霄剑」（帝道之剑），烈火贯云', 'Chixiao ("Crimson Sky") — legendary emperor’s flame-forged sword of Han lore.', '中国十大名剣の一つ「赤霄剣」。紅蓮の炎が雲霄を貫く'],
    ['Named after the legendary crimson-forged blade—fire streaking straight across the heavens.', '古帝斩蛇神剑之名，烈焰直贯云霄，霸气无双。', '伝説の帝王の名剣に由来。紅蓮の炎が天を裂く覇気。'],
    ['Crimson Skyblade', '赤霄神剑', '紅蓮の赤霄'],
    ['wukong', 'phantomBlade']
  ),
  n(
    'yujin', '余烬', 'Yú Jìn', 'Yujin', 'Yoo-Jeen', 'wuxing', 'fire', 'serene',
    ['fire', 'ember', 'ash', 'flame', 'dark', 'rebirth'],
    [['余', 'yú', 'lingering / surviving', '未熄、留存', '残る'], ['烬', 'jìn', 'glowing embers', '灰烬、暗火', '燼・熾火']],
    ['五行火藏于灰、薪尽火传——劫火不灭，伺机复燃', 'Five Elements · Hidden Fire — embers glowing quietly beneath cold ash, refusing to die.', '灰の底で消えずに息づく「火」の残り火。再燃の時を待つ'],
    ['An ember still glowing beneath cold ashes—dark-fantasy resilience that refuses to go out.', '劫火之后犹自暗燃的余烬，极契合暗黑动作游戏气质。', '冷たい灰の下でなお燃え続ける残り火。不屈のダークファンタジー感。'],
    ['Undying Ember', '暗燃余烬', '消えぬ余燼'],
    ['wuchang', 'wukong'], '余燼'
  ),
  // Earth (3)
  n(
    'zhenyue', '镇岳', 'Zhèn Yuè', 'Zhenyue', 'Jen-Yweh', 'wuxing', 'earth', 'fierce',
    ['earth', 'mountain', 'guardian', 'steady', 'shield', 'heavy'],
    [['镇', 'zhèn', 'anchor / quell', '镇守、压阵', '鎮める'], ['岳', 'yuè', 'sacred mountain', '五岳、崇山', '霊峰・岳']],
    ['五行中央属土，以五岳镇守四方，不动如山', 'Five Elements · Central Earth — anchoring the realm immovable as the Five Sacred Peaks.', '五行の中央「土」——五岳のように四方を鎮める不動の守り'],
    ['Immovable as China’s Five Sacred Mountains—anchoring the battlefield against any storm.', '如五岳镇守大地，厚重威严、不动如山。', '五岳のごとく大地を鎮める、不動にして重厚な「土」の守護者。'],
    ['Peak Anchor', '不动镇岳', '不動の鎮岳'],
    ['zhongkui', 'wukong'], '鎮岳'
  ),
  n(
    'kunlun', '昆仑', 'Kūn Lún', 'Kunlun', 'Kwoon-Lwoon', 'wuxing', 'earth', 'fierce',
    ['earth', 'mountain', 'myth', 'sky', 'god', 'snow'],
    [['昆', 'kūn', 'grand / primal', '巍峨、苍茫', '巍峨'], ['仑', 'lún', 'mountain ridge', '群峰脊脉', '連峰']],
    ['《山海经》「昆仑之丘，是实惟帝之下都」——万山之祖、龙脉之源', 'Classic of Mountains & Seas — Mount Kunlun, ancestral spine of all mountains and earthly capital of Heaven.', '『山海経』「昆崙の丘、是れ実に惟れ帝の下都」——万山の祖'],
    ['The mythic ancestral mountain range connecting earth to the courts of the immortals.', '万山之祖、众神所居的神话圣山，恢弘磅礴。', 'すべての山の祖にして神々が集う神話の聖峰。'],
    ['Spine of Heaven', '万山昆仑', '万山の祖・昆崙'],
    ['wukong', 'wuchang'], '昆崙'
  ),
  n(
    'xuanhuang', '玄黄', 'Xuán Huáng', 'Xuanhuang', 'Shwahn-Hwahng', 'wuxing', 'earth', 'serene',
    ['earth', 'sky', 'cosmos', 'yellow', 'dragon', 'ancient'],
    [['玄', 'xuán', 'dark-indigo heaven', '天色玄苍', '玄・天の色'], ['黄', 'huáng', 'ochre earth (Earth hue)', '地色坤黄', '黄・土の象']],
    ['《易经·坤卦》「夫玄黄者，天地之杂也，天玄而地黄」', 'Book of Changes (I Ching) — "Dark indigo is Heaven, golden ochre is Earth."', '『易経・坤卦』「天は玄にして地は黄なり」'],
    ['Indigo sky and ochre earth intertwined—primeval weight from the Book of Changes.', '源自《易经》与《千字文》首句，天地玄黄、苍茫厚重。', '『易経』に由来する天の玄と地の黄。天地開闢の重み。'],
    ['Heaven & Earth', '天地玄黄', '天地玄黄'],
    ['wukong', 'zhongkui'], '玄黄'
  ),

  // ==================== 8. 武侠江湖 WUXIA JIANGHU (11) ====================
  n(
    'guhong', '孤鸿', 'Gū Hóng', 'Guhong', 'Goo-Hohng', 'wuxia', 'wood', 'serene',
    ['lone', 'bird', 'wander', 'wuxia', 'sky', 'free'],
    [['孤', 'gū', 'solitary / lone', '独行、孤傲', '孤高'], ['鸿', 'hóng', 'wild swan', '飞鸿、远志', '鴻']],
    ['武侠江湖经典意象，源自苏轼「缺月挂疏桐……缥缈孤鸿影」', 'Wuxia & Song Motif — "Shadow of a lone wild swan gliding across the moonlit sky."', '蘇軾「縹緲たり孤鴻の影」に通ずる、孤独な侠客の代名詞'],
    ['A lone wanderer crossing the Jianghu without sect or master, leaving only a shadow.', '不系宗门、万里独行的江湖孤侠写照。', '門派にも縛られず、ただ一人江湖を渡る孤高の影。'],
    ['Lone Swan', '江湖孤鸿', '江湖の孤鴻'],
    ['yanyun', 'phantomBlade'], '孤鴻'
  ),
  n(
    'hanyi', '寒衣', 'Hán Yī', 'Hanyi', 'Hahn-Ee', 'wuxia', 'water', 'serene',
    ['cold', 'cloak', 'winter', 'snow', 'wuxia', 'lone'],
    [['寒', 'hán', 'chilling / autumn wind', '秋寒、风雪', '寒'], ['衣', 'yī', 'robe / cloak', '侠衣、霜袍', '衣・外套']],
    ['江湖游侠与唐诗秋风意象，一袭寒衣踏雪而来', 'Jianghu Motif — a weathered cloak dusted with mountain frost and autumn wind.', '秋風と霜を纏う侠客の旅衣。冷徹で孤高の佇まい'],
    ['A frost-dusted cloak worn through mountain passes and moonlit duels.', '肩披风雪、冷峻寡言的侠客剪影。', '雪と秋風を肩に受け、静かに立つ剣客の佇まい。'],
    ['Frost-Cloak', '霜雪寒衣', '霜雪の寒衣'],
    ['yanyun', 'phantomBlade']
  ),
  n(
    'wugui', '无归', 'Wú Guī', 'Wugui', 'Woo-Gway', 'wuxia', 'metal', 'fierce',
    ['wander', 'lone', 'path', 'blade', 'exile', 'dark'],
    [['无', 'wú', 'no / without', '不问、断绝', '無'], ['归', 'guī', 'return home', '归途、回头', '帰り']],
    ['江湖行客孤绝之志——踏入红尘刀剑路，便不再回头问归期', 'Jianghu Oath — "No Return": once the blade is drawn, the road home closes forever.', '一度江湖へ踏み入れば二度と帰らぬ、覚悟の無頼剣客の名'],
    ['Walking a path of no return—a ronin-like oath suited to dark wuxia.', '踏入江湖便不问归途的决绝侠号，极适合暗黑武侠。', '帰路を断ち、刃の道を進み続ける覚悟の名。'],
    ['Point of No Return', '仗剑无归', '帰らぬ刃'],
    ['phantomBlade', 'yanyun'], '無帰'
  ),
  n(
    'duanshui', '断水', 'Duàn Shuǐ', 'Duanshui', 'Dwahn-Shway', 'wuxia', 'metal', 'fierce',
    ['sword', 'blade', 'water', 'swift', 'sharp', 'power'],
    [['断', 'duàn', 'sever / cleave', '斩断、凌厉', '断つ'], ['水', 'shuǐ', 'flowing river', '流水、剑势', '水']],
    ['李白「抽刀断水水更流」与秦汉古剑「断水」之名', 'Classical Sword Lore — "Draw a blade to cleave flowing water"; also an ancient famed sword.', '李白「刀を抽きて水を断つ」および古の名剣「断水」より'],
    ['A strike fast enough to part a rushing stream for a single breathless second.', '出剑快至可断流水的绝世剑客代号。', '流れる水を真っ二つに断つほどの神速の剣。'],
    ['Stream-Cleaver', '抽刀断水', '水を断つ剣'],
    ['phantomBlade', 'yanyun']
  ),
  n(
    'tingxue', '听雪', 'Tīng Xuě', 'Tingxue', 'Teeng-Shyweh', 'wuxia', 'water', 'ethereal',
    ['snow', 'listen', 'quiet', 'winter', 'blade', 'grace'],
    [['听', 'tīng', 'listen / sense', '静听、屏息', '聴く'], ['雪', 'xuě', 'falling snow', '落雪、剑雪', '雪']],
    ['经典新武侠意象——静夜屏息听雪落剑锋，极静中藏必杀一击', 'Wuxia Aesthetic — listening to snowflakes land on steel before the fatal draw.', '静寂の夜、刃に落ちる雪の音を聴く新武侠の名意象'],
    ['Hearing a single snowflake touch your scabbard—razor-calm focus before the draw.', '静夜听雪落于剑鞘，极致的优雅与危险并存。', '鞘に降る雪の音さえ聴き分ける、静謐で危うい集中力。'],
    ['Snow-Listener', '静夜听雪', '雪を聴く剣'],
    ['yanyun', 'phantomBlade'], '聴雪'
  ),
  n(
    'jingyu', '惊羽', 'Jīng Yǔ', 'Jingyu', 'Jeeng-Yoo', 'wuxia', 'wood', 'fierce',
    ['arrow', 'swift', 'feather', 'wind', 'hunter', 'flash'],
    [['惊', 'jīng', 'startle / flash', '惊电、破空', '驚かす'], ['羽', 'yǔ', 'fletched arrow / wing', '箭羽、轻身', '羽・矢']],
    ['武侠轻功与神射意象——弦响羽惊，疾如流星', 'Wuxia Marksman Motif — a fletched shaft streaking faster than a startled cry.', '弓弦の響きと共に風を裂く神射と軽功の武侠意象'],
    ['Lightning-swift archery and weightless footsteps across moonlit rooftops.', '疾箭破空、轻功绝尘的凌厉游侠名。', '流星のごとき矢と、屋根を駆ける軽功の鋭さ。'],
    ['Startling Feather', '破空惊羽', '空を裂く驚羽'],
    ['yanyun'], '驚羽'
  ),
  n(
    'changge', '长歌', 'Cháng Gē', 'Changge', 'Chahng-Guh', 'wuxia', 'wood', 'ethereal',
    ['song', 'free', 'wind', 'hero', 'wine', 'poet'],
    [['长', 'cháng', 'long / resounding', '放声、绵长', '長き'], ['歌', 'gē', 'song / ballad', '高歌、剑歌', '歌']],
    ['李白与古乐府「长歌行」——仗剑长歌，笑傲王侯', 'Ballad of the Long Song — singing loud on horseback with sword and wine.', '古楽府『長歌行』——剣を杖つき高らかに歌う侠客の気風'],
    ['Singing a defiant ballad across wind-swept plains with sword in one hand, wine in the other.', '仗剑放歌、不羁豪迈的侠客风骨。', '剣と酒を携え、荒野に高らかな歌を響かせる豪快な侠客。'],
    ['Long Ballad', '仗剑长歌', '剣の長歌'],
    ['yanyun'], '長歌'
  ),
  n(
    'zheliu', '折柳', 'Zhé Liǔ', 'Zheliu', 'Juh-Lyoh', 'wuxia', 'wood', 'ethereal',
    ['willow', 'parting', 'grace', 'wind', 'spring', 'sword'],
    [['折', 'zhé', 'snap / pluck', '折枝、决断', '折る'], ['柳', 'liǔ', 'weeping willow', '杨柳、柔韧', '柳']],
    ['古人折柳送别之俗，武侠中更喻柔中藏锋、笑别江湖', 'Classical Parting Custom — snapping a willow twig at farewell; soft grace hiding steel.', '別れに柳を折る古俗。武侠では柔の中に鋭い刃を秘める'],
    ['Plucking a willow branch at farewell—gentle as spring wind, flexible and lethal as whip-steel.', '既藏古道送别的温柔，亦喻柳叶剑法的轻灵诡谲。', '春の柳のようにしなやかで、内に鋭利な剣気を秘めた名。'],
    ['Willow-Breaker', '古道折柳', '別れの折柳'],
    ['yanyun']
  ),
  n(
    'wenjian', '问剑', 'Wèn Jiàn', 'Wenjian', 'Wun-Jyahn', 'wuxia', 'metal', 'fierce',
    ['sword', 'quest', 'challenge', 'blade', 'duel', 'truth'],
    [['问', 'wèn', 'seek / challenge', '问道、叩问', '問う'], ['剑', 'jiàn', 'double-edged sword', '长剑、剑道', '剣']],
    ['江湖「问剑」典故——登门切磋，以手中长剑叩问天下剑道', 'Jianghu Tradition — "Questioning the Sword": challenging masters across the realm to test one’s art.', '江湖の伝統「問剣」——天下の剣客と刃を交え、己の剣道を問う'],
    ['Traveling from peak to peak to test every master’s steel and seek the apex of swordplay.', '遍访名山剑客、以剑问道的纯粹武痴风范。', '天下の達人に挑み、ただひたすら剣の極みを問う求道者。'],
    ['Sword Seeker', '天下问剑', '天下に剣を問う'],
    ['yanyun', 'phantomBlade'], '問剣'
  ),
  n(
    'mochen', '墨尘', 'Mò Chén', 'Mochen', 'Mwoh-Chun', 'wuxia', 'earth', 'serene',
    ['ink', 'dust', 'shadow', 'stealth', 'night', 'wander'],
    [['墨', 'mò', 'black ink / Mozi', '水墨、墨侠', '墨・黒'], ['尘', 'chén', 'mortal dust', '红尘、江湖', '塵・浮世']],
    ['水墨江湖与墨家游侠意象——一身黑衣隐于市井烟尘', 'Ink-Wash Jianghu Motif — an ink-robed knight walking unseen through dusty market streets.', '水墨画と墨家の侠客が交わる意象。塵世に紛れる黒衣の影'],
    ['Ink-black robes blending into dusty streets—an unnamed hero guarding the ordinary.', '如墨滴入尘，行侠仗义却隐姓埋名。', '墨が塵に溶けるように、名を隠して弱きを守る黒衣の侠。'],
    ['Ink & Dust', '墨衣隐尘', '墨衣の塵影'],
    ['phantomBlade', 'yanyun'], '墨塵'
  ),
  n(
    'tashuang', '踏霜', 'Tà Shuāng', 'Tashuang', 'Tah-Shwahng', 'wuxia', 'metal', 'serene',
    ['frost', 'step', 'journey', 'dawn', 'cold', 'lone'],
    [['踏', 'tà', 'tread / stride', '踏雪、行进', '踏む'], ['霜', 'shuāng', 'morning frost', '晓霜、寒路', '霜']],
    ['温庭筠「鸡声茅店月，人迹板桥霜」——侠客晓行踏霜之冷峻旅途', 'Tang & Jianghu Road Motif — treading fresh dawn frost across wooden bridges.', '「人跡板橋の霜」——夜明け前の霜を踏みしめて進む旅路'],
    ['First footprints across a frost-covered wooden bridge at dawn—quiet, relentless travel.', '晓月残灯下踏霜独行的冷峻游侠。', '夜明け前の霜に最初の一歩を刻む、静かで不屈の旅人。'],
    ['Frost-Treader', '晓月踏霜', '暁の霜を踏む'],
    ['yanyun', 'phantomBlade']
  ),

  // ==================== 9. 山海志怪 DARK MYTH (10) ====================
  n(
    'pojun', '破军', 'Pò Jūn', 'Pojun', 'Pwoh-Jyoon', 'myth', 'metal', 'fierce',
    ['star', 'war', 'destroyer', 'fierce', 'blade', 'rebel'],
    [['破', 'pò', 'shatter / break', '破阵、颠覆', '破る'], ['军', 'jūn', 'legion / army', '千军、杀伐', '軍']],
    ['北斗第七星「摇光」星君之号，紫微星象中主攻伐、破旧立新', 'Seventh Star of the Northern Dipper (Alkaid) — Star of the Army-Breaker, herald of ruin and renewal.', '北斗七星第七星（破軍星）——戦乱と破壊、そして変革を司る凶星'],
    ['The star that shatters armies and old empires—untamed, devastating frontline power.', '北斗破军星，主先锋冲阵与破旧立新，极具杀伐气魄。', '千軍を打ち砕き旧秩序を覆す北斗の星。圧倒的な破壊と変革の力。'],
    ['Legion Breaker', '北斗破军', '北斗の破軍星'],
    ['wukong', 'zhongkui'], '破軍'
  ),
  n(
    'youzhu', '幽烛', 'Yōu Zhú', 'Youzhu', 'Yoh-Joo', 'myth', 'fire', 'serene',
    ['dark', 'candle', 'dragon', 'abyss', 'light', 'ghost'],
    [['幽', 'yōu', 'nether / shadowy', '九幽、幽冥', '幽冥'], ['烛', 'zhú', 'sacred torch / dragon', '烛龙、幽火', '燭・灯火']],
    ['《山海经·大荒北经》烛阴（烛龙）衔烛照耀九阴幽暗之处', 'Classic of Mountains & Seas — Torch Dragon (Zhulong), bearing a flame into the ninefold abyss.', '『山海経』の燭陰（燭龍）——口に燭を銜え幽暗の極みを照らす神獣'],
    ['A lone lantern-flame carried into the pitch-black underworld—inspired by the Torch Dragon.', '化用《山海经》衔烛照九阴之烛龙，暗黑幽冥中的一缕神火。', '『山海経』の燭龍に由来。九幽の深淵を照らす一筋の神火。'],
    ['Torch of the Abyss', '衔烛照幽', '九幽の燭火'],
    ['zhongkui', 'wuchang'], '幽燭'
  ),
  n(
    'siming', '司命', 'Sī Mìng', 'Siming', 'Sz-Meeng', 'myth', 'fire', 'fierce',
    ['destiny', 'fate', 'god', 'reaper', 'star', 'judge'],
    [['司', 'sī', 'preside / govern', '执掌、司职', '司る'], ['命', 'mìng', 'mortal lifespan / fate', '寿夭、天命', '命・運命']],
    ['《楚辞·九歌》大司命、少司命，文昌星宫执掌生死寿夭之神', 'Nine Songs & Star Lore — Siming, celestial arbiter of fate and mortal lifespans.', '『楚辞・九歌』および星宿神話——人の生死と寿命を司る神格'],
    ['Celestial arbiter of fate who weighs every life—equal parts judge and grim omen.', '执掌人间寿夭祸福的星神尊号，威严冷峻。', '人の命と宿命を秤にかける天界の裁定者。'],
    ['Arbiter of Fate', '执掌司命', '運命を司る者'],
    ['zhongkui', 'wuchang']
  ),
  n(
    'zhenyuan', '镇渊', 'Zhèn Yuān', 'Zhenyuan', 'Jen-Ywahn', 'myth', 'water', 'fierce',
    ['abyss', 'guardian', 'demon', 'seal', 'deep', 'dark'],
    [['镇', 'zhèn', 'suppress / seal', '镇压、降伏', '鎮める'], ['渊', 'yuān', 'abyss / chasm', '深渊、幽壑', '深淵']],
    ['道教镇邪与志怪镇渊意象——以身作印，镇压幽冥妖祟', 'Exorcist & Dark-Myth Motif — sealing demonic tides within the lightless chasm.', '道教降魔と神魔志怪の意象——幽冥の深淵に潜む妖魔を鎮める者'],
    ['Standing sentinel at the lip of the demonic chasm, sealing nightmares below.', '以铁血与符印镇压深渊妖魔，完美贴合《钟馗》《明末》。', '深淵から溢れ出る妖魔を封じ込める、冷徹なる鎮護の印。'],
    ['Abyss Sealer', '伏魔镇渊', '深淵を鎮める者'],
    ['zhongkui', 'wuchang'], '鎮淵'
  ),
  n(
    'mengzhang', '孟章', 'Mèng Zhāng', 'Mengzhang', 'Mung-Jahng', 'myth', 'wood', 'serene',
    ['guardian', 'east', 'dragon', 'azure', 'spring', 'god'],
    [['孟', 'mèng', 'first / eldest', '起始、苍龙', '初め・長'], ['章', 'zhāng', 'resplendent emblem', '华章、天纹', '章・輝き']],
    ['中国四象神兽东方青龙神号「孟章神君」，主生发与镇护东方', 'Four Symbols Lore — Mengzhang, true divine name of Qinglong, the Azure Dragon of the East.', '四神・東方青龍の神号「孟章神君」。生気と東方の守護を司る神格'],
    ['The secret divine title of the Azure Dragon of the East—awakening spring thunder and guarding the realm.', '四象东方青龙之真名，兼备苍龙威严与万物生发之气。', '四神「青龍」の真名。東方の天を統べ、生気と威厳を宿す守護神。'],
    ['Azure Dragon Sovereign', '青龙孟章', '青龍・孟章神君'],
    ['zhongkui', 'wukong']
  ),
  n(
    'yinglong', '应龙', 'Yìng Lóng', 'Yinglong', 'Eeng-Lohng', 'myth', 'water', 'fierce',
    ['dragon', 'wing', 'storm', 'rain', 'thunder', 'king'],
    [['应', 'yìng', 'answer / winged', '感应风云', '応える'], ['龙', 'lóng', 'primordial dragon', '真龙、神龙', '龍']],
    ['《山海经·大荒东经》「应龙处南极，杀蚩尤与夸父」，生翼上古战龙', 'Classic of Mountains & Seas — Yinglong, the winged primordial dragon who slew Chiyou for the Yellow Emperor.', '『山海経』——翼を持ち、黄帝を助けて蚩尤を討った太古の戦龍'],
    ['China’s mythic winged dragon of tempests and war—slayer of ancient titans.', '生有双翼的上古战神真龙，呼风唤雨、威震山海。', '翼を広げ嵐を呼ぶ太古の戦龍。神話の巨悪を討った伝説の存在。'],
    ['Winged Primordial Dragon', '山海应龙', '翼ある太古の龍'],
    ['wukong', 'wuchang'], '応龍'
  ),
  n(
    'baize', '白泽', 'Bái Zé', 'Baize', 'Bye-Dzuh', 'myth', 'metal', 'ethereal',
    ['beast', 'wisdom', 'demon', 'white', 'truth', 'spirit'],
    [['白', 'bái', 'pure white', '雪白、神圣', '白'], ['泽', 'zé', 'marsh / grace', '祥瑞、润泽', '沢・恵み']],
    ['《云笈七签》载黄帝巡狩东海遇神兽白泽，通晓天下鬼神精怪一万一千五百二十种', 'Ancient Bestiary — Baize, the radiant white sage-beast who knows the true name of every demon.', '黄帝に天下すべての鬼神・妖怪の名と対処法を授けた知恵の聖獣'],
    ['The white mythic sage-beast who knows every demon’s true name and weakness.', '通晓天下万妖名录的上古瑞兽，智谋与辟邪兼具。', 'あらゆる妖怪の真名と弱点を知り尽くす、白き知恵の聖獣。'],
    ['Lorekeeper Beast', '通晓万妖白泽', '万妖を知る白沢'],
    ['wukong', 'zhongkui'], '白沢'
  ),
  n(
    'tianshu', '天枢', 'Tiān Shū', 'Tianshu', 'Tyahn-Shoo', 'myth', 'earth', 'serene',
    ['star', 'sky', 'axis', 'cosmos', 'king', 'destiny'],
    [['天', 'tiān', 'celestial vault', '天穹、星海', '天'], ['枢', 'shū', 'pivot / axis', '枢纽、中枢', '枢・要']],
    ['北斗七星第一星「天枢」（贪狼星），众星旋转之枢纽', 'First Star of the Northern Dipper (Dubhe) — the Celestial Pivot around which the heavens turn.', '北斗七星第一星「天枢」——全天の星々が巡る要の星'],
    ['The first star of the Northern Dipper—the still pivot around which empires and stars revolve.', '北斗第一星，群星运转的中心枢纽，沉稳大气。', '北斗七星の第一星。すべての星と運命が巡る不動の要。'],
    ['Celestial Pivot', '北斗天枢', '北斗の天枢星'],
    ['wukong', 'zhongkui']
  ),
  n(
    'chitong', '赤瞳', 'Chì Tóng', 'Chitong', 'Chr-Tohng', 'myth', 'fire', 'fierce',
    ['crimson', 'eye', 'demon', 'fire', 'fierce', 'dark'],
    [['赤', 'chì', 'crimson / blazing', '赤红、业火', '赤・紅'], ['瞳', 'tóng', 'pupil / gaze', '妖瞳、明眸', '瞳']],
    ['志怪传说中能洞穿鬼魅幻象的异相火眼与妖瞳意象', 'Dark-Myth Motif — crimson gaze able to pierce demonic illusions in the pitch dark.', '鬼神の幻を見破る異相の紅い瞳。降魔と妖魔の境界に立つ者'],
    ['Crimson eyes that see straight through ghostly disguises—standing on the razor edge between hunter and monster.', '洞穿幻象与妖邪的赤色双瞳，暗黑奇幻感十足。', '妖魔の幻術を見破る紅い瞳。狩人と異形の狭間に立つ気配。'],
    ['Crimson Gaze', '破妄赤瞳', '破妄の紅瞳'],
    ['zhongkui', 'wuchang']
  ),
  n(
    'xuanye', '玄夜', 'Xuán Yè', 'Xuanye', 'Shwahn-Yeh', 'myth', 'water', 'serene',
    ['night', 'dark', 'shadow', 'ghost', 'void', 'mystery'],
    [['玄', 'xuán', 'profound / obsidian', '幽玄、深黑', '玄・深淵'], ['夜', 'yè', 'midnight / night', '长夜、百鬼夜行', '夜']],
    ['《山海经》与六朝志怪幽冥长夜意象，百鬼行道、捉鬼者出之时', 'Dark-Fantasy Night Motif — the obsidian midnight when spirits roam and exorcists wake.', '百鬼が歩み、降魔師が目覚める深淵の漆黒の夜'],
    ['Obsidian midnight when lantern-light flickers, spirits stir, and demon-hunters step onto the roof.', '幽深静谧的玄黑长夜，神魔与降妖师交锋的舞台。', '提灯が揺れ、鬼神と降魔師が交錯する漆黒の玄夜。'],
    ['Obsidian Night', '百鬼玄夜', '漆黒の玄夜'],
    ['zhongkui', 'phantomBlade']
  )
]

export const UI = {
  en: {
    kicker: 'CULTURAL NAME FORGE · CHINA AAA GAMES',
    title: 'Chinese Gaming Name Generator',
    lead: 'Forge an authentic Chinese RPG name, Daoist moniker, or Steam alias rooted in Daoism, Confucianism, Zen Buddhism, Songs of Chu, Tang & Song verse, Five Elements, Wuxia, and Dark Myth—with exact classical citations, pronunciation, and ink-seal card export.',
    inputLabel: 'Your English Name or Vibe Word (Optional)',
    inputPlaceholder: 'e.g. Alex, Luna, Shadow, Ember, Frost, Zen...',
    traditionLabel: 'Cultural Tradition',
    allTraditions: 'All 9 Traditions',
    elementLabel: 'Five Elements Focus',
    allElements: 'All 5 Elements',
    formatLabel: 'Name Format',
    vibeLabel: 'Aura / Tone',
    generate: 'Forge Names',
    surprise: 'Surprise Me',
    redraw: 'Draw 3 More',
    candidatesLabel: '3 Curated Matches',
    matchedBy: 'Inspired by',
    filtersAria: 'Name generator filters',
    surnameDesc: 'Classical Surname',
    pronLabel: 'Pronounced',
    listen: 'Listen',
    listening: 'Speaking…',
    charsLabel: 'Character Breakdown',
    sourceLabel: 'Classical Source & Lore',
    idsLabel: 'Ready-to-Use Gaming IDs (Click to Copy)',
    idChinese: 'Chinese',
    idPinyin: 'Pinyin ID',
    idGamertag: 'Gamertag',
    copied: 'Copied!',
    downloadCard: 'Download Ink Seal Card (PNG)',
    downloading: 'Rendering…',
    shareLink: 'Copy Share Link',
    linkCopied: 'Share Link Copied',
    fitGamesLabel: 'Great fit for',
    quizCta: 'Not sure which vibe fits you? Take the Chinese Myth Archetype Quiz →',
    fromQuizBanner: 'Pre-tuned from your Myth Archetype result',
    cardColophon: 'china3agames.com · Chinese Gaming Name Forge'
  },
  zh: {
    kicker: '东方古籍起名 · 中国 3A 游戏站',
    title: '中国风游戏起名器',
    lead: '面向海内外玩家与古风 RPG 爱好者，融合道家、儒家、佛禅、楚辞、唐诗、宋词、五行、武侠江湖与山海志怪九大脉络。每个名字皆有真实典籍出处、逐字拆解、发音朗读与水墨印章名帖导出。',
    inputLabel: '输入你的英文名或意象关键词（可选）',
    inputPlaceholder: '例如：Alex、Luna、Shadow、寒霜、剑、月…',
    traditionLabel: '文化脉络',
    allTraditions: '全部九大流派',
    elementLabel: '五行偏好',
    allElements: '不限五行',
    formatLabel: '名字形态',
    vibeLabel: '气质倾向',
    generate: '赐名一签',
    surprise: '随缘盲盒',
    redraw: '换一批（3个）',
    candidatesLabel: '本次甄选 3 枚名号',
    matchedBy: '灵感契合',
    filtersAria: '起名器筛选条件',
    surnameDesc: '古风姓氏',
    pronLabel: '英文谐音参考',
    listen: '朗读发音',
    listening: '正在朗读…',
    charsLabel: '逐字拆解',
    sourceLabel: '典籍出处与意境',
    idsLabel: '即拿即用游戏 ID（点击复制）',
    idChinese: '中文原名',
    idPinyin: '拼音 ID',
    idGamertag: '英文称号风',
    copied: '已复制',
    downloadCard: '导出水墨印章名帖 (PNG)',
    downloading: '正在绘印…',
    shareLink: '复制分享链接',
    linkCopied: '链接已复制',
    fitGamesLabel: '适配推荐游戏',
    quizCta: '不知道哪种风格最配你？测测你的东方神话原型 →',
    fromQuizBanner: '已根据你的神话原型测试结果自动匹配流派',
    cardColophon: 'china3agames.com · 中国风游戏起名器'
  },
  ja: {
    kicker: '古典名号ジェネレーター · 中国 AAA ゲーム Hub',
    title: '中国風ゲーム名ジェネレーター',
    lead: '道家・儒家・仏教禅・楚辞・唐詩・宋詞・五行・武侠・山海神話の9つの系譜から、典拠のある中国語ゲーム名や道号を生成。発音音声、一字解説、英語ゲーマータグ変換、水墨印章カード出力に対応。',
    inputLabel: '英語名またはキーワード（任意）',
    inputPlaceholder: '例：Alex, Luna, Shadow, Ember, 月, 剣…',
    traditionLabel: '文化の系譜',
    allTraditions: '全9系譜',
    elementLabel: '五行の属性',
    allElements: '五行すべて',
    formatLabel: '名前の形式',
    vibeLabel: '雰囲気',
    generate: '名号を授かる',
    surprise: 'おまかせ一籤',
    redraw: '別の3候補を引く',
    candidatesLabel: '厳選された3つの候補',
    matchedBy: '着想キーワード',
    filtersAria: '名前ジェネレーターの絞り込み条件',
    surnameDesc: '古風な姓',
    pronLabel: '英語風発音ガイド',
    listen: '中国語で聴く',
    listening: '再生中…',
    charsLabel: '一字ずつの意味',
    sourceLabel: '古典出典と背景',
    idsLabel: 'すぐ使えるゲームID（クリックでコピー）',
    idChinese: '漢字表記',
    idPinyin: 'ピンインID',
    idGamertag: '英語称号風',
    copied: 'コピーしました',
    downloadCard: '水墨印章カードを保存 (PNG)',
    downloading: '描画中…',
    shareLink: '共有リンクをコピー',
    linkCopied: 'リンクをコピーしました',
    fitGamesLabel: '相性の良いタイトル',
    quizCta: '自分に合う系譜に迷ったら？ 東洋神話アーキタイプ診断へ →',
    fromQuizBanner: '神話原型診断の結果に合わせて系譜を自動設定しました',
    cardColophon: 'china3agames.com · 中国風ゲーム名ジェネレーター'
  }
}

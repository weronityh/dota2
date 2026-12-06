const ROLES = [
  { id: 'pos1', page: 'glavnaya.html', short: 'POS 1', name: 'КЕРРИ', full: 'POS 1 // КЕРРИ (SAFE LANE)', desc: 'Главный источник урона в лейте. Фокус на фарме, тайминге BKB и сносе трона.' },
  { id: 'pos2', page: 'inf1.html',     short: 'POS 2', name: 'МИД', full: 'POS 2 // МИДЕРЫ (MIDLANE)', desc: 'Герои с высоким темпом, контролем рун, гангами и доминацией 1v1.' },
  { id: 'pos3', page: 'inf2.html',     short: 'POS 3', name: 'ОФФЛЕЙН', full: 'POS 3 // ОФФЛЕЙН (HARD LANE)', desc: 'Инициаторы и танки: ломают фарм вражеского керри, покупают ауры и Blink Dagger.' },
  { id: 'pos4', page: 'inf3.html',     short: 'POS 4', name: 'САППОРТ 4', full: 'POS 4 // РОУМ И СОФТ-САППОРТ', desc: 'Активные плеймейкеры: смещаются на мид, сбивают касты и начинают драки.' },
  { id: 'pos5', page: 'inf4.html',     short: 'POS 5', name: 'САППОРТ 5', full: 'POS 5 // ХАРД-САППОРТ', desc: 'Защита керри на линии, вижн, сейв-предметы (Glimmer/Force) и контроль.' }
];

const ATTR_META = {
  STR: { label: 'СИЛА', color: '#EF4444', bg: 'bg-red-500/15 text-red-400 border-red-500/30' },
  AGI: { label: 'ЛОВКОСТЬ', color: '#10B981', bg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' },
  INT: { label: 'ИНТЕЛЛЕКТ', color: '#38BDF8', bg: 'bg-sky-500/15 text-sky-400 border-sky-500/30' },
  UNI: { label: 'УНИВЕРСАЛ', color: '#D4AF37', bg: 'bg-amber-500/15 text-amber-300 border-amber-500/30' }
};

const ITEM_SLUGS = {
  'Power Treads': 'power_treads',
  'Phase Boots': 'phase_boots',
  'Arcane Boots': 'arcane_boots',
  'Tranquil Boots': 'tranquil_boots',
  'Boots of Travel': 'travel_boots',
  'Battle Fury': 'bfury',
  'Maelstrom': 'maelstrom',
  "Aghanim's Shard": 'aghanims_shard',
  'Manta Style': 'manta',
  "Vladmir's Offering": 'vladmir',
  'Echo Sabre': 'echo_sabre',
  'Blink Dagger': 'blink',
  'Black King Bar': 'black_king_bar',
  'Witch Blade': 'witch_blade',
  'Orchid Malevolence': 'orchid',
  'Hand of Midas': 'hand_of_midas',
  'Spirit Vessel': 'spirit_vessel',
  'Mage Slayer': 'mage_slayer',
  'Dragon Lance': 'dragon_lance',
  'Blade Mail': 'blade_mail',
  'Aether Lens': 'aether_lens',
  'Rod of Atos': 'rod_of_atos',
  'Glimmer Cape': 'glimmer_cape',
  'Force Staff': 'force_staff'
};

const HEROES = [
  {
    id: 'phantom_assassin', name: 'Phantom Assassin', alias: ['pa', 'па', 'фантомка', 'мортред'],
    roles: ['pos1'], attr: 'AGI', tier: 'S', winrate: 52.4, pickrate: 18.2, tempo: 'late',
    stages: { early: 45, mid: 78, late: 95 },
    spike: '16:00 — Power Treads + Battle Fury',
    whyPick: [
      'Мгновенно вырезает тонких саппортов и бэклайн-магов с критов (аспект Methodical или Veiled One).',
      'Blur скрывает от врагов на мини-карте и позволяет безопасно отпушивать линии, пока рядом нет героев.',
      'Aghanim\'s Shard (Fan of Knives) накладывает Break, отключая вражеские пассивки, и бьёт в % от макс. HP.'
    ],
    items: {
      start: ['Tango', 'Quelling Blade', 'Circlet', 'Slippers of Agility', '2x Iron Branch'],
      core: ['Power Treads', 'Battle Fury', 'Desolator', 'Black King Bar'],
      late: ['Aghanim\'s Shard', 'Abyssal Blade', 'Nullifier', 'Satanic']
    },
    synergies: [
      { hero: 'Magnus', reason: 'Empower заменяет Battle Fury по скорости фарма и даёт сплеш под криты в драке.' },
      { hero: 'Oracle', reason: 'False Promise продлевает жизнь PA в центре замеса, позволяя вырезать бэклайн до конца.' }
    ],
    counters: {
      sniper: 'Прыжок с Phantom Strike мгновенно сокращает дистанцию и стирает Снайпера до кайта.',
      invoker: 'До появления Ghost Scepter или Aeon Disk Инвокер умирает за пару тычек под BKB.',
      ancient_apparition: 'Тонкий маг без мобильности — лёгкая цель для прыжка из смока.',
      nevermore: 'Под Black King Bar Shadow Fiend не успевает задоминировать до крита.'
    },
    counteredBy: ['axe', 'morphling', 'lion', 'hoodwink']
  },
  {
    id: 'faceless_void', name: 'Faceless Void', alias: ['void', 'войд', 'фв'],
    roles: ['pos1'], attr: 'AGI', tier: 'S+', winrate: 53.1, pickrate: 14.9, tempo: 'late',
    stages: { early: 50, mid: 75, late: 98 },
    spike: '22:00 — Power Treads + Maelstrom + Manta Style',
    whyPick: [
      'Chronosphere — контроль по области сквозь невосприимчивость к эффектам, переворачивающий любой тимфайт.',
      'Time Walk откатывает урон, полученный за последние 2 секунды, позволяя выживать после фокуса.',
      'В глубоком лейте с Refresher Orb закрывает вражеских коров на две Хроносферы подряд.'
    ],
    items: {
      start: ['Tango', 'Quelling Blade', 'Magic Stick', 'Circlet', 'Iron Branch'],
      core: ['Power Treads', 'Maelstrom', 'Manta Style', 'Black King Bar'],
      late: ['Mjollnir', 'Butterfly', 'Eye of Skadi', 'Refresher Orb']
    },
    synergies: [
      { hero: 'Jakiro', reason: 'Macropyre + Ice Path в Хроносферу гарантируют высокий магический урон по всем целям.' },
      { hero: 'Invoker', reason: 'Cataclysm поверх Хроносферы стирает даже самых плотных героев в лейте.' }
    ],
    counters: {
      storm_spirit: 'Хроносфера накрывает Шторма и наказывает за агрессивный влёт в драку.',
      morphling: 'В куполе Морф не может нажимать Attribute Shift и быстро умирает в ловкости.',
      ember_spirit: 'Фиксирует неуловимого Эмбера, не давая улететь на Fire Remnant.'
    },
    counteredBy: ['tidehunter', 'crystal_maiden', 'rubick']
  },
  {
    id: 'juggernaut', name: 'Juggernaut', alias: ['jugg', 'джага', 'джаггер', 'юрнеро'],
    roles: ['pos1'], attr: 'AGI', tier: 'A', winrate: 51.6, pickrate: 16.4, tempo: 'early',
    stages: { early: 76, mid: 82, late: 80 },
    spike: '15:00 — Phase Boots + Maelstrom + Aghanim\'s Shard',
    whyPick: [
      'Blade Fury даёт Debuff Immunity (+80% сопр. магии) с 1-го уровня, защищая от контроля на линии.',
      'Healing Ward лечит союзников в процентах от макс. HP при пуше вышек и затяжных драках.',
      'Врождённая способность Duelist увеличивает урон в лобовых разменах при атаке спереди.'
    ],
    items: {
      start: ['Tango', 'Quelling Blade', 'Circlet', 'Slippers of Agility', '2x Iron Branch'],
      core: ['Phase Boots', 'Maelstrom', 'Aghanim\'s Shard', 'Manta Style'],
      late: ['Mjollnir', 'Butterfly', 'Aghanim\'s Scepter', 'Abyssal Blade']
    },
    synergies: [
      { hero: 'Crystal Maiden', reason: 'Frostbite удерживает врага на месте под полный урон Blade Fury с 1-го уровня.' },
      { hero: 'Lion', reason: 'Earth Spike + Hex не дают цели уйти из зоны действия Blade Fury.' }
    ],
    counters: {
      crystal_maiden: 'Blade Fury даёт невосприимчивость к эффектам и 80% резиста, делая CM лёгкой целью.',
      lion: 'Крутилка и Manta Style сбивают фокус, а Omnislash быстро вырезает Лиона.',
      jakiro: 'Легко сбрасывает замедления и периодический урон через Blade Fury и Manta Style.'
    },
    counteredBy: ['axe', 'morphling', 'faceless_void']
  },
  {
    id: 'morphling', name: 'Morphling', alias: ['morph', 'морф', 'морфлинг'],
    roles: ['pos1', 'pos2'], attr: 'AGI', tier: 'S', winrate: 50.9, pickrate: 10.5, tempo: 'late',
    stages: { early: 58, mid: 85, late: 96 },
    spike: '19:00 — Power Treads + Vladmir\'s Offering + Manta Style',
    whyPick: [
      'Attribute Shift делает героя крайне живучим против фокуса, если у врагов нет безмолвия или запрета лечения.',
      'Высокий физический урон с руки и взрывной прокаст через Adaptive Strike + Waveform.',
      'Ультимейт Morph копирует модель и базовые способности выбранного врага (без ультимейтов), расширяя пул контроля и мобильности.'
    ],
    items: {
      start: ['Tango', 'Slippers of Agility', 'Circlet', 'Magic Stick'],
      core: ['Power Treads', 'Vladmir\'s Offering', 'Manta Style', 'Black King Bar'],
      late: ['Eye of Skadi', 'Khanda', 'Butterfly', 'Satanic']
    },
    synergies: [
      { hero: 'Crystal Maiden', reason: 'Дополнительный манареген помогает агрессивно использовать Waveform на фарме и в драках.' },
      { hero: 'Earthshaker', reason: 'В связке/матчапе Morph даёт доступ к базовым станам и Enchant Totem.' }
    ],
    counters: {
      phantom_assassin: 'Высокая базовая броня в ловкости и запас HP в силе не дают PA быстро убить Морфа.',
      sniper: 'Быстро сближается через Waveform и стирает Снайпера за один прокаст.',
      juggernaut: 'Перекачивает Omnislash в силу, переживает ультимейт и наказывает Джаггернаута в ответ.'
    },
    counteredBy: ['ancient_apparition', 'lion', 'faceless_void', 'invoker']
  },
  {
    id: 'sven', name: 'Sven', alias: ['свен'],
    roles: ['pos1'], attr: 'STR', tier: 'A', winrate: 51.2, pickrate: 8.8, tempo: 'early',
    stages: { early: 68, mid: 86, late: 84 },
    spike: '17:00 — Power Treads + Echo Sabre + Blink Dagger',
    whyPick: [
      'Great Cleave позволяет зачищать стаки эншентов раньше большинства других керри.',
      'Warcry даёт всей команде ощутимую бонусную броню и скорость передвижения против физ-пиков.',
      'С выходом Blink Dagger + BKB способен закончить драку за пару критов под God\'s Strength.'
    ],
    items: {
      start: ['Tango', 'Quelling Blade', 'Gauntlets of Strength', 'Circlet', '2x Iron Branch'],
      core: ['Power Treads', 'Echo Sabre', 'Blink Dagger', 'Black King Bar'],
      late: ['Harpoon', 'Daedalus', 'Aghanim\'s Scepter', 'Satanic']
    },
    synergies: [
      { hero: 'Magnus', reason: 'Reverse Polarity стягивает всю вражескую команду в одну точку под сплеш Свена.' },
      { hero: 'Crystal Maiden', reason: 'Frostbite + Storm Hammer на линии практически гарантируют фраг.' }
    ],
    counters: {
      phantom_assassin: 'Бонусная броня от Warcry и большой запас HP сдерживают взрывной урон PA.',
      earthshaker: 'Переживает прокаст за счёт высокой плотности и пробивает саппорта за 2–3 удара.'
    },
    counteredBy: ['sniper', 'hoodwink', 'lion', 'jakiro']
  },
  {
    id: 'nevermore', name: 'Shadow Fiend', alias: ['sf', 'сф', 'невермор', 'финд'],
    roles: ['pos2', 'pos1'], attr: 'AGI', tier: 'S+', winrate: 52.8, pickrate: 19.5, tempo: 'early',
    stages: { early: 86, mid: 88, late: 78 },
    spike: '18:00 — Power Treads + Blink Dagger + Black King Bar',
    whyPick: [
      'Доминирует на центральной линии против милишников за счёт стакающегося урона от Shadowraze.',
      'Мгновенно забирает стаки в лесу с 5-го уровня, создавая преимущество по золоту и опыту.',
      'Requiem of Souls накладывает страх (Fear), сбивая позиционку вражеским корам в тимфайте.'
    ],
    items: {
      start: ['Tango', 'Slippers of Agility', 'Circlet', 'Faerie Fire', '2x Iron Branch'],
      core: ['Bottle', 'Power Treads', 'Blink Dagger', 'Black King Bar'],
      late: ['Aghanim\'s Scepter', 'Refresher Orb', 'Daedalus', 'Swift Blink']
    },
    synergies: [
      { hero: 'Mars', reason: 'Arena of Blood удерживает цели внутри радиуса идеального ультимейта SF.' },
      { hero: 'Lion', reason: 'Длительный контроль от Hex + Earth Spike гарантирует попадание всех Shadowraze.' }
    ],
    counters: {
      ember_spirit: 'Койлы сбивают Flame Guard, а тычки с душами выгоняют Эмбера с линии к 3-му уровню.',
      invoker: 'Перебивает крипов по базовому урону с душами и задавливает темпом до покупки Midas.'
    },
    counteredBy: ['storm_spirit', 'phantom_assassin', 'puck']
  },
  {
    id: 'storm_spirit', name: 'Storm Spirit', alias: ['storm', 'шторм', 'шторм спирит'],
    roles: ['pos2'], attr: 'INT', tier: 'S', winrate: 51.9, pickrate: 14.1, tempo: 'early',
    stages: { early: 72, mid: 92, late: 85 },
    spike: '17:00 — Power Treads + Witch Blade + Orchid Malevolence',
    whyPick: [
      'Высочайшая мобильность через Ball Lightning позволяет наказывать за одиночный фарм по всей карте.',
      'Быстро фармит лес стаками с Static Remnant и контролирует активные руны.',
      'С покупкой Aghanim\'s Scepter превращает Electric Vortex в массовую стяжку в драке.'
    ],
    items: {
      start: ['Tango', 'Mantle of Intelligence', 'Circlet', '3x Iron Branch', 'Faerie Fire'],
      core: ['Bottle', 'Power Treads', 'Witch Blade', 'Orchid Malevolence'],
      late: ['Black King Bar', 'Aghanim\'s Scepter', 'Parasma', 'Shiva\'s Guard']
    },
    synergies: [
      { hero: 'Crystal Maiden', reason: 'Аура маны существенно ускоряет восстановление ресурсов Шторма на ранних гангах.' },
      { hero: 'Legion Commander', reason: 'Шторм инициирует с большой дистанции, а LC фиксирует цель в Дуэли.' }
    ],
    counters: {
      sniper: 'Преодолевает любую дистанцию через Ball Lightning, игнорируя фронтлейн Снайпера.',
      nevermore: 'Влетает в SF до завершения каста Requiem и уворачивается от койлов ультимейтом.',
      ancient_apparition: 'Мгновенно добирается до тонкого саппорта в бэклайне под Orchid.',
      invoker: 'Легко уклоняется от Tornado/EMP и ловит Инвокера при отпуше линий.'
    },
    counteredBy: ['puck', 'lion', 'faceless_void', 'legion_commander']
  },
  {
    id: 'puck', name: 'Puck', alias: ['пак', 'пук'],
    roles: ['pos2'], attr: 'INT', tier: 'S', winrate: 52.3, pickrate: 13.7, tempo: 'early',
    stages: { early: 80, mid: 90, late: 88 },
    spike: '15:00 — Power Treads + Witch Blade + Blink Dagger',
    whyPick: [
      'Dream Coil привязывает мобильных героев (Шторма, Эмбера), запрещая использовать блинки и эскейпы.',
      'Phase Shift + Illusory Orb + Blink Dagger делают Пака крайне трудным для поимки.',
      'Эффективно масштабируется в лейт через Parasma, Aghanim\'s Scepter и Octarine Core.'
    ],
    items: {
      start: ['Tango', 'Circlet', 'Mantle of Intelligence', 'Faerie Fire', '3x Iron Branch'],
      core: ['Bottle', 'Power Treads', 'Witch Blade', 'Blink Dagger'],
      late: ['Eul\'s Scepter', 'Parasma', 'Aghanim\'s Scepter', 'Octarine Core']
    },
    synergies: [
      { hero: 'Jakiro', reason: 'Dream Coil удерживает команду противника ровно внутри зоны действия Macropyre.' },
      { hero: 'Sven', reason: 'Пак стягивает и привязывает врагов в одной точке под сплеш Свена.' }
    ],
    counters: {
      storm_spirit: 'Dream Coil полностью ограничивает передвижение Шторма, заставляя рано брать BKB.',
      ember_spirit: 'Безмолвие от Waning Rift и привязка Dream Coil не дают уйти на ремнант.',
      nevermore: 'Phase Shift надёжно уворачивается от койлов и помогает избегать урона от ульты.'
    },
    counteredBy: ['legion_commander', 'lion', 'invoker']
  },
  {
    id: 'invoker', name: 'Invoker', alias: ['инвокер', 'вокер', 'кальвин'],
    roles: ['pos2', 'pos4'], attr: 'UNI', tier: 'A', winrate: 50.6, pickrate: 15.8, tempo: 'late',
    stages: { early: 62, mid: 82, late: 92 },
    spike: '18:00 — Hand of Midas + Spirit Vessel + Boots of Travel',
    whyPick: [
      'Универсальный атрибут обеспечивает высокий базовый урон с руки уже к мид-гейму.',
      'Глобальный Sun Strike помогает набирать убийства и ассисты на боковых линиях без ухода с мида.',
      'Связка Tornado + EMP сжигает ману танкам и сбивает позиционку при защите вышек.'
    ],
    items: {
      start: ['Tango', 'Circlet', 'Mantle of Intelligence', 'Faerie Fire', '3x Iron Branch'],
      core: ['Hand of Midas', 'Spirit Vessel', 'Boots of Travel', 'Witch Blade'],
      late: ['Black King Bar', 'Aghanim\'s Scepter', 'Refresher Orb', 'Scythe of Vyse']
    },
    synergies: [
      { hero: 'Faceless Void', reason: 'Хроносфера гарантирует попадание Cataclysm на всех пойманных героев.' },
      { hero: 'Legion Commander', reason: 'Дуэль фиксирует цель на месте под точный Sun Strike из любой точки карты.' }
    ],
    counters: {
      morphling: 'Spirit Vessel + Cold Snap + EMP не дают Морфу спокойно перекачиваться и оставляют без маны.',
      puck: 'Cold Snap срывает касты и наказывает сразу после выхода Пака из Phase Shift.'
    },
    counteredBy: ['storm_spirit', 'phantom_assassin', 'nevermore']
  },
  {
    id: 'ember_spirit', name: 'Ember Spirit', alias: ['ember', 'эмбер', 'ксин'],
    roles: ['pos2'], attr: 'AGI', tier: 'S', winrate: 51.7, pickrate: 11.4, tempo: 'early',
    stages: { early: 78, mid: 90, late: 79 },
    spike: '15:00 — Phase Boots + Mage Slayer + Maelstrom',
    whyPick: [
      'Агрессивный темп с 6-го уровня: быстрые смещения на сайд-лайны через Fire Remnant.',
      'Sleight of Fist позволяет безопасно наносить урон с дистанции и сбивать Blink Dagger.',
      'Mage Slayer в сочетании с Flame Guard сильно снижает входящий магический прокаст.'
    ],
    items: {
      start: ['Tango', 'Quelling Blade', 'Circlet', 'Faerie Fire', '3x Iron Branch'],
      core: ['Bottle', 'Phase Boots', 'Mage Slayer', 'Maelstrom'],
      late: ['Shiva\'s Guard', 'Black King Bar', 'Gleipnir', 'Aghanim\'s Scepter']
    },
    synergies: [
      { hero: 'Earthshaker', reason: 'Мобильная связка влетает в центр драки и быстро сносит тонких саппортов.' },
      { hero: 'Crystal Maiden', reason: 'Мана-аура и Frostbite обеспечивают стабильные ранние ганги.' }
    ],
    counters: {
      sniper: 'Мгновенно преодолевает дистанцию через Fire Remnant и навязывает ближний бой.',
      crystal_maiden: 'Flame Guard впитывает магический урон CM, а фисты срывают её позиционку.'
    },
    counteredBy: ['nevermore', 'puck', 'faceless_void', 'legion_commander']
  },
  {
    id: 'sniper', name: 'Sniper', alias: ['снайпер', 'дед', 'кардель'],
    roles: ['pos2', 'pos1'], attr: 'AGI', tier: 'A', winrate: 51.3, pickrate: 17.6, tempo: 'late',
    stages: { early: 70, mid: 76, late: 92 },
    spike: '16:00 — Power Treads + Dragon Lance + Maelstrom',
    whyPick: [
      'Shrapnel контролирует центр линии, замедляет врага и даёт обзор в тумане войны.',
      'Максимальная дальность атаки (Take Aim) делает Снайпера главным турельным кором при обороне хайграунда.',
      'Если во вражеском пике мало мобильных прыгунов, Снайпер выигрывает затяжные драки за счёт позиционки.'
    ],
    items: {
      start: ['Tango', '2x Slippers of Agility', 'Faerie Fire', '3x Iron Branch'],
      core: ['Power Treads', 'Dragon Lance', 'Maelstrom', 'Hurricane Pike'],
      late: ['Mjollnir', 'Black King Bar', 'Daedalus', 'Satanic']
    },
    synergies: [
      { hero: 'Axe', reason: 'Акс принимает фокус в Berserker\'s Call, давая Снайперу безнаказанно стрелять.' },
      { hero: 'Tidehunter', reason: 'Плотность и Ravage не подпускают вражеских милишников к позиции Снайпера.' }
    ],
    counters: {
      sven: 'Катит Свена с огромного расстояния, замедляя Shrapnel и отталкивая Hurricane Pike.',
      axe: 'Сбивает Blink Dagger через Shrapnel на подходе и расстреливает с безопасной дистанции.'
    },
    counteredBy: ['storm_spirit', 'phantom_assassin', 'mars', 'morphling', 'ember_spirit']
  },
  {
    id: 'axe', name: 'Axe', alias: ['акс'],
    roles: ['pos3'], attr: 'STR', tier: 'S+', winrate: 53.6, pickrate: 16.9, tempo: 'early',
    stages: { early: 84, mid: 90, late: 76 },
    spike: '14:00 — Phase Boots + Blink Dagger + Blade Mail',
    whyPick: [
      'Berserker\'s Call — массовый контроль сквозь невосприимчивость к эффектам с коротким кулдауном.',
      'Комбинация Blink + Call + Blade Mail наказывает ловкачей с высоким физ-уроном (PA, Juggernaut).',
      'Culling Blade наносит чистый урон, пробивает Shallow Grave / False Promise и даёт стаки брони.'
    ],
    items: {
      start: ['Tango', 'Ring of Protection', 'Quelling Blade', '2x Iron Branch', 'Faerie Fire'],
      core: ['Phase Boots', 'Blink Dagger', 'Blade Mail', 'Black King Bar'],
      late: ['Aghanim\'s Shard', 'Shiva\'s Guard', 'Aghanim\'s Scepter', 'Overwhelming Blink']
    },
    synergies: [
      { hero: 'Sniper', reason: 'Пока враги вынуждены бить Акса в Агре, Снайпер свободно расстреливает их с дистанции.' },
      { hero: 'Invoker', reason: 'Агр на 2–3 цели открывает окно для гарантированного Sun Strike и Chaos Meteor.' }
    ],
    counters: {
      phantom_assassin: 'Принудительные атаки по Аксу с Blade Mail возвращают PA её же критический урон.',
      juggernaut: 'Berserker\'s Call контролирует Джаггернаута даже во время действия Blade Fury.'
    },
    counteredBy: ['sniper', 'jakiro', 'hoodwink']
  },
  {
    id: 'mars', name: 'Mars', alias: ['марс'],
    roles: ['pos3'], attr: 'STR', tier: 'S', winrate: 50.8, pickrate: 12.6, tempo: 'early',
    stages: { early: 79, mid: 88, late: 82 },
    spike: '18:00 — Phase Boots + Blink Dagger + Black King Bar',
    whyPick: [
      'Arena of Blood изолирует цели и блокирует вражеские атаки дальнего боя, летящие через стену.',
      'Spear of Mars + God\'s Rebuke обеспечивают сильный урон по линии и надёжное оглушение.',
      'Bulwark пассивно снижает входящий физический урон спереди и с боков.'
    ],
    items: {
      start: ['Tango', 'Quelling Blade', 'Gauntlets of Strength', 'Magic Stick', 'Iron Branch'],
      core: ['Phase Boots', 'Blink Dagger', 'Black King Bar', 'Eul\'s Scepter'],
      late: ['Refresher Orb', 'Shiva\'s Guard', 'Aghanim\'s Shard', 'Overwhelming Blink']
    },
    synergies: [
      { hero: 'Nevermore', reason: 'Арена закрывает противников внутри радиуса ультимейта SF.' },
      { hero: 'Jakiro', reason: 'Стены Арены зажимают врагов вдоль линии огня Macropyre.' }
    ],
    counters: {
      sniper: 'Стены Арены блокируют выстрелы Снайпера извне и запирают его внутри при влёте.',
      hoodwink: 'Быстро стирает тонкого героя за прокаст Spear + Rebuke после инициации с Blink.'
    },
    counteredBy: ['juggernaut', 'lion', 'rubick']
  },
  {
    id: 'legion_commander', name: 'Legion Commander', alias: ['lc', 'лц', 'легионка', 'легион'],
    roles: ['pos3'], attr: 'STR', tier: 'S', winrate: 52.1, pickrate: 15.2, tempo: 'early',
    stages: { early: 75, mid: 88, late: 84 },
    spike: '14:00 — Phase Boots + Blade Mail + Blink Dagger',
    whyPick: [
      'Duel — надёжный точечный контроль сквозь Debuff Immunity против самых подвижных коров.',
      'Press The Attack накладывает сильное развеивание (Strong Dispel), снимая станы с союзников.',
      'Победы в дуэлях стабильно разгоняют физический урон LC к поздней стадии игры.'
    ],
    items: {
      start: ['Tango', 'Quelling Blade', 'Gauntlets of Strength', 'Magic Stick', 'Iron Branch'],
      core: ['Phase Boots', 'Blade Mail', 'Blink Dagger', 'Black King Bar'],
      late: ['Aghanim\'s Shard', 'Aghanim\'s Scepter', 'Nullifier', 'Assault Cuirass']
    },
    synergies: [
      { hero: 'Invoker', reason: 'Каждая Дуэль подкрепляется глобальным Sun Strike с другого конца карты.' },
      { hero: 'Ancient Apparition', reason: 'Ice Blast под Дуэлью отключает лечение и добивает цель.' }
    ],
    counters: {
      puck: 'Мгновенная Дуэль после прыжка не оставляет Паку шанса нажать Phase Shift или Orb.',
      storm_spirit: 'Ловит Шторма после влёта и выключает его на несколько секунд под Blade Mail.',
      ember_spirit: 'Не позволяет Эмберу улететь на Fire Remnant, фиксируя его в фокусе команды.'
    },
    counteredBy: ['tidehunter', 'rubick', 'crystal_maiden']
  },
  {
    id: 'tidehunter', name: 'Tidehunter', alias: ['tide', 'тайд', 'тайдхантер', 'арбуз'],
    roles: ['pos3'], attr: 'STR', tier: 'A', winrate: 51.5, pickrate: 9.4, tempo: 'early',
    stages: { early: 78, mid: 86, late: 80 },
    spike: '17:00 — Arcane Boots + Vladmir\'s Offering + Blink Dagger',
    whyPick: [
      'Kraken Shell автоматически накладывает сильное развеивание при получении порога урона.',
      'Ravage задаёт огромный радиус контроля при заходах на Рошана и осаде вышек.',
      'Anchor Smash снижает базовый урон вражеского керри на линии, усложняя ему ластхит.'
    ],
    items: {
      start: ['Tango', 'Quelling Blade', 'Circlet', 'Ring of Protection', 'Iron Branch'],
      core: ['Arcane Boots', 'Vladmir\'s Offering', 'Blink Dagger', 'Pipe of Insight'],
      late: ['Aghanim\'s Shard', 'Refresher Orb', 'Shiva\'s Guard', 'Lotus Orb']
    },
    synergies: [
      { hero: 'Sniper', reason: 'Создаёт плотную первую линию и сбивает влёты массовым Ravage.' },
      { hero: 'Faceless Void', reason: 'Последовательный Ravage + Chronosphere не оставляет врагам окна на кнопки.' }
    ],
    counters: {
      faceless_void: 'Kraken Shell может сбросить серию башей, а Anchor Smash режет базовый урон Войда.',
      legion_commander: 'Высокая плотность и снижение физ-урона делают Тайда невыгодной целью для Дуэли.'
    },
    counteredBy: ['rubick', 'jakiro', 'hoodwink']
  },
  {
    id: 'earthshaker', name: 'Earthshaker', alias: ['es', 'шейкер', 'шэйкер'],
    roles: ['pos4', 'pos3'], attr: 'STR', tier: 'S', winrate: 51.8, pickrate: 16.0, tempo: 'early',
    stages: { early: 72, mid: 90, late: 86 },
    spike: '16:00 — Arcane Boots + Blink Dagger + Aghanim\'s Shard',
    whyPick: [
      'Fissure отрезает пути отступления с огромной дистанции, ломая позиционку врага.',
      'Цепь станов (Echo Slam -> Enchant Totem -> Fissure) долго удерживает ключевую цель на месте.',
      'Aghanim\'s Shard позволяет безопасно запускать волну Aftershock вдоль линии Fissure.'
    ],
    items: {
      start: ['Tango', '2x Clarity', 'Blood Grenade', 'Wind Lace', '2x Iron Branch'],
      core: ['Arcane Boots', 'Blink Dagger', 'Aghanim\'s Shard', 'Force Staff'],
      late: ['Aghanim\'s Scepter', 'Octarine Core', 'Kaya & Sange', 'Refresher Orb']
    },
    synergies: [
      { hero: 'Morphling', reason: 'Комбинация с контролем; также Morph может скопировать базовые скиллы Шейкера.' },
      { hero: 'Ember Spirit', reason: 'Вместе навязывают агрессивные ганги по всем линиям уже с 6-го уровня.' }
    ],
    counters: {
      phantom_assassin: 'Серия мгновенных оглушений позволяет поймать PA до нажатия Black King Bar.',
      ember_spirit: 'Echo Slam срабатывает мгновенно без анимации замаха, ловя Эмбера при появлении.'
    },
    counteredBy: ['sven', 'rubick', 'hoodwink']
  },
  {
    id: 'rubick', name: 'Rubick', alias: ['рубик', 'рубен'],
    roles: ['pos4'], attr: 'INT', tier: 'A', winrate: 50.2, pickrate: 17.1, tempo: 'early',
    stages: { early: 74, mid: 86, late: 88 },
    spike: '16:00 — Arcane Boots + Aether Lens + Blink Dagger',
    whyPick: [
      'Spell Steal наказывает за сильные ультимейты врага (Ravage, Arena, Macropyre), возвращая их противнику.',
      'Telekinesis даёт мгновенное поднятие без задержки каста против мобильных героев.',
      'Пассивка Arcane Supremacy усиливает дальность и урон всех украденных заклинаний.'
    ],
    items: {
      start: ['Tango', 'Sentry Ward', 'Magic Stick', 'Blood Grenade', '2x Iron Branch', 'Clarity'],
      core: ['Arcane Boots', 'Aether Lens', 'Blink Dagger', 'Force Staff'],
      late: ['Aghanim\'s Shard', 'Aghanim\'s Scepter', 'Glimmer Cape', 'Octarine Core']
    },
    synergies: [
      { hero: 'Juggernaut', reason: 'Поднимает и отбрасывает цель телекинезом прямо в радиус Blade Fury.' },
      { hero: 'Shadow Fiend', reason: 'Переставляет врага под точное попадание двух-трёх Shadowraze.' }
    ],
    counters: {
      tidehunter: 'После Ravage Тайду сложно мгновенно скрыть ульт другим скиллом от Spell Steal.',
      mars: 'Украденная Arena of Blood или Spear с бонусом к дальности ломают строй врага.',
      jakiro: 'Мгновенный каст украденного Ice Path без долгой анимации — мощный контроль.',
      legion_commander: 'Крадёт Press The Attack для развеивания союзников или перехватывает Дуэль.'
    },
    counteredBy: ['storm_spirit', 'phantom_assassin', 'faceless_void']
  },
  {
    id: 'hoodwink', name: 'Hoodwink', alias: ['белка', 'худвинк'],
    roles: ['pos4'], attr: 'AGI', tier: 'S', winrate: 52.0, pickrate: 14.3, tempo: 'early',
    stages: { early: 84, mid: 82, late: 76 },
    spike: '16:00 — Arcane Boots + Rod of Atos + Aghanim\'s Shard',
    whyPick: [
      'Sharpshooter накладывает Break на поражённую цель, отключая ключевые пассивки PA, Axe и Tidehunter.',
      'Связка Acorn Shot + Bushwhack даёт надёжный стан и большой магический урон с дальней дистанции.',
      'Scurry позволяет быстро уходить через деревья и безопасно держать обзор в глубоком тылу.'
    ],
    items: {
      start: ['Tango', 'Blight Stone', 'Blood Grenade', '2x Iron Branch', 'Clarity'],
      core: ['Arcane Boots', 'Rod of Atos', 'Aghanim\'s Shard', 'Force Staff'],
      late: ['Gleipnir', 'Aether Lens', 'Aghanim\'s Scepter', 'Scythe of Vyse']
    },
    synergies: [
      { hero: 'Mars', reason: 'Дерево от Acorn Shot и стены Арены дают идеальный сетап под двойное оглушение.' },
      { hero: 'Axe', reason: 'Добивает плотных героев в Berserker\'s Call высоким магическим уроном с ульты.' }
    ],
    counters: {
      phantom_assassin: 'Sharpshooter накладывает Break, отключая Blur и Coup de Grace.',
      tidehunter: 'Break от ультимейта отключает Kraken Shell — Тайд теряет авто-развеивание станов.',
      sven: 'Катит Свена с дальней дистанции через Rod of Atos и связку Bushwhack.',
      axe: 'Отключает Counter Helix через Break и наносит урон сквозь высокую броню.'
    },
    counteredBy: ['mars', 'storm_spirit', 'phantom_assassin']
  },
  {
    id: 'crystal_maiden', name: 'Crystal Maiden', alias: ['cm', 'цм', 'цмка', 'кристалка'],
    roles: ['pos5'], attr: 'INT', tier: 'S', winrate: 52.5, pickrate: 15.6, tempo: 'early',
    stages: { early: 88, mid: 78, late: 70 },
    spike: '15:00 — Tranquil Boots + Glimmer Cape + Aghanim\'s Shard',
    whyPick: [
      'Arcane Aura обеспечивает союзникам ману с первых минут, усиливая давление на всех линиях.',
      'Crystal Nova + Frostbite на 2-м уровне создают один из самых агрессивных стартов для керри.',
      'Aghanim\'s Shard (Crystal Clone) добавляет мобильность и помогает безопасно раскастоваться.'
    ],
    items: {
      start: ['Tango', '2x Mango', 'Blood Grenade', 'Sentry Ward', 'Magic Stick', 'Iron Branch'],
      core: ['Tranquil Boots', 'Glimmer Cape', 'Aghanim\'s Shard', 'Force Staff'],
      late: ['Black King Bar', 'Blink Dagger', 'Aghanim\'s Scepter', 'Aeon Disk']
    },
    synergies: [
      { hero: 'Juggernaut', reason: 'Frostbite + Blade Fury — классическая связка для убийств с первых волн крипов.' },
      { hero: 'Storm Spirit', reason: 'Пассивный манареген напрямую ускоряет темп и фарм Шторма.' }
    ],
    counters: {
      faceless_void: 'Frostbite накладывает рут и запрещает применение Time Walk до покупки BKB/Manta.',
      legion_commander: 'Снижает скорость атаки в Дуэли через Nova/ульт и сейвит союзника Glimmer Cape.'
    },
    counteredBy: ['juggernaut', 'ember_spirit', 'phantom_assassin']
  },
  {
    id: 'lion', name: 'Lion', alias: ['лион', 'лёня'],
    roles: ['pos5', 'pos4'], attr: 'INT', tier: 'S', winrate: 51.4, pickrate: 20.1, tempo: 'early',
    stages: { early: 76, mid: 88, late: 80 },
    spike: '16:00 — Tranquil Boots + Blink Dagger + Aghanim\'s Shard',
    whyPick: [
      'Hex срабатывает мгновенно (нулевая задержка каста), прерывая блинки и эскейпы.',
      'Комбинация Earth Spike + Hex даёт длительную цепочку контроля в одну цель.',
      'Finger of Death даёт высокий взрывной урон и накапливает бонусный урон за киллы.'
    ],
    items: {
      start: ['Tango', 'Sentry Ward', 'Magic Stick', 'Blood Grenade', '2x Iron Branch', 'Clarity'],
      core: ['Tranquil Boots', 'Blink Dagger', 'Aghanim\'s Shard', 'Glimmer Cape'],
      late: ['Aether Lens', 'Force Staff', 'Aghanim\'s Scepter', 'Aeon Disk']
    },
    synergies: [
      { hero: 'Juggernaut', reason: 'Два контроля подряд удерживают врага под весь урон Blade Fury.' },
      { hero: 'Shadow Fiend', reason: 'Фиксирует цель на месте под попадание всех трёх Shadowraze.' }
    ],
    counters: {
      morphling: 'Мгновенный Hex не позволяет Морфу нажать Attribute Shift или уйти на Waveform.',
      storm_spirit: 'Хекс на прекасте моментально останавливает Шторма сразу после прилёта.',
      puck: 'Нулевая задержка Hex ловит Пака быстрее, чем он успевает прожать Phase Shift.',
      phantom_assassin: 'Контролирует PA магией сквозь уклонение и выжигает ману Mana Drain.'
    },
    counteredBy: ['juggernaut', 'sniper', 'rubick']
  },
  {
    id: 'jakiro', name: 'Jakiro', alias: ['джакиро', 'тхд', 'дракон'],
    roles: ['pos5'], attr: 'INT', tier: 'S', winrate: 53.2, pickrate: 12.1, tempo: 'early',
    stages: { early: 90, mid: 84, late: 74 },
    spike: '16:00 — Arcane Boots + Glimmer Cape',
    whyPick: [
      'Доминирует на линии благодаря Dual Breath и бесплатному харассу с Liquid Fire.',
      'Liquid Fire замедляет скорость атаки вражеских коров и ускоряет снос вышек.',
      'Ice Path + Macropyre отлично перекрывают узкие проходы при защите и штурме хайграунда.'
    ],
    items: {
      start: ['Tango', 'Blood Grenade', '2x Mango', 'Sentry Ward', 'Magic Stick', 'Iron Branch'],
      core: ['Arcane Boots', 'Glimmer Cape', 'Force Staff', 'Eul\'s Scepter'],
      late: ['Aether Lens', 'Aghanim\'s Shard', 'Aghanim\'s Scepter', 'Octarine Core']
    },
    synergies: [
      { hero: 'Faceless Void', reason: 'Macropyre + Ice Path в Хроносферу выжигают всю пойманную группу врагов.' },
      { hero: 'Mars', reason: 'Стены Арены удерживают противников ровно на горящей дорожке Macropyre.' }
    ],
    counters: {
      axe: 'Постоянный периодический урон сбивает Blink Dagger, а Liquid Fire режет скорость атаки.',
      tidehunter: 'Плотный магический урон пробивает Тайда независимо от его физической брони.',
      sven: 'Сильно замедляет передвижение и атаку Свена, мешая ему реализовать ультимейт.'
    },
    counteredBy: ['rubick', 'juggernaut', 'phantom_assassin']
  },
  {
    id: 'ancient_apparition', name: 'Ancient Apparition', alias: ['aa', 'аа', 'аппарат'],
    roles: ['pos5'], attr: 'INT', tier: 'A', winrate: 51.9, pickrate: 9.8, tempo: 'late',
    stages: { early: 68, mid: 82, late: 90 },
    spike: '16:00 — Arcane Boots + Force Staff + Aghanim\'s Shard',
    whyPick: [
      'Ice Blast полностью запрещает любое лечение и регенерацию HP на время действия дебаффа.',
      'Порог мгновенной смерти от ультимейта эффективно уничтожает жирных танков.',
      'Глобальная дальность ультимейта позволяет вносить вклад в драки на другом краю карты.'
    ],
    items: {
      start: ['Tango', '2x Clarity', 'Blood Grenade', 'Sentry Ward', 'Magic Stick', '2x Iron Branch'],
      core: ['Arcane Boots', 'Force Staff', 'Aghanim\'s Shard', 'Glimmer Cape'],
      late: ['Eul\'s Scepter', 'Aghanim\'s Scepter', 'Octarine Core', 'Aeon Disk']
    },
    synergies: [
      { hero: 'Legion Commander', reason: 'Ice Blast под Дуэлью отключает любой вампиризм и отхил врага.' },
      { hero: 'Faceless Void', reason: 'Точный ультимейт в Хроносферу выключает Satanic и сейв-хилы саппортов.' }
    ],
    counters: {
      morphling: 'Жёсткий контрпик: под Ice Blast перекачка в силу не даёт лечения и оставляет Морфа с низким % HP.',
      sven: 'Полностью отключает отжор с Satanic, резко снижая выживаемость Свена в драке.'
    },
    counteredBy: ['storm_spirit', 'phantom_assassin', 'ember_spirit']
  }
];

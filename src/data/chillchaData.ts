export type DrinkId =
  | 'classic-chill'
  | 'peach-please'
  | 'berry-blast'
  | 'mango-masti'
  | 'lemon-zing'
  | 'choco-chai';

export type DrinkCategory = 'chai' | 'iced-tea';

export interface FlavourMeter {
  label: string;
  level: 1 | 2 | 3 | 4 | 5;
  descriptor: string;
}

export interface Drink {
  id: DrinkId;
  name: string;
  subtitle: string;
  category: DrinkCategory;
  categoryLabel: string;
  personality: string;
  shortDescription: string;
  story: string;
  flavourProfile: string;
  ingredientsSummary: string;
  ingredients: string[];
  image: string;
  imageAlt: string;
  servingTip: string;
  idealMoment: string;
  pairingMood: string;
  quizTagline: string;
  quizMatchCopy: string;
  meters: FlavourMeter[];
  accentBarClass: string;
  buttonClass: string;
  meterFillClass: string;
  fallbackGradientClass: string;
}

export interface QuizOption {
  key: string;
  label: string;
  weights: Partial<Record<DrinkId, number>>;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

export interface BrandValue {
  index: string;
  title: string;
  description: string;
  surfaceClass: string;
  textClass: string;
  mutedTextClass: string;
  accentType: 'anise' | 'peach' | 'berries' | 'mint';
}

export interface CommunityPost {
  id: string;
  variant: 'photo' | 'quote' | 'poster';
  handle: string;
  location: string;
  caption: string;
  hashtags: string;
  image?: string;
  imageAlt: string;
  featuredDrinkId: DrinkId;
  quoteHeadline?: string;
  quoteSubline?: string;
  surfaceClass?: string;
}

export const MEDIA = {
  heroLineup: '/src/assets/images/hero_chillcha_lineup_1797389654606.jpg',
  cafeFriends: '/src/assets/images/cafe_friends_hangout_1797389657563.jpg',
  summerRooftop: '/src/assets/images/summer_rooftop_chill_1797389658043.jpg',
} as const;

export const DRINKS: Drink[] = [
  {
    id: 'classic-chill',
    name: 'CLASSIC CHILL',
    subtitle: 'Classic iced milk tea',
    category: 'chai',
    categoryLabel: 'Chai & Creamy',
    personality: 'Comforting and familiar',
    shortDescription:
      'Slow-brewed Assam tea swirled with velvety chilled milk, toasted cinnamon, and soft green cardamom.',
    story:
      'Inspired by the unmistakable warmth of your favourite neighbourhood chai stall, cooled down for bright afternoons. Classic Chill balances bold malty black tea with smooth dairy ribbons and fragrant whole spices so every sip feels instantly like home.',
    flavourProfile: 'Creamy, lightly spiced, smooth malty finish',
    ingredientsSummary: 'Assam black tea, chilled milk, cardamom, cinnamon, cane sugar',
    ingredients: [
      'Brewed Assam black tea',
      'Chilled creamy milk',
      'Crushed green cardamom',
      'Ceylon cinnamon & whole star anise infusion',
      'Light raw cane sugar',
      'Crystal ice',
    ],
    image: '/src/assets/images/drink_classic_chill.jpg',
    imageAlt: 'Tall clear glass of Classic Chill iced milk chai tea with swirling milk ribbons, ice cubes, cinnamon sticks, and star anise on a warm cream backdrop',
    servingTip: 'Pour gently over tall clear ice cubes and give it one slow swirl before the first sip.',
    idealMoment: 'Mid-morning lecture breaks, rainy-window playlists, and unhurried café catch-ups.',
    pairingMood: 'Buttery biscuits, warm toast, or an open sketchbook.',
    quizTagline: 'Timeless warmth, served ice-cold.',
    quizMatchCopy:
      'You love flavours with heart and character—no gimmicks needed. Classic Chill pairs nostalgic Assam chai notes with a velvety chilled finish that matches your grounded, easy-going energy.',
    meters: [
      { label: 'Sweetness', level: 3, descriptor: 'Balanced' },
      { label: 'Creaminess', level: 5, descriptor: 'Velvety' },
      { label: 'Spice', level: 4, descriptor: 'Warm & aromatic' },
      { label: 'Zing', level: 1, descriptor: 'Mellow' },
    ],
    accentBarClass: 'bg-tea',
    buttonClass: 'bg-tea text-cream hover:bg-tea-dark',
    meterFillClass: 'bg-tea',
    fallbackGradientClass: 'from-cream-deep via-cream-soft to-peach/30',
  },
  {
    id: 'peach-please',
    name: 'PEACH PLEASE',
    subtitle: 'Peach iced tea',
    category: 'iced-tea',
    categoryLabel: 'Fruity & Crisp',
    personality: 'Sweet and refreshing',
    shortDescription:
      'Sun-kissed orchard peach layered over crisp amber brewed tea with a cool flutter of garden mint.',
    story:
      'Bright, juicy, and effortlessly easy to love. Peach Please brings together delicate light-steeped black tea and lush ripe peach flavour for an iced pour that tastes like golden-hour sunlight in a tall glass.',
    flavourProfile: 'Juicy peach, smooth amber tea, delicate floral finish',
    ingredientsSummary: 'Light-brewed black tea, ripe peach infusion, fresh mint, cane sugar',
    ingredients: [
      'Cold-steeped amber black tea',
      'Juicy orchard peach flavour & puree',
      'Hint of white peach aroma',
      'Fresh garden mint sprig',
      'Touch of cane sugar & lemon drop',
      'Filtered chilled water',
    ],
    image: '/src/assets/images/drink_peach_please.jpg',
    imageAlt: 'Tall clear glass of Peach Please amber iced tea filled with ice cubes, fresh sliced peaches, and a mint sprig on a warm cream backdrop',
    servingTip: 'Serve ice-cold with a thin slice of fresh peach and a lightly slapped sprig of mint.',
    idealMoment: 'Sunny campus walks, patio lunches, and Friday afternoon freedom.',
    pairingMood: 'Feel-good indie pop, sunglasses, and breezy rooftop chats.',
    quizTagline: 'Effortlessly sweet, eternally sunny.',
    quizMatchCopy:
      'You bring warm, upbeat energy to every table you sit at. Peach Please matches your bright outlook with smooth amber tea and juicy orchard peach that keeps every moment light and refreshing.',
    meters: [
      { label: 'Sweetness', level: 4, descriptor: 'Juicy-sweet' },
      { label: 'Creaminess', level: 1, descriptor: 'Crisp & clear' },
      { label: 'Spice', level: 1, descriptor: 'None' },
      { label: 'Zing', level: 2, descriptor: 'Soft lift' },
    ],
    accentBarClass: 'bg-peach',
    buttonClass: 'bg-peach text-charcoal hover:bg-peach-deep',
    meterFillClass: 'bg-peach-deep',
    fallbackGradientClass: 'from-peach/35 via-cream-soft to-cream-deep',
  },
  {
    id: 'berry-blast',
    name: 'BERRY BLAST',
    subtitle: 'Mixed berry iced tea',
    category: 'iced-tea',
    categoryLabel: 'Fruity & Crisp',
    personality: 'Bold and playful',
    shortDescription:
      'Ruby-bright raspberry, strawberry, and blueberry swirled into chilled tea with a playful tangy snap.',
    story:
      'Made to stand out in every hand and every snapshot. Berry Blast blends crushed berry sweetness with a lively tart hibiscus-tea finish—colourful, vibrant, and never afraid to be the main character.',
    flavourProfile: 'Vibrant mixed berries, playful tartness, crisp ruby finish',
    ingredientsSummary: 'Iced tea, hibiscus, raspberry, strawberry, blueberry, cane sugar',
    ingredients: [
      'Light-brewed black tea & hibiscus petals',
      'Raspberry, strawberry & blueberry infusion',
      'Splash of tangy citrus juice',
      'Light cane sugar',
      'Fresh mint leaf garnish',
      'Chilled filtered water',
    ],
    image: '/src/assets/images/drink_berry_blast.jpg',
    imageAlt: 'Tall clear glass of Berry Blast ruby-pink mixed berry iced tea with ice cubes, fresh raspberries, strawberries, and blueberries on a warm cream backdrop',
    servingTip: 'Best over plenty of cracked ice so the ruby berry hue catches the daylight.',
    idealMoment: 'Spontaneous evening hangouts, weekend markets, and creative brainstorming.',
    pairingMood: 'Upbeat throwbacks, disposable cameras, and colourful playlists.',
    quizTagline: 'Bright colour, bold personality.',
    quizMatchCopy:
      'You are the friend who turns an ordinary Tuesday into a memorable hangout. Berry Blast matches your playful spark with vibrant ruby berry flavours and a lively sweet-tart kick.',
    meters: [
      { label: 'Sweetness', level: 3, descriptor: 'Sweet-tart' },
      { label: 'Creaminess', level: 1, descriptor: 'Crisp & clear' },
      { label: 'Spice', level: 1, descriptor: 'None' },
      { label: 'Zing', level: 4, descriptor: 'Bright & tangy' },
    ],
    accentBarClass: 'bg-berry',
    buttonClass: 'bg-berry text-charcoal hover:bg-berry-deep',
    meterFillClass: 'bg-berry-deep',
    fallbackGradientClass: 'from-berry/35 via-cream-soft to-peach/20',
  },
  {
    id: 'mango-masti',
    name: 'MANGO MASTI',
    subtitle: 'Mango tea cooler',
    category: 'iced-tea',
    categoryLabel: 'Fruity & Crisp',
    personality: 'Tropical and energetic',
    shortDescription:
      'Lush golden mango layered beneath crisp brewed iced tea for a burst of tropical summer joy.',
    story:
      'Every summer deserves a signature pour. Mango Masti celebrates juicy, sun-ripened mango paired with refreshing amber tea—delivering vibrant tropical richness balanced by a clean, thirst-quenching finish.',
    flavourProfile: 'Lush ripe mango, crisp iced tea, sunlit tropical finish',
    ingredientsSummary: 'Brewed iced tea, golden mango puree, touch of lime, cane sugar',
    ingredients: [
      'Crisp brewed golden black tea',
      'Ripe Alphonso-style mango puree',
      'Bright squeeze of fresh lime',
      'Hint of cane sugar',
      'Tiny mint sprig finish',
      'Chilled water & ice',
    ],
    image: '/src/assets/images/drink_mango_masti.jpg',
    imageAlt: 'Tall clear glass of Mango Masti golden mango iced tea cooler with layered mango puree, amber tea, ice cubes, and fresh mango cubes on a warm cream backdrop',
    servingTip: 'Stir gently from the bottom up to wake up the golden mango ribbon through the iced tea.',
    idealMoment: 'Peak summer afternoons, road trips, and post-class campus hangs.',
    pairingMood: 'High-energy beats, sunlit balconies, and long weekends.',
    quizTagline: 'Pure summer energy in a glass.',
    quizMatchCopy:
      'You thrive on colour, movement, and big summer-break energy. Mango Masti brings together lush golden mango and crisp brewed tea to keep pace with your bold, energetic vibe.',
    meters: [
      { label: 'Sweetness', level: 4, descriptor: 'Lush & sunny' },
      { label: 'Creaminess', level: 2, descriptor: 'Silky nectar' },
      { label: 'Spice', level: 1, descriptor: 'None' },
      { label: 'Zing', level: 3, descriptor: 'Tropical lift' },
    ],
    accentBarClass: 'bg-mango',
    buttonClass: 'bg-mango text-charcoal hover:bg-mango-deep',
    meterFillClass: 'bg-mango-deep',
    fallbackGradientClass: 'from-mango/35 via-cream-soft to-peach/25',
  },
  {
    id: 'lemon-zing',
    name: 'LEMON ZING',
    subtitle: 'Lemon and mint iced tea',
    category: 'iced-tea',
    categoryLabel: 'Fruity & Crisp',
    personality: 'Fresh and vibrant',
    shortDescription:
      'Zesty pressed lemon wheels and cool crushed mint steeped into crystal-clear, ultra-crisp iced tea.',
    story:
      'When the day feels loud or warm, Lemon Zing hits refresh. Bright citrus oils and cooling garden mint dance over clean brewed tea for our lightest, crispest, most invigorating sip.',
    flavourProfile: 'Zesty lemon, cool crushed mint, snappy clean finish',
    ingredientsSummary: 'Crisp brewed tea, fresh lemon juice, crushed mint leaves, light cane sugar',
    ingredients: [
      'Light-steeped black & green tea blend',
      'Freshly pressed yellow lemon juice',
      'Muddled garden mint leaves',
      'Whisper of cane sugar',
      'Fresh lemon wheel garnish',
      'Plenty of chilled ice',
    ],
    image: '/src/assets/images/drink_lemon_zing.jpg',
    imageAlt: 'Tall clear glass of Lemon Zing lemon and mint iced tea with ice cubes, bright lemon slices, and fresh green mint leaves on a warm cream backdrop',
    servingTip: 'Pack the glass high with ice and press a fresh lemon slice against the rim.',
    idealMoment: 'Afternoon resets, sunlit desks, and brisk evening strolls.',
    pairingMood: 'Crisp acoustic tracks, open windows, and a fresh to-do list.',
    quizTagline: 'Sharp, breezy, and instantly refreshing.',
    quizMatchCopy:
      'You keep things fresh, clear-headed, and effortlessly cool. Lemon Zing hits right on cue with zesty lemon brightness and crisp crushed mint for an instant vibe reset.',
    meters: [
      { label: 'Sweetness', level: 2, descriptor: 'Lightly sweet' },
      { label: 'Creaminess', level: 1, descriptor: 'Ultra-crisp' },
      { label: 'Spice', level: 1, descriptor: 'None' },
      { label: 'Zing', level: 5, descriptor: 'Maximum zest' },
    ],
    accentBarClass: 'bg-matcha',
    buttonClass: 'bg-matcha text-charcoal hover:bg-matcha-deep',
    meterFillClass: 'bg-matcha-deep',
    fallbackGradientClass: 'from-matcha/35 via-cream-soft to-cream-deep',
  },
  {
    id: 'choco-chai',
    name: 'CHOCO CHAI',
    subtitle: 'Chocolate-inspired chai',
    category: 'chai',
    categoryLabel: 'Chai & Creamy',
    personality: 'Rich and comforting',
    shortDescription:
      'Silky dark cocoa folded into aromatic spiced milk chai, crowned with frothy cream and a cocoa dust.',
    story:
      'Where cosy chai tradition meets late-night dessert energy. Choco Chai pairs velvety roasted cocoa with fragrant cinnamon, cardamom, and chilled Assam milk tea for an indulgent, unforgettable pour.',
    flavourProfile: 'Rich roasted cocoa, warm chai spice, velvety chilled finish',
    ingredientsSummary: 'Spiced Assam tea, dark cocoa, chilled milk, cinnamon, vanilla note, cane sugar',
    ingredients: [
      'Brewed Assam black tea',
      'Rich roasted dark cocoa',
      'Chilled creamy milk',
      'Warm cinnamon & cardamom infusion',
      'Soft vanilla note & cane sugar',
      'Cocoa dusting & chocolate curls',
    ],
    image: '/src/assets/images/drink_choco_chai.jpg',
    imageAlt: 'Tall clear glass of Choco Chai iced chocolate spiced chai with dark cocoa swirls, frothy cocoa-dusted top, and chocolate curls on a warm cream backdrop',
    servingTip: 'Serve chilled with a generous swirl of ice and a light dusting of cocoa on top.',
    idealMoment: 'Late-night study sprints, movie nights, and cosy weekend treats.',
    pairingMood: 'Lo-fi beats, oversized hoodies, and warm conversation.',
    quizTagline: 'Indulgent cocoa meets cosy chai.',
    quizMatchCopy:
      'You appreciate the richer details and never say no to a well-earned treat. Choco Chai blends velvety dark cocoa with comforting spiced chai for your ultimate slow-down companion.',
    meters: [
      { label: 'Sweetness', level: 4, descriptor: 'Richly sweet' },
      { label: 'Creaminess', level: 5, descriptor: 'Decadent' },
      { label: 'Spice', level: 3, descriptor: 'Soft cinnamon' },
      { label: 'Zing', level: 1, descriptor: 'Smooth & cosy' },
    ],
    accentBarClass: 'bg-charcoal',
    buttonClass: 'bg-charcoal text-cream hover:bg-tea',
    meterFillClass: 'bg-charcoal',
    fallbackGradientClass: 'from-tea/25 via-cream-deep to-cream-soft',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'flavour-style',
    prompt: 'Do you prefer sweet, tangy, or creamy flavours?',
    options: [
      {
        key: 'A',
        label: 'Sweet, juicy, and sun-ripened',
        weights: { 'peach-please': 3, 'mango-masti': 2, 'berry-blast': 1 },
      },
      {
        key: 'B',
        label: 'Tangy, crisp, and super zesty',
        weights: { 'lemon-zing': 3, 'berry-blast': 2, 'mango-masti': 1 },
      },
      {
        key: 'C',
        label: 'Creamy, smooth, and comforting',
        weights: { 'classic-chill': 3, 'choco-chai': 2 },
      },
      {
        key: 'D',
        label: 'Rich, velvety, and a little indulgent',
        weights: { 'choco-chai': 3, 'classic-chill': 2 },
      },
    ],
  },
  {
    id: 'base-preference',
    prompt: 'Are you a classic chai person or an iced tea person?',
    options: [
      {
        key: 'A',
        label: 'Classic chai person through and through',
        weights: { 'classic-chill': 4, 'choco-chai': 1 },
      },
      {
        key: 'B',
        label: 'Chai lover with a sweet, creative twist',
        weights: { 'choco-chai': 4, 'classic-chill': 1 },
      },
      {
        key: 'C',
        label: 'Light, crisp iced tea every single time',
        weights: { 'lemon-zing': 3, 'peach-please': 3 },
      },
      {
        key: 'D',
        label: 'Bold, fruity iced tea that pops with flavour',
        weights: { 'berry-blast': 3, 'mango-masti': 3 },
      },
    ],
  },
  {
    id: 'favourite-fruit',
    prompt: 'Pick your favourite fruit or signature note.',
    options: [
      {
        key: 'A',
        label: 'Ripe golden peach',
        weights: { 'peach-please': 4, 'mango-masti': 1 },
      },
      {
        key: 'B',
        label: 'Mixed raspberries & blueberries',
        weights: { 'berry-blast': 4, 'lemon-zing': 1 },
      },
      {
        key: 'C',
        label: 'Sweet summer mango',
        weights: { 'mango-masti': 4, 'peach-please': 1 },
      },
      {
        key: 'D',
        label: 'Fresh lemon & cool mint',
        weights: { 'lemon-zing': 4, 'berry-blast': 1 },
      },
      {
        key: 'E',
        label: 'Warm cardamom & cinnamon',
        weights: { 'classic-chill': 4, 'choco-chai': 1 },
      },
      {
        key: 'F',
        label: 'Dark roasted cocoa',
        weights: { 'choco-chai': 4, 'classic-chill': 1 },
      },
    ],
  },
  {
    id: 'mood-today',
    prompt: 'Describe your mood today.',
    options: [
      {
        key: 'A',
        label: 'Cosy, calm, and craving familiarity',
        weights: { 'classic-chill': 3, 'choco-chai': 1 },
      },
      {
        key: 'B',
        label: 'Bright, upbeat, and soaking up the sun',
        weights: { 'peach-please': 3, 'mango-masti': 2 },
      },
      {
        key: 'C',
        label: 'Playful, loud, and ready for plans',
        weights: { 'berry-blast': 3, 'mango-masti': 2 },
      },
      {
        key: 'D',
        label: 'Ready for a crisp, breezy reset',
        weights: { 'lemon-zing': 3, 'peach-please': 1 },
      },
      {
        key: 'E',
        label: 'Unwinding and treating myself',
        weights: { 'choco-chai': 3, 'classic-chill': 2 },
      },
    ],
  },
];

export const BRAND_VALUES: BrandValue[] = [
  {
    index: '01',
    title: 'Chai Meets Creativity',
    description:
      'We celebrate the familiar soul of traditional chai while pairing it with playful modern pours—from frosty iced milk blends to rich cocoa infusions.',
    surfaceClass: 'bg-tea',
    textClass: 'text-cream',
    mutedTextClass: 'text-cream/85',
    accentType: 'anise',
  },
  {
    index: '02',
    title: 'Flavours Full of Fun',
    description:
      'Ripe peach, ruby mixed berries, golden mango, and snappy lemon-mint bring bold colour and unmistakable personality to every single glass.',
    surfaceClass: 'bg-peach',
    textClass: 'text-charcoal',
    mutedTextClass: 'text-charcoal/85',
    accentType: 'peach',
  },
  {
    index: '03',
    title: 'Made for Every Mood',
    description:
      'Whether you want something velvety and comforting or crisp and zesty, our six distinct drinks are crafted to match the pace of your day.',
    surfaceClass: 'bg-berry',
    textClass: 'text-charcoal',
    mutedTextClass: 'text-charcoal/85',
    accentType: 'berries',
  },
  {
    index: '04',
    title: 'A Sip for Every Moment',
    description:
      'Morning lectures, café catch-ups, rooftop sunsets, and late-night hangouts—CHILLCHA fits naturally into the moments worth sharing.',
    surfaceClass: 'bg-matcha',
    textClass: 'text-charcoal',
    mutedTextClass: 'text-charcoal/85',
    accentType: 'mint',
  },
];

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-lineup',
    variant: 'photo',
    handle: '@chillchaclub',
    location: 'Morning Pour',
    caption:
      'Four moods, one sunlit table. Which glass are you reaching for first—Classic Chill, Peach Please, Berry Blast, or Lemon Zing?',
    hashtags: '#ChillWithChillcha #SipChillRepeat',
    image: MEDIA.heroLineup,
    imageAlt: 'Four chilled CHILLCHA glasses arranged on a sunlit travertine table with fresh fruit and mint',
    featuredDrinkId: 'peach-please',
  },
  {
    id: 'post-quote',
    variant: 'quote',
    handle: '@chillchaclub',
    location: 'Club Manifesto',
    caption:
      'Friendly reminder to step away from the screen, text your favourite people, and pour yourself something bright.',
    hashtags: '#ChillWithChillcha #WholeVibe',
    imageAlt: 'CHILLCHA typographic campaign graphic reading Sip. Chill. Repeat.',
    featuredDrinkId: 'classic-chill',
    quoteHeadline: 'SIP. CHILL. REPEAT.',
    quoteSubline: 'Tradition in the brew. Colour in the moment.',
    surfaceClass: 'bg-peach',
  },
  {
    id: 'post-cafe',
    variant: 'photo',
    handle: '@chillchaclub',
    location: 'Corner Café Table',
    caption:
      'No agenda, just clinking glasses and catching up for way longer than planned. Cheers to the mid-week chai run.',
    hashtags: '#ChillWithChillcha #CafeClub',
    image: MEDIA.cafeFriends,
    imageAlt: 'Three young friends laughing and toasting iced chai and fruit iced tea glasses in a sunlit café',
    featuredDrinkId: 'classic-chill',
  },
  {
    id: 'post-berry',
    variant: 'photo',
    handle: '@chillchaclub',
    location: 'Flavour Spotlight',
    caption:
      'Meet the boldest hue in the lineup. Berry Blast brings ruby-bright raspberry, strawberry, and blueberry notes over plenty of ice.',
    hashtags: '#ChillWithChillcha #BerryBlast',
    image: '/src/assets/images/drink_berry_blast.jpg',
    imageAlt: 'Close-up studio photo of Berry Blast ruby-pink iced tea with fresh raspberries and blueberries',
    featuredDrinkId: 'berry-blast',
  },
  {
    id: 'post-poster',
    variant: 'poster',
    handle: '@chillchaclub',
    location: 'Summer Reset',
    caption:
      'Crisp lemon wheels + crushed garden mint + crystal ice = the easiest afternoon vibe reset.',
    hashtags: '#ChillWithChillcha #LemonZing',
    image: '/src/assets/images/drink_lemon_zing.jpg',
    imageAlt: 'Campaign poster featuring Lemon Zing iced tea on a matcha green backdrop',
    featuredDrinkId: 'lemon-zing',
    quoteHeadline: 'CRISP. COOL. ZESTY.',
    quoteSubline: 'Lemon Zing',
    surfaceClass: 'bg-matcha',
  },
  {
    id: 'post-rooftop',
    variant: 'photo',
    handle: '@chillchaclub',
    location: 'Golden Hour Terrace',
    caption:
      'Cushions out, fairy lights coming on, and chilled mango, berry, and lemon pours going around. Good times taste even better cold.',
    hashtags: '#ChillWithChillcha #GoodTimesGreatSips',
    image: MEDIA.summerRooftop,
    imageAlt: 'Four friends relaxing on rooftop cushions at golden hour holding colourful iced teas',
    featuredDrinkId: 'mango-masti',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Drinks', href: '#drinks', id: 'drinks' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Community', href: '#community', id: 'community' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const;

export function calculateQuizResult(answers: Record<string, string>): Drink {
  const scores: Record<DrinkId, number> = {
    'classic-chill': 0,
    'peach-please': 0,
    'berry-blast': 0,
    'mango-masti': 0,
    'lemon-zing': 0,
    'choco-chai': 0,
  };

  for (const question of QUIZ_QUESTIONS) {
    const selectedKey = answers[question.id];
    const option = question.options.find((opt) => opt.key === selectedKey);
    if (!option) continue;
    for (const [drinkId, pts] of Object.entries(option.weights) as [DrinkId, number][]) {
      scores[drinkId] += pts;
    }
  }

  let bestDrink = DRINKS[0];
  let bestScore = -1;

  for (const drink of DRINKS) {
    if (scores[drink.id] > bestScore) {
      bestScore = scores[drink.id];
      bestDrink = drink;
    }
  }

  return bestDrink;
}

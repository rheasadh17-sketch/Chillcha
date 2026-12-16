import { MEDIA } from './chillchaData';
import { BLOG_MEDIA, type BlogPost } from './blogTypes';

export const ARTICLE_SUMMER: BlogPost = {
  slug: 'summer-drinks-guide-stay-refreshed-hydrated',
  title: 'Refreshing Summer Drinks in India: A Guide to Staying Hydrated',
  seoTitle: 'Refreshing Summer Drinks India Guide | CHILLCHA Blog',
  metaDescription:
    'Your guide to refreshing summer drinks in India—stay hydrated with simple water habits, lemon-mint iced tea, and fruity summer cooler drinks.',
  excerpt:
    'A practical summer drinks guide pairing simple warm-weather hydration habits with crisp lemon-mint, peach, and mango summer cooler drinks.',
  category: 'Seasonal Guides',
  publishedDate: 'December 12, 2026',
  publishedIso: '2026-12-12',
  readTime: '6 min read',
  author: 'CHILLCHA Editorial Team',
  authorLocation: 'Bengaluru',
  coverImage: BLOG_MEDIA.summerHydration,
  coverAlt:
    'Sunlit outdoor summer terrace table draped in cream linen with a ribbed glass carafe and tall frosted glasses of lemon mint, mango, and peach iced tea beside fresh fruit slices',
  coverCaption:
    'Chilled citrus, juicy orchard fruit, and plenty of crisp ice turn everyday warm-weather breaks into effortless moments of refreshment.',
  accentBarClass: 'bg-matcha',
  buttonClass: 'bg-matcha text-charcoal hover:bg-matcha-deep',
  featuredDrinkIds: ['lemon-zing', 'mango-masti'],
  keywords: [
    'refreshing summer drinks India',
    'summer cooler drinks India',
    'summer drinks guide',
    'summer coolers India',
    'stay refreshed and hydrated',
    'lemon and mint iced tea',
    'mango tea cooler',
    'peach iced tea',
  ],
  blocks: [
    {
      type: 'paragraph',
      runs: [
        'When afternoons stretch out bright and blazing, staying comfortable comes down to one simple rhythm: keeping cool fluids close by all day long. Whether you are walking across a sunlit college campus, commuting home from work, or relaxing with friends on a terrace, warm weather quickly makes you appreciate a crisp, thoughtfully poured glass.',
      ],
    },
    {
      type: 'paragraph',
      runs: [
        'This practical ',
        { type: 'strong', text: 'summer drinks guide' },
        ' shares easy everyday ',
        { type: 'strong', text: 'hydration tips' },
        ' alongside the flavour profiles that feel lightest and most uplifting when temperatures climb. From building a steady water habit to rotating through ',
        { type: 'strong', text: 'iced tea for summer' },
        '—like zesty lemon-mint, sunny peach, and tropical mango coolers—here is how to ',
        { type: 'strong', text: 'stay refreshed and hydrated' },
        ' without ever getting bored of what is in your glass.',
      ],
    },
    {
      type: 'heading',
      id: 'start-with-simple-water-habits',
      text: '1. Build a Steady Foundation Around Plain Water',
    },
    {
      type: 'paragraph',
      runs: [
        'Before reaching for any flavoured beverage, plain cool water remains the simplest, most reliable cornerstone of daily hydration. When you spend hours in the heat or inside dry air-conditioned classrooms and offices, it is surprisingly easy to forget to sip until you already feel sluggish or noticeably thirsty.',
      ],
    },
    {
      type: 'paragraph',
      runs: [
        'Instead of gulping a giant glass only when the afternoon sun catches up with you, aim for smaller, steady sips across the day. Keep an insulated reusable bottle right beside your laptop or clipped inside your tote bag, and pair refilling it with natural routine markers—right after waking up, before leaving home, between meetings or lectures, and whenever you sit down for a meal.',
      ],
    },
    {
      type: 'subheading',
      text: 'How flavour variety keeps you reaching for fluids',
    },
    {
      type: 'paragraph',
      runs: [
        'Plenty of people genuinely mean to drink more fluids during hot months, only to lose enthusiasm for plain water by mid-afternoon. Adding a few ',
        { type: 'strong', text: 'refreshing summer drinks in India' },
        '—especially crisp, tea-based ',
        { type: 'strong', text: 'summer cooler drinks' },
        '—alongside your regular water gives your palate bright citrus, cool mint, or ripe fruit notes to look forward to, making it much easier to keep pausing for a cool break during busy days.',
      ],
    },
    {
      type: 'heading',
      id: 'picking-the-right-summer-flavour',
      text: '2. Matching Your Summer Drink to the Time of Day',
    },
    {
      type: 'paragraph',
      runs: [
        'Not every hour of a warm day calls for the same flavour or texture. Paying attention to the mood, heat, and pace of your schedule helps you choose the most satisfying glass for each part of the day.',
      ],
    },
    {
      type: 'subheading',
      text: 'Late morning: Light, crisp, and gently floral',
    },
    {
      type: 'paragraph',
      runs: [
        'As morning warms up, a smooth, medium-light iced tea pairs seamlessly with breakfast snacks or a quick study break. ',
        { type: 'drink', text: 'Peach Please', drinkId: 'peach-please' },
        '—our signature ',
        { type: 'strong', text: 'peach iced tea' },
        '—blends delicate cold-steeped amber tea with juicy orchard peach and a fresh sprig of mint. It feels sunny and uplifting without tasting overly heavy.',
      ],
    },
    {
      type: 'subheading',
      text: 'Peak afternoon: Maximum zest and cooling brightness',
    },
    {
      type: 'paragraph',
      runs: [
        'When the sun is directly overhead, crisp acidity and aromatic herbs shine. Citrus wheels cut right through afternoon sluggishness, while crushed mint leaves deliver an instant cooling aroma before the liquid even touches your lips. A tall glass of ',
        { type: 'drink', text: 'Lemon Zing', drinkId: 'lemon-zing' },
        '—our snappy ',
        { type: 'strong', text: 'lemon and mint iced tea' },
        '—is built precisely for that sharp, breezy reset.',
      ],
    },
    {
      type: 'image',
      src: MEDIA.summerRooftop,
      alt: 'Four young friends relaxing on cushions and a picnic blanket on a sunlit rooftop terrace at golden hour enjoying colourful mango, berry, and lemon iced teas',
      caption:
        'Golden-hour breaks feel even better when everyone has a chilled, fruit-forward glass suited to the evening breeze.',
    },
    {
      type: 'subheading',
      text: 'Golden hour: Bold fruit and tropical energy',
    },
    {
      type: 'paragraph',
      runs: [
        'Once classes wrap up and the light softens, it is the perfect window for richer fruit profiles and playful colour. A layered ',
        { type: 'drink', text: 'Mango Masti', drinkId: 'mango-masti' },
        '—our golden ',
        { type: 'strong', text: 'mango tea cooler' },
        '—brings lush ripe mango together with crisp brewed amber tea and a squeeze of lime, capturing unmistakable summer-break cheer. Prefer a lively sweet-tart kick instead? ',
        { type: 'drink', text: 'Berry Blast', drinkId: 'berry-blast' },
        ' swaps tropical sweetness for ruby-bright raspberry, strawberry, blueberry, and hibiscus notes.',
      ],
    },
    {
      type: 'subheading',
      text: 'Evening cool-down: Smooth, cosy comfort over ice',
    },
    {
      type: 'paragraph',
      runs: [
        'Even on hot weeks, many chai fans still miss the gentle warmth of spices once the sun drops. Serving milk tea over plenty of ice gives you the best of both worlds—the familiar aroma of cardamom or cocoa without the steaming heat of a hot mug. Reach for ',
        { type: 'drink', text: 'Classic Chill', drinkId: 'classic-chill' },
        ' when you want comforting Assam tea and velvety chilled milk, or unwind with ',
        { type: 'drink', text: 'Choco Chai', drinkId: 'choco-chai' },
        ' during a late movie night.',
      ],
    },
    {
      type: 'heading',
      id: 'simple-serving-tricks-for-colder-sips',
      text: '3. Five Easy Ways to Make Every Iced Drink Taste Fresher',
    },
    {
      type: 'paragraph',
      runs: [
        'Ever wonder why an iced tea ordered at a great café tastes noticeably brighter and crisper than one hastily tossed together at home? A few tiny preparation details make a remarkable difference when you want to ',
        { type: 'strong', text: 'beat the summer heat' },
        '.',
      ],
    },
    {
      type: 'list',
      ordered: true,
      items: [
        {
          lead: 'Chill the glass first: ',
          runs: [
            'Pop a tall clear glass into the fridge for ten minutes before pouring. A cold glass slows ice melt so your iced tea stays bold and balanced longer.',
          ],
        },
        {
          lead: 'Use plenty of solid ice cubes: ',
          runs: [
            'Surprisingly, a glass packed generously with large cubes melts more slowly than one with just two or three tiny cubes, keeping dilution to a minimum.',
          ],
        },
        {
          lead: 'Steep tea gently instead of scorching it: ',
          runs: [
            'Over-steeping black tea in boiling water can turn the finish harsh once chilled. Cool freshly brewed tea to room temperature before pouring it over ice so it stays crisp and clear.',
          ],
        },
        {
          lead: 'Wake up fresh mint with a gentle tap: ',
          runs: [
            'Give a mint sprig a light clap between your palms rather than tearing it apart. That releases its crisp garden fragrance cleanly into the glass.',
          ],
        },
        {
          lead: 'Finish with thin slices of seasonal fruit: ',
          runs: [
            'A fresh lemon wheel, ripe peach wedge, or handful of diced mango adds delicate aroma and makes every pour feel like a mini summer celebration.',
          ],
        },
      ],
    },
    {
      type: 'image',
      src: MEDIA.heroLineup,
      alt: 'Four ribbed tall glasses of iced milk chai, peach iced tea, mixed berry iced tea, and lemon mint iced tea with condensation and fresh garnishes on a sunlit cream stone surface',
      caption:
        'Tall clear glasses, generous ice, and bright fresh garnishes keep every flavour looking crisp from first pour to last sip.',
    },
    {
      type: 'heading',
      id: 'smart-daily-habits-for-hot-weather',
      text: '4. Practical Warm-Weather Habits Beyond the Glass',
    },
    {
      type: 'paragraph',
      runs: [
        'Staying comfortable during peak summer also comes down to thoughtful everyday routines around what you drink. Remember that regular black and green iced teas naturally contain a modest amount of caffeine, so it is smart to alternate flavoured iced teas with plenty of plain water throughout the day—especially if you are spending long stretches outdoors or heading toward bedtime.',
      ],
    },
    {
      type: 'paragraph',
      runs: [
        'Try balancing rich, creamy drinks with lighter, water-rich seasonal foods like sliced watermelon, crisp cucumber, oranges, and fresh berries during midday lunches. If you are planning a full afternoon outdoors with friends—like the sunlit gatherings featured in ',
        { type: 'link', text: 'the CHILLCHA Experience', to: '/#experience' },
        '—pack a chilled pitcher or thermos of iced lemon-mint tea alongside extra cold water so everyone can top up easily in the shade.',
      ],
    },
    {
      type: 'callout',
      kicker: 'Plan your summer lineup',
      heading: 'Not sure which chilled tea fits your vibe?',
      runs: [
        'Take our four-question ',
        { type: 'link', text: 'Find Your Chill quiz', to: '/#quiz' },
        ' to match your summer mood with the right blend—or jump straight into our ',
        { type: 'link', text: 'full drinks collection', to: '/#drinks' },
        ' to compare tasting notes.',
      ],
      ctaLabel: 'Explore Our Drinks',
      ctaTo: '/#drinks',
    },
    {
      type: 'heading',
      id: 'keep-summer-refreshment-fun',
      text: '5. Keep Your Summer Refreshment Joyful',
    },
    {
      type: 'paragraph',
      runs: [
        'The best warm-weather routine is one you genuinely enjoy repeating. Keep plain water front and centre, listen to your thirst cues, and treat yourself to bright, flavour-packed pauses whenever the afternoon heats up. Rotating between crisp citrus, juicy orchard peach, tropical mango, and chilled spiced chai keeps every sunny week feeling fresh.',
      ],
    },
    {
      type: 'paragraph',
      runs: [
        'Curious why colourful iced teas and modern chillers have become such a staple for younger crowds? Read our story on ',
        {
          type: 'link',
          text: 'why Gen Z loves experimenting with refreshing beverages',
          to: '/blog/rise-of-refreshing-beverages-gen-z',
        },
        ', or dive into ',
        {
          type: 'link',
          text: "how India's beloved chai culture evolved into today's modern chillers",
          to: '/blog/traditional-chai-to-modern-chillers-india',
        },
        '.',
      ],
    },
  ],
};

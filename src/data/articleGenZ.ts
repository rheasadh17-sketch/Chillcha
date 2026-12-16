import { MEDIA } from './chillchaData';
import { BLOG_MEDIA, type BlogPost } from './blogTypes';
import { SEO_PAGES } from './seoMeta';

const SEO = SEO_PAGES['/blog/gen-z-beverage-trends'];

export const ARTICLE_GEN_Z: BlogPost = {
  slug: 'gen-z-beverage-trends',
  title: 'Gen Z Beverage Trends in India: Why Young Drinkers Love New Drinks',
  seoTitle: SEO.title,
  metaDescription: SEO.description,
  excerpt:
    'The rise of refreshing beverages: discover why younger drinkers in India are skipping predictable sodas for trending iced tea flavours and spiced milk chillers.',
  category: 'Youth Culture',
  publishedDate: 'December 15, 2026',
  publishedIso: '2026-12-15',
  readTime: '6 min read',
  author: 'CHILLCHA Editorial Team',
  authorLocation: 'Bengaluru',
  coverImage: BLOG_MEDIA.genZDrinks,
  coverAlt:
    'Friends photographing lemon, iced milk chai, berry, and peach iced teas with a smartphone on a marble café table',
  coverCaption:
    'For Gen Z, an afternoon iced tea table is equal parts flavour discovery, hangout ritual, and visual storytelling.',
  accentBarClass: 'bg-berry',
  buttonClass: 'bg-berry text-charcoal hover:bg-berry-deep',
  featuredDrinkIds: ['berry-blast', 'peach-please'],
  keywords: [
    'Gen Z beverage trends India',
    'trending iced tea flavours India',
    'refreshing beverages India',
    'flavoured iced tea India',
    'modern beverage industry',
    'youth lifestyle',
    'iced chai India',
    'café culture',
  ],
  blocks: [
    {
      type: 'paragraph',
      runs: [
        'Walk into any college campus, neighbourhood café, or weekend pop-up market today and glance at what people are carrying in their hands. A decade ago, the answer was fairly predictable: a dark fizzy cola, a plain cup of coffee, or the occasional carton of orange juice. Today, the table looks completely different. Glasses glow in shades of amber peach, ruby berry, sunlit mango, bright lemon-mint, and swirling caramel-toned iced chai.',
      ],
    },
    {
      type: 'paragraph',
      runs: [
        'That shift is not a passing coincidence. It is one of the defining stories in the ',
        { type: 'strong', text: 'modern beverage industry' },
        '. Driven by Gen Z consumers, college students, and young professionals, the demand for ',
        { type: 'strong', text: 'refreshing beverages' },
        ' with genuine personality has transformed how drinks are imagined, mixed, photographed, and shared. Here is a closer look at why younger audiences love experimenting with new drinks—and how flavoured iced tea and contemporary chai fit right into the centre of that movement.',
      ],
    },
    {
      type: 'heading',
      id: 'beyond-boring-defaults',
      text: '1. Moving Beyond Predictable, One-Note Defaults',
    },
    {
      type: 'paragraph',
      runs: [
        'Growing up surrounded by endless choice in music playlists, streetwear, and streaming shows taught Gen Z to expect variety everywhere else too. When it comes to ',
        { type: 'strong', text: 'cold drinks for young adults' },
        ', reaching for the exact same sugary soda every afternoon simply feels uninspired.',
      ],
    },
    {
      type: 'paragraph',
      runs: [
        'Instead, younger drinkers look for layered flavours—combinations that give the palate something interesting to notice from the first sip to the last. Think of crisp brewed tea lifted by juicy ripe fruit, or familiar roasted spices cooled down over clinking ice. A drink like ',
        { type: 'drink', text: 'Berry Blast', drinkId: 'berry-blast' },
        ' brings bright raspberry, strawberry, and blueberry together with a lively tangy snap, while ',
        { type: 'drink', text: 'Peach Please', drinkId: 'peach-please' },
        ' pairs smooth amber tea with soft orchard sweetness and a whisper of garden mint. Both feel instantly approachable yet far more exciting than a flat, single-note beverage.',
      ],
    },
    {
      type: 'subheading',
      text: 'The appeal of "small daily upgrades"',
    },
    {
      type: 'paragraph',
      runs: [
        'Many young people refer to a favourite afternoon drink as their "little treat"—an affordable, joyful pause tucked between lectures, internship commutes, or long hours in front of a laptop. Experimenting with a new flavour turns an ordinary Tuesday into a tiny moment of novelty. You do not need a grand occasion or a big budget to swap your usual cup for a golden ',
        { type: 'drink', text: 'Mango Masti', drinkId: 'mango-masti' },
        ' or an indulgent ',
        { type: 'drink', text: 'Choco Chai', drinkId: 'choco-chai' },
        '.',
      ],
    },
    {
      type: 'heading',
      id: 'drinks-as-self-expression',
      text: '2. Drinks Have Become a Form of Self-Expression',
    },
    {
      type: 'paragraph',
      runs: [
        'In ',
        { type: 'strong', text: 'youth lifestyle' },
        ' culture, what you sip often reflects your mood almost as clearly as the headphones around your neck or the tote bag on your shoulder. Ordering has become personal, playful, and surprisingly expressive. Someone craving a calm, comforting reset might gravitate toward creamy ',
        { type: 'drink', text: 'Classic Chill', drinkId: 'classic-chill' },
        ', while a friend gearing up for an energetic studio session might reach straight for zesty ',
        { type: 'drink', text: 'Lemon Zing', drinkId: 'lemon-zing' },
        '.',
      ],
    },
    {
      type: 'paragraph',
      runs: [
        'Notice how often group chats joke about a friend being "an iced peach tea person" or "strictly a masala chai loyalist." Those lighthearted labels show that ',
        { type: 'strong', text: 'Gen Z beverage trends in India' },
        ' are deeply tied to identity and mood matching—driving buzz around ',
        { type: 'strong', text: 'trending iced tea flavours in India' },
        ' alongside chilled chai. That is also why interactive discovery—like our quick ',
        { type: 'link', text: 'CHILLCHA Vibe Quiz', to: '/#quiz' },
        '—resonates so strongly: choosing a drink feels more like picking a vibe for the afternoon than ticking an item off a menu.',
      ],
    },
    {
      type: 'heading',
      id: 'visual-culture-and-social-discovery',
      text: '3. Visual Appeal and the Power of Social Feeds',
    },
    {
      type: 'paragraph',
      runs: [
        'People have always tasted with their eyes first, and short-form video platforms simply turned the volume up. On Instagram Reels and campus stories, the most memorable beverages look effortlessly vibrant in natural daylight. Picture the slow cascade of chilled milk swirling into amber Assam tea, glistening droplets of condensation rolling down a ribbed glass, or sliced citrus wheels catching the late-afternoon sun.',
      ],
    },
    {
      type: 'image',
      src: MEDIA.cafeFriends,
      alt: 'Young friends sharing peach, iced milk chai, and berry refreshing beverages across a wooden table in a café',
      caption:
        'Shared café tables and candid cheers moments power how young audiences discover and recommend new drink flavours to friends.',
    },
    {
      type: 'paragraph',
      runs: [
        'Crucially, Gen Z can spot inauthentic gimmicks right away. A neon-coloured drink that looks loud on camera but tastes artificial rarely earns a second visit. The brands winning lasting loyalty are the ones where real colour comes from real flavour cues—juicy fruit infusions, fragrant mint leaves, ruby hibiscus, toasted cocoa, and deeply brewed tea.',
      ],
    },
    {
      type: 'paragraph',
      runs: [
        'Social discovery also turns trying a new drink into a shared hangout. One friend spots a colourful pour in the ',
        { type: 'link', text: 'CHILLCHA Chill Club community', to: '/#community' },
        ', sends it to the group chat, and suddenly four people are ordering four different glasses so everyone can pass them around and trade tasting notes.',
      ],
    },
    {
      type: 'image',
      src: '/src/assets/images/drink_berry_blast.jpg',
      alt: 'Chilled Berry Blast flavoured iced tea packed with ice and fresh berries beside a loose blueberry and raspberry',
      caption:
        'Vibrant colour earned from real berry and hibiscus notes is what makes contemporary iced teas memorable both on the table and on camera.',
      aspect: 'portrait',
    },
    {
      type: 'heading',
      id: 'nostalgia-meets-modern-twists',
      text: '4. Nostalgia Reimagined for Modern Palates',
    },
    {
      type: 'paragraph',
      runs: [
        'Experimentation does not mean throwing away the flavours people grew up loving. In fact, some of the biggest hits in ',
        { type: 'strong', text: 'flavoured iced tea' },
        ' and ',
        { type: 'strong', text: 'iced milk tea' },
        ' succeed precisely because they bridge familiar nostalgia with a fresh, contemporary format. A warm whiff of cardamom or cinnamon feels instantly reassuring; pouring it over plenty of ice with a crisp, smooth finish makes it exciting for a generation living in fast-moving, sun-drenched cities.',
      ],
    },
    {
      type: 'paragraph',
      runs: [
        'We explore that cultural leap in greater depth in our feature on ',
        {
          type: 'link',
          text: "how India's beverage culture is evolving from traditional chai to modern chillers",
          to: '/blog/evolution-of-indian-beverages',
        },
        '. The same playful spirit applies to seasonal fruit: juicy mango feels like childhood summer vacations, yet layering it beneath chilled brewed tea gives it an effortless café-ready edge.',
      ],
    },
    {
      type: 'heading',
      id: 'socialising-around-cafe-culture',
      text: '5. A New Era of Relaxed, Daytime Café Culture',
    },
    {
      type: 'paragraph',
      runs: [
        'Across campuses and creative neighbourhoods, ',
        { type: 'strong', text: 'café culture' },
        ' has become the default living room for young adults. Friends meet up for coworking afternoons, post-exam debriefs, playlist swaps, and golden-hour terrace conversations. In all of those settings, a tall chilled tea cooler is the ideal companion: refreshing, social, easy to sip slowly, and welcoming to everyone at the table.',
      ],
    },
    {
      type: 'list',
      items: [
        {
          lead: 'All-day versatility: ',
          runs: [
            'From a creamy spiced chai in the morning to a crisp lemon-mint cooler during a warm afternoon walk, one lineup adapts effortlessly across the clock.',
          ],
        },
        {
          lead: 'Curiosity over routine: ',
          runs: [
            'Many young consumers keep a trusted favourite for busy days and rotate through seasonal or fruity picks whenever they want a fresh surprise.',
          ],
        },
        {
          lead: 'Brand personality matters: ',
          runs: [
            'Warm colours, playful naming, honest storytelling, and an inviting visual world make a beverage brand feel like a friend rather than a corporate carton.',
          ],
        },
        {
          lead: 'Shared tasting rituals: ',
          runs: [
            'Ordering across a varied menu sparks instant conversation—comparing favourite pairings, sweetness levels, and the best moments to enjoy each blend.',
          ],
        },
      ],
    },
    {
      type: 'callout',
      kicker: 'Try something new today',
      heading: 'Curious which flavour matches your current mood?',
      runs: [
        'Answer four quick questions about your favourite tastes, fruits, and vibes to discover your personal match across all six ',
        { type: 'link', text: 'CHILLCHA drinks', to: '/#drinks' },
        '.',
      ],
      ctaLabel: 'Take the Vibe Quiz',
      ctaTo: '/#quiz',
    },
    {
      type: 'heading',
      id: 'what-this-means-for-the-future',
      text: '6. Where Refreshing Beverages Go Next',
    },
    {
      type: 'paragraph',
      runs: [
        'If there is one takeaway from Gen Z’s enthusiasm for experimenting with new drinks, it is that refreshment is no longer just a practical checkbox—it is an experience. Young audiences want beverages that look joyful, taste thoughtfully balanced, respect beloved traditions, and still leave room for playfulness. Whether you are planning a sunlit weekend hangout or browsing our ',
        {
          type: 'link',
          text: 'refreshing summer drinks guide',
          to: '/blog/summer-refreshing-drinks',
        },
        ' for warm-weather ideas, the best glass is always the one that genuinely brightens your day.',
      ],
    },
    {
      type: 'paragraph',
      runs: [
        'That belief sits behind our ',
        { type: 'link', text: 'CHILLCHA brand story', to: '/about' },
        ': honour the comfort of chai, welcome bold modern flavours, and make every everyday sip worth looking forward to. Ready to step outside your usual order? Browse the ',
        { type: 'link', text: 'flavoured iced tea and iced chai collection', to: '/#drinks' },
        ', explore more stories on ',
        { type: 'link', text: 'The Chill Journal blog', to: '/blog' },
        ', or ',
        { type: 'link', text: 'contact CHILLCHA', to: '/contact' },
        ' to pitch a campus pop-up or creator collaboration.',
      ],
    },
  ],
  faqHeading: 'Frequently Asked Questions About Gen Z Beverage Trends',
  faqs: [
    {
      question: 'Why are Gen Z consumers in India moving away from traditional carbonated sodas?',
      answer:
        'Many Gen Z drinkers in India want more flavour variety than a single-note fizzy cola offers. They often look for lighter, layered drinks such as fruity iced teas, spiced iced milk chai, and citrus coolers that feel refreshing during warm afternoons. Trying new flavours also fits a wider preference for everyday variety, similar to switching playlists or exploring new neighbourhood cafés.',
    },
    {
      question: 'What are some trending iced tea flavours in India among young adults?',
      answer:
        'Popular trending iced tea flavours in India span both crisp fruit blends and comforting chai-inspired pours. Peach, mango, lemon-mint, and mixed berry iced teas are widely enjoyed for their bright, easy-drinking taste. At the same time, chilled iced milk chai and chocolate-inspired chai appeal to young adults who prefer creamy, lightly spiced drinks during late-morning breaks or evening hangouts.',
    },
    {
      question: 'How does social media influence modern beverage culture and drink choices?',
      answer:
        'Social media makes discovering new beverages fast and visual. Short videos and café photos featuring colourful layered pours, swirling milk ribbons, and fresh fruit garnishes frequently spark curiosity across friend groups. When someone spots an eye-catching drink online, they often share it in a group chat and try it together, turning a casual café stop into a shared tasting moment.',
    },
    {
      question: 'What is the "little treat" trend in youth beverage habits?',
      answer:
        'The "little treat" habit refers to enjoying a small, affordable reward—such as a favourite flavoured iced tea or iced chai—during an ordinary weekday. For college students and young professionals, picking up a fun drink between lectures, commutes, or long work sessions breaks up routine without needing a special occasion or a large budget.',
    },
    {
      question: 'What do young drinkers look for in a modern beverage brand?',
      answer:
        'Beyond balanced taste, young drinkers tend to connect with brands that feel authentic, playful, and easy to relate to. Clear flavour notes, eye-catching colours tied to real ingredients like fruit, mint, or tea spices, and a distinct brand personality help a drink stand out. Many also enjoy brands that offer interactive discovery and feel at home in everyday hangout culture.',
    },
  ],
};

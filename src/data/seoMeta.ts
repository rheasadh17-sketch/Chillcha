export interface SeoRouteMeta {
  path: string;
  title: string;
  description: string;
  image: string;
  type: 'website' | 'article';
  publishedTime?: string;
  section?: string;
}

export type CanonicalRoutePath =
  | '/'
  | '/about'
  | '/contact'
  | '/blog'
  | '/blog/gen-z-beverage-trends'
  | '/blog/summer-refreshing-drinks'
  | '/blog/evolution-of-indian-beverages';

export const SEO_PAGES: Record<CanonicalRoutePath, SeoRouteMeta> = {
  '/': {
    path: '/',
    title: 'CHILLCHA — Flavoured Iced Tea India & Iced Chai Blends',
    description:
      'Discover flavoured iced tea in India with CHILLCHA. Explore six iced chai and fruity summer cooler blends, take our vibe quiz, and find your sip.',
    image: '/src/assets/images/hero_chillcha_lineup_1797389654606.jpg',
    type: 'website',
  },
  '/about': {
    path: '/about',
    title: 'About CHILLCHA — Iced Chai India & Modern Tea Story',
    description:
      'Meet CHILLCHA and discover how we craft iced chai in India alongside colourful iced teas. Read our brand story, mission, vision, and core values.',
    image: '/src/assets/images/cafe_friends_hangout_1797389657563.jpg',
    type: 'website',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact CHILLCHA — Refreshing Beverages India & Collabs',
    description:
      'Contact CHILLCHA for refreshing beverages in India, college fests, creator collaborations, and pop-up ideas. Copy our email or Instagram handle.',
    image: '/src/assets/images/hero_chillcha_lineup_1797389654606.jpg',
    type: 'website',
  },
  '/blog': {
    path: '/blog',
    title: 'CHILLCHA Blog — Summer Coolers India & Beverage Guides',
    description:
      'Browse The Chill Journal for guides on summer coolers in India, Gen Z beverage trends, and Indian chai culture. Filter stories and read full posts.',
    image: '/src/assets/images/blog_genz_drinks_1797394453437.jpg',
    type: 'website',
  },
  '/blog/gen-z-beverage-trends': {
    path: '/blog/gen-z-beverage-trends',
    title: 'Gen Z Beverage Trends India: New Drinks | CHILLCHA Blog',
    description:
      'Explore Gen Z beverage trends in India and see why young drinkers trade plain sodas for trending iced tea flavours, iced chai, and bold café sips.',
    image: '/src/assets/images/blog_genz_drinks_1797394453437.jpg',
    type: 'article',
    publishedTime: '2026-12-15',
    section: 'Youth Culture',
  },
  '/blog/summer-refreshing-drinks': {
    path: '/blog/summer-refreshing-drinks',
    title: 'Refreshing Summer Drinks India Guide | CHILLCHA Blog',
    description:
      'Discover refreshing summer drinks in India to stay cool and hydrated. Get easy water habits, five iced-tea serving tips, and summer cooler picks.',
    image: '/src/assets/images/blog_summer_hydration_1797394453474.jpg',
    type: 'article',
    publishedTime: '2026-12-12',
    section: 'Seasonal Guides',
  },
  '/blog/evolution-of-indian-beverages': {
    path: '/blog/evolution-of-indian-beverages',
    title: 'Indian Chai Culture: Traditional to Iced | CHILLCHA Blog',
    description:
      'Trace Indian chai culture from steaming terracotta kulhads to iced milk chai in India. See how warm cities and cafés shaped modern tea chillers.',
    image: '/src/assets/images/blog_chai_evolution_1797394454436.jpg',
    type: 'article',
    publishedTime: '2026-12-08',
    section: 'Chai Heritage',
  },
};

export const STATIC_SEO_ROUTES: SeoRouteMeta[] = Object.values(SEO_PAGES).filter(
  (meta) => meta.path !== '/'
);

export const LEGACY_REDIRECTS: Record<string, CanonicalRoutePath> = {
  '/home': '/',
  '/index': '/',
  '/index.html': '/',
  '/about.html': '/about',
  '/contact.html': '/contact',
  '/blog.html': '/blog',
  '/blog/gen-z-beverage-trends.html': '/blog/gen-z-beverage-trends',
  '/blog/summer-refreshing-drinks.html': '/blog/summer-refreshing-drinks',
  '/blog/evolution-of-indian-beverages.html': '/blog/evolution-of-indian-beverages',
  '/blog/rise-of-refreshing-beverages-gen-z': '/blog/gen-z-beverage-trends',
  '/blog/summer-drinks-guide-stay-refreshed-hydrated': '/blog/summer-refreshing-drinks',
  '/blog/traditional-chai-to-modern-chillers-india': '/blog/evolution-of-indian-beverages',
};

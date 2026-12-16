import type { DrinkId } from './chillchaData';

export type BlogCategory = 'Youth Culture' | 'Seasonal Guides' | 'Chai Heritage';

export type TextRun =
  | string
  | { type: 'strong'; text: string }
  | { type: 'link'; text: string; to: string }
  | { type: 'drink'; text: string; drinkId: DrinkId };

export type ArticleBlock =
  | { type: 'heading'; id: string; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'paragraph'; runs: TextRun[] }
  | { type: 'image'; src: string; alt: string; caption: string; aspect?: 'wide' | 'portrait' }
  | {
      type: 'list';
      ordered?: boolean;
      items: { lead?: string; runs: TextRun[] }[];
    }
  | {
      type: 'callout';
      kicker: string;
      heading: string;
      runs: TextRun[];
      ctaLabel?: string;
      ctaTo?: string;
    };

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: BlogCategory;
  publishedDate: string;
  publishedIso: string;
  readTime: string;
  author: string;
  authorLocation: string;
  coverImage: string;
  coverAlt: string;
  coverCaption: string;
  accentBarClass: string;
  buttonClass: string;
  featuredDrinkIds: DrinkId[];
  keywords: string[];
  blocks: ArticleBlock[];
  faqHeading: string;
  faqs: BlogFaqItem[];
}

export const BLOG_MEDIA = {
  genZDrinks: '/src/assets/images/blog_genz_drinks_1797394453437.jpg',
  summerHydration: '/src/assets/images/blog_summer_hydration_1797394453474.jpg',
  chaiEvolution: '/src/assets/images/blog_chai_evolution_1797394454436.jpg',
} as const;

import { ARTICLE_CHAI } from './articleChai';
import { ARTICLE_GEN_Z } from './articleGenZ';
import { ARTICLE_SUMMER } from './articleSummer';
import type { BlogCategory, BlogPost, TextRun } from './blogTypes';

export type { ArticleBlock, BlogCategory, BlogFaqItem, BlogPost, TextRun } from './blogTypes';

export const BLOG_POSTS: BlogPost[] = [ARTICLE_GEN_Z, ARTICLE_SUMMER, ARTICLE_CHAI];

export const BLOG_CATEGORIES: { value: 'all' | BlogCategory; label: string }[] = [
  { value: 'all', label: 'All Stories' },
  { value: 'Youth Culture', label: 'Youth Culture' },
  { value: 'Seasonal Guides', label: 'Seasonal Guides' },
  { value: 'Chai Heritage', label: 'Chai Heritage' },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(currentSlug: string): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.slug !== currentSlug);
}

function runsToPlainText(runs: TextRun[]): string {
  return runs.map((run) => (typeof run === 'string' ? run : run.text)).join('');
}

export function countPostWords(post: BlogPost): number {
  const parts: string[] = [post.title];
  for (const block of post.blocks) {
    if (block.type === 'heading' || block.type === 'subheading') {
      parts.push(block.text);
    } else if (block.type === 'paragraph') {
      parts.push(runsToPlainText(block.runs));
    } else if (block.type === 'list') {
      for (const item of block.items) {
        if (item.lead) parts.push(item.lead);
        parts.push(runsToPlainText(item.runs));
      }
    } else if (block.type === 'callout') {
      parts.push(block.heading, runsToPlainText(block.runs));
    }
  }
  return parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
} from '../data/blogData';
import { SEO_PAGES } from '../data/seoMeta';
import { AppLink } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { ResilientImage } from './ResilientImage';

const SEO = SEO_PAGES['/blog'];

export function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | BlogCategory>('all');

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'The Chill Journal — CHILLCHA Blog',
      description: SEO.description,
      url: `${window.location.origin}${SEO.path}`,
      publisher: {
        '@type': 'Organization',
        name: 'CHILLCHA',
      },
      blogPost: BLOG_POSTS.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.metaDescription,
        datePublished: post.publishedIso,
        author: {
          '@type': 'Organization',
          name: post.author,
        },
        url: `${window.location.origin}/blog/${post.slug}`,
      })),
    }),
    []
  );

  usePageSeo({
    title: SEO.title,
    description: SEO.description,
    path: SEO.path,
    image: SEO.image,
    type: SEO.type,
    keywords: [
      'summer coolers India',
      'CHILLCHA blog',
      'Gen Z beverage trends India',
      'refreshing summer drinks India',
      'Indian chai culture',
    ],
    jsonLd,
  });

  const visiblePosts =
    selectedCategory === 'all'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  const [leadPost, ...restPosts] = visiblePosts;

  return (
    <div className="bg-cream">
      {/* Page header */}
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 sm:pt-12 lg:px-10 lg:pb-16 lg:pt-14">
        <AppLink
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-tea whitespace-nowrap transition-colors duration-150 hover:text-tea-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </AppLink>

        <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-tea">The Chill Journal</p>
            <h1 className="mt-2.5 text-[clamp(2.25rem,4.1vw,3.55rem)] font-bold leading-[1.05] tracking-tight text-charcoal text-balance">
              SUMMER COOLERS &amp; TEA STORIES IN INDIA.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-soft">
              Thoughtful CHILLCHA guides on summer coolers in India, Gen Z beverage trends,
              refreshing summer drinks, and how traditional chai culture meets modern iced tea.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter articles by topic"
            className="inline-flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full border border-charcoal/10 bg-cream-deep/70 p-1"
          >
            {BLOG_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.value;
              const count =
                cat.value === 'all'
                  ? BLOG_POSTS.length
                  : BLOG_POSTS.filter((p) => p.category === cat.value).length;
              return (
                <button
                  key={cat.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 sm:text-[0.8125rem] ${
                    isActive
                      ? 'bg-charcoal text-cream'
                      : 'text-charcoal-soft hover:text-charcoal'
                  }`}
                >
                  {cat.label}{' '}
                  <span className={`tabular-nums ${isActive ? 'text-cream/75' : 'text-charcoal-soft/75'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured lead article + remaining grid */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-10 lg:pb-24">
        {leadPost && (
          <article className="animate-fade-up group overflow-hidden rounded-[2rem] bg-cream-light shadow-[0_18px_44px_-22px_rgba(41,37,34,0.2)] transition-shadow duration-300 hover:shadow-[0_26px_54px_-22px_rgba(41,37,34,0.26)]">
            <div aria-hidden="true" className={`h-2 w-full ${leadPost.accentBarClass}`} />
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <AppLink
                to={`/blog/${leadPost.slug}`}
                aria-label={`Read featured article: ${leadPost.title}`}
                className="block min-h-[260px] overflow-hidden bg-cream-soft sm:min-h-[340px] lg:col-span-7 lg:min-h-[420px]"
              >
                <ResilientImage
                  src={leadPost.coverImage}
                  alt={leadPost.coverAlt}
                  loading="eager"
                  fallbackLabel={leadPost.category}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </AppLink>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5">
                <p className="text-xs font-medium text-charcoal-soft">
                  <span className="font-semibold text-tea">{leadPost.category}</span>{' '}
                  <span aria-hidden="true">·</span> {leadPost.readTime}{' '}
                  <span aria-hidden="true">·</span>{' '}
                  <time dateTime={leadPost.publishedIso}>{leadPost.publishedDate}</time>
                </p>

                <h2 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-charcoal sm:text-[1.85rem] text-balance">
                  <AppLink
                    to={`/blog/${leadPost.slug}`}
                    className="transition-colors duration-150 hover:text-tea"
                  >
                    {leadPost.title}
                  </AppLink>
                </h2>

                <p className="mt-4 text-sm leading-[1.75] text-charcoal-soft sm:text-[0.95rem]">
                  {leadPost.excerpt}
                </p>

                <p className="mt-4 text-xs text-charcoal-soft">By {leadPost.author}</p>

                <div className="mt-7">
                  <AppLink
                    to={`/blog/${leadPost.slug}`}
                    className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.98] ${leadPost.buttonClass}`}
                  >
                    Read More<span className="sr-only">: {leadPost.title}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </AppLink>
                </div>
              </div>
            </div>
          </article>
        )}

        {restPosts.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {restPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-cream-light shadow-[0_14px_34px_-18px_rgba(41,37,34,0.18)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_24px_46px_-20px_rgba(41,37,34,0.24)]"
              >
                <div aria-hidden="true" className={`h-2 w-full ${post.accentBarClass}`} />
                <AppLink
                  to={`/blog/${post.slug}`}
                  aria-label={`Read article: ${post.title}`}
                  className="block aspect-[16/10] w-full overflow-hidden bg-cream-soft"
                >
                  <ResilientImage
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fallbackLabel={post.category}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </AppLink>

                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-medium text-charcoal-soft">
                    <span className="font-semibold text-tea">{post.category}</span>{' '}
                    <span aria-hidden="true">·</span> {post.readTime}{' '}
                    <span aria-hidden="true">·</span>{' '}
                    <time dateTime={post.publishedIso}>{post.publishedDate}</time>
                  </p>

                  <h2 className="mt-2.5 text-xl font-bold leading-snug tracking-tight text-charcoal sm:text-2xl text-balance">
                    <AppLink
                      to={`/blog/${post.slug}`}
                      className="transition-colors duration-150 hover:text-tea"
                    >
                      {post.title}
                    </AppLink>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto pt-6">
                    <AppLink
                      to={`/blog/${post.slug}`}
                      className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.98] ${post.buttonClass}`}
                    >
                      Read More<span className="sr-only">: {post.title}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </AppLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Bottom exploration CTA band */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-10 lg:pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-tea p-8 text-cream sm:p-11 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-cream/90">Ready for your next sip?</p>
            <h2 className="mt-2 text-2xl font-bold leading-tight tracking-tight sm:text-3xl text-balance">
              EXPLORE THE SIX CHILLCHA BLENDS.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-cream/85">
              Compare tasting notes across our chai and fruity iced tea collection, learn{' '}
              <AppLink
                to="/about"
                className="font-semibold text-cream underline decoration-cream/45 underline-offset-[3px] transition-colors duration-150 hover:text-peach hover:decoration-peach"
              >
                about CHILLCHA
              </AppLink>
              , or take the four-question quiz to match your mood.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <AppLink
              to="/#drinks"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-peach px-6 py-3 text-sm font-semibold text-charcoal whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-peach-deep"
            >
              Explore Our Drinks
            </AppLink>
            <AppLink
              to="/#quiz"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-cream/35 px-6 py-3 text-sm font-semibold text-cream whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-cream/10"
            >
              Take the Quiz
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}

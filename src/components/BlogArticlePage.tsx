import { Fragment, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Link2,
} from 'lucide-react';
import {
  countPostWords,
  getBlogPostBySlug,
  getRelatedBlogPosts,
  type ArticleBlock,
  type TextRun,
} from '../data/blogData';
import { DRINKS, type DrinkId } from '../data/chillchaData';
import { AppLink } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { ResilientImage } from './ResilientImage';

interface BlogArticlePageProps {
  slug: string;
  onSelectDrink: (id: DrinkId) => void;
}

function RichRuns({
  runs,
  onSelectDrink,
}: {
  runs: TextRun[];
  onSelectDrink: (id: DrinkId) => void;
}) {
  return (
    <>
      {runs.map((run, idx) => {
        if (typeof run === 'string') {
          return <Fragment key={idx}>{run}</Fragment>;
        }
        if (run.type === 'strong') {
          return (
            <strong key={idx} className="font-semibold text-charcoal">
              {run.text}
            </strong>
          );
        }
        if (run.type === 'drink') {
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectDrink(run.drinkId)}
              className="inline font-semibold text-tea underline decoration-tea/40 underline-offset-[3px] transition-colors duration-150 hover:text-tea-dark hover:decoration-tea-dark"
            >
              {run.text}
            </button>
          );
        }
        return (
          <AppLink
            key={idx}
            to={run.to}
            className="font-semibold text-tea underline decoration-tea/40 underline-offset-[3px] transition-colors duration-150 hover:text-tea-dark hover:decoration-tea-dark"
          >
            {run.text}
          </AppLink>
        );
      })}
    </>
  );
}

function ArticleContentBlock({
  block,
  onSelectDrink,
}: {
  block: ArticleBlock;
  onSelectDrink: (id: DrinkId) => void;
}) {
  switch (block.type) {
    case 'heading':
      return (
        <h2
          id={block.id}
          className="mt-12 scroll-mt-24 text-2xl font-bold leading-snug tracking-tight text-charcoal sm:text-[1.75rem] text-balance"
        >
          {block.text}
        </h2>
      );
    case 'subheading':
      return (
        <h3 className="mt-8 text-lg font-bold leading-snug tracking-tight text-charcoal sm:text-xl">
          {block.text}
        </h3>
      );
    case 'paragraph':
      return (
        <p className="mt-5 text-[1rem] leading-[1.82] text-charcoal-soft sm:text-[1.05rem]">
          <RichRuns runs={block.runs} onSelectDrink={onSelectDrink} />
        </p>
      );
    case 'image':
      if (block.aspect === 'portrait') {
        return (
          <figure className="my-10 flex flex-col items-center">
            <div className="aspect-[640/700] w-full max-w-[340px] overflow-hidden rounded-[1.75rem] bg-cream-soft shadow-[0_16px_40px_-20px_rgba(41,37,34,0.2)]">
              <ResilientImage
                src={block.src}
                alt={block.alt}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 max-w-md text-center text-xs leading-relaxed text-charcoal-soft">
              {block.caption}
            </figcaption>
          </figure>
        );
      }
      return (
        <figure className="my-10">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-[1.75rem] bg-cream-deep shadow-[0_16px_40px_-22px_rgba(41,37,34,0.22)]">
            <ResilientImage
              src={block.src}
              alt={block.alt}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <figcaption className="mt-3 text-xs leading-relaxed text-charcoal-soft">
            {block.caption}
          </figcaption>
        </figure>
      );
    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <ListTag className="mt-6 space-y-4 text-[0.98rem] leading-[1.78] text-charcoal-soft sm:text-[1.02rem]">
          {block.items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3.5">
              <span
                aria-hidden="true"
                className="mt-0.5 font-display text-sm font-bold text-tea tabular-nums shrink-0"
              >
                {block.ordered ? `${idx + 1}.` : '–'}
              </span>
              <span>
                {item.lead && <strong className="font-semibold text-charcoal">{item.lead}</strong>}
                <RichRuns runs={item.runs} onSelectDrink={onSelectDrink} />
              </span>
            </li>
          ))}
        </ListTag>
      );
    }
    case 'callout':
      return (
        <aside className="my-10 rounded-[1.75rem] bg-cream-deep/80 p-7 text-charcoal sm:p-9">
          <p className="text-xs font-semibold text-tea">{block.kicker}</p>
          <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-charcoal sm:text-2xl text-balance">
            {block.heading}
          </h3>
          <p className="mt-3 text-sm leading-[1.75] text-charcoal-soft sm:text-[0.975rem]">
            <RichRuns runs={block.runs} onSelectDrink={onSelectDrink} />
          </p>
          {block.ctaLabel && block.ctaTo && (
            <div className="mt-6">
              <AppLink
                to={block.ctaTo}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-2.5 text-sm font-semibold text-cream whitespace-nowrap transition-colors duration-150 hover:bg-tea"
              >
                {block.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </AppLink>
            </div>
          )}
        </aside>
      );
  }
}

export function BlogArticlePage({ slug, onSelectDrink }: BlogArticlePageProps) {
  const post = getBlogPostBySlug(slug);
  const [copiedLink, setCopiedLink] = useState(false);

  const headings = useMemo(() => {
    if (!post) return [];
    const blockHeadings = post.blocks
      .filter((b): b is Extract<ArticleBlock, { type: 'heading' }> => b.type === 'heading')
      .map((b) => ({ id: b.id, text: b.text }));
    if (post.faqs.length > 0) {
      blockHeadings.push({ id: 'faq', text: 'Frequently Asked Questions' });
    }
    return blockHeadings;
  }, [post]);

  const wordCount = useMemo(() => (post ? countPostWords(post) : 0), [post]);

  const jsonLd = useMemo(() => {
    if (!post) return undefined;
    const origin = window.location.origin;
    const articleUrl = `${origin}/blog/${post.slug}`;
    const blogPosting = {
      '@type': 'BlogPosting',
      '@id': `${articleUrl}#article`,
      headline: post.title,
      description: post.metaDescription,
      image: `${origin}${post.coverImage}`,
      datePublished: post.publishedIso,
      dateModified: post.publishedIso,
      articleSection: post.category,
      keywords: post.keywords.join(', '),
      wordCount,
      author: {
        '@type': 'Organization',
        name: post.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'CHILLCHA',
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleUrl,
      },
    };

    if (post.faqs.length === 0) {
      return { '@context': 'https://schema.org', ...blogPosting };
    }

    return {
      '@context': 'https://schema.org',
      '@graph': [
        blogPosting,
        {
          '@type': 'FAQPage',
          '@id': `${articleUrl}#faq`,
          mainEntity: post.faqs.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    };
  }, [post, wordCount]);

  usePageSeo(
    post
      ? {
          title: post.seoTitle,
          description: post.metaDescription,
          path: `/blog/${post.slug}`,
          image: post.coverImage,
          type: 'article',
          publishedTime: post.publishedIso,
          section: post.category,
          keywords: post.keywords,
          jsonLd,
        }
      : {
          title: 'Article Not Found | CHILLCHA Blog',
          description: 'The CHILLCHA blog article you are looking for could not be found.',
          path: `/blog/${slug}`,
          type: 'website',
          robots: 'noindex, follow',
        }
  );

  if (!post) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8 lg:py-32">
        <p className="text-sm font-semibold text-tea">The Chill Journal</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl text-balance">
          ARTICLE NOT FOUND.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-charcoal-soft sm:text-base">
          That story isn&apos;t on our shelf. Head back to the blog to explore all our latest
          beverage guides and chai stories.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <AppLink
            to="/blog"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-tea px-6 py-3 text-sm font-semibold text-cream whitespace-nowrap transition-colors duration-150 hover:bg-tea-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </AppLink>
          <AppLink
            to="/"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-charcoal/25 px-6 py-3 text-sm font-semibold text-charcoal whitespace-nowrap transition-colors duration-150 hover:bg-charcoal/5"
          >
            Back to Home
          </AppLink>
        </div>
      </section>
    );
  }

  const relatedPosts = getRelatedBlogPosts(post.slug);
  const featuredDrinks = post.featuredDrinkIds
    .map((id) => DRINKS.find((drink) => drink.id === id))
    .filter((drink): drink is (typeof DRINKS)[number] => Boolean(drink));

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard API may be unavailable in restricted frames; still confirm inline.
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2200);
  };

  return (
    <div className="bg-cream">
      <article className="mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-8 sm:pt-10 lg:px-10 lg:pb-24 lg:pt-12">
        {/* Top Back to Blog & breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <AppLink
            to="/blog"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-charcoal/20 px-4 py-2 text-sm font-semibold text-charcoal whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-charcoal/45 hover:bg-charcoal/5"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </AppLink>

          <nav aria-label="Breadcrumb" className="hidden items-center gap-2 text-xs text-charcoal-soft sm:flex">
            <AppLink to="/" className="transition-colors hover:text-charcoal">
              Home
            </AppLink>
            <span aria-hidden="true">/</span>
            <AppLink to="/blog" className="transition-colors hover:text-charcoal">
              Blog
            </AppLink>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-tea">{post.category}</span>
          </nav>
        </div>

        {/* Article header */}
        <header className="animate-fade-up mt-8 max-w-4xl">
          <p className="text-xs font-medium text-charcoal-soft sm:text-sm">
            <span className="font-semibold text-tea">{post.category}</span>{' '}
            <span aria-hidden="true">·</span>{' '}
            <time dateTime={post.publishedIso}>{post.publishedDate}</time>{' '}
            <span aria-hidden="true">·</span> {post.readTime}
          </p>

          <h1 className="mt-4 text-[clamp(2.05rem,4vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-charcoal text-balance">
            {post.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal-soft sm:text-lg">
            {post.excerpt}
          </p>

          <p className="mt-6 border-t border-charcoal/12 pt-4 text-xs font-medium text-charcoal-soft">
            By <span className="font-semibold text-charcoal">{post.author}</span>{' '}
            <span aria-hidden="true">·</span> {post.authorLocation}
          </p>
        </header>

        {/* Full-width 16:9 editorial hero photograph */}
        <figure className="mt-9">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-[2rem] bg-cream-deep shadow-[0_24px_58px_-24px_rgba(41,37,34,0.28)]">
            <ResilientImage
              src={post.coverImage}
              alt={post.coverAlt}
              loading="eager"
              fallbackLabel={post.category}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <figcaption className="mt-3 text-xs leading-relaxed text-charcoal-soft sm:text-[0.8125rem]">
            {post.coverCaption}
          </figcaption>
        </figure>

        {/* Mobile collapsible table of contents */}
        {headings.length > 0 && (
          <details className="mt-8 rounded-2xl bg-cream-deep/70 p-5 lg:hidden">
            <summary className="flex min-h-[36px] cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-charcoal">
              <span>In this article</span>
              <ChevronDown className="h-4 w-4 text-tea shrink-0" />
            </summary>
            <ol className="mt-4 space-y-2.5 border-t border-charcoal/10 pt-4 text-sm text-charcoal-soft">
              {headings.map((heading) => (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    className="block py-0.5 leading-snug transition-colors hover:text-tea"
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ol>
          </details>
        )}

        {/* Main reading body + desktop sticky sidebar */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          {/* Prose column */}
          <div className="max-w-[70ch] lg:col-span-8">
            <div className="[&>*:first-child]:mt-0">
              {post.blocks.map((block, index) => (
                <ArticleContentBlock key={index} block={block} onSelectDrink={onSelectDrink} />
              ))}
            </div>

            {/* Dedicated visible FAQ section for readers and answer engines */}
            {post.faqs.length > 0 && (
              <section
                id="faq"
                aria-labelledby="faq-heading"
                className="mt-14 scroll-mt-24 border-t border-charcoal/15 pt-12"
              >
                <p className="text-xs font-semibold text-tea">Quick Answers</p>
                <h2
                  id="faq-heading"
                  className="mt-2.5 text-2xl font-bold leading-snug tracking-tight text-charcoal sm:text-[1.75rem] text-balance"
                >
                  {post.faqHeading}
                </h2>
                <div className="mt-7 divide-y divide-charcoal/12 border-y border-charcoal/12">
                  {post.faqs.map((item) => (
                    <div key={item.question} className="py-6 first:pt-5 last:pb-5">
                      <h3 className="text-lg font-bold leading-snug tracking-tight text-charcoal sm:text-[1.15rem]">
                        {item.question}
                      </h3>
                      <p className="mt-2.5 text-[0.98rem] leading-[1.78] text-charcoal-soft sm:text-[1.02rem]">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Quiet unboxed topics list */}
            <div className="mt-12 border-t border-charcoal/12 pt-6">
              <p className="text-xs leading-relaxed text-charcoal-soft">
                <span className="font-semibold text-charcoal">Topics: </span>
                {post.keywords.map((keyword, idx) => (
                  <Fragment key={keyword}>
                    {idx > 0 && <span aria-hidden="true"> · </span>}
                    <span>{keyword}</span>
                  </Fragment>
                ))}
              </p>
            </div>

            {/* Bottom Back to Blog actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <AppLink
                to="/blog"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-tea px-6 py-3 text-sm font-semibold text-cream whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-tea-dark"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Blog
              </AppLink>
              <AppLink
                to="/#drinks"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-charcoal/25 px-6 py-3 text-sm font-semibold text-charcoal whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-charcoal/5"
              >
                Explore Our Drinks
                <ArrowRight className="h-4 w-4" />
              </AppLink>
            </div>
          </div>

          {/* Sticky editorial sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-24">
              {headings.length > 0 && (
                <div className="hidden border-t border-charcoal/12 pt-5 lg:block">
                  <p className="text-xs font-semibold text-tea">In this article</p>
                  <ol className="mt-3.5 space-y-2.5 text-[0.84rem] leading-snug text-charcoal-soft">
                    {headings.map((heading) => (
                      <li key={heading.id}>
                        <a
                          href={`#${heading.id}`}
                          className="block py-0.5 transition-colors duration-150 hover:text-charcoal"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {featuredDrinks.length > 0 && (
                <div className="border-t border-charcoal/12 pt-5">
                  <p className="text-xs font-semibold text-tea">Featured in this story</p>
                  <div className="mt-4 space-y-3.5">
                    {featuredDrinks.map((drink) => (
                      <button
                        key={drink.id}
                        type="button"
                        onClick={() => onSelectDrink(drink.id)}
                        className="group flex w-full items-center gap-4 rounded-2xl bg-cream-light p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-cream-deep/60"
                      >
                        <div className="h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-cream-soft">
                          <ResilientImage
                            src={drink.image}
                            alt=""
                            fallbackLabel={drink.name}
                            className="h-full w-full object-cover object-center"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-sm font-bold text-charcoal truncate">
                            {drink.name}
                          </p>
                          <p className="mt-0.5 text-xs text-charcoal-soft truncate">
                            {drink.subtitle}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-tea transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t border-charcoal/12 pt-5">
                <p className="text-xs font-semibold text-tea">Share this story</p>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-charcoal/20 px-4 py-2.5 text-xs font-semibold text-charcoal whitespace-nowrap transition-colors duration-150 hover:bg-charcoal/5"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-4 w-4 text-tea" />
                      Article link copied
                    </>
                  ) : (
                    <>
                      <Link2 className="h-4 w-4" />
                      Copy article link
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-[1.75rem] bg-tea p-6 text-cream">
                <p className="text-xs font-semibold text-cream/90">Find Your Chill</p>
                <p className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-balance">
                  WHAT&apos;S YOUR CHILLCHA VIBE?
                </p>
                <p className="mt-2 text-xs leading-relaxed text-cream/85">
                  Take our four-question quiz to match your mood with one of six signature drinks.
                </p>
                <AppLink
                  to="/#quiz"
                  className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-peach px-5 py-2.5 text-xs font-semibold text-charcoal whitespace-nowrap transition-colors duration-150 hover:bg-peach-deep"
                >
                  Take the Quiz
                  <ArrowRight className="h-4 w-4" />
                </AppLink>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* Continue Reading related articles */}
      <section className="bg-cream-deep/65 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-tea">Continue Reading</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                MORE FROM THE CHILL JOURNAL.
              </h2>
            </div>
            <AppLink
              to="/blog"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-tea whitespace-nowrap transition-colors hover:text-tea-dark"
            >
              All Blog Articles
              <ArrowRight className="h-4 w-4" />
            </AppLink>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
            {relatedPosts.map((related) => (
              <article
                key={related.slug}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-cream-light shadow-[0_14px_34px_-18px_rgba(41,37,34,0.16)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_22px_44px_-20px_rgba(41,37,34,0.22)]"
              >
                <div aria-hidden="true" className={`h-2 w-full ${related.accentBarClass}`} />
                <AppLink
                  to={`/blog/${related.slug}`}
                  aria-label={`Read article: ${related.title}`}
                  className="block aspect-[16/10] w-full overflow-hidden bg-cream-soft"
                >
                  <ResilientImage
                    src={related.coverImage}
                    alt={related.coverAlt}
                    fallbackLabel={related.category}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </AppLink>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-charcoal-soft">
                    <span className="font-semibold text-tea">{related.category}</span>{' '}
                    <span aria-hidden="true">·</span> {related.readTime}
                  </p>
                  <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-charcoal text-balance">
                    <AppLink
                      to={`/blog/${related.slug}`}
                      className="transition-colors duration-150 hover:text-tea"
                    >
                      {related.title}
                    </AppLink>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-soft">
                    {related.excerpt}
                  </p>
                  <div className="mt-auto pt-5">
                    <AppLink
                      to={`/blog/${related.slug}`}
                      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${related.buttonClass}`}
                    >
                      Read More<span className="sr-only">: {related.title}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </AppLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

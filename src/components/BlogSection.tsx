import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import { AppLink } from '../lib/router';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

export function BlogSection() {
  return (
    <section id="blog" className="bg-cream-deep/65 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-tea">The Chill Journal</p>
              <h2 className="mt-3 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-tight text-charcoal text-balance">
                STORIES, SIPS &amp; GUIDES.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal-soft sm:text-[0.975rem]">
                Explore beverage trends, warm-weather hydration tips, and the evolving story of
                chai culture in India.
              </p>
            </div>

            <AppLink
              to="/blog"
              className="group inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-charcoal/25 px-5 py-2.5 text-sm font-semibold text-charcoal whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-charcoal/55 hover:bg-charcoal/5"
            >
              View All Articles
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </AppLink>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-cream-light shadow-[0_14px_34px_-18px_rgba(41,37,34,0.18)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_46px_-20px_rgba(41,37,34,0.24)]"
              >
                <div aria-hidden="true" className={`h-2 w-full ${post.accentBarClass}`} />

                <AppLink
                  to={`/blog/${post.slug}`}
                  aria-label={`Read article: ${post.title}`}
                  className="block aspect-[16/10] w-full overflow-hidden bg-cream-soft focus-visible:outline-offset-[-4px]"
                >
                  <ResilientImage
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fallbackLabel={post.category}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </AppLink>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-charcoal-soft">
                    <span className="font-semibold text-tea">{post.category}</span>{' '}
                    <span aria-hidden="true">·</span> {post.readTime}{' '}
                    <span aria-hidden="true">·</span>{' '}
                    <time dateTime={post.publishedIso}>{post.publishedDate}</time>
                  </p>

                  <h3 className="mt-2.5 text-[1.3rem] font-bold leading-snug tracking-tight text-charcoal text-balance">
                    <AppLink
                      to={`/blog/${post.slug}`}
                      className="transition-colors duration-150 hover:text-tea"
                    >
                      {post.title}
                    </AppLink>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto pt-6">
                    <AppLink
                      to={`/blog/${post.slug}`}
                      className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.98] ${post.buttonClass}`}
                    >
                      Read More<span className="sr-only">: {post.title}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </AppLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

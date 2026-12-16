import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  AtSign,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Instagram,
  X,
  Youtube,
} from 'lucide-react';
import { COMMUNITY_POSTS, DRINKS, type CommunityPost, type DrinkId } from '../data/chillchaData';
import { AppLink } from '../lib/router';
import { MintSprigAccent } from './BotanicalAccents';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface CommunitySectionProps {
  onSelectDrink: (id: DrinkId) => void;
}

function PostVisual({ post, isModal = false }: { post: CommunityPost; isModal?: boolean }) {
  if (post.variant === 'quote') {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-between p-6 text-center text-charcoal sm:p-8 ${
          post.surfaceClass ?? 'bg-peach'
        }`}
      >
        <p className="text-xs font-semibold tracking-wide text-charcoal/80">{post.handle}</p>
        <div className="flex flex-col items-center">
          <MintSprigAccent className={isModal ? 'mb-4 h-14 w-14' : 'mb-3 h-10 w-10 sm:h-12 sm:w-12'} />
          <p
            className={`font-display font-bold leading-[1.02] tracking-tight text-balance ${
              isModal ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl lg:text-4xl'
            }`}
          >
            {post.quoteHeadline}
          </p>
          {post.quoteSubline && (
            <p className={`mt-3 max-w-[22ch] text-charcoal/85 ${isModal ? 'text-sm' : 'text-xs sm:text-sm'}`}>
              {post.quoteSubline}
            </p>
          )}
        </div>
        <p className="text-xs font-semibold text-charcoal/75">#ChillWithChillcha</p>
      </div>
    );
  }

  if (post.variant === 'poster' && post.image) {
    return (
      <div
        className={`flex h-full w-full flex-col justify-between p-5 text-charcoal sm:p-6 ${
          post.surfaceClass ?? 'bg-matcha'
        }`}
      >
        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-charcoal/80">
          <span>{post.quoteSubline}</span>
          <span>CHILLCHA</span>
        </div>
        <div className="mx-auto my-3 aspect-[4/4.2] w-[62%] overflow-hidden rounded-2xl bg-cream-soft">
          <ResilientImage
            src={post.image}
            alt={post.imageAlt}
            fallbackLabel={post.quoteSubline ?? 'CHILLCHA'}
            className="h-full w-full object-cover object-center"
          />
        </div>
        <p
          className={`text-center font-display font-bold leading-none tracking-tight ${
            isModal ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-2xl'
          }`}
        >
          {post.quoteHeadline}
        </p>
      </div>
    );
  }

  return (
    <ResilientImage
      src={post.image ?? ''}
      alt={post.imageAlt}
      fallbackLabel={post.location}
      className="h-full w-full object-cover object-center"
    />
  );
}

export function CommunitySection({ onSelectDrink }: CommunitySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [copiedTag, setCopiedTag] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const activePost = activeIndex !== null ? COMMUNITY_POSTS[activeIndex] : null;
  const featuredDrink = activePost
    ? DRINKS.find((drink) => drink.id === activePost.featuredDrinkId)
    : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % COMMUNITY_POSTS.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + COMMUNITY_POSTS.length) % COMMUNITY_POSTS.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  const handleCopyHashtag = async () => {
    try {
      await navigator.clipboard.writeText('#ChillWithChillcha');
    } catch {
      // Clipboard API may be unavailable in restricted frames; still provide UI acknowledgement.
    }
    setCopiedTag(true);
    window.setTimeout(() => setCopiedTag(false), 2200);
  };

  return (
    <section id="community" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-tea">#ChillWithChillcha</p>
              <h2 className="mt-3 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-tight text-charcoal text-balance">
                JOIN THE CHILL CLUB.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal-soft sm:text-[0.975rem]">
                Follow along at <span className="font-semibold text-charcoal">@chillchaclub</span>{' '}
                for colourful pours, behind-the-scenes flavour drops, and campus chill moments. Tag
                your snapshots with <span className="font-semibold text-tea">#ChillWithChillcha</span>{' '}
                to say hi.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyHashtag}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-xs font-semibold text-cream whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-tea sm:text-[0.8125rem]"
              >
                {copiedTag ? (
                  <>
                    <Check className="h-4 w-4 text-matcha" />
                    Copied #ChillWithChillcha
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy #ChillWithChillcha
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <AppLink
                  to="/contact"
                  aria-label="Instagram handle on CHILLCHA Contact page"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-colors duration-150 hover:border-charcoal hover:bg-charcoal hover:text-cream"
                >
                  <Instagram className="h-4 w-4" />
                </AppLink>
                <AppLink
                  to="/contact"
                  aria-label="Threads updates via CHILLCHA Contact page"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-colors duration-150 hover:border-charcoal hover:bg-charcoal hover:text-cream"
                >
                  <AtSign className="h-4 w-4" />
                </AppLink>
                <AppLink
                  to="/contact"
                  aria-label="YouTube updates via CHILLCHA Contact page"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-colors duration-150 hover:border-charcoal hover:bg-charcoal hover:text-cream"
                >
                  <Youtube className="h-4 w-4" />
                </AppLink>
              </div>
            </div>
          </div>

          {/* 6-tile Instagram-style campaign grid */}
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-5">
            {COMMUNITY_POSTS.map((post, index) => (
              <button
                key={post.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open campaign post: ${post.location}`}
                className="group relative aspect-square overflow-hidden rounded-3xl bg-cream-soft text-left focus-visible:outline-offset-2"
              >
                <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                  <PostVisual post={post} />
                </div>

                {/* Hover preview scrim */}
                <div className="absolute inset-0 flex flex-col justify-between bg-charcoal/65 p-5 text-cream opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <p className="text-xs font-semibold text-peach">{post.location}</p>
                  <div>
                    <p className="line-clamp-3 text-xs leading-relaxed text-cream/95 sm:text-sm">
                      {post.caption}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-cream">
                      View post
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Interactive campaign post lightbox modal */}
      {activePost && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Campaign post by ${activePost.handle}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            aria-hidden="true"
            onClick={() => setActiveIndex(null)}
            className="animate-backdrop-in fixed inset-0 bg-charcoal/65 backdrop-blur-[2px]"
          />

          <div className="animate-step-in relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[2rem] bg-cream shadow-2xl md:grid-cols-12 md:overflow-hidden">
            <div className="aspect-square bg-cream-soft md:col-span-6">
              <PostVisual post={activePost} isModal />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-charcoal/12 pb-4">
                  <div>
                    <p className="font-display text-base font-bold text-charcoal">
                      {activePost.handle}
                    </p>
                    <p className="text-xs text-charcoal-soft">
                      {activePost.location} <span aria-hidden="true">·</span> Post{' '}
                      <span className="tabular-nums">
                        {activeIndex + 1}/{COMMUNITY_POSTS.length}
                      </span>
                    </p>
                  </div>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close post preview"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors duration-150 hover:bg-charcoal/5"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <p className="mt-5 text-sm leading-[1.75] text-charcoal sm:text-[0.95rem]">
                  {activePost.caption}
                </p>
                <p className="mt-4 text-xs font-semibold text-tea">{activePost.hashtags}</p>

                {featuredDrink && (
                  <div className="mt-6 border-t border-charcoal/12 pt-5">
                    <p className="text-xs text-charcoal-soft">Featured in this post</p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIndex(null);
                        onSelectDrink(featuredDrink.id);
                      }}
                      className={`mt-2.5 inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${featuredDrink.buttonClass}`}
                    >
                      Explore {featuredDrink.name}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-charcoal/12 pt-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + COMMUNITY_POSTS.length) % COMMUNITY_POSTS.length
                    )
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-charcoal/20 px-4 py-2 text-xs font-semibold text-charcoal transition-colors duration-150 hover:bg-charcoal/5"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % COMMUNITY_POSTS.length)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-cream transition-colors duration-150 hover:bg-tea"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

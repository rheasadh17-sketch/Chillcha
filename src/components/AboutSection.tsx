import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MEDIA } from '../data/chillchaData';
import { AppLink } from '../lib/router';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

const PILLARS = [
  {
    index: '01.',
    title: 'Our Mission',
    body: 'Bring colour, creativity, and genuine refreshment to everyday routines by uniting the timeless warmth of chai with lively iced chai and modern iced teas.',
  },
  {
    index: '02.',
    title: 'Our Vision',
    body: 'Build the most joyful contemporary tea culture for a generation that chooses flavour, authenticity, and real hangout moments over ordinary drinks.',
  },
  {
    index: '03.',
    title: 'Brand Values',
    meta: 'Creativity · Taste · Everyday Joy · Convenience · Personality',
    body: 'Everything we pour starts with memorable flavour pairings, playful visual storytelling, and an approachable spirit anyone can make their own.',
  },
] as const;

interface AboutSectionProps {
  asPage?: boolean;
}

export function AboutSection({ asPage = false }: AboutSectionProps) {
  const PillarHeading = asPage ? 'h2' : 'h3';

  return (
    <section
      id="about"
      className={asPage ? 'bg-cream pb-20 pt-8 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-14' : 'bg-cream py-20 sm:py-24 lg:py-28'}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {asPage && (
          <AppLink
            to="/"
            className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-tea whitespace-nowrap transition-colors duration-150 hover:text-tea-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </AppLink>
        )}

        <Reveal immediate={asPage}>
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left: Authentic lifestyle café photograph */}
            <div className="flex flex-col lg:col-span-6">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-[2rem] bg-cream-deep sm:min-h-[380px] lg:min-h-[440px]">
                <ResilientImage
                  src={MEDIA.cafeFriends}
                  alt="Three young Indian friends laughing and toasting iced chai, peach, and berry iced tea at a sunlit wooden café table"
                  loading={asPage ? 'eager' : 'lazy'}
                  fallbackLabel="Friends at the Café"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <p className="mt-3 text-xs text-charcoal-soft">
                Slow mornings, shared tables, and chilled pours made for good company.
              </p>
            </div>

            {/* Right: Brand introduction & story */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold text-tea">About CHILLCHA</p>

              {asPage ? (
                <h1 className="mt-3 max-w-xl text-[clamp(2.2rem,3.9vw,3.45rem)] font-bold leading-[1.06] tracking-tight text-charcoal text-balance">
                  NOT JUST CHAI — ICED CHAI IN INDIA, REIMAGINED.
                </h1>
              ) : (
                <h2 className="mt-3 max-w-lg text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-tight text-charcoal text-balance">
                  NOT JUST CHAI. IT&apos;S A WHOLE VIBE.
                </h2>
              )}

              <div className="mt-6 space-y-4 max-w-[60ch] text-[0.975rem] leading-[1.7] text-charcoal-soft">
                <p>
                  For generations,{' '}
                  <AppLink
                    to="/blog/evolution-of-indian-beverages"
                    className="font-semibold text-tea underline decoration-tea/40 underline-offset-[3px] transition-colors duration-150 hover:text-tea-dark hover:decoration-tea-dark"
                  >
                    Indian chai culture
                  </AppLink>{' '}
                  has been more than what&apos;s inside the cup—it&apos;s the pause between
                  lectures, the excuse to gather with friends, and the rhythm of everyday life.
                </p>
                <p>
                  CHILLCHA celebrates that enduring love for chai and reimagines it for how young
                  people sip today. We bring together comforting iced chai in India and bright,
                  fruit-forward{' '}
                  {asPage ? (
                    <AppLink
                      to="/#drinks"
                      className="font-semibold text-tea underline decoration-tea/40 underline-offset-[3px] transition-colors duration-150 hover:text-tea-dark hover:decoration-tea-dark"
                    >
                      flavoured iced teas
                    </AppLink>
                  ) : (
                    'flavoured iced teas'
                  )}{' '}
                  in one bold, colourful collection of refreshing beverages.
                </p>
                <p>
                  Whether you reach for slow-brewed cardamom chai over ice or a crisp splash of
                  peach, mango, berry, or lemon-mint, CHILLCHA turns routine refreshment into a
                  moment you actually look forward to.
                </p>
              </div>

              {asPage ? (
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <AppLink
                    to="/#drinks"
                    className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-tea px-6 py-3 text-sm font-semibold text-cream whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-tea-dark"
                  >
                    Explore Our Drinks
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </AppLink>
                  <AppLink
                    to="/blog"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-charcoal/25 px-6 py-3 text-sm font-semibold text-charcoal whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-charcoal/5"
                  >
                    Read The Chill Journal
                  </AppLink>
                  <AppLink
                    to="/contact"
                    className="inline-flex min-h-[44px] items-center text-sm font-semibold text-tea underline decoration-tea/40 underline-offset-4 whitespace-nowrap transition-colors duration-150 hover:text-tea-dark hover:decoration-tea-dark"
                  >
                    Contact CHILLCHA
                  </AppLink>
                </div>
              ) : (
                <div className="mt-6">
                  <AppLink
                    to="/about"
                    className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-tea whitespace-nowrap transition-colors duration-150 hover:text-tea-dark"
                  >
                    Read the CHILLCHA brand story
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </AppLink>
                </div>
              )}
            </div>
          </div>

          {/* Mission, Vision, Values — open editorial grid separated by hairlines */}
          <div className="mt-16 grid grid-cols-1 gap-10 border-t border-charcoal/12 pt-12 md:grid-cols-3 md:gap-8 lg:mt-20 lg:gap-12">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="flex flex-col">
                <span className="font-display text-lg font-bold text-tea tabular-nums">
                  {pillar.index}
                </span>
                <PillarHeading className="mt-2 text-xl font-bold tracking-tight text-charcoal">
                  {pillar.title}
                </PillarHeading>
                {'meta' in pillar && (
                  <p className="mt-2 text-xs font-semibold text-tea leading-relaxed">
                    {pillar.meta}
                  </p>
                )}
                <p className="mt-3 text-sm leading-[1.7] text-charcoal-soft">{pillar.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

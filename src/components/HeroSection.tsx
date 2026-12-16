import { ArrowRight } from 'lucide-react';
import { DRINKS, MEDIA, type DrinkId } from '../data/chillchaData';
import { AppLink } from '../lib/router';
import { IceCubeAccent, MintSprigAccent, PeachWedgeAccent } from './BotanicalAccents';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onSelectDrink: (id: DrinkId) => void;
}

export function HeroSection({ onSelectDrink }: HeroSectionProps) {
  return (
    <section id="home" className="relative overflow-x-clip bg-cream">
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-8 sm:px-8 sm:pt-12 lg:px-10 lg:pb-20 lg:pt-14">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Headline & Actions */}
          <div className="animate-fade-up flex flex-col justify-center lg:col-span-6 lg:pr-4">
            <p className="text-sm font-semibold tracking-wide text-tea">
              Sip. Chill. Repeat. <span aria-hidden="true">·</span> Your chai, your vibe
            </p>

            <h1 className="mt-4 max-w-[15ch] text-[clamp(2.45rem,4.35vw,3.95rem)] font-bold leading-[1.03] tracking-tight text-charcoal text-balance">
              YOUR VIBE. FLAVOURED ICED TEA IN INDIA.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-charcoal-soft sm:text-[1.0625rem]">
              From classic iced chai moods to crisp fruit-forward summer coolers, discover
              refreshing beverages across India crafted for every hangout with CHILLCHA.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <a
                href="#drinks"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-tea px-7 py-3 text-sm font-semibold text-cream whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-tea-dark active:scale-[0.98]"
              >
                Explore Our Drinks
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <AppLink
                to="/about"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-charcoal/25 px-7 py-3 text-sm font-semibold text-charcoal whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-charcoal/50 hover:bg-charcoal/5 active:scale-[0.98]"
              >
                About Us
              </AppLink>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-charcoal/10 pt-6 text-[0.8125rem] font-medium text-charcoal-soft">
              <span>6 signature blends</span>
              <span aria-hidden="true" className="text-tea/50">·</span>
              <span>Chai &amp; iced tea</span>
              <span aria-hidden="true" className="text-tea/50">·</span>
              <span>Crafted for good times</span>
            </div>
          </div>

          {/* Right column: Dominant hero campaign photography with gentle animated botanical accents */}
          <div className="relative lg:col-span-6">
            <PeachWedgeAccent className="pointer-events-none absolute -left-5 -top-5 z-10 hidden h-14 w-14 animate-float-slow sm:block lg:-left-6 lg:-top-6 lg:h-16 lg:w-16" />
            <MintSprigAccent className="pointer-events-none absolute -bottom-5 -right-4 z-10 hidden h-16 w-16 animate-float-delayed sm:block lg:-bottom-6 lg:-right-5 lg:h-[72px] lg:w-[72px]" />
            <IceCubeAccent className="pointer-events-none absolute -right-4 top-10 z-10 hidden h-11 w-11 animate-float-slow lg:block" />

            <div className="relative h-full min-h-[320px] overflow-hidden rounded-[2rem] bg-cream-deep shadow-[0_24px_60px_-22px_rgba(112,69,47,0.32)] sm:min-h-[420px] lg:min-h-[500px]">
              <ResilientImage
                src={MEDIA.heroLineup}
                alt="Four tall clear glasses of CHILLCHA iced milk chai, peach iced tea, mixed berry iced tea, and lemon mint iced tea arranged on a sunlit cream stone table with fresh fruit and mint"
                loading="eager"
                fallbackLabel="CHILLCHA Signature Lineup"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Interactive tea-brown flavour index band */}
      <div className="bg-tea text-cream">
        <div className="no-scrollbar mx-auto flex max-w-7xl items-center justify-start gap-x-5 overflow-x-auto px-5 py-4 sm:px-8 lg:justify-between lg:px-10">
          {DRINKS.map((drink, index) => (
            <div key={drink.id} className="flex items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={() => onSelectDrink(drink.id)}
                className="font-display min-h-[40px] rounded-md px-1 text-sm font-semibold tracking-wide text-cream/95 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-peach sm:text-[0.95rem]"
              >
                {drink.name}
              </button>
              {index < DRINKS.length - 1 && (
                <span aria-hidden="true" className="text-cream/40 select-none">
                  /
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

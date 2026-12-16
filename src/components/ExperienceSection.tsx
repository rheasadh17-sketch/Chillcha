import { ArrowRight } from 'lucide-react';
import { MEDIA, type DrinkId } from '../data/chillchaData';
import { ClinkingGlassesIllustration } from './BotanicalAccents';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface ExperienceSectionProps {
  onSelectDrink: (id: DrinkId) => void;
}

export function ExperienceSection({ onSelectDrink }: ExperienceSectionProps) {
  return (
    <section id="experience" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-tea">The CHILLCHA Experience</p>
              <h2 className="mt-3 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-tight text-charcoal text-balance">
                GOOD TIMES. GREAT SIPS.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-charcoal-soft sm:text-[0.975rem]">
              From golden-hour terrace hangs to sunny café corners, CHILLCHA is designed for every
              break, playlist, and laugh shared with your favourite people.
            </p>
          </div>

          {/* Asymmetric editorial campaign grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Row 1 Left: Wide marquee rooftop hangout photo */}
            <figure className="group relative min-h-[320px] overflow-hidden rounded-[2rem] bg-charcoal sm:min-h-[400px] lg:col-span-8 lg:h-[440px]">
              <ResilientImage
                src={MEDIA.summerRooftop}
                alt="Four young friends relaxing on cushions and a picnic blanket on a sunlit rooftop terrace at golden hour, laughing and holding colourful iced tea glasses"
                fallbackLabel="Golden Hour Terrace"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-transparent p-6 pt-20 text-cream sm:p-8">
                <p className="text-xs font-medium tracking-[0.02em] text-peach">
                  Friends &amp; sunset hangs
                </p>
                <p className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-[1.65rem]">
                  Rooftop tables, endless playlists, chilled glasses.
                </p>
              </figcaption>
            </figure>

            {/* Row 1 Right: Berry pink editorial poster tile */}
            <div className="flex flex-col justify-between rounded-[2rem] bg-berry p-7 text-charcoal sm:p-8 lg:col-span-4 lg:h-[440px]">
              <div>
                <p className="text-xs font-semibold text-charcoal/80">Everyday ritual</p>
                <h3 className="mt-2 text-2xl font-bold leading-snug tracking-tight sm:text-[1.7rem] text-balance">
                  Made for college lawns, sunny benches, and slow afternoons.
                </h3>
              </div>

              <ClinkingGlassesIllustration className="mx-auto my-4 w-44 max-w-full" />

              <a
                href="#quiz"
                className="group inline-flex min-h-[44px] w-fit items-center gap-2 text-sm font-semibold text-charcoal whitespace-nowrap transition-colors duration-150 hover:text-tea-dark"
              >
                Match a drink to your mood
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

            {/* Row 2 Left: Summer refreshment beverage photography */}
            <figure className="group relative min-h-[300px] overflow-hidden rounded-[2rem] bg-charcoal lg:col-span-4 lg:h-[360px]">
              <ResilientImage
                src={MEDIA.heroLineup}
                alt="Close-up of frosted iced tea glasses filled with fresh berries, lemon slices, peach wedges, and mint leaves glistening in warm sunlight"
                fallbackLabel="Summer Refreshment"
                className="h-full w-full object-cover object-right transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent p-6 pt-16 text-cream">
                <p className="text-xs font-medium tracking-[0.02em] text-matcha">
                  Summer refreshment
                </p>
                <p className="mt-1 font-display text-xl font-bold tracking-tight">
                  Bright fruit notes &amp; crisp ice clinks.
                </p>
              </figcaption>
            </figure>

            {/* Row 2 Center: Café-inspired hangout scene */}
            <figure className="group relative min-h-[300px] overflow-hidden rounded-[2rem] bg-charcoal lg:col-span-4 lg:h-[360px]">
              <ResilientImage
                src={MEDIA.cafeFriends}
                alt="Three college friends smiling and clinking iced milk chai and fruit iced tea glasses at a sunlit wooden café table"
                fallbackLabel="Café Culture"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent p-6 pt-16 text-cream">
                <p className="text-xs font-medium tracking-[0.02em] text-peach">
                  Café-inspired scenes
                </p>
                <p className="mt-1 font-display text-xl font-bold tracking-tight">
                  Your favourite chai spot, chilled for today.
                </p>
              </figcaption>
            </figure>

            {/* Row 2 Right: Matcha green college hangout pairing tile */}
            <div className="flex flex-col justify-between rounded-[2rem] bg-matcha p-7 text-charcoal lg:col-span-4 lg:h-[360px]">
              <div>
                <p className="text-xs font-semibold text-charcoal/80">College hangout moments</p>
                <h3 className="mt-2 text-2xl font-bold leading-snug tracking-tight text-balance">
                  Two crowd favourites between lectures.
                </h3>
              </div>

              <div className="my-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onSelectDrink('mango-masti')}
                  className="group overflow-hidden rounded-2xl bg-cream-soft text-left transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-square overflow-hidden">
                    <ResilientImage
                      src="/src/assets/images/drink_mango_masti.jpg"
                      alt="Mango Masti iced tea cooler"
                      fallbackLabel="Mango Masti"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="px-2.5 py-2 font-display text-xs font-bold text-charcoal truncate">
                    MANGO MASTI
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectDrink('choco-chai')}
                  className="group overflow-hidden rounded-2xl bg-cream-soft text-left transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-square overflow-hidden">
                    <ResilientImage
                      src="/src/assets/images/drink_choco_chai.jpg"
                      alt="Choco Chai iced chocolate spiced chai"
                      fallbackLabel="Choco Chai"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="px-2.5 py-2 font-display text-xs font-bold text-charcoal truncate">
                    CHOCO CHAI
                  </p>
                </button>
              </div>

              <p className="text-xs font-medium text-charcoal/80">
                Tap either glass to open its full tasting card.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

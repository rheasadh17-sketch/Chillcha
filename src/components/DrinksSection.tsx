import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DRINKS, type DrinkCategory, type DrinkId } from '../data/chillchaData';
import { AppLink } from '../lib/router';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface DrinksSectionProps {
  onSelectDrink: (id: DrinkId) => void;
}

type FilterValue = 'all' | DrinkCategory;

const FILTER_OPTIONS: { value: FilterValue; label: string; count: number }[] = [
  { value: 'all', label: 'All Drinks', count: DRINKS.length },
  {
    value: 'chai',
    label: 'Chai & Creamy',
    count: DRINKS.filter((d) => d.category === 'chai').length,
  },
  {
    value: 'iced-tea',
    label: 'Fruity & Crisp',
    count: DRINKS.filter((d) => d.category === 'iced-tea').length,
  },
];

export function DrinksSection({ onSelectDrink }: DrinksSectionProps) {
  const [filter, setFilter] = useState<FilterValue>('all');

  const visibleDrinks =
    filter === 'all' ? DRINKS : DRINKS.filter((drink) => drink.category === filter);

  return (
    <section id="drinks" className="bg-cream-deep/65 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-tea">Explore Our Drinks</p>
              <h2 className="mt-3 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-tight text-charcoal text-balance">
                FIND YOUR PERFECT CHILL.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal-soft sm:text-[0.975rem]">
                Six signature blends spanning creamy iced chai and bright fruit{' '}
                <AppLink
                  to="/blog/summer-refreshing-drinks"
                  className="font-semibold text-tea underline decoration-tea/40 underline-offset-[3px] transition-colors duration-150 hover:text-tea-dark hover:decoration-tea-dark"
                >
                  summer coolers
                </AppLink>
                —each with its own colour, flavour profile, and mood. Select any drink for full
                tasting notes, or{' '}
                <AppLink
                  to="/#quiz"
                  className="font-semibold text-tea underline decoration-tea/40 underline-offset-[3px] transition-colors duration-150 hover:text-tea-dark hover:decoration-tea-dark"
                >
                  take the vibe quiz
                </AppLink>
                .
              </p>
            </div>

            {/* Interactive segmented filter control */}
            <div
              role="group"
              aria-label="Filter drinks by base"
              className="inline-flex w-fit items-center gap-1 rounded-full bg-cream p-1 border border-charcoal/10 overflow-x-auto max-w-full"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(option.value)}
                    className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 sm:text-[0.8125rem] ${
                      isActive
                        ? 'bg-charcoal text-cream'
                        : 'text-charcoal-soft hover:text-charcoal'
                    }`}
                  >
                    {option.label}{' '}
                    <span className={`tabular-nums ${isActive ? 'text-cream/75' : 'text-charcoal-soft/75'}`}>
                      ({option.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Uniform 3-column drink showcase grid */}
          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {visibleDrinks.map((drink) => (
              <article
                key={drink.id}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-cream-light shadow-[0_14px_34px_-18px_rgba(41,37,34,0.18)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_46px_-20px_rgba(41,37,34,0.24)]"
              >
                {/* Signature flavour colour top band */}
                <div aria-hidden="true" className={`h-2 w-full ${drink.accentBarClass}`} />

                {/* Studio beverage photography */}
                <button
                  type="button"
                  onClick={() => onSelectDrink(drink.id)}
                  aria-label={`Explore ${drink.name}`}
                  className="relative block aspect-[640/680] w-full overflow-hidden bg-cream-soft text-left focus-visible:outline-offset-[-4px]"
                >
                  <ResilientImage
                    src={drink.image}
                    alt={drink.imageAlt}
                    fallbackLabel={drink.name}
                    fallbackGradientClass={drink.fallbackGradientClass}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </button>

                {/* Identical structured card content */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-charcoal-soft">
                    {drink.subtitle} <span aria-hidden="true">·</span> {drink.personality}
                  </p>

                  <h3 className="mt-1.5 text-[1.45rem] font-bold tracking-tight text-charcoal">
                    {drink.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-soft">
                    {drink.shortDescription}
                  </p>

                  <dl className="mt-5 space-y-2.5 border-t border-charcoal/10 pt-4 text-xs leading-relaxed">
                    <div>
                      <dt className="inline font-semibold text-charcoal">Flavour: </dt>
                      <dd className="inline text-charcoal-soft">{drink.flavourProfile}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-charcoal">Ingredients: </dt>
                      <dd className="inline text-charcoal-soft">{drink.ingredientsSummary}</dd>
                    </div>
                  </dl>

                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => onSelectDrink(drink.id)}
                      className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.98] ${drink.buttonClass}`}
                    >
                      Explore<span className="sr-only"> {drink.name}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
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

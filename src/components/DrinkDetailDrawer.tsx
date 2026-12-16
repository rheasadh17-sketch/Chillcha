import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { DRINKS, type Drink, type DrinkId } from '../data/chillchaData';
import { ResilientImage } from './ResilientImage';

interface DrinkDetailDrawerProps {
  drink: Drink | null;
  onClose: () => void;
  onSelectDrink: (id: DrinkId) => void;
}

const STEP_INDICES = [1, 2, 3, 4, 5] as const;

export function DrinkDetailDrawer({ drink, onClose, onSelectDrink }: DrinkDetailDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!drink) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drink, onClose]);

  useEffect(() => {
    if (drink && panelRef.current) {
      panelRef.current.scrollTop = 0;
    }
  }, [drink]);

  if (!drink) return null;

  const currentIndex = DRINKS.findIndex((item) => item.id === drink.id);
  const prevDrink = DRINKS[(currentIndex - 1 + DRINKS.length) % DRINKS.length];
  const nextDrink = DRINKS[(currentIndex + 1) % DRINKS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drink-drawer-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="animate-backdrop-in fixed inset-0 bg-charcoal/55 backdrop-blur-[2px]"
      />

      {/* Slide-over detail panel */}
      <div
        ref={panelRef}
        className="animate-panel-in relative z-10 flex h-full w-full max-w-lg flex-col overflow-y-auto bg-cream shadow-2xl"
      >
        <div aria-hidden="true" className={`h-2 w-full shrink-0 ${drink.accentBarClass}`} />

        {/* Sticky top drawer bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-charcoal/10 bg-cream/95 px-6 py-4 backdrop-blur-md">
          <p className="text-xs font-semibold text-charcoal-soft tabular-nums">
            Drink {currentIndex + 1} of {DRINKS.length} <span aria-hidden="true">·</span>{' '}
            {drink.categoryLabel}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close drink details"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors duration-150 hover:bg-charcoal/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Visual + Content */}
        <div className="flex-1 px-6 pb-8 pt-6">
          <div className="mx-auto aspect-[640/660] max-w-[340px] overflow-hidden rounded-3xl bg-cream-soft">
            <ResilientImage
              src={drink.image}
              alt={drink.imageAlt}
              fallbackLabel={drink.name}
              fallbackGradientClass={drink.fallbackGradientClass}
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="mt-6">
            <p className="text-xs font-semibold text-tea">
              {drink.subtitle} <span aria-hidden="true">·</span> {drink.personality}
            </p>
            <h2
              id="drink-drawer-title"
              className="mt-1.5 text-3xl font-bold tracking-tight text-charcoal"
            >
              {drink.name}
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-charcoal-soft">{drink.story}</p>
          </div>

          {/* Flavour profile notes & accessible 5-step bars */}
          <div className="mt-7 border-t border-charcoal/12 pt-6">
            <h3 className="text-base font-bold text-charcoal">Flavour Profile</h3>
            <p className="mt-1 text-xs text-charcoal-soft">{drink.flavourProfile}</p>

            <div className="mt-4 space-y-3">
              {drink.meters.map((meter) => (
                <div key={meter.label}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-charcoal">{meter.label}</span>
                    <span className="text-charcoal-soft">{meter.descriptor}</span>
                  </div>
                  <div
                    role="img"
                    aria-label={`${meter.label}: ${meter.descriptor}, ${meter.level} out of 5`}
                    className="mt-1.5 grid grid-cols-5 gap-1.5"
                  >
                    {STEP_INDICES.map((step) => (
                      <span
                        key={step}
                        aria-hidden="true"
                        className={`h-2 rounded-full ${
                          step <= meter.level ? drink.meterFillClass : 'bg-charcoal/10'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ingredients */}
          <div className="mt-7 border-t border-charcoal/12 pt-6">
            <h3 className="text-base font-bold text-charcoal">What Goes Inside</h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-charcoal-soft sm:grid-cols-2">
              {drink.ingredients.map((item) => (
                <li key={item} className="leading-snug">
                  <span aria-hidden="true" className="mr-2 text-tea">
                    –
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Serving & Mood details */}
          <dl className="mt-7 space-y-4 border-t border-charcoal/12 pt-6 text-sm">
            <div>
              <dt className="font-semibold text-charcoal">Best Served</dt>
              <dd className="mt-1 leading-relaxed text-charcoal-soft">{drink.servingTip}</dd>
            </div>
            <div>
              <dt className="font-semibold text-charcoal">Ideal Moment</dt>
              <dd className="mt-1 leading-relaxed text-charcoal-soft">{drink.idealMoment}</dd>
            </div>
            <div>
              <dt className="font-semibold text-charcoal">Pairs Well With</dt>
              <dd className="mt-1 leading-relaxed text-charcoal-soft">{drink.pairingMood}</dd>
            </div>
          </dl>
        </div>

        {/* Footer next/previous drink switcher */}
        <div className="sticky bottom-0 flex items-center justify-between gap-3 border-t border-charcoal/12 bg-cream/95 px-6 py-4 backdrop-blur-md">
          <button
            type="button"
            onClick={() => onSelectDrink(prevDrink.id)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-charcoal/20 px-4 py-2 text-xs font-semibold text-charcoal whitespace-nowrap transition-colors duration-150 hover:bg-charcoal/5"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" />
            <span className="truncate max-w-[120px]">{prevDrink.name}</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectDrink(nextDrink.id)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-cream whitespace-nowrap transition-colors duration-150 hover:bg-tea"
          >
            <span className="truncate max-w-[120px]">{nextDrink.name}</span>
            <ChevronRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}

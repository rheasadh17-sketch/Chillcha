import { BRAND_VALUES, type BrandValue } from '../data/chillchaData';
import {
  BerryClusterAccent,
  MintSprigAccent,
  PeachWedgeAccent,
  StarAniseAccent,
} from './BotanicalAccents';
import { Reveal } from './Reveal';

function ValueAccent({ type }: { type: BrandValue['accentType'] }) {
  const shared = 'h-12 w-12 shrink-0';
  switch (type) {
    case 'anise':
      return <StarAniseAccent className={shared} />;
    case 'peach':
      return <PeachWedgeAccent className={shared} />;
    case 'berries':
      return <BerryClusterAccent className={shared} />;
    case 'mint':
      return <MintSprigAccent className={shared} />;
  }
}

export function WhyChillchaSection() {
  return (
    <section id="why" className="bg-cream-deep/65 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-tea">Why CHILLCHA?</p>
            <h2 className="mt-3 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-tight text-charcoal text-balance">
              WHY SETTLE FOR BORING SIPS?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-soft sm:text-[0.975rem]">
              Everyday drinks shouldn&apos;t feel repetitive or forgettable. Here is what shapes
              every blend in the CHILLCHA world.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
            {BRAND_VALUES.map((value) => (
              <div
                key={value.title}
                className={`flex flex-col justify-between rounded-[2rem] p-7 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 sm:p-9 ${value.surfaceClass} ${value.textClass}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-xl font-bold tabular-nums opacity-85">
                    {value.index}
                  </span>
                  <ValueAccent type={value.accentType} />
                </div>

                <div className="mt-10 sm:mt-12">
                  <h3 className="text-2xl font-bold tracking-tight sm:text-[1.7rem]">
                    {value.title}
                  </h3>
                  <p className={`mt-3 max-w-lg text-sm leading-[1.7] sm:text-[0.95rem] ${value.mutedTextClass}`}>
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

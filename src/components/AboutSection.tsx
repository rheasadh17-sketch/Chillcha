import { MEDIA } from '../data/chillchaData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

const PILLARS = [
  {
    index: '01.',
    title: 'Our Mission',
    body: 'Bring colour, creativity, and genuine refreshment to everyday routines by uniting the timeless warmth of chai with lively, modern iced teas.',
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

export function AboutSection() {
  return (
    <section id="about" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left: Authentic lifestyle café photograph */}
            <div className="flex flex-col lg:col-span-6">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-[2rem] bg-cream-deep sm:min-h-[380px] lg:min-h-[440px]">
                <ResilientImage
                  src={MEDIA.cafeFriends}
                  alt="Three cheerful young friends laughing and clinking chilled glasses of iced chai, peach iced tea, and berry iced tea at a sunlit modern café table"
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

              <h2 className="mt-3 max-w-lg text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-tight text-charcoal text-balance">
                NOT JUST CHAI. IT&apos;S A WHOLE VIBE.
              </h2>

              <div className="mt-6 space-y-4 max-w-[60ch] text-[0.975rem] leading-[1.7] text-charcoal-soft">
                <p>
                  For generations, chai has been more than what&apos;s inside the cup—it&apos;s
                  the pause between lectures, the excuse to gather with friends, and the rhythm of
                  everyday life.
                </p>
                <p>
                  CHILLCHA celebrates that enduring love for chai and reimagines it for how young
                  people sip today. We bring together comforting spiced milk tea traditions and
                  bright, fruit-forward iced tea coolers in one bold, colourful collection.
                </p>
                <p>
                  Whether you reach for slow-brewed cardamom chai over ice or a crisp splash of
                  peach, mango, berry, or lemon-mint, CHILLCHA turns routine refreshment into a
                  moment you actually look forward to.
                </p>
              </div>
            </div>
          </div>

          {/* Mission, Vision, Values — open editorial grid separated by hairlines */}
          <div className="mt-16 grid grid-cols-1 gap-10 border-t border-charcoal/12 pt-12 md:grid-cols-3 md:gap-8 lg:mt-20 lg:gap-12">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="flex flex-col">
                <span className="font-display text-lg font-bold text-tea tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-charcoal">
                  {pillar.title}
                </h3>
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

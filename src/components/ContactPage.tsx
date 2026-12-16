import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { SEO_PAGES } from '../data/seoMeta';
import { AppLink } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { ContactSection } from './ContactSection';

const SEO = SEO_PAGES['/contact'];

const QUICK_ROUTES = [
  {
    title: 'Explore Our Drinks',
    description: 'Browse all six CHILLCHA flavoured iced tea and iced chai blends.',
    to: '/#drinks',
    ctaLabel: 'Browse all six drinks',
  },
  {
    title: 'About CHILLCHA',
    description: 'Read our story, mission, vision, and brand values.',
    to: '/about',
    ctaLabel: 'Read the CHILLCHA story',
  },
  {
    title: 'The Chill Journal',
    description: 'Read guides on summer coolers, Gen Z drink trends, and chai culture.',
    to: '/blog',
    ctaLabel: 'Explore the blog',
  },
] as const;

export function ContactPage() {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: SEO.title,
      description: SEO.description,
      url: `${window.location.origin}${SEO.path}`,
      mainEntity: {
        '@type': 'Organization',
        name: 'CHILLCHA',
        email: 'hello@chillcha-example.com',
        areaServed: 'IN',
      },
    }),
    []
  );

  usePageSeo({
    title: SEO.title,
    description: SEO.description,
    path: SEO.path,
    image: SEO.image,
    type: SEO.type,
    keywords: [
      'refreshing beverages India',
      'CHILLCHA contact',
      'summer coolers India',
      'flavoured iced tea India',
    ],
    jsonLd,
  });

  return (
    <>
      <ContactSection asPage />

      <section className="bg-cream pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 border-t border-charcoal/12 pt-12 md:grid-cols-3 md:gap-8">
            {QUICK_ROUTES.map((item) => (
              <AppLink
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between rounded-3xl bg-cream-light p-6 transition-all duration-200 hover:-translate-y-1 hover:bg-cream-deep/65"
              >
                <div>
                  <h2 className="text-lg font-bold tracking-tight text-charcoal">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
                    {item.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-tea">
                  {item.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

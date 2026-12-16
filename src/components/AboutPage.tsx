import { useMemo } from 'react';
import { SEO_PAGES } from '../data/seoMeta';
import { usePageSeo } from '../lib/seo';
import { AboutSection } from './AboutSection';
import { WhyChillchaSection } from './WhyChillchaSection';

const SEO = SEO_PAGES['/about'];

export function AboutPage() {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: SEO.title,
      description: SEO.description,
      url: `${window.location.origin}${SEO.path}`,
      mainEntity: {
        '@type': 'Organization',
        name: 'CHILLCHA',
        slogan: 'Sip. Chill. Repeat.',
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
      'iced chai India',
      'Indian chai culture',
      'flavoured iced tea India',
      'refreshing beverages India',
      'CHILLCHA story',
    ],
    jsonLd,
  });

  return (
    <>
      <AboutSection asPage />
      <WhyChillchaSection />
    </>
  );
}

import { useMemo } from 'react';
import { MEDIA } from '../data/chillchaData';
import { usePageSeo } from '../lib/seo';
import { AboutSection } from './AboutSection';
import { WhyChillchaSection } from './WhyChillchaSection';

export function AboutPage() {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About CHILLCHA — Iced Chai India & Our Modern Tea Story',
      description:
        'Meet CHILLCHA—celebrating traditional Indian chai culture while crafting iced chai in India and flavoured iced teas made for modern hangouts.',
      url: `${window.location.origin}/about`,
      mainEntity: {
        '@type': 'Organization',
        name: 'CHILLCHA',
        slogan: 'Sip. Chill. Repeat.',
      },
    }),
    []
  );

  usePageSeo({
    title: 'About CHILLCHA — Iced Chai India & Modern Tea Story',
    description:
      'Meet CHILLCHA — celebrating Indian chai culture while crafting iced chai in India and flavoured iced teas made for refreshing everyday hangouts.',
    path: '/about',
    image: MEDIA.cafeFriends,
    type: 'website',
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

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BlogArticlePage } from './components/BlogArticlePage';
import { BlogIndexPage } from './components/BlogIndexPage';
import { BlogSection } from './components/BlogSection';
import { CommunitySection } from './components/CommunitySection';
import { ContactSection } from './components/ContactSection';
import { DrinkDetailDrawer } from './components/DrinkDetailDrawer';
import { DrinksSection } from './components/DrinksSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { QuizSection } from './components/QuizSection';
import { WhyChillchaSection } from './components/WhyChillchaSection';
import { DRINKS, type DrinkId } from './data/chillchaData';
import { RouterProvider, useRouter } from './lib/router';
import { usePageSeo } from './lib/seo';

function HomePage({ onSelectDrink }: { onSelectDrink: (id: DrinkId) => void }) {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'CHILLCHA',
      description:
        'CHILLCHA — Sip. Chill. Repeat. A colourful contemporary tea and refreshing beverage brand blending traditional chai culture with modern iced tea experiences.',
      url: window.location.origin,
    }),
    []
  );

  usePageSeo({
    title: 'CHILLCHA — Sip. Chill. Repeat.',
    description:
      'From classic chai moods to refreshing iced tea moments, discover six signature drinks, take the flavour quiz, and explore The Chill Journal on CHILLCHA.',
    path: '/',
    type: 'website',
    jsonLd,
  });

  return (
    <>
      <HeroSection onSelectDrink={onSelectDrink} />
      <AboutSection />
      <DrinksSection onSelectDrink={onSelectDrink} />
      <QuizSection onSelectDrink={onSelectDrink} />
      <ExperienceSection onSelectDrink={onSelectDrink} />
      <WhyChillchaSection />
      <CommunitySection onSelectDrink={onSelectDrink} />
      <BlogSection />
      <ContactSection />
    </>
  );
}

function AppShell() {
  const { pathname } = useRouter();
  const [selectedDrinkId, setSelectedDrinkId] = useState<DrinkId | null>(null);

  const selectedDrink = selectedDrinkId
    ? DRINKS.find((drink) => drink.id === selectedDrinkId) ?? null
    : null;

  const isBlogIndex = pathname === '/blog';
  let blogSlug: string | null = null;
  if (pathname.startsWith('/blog/')) {
    const rawSlug = pathname.slice(6);
    try {
      blogSlug = decodeURIComponent(rawSlug);
    } catch {
      blogSlug = rawSlug;
    }
  }

  return (
    <div className="min-h-screen bg-cream text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        {isBlogIndex ? (
          <BlogIndexPage />
        ) : blogSlug ? (
          <BlogArticlePage key={blogSlug} slug={blogSlug} onSelectDrink={setSelectedDrinkId} />
        ) : (
          <HomePage onSelectDrink={setSelectedDrinkId} />
        )}
      </main>

      <Footer />

      <DrinkDetailDrawer
        drink={selectedDrink}
        onClose={() => setSelectedDrinkId(null)}
        onSelectDrink={setSelectedDrinkId}
      />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AboutSection } from './components/AboutSection';
import { BlogArticlePage } from './components/BlogArticlePage';
import { BlogIndexPage } from './components/BlogIndexPage';
import { BlogSection } from './components/BlogSection';
import { CommunitySection } from './components/CommunitySection';
import { ContactPage } from './components/ContactPage';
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
        'Discover CHILLCHA — flavoured iced tea in India, iced chai blends, and refreshing beverages crafted for modern hangouts.',
      url: window.location.origin,
    }),
    []
  );

  usePageSeo({
    title: 'CHILLCHA — Flavoured Iced Tea India & Iced Chai Blends',
    description:
      'Discover CHILLCHA — flavoured iced tea in India, iced chai blends, and refreshing beverages. Explore six summer coolers, take the vibe quiz, and sip.',
    path: '/',
    type: 'website',
    keywords: [
      'flavoured iced tea India',
      'iced chai India',
      'refreshing beverages India',
      'summer coolers India',
      'CHILLCHA',
    ],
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

  let pageContent;
  if (pathname === '/about') {
    pageContent = <AboutPage />;
  } else if (pathname === '/contact') {
    pageContent = <ContactPage />;
  } else if (pathname === '/blog') {
    pageContent = <BlogIndexPage />;
  } else if (pathname.startsWith('/blog/')) {
    const rawSlug = pathname.slice(6);
    let blogSlug = rawSlug;
    try {
      blogSlug = decodeURIComponent(rawSlug);
    } catch {
      blogSlug = rawSlug;
    }
    pageContent = <BlogArticlePage key={blogSlug} slug={blogSlug} onSelectDrink={setSelectedDrinkId} />;
  } else {
    pageContent = <HomePage onSelectDrink={setSelectedDrinkId} />;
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

      <main id="main-content">{pageContent}</main>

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

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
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
import { SEO_PAGES } from './data/seoMeta';
import { AppLink, RouterProvider, useRouter } from './lib/router';
import { usePageSeo } from './lib/seo';

const HOME_SEO = SEO_PAGES['/'];

function HomePage({ onSelectDrink }: { onSelectDrink: (id: DrinkId) => void }) {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'CHILLCHA',
      description: HOME_SEO.description,
      url: window.location.origin,
    }),
    []
  );

  usePageSeo({
    title: HOME_SEO.title,
    description: HOME_SEO.description,
    path: HOME_SEO.path,
    image: HOME_SEO.image,
    type: HOME_SEO.type,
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

function NotFoundPage({ pathname }: { pathname: string }) {
  usePageSeo({
    title: 'Page Not Found | CHILLCHA',
    description: 'The CHILLCHA page you requested could not be found.',
    path: pathname,
    type: 'website',
    robots: 'noindex, follow',
  });

  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8 lg:py-32">
      <p className="text-sm font-semibold text-tea">CHILLCHA</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl text-balance">
        PAGE NOT FOUND.
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-charcoal-soft sm:text-base">
        We couldn&apos;t find that page. Head back home to explore our six signature drinks or
        browse The Chill Journal.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <AppLink
          to="/"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-tea px-6 py-3 text-sm font-semibold text-cream whitespace-nowrap transition-colors duration-150 hover:bg-tea-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </AppLink>
        <AppLink
          to="/blog"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-charcoal/25 px-6 py-3 text-sm font-semibold text-charcoal whitespace-nowrap transition-colors duration-150 hover:bg-charcoal/5"
        >
          Read the Blog
        </AppLink>
      </div>
    </section>
  );
}

function AppShell() {
  const { pathname } = useRouter();
  const [selectedDrinkId, setSelectedDrinkId] = useState<DrinkId | null>(null);

  const selectedDrink = selectedDrinkId
    ? DRINKS.find((drink) => drink.id === selectedDrinkId) ?? null
    : null;

  let pageContent;
  if (pathname === '/') {
    pageContent = <HomePage onSelectDrink={setSelectedDrinkId} />;
  } else if (pathname === '/about') {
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
    pageContent = <NotFoundPage pathname={pathname} />;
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

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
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

export default function App() {
  const [selectedDrinkId, setSelectedDrinkId] = useState<DrinkId | null>(null);

  const selectedDrink = selectedDrinkId
    ? DRINKS.find((drink) => drink.id === selectedDrinkId) ?? null
    : null;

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
        <HeroSection onSelectDrink={setSelectedDrinkId} />
        <AboutSection />
        <DrinksSection onSelectDrink={setSelectedDrinkId} />
        <QuizSection onSelectDrink={setSelectedDrinkId} />
        <ExperienceSection onSelectDrink={setSelectedDrinkId} />
        <WhyChillchaSection />
        <CommunitySection onSelectDrink={setSelectedDrinkId} />
        <ContactSection />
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

import { AtSign, Instagram, Mail, Youtube } from 'lucide-react';
import { AppLink } from '../lib/router';
import { BrandMark } from './BrandMark';

const FOOTER_LINKS_PRIMARY = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/#about' },
  { label: 'Explore Drinks', to: '/#drinks' },
  { label: 'Vibe Quiz', to: '/#quiz' },
  { label: 'Blog', to: '/blog' },
] as const;

const FOOTER_LINKS_SECONDARY = [
  { label: 'The Experience', to: '/#experience' },
  { label: 'Why CHILLCHA', to: '/#why' },
  { label: 'Chill Club', to: '/#community' },
  { label: 'Contact Us', to: '/#contact' },
] as const;

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="md:col-span-5">
            <AppLink to="/" aria-label="Back to CHILLCHA home" className="inline-block">
              <BrandMark inverted />
            </AppLink>
            <p className="mt-4 font-display text-lg font-semibold tracking-wide text-peach">
              Sip. Chill. Repeat.
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed tracking-[0.01em] text-cream/75">
              Contemporary tea and refreshing beverage creations inspired by traditional chai
              culture and bright everyday moments.
            </p>
          </div>

          {/* Navigation links */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <h3 className="text-sm font-semibold tracking-wide text-cream">Explore</h3>
              <ul className="mt-4 space-y-2.5 text-sm tracking-[0.01em] text-cream/75">
                {FOOTER_LINKS_PRIMARY.map((link) => (
                  <li key={link.to}>
                    <AppLink
                      to={link.to}
                      className="inline-block py-0.5 transition-colors duration-150 hover:text-peach"
                    >
                      {link.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold tracking-wide text-cream">Brand</h3>
              <ul className="mt-4 space-y-2.5 text-sm tracking-[0.01em] text-cream/75">
                {FOOTER_LINKS_SECONDARY.map((link) => (
                  <li key={link.to}>
                    <AppLink
                      to={link.to}
                      className="inline-block py-0.5 transition-colors duration-150 hover:text-peach"
                    >
                      {link.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold tracking-wide text-cream">Follow the Vibe</h3>
            <p className="mt-4 text-sm tracking-[0.01em] text-cream/75">
              @chillchaclub <span aria-hidden="true">·</span> #ChillWithChillcha
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <AppLink
                to="/#community"
                aria-label="CHILLCHA on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors duration-150 hover:border-peach hover:bg-peach hover:text-charcoal"
              >
                <Instagram className="h-4 w-4" />
              </AppLink>
              <AppLink
                to="/#community"
                aria-label="CHILLCHA on Threads"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors duration-150 hover:border-berry hover:bg-berry hover:text-charcoal"
              >
                <AtSign className="h-4 w-4" />
              </AppLink>
              <AppLink
                to="/#community"
                aria-label="CHILLCHA on YouTube"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors duration-150 hover:border-matcha hover:bg-matcha hover:text-charcoal"
              >
                <Youtube className="h-4 w-4" />
              </AppLink>
              <a
                href="mailto:hello@chillcha-example.com"
                aria-label="Email CHILLCHA"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors duration-150 hover:border-cream hover:bg-cream hover:text-charcoal"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-cream/15 pt-7 text-xs tracking-[0.01em] text-cream/65 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 CHILLCHA. All rights reserved.</p>
          <p>Fictional beverage brand &amp; marketing concept.</p>
        </div>
      </div>
    </footer>
  );
}

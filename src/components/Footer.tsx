import { AtSign, Instagram, Mail, Youtube } from 'lucide-react';
import { BrandMark } from './BrandMark';

const FOOTER_LINKS_PRIMARY = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Explore Drinks', href: '#drinks' },
  { label: 'Vibe Quiz', href: '#quiz' },
] as const;

const FOOTER_LINKS_SECONDARY = [
  { label: 'The Experience', href: '#experience' },
  { label: 'Why CHILLCHA', href: '#why' },
  { label: 'Chill Club', href: '#community' },
  { label: 'Contact Us', href: '#contact' },
] as const;

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="Back to CHILLCHA home" className="inline-block">
              <BrandMark inverted />
            </a>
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
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-block py-0.5 transition-colors duration-150 hover:text-peach"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold tracking-wide text-cream">Brand</h3>
              <ul className="mt-4 space-y-2.5 text-sm tracking-[0.01em] text-cream/75">
                {FOOTER_LINKS_SECONDARY.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-block py-0.5 transition-colors duration-150 hover:text-peach"
                    >
                      {link.label}
                    </a>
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
              <a
                href="#community"
                aria-label="CHILLCHA on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors duration-150 hover:border-peach hover:bg-peach hover:text-charcoal"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#community"
                aria-label="CHILLCHA on Threads"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors duration-150 hover:border-berry hover:bg-berry hover:text-charcoal"
              >
                <AtSign className="h-4 w-4" />
              </a>
              <a
                href="#community"
                aria-label="CHILLCHA on YouTube"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors duration-150 hover:border-matcha hover:bg-matcha hover:text-charcoal"
              >
                <Youtube className="h-4 w-4" />
              </a>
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

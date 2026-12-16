import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/chillchaData';
import { AppLink, useRouter } from '../lib/router';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  const isBlogRoute = pathname === '/blog' || pathname.startsWith('/blog/');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== '/') {
      setActiveId('');
      return;
    }
    if (typeof IntersectionObserver === 'undefined') return;
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-cream/95 backdrop-blur-md border-b border-charcoal/10'
          : 'bg-cream border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:h-[72px] lg:px-10">
        {/* Zone 1: Single clean brand wordmark */}
        <AppLink
          to="/"
          onClick={() => setMobileOpen(false)}
          aria-label="CHILLCHA home"
          className="rounded-lg py-1 whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.02]"
        >
          <BrandMark />
        </AppLink>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.id === 'blog'
                ? isBlogRoute || activeId === 'blog'
                : link.id === 'about'
                  ? pathname === '/about' || activeId === 'about'
                  : link.id === 'contact'
                    ? pathname === '/contact' || activeId === 'contact'
                    : activeId === link.id;
            return (
              <AppLink
                key={link.id}
                to={link.to}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-tea' : 'text-charcoal/80 hover:text-charcoal'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-tea transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </AppLink>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA (plus accessible mobile menu toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          <AppLink
            to="/#quiz"
            className="hidden rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-cream whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-tea active:scale-[0.98] lg:inline-flex items-center justify-center"
          >
            Take the Quiz
          </AppLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors duration-150 hover:bg-charcoal/5 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="animate-step-in border-t border-charcoal/10 bg-cream px-5 pb-6 pt-4 sm:px-8 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <AppLink
                key={link.id}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-charcoal transition-colors duration-150 hover:bg-cream-deep/60"
              >
                {link.label}
              </AppLink>
            ))}
            <AppLink
              to="/#community"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-charcoal transition-colors duration-150 hover:bg-cream-deep/60"
            >
              Community
            </AppLink>
          </div>
          <div className="mt-4 pt-3 border-t border-charcoal/10">
            <AppLink
              to="/#quiz"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-cream transition-colors duration-150 hover:bg-tea"
            >
              Take the Quiz
            </AppLink>
          </div>
        </nav>
      )}
    </header>
  );
}

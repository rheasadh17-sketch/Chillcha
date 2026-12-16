import { useState } from 'react';
import { ArrowLeft, Check, Copy } from 'lucide-react';
import { AppLink } from '../lib/router';
import { Reveal } from './Reveal';

const CONTACT_EMAIL = 'hello@chillcha-example.com';
const INSTAGRAM_HANDLE = '@chillchaclub';

interface ContactSectionProps {
  asPage?: boolean;
}

export function ContactSection({ asPage = false }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'instagram' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'instagram') => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard API may be unavailable in restricted frames; keep confirmation state.
    }
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2200);
  };

  return (
    <section
      id="contact"
      className={asPage ? 'bg-cream pb-20 pt-8 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-14' : 'bg-cream py-20 sm:py-24 lg:py-28'}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {asPage && (
          <AppLink
            to="/"
            className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-tea whitespace-nowrap transition-colors duration-150 hover:text-tea-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </AppLink>
        )}

        <Reveal immediate={asPage}>
          <div className="rounded-[2.25rem] bg-peach p-7 text-charcoal sm:p-11 lg:p-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Left: Intro & enquiry info */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-sm font-semibold text-charcoal/80">Contact Us</p>
                  {asPage ? (
                    <h1 className="mt-3 text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.06] tracking-tight text-charcoal text-balance">
                      CONNECT FOR REFRESHING BEVERAGES IN INDIA.
                    </h1>
                  ) : (
                    <h2 className="mt-3 text-[clamp(2rem,3.3vw,2.85rem)] font-bold leading-[1.06] tracking-tight text-charcoal text-balance">
                      LET&apos;S TALK CHAI &amp; GOOD IDEAS.
                    </h2>
                  )}
                  <p className="mt-4 max-w-md text-sm leading-[1.7] text-charcoal/85 sm:text-[0.95rem]">
                    Planning a college fest, creative collaboration, café pop-up concept, or simply
                    want to chat about{' '}
                    <AppLink
                      to="/#drinks"
                      className="font-semibold text-charcoal underline decoration-charcoal/45 underline-offset-[3px] transition-colors duration-150 hover:text-tea-dark hover:decoration-tea-dark"
                    >
                      flavoured iced tea
                    </AppLink>{' '}
                    and{' '}
                    <AppLink
                      to="/blog/summer-refreshing-drinks"
                      className="font-semibold text-charcoal underline decoration-charcoal/45 underline-offset-[3px] transition-colors duration-150 hover:text-tea-dark hover:decoration-tea-dark"
                    >
                      summer coolers
                    </AppLink>
                    ? Drop CHILLCHA a note anytime using the contact details here.
                  </p>
                </div>

                <p className="mt-8 text-xs leading-relaxed text-charcoal/75">
                  CHILLCHA is a fictional contemporary tea brand showcase. Email and social handles
                  shown here are placeholders for marketing demonstration.
                </p>
              </div>

              {/* Right: Clean hairline-separated contact info list (no backend form) */}
              <div className="divide-y divide-charcoal/15 lg:col-span-7">
                <div className="flex flex-col gap-3 pb-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold text-charcoal/75">Email</p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="mt-1 inline-block font-display text-xl font-bold tracking-tight text-charcoal underline-offset-4 hover:underline sm:text-2xl break-all"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_EMAIL, 'email')}
                    className="inline-flex min-h-[42px] w-fit items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-cream whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-tea-dark"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-matcha" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy email
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold text-charcoal/75">Instagram</p>
                    <AppLink
                      to="/#community"
                      className="mt-1 inline-block font-display text-xl font-bold tracking-tight text-charcoal underline-offset-4 hover:underline sm:text-2xl"
                    >
                      {INSTAGRAM_HANDLE}
                    </AppLink>
                    <p className="mt-0.5 text-xs text-charcoal/80">
                      instagram.com/chillchaclub (placeholder)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(INSTAGRAM_HANDLE, 'instagram')}
                    className="inline-flex min-h-[42px] w-fit items-center gap-2 rounded-full border border-charcoal/30 px-4 py-2 text-xs font-semibold text-charcoal whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-charcoal/10"
                  >
                    {copiedField === 'instagram' ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy handle
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-6 pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-charcoal/75">General &amp; Brand Enquiries</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/90">
                      Campus hangouts, student creator partnerships, flavour feedback, and editorial
                      press requests.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-charcoal/75">Brand Studio</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/90">
                      Indiranagar, Bengaluru, India
                      <br />
                      Mon – Fri, 10:00 AM – 6:00 PM IST
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { FormeLogo } from './FormeLogo';
import { InstagramIcon, XIcon, YoutubeIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubscribed(true);
    setEmail('');
  };

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-[#0B0B0B] pt-20 pb-10 text-[#F5F5F0]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <FormeLogo showTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#929292]">
              An urban athletic performance club built for intentional
              strength, conditioning, and movement. Stronger Every Day. Better
              Every Move.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FORME FITNESS on Instagram (demo link)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#141414] text-[#929292] transition-colors hover:border-[#C6F135] hover:text-[#C6F135]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FORME FITNESS on YouTube (demo link)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#141414] text-[#929292] transition-colors hover:border-[#C6F135] hover:text-[#C6F135]"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FORME FITNESS on X (demo link)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#141414] text-[#929292] transition-colors hover:border-[#C6F135] hover:text-[#C6F135]"
              >
                <XIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.22em] text-[#C6F135] uppercase">
              NAVIGATION
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#929292]">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Trainers', href: '#trainers' },
                { label: 'Class Schedule', href: '#schedule' },
                { label: 'Membership', href: '#membership' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="transition-colors hover:text-[#F5F5F0]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.22em] text-[#C6F135] uppercase">
              PROGRAMS
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#929292]">
              {[
                'Strength Training',
                'HIIT & Conditioning',
                'Yoga & Mobility',
                'Personal Training',
              ].map((program) => (
                <li key={program}>
                  <a
                    href="#programs"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#programs');
                    }}
                    className="transition-colors hover:text-[#F5F5F0]"
                  >
                    {program}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-xs font-bold tracking-[0.22em] text-[#C6F135] uppercase">
              STUDIO & NEWSLETTER
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-[#929292]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F135]" aria-hidden="true" />
                <span>42 100 Feet Road, Indiranagar, Bengaluru (Demo Address)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C6F135]" aria-hidden="true" />
                <span>hello@formefitness.demo</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C6F135]" aria-hidden="true" />
                <span>+91 80 0000 4500 (Demo)</span>
              </li>
            </ul>

            <form
              onSubmit={handleSubscribe}
              noValidate
              className="mt-6"
              aria-label="Newsletter Signup"
            >
              <label
                htmlFor="footer-newsletter-email"
                className="block text-xs font-medium tracking-wider text-[#F5F5F0] uppercase"
              >
                Weekly Training Dispatch
              </label>

              {subscribed ? (
                <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-[#C6F135]/40 bg-[#C6F135]/10 px-4 py-3 text-xs text-[#C6F135]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Demo subscription confirmed! No real emails will be sent.
                  </span>
                </div>
              ) : (
                <>
                  <div className="mt-2.5 flex gap-2">
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter your email"
                      aria-invalid={Boolean(error)}
                      aria-describedby={
                        error ? 'footer-newsletter-error' : undefined
                      }
                      className="w-full rounded-full border border-white/15 bg-[#141414] px-4 py-3 text-sm text-[#F5F5F0] placeholder-[#929292] focus:border-[#C6F135] focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#C6F135] px-5 py-3 font-display text-xs font-bold text-[#0B0B0B] transition-colors hover:bg-[#d6f863]"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  {error && (
                    <p
                      id="footer-newsletter-error"
                      role="alert"
                      className="mt-2 text-xs text-red-400"
                    >
                      {error}
                    </p>
                  )}
                </>
              )}
            </form>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#929292] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} FORME FITNESS. Fictional brand
            built for portfolio demonstration.
          </p>
          <p className="tracking-wider uppercase">
            STRONGER EVERY DAY. BETTER EVERY MOVE.
          </p>
        </div>
      </div>
    </footer>
  );
};

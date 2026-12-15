import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { FormeLogo } from './FormeLogo';
import { ATHLETIC_EASE } from '../utils/animations';

interface NavbarProps {
  onJoinClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Programs', href: '#programs' },
  { label: 'About', href: '#about' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Membership', href: '#membership' },
];

export const Navbar: React.FC<NavbarProps> = ({ onJoinClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#0B0B0B]/85 py-3.5 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          aria-label="FORME FITNESS Home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135] rounded-lg"
        >
          <FormeLogo />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="group relative py-1 text-xs font-medium tracking-[0.16em] text-[#F5F5F0]/80 uppercase transition-colors hover:text-[#F5F5F0]"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#C6F135] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onJoinClick}
            className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-[#C6F135] px-5 py-2.5 font-display text-xs font-bold tracking-[0.14em] text-[#0B0B0B] uppercase transition-all duration-300 hover:bg-[#d6f863] hover:shadow-[0_0_24px_rgba(198,241,53,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F0] sm:inline-flex"
          >
            JOIN NOW
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu-drawer"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#1D1D1D]/80 text-[#F5F5F0] backdrop-blur-sm transition-colors hover:border-[#C6F135]/60 hover:text-[#C6F135] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: ATHLETIC_EASE }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col justify-between border-t border-white/10 bg-[#0B0B0B]/98 px-6 py-8 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.05 * idx,
                    ease: ATHLETIC_EASE,
                  }}
                  className="flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-bold tracking-wide text-[#F5F5F0] uppercase transition-colors hover:text-[#C6F135]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-5 w-5 text-[#929292]" aria-hidden="true" />
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onJoinClick();
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C6F135] px-6 py-4 font-display text-sm font-bold tracking-[0.16em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#d6f863]"
              >
                JOIN NOW
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="text-center text-xs tracking-wider text-[#929292]">
                STRONGER EVERY DAY. BETTER EVERY MOVE.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Play } from 'lucide-react';
import { HERO_IMAGE, HERO_STATS } from '../data/fitnessData';
import { ATHLETIC_EASE } from '../utils/animations';

interface HeroProps {
  onExplorePrograms: () => void;
  onTakeTour: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExplorePrograms,
  onTakeTour,
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#0B0B0B] pt-28 pb-10 sm:pt-36 sm:pb-12"
    >
      {/* Background Photography with subtle parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src={HERO_IMAGE.url}
          alt={HERO_IMAGE.alt}
          className="h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/80 to-[#0B0B0B]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-[#0B0B0B]/70" />
      </motion.div>

      {/* Subtle architectural lime glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 z-0 h-96 w-96 rounded-full bg-[#C6F135]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: ATHLETIC_EASE }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#141414]/80 px-4 py-2 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#C6F135]" />
            <span className="font-display text-xs font-semibold tracking-[0.24em] text-[#F5F5F0] uppercase">
              YOUR BODY. YOUR RULES.
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: ATHLETIC_EASE }}
            className="font-display text-5xl leading-[0.94] font-bold tracking-tight text-[#F5F5F0] uppercase sm:text-7xl lg:text-[6.25rem]"
          >
            BUILT BY
            <span className="block text-[#C6F135] italic">DISCIPLINE.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: ATHLETIC_EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#F5F5F0]/80 sm:text-lg"
          >
            More than a gym. A space to challenge your limits, build strength,
            and become the strongest version of yourself.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: ATHLETIC_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onExplorePrograms}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#C6F135] px-7 py-4 font-display text-xs font-bold tracking-[0.16em] text-[#0B0B0B] uppercase transition-all duration-300 hover:bg-[#d6f863] hover:shadow-[0_0_28px_rgba(198,241,53,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F0] sm:px-8 sm:text-sm"
            >
              EXPLORE PROGRAMS
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onTakeTour}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/25 bg-[#141414]/65 px-7 py-4 font-display text-xs font-bold tracking-[0.16em] text-[#F5F5F0] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#C6F135] hover:text-[#C6F135] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135] sm:px-8 sm:text-sm"
            >
              <Play
                className="h-3.5 w-3.5 fill-current transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              />
              TAKE A TOUR
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Statistics + Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.48, ease: ATHLETIC_EASE }}
        className="relative z-10 mx-auto mt-14 w-full max-w-7xl px-5 sm:px-8"
      >
        <div className="flex flex-col justify-between gap-8 border-t border-white/15 pt-8 sm:flex-row sm:items-end">
          <div className="grid grid-cols-3 gap-6 sm:gap-12">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl font-bold tracking-tight text-[#F5F5F0] sm:text-4xl">
                  {stat.value}
                  <span className="text-[#C6F135]">{stat.suffix}</span>
                </div>
                <div className="mt-1 text-xs font-medium tracking-wider text-[#929292] uppercase sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Scroll down to About section"
            className="hidden items-center gap-3 text-xs font-medium tracking-[0.25em] text-[#929292] uppercase transition-colors hover:text-[#C6F135] md:inline-flex"
          >
            <span>SCROLL</span>
            <span className="relative h-8 w-[1px] overflow-hidden bg-white/20">
              <motion.span
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: ['-100%', '100%'] }
                }
                transition={{
                  repeat: Infinity,
                  duration: 1.8,
                  ease: 'easeInOut',
                }}
                className="absolute inset-x-0 top-0 h-1/2 bg-[#C6F135]"
              />
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

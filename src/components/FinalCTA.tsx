import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FINAL_CTA_IMAGE } from '../data/fitnessData';
import { fadeUpVariant, VIEWPORT_CONFIG } from '../utils/animations';

interface FinalCTAProps {
  onStartJourney: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onStartJourney }) => {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#141414] py-28 sm:py-36">
      {/* Full-width background image */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src={FINAL_CTA_IMAGE.url}
          alt={FINAL_CTA_IMAGE.alt}
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/75 to-[#0B0B0B]/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="inline-flex items-center gap-2 rounded-full border border-[#C6F135]/40 bg-[#0B0B0B]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#C6F135] uppercase backdrop-blur-md"
        >
          STRONGER EVERY DAY. BETTER EVERY MOVE.
        </motion.div>

        <motion.h2
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          custom={0.1}
          className="mt-6 font-display text-4xl leading-[0.98] font-bold tracking-tight text-[#F5F5F0] uppercase sm:text-6xl lg:text-7xl"
        >
          YOUR NEXT CHAPTER{' '}
          <span className="text-[#C6F135] italic">STARTS HERE.</span>
        </motion.h2>

        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          custom={0.2}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#F5F5F0]/80 sm:text-lg"
        >
          Stop waiting for the perfect moment. Start showing up for yourself.
        </motion.p>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          custom={0.3}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onStartJourney}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#C6F135] px-9 py-4 font-display text-sm font-bold tracking-[0.16em] text-[#0B0B0B] uppercase transition-all duration-300 hover:bg-[#d6f863] hover:shadow-[0_0_32px_rgba(198,241,53,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F0]"
          >
            START YOUR JOURNEY
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

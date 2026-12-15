import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/fitnessData';
import {
  cardRevealVariant,
  fadeUpVariant,
  staggerContainerVariant,
  VIEWPORT_CONFIG,
} from '../utils/animations';

export const Testimonials: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="border-t border-white/10 bg-[#0B0B0B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.25em] text-[#C6F135] uppercase"
            >
              <span className="h-[1px] w-8 bg-[#C6F135]" />
              REAL PEOPLE. REAL PROGRESS.
            </motion.div>

            <motion.h2
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              custom={0.1}
              className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F5F5F0] uppercase sm:text-5xl"
            >
              THE FORME EFFECT.
            </motion.h2>
          </div>
        </div>

        <motion.div
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {TESTIMONIALS.map((item) => (
            <motion.blockquote
              key={item.id}
              variants={cardRevealVariant}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141414] p-7 transition-colors duration-300 hover:border-[#C6F135]/40 sm:p-8"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6F135]/30 bg-[#C6F135]/10 text-[#C6F135]">
                  <Quote className="h-4 w-4" aria-hidden="true" />
                </div>

                <p className="mt-6 text-base leading-relaxed text-[#F5F5F0]/90 sm:text-lg">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <div>
                  <cite className="font-display text-base font-bold tracking-wide text-[#F5F5F0] not-italic">
                    {item.author}
                  </cite>
                  <p className="mt-0.5 text-xs text-[#929292]">
                    {item.program}
                  </p>
                </div>
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C6F135] uppercase">
                  {item.memberSince}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

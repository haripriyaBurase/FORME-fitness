import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ABOUT_IMAGE } from '../data/fitnessData';
import {
  fadeUpVariant,
  imageRevealVariant,
  VIEWPORT_CONFIG,
} from '../utils/animations';

export const About: React.FC = () => {
  const handleDiscoverClick = () => {
    document.querySelector('#why-forme')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#141414] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photograph */}
          <motion.div
            variants={imageRevealVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#1D1D1D]">
              <div className="aspect-[4/5] w-full overflow-hidden sm:aspect-[5/6]">
                <img
                  src={ABOUT_IMAGE.url}
                  alt={ABOUT_IMAGE.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 via-transparent to-transparent" />
              <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between border-t border-white/15 pt-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C6F135] uppercase">
                    URBAN PERFORMANCE CLUB
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#F5F5F0]">
                    Engineered for Intentional Training
                  </p>
                </div>
                <span className="font-display text-xs tracking-[0.2em] text-[#929292] uppercase">
                  01 / ETHOS
                </span>
              </div>
            </div>
            {/* Decorative accent corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -bottom-4 -z-10 h-32 w-32 rounded-2xl border border-[#C6F135]/30"
            />
          </motion.div>

          {/* Editorial Content */}
          <div className="lg:col-span-6">
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              custom={0}
              className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.25em] text-[#C6F135] uppercase"
            >
              <span className="h-[1px] w-8 bg-[#C6F135]" />
              WHO WE ARE
            </motion.div>

            <motion.h2
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              custom={0.1}
              className="mt-5 font-display text-3xl leading-[1.06] font-bold tracking-tight text-[#F5F5F0] uppercase sm:text-5xl"
            >
              WE DON&apos;T JUST BUILD BODIES.{' '}
              <span className="text-[#929292]">WE BUILD MINDSETS.</span>
            </motion.h2>

            <motion.p
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              custom={0.2}
              className="mt-6 text-base leading-relaxed text-[#929292] sm:text-lg"
            >
              At FORME, fitness is more than lifting weights or running miles.
              It&apos;s about consistency, confidence, and becoming better every
              single day. We create an environment where everyone has the space
              and support to grow.
            </motion.p>

            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              custom={0.28}
              className="my-8 border-l-2 border-[#C6F135] bg-[#1D1D1D]/70 py-4 pr-6 pl-5"
            >
              <p className="font-display text-xl font-semibold text-[#F5F5F0] italic sm:text-2xl">
                &ldquo;Progress over perfection.&rdquo;
              </p>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              custom={0.34}
            >
              <button
                type="button"
                onClick={handleDiscoverClick}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-white/20 bg-[#1D1D1D] px-7 py-3.5 font-display text-xs font-bold tracking-[0.16em] text-[#F5F5F0] uppercase transition-all duration-300 hover:border-[#C6F135] hover:bg-[#C6F135] hover:text-[#0B0B0B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135]"
              >
                DISCOVER OUR STORY
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

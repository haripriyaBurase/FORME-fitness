import React from 'react';
import { motion } from 'framer-motion';
import { Award, Dumbbell, Flame, SlidersHorizontal } from 'lucide-react';
import { BENEFITS } from '../data/fitnessData';
import type { Benefit } from '../types';
import {
  cardRevealVariant,
  fadeUpVariant,
  staggerContainerVariant,
  VIEWPORT_CONFIG,
} from '../utils/animations';

const ICON_MAP: Record<Benefit['iconName'], React.FC<{ className?: string }>> = {
  award: Award,
  dumbbell: Dumbbell,
  flame: Flame,
  sliders: SlidersHorizontal,
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-forme"
      className="relative border-y border-white/10 bg-[#0B0B0B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.25em] text-[#C6F135] uppercase"
          >
            <span className="h-[1px] w-8 bg-[#C6F135]" />
            THE FORME STANDARD
          </motion.div>

          <motion.h2
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            custom={0.1}
            className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F5F5F0] uppercase sm:text-6xl"
          >
            MORE THAN A <span className="text-[#C6F135] italic">WORKOUT.</span>
          </motion.h2>
        </div>

        <motion.div
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {BENEFITS.map((benefit) => {
            const Icon = ICON_MAP[benefit.iconName];
            return (
              <motion.div
                key={benefit.number}
                variants={cardRevealVariant}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141414] p-7 transition-colors duration-300 hover:border-[#C6F135]/45"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="font-display text-5xl font-bold tracking-tighter text-white/15 transition-colors duration-300 group-hover:text-[#C6F135]">
                      {benefit.number}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#1D1D1D] text-[#C6F135] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-10 font-display text-xl font-bold tracking-wide text-[#F5F5F0] uppercase">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#929292]">
                    {benefit.description}
                  </p>
                </div>

                <div className="mt-8 h-[2px] w-10 bg-white/10 transition-all duration-300 group-hover:w-full group-hover:bg-[#C6F135]" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

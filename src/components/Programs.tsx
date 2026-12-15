import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, BarChart2 } from 'lucide-react';
import { PROGRAMS } from '../data/fitnessData';
import type { Program } from '../types';
import {
  cardRevealVariant,
  fadeUpVariant,
  staggerContainerVariant,
  VIEWPORT_CONFIG,
} from '../utils/animations';

interface ProgramsProps {
  onSelectProgram: (program: Program) => void;
}

export const Programs: React.FC<ProgramsProps> = ({ onSelectProgram }) => {
  return (
    <section id="programs" className="bg-[#141414] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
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
              FIND YOUR FORM
            </motion.div>

            <motion.h2
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              custom={0.1}
              className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F5F5F0] uppercase sm:text-6xl"
            >
              TRAIN YOUR WAY.
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            custom={0.18}
            className="max-w-md text-sm leading-relaxed text-[#929292] sm:text-base"
          >
            Four signature disciplines calibrated to build raw strength,
            metabolic capacity, mobility, and sustainable lifelong performance.
          </motion.p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <motion.div
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12"
        >
          {PROGRAMS.map((program, index) => {
            const isWide = index === 0 || index === 3;
            return (
              <motion.article
                key={program.id}
                variants={cardRevealVariant}
                className={`group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#1D1D1D] p-7 sm:min-h-[430px] sm:p-9 ${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                }`}
              >
                {/* Background image with hover zoom */}
                <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-[#0B0B0B]/30 transition-opacity duration-500 group-hover:opacity-90" />
                </div>

                {/* Top Metadata Row */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full border border-white/15 bg-[#0B0B0B]/70 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#C6F135] uppercase backdrop-blur-md">
                    {program.tag}
                  </span>

                  <div className="flex items-center gap-2 text-xs font-medium text-[#F5F5F0]/85">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0B0B]/70 px-3 py-1 backdrop-blur-md">
                      <Clock className="h-3.5 w-3.5 text-[#C6F135]" aria-hidden="true" />
                      {program.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0B0B]/70 px-3 py-1 backdrop-blur-md">
                      <BarChart2 className="h-3.5 w-3.5 text-[#C6F135]" aria-hidden="true" />
                      {program.level}
                    </span>
                  </div>
                </div>

                {/* Bottom Content Row */}
                <div className="relative z-10 mt-16">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F0] uppercase sm:text-3xl">
                    {program.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#F5F5F0]/80 sm:text-base">
                    {program.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectProgram(program)}
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 font-display text-xs font-bold tracking-[0.18em] text-[#C6F135] uppercase transition-colors hover:text-[#F5F5F0] focus:outline-none focus-visible:underline"
                  >
                    <span>EXPLORE PROGRAM</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6F135]/40 bg-[#0B0B0B]/60 transition-all duration-300 group-hover:border-[#C6F135] group-hover:bg-[#C6F135] group-hover:text-[#0B0B0B]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

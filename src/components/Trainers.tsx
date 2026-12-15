import React from 'react';
import { motion } from 'framer-motion';
import { InstagramIcon, LinkedinIcon } from './SocialIcons';
import { TRAINERS } from '../data/fitnessData';
import {
  cardRevealVariant,
  fadeUpVariant,
  staggerContainerVariant,
  VIEWPORT_CONFIG,
} from '../utils/animations';

export const Trainers: React.FC = () => {
  return (
    <section id="trainers" className="bg-[#141414] py-24 sm:py-32">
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
              MEET YOUR COACHES
            </motion.div>

            <motion.h2
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              custom={0.1}
              className="mt-4 max-w-2xl font-display text-4xl leading-[1.04] font-bold tracking-tight text-[#F5F5F0] uppercase sm:text-5xl"
            >
              GUIDANCE THAT MOVES YOU FORWARD.
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            custom={0.16}
            className="max-w-sm text-sm leading-relaxed text-[#929292] sm:text-base"
          >
            Certified specialists dedicated to precision mechanics, sustainable
            progression, and relentless accountability.
          </motion.p>
        </div>

        <motion.div
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {TRAINERS.map((trainer) => (
            <motion.article
              key={trainer.id}
              variants={cardRevealVariant}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1D1D1D] transition-colors duration-300 hover:border-[#C6F135]/40"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#0B0B0B]">
                <img
                  src={trainer.image}
                  alt={trainer.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D1D] via-transparent to-transparent" />

                <div className="absolute top-4 left-4 rounded-full border border-white/15 bg-[#0B0B0B]/75 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#C6F135] uppercase backdrop-blur-md">
                  {trainer.experience}
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F0] uppercase">
                      {trainer.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-[#C6F135] uppercase">
                      {trainer.specialty}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={trainer.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${trainer.name} on Instagram (demo link)`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#141414] text-[#929292] transition-colors hover:border-[#C6F135] hover:text-[#C6F135]"
                    >
                      <InstagramIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={trainer.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${trainer.name} on LinkedIn (demo link)`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#141414] text-[#929292] transition-colors hover:border-[#C6F135] hover:text-[#C6F135]"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#929292]">
                  {trainer.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

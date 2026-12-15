import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/fitnessData';
import type { MembershipPlan } from '../types';
import {
  cardRevealVariant,
  fadeUpVariant,
  staggerContainerVariant,
  VIEWPORT_CONFIG,
} from '../utils/animations';

interface MembershipProps {
  onSelectPlan: (plan: MembershipPlan) => void;
}

export const Membership: React.FC<MembershipProps> = ({ onSelectPlan }) => {
  return (
    <section id="membership" className="bg-[#141414] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.25em] text-[#C6F135] uppercase"
          >
            <span className="h-[1px] w-6 bg-[#C6F135]" />
            INVEST IN YOURSELF
            <span className="h-[1px] w-6 bg-[#C6F135]" />
          </motion.div>

          <motion.h2
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            custom={0.1}
            className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F5F5F0] uppercase sm:text-6xl"
          >
            FIND YOUR FIT.
          </motion.h2>

          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            custom={0.18}
            className="mt-4 text-sm leading-relaxed text-[#929292] sm:text-base"
          >
            Transparent monthly memberships tailored to your training rhythm.
            Illustrative portfolio showcase pricing.
          </motion.p>
        </div>

        <motion.div
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-14 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3"
        >
          {MEMBERSHIP_PLANS.map((plan) => {
            const isPopular = Boolean(plan.popular);
            return (
              <motion.div
                key={plan.id}
                variants={cardRevealVariant}
                className={`relative flex flex-col justify-between rounded-2xl border p-8 transition-all duration-300 ${
                  isPopular
                    ? 'border-[#C6F135] bg-[#1D1D1D] shadow-[0_20px_60px_rgba(198,241,53,0.12)] lg:-translate-y-2'
                    : 'border-white/10 bg-[#1D1D1D]/80 hover:border-white/25'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 right-6 rounded-full bg-[#C6F135] px-4 py-1 font-display text-[11px] font-bold tracking-[0.18em] text-[#0B0B0B] uppercase">
                    MOST POPULAR
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold tracking-[0.12em] text-[#F5F5F0] uppercase">
                      {plan.name}
                    </h3>
                  </div>

                  <p className="mt-2 text-sm text-[#929292]">{plan.description}</p>

                  <div className="mt-7 flex items-baseline gap-2 border-b border-white/10 pb-7">
                    <span className="font-display text-4xl font-bold tracking-tight text-[#F5F5F0] sm:text-5xl">
                      {plan.price}
                    </span>
                    <span className="text-sm font-medium text-[#929292]">
                      / {plan.period}
                    </span>
                  </div>

                  <ul className="mt-7 space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[#F5F5F0]/90"
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isPopular
                              ? 'bg-[#C6F135] text-[#0B0B0B]'
                              : 'border border-white/15 bg-[#141414] text-[#C6F135]'
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan)}
                  className={`mt-9 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-4 font-display text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135] ${
                    isPopular
                      ? 'bg-[#C6F135] text-[#0B0B0B] hover:bg-[#d6f863] hover:shadow-[0_0_24px_rgba(198,241,53,0.35)]'
                      : 'border border-white/20 bg-[#141414] text-[#F5F5F0] hover:border-[#C6F135] hover:bg-[#C6F135] hover:text-[#0B0B0B]'
                  }`}
                >
                  {plan.cta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="mt-8 text-center text-xs text-[#929292]">
          * Illustrative demo membership rates. Submitting an enquiry does not
          process a real payment or reservation.
        </p>
      </div>
    </section>
  );
};

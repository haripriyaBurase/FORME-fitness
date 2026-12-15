import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock, User } from 'lucide-react';
import { CLASS_SCHEDULE, SCHEDULE_DAYS } from '../data/fitnessData';
import type { ClassSession, DayOfWeek } from '../types';
import {
  ATHLETIC_EASE,
  fadeUpVariant,
  VIEWPORT_CONFIG,
} from '../utils/animations';

interface ScheduleProps {
  onBookClass: (session: ClassSession) => void;
}

export const Schedule: React.FC<ScheduleProps> = ({ onBookClass }) => {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Monday');

  const dayClasses = useMemo(
    () => CLASS_SCHEDULE.filter((session) => session.day === selectedDay),
    [selectedDay]
  );

  return (
    <section
      id="schedule"
      className="border-t border-white/10 bg-[#0B0B0B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.25em] text-[#C6F135] uppercase"
            >
              <span className="h-[1px] w-8 bg-[#C6F135]" />
              PLAN YOUR WEEK
            </motion.div>

            <motion.h2
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              custom={0.1}
              className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F5F5F0] uppercase sm:text-5xl"
            >
              SHOW UP. PUT IN THE WORK.
            </motion.h2>
          </div>

          {/* Day Filter Bar */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            custom={0.18}
            role="tablist"
            aria-label="Filter class schedule by day"
            className="flex flex-wrap gap-2"
          >
            {SCHEDULE_DAYS.map((day) => {
              const active = day === selectedDay;
              return (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDay(day)}
                  className={`cursor-pointer rounded-full px-4 py-2.5 font-display text-xs font-bold tracking-[0.14em] uppercase transition-all duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135] ${
                    active
                      ? 'bg-[#C6F135] text-[#0B0B0B] shadow-[0_0_20px_rgba(198,241,53,0.25)]'
                      : 'border border-white/10 bg-[#141414] text-[#929292] hover:border-white/25 hover:text-[#F5F5F0]'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Class Schedule List */}
        <div className="mt-12 min-h-[340px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDay}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: ATHLETIC_EASE }}
              className="space-y-4"
            >
              {dayClasses.map((session) => (
                <div
                  key={session.id}
                  className="group flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-[#141414] p-6 transition-all duration-300 hover:border-[#C6F135]/40 sm:p-7 lg:flex-row lg:items-center"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
                    <div className="min-w-[130px]">
                      <span className="font-display text-xl font-bold text-[#C6F135] sm:text-2xl">
                        {session.time}
                      </span>
                      <p className="mt-1 text-xs font-medium tracking-[0.16em] text-[#929292] uppercase">
                        {session.category}
                      </p>
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#F5F5F0] uppercase sm:text-2xl">
                        {session.name}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#929292] sm:text-sm">
                        <span className="inline-flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5 text-[#C6F135]" aria-hidden="true" />
                          {session.trainer}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-[#C6F135]" aria-hidden="true" />
                          {session.duration}
                        </span>
                        <span className="rounded-full border border-white/10 bg-[#1D1D1D] px-3 py-0.5 text-xs font-medium text-[#F5F5F0]">
                          {session.level}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-5 border-t border-white/10 pt-4 lg:border-t-0 lg:pt-0">
                    <span className="text-xs font-medium tracking-wider text-[#929292] uppercase">
                      {session.spotsLeft} spots left
                    </span>
                    <button
                      type="button"
                      onClick={() => onBookClass(session)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C6F135]/50 bg-[#1D1D1D] px-6 py-3 font-display text-xs font-bold tracking-[0.14em] text-[#F5F5F0] uppercase transition-all duration-300 hover:border-[#C6F135] hover:bg-[#C6F135] hover:text-[#0B0B0B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135]"
                    >
                      BOOK A SPOT
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

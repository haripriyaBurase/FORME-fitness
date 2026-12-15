import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, Info, User, X } from 'lucide-react';
import type { ModalPayload } from '../types';
import { ATHLETIC_EASE } from '../utils/animations';

interface BookingModalProps {
  payload: ModalPayload | null;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  payload,
  onClose,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setFullName('');
    setEmail('');
    setNotes('');
    setErrors({});
    setSubmitted(false);
  }, [payload]);

  useEffect(() => {
    if (!payload) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [payload, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const getHeaderMeta = () => {
    if (!payload) return { eyebrow: '', title: '', cta: '' };

    switch (payload.type) {
      case 'class':
        return {
          eyebrow: 'CLASS SPOT RESERVATION (DEMO)',
          title: payload.session.name,
          cta: 'CONFIRM BOOKING',
        };
      case 'membership':
        return {
          eyebrow: 'MEMBERSHIP ENQUIRY (DEMO)',
          title: `${payload.plan.name} PLAN — ${payload.plan.price}/${payload.plan.period}`,
          cta: 'SUBMIT ENQUIRY',
        };
      case 'program':
        return {
          eyebrow: 'PROGRAM TRIAL REQUEST (DEMO)',
          title: payload.program.title,
          cta: 'BOOK INTRO SESSION',
        };
      case 'tour':
        return {
          eyebrow: 'STUDIO WALKTHROUGH (DEMO)',
          title: 'TAKE A PRIVATE STUDIO TOUR',
          cta: 'REQUEST DEMO TOUR',
        };
      case 'join':
        return {
          eyebrow: 'JOIN FORME FITNESS (DEMO)',
          title: 'START YOUR MEMBERSHIP JOURNEY',
          cta: 'SUBMIT DEMO REQUEST',
        };
    }
  };

  const meta = getHeaderMeta();

  return (
    <AnimatePresence>
      {payload && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.35, ease: ATHLETIC_EASE }}
            className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/15 bg-[#141414] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#1D1D1D] text-[#929292] transition-colors hover:border-[#C6F135] hover:text-[#F5F5F0]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="inline-block text-[11px] font-bold tracking-[0.22em] text-[#C6F135] uppercase">
              {meta.eyebrow}
            </span>
            <h2
              id="modal-title"
              className="mt-2 pr-10 font-display text-2xl font-bold tracking-tight text-[#F5F5F0] uppercase sm:text-3xl"
            >
              {meta.title}
            </h2>

            {/* Contextual Details Box */}
            {payload.type === 'class' && (
              <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#1D1D1D] p-4 text-xs text-[#F5F5F0]/85">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#C6F135]" aria-hidden="true" />
                  <span>
                    {payload.session.day}, {payload.session.time}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-[#C6F135]" aria-hidden="true" />
                  <span>{payload.session.trainer}</span>
                </div>
                <div>Duration: {payload.session.duration}</div>
                <div>Level: {payload.session.level}</div>
              </div>
            )}

            {payload.type === 'program' && (
              <div className="mt-5 rounded-xl border border-white/10 bg-[#1D1D1D] p-4">
                <p className="text-sm text-[#929292]">
                  {payload.program.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {payload.program.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-[#141414] px-3 py-1 text-xs text-[#C6F135]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {payload.type === 'membership' && (
              <div className="mt-5 rounded-xl border border-white/10 bg-[#1D1D1D] p-4 text-xs text-[#929292]">
                {payload.plan.description} — Includes{' '}
                {payload.plan.features.slice(0, 2).join(', ').toLowerCase()}.
              </div>
            )}

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl border border-[#C6F135]/40 bg-[#C6F135]/10 p-6 text-center"
              >
                <CheckCircle2
                  className="mx-auto h-12 w-12 text-[#C6F135]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-xl font-bold text-[#F5F5F0] uppercase">
                  DEMO REQUEST CONFIRMED
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F5F0]/85">
                  Thank you, <strong className="text-[#C6F135]">{fullName}</strong>
                  . We&apos;ve recorded your{' '}
                  {payload.type === 'class' ? 'class spot preview' : 'demo enquiry'}{' '}
                  for <span className="underline">{email}</span>.
                </p>
                <div className="mt-4 flex items-start gap-2 rounded-lg border border-white/10 bg-[#0B0B0B]/70 p-3 text-left text-xs text-[#929292]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F135]" aria-hidden="true" />
                  <span>
                    This is an interactive frontend demo only. No real booking,
                    membership charge, or backend submission has occurred.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 w-full cursor-pointer rounded-full bg-[#C6F135] px-6 py-3.5 font-display text-xs font-bold tracking-[0.16em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#d6f863]"
                >
                  DONE
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="booking-full-name"
                    className="mb-1.5 block text-xs font-semibold tracking-wider text-[#F5F5F0] uppercase"
                  >
                    Full Name <span className="text-[#C6F135]">*</span>
                  </label>
                  <input
                    id="booking-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="e.g. Aarav Mehta"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'booking-name-error' : undefined}
                    className="w-full rounded-xl border border-white/15 bg-[#1D1D1D] px-4 py-3 text-sm text-[#F5F5F0] placeholder-[#929292] focus:border-[#C6F135] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="booking-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="mb-1.5 block text-xs font-semibold tracking-wider text-[#F5F5F0] uppercase"
                  >
                    Email Address <span className="text-[#C6F135]">*</span>
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'booking-email-error' : undefined
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#1D1D1D] px-4 py-3 text-sm text-[#F5F5F0] placeholder-[#929292] focus:border-[#C6F135] focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="booking-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {payload.type !== 'class' && (
                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-[#F5F5F0] uppercase"
                    >
                      Training Goal (Optional)
                    </label>
                    <input
                      id="booking-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Strength, conditioning, mobility..."
                      className="w-full rounded-xl border border-white/15 bg-[#1D1D1D] px-4 py-3 text-sm text-[#F5F5F0] placeholder-[#929292] focus:border-[#C6F135] focus:outline-none"
                    />
                  </div>
                )}

                <p className="text-[11px] text-[#929292]">
                  Demo interaction only — no real booking or payment will be
                  processed.
                </p>

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#C6F135] px-6 py-4 font-display text-xs font-bold tracking-[0.16em] text-[#0B0B0B] uppercase transition-all duration-300 hover:bg-[#d6f863] hover:shadow-[0_0_24px_rgba(198,241,53,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F0]"
                >
                  {meta.cta}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

import type { Variants } from 'framer-motion';

export const ATHLETIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
} as const;

export const fadeUpVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.78,
      delay,
      ease: ATHLETIC_EASE,
    },
  }),
};

export const staggerContainerVariant: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

export const cardRevealVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: ATHLETIC_EASE,
    },
  },
};

export const imageRevealVariant: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.04,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: ATHLETIC_EASE,
    },
  },
};

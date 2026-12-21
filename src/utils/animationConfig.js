/**
 * Global Animation Configuration
 * All easing curves, durations, and stagger values live here.
 * Adjust to change the feel of the entire site at once.
 */

export const ease = {
  // Signature cinematic easing — premium feel
  cinematic: [0.16, 1, 0.3, 1],
  // Snappy entrance for elements
  entrance: [0.22, 1, 0.36, 1],
  // Smooth exit
  exit: [0.5, 0, 0.75, 0],
  // Spring-like for scale
  spring: [0.175, 0.885, 0.32, 1.275],
};

export const duration = {
  fast: 0.3,
  medium: 0.6,
  slow: 0.9,
  cinematic: 1.2,
};

export const stagger = {
  tight: 0.04,
  normal: 0.08,
  loose: 0.14,
  words: 0.06,
};

/**
 * Reusable animation variants
 */

// Fade up — standard scroll reveal
export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.slow,
      ease: ease.cinematic,
      delay,
    },
  }),
};

// Clip reveal — premium headline word-by-word
export const clipReveal = {
  hidden: { y: '110%', opacity: 0 },
  visible: (delay = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: duration.cinematic,
      ease: ease.cinematic,
      delay,
    },
  }),
};

// Fade in simple
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: duration.medium,
      ease: ease.entrance,
      delay,
    },
  }),
};

// Scale in
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: duration.slow,
      ease: ease.cinematic,
      delay,
    },
  }),
};

// Slide in from left
export const slideLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: duration.slow,
      ease: ease.cinematic,
      delay,
    },
  }),
};

// Slide in from right
export const slideRight = {
  hidden: { opacity: 0, x: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: duration.slow,
      ease: ease.cinematic,
      delay,
    },
  }),
};

// Container for staggered children
export const staggerContainer = (staggerChildren = stagger.normal, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

// Line reveal (for decorative horizontal lines)
export const lineReveal = {
  hidden: { scaleX: 0, originX: 0 },
  visible: (delay = 0) => ({
    scaleX: 1,
    transition: {
      duration: duration.slow,
      ease: ease.cinematic,
      delay,
    },
  }),
};

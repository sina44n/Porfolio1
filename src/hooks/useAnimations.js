import { useReducedMotion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

/**
 * useScrollReveal — returns ref and animation state for scroll-triggered reveals.
 * Automatically respects prefers-reduced-motion.
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const inView = useInView(ref, {
    once: true,
    margin: '-60px 0px',
    ...options,
  });

  return {
    ref,
    // If user prefers reduced motion, content is immediately visible
    isVisible: prefersReducedMotion ? true : inView,
    prefersReducedMotion,
  };
}

/**
 * useTilt — 3D card tilt tracking for mouse position.
 * Returns handlers and a transform string.
 */
export function useTilt(intensity = 8) {
  const ref = useRef(null);
  const { useReducedMotion: isReduced } = { useReducedMotion: false };

  const handleMouseMove = (e) => {
    if (isReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * -intensity;
    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * intensity;
    ref.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    ref.current.style.transition = 'transform 0.05s linear';
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    ref.current.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
  };

  return { ref, handleMouseMove, handleMouseLeave };
}

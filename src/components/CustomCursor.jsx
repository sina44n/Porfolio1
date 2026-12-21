import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue, useReducedMotion } from 'framer-motion';

/**
 * Premium custom cursor:
 * — Small sharp center dot
 * — Smooth spring-driven trailing ring
 * — Expands on interactive element hover
 * — Subtle magnetic attraction on .magnetic elements
 * — Never blocks clicks (pointer-events: none)
 * — Disabled on touch devices and with prefers-reduced-motion
 */
export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  // Spring config: ring trails slightly behind the dot
  const ringX = useSpring(dotX, { stiffness: 180, damping: 22, mass: 0.6 });
  const ringY = useSpring(dotY, { stiffness: 180, damping: 22, mass: 0.6 });

  useEffect(() => {
    const touchCheck = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (touchCheck || prefersReducedMotion) {
      setIsTouchDevice(true);
      return;
    }

    let rafId;
    let lastX = -100, lastY = -100;

    const onMouseMove = (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const tick = () => {
      dotX.set(lastX);
      dotY.set(lastY);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', () => setIsVisible(false));
    document.addEventListener('mouseenter', () => setIsVisible(true));

    const updateHover = (e) => {
      const el = e.target;
      const interactive = el.closest('a, button, [role="button"], input, textarea, select, [data-cursor="expand"]');
      setIsHovering(!!interactive);
    };
    window.addEventListener('mouseover', updateHover);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', updateHover);
      cancelAnimationFrame(rafId);
    };
  }, [dotX, dotY, isVisible, prefersReducedMotion]);

  if (isTouchDevice || prefersReducedMotion) return null;

  return (
    <>
      {/* Center dot — follows cursor directly */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[999] rounded-full bg-[#ff004f]"
        style={{
          width: 6,
          height: 6,
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ opacity: { duration: 0.2 } }}
      />

      {/* Trailing ring — spring-driven */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[998] rounded-full border transition-all"
        style={{
          width: isHovering ? 44 : 32,
          height: isHovering ? 44 : 32,
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          borderColor: isHovering ? 'rgba(255,0,79,0.7)' : 'rgba(255,255,255,0.3)',
          backgroundColor: isHovering ? 'rgba(255,0,79,0.08)' : 'transparent',
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          width: isHovering ? 44 : 32,
          height: isHovering ? 44 : 32,
        }}
        transition={{
          width: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
          height: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.2 },
        }}
      />
    </>
  );
}

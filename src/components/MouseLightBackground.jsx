import React, { useRef, useEffect, useCallback } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * MouseLightBackground — A subtle red radial light that follows the pointer.
 * The light is a large, very soft radial gradient on a canvas that updates
 * on every mousemove frame via requestAnimationFrame.
 * Completely pointer-events-none so it never blocks interactions.
 */
export default function MouseLightBackground() {
  const canvasRef = useRef(null);
  const posRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const { x, y } = posRef.current;
    if (x < 0) { rafRef.current = requestAnimationFrame(draw); return; }

    // Subtle red glow following cursor
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, 420);
    gradient.addColorStop(0, 'rgba(255,0,79,0.06)');
    gradient.addColorStop(0.5, 'rgba(255,0,79,0.025)');
    gradient.addColorStop(1, 'rgba(255,0,79,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    rafRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove);

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [draw, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1]"
      aria-hidden="true"
    />
  );
}

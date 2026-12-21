import React, { useRef, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * HeroOrb — Animated wireframe-style abstract visual for the hero section.
 * Built with Canvas 2D: rotating spherical wireframe with pointer-responsive tilt.
 * Deliberately lightweight; falls back to a simple CSS glow on mobile.
 */
export default function HeroOrb({ className = '' }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const SIZE = 340;
    canvas.width = SIZE;
    canvas.height = SIZE;
    const cx = SIZE / 2;
    const cy = SIZE / 2;
    const R = 130; // sphere radius

    let t = 0;

    const project = (x, y, z) => {
      const scale = 500 / (500 + z);
      return { x: cx + x * scale, y: cy + y * scale, scale };
    };

    const rotateX = (x, y, z, a) => ({
      x,
      y: y * Math.cos(a) - z * Math.sin(a),
      z: y * Math.sin(a) + z * Math.cos(a),
    });

    const rotateY = (x, y, z, a) => ({
      x: x * Math.cos(a) + z * Math.sin(a),
      y,
      z: -x * Math.sin(a) + z * Math.cos(a),
    });

    const RINGS = 10;      // horizontal latitudinal rings
    const SEGS = 20;       // segments per ring
    const MERIDIANS = 12;  // vertical meridian lines

    const render = () => {
      ctx.clearRect(0, 0, SIZE, SIZE);

      // Mouse-based tilt (restrained, elegant)
      const targetTiltX = (mouseRef.current.y - cy) / cy * 0.22;
      const targetTiltY = (mouseRef.current.x - cx) / cx * 0.22;

      // Auto-rotation angle
      const autoY = t * (prefersReducedMotion ? 0 : 0.004);
      const tiltX = targetTiltX;
      const tiltY = autoY + targetTiltY;

      // Draw latitudinal rings
      for (let i = 0; i <= RINGS; i++) {
        const phi = (Math.PI / RINGS) * i;   // 0..PI
        const sinPhi = Math.sin(phi);
        const cosPhi = Math.cos(phi);

        ctx.beginPath();
        let first = true;
        for (let j = 0; j <= SEGS; j++) {
          const theta = (2 * Math.PI / SEGS) * j;
          let { x, y, z } = {
            x: R * sinPhi * Math.cos(theta),
            y: R * cosPhi,
            z: R * sinPhi * Math.sin(theta),
          };
          const rx = rotateX(x, y, z, tiltX);
          const ry = rotateY(rx.x, rx.y, rx.z, tiltY);
          const p = project(ry.x, ry.y, ry.z);

          // Depth-based alpha
          const depthAlpha = Math.max(0, 0.06 + (ry.z + R) / (2 * R) * 0.3);
          if (first) {
            ctx.moveTo(p.x, p.y);
            first = false;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.strokeStyle = `rgba(255,0,79,${0.08 + (i / RINGS) * 0.12})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // Draw meridian lines
      for (let m = 0; m < MERIDIANS; m++) {
        const theta = (2 * Math.PI / MERIDIANS) * m;
        ctx.beginPath();
        let first = true;
        for (let j = 0; j <= RINGS * 2; j++) {
          const phi = (Math.PI / (RINGS * 2)) * j;
          let { x, y, z } = {
            x: R * Math.sin(phi) * Math.cos(theta),
            y: R * Math.cos(phi),
            z: R * Math.sin(phi) * Math.sin(theta),
          };
          const rx = rotateX(x, y, z, tiltX);
          const ry = rotateY(rx.x, rx.y, rx.z, tiltY);
          const p = project(ry.x, ry.y, ry.z);

          if (first) {
            ctx.moveTo(p.x, p.y);
            first = false;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        // Slight accent on a few meridians
        const isAccent = m % 3 === 0;
        ctx.strokeStyle = isAccent
          ? `rgba(255,0,79,0.25)`
          : `rgba(255,255,255,0.07)`;
        ctx.lineWidth = isAccent ? 1 : 0.5;
        ctx.stroke();
      }

      // Center glow dot
      const glowGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 80);
      glowGrad.addColorStop(0, 'rgba(255,0,79,0.08)');
      glowGrad.addColorStop(1, 'rgba(255,0,79,0)');
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 80, 0, Math.PI * 2);
      ctx.fill();

      t++;
      frameRef.current = requestAnimationFrame(render);
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };
    canvas.addEventListener('mousemove', onMouseMove);

    frameRef.current = requestAnimationFrame(render);

    return () => {
      canvas.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(frameRef.current);
    };
  }, [prefersReducedMotion]);

  return (
    <div className={`relative flex items-center justify-center ${className}`} aria-hidden="true">
      {/* Outer atmospheric glow */}
      <div className="absolute inset-0 rounded-full bg-[#ff004f]/5 blur-3xl scale-110" />
      <canvas
        ref={canvasRef}
        className="relative z-10 max-w-full"
        style={{ width: 340, height: 340 }}
      />
    </div>
  );
}

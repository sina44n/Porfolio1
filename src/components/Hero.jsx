import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { ease, duration, clipReveal, fadeIn, staggerContainer } from '../utils/animationConfig';
import HeroOrb from './HeroOrb';

/** Split a string into word spans with clip-reveal animation */
function AnimatedHeadline({ text, className = '', wordClassName = '', delayOffset = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');
  
  // Route text/gradient styling directly to the word span where the text node lives
  const resolvedWordClass = wordClassName || (className && (className.includes('text-') || className.includes('bg-')) ? className : 'text-white');
  const containerClass = className && className !== resolvedWordClass ? className : '';

  return (
    <span className={`inline-block ${containerClass}`} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden leading-[1.15] py-0.5">
          <motion.span
            className={`inline-block ${resolvedWordClass}`}
            style={
              resolvedWordClass.includes('bg-clip-text')
                ? {
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }
                : undefined
            }
            variants={shouldReduceMotion ? undefined : clipReveal}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="visible"
            custom={delayOffset + i * 0.06}
          >
            {word}{i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Animated red light sweep line */
function RedSweep({ delay = 0.6 }) {
  return (
    <motion.span
      className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff004f]/30 to-transparent pointer-events-none"
      initial={{ x: '-110%' }}
      animate={{ x: '110%' }}
      transition={{ duration: 0.9, ease: ease.cinematic, delay }}
      aria-hidden="true"
    />
  );
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [swept, setSwept] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setSwept(true), 800);
    return () => clearTimeout(t);
  }, []);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.1,
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10 my-auto">

        {/* ── LEFT: Editorial Copy ─────────────────────────────── */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-center text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Brand Pill */}
          <motion.div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 w-fit mb-6"
            variants={fadeIn}
            custom={0}
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-[#ff004f]"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="font-mono text-xs tracking-wider text-zinc-300 uppercase">
              {personalInfo.brand} // {personalInfo.title}
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.h2
            className="text-lg sm:text-xl font-mono text-zinc-400 mb-4 tracking-wide"
            variants={fadeIn}
            custom={0.1}
          >
            Hi, I'm{' '}
            <motion.span
              className="text-white font-medium relative inline-block"
              whileHover={{ color: '#ff004f' }}
              transition={{ duration: 0.2 }}
            >
              {personalInfo.name}
            </motion.span>
            .
          </motion.h2>

          {/* ── MAIN HEADLINE with clip-reveal ─── */}
          <motion.h1
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight font-display uppercase leading-[1.05] mb-6"
            variants={containerVariants}
            aria-label="I BUILD DIGITAL EXPERIENCES"
          >
            {/* Line 1: "I BUILD" */}
            <span className="block">
              <AnimatedHeadline text="I BUILD" delayOffset={0.1} />
            </span>

            {/* Line 2: "DIGITAL" with gradient + red sweep */}
            <span className="block relative overflow-hidden py-0.5">
              <AnimatedHeadline
                text="DIGITAL"
                wordClassName="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-zinc-300 drop-shadow-[0_0_35px_rgba(255,255,255,0.2)]"
                delayOffset={0.22}
              />
              {swept && <RedSweep delay={0} />}
            </span>

            {/* Line 3: "EXPERIENCES." with underline */}
            <span className="relative inline-block">
              <AnimatedHeadline text="EXPERIENCES" delayOffset={0.34} />
              <motion.span
                className="text-[#ff004f] font-sans"
                variants={fadeIn}
                custom={0.8}
              >
                .
              </motion.span>
              <motion.span
                className="absolute -bottom-1 left-0 h-[3px] bg-gradient-to-r from-[#ff004f] via-[#ff004f]/60 to-transparent"
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: ease.cinematic, delay: 0.9 }}
                style={{ width: '100%' }}
                aria-hidden="true"
              />
            </span>
          </motion.h1>

          {/* Short Bio */}
          <motion.p
            className="text-base sm:text-lg text-zinc-300 max-w-xl font-normal leading-relaxed mb-8"
            variants={fadeIn}
            custom={0.6}
          >
            {personalInfo.shortBio} Specializing in responsive React interfaces, state architecture, and modern full-stack web solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap items-center gap-4"
            variants={fadeIn}
            custom={0.75}
          >
            <motion.a
              href="#projects"
              id="hero-cta-primary"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#ff004f] text-white font-mono text-sm font-semibold tracking-wide focus:outline-none focus:ring-2 focus:ring-[#ff004f]"
              whileHover={{
                scale: 1.04,
                boxShadow: '0 0 35px rgba(255,0,79,0.55)',
                backgroundColor: '#e00045',
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: ease.entrance }}
            >
              <span>Explore My Work</span>
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="w-4 h-4" />
              </motion.span>
            </motion.a>

            <motion.a
              href="#contact"
              id="hero-cta-secondary"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/10 text-white border border-white/15 font-mono text-sm tracking-wide focus:outline-none focus:ring-2 focus:ring-white/40"
              whileHover={{
                scale: 1.04,
                borderColor: 'rgba(255,255,255,0.35)',
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: ease.entrance }}
            >
              <span>Contact Me</span>
              <motion.span
                whileHover={{ x: 2, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowUpRight className="w-4 h-4 text-zinc-400" />
              </motion.span>
            </motion.a>
          </motion.div>

          {/* Tech Strip */}
          <motion.div
            className="mt-10 pt-6 border-t border-white/8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-zinc-400"
            variants={fadeIn}
            custom={0.9}
          >
            <span className="text-zinc-400 font-semibold uppercase tracking-wider">Core Stack:</span>
            <div className="flex flex-wrap items-center gap-2">
              {['React', 'Redux', 'Tailwind', 'JavaScript', 'Python'].map((tech, i) => (
                <motion.span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/5 text-zinc-300 cursor-default"
                  whileHover={{
                    borderColor: 'rgba(255,0,79,0.5)',
                    color: '#fff',
                    scale: 1.05,
                  }}
                  transition={{ duration: 0.15 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* ── RIGHT: Editorial Portrait + Ambient Orb ───────────── */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end relative">
          {/* Wireframe Orb — ambient 3D visual layered behind */}
          <div className="hidden lg:block absolute -top-14 -right-8 pointer-events-none opacity-35 z-0">
            <HeroOrb className="w-[300px] h-[300px]" />
          </div>

          {/* Profile Photo Card Container with coordinated reveal */}
          <motion.div
            className="relative z-10 w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[300px] group"
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30, clipPath: 'inset(10% 0% 0% 0%)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{
              duration: 1.0,
              ease: ease.cinematic,
              delay: 0.55,
            }}
          >
            {/* Multi-layered atmospheric electric-red glow */}
            <motion.div
              className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#ff004f]/30 via-[#ff004f]/10 to-transparent blur-xl pointer-events-none"
              animate={shouldReduceMotion ? {} : { opacity: [0.55, 0.9, 0.55] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            />

            {/* Editorial Glass Card Frame */}
            <motion.div
              className="relative rounded-2xl p-2.5 glass-panel border border-[#ff004f]/30 hover:border-[#ff004f]/60 bg-[#0c0c10]/95 backdrop-blur-md transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
              whileHover={shouldReduceMotion ? {} : { y: -4, boxShadow: '0 25px 60px -10px rgba(255,0,79,0.25)' }}
              transition={{ duration: 0.35, ease: ease.cinematic }}
            >
              {/* Corner tech accents / editorial brackets */}
              <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t-2 border-l-2 border-[#ff004f]/80 pointer-events-none z-20" />
              <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t-2 border-r-2 border-[#ff004f]/80 pointer-events-none z-20" />
              <div className="absolute bottom-12 left-2 w-2.5 h-2.5 border-b-2 border-l-2 border-[#ff004f]/80 pointer-events-none z-20" />
              <div className="absolute bottom-12 right-2 w-2.5 h-2.5 border-b-2 border-r-2 border-[#ff004f]/80 pointer-events-none z-20" />

              {/* Portrait Image Frame */}
              <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-zinc-950">
                <img
                  src="/sinan.jpg"
                  alt="Portrait of Sinan KP"
                  width="400"
                  height="500"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    if (e.currentTarget.nextSibling) {
                      e.currentTarget.nextSibling.style.display = 'flex';
                    }
                  }}
                />

                {/* Fallback container */}
                <div
                  style={{ display: 'none' }}
                  className="w-full h-full bg-gradient-to-br from-[#121216] to-[#080808] flex-col items-center justify-center p-6 text-center"
                >
                  <div className="w-20 h-20 rounded-2xl bg-[#ff004f]/10 border border-[#ff004f]/40 flex items-center justify-center mb-4">
                    <span className="font-display font-extrabold text-3xl text-[#ff004f]">SK</span>
                  </div>
                  <p className="font-mono text-sm text-white font-medium">{personalInfo.name}</p>
                  <p className="font-mono text-xs text-zinc-500">{personalInfo.brand}</p>
                </div>

                {/* Subtle cinematic gradient overlays for atmospheric depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-transparent to-transparent opacity-65 pointer-events-none" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl pointer-events-none" />

                {/* Bottom editorial badge inside image */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-1.5 rounded-lg bg-black/75 backdrop-blur-md border border-white/10 text-[11px] font-mono text-zinc-300">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff004f] animate-pulse" />
                    <span className="font-medium text-white">{personalInfo.name}</span>
                  </div>
                  <span className="text-zinc-400 text-[10px]">{personalInfo.brand}</span>
                </div>
              </div>

              {/* Card Footer Details */}
              <div className="pt-2.5 pb-1 px-2 flex items-center justify-between text-xs font-mono text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#ff004f]" />
                  <span className="text-zinc-300">Full Stack Aspirant</span>
                </div>
                <span className="text-zinc-500 text-[11px]">// 2026</span>
              </div>
            </motion.div>

            {/* Floating Status Pill */}
            <motion.div
              className="absolute -bottom-3.5 -left-3 sm:-left-4 px-3.5 py-2 rounded-xl glass-panel border border-[#ff004f]/35 bg-[#0d0d12]/95 shadow-xl flex items-center gap-2 text-xs font-mono z-30"
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ease.cinematic, delay: 0.85 }}
              whileHover={shouldReduceMotion ? {} : { scale: 1.04, borderColor: 'rgba(255,0,79,0.55)' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff004f] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff004f]" />
              </span>
              <span className="text-zinc-200 font-medium">Ready to Build & Scale</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <span className="font-mono text-[10px] tracking-widest uppercase">Scroll Down</span>
        <motion.div
          className="w-[1px] h-8 bg-gradient-to-b from-zinc-500 via-[#ff004f] to-transparent"
          animate={{ scaleY: [1, 0.6, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}

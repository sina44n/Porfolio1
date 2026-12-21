import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Target, Cpu } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useAnimations';
import {
  ease,
  duration,
  fadeUp,
  fadeIn,
  slideLeft,
  slideRight,
  staggerContainer,
  lineReveal,
  clipReveal,
} from '../utils/animationConfig';

export default function About() {
  const headingReveal = useScrollReveal();
  const contentReveal = useScrollReveal({ margin: '-40px 0px' });

  const pillars = [
    {
      icon: <Lightbulb className="w-5 h-5 text-[#ff004f]" />,
      title: 'Innate Curiosity',
      desc: 'Deconstructing complex web architectures, state mechanics, and creative interaction design down to core principles.',
    },
    {
      icon: <Target className="w-5 h-5 text-[#ff004f]" />,
      title: 'Builder Mentality',
      desc: 'Transforming ideas into resilient codebases. Focused on maintainability, modular React components, and responsive aesthetics.',
    },
    {
      icon: <Cpu className="w-5 h-5 text-[#ff004f]" />,
      title: 'Full-Stack Vision',
      desc: 'Bridging expressive client-side interfaces with structured programmatic logic, data flow architectures, and backend systems.',
    },
  ];

  return (
    <section
      id="about"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div ref={headingReveal.ref} className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <motion.div
              className="inline-flex items-center gap-2 text-xs font-mono text-[#ff004f] tracking-widest uppercase mb-3"
              variants={fadeIn}
              initial="hidden"
              animate={headingReveal.isVisible ? 'visible' : 'hidden'}
              custom={0}
            >
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-[#ff004f]"
                animate={headingReveal.isVisible ? { scale: [0, 1.4, 1] } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
              />
              <span>01 // WHO I AM</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-display uppercase tracking-tight text-white leading-tight">
              {['CURIOUS BY NATURE.', 'BUILDER BY CHOICE.'].map((line, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span
                    className={`block ${i === 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#ff004f] via-rose-400 to-white' : ''}`}
                    style={i === 1 ? { WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } : undefined}
                    variants={clipReveal}
                    initial="hidden"
                    animate={headingReveal.isVisible ? 'visible' : 'hidden'}
                    custom={0.15 + i * 0.12}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>

            {/* Animated horizontal rule */}
            <motion.div
              className="mt-4 h-[1px] bg-gradient-to-r from-[#ff004f]/60 to-transparent"
              variants={lineReveal}
              initial="hidden"
              animate={headingReveal.isVisible ? 'visible' : 'hidden'}
              custom={0.4}
            />
          </div>

          <motion.div
            className="font-mono text-xs text-zinc-500 md:text-right"
            variants={fadeIn}
            initial="hidden"
            animate={headingReveal.isVisible ? 'visible' : 'hidden'}
            custom={0.5}
          >
            <span>BRAND IDENTITY:</span>
            <span className="block text-zinc-300 font-semibold">{personalInfo.brand}</span>
          </motion.div>
        </div>

        {/* Content Grid */}
        <div ref={contentReveal.ref} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Narrative */}
          <motion.div
            className="lg:col-span-7 space-y-6 text-zinc-300 text-base sm:text-lg leading-relaxed"
            variants={staggerContainer(0.12, 0)}
            initial="hidden"
            animate={contentReveal.isVisible ? 'visible' : 'hidden'}
          >
            {personalInfo.extendedBio.map((paragraph, idx) => (
              <motion.p key={idx} variants={fadeUp} custom={idx * 0.08}>
                {paragraph}
              </motion.p>
            ))}

            {/* Quote Box */}
            <motion.div
              className="p-6 rounded-2xl glass-panel border-l-4 border-l-[#ff004f] border-white/10 mt-8 relative overflow-hidden"
              variants={slideLeft}
              custom={0.3}
              whileHover={{ boxShadow: '0 0 30px rgba(255,0,79,0.1)', x: 2 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="absolute top-0 left-0 w-1 h-full bg-[#ff004f]"
                initial={{ scaleY: 0, originY: 0 }}
                animate={contentReveal.isVisible ? { scaleY: 1 } : {}}
                transition={{ duration: 0.8, ease: ease.cinematic, delay: 0.4 }}
              />
              <p className="font-mono text-sm sm:text-base text-zinc-200 italic leading-snug">
                "{personalInfo.philosophy}"
              </p>
              <span className="block mt-3 font-mono text-xs text-[#ff004f] uppercase tracking-wider">
                — Sinan KP // Core Ethos
              </span>
            </motion.div>
          </motion.div>

          {/* Pillars & Metadata */}
          <motion.div
            className="lg:col-span-5 space-y-4"
            variants={staggerContainer(0.1, 0.15)}
            initial="hidden"
            animate={contentReveal.isVisible ? 'visible' : 'hidden'}
          >
            {/* Snapshot Card */}
            <motion.div
              className="glass-panel rounded-2xl p-6 border border-white/10 hover:border-[#ff004f]/30 transition-colors"
              variants={slideRight}
              custom={0}
            >
              {/* Profile Identity Header */}
              <div className="flex items-center gap-4 pb-5 mb-5 border-b border-white/10">
                <div className="relative shrink-0">
                  {/* Subtle red glow ring */}
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#ff004f] to-rose-600 opacity-60 blur-sm pointer-events-none" />
                  
                  {/* Circular portrait frame */}
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[#ff004f]/60 bg-zinc-950 shadow-inner">
                    <img
                      src="/sinan.jpg"
                      alt="Portrait of Sinan KP"
                      width="80"
                      height="80"
                      loading="lazy"
                      className="w-full h-full object-cover object-[center_18%]"
                    />
                  </div>
                  
                  {/* Live status badge on avatar */}
                  <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-[#0a0a0e] flex items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff004f] ring-2 ring-[#0a0a0e]" />
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-display font-bold text-lg tracking-tight truncate">
                    {personalInfo.name}
                  </h4>
                  <p className="text-zinc-400 font-mono text-xs">{personalInfo.brand}</p>
                  <div className="flex items-center gap-1.5 mt-1 text-[11px] font-mono text-[#ff004f]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff004f] animate-pulse" />
                    <span>Active Builder // 2026</span>
                  </div>
                </div>
              </div>

              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-4 pb-2 border-b border-white/10 flex items-center justify-between">
                <span>Developer Snapshot</span>
                <span className="text-[#ff004f]">Profile</span>
              </h3>
              <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                {[
                  ['Primary Role', 'Aspiring Full Stack'],
                  ['Location', personalInfo.location],
                  ['Focus Areas', 'React, Redux, Modern Web'],
                  ['Languages', 'JavaScript, Python'],
                ].map(([label, value]) => (
                  <div key={label}>
                    <span className="text-zinc-500 block mb-1">{label}</span>
                    <span className="text-zinc-200 font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Pillar Cards */}
            {pillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                className="glass-panel rounded-xl p-5 border border-white/8 flex items-start gap-4"
                variants={fadeUp}
                custom={idx * 0.1}
                whileHover={{
                  borderColor: 'rgba(255,0,79,0.4)',
                  boxShadow: '0 0 25px rgba(255,0,79,0.08)',
                  y: -2,
                }}
                transition={{ duration: 0.25, ease: ease.cinematic }}
              >
                <motion.div
                  className="p-2.5 rounded-lg bg-[#ff004f]/10 border border-[#ff004f]/25 shrink-0 mt-0.5"
                  whileHover={{ scale: 1.12, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  {pillar.icon}
                </motion.div>
                <div>
                  <h4 className="text-white font-mono text-sm font-semibold mb-1">{pillar.title}</h4>
                  <p className="text-zinc-400 text-xs leading-relaxed">{pillar.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { journeyData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useAnimations';
import {
  ease,
  fadeUp,
  fadeIn,
  clipReveal,
  lineReveal,
  staggerContainer,
} from '../utils/animationConfig';

export default function LearningJourney() {
  const [activeStage, setActiveStage] = useState(null);
  const headingReveal = useScrollReveal();
  const timelineReveal = useScrollReveal({ margin: '-40px 0px' });

  return (
    <section id="journey" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div ref={headingReveal.ref} className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <motion.div
              className="inline-flex items-center gap-2 text-xs font-mono text-[#ff004f] tracking-widest uppercase mb-3"
              variants={fadeIn}
              initial="hidden"
              animate={headingReveal.isVisible ? 'visible' : 'hidden'}
              custom={0}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff004f]" />
              <span>04 // ROADMAP & EVOLUTION</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-display uppercase tracking-tight text-white leading-tight">
              {['LEARNING', 'JOURNEY & MILESTONES.'].map((line, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span
                    className={`block ${i === 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-500' : ''}`}
                    variants={clipReveal}
                    initial="hidden"
                    animate={headingReveal.isVisible ? 'visible' : 'hidden'}
                    custom={0.1 + i * 0.12}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>

            <motion.div
              className="mt-4 h-[1px] bg-gradient-to-r from-[#ff004f]/60 to-transparent"
              variants={lineReveal}
              initial="hidden"
              animate={headingReveal.isVisible ? 'visible' : 'hidden'}
              custom={0.4}
            />
          </div>

          <motion.p
            className="text-xs font-mono text-zinc-500 max-w-xs md:text-right"
            variants={fadeIn}
            initial="hidden"
            animate={headingReveal.isVisible ? 'visible' : 'hidden'}
            custom={0.5}
          >
            An authentic, progressive roadmap tracking foundations, architectural mastery, and future ambitions.
          </motion.p>
        </div>

        {/* Timeline */}
        <div ref={timelineReveal.ref} className="relative">
          {/* Animated vertical line */}
          <motion.div
            className="hidden md:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-[#ff004f]/40 to-transparent origin-top"
            initial={{ scaleY: 0 }}
            animate={timelineReveal.isVisible ? { scaleY: 1 } : {}}
            transition={{ duration: 1.4, ease: ease.cinematic, delay: 0.2 }}
            aria-hidden="true"
          />

          <motion.div
            className="space-y-12"
            variants={staggerContainer(0.1, 0.1)}
            initial="hidden"
            animate={timelineReveal.isVisible ? 'visible' : 'hidden'}
          >
            {journeyData.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const isSelected = activeStage === item.stage;

              return (
                <motion.div
                  key={item.stage}
                  variants={fadeUp}
                  custom={idx * 0.08}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Card */}
                  <motion.div
                    className="w-full md:w-[calc(50%-2rem)]"
                    onMouseEnter={() => setActiveStage(item.stage)}
                    onMouseLeave={() => setActiveStage(null)}
                  >
                    <motion.div
                      className={`glass-panel rounded-2xl p-6 sm:p-8 border relative overflow-hidden ${
                        isSelected ? 'border-[#ff004f]/70 bg-[#121217]' : 'border-white/10 bg-[#0e0e12]'
                      }`}
                      animate={
                        isSelected
                          ? {
                              y: -4,
                              boxShadow: '0 0 35px rgba(255,0,79,0.15)',
                            }
                          : { y: 0, boxShadow: '0 0 0px rgba(255,0,79,0)' }
                      }
                      transition={{ duration: 0.3, ease: ease.cinematic }}
                      whileHover={{ borderColor: isSelected ? undefined : 'rgba(255,255,255,0.18)' }}
                    >
                      {/* Phase accent glow */}
                      <motion.div
                        className="absolute -top-8 -right-8 w-20 h-20 rounded-full bg-[#ff004f]/10 blur-2xl pointer-events-none"
                        animate={{ opacity: isSelected ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        aria-hidden="true"
                      />

                      <div className="flex items-center justify-between mb-3">
                        <motion.span
                          className="text-xs font-mono text-[#ff004f] font-semibold tracking-wider uppercase"
                          animate={{ opacity: isSelected ? 1 : 0.7 }}
                        >
                          PHASE // {item.stage}
                        </motion.span>
                        <span className="text-[11px] font-mono text-zinc-500">{item.phase}</span>
                      </div>

                      <h3 className="text-xl font-bold font-mono text-white mb-3 tracking-tight">
                        {item.title}
                      </h3>

                      <p className="text-zinc-300 text-sm leading-relaxed mb-5 font-normal">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                        {item.focus.map((tag, tIdx) => (
                          <motion.span
                            key={tag}
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/[0.04] border border-white/8 text-zinc-400"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: tIdx * 0.04, duration: 0.2 }}
                            whileHover={{ borderColor: 'rgba(255,0,79,0.4)', color: '#fff' }}
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Center node */}
                  <motion.div
                    className="hidden md:flex items-center justify-center relative z-10 w-10 h-10 rounded-full glass-panel border font-mono text-xs font-bold"
                    animate={
                      isSelected
                        ? {
                            borderColor: 'rgba(255,0,79,0.9)',
                            color: '#ff004f',
                            scale: 1.15,
                            boxShadow: '0 0 20px rgba(255,0,79,0.4)',
                          }
                        : {
                            borderColor: 'rgba(255,0,79,0.45)',
                            color: '#ff004f',
                            scale: 1,
                            boxShadow: '0 0 8px rgba(255,0,79,0.15)',
                          }
                    }
                    transition={{ duration: 0.3, ease: ease.cinematic }}
                  >
                    <span>{item.stage}</span>
                  </motion.div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block w-full md:w-[calc(50%-2rem)]" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

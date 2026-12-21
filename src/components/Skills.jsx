import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Terminal, CheckCircle2, ArrowRight } from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useAnimations';
import {
  ease,
  fadeIn,
  clipReveal,
  lineReveal,
} from '../utils/animationConfig';

const skillBadgeLabels = {
  'React': 'Re',
  'Redux Toolkit': 'RT',
  'JavaScript': 'JS',
  'Tailwind CSS': 'TW',
  'Python': 'Py',
  'HTML': 'HTML',
  'CSS': 'CSS',
  'Git': 'Git',
  'GitHub': 'GH',
};

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(skillsData[0]);
  const headingReveal = useScrollReveal();
  const gridReveal = useScrollReveal({ margin: '-40px 0px' });

  const categories = ['All', 'Frontend', 'State Management', 'Language', 'Core Web', 'Tools & Workflow'];

  const filteredSkills =
    activeFilter === 'All'
      ? skillsData
      : skillsData.filter((s) => s.category.toLowerCase() === activeFilter.toLowerCase());

  const handleSelectCategory = (cat) => {
    setActiveFilter(cat);
    const newFiltered =
      cat === 'All'
        ? skillsData
        : skillsData.filter((s) => s.category.toLowerCase() === cat.toLowerCase());

    if (newFiltered.length > 0 && !newFiltered.some((s) => s.name === selectedSkill?.name)) {
      setSelectedSkill(newFiltered[0]);
    }
  };

  return (
    <section id="skills" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div ref={headingReveal.ref} className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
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
                transition={{ duration: 0.5 }}
              />
              <span>02 // TECHNICAL ARSENAL</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-display uppercase tracking-tight text-white leading-tight">
              {['ENGINEERED WITH', 'PURPOSE & PRECISION.'].map((line, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span
                    className={`block ${i === 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400' : ''}`}
                    style={i === 1 ? { WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } : undefined}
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
            Hand-picked modern technologies chosen for robustness, speed, and real-world scalability.
          </motion.p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-white/8">
          {categories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelectCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#ff004f] ${
                  isActive
                    ? 'bg-[#ff004f] text-white font-semibold shadow-[0_0_18px_rgba(255,0,79,0.35)]'
                    : 'bg-white/[0.03] text-zinc-400 border border-white/5 hover:border-white/15 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Balanced Two-Column Layout */}
        <div ref={gridReveal.ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Interactive Skills Grid */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3.5">
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill, index) => {
                  const isSelected = selectedSkill?.name === skill.name;
                  const badgeText = skillBadgeLabels[skill.name] || skill.name.slice(0, 2);

                  return (
                    <motion.div
                      key={skill.name}
                      layout
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
                      transition={{
                        duration: 0.35,
                        ease: ease.cinematic,
                        delay: shouldReduceMotion ? 0 : index * 0.04,
                      }}
                      onClick={() => setSelectedSkill(skill)}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedSkill(skill);
                        }
                      }}
                      className={`group relative p-4.5 rounded-xl border text-left cursor-pointer transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#ff004f] ${
                        isSelected
                          ? 'border-[#ff004f] bg-[#ff004f]/[0.08] shadow-[0_0_24px_rgba(255,0,79,0.22)]'
                          : 'border-white/10 bg-[#0d0d12]/90 hover:border-white/25 hover:bg-[#121217]'
                      }`}
                      whileHover={shouldReduceMotion ? {} : { y: -3 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Selected Accent Line on Top */}
                      {isSelected && (
                        <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-[#ff004f] to-transparent" />
                      )}

                      <div className="flex items-start justify-between gap-3 mb-3">
                        {/* Badge Icon */}
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center font-mono font-bold text-xs tracking-wider shrink-0 border transition-transform duration-300 group-hover:scale-105"
                          style={{
                            backgroundColor: `${skill.color}15`,
                            borderColor: `${skill.color}40`,
                            color: skill.color === '#FFFFFF' ? '#e4e4e7' : skill.color,
                          }}
                        >
                          {badgeText}
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 bg-white/[0.04] px-2 py-0.5 rounded border border-white/5">
                            {skill.category}
                          </span>
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: skill.color }}
                          />
                        </div>
                      </div>

                      <h3 className="text-base font-bold font-mono text-white mb-1.5 tracking-tight group-hover:text-zinc-100 transition-colors">
                        {skill.name}
                      </h3>

                      <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2 mb-3">
                        {skill.tagline}
                      </p>

                      <div className="pt-2.5 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                        <span className={isSelected ? 'text-[#ff004f] font-semibold' : 'group-hover:text-zinc-300 transition-colors'}>
                          {isSelected ? 'Inspecting' : 'Inspect Details'}
                        </span>
                        <ArrowRight
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isSelected ? 'text-[#ff004f] translate-x-0.5' : 'group-hover:translate-x-1 group-hover:text-zinc-300'
                          }`}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Technology Inspector Card */}
          <div className="lg:col-span-5 xl:col-span-4 sticky top-28 w-full">
            <div className="glass-panel rounded-2xl p-6 border border-white/15 bg-[#0e0e12]/95 relative overflow-hidden shadow-2xl">
              {/* Atmospheric Glow */}
              <motion.div
                className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#ff004f]/15 blur-2xl pointer-events-none"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.85, 0.5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              />

              {/* Terminal Header */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10 text-xs font-mono text-zinc-400">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#ff004f]" />
                  <span className="font-semibold text-zinc-200">TECH_INSPECTOR.js</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#ff004f] animate-pulse" />
                  <span className="text-[#ff004f] font-semibold tracking-wider text-[11px]">ACTIVE</span>
                </div>
              </div>

              {/* Inspector Content */}
              <AnimatePresence mode="wait">
                {selectedSkill && (
                  <motion.div
                    key={selectedSkill.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: ease.cinematic }}
                  >
                    {/* Selected Technology Header */}
                    <div className="flex items-center gap-3.5 mb-5">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center font-mono font-bold text-base shadow-lg border"
                        style={{
                          backgroundColor: `${selectedSkill.color}20`,
                          borderColor: `${selectedSkill.color}50`,
                          color: selectedSkill.color === '#FFFFFF' ? '#ffffff' : selectedSkill.color,
                        }}
                      >
                        {skillBadgeLabels[selectedSkill.name] || selectedSkill.name.slice(0, 2)}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold font-mono text-white tracking-tight">
                          {selectedSkill.name}
                        </h4>
                        <span className="text-xs font-mono text-zinc-400">
                          Category: <strong className="text-zinc-200">{selectedSkill.category}</strong>
                        </span>
                      </div>
                    </div>

                    {/* Practical Application */}
                    <div className="p-4 rounded-xl bg-black/60 border border-white/10 mb-4 font-mono text-xs text-zinc-300 space-y-2">
                      <div className="flex items-center justify-between text-zinc-500 text-[11px]">
                        <span>// Practical Application:</span>
                        <span style={{ color: selectedSkill.color }}>verified</span>
                      </div>
                      <p className="text-zinc-200 leading-relaxed font-sans text-sm">
                        {selectedSkill.tagline}
                      </p>
                    </div>

                    {/* Core Highlights */}
                    <div className="space-y-2.5 text-xs font-mono text-zinc-300 mb-5">
                      {[
                        'Applied in active projects',
                        'Component-driven & modular implementation',
                        'Adheres to modern clean code conventions',
                      ].map((item) => (
                        <div key={item} className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#ff004f] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>{activeFilter === 'All' ? 'Showing 9 of 9 skills' : `Category: ${activeFilter}`}</span>
                <span className="text-zinc-400">Select any card</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Check, Info, X } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolioData';
import { useScrollReveal, useTilt } from '../hooks/useAnimations';
import {
  ease,
  fadeUp,
  fadeIn,
  clipReveal,
  lineReveal,
  staggerContainer,
  scaleIn,
} from '../utils/animationConfig';

/**
 * ProjectCard — Full-width project row with image reveal mask, 3D tilt,
 * hover info animation, and staggered entrance.
 */
function ProjectCard({ project, index, onOpenModal }) {
  const [hovered, setHovered] = useState(false);
  const tilt = useTilt(5);
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      variants={fadeUp}
      custom={index * 0.12}
      className="group relative rounded-3xl glass-panel p-6 sm:p-8 lg:p-10 border border-white/10 bg-[#0c0c0f] overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{
        borderColor: 'rgba(255,0,79,0.35)',
        boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
      }}
      transition={{ duration: 0.35, ease: ease.cinematic }}
    >
      {/* Subtle bg glow on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-[#ff004f]/[0.04] to-transparent pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

        {/* Image with mask reveal + tilt */}
        <div className="lg:col-span-7">
          <div
            ref={!shouldReduce ? tilt.ref : null}
            onMouseMove={!shouldReduce ? tilt.handleMouseMove : undefined}
            onMouseLeave={!shouldReduce ? tilt.handleMouseLeave : undefined}
            className="relative rounded-2xl overflow-hidden border border-white/10 bg-zinc-950 aspect-video"
            style={{ willChange: 'transform' }}
          >
            {/* Image reveal mask */}
            <motion.div
              className="absolute inset-0 bg-[#080808] z-10 origin-left"
              initial={{ scaleX: 1 }}
              whileInView={{ scaleX: 0 }}
              viewport={{ once: true, margin: '-80px 0px' }}
              transition={{ duration: 0.85, ease: ease.cinematic, delay: 0.1 + index * 0.08 }}
              aria-hidden="true"
            />

            <motion.img
              src={project.image}
              alt={`${project.title} Preview`}
              className="w-full h-full object-cover object-center"
              animate={{ scale: hovered ? 1.05 : 1 }}
              transition={{ duration: 0.6, ease: ease.cinematic }}
              loading="lazy"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

            {/* Project index badge */}
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-mono text-zinc-300">
              <span>0{index + 1} // {project.category}</span>
            </div>

            {/* Hover overlay: see details */}
            <AnimatePresence>
              {hovered && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px] z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <motion.div
                    className="px-5 py-2.5 rounded-full bg-[#ff004f] text-white font-mono text-sm font-semibold flex items-center gap-2"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    transition={{ duration: 0.25, ease: ease.spring }}
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full">
          <div>
            <motion.span
              className="text-xs font-mono text-[#ff004f] font-semibold tracking-wider uppercase mb-2 block"
              animate={{ opacity: hovered ? 1 : 0.7 }}
              transition={{ duration: 0.2 }}
            >
              {project.category}
            </motion.span>

            <h3 className="text-2xl sm:text-3xl font-bold font-mono text-white mb-4 tracking-tight">
              {project.title}
            </h3>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
              {project.shortDescription}
            </p>

            {/* Feature list with staggered reveal on hover */}
            <div className="space-y-2 mb-6">
              {project.features.map((feat, fIdx) => (
                <motion.div
                  key={fIdx}
                  className="flex items-start gap-2 text-xs font-mono text-zinc-400"
                  animate={{ opacity: hovered ? 1 : 0.6, x: hovered ? 0 : -2 }}
                  transition={{ delay: fIdx * 0.04, duration: 0.25, ease: ease.cinematic }}
                >
                  <motion.span animate={{ color: hovered ? '#ff004f' : 'rgba(255,0,79,0.6)' }}>
                    <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  </motion.span>
                  <span>{feat}</span>
                </motion.div>
              ))}
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2 mb-8">
              {project.technologies.map((tech) => (
                <motion.span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/8 text-zinc-300 font-mono text-xs"
                  whileHover={{ borderColor: 'rgba(255,0,79,0.4)', color: '#fff', scale: 1.04 }}
                  transition={{ duration: 0.15 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff004f] text-white font-mono text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#ff004f]"
              whileHover={{ scale: 1.05, boxShadow: '0 0 22px rgba(255,0,79,0.45)' }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.18 }}
            >
              <span>Live Demo</span>
              <motion.span whileHover={{ x: 2, y: -2 }} transition={{ duration: 0.15 }}>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </motion.span>
            </motion.a>

            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/10 text-zinc-200 border border-white/15 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-white/40"
              whileHover={{ scale: 1.05, borderColor: 'rgba(255,255,255,0.35)' }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.18 }}
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Source Code</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={() => onOpenModal(project)}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-full text-zinc-400 hover:text-white font-mono text-xs ml-auto focus:outline-none"
              whileHover={{ scale: 1.08, color: '#fff' }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.15 }}
            >
              <Info className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Details</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const headingReveal = useScrollReveal();
  const listReveal = useScrollReveal({ margin: '-40px 0px' });

  return (
    <section id="projects" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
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
              <span>03 // FEATURED WORK</span>
            </motion.div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-display uppercase tracking-tight text-white leading-tight">
              {['SELECTED', 'BUILDS & CREATIONS.'].map((line, i) => (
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
            Hand-crafted digital applications built with modern engineering workflows and clean UI paradigms.
          </motion.p>
        </div>

        {/* Projects */}
        <motion.div
          ref={listReveal.ref}
          className="space-y-16"
          variants={staggerContainer(0.1, 0)}
          initial="hidden"
          animate={listReveal.isVisible ? 'visible' : 'hidden'}
        >
          {projectsData.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpenModal={setActiveProjectModal}
            />
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeProjectModal && (
          <motion.div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveProjectModal(null)}
          >
            <motion.div
              className="relative max-w-2xl w-full glass-panel rounded-3xl p-6 sm:p-8 border border-white/20 bg-[#0f0f14] shadow-2xl"
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ duration: 0.35, ease: ease.cinematic }}
              onClick={(e) => e.stopPropagation()}
            >
              <motion.button
                type="button"
                onClick={() => setActiveProjectModal(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.1, rotate: 90 }}
                transition={{ duration: 0.2 }}
                aria-label="Close project modal"
              >
                <X className="w-5 h-5" />
              </motion.button>

              <span className="text-xs font-mono text-[#ff004f] font-semibold tracking-wider uppercase block mb-1">
                {activeProjectModal.category}
              </span>
              <h3 className="text-2xl font-bold font-mono text-white mb-4">{activeProjectModal.title}</h3>

              <div className="rounded-xl overflow-hidden aspect-video mb-6 border border-white/10">
                <img
                  src={activeProjectModal.image}
                  alt={activeProjectModal.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-zinc-300 text-sm leading-relaxed mb-6 font-normal">
                {activeProjectModal.shortDescription}
              </p>

              <h4 className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-2">
                Architecture & Features:
              </h4>
              <div className="space-y-2 mb-6">
                {activeProjectModal.features.map((feat, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-2 text-xs font-mono text-zinc-300"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.25 }}
                  >
                    <Check className="w-3.5 h-3.5 text-[#ff004f] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex gap-2">
                  <motion.a
                    href={activeProjectModal.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff004f] text-white font-mono text-xs font-semibold"
                    whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(255,0,79,0.4)' }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                  >
                    <span>Launch Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </motion.a>
                  <motion.a
                    href={activeProjectModal.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono text-xs"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </motion.a>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">Configurable URLs</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

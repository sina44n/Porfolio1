import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { personalInfo, navigationLinks } from '../data/portfolioData';
import { ease } from '../utils/animationConfig';


export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#060608] py-14 px-4 sm:px-6 lg:px-8 text-zinc-400 font-mono text-xs">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Brand & Rights */}
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="w-8 h-8 rounded-lg bg-[#121215] border border-white/10 flex items-center justify-center">
            <span className="text-[#ff004f] font-bold text-sm">S</span>
          </div>
          <div>
            <div className="text-white font-semibold tracking-wider">
              {personalInfo.name} <span className="text-zinc-500 font-normal">({personalInfo.brand})</span>
            </div>
            <div className="text-zinc-500 text-[11px] mt-0.5">
              Aspiring Full Stack Developer // Built with React & Tailwind CSS
            </div>
          </div>
        </div>

        {/* Navigation Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          {navigationLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Back to Top */}
        <motion.button
          type="button"
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-white/10 text-zinc-300 focus:outline-none focus:ring-2 focus:ring-[#ff004f]"
          whileHover={{ scale: 1.06, borderColor: 'rgba(255,0,79,0.5)', color: '#fff' }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2, ease: ease.cinematic }}
          aria-label="Scroll back to top"
        >
          <span>Back to Top</span>
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#ff004f]" />
          </motion.span>
        </motion.button>

      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-zinc-600 text-[11px] gap-2">
        <span>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</span>
        <span>Obsidian Black (#080808) & Electric Red (#ff004f)</span>
      </div>
    </footer>
  );
}

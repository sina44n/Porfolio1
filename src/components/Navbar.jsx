import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { personalInfo, navigationLinks } from '../data/portfolioData';
import { ease, duration, staggerContainer, fadeIn } from '../utils/animationConfig';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = ['about', 'skills', 'projects', 'journey', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mobileMenuVariants = {
    hidden: { opacity: 0, y: -12, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.28,
        ease: ease.cinematic,
        staggerChildren: 0.05,
        delayChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      y: -8,
      scale: 0.97,
      transition: { duration: 0.2, ease: ease.exit },
    },
  };

  const mobileItemVariants = {
    hidden: { opacity: 0, x: -12 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.25, ease: ease.cinematic } },
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 pt-4 transition-all duration-300">
      <motion.nav
        aria-label="Main Navigation"
        className={`max-w-6xl mx-auto rounded-full px-5 flex items-center justify-between transition-all duration-500 ${
          isScrolled
            ? 'glass-panel shadow-2xl shadow-black/80 border-white/15 py-2.5'
            : 'bg-[#101010]/40 backdrop-blur-sm border border-transparent py-3'
        }`}
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: ease.cinematic, delay: 1.5 }}
      >
        {/* Brand */}
        <motion.a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-wider font-mono text-white focus:outline-none focus:ring-2 focus:ring-[#ff004f] rounded-lg px-1"
          aria-label="Sinan KP Portfolio Home"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.15 }}
        >
          <motion.div
            className="w-7 h-7 rounded-lg bg-[#141416] border border-white/10 flex items-center justify-center"
            whileHover={{ borderColor: 'rgba(255,0,79,0.6)', boxShadow: '0 0 12px rgba(255,0,79,0.3)' }}
            transition={{ duration: 0.2 }}
          >
            <span className="text-[#ff004f] font-bold text-xs">S</span>
          </motion.div>
          <span className="tracking-tighter">
            {personalInfo.brand}
            <motion.span
              className="text-[#ff004f] font-sans"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              _
            </motion.span>
          </span>
        </motion.a>

        {/* Live availability pill */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/8 text-xs text-zinc-400">
          <motion.span
            className="relative flex h-2 w-2"
          >
            <motion.span
              className="absolute inline-flex h-full w-full rounded-full bg-[#ff004f] opacity-75"
              animate={{ scale: [1, 2.2, 1], opacity: [0.75, 0, 0.75] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff004f]" />
          </motion.span>
          <span className="font-mono text-[11px] tracking-tight">Available for opportunities</span>
        </div>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1 font-mono text-xs text-zinc-400" aria-label="Section Links">
          {navigationLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <motion.a
                key={link.name}
                href={link.href}
                className={`relative px-3 py-1.5 rounded-full transition-colors duration-200 hover:text-white ${
                  isActive ? 'text-white font-medium' : 'hover:bg-white/5'
                }`}
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.15 }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 bg-white/10 rounded-full"
                    transition={{ duration: 0.3, ease: ease.cinematic }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </motion.a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <motion.a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono px-4 py-2 rounded-full bg-white text-black font-semibold focus:outline-none focus:ring-2 focus:ring-[#ff004f]"
            whileHover={{
              backgroundColor: '#ff004f',
              color: '#fff',
              scale: 1.04,
            }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.a>

          <motion.button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-[#ff004f]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {mobileMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <X className="w-5 h-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="lg:hidden mt-2 max-w-6xl mx-auto glass-panel rounded-2xl p-5 border border-white/15 overflow-hidden"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="flex flex-col gap-1">
              <motion.div
                variants={mobileItemVariants}
                className="flex items-center gap-2 pb-3 mb-2 border-b border-white/10 text-xs font-mono text-zinc-400"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff004f] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff004f]" />
                </span>
                <span>Open to junior & full-stack roles</span>
              </motion.div>

              {navigationLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  variants={mobileItemVariants}
                  className="px-4 py-2.5 rounded-xl text-zinc-300 hover:text-white hover:bg-white/10 font-mono text-sm transition-colors"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.15 }}
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                variants={mobileItemVariants}
                className="mt-2 text-center py-2.5 rounded-xl bg-[#ff004f] text-white font-mono text-sm font-semibold"
                whileHover={{ backgroundColor: '#e00045' }}
                whileTap={{ scale: 0.97 }}
              >
                Contact Sinan
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

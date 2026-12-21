import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Send, ArrowUpRight, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useAnimations';
import { ease, fadeUp, fadeIn, clipReveal, lineReveal, staggerContainer } from '../utils/animationConfig';


export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formFeedback, setFormFeedback] = useState(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.socialLinks.email);
    setCopied(true);
    
    // Trigger subtle confetti burst
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#ff004f', '#ffffff', '#888888']
      });
    } catch (e) {
      // ignore
    }

    setTimeout(() => setCopied(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (formFeedback) setFormFeedback(null);
  };

  const handleSendMail = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setFormFeedback({
        type: 'error',
        message: 'Please fill in your name, email, and message.'
      });
      return;
    }

    // Compose authentic mailto URI (real, honest, non-faked interaction)
    const emailSubject = encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name} via Portfolio`
    );
    const emailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    const mailtoUrl = `mailto:${personalInfo.socialLinks.email}?subject=${emailSubject}&body=${emailBody}`;

    // Trigger user's mail client
    window.location.href = mailtoUrl;

    setFormFeedback({
      type: 'success',
      message: 'Draft opened in your email client. You can also copy your message below.'
    });
  };

  const handleCopyDraft = () => {
    const draftText = `To: ${personalInfo.socialLinks.email}\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\n${formData.message}`;
    navigator.clipboard.writeText(draftText);
    setFormFeedback({
      type: 'success',
      message: 'Draft message copied to clipboard!'
    });
  };

  const headingReveal = useScrollReveal();
  const contentReveal = useScrollReveal({ margin: '-40px 0px' });

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div ref={headingReveal.ref} className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <motion.div
              className="inline-flex items-center gap-2 text-xs font-mono text-[#ff004f] tracking-widest uppercase mb-3"
              variants={fadeIn} initial="hidden" animate={headingReveal.isVisible ? 'visible' : 'hidden'} custom={0}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff004f]" />
              <span>05 // INITIATE DIALOGUE</span>
            </motion.div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-display uppercase tracking-tight text-white leading-tight">
              {['HAVE AN IDEA?', "LET'S BUILD IT."].map((line, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span
                    className={`block ${i === 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#ff004f] via-rose-400 to-white' : ''}`}
                    variants={clipReveal} initial="hidden"
                    animate={headingReveal.isVisible ? 'visible' : 'hidden'}
                    custom={0.1 + i * 0.12}
                  >{line}</motion.span>
                </span>
              ))}
            </h2>
            <motion.div
              className="mt-4 h-[1px] bg-gradient-to-r from-[#ff004f]/60 to-transparent"
              variants={lineReveal} initial="hidden" animate={headingReveal.isVisible ? 'visible' : 'hidden'} custom={0.4}
            />
          </div>

          <motion.p
            className="text-xs font-mono text-zinc-500 max-w-xs md:text-right"
            variants={fadeIn} initial="hidden" animate={headingReveal.isVisible ? 'visible' : 'hidden'} custom={0.5}
          >
            Open for junior developer positions, internships, and high-impact engineering projects.
          </motion.p>
        </div>

        {/* Contact Grid */}
        <motion.div
          ref={contentReveal.ref}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          variants={staggerContainer(0.1, 0)}
          initial="hidden"
          animate={contentReveal.isVisible ? 'visible' : 'hidden'}
        >
          
          {/* Direct Channels - 5 cols */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Email Card */}
            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 relative overflow-hidden bg-[#0e0e12]">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-[#ff004f]/10 border border-[#ff004f]/30 text-[#ff004f]">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-mono text-base font-bold text-white">Direct Email</h3>
                  <span className="text-xs font-mono text-zinc-500">Quickest response time</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/60 border border-white/8 mb-4 font-mono text-xs sm:text-sm text-zinc-200 flex items-center justify-between">
                <a
                  href={`mailto:${personalInfo.socialLinks.email}`}
                  className="truncate mr-2 text-zinc-200 hover:text-white hover:underline focus:outline-none focus:text-[#ff004f] transition-colors"
                  title={`Send email to ${personalInfo.socialLinks.email}`}
                >
                  {personalInfo.socialLinks.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors shrink-0 focus:outline-none focus:ring-1 focus:ring-[#ff004f]"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {copied && (
                <p className="text-xs font-mono text-emerald-400 mb-3 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>Email copied to clipboard!</span>
                </p>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex-1 py-2.5 rounded-xl bg-white text-black font-mono text-xs font-semibold hover:bg-[#ff004f] hover:text-white transition-all text-center focus:outline-none focus:ring-2 focus:ring-[#ff004f]"
                >
                  {copied ? 'Copied!' : 'Copy Email'}
                </button>
                <a
                  href={`mailto:${personalInfo.socialLinks.email}`}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 text-white border border-white/10 font-mono text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Open Client</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Social Channels */}
            <div className="grid grid-cols-2 gap-4">
              
              {/* GitHub */}
              <a
                href={personalInfo.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover rounded-2xl p-5 border border-white/10 flex flex-col justify-between group focus:outline-none focus:ring-2 focus:ring-[#ff004f]"
              >
                <div className="flex items-center justify-between mb-4">
                  <GithubIcon className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
                  <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-[#ff004f] transition-colors" />
                </div>
                <div>
                  <span className="font-mono text-xs text-zinc-500 block">Repository</span>
                  <span className="font-mono text-sm font-semibold text-white">GitHub</span>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={personalInfo.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover rounded-2xl p-5 border border-white/10 flex flex-col justify-between group focus:outline-none focus:ring-2 focus:ring-[#ff004f]"
              >
                <div className="flex items-center justify-between mb-4">
                  <LinkedinIcon className="w-5 h-5 text-zinc-400 group-hover:text-[#0077b5] transition-colors" />
                  <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-[#ff004f] transition-colors" />
                </div>
                <div>
                  <span className="font-mono text-xs text-zinc-500 block">Professional</span>
                  <span className="font-mono text-sm font-semibold text-white">LinkedIn</span>
                </div>
              </a>

            </div>

            {/* Brand Signature Card */}
            <div className="glass-panel rounded-2xl p-5 border border-white/8 flex items-center justify-between text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ff004f]" />
                <span>Brand: <strong className="text-white">{personalInfo.brand}</strong></span>
              </div>
              <span className="text-zinc-600">Kerala, India</span>
            </div>

          </div>

          {/* Accessible Form - 7 cols */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 bg-[#0e0e12]">
              
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#ff004f]" />
                  <h3 className="font-mono text-sm font-semibold text-white">
                    Send a Message
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-zinc-500">
                  Direct Mailto Protocol
                </span>
              </div>

              <form onSubmit={handleSendMail} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono text-zinc-400 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white font-mono text-sm placeholder:text-zinc-600 focus:outline-none focus:border-[#ff004f] focus:ring-1 focus:ring-[#ff004f] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono text-zinc-400 mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white font-mono text-sm placeholder:text-zinc-600 focus:outline-none focus:border-[#ff004f] focus:ring-1 focus:ring-[#ff004f] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-mono text-zinc-400 mb-1.5">
                    Subject / Topic
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Job Opportunity"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white font-mono text-sm placeholder:text-zinc-600 focus:outline-none focus:border-[#ff004f] focus:ring-1 focus:ring-[#ff004f] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-zinc-400 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your idea, requirements, or role..."
                    className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white font-mono text-sm placeholder:text-zinc-600 focus:outline-none focus:border-[#ff004f] focus:ring-1 focus:ring-[#ff004f] transition-colors resize-none"
                  />
                </div>

                {formFeedback && (
                  <div
                    className={`p-3 rounded-xl font-mono text-xs ${
                      formFeedback.type === 'error'
                        ? 'bg-rose-500/10 border border-rose-500/30 text-rose-400'
                        : 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300'
                    }`}
                  >
                    {formFeedback.message}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ff004f] text-white font-mono text-xs font-semibold hover:bg-[#e00045] transition-all shadow-[0_0_20px_rgba(255,0,79,0.3)] focus:outline-none focus:ring-2 focus:ring-[#ff004f]"
                  >
                    <span>Launch in Mail Client</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white/[0.04] hover:bg-white/10 text-zinc-300 border border-white/10 font-mono text-xs transition-colors focus:outline-none"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Message Draft</span>
                  </button>
                </div>

                <p className="text-[11px] font-mono text-zinc-500 pt-2">
                  * Opens your email client directly with your formatted message. No simulated fake backend submissions.
                </p>
              </form>

            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}

import React from 'react';
import InteractiveBackground from './components/InteractiveBackground';
import MouseLightBackground from './components/MouseLightBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import LearningJourney from './components/LearningJourney';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#080808] text-[#f3f4f6] selection:bg-[#ff004f] selection:text-white">
      {/* Fixed background layers (z-0 → z-1) */}
      <InteractiveBackground />
      <MouseLightBackground />

      {/* Custom desktop cursor */}
      <CustomCursor />

      {/* Floating navigation */}
      <Navbar />

      {/* Main page content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <LearningJourney />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

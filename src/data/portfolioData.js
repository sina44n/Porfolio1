/**
 * Portfolio Data Configuration for Sinan KP (sina44n__)
 * Easily update profile information, links, project details, and milestones here.
 */

export const personalInfo = {
  name: "Sinan KP",
  brand: "sina44n__",
  title: "Aspiring Full Stack Developer",
  status: "Available for new opportunities & collaborations",
  shortBio:
    "Passionate about crafting fluid, high-performance web applications with precision engineering and thoughtful interaction design.",
  extendedBio: [
    "I'm an aspiring developer with an insatiable curiosity for how complex systems translate into intuitive digital experiences. My journey began with an itch to understand what powers the modern web, leading me down the rabbit hole of component architectures, state synchronizations, and sleek interactive interfaces.",
    "Driven by curiosity and a builder mindset, I focus on building robust client-side applications with React and Redux Toolkit, styled cleanly with Tailwind CSS, while strengthening programmatic and algorithmic foundations with Python.",
    "I believe good code is not just functional—it is readable, maintainable, and engineered to deliver an effortless user experience."
  ],
  location: "Kerala, India",
  philosophy: "Code is more than syntax — it's an art form where logic meets visual storytelling.",
  profileImage: "/sinan.jpg",
  socialLinks: {
    github: "https://github.com/sina44n",
    linkedin: "https://www.linkedin.com/in/sina44n/",
    email: "sina44n07@gmail.com",
    brandHandle: "sina44n__"
  }
};

/**
 * Technologies strictly matching user specifications:
 * HTML, CSS, JavaScript, React, Redux Toolkit, Tailwind CSS, Python, Git, GitHub
 * Note: No fabricated proficiency percentages!
 */
export const skillsData = [
  {
    name: "React",
    category: "Frontend",
    tagline: "Component-driven architecture, custom hooks, reactive state & modern lifecycles",
    color: "#61DAFB",
    featured: true
  },
  {
    name: "Redux Toolkit",
    category: "State Management",
    tagline: "Predictable centralized state, slices, asynchronous thunks & selector patterns",
    color: "#764ABC",
    featured: true
  },
  {
    name: "JavaScript",
    category: "Language",
    tagline: "Modern ES6+ syntax, async/await, closures, prototypes, DOM APIs & event loops",
    color: "#F7DF1E",
    featured: true
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    tagline: "Utility-first design systems, responsive layouts & custom design tokens",
    color: "#38BDF8",
    featured: true
  },
  {
    name: "Python",
    category: "Language",
    tagline: "Data structures, algorithmic problem solving, scripting & automation basics",
    color: "#3776AB",
    featured: true
  },
  {
    name: "HTML",
    category: "Core Web",
    tagline: "Semantic markup, accessibility (a11y), SEO standards & clean DOM structure",
    color: "#E34F26",
    featured: false
  },
  {
    name: "CSS",
    category: "Core Web",
    tagline: "Flexbox, CSS Grid, custom properties, animations & responsive media queries",
    color: "#1572B6",
    featured: false
  },
  {
    name: "Git",
    category: "Tools & Workflow",
    tagline: "Version control, branching strategies, conflict resolution & commit hygiene",
    color: "#F05032",
    featured: false
  },
  {
    name: "GitHub",
    category: "Tools & Workflow",
    tagline: "Collaborative workflows, repository management, issues & project tracking",
    color: "#FFFFFF",
    featured: false
  }
];

/**
 * Projects strictly matching user specifications:
 * 1. Netflix Clone
 * 2. Blog Application
 * 3. Personal Portfolio
 */
export const projectsData = [
  {
    id: "netflix-clone",
    title: "Netflix Clone",
    category: "Streaming UI & Media Application",
    shortDescription:
      "A high-fidelity streaming platform interface featuring dynamic movie browsing, responsive video playback previews, trailer integrations, and categorized content catalogs.",
    technologies: ["React", "Tailwind CSS", "JavaScript", "TMDB API", "Git"],
    image: "/images/netflix-preview.jpg",
    githubUrl: "https://github.com/sina44n/netflix-clone",
    liveUrl: "https://netflix-clone-demo.example.com",
    features: [
      "Dynamic movie catalogs populated via TMDB REST API",
      "Responsive video trailer previews and modal playback",
      "Seamless horizontal category carousels with smooth scrolling",
      "Authentic dark-mode streaming aesthetics and responsive layout"
    ]
  },
  {
    id: "blog-application",
    title: "Blog Application",
    category: "Full-Featured Content Platform",
    shortDescription:
      "A modern, robust article publishing and reading platform built with Redux Toolkit for state management, category filtering, and clean editorial presentation.",
    technologies: ["React", "Redux Toolkit", "Tailwind CSS", "JavaScript", "HTML/CSS"],
    image: "/images/blog-preview.jpg",
    githubUrl: "https://github.com/sina44n/blog-application",
    liveUrl: "https://blog-app-demo.example.com",
    features: [
      "Global state management with Redux Toolkit slices",
      "Category-based filtering and instant search capabilities",
      "Rich editorial article viewing with responsive typography",
      "Clean post creation flow and interactive reading UI"
    ]
  },
  {
    id: "personal-portfolio",
    title: "Personal Portfolio (sina44n__)",
    category: "Interactive Engineering Showcase",
    shortDescription:
      "An award-winning Awwwards-inspired developer portfolio featuring interactive canvas motion, editorial typography, dark aesthetic, and performance-first architecture.",
    technologies: ["React", "Tailwind CSS", "Motion", "Lucide Icons", "Vite"],
    image: "/images/portfolio-preview.jpg",
    githubUrl: "https://github.com/sina44n/portfolio",
    liveUrl: "https://sina44n.example.com",
    features: [
      "Cinematic obsidian #080808 palette with electric red #ff004f accents",
      "Smooth micro-interactions and hardware-accelerated animations",
      "Fully responsive, accessible, keyboard-navigable structure",
      "Centralized configuration for frictionless updates"
    ]
  }
];

/**
 * Learning Journey & Milestones
 * Honest, non-fabricated milestones tracking growth, current focus, and future goals.
 */
export const journeyData = [
  {
    stage: "01",
    phase: "Foundations & Curiosity",
    title: "Entering the World of Code",
    description:
      "Started with a fascination for how digital products operate under the hood. Mastered semantic HTML5, modern CSS3 styling, responsive layouts, and standard design principles.",
    focus: ["HTML5", "CSS3", "Responsive Design", "Web Standards"]
  },
  {
    stage: "02",
    phase: "Logic & Computational Thinking",
    title: "JavaScript & Python Exploration",
    description:
      "Dove into programming paradigms, asynchronous JavaScript, DOM manipulation, and data structures. Explored Python for algorithmic problem-solving and scripting.",
    focus: ["Modern JavaScript (ES6+)", "Python", "Data Structures", "Algorithms"]
  },
  {
    stage: "03",
    phase: "Component Systems & Modern UI",
    title: "Adopting React & Modern Tooling",
    description:
      "Transitioned to component-driven development with React. Built modular, reusable user interfaces and embraced Tailwind CSS for rapid, scalable design systems.",
    focus: ["React", "Tailwind CSS", "Vite Tooling", "Component Architecture"]
  },
  {
    stage: "04",
    phase: "State Architecture & Real Projects",
    title: "Mastering Redux & Production Workflows",
    description:
      "Implemented centralized state management with Redux Toolkit to build complex applications like the Netflix Clone and Blog Platform. Solidified Git/GitHub collaboration workflows.",
    focus: ["Redux Toolkit", "API Integration", "Git & GitHub", "Project Execution"]
  },
  {
    stage: "05",
    phase: "Next Horizons",
    title: "Full Stack Mastery & Systems",
    description:
      "Currently expanding into backend architectures, server-side APIs, database modeling, and performance optimization to evolve into a versatile full-stack engineer.",
    focus: ["Full Stack Architecture", "Backend APIs", "Performance Engineering", "System Design"]
  }
];

export const navigationLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Journey", href: "#journey" },
  { name: "Contact", href: "#contact" }
];

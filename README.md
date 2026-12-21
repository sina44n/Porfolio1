# Sinan KP — Developer Portfolio (sina44n__)

An award-winning, Awwwards-inspired developer portfolio website engineered with **React 19**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Canvas Animations**.

![Portfolio Preview](/images/portfolio-preview.jpg)

---

## 🎨 Visual Identity

- **Background**: Obsidian Black (`#080808`)
- **Accent**: Electric Neon Crimson (`#ff004f`)
- **Typography**: Space Grotesk, Syne & JetBrains Mono (Google Fonts)
- **Aesthetic**: Cinematic, spacious, editorial typography, refined borders (`rgba(255,255,255,0.08)`), subtle atmospheric red glow, and hardware-accelerated micro-interactions.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 📂 Project Structure

```
Portfolio/
├── public/
│   └── images/
│       ├── profile.jpg            # Profile portrait
│       ├── netflix-preview.jpg    # Netflix Clone preview
│       ├── blog-preview.jpg       # Blog Application preview
│       └── portfolio-preview.jpg  # Portfolio showcase preview
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # Floating glassmorphism dock with live status
│   │   ├── Hero.jsx               # Oversized headline & profile showcase
│   │   ├── About.jsx              # Editorial about section & developer pillars
│   │   ├── Skills.jsx             # 9 core technologies (honest, no fake %)
│   │   ├── Projects.jsx           # Featured builds with interactive modals
│   │   ├── LearningJourney.jsx    # Responsive milestone roadmap timeline
│   │   ├── Contact.jsx            # Direct email copy + honest mail client form
│   │   ├── Footer.jsx             # Clean editorial footer & back-to-top
│   │   ├── InteractiveBackground.jsx # Canvas particle constellation
│   │   ├── CustomCursor.jsx       # Smooth desktop cursor follower
│   │   └── Icons.jsx              # Pixel-perfect SVG brand icons
│   ├── data/
│   │   └── portfolioData.js       # Central data file for all links & content
│   ├── App.jsx                    # Root composition
│   ├── index.css                  # Tailwind CSS v4 & custom design tokens
│   └── main.jsx
├── index.html                     # SEO metadata, OpenGraph tags & typography
├── package.json
└── vite.config.js                 # Vite + Tailwind CSS v4 plugin
```

---

## ⚙️ Customization Guide

All personal information, links, project details, and milestone entries are neatly centralized in **`src/data/portfolioData.js`**:

1. **Update Links & Email**:
   - Change `socialLinks.github`, `socialLinks.linkedin`, and `socialLinks.email` to your active accounts.
2. **Change Profile Photo**:
   - Replace `public/images/profile.jpg` with your own image, or update `profileImage` in `portfolioData.js`.
3. **Update Project Links**:
   - Update `liveUrl` and `githubUrl` inside `projectsData`.

---

## 🛠️ Tech Stack

- **React 19**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React**
- **Framer Motion**
- **Canvas Confetti**

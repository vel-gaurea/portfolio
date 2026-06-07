# 🚀 Velson Gaurea — Personal Portfolio

A modern, fully responsive developer portfolio built with **React + Vite**, featuring smooth animations, 3D elements, a custom animated cursor, and a working contact form.

**Live Site:** [velson-portfolio.vercel.app](https://velson-portfolio.vercel.app)

---

## 📸 Preview

| Hero | About | Projects |
|------|-------|----------|
| Space-themed hero with animated astronaut | Bento-grid about section with rotating globe | Hover-preview project list with modal details |

---

## ✨ Features

- 🎨 **Space-themed UI** — deep dark background with teal, purple, and cosmic accents
- 🪐 **3D Astronaut** — interactive 3D model loaded via Sketchfab + React Three Fiber
- 🌍 **Live Globe** — real-time rotating globe built with COBE, showing Mumbai location
- 🖱️ **Custom Animated Cursor** — GSAP-powered trailing cursor with `mix-blend-mode: difference`
- 🔠 **Flip Words Animation** — cycling hero text powered by Aceternity UI
- ⚙️ **Orbiting Tech Stack** — animated orbiting circles showing tech skills
- 📜 **Scroll Timeline** — animated experience timeline with scroll-driven progress line
- 🃏 **Testimonials Marquee** — auto-scrolling client review cards
- ✉️ **Working Contact Form** — EmailJS integration with success/error alerts
- 📱 **Fully Responsive** — mobile, tablet, and desktop layouts
- ⚡ **Performance Optimised** — lazy loaded sections, RAF-throttled animations, GPU-accelerated transforms

---

## 🛠️ Tech Stack

### Core
| Technology | Purpose |
|---|---|
| [React 19](https://react.dev) | UI framework |
| [Vite](https://vitejs.dev) | Build tool & dev server |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first styling |

### Animation & 3D
| Technology | Purpose |
|---|---|
| [Motion (motion.dev)](https://motion.dev) | Page animations & transitions |
| [GSAP](https://gsap.com) | Custom cursor animation |
| [Three.js](https://threejs.org) | 3D rendering engine |
| [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) | React renderer for Three.js |
| [React Three Drei](https://github.com/pmndrs/drei) | Three.js helpers & utilities |
| [COBE](https://github.com/shuding/cobe) | WebGL globe animation |

### UI Libraries
| Technology | Purpose |
|---|---|
| [Aceternity UI](https://ui.aceternity.com) | Flip words, bento grid components |
| [Magic UI](https://magicui.design) | Marquee, particles, orbiting circles |
| [Tabler Icons](https://tabler.io/icons) | Icon set |

### Services
| Technology | Purpose |
|---|---|
| [EmailJS](https://emailjs.com) | Contact form email delivery |
| [Sketchfab](https://sketchfab.com) | 3D astronaut model |

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── assets/          # SVGs, images, icons
├── src/
│   ├── components/      # Reusable components
│   │   ├── CustomCursor.jsx
│   │   ├── Alert.jsx
│   │   ├── Card.jsx
│   │   ├── CopyEmailButton.jsx
│   │   ├── FlipWords.jsx
│   │   ├── FrameWorks.jsx
│   │   ├── HeroText.jsx
│   │   ├── Loader.jsx
│   │   ├── Marquee.jsx
│   │   ├── OrbitingCircles.jsx
│   │   ├── Particles.jsx
│   │   ├── Project.jsx
│   │   ├── ProjectDetails.jsx
│   │   └── Timeline.jsx
│   ├── constants/
│   │   └── index.js     # Projects, experiences, reviews, socials
│   ├── sections/        # Page sections
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Experiences.jsx
│   │   ├── Testimonial.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env                 # Environment variables (not committed)
├── .gitignore
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/vel-gaurea/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start dev server
npm run dev
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_CONTACT_EMAIL=your_email@gmail.com
VITE_EMAILJS_TO_EMAIL=your_email@gmail.com
```

> ⚠️ Never commit your `.env` file. It's already in `.gitignore`.

### Build for Production

```bash
npm run build
```

---

## 🌐 Deployment

This project is deployed on **Vercel**.

1. Push your code to GitHub
2. Import the repo on [vercel.com](https://vercel.com)
3. Add your environment variables in **Settings → Environment Variables**
4. Deploy — live in under a minute

---

## 📬 Contact

**Velson Gaurea**
- 📧 velsongaurea@gmail.com
- 💼 [linkedin.com/in/velson-gaurea10](https://linkedin.com/in/velson-gaurea10)
- 🐙 [github.com/vel-gaurea](https://github.com/vel-gaurea)
- 📍 Mumbai, India

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> Built with 🤍 by Velson Gaurea — Mumbai
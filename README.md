# 🚀 Premium Portfolio Website

A world-class, modern, responsive portfolio website built with React 19, Vite, Tailwind CSS, Framer Motion, and more.

![Portfolio Preview](./src/assets/images/profile.jpg)

## ✨ Features

- 🎨 **Premium Design** — Apple + Linear + Vercel aesthetic with glassmorphism
- 🌑 **Dark/Light Mode** — Persistent theme with smooth toggle animation
- ⚡ **Lightning Fast** — Vite-powered with lazy loading for all below-fold sections
- 🎭 **Rich Animations** — Framer Motion, particle canvas, floating blobs, typing animation
- 📱 **Fully Responsive** — Mobile-first, looks great on all screen sizes
- ♿ **Accessible** — ARIA labels, keyboard navigation, semantic HTML
- 🔍 **SEO Ready** — Meta tags, Open Graph, Twitter cards, sitemap, robots.txt
- 🖱️ **Custom Cursor** — Animated lagging cursor with hover expansion (desktop)
- 📧 **EmailJS Contact** — Functional contact form with toast notifications
- 📊 **Animated Counters** — CountUp animations for achievements
- 🃏 **3D Tilt Cards** — Perspective tilt effect on project cards
- ⏳ **Loading Screen** — Elegant progress loader

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI Framework |
| Vite | Build tool |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations |
| React Icons | Tech skill icons |
| Lucide React | UI Icons |
| EmailJS | Contact form |
| React Type Animation | Typing effect |
| React CountUp | Animated counters |
| React Intersection Observer | Scroll-triggered animations |
| React Hot Toast | Notifications |
| React Helmet Async | SEO metadata |

## 📁 Folder Structure

```
src/
├── animations/
│   └── variants.js          # Framer Motion animation variants
├── assets/
│   └── images/
│       └── profile.jpg      # Profile photo
├── components/
│   ├── About.jsx
│   ├── Achievements.jsx
│   ├── AnimatedBackground.jsx
│   ├── BackToTop.jsx
│   ├── Certifications.jsx
│   ├── Contact.jsx
│   ├── Cursor.jsx
│   ├── Experience.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Loader.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   ├── Resume.jsx
│   ├── ScrollProgress.jsx
│   ├── Skills.jsx
│   └── ThemeToggle.jsx
├── constants/
│   └── data.js              # All portfolio data (edit this!)
├── context/
│   └── ThemeContext.jsx
├── hooks/
│   └── usePortfolio.js      # Custom hooks
├── App.jsx
├── index.css
└── main.jsx
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/portfolio.git

# Navigate to the project
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## ⚙️ Customization

### 1. Update Your Personal Info

Edit `src/constants/data.js` — this is the **single source of truth** for all content:

```js
export const personalInfo = {
  name: "Your Full Name",        // ← Change this
  title: "Full Stack Developer", // ← Change this
  email: "your@email.com",       // ← Change this
  github: "https://github.com/yourusername",  // ← Change this
  linkedin: "https://linkedin.com/in/...",    // ← Change this
  // ...
};
```

### 2. Replace Profile Photo

Replace `src/assets/images/profile.jpg` with your actual photo.

### 3. Configure EmailJS

1. Go to [emailjs.com](https://www.emailjs.com) and create an account
2. Create a service and email template
3. Update `src/components/Contact.jsx`:

```js
const EMAILJS_SERVICE_ID = "your_service_id";
const EMAILJS_TEMPLATE_ID = "your_template_id";
const EMAILJS_PUBLIC_KEY = "your_public_key";
```

### 4. Add Resume PDF

Place your resume PDF at `public/resume.pdf`.

### 5. Update Projects

Edit the `projectsData` array in `src/constants/data.js` with your actual projects.

### 6. Update SEO

Edit `index.html` to update your name, URLs, and meta descriptions.

## 🏗️ Build for Production

```bash
npm run build
```

## 🌐 Deploy

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or connect your GitHub repo at [vercel.com](https://vercel.com).

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build & deploy
npm run build
netlify deploy --prod --dir=dist
```

Or drag & drop the `dist/` folder at [netlify.com](https://app.netlify.com/drop).

## 🎨 Color Customization

Edit CSS custom properties in `src/index.css`:

```css
:root {
  --primary: #6366f1;    /* Indigo */
  --secondary: #8b5cf6;  /* Purple */
  --accent: #06b6d4;     /* Cyan */
  --amber: #f59e0b;      /* Amber */
  --bg-dark: #0f172a;    /* Dark background */
}
```

## 📄 License

MIT License — feel free to use this for your own portfolio!

---

Made with ❤️ and lots of ☕

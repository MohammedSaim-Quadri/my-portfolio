# Mohammed Saim — Portfolio Website

Premium React + Tailwind CSS + Framer Motion portfolio website.

---

## 📁 Folder Structure

```
portfolio/
├── public/
│   ├── index.html
│   └── images/            ← PUT YOUR IMAGES HERE
│       ├── profile.png    ← ⭐ Your professional headshot (portrait crop)
│       ├── scoutiq.png    ← Project screenshot: ScoutIQ
│       ├── ids.png        ← Project screenshot: Intrusion Detection
│       ├── mlops.png      ← Project screenshot: MLOps Pipeline
│       └── og.png         ← Social share image (1200×630px)
├── src/
│   ├── index.js
│   ├── App.jsx
│   ├── index.css          ← Global styles + Google Fonts import
│   └── components/
│       ├── Navbar.jsx     ← Sticky floating navbar
│       ├── Hero.jsx       ← Bold typographic hero with profile image
│       ├── About.jsx      ← About section with stat grid
│       ├── Projects.jsx   ← Project cards with hover animations
│       ├── Experience.jsx ← Career timeline
│       ├── Skills.jsx     ← Skill category badges
│       ├── Contact.jsx    ← Contact form + social links
│       └── Footer.jsx     ← Minimal footer
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm or yarn

### Install & Run

```bash
# 1. Navigate into the project
cd portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

Opens at **http://localhost:3000**

### Build for production

```bash
npm run build
```

Outputs to `/build` — ready to deploy to Vercel, Netlify, GitHub Pages, etc.

---

## 🖼️ Media Placeholders

Replace these files in `/public/images/`:

| File | Description | Recommended size |
|------|-------------|-----------------|
| `profile.png` | Your headshot | 600×800px, portrait |
| `scoutiq.png` | ScoutIQ screenshot | 1200×675px |
| `ids.png` | IDS project screenshot | 1200×675px |
| `mlops.png` | MLOps pipeline screenshot | 1200×675px |
| `og.png` | Social share card | 1200×630px |

### 🎥 Video Integration

To add video to the hero or a project card, place your `.mp4` in `/public/videos/` then update `Hero.jsx`:

```jsx
// In Hero.jsx, replace the image with:
<video
  src="/videos/demo.mp4"
  autoPlay
  muted
  loop
  playsInline
  className="absolute inset-0 w-full h-full object-cover opacity-20"
/>
```

Or in `Projects.jsx` inside a project card's preview area:
```jsx
<video src="/videos/scoutiq-demo.mp4" autoPlay muted loop playsInline
  className="w-full h-full object-cover" />
```

---

## 🎨 Customization

### Colors (in `index.css`)
```css
:root {
  --noir: #0a0a0a;    /* Primary dark */
  --chalk: #f5f5f0;   /* Background light */
  --mid: #888880;     /* Muted text */
}
```

### Fonts (in `tailwind.config.js`)
- Display: **Bebas Neue** — used for section headings & hero text
- Body: **DM Sans** — clean, modern sans-serif
- Mono: **DM Mono** — labels and badges

### Contact Form
The contact form currently opens your mail client. To use a proper form backend:
- [Formspree](https://formspree.io) — free, no backend needed
- [EmailJS](https://emailjs.com) — client-side email sending

---

## 🌐 Deploy to Vercel (recommended)

```bash
npm install -g vercel
vercel --prod
```

Or connect your GitHub repo to vercel.com for automatic deployments.

---

## ✅ Checklist before going live

- [ ] Replace `profile.png` with your actual photo
- [ ] Add project screenshots (`scoutiq.png`, `ids.png`, `mlops.png`)
- [ ] Update GitHub links in `Projects.jsx` with real repo URLs
- [ ] Add video if desired (see above)
- [ ] Set up contact form backend (Formspree)
- [ ] Add OG image (`og.png`) for social sharing
- [ ] Test on mobile

---

Built with React 18 · Tailwind CSS · Framer Motion · Bebas Neue + DM Sans

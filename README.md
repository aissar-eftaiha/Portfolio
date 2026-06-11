# Aysar Eftaiha — Portfolio

A modern, production-ready developer portfolio built with **Next.js 15**, **TypeScript**, and **Tailwind CSS v4**.

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Fonts:** Inter + JetBrains Mono (Google Fonts)
- **Deployment:** Vercel (recommended)

## 📁 Project Structure

```
app/
├── components/
│   ├── Navbar.tsx       # Fixed navigation with mobile menu
│   ├── Hero.tsx         # Animated hero with terminal widget
│   ├── About.tsx        # About section with stats
│   ├── Skills.tsx       # Tabbed skills with progress bars
│   ├── Experience.tsx   # Timeline of work + education
│   ├── Projects.tsx     # Expandable project cards
│   ├── Contact.tsx      # Contact form + social links
│   └── Footer.tsx       # Footer
├── lib/
│   └── data.ts          # All content (update this file!)
├── globals.css          # Design tokens + global styles
├── layout.tsx           # Root layout + metadata
└── page.tsx             # Main page
```

## 🛠️ Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## ✏️ Customization

All content lives in `app/lib/data.ts`. Update:
- `personalInfo` — name, email, links
- `skills` — your tech stack
- `experience` — work history
- `projects` — your projects
- `education` & `certifications`

## ☁️ Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo
4. Click **Deploy** — no environment variables needed

```bash
# Or via CLI:
npm i -g vercel
vercel --prod
```

## 🎨 Design Decisions

- **Dark theme only** — premium feel, easy on eyes, developer-preferred
- **Indigo/violet accent** — professional, modern, non-generic
- **JetBrains Mono** — authentic developer aesthetic in hero terminal
- **CSS custom properties** — easy theming, zero JS overhead
- **Grid-based layout** — structured, scannable for recruiters

---

Built by Aysar Eftaiha · Amman, Jordan

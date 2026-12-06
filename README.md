# SPARK Event Management

A Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion website for **Spark Event Management** (Chennai, India).

## Project Structure

```text
SPARK/
├── public/
│   └── images/
│       └── pattern.svg          # Hero background pattern
├── src/
│   ├── app/
│   │   ├── about/page.tsx       # About Spark page
│   │   ├── api/
│   │   │   └── contact/route.ts # Contact enquiry endpoint
│   │   ├── careers/page.tsx     # Careers page
│   │   ├── contact/page.tsx     # Contact page
│   │   ├── industries/page.tsx  # Industries served page
│   │   ├── portfolio/page.tsx   # Portfolio showcase page
│   │   ├── services/page.tsx    # Services overview page
│   │   ├── layout.tsx           # Root layout (Navbar, Footer, Toaster, Transitions)
│   │   ├── loading.tsx          # Route loading UI
│   │   └── page.tsx             # Home page
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   └── ui/
│   │       ├── index.tsx
│   │       ├── PageHero.tsx
│   │       ├── PageTransition.tsx
│   │       └── ProgressBar.tsx
│   ├── lib/
│   │   └── googleSheets.ts      # Optional Google Sheets webhook helper
│   ├── styles/
│   │   └── globals.css          # Tailwind CSS and custom utility classes
│   └── types/
│       └── index.ts             # Shared TypeScript interfaces
├── .env.example                 # Environment variable template
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Getting Started

1. Copy `.env.example` to `.env.local` and configure any values you need.
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   npm start
   ```

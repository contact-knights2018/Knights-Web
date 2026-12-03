# KNIGHTS | SREC Motorsport Team Website

Production-ready Next.js App Router website for **KNIGHTS**, the student-led Go-Kart motorsport team from **Sri Ramakrishna Engineering College (SREC), Coimbatore, Tamil Nadu, India**.

## Tech Stack
- **Next.js** (App Router, TypeScript)
- **Tailwind CSS v4**
- **Framer Motion** (`prefers-reduced-motion` aware)
- **Lucide React**
- **Resend** (server-side sponsorship & contact form delivery)

## Project Structure
- `src/app/` — App Router pages, layout, SEO (`sitemap.ts`, `robots.ts`, `icon.tsx`), and `api/contact/route.ts`
- `src/components/` — Modular section components (`Navbar`, `Hero`, `About`, `Achievements`, `Engineering`, `Sponsors`, `Sponsorship`, `Team`, `Contact`, `Footer`)
- `src/data/` — Centralized team, sponsor, achievement, and site configuration (`achievements.ts`, `sponsors.ts`, `team.ts`, `site.ts`)
- `public/images/` — Kart, engineering, sponsor, and team asset directories

## Environment Variables
Copy `.env.example` to `.env.local` for local development and add the required keys in your Vercel project settings:

```env
RESEND_API_KEY=
SPONSORSHIP_EMAIL=
RESEND_FROM_EMAIL=
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_INSTAGRAM_URL=
NEXT_PUBLIC_LINKEDIN_URL=
NEXT_PUBLIC_YOUTUBE_URL=
```

> Note: Without `RESEND_API_KEY` and `SPONSORSHIP_EMAIL`, `/api/contact` returns HTTP `503` with setup instructions instead of faking success.

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Checks
```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deploy to Vercel
```bash
npx vercel login
npx vercel
npx vercel --prod
```

# VIJAYANAND. — Full-Stack Developer Portfolio

Cinematic, ultra-dark crimson portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP ScrollTrigger**, **Lenis**, and **Framer Motion**.

## Quick Start

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Swapping Portfolio Content

All copy, bio text, stats, projects, case studies, skills, arsenal icons, testimonials, social links, and contact info live in one central file:

- [`content/data.ts`](./content/data.ts)

Placeholder visuals live inside `public/images/`:

- `hero-portrait.jpg` — studio portrait for the hero hexagonal panel
- `about-photo.jpg` — polaroid photo in the About section
- `project-*.jpg` — 16:9 / 16:10 project showcase thumbnails

Drop your resume PDF at `public/resume-vijayanand.pdf` (or update `brand.resumeUrl` in `content/data.ts`).

## Environment Variables

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for Open Graph, sitemap, robots, and JSON-LD |
| `CONTACT_TO_EMAIL` | Destination email for contact form messages |
| `CONTACT_FROM_EMAIL` | Verified sender address |
| `RESEND_API_KEY` | Preferred email provider (Resend API) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Optional Nodemailer SMTP fallback |
| `CONTACT_RATE_LIMIT_MAX` | Max submissions per IP per window (default `5`) |
| `CONTACT_RATE_LIMIT_WINDOW_MS` | Sliding window in ms (default `600000` / 10 min) |

When neither Resend nor SMTP is configured, `/api/contact` logs inquiries safely to the server console so local development works out of the box.

## Contact API Security

- Shared **Zod** validation (`lib/validation.ts`)
- Hidden honeypot field (`company`) with silent success for bots
- Sliding-window per-IP rate limiting (`lib/rate-limit.ts`) — swap to Upstash Redis for multi-region serverless deployments
- HTML-escaped email template (`lib/mailer.ts`)

## Scripts

```bash
npm run dev      # Start local dev server
npm run lint     # Run ESLint
npm run build    # Production build
npm run start    # Serve production build
```

## Deploy

### Vercel (Recommended)
1. Push this repository to GitHub/GitLab.
2. Import the project in Vercel and set **Root Directory** to `frontend`.
3. Add environment variables from `.env.example`.
4. Deploy.

### Netlify
1. Import the repo with **Base directory** `frontend`, build command `npm run build`, and the official `@netlify/plugin-nextjs` runtime.
2. Configure environment variables and deploy.

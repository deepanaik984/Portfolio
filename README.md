# Deepa Naik — Portfolio

Single-page Data Analyst portfolio showcasing analytics projects in Python, SQL, Excel, Statistics, and Power BI.

**Live site:** https://deepa-naik-portfolio.vercel.app/

Built during the placement training program at [TAP Academy](https://thetapacademy.com/) (full-stack development, AI and augmented reality training).

## Tech stack

- React 19
- Vite
- Tailwind CSS 4
- GSAP + ScrollTrigger
- EmailJS

## Run locally

```bash
npm install
npm run dev
npm run build
```

## Environment variables

Create a `.env.local` file in the project root with your EmailJS credentials (keep it out of version control):

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

When these variables are empty or unset, the contact form falls back to opening a pre-filled email draft via `mailto:`.

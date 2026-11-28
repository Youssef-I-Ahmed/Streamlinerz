# Streamlinerz — BPO & Lead Generation Website

> **About this repository**
> This is a **from-scratch rebuild (November 2026)** of the Streamlinerz company website, a client project. The live site runs at **[streamlinerz.com](https://streamlinerz.com)**.
> The original source code is no longer available to me. I rebuilt the site here **with AI assistance (Claude Code)** to document its design and features. This is **not** the production code, and no files were copied from the live site's build.

A responsive marketing website for a real estate–focused BPO that finds, qualifies, and delivers motivated-seller leads.

## Features

- **Animated constellation background:** a full-screen canvas of drifting network nodes and contact badges, with links that brighten near the pointer. It pauses when the tab is hidden and respects reduced motion.
- **Scroll-driven logo journey:** the brand mark moves and rotates as you scroll (Framer Motion `useScroll` with spring smoothing).
- **Hero pipeline loop:** an animated "Call Answered → Qualified → Delivered to CRM" orbit.
- **Home sections:** about, why-us, services grid, animated counters, a 6-step process, a comparison table, a testimonial marquee, partner logos, blog teasers, and a contact block.
- **Multi-page routing (React Router):** About, Services, per-service detail pages, a Blog with category filter and search, article pages, FAQ accordion, Contact, and a 404 page.
- **Validated contact form:** per-field errors, ARIA wiring, a booking topic pre-selected from "Book Now", and a success state. It runs in the browser only, with no backend.
- **"Have a question?" chat widget:** in-browser validation; nothing is sent.
- **Fast first load:** secondary pages are lazy-loaded, the font is preconnected, and images below the fold load lazily.

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · React Router · Framer Motion · lucide-react

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5190
npm run build    # type-check + production build
```

`vercel.json` rewrites every route to the SPA, so deep links work when the site is deployed.

## Notes

- The logo mark and photography are the client's brand assets.
- Testimonial authors are shown by initials only.

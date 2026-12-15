# Intsys Technologies website

Static site built with Astro, GSAP ScrollTrigger and Lenis, from the Claude Design canvas.

## Run it

```
npm install
npm run dev       # live editing at http://localhost:4321
npm run build     # finished site in dist/
npm run preview   # check the finished site locally
```

Upload the contents of `dist/` to any static host.

## Where things are

| What | Where |
| --- | --- |
| Phone, email, address | `src/data/site.ts` |
| Case studies | `src/data/cases.ts` |
| SCAIME product and download links | `src/data/scaime.ts` |
| Page text | `src/pages/` |
| Home story, coverage map | `src/components/home/` |
| Clickable facility picture | `src/components/security/Facility.astro` |
| Colours, type, spacing | `src/styles/global.css` |
| Scroll animation | `src/scripts/motion.ts` |
| Photos | `src/assets/img/` (replace a file, keep its name) |
| Web videos | `public/media/`, rebuilt from `Hero video/` by `npm run media` (needs ffmpeg) |
| Removed home page reel section and its clips | `archive/video-showcase/` (not published) |

## Contact form

Copy `.env.example` to `.env` and set `PUBLIC_FORM_ENDPOINT` to a form service address, then build again.
Until then the form opens the visitor's email app with the enquiry filled in.

## Old addresses

`/surveillancesolutions`, `/weighingsolutions` and `/case-studies-1` forward to the new pages (`astro.config.mjs`).
The old `/disclosures` page has no replacement yet.

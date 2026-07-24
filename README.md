# Yeshua Sanchez — Portfolio

A premium, scroll-driven personal portfolio. Monochrome editorial design with
kinetic typography, a custom cursor, a word-by-word about reveal, and a pinned
**horizontal** project gallery (Spotter → Kaiwa → Sola → Jao).

Built from [`portfolio-PROMPT.md`](./portfolio-PROMPT.md) (the design spec).

## Stack

React 19 · TypeScript · Vite 6 · GSAP (ScrollTrigger) · plain CSS. No Tailwind,
no Motion — GSAP drives every animation and the styling lives in `src/index.css`.

## Run

```bash
npm install
npm run dev       # dev server → http://localhost:5173
npm run build     # type-check + production build → dist/
npm run preview   # serve the built dist/
```

## Structure

```
src/
  App.tsx                 # composition + ScrollTrigger.refresh on font load
  index.css               # design tokens + all component styles
  data/projects.ts        # the four projects (edit copy / tags / links here)
  components/
    Cursor.tsx            # desktop custom cursor (accent dot → "View" ring)
    Nav.tsx               # fixed logo + nav (hamburger < 640px)
    Hero.tsx              # kinetic name, scrub-out, scroll cue
    About.tsx             # word-by-word manifesto reveal + portrait parallax
    Work.tsx              # pinned horizontal gallery (stacks on touch/mobile)
    Contact.tsx           # CTA, email + copy, socials, live Manila clock
    ImgPlaceholder.tsx    # dashed placeholder standing in for real images
```

## Make it yours

Everything below is a quick edit — no digging required:

- **Projects** — `src/data/projects.ts`. Update `description`, `tags`, `href`
  (currently `#`), and `imageLabel`.
- **Images** — all imagery is a placeholder (`<ImgPlaceholder>`). Drop real files
  in `public/` and swap the placeholders for `<img src="/…" alt="…" />`:
  - project shots (`spotter`, `kaiwa`, `sola`, `jao`) in `Work.tsx`
  - the portrait in `About.tsx`
- **Social links** — `SOCIALS` array in `src/components/Contact.tsx` (hrefs are `#`).
- **Email** — `EMAIL` constant in `Contact.tsx` (defaults to yeshuaaeons@gmail.com).
- **Colors / type scale** — `:root` tokens at the top of `src/index.css`.

## Notes

- The horizontal Work gallery is enabled on pointer devices (mouse/trackpad).
  On touch and screens < 768px it falls back to a clean vertical stack.
- Fully honors `prefers-reduced-motion` (pins/scrubs disabled, content renders
  linearly), and all links/buttons are keyboard-focusable.

## Deploy

Static output — `npm run build`, then deploy `dist/` to Vercel, Netlify, GitHub
Pages, or any static host.

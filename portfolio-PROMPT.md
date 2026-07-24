# yeshua — Personal Portfolio Landing Page

## Overview

Full-screen, scroll-driven personal portfolio for **Yeshua Sanchez** — a mobile & web developer based in the Philippines. Monochrome editorial aesthetic with kinetic typography and a horizontally-scrolling project gallery. Four phases, all driven by a single vertical scroll:

1. **Hero phase** (first 100vh): Full-viewport near-black canvas with an oversized kinetic wordmark "YESHUA SANCHEZ", a custom cursor, fixed nav, and a role/location caption. On scroll, the name scales/tracks apart and a bone-white panel slides up to reveal the next phase.
2. **About phase** (pinned): A short manifesto reveals word-by-word as you scroll. A portrait image sits to the side with a subtle parallax.
3. **Work phase** (pinned, horizontal): The section pins and four full-bleed project panels translate horizontally (right → left) as you scroll vertically. Order by prominence: **Spotter → Kaiwa → Sola → Jao**. Each panel has an index, title, role, one-line description, tech tags, a placeholder image, and a "view" link.
4. **Contact phase**: A large "let's build something" CTA, email, socials, and a fixed footer fade in.

---

## Tech Stack

> Note: the shipped build uses GSAP for **both** the scroll choreography and the
> entrance animations, and hand-written CSS (design tokens below) instead of a
> utility framework — this keeps the bundle lean and the install bullet-proof.
> Tailwind/Motion are intentionally omitted.

- **React 19** + **TypeScript**
- **Vite 6** with `@vitejs/plugin-react`
- **GSAP 3.13** + `@gsap/react` (`ScrollTrigger` — pinning, scrub, horizontal scroll, entrance reveals)
- **@paper-design/shaders-react** — `MeshGradient` WebGL backdrop behind the hero wordmark (`HeroShader.tsx`); pauses on reduced-motion, tab-hidden, and when scrolled out of view
- **Plain CSS** with CSS custom properties (`src/index.css`) — no utility framework
- **Fonts** (Google Fonts):
  - **Inter Tight** (weights 400, 500, 600) — UI, labels, body
  - **Instrument Serif** (400 + 400 italic) — editorial display accents

---

## Design Tokens

```
/* forest earthy palette */
--ink:      #0F1D15   /* deep pine — hero + work background */
--bone:     #EBE5D6   /* warm oat / parchment — about + contact background */
--muted:    #7C8270   /* sage — secondary text on light */
--muted-d:  #839079   /* moss — secondary text on dark */
--accent:   #CC6B47   /* terracotta clay — used sparingly (index numbers, hover, cursor) */
--line:     rgba(235,229,214,0.15)  /* hairline dividers on dark */
--line-d:   rgba(15,29,21,0.13)     /* hairline dividers on light */
```

Type scale (desktop / mobile):
- Display XL (hero name): `clamp(72px, 15vw, 260px)` — Inter Tight 600, letter-spacing -0.04em, line-height 0.9
- Display L (project title): `clamp(48px, 8vw, 128px)` — Inter Tight 600, -0.04em
- Serif accent: `clamp(28px, 4vw, 64px)` — Instrument Serif 400 italic
- Body: 16px / 15px — Inter Tight 400, line-height 150%, -0.01em
- Label / mono-caps: 12px — Inter Tight 500, uppercase, letter-spacing 0.14em

---

## Asset Placeholders

> All imagery is a placeholder. Swap the `src` when real assets exist. Each placeholder renders a `<div>` with a dashed hairline border, centered label text, and `aspect-ratio` as noted — no external requests until replaced.

- **Hero grain (optional)**: `[PLACEHOLDER: hero-noise.png — 1px repeating grain, opacity 0.04]`
- **About portrait**: `[PLACEHOLDER: portrait.jpg — 3/4 ratio, grayscale]`
- **Project images** (one primary per project, 4/5 portrait crop):
  1. `[PLACEHOLDER: spotter.jpg]`
  2. `[PLACEHOLDER: kaiwa.jpg]`
  3. `[PLACEHOLDER: sola.jpg]`
  4. `[PLACEHOLDER: jao.jpg]`

Placeholder component spec (`<ImgPlaceholder label ratio />`):
- `border: 1px dashed var(--line)` on dark / `var(--line-d)` on light
- centered label: Inter Tight 500, 12px, uppercase, letter-spacing 0.14em, `var(--muted)` — text = `label` prop
- subtle diagonal hatch background via CSS `repeating-linear-gradient(45deg, transparent 0 11px, rgba(128,128,128,0.05) 11px 12px)`
- `object-fit: cover` behavior once a real image replaces it

---

## Section 1: Hero (Kinetic Name)

### Root Container

- `id="scroll-root"`, `position: relative`, `user-select: none`, `background: var(--ink)`
- Custom cursor hidden on desktop (`cursor: none`); default on touch (< 1024px)
- Total document height set by GSAP after layout (sum of pinned scrub distances — see Scroll Timeline)

### 1A. Custom Cursor (Desktop Only, ≥ 1024px)

- `fixed`, `pointer-events-none`, `z-index: 60`, follows `mousemove` via direct DOM writes (`style.left/top = clientX/clientY`), `transform: translate(-50%,-50%)`
- Default: 8px dot, `var(--accent)`, `mix-blend-mode: difference`
- On hover of any `[data-cursor="view"]` element: lerps to a 72px ring (`border: 1.5px solid var(--bone)`, transparent fill) with centered label "VIEW" (Inter Tight 500, 11px, uppercase, tracking 0.14em)
- Lerp position with factor ~0.18 per frame in `requestAnimationFrame` for trailing feel

### 1B. Logo / Monogram (Top Left)

- `position: fixed`, `z-index: 30`, `mix-blend-mode: difference`
- Position: `top: 24px, left: 24px` (desktop) / `top: 16px, left: 16px` (mobile)
- Monogram "YS˚" — Inter Tight 600, 20px, letter-spacing -0.02em, `var(--bone)`
- Motion: opacity 0→1, y 12→0, duration 0.6s, ease `[0.25, 0.1, 0.25, 1]`, delay 0s

### 1C. Header Navigation (Top Right)

- `position: fixed`, `z-index: 30`, `mix-blend-mode: difference`
- Position: `top: 24px, right: 24px` (desktop) / `top: 16px, right: 16px` (mobile)
- Flex row, gap 32px (desktop) / 18px (mobile), align center
- Links: "WORK", "ABOUT", "CONTACT" — Inter Tight 500, 13px, uppercase, letter-spacing 0.12em, `var(--bone)`
  - Anchor-scroll to their sections; hover → underline offset animates in (0→100% width, 0.3s)
  - "ABOUT" hidden on mobile; collapse the rest behind a 2-line hamburger (`M0 8H28`, `M0 18H28`, stroke `var(--bone)`, strokeWidth 2) below 640px
- Motion: same easing as logo, delay 0.15s

### 1D. Hero Wordmark (Center)

- `id="hero-name"`, centered via flex on a `position: sticky; top: 0; height: 100vh` stage, `z-index: 10`
- Two lines, stacked, each `data-line`:
  - Line 1: "YESHUA"
  - Line 2: "SANCHEZ"
- Type: Display XL (see scale), Inter Tight 600, `var(--bone)`, line-height 0.9, text-align center
- Entrance (Motion, per line, staggered): clip-path reveal `inset(100% 0 0 0)` → `inset(0 0 0 0)`, y 40→0, duration 0.9s, ease `[0.16, 1, 0.3, 1]`, stagger 0.08s, delay 0.2s
- Scroll-linked (GSAP scrub over first 100vh):
  - `letter-spacing`: -0.04em → +0.06em
  - `scale`: 1 → 1.08
  - `opacity`: 1 → 0 (fades over last 40% of the phase)
  - `filter`: `blur(0)` → `blur(6px)` over last 30%

### 1E. Role / Location Caption (Bottom Left)

- `position: fixed`, `z-index: 30`, `mix-blend-mode: difference`
- Position: `left: 24px, bottom: 28px` (desktop) / `left: 16px, bottom: 24px` (mobile)
- Two lines:
  - "MOBILE & WEB DEVELOPER" — label style (12px caps, tracking 0.14em), `var(--bone)`
  - "Based in the Philippines " + serif italic "(GMT+8)" — Inter Tight 400 16px + Instrument Serif italic inline
- Motion: opacity 0→1, delay 0.45s

### 1F. Scroll Cue (Bottom Center → Bottom Right on mobile)

- `position: fixed`, `z-index: 30`, `bottom: 28px`, centered (desktop) / `right: 16px` (mobile)
- "SCROLL" label (12px caps, tracking 0.14em, `var(--muted-d)`) + a 1px vertical line (height 40px) with a dot that loops top→bottom (2.2s, ease-in-out, infinite)
- Fades out (`opacity 1→0`) over the first 12vh of scroll

### 1G. Reveal Panel

- `id="reveal-panel"`, `position: fixed, inset: 0`, `z-index: 5`, `background: var(--bone)`
- Starts `translateY(100vh)`; GSAP ScrollTrigger (scrub) slides to `translateY(0)` across the first 100vh, `ease: none`
- Top edge carries a 1px `var(--ink)` hairline for a clean reveal seam
- Once fully up, the About phase content (rendered inside/after the panel) becomes visible

---

## Section 2: About (Manifesto Reveal)

### Container

- `background: var(--bone)`, `color: var(--ink)`, `position: relative`, `z-index: 6`
- Pinned via GSAP for the duration of the word reveal (scrub), then releases into normal flow

### 2A. Section Kicker (Top)

- Row: index "(01)" + label "ABOUT" — label style, `var(--muted)`, with a 1px `var(--line-d)` divider spanning the row width, 24px padding

### 2B. Manifesto Copy (Left / Main)

- Max-width 900px, Display-adjacent size: `clamp(28px, 4.4vw, 60px)`, Inter Tight 500, line-height 1.15, letter-spacing -0.02em
- Copy (mixed weights; serif italic on the emphasized fragments):
  > "I design and build *fast, tactile* products for **mobile and web** — from first sketch to shipped app. Currently crafting interfaces from the *Philippines*, obsessed with motion, detail, and the feel of a thing."
- Word-by-word reveal: each word wrapped in a `<span>`; on scroll (ScrollTrigger scrub tied to the pin), color animates `var(--muted)` → `var(--ink)` sequentially (stagger across scroll progress). Emphasized fragments switch to Instrument Serif italic and reveal in `var(--accent)` before settling to `var(--ink)`.

### 2C. Portrait (Right, Desktop) / Below (Mobile)

- `<ImgPlaceholder label="PORTRAIT" ratio="3/4" />`
- Width 320px (desktop, right-aligned, sticky within section) / full-width (mobile, below copy)
- Parallax: `translateY` -6% → +6% across section scroll (scrub)
- Small caption beneath: "Yeshua Sanchez, 2026" — label style, `var(--muted)`

### 2D. Quick Facts Row (Bottom)

- Flex row (wraps on mobile), 1px `var(--line-d)` top divider, 20px padding
- Three columns, each a label + value:
  - "FOCUS" → "Mobile · Web · Motion"
  - "STACK" → "React · React Native · TypeScript · Node"
  - "AVAILABLE" → "Freelance & full-time"
- Label style for keys; Inter Tight 400 15px for values

---

## Section 3: Work (Horizontal Project Gallery)

### Container / Pin

- `id="work"`, `background: var(--ink)`, `color: var(--bone)`
- GSAP ScrollTrigger: `pin: true`, `scrub: 1`, `start: "top top"`, `end: "+=" + (panelsWidth - window.innerWidth)`
- Inner track: `display: flex`, `width: max-content`, translated `x: 0 → -(panelsWidth - 100vw)` across the pin (horizontal scroll driven by vertical scroll)
- Reduced motion / touch fallback: disable pin, render panels as a normal vertical stack

### 3A. Section Header (First Panel or Fixed Overlay)

- Fixed overlay inside the pinned section, `top: 24px, left: 24px`, `z-index: 20`
- Row: index "(02)" + label "SELECTED WORK" — label style, `var(--bone)`
- Right side: a live "01 — 04" counter that updates to the panel nearest viewport center (label style, `var(--muted-d)` with the active number in `var(--bone)`)

### 3B. Project Panel (repeated ×4)

Each panel: `width: min(78vw, 1100px)` (desktop) / `92vw` (tablet) / `100vw` (mobile), full height, flex, `gap: 48px`, right padding `12vw` between panels. `data-cursor="view"`.

Left column (text, ~40%):
- **Index**: big number "01"–"04" — Instrument Serif 400, `clamp(40px, 6vw, 96px)`, `var(--accent)`
- **Title**: Display L, Inter Tight 600, `var(--bone)` — the project name
- **Role**: label style, `var(--muted-d)` — e.g. "MOBILE APP · LEAD DEV"
- **Description**: Inter Tight 400, `clamp(16px, 1.4vw, 20px)`, line-height 1.5, max-width 46ch, `var(--bone)` at 0.85 opacity
- **Tech tags**: flex-wrap row of pills — Inter Tight 500, 12px, uppercase, tracking 0.08em, `border: 1px solid var(--line)`, radius 999px, padding 6px 12px
- **View link**: text "VIEW PROJECT ↗" — label style, hover moves arrow +4px x and underline sweeps in

Right column (image, ~60%):
- `<ImgPlaceholder ratio="4/5" />` filling the column, `border-radius: 4px`, `overflow: hidden`
- Inner parallax: image content translates `x` -8% → +8% relative to panel progress (deeper-than-track motion for depth)
- On panel-hover (desktop): scale 1 → 1.02, 0.6s ease

#### Panel content

> Descriptions/roles/tech are placeholders — fill with real details. Order is fixed by prominence.

1. **SPOTTER** — index 01
   - Role: `[MOBILE APP · ROLE]`
   - Desc: `[One line on Spotter — the flagship. What it does + the impressive bit.]`
   - Tags: `[React Native]` `[TypeScript]` `[…]`
   - Image: `[PLACEHOLDER: spotter.jpg]`

2. **KAIWA** — index 02
   - Role: `[MOBILE / WEB · ROLE]`
   - Desc: `[One line on Kaiwa — "会話" / conversation. What it does.]`
   - Tags: `[…]`
   - Image: `[PLACEHOLDER: kaiwa.jpg]`

3. **SOLA** — index 03
   - Role: `[WEB APP · ROLE]`
   - Desc: `[One line on Sola.]`
   - Tags: `[…]`
   - Image: `[PLACEHOLDER: sola.jpg]`

4. **JAO** — index 04
   - Role: `[APP · ROLE]`
   - Desc: `[One line on Jao.]`
   - Tags: `[…]`
   - Image: `[PLACEHOLDER: jao.jpg]`

### 3C. End Cap (After Panel 4)

- A narrow panel: "THAT'S THE WORK." — Display L, `var(--muted-d)`, with a downward hint "↓ get in touch" that anchors to Contact
- Marks the end of the horizontal track; releasing the pin scrolls into Contact

---

## Section 4: Contact / Footer

### Container

- `id="contact"`, `background: var(--bone)`, `color: var(--ink)`, `min-height: 100vh`, flex column, `justify-content: space-between`

### 4A. Kicker

- Row: index "(03)" + label "CONTACT" — label style, `var(--muted)`, 1px `var(--line-d)` divider

### 4B. Big CTA (Center)

- Line 1: "Let's build" — Display XL-ish `clamp(48px, 10vw, 160px)`, Inter Tight 600, `var(--ink)`, line-height 0.92
- Line 2: "something " + Instrument Serif italic "good." — mixed on one line
- Entrance: clip-path reveal per line (as hero), triggered when section enters
- Whole block `data-cursor="view"`; primary email link:
  - "hello@yeshua.dev" (or real email) — `clamp(20px, 3vw, 40px)`, Inter Tight 500, hover → `var(--accent)` + animated underline
  - `mailto:` link; also a "COPY" affordance that copies to clipboard and swaps label to "COPIED ✓" for 1.5s

### 4C. Socials Row

- Flex row, gap 28px (wrap on mobile): "GITHUB ↗", "LINKEDIN ↗", "X ↗", "INSTAGRAM ↗" — label style, `var(--ink)`, arrow nudges on hover, open in new tab
- Placeholders for hrefs: `[github]` `[linkedin]` `[x]` `[instagram]`

### 4D. Footer (Bottom Bar)

- Flex row, `justify-content: space-between`, 1px `var(--line-d)` top divider, padding 24px
- Left: "YESHUA SANCHEZ © 2026" — label style, `var(--muted)`
- Center (desktop only): "PHILIPPINES · GMT+8" — label style, `var(--muted)`
- Right: "BACK TO TOP ↑" — label style, scrolls to top (smooth), arrow nudges up on hover
- A live local-time clock (Asia/Manila) optional next to the timezone, updating each second

---

## Scroll Timeline (GSAP)

Single master vertical scroll drives everything. Approximate scrub allocations:

| Range (of virtual scroll) | Phase              | Behavior                                                        |
|---------------------------|--------------------|----------------------------------------------------------------|
| 0 → 100vh                 | Hero               | Name scales/tracks/blurs out; reveal panel slides up           |
| pinned (~120vh)           | About              | Word-by-word manifesto reveal; portrait parallax               |
| pinned (~=panelsWidth)    | Work               | Horizontal translate of 4 panels + end cap; counter updates    |
| normal flow               | Contact            | CTA clip-reveal; footer fades in                               |

- Use a single `gsap.context()` inside `useGSAP`, kill on unmount.
- `ScrollTrigger.refresh()` on resize + after fonts load (`document.fonts.ready`).
- All pins share `anticipatePin: 1` to avoid jump on fast scroll.

---

## CSS (index.css)

```css
@import "tailwindcss";

:root {
  --ink: #0F1D15;
  --bone: #EBE5D6;
  --muted: #7C8270;
  --muted-d: #839079;
  --accent: #CC6B47;
  --line: rgba(235, 229, 214, 0.15);
  --line-d: rgba(15, 29, 21, 0.13);
}

html { scroll-behavior: smooth; }

body {
  background: var(--ink);
  color: var(--bone);
  font-family: "Inter Tight", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

.serif { font-family: "Instrument Serif", Georgia, serif; }

.label {
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.14em;
}

.img-ph {
  background-image: repeating-linear-gradient(
    45deg, transparent 0 11px, rgba(128,128,128,0.05) 11px 12px
  );
}

.will-x { will-change: transform; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .will-x { will-change: auto; }
  /* pins/scrubs disabled in JS; sections render as a plain vertical stack */
}
```

---

## Responsive Breakpoints

| Breakpoint | Range        | Notes                                                        |
|------------|--------------|-------------------------------------------------------------|
| Mobile     | < 640px      | Nav collapses to hamburger; Work becomes vertical stack     |
| Tablet     | 640–1024px   | 92vw panels; custom cursor off; portrait moves below copy   |
| Desktop    | ≥ 1024px     | Full experience: custom cursor, pinned horizontal Work      |

---

## Key Design Principles

- **One accent, used rarely** — `--accent` (terracotta clay) appears only on index numbers, the cursor, and hover states. Everything else is pine-on-parchment or parchment-on-pine.
- **Type is the hero** — no decorative imagery beyond project shots; the wordmarks carry the design.
- **Motion has weight** — clip-path reveals + eased scrubs; nothing fades in flatly. Standard ease `[0.16, 1, 0.3, 1]`.
- **`mix-blend-mode: difference`** on fixed hero overlays so they stay legible over the name and the rising bone panel.
- **`pointer-events-none`** on all fixed decorative overlays (cursor, scroll cue, hero name); interactive elements re-enable it explicitly.
- **RAF for the cursor**, ScrollTrigger scrub for everything scroll-linked — no raw scroll listeners.
- **Accessibility**: honor `prefers-reduced-motion` (disable pins/scrubs, render linear); all links keyboard-focusable with a visible `var(--accent)` focus ring; real `<a>`/`<button>` semantics; alt text on images once real assets land.
- **Placeholders are obvious** — dashed borders + labels so nothing looks accidentally broken before assets are dropped in.
```

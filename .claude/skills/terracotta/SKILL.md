---
name: terracotta
description: >-
  Apply the Terracotta design language — a forest-earthy, editorial,
  kinetic-typography aesthetic: deep pine on warm parchment with a single
  terracotta clay accent, Inter Tight + Instrument Serif italic, hairline
  dividers, and weighted GSAP scroll motion (kinetic wordmarks, pinned
  horizontal galleries, a custom "View" cursor). Use when building or
  restyling a website, landing page, portfolio, or component to match this
  design system, or when someone asks for the "Terracotta" look.
---

# Terracotta

A design language for editorial, motion-forward web work. Born from Yeshua
Sanchez's portfolio; packaged here so the *principles* travel without the
source. Deep pine on warm parchment, one clay accent used sparingly, big
tight type, and motion that has weight.

**One line:** deep pine on warm parchment, one terracotta accent, type as
hero, motion with weight.

## When to use this

Reach for Terracotta when the task is to **build or restyle** a site, landing
page, portfolio, hero, or component and the user wants *this* look — or names
"Terracotta." It's a full aesthetic system (color + type + motion +
principles), not a component library. It's framework-agnostic: the reference
build is React + GSAP + plain CSS, but the tokens and recipes apply to plain
HTML, Next.js, Astro, Svelte, etc.

## How to apply it (do this in order)

1. **Wire the foundation.** Add the two Google Fonts (`<head>` snippet in
   `reference/type-scale.md`) and link `reference/terracotta.css`. That one
   file carries the tokens, reset, `.label` / `.serif` / `.tag` helpers, the
   animated-underline + arrow-nudge utilities, the dashed placeholder, the
   terracotta selection + focus ring, and the reduced-motion guard.
2. **Lay out in alternating pine/parchment sections.** Full-bleed,
   `min-height: 100vh`, each opening with a `.kicker`. The contrast rhythm is
   the layout — no cards, no shadows. See `reference/components.md`.
3. **Set the type.** Fluid `clamp()` display, negative tracking, sub-1
   leading; Inter Tight structural, Instrument Serif italic as a spice. See
   `reference/type-scale.md`.
4. **Add motion last, with weight.** One easing curve, small offsets,
   clip-reveals. Exact GSAP recipes (kinetic wordmark, pinned horizontal
   gallery, custom cursor) in `reference/motion.md`.
5. **Check it against the rules.** Run `reference/principles.md` — especially
   accent restraint, hairlines-not-borders, and the reduced-motion / touch
   fallbacks.

Prefer the tokens and recipes over inventing values. When you must extend the
system, extend *in character* (more sage/moss neutrals, not a new hue).

## Palette (the whole thing)

| Token | Hex | Name | Use |
|---|---|---|---|
| `--ink` | `#0F1D15` | deep pine | dark base — hero/work backgrounds |
| `--bone` | `#EBE5D6` | warm parchment | light base — about/contact backgrounds |
| `--muted` | `#7C8270` | sage | secondary text **on light** |
| `--muted-d` | `#839079` | moss | secondary text **on dark** |
| `--accent` | `#CC6B47` | terracotta clay | the pop — index #s, cursor, hover, focus (rare!) |
| `--line` | `rgba(235,229,214,.15)` | hairline / dark | 1px dividers on pine |
| `--line-d` | `rgba(15,29,21,.13)` | hairline / light | 1px dividers on parchment |

Signature easing: `--ease: cubic-bezier(0.16, 1, 0.3, 1)`.
Never use pure `#000`/`#fff`, gray text, or a second accent hue.

## Signature moves (what makes it *Terracotta*)

- **Kinetic wordmark** — oversized name clip-reveals line-by-line; one line
  filled, one outline-only (`-webkit-text-stroke`).
- **Pinned horizontal gallery** — a section pins and its panels translate
  right→left as you scroll vertically; content reveals as each nears center.
- **Custom "View" cursor** — an accent dot that lerps to the pointer and
  blooms into a 72px "View" ring over `[data-cursor="view"]` (desktop only).
- **`mix-blend-mode: difference` chrome** — fixed logo/nav/caption stay
  legible over both pine and parchment.
- **Dashed hatch placeholders**, **hairline kickers**, **pill tags**,
  **sweep-in underlines**, and **arrow nudges** on hover.

## Reference files

- `reference/terracotta.css` — drop-in tokens + base + helper classes.
- `reference/type-scale.md` — fonts, the full type scale, casing rules.
- `reference/motion.md` — exact GSAP/ScrollTrigger recipes + fallbacks.
- `reference/components.md` — copy-paste HTML for every pattern.
- `reference/principles.md` — the ten principles, anti-patterns, ship checklist.
- `examples/starter.html` — a single self-contained page (no build step) that
  demonstrates the whole system. Open it in a browser to see the aesthetic.

## Guardrails

- Keep the accent **rare** — if it's on more than ~3 things per viewport,
  pull back.
- **Accessibility is the floor:** honor `prefers-reduced-motion`, keep the
  terracotta focus ring, use real semantics, provide the touch/narrow
  vertical fallback for any pinned/horizontal motion.
- Match the surrounding stack. Don't add GSAP/React to a project that isn't
  using them — reproduce the motion values with whatever it already has
  (CSS `@keyframes` + `IntersectionObserver` get you most of the way).

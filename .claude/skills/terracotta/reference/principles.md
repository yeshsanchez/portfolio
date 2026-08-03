# Terracotta — Principles & checklist

The rules that make something read as *Terracotta* rather than "a dark site
with an orange button." Follow these before reaching for anything new.

## The ten principles

1. **One accent, used rarely.** Terracotta clay (`--accent`) appears *only*
   on index numbers, the cursor, hover/emphasis states, selection, and the
   focus ring. Everything else is pine-on-parchment or parchment-on-pine. If
   the accent is on more than ~3 things per viewport, you've overused it.

2. **Pine and parchment, alternating.** Full-bleed sections swap between the
   two bases. The contrast rhythm carries the layout — no cards, no boxes, no
   drop shadows dividing content.

3. **Type is the hero.** The wordmarks *are* the design. No decorative
   graphics beyond project shots. Bias toward bigger type and quieter chrome.

4. **Tight and dense display type.** Big type is negative-tracked (`-0.04em`)
   with sub-1 line-height. Fluid `clamp()` everywhere so it scales without
   breakpoints.

5. **Serif is a spice.** Instrument Serif italic marks emphasized fragments
   and giant index numbers only — never body or headings.

6. **Motion has weight.** Nothing fades in flatly. Clip-reveals and eased
   offsets, all on the single curve `cubic-bezier(0.16, 1, 0.3, 1)`. Micro
   `0.25–0.4s`, entrances `0.6–1s`.

7. **Hairlines, not borders.** Dividers are 1px at ~13–15% opacity
   (`--line` / `--line-d`), tuned per background. Structure is implied, not
   boxed.

8. **`mix-blend-mode: difference`** on fixed chrome so it stays legible over
   both bases as they scroll past. Decorative overlays are
   `pointer-events: none`; interactive ones opt back in.

9. **Placeholders look intentional.** Dashed hairline + diagonal hatch +
   mono-caps label. A missing asset should read as "coming," never "broken."

10. **Accessibility is the floor, not a feature.** Honor
    `prefers-reduced-motion` (bail out of scroll choreography, render linear).
    Real `<a>`/`<button>` semantics. A visible terracotta focus ring on
    everything interactive. Alt text on real images.

## Anti-patterns (don't)

- ❌ Pure black `#000` or pure white `#fff` — always pine `#0f1d15` and
  parchment `#ebe5d6`. The warmth is the point.
- ❌ Terracotta as a fill for large areas or primary buttons. It's an accent,
  not a brand-color banner.
- ❌ Rounded cards, shadows, gradients-as-decoration. The only radii are the
  `4px` on media and `999px` on pills.
- ❌ A second accent hue, or gray text. Secondary text is sage/moss
  (`--muted` / `--muted-d`), which are *desaturated greens*, not neutral gray.
- ❌ Flat `opacity` fade-ins with the browser default ease. Use the curve and
  a small `y`/clip offset.
- ❌ Bold **and** italic on the same word. One emphasis channel each.

## Ship checklist

- [ ] Tokens from `terracotta.css` are the only source of color.
- [ ] Both fonts loaded; `ScrollTrigger.refresh()` (or layout recompute) runs
      after `document.fonts.ready`.
- [ ] Sections alternate pine/parchment; each has a `.kicker`.
- [ ] Accent count is low and deliberate.
- [ ] Every animation uses `var(--ease)` / `expo.out` / `power3.out`.
- [ ] `prefers-reduced-motion` renders a clean linear fallback.
- [ ] Pinned/horizontal motion falls back to a vertical stack on touch/narrow.
- [ ] Focus ring + text selection are terracotta and present.
- [ ] Keyboard-navigable; real link/button semantics; images have alt text.

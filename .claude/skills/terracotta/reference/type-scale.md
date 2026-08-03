# Terracotta — Type

Two families, sharp division of labor.

| Family | Weights | Role |
|---|---|---|
| **Inter Tight** | 400, 500, 600 | Everything structural — display, body, labels, UI |
| **Instrument Serif** | 400 + 400 *italic* | Editorial accent *only* — emphasized words, big index numbers |

The serif is a **spice, not a staple**. It appears on a handful of emphasized
fragments ("*Philippines*", "*actually use*") and the giant panel index
numbers — never for body copy or headings.

Google Fonts link (put in `<head>`):

```html
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,400&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
```

## Scale (as shipped)

All display type is fluid `clamp()`, tight tracking, tight leading. Big type
is **negative-tracked** (`-0.04em`) and **sub-1 line-height** — that density
is the look.

| Token | `font-size` | Weight | Tracking | Leading |
|---|---|---|---|---|
| Display XL — hero wordmark | `clamp(72px, 15vw, 260px)` | 600 | `-0.04em` | `0.9` |
| Display L — project title | `clamp(48px, 8vw, 120px)` | 600 | `-0.04em` | `0.95` |
| Display — contact CTA | `clamp(48px, 10vw, 160px)` | 600 | `-0.04em` | `0.92` |
| Manifesto | `clamp(28px, 4.4vw, 60px)` | 500 | `-0.02em` | `1.15` |
| Serif index (panel №) | `clamp(40px, 6vw, 96px)` | 400 *serif* | `0` | `1` |
| Email / mid | `clamp(20px, 3vw, 40px)` | 500 | — | — |
| Body / description | `clamp(15px, 1.3vw, 19px)` | 400 | — | `1.5` |
| Label / mono-caps | `12px` (11px mobile) | 500 | `0.14em` | `1` |
| Tag (pill) | `12px` | 500 | `0.08em` | `1` |

## Rules

- **Type is the hero.** No decorative imagery beyond project shots; the
  wordmarks carry the design. When in doubt, make the type bigger and the
  chrome quieter.
- **Two casings only:** natural sentence case for display/body, and
  `UPPERCASE` mono-caps (`.label`) for structural bits — kickers, nav,
  captions, tags, footer, "VIEW PROJECT ↗".
- **The outline trick:** a second display line rendered as outline-only
  (`color: transparent; -webkit-text-stroke: 1.4px var(--bone)`) for a
  filled/hollow pairing. Use once, for impact.
- **Emphasis = serif italic + (briefly) accent color**, then settle to the
  base ink. Don't bold *and* italicize; pick one emphasis channel per word.

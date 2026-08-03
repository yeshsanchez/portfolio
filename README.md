# Terracotta 🏺 — a design language, as a Claude skill

**Terracotta** is a forest-earthy, editorial, motion-forward design language:
deep pine on warm parchment, a single terracotta clay accent used sparingly,
big tight type (Inter Tight + Instrument Serif italic), hairline dividers, and
scroll motion that has *weight* — kinetic wordmarks, a pinned horizontal
gallery, and a custom "View" cursor.

Instead of just handing over a website, this repo packages that design language
as a **[Claude](https://claude.com/claude-code) skill** so anyone (or any
agent) can apply the look to a new site, landing page, or component — without
copying the source. The portfolio in this repo is the **reference build**.

> One line: *deep pine on warm parchment, one terracotta accent, type as hero,
> motion with weight.*

<table>
<tr>
<td><code>--ink</code> <code>#0F1D15</code> deep pine</td>
<td><code>--bone</code> <code>#EBE5D6</code> warm parchment</td>
</tr>
<tr>
<td><code>--muted</code> <code>#7C8270</code> sage · <code>--muted-d</code> <code>#839079</code> moss</td>
<td><code>--accent</code> <code>#CC6B47</code> terracotta clay</td>
</tr>
</table>

## Use the skill

The skill lives in [`.claude/skills/terracotta/`](.claude/skills/terracotta).

**In this repo** it's already active — ask Claude Code to *"build a landing page
in the Terracotta style"* and it'll pull the tokens, type scale, motion recipes,
and principles automatically.

**In your own project**, copy the folder into your skills directory:

```bash
# project-local (checked in for your whole team)
cp -R .claude/skills/terracotta /path/to/your-project/.claude/skills/

# or global (available in every Claude Code session)
cp -R .claude/skills/terracotta ~/.claude/skills/
```

Then just describe what you want in the Terracotta look. No copy-pasting CSS.

### What's inside the skill

```
.claude/skills/terracotta/
  SKILL.md                     # entry point — palette, signature moves, how to apply
  reference/
    terracotta.css             # drop-in tokens + reset + helper classes
    type-scale.md              # fonts + the full fluid type scale + casing rules
    motion.md                  # exact GSAP/ScrollTrigger recipes + fallbacks
    components.md              # copy-paste HTML for every pattern
    principles.md              # 10 principles, anti-patterns, ship checklist
  examples/
    starter.html              # a self-contained demo — open it in a browser
```

**Just want to see it?** Open
[`.claude/skills/terracotta/examples/starter.html`](.claude/skills/terracotta/examples/starter.html)
in any browser — no build step, no dependencies.

---

## The reference build (this portfolio)

A premium, scroll-driven personal portfolio for Yeshua Sanchez — the site
Terracotta was distilled from. Kinetic typography, a custom cursor, and a
pinned **horizontal** project gallery (Spotter → Kaiwa → Sola → Jao).

### Stack

React 19 · TypeScript · Vite 6 · GSAP (ScrollTrigger) · plain CSS. No Tailwind,
no Motion — GSAP drives every animation and the styling lives in `src/index.css`.

### Run

```bash
npm install
npm run dev       # dev server → http://localhost:5173
npm run build     # type-check + production build → dist/
npm run preview   # serve the built dist/
```

### Structure

```
src/
  App.tsx                 # composition + ScrollTrigger.refresh on font load
  index.css               # design tokens + all component styles
  data/projects.ts        # the four projects (edit copy / tags / links here)
  components/
    Cursor.tsx            # desktop custom cursor (accent dot → "View" ring)
    Nav.tsx               # fixed logo + nav (hamburger < 640px)
    Hero.tsx              # kinetic name entrance, scroll cue
    About.tsx             # manifesto + facts + GitHub activity
    Work.tsx              # pinned horizontal gallery (stacks on touch/mobile)
    Contact.tsx           # CTA, email + copy, socials, live Manila clock
    ImgPlaceholder.tsx    # dashed placeholder standing in for real images
```

### Make it yours

- **Projects** — `src/data/projects.ts` (`description`, `tags`, `href`, `imageLabel`).
- **Images** — drop real files in `public/` and swap the `<ImgPlaceholder>`s.
- **Social links / email** — `SOCIALS` array + `EMAIL` in `Contact.tsx`.
- **Colors / type scale** — `:root` tokens at the top of `src/index.css`.

### Notes

- The horizontal Work gallery is pointer-only; on touch and screens < 768px it
  falls back to a clean vertical stack.
- Fully honors `prefers-reduced-motion` (pins/scrubs disabled, content renders
  linearly); all links/buttons are keyboard-focusable.

## Deploy

Static output — `npm run build`, then deploy `dist/` to Vercel, Netlify, or any
static host.

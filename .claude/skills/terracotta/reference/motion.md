# Terracotta — Motion

> Motion in Terracotta has **weight**. Nothing fades in flatly. Things
> clip-reveal, ease out of a slight offset, and settle. One easing curve
> carries the whole system; scroll drives the choreography.

## The one easing curve

```
cubic-bezier(0.16, 1, 0.3, 1)
```

- CSS: `transition: <prop> 0.3s var(--ease);` — hovers, underlines, arrows.
- GSAP: the equivalent family is `expo.out` / `power3.out`. Use `power2.out`
  for small chrome fades, `expo.out` for hero/clip reveals, `none` for
  scroll-linked scrubs (the scroll position *is* the timing).

**Durations:** micro-interactions `0.25–0.4s`; entrances `0.6–1s`. Never longer.

## Stack

The reference build uses **GSAP 3 + ScrollTrigger** (with `@gsap/react`'s
`useGSAP`). No Framer Motion, no Tailwind. If you're in a non-React context,
plain GSAP or even CSS `@keyframes` + `IntersectionObserver` reproduce the
same feel — the recipes below are the source of truth for the *values*.

Always wrap GSAP in a scoped context and register plugins once:

```js
gsap.registerPlugin(ScrollTrigger, useGSAP);
```

---

## 1. Kinetic wordmark entrance (the hero)

Two stacked lines, each `<span class="line"><span>WORD</span></span>`.
The outer `.line` has `overflow: hidden` so the inner span reveals as it
rises. **No scrub, no pin — the hero simply scrolls away naturally.**

```js
const lines = gsap.utils.toArray(".hero__name .line > span");
gsap.from(lines, {
  yPercent: 110,     // start fully below its clip
  duration: 1,
  ease: "expo.out",
  stagger: 0.09,
  delay: 0.15,
});

// fixed chrome (logo / nav / caption) drifts up + fades in just after
gsap.from(".chrome", {
  opacity: 0, y: 12, duration: 0.6, ease: "power2.out",
  stagger: 0.12, delay: 0.25,
});
```

Signature detail: line 2 is **outline-only** text
(`color: transparent; -webkit-text-stroke: 1.4px var(--bone)`) so the name
reads as filled + hollow.

## 2. On-enter reveal (About, stacked panels, CTA)

The workhorse pattern: content lifts from a small offset as it enters the
viewport. Fire once (no scrub) for calm sections.

```js
gsap.from(".manifesto", {
  autoAlpha: 0, y: 24, duration: 0.8, ease: "power3.out",
  scrollTrigger: { trigger: root, start: "top 68%" },
});
```

- `autoAlpha` (opacity + visibility) not bare `opacity`.
- Offsets are small: `y: 24–44`. This is a nudge, not a slide-show.
- Stagger groups of children by `0.06–0.12`.

## 3. Pinned horizontal gallery (the Work section)

The signature move. Pin the section and translate an inner flex `track`
horizontally, driven by vertical scroll. A live counter tracks the panel
nearest center.

```js
const el = track.current;           // display:flex; width:max-content
const st = gsap.to(el, {
  x: () => -(el.scrollWidth - window.innerWidth),
  ease: "none",
  scrollTrigger: {
    trigger: root,
    start: "top top",
    end: () => "+=" + (el.scrollWidth - window.innerWidth),
    scrub: 1,
    pin: true,
    anticipatePin: 1,          // no jump on fast scroll
    invalidateOnRefresh: true, // recompute widths on resize
    onUpdate: (self) => {
      const i = Math.min(total, Math.floor(self.progress * total) + 1);
      counter.textContent = String(i).padStart(2, "0");
    },
  },
});
```

Each panel's content reveals **as it slides toward center**, using the
horizontal timeline as the scroll container (`containerAnimation: st`):

```js
gsap.from(bitsOf(panel), {           // idx, title, role, desc, tags, actions
  y: 44, autoAlpha: 0, ease: "power3.out", stagger: 0.08,
  scrollTrigger: {
    containerAnimation: st, trigger: panel,
    start: "left 85%", end: "left 45%", scrub: true,
  },
});
gsap.from(panel.querySelector(".panel__media"), {
  clipPath: "inset(0 0 100% 0)",     // wipe up to reveal the image
  ease: "none",
  scrollTrigger: {
    containerAnimation: st, trigger: panel,
    start: "left 92%", end: "left 52%", scrub: true,
  },
});
```

Scrub-driven reveals are **deterministic at any offset** — content can never
get stuck hidden if the user scrolls fast or jumps.

## 4. Custom cursor (desktop only)

An 8px accent dot that lerps toward the pointer and expands into a 72px
"View" ring over any `[data-cursor="view"]` element. Raw RAF, direct DOM
writes — never a scroll/mousemove React state loop.

```js
if (window.matchMedia("(hover: none)").matches) return; // touch → skip
const pos = { x: innerWidth/2, y: innerHeight/2 }, target = { ...pos };
const onMove = (e) => {
  target.x = e.clientX; target.y = e.clientY;
  el.classList.toggle("is-view", !!e.target.closest?.('[data-cursor="view"]'));
};
const tick = () => {
  pos.x += (target.x - pos.x) * 0.18;   // 0.18 = trailing feel
  pos.y += (target.y - pos.y) * 0.18;
  el.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
  requestAnimationFrame(tick);
};
```

## 5. Ambient loops

- **Scroll cue:** a 1px, 40px-tall line with a 12px segment looping
  top→bottom, `2.2s var(--ease) infinite`.
- **Hero grain:** a `radial-gradient` dot texture at `opacity 0.5`,
  `background-size: 3px 3px`, `mix-blend-mode: overlay`.

---

## Non-negotiables

- **Recompute on font load + resize.** Web-font metrics shift layout, which
  breaks pin/scrub math: `document.fonts.ready.then(() => ScrollTrigger.refresh())`.
- **Respect `prefers-reduced-motion`.** Bail out of GSAP entirely and render
  the linear fallback — for Work, that's a plain vertical stack of panels.
- **Fall back on touch / narrow.** The pinned horizontal gallery is
  pointer-only; below `768px` or `(hover: none)`, stack vertically and reveal
  each panel on vertical enter instead.
- **`will-change: transform`** on the horizontally-translated track only;
  drop it under reduced motion.

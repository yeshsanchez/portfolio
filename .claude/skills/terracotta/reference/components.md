# Terracotta — Component recipes

Copy-paste HTML that matches the design language. All classes are defined in
`terracotta.css`. Colors come from tokens; nothing is hard-coded.

## Section rhythm (the backbone)

Terracotta alternates **pine and parchment** full-bleed sections. That
contrast rhythm *is* the layout. Set a section's mode and the tokens do the
rest:

```html
<!-- dark section: pine bg, bone text -->
<section class="on-dark" style="background: var(--ink); color: var(--bone);">…</section>

<!-- light section: parchment bg, pine text -->
<section class="on-light" style="background: var(--bone); color: var(--ink);">…</section>
```

Reference order: **pine hero → parchment about → pine activity band → pine
work → parchment contact.** Each section is `min-height: 100vh` with a
`clamp()` vertical pad and `var(--pad)` gutter. A shared inner wrapper caps
line length: `max-width: 1400px; margin-inline: auto;`.

## Section kicker

Every section opens with the same index + label + hairline.

```html
<div class="kicker">
  <span class="idx label">(01)</span>
  <span class="ttl label">About</span>
</div>
```

## Fixed chrome (logo / nav / caption)

Fixed overlays use `mix-blend-mode: difference` so they stay legible over
*both* the pine and the parchment as sections scroll under them. Decorative
overlays are `pointer-events: none`; re-enable it on the interactive nav.

```html
<div class="chrome logo">YS˚</div>

<nav class="chrome nav" style="pointer-events:auto">
  <a class="link-underline" href="#work">Work</a>
  <a class="link-underline" href="#about">About</a>
  <a class="link-underline" href="#contact">Contact</a>
</nav>

<div class="chrome caption">
  <span class="label">Mobile &amp; Web Developer</span>
  <span class="sub">Based in the Philippines
    <span class="serif italic">(GMT+8)</span></span>
</div>
```

## Animated-underline link

The default text link. Underline sweeps in from the left on hover.

```html
<a class="link-underline" href="#">About</a>
```

## Arrow link (external / directional)

Pair a directional glyph with a nudge on hover.

```html
<a class="link-underline nudge" href="#">
  View Project <span class="arrow">↗</span>
</a>

<a class="nudge-down" href="#contact">
  <span class="arrow">↓</span> Get in touch
</a>
```

## Pill tag row

```html
<div class="panel__tags" style="display:flex;flex-wrap:wrap;gap:8px">
  <span class="tag">React Native</span>
  <span class="tag">TypeScript</span>
  <span class="tag">Supabase</span>
</div>
```

## Project panel (Work)

The horizontal-gallery unit. `data-cursor="view"` opts it into the custom
cursor's "View" ring. Serif index, display title, mono-caps role, body
description, tags, arrow link.

```html
<article class="panel" data-cursor="view">
  <div class="panel__text">
    <span class="panel__idx serif" style="color:var(--accent)">01</span>
    <h2 class="panel__title">Spotter</h2>
    <span class="panel__role label">Mobile App · Solo Dev</span>
    <p class="panel__desc">An AI food &amp; calorie tracker built for the Philippines…</p>
    <div class="panel__tags"><span class="tag">React Native</span> …</div>
    <a class="panel__link label link-underline nudge" href="#">
      View Project <span class="arrow">↗</span>
    </a>
  </div>
  <div class="panel__media" style="aspect-ratio:4/5;border-radius:4px;overflow:hidden;background:#0a0a0a">
    <div class="img-ph"><span class="label">Spotter</span></div>
  </div>
</article>
```

## Dashed image placeholder

Stand-in that reads as *intentional*, not broken — dashed hairline + diagonal
hatch + centered mono-caps label. Swap for a real `<img>` when assets land.

```html
<div class="img-ph">
  <span class="label">Portrait</span>
</div>
<!-- on a parchment section, add .on-light for the darker hairline -->
```

## Big CTA (Contact)

Per-line clip-reveal display type; the last word switches to serif italic.

```html
<h2 class="cta">
  <span class="line"><span>Let's build</span></span>
  <span class="line"><span>something <span class="serif italic accent">good.</span></span></span>
</h2>
<div class="email">
  <a class="link-underline" href="mailto:you@example.com">you@example.com</a>
  <button class="copy label">Copy</button>
</div>
```

## Focus / selection

Free with the token sheet: terracotta text selection and a 2px terracotta
`:focus-visible` ring on every interactive element. Don't remove them —
they're the accessibility floor.

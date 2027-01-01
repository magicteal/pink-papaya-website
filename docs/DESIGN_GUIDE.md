# Pink Papaya Stays — Design Guide

The single source of truth for the public site's look and motion. Tokens live in
`src/app/globals.css` (`@theme` block + `.pp-*` classes); reach for those before writing
raw hex values or one-off sizes.

---

## 1. Brand feel

Warm, editorial, coastal. Think boutique hotel magazine, not booking portal:
generous whitespace, big photography, quiet type, one warm accent. Motion is slow
and soft — things *settle* into place, nothing bounces.

---

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `--color-ink` | `#16323C` | Headings, body text, dark buttons |
| `--color-ink-soft` | `#4A6068` | Paragraphs, secondary text |
| `--color-ink-deep` | `#0E232B` | Image placeholders, darkest surfaces, overlays |
| `--color-papaya` | `#C4704F` | **The only accent.** Primary CTA, italic accent words, active states, icons |
| `--color-papaya-deep` | `#A4553A` | Hover / pressed state of papaya |
| `--color-blush` | `#F2DCD2` | Soft papaya tint: icon chips, avatars, light hover fill |
| `--color-sand` | `#FDFBF8` | Alternate section background (very light). The footer keeps `#F6F1EA` |
| `--color-paper` | `#FCFAF7` | Optional warm page background |
| `--color-line` | `#E8E0D4` | Borders, hairlines, dividers |
| `--color-muted` | `#8A8174` | Meta text, labels, captions |

Rules
- One accent. Don't introduce other oranges/browns (`#C07A5A`, `#9E3B09`, `#FF8243`… are retired).
- Section backgrounds alternate **white ↔ sand** so each block reads as its own chapter.
- Text on photos always sits on an `ink-deep` gradient, never a flat black wash.
- On dark surfaces the italic accent switches to `#F2C3AE` (light papaya) via `.pp-on-dark`.

Use in Tailwind as `text-[var(--color-ink)]`, `bg-[var(--color-sand)]`, etc.

---

## 3. Typography

Two families, both already loaded in `src/app/layout.tsx`:

| Role | Family | Class |
|---|---|---|
| Display & headings | **Playfair Display** 400 (roman), *italic* for accent words only | `.pp-display`, `.pp-h2`, `.pp-h3`, `font-display` |
| Body, UI, labels | **Bricolage Grotesque** 300–600 | default `body`, `font-sans` |

Headings are **roman**, with one or two words in *italic papaya* for emphasis.
In `SectionHeading`/`MaskedHeading`, wrap the accent in asterisks: `"Explore *stays*"`.
If a CMS title has no asterisks, the last word is accented automatically.

| Style | Size (fluid) | Line height | Notes |
|---|---|---|---|
| `.pp-display` (H1) | 38 → 72px | 1.04 | Hero only |
| `.pp-h2` (section) | 31 → 48px | 1.08 | One per section |
| `.pp-h3` | 22 → 29px | 1.18 | Card / sub-section titles |
| `.pp-lead` | 16 → 18px | 1.65 | Section intros, story copy |
| Body | 15px | 1.6 | |
| Eyebrow labels | **Retired.** No small uppercase label or dash above headings — the heading carries the section on its own. | | |
| Labels / meta | 11–13px | — | Uppercase + tracked only for labels, never for sentences |

Minimum text size on mobile: **13px** (labels 11px uppercase is the floor).

---

## 4. Layout & spacing

- **Container:** `.pp-container` = `width: 90%; max-width: 1440px; margin: auto`. Every page uses
  it (the legacy `Container` component now renders the same measure) so all left edges line up with the navbar.
- **Section rhythm:** `.pp-section` = `padding-block: clamp(48px, 5vw, 80px)`. Don't hand-tune
  per section; if two same-colour sections touch, keep both on `.pp-section`.
- **Heading block → content gap:** 40px mobile / 56px desktop (`mb-10 sm:mb-14`).
- **Grid gaps:** 24px (cards), 32px on `lg`.
- **Radii:** cards 22–24px, large images 28px, hero 32px, pills/buttons full.
- **Breakpoints:** < 640 mobile · 640–1023 tablet (uses the mobile navbar & stacked search) · ≥ 1024 desktop.

---

## 5. Components

**Buttons** (`.pp-btn` + modifier, 48px min height, uppercase 13px tracked)
- `--primary` papaya fill → `papaya-deep` on hover. Main conversion (Search, Get in touch).
- `--dark` ink fill. Secondary CTA on light backgrounds.
- `--ghost` 1px ink outline → ink fill on hover.
- `--light` white fill on photography.
- Arrow icons nudge 3px right on hover.

**Text link** `.pp-link` — uppercase label with an underline that grows from 35% to 100% on hover.

**Section heading** `components/ui/SectionHeading.tsx` — masked heading (last word, or the `*marked*`
phrase, in italic papaya) + optional lead + optional right-aligned action. No eyebrow. Use it for every new section.

**Page heroes** — `components/ui/MediaHero.tsx` for photo/video pages (About; Home and Partner follow the
same frame), `components/ui/PageHeader.tsx` for text-led pages (Blog, Contact, policies): sand band,
blush glow, `pp-display` masked headline.

**Interior pages** — `interior/_components/InteriorHero.tsx` (white, heading beside a tall photo, exactly one screen; photo on top on phones),
a statement whose words ink in on scroll, an offset pair of unboxed photo stories, an ink chapter where each principle swaps the photo
(`PrinciplesSection.tsx`), and `SwipeGrid.tsx` (swipe row on phones, 7/5 mosaic on desktop).
Tapping a service preselects it in the enquiry form.

**Forms** — `.pp-label` (12px, ink-soft, sentence case) above `.pp-input` (52px, 14px radius, line border,
papaya border + 4px papaya glow on focus). Submit with `.pp-btn--dark`, full width in cards.

**Long copy** — `.pp-prose` for legal/editorial text: 16px/1.8, Playfair h2s, sections divided by hairlines,
papaya dot bullets, max width 760px.

**FAQ** — `components/ui/FaqAccordion.tsx`, shared by the home page and every stay page. Original site style: hairline-divided rows, sans-serif questions (medium), thin outlined circle whose plus folds into a minus.

**Feature lists** `components/ui/FeatureList.tsx` — plain papaya stroke icon beside (1 column) or above
(2–4 columns) a Playfair title and sans body. No boxes, rules, circles or numbers; whitespace separates.
Used by Why Host (Partner) and Contact. About keeps its own sections; Managed Stays is a bento grid (photo tile, ink tile with a self-drawing revenue line, a 200+ count-up tile, text + photo tile).

**Closing CTA** `components/ui/CtaBanner.tsx` — ink panel, copy on the left, three columns of stay photos
on the right that glide up/down continuously (feathered top and bottom). Never pauses on hover.

**Share** `components/ui/ShareMenu.tsx` — ghost button opening a menu: WhatsApp, Facebook, X, LinkedIn,
Telegram, Pinterest, Email, the device share sheet where available, and Copy link.

**Stay card** `components/StayCard.tsx` — white card, line border, 22px radius; 4:3 photo carousel (pill dots),
Playfair title + round arrow chip, pin + location, one line of spec icons, dashed divider, price.
Hover: lift 6px, deeper shadow, image zooms 6%, arrow chip fills papaya and rotates. Grid: 3 columns from 1280px.

**Image cards (destinations, collections, stories)** — 24–28px radius, `ink-deep` placeholder,
gradient from bottom, white type, glass chip (`bg-white/15 backdrop-blur border-white/25`) for arrows.

**Review card** `components/FeedbackCard.tsx` — white, 24px radius, papaya quote mark and stars,
Playfair roman quote, initials avatar on blush.

**Accordion rows (collections)** — two-digit index in muted → papaya when open, Playfair title.

**Icons** — lucide, 1.6–1.75 stroke, 16–18px, papaya or ink. Icons must describe the thing they sit next
to; never use a tick or arrow as a generic bullet.
- Amenities: `lib/amenityIcons.tsx` picks an icon from the amenity name with ordered keyword rules
  (pool → waves, AC → air-vent, shampoo → soap dispenser…). Fallback is a neutral sparkle, never a tick.
- Stay specs: `lib/stayIcons.tsx` reads the label, not the field (`"3 Baths"` → bath, `"2 Bedrooms"` → door,
  `"6 Guests"` → users).
- Nearby places: `lib/placeIcons.tsx` (beach → waves, airport → plane, fort → castle, market → bag, café → cup…),
  map pin as fallback.

---

## 6. Motion

Library: `motion` (Framer Motion). Easing everywhere: `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-out-soft`).

| Pattern | Spec | Where |
|---|---|---|
| Masked word rise | words slide up from 110% inside a clip, 0.9s, 60ms stagger | All headings (`MaskedHeading`) |
| Fade-up | opacity 0→1, y 16–40px → 0, 0.7–1s | Paragraphs, cards (`Reveal`) |
| Stagger | 60–120ms between siblings | Card grids, FAQ rows, Instagram tiles |
| Hero settle | frame un-insets (clip-path) 1.4s, photo zooms 1.12→1 over 2.4s | Hero |
| Parallax | hero photo drifts 18% slower, copy fades on scroll; stories banner scales 1.18→1 | Hero, stories |
| Crossfade + zoom | outgoing fades, incoming fades in from scale 1.08 | Collections image |
| Auto-advance | 6s per collection with a papaya progress line; pauses on hover/focus or off-screen | Collections |
| Sticky stack | story cards slide over the banner (desktop only) | Stories |
| Hover | image zoom 4–6% over 1.2–1.4s; lift 4–6px, shadow deepens | Cards |
| Hero slider | hero photos cross-fade every 6.5s (1.6s fade, slow zoom); small white dots, centred above the search bar | Home hero |
| Marquee | GSAP, 45s loop, pause on hover, arrow nudges | Reviews |
| Image unclip | photo frames open from an inset clip-path 1.1–1.4s | Stay gallery, About, Partner, Interior |
| Count-up | stats count from 0 on enter, 1.6s | Partner stats |
| Shared pill | active filter pill glides between options (`layoutId`) | Blog categories |
| Reading progress | 3px papaya bar tracks scroll | Blog articles |
| Page change | outgoing page fades 0.3s, incoming fades up 28px over 0.7s | All routes |
| Photo columns | three columns of stay photos glide up/down at 46–54s per loop, never pausing | Closing CTA banners (`CtaBanner`) |
| Light sweep | a soft highlight crosses solid buttons on hover | All primary / dark buttons |
| Magnetic | button leans up to 25% toward the cursor, springs back | CTA banner buttons |

Rules
- Animate **once** on enter (`viewport={{ once: true }}`); never re-trigger while scrolling back.
- Nothing faster than 250ms or slower than 1.6s except ambient loops.
- `MotionConfig reducedMotion="user"` + a CSS `prefers-reduced-motion` block turn motion off for users who ask.

---

## 7. Accessibility

- Focus ring: 2px papaya, 3px offset on every interactive element (global `:focus-visible`).
- Touch targets ≥ 44px (search fields 64px, buttons 48px, arrow chips 40–48px).
- Accordions use `<button aria-expanded>` + `role="region"`; search menus use `listbox`/`option`.
- Ink on white/sand passes AA; papaya is for accents and large text, not long body copy.

---

## 8. Imagery

Warm, natural daylight interiors and Goa landscapes; no filters. Ratios: hero full-bleed,
stay cards 4:3, destinations 3:4, collections 4:5 → 6:5, stories 4:3 → 4:5, Instagram 1:1.

## Site-wide scroll motion

`components/ui/ScrollEffects.tsx` (mounted once in the `(main)` layout) animates every page automatically:

- **Reveal.** Each content block of a section rises 44px and fades in as it enters the viewport (1.1s, `cubic-bezier(0.22,1,0.36,1)`); grid items stagger by 90ms. Only below-the-fold elements are touched, so nothing flickers on load. The hero (first section) is skipped.
- **Parallax.** Large still photos (`next/image` with `fill`, box ≥ 280px tall) drift ±4.5% against the scroll at 1.12× scale. Hover zooms still work because they use the separate `scale` property.
- **Opt out.** Add `data-pp-no-rv` to an element that animates itself (every `whileInView` element already has it), or `data-pp-no-px` to keep a photo still.
- Reduced-motion users get neither.

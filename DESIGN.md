# Design System — Dr. Patrick Scott · Integral Life Systems (2026)

This document defines the visual language, typography, color architecture, motion choreography, and craft standards for the Dr. Patrick Scott & Integral Life Systems web application. It fuses Dr. Patrick Scott's authentic Hawaiian lineage and deep violet brand identity with quiet 2026 editorial authority.

---

## 1. Color Architecture

Every neutral and ink tone is tinted from the violet-plum family — **never pure neutral gray** — so dark midnight surfaces and cool alabaster contrast bands feel cohesive and atmospheric.

### Surface & Accent Tokens

| Token | CSS Variable | Hex / Value | Usage |
| --- | --- | --- | --- |
| **Midnight Violet** | `--color-midnight` | `#18052B` | Primary dark ground, footer, navigation scrolled surface |
| **Deep Aubergine** | `--color-aubergine` | `#220C32` | Elevated dark section bands, dark cards, dropdown panels |
| **Royal Plum** | `--color-plum` | `#301A50` | Secondary elevated dark surface, interactive hover fills |
| **Muted Mauve** | `--color-mauve` | `#68587D` | Signature mid-tone accent, hairline dividers, subtle active trims |
| **Royal Violet Veil** | `--color-veil` | `rgba(109, 63, 175, 0.42)` | Atmospheric wash layered over hero video/photography with `#18052B` edge vignette for AAA contrast |
| **Ice Mist** | `--color-ice-mist` | `#E6ECF0` | Signature cool contrast band |
| **Alabaster** | `--color-alabaster` | `#F8F7FA` | Primary editorial light surface, interactive cards (`MouseTrailCTA`) |
| **Pure White** | `--color-white` | `#FFFFFF` | Crisp light card ground, primary text on dark |
| **Warm Hawaiian Gold** | `--color-gold` | `#FFBC7D` | Luminous micro-accents, focus rings, active indicators, hairline highlights (used sparingly) |

### Ink Tokens (Violet-Tinted — Never Neutral Gray)

| Context | Token | Hex | Contrast Target |
| --- | --- | --- | --- |
| Primary ink on dark | `--color-ink-dark-primary` | `#FFFFFF` | AAA (17.5:1 on `#18052B`) |
| Secondary ink on dark | `--color-ink-dark-secondary` | `#D8CEE6` | AAA (11.2:1 on `#18052B`) |
| Muted ink on dark | `--color-ink-dark-muted` | `#B5A6CA` | AA+ (7.1:1 on `#18052B`) |
| Primary ink on light | `--color-ink-light-primary` | `#18052B` | AAA (16.4:1 on `#F8F7FA`) |
| Secondary ink on light | `--color-ink-light-secondary` | `#4A3D5C` | AAA (9.4:1 on `#F8F7FA`) |
| Muted ink on light | `--color-ink-light-muted` | `#68587D` | AA+ (5.9:1 on `#F8F7FA`) |

### Atmospheric Vignette Pattern (Hero Media)

Over full-bleed video or photography, always combine the Royal Violet Veil with a deep `#18052B` edge gradient so display headings maintain effortless legibility:

```css
background:
  linear-gradient(180deg, rgba(24, 5, 43, 0.72) 0%, rgba(109, 63, 175, 0.42) 45%, rgba(24, 5, 43, 0.92) 100%),
  radial-gradient(ellipse at center, transparent 35%, rgba(24, 5, 43, 0.75) 100%);
```

---

## 2. Typography

All fonts are loaded via `next/font/google` in `src/app/layout.tsx` and bound into Tailwind CSS v4 `@theme inline`.

| Role | Font Family | CSS Variable | Weights | Usage |
| --- | --- | --- | --- | --- |
| **Display Serif** | `Cinzel Decorative` | `--font-display` | 400, 700 | Primary hero headlines, signature brand statements, landmark titles |
| **Editorial Serif** | `Cormorant Garamond` | `--font-serif` | 400, 500, 600 (+ italic) | Section headings, editorial subheadings, pull-quotes, ceremonial titles |
| **UI & Body Sans** | `Plus Jakarta Sans` | `--font-sans` | 300, 400, 500, 600, 700 | Navigation, body copy, buttons, metadata, form labels, schedules |

### Type Scale & Tracking Rules

- **Tracking floor**: Never tighter than `-0.04em`.
- **Cinzel Decorative display headings**: Keep tracking between `-0.01em` and `+0.03em` (`line-height: 1.08–1.18`) so flared serifs breathe cleanly.
- **Cormorant Garamond editorial headings**: Tracking `-0.02em` to `0em` (`line-height: 1.12–1.25`).
- **Plus Jakarta Sans body**: `1rem` (`16px`) to `1.125rem` (`18px`), `line-height: 1.65–1.75`, readable measure `58ch–68ch`.
- **Tabular numerals**: Apply `.tabular-nums` (`font-variant-numeric: tabular-nums`) to all prices, dates, schedules, phone numbers, and counts.

---

## 3. Spatial Rhythm & Elevation

- **Section cadence**: Alternate deep dark bands (`#18052B` / `#220C32`) with cool light bands (`#F8F7FA` / `#E6ECF0`) to create ceremonial pacing across long-form pages.
- **Container width**: `max-w-7xl` (`1280px`) with generous horizontal breathing room (`px-6 sm:px-8 lg:px-12`).
- **Single-elevation rule**: Every elevated surface declares its depth **once** — choose **either** a `1px` hairline border (`border border-white/12` on dark, `border border-[#18052B]/10` on light) **or** a soft offset shadow (`shadow-[0_20px_50px_-24px_rgba(24,5,43,0.18)]`), **never both on the same element**.
- **Radius language**: Generous architectural corners — `rounded-2xl` (`16px`) to `rounded-[28px]` for editorial cards and feature containers, `rounded-full` for pill CTAs and portrait avatars.

---

## 4. Impeccable Craft Floor (Strict — Zero Exceptions)

1. **No kicker or eyebrow labels above headings.** Let display and editorial headings carry their own authority without small uppercase tags perched above them.
2. **No gradient text** (`bg-clip-text text-transparent` is prohibited). Use crisp solid ink (`#FFFFFF`, `#18052B`, or `#FFBC7D` where appropriate).
3. **No decorative glassmorphism.** Solid or clean translucent dark surfaces (`bg-[#18052B]/95` for scrolled nav) only — no frosted glass cards floating over busy imagery.
4. **No colored `border-left` or `border-right` thicker than `1px`.** Use whitespace, italic serif voice, or subtle `1px` hairline rules for blockquotes and callouts.
5. **No emoji icons anywhere.** Use `lucide-react` strokes (`strokeWidth={1.5}`) or bespoke brand SVGs (`OrbitRings`).
6. **No nested cards.** Never place a bordered/elevated card inside another bordered/elevated card.
7. **No decorative section numbering (`01`, `02`, `03`).**
8. **Themed browser chrome in `globals.css`**: custom `::selection` (`#301A50` background, `#FFBC7D` / `#FFFFFF` ink), `caret-color: #FFBC7D`, custom dark-plum subtle scrollbar, `:focus-visible` ring (`2px solid #FFBC7D`, `3px` offset), and `text-underline-offset: 0.2em`.

---

## 5. Motion Choreography

- **Signature curve**: Exponential ease-out `cubic-bezier(0.19, 1, 0.22, 1)` (`EASE_EXPO = [0.19, 1, 0.22, 1]`).
- **Reduced motion**: Every animated primitive checks `useReducedMotion()` and disables displacement/trails when reduced motion is preferred. Global CSS also honors `@media (prefers-reduced-motion: reduce)`.
- **Zero invisible traps**: Scroll reveals strictly use `viewport={{ once: true, amount: "some" }}` and never leave elements permanently stuck at `opacity: 0`. Hero headlines animate immediately on mount without waiting for intersection observers.
- **Shared primitives (`src/components/MotionPrimitives.tsx`)**:
  - `SplitWordReveal`: Masked word-by-word vertical rise (`y: "110%" -> "0%"`) using `EASE_EXPO`, supporting immediate mount or viewport reveal.
  - `RevealBlock`: Calm vertical settle (`y: 22 -> 0`, `opacity: 0 -> 1`) with configurable delay and viewport trigger (`once: true, amount: "some"`).
  - `MouseTrailCTA`: Editorial full-width invitation surface (`alabaster` or `plum` tone) with centered display serif headline, midnight pill CTA with circular portrait avatar, and cursor-driven softly rotated workshop/retreat photo drops (throttled ~90ms, 1000ms auto-cleanup, pointer-events isolated, disabled under `prefers-reduced-motion`).
  - `OrbitRings` (`src/components/OrbitRings.tsx`): Geometric concentric orbital SVG inspired by Dr. Patrick Scott's ILS emblem with subtle CSS rotation and configurable `dark` / `light` / `gold` stroke palette.

---

## 6. Shared Shell & Route Map

All pages inherit `Navbar` and `Footer` from `src/app/layout.tsx`.

| Nav Label | Route | Notes |
| --- | --- | --- |
| Home | `/` | Hero video + full overview |
| About | `/about` | Dr. Patrick Scott bio, credentials, team |
| Learn With Me → Online Programs | `/online-programs` | Programs hub |
| Learn With Me → Chakra Clearing Meditation | `/chakra-clearing-meditation` | 7 chakras + audio program |
| Learn With Me → Ho'o Ku'u | `/hoo-kuu` | Ho'o Ku'u program & details |
| Learn With Me → Huna | `/huna` | Huna Levels 1–3 |
| Learn With Me → STFU! | `/stfu` | STFU! & Realm Travels |
| Learn With Me → Integral Life Master Class | `/integral-life-master-class` | Master class details |
| Live Events | `/live-events` | 2026–2027 schedule |
| Media → Media & Photo Archive | `/media` | Mosaic + 7 event albums |
| Media → Testimonials | `/testimonials` | Video playlist + written stories |
| Work With Me | `/work-with-me` | 1-on-1, Breakthrough, Executive Coaching |
| Contact (CTA Pill) | `/contact` | Inquiry & Las Vegas office |
| Privacy Policy (Footer) | `/privacy-policy` | Legal & privacy statement |

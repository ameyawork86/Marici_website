---
name: Marici
description: Original Marici identity, light and coral-led, built around a 24-hour time-zone dial.
colors:
  brand: "#ff5433"
  brand-hover: "#ec3f1d"
  brand-text: "#b8351d"
  brand-tint: "#fff3ee"
  brand-wash: "#ffe4da"
  accent: "#5694ff"
  accent-text: "#2552a0"
  accent-tint: "#eef4ff"
  bg: "#ffffff"
  surface: "#f4f4f1"
  surface-2: "#ebebe6"
  ink: "#1b1b1b"
  ink-soft: "#3b3b39"
  muted: "#5c5c58"
  faint: "#8b8b85"
  line: "#e1e1db"
  line-strong: "#c3c3bc"
  on-dark: "#f4f4f1"
  on-dark-muted: "#b9b9b2"
typography:
  hero:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(46px, 6.6vw, 98px)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.045em"
  display:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(42px, 5.8vw, 84px)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(34px, 4.2vw, 60px)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(21px, 1.7vw, 26px)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(19px, 1.45vw, 22px)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Poppins, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  small:
    fontFamily: "Poppins, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
  control:
    fontFamily: "Poppins, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1
  button:
    fontFamily: "Poppins, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1
rounded:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  pill: "999px"
spacing:
  section: "clamp(88px, 10vw, 152px)"
  section-tight: "clamp(56px, 6vw, 96px)"
  gutter: "clamp(20px, 4.4vw, 64px)"
  page-width: "1320px"
  header-height: "88px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 26px"
    typography: "{typography.button}"
  button-primary-hover:
    backgroundColor: "{colors.brand-hover}"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  input:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "14px 18px"
  card:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  cta-band:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
---

# Design System: Marici

## Overview

**Creative North Star: "Your day, covered."**

Marici sells remote engineering teams to US and global buyers. The system turns the coral ring from the Marici logo into a 24-hour dial that shows how a Marici team's hours meet the visitor's working day. Everything else stays quiet so that dial, the work and one clear inquiry path carry the page.

Theme, imagery and scope were chosen by the brand owner on 2026-12-16: light and coral-led; stock photography plus Marici's three original project photos; original Marici identity rather than the navy Helios masterbrand.

**Key characteristics**

- White paper and cool mist grey grounds; ink Poppins headlines in sentence case.
- Coral is committed: the dial ring, primary pills, the closing call-to-action band and the footer base.
- Blue appears only as the Marici team's arc on the dial and in line-art accents.
- Charcoal is reserved for the process stepper and the footer.
- 1.5px line art built from rings, arcs and ruler ticks.

## Colors

Tokens live in `packages/brand-tokens/marici.css` (rendered authority); `marici.json` mirrors them for tooling.

- **Coral** (`brand`) fills primary actions with ink text (contrast 5.7:1). Hover is `brand-hover`. Small coral text on white uses `brand-text`.
- **Blue** (`accent`) is the Marici team arc and line-art accents only. Focus outlines use `accent-text` (3px).
- **Neutrals:** `bg` white, `surface` mist for alternating sections, `surface-2` for hover pills and photo placeholders, `ink` body and headings, `muted` secondary text (6.7:1 on white), `faint` for inactive slideshow titles and placeholders (decorative state only; the active title is ink).
- **On dark:** `on-dark` and `on-dark-muted` on charcoal (`ink`). Never inherit light-surface muted text inside the stepper or footer.

## Typography

Poppins for everything (group decision, December 2026): 400 for reading, 500/600/700 for display, controls and labels. Served locally through `next/font/local`.

- **Hero** only on the home page; **display** for inner-page h1; **headline** for h2; **title** for h3.
- Body is 17px / 1.7 with paragraphs capped at 68 characters. Lead copy uses the lead step.
- Controls use the control step; meta and helper text use small. Component headings inside dense UI (mega panel, cards, FAQ) step between 17px and 30px; these are deliberate component sizes, not new ramp steps.
- Headline words rise out of a mask on load (transform only, so contrast is never mid-fade).

## Layout

Container is `min(100% - 2 * gutter, 1320px)`; narrow reading containers cap at 880px and article bodies at 760px. Sections use the section token; inner sections use section-tight. Section heads pair a headline with a short aside aligned to its baseline. Grids collapse at 1080px (navigation), 960px (hero, stepper, reading layouts) and 860px (most two-column splits). Every grid child keeps `min-width: 0`; long buttons wrap below 420px.

## Elevation & Depth

Surfaces are flat. Two shadows exist: `--shadow-float` for the condensed header pill and small floating cards, `--shadow-panel` for the mega panel, form card and assessment card. Cards use a 1px line or a shadow, never both plus a tint.

## Shapes

Pills (`pill`) for every control. Media and cards use `md` (16px) to `lg` (24px); the CTA band and form card use `xl`. Circles for arrow affordances and step numbers.

## Components and motion

- **Header (mind.io):** transparent full-width bar at the top; after 32px of scroll it narrows into a frosted floating pill. A hover pill slides between nav items (Motion `layoutId`).
- **Mega panels (Zühlke):** intro column on mist, link list with dividers and arrows, feature card with photo. Open on hover intent (90ms) or click; Escape closes and returns focus; outside click closes; a light scrim dims the page.
- **Mobile sheet:** full-screen, accordion groups, direct links, focus contained, Escape closes.
- **Time dial (signature):** SVG, midnight at the top. Visitor day 9 to 5 in ink, Marici team in blue, overlap in coral on its own ring, live hand after mount. Model pills redraw the arcs (stroke-dasharray transitions). Always labelled "Illustrative pattern" with the visitor's time zone. Compact twin inside the engagement-model tabs.
- **Services stack (21st services-stack):** sticky panels filed into a deck: as the next panel slides over, the current one tips back in 3D, shrinks and dims under an ink veil; the arriving panel's photo opens from a narrower frame and zooms out from a close-up while its line card rises. Scroll-linked, no text fades, off for reduced motion, tip-back desktop only. Each has a photo and a 1.5px line drawing whose strokes draw in with scroll position (CSS scroll timeline; static where unsupported). Nothing loops.
- **Story slideshow (animated-slideshow):** list of story titles; hover or focus wipes the matching image into a sticky stage.
- **Process stepper (process-stepper-line-art):** charcoal; pins on wide screens and scroll advances the five steps; steps are tabs (click and arrow keys); ruler track with coral fill; liquid pill; each step's drawing draws once.
- **Hover list (Cuberto):** large rows fill with coral from the centre line on hover or focus. No cursor-following photo (removed at the owner's request).
- **Flex panels (Cuberto):** the hovered or focused photo panel widens and reveals its detail; stacked and fully open on touch.
- **CTA band (cta-with-text-marquee):** coral card, vertical loop of things people bring to a first conversation, with a pause control.
- **Page hero (bg-gradient):** coral and blue blurs behind breadcrumbs, headline and lead that settle once on arrival (about 4.5s), then stay still.
- **Footer (meadow-rise):** charcoal; coral ridges rise as it scrolls in and end in a solid coral base row.
- **Buttons (Cuberto):** magnetic pull on primary pills (fine pointers), label rolls up to a duplicate (aria-hidden), arrow rotates.
- **Cards:** thoughtbot-style story cards (large image, industry badge, headline link covering the card); Simform-style insight tiles.
- **Forms (Simform):** context panel with a numbered "what happens next", form card with intent pills.

The only looping motion is the two marquees (industries strip, CTA band), and both have a pause control; everything else plays once or follows scroll. Reduced motion disables Lenis, the pinned stepper and every animation. Focus is a 3px `accent-text` outline.

## Do's and Don'ts

### Do

- **Do** keep the original Marici logo, coral `#ff5433` and blue `#5694ff`.
- **Do** put ink text on coral and use `brand-text` for small coral text on white.
- **Do** label every dial pattern as illustrative and show it in the visitor's local time.
- **Do** use sourced, anonymised stories; stock photos never stand in for named people or clients.

### Don't

- **Don't** use the navy Helios masterbrand on Marici.
- **Don't** add per-section fade-ups, gradient text, eyebrows above headings or side-stripe accents.
- **Don't** add client logos, metrics, testimonials or products the source material does not support.
- **Don't** imply an email draft, local assessment or remembered filename has been sent or uploaded.

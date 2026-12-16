---
name: Marici
description: Original Marici identity, clarified for remote engineering and collaboration.
colors:
  brand: "#ff5433"
  brand-hover: "#ef4625"
  blue: "#5694ff"
  blue-ink: "#2552a0"
  link: "#b8351d"
  bg: "#ffffff"
  surface: "#f6f6f5"
  soft: "#fff1ec"
  ink: "#1b1b1b"
  muted: "#626262"
  line: "#dededb"
typography:
  display:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(50px, 5.7vw, 82px)"
    fontWeight: 600
    lineHeight: 1.13
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(30px, 3.1vw, 43px)"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Poppins, sans-serif"
    fontSize: "23px"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Open Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.75
  button:
    fontFamily: "Poppins, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  control: "30px"
  card: "16px"
  story-image: "14px"
  input: "7px"
spacing:
  section: "clamp(64px, 8vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "14px 25px"
    typography: "{typography.button}"
  button-primary-hover:
    backgroundColor: "{colors.brand-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "14px 25px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
  button-light:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "14px 25px"
  input:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: "14px 16px"
  model-panel:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "36px 38px"
---

# Design System: Marici

## Overview

**Creative North Star: "Connected remote delivery"**

Marici feels open, practical and connected. Generous white space, direct headlines and a coral ring turn distributed work into a clear visual relationship between people, product and delivery. The North Star is a descriptive name for the implemented system, not a separate brand proposition or a claim of user approval of that name.

The user selected the original Marici identity and direct code implementation with browser review. Preserve the original wordmark, coral and blue accents, and independent brand expression. The Helios relationship belongs in explanatory content and the shared footer. The proposed navy masterbrand treatment was not selected.

**Key Characteristics:**

- Original coral and blue identity on a white canvas.
- Spacious typography and clear service hierarchy.
- Rings and connecting lines explain collaboration.
- Evidence-led stories with restrained imagery.

## Colors

The palette keeps Marici's energetic accents and uses darker companion colors for readable text and focus.

### Primary

- **Marici coral** (`brand`): primary action fills, rings and small decorative indicators. Hover uses `brand-hover`.
- **Readable coral** (`link`): text links and selected desktop model labels on light backgrounds.

### Secondary

- **Marici blue** (`blue`): illustration accents, including connected-platform story art.
- **Readable blue** (`blue-ink`): focus outlines and small blue indicators.

### Neutral

- **White canvas** (`bg`): page background, cards, navigation and inputs.
- **Quiet surface** (`surface`): story sections and supporting form panels.
- **Soft coral wash** (`soft`): introductory sections, model panels and hover surfaces.
- **Charcoal** (`ink`): body text and deliberate dark sections.
- **Muted gray** (`muted`): secondary text on light surfaces.
- **Warm line** (`line`): structural dividers and decorative connections.

Coral with charcoal text avoids depending on white text over the bright original accent. Dark-section paragraphs use explicit lighter grays, including `#d2d2cf` and `#c5c5c0`; do not inherit the light-surface muted color there. The warm line is a visual separator, not the only cue identifying an input. Inputs use a stronger `#b9b9b3` border.

These frontmatter values follow the CSS actually imported by the app (`packages/brand-tokens/marici.css`). `marici.json` is a reference inventory, not a generated stylesheet pipeline; CSS is the rendered authority.

## Typography

**Display / Body Fonts:** Poppins / Open Sans, both with sans-serif fallbacks and local WOFF2 loading through `next/font/local`. Poppins supplies the compact, friendly heading forms; Open Sans carries long explanations. The original site's observed body computed as Poppins even though Open Sans was loaded; this rebuild deliberately gives body copy to Open Sans.

### Hierarchy

- **Display:** homepage hero role from frontmatter; on screens at or below 760px it uses `clamp(44px, 9.7vw, 70px)` and line-height 1.16. General page h1 defaults to `clamp(42px, 5.4vw, 76px)` before template overrides.
- **Headline / Title:** h2 and h3 roles from frontmatter. Template-specific sizes are in `globals.css`; the system uses fluid and responsive sizes rather than a single modular ratio.
- **Body:** 16px with 1.75 line-height; paragraphs cap at 72 characters. Lead copy uses `clamp(19px, 1.6vw, 22px)` with 1.65 line-height.
- **Controls and labels:** navigation and anchor actions use Poppins; native form controls generally inherit Open Sans, with component-specific overrides. Supporting labels range from 10px tags to 14px control text; input text becomes 16px on mobile.

## Layout

The container caps at 1280px with a desktop width of `calc(100% - 112px)`; at or below 1180px it becomes `calc(100% - 72px)`, then at or below 760px `calc(100% - 40px)`. Section spacing follows the fluid section token. The home hero pairs copy and connection art in a 1.15:1 grid. Service rows use dividers; featured stories use two columns; process steps use four columns. These collapse into simpler stacks on narrow screens.

Observed media thresholds are minimum 1500px and maximum 1180px, 980px and 760px. Navigation switches to the mobile disclosure at 980px. Header heights step from 102px to 82px and 76px. On mobile the model selector becomes wrapping pill controls and a full-width panel. Keep child grids shrinkable (`min-width: 0`) so labels cannot force page overflow.

## Elevation & Depth

Most surfaces are flat with tonal layering, lines and whitespace. Shadows distinguish floating navigation and the collaboration illustration, rather than lifting every section into a card.

**Shadow Vocabulary**

- Dropdown: `0 16px 50px #1b1b1b26`.
- Orbit label: `0 6px 18px #1b1b1b09`.
- Coral ring: `16px 20px 46px -22px #dd4c3240`.
- Mobile navigation: `0 20px 25px #1b1b1b0a`.

## Shapes

Pill controls use a 30px radius; model panels use 16px, story media 14px and form inputs 7px. Tag borders use 20px rounded corners. The signature ring and circular arrow affordances use fully circular geometry. Borders and radii convey function; do not wrap every text block in a rounded panel.

## Components

- **Buttons — direct, tactile pills.** Coral primary actions pair charcoal text with a darker coral hover. Secondary actions have an ink border and reverse to ink/white on hover. Default minimum height is 52px, with explicit smaller header variants. Disabled buttons reduce opacity to 0.45 and use the disabled cursor. Links retain link semantics.
- **Navigation — calm, persistent orientation.** A white sticky header contains the original logo, grouped disclosure triggers and one inquiry action. Current links receive a coral underline. Dropdowns use a white elevated panel; mobile navigation becomes a scrollable disclosure. Expanded state rotates the chevron. Keyboard and Escape behavior are implemented in the header component.
- **Story cards — imagery first, evidence beneath.** Media uses a 1.5 aspect ratio and 14px corners. Heading, industry metadata, summary and technology tags follow. Hover scales the image to 1.035 over 450ms; title links underline. Three stories reuse optimised original images; others use abstract ring artwork rather than invented project photography.
- **Inputs — clearly labelled working fields.** White, 7px-radius controls have a visible border and 50px minimum height. Textarea minimum height is 160px. Error messages use `#ffede8` with `#922a15` text. Inquiry submission disables the action while busy; fallback review states plainly that no inquiry has been sent.
- **Model selector — one decision with context.** Desktop tabs use readable coral and an arrow for selection. At mobile width selection uses an ink pill with white text. The adjacent soft-coral panel includes a simple team diagram, description and fit guidance.
- **Assessment — a short, local sequence.** Native answer inputs sit in selectable bordered rows; the result offers contextual next steps and restart. It is an ungated self-assessment, not a technical certification.
- **Tags — quiet supporting metadata.** Fine borders, small type and no button affordance for noninteractive technology labels.

All focusable controls share a 3px readable-blue `:focus-visible` outline, offset by 5px for links or 3px for form controls. The CSS does not define a separate visual active/pressed style for every primitive; native semantics and selected/expanded states carry interaction state. Reduced-motion mode disables transitions, animation and smooth scrolling. Forced-colors rules retain visible button borders and selection cues.

## Do's and Don'ts

### Do:

- **Do** preserve the original Marici wordmark and coral `#ff5433` / blue `#5694ff` identity.
- **Do** use charcoal `#1b1b1b` on bright coral actions and darker companion colors for small accent text.
- **Do** use Poppins for headings and Open Sans for body copy, keeping locally served fonts.
- **Do** preserve visible focus, native control semantics, responsive wrapping and reduced-motion behavior.
- **Do** use sourced, anonymised stories and original imagery without invented client proof.

### Don't:

- **Don't** replace the selected identity with the proposed navy masterbrand treatment.
- **Don't** treat decorative pale borders or color alone as sufficient interaction cues.
- **Don't** add unconfirmed product offers, digital marketing, client logos, metrics or testimonials.
- **Don't** imply an email draft, local assessment or remembered filename has been submitted or uploaded.

---
name: "SAICA — Atelier & Moda Femenina"
description: "Editorial, feminine, and modern e-commerce design system for SAICA by Carolina, pairing rose-tinted neutral surfaces with Didone serif headlines and crisp geometric sans-serif UI."
---

## Overview

SAICA is a Colombian women's fashion and bespoke tailoring brand (*Moda femenina hecha para ti*) founded by Carolina Muñoz Delgado in Pitalito, Huila. The design system balances the commercial clarity of international fashion platforms (clean product grids, generous negative space, effortless filtering) with the warmth and craft of a personal atelier.

The visual direction is **Editorial Minimalism** in light mode: warm porcelain-rose surfaces (`#FFF8F7` and `#FFFFFF`) frame high-key fashion photography, punctuated by deep rose-berry accents (`#993252`) and soft blush containers (`#FDE9EC`). Typography pairs high-contrast **Playfair Display** serifs (echoing the official SAICA wordmark) with **Raleway** for crisp, legible navigation, pricing, and garment details.

## Colors

The palette derives from an editorial rose-berry anchor (`#B84A6A`), calibrated for WCAG AA contrast across light and dark modes.

- **Primary (`#993252`):** Used for primary calls to action (*Comprar ahora*, *Diseña tu prenda*, *Agregar al carrito*), active states, and key brand emphasis.
- **Primary Container (`#B84A6A`):** Used for featured promotional banners, editorial callouts, and high-visibility badges.
- **Secondary (`#844F5B`) & Secondary Container (`#FEBAC8`):** Used for soft blush tags, category chips, and secondary actions.
- **Tertiary (`#006625`):** Reserved for live availability indicators, order/WhatsApp direct-advisor actions, and verified trust signals.
- **Surfaces:** Layered warm rose-tinted whites (`#FFFFFF` → `#FFF8F7` → `#FFF0F1` → `#FDE9EC`) create subtle tonal separation without heavy borders.

```yaml
colors:
  light:
    primary: "#993252"
    on-primary: "#FFFFFF"
    primary-container: "#B84A6A"
    on-primary-container: "#FFF2F3"
    secondary: "#844F5B"
    on-secondary: "#FFFFFF"
    secondary-container: "#FEBAC8"
    on-secondary-container: "#7A4753"
    tertiary: "#006625"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#1A8136"
    on-tertiary-container: "#DAFFD7"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F7"
    on-background: "#23191B"
    surface: "#FFF8F7"
    surface-dim: "#E8D6D8"
    surface-bright: "#FFF8F7"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF0F1"
    surface-container: "#FDE9EC"
    surface-container-high: "#F7E4E6"
    surface-container-highest: "#F1DEE0"
    on-surface: "#23191B"
    surface-variant: "#F8DCE0"
    on-surface-variant: "#554245"
    outline: "#887175"
    outline-variant: "#DBC0C4"
    inverse-surface: "#392D30"
    inverse-on-surface: "#FFECEE"
    inverse-primary: "#FFB1C2"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#FFB1C2"
    on-primary: "#64042C"
    primary-container: "#B84A6A"
    on-primary-container: "#FFF2F3"
    secondary: "#F8B5C2"
    on-secondary: "#4E222E"
    secondary-container: "#693844"
    on-secondary-container: "#E5A4B1"
    tertiary: "#7ADB84"
    on-tertiary: "#003911"
    tertiary-container: "#1A8136"
    on-tertiary-container: "#DAFFD7"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1A1113"
    on-background: "#F1DEE0"
    surface: "#1A1113"
    surface-dim: "#1A1113"
    surface-bright: "#423638"
    surface-container-lowest: "#150C0E"
    surface-container-low: "#23191B"
    surface-container: "#271D1F"
    surface-container-high: "#322729"
    surface-container-highest: "#3D3234"
    on-surface: "#F1DEE0"
    surface-variant: "#554245"
    on-surface-variant: "#DBC0C4"
    outline: "#A38B8F"
    outline-variant: "#554245"
    inverse-surface: "#F1DEE0"
    inverse-on-surface: "#392D30"
    inverse-primary: "#A23959"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

**Playfair Display** anchors hero statements, collection titles, and editorial storytelling with Didone poise that harmonizes with the SAICA wordmark. **Raleway** handles navigation, product titles, filter controls, and body copy with clean geometric proportions. **Red Hat Mono** is reserved for SKU references, order codes, and tabular measurements. Every level above `32px` includes a `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Playfair Display"
    fontSize: 42px
    fontWeight: 600
    lineHeight: 48px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Raleway"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0.1px
  body-md:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Raleway"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.8px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
```

## Layout & Spacing

The storefront uses a **Fluid-to-Fixed Editorial Grid** (max-width `1360px` centered on desktop with `32px` outer margins; `16px` margins on mobile). A strict `8px` base rhythm (`4px` half-step for tight badge/swatch gaps) keeps product cards, filter sidebars, and editorial sections aligned. Generous vertical section spacing (`64px`–`80px`) gives photography room to breathe.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`surface` → `surface-container-low` → `surface-container-lowest`) and **low-contrast hairline borders** (`outline-variant` at subtle opacity) rather than heavy drop shadows. Product imagery sits edge-to-edge inside its container; interactive cards lift gently on hover with a soft rose-tinted ambient shadow. Floating drawers, modals, and the WhatsApp quick-action button sit on elevated `surface-container-lowest` layers with clear `z-index` separation.

## Shapes

The shape language is **tailored and softly structured** — crisp enough for modern luxury e-commerce, softened just enough to feel feminine and approachable. Product photography uses subtle `4px`–`8px` corners; buttons and pills use `9999px` (full pill) for primary CTAs or `4px` for structured editorial controls; cards and modals use `12px`–`16px`.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion feels **fluid, unhurried, and silk-like**. Product card images scale subtly (`scale(1.03)`) over `400ms` on hover without shifting layout. Buttons, swatches, and favorite hearts respond within `150ms` using `transform` and `opacity` only. Drawers and modals enter with a decelerating cubic-bezier curve. Respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  image-hover:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, confident, personal, and refined — speaking directly to Colombian women in natural Spanish (*tú* form: *"Moda femenina hecha para ti"*, *"Cuéntanos qué quieres"*). Avoids robotic e-commerce clichés.
- **Capitalisation:** Sentence case for headings, buttons, and body copy; uppercase only for small `label-sm` category eyebrows or promo bars with generous letter-spacing.
- **Button & action labels:** Clear action verbs (*Ver colecciones*, *Diseña tu prenda*, *Agregar al carrito*, *Comprar por WhatsApp*, *Solicitar mi diseño*).
- **Numbers & currency:** Colombian Pesos formatted as `$189.900 COP` (dot thousands separator, tabular numerals).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

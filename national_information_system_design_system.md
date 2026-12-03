---
name: "Sentinel Tactical Command"
description: "An authoritative, high-contrast dark tactical command-and-control design system for the National Information System."
---

## Overview

Sentinel Tactical Command is built for intelligence officers and operations commanders who need immediate situational awareness without visual noise. The interface pairs deep midnight-navy surfaces with crisp ice-blue data accents and disciplined semantic status indicators, replacing basic flat blocks with refined tonal layering, hairline structural dividers, and clear typographic hierarchy.

- **Style:** Corporate / Technical Dark Command — disciplined tonal depth, subtle hairline borders, high-contrast tabular data, and calm operational focus.
- **Audience:** Military intelligence officers, brigade operations staff, and national situational-awareness analysts.

## Colors

The palette preserves the deep navy command identity of the National Information System while elevating surface separation and legibility. Light-mode tokens are included for completeness, while the primary operational environment runs in dark mode.

- **Primary & Secondary:** Deep command blue (`primary-container`) and crisp tactical sky (`secondary`) highlight active unit selections, map pins, and primary operational controls.
- **Surfaces:** Layered midnight-navy containers (`#060E20` through `#2D3449`) separate the top command bar, unit roster sidebar, tactical map canvas, and bottom operations dock without heavy drop shadows.
- **Status:** Semantic emerald, amber, and crimson are reserved strictly for live operational status, escalated alerts, and incident counts.

```yaml
colors:
  status-nominal: "#10B981"
  on-status-nominal: "#022C22"
  status-escalated: "#F59E0B"
  on-status-escalated: "#451A03"
  status-critical: "#EF4444"
  on-status-critical: "#1C1C1C"
  light:
    primary: "#0037B0"
    on-primary: "#FFFFFF"
    primary-container: "#1D4ED8"
    on-primary-container: "#CAD3FF"
    secondary: "#006591"
    on-secondary: "#FFFFFF"
    secondary-container: "#39B8FD"
    on-secondary-container: "#004666"
    tertiary: "#7F2500"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#A73400"
    on-tertiary-container: "#FFC9B7"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8FF"
    on-background: "#131B2E"
    surface: "#FAF8FF"
    surface-dim: "#D2D9F4"
    surface-bright: "#FAF8FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F3FF"
    surface-container: "#EAEDFF"
    surface-container-high: "#E2E7FF"
    surface-container-highest: "#DAE2FD"
    on-surface: "#131B2E"
    surface-variant: "#E0E1F4"
    on-surface-variant: "#434655"
    outline: "#747686"
    outline-variant: "#C4C5D7"
  dark:
    primary: "#B7C4FF"
    on-primary: "#002682"
    primary-container: "#1D4ED8"
    on-primary-container: "#CAD3FF"
    secondary: "#89CEFF"
    on-secondary: "#00344D"
    secondary-container: "#00A2E6"
    on-secondary-container: "#00344E"
    tertiary: "#FFB59C"
    on-tertiary: "#5C1900"
    tertiary-container: "#A73400"
    on-tertiary-container: "#FFC9B7"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0B1326"
    on-background: "#DAE2FD"
    surface: "#0B1326"
    surface-dim: "#0B1326"
    surface-bright: "#31394D"
    surface-container-lowest: "#060E20"
    surface-container-low: "#131B2E"
    surface-container: "#171F33"
    surface-container-high: "#222A3D"
    surface-container-highest: "#2D3449"
    on-surface: "#DAE2FD"
    surface-variant: "#434655"
    on-surface-variant: "#C4C5D7"
    outline: "#8E90A0"
    outline-variant: "#434655"
```

## Typography

A three-role technical pairing ensures command headers, unit rosters, and coordinate telemetry remain sharp at every density. **Archivo** brings disciplined grotesque authority to officer titles and section headers; **Lato** provides clean humanist legibility for unit lists and operational controls; **Source Code Pro** renders distances, counts, coordinates, and timestamps with strict `tabular-nums` alignment.

```yaml
typography:
  display-lg:
    fontFamily: "Archivo"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Archivo"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Archivo"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Archivo"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Archivo"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  body-md:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Lato"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Lato"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.6px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The command dashboard uses a **Full-Viewport App Shell Grid**: a fixed 64px top command bar, a 340px left unit-roster rail, and a fluid tactical map canvas anchored by a bottom operations dock. A strict 4px/8px spacing grid keeps dense unit rows scannable while preserving breathing room around interactive controls.

- **Desktop (1280px+):** Persistent left unit roster (`340px`) beside the fluid map canvas, with the 5-card operations dock anchored at the bottom.
- **Tablet & Mobile (<1024px):** The unit roster collapses into a toggleable drawer, and the bottom operations dock wraps into a compact horizontal grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 20px
```

## Elevation & Depth

Hierarchy relies on **tonal surface stepping** (`surface-container-lowest` → `surface-container-low` → `surface-container` → `surface-container-high`) paired with crisp `1px` `outline-variant` hairline borders. Heavy drop shadows are avoided; only floating map overlays and active dock cards use subtle ambient elevation.

## Shapes

Technical, squared-off geometry (`4px` to `12px`) reinforces precision and operational reliability. Avatars and status count pills use `full` (`9999px`) for instant visual scanning.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 10px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are immediate and restrained. Hover and selection states snap cleanly within `120ms`, while drawers and detail panels decelerate smoothly without bounce.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Copy is concise, military-standard, and action-oriented.

- **Tone:** Authoritative, calm, and factual—no marketing fluff or conversational filler.
- **Capitalisation:** Title case for unit names and officer titles; uppercase tracking for command dock categories (`ESCALATED`, `UNIT LOCATION`, `UNIT INCIDENTS`, `OPN SITREPS`, `INCOMING INCIDENTS`).
- **Numbers & Units:** Distances use `5 km away` or `5Km Away` with `tabular-nums`; badge counts are exact integers (`44`, `14`, `21`, `80`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`

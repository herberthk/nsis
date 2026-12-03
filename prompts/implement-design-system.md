# Implementation Prompt: Sentinel Tactical Command Design System

## Goal

Implement the **Sentinel Tactical Command** design system defined in `national_information_system_design_system.md` across the Next.js application: typography, light/dark color palettes, tonal surface stepping, semantic status tokens, spacing/radius/motion tokens, core UI component refinements (`Badge`, `Button`, `Card`, `Input`), and the responsive Full-Viewport App Shell foundation on the home route.

## Skills Read

- `frontend-design` (`C:\Users\HERBERT\.agents\skills\frontend-design\SKILL.md`)
- `web-design-guidelines` (`c:\Users\HERBERT\Desktop\connect\nsi\.agents\skills\web-design-guidelines\SKILL.md`)

## Existing Code Inspected

- `national_information_system_design_system.md` — Canonical design system specification (colors, typography, layout & spacing, elevation & depth, shapes, motion, voice & content strategy, component list).
- `app/globals.css` — Default Tailwind v4 `@theme inline` + shadcn/ui neutral `:root` and `.dark` OKLCH variables.
- `app/layout.tsx` — Root layout currently loading `Geist` and `Geist_Mono`, wrapping children in `TooltipProvider`.
- `app/page.tsx` — Default Create Next App starter page.
- `package.json` — Next.js `16.5.0`, React `19.3.1`, Tailwind CSS `4.3.3`, `next-themes` `^0.4.6`, `@base-ui/react` `^1.9.0`, `lucide-react` `^1.87.0`, `class-variance-authority` `^0.7.1`.
- `components.json` — shadcn `base-nova` style using `@/components/ui`, `@/lib/utils`, `lucide` icons, CSS variables enabled.
- `components/ui/badge.tsx`, `components/ui/button.tsx`, `components/ui/card.tsx` — Base UI + CVA primitives.
- `next.config.ts` & `tsconfig.json` — Turbopack CSS loader config and `@/*` path alias.

## Decisions & Assumptions

1. **Dark-First Operational Environment with Light Mode Support:** `national_information_system_design_system.md` specifies dark mode as the primary operational environment (`#0B1326` background, `#060E20`–`#2D3449` surfaces) while providing complete light-mode tokens (`#FAF8FF` background). We will wire `next-themes` (`ThemeProvider` with `attribute="class"`, `defaultTheme="dark"`, `enableSystem={false}`) in `app/layout.tsx` and set `suppressHydrationWarning` on `<html>`, while keeping both `:root` (light) and `.dark` (dark) token sets accurate.
2. **Tailwind v4 `@theme inline` Token Mapping:** All design system hex colors, tonal surfaces, semantic status colors (`status-nominal`, `status-escalated`, `status-critical`), radii (`4px`–`16px`, `9999px`), spacing gutters, and motion variables will be defined in `app/globals.css` and mapped to both shadcn/ui semantic variables (`--background`, `--card`, `--primary`, `--border`, etc.) and Sentinel-specific utility tokens (`--color-surface-container-*`, `--color-status-*`, `--color-outline-variant`, etc.).
3. **Three-Role Typography Pairing:** Replace `Geist` / `Geist_Mono` in `app/layout.tsx` with `Archivo`, `Lato`, and `Source_Code_Pro` from `next/font/google`, mapped to `--font-heading`, `--font-sans`, and `--font-mono`. Add utility classes for the exact type scale (`display-lg`, `headline-lg`, `headline-md`, `title-md`, `body-md`, `body-sm`, `label-lg`, `label-sm`, `mono-sm` with `tabular-nums`).
4. **Canonical Component Alignment:** `national_information_system_design_system.md` references HTML sticker sheets (`@components/*.html`) that do not exist in `components/`; instead, the repo uses `components/ui/*.tsx`. We will enhance `components/ui/badge.tsx`, `components/ui/button.tsx`, and `components/ui/card.tsx` with Sentinel Tactical Command variants and styling (`120ms ease-out` transitions, `1px` `outline-variant` hairline borders, status badge variants) without breaking existing shadcn/ui props.
5. **Scope Boundary (Do Not Overbuild):** Build only the design system tokens, component primitives, and a minimal, responsive Full-Viewport App Shell on `app/page.tsx` demonstrating the 64px top command bar, 340px collapsible unit roster rail, fluid tactical canvas, and 5-card bottom operations dock with static placeholder telemetry. Do not add auth, database, or AI backend logic in this task.

## Files Likely to Change

- `app/globals.css` — Full Sentinel Tactical Command CSS variables (`:root`, `.dark`, `@theme inline`), typography scale utilities, motion/radius/spacing tokens, and base layer styling.
- `app/layout.tsx` — `Archivo`, `Lato`, `Source_Code_Pro` font loading, `ThemeProvider` integration, NSIS metadata (`Sentinel Tactical Command — NSIS`).
- `components/theme-provider.tsx` — Client wrapper for `next-themes` `ThemeProvider`.
- `components/ui/badge.tsx` — Add `nominal`, `escalated`, `critical`, and `dot` support with `tabular-nums`.
- `components/ui/button.tsx` — Align radius (`rounded-DEFAULT` / `8px`), `120ms ease-out` transition, and tactical `primary-container` / `outline-variant` styling.
- `components/ui/card.tsx` — Align tonal surface stepping (`bg-card` / `surface-container`), `1px` `border-outline-variant` hairline border, and `120ms ease-out` interactive states.
- `components/tactical/command-shell.tsx` — Responsive Full-Viewport App Shell (64px top command bar, 340px left unit-roster rail / mobile drawer, fluid tactical canvas, 5-card bottom operations dock).
- `app/page.tsx` — Render the `CommandShell` foundation.

## Visual Interpretation & Layout Specifications

- **Layout:** Full-viewport (`h-dvh overflow-hidden` on desktop `lg:` / `1280px+`, scrollable/adaptive on smaller viewports) App Shell Grid:
  - **Top Command Bar:** Fixed `64px` (`h-16`) height, `surface-container-lowest` (`#060E20` dark / `#FFFFFF` light), `1px` bottom hairline (`outline-variant`), containing NSIS command title, searchbar (`searchbar-standard`), live status pill summary, and mobile roster toggle + theme toggle.
  - **Left Unit-Roster Rail:** `340px` (`w-[340px]`) persistent rail on `lg+` (`1024px+` / `1280px+`), `surface-container-low` (`#131B2E` dark / `#F2F3FF` light), `1px` right hairline (`outline-variant`). Collapses into a slide-over drawer (`220ms cubic-bezier(0.2, 0, 0, 1)` enter, `150ms cubic-bezier(0.3, 0, 1, 1)` exit) below `1024px`.
  - **Fluid Tactical Canvas:** Fills remaining space (`flex-1`), `background` (`#0B1326` dark / `#FAF8FF` light) with subtle tactical coordinate grid lines (`outline-variant` at low opacity) and floating telemetry overlay cards (`surface-container`).
  - **Bottom Operations Dock:** Anchored at the bottom of the canvas with 5 horizontal cards (`ESCALATED`, `UNIT LOCATION`, `UNIT INCIDENTS`, `OPN SITREPS`, `INCOMING INCIDENTS`), wrapping into a compact responsive grid on `<1024px`.
- **Typography:**
  - `Archivo` (`--font-heading`) for `display-lg` (`36px/44px`, `700`, `-0.5px`), `display-lg-mobile` (`28px/34px`, `700`, `-0.25px`), `headline-lg` (`24px/30px`, `700`, `-0.2px`), `headline-md` (`18px/24px`, `600`), `title-md` (`15px/20px`, `600`, `0.1px`).
  - `Lato` (`--font-sans`) for `body-md` (`14px/20px`, `400`), `body-sm` (`12px/16px`, `400`, `0.1px`), `label-lg` (`13px/18px`, `700`, `0.4px`), `label-sm` (`11px/14px`, `700`, `0.6px`, uppercase for dock categories).
  - `Source Code Pro` (`--font-mono`) for `mono-sm` (`12px/16px`, `600`, `tabular-nums`) for distances (`5 km away`), coordinates, timestamps, and badge counts (`44`, `14`, `21`, `80`).
- **Colors & Elevation:**
  - Strict tonal surface stepping (`#060E20` → `#0B1326` → `#131B2E` → `#171F33` → `#222A3D` → `#2D3449`) with `1px` `outline-variant` (`#434655` dark / `#C4C5D7` light) hairline borders instead of heavy drop shadows.
  - Semantic status colors reserved strictly for operational status: Nominal `#10B981`, Escalated `#F59E0B`, Critical `#EF4444`.
- **Shapes & Motion:**
  - Technical squared-off geometry: `4px` (`sm`), `8px` (`DEFAULT`), `10px` (`md`), `12px` (`lg`), `16px` (`xl`), `9999px` (`full` for avatars and status pills).
  - `120ms ease-out` for hover/selection state changes; `220ms cubic-bezier(0.2, 0, 0, 1)` for drawer/panel entry; `150ms cubic-bezier(0.3, 0, 1, 1)` for exit.

## Implementation Requirements

1. Configure `app/globals.css` with all light and dark hex tokens from `national_information_system_design_system.md`, mapped into `@theme inline` and shadcn/ui CSS variables.
2. Load `Archivo`, `Lato`, and `Source_Code_Pro` via `next/font/google` in `app/layout.tsx` and wrap the app in `ThemeProvider` (`defaultTheme="dark"`).
3. Update `components/ui/badge.tsx`, `components/ui/button.tsx`, and `components/ui/card.tsx` to support Sentinel Tactical Command styling and status variants (`nominal`, `escalated`, `critical`).
4. Create `components/tactical/command-shell.tsx` implementing the responsive 64px command bar, 340px unit-roster rail (drawer on `<1024px`), fluid tactical canvas, and 5-card operations dock with keyboard-accessible interactive selection and `tabular-nums` telemetry.
5. Update `app/page.tsx` to render `CommandShell`.

## Security Requirements

- No secrets, API keys, or external network calls in client components.
- Ensure all interactive controls use semantic HTML (`<button>`, `<input>`, `aria-label`, `aria-expanded`, `aria-current`) and safe React rendering (no `dangerouslySetInnerHTML`).

## Acceptance Criteria

- `app/globals.css` contains all color, surface, status, typography, spacing, radius, and motion tokens from `national_information_system_design_system.md` for both light and dark modes.
- `app/layout.tsx` loads `Archivo`, `Lato`, and `Source Code Pro` and defaults to dark mode (`#0B1326` background, `#DAE2FD` foreground).
- `Badge`, `Button`, and `Card` reflect the Sentinel Tactical Command hairline borders, tonal surfaces, `120ms ease-out` transitions, and status variants.
- `app/page.tsx` renders the responsive Full-Viewport App Shell (64px top bar, 340px unit roster on desktop / drawer on mobile, fluid canvas, 5-card operations dock) without horizontal overflow or layout breakage at desktop (`1280px+`) and mobile (`375px`).
- `bun run typecheck` (or `tsc --noEmit`), `bun run lint`, and `bun run build` pass with zero errors.

## Checks to Run

- `bunx tsc --noEmit` (Note: `package.json` currently has `dev`, `build`, `start`, `lint`; check/run `tsc --noEmit` directly if `typecheck` script is absent)
- `bun run lint`
- `bun run build`

## Manual Test Steps

1. Start the dev server with `bun run dev` and open `http://localhost:3000`.
2. Verify the app loads in dark mode (`#0B1326` background) with `Archivo` headings, `Lato` UI text, and `Source Code Pro` `tabular-nums` coordinates/counts.
3. At desktop width (`>=1280px`), verify the 64px top command bar, persistent 340px left unit roster rail, fluid central tactical canvas, and 5-card bottom operations dock (`ESCALATED`, `UNIT LOCATION`, `UNIT INCIDENTS`, `OPN SITREPS`, `INCOMING INCIDENTS`).
4. Click unit rows in the roster and cards in the bottom dock to verify `120ms` selection transitions and active state updates.
5. Resize viewport below `1024px` (e.g., `375px`) and verify the unit roster collapses into a toggleable drawer and the bottom dock wraps cleanly without horizontal overflow.
6. Toggle light/dark theme via the command bar control and verify light-mode tokens (`#FAF8FF` background, `#131B2E` text) apply cleanly.

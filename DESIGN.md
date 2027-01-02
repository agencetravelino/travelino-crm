---
name: Agence Travelino Design System
version: 1.0.0
platform: web
description: >
  Official design system for Agence Travelino (travelino.site public storefront
  and Travelino CRM). 100% pure blue gradient palette with zero green, strict
  Oswald + Roboto + Cairo (RTL) typography, and Lucide-only iconography in CRM.
colors:
  primary: "#0F69B4"
  primary-dark: "#132C6E"
  primary-deep: "#09163B"
  primary-indigo: "#242060"
  primary-royal: "#1757A8"
  primary-mid: "#1488CC"
  accent-cyan: "#1CACE0"
  accent-sky: "#5BC8F2"
  accent-soft: "#B4E2FA"
  ice-100: "#ECF6FE"
  ice-50: "#F5FAFF"
  ice-line: "#D4E7F9"
  surface: "#FFFFFF"
  ink: "#0B193D"
  muted: "#3A507A"
  subtle: "#5C729B"
gradients:
  deep: "linear-gradient(135deg, #09163B 0%, #132C6E 52%, #242060 100%)"
  royal: "linear-gradient(135deg, #132C6E 0%, #1757A8 52%, #0F69B4 100%)"
  cyan: "linear-gradient(135deg, #0F69B4 0%, #1CACE0 100%)"
  surface: "linear-gradient(180deg, #F5FAFF 0%, #ECF6FE 100%)"
  photo-tint: "linear-gradient(180deg, rgba(9, 22, 59, 0.08) 0%, rgba(15, 105, 180, 0.24) 100%)"
typography:
  heading-family: "'Oswald', 'Roboto', system-ui, sans-serif"
  body-family: "'Roboto', system-ui, -apple-system, sans-serif"
  rtl-family: "'Cairo', 'Roboto', system-ui, sans-serif"
  base-size: "15px"
  base-line-height: 1.55
  numeric-style: "tabular-nums"
rounded:
  sm: "10px"
  md: "14px"
  lg: "20px"
  xl: "24px"
shadows:
  sm: "0 3px 14px rgba(9, 22, 59, 0.06)"
  md: "0 12px 32px rgba(19, 44, 110, 0.11)"
  lg: "0 24px 60px rgba(9, 22, 59, 0.22)"
layout:
  container-max-width: "1260px"
  container-padding-x: "20px"
motion:
  ease-out: "cubic-bezier(0.22, 1, 0.36, 1)"
  fade-up-duration: "0.45s"
  respect-reduced-motion: true
---

# DESIGN.md — Agence Travelino

This document locks the visual identity of **Agence Travelino** across all sessions and agents. Every new page, modal, component, or restyle must follow these tokens and principles.

## 1. Visual Identity & Color Discipline

- **100% Blue Gradient Palette — ZERO GREEN**: Never introduce green hues (`#10b981`, `#22c55e`, `#16a34a`, `emerald-*`, `green-*`, etc.) on public site pages (`site.html`, `voyages.html`, `services.html`, `stories.html`, `blog.html`, `agences.html`, `contact.html`, `suivi.html`, `b2b.html`, `visas.html`, `sur-mesure.html`, `guides.html`).
- **Anchor tones**: Deep navy (`#09163B`) and royal blue (`#132C6E` → `#1757A8` → `#0F69B4`) carry structure, headers, and authority. Electric cyan (`#1CACE0` → `#5BC8F2`) highlights actions, pricing badges, and active states.
- **Surfaces**: Clean white cards (`#FFFFFF`) floating over subtle ice-blue gradients (`#F5FAFF` → `#ECF6FE`) separated by crisp hairlines (`#D4E7F9`).
- **Contrast**: Body copy uses deep ink (`#0B193D`) and muted slate-blue (`#3A507A`) to preserve strong readability and WCAG AA contrast.

## 2. Typography & Multilingual RTL

- **Headings & ALL Prices (Public Site)**: `Oswald`, bold (`700`), uppercase, single-line (`white-space: nowrap`, `overflow: hidden`, `text-overflow: ellipsis` on headings), `letter-spacing: 0.02em`, `font-variant-numeric: tabular-nums`. Use `.heading-wrap-safe` only when multi-line wrapping is explicitly required.
- **Body, Forms & CTAs**: `Roboto` (`15px`, line-height `1.55`).
- **Arabic / RTL (`html[dir="rtl"]`)**: Switch both body and headings to `Cairo` with `letter-spacing: 0` while keeping tabular numerals clear and aligned.
- **Trilingual support**: Every public component must stay resilient across `FR`, `AR` (RTL), and `EN` label lengths.

## 3. Surfaces, Depth & Atmospheric Layering

- Use soft blue-tinted elevation shadows (`rgba(9, 22, 59, ...)` and `rgba(19, 44, 110, ...)`) rather than flat gray drop shadows.
- Card radii stay consistent: `10px` (`sm` controls), `14px` (`md` nested panels), `20px` (`lg` primary cards), `24px` (`xl` hero/modal frames).
- Photo overlays use subtle deep-navy-to-blue tints (`gradients.photo-tint`) to keep overlaid white text legible without muddying destination photography.

## 4. Iconography & CRM Rules (`index.html`)

- **Zero Emoji in CRM**: Use **Lucide** icons (`data-lucide="..."`) exclusively inside `index.html`. The only permitted typographic symbol for ratings is the star glyph (`★`, U+2605) for 5-star reviews.
- **Print Safety**: Official stamp overlays use `.travelino-stamp-screen-only` so they remain screen-only and are hidden cleanly in `@media print`.
- **CNDP / Public Safety**: Never expose real passport/CIN numbers, full phone numbers, `buyPrice`, or API secrets in public payloads or mockups.

## 5. Motion & Accessibility

- Favor light GPU-composited transforms (`translate3d`, `scale`, `opacity`) over layout-thrashing animations.
- Always honor `@media (prefers-reduced-motion: reduce)` by disabling non-essential motion.
- Keep interactive buttons, tabs, and inputs accessible with visible focus states and comfortable touch targets on mobile.

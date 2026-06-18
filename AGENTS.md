# AGENT.md — AgriSense AI Project

This file is the single source of truth for Cursor AI (or any AI coding agent) working on this codebase. Read this fully before generating any code. Every page, component, and module built in this project must follow the design system, language rules, and architecture defined here.

---

## 1. Project Identity

**Name:** AgriSense AI
**Tagline (bn):** কৃষকদের জন্য এআই — মাটি থেকে বাজার পর্যন্ত
**Tagline (en):** AI for Farmers — From Soil to Market

**What it is:** An all-in-one AI-powered agriculture SaaS platform connecting Farmers, Farm Owners, Buyers, and Agriculture Experts. Core capabilities: AI crop disease detection, smart weather intelligence, crop planning & profit prediction, farm management, and a produce marketplace.

**Primary audience:** Bangladeshi farmers and small agribusiness owners, most comfortable reading and thinking in Bangla. Secondary audience: buyers, agri-companies, and English-reading stakeholders (investors, NGOs, agritech partners).

**Tech Stack:**
- Next.js 16 (App Router), TypeScript
- Supabase (PostgreSQL, Auth, Storage)
- Tailwind CSS + shadcn/ui
- Lucide React (icons)
- Recharts (charts)
- Gemini Vision API (disease detection), Gemini/Claude API (chat assistant)
- OpenWeather API (weather data)

---

## 2. Design Philosophy — Read This Before Building Any UI

This is not a generic SaaS dashboard. Do not default to the three most common AI-generated design patterns:
- ❌ Warm cream background with high-contrast serif and terracotta accent
- ❌ Near-black background with one bright acid-green/vermilion accent
- ❌ Hairline-rule broadsheet/newspaper layout with zero border-radius

AgriSense AI's visual identity comes from its actual subject: open fields, monsoon weather, soil, growth cycles, and the rhythm of a farming season. Every screen should feel like it was designed *for this product specifically*, not skinned afterward with green paint on a generic admin template.

**The signature element of this product:** the growth-cycle motif. Cards, progress indicators, and section dividers should subtly reference organic growth — a sprouting curve, a leaf-vein line, a soft radial "sun" gradient at the top of hero sections — used sparingly and consistently, not on every element.

### 2.1 Color System (Named Tokens)

Use these as CSS variables / Tailwind theme extensions — do not introduce ad-hoc colors elsewhere.

```
--krishi-canopy:    #1B4D3E   (deep canopy green — primary brand, headers, primary buttons)
--krishi-leaf:       #3F8C5F   (active leaf green — hover states, secondary actions, links)
--krishi-sprout:    #8FD19E   (light sprout green — success states, positive badges, chart fills)
--krishi-soil:        #6B4226   (warm soil brown — used sparingly for grounding accents, icons)
--krishi-sun:         #F4B942  (amber/sun gold — alerts, warnings, highlight badges, CTA accents)
--krishi-rice:        #FAF7F0   (rice-husk off-white — main background, replaces plain white/#fff)
--krishi-ink:          #1C2620   (near-black green-tinted ink — body text, never pure #000)
--krishi-mist:       #E4ECE6   (pale mist green — card borders, dividers, subtle backgrounds)
```

Dark mode is NOT a simple invert. Build a true dark palette:
```
--krishi-dark-bg:        #0E1A14   (deep night-field green-black)
--krishi-dark-surface: #16261E   (card surface)
--krishi-dark-border:  #243B30
--krishi-dark-text:     #E8F0EA
```

Alert/status colors (use sparingly, only for their semantic purpose):
- Danger/Disease severe: `#C44536` (rust red, not pure red — stays in the earthy family)
- Warning/Watch: `--krishi-sun` (#F4B942)
- Success/Healthy: `--krishi-sprout` (#8FD19E)

### 2.2 Typography

- **Bangla (primary):** "Hind Siliguri" for body and UI text (excellent screen readability at small sizes), "Tiro Bangla" or "Baloo Da 2" for display headlines where personality matters (landing page hero, section titles) — pick ONE display face and use it consistently for Bangla headlines.
- **English (secondary):** "Inter" for body/UI, "Fraunces" or "Newsreader" for English display headlines — a serif with some warmth to avoid the generic-SaaS-sans-serif look. Pair it deliberately: the serif display + Inter body is the contrast that gives the brand personality in English contexts.
- **Utility/data face:** "JetBrains Mono" or "IBM Plex Mono" for numbers in data tables, prices, and stat figures — this makes dashboards and the marketplace price listings feel precise and trustworthy.

Set an intentional type scale (not default Tailwind text-sm/base/lg chain everywhere) — define explicit sizes for: display-hero, display-section, heading-1/2/3, body, caption, data-figure.

Load both Bangla and English fonts via `next/font/google`. Apply `font-bengali`/`font-display-bn` classes when `lang === 'bn'`, and `font-inter`/`font-display-en` when `lang === 'en'`. Never let English UI strings render in the Bangla display face or vice versa — mismatched fonts look broken, not bilingual.

### 2.3 Layout & Signature Details

- Border radius: soft but not bubbly — `rounded-xl` (12px) as the default for cards, `rounded-full` reserved for badges/avatars/pills only.
- Card elevation: prefer a soft 1px `--krishi-mist` border + very subtle shadow over heavy drop shadows. This product should feel calm and legible, not flashy.
- Section dividers on the landing page: use a subtle organic wave or leaf-vein SVG divider between sections instead of a hard straight line — this is the kind of detail that makes the site feel intentional rather than templated. Use it max 2-3 times on the whole page, not on every section boundary.
- Hero sections: a soft radial gradient suggesting sunrise/sunlight (canopy green fading to sun gold at one corner) behind hero content — never a flat solid color block.
- Numbered steps (e.g. "How It Works"): only use 01/02/03 numbering where the content is genuinely sequential (the disease-detection flow, the onboarding steps). Don't apply numbering decoratively to feature grids where order doesn't matter.
- Empty states: every empty state gets a small custom line-illustration (simple, single-color line art using `--krishi-leaf` — a seedling, a watering can, an empty basket) rather than a generic icon. These small illustrations are part of the signature system — consistent style across the whole app.
- Motion: use sparingly and purposefully —
  - Landing page: gentle scroll-reveal fade-up per section (one orchestrated pass, not per-element confetti)
  - Dashboard cards: subtle hover lift (translate-y + shadow increase), nothing more
  - Disease detection "analyzing" state: an animated growth/scan motif (e.g. a subtle pulsing leaf or scanning line over the image) instead of a generic spinner — this is a good place to spend a little extra animation budget since it reinforces the product's core value moment
  - Respect `prefers-reduced-motion` everywhere

### 2.4 Accessibility & Quality Floor (non-negotiable on every page)

- Visible keyboard focus states on all interactive elements
- Color contrast meets WCAG AA, especially Bangla text at small sizes (Bangla glyphs can be visually denser — don't go below 16px for body text)
- Fully responsive: mobile-first, since many users will access via phone in the field
- Touch targets minimum 44px on mobile (farmers using this outdoors, possibly with rough hands/gloves — buttons should be generous, not dainty)
- Loading states: skeleton loaders matching the actual content shape, never a bare spinner on a blank page
- Every icon-only button has an accessible label (translated via `t()`)

---

## 3. Language System (Critical — Applies to Every Module)

- Toggle-based bilingual system: a visible BN/EN switch in both the public navbar and the dashboard navbar.
- **Default language: Bangla (bn).**
- All static UI strings (labels, buttons, nav items, form fields, empty states, error messages, toasts) route through a `t()` translation function — zero hardcoded strings in components.
- Dynamic content (user-entered text, AI chat responses, marketplace listings written by users) is NOT auto-translated — it displays as entered.
- Persist language choice in `localStorage`; respect it on every page load before first paint if possible (avoid flash of wrong language).
- Font family must switch together with language (see 2.2) — language and typography are one switch, not two.
- Numbers: when `lang === 'bn'`, consider Bangla numeral display for prices/stats where culturally appropriate (judgment call per context — e.g. dates can stay in a mixed format like "১৮ জুন, ২০২৬"); don't force it where it hurts legibility of data tables.

---

## 4. Folder Structure

```
src/
├── app/
│   ├── (public)/
│   │   ├── page.tsx                  → Landing page
│   │   ├── pricing/page.tsx
│   │   └── layout.tsx                → wraps with PublicNavbar + Footer
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── forgot-password/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx                → Sidebar + dashboard Navbar
│   │   ├── dashboard/page.tsx
│   │   ├── farms/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── disease-detection/page.tsx
│   │   ├── weather/page.tsx
│   │   ├── marketplace/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── ai-assistant/page.tsx
│   │   ├── notifications/page.tsx
│   │   └── settings/page.tsx
│   └── layout.tsx                    → root layout, fonts, LanguageProvider
├── components/
│   ├── ui/                            → shadcn components
│   ├── layout/
│   │   ├── PublicNavbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Navbar.tsx
│   │   └── LanguageToggle.tsx
│   ├── illustrations/                → custom empty-state line illustrations
│   └── shared/
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   └── server.ts
│   ├── translations.ts
│   └── utils.ts
├── context/
│   └── LanguageContext.tsx
├── hooks/
│   └── useLanguage.ts
└── types/
    └── index.ts
```

---

## 5. Build Order (Prompt Sequence)

Build in this order — later modules depend on the foundation and shell components built earlier:

1. Foundation Setup (language system, theme tokens, fonts, Supabase client, folder scaffold)
2. Public Navbar + Footer
3. Landing / Home Page
4. Login / Register / Forgot Password
5. Pricing Page
6. Dashboard (Overview)
7. Disease Detection
8. Weather Intelligence
9. Farm Management Dashboard
10. Marketplace
11. AI Chat Assistant
12. Smart Alerts + Settings

---

## 6. General Rules for Every Module

- Every page must work in both `bn` and `en` instantly via the toggle — test both before considering a module "done."
- Use shadcn/ui primitives (Card, Tabs, Dialog, Sheet, Table, Form, Badge, Progress, Accordion, Popover, Toast/Sonner) rather than building custom equivalents from scratch.
- Use mock data shaped exactly like the future Supabase schema, so swapping in real queries later is a drop-in replacement, not a rewrite.
- Apply the color tokens, type scale, and signature details from Section 2 — do not fall back to default shadcn slate/zinc theme or generic Tailwind blue.
- Every empty state needs a custom illustration + a clear next action (per Section 2.3) — never just a bare "No data" text.
- Mobile-first: design and test the small-screen layout first, then expand up, since field usage on phones is the primary use case.
- Before marking any module complete, self-check against Section 2.4's accessibility floor.

---

## 7. Module Reference Index

Detailed prompts for each module (Foundation through Settings) are maintained as separate prompt documents and given to the agent one at a time, in the order listed in Section 5. This file defines the *standards* every one of those prompts must be built against.
# AgriSense AI

**কৃষকদের জন্য এআই — মাটি থেকে বাজার পর্যন্ত**  
*AI for Farmers — From Soil to Market*

AgriSense AI is an all-in-one, AI-powered agriculture SaaS platform built for Bangladeshi farmers and small agribusiness owners. It connects **farmers**, **farm owners**, **buyers**, **agriculture officers**, and **platform admins** through crop disease detection, weather intelligence, farm management, crop planning, an AI assistant, and a produce marketplace — with full **Bangla / English** bilingual support.

> Submitting this to a hackathon? See **[HACKATHON.md](./HACKATHON.md)** for problem statement, architecture, feature walkthrough, ML pipeline, and demo guide.

---

## Features

| Module | Description |
|--------|-------------|
| **AI Disease Detection** | Upload a crop leaf photo → **OpenAI Vision** diagnoses disease → Bangla/English cause, treatment & pesticide guidance |
| **Weather Intelligence** | Location-based forecasts, hourly trends, rain/flood alerts, and irrigation suggestions |
| **Farm Management** | Multi-farm dashboards — inventory, harvest, expenses, workers, and photo journal |
| **Crop Planning** | Season / soil / budget–aware crop recommendations with cost breakdown, timeline & ROI |
| **Marketplace** | Browse & list produce, buyer requests, orders, delivery & payment tracking |
| **AI Assistant** | Conversational farming guidance (OpenAI) with conversation history & feedback |
| **Smart Alerts** | Weather, disease, and activity notifications in one place |
| **Officer Portal** | Regional farmer oversight, verification queue, advisories, announcements, training & outbreak heatmap |
| **Admin Console** | Users, roles/permissions, billing, blog, marketplace moderation, market prices, promo codes, support & logs |

**Public site:** landing, features, how-it-works, pricing, ROI calculator, live demo, about, partners, case studies, blog, contact, public marketplace browse, legal pages.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) + TypeScript + React 19 |
| Styling | Tailwind CSS 4 + [shadcn/ui](https://ui.shadcn.com) |
| Auth & DB | [Supabase](https://supabase.com) Auth + PostgreSQL |
| ORM | [Prisma](https://www.prisma.io) |
| Charts | [Recharts](https://recharts.org) |
| Forms | React Hook Form + Zod |
| Icons | Lucide React |
| AI Chat | OpenAI API (`gpt-4o-mini` by default) |
| Disease AI | OpenAI Vision (`OPENAI_VISION_MODEL`, default `gpt-4o-mini`) |
| Media | Cloudinary *(optional uploads)* |
| i18n | Custom `t()` translation system (`bn` default / `en`) |

---

## Prerequisites

- **Node.js** 20 or later
- **npm** (lockfile included)
- **Python 3.10+** *(only if you want local disease-detection inference)*
- A [Supabase](https://supabase.com) project *(optional for UI-only demos — mock/demo modes are supported)*

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/tazminur12/agrisense-ai.git
cd agrisense-ai
npm install
```

### 2. Configure environment variables

Copy an env template, then fill secrets:

| File | Use |
|------|-----|
| [`.env.example`](./.env.example) → `.env.local` | Local development |
| [`.env.staging.example`](./.env.staging.example) → `.env.staging` | Staging (real roles, no bypass) |
| [`.env.demo.example`](./.env.demo.example) → `.env.demo` | Demo / hackathon (panel bypass OK) |

```env
# Identity — demo ≠ staging ≠ production
APP_ENV=development
NEXT_PUBLIC_APP_ENV=development

# Prisma / PostgreSQL — enough for full auth + data (Prisma session cookies)
DATABASE_URL=your_postgres_connection_string
DIRECT_URL=your_direct_postgres_connection_string
AUTH_SECRET=generate_with_openssl_rand_hex_32

# Keep false in staging/production (role-based /admin and /officer)
NEXT_PUBLIC_DEMO_MODE=false
ALLOW_DB_SEED=true

# AI Assistant
OPENAI_API_KEY=your_openai_api_key
OPENAI_CHAT_MODEL=gpt-4o-mini
OPENAI_VISION_MODEL=gpt-4o-mini

# Disease detection uses OpenAI Vision (OPENAI_API_KEY above)
# OPENAI_VISION_MODEL=gpt-4o-mini

# Weather (optional — mock fallback if unset)
# OPENWEATHER_API_KEY=

# Cloudinary (unsigned preset and/or signed API key + secret)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_PRESET=

# Optional Supabase Auth (not required for Prisma-only)
# NEXT_PUBLIC_SUPABASE_URL=
# NEXT_PUBLIC_SUPABASE_ANON_KEY=
# SUPABASE_SERVICE_ROLE_KEY=

# Explicit panel bypass only (never enable on public production)
# NEXT_PUBLIC_ADMIN_DEV_BYPASS=true
# NEXT_PUBLIC_OFFICER_DEV_BYPASS=true
```

### 3. Database (when using Supabase / Postgres)

Apply SQL migrations under `supabase/migrations/`, then sync Prisma:

```bash
npm run db:push
npm run db:seed          # local role accounts @local.agrisense.ai
# npm run db:seed:staging
# npm run db:seed:demo
```

### 4. Run the Next.js app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. (Optional) Run the disease-detection ML server

```bash
cd ml
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt

# Bootstrap / download datasets, train, then serve:
# npm run ml:bootstrap
# npm run ml:train
npm run ml:dev
```

Inference API: `http://127.0.0.1:8000` (`GET /health`, `POST /predict`).

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Generate Prisma client + production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push Prisma schema to the database |
| `npm run db:push:staging` | Push schema using `.env.staging` |
| `npm run db:seed` | Seed role_configs + one user per role (local) |
| `npm run db:seed:staging` | Seed staging DB (`@staging.agrisense.ai`, DEMO off) |
| `npm run db:seed:demo` | Seed demo DB (`@demo.agrisense.ai`, DEMO on) |
| `npm run db:studio` | Open Prisma Studio |
| `npm run ml:dev` | Start FastAPI disease inference server |
| `npm run ml:bootstrap` | Prepare ML datasets |
| `npm run ml:train` | Train EfficientNet-B0 classifier |
| `npm run ml:evaluate` | Evaluate trained model |

---

## Project Structure

```
├── ml/                      # PyTorch training + FastAPI inference
│   ├── api/                 # /health, /predict
│   ├── train.py
│   ├── evaluate.py
│   └── labels.py            # Bangla/English disease label registry
├── prisma/
│   └── schema.prisma        # Profiles, farms, disease, marketplace, chat…
├── supabase/
│   └── migrations/          # SQL migrations for Postgres/Supabase
└── src/
    ├── app/
    │   ├── (public)/        # Landing, pricing, blog, public marketplace…
    │   ├── (auth)/          # Login, register, forgot password
    │   ├── (onboarding)/    # Role + farm setup wizard
    │   ├── (dashboard)/     # Farmer/buyer modules
    │   ├── (officer)/       # Agriculture officer portal
    │   ├── (admin)/         # Super-admin console
    │   └── api/             # REST route handlers
    ├── components/          # UI by feature domain
    ├── context/             # Language, farms, marketplace, notifications
    ├── hooks/
    ├── lib/                 # Auth, DB, disease knowledge, translations…
    └── types/
```

Design system, language rules, and agent build guidelines: [`AGENTS.md`](./AGENTS.md).  
Hackathon narrative & demo guide: [`HACKATHON.md`](./HACKATHON.md).

---

## User Roles

| Role | Primary experience |
|------|--------------------|
| `farmer` / `farm_owner` | Dashboard, farms, disease, weather, crop planning, marketplace sell, AI assistant |
| `buyer` | Marketplace browse/buy, requests & orders |
| `expert` | Advisory-oriented farmer tooling |
| `agriculture_officer` | `/officer` — region farmers, verification, advisories, training, reports |
| `super_admin` | `/admin` — full platform oversight |

After register, users go through an **onboarding wizard** (role → optional farm → notification prefs).

---

## Language & Design

- **Default language:** Bangla (`bn`) — toggle to English (`en`) from the navbar on any page.
- All static UI strings route through `t()` in `src/lib/translations.ts`.
- Typography switches with language: Hind Siliguri (Bangla) / Inter (English).
- Brand colors use the Krishi token system (`--krishi-canopy`, `--krishi-leaf`, `--krishi-sun`, etc.) in `globals.css`.

---

## Disease Detection (OpenAI Vision)

- **Model:** OpenAI Vision (`OPENAI_VISION_MODEL`, default `gpt-4o-mini`)
- **Crops:** all catalog crops (rice, tomato, potato, corn, onion, chili, …)
- **Flow:** Browser upload → `POST /api/disease/analyze` → Vision JSON diagnosis → knowledge base merge when slug matches → optional `DiseaseReport` persistence
- Optional legacy EfficientNet pipeline still lives under `ml/` but is **not required** for production

---

## Deployment

```bash
npm run build
npm run start
```

Deploy to [Vercel](https://vercel.com), [Netlify](https://www.netlify.com), or any Next.js 16 host. Set the same env vars as `.env.local` in the provider dashboard.

**Environments**

| `APP_ENV` / `NEXT_PUBLIC_APP_ENV` | Demo bypass | Seed domain | Notes |
|----------------------------------|-------------|-------------|-------|
| `development` | only if `NEXT_PUBLIC_DEMO_MODE=true` | `@local.agrisense.ai` | Default local |
| `demo` | yes | `@demo.agrisense.ai` | Hackathon / preview |
| `staging` | **never** | `@staging.agrisense.ai` | Real role logins |
| `production` | **never** | — | Seed scripts hard-blocked |

**Production checklist**

1. Set `APP_ENV=production` and `NEXT_PUBLIC_DEMO_MODE=false`.
2. Set `AUTH_SECRET` (e.g. `openssl rand -hex 32`).
3. Set `OPENAI_API_KEY` (powers AI Assistant + Disease Vision detection).
4. Optional: `OPENWEATHER_API_KEY` for live weather (otherwise mock data is used safely).
5. Cloudinary works with unsigned `CLOUDINARY_PRESET` **or** signed `CLOUDINARY_API_KEY` + `CLOUDINARY_API_SECRET`.
6. Do **not** run `db:seed*` against production.

**Explicit panel bypass (demo/hackathon only — never staging/prod):**

| Variable | Effect |
|----------|--------|
| `APP_ENV=demo` or `NEXT_PUBLIC_DEMO_MODE=true` | Opens `/admin`, `/officer`, `/org` |
| `NEXT_PUBLIC_ADMIN_DEV_BYPASS=true` | Opens `/admin` only |
| `NEXT_PUBLIC_OFFICER_DEV_BYPASS=true` | Opens `/officer` only |

See [`.env.example`](./.env.example), [`.env.staging.example`](./.env.staging.example), and [`.env.demo.example`](./.env.demo.example).

---

## License

Private project — all rights reserved.

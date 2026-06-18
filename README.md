# AgriSense AI

**কৃষকদের জন্য এআই — মাটি থেকে বাজার পর্যন্ত**  
*AI for Farmers — From Soil to Market*

AgriSense AI is an all-in-one, AI-powered agriculture SaaS platform built for Bangladeshi farmers and small agribusiness owners. It connects farmers, farm owners, buyers, and agriculture experts through disease detection, weather intelligence, farm management, crop planning, and a produce marketplace — with full Bangla/English bilingual support.

---

## Features

| Module | Description |
|--------|-------------|
| **AI Disease Detection** | Upload crop photos for AI-powered disease identification and treatment guidance |
| **Weather Intelligence** | Location-based forecasts, hourly trends, and irrigation suggestions |
| **Farm Management** | Multi-farm dashboards — inventory, harvest, expenses, and workers |
| **Marketplace** | Browse and list produce; manage buyer requests and live market prices |
| **AI Assistant** | Conversational farming guidance powered by large language models |
| **Smart Alerts** | Weather, disease, and activity notifications in one place |
| **Admin Console** | User, billing, content, marketplace, and platform oversight tools |

**Public site:** landing page, features, how-it-works, pricing, and public marketplace browse.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) + TypeScript |
| Styling | Tailwind CSS 4 + [shadcn/ui](https://ui.shadcn.com) |
| Backend | [Supabase](https://supabase.com) (PostgreSQL, Auth, Storage) |
| Charts | [Recharts](https://recharts.org) |
| Forms | React Hook Form + Zod |
| Icons | Lucide React |
| AI / Data | Gemini Vision API, OpenWeather API *(integration-ready)* |

---

## Prerequisites

- **Node.js** 20 or later
- **npm**, **pnpm**, or **yarn**
- A [Supabase](https://supabase.com) project *(optional for local UI development — mock data is used where backend is not configured)*

---

## Getting Started

### 1. Clone and install

```bash
git clone <repository-url>
cd agrisense-ai
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:

```env
# Supabase (required for auth & database)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional — enables admin routes without Supabase in development
NEXT_PUBLIC_ADMIN_DEV_BYPASS=true

# Optional — enables officer routes without Supabase
NEXT_PUBLIC_OFFICER_DEV_BYPASS=true

# Optional — enables BOTH /admin and /officer on Netlify/preview without real roles
NEXT_PUBLIC_DEMO_MODE=true
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

---

## Project Structure

```
src/
├── app/
│   ├── (public)/          # Landing, pricing, features, public marketplace
│   ├── (auth)/            # Login, register, forgot password
│   ├── (dashboard)/       # Farmer dashboard & modules
│   └── (admin)/           # Platform admin console
├── components/
│   ├── ui/                # shadcn/ui primitives
│   ├── layout/            # Navbar, Sidebar, Footer
│   └── …                  # Feature-specific components
├── context/               # Language, theme, marketplace providers
├── hooks/                 # Shared React hooks
├── lib/                   # Supabase clients, translations, utilities
└── types/                 # Shared TypeScript types
```

For full architecture, design tokens, and agent build guidelines, see [`AGENTS.md`](./AGENTS.md).

---

## Language & Design

- **Default language:** Bangla (`bn`) — toggle to English (`en`) from the navbar on any page.
- All static UI strings route through the `t()` translation system in `src/lib/translations.ts`.
- Typography switches with language: Hind Siliguri for Bangla, Inter for English.
- Brand colors follow the Krishi design token system (`--krishi-canopy`, `--krishi-leaf`, etc.) defined in `globals.css`.

---

## Deployment

Build and run as a standard Next.js application:

```bash
npm run build
npm run start
```

Deploy to [Vercel](https://vercel.com), [Netlify](https://www.netlify.com), or any platform that supports Next.js 16. Set the environment variables from `.env.local` in your hosting provider's dashboard.

**Netlify / live preview — `/admin` and `/officer` redirect to `/dashboard`?**

Those routes are protected by role checks (`super_admin`, `agriculture_officer`). On production they redirect when auth fails. For demo deployments without real Supabase roles, add one of these in Netlify → Site settings → Environment variables, then redeploy:

| Variable | Effect |
|----------|--------|
| `NEXT_PUBLIC_DEMO_MODE=true` | Opens both `/admin` and `/officer` |
| `NEXT_PUBLIC_ADMIN_DEV_BYPASS=true` | Opens `/admin` only |
| `NEXT_PUBLIC_OFFICER_DEV_BYPASS=true` | Opens `/officer` only |

If Supabase URL/key are **not** set on Netlify, bypass is automatic after the latest auth update. If Supabase **is** set but your logged-in user is not `super_admin` / `agriculture_officer`, you still need one of the flags above (or assign the correct role in the `profiles` table).

---

## License

Private project — all rights reserved.

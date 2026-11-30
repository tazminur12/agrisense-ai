# AgriSense AI — Hackathon Documentation

**Team project:** AgriSense AI  
**Tagline (bn):** কৃষকদের জন্য এআই — মাটি থেকে বাজার পর্যন্ত  
**Tagline (en):** AI for Farmers — From Soil to Market  
**Repo:** https://github.com/tazminur12/agrisense-ai  

এই ডকুমেন্টটি হ্যাকাথন জজ, মেন্টর ও ডেমো দর্শকদের জন্য — সমস্যা, সমাধান, ফিচার, আর্কিটেকচার, ML পাইপলাইন এবং ডেমো স্ক্রিপ্ট এক জায়গায়।

---

## 1. Problem Statement / সমস্যা

বাংলাদেশের কৃষকরা প্রতিদিন তিন ধরনের বাধার মুখে পড়েন:

1. **রোগ শনাক্তকরণে দেরি** — পাতায় দাগ দেখে স্থানীয় অভিজ্ঞতা বা দূরের কৃষি অফিসারের উপর নির্ভর; দেরি হলে ফসল নষ্ট।
2. **তথ্যের বিচ্ছিন্নতা** — আবহাওয়া, সেচ পরামর্শ, খরচ হিসাব, বাজার দর — আলাদা অ্যাপ/মানুষ/গুজবে ছড়িয়ে।
3. **বাজার সংযোগের অভাব** — উৎপাদন হলেও ন্যায্য ক্রেতা খুঁজে পাওয়া কঠিন; মধ্যস্বত্বভোগীর চাপে দাম কমে যায়।

বিদ্যমান সমাধানগুলো সাধারণত ইংরেজি-প্রধান, একক-ফিচার (শুধু রোগ বা শুধু আবহাওয়া), অথবা কৃষকের মোবাইল/ফিল্ড ব্যবহারের জন্য ডিজাইন করা নয়।

---

## 2. Our Solution / আমাদের সমাধান

**AgriSense AI** একটি অল-ইন-ওয়ান এগ্রিটेक SaaS প্ল্যাটফর্ম যেখানে:

- কৃষক **মোবাইল দিয়ে পাতার ছবি তুলে** AI দিয়ে রোগ শনাক্ত করেন
- **আবহাওয়া + সেচ পরামর্শ**, **ফার্ম ম্যানেজমেন্ট**, **ফসল পরিকল্পনা ও লাভের অনুমান** একই ড্যাশবোর্ডে পান
- **মার্কেটপ্লেসে** সরাসরি লিস্টিং ও ক্রেতার অনুরোধ ম্যানেজ করেন
- **কৃষি অফিসার** আঞ্চলিক কৃষক যাচাই, উপদেশ, প্রশিক্ষণ ও প্রাদুর্ভাব মনিটর করেন
- **অ্যাডমিন** প্ল্যাটফর্ম, ইউজার, বিলিং ও কনটেন্ট নিয়ন্ত্রণ করেন

সব UI **বাংলা ডিফল্ট** — এক ট্যাপে ইংরেজি।

### One-liner for judges

> AgriSense AI is a bilingual (BN/EN) AI agriculture platform that takes farmers from **soil diagnosis → farm decisions → market sale**, with officer and admin layers for real-world deployment.

---

## 3. Who It's For / ব্যবহারকারী

| Persona | Needs | Where they land |
|---------|--------|-----------------|
| **কৃষক / Farm owner** | রোগ শনাক্ত, আবহাওয়া, ফার্ম হিসাব, বিক্রি | `/dashboard`, `/disease-detection`, `/farms`, `/marketplace` |
| **ক্রেতা (Buyer)** | তাজা ফসল খোঁজা, অনুরোধ/অর্ডার | Public + dashboard marketplace |
| **কৃষি অফিসার** | যাচাই, উপদেশ, প্রশিক্ষণ, রিপোর্ট | `/officer` |
| **Super admin** | ইউজার/রোল, মডারেশন, বিলিং | `/admin` |
| **NGO / investor / partner** | পণ্য বোঝা, ROI, কেস স্টাডি | Public: `/features`, `/roi-calculator`, `/case-studies` |

---

## 4. Feature Catalog / ফিচার তালিকা

### 4.1 Public website

| Page | Purpose |
|------|---------|
| `/` Landing | Hero, problem, features, how-it-works, pricing preview, testimonials |
| `/features` | Detailed module cards |
| `/how-it-works` | Sequential disease → insight → action flow |
| `/pricing` | Plan comparison + CTA |
| `/roi-calculator` | Interactive ROI estimate for stakeholders |
| `/demo` | Guided live-demo style walkthrough |
| `/marketplace` | Public produce browse (no login required to explore) |
| `/about`, `/partners`, `/case-studies`, `/blog`, `/contact` | Trust & content |
| `/privacy`, `/terms`, `/security` | Legal / trust |

### 4.2 Auth & onboarding

- Login / Register / Forgot password (`/login`, `/register`, `/forgot-password`)
- Roles at signup: `farmer` | `farm_owner` | `buyer` | `expert`
- Onboarding wizard: welcome → role → (optional) first farm → notification prefs → complete

### 4.3 Farmer dashboard modules

| Route | Feature | What judges should notice |
|-------|---------|---------------------------|
| `/dashboard` | Overview | Stats, recent activity, quick actions |
| `/disease-detection` | **Core AI** | Photo upload, analyzing animation, confidence, treatment (bn/en), history |
| `/weather` | Weather intelligence | Current + hourly chart + forecast strip + irrigation suggestion + alerts |
| `/farms` + `/farms/[id]/*` | Farm OS | Overview, inventory, harvest, expenses, workers, photo journal |
| `/crop-planning` | Profit planning | Season/soil/budget → recommendations, cost breakdown, timeline, ROI, save plans |
| `/marketplace` & `/marketplace/manage` | Sell & manage | Listings, buyer requests, orders |
| `/delivery-payment` | Fulfillment | Delivery status + payment tracking |
| `/ai-assistant` | LLM chat | Farming Q&A, conversation list, message feedback |
| `/notifications` | Smart alerts | Weather / disease / activity feed |
| `/profile`, `/settings` | Account | Profile, language/theme, notification prefs, subscription UI |

### 4.4 Agriculture Officer portal (`/officer`)

- Regional farmer list & detail
- Verification queue (approve / reject pending officers or farmers as designed)
- Advisories & announcements (create + manage)
- Training sessions (create + list)
- Reports + **outbreak heatmap** style overview
- Season calendar & officer profile

### 4.5 Admin console (`/admin`)

- Overview dashboard
- Users (list, detail, bulk actions)
- Roles & permission matrix
- Farms oversight
- Marketplace listing moderation
- Market prices CRUD
- Billing analytics
- Blog CMS (TipTap rich editor)
- Promo codes
- Reviews & support tickets
- AI performance view
- Platform settings & activity logs

---

## 5. How the Product Works / কিভাবে কাজ করে

### 5.1 High-level architecture

```
┌─────────────────────┐
│  Next.js 16 App     │
│  (React 19 + TS)    │
│  App Router + API   │
└─────────┬───────────┘
          │
          ├──── PostgreSQL via Prisma (session cookies)
          ├──── OpenAI API (chat assistant + disease Vision)
          ├──── OpenWeather API (weather)
          └──── Cloudinary (optional image uploads)
```

- **Frontend + BFF:** Next.js App Router pages + `src/app/api/*` route handlers  
- **Auth:** Supabase SSR middleware refreshes session on each request  
- **Data:** Prisma models map to Postgres tables (also mirrored by `supabase/migrations/*.sql`)  
- **Disease AI:** Custom trained vision model — **not** a black-box third-party vision API for classification  
- **Chat AI:** OpenAI for conversational assistance  
- **Demo resilience:** Without Supabase/DB keys, many screens still render with mock data so judges can click through

### 5.2 Disease detection flow (hero feature)

```
1. Farmer selects any catalog crop
2. Uploads leaf photo (camera or gallery)
3. UI shows growth/scan analyzing overlay
4. Browser → POST /api/disease/analyze (FormData: image + cropId)
5. Next.js sends image to OpenAI Vision (`OPENAI_VISION_MODEL`)
6. Vision returns structured JSON (disease bn/en, confidence, treatments)
7. Knowledge base merges curated guidance when slug matches
8. Low-confidence notice appended when below threshold
9. Result card + optional save as DiseaseReport in DB
```

**Supported in live ML path today:** tomato, potato, corn  
**UI-ready / coming soon crops:** rice, onion, chili, brinjal, and many BD staples (listed in `crop-mapping.ts`)

### 5.3 AI assistant flow

```
User message (+ optional image)
  → /api/assistant/chat
  → OpenAI (system prompt tailored for BD farming, bn/en)
  → Persist conversation/messages in chat_conversations / chat_messages
  → Optional thumbs feedback via /api/assistant/messages/[id]/feedback
```

Public site also has a lighter public chat endpoint (`/api/public/chat`) for marketing demos.

### 5.4 Crop planning flow

```
Inputs: location, land size/unit, season, soil, budget
  → /api/crop-planning/analyze  (or local simulate when DB not configured)
  → Ranked recommendations: match score, cost breakdown, timeline, risks, ROI
  → User can save chosen plan → crop_plans table
```

### 5.5 Marketplace flow

```
Seller creates listing → marketplace_listings
Buyer sends request → marketplace_buyer_requests
Seller accepts → marketplace_orders
Track payment (COD / txn note) + delivery status
Public users can browse listings without full seller tooling
```

### 5.6 Farm management flow

Multi-farm ownership under `farms` with child resources:

- Expenses · Workers (attendance / wage) · Harvest records · Inventory (low-stock threshold) · Journal (photo + crop stage, can link disease report)

All exposed via `/api/farms/...` REST handlers.

### 5.7 Role routing after login

| Profile role | Redirect |
|--------------|----------|
| `super_admin` | `/admin` |
| `agriculture_officer` (active) | `/officer` |
| `agriculture_officer` (pending) | Pending state |
| `farmer` / `farm_owner` / `expert` | `/dashboard` |
| `buyer` | Marketplace-oriented dashboard path |

Dev/demo bypass flags unlock officer/admin without real role rows (see README).

---

## 6. Machine Learning Details / ML বিস্তারিত

| Item | Detail |
|------|--------|
| Engine | OpenAI Vision (`gpt-4o-mini` by default) |
| Endpoint | `POST /api/disease/analyze` |
| Output | JSON diagnosis + Bangla/English treatment guidance |
| Crops | Full crop catalog (rice, tomato, potato, corn, onion, …) |
| Enrichment | Curated knowledge base when disease slug matches |

**Note:** A legacy EfficientNet + FastAPI pipeline remains under `ml/` for research/showcase, but production disease detection uses OpenAI Vision.

---

## 7. Tech Stack Summary

| Area | Choice |
|------|--------|
| Web | Next.js 16, React 19, TypeScript |
| UI | Tailwind CSS 4, shadcn/ui, Lucide, Recharts |
| Auth | Supabase Auth + SSR middleware |
| DB | PostgreSQL + Prisma (+ SQL migrations) |
| Forms/validation | React Hook Form + Zod |
| Chat AI | OpenAI API |
| Vision AI | OpenAI Vision (disease detection) |
| i18n | Custom bilingual `t()` (~5.7k lines of keys) |
| Design | Krishi color/typography system (see `AGENTS.md`) |

---

## 8. Repository Map (for judges exploring code)

```
ml/                     Disease model training & inference
prisma/schema.prisma    Canonical data model
supabase/migrations/    SQL migrations
src/app/(public)/       Marketing + public marketplace
src/app/(auth)/         Auth screens
src/app/(dashboard)/    Core farmer product
src/app/(officer)/      Officer portal
src/app/(admin)/        Admin console
src/app/api/            ~40 REST route modules
src/lib/disease/        Crop mapping + knowledge enrichment
src/lib/translations.ts All BN/EN UI strings
src/components/         Feature UI (landing, farms, marketplace, …)
```

Approximate scale (as of this documentation): **~76 pages**, **~40 API routes**, **36 component domains**.

---

## 9. Demo Script (5–7 minutes)

Use this order so the story lands: **problem → AI moment → daily ops → market → governance**.

### Minute 0–1 — Hook (public)

1. Open `/` in Bangla. Point out tagline and BN/EN toggle.  
2. Scroll: problem strip → features → how-it-works.  
3. Optional: `/roi-calculator` for investor judges.

### Minute 1–3 — Core AI (disease)

1. Login as farmer (or demo mode).  
2. Go to `/disease-detection`.  
3. Pick **Tomato / Potato / Corn**, upload a clear leaf image.  
4. Show analyzing animation → result card (disease name bn/en, confidence, treatment).  
5. Mention: OpenAI Vision diagnoses the leaf photo; treatments shown in Bangla/English.

### Minute 3–4 — Decision support

1. `/weather` — forecast + irrigation suggestion.  
2. `/crop-planning` — enter season/soil/budget → show ranked crops & ROI.  
3. Quick peek at `/farms/[id]` inventory or expenses.

### Minute 4–5 — Market

1. Public `/marketplace` browse.  
2. Dashboard manage listings / buyer request / order status.  
3. Optional `/ai-assistant` — ask a Bangla farming question.

### Minute 5–7 — Ecosystem

1. `/officer` — verification queue, announcement, outbreak heatmap.  
2. `/admin` — users/roles or marketplace moderation.  
3. Close with: **soil → insight → market**, bilingual, multi-role ready.

### Demo env tips

```env
NEXT_PUBLIC_DEMO_MODE=true
# optional if showing live chat:
OPENAI_API_KEY=...
# optional if showing live disease ML:
ML_API_URL=http://127.0.0.1:8000
```

Start apps:

```bash
npm run dev          # terminal 1
npm run ml:dev       # terminal 2 (if model trained)
```

---

## 10. Impact & Differentiation

| Dimension | AgriSense AI |
|-----------|--------------|
| Language | Bangla-first UI + Bangla disease/treatment copy |
| Scope | Diagnosis + weather + farm ops + planning + marketplace + officer + admin |
| AI ownership | Trainable vision model + agronomy knowledge layer |
| Field UX | Mobile-first, large touch targets, custom empty-state illustrations |
| Deployability | Role-based portals + demo bypass for fair/hackathon booths |

**SDG alignment (optional pitch):** SDG 2 (Zero Hunger), SDG 8 (Decent Work), SDG 9 (Industry/Innovation), SDG 12 (Responsible Consumption) via reduced crop loss and fairer market access.

---

## 11. Current Limitations (honest for Q&A)

- Live ML classification is wired for **tomato, potato, corn**; other crops show “coming soon” until datasets/training land.  
- Weather UI is shaped for OpenWeather One Call–style data; live key integration may be mock/demo depending on env.  
- Some admin/officer analytics and marketing pages use curated/demo datasets where backend rows are empty.  
- Payment is tracked in-app (COD / txn notes) — not a full payment-gateway integration yet.  
- Model weights are produced by `ml:train` and are not always committed (see `ml/models/`).

---

## 12. Future Roadmap

1. Train & enable **rice** (and more BD crops) in the production classifier  
2. Live OpenWeather (or BMD) integration with farm geolocation  
3. Push notifications / SMS alerts for disease & flood warnings  
4. Offline-first PWA for low-connectivity fields  
5. Deeper officer ↔ farmer advisory messaging  
6. Real payment gateways (bKash / Nagad) for marketplace  
7. Continuous model evaluation dashboard already scaffolded under admin AI performance

---

## 13. Quick Setup Checklist for Hackathon Booth

- [ ] `npm install`  
- [ ] `.env.local` with at least `NEXT_PUBLIC_DEMO_MODE=true`  
- [ ] `npm run dev` → http://localhost:3000  
- [ ] (Optional) train model + `npm run ml:dev` for live disease demos  
- [ ] (Optional) `OPENAI_API_KEY` for live assistant  
- [ ] Browser zoom comfortable for projector; language toggle set to **বাংলা** for local judges  
- [ ] Sample leaf photos preloaded on phone/USB for reliable disease demo  

---

## 14. One-Paragraph Abstract (copy-paste for forms)

AgriSense AI is a bilingual (Bangla/English) AI-powered agriculture platform that helps Bangladeshi farmers detect crop diseases from leaf photos using OpenAI Vision, plan profitable crops, manage farms, receive weather and irrigation guidance, chat with an AI agronomy assistant, and sell produce through an integrated marketplace — with dedicated portals for agriculture officers and platform administrators.

**বাংলা সারাংশ:** AgriSense AI একটি দ্বিভাষিক (বাংলা/ইংরেজি) এআই কৃষি প্ল্যাটফর্ম, যেখানে কৃষক পাতার ছবি দিয়ে OpenAI Vision দিয়ে ফসলের রোগ শনাক্ত করেন; আবহাওয়া ও সেচ পরামর্শ, ফার্ম ব্যবস্থাপনা, লাভজনক ফসল পরিকল্পনা, এআই সহকারী এবং মার্কেটপ্লেস একসাথে পান — সাথে কৃষি অফিসার ও অ্যাডমিন পোর্টাল।

---

## Related docs

- [README.md](./README.md) — install, env vars, scripts  
- [AGENTS.md](./AGENTS.md) — design system & engineering standards for contributors/agents  

---

*Built for farmers first — from soil to market.*

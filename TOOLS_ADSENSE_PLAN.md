# Implementation Plan: NgeGhibah.com High-Demand Tools & AdSense Thick-Content Upgrade

> **Execution Target**: Gemini Flash (`/goal` Autonomous Director Mode)  
> **Standard**: Precision Planning + Global SSOT (`GEMINI.md`, `pro-lead-dev.md`, `SSOT.md`)

---

## A. Context & Goal

- **Workspace**: `e:\general workspace\ngeghibah.com`
- **Goal**: Build 6 high-demand, zero-bloat interactive tools under `/tools` (plus refactor `/kamus` for SSR SEO compliance), each wrapped in a **Server Component** containing **thick editorial content (800–1.200+ words) inside clickable `<details>`/`<summary>` dropdowns**, `FAQPage` JSON-LD, contextual internal links, and zero-CLS `AdSlot` placements so `ngeghibah.com` meets Google AdSense "High-Value Content" & pSEO Structural Semantic Gate requirements.
- **Relevant Commands**:
  - Typecheck: `npx tsc --noEmit`
  - Build static export: `npm run build` (outputs to `out/`)
  - Lint: `npm run lint`

---

## B. Ground-Truth Audit Summary

| Component | Expected State | Actual State (Audited) | Gap? |
|---|---|---|---|
| `next.config.mjs` | `output: 'export'` static export | `output: 'export'`, `images.unoptimized: true` | ✅ OK |
| `wrangler.toml` | Cloudflare Pages `out/` + D1 `DB` | `pages_build_output_dir = "out"`, D1 `ngeghibah-db` | ✅ OK |
| `src/app/robots.ts` | 17-AI-Bot Shield + sitemap | 17 AI bots blocked, Googlebot/Mediapartners-Google allowed | ✅ OK |
| `src/components/ads/AdSlot.tsx` | Zero-CLS AdSense wrapper | Exists with `banner`, `in-feed`, `rectangle`, `horizontal` | ✅ OK |
| `src/app/tools/` | Tools hub + 6 high-demand tools | Directory does not exist | ❌ YES (GAP) |
| `src/app/kamus/page.tsx` | Server Component + thick content | Root `page.tsx` has `'use client'` (pSEO Empty Shell violation) | ❌ YES (GAP) |
| `functions/api/ai/tools.ts` | Edge AI endpoint for tools | Only `caricature.ts` exists in `functions/api/ai/` | ❌ YES (GAP) |
| `functions/sitemap.xml.ts` | Includes `/tools` & sub-routes | `staticUrls` stops at `/kontak-kami`, no `/tools` routes | ❌ YES (GAP) |
| `src/components/layout/Navbar.tsx` | Navigation link to `/tools` | `navLinks` has `/seleb`, `/kamus`, `/hak-jawab`, no `/tools` | ❌ YES (GAP) |

---

## C. Architecture & Thick-Content Dropdown Standard (MANDATORY)

Every `/tools/*` page MUST follow this exact pattern to satisfy both **Google AdSense / SEO crawlers** and **Reader UX**:

1. **Server Component `page.tsx` (NO `'use client'` at top of `page.tsx`):**
   - Exports `metadata: Metadata` (unique `title`, `description`, `alternates.canonical`, OpenGraph).
   - Renders `FAQPage` + `SoftwareApplication` / `WebApplication` JSON-LD `<script type="application/ld+json">`.
   - Renders Breadcrumb, `<h1>`, and **Direct Answer Block** (first `<p>` after `<h1>`, ≥50 words with concrete facts/numbers).
   - Imports the interactive `'use client'` tool widget (e.g., `<RateCardCalculator />`).
   - Renders `AdSlot` (`format="in-feed"` or `"banner"`) with proper spacing.
   - Renders **Thick Content Section** (800–1.200+ words) using native HTML `<details>` + `<summary>` elements (with at least the first `<details open>` expanded by default and the rest clickable).
     - **Why `<details>`/`<summary>`**: 100% rendered in static HTML (`out/*.html`), zero JS required to index, Googlebot reads all collapsed `<details>` text at full weight, and readers get a clean, non-overwhelming UI.
   - Includes **at least 2 `<h2>` headings** and **at least 2 contextual `<Link>`s** (linking to `/kamus`, `/seleb`, `/pedoman-pemeriksaan-fakta`, or `/artikel/...`) directly inside the Server Component prose.

---

## D. Ordered Implementation Items

### 1. 🟡 GAP: Create Shared `ThickContentSection` & `ToolPageShell` Components
- **File**: `src/components/tools/ThickContentSection.tsx` and `src/components/tools/ToolPageShell.tsx`
- **Component**: `ThickContentSection`, `ToolPageShell`
- **Current state**: Does not exist.
- **Required state**:
  - `ThickContentSection` (Server Component, NO `'use client'`): accepts `sections: Array<{ id: string; title: string; badge?: string; defaultOpen?: boolean; content: React.ReactNode }>` and `faqs: Array<{ question: string; answer: string }>`.
  - Renders each section as `<details open={s.defaultOpen} className="group rounded-2xl border border-slate-800 bg-velvet/60 p-5 transition-colors open:border-neon-pink/40">` with `<summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-white">` + rotating `ChevronDown` icon (`group-open:rotate-180 transition-transform`).
  - Renders an `<h2>` for the guide section and an `<h2>` for the FAQ section, plus injects `FAQPage` JSON-LD automatically from `faqs`.
  - `ToolPageShell` (Server Component): renders Breadcrumb (`Beranda > Tools > {title}`), `<h1>`, Direct Answer Block `<p>`, `children` (the interactive client widget), `AdSlot` (`slotId` prop), and `ThickContentSection`.
- **Why**: Eliminates duplicated layout/schema code across 6 tools while guaranteeing every tool passes the pSEO Structural Semantic Gate.
- **How**: Create both files in `src/components/tools/`.

### 2. 🔴 BLOCKER: Create `/tools` Hub Page
- **File**: `src/app/tools/page.tsx`
- **Component**: `ToolsHubPage` (Server Component)
- **Current state**: Route `/tools` does not exist (404).
- **Required state**:
  - Static metadata for `https://ngeghibah.com/tools`.
  - Direct Answer Block explaining NgeGhibah's 6 free tools for Indonesian netizens, creators, and fact-checkers.
  - Grid of 6 tool cards linking to `/tools/kalkulator-rate-card`, `/tools/cek-engagement-rate`, `/tools/cek-keaslian-foto`, `/tools/peta-circle-seleb`, `/tools/hoax-decoder`, `/tools/generator-klarifikasi`, plus link to `/kamus`.
  - `ThickContentSection` with 3 clickable `<details>` dropdowns (800+ words total: metodologi verifikasi jejak digital, standar etika kreator Indonesia, dan panduan memilih tool) + 4 FAQs.
- **Why**: Central internal-linking hub for AdSense & Googlebot discovery.

### 3. 🟡 GAP: Tool 1 (Client-Side) — Kalkulator Rate Card & Penghasilan Kreator
- **Files**:
  - `src/app/tools/kalkulator-rate-card/page.tsx` (Server Component)
  - `src/components/tools/RateCardCalculator.tsx` (`'use client'`)
- **Current state**: Does not exist.
- **Required state**:
  - Platform selector: TikTok, Instagram Reels/Feed, YouTube Shorts/Dedicated.
  - Inputs: Followers/Subscribers, Average Views, Average Likes+Comments, Niche (`Hiburan/Pop Culture`, `Beauty/Fashion`, `Tech/Gaming`, `F&B/Lifestyle`), Engagement Tier.
  - Outputs (real-time IDR calculation): Estimasi Rate Card per Konten (Min–Max), Estimasi Penghasilan Bulanan (jika 4–8 endorse/bulan), Tier Kreator (Nano/Micro/Mid/Macro/Mega), dan tombol **Salin Ringkasan** + **Reset**.
  - Thick content in `ThickContentSection` (≥1.000 kata): cara menghitung CPE/CPM di Indonesia, perbedaan rate card eksklusif vs non-eksklusif, faktor agency cut 15–30%, + 5 FAQ (`FAQPage` JSON-LD) + contextual links to `/kategori/creator-tiktok` and `/tools/cek-engagement-rate`.
- **Why**: High-demand search keyword in Indonesia (*"kalkulator rate card tiktok"*, *"cek penghasilan tiktok"*), 100% client-side (0 server cost).

### 4. 🟡 GAP: Tool 2 (Client-Side) — Cek Engagement Rate & Indikator Follower Bot
- **Files**:
  - `src/app/tools/cek-engagement-rate/page.tsx` (Server Component)
  - `src/components/tools/EngagementChecker.tsx` (`'use client'`)
- **Current state**: Does not exist.
- **Required state**:
  - Inputs: Platform (IG/TikTok), Jumlah Followers, Rata-rata Likes (dari 5–10 post terakhir), Rata-rata Komentar, Rata-rata Shares/Saves (opsional).
  - Outputs: Engagement Rate (%) dengan visual gauge bar, Status Kesehatan Akun (`Sangat Sehat`, `Normal Industri`, `Rendah`, `Indikasi Follower Pasif/Bot`), rasio Like-to-Comment check (red flag jika likes ribuan tapi komentar < 5).
  - Thick content in `ThickContentSection` (≥900 kata): rumus ER by Followers vs ER by Reach, benchmark ER% Indonesia per tier, ciri-ciri akun beli followers/buzzer, + 4 FAQ + links to `/tools/kalkulator-rate-card` and `/kamus`.
- **Why**: Essential companion tool for brands, PR, and netizens checking creator credibility.

### 5. 🟡 GAP: Tool 3 (Client-Side) — Cek Keaslian Foto & Screenshot (ELA + Metadata)
- **Files**:
  - `src/app/tools/cek-keaslian-foto/page.tsx` (Server Component)
  - `src/components/tools/ImageForensicTool.tsx` (`'use client'`)
- **Current state**: Does not exist.
- **Required state**:
  - Drag-and-drop / file input image (JPG, PNG, WebP) processed **100% in-browser** (privacy notice: *"Gambar tidak pernah diunggah ke server"*).
  - **Error Level Analysis (ELA)** via HTML5 `<canvas>`: re-encode image at 90% JPEG quality, compute amplified pixel difference map, render side-by-side Original vs ELA Heatmap with adjustable amplification slider (10x–40x).
  - **Binary Metadata Scanner** (pure JS `ArrayBuffer` scan for `Exif`, `Photoshop`, `Canva`, `GIMP`, `PicsArt`, `Midjourney`, `DALL-E`, `Stable Diffusion`, `Adobe` strings + file dimensions/size).
  - Thick content in `ThickContentSection` (≥1.000 kata): cara membaca hasil ELA (area terang seragam vs tambalan editan), ciri-ciri screenshot chat WhatsApp/DM palsu, batasan forensik digital (kompresi ulang medsos), + 5 FAQ + links to `/pedoman-pemeriksaan-fakta` and `/tools/hoax-decoder`.
- **Why**: Directly reinforces NgeGhibah's *"Jejak Digital & Verifikasi"* USP with zero server bandwidth cost.

### 6. 🟡 GAP: Tool 4 (Client-Side) — Peta Circle & Silsilah Drama Seleb
- **Files**:
  - `src/app/tools/peta-circle-seleb/page.tsx` (Server Component)
  - `src/components/tools/CircleMapper.tsx` (`'use client'`)
- **Current state**: Does not exist; data already exists in `TOPICAL_MAP_ENTITIES.json` and `src/data/mockData.ts` (`MOCK_CELEBRITIES`, `MOCK_ARTICLES`).
- **Required state**:
  - Interactive filterable relationship & circle explorer: filter by kategori (`Seleb Lokal`, `K-Pop & Asia`, `Creator & TikTok`, `Hollywood & Barat`) or search celebrity name.
  - Displays selected celebrity's connected entities (agensi/circle, kolaborator, dan artikel kronologi terkait) with direct `<Link>`s to `/seleb/[slug]` and `/artikel/[slug]`.
  - Thick content in `ThickContentSection` (≥800 kata): cara kerja jejaring industri hiburan, pentingnya memahami konteks circle & agensi sebelum menarik kesimpulan drama, + 4 FAQ.
- **Why**: Drives deep internal pageviews into `/seleb/[slug]` and `/artikel/[slug]`, boosting AdSense RPM & session duration.

### 7. 🟡 GAP: Tool 5 & 6 (Edge AI + Fallback) — Hoax/Clickbait Decoder & Generator Surat Klarifikasi Satir
- **Files**:
  - `functions/api/ai/tools.ts` (Cloudflare Pages Function)
  - `src/app/tools/hoax-decoder/page.tsx` + `src/components/tools/HoaxDecoder.tsx`
  - `src/app/tools/generator-klarifikasi/page.tsx` + `src/components/tools/KlarifikasiGenerator.tsx`
- **Current state**: `functions/api/ai/tools.ts` does not exist.
- **Required state**:
  - `functions/api/ai/tools.ts` handles `POST /api/ai/tools` with JSON `{ mode: 'hoax-decoder' | 'klarifikasi', input: string, style?: string }`.
  - Validates input length (min 15 chars, max 3.000 chars), rejects empty/spam, runs `env.AI.run('@cf/meta/llama-3.1-8b-instruct', ...)` if `env.AI` is bound, and includes a clean structured rule-based fallback response if `env.AI` is absent (e.g. local preview) so UI never crashes with 500.
  - `/tools/hoax-decoder`: paste berita clickbait / broadcast WA → keluar 3 poin duduk perkara, daftar klaim yang perlu diverifikasi, dan estimasi level *Ghibah Meter*.
  - `/tools/generator-klarifikasi`: pilih skenario drama + gaya bahasa (*Agensi K-Pop Formal*, *Baju Putih Minta Maaf*, *Bahasa Jaksel*) → hasil surat klarifikasi satir siap copy/screenshot.
  - Both pages wrapped in `ToolPageShell` + `ThickContentSection` (≥900 kata per page + FAQPage schema).
- **Why**: High viral shareability on X/TikTok + leverages free Cloudflare Workers AI quota.

### 8. 🟡 GAP: Refactor `/kamus` for pSEO & AdSense Server-HTML Compliance
- **File**: `src/app/kamus/page.tsx` + `src/components/kamus/KamusClient.tsx`
- **Component**: `KamusPage`
- **Current state**: `src/app/kamus/page.tsx` has `'use client'` on line 1, meaning interactive state wraps the entire page.
- **Required state**:
  - Move interactive search/category filter UI into `src/components/kamus/KamusClient.tsx` (`'use client'`).
  - Convert `src/app/kamus/page.tsx` into a pure Server Component rendering `<h1>`, Direct Answer Block, `<KamusClient terms={MOCK_KAMUS} />`, `ThickContentSection` (panduan evolusi bahasa gaul medsos & hukum UU ITE terkait istilah fitnah/doxxing + 4 FAQs), `DefinedTermSet` + `FAQPage` JSON-LD, and contextual `<Link>`s to `/tools/hoax-decoder` and `/pedoman-media-siber`.
- **Why**: Fixes pSEO Empty Shell Client Wrapper violation and strengthens AdSense text-to-HTML ratio on `/kamus`.

### 9. 🟡 GAP: Update Navigation, Footer & Sitemap
- **Files**:
  - `src/components/layout/Navbar.tsx`
  - `src/components/layout/Footer.tsx`
  - `functions/sitemap.xml.ts`
- **Current state**: No `/tools` link in Navbar/Footer; `staticUrls` in `functions/sitemap.xml.ts` lacks `/tools` and all 6 sub-routes.
- **Required state**:
  - Add `{ label: 'Tools', href: '/tools' }` to `navLinks` in `Navbar.tsx` and Footer tools section in `Footer.tsx`.
  - Add `/tools`, `/tools/kalkulator-rate-card`, `/tools/cek-engagement-rate`, `/tools/cek-keaslian-foto`, `/tools/peta-circle-seleb`, `/tools/hoax-decoder`, `/tools/generator-klarifikasi` to `staticUrls` in `functions/sitemap.xml.ts`.
- **Why**: Ensures every tool is crawlable from homepage navigation and XML sitemap.

---

## E. Files to Modify / Create Summary

| File | Action | Risk |
|---|---|---|
| `src/components/tools/ThickContentSection.tsx` | Create Server Component dropdown + FAQ schema | Low |
| `src/components/tools/ToolPageShell.tsx` | Create shared tool page shell | Low |
| `src/app/tools/page.tsx` | Create `/tools` hub | Low |
| `src/app/tools/kalkulator-rate-card/page.tsx` + `RateCardCalculator.tsx` | Create Tool 1 | Low |
| `src/app/tools/cek-engagement-rate/page.tsx` + `EngagementChecker.tsx` | Create Tool 2 | Low |
| `src/app/tools/cek-keaslian-foto/page.tsx` + `ImageForensicTool.tsx` | Create Tool 3 | Medium (Canvas ELA) |
| `src/app/tools/peta-circle-seleb/page.tsx` + `CircleMapper.tsx` | Create Tool 4 | Low |
| `functions/api/ai/tools.ts` | Create Edge AI endpoint | Medium |
| `src/app/tools/hoax-decoder/page.tsx` + `HoaxDecoder.tsx` | Create Tool 5 | Low |
| `src/app/tools/generator-klarifikasi/page.tsx` + `KlarifikasiGenerator.tsx` | Create Tool 6 | Low |
| `src/app/kamus/page.tsx` + `src/components/kamus/KamusClient.tsx` | Refactor to SSR + thick content | Low |
| `src/components/layout/Navbar.tsx`, `Footer.tsx`, `functions/sitemap.xml.ts` | Add `/tools` links & sitemap entries | Low |

---

## F. Verification Protocol (Definition of Done for `/goal`)

The `/goal` run is complete ONLY when ALL checks below pass:

1. **TypeScript & Lint Check**:
   - Run: `npx tsc --noEmit` → Expected: 0 errors.
   - Run: `npm run lint` → Expected: 0 errors.
2. **Static Export Build**:
   - Run: `npm run build` → Expected: Exit code 0, `out/tools/index.html` and all 6 `out/tools/*/index.html` files generated.
3. **pSEO & Thick-Content HTML Audit (on `out/` static HTML)**:
   - Verify every generated `out/tools/**/index.html` and `out/kamus/index.html` contains:
     - `<h1>` and at least 2 `<h2>` tags in static HTML
     - `<details` elements with thick editorial prose
     - `application/ld+json` containing `"FAQPage"`
     - Contextual `<a href="/...">` internal links
4. **Git & Deploy Hygiene**:
   - Stage specific files explicitly (NO `git add .`), commit, and push to `origin/main` (only if deployment is requested or part of `/goal` finish line).
   - If deployed to Cloudflare Pages, run `curl -s -o /dev/null -w "%{http_code}" https://ngeghibah-com.pages.dev/tools` → Expected: `200`.

---

## G. Agent Rules (Domain-Specific Guardrails)

> [!IMPORTANT]
> 1. **Static Export Lock**: `next.config.mjs` uses `output: 'export'`. NEVER use `export const runtime = 'edge'`, `cookies()`, `headers()`, or dynamic server `searchParams` inside `src/app/**`.
> 2. **No `@next/og`**: Never import `@next/og` or `ImageResponse`.
> 3. **No Empty Client Shells**: NEVER put `'use client'` at the top of any `page.tsx` under `src/app/tools/**` or `src/app/kamus/page.tsx`.
> 4. **Global SSOT Lock**: NEVER edit any file in `C:\Users\johan\.gemini\config\`.
> 5. **Zero-Delete Lock**: NEVER run `rm -rf` or `Remove-Item -Recurse -Force`; move unwanted files to `.trash/` if needed.
> 6. **No `git add .`**: Always stage explicit file paths.

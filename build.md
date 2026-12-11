# HIREFLOW ATS - Project Specification & State Index (`build.md`)

> **Single Source of Truth (SSOT)** for AI Agents and Developers.  
> *Engine: Next.js 16.1.1 (Turbopack) & React 19.2 | Type System: TypeScript 5.x*  
> *Design System: Studio-Minimal Apple Light UI (`#f4f4f5` canvas, `#ffffff` elevated cards, `#111111` obsidian CTAs, `#050505` footer)*  
> *Last Updated: December 2026 (Production Readiness Upgrade: Server API Proxy, Security Headers, Magic-Byte Validation, Error Boundaries & SEO)*

---

## 1. Executive Summary & Core Mission
**HIREFLOW** is a production-ready, studio-minimal candidate application portal designed for public job applications. It features:
- **Studio-Minimal Light UI:** `#f4f4f5` studio off-white canvas, `#ffffff` `rounded-3xl` cards with `rgba(17,17,17,0.07)` hairlines, `#111111` obsidian CTAs, floating frosted-glass pill navbar, xl+ precision ruler rail, and high-contrast `#050505` footer.
- **Typography:** `Plus Jakarta Sans` (`-0.032em` tracking) display headings, `Inter` body text, and `JetBrains Mono` (`tabular-nums`) for `01`–`04` badges, counts, and timestamps.
- **Server-Side Intake Proxy & Security (`/api/apply`, `/api/health`):** Browser posts to `/api/apply`, keeping the n8n webhook URL private on the server, enforcing per-IP rate limiting, 15s upstream timeouts, magic-byte file verification, cryptographic `HF-XXXXXX` references, and security headers in `next.config.ts`.
- **Strict 10-Country Phone Enforcement:** Shared validation in `lib/validation.ts` across client, server API, and Layer 3 tests.
- **Dual-Mode Resume Upload:** Drag-and-drop & native file picker supporting PDF documents (up to 5MB) and images (up to 1MB) with Sonner toast feedback.
- **Hardware-Accelerated Motion & Reduced-Motion Support:** `motion/react` `layoutId` pill navigation/filters, `AnimatePresence` view transitions (`transform`/`opacity` only with `cubic-bezier(0.23, 1, 0.32, 1)`), and `<MotionConfig reducedMotion="user">`.
- **Error Boundaries & SEO:** Custom studio-light `error.tsx`, `not-found.tsx`, `robots.ts`, `sitemap.ts`, and OpenGraph/Twitter metadata.
- **Break-UI Hardening & Dev Fixture Switcher:** Dev-only `?data=demo|worst|empty` segmented toggle stress-testing edge cases.

---

## 2. Architecture & 3-Layer System Design

```
HIREFLOW Root
│
├── app/
│   ├── layout.tsx                     -> Root HTML shell, Jakarta/Inter/JetBrains Mono fonts, SEO metadata, skip-link & Sonner <Toaster />
│   ├── globals.css                    -> Studio light tokens, --ease-out curves, tabular-nums, precision scrollbars
│   ├── page.tsx                       -> Server Component entry rendering CandidatePortal
│   ├── error.tsx                      -> Studio-light client error recovery boundary
│   ├── not-found.tsx                  -> Studio-light 404 route
│   ├── robots.ts                      -> Robots.txt crawler directive (/api/ excluded)
│   ├── sitemap.ts                     -> Canonical sitemap.xml generator
│   └── api/
│       ├── apply/route.ts             -> Server POST proxy: rate-limit, magic-byte check, cryptographic ref, n8n forward
│       └── health/route.ts            -> Production healthcheck endpoint (GET /api/health)
│
├── components/
│   ├── portal/
│   │   └── candidate-portal.tsx       -> Client portal shell: MotionConfig, AnimatePresence views, #050505 footer
│   └── ui/
│       ├── avatar.tsx                 -> Safe image-vs-initials avatar with onError & Intl.Segmenter fallback
│       ├── precision-rail.tsx         -> Architectural 01-04 ruler tick rail on xl+ viewports
│       ├── navbar.tsx                 -> Floating frosted-glass pill top bar with layoutId tab indicator
│       ├── candidate-form.tsx         -> Studio light job application form posting to /api/apply with 01-04 badges & Sonner
│       ├── application-success.tsx    -> Studio confirmation screen with reference code copy toast & confetti
│       ├── role-directory.tsx         -> Open roles list with layoutId department filters & break-ui hardening
│       ├── process-timeline.tsx       -> Four-stage (01-04) studio hiring SLA cards
│       ├── dev-data-toggle.tsx        -> Dev-only ?data=demo|worst|empty segmented fixture toggle
│       ├── spline.tsx                 -> Lazy-loaded SplineScene with Suspense boundary
│       ├── spotlight.tsx              -> Subtle studio skylight SVG wash
│       ├── glassmorphism-cta.tsx      -> Obsidian pill CTA with safe Avatar support
│       └── glassmorphism-button.tsx   -> Studio obsidian primary/secondary submit button
│
├── lib/
│   ├── types.ts                       -> TypeScript contracts (CountryConfig, SubmissionReceipt, RoleOpening, PortalDataset)
│   ├── validation.ts                  -> Shared 10-country phone, email, file size/MIME, and magic-byte validators
│   ├── format.ts                      -> Grapheme-safe initials, Intl.PluralRules counts, date formatters
│   ├── fixtures.ts                    -> Deterministic demo, worst-case, and empty portal datasets
│   └── utils.ts                       -> Utility helpers (cn class merging with clsx + twMerge)
│
├── directives/                        -> Layer 1: SOPs & Operational Directives for AI Agents
│   ├── candidate_intake.md            -> Intake rules, boundary constraints, and server proxy flow
│   ├── design_system.md              -> Studio light palette, typography, and component guidelines
│   ├── n8n_webhook_integration.md     -> Webhook contract, downstream AI parser, and retry strategies
│   ├── spline_3d_assets.md            -> Spline WebGL canvas runtime, positioning & fallback guidelines
│   └── maintain_build_spec.md         -> SOP for auto-updating build.md on every code modification
│
├── execution/                         -> Layer 3: Deterministic Execution Scripts
│   ├── validate_inputs.ts             -> Test suite for 10-country phones, magic bytes, initials, plurals & receipts
│   └── verify_build_spec.ts           -> Integrity checker ensuring build.md matches codebase reality
│
├── workflows/                         -> Team Automation Workflows
│   └── HIREFLOW_ATS.json              -> Master n8n workflow export (32 nodes) for resume intake & AI review
│
├── .env.example                       -> Environment variable schema template
├── next.config.ts                     -> Security headers, poweredByHeader: false, Turbopack & tracing root pinning
├── postcss.config.mjs                 -> Tailwind v4 PostCSS plugin anchored to project base
├── tsconfig.json                      -> TypeScript paths (@/*), typeRoots, and compilation settings
├── package.json                       -> Project scripts and dependencies
└── eslint.config.mjs                  -> Next.js 16 core web vitals and TypeScript lint configuration
```

---

## 3. Tech Stack & Dependency Matrix

| Technology | Version | Purpose |
| :--- | :--- | :--- |
| **Next.js** | `16.1.1` (Turbopack) | App Router, Route Handlers, Server/Client components, SSR & SSG |
| **React** | `19.2.3` | Core UI engine, React 19 concurrent features |
| **TypeScript** | `5.x` | Strict type safety and schema validation |
| **Tailwind CSS** | `4.x` | Modern styling engine with native `@theme` directives |
| **motion** | `^15.0.2` | `motion/react` spring `layoutId` pills, `AnimatePresence`, and `MotionConfig` |
| **sonner** | `^2.0.8` | Accessible toast notifications (`<Toaster />` + `toast()`) |
| **lucide-react** | `^1.54.0` | Crisp SVG iconography |
| **@splinetool/react-spline** | `4.1.0` | Interactive 3D scene adapter |
| **@splinetool/runtime** | `1.12.28` | WebGL runtime for Spline scenes |
| **canvas-confetti** | `1.9.4` | Particle celebration physics upon application receipt (respects reduced motion) |
| **clsx & tailwind-merge** | `2.1.1` / `3.4.0` | Conflict-free conditional CSS utility concatenation |

---

## 4. Input Validation & Country Constraints Matrix

| Country | Code | Label | Flag | Max Length | Placeholder Format |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **India** | `+91` | `IN (+91)` | 🇮🇳 | 10 digits | `98765 43210` |
| **China** | `+86` | `CN (+86)` | 🇨🇳 | 11 digits | `139 1234 5678` |
| **Japan** | `+81` | `JP (+81)` | 🇯🇵 | 10 digits | `90 1234 5678` |
| **Singapore** | `+65` | `SG (+65)` | 🇸🇬 | 8 digits | `8123 4567` |
| **UAE** | `+971` | `UAE (+971)` | 🇦🇪 | 9 digits | `50 123 4567` |
| **United Kingdom** | `+44` | `UK (+44)` | 🇬🇧 | 10 digits | `7700 900077` |
| **Germany** | `+49` | `DE (+49)` | 🇩🇪 | 11 digits | `151 23456789` |
| **Spain** | `+34` | `ES (+34)` | 🇪🇸 | 9 digits | `612 345 678` |
| **Italy** | `+39` | `IT (+39)` | 🇮🇹 | 10 digits | `312 345 6789` |
| **Netherlands** | `+31` | `NL (+31)` | 🇳🇱 | 9 digits | `6 12345678` |

---

## 5. Webhook Integration Contract & Workflow
- **Workflow Template File:** `workflows/HIREFLOW_ATS.json` (Import directly via n8n: *Workflows -> Import from File*)
- **Browser Endpoint:** `POST /api/apply` (`app/api/apply/route.ts`)
- **Upstream n8n Endpoint:** `process.env.N8N_WEBHOOK_URL || process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || "https://overtensely-polygynous-emilee.ngrok-free.dev/webhook-test/hireflow-apply"`
- **HTTP Method:** `POST`
- **Body Payload (`multipart/form-data`):**
  - `name`: Candidate full legal name (String)
  - `phone`: Country code + phone number (String, e.g. `+91 9876543210`)
  - `email`: Validated email address (String)
  - `roleTitle`: Selected opening title (String)
  - `referenceId`: Cryptographic tracking reference (`HF-XXXXXX`)
  - `resume`: Binary file payload (`File` object, magic-byte verified)
- **Downstream Operations:** Google Drive upload -> Dual OCR (PDF text extractor / Gemini Vision) -> Groq LLM scoring (`openai/gpt-oss-20b`) -> Google Sheets categorizer ("All", "Interview", "Review", "Reject") -> Automated Gmail confirmations & human-in-the-loop review approvals.

---

## 6. Engineering & Optimization Log
1. **Default Webhook Config:** Configured `https://overtensely-polygynous-emilee.ngrok-free.dev/webhook-test/hireflow-apply` as the primary default endpoint across server API, `.env.example`, and `.env.local`.
2. **Studio-Minimal Light UI Upgrade:** Replaced dark obsidian glassmorphism containers with `#f4f4f5` studio off-white canvas, `#ffffff` `rounded-3xl` cards (`rgba(17,17,17,0.07)` hairlines), `#111111` obsidian CTAs, `Plus Jakarta Sans` + `Inter` + `JetBrains Mono` typography, floating frosted pill navbar, `xl+` precision ruler tick rail, and high-contrast `#050505` footer.
3. **Motion & Sonner Integration:** Wired `sonner` (`<Toaster />` in `app/layout.tsx`) for upload/validation/copy/submission feedback and `motion/react` (`MotionConfig`, `AnimatePresence`, `layoutId` spring pills) using GPU-composited `transform`/`opacity` properties and `prefers-reduced-motion` support.
4. **Break-UI Stress Testing & Hardening:** Added dev-only `?data=demo|worst|empty` segmented toggle (`DevDataToggle`), grapheme-safe initials (`Intl.Segmenter`) and `onError` image fallback (`Avatar`), `Intl.PluralRules` counts (`formatCount`), and overflow protection (`min-w-0`, `[overflow-wrap:anywhere]`, `shrink-0`).
5. **Workspace Root Pinning:** Anchored `next.config.ts` (`outputFileTracingRoot` + `turbopack.root`) and `postcss.config.mjs` (`@tailwindcss/postcss` `base`) to `HIREFLOW` so parent `package.json` cannot interfere with Tailwind/Turbopack resolution.
6. **Production Hardening:** Added `/api/apply` server proxy (per-IP rate limit, shared `lib/validation.ts`, magic-byte file verification, `crypto.randomBytes` reference codes, `ngrok-skip-browser-warning`, 15s upstream timeout), `/api/health`, security headers in `next.config.ts`, `error.tsx`, `not-found.tsx`, `robots.ts`, `sitemap.ts`, and Server Component `app/page.tsx`.
7. **Master n8n Workflow Export:** `workflows/HIREFLOW_ATS.json` tracks the 32-node intake, dual OCR, Groq LLM evaluation, Google Drive/Sheets integration, and Gmail notification pipeline.

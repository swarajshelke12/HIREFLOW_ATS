# SOP: Candidate Intake Flow & Validation Engine

## 1. Objective
Provide a fast, distraction-free, production-hardened public application form for candidates applying to open roles.

## 2. Invariants & Rules
- **Name:** Required legal candidate name (1–200 characters).
- **Phone:** Localized digit length matching selected country (`+91` -> 10, `+86` -> 11, etc.).
- **Email:** Standard RFC email validation (max 320 characters).
- **Resume File:** PDF (max 5MB) or Image (JPG/PNG/WebP, max 1MB), verified both client-side and server-side (MIME + magic-byte signature).
- **Simplicity:** Zero backend architecture or internal workflow jargon on public-facing forms.

## 3. Server Proxy & Webhook Dispatch Protocol
- Browser submits `multipart/form-data` (`name`, `countryCode`, `phone`, `email`, `roleTitle`, `resume`) to `POST /api/apply`.
- `app/api/apply/route.ts` enforces per-IP rate limiting (10 req / 5 min), validates fields and magic bytes, generates a cryptographic reference code (`HF-[A-Z0-9]{6}`), and forwards to `N8N_WEBHOOK_URL` (with `NEXT_PUBLIC_N8N_WEBHOOK_URL` fallback and 15s timeout).
- On success: render `ApplicationSuccess` receipt with reference code and reduced-motion-safe confetti burst.

# SOP: HireFlow ATS Design System & Component Guidelines

## 1. Aesthetic POV
Studio-minimal Apple-style light candidate application portal with elevated pure-white surfaces, crisp hairline borders, obsidian CTAs, and high-contrast dark footer.
- **Dial Values:**
  - `DESIGN_VARIANCE: 7` (Asymmetric studio polish, precision ruler rail, floating pill navigation)
  - `MOTION_INTENSITY: 5` (Hardware-accelerated `transform`/`opacity` transitions, spring `layoutId` pills, `prefers-reduced-motion` support)
  - `VISUAL_DENSITY: 3` (Airy, focused studio spacing)
- **Palette:**
  - Canvas: `#f4f4f5` (studio off-white)
  - Card Surface: `#ffffff` with `rgba(17, 17, 17, 0.07)` hairline borders
  - Primary Ink & CTA: `#111111` (obsidian)
  - Footer Surface: `#050505` (high-contrast dark)
- **Typography:**
  - Display: `Plus Jakarta Sans` (`-0.032em` tracking)
  - Body: `Inter`
  - Monospace / Badges / Timestamps: `JetBrains Mono` (`tabular-nums`)

## 2. Active Components
1. **`Navbar` (`components/ui/navbar.tsx`):** Floating frosted-glass pill top bar (`backdrop-blur-xl`, `rounded-full`) with sliding `layoutId` tab switcher (`Apply`, `Roles`, `Process`).
2. **`PrecisionRail` (`components/ui/precision-rail.tsx`):** Architectural `01`–`04` ruler tick rail rendered on `xl+` viewports.
3. **`CandidateForm` (`components/ui/candidate-form.tsx`):** Studio light application form with `01`–`04` numbered step badges, localized 10-country phone input, drag-and-drop resume upload, and Sonner notifications.
4. **`ApplicationSuccess` (`components/ui/application-success.tsx`):** Light confirmation card with safe `<Avatar />`, `tabular-nums` reference code, Sonner copy toast, and reduced-motion-safe confetti.
5. **`RoleDirectory` (`components/ui/role-directory.tsx`):** Open roles directory with sliding `layoutId` department filter pills, plural-safe counts, and break-ui hardened hiring lead cards.
6. **`ProcessTimeline` (`components/ui/process-timeline.tsx`):** Four-stage (`01`–`04`) studio intake SLA cards.
7. **`Avatar` (`components/ui/avatar.tsx`):** `shrink-0` circular avatar with `onError` fallback to grapheme-safe initials (`Intl.Segmenter`).
8. **`DevDataToggle` (`components/ui/dev-data-toggle.tsx`):** Dev-only `?data=demo|worst|empty` segmented fixture switcher.
9. **`GlassmorphismButton` & `GlassmorphismCta`:** Obsidian `#111111` primary CTAs with tactile press feedback.
10. **`SplineScene` & `Spotlight`:** Subtle studio skylight wash and lazy-loaded 3D viewport adapter.

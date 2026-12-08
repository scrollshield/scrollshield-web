# SCROLLSHIELD WEBSITE — CARD UI POLISH & PREMIUM VISUAL REDESIGN REPORT

**Project:** ScrollShield Official Website (`scrollshield-web`)  
**Workspace:** `D:\peerlynk\peerlynk-scrollshield\scrollshield-web`  
**Framework:** Next.js 14.2.35 (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP (`ScrollTrigger`), Lenis  
**Date:** October 16, 2026  
**Final Verdict:** **PASS**

---

## 1. Initial Card-System Audit

Before modifying any source files, a full audit of the website's card components, design tokens, global CSS, and motion stack was conducted across `components/sections/*`, `components/ui/*`, `app/*`, `tailwind.config.ts`, and `styles/globals.css`.

### Key Findings Identified in the Audit
1. **Absence of Reusable Card Surface Tokens (`styles/globals.css`, `tailwind.config.ts`)**:
   - Every section duplicated ad-hoc Tailwind utility combinations (`bg-surface-primary p-5 rounded-2xl border border-surface-border` or `rounded-3xl border border-white/10`) with inconsistent border opacities, radii, and elevation shadows.
   - No shared `.card-surface`, `.card-interactive`, `.card-preview`, `.card-inset`, or `.card-glass-hud` layers existed.
2. **Smooth Scroll Conflict (`styles/globals.css`)**:
   - `html { scroll-behavior: smooth; }` was active in `styles/globals.css` alongside `Lenis` (`SmoothScrollProvider.tsx`), causing native browser smooth-scroll interpolation to fight Lenis RAF updates.
3. **`EndlessFeedStory.tsx` Simulation & Performance Issues**:
   - All 6 horizontally scrolling background cards applied `backdrop-blur-xl` while translating across the viewport alongside the foreground `backdrop-blur-2xl` overlay, creating 7 concurrent GPU blur layers during scroll.
   - In Card 1 (`reels`), the right-side action rail (`right-3 bottom-12`) overlapped with the bottom creator overlay (`bottom-3 left-3 right-12`) on narrow card widths (`w-64`).
   - Card 2 (`autoplay`), Card 4 (`explore`), Card 5 (`notifications`), and Card 6 (`livestream`) used simultaneous `animate-bounce`, `animate-ping`, and `animate-spin` loops that felt frantic rather than controlled.
   - Horizontal scroll travel used a hardcoded `-1100px` translation instead of calculating dynamic track overflow (`scrollWidth - clientWidth`).
   - When `prefers-reduced-motion: reduce` was enabled, `EndlessFeedStory` exited early from `useEffect` without rendering a clean static grid layout for the 6 cards.
4. **Functional & Rendering Bugs in Interactive Cards**:
   - **`PhoneMockup.tsx` (`L18`)**: `const [activeScreen, setActiveScreen] = useState<ScreenState>(initialScreen)` initialized state once and ignored subsequent changes to the `initialScreen` prop, breaking tab selection in `ScreenshotGallery.tsx`.
   - **`ScrollClassificationDemo.tsx` (`L115`)**: Rendered literal raw LaTeX text `$\rightarrow$` in JSX instead of `→`.
   - **`FAQPreview.tsx` (`L63`)**: Hardcoded `"View all 18 Frequently Asked Questions →"` even though `FAQ_DATA.length` is `19`.
5. **Unverified Marketing Claims & Visual Clashes (`StackedGuardianCards.tsx`)**:
   - Contained unverified stat badges (`"90 Min Saved Daily"`, `"2.5x Deep Focus"`, `"100% Calm Rest"`, `"Zero Guilt Loops"`) and cool-toned Tailwind gradients (`from-blue-500/20`, `from-indigo-500/20`) that clashed with ScrollShield's warm obsidian/sage/sand palette.
   - Applied `backdrop-blur-xl` on all 4 stacked cards simultaneously during scroll pinning.
6. **Raw Emojis & Accessibility Gaps**:
   - Raw `🛡️` emojis appeared in `PhoneMockup.tsx`, `FloatingCounterSection.tsx`, and `ScreenshotGallery.tsx`.
   - Interactive selector cards (`PinnedPhoneStory.tsx`, `ScrollClassificationDemo.tsx`, `ScreenshotGallery.tsx`, `FAQPreview.tsx`, `app/faq/page.tsx`) lacked `aria-pressed` / `aria-expanded` attributes and keyboard focus rings (`focus-visible:ring-2`).
   - `MilestoneScrub.tsx` and `PrivacyCollapseSection.tsx` lacked `getPrefersReducedMotion()` guards in their GSAP `useEffect` hooks.

---

## 2. Components and Routes Inspected

### Homepage & Shared Sections Inspected
- `components/sections/HeroSection.tsx`
- `components/sections/TrustStrip.tsx`
- `components/sections/EndlessFeedStory.tsx`
- `components/sections/PinnedPhoneStory.tsx`
- `components/sections/ScrollClassificationDemo.tsx`
- `components/sections/MilestoneScrub.tsx`
- `components/sections/StackedGuardianCards.tsx`
- `components/sections/FloatingCounterSection.tsx`
- `components/sections/WidgetSection.tsx`
- `components/sections/InsightsSection.tsx`
- `components/sections/PrivacyCollapseSection.tsx`
- `components/sections/FeatureGrid.tsx`
- `components/sections/ScreenshotGallery.tsx`
- `components/sections/DownloadChoice.tsx`
- `components/sections/FAQPreview.tsx`
- `components/sections/InstallGuide.tsx`
- `components/sections/FinalCTA.tsx`
- `components/ui/PhoneMockup.tsx`
- `components/ui/Buttons.tsx`

### Routes Inspected
- `/` (`app/page.tsx`)
- `/download` (`app/download/page.tsx`)
- `/verify-download` (`app/verify-download/page.tsx`)
- `/security` (`app/security/page.tsx`)
- `/faq` (`app/faq/page.tsx`)
- `/support` (`app/support/page.tsx`)
- `/about` (`app/about/page.tsx`)
- `/install` (`app/install/page.tsx`)
- `/features` (`app/features/page.tsx`)
- `/how-it-works` (`app/how-it-works/page.tsx`)

---

## 3. Files Changed

| File | Summary of Changes |
| :--- | :--- |
| `tailwind.config.ts` | Added restrained `violet.brand` (`#8B7EC8`) and `electric.brand` (`#689CD2`) secondary accents and layered inset+drop shadow tokens (`card-raised`, `card-surface`, `card-elevated`, `card-hud`). |
| `styles/globals.css` | Removed conflicting `scroll-behavior: smooth` on `html`; added `@layer components` card system (`.card-surface`, `.card-interactive`, `.card-preview`, `.card-inset`, `.card-glass-hud`); added global `@media (prefers-reduced-motion: reduce)` rule; fixed `.active-milestone .milestone-badge` rule. |
| `components/sections/EndlessFeedStory.tsx` | Redesigned all 6 `RealisticCardViewport` cards (`reels`, `autoplay`, `algorithm`, `explore`, `notifications`, `livestream`), upgraded the foreground `.card-glass-hud` overlay with `/brand/scrollshield-icon-64.png`, removed redundant background card `backdrop-blur`, implemented dynamic horizontal scroll distance calculation, and added a static responsive grid fallback when `prefers-reduced-motion` is active. |
| `components/ui/PhoneMockup.tsx` | Added `useEffect` syncing `activeScreen` with `initialScreen`, replaced raw `🛡️` emojis with real brand assets/Lucide icons, upgraded the simulated feed in the `counter` screen, and added `aria-pressed` to screen switcher tabs. |
| `components/sections/TrustStrip.tsx` | Upgraded the 5 trust items into structured `.card-surface` micro-cards with responsive grid layout (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-5`). |
| `components/sections/PinnedPhoneStory.tsx` | Converted story step cards into accessible `<button>` elements (`aria-pressed`, `focus-visible:ring-2`), added `Step 01`–`Step 05` badges, and reduced mobile vertical spacing (`space-y-5 lg:space-y-24`). |
| `components/sections/ScrollClassificationDemo.tsx` | Fixed raw `$\rightarrow$` LaTeX bug (`→`), added `aria-pressed` and event telemetry tags (`TYPE_VIEW_SCROLLED`) to gesture cards, and upgraded the right-side outcome panel to `.card-preview` + `.card-inset` with real `/brand/scrollshield-icon-32.png` and `/brand/scrollshield-icon-64.png` assets. |
| `components/sections/MilestoneScrub.tsx` | Fixed vertical progress line z-index overlap behind milestone badges (`z-0` line behind opaque `z-20 bg-bg-secondary` badge backing), added `getPrefersReducedMotion()` guard, and applied `.card-interactive` to milestone cards. |
| `components/sections/StackedGuardianCards.tsx` | Replaced unverified stat claims with truthful focus profile badges (`Focus Profile • Study`, etc.), harmonized warm surface gradients, removed stacked `backdrop-blur-xl`, and added an illustrative `.card-inset` check-in prompt preview on each card. |
| `components/sections/FeatureGrid.tsx` | Upgraded all 12 capability cards to `.card-interactive` with top specular highlight, `01`–`12` index markers, and refined icon containers. |
| `components/sections/FloatingCounterSection.tsx` | Upgraded feature rows into `.card-surface` cards with scope tags (`Optional Toggle`, `App-Scoped`, `Low Friction`) and removed raw `🛡️` emoji. |
| `components/sections/WidgetSection.tsx` | Upgraded feature cards to `.card-surface` with illustrative metric pills (`42 today`, `18m 40s`, `Active`). |
| `components/sections/InsightsSection.tsx` | Upgraded analytics feature cards to `.card-interactive` with scope pills (`7D / 30D Window`, `App Distribution`, `Session Log`, `24H Cadence`). |
| `components/sections/PrivacyCollapseSection.tsx` | Added `getPrefersReducedMotion()` guard for the GSAP SVG shield draw animation and upgraded left/right cards to `.card-surface`, `.card-preview`, and `.card-inset`. |
| `components/sections/ScreenshotGallery.tsx` | Added Lucide icons, `01`–`05` step indicators, `aria-pressed`, keyboard focus rings, and `.card-surface` styling to screen selector buttons; removed raw `🛡️` emoji. |
| `components/sections/FAQPreview.tsx` | Fixed hardcoded `18` to dynamic `{FAQ_DATA.length}` (`19`), added `aria-expanded={isOpen}`, and applied `.card-surface` styling. |
| `components/sections/InstallGuide.tsx` | Upgraded the 6 APK sideloading step cards to `.card-interactive` (`Step 01`–`Step 06`) and `.card-inset` for the Play Protect note. |
| `components/sections/DownloadChoice.tsx` | Applied `.card-preview` and `.card-inset` while preserving all Phase 1 release metadata (`SCROLLSHIELD_RELEASE`, `PLAY_STORE`). |
| `app/download/page.tsx` | Applied `.card-preview` and `.card-inset` to the download and verification cards while preserving all Phase 1 release metadata. |
| `app/security/page.tsx` | Applied `.card-preview` and `.card-inset` to the security and Google Play status cards while preserving all Phase 1 release metadata. |
| `app/about/page.tsx` | Applied `.card-preview` and `.card-inset` to the mission and Android availability cards. |
| `app/faq/page.tsx` | Added `aria-pressed` to category filter pills, `aria-expanded` to accordion triggers, and `.card-surface` styling. |
| `app/support/page.tsx` | Upgraded troubleshooting cards to `.card-interactive` and the support contact card to `.card-preview`. |

---

## 4. Design-System Improvements

A cohesive 5-tier card surface system was established in `styles/globals.css` (`@layer components`) and backed by layered shadow and accent tokens in `tailwind.config.ts`:

1. **`.card-surface`**:
   - Primary dark obsidian glass surface (`bg-surface-primary/90`, `rounded-2xl`, `border-white/[0.08]`, `shadow-card-surface` with `inset 0 1px 0 rgba(255, 255, 255, 0.06)`).
2. **`.card-interactive`**:
   - Builds on `.card-surface` with restrained hover elevation (`hover:-translate-y-0.5`, `hover:border-sage/35`, `hover:bg-surface-raised/90`, `hover:shadow-card-elevated`) and keyboard focus ring (`focus-visible:ring-2 focus-visible:ring-sage`).
3. **`.card-preview`**:
   - Elevated showcase container (`rounded-3xl`, subtle vertical surface gradient from `rgba(34, 31, 23, 0.95)` to `rgba(23, 22, 17, 0.95)`, `border-white/[0.09]`, `shadow-card-elevated`) for device mockups, telemetry panels, and primary release hubs.
4. **`.card-inset`**:
   - Recessed inner well (`rounded-xl`, `bg-bg-primary/80`, `border-white/[0.06]`, inner top shadow) for code blocks, SHA-256 digests, and nested telemetry readouts.
5. **`.card-glass-hud`**:
   - High-contrast foreground glass HUD (`rounded-[28px]`, `bg-[#12110D]/92`, `backdrop-blur-xl`, `border-white/[0.12]`, `shadow-card-hud`) with a subtle radial sage/sand atmospheric highlight so foreground typography stays crisp over moving background cards.

---

## 5. Before / After Description for Major Card Types

| Card Type / Section | Before | After |
| :--- | :--- | :--- |
| **Trust Strip (`TrustStrip.tsx`)** | Plain flex inline items separated by wrap gaps; no card boundaries or hierarchy. | 5 structured `.card-surface` micro-cards in a responsive `1 → 2 → 5` column grid with bordered icon wells. |
| **Endless Feed Story (`EndlessFeedStory.tsx`)** | 6 background cards had heavy `backdrop-blur-xl`, overlapping action rails in `reels`, frantic simultaneous CSS ping/bounce/spin animations, and a hardcoded `-1100px` scroll distance. | Art-directed interface previews with single-layer HUD blur, non-overlapping action rails, labeled `0m–30m` chart axes, explicit `"Illustrative"` / `"Simulated Feed Pattern"` labels, dynamic track width calculation, and a static reduced-motion grid fallback. |
| **Pinned Phone Story (`PinnedPhoneStory.tsx`)** | Non-semantic `<div>` cards with `space-y-32` even on mobile screens; no keyboard support. | Accessible `<button>` step cards with `Step 01`–`Step 05` pills, `aria-pressed`, keyboard focus rings, and compact mobile spacing (`space-y-5 lg:space-y-24`). |
| **Gesture Classification Demo (`ScrollClassificationDemo.tsx`)** | Displayed literal `$\rightarrow$` in JSX; right panel was a flat box with generic Lucide icons. | Fixed `→` arrow; added `TYPE_VIEW_SCROLLED` event badges; upgraded right panel to `.card-preview` + `.card-inset` with real `/brand/scrollshield-icon-64.png` brand assets. |
| **Milestone Scrub (`MilestoneScrub.tsx`)** | Vertical progress line drew directly over semi-transparent milestone number badges; no reduced-motion guard. | Progress line placed at `z-0` behind opaque `z-20 bg-bg-secondary` badge backing; added `getPrefersReducedMotion()` guard; upgraded milestone cards to `.card-interactive`. |
| **Guardian Profiles (`StackedGuardianCards.tsx`)** | Included unverified stat claims (`"90 Min Saved Daily"`, `"2.5x Deep Focus"`), cool blue/indigo gradients, and 4 stacked `backdrop-blur-xl` layers. | Truthful profile badges (`"Focus Profile • Study"`, etc.), warm obsidian/sage/sand gradients, zero redundant blur layers, and an illustrative check-in prompt preview inside each card. |
| **Product Surface Gallery (`ScreenshotGallery.tsx` & `PhoneMockup.tsx`)** | Clicking tabs in `ScreenshotGallery` did not change the `PhoneMockup` screen due to missing `useEffect`; contained raw `🛡️` emojis. | Fixed `PhoneMockup` `useEffect([initialScreen])` sync; replaced `🛡️` emojis with real brand icon and Lucide icons; upgraded selector tabs with icons and `01`–`05` badges. |
| **FAQ Preview & Page (`FAQPreview.tsx`, `app/faq/page.tsx`)** | Hardcoded `"View all 18 Frequently Asked Questions"` (actual count: `19`); lacked `aria-expanded`. | Dynamically renders `{FAQ_DATA.length}` (`19`); added `aria-expanded` and `.card-surface` styling. |

---

## 6. `EndlessFeedStory` Improvements (Phases 4 & 5 Detail)

1. **6 Distinct Simulated Interface Cards (`RealisticCardViewport`)**:
   - **Card 1 (`reels` — Shorts / Reels)**: Top status bar (`LIVE REEL`, `0:14 / 0:15`), non-overlapping right-side engagement rail (`48.2K`, `1.4K`, `Share`), bottom creator handle (`@daily_clips`), and `"Looping clip #47"` indicator.
   - **Card 2 (`autoplay` — Up Next Queue)**: Circular SVG progress ring (`2s`), `"Playing in 2s • Cancel"` pill, active clip progress bar, and queued thumbnail row (`Up Next: Clip #48`).
   - **Card 3 (`algorithm` — Retention Curve)**: Labeled `0m`, `15m`, `30m` time axis, SVG area + line curve with highlighted retention peak (`Peak`), and `"Illustrative"` tag.
   - **Card 4 (`explore` — Discovery Matrix)**: 3×2 mosaic tile grid with view count pill (`124K`) and `"For You • Trending"` footer bar.
   - **Card 5 (`notifications` — Engagement Triggers)**: Structured notification stack (`New Reel from @creator`, `Trending in your area`) with subtle status indicator and `"Simulated"` label.
   - **Card 6 (`livestream` — Live Stream)**: Video stage with `LIVE` indicator, `14.8K` viewer count, and structured 2-line chat ticker.
2. **Foreground Glass HUD Overlay**:
   - Uses `.card-glass-hud` with real `/brand/scrollshield-icon-64.png`, `"Active Scroll Interception"` badge, crisp display typography (`THE FEED DOESN’T KNOW WHEN YOU’VE HAD ENOUGH.` / `SO WE ADD A STOPPING POINT.`), and a 3-column telemetry footer (`Detection: Local Gestures`, `Trigger: Milestone 25`, `Privacy: 100% On-Device`).

---

## 7. Responsive and Accessibility Checks

- **Responsive Viewports (`360px` to `1440px`)**:
  - `EndlessFeedStory` dynamically computes `maxTranslate = Math.max(0, track.scrollWidth - parentWidth + 48)` on scroll/resize so cards never under-scroll or clip on mobile (`360px`–`430px`), tablet (`768px`), or desktop (`1280px`–`1440px`).
  - `TrustStrip` adapts from `grid-cols-1` on small phones to `sm:grid-cols-2` and `lg:grid-cols-5`.
  - `PinnedPhoneStory` uses compact `space-y-5` on mobile/tablet and `lg:space-y-24` only when side-by-side sticky pinning is active.
- **Keyboard & Screen Reader Accessibility**:
  - Interactive card selectors in `PinnedPhoneStory`, `ScrollClassificationDemo`, `ScreenshotGallery`, `PhoneMockup`, and `app/faq/page.tsx` use native `<button type="button">` elements with `aria-pressed` and visible `focus-visible:ring-2 focus-visible:ring-sage` outlines.
  - Accordion triggers in `FAQPreview.tsx` and `app/faq/page.tsx` expose `aria-expanded={isOpen}`.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**:
  - Global CSS rule in `styles/globals.css` disables infinite CSS animations and shortens transitions when `prefers-reduced-motion: reduce` is active.
  - `EndlessFeedStory`, `MilestoneScrub`, and `PrivacyCollapseSection` check `getPrefersReducedMotion()` and render complete static layouts without pinning or scroll-hijacking.

---

## 8. Motion and Performance Considerations

- **Single-Layer Blur Discipline**: Removed `backdrop-blur-xl` from the 6 moving background cards in `EndlessFeedStory.tsx` and the 4 stacked cards in `StackedGuardianCards.tsx`, keeping `backdrop-blur-xl` exclusively on the single foreground `.card-glass-hud` overlay and navbar.
- **Lenis + GSAP Harmony**: Removed `html { scroll-behavior: smooth; }` from `styles/globals.css` so native smooth-scrolling no longer conflicts with Lenis RAF updates.
- **GPU-Friendly Properties**: All scroll-driven animations in `EndlessFeedStory`, `MilestoneScrub`, and `StackedGuardianCards` animate only `transform` (`x`, `y`, `scale`) and `opacity`.

---

## 9. Commands Executed and Actual Results

### 1. TypeScript Typecheck & Production Build (`npm run typecheck && npm run build`)
- **Exit Code:** `0`
- **Result:** All 35 static and dynamic routes compiled and passed type validation with zero errors.
  - `/` (`21.6 kB`, First Load JS `213 kB`)
  - `/download` (`3.82 kB`, First Load JS `105 kB`)
  - `/download/latest` (Dynamic Route Handler `ƒ`)
  - `/verify-download` (`3.82 kB`, First Load JS `105 kB`)
  - `/security` (`188 B`, First Load JS `101 kB`)
  - `/faq` (`5.86 kB`, First Load JS `93.2 kB`)
  - `/support` (`4.19 kB`, First Load JS `91.5 kB`)
  - `/about` (`3.81 kB`, First Load JS `96.3 kB`)

### 2. Local Production Server Verification (`npx next start -p 3199`)
- `GET /` → `200 OK` (`268,568 bytes`), verified presence of `card-glass-hud`, `THE FEED DOESN’T KNOW`, and `A STOPPING POINT.`.
- `HEAD /download/latest` → `307 Temporary Redirect` to `/downloads/ScrollShield-v1.0.0.apk`.
- `GET /download`, `GET /security`, `GET /faq`, `GET /support`, `GET /about` → All returned `200 OK`.

---

## 10. Remaining UI Issues

- None blocking. Unused legacy section components (`ProblemSection.tsx`, `HowItWorks.tsx`, `ScrollDemo.tsx`, `MilestoneTimeline.tsx`, `AgeAwareGuardian.tsx`, `PrivacySection.tsx`) remain untouched in `components/sections/` as non-imported files and do not affect bundle size or runtime rendering.

---

## 11. Final Verdict

**PASS** — The ScrollShield card design system, `EndlessFeedStory` simulated product cards and foreground Glass HUD, homepage sections, and secondary route cards have been upgraded, verified for responsiveness and accessibility, and validated via `npm run typecheck`, `npm run build`, and local production server testing while preserving all Phase 1 release metadata and functionality.

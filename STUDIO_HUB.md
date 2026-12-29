# NakshYard Studio — Studio Hub Documentation (`STUDIO_HUB.md`)

> Pure static hub & compliance site for **NakshYard Studio** (`nakshyard`). Zero build step, zero cookies, zero external trackers, zero third-party CDNs.

---

## 1. Studio Identity

| Field | Value |
| --- | --- |
| **Studio Name** | NakshYard Studio |
| **Handle / Org** | `nakshyard` |
| **Primary Email** | `nakshyard.studio@gmail.com` |
| **Source Repository** | `https://github.com/nakshyard/studio-site` |
| **Primary Hosting (Cloudflare Pages)** | `https://nakshyard.pages.dev` |
| **Mirror Hosting (Render Static Site)** | `https://nakshyard.onrender.com` |
| **GitHub** | `https://github.com/nakshyard` |
| **X (Twitter)** | `https://x.com/nakshyard` |
| **Instagram** | `https://instagram.com/nakshyard` |
| **Studio Motive** | *"Independent, privacy-first software built for everyday clarity—on-device first, fast offline, zero tracking, revenue-funded."* |

---

## 2. Design System Tokens (Daylight Drafting Blueprint)

Intentionally distinct from **MindMySpends**' Dark Aero Glass cockpit UI (`#0b1118`). Every public page uses self-contained system font stacks and CSS custom properties defined in `assets/styles.css`.

| Token | CSS Variable | Value | Usage |
| --- | --- | --- | --- |
| **Ground** | `--bg` | `#F3EFE6` | Warm drafting paper background |
| **Inset Concrete** | `--surface` | `#E6E0D3` | Inset rails, spec panels, footer, table headers |
| **Soft Surface** | `--surface-soft` | `#EDE8DC` | Subtle note bars & inset callouts |
| **Primary Ink** | `--ink` | `#171614` | Headings, primary copy, registration borders |
| **Hairline Divider** | `--line` | `rgba(23, 22, 20, 0.14)` | Grid ticks, table lines, column hairlines |
| **Strong Hairline** | `--line-strong` | `rgba(23, 22, 20, 0.28)` | Sheet borders, buttons, sticky header rule |
| **Primary Accent** | `--accent` | `#1D4ED8` | Drafting cobalt — links, primary CTAs, focus rings, active bay |
| **Status Accent** | `--amber` | `#B45309` | Signal amber — status tags only (`V1 FROZEN`, `PROTOTYPE`, `IN THE YARD`, `PACKAGING SOON`) |

### Layout & Accessibility Principles
- **Numbered Yard-Bay layout (`BAY 00–04`):** Original horizontal spec-track architecture with ruler ticks, crosshair corner registration marks (`+`), and a wide-viewport side coordinate rail.
- **Scroll-linked parallax:** Progressive CSS `animation-timeline: scroll()` on the top progress hairline, hero blueprint grid drift, and `NY-00` watermark; collapses cleanly under `prefers-reduced-motion: reduce`.
- **Responsive floor:** Tested down to `360px` mobile width with zero horizontal overflow (excluding intentionally scrollable data tables).
- **Keyboard & Print:** `:focus-visible` cobalt rings, skip-to-content link, Escape-closable mobile menu, and `@media print` rules for clean legal/support printouts.
- **Zero external requests:** System sans + monospace (`tabular-nums`) stacks only; inline SVG brand marks; local `assets/favicon.svg`; vanilla progressive JS (`assets/app.js`) with zero cookies or storage.

---

## 3. Page Map

| Path | File | Purpose |
| --- | --- | --- |
| `/` | `index.html` | Studio Hub — `BAY 00` hero & craft principles, `BAY 01` MindMySpends, `BAY 02` StudyDesk SaaS, `BAY 03` Open Slot, `BAY 04` contact & compliance dispatch |
| `/mindmyspends/` | `mindmyspends/index.html` | MindMySpends Product Handoff Sheet, download/access slots, SafeRoom invite note, honest tier table |
| `/support.html` | `support.html` | Direct email support, FAQ (backups, device moves, local/server deletion), Google Play–ready data deletion instructions |
| `/legal/privacy.html` | `legal/privacy.html` | Plain-English Privacy Policy (Razorpay & Google Play ready) |
| `/legal/terms.html` | `legal/terms.html` | Plain-English Terms of Use |
| `/legal/refunds.html` | `legal/refunds.html` | Digital Tier Pass Refund & Cancellation Policy (Razorpay) |
| `/404.html` | `404.html` | Blueprint 404 fallback linking back to `/` |
| `/_redirects` | `_redirects` | Convenience short-path redirects for Cloudflare Pages (`/support`, `/privacy`, `/terms`, `/refunds`, `/legal`) |
| `/robots.txt` | `robots.txt` | Static crawl rules |
| `/assets/*` | `styles.css`, `app.js`, `favicon.svg` | Shared styles, progressive enhancement script, local vector favicon |

---

## 4. Zero-Investment Hosting Setup

Both platforms deploy directly from `github.com/nakshyard/studio-site` with **zero build step** on the free tier.

### Cloudflare Pages (`nakshyard.pages.dev`)
1. Connect GitHub repository `nakshyard/studio-site`.
2. **Production branch:** `main`
3. **Framework preset:** `None`
4. **Build command:** *(leave empty)*
5. **Build output directory:** `.`
6. `_redirects` and `404.html` are automatically picked up at the root.

### Render Static Site (`nakshyard.onrender.com`)
1. Create a new **Static Site** connected to `nakshyard/studio-site`.
2. **Branch:** `main`
3. **Build Command:** *(leave empty)*
4. **Publish Directory:** `.`
5. Optional: configure matching redirect rules in the Render dashboard (`/support` → `/support.html`, `/privacy` → `/legal/privacy.html`, `/terms` → `/legal/terms.html`, `/refunds` → `/legal/refunds.html`) since `_redirects` is Cloudflare Pages–native.

### Verification Before Push
- All internal links resolve cleanly to local files.
- No `ClearSpend` or internal milestone labels on any public HTML page.
- Zero external font, script, tracker, or image CDN calls.

---

## 5. Pending Items & Follow-Ups

- [ ] **Production Web App / SafeRoom Companion URL swap:** Update the placeholder anchor in `mindmyspends/index.html` (marked with `<!-- SWAP: ... -->`) once the live web deployment URL is ready.
- [ ] **Firebase project provisioning retry:** Provision `nakshyard-mindmyspends` (Auth + encrypted SafeRoom backend).
- [ ] **YouTube channel provisioning retry:** Reserve and verify `@nakshyard` handle.
- [ ] **Custom domain (`nakshyard.com`):** Acquire and attach to Cloudflare Pages (+ mirror redirects as needed) after first revenue.
- [ ] **Packaging Part 2:** Publish Android (`.apk` direct, then `.aab` on Google Play) and Windows (`.exe` / `.msi`) download links when builds are signed.

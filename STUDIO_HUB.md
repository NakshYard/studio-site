# NakshYard Studio — Studio Hub Documentation (`STUDIO_HUB.md`)

> Pure static hub, product showcase, and compliance site for **NakshYard Studio** (`nakshyard`). Zero build step, zero secrets or API keys in the repo, and no ad or analytics trackers.

---

## 1. Studio Identity & Public Infrastructure

| Field | Value |
| --- | --- |
| **Studio Name** | NakshYard Studio |
| **Handle / Org** | `nakshyard` |
| **Primary Email** | `nakshyard.studio@gmail.com` |
| **Source Repository** | `https://github.com/nakshyard/studio-site` |
| **Primary Hosting (Cloudflare Pages)** | `https://nakshyard.pages.dev` |
| **Mirror Hosting (Render Static Site)** | `https://nakshyard.onrender.com` |
| **GitHub** | `https://github.com/nakshyard` |
| **YouTube** | `https://www.youtube.com/@nakshyard` |
| **X (Twitter)** | `https://x.com/nakshyard` |
| **Instagram** | `https://www.instagram.com/nakshyard.studio/` |
| **Firebase Project ID (placeholder ref only)** | `nakshyard-mindmyspends` *(no API keys, client secrets, or service credentials stored in this repo)* |

---

## 2. Visual System (Dual Theme)

### Studio Hub & Legal/Support Pages (`assets/styles.css`) — Daylight Drafting Blueprint
| Token | CSS Variable | Value | Usage |
| --- | --- | --- | --- |
| **Ground** | `--bg` | `#F3EFE6` | Warm drafting paper background |
| **Inset Concrete** | `--surface` | `#E6E0D3` | Inset rails, spec panels, footer, table headers |
| **Soft Surface** | `--surface-soft` | `#EDE8DC` | Template boxes, dispatch strip, subtle notes |
| **Primary Ink** | `--ink` | `#171614` | Headings, primary copy, registration borders |
| **Hairline Divider** | `--line` | `rgba(23, 22, 20, 0.14)` | Grid ticks, table lines, column hairlines |
| **Strong Hairline** | `--line-strong` | `rgba(23, 22, 20, 0.28)` | Sheet borders, buttons, sticky header rule |
| **Primary Accent** | `--accent` | `#1D4ED8` | Drafting cobalt — links, CTAs, focus rings, live/feedback status tags |
| **Status Accent** | `--amber` | `#B45309` | Signal amber — `In Active Build` status tags |

### MindMySpends Microsite (`assets/mindmyspends.css`) — Dark Aero Glass
- Matches the in-app **MindMySpends** cockpit UI (`#0b1118` deep midnight slate ground, frosted glass surfaces `rgba(17, 27, 39, 0.64)` with `backdrop-filter: blur(22px)`, subtle ambient cyan/indigo/emerald blooms, `#38bdf8` aero accent, `#34d399` live pill, `#fbbf24` coming-soon pill).
- Preserves the **shared top navigation bar and footer** back to the Studio Hub, Feedback Bay, Support, Legal pages, and public studio channels.

### Accessibility & Technical Baseline
- Responsive down to `360px` mobile width; keyboard `:focus-visible` outlines; skip-to-content link; Escape-closable mobile menu; `prefers-reduced-motion: reduce` support; `@media print` reset for clean printing.
- Self-contained system sans + monospace (`tabular-nums`) font stacks; inline SVG marks; local `assets/favicon.svg`; zero external CDN fonts, scripts, or analytics beacons.

---

## 3. Page Map & Bay Taxonomy

| Path | File | Purpose |
| --- | --- | --- |
| `/` | `index.html` | Studio Hub — `BAY 00` hero & craft principles, `BAY 01` (**Available Now**: MindMySpends), `BAY 02` (**In Active Build**: StudyDesk SaaS), `BAY 03` (**Parked Ideas**: Future concepts), `BAY 04` (**Feedback & Requests** with copyable New App Idea & Feature/Improvement templates + studio dispatch links) |
| `/mindmyspends/` | `mindmyspends/index.html` | Dark Aero Glass MindMySpends showcase — highlights, access/download slots, SafeRoom invite note, Scout vs. Upgraded Tier Pass table |
| `/support.html` | `support.html` | Direct email support, FAQ, Google Play–ready Data Deletion Request guide |
| `/legal/privacy.html` | `legal/privacy.html` | Plain-English Privacy Policy (honest cookies & edge security disclosure, local-first storage, encrypted SafeRooms, Razorpay, deletion rights) |
| `/legal/terms.html` | `legal/terms.html` | Plain-English Terms of Use |
| `/legal/refunds.html` | `legal/refunds.html` | Digital Tier Pass Refund & Cancellation Policy (Razorpay) |
| `/404.html` | `404.html` | Blueprint 404 fallback linking back to `/` |
| `/_redirects` | `_redirects` | Cloudflare Pages short-path redirects (`/support`, `/privacy`, `/terms`, `/refunds`, `/legal`) |
| `/robots.txt` | `robots.txt` | Static crawl rules |
| `/assets/*` | `styles.css`, `mindmyspends.css`, `app.js`, `favicon.svg` | Shared Hub CSS, Dark Aero Glass microsite CSS, minimal JS (nav toggle, copy email, copy feedback templates, active bay sync), favicon |

---

## 4. Cookies, Privacy & Security Rules

- **Honest cookies wording:** Do **not** publish blanket "zero cookies forever" claims.
  - Static Hub pages set no ad, marketing, or analytics cookies and load no third-party tracking scripts.
  - Hosting/edge providers (Cloudflare, Render) may set strictly necessary security/technical cookies where applicable.
  - Future connected apps, sign-in sessions, or multi-tenant tools (e.g., SafeRooms Web Companion, StudyDesk SaaS) may use strictly necessary session/auth cookies or local storage, disclosed per product.
- **No secrets in repo:** Never commit Firebase API keys, service account JSONs, OAuth client secrets, Razorpay secret keys, or signing keys to `studio-site`.

---

## 5. Static Hosting Setup (Zero Build Step)

### Cloudflare Pages (`nakshyard.pages.dev`)
- **Repository:** `github.com/nakshyard/studio-site` (`main`)
- **Framework preset:** `None`
- **Build command:** *(empty)*
- **Build output directory:** `.`

### Render Static Site (`nakshyard.onrender.com`)
- **Repository:** `github.com/nakshyard/studio-site` (`main`)
- **Build Command:** *(empty)*
- **Publish Directory:** `.`
- Optional: mirror `/support`, `/privacy`, `/terms`, `/refunds` redirects in the Render dashboard.

---

## 6. Pending Configuration Placeholders

- [ ] **MindMySpends Web App URL:** Replace the `#saferoom-invite-note` placeholder link on the primary Web Companion card in `mindmyspends/index.html` once the live web deployment URL is ready.
- [ ] **Firebase backend (`nakshyard-mindmyspends`):** Keep environment secrets strictly in hosting/runtime config outside this static repo.
- [ ] **Android & Windows downloads:** Publish direct `.apk`, Google Play `.aab`, and Windows `.exe` / `.msi` links once builds are signed and released.
- [ ] **YouTube (`@nakshyard`):** Verify handle/channel URL and keep demo/walkthrough links updated as videos publish.
- [ ] **Custom domain (`nakshyard.com`):** Attach to Cloudflare Pages when ready.

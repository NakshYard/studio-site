# NakshYard Studio — App Registry & Microsite Guide (`APPS_MICROSITE.md`)

> Canonical registry of software shipped, prototyped, and queued under **NakshYard Studio** (`nakshyard`). Keeps public bay specs and download slots honest and synchronized with `index.html` and `/mindmyspends/`.

---

## 1. Bay Registry Overview

| Bay | Product | Status Tag | Platform | Public Sheet |
| --- | --- | --- | --- | --- |
| `BAY 01` | **MindMySpends** | `V1 FROZEN` | Web PWA / Android / Windows | `/mindmyspends/index.html` |
| `BAY 02` | **StudyDesk SaaS** | `PROTOTYPE` | Multi-Tenant Web SaaS | Pending public sheet |
| `BAY 03` | **Open Slot** | `IN THE YARD` | TBD (revenue-funded queue) | — |

---

## 2. BAY 01 — MindMySpends

- **Status:** `V1 FROZEN`
- **Public Microsite:** `/mindmyspends/index.html`
- **In-App Visual Identity:** Dark Aero Glass cockpit UI (`#0b1118`) — deliberately contrasted with the daylight drafting-blueprint Studio Hub.
- **Storage Architecture:** Local Vault (100% on-device, login-free) + End-to-End Encrypted SafeRooms (no server-side plaintext keys).

### Core Feature Highlights
1. **Daily Runway** — Safe-to-spend daily pacing derived from active budgets.
2. **100% On-Device Vault** — Offline-first personal ledger; zero telemetry or ad SDKs.
3. **Encrypted SafeRooms + Dedicated Settlement Ledger** — Shared group rooms kept separate from personal runway math.
4. **Debt Simplifier + P2P UPI Quick Pay** — Minimal-transfer settlement calculation with fast UPI handoff.
5. **Spend Wrapped** — Local periodic spending recaps without uploading private entries.

### Download & Access Slots

| Slot | Current State | Phase / Target | Notes |
| --- | --- | --- | --- |
| **Web App / SafeRoom Companion** | Primary Slot (`Production URL Pending Swap`) | Phase 0 | Installable PWA; also serves as the SafeRoom Web Companion for invite links opened without a native install. Swap `href` at the `<!-- SWAP: ... -->` comment in `mindmyspends/index.html`. |
| **Android** | `Packaging Soon (Part 2)` | Part 2 | Direct signed `.apk` first; Google Play Store `.aab` listing later. |
| **Windows Desktop** | `Packaging Soon (Part 2)` | Part 2 | Desktop installer packaged as `.exe` / `.msi`. |

### Tier Structure
- **Scout (Free):** Login-free on-device vault, Daily Runway, core tracking, local Spend Wrapped, and SafeRooms via optional sign-in.
- **Upgraded Tier Pass:** Optional paid pass processed via **Razorpay**; unlocks cross-device sync and expanded utilities using **signed offline entitlement tokens** (zero manual license key entry).

### Compliance Dependencies
- Privacy Policy: `/legal/privacy.html` (zero tracking, local storage, SafeRoom E2EE, Razorpay note, deletion rights).
- Terms of Use: `/legal/terms.html` (utility disclaimer, local backup responsibility, Tier Pass licensing).
- Refund & Cancellation Policy: `/legal/refunds.html` (7-day goodwill window + duplicate/failed-activation protection via Razorpay).
- Data Deletion Guide (Google Play requirement): `/support.html#data-deletion`.

---

## 3. BAY 02 — StudyDesk SaaS

- **Status:** `PROTOTYPE`
- **Platform:** Multi-Tenant Web SaaS
- **Niche:** Self-study library management
- **Key Prototype Capabilities:**
  - Isolated per-library tenant workspaces
  - Shift-based seat maps
  - Staff role-based access control (RBAC)
  - Dual payment ledgers
- **Public Microsite:** Not yet created (`Public Sheet Pending` badge shown on the Studio Hub). Create `/studydesk/index.html` once ready for public onboarding.

---

## 4. Checklist for Adding Future Bays (`BAY 03+`)

When revenue funds a new project or a prototype graduates to a public sheet:

1. **Assign a Bay Number & Status Tag:**
   - Update `BAY 03` (or append `BAY 05+` and adjust `Active Bays` in the `BAY 00` spec box and `X / Y` coordinate label in `index.html`).
   - Use signal amber (`#B45309`) status tags only (`PROTOTYPE`, `IN THE YARD`, `V1 FROZEN`, `PACKAGING SOON`).
2. **Create the Product Microsite:**
   - Add `/<slug>/index.html` reusing `/assets/styles.css`, `/assets/app.js`, consistent top spec bar, breadcrumb, and footer.
   - Include honest download/access slot states — never ship dead buttons or unverified store badges.
3. **Update Side Rail & Navigation:**
   - Add `<a href="#bay-0X" data-bay-link="bay-0X">BAY 0X</a>` to `.coord-rail` in `index.html`.
   - Link the new bay from the `index.html` horizontal spec track.
4. **Update Compliance Docs (if data, auth, or payments change):**
   - Review `/legal/privacy.html`, `/legal/terms.html`, `/legal/refunds.html`, and `/support.html` before accepting real user data or Razorpay payments.
5. **Update `APPS_MICROSITE.md` & `STUDIO_HUB.md`:**
   - Record the product summary, status, platform slots, and page-map entry.
6. **Run Pre-Upload Verification:**
   - Confirm all internal relative links resolve cleanly.
   - Confirm zero external trackers, fonts CDN calls, or third-party scripts exist.
   - Test mobile width (`360px`), keyboard focus order, `prefers-reduced-motion: reduce`, and print layout for legal pages.

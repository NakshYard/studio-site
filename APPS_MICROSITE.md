# NakshYard Studio — App Registry & Microsite Guide (`APPS_MICROSITE.md`)

> Canonical registry of software shipped, in active build, and parked under **NakshYard Studio** (`nakshyard`). Keeps public bay labels, status badges, and download slots accurate and consistent across `index.html` and `/mindmyspends/`.

---

## 1. Bay Registry Overview

| Bay | Role / Label | Product | Platform | Public Page |
| --- | --- | --- | --- | --- |
| `BAY 01` | **Available Now** | **MindMySpends** | Web PWA / Android / Windows | `/mindmyspends/index.html` *(Dark Aero Glass theme)* |
| `BAY 02` | **In Active Build** | **StudyDesk SaaS** | Multi-Tenant Web App | Feedback via `/index.html#bay-04` |
| `BAY 03` | **Parked Ideas** | **Future concepts** | TBD | Pitch via `/index.html#bay-04` |
| `BAY 04` | **Feedback & Requests** | Direct email + copyable idea/improvement templates | `mailto:nakshyard.studio@gmail.com` | `/index.html#bay-04` |

---

## 2. BAY 01 — MindMySpends (`Available Now`)

- **Public Microsite:** `/mindmyspends/index.html`
- **Visual Theme:** Dark Aero Glass (`assets/mindmyspends.css`, `#0b1118` midnight slate with frosted glass surfaces and `#38bdf8` cyan accent), keeping the shared top navigation and footer linked back to the Studio Hub.
- **Storage & Backend Reference:**
  - Local Vault: 100% on-device, login-free personal ledger.
  - Shared SafeRooms: End-to-end encrypted payloads (no server-side plaintext keys).
  - Firebase Project ID placeholder: `nakshyard-mindmyspends` *(reference only — zero client secrets or API keys committed to this repo)*.

### Core Highlights
1. **Daily Runway** — Safe-to-spend daily pacing from active budgets.
2. **100% On-Device Vault** — Offline-first personal tracking with no ad or analytics trackers.
3. **Encrypted SafeRooms + Dedicated Settlement Ledger** — Group balances separated from personal runway math.
4. **Debt Simplifier + P2P UPI Quick Pay** — Fewer settlement transfers with quick UPI handoff.
5. **Spend Wrapped** — Local periodic recaps without uploading private entries.

### Access & Download Slots

| Slot | Public Status | Notes |
| --- | --- | --- |
| **Web App / SafeRoom Companion** | `Web Companion` (`Web Launch Link Coming Soon`) | Installable PWA and browser entry point for SafeRoom invite links; swap anchor target once the production URL is live. |
| **Android** | `Coming Soon` | Direct signed `.apk` first, followed by Google Play `.aab`. |
| **Windows Desktop** | `Coming Soon` | Desktop installer packaged as `.exe` / `.msi`. |

### Tier Structure
- **Scout (Free):** No login required for personal use; optional sign-in for SafeRooms; core tracking, Daily Runway, local Spend Wrapped.
- **Upgraded Tier Pass:** Optional paid pass via **Razorpay** for cross-device sync and expanded utilities; activated automatically via **signed offline entitlement tokens** (no manual key entry).

### Compliance Pages
- Privacy Policy: `/legal/privacy.html` *(includes honest hosting/edge security & future session cookie disclosures)*
- Terms of Use: `/legal/terms.html`
- Refund & Cancellation Policy: `/legal/refunds.html`
- Data Deletion Guide: `/support.html#data-deletion`

---

## 3. BAY 02 — StudyDesk SaaS (`In Active Build`)

- **Platform:** Multi-Tenant Web App
- **Focus:** Self-study library management
- **Capabilities:**
  - Isolated per-library tenant workspaces
  - Shift-based seat maps
  - Staff role-based access control (RBAC)
  - Dual payment ledgers
- **User Input Channel:** Improvements and workflow requests link straight to **Bay 04 · Feedback & Requests** (`/index.html#bay-04`).
- **Cookie/Session Note:** When StudyDesk SaaS launches publicly, document its strictly necessary workspace authentication/session cookies in `/legal/privacy.html` and on its future microsite page.

---

## 4. BAY 03 — Future Concepts (`Parked Ideas`)

- Holds upcoming everyday utility ideas while **Bay 01** and **Bay 02** have active focus.
- Visitors can pitch concepts using **Template A (New App Idea)** inside **Bay 04** (`/index.html#bay-04`).

---

## 5. BAY 04 — Feedback & Requests

- Direct inbox: `nakshyard.studio@gmail.com`
- Provides two copy-ready email templates (plus pre-filled `mailto:` links):
  1. **Template A — New App Idea** (`Bay 03 Candidate`)
  2. **Template B — Improvement / Feature Request** (`MindMySpends | StudyDesk SaaS`)
- Also houses the public channel links: GitHub (`github.com/nakshyard`), YouTube (`youtube.com/@nakshyard`), X (`x.com/nakshyard`), Instagram (`https://www.instagram.com/nakshyard.studio/`).

---

## 6. Checklist for Promoting or Adding a Bay

1. Update the bay's role label (`Available Now`, `In Active Build`, `Parked Ideas`) and summary counts in `index.html` (`BAY 00` Studio Sheet spec box).
2. Create or update the product microsite (`/<slug>/index.html`) matching the product's visual language while keeping the shared navigation back to the Studio Hub.
3. Keep all copy audience-first — no internal milestone codes, funding notes, or meta UI disclaimers on public HTML pages.
4. Keep zero secrets, API keys, or service credentials in the repository.
5. Update cookie/session disclosures in `/legal/privacy.html` if the product adds authentication or session cookies.
6. Verify every internal link/anchor resolves cleanly before pushing to `github.com/nakshyard/studio-site`.

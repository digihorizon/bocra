# BOCRA Website — Technical Documentation

> This document is intended for developers working on or extending the BOCRA regulatory website.

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Page Reference](#2-page-reference)
3. [Component Reference](#3-component-reference)
4. [Design System](#4-design-system)
5. [Internationalisation (i18n)](#5-internationalisation-i18n)
6. [Accessibility](#6-accessibility)
7. [Performance Optimisations](#7-performance-optimisations)
8. [Known Limitations & Future Work](#8-known-limitations--future-work)

---

## 1. Architecture Overview

The application is built on **Next.js 16** using the **App Router** pattern.

```
Request
  └── app/layout.tsx          (Root layout — wraps every page)
        ├── LanguageProvider  (i18n context — wraps the tree)
        ├── Header            (sticky top nav)
        ├── <Page>            (route-specific content)
        ├── Footer
        └── Chatbot           (floating AI assistant)
```

All pages under `src/app/` are **React Server Components** by default. Pages that require interactivity (state, effects, browser APIs) opt into the client with `"use client"` at the top of the file.

---

## 2. Page Reference

| Route | File | Description |
|---|---|---|
| `/` | `src/app/page.tsx` | Home / Landing page with hero, stats, news, and service shortcuts |
| `/about` | `src/app/about/page.tsx` | Organisation overview, Vision/Mission, Core Values, Strategic Pillars |
| `/services` | `src/app/services/page.tsx` | Overview of all 8 service areas |
| `/licensing` | `src/app/licensing/page.tsx` | Interactive licensing portal with search, filter, and application CTA |
| `/complaints` | `src/app/complaints/page.tsx` | Complaint filing form, case tracking, and FAQ accordion |
| `/domains` | `src/app/domains/page.tsx` | .BW domain search, registration wizard, WHOIS lookup |
| `/cybersecurity` | `src/app/cybersecurity/page.tsx` | bwCIRT hub: incident reporting, threat advisories, resources |
| `/dashboard` | `src/app/dashboard/page.tsx` | Regulatory data dashboard with interactive Recharts |
| `/consultation` | `src/app/consultation/page.tsx` | Active consultations, document viewer, comment submission |
| `/contact` | `src/app/contact/page.tsx` | Contact form, office details, embedded map placeholder |

---

## 3. Component Reference

### `Header` (`src/components/layout.tsx`)

- Sticky navigation bar with BOCRA logo, desktop nav with dropdown for Services, mobile sheet menu.
- Integrates `usePathname()` for active link highlighting.
- Contains the language switcher, dark mode toggle, and accessibility dropdown.
- Triggers `SearchOverlay` on Ctrl+K and dedicated search button.

**Key props/state:**
| State | Type | Purpose |
|---|---|---|
| `scrolled` | `boolean` | Applies glassmorphism class on scroll |
| `mobileOpen` | `boolean` | Controls the mobile Sheet menu |
| `darkMode` | `boolean` | Toggles `dark` class on `<html>` |
| `contrastActive` | `boolean` | Toggles `high-contrast` class on `<html>` |

---

### `Footer` (`src/components/layout.tsx`)

Static footer with four columns: About, Quick Links, Services, and Contact. Uses `useLanguage()` to localise link labels.

---

### `Chatbot` (`src/components/chatbot.tsx`)

Floating chat widget in the bottom-right corner.

- State: open/closed, current messages, typing indicator.
- Accepts user input and matches against a built-in FAQ answer map.
- Supports English and Setswana welcome messages via `useLanguage()`.

---

### `SearchOverlay` (`src/components/search-overlay.tsx`)

Full-screen command palette overlay.

- Opened by `Ctrl+K` keyboard shortcut or the search icon in the header.
- Displays curated quick links by category (Pages, Services).
- Simulated search response for demonstration purposes.

---

### `LanguageProvider` (`src/components/language-provider.tsx`)

React Context that wraps the entire app in `layout.tsx`.

```tsx
const { language, setLanguage, t } = useLanguage();
```

- `language`: `"en"` | `"tn"` (Setswana)
- `setLanguage`: setter to switch language
- `t(key)`: returns the translated string for a given key

All translation keys and their values are defined in the `translations` object inside this file.

---

## 4. Design System

Brand tokens are defined as Tailwind `@theme` extensions in `src/app/globals.css`:

```css
@theme {
  --color-bocra-blue:      #003366;
  --color-bocra-blue-light:#004080;
  --color-bocra-gold:      #D4A843;
  --color-bocra-gold-light:#E6C06A;
  --color-bocra-teal:      #00A89D;
  --color-bocra-navy:      #001a33;
}
```

Use them in Tailwind classes: `bg-bocra-blue`, `text-bocra-gold`, `border-bocra-teal`, etc.

### Animation Utilities

| Class | Effect |
|---|---|
| `animate-fade-in-up` | Slides and fades in from below |
| `animate-fade-in` | Simple opacity fade in |
| `delay-100` — `delay-500` | Staggered animation delay |

---

## 5. Internationalisation (i18n)

All UI strings that need translation are accessed via the `t()` helper from `useLanguage()`. To add a new key:

1. Open `src/components/language-provider.tsx`.
2. Add your key to both `"en"` and `"tn"` entries of the `translations` object.
3. Use `t("your-key")` in any client component.

```ts
// Example
const translations = {
  en: { newFeature: "New Feature" },
  tn: { newFeature: "Ntlha e Ntšha" },
};
```

---

## 6. Accessibility

### High-Contrast Mode
Toggled by adding `.high-contrast` to `<html>`. CSS overrides are defined in `globals.css` under the `.high-contrast` selector.

### Skip Link
A visually-hidden skip link is rendered in `layout.tsx` that becomes visible on focus, allowing keyboard users to jump to `#main-content`.

### ARIA
- Navigation landmark: `<nav role="navigation" aria-label="Main navigation">`
- All icon-only buttons have explicit `aria-label` props.
- All form inputs are associated with `<Label>` via `htmlFor`/`id`.

---

## 7. Performance Optimisations

### Dashboard Tab Switching (Key Fix)

**Problem:** The original dashboard used a `Tabs` component that conditionally rendered (`unmounted`) chart panels on tab switch. Recharts `<ResponsiveContainer>` has a significant initialisation cost, causing a visible delay each time a tab was switched.

**Solution implemented in `src/app/dashboard/page.tsx`:**

1. **Keep-alive panels** — Both chart panels are always in the DOM. CSS `block`/`hidden` classes control visibility instead of React's conditional rendering. Charts are never unmounted.

    ```tsx
    <div className={activeTab === "market" ? "block" : "hidden"}>
      <MarketGrowthChart />
    </div>
    <div className={activeTab === "qos" ? "block" : "hidden"}>
      <QosChart />
    </div>
    ```

2. **`React.memo`** — Each chart sub-component is wrapped in `React.memo`, preventing re-renders unless the data prop changes. Since the mock data is defined outside the component, it is stable across renders.

    ```tsx
    const MarketGrowthChart = memo(function MarketGrowthChart() { ... });
    ```

3. **`isAnimationActive={false}`** — All Recharts series have entry animations disabled. This prevents the chart redrawing animation on every tab switch, which was a secondary source of jank.

    ```tsx
    <Bar isAnimationActive={false} ... />
    <Line isAnimationActive={false} ... />
    ```

4. **Static data outside the component** — Mock data arrays are defined at module scope, not inside the component function, so they are not re-created on every render.

---

## 8. Known Limitations & Future Work

| Area | Current State | Recommended Next Step |
|---|---|---|
| **Data** | Simulated / mock data throughout | Connect to BOCRA API endpoints |
| **Authentication** | None | Implement NextAuth.js for secure user sessions |
| **Forms** | UI-only (no backend submission) | Integrate with Supabase or a custom REST API |
| **Search** | Static curated results | Implement full-text search (e.g. Algolia or Meilisearch) |
| **Chatbot** | Keyword-matching FAQ bot | Replace with an LLM-backed API (e.g. Gemini API) |
| **Domain Registry** | Simulated availability checks | Connect to the actual .BW WHOIS/registry API |
| **Payments** | Not implemented | Integrate a payment gateway for licence fees |
| **Deployment** | Local dev only | Deploy to Vercel with environment variables configured |
| **Testing** | No automated tests | Add Jest + React Testing Library + Playwright E2E |

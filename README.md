# BOCRA — Botswana Communications Regulatory Authority Website

> A modern, accessible, and data-driven regulatory website built for the **BOCRA Website Development Hackathon**.

![BOCRA Brand Colors](https://img.shields.io/badge/Brand-Blue%20%7C%20Gold%20%7C%20Teal-003366)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4)
![Shadcn UI](https://img.shields.io/badge/Shadcn-UI-000000)

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build

# 4. Start the production server
npm start
```

The site will be available at **http://localhost:3000**.

---

## 📁 Project Structure

```
bocra/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Home / Landing page
│   │   ├── about/              # About BOCRA page
│   │   ├── services/           # Services overview page
│   │   ├── licensing/          # Licensing Portal page
│   │   ├── complaints/         # Consumer Complaints page
│   │   ├── domains/            # .BW Domain Registry page
│   │   ├── cybersecurity/      # Cybersecurity Hub (bwCIRT) page
│   │   ├── dashboard/          # Regulatory Data Dashboard page
│   │   ├── consultation/       # Public Consultation page
│   │   ├── contact/            # Contact page
│   │   ├── layout.tsx          # Root layout (Header, Footer, Chatbot)
│   │   └── globals.css         # Global styles & design tokens
│   └── components/
│       ├── layout.tsx          # Header & Footer components
│       ├── chatbot.tsx         # AI Virtual Assistant widget
│       ├── search-overlay.tsx  # Global search overlay (Ctrl+K)
│       ├── language-provider.tsx # English/Setswana i18n context
│       └── ui/                 # Shadcn UI component library
├── public/                     # Static assets
├── DOCS.md                     # Full technical documentation
└── README.md                   # This file
```

---

## ✨ Features

| Feature | Description |
|---|---|
| **10+ Pages** | Home, About, Services, Licensing, Complaints, Domains, Cybersecurity, Dashboard, Consultation, Contact |
| **AI Chatbot** | Virtual assistant with regulatory FAQ and English/Setswana support |
| **Global Search** | Command palette search overlay triggered with `Ctrl+K` |
| **Data Dashboard** | Interactive charts with market share, QoS, and growth data |
| **High-Contrast Mode** | WCAG 2.1 AA accessibility support |
| **Setswana i18n** | Toggleable Setswana language across key UI elements |
| **Dark Mode** | Full dark mode support via Tailwind |
| **Responsive** | Fully optimised for mobile, tablet, and desktop |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS v4 |
| **UI Components** | Shadcn UI + Base UI |
| **Icons** | Lucide React |
| **Charts** | Recharts |
| **State** | React Context API |
| **Forms** | Native HTML5 |

---

## 🎨 Design System

BOCRA brand colours are defined as CSS variables in `src/app/globals.css`:

| Token | Hex | Usage |
|---|---|---|
| `--color-bocra-blue` | `#003366` | Primary actions, headers |
| `--color-bocra-gold` | `#D4A843` | Accents, highlights |
| `--color-bocra-teal` | `#00A89D` | Secondary actions, icons |
| `--color-bocra-navy` | `#001a33` | Dark backgrounds |

---

## ♿ Accessibility

- **WCAG 2.1 AA** compliance target
- Skip-to-main-content link
- All interactive elements have descriptive `aria-label`s
- Keyboard-navigable navigation, menus, and forms
- High-contrast mode toggle in the header accessibility menu

---

## 🌐 Internationalisation

The site supports **English** (default) and **Setswana**, switchable via the language toggle in the header bar. Translations are managed in `src/components/language-provider.tsx`.

---

## 📄 Licence

Built for the **BOCRA Website Development Hackathon**. All regulatory content © Botswana Communications Regulatory Authority.

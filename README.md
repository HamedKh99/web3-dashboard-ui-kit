# Web3 Dashboard UI Kit

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.1-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=for-the-badge&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-latest-FF0055?style=for-the-badge&logo=framer)
![Zustand](https://img.shields.io/badge/Zustand-latest-453F39?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)

**A cyberpunk-inspired Web3 component library with glassmorphic design, fluid animations, and production-ready micro-interactions.**

[Live Demo](#) · [Components](#components) · [Getting Started](#getting-started)

</div>

---

## Visual Showcase

![Dashboard Preview](./public/preview.png)
<!-- PLACE YOUR SCREENSHOT HERE — Run the dev server and capture the full page -->

| Connect Button | Asset Cards | Transaction Modal |
| :---: | :---: | :---: |
| ![Connect Button](./public/screenshots/connect-button.png) | ![Asset Cards](./public/screenshots/asset-cards.png) | ![Transaction Modal](./public/screenshots/transaction-modal.png) |
<!-- PLACE YOUR COMPONENT SCREENSHOTS HERE -->

---

## Features

- **Cyberpunk/Neon Aesthetic** — Deep purples, blues, and neon accents with heavy `backdrop-blur-xl` glassmorphism
- **Three-State Connect Button** — Animated transitions: Disconnected → Connecting → Connected with copy-to-clipboard
- **Glassmorphic Asset Cards** — Dynamic 24h change indicators, glowing hover borders, mini sparkline decorations
- **Slide-to-Confirm Transaction Modal** — Full transaction lifecycle (Pending → Confirming → Confirmed) with drag interaction
- **Zustand-Powered Mock Wallet** — Realistic wallet state management with simulated network delays
- **Fully Typed** — Built with TypeScript and Viem type definitions for Web3 patterns
- **Tailwind CSS v4** — CSS-native configuration with `@theme` blocks, no `tailwind.config.js`

---

## Tech Stack

| Technology | Version | Purpose |
| --- | --- | --- |
| **Next.js** | 16.1+ | Framework (App Router, Server Actions) |
| **React** | 19 | UI library (modern patterns) |
| **Tailwind CSS** | v4.0 | Styling (CSS-native config) |
| **Framer Motion** | Latest | Animations & micro-interactions |
| **Zustand** | Latest | State management (mock wallet) |
| **Viem** | Latest | Web3 type definitions |
| **Lucide React** | Latest | Icon system |

### Fonts

- **Space Grotesk** — Headings & UI (geometric, futuristic)
- **JetBrains Mono** — Addresses, data, code (monospace)

---

## Components

### `<ConnectButton />`

Animated wallet connection button with three distinct visual states:

- **Disconnected** — Purple glow with shimmer border animation
- **Connecting** — Cyan pulse with scanning line effect
- **Connected** — Green status with truncated address, copy button, and disconnect

### `<AssetCard />`

Glassmorphic portfolio card for displaying token holdings:

- Dynamic green/red 24h change badges
- Glowing border on hover (color-matched to trend direction)
- Mini sparkline decoration
- Formatted balance, price, and total value

### `<TransactionModal />`

Full transaction approval flow with slide-to-confirm:

- **Pending** — Transaction details + gas estimate + slide-to-confirm drag interaction
- **Confirming** — Animated spinner + progress bar
- **Confirmed** — Success animation with block number
- **Failed** — Error state with dismiss

---

## Getting Started

### Prerequisites

- **Node.js** 18.17+
- **npm** or **pnpm**

### Installation

```bash
git clone https://github.com/your-username/web3-dashboard-ui-kit.git
cd web3-dashboard-ui-kit
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the showcase gallery.

### Build

```bash
npm run build
npm start
```

---

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Tailwind v4 theme + cyberpunk styles
│   ├── layout.tsx           # Root layout with font configuration
│   └── page.tsx             # Showcase gallery page
├── components/
│   └── web3/
│       ├── ConnectButton.tsx # Three-state wallet connection
│       ├── AssetCard.tsx     # Glassmorphic token card
│       ├── TransactionModal.tsx # Slide-to-confirm transaction
│       └── index.ts         # Barrel exports
└── lib/
    └── store.ts             # Zustand wallet state store
```

---

## Customization

### Theme

All theme tokens are defined in `src/app/globals.css` using Tailwind v4's `@theme` directive:

```css
@theme inline {
  --color-background: #06060e;
  --color-neon-purple: #a855f7;
  --color-neon-cyan: #22d3ee;
  --color-neon-pink: #ec4899;
}
```

### Extending Components

All components read from the Zustand store at `src/lib/store.ts`. To connect to a real wallet provider (e.g., wagmi/RainbowKit), replace the mock `connect()` and `disconnect()` implementations.

---

## License

MIT

---

<div align="center">
  <sub>Built with precision by a Web3 UX specialist. Designed to impress.</sub>
</div>

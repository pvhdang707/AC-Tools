# AC Tools — Web3 Dashboard (Sepolia)

A **React** web app that connects **MetaMask**, interacts with **Ethereum Sepolia** via **Wagmi** and **Viem**, and syncs with a backend through a **REST API** secured with **JWT**. Suitable as portfolio or CV source material.

## Features

- **Wallet connect**: MetaMask (injected connector) on **Sepolia** testnet.
- **Dashboard**: overview after sign-in.
- **Tokens**: token list, mint and token actions (on-chain + API).
- **NFTs**: collection creation, NFT list, mint NFTs.
- **Profile**: view and edit user profile.
- **Auth**: sign-in / sign-up, protected routes (`ProtectedRoute` / `PublicRoute`), JWT in `localStorage`, logout on **401**.

## Tech stack

| Area | Technologies |
|------|----------------|
| UI | React 18, TypeScript, Vite 6 |
| Styling | Tailwind CSS, Radix UI, lucide-react |
| Routing | React Router 7 |
| Web3 | Wagmi 3, Viem 2, MetaMask SDK |
| Data | TanStack Query, TanStack Table |
| Forms / UX | react-hook-form, Sonner / toasts |

## Prerequisites

- **Node.js** v22.11.0 or newer (recommended)

## Environment variables

Create a `.env` file in the project root (Vite convention):

```env
VITE_API_BASE_URL=https://your-api-base-url
```

The base URL must match the backend your frontend calls (auth, tokens, users, etc.).

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) (default Vite port).

## Production build

```bash
npm run build
```

Output directory: **`dist/`** — deploy as a static site.

```bash
npm run preview
```

Preview the production build locally before deploying.

## Other scripts

```bash
npm run lint
```

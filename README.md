# CyberPunks — NFT Minting Website

> Modern NFT minting website built with Next.js 14, Tailwind CSS, wagmi, and RainbowKit.

## Features

- 🌐 **Multi-chain support** — Ethereum, Base, Polygon, Sepolia
- 🔗 **Wallet connection** — MetaMask, WalletConnect, 100+ wallets via RainbowKit
- 🎨 **Modern UI** — Glassmorphism, neon glow effects, smooth animations
- 📱 **Fully responsive** — Mobile-first design
- ⚡ **Fast performance** — Next.js 14 App Router, optimized builds
- 🔍 **SEO optimized** — Open Graph, Twitter cards, meta tags
- 🎭 **Smooth animations** — Framer Motion
- 💎 **Mint functionality** — Real ethers.js mint with transaction states

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3.4
- **Web3:** wagmi + viem + RainbowKit
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Pages

- `/` — Landing page with Hero, Mint, Collection, Roadmap, About, Team, FAQ
- `/mint` — Dedicated mint page
- `/collection` — NFT gallery
- `/roadmap` — Project timeline
- `/about` — Project story and utilities
- `/team` — Team members
- `/faq` — Frequently asked questions

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
NEXT_PUBLIC_CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000
```

Get WalletConnect Project ID: https://cloud.walletconnect.com

## Smart Contract

Update `NEXT_PUBLIC_CONTRACT_ADDRESS` with your deployed NFT contract address.

The mint function expects:
- `quantity` (uint256)
- `value` (ETH amount = price × quantity)

## Deploy to Vercel

```bash
# Push to GitHub
git push origin main

# Deploy to Vercel
# https://vercel.com/new → Select repository → Deploy
```

## Customization

### Update NFT Collection Info

Edit `lib/constants.ts`:
- `SITE_CONFIG` — name, description, social links
- `MINT_CONFIG` — price, max supply, current supply
- `NFTS` — collection preview items
- `ROADMAP` — timeline items
- `TEAM` — team members
- `FAQ` — questions and answers

### Update Styling

Edit `tailwind.config.js`:
- Colors: `neon-blue`, `neon-purple`, `brand`, `accent`
- Animations: `float`, `glow`, `pulse-slow`
- Shadows: `glow`, `glow-lg`, `neon-blue`, `neon-purple`

## License

MIT

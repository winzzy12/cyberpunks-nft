# CyberPunks — NFT Minting Website

> Modern NFT minting website built with Next.js 14, Tailwind CSS, wagmi, and RainbowKit.

## Features

- 🔗 **Wallet Connection** — MetaMask, WalletConnect, 100+ wallets via RainbowKit
- 🌐 **Multi-chain** — Ethereum, Base, Polygon, Sepolia
- 💎 **NFT Minting** — Real ethers.js integration with transaction states
- 📊 **Live Stats** — Total supply, remaining, price updates from contract
- ⚡ **Smooth UX** — Loading spinners, success/error notifications, network switching
- 🎨 **Premium UI** — Glassmorphism, neon glow, smooth animations
- 📱 **Fully Responsive** — Mobile-first design
- 🔍 **SEO Optimized** — Open Graph, Twitter cards, meta tags

## Wallet Connection UI

### Navbar
- **Desktop**: Gradient connect button + wallet status badge + network badge
- **Mobile**: Full wallet info panel in slide-out menu

### Mint Page
- **Wallet Status Card**: Shows connection state, address, network
- **Network Badge**: Green for supported, red for unsupported
- **Switch Button**: One-click network switching
- **Error Handling**: Clear error messages for failed transactions

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3.4
- **Web3:** wagmi + viem + RainbowKit + ethers.js
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Pages

- `/` — Landing page with Hero, Mint, Collection, Roadmap, About, Team, FAQ
- `/mint` — Dedicated mint page with wallet connection UI
- `/collection` — NFT gallery with rarity badges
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

# TipChain — Solana Tip Jar for Creators

A decentralized creator tipping platform built on Solana. Connect your wallet, create a public profile, and receive direct SOL tips from fans.

## Features

- **Wallet-native auth** — Phantom & Solflare via Solana Wallet Adapter
- **SOL tip system** — Direct on-chain transfers on Solana Devnet
- **Creator profiles** — Public pages with shareable URLs
- **QR code tipping** — Mobile-friendly quick-tip option
- **Dashboard** — Track earnings, supporters, and transaction history
- **Leaderboard** — Top creators ranked by SOL earned
- **Solana Explorer links** — Every transaction verifiable on-chain

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 (App Router) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Blockchain | Solana Web3.js + Wallet Adapter |
| Backend | Supabase (PostgreSQL) |
| Deployment | Vercel |

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/yourusername/tipchain
cd tipchain
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to the SQL Editor and run the contents of `supabase-schema.sql`
3. Copy your project URL and anon key

### 3. Configure environment

```bash
cp .env.example .env.local
# Fill in your Supabase credentials
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Solana Setup

The app runs on **Devnet** by default. To get test SOL:

```bash
solana airdrop 2 YOUR_WALLET_ADDRESS --url devnet
```

Or use the [Solana Devnet Faucet](https://faucet.solana.com).

## Deployment

```bash
vercel --prod
```

Set environment variables in your Vercel project settings.

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── dashboard/            # Creator dashboard
│   ├── creator/[username]/   # Public creator profile
│   ├── explore/              # Discover creators
│   ├── leaderboard/          # Top creators
│   └── settings/             # Edit profile
├── components/
│   ├── Navbar.tsx
│   ├── TipModal.tsx          # SOL tip flow
│   ├── QRTipCard.tsx         # QR code generator
│   └── CreatorCard.tsx
├── lib/
│   ├── solana.ts             # Web3.js helpers
│   └── supabase.ts           # DB client + types
└── providers/
    └── WalletProvider.tsx    # Solana wallet context
```

## Hackathon Notes

- All transactions are on **Solana Devnet** — safe for demos, no real SOL needed
- Mock creator data is shown when Supabase is not configured
- Every tip generates a real Solana transaction with a verifiable signature
- Transaction fees ~$0.00025 USD

## License

MIT

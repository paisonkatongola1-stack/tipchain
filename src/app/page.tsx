'use client'

import Link from 'next/link'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { useWallet } from '@solana/wallet-adapter-react'
import Navbar from '@/components/Navbar'
import { Zap, Shield, Globe, TrendingUp, ArrowRight, Star } from 'lucide-react'

const FEATURES = [
  {
    icon: Zap,
    title: 'Instant SOL Tips',
    desc: 'Send SOL directly to creators in seconds. No middlemen, no fees beyond Solana\'s near-zero transaction costs.',
    color: 'text-yellow-400',
  },
  {
    icon: Shield,
    title: 'Wallet-Native Auth',
    desc: 'Connect with Phantom or Solflare. Your wallet is your identity — no passwords, no accounts.',
    color: 'text-purple-400',
  },
  {
    icon: Globe,
    title: 'On-Chain Transparency',
    desc: 'Every tip is a real Solana transaction. Verify any payment with a click on Solana Explorer.',
    color: 'text-green-400',
  },
  {
    icon: TrendingUp,
    title: 'Creator Dashboard',
    desc: 'Track earnings, view supporters, and share your profile link. Built for creators who mean business.',
    color: 'text-blue-400',
  },
]

const MOCK_CREATORS = [
  { username: 'cryptopaison', earned: '142.5', emoji: '🎨' },
  { username: 'soldev', earned: '89.2', emoji: '💻' },
  { username: 'nftartist', earned: '67.8', emoji: '🖼️' },
]

export default function HomePage() {
  const { connected } = useWallet()

  return (
    <div className="min-h-screen bg-[#050510] bg-grid">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 text-center relative overflow-hidden">
        {/* Background orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-64 h-64 bg-green-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-slate-400 mb-8">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Live on Solana Devnet
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className="text-white">Support Creators</span>
            <br />
            <span className="gradient-text">On-Chain.</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            TipChain is the decentralized tip jar for the next generation of creators.
            Connect your Solana wallet, create your profile, and start receiving SOL from fans worldwide.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {connected ? (
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-green-500 text-white font-bold text-lg hover:opacity-90 transition-all glow-purple"
              >
                Go to Dashboard <ArrowRight size={20} />
              </Link>
            ) : (
              <WalletMultiButton />
            )}
            <Link
              href="/explore"
              className="flex items-center gap-2 px-8 py-4 rounded-xl glass text-white font-semibold text-lg hover:border-purple-500/40 transition-all"
            >
              Explore Creators
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-16">
            {[
              { label: 'Creators', value: '1,200+' },
              { label: 'Tips Sent', value: '48,000+' },
              { label: 'SOL Distributed', value: '12,400+' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-black gradient-text">{stat.value}</div>
                <div className="text-slate-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-center text-white mb-4">
            Built for Creators. Powered by Solana.
          </h2>
          <p className="text-slate-400 text-center mb-12 max-w-xl mx-auto">
            Everything you need to monetize your audience with the fastest blockchain on earth.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="glass rounded-2xl p-6 hover:border-purple-500/20 transition-all group">
                <div className={`${f.color} mb-4 group-hover:scale-110 transition-transform inline-block`}>
                  <f.icon size={32} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Creators Preview */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              <Star size={24} className="text-yellow-400" /> Top Creators
            </h2>
            <Link href="/leaderboard" className="text-purple-400 hover:text-purple-300 text-sm flex items-center gap-1 transition-colors">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="space-y-4">
            {MOCK_CREATORS.map((c, i) => (
              <Link key={c.username} href={`/creator/${c.username}`}>
                <div className="glass rounded-2xl p-4 flex items-center gap-4 hover:border-purple-500/30 transition-all cursor-pointer">
                  <span className={`text-2xl font-black w-8 text-center ${
                    i === 0 ? 'text-yellow-400' : i === 1 ? 'text-slate-300' : 'text-amber-600'
                  }`}>#{i + 1}</span>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-green-400 flex items-center justify-center text-2xl">
                    {c.emoji}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white">@{c.username}</p>
                    <p className="text-xs text-slate-400">Content Creator</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-400 flex items-center gap-1 justify-end">
                      <Zap size={14} /> {c.earned} SOL
                    </p>
                    <p className="text-xs text-slate-400">earned</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center glass-purple rounded-3xl p-12">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Ready to get tipped?
          </h2>
          <p className="text-slate-400 mb-8">
            Set up your creator profile in 60 seconds and start receiving SOL.
          </p>
          {connected ? (
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-green-500 text-white font-bold text-lg hover:opacity-90 transition-all"
            >
              Create Your Profile <ArrowRight size={20} />
            </Link>
          ) : (
            <WalletMultiButton />
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-4 text-center text-slate-500 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-5 h-5 rounded bg-gradient-to-br from-purple-500 to-green-400 flex items-center justify-center">
            <Zap size={10} className="text-white" />
          </div>
          <span className="font-semibold text-slate-400">TipChain</span>
        </div>
        <p>Built on Solana • Devnet Demo • Open Source</p>
      </footer>
    </div>
  )
}

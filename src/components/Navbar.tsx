'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { shortenAddress } from '@/lib/solana'
import { Menu, X, Zap } from 'lucide-react'

export default function Navbar() {
  const { connected, publicKey } = useWallet()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-green-400 flex items-center justify-center animate-pulse-glow">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-bold text-xl gradient-text">TipChain</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/leaderboard" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">
              Leaderboard
            </Link>
            {connected && (
              <Link href="/dashboard" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">
                Dashboard
              </Link>
            )}
            <Link href="/explore" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">
              Explore
            </Link>
          </div>

          {/* Wallet button */}
          <div className="hidden md:flex items-center gap-4">
            {connected && publicKey && (
              <span className="text-xs text-slate-400 glass px-3 py-1.5 rounded-full">
                {shortenAddress(publicKey.toBase58())}
              </span>
            )}
            <WalletMultiButton />
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-slate-400 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-white/5 px-4 pt-2 pb-4 space-y-3">
          <Link href="/leaderboard" className="block text-slate-400 hover:text-white py-2 text-sm" onClick={() => setMobileOpen(false)}>
            Leaderboard
          </Link>
          {connected && (
            <Link href="/dashboard" className="block text-slate-400 hover:text-white py-2 text-sm" onClick={() => setMobileOpen(false)}>
              Dashboard
            </Link>
          )}
          <Link href="/explore" className="block text-slate-400 hover:text-white py-2 text-sm" onClick={() => setMobileOpen(false)}>
            Explore
          </Link>
          <div className="pt-2">
            <WalletMultiButton />
          </div>
        </div>
      )}
    </nav>
  )
}

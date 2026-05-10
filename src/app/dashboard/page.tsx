'use client'

import { useState, useEffect } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import QRTipCard from '@/components/QRTipCard'
import { supabase } from '@/lib/supabase'
import { getSolanaExplorerUrl, shortenAddress, getSOLBalance } from '@/lib/solana'
import { Zap, Users, TrendingUp, ExternalLink, Copy, Check, Edit, Share2, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import type { Creator, Tip } from '@/lib/supabase'

export default function DashboardPage() {
  const { connected, publicKey } = useWallet()
  const [creator, setCreator] = useState<Creator | null>(null)
  const [tips, setTips] = useState<Tip[]>([])
  const [balance, setBalance] = useState<number>(0)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!connected || !publicKey) { setLoading(false); return }
    loadData()
  }, [connected, publicKey])

  async function loadData() {
    if (!publicKey) return
    setLoading(true)
    const wallet = publicKey.toBase58()

    const [{ data: creatorData }, bal] = await Promise.all([
      supabase.from('creators').select('*').eq('wallet_address', wallet).single(),
      getSOLBalance(wallet),
    ])

    setCreator(creatorData)
    setBalance(bal)

    if (creatorData) {
      const { data: tipsData } = await supabase
        .from('tips')
        .select('*')
        .eq('creator_id', creatorData.id)
        .order('created_at', { ascending: false })
        .limit(20)
      setTips(tipsData || [])
    }

    setLoading(false)
  }

  async function copyProfileLink() {
    if (!creator) return
    const url = `${window.location.origin}/creator/${creator.username}`
    await navigator.clipboard.writeText(url)
    setCopied(true)
    toast.success('Profile link copied!')
    setTimeout(() => setCopied(false), 2000)
  }

  if (!connected) {
    return (
      <div className="min-h-screen bg-[#050510] bg-grid flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center glass-purple rounded-2xl p-12">
            <Zap size={48} className="text-purple-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Connect your wallet</h2>
            <p className="text-slate-400 mb-6">Access your creator dashboard</p>
            <WalletMultiButton />
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050510] flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 size={40} className="text-purple-400 animate-spin" />
        </div>
      </div>
    )
  }

  if (!creator) {
    return (
      <div className="min-h-screen bg-[#050510] bg-grid flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="text-center glass-purple rounded-2xl p-12 max-w-md">
            <div className="text-5xl mb-4">🎨</div>
            <h2 className="text-2xl font-bold text-white mb-2">Create your creator profile</h2>
            <p className="text-slate-400 mb-6">Set up your public page and start receiving SOL tips from fans.</p>
            <Link
              href="/settings"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-green-500 text-white font-semibold hover:opacity-90 transition-all"
            >
              <Edit size={18} /> Create Profile
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const uniqueSupporters = new Set(tips.map(t => t.sender_wallet)).size

  return (
    <div className="min-h-screen bg-[#050510] bg-grid">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <div className="glass rounded-2xl p-6 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-green-400 flex items-center justify-center text-2xl font-bold flex-shrink-0">
            {creator.username[0]?.toUpperCase()}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-black text-white">@{creator.username}</h1>
            <p className="text-slate-400 text-sm mt-0.5">{creator.bio}</p>
            <p className="text-xs text-slate-500 font-mono mt-1">{shortenAddress(creator.wallet_address)}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={copyProfileLink}
              className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-sm text-slate-300 hover:text-white transition-colors"
            >
              {copied ? <Check size={16} className="text-green-400" /> : <Share2 size={16} />}
              Share
            </button>
            <Link
              href="/settings"
              className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-sm text-slate-300 hover:text-white transition-colors"
            >
              <Edit size={16} /> Edit
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stats */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Total Earned', value: `${creator.total_sol_received?.toFixed(3) ?? '0.000'} SOL`, icon: Zap, color: 'text-green-400' },
                { label: 'Supporters', value: uniqueSupporters.toString(), icon: Users, color: 'text-purple-400' },
                { label: 'Wallet Balance', value: `${balance.toFixed(3)} SOL`, icon: TrendingUp, color: 'text-blue-400' },
              ].map((stat) => (
                <div key={stat.label} className="glass rounded-2xl p-5">
                  <stat.icon size={24} className={`${stat.color} mb-3`} />
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                  <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Recent Tips */}
            <div className="glass rounded-2xl p-5">
              <h2 className="font-bold text-white mb-4 flex items-center gap-2">
                <Zap size={18} className="text-green-400" /> Recent Tips
              </h2>
              {tips.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <p>No tips yet. Share your profile link to get started!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {tips.map((tip) => (
                    <div key={tip.id} className="flex items-center justify-between glass rounded-xl px-4 py-3">
                      <div>
                        <p className="text-sm text-white font-medium">{shortenAddress(tip.sender_wallet)}</p>
                        {tip.message && <p className="text-xs text-slate-400 mt-0.5">"{tip.message}"</p>}
                        <p className="text-xs text-slate-500 mt-0.5">{new Date(tip.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right flex items-center gap-3">
                        <span className="text-green-400 font-bold text-sm">+{tip.amount_sol} SOL</span>
                        <a
                          href={getSolanaExplorerUrl(tip.tx_signature)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-500 hover:text-purple-400 transition-colors"
                        >
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <QRTipCard walletAddress={creator.wallet_address} username={creator.username} />

            <div className="glass rounded-2xl p-5">
              <h3 className="font-semibold text-white mb-3">Public Profile</h3>
              <Link
                href={`/creator/${creator.username}`}
                className="flex items-center gap-2 text-purple-400 hover:text-purple-300 text-sm transition-colors"
              >
                <ExternalLink size={14} />
                tipchain.app/creator/{creator.username}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

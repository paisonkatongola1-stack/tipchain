'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import CreatorCard from '@/components/CreatorCard'
import { supabase } from '@/lib/supabase'
import { Trophy, Zap, Loader2 } from 'lucide-react'
import type { Creator } from '@/lib/supabase'

// Mock data for demo when DB is not configured
const MOCK_CREATORS: Creator[] = [
  { id: '1', wallet_address: 'ABC123', username: 'cryptopaison', bio: 'Web3 educator & NFT artist. Building in public on Solana.', avatar_url: '', twitter: 'cryptopaison', youtube: '', instagram: '', website: '', total_sol_received: 142.5, created_at: '', is_verified: true },
  { id: '2', wallet_address: 'DEF456', username: 'soldev', bio: 'Full-stack Solana developer. Open source contributor.', avatar_url: '', twitter: 'soldev', youtube: '', instagram: '', website: 'https://soldev.app', total_sol_received: 89.2, created_at: '', is_verified: true },
  { id: '3', wallet_address: 'GHI789', username: 'nftartist', bio: 'Digital artist creating compressed NFTs on Solana. New drops weekly.', avatar_url: '', twitter: '', youtube: '', instagram: 'nftartist', website: '', total_sol_received: 67.8, created_at: '', is_verified: false },
  { id: '4', wallet_address: 'JKL012', username: 'defiwhale', bio: 'DeFi analyst. Breaking down protocols so you don\'t have to.', avatar_url: '', twitter: 'defiwhale', youtube: 'defiwhale', instagram: '', website: '', total_sol_received: 54.1, created_at: '', is_verified: false },
  { id: '5', wallet_address: 'MNO345', username: 'gamersol', bio: 'Web3 gaming content. Reviews, guides, and alpha leaks.', avatar_url: '', twitter: 'gamersol', youtube: '', instagram: '', website: '', total_sol_received: 38.6, created_at: '', is_verified: false },
]

export default function LeaderboardPage() {
  const [creators, setCreators] = useState<Creator[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('creators')
        .select('*')
        .order('total_sol_received', { ascending: false })
        .limit(50)

      setCreators(data?.length ? data : MOCK_CREATORS)
      setLoading(false)
    }
    load()
  }, [])

  return (
    <div className="min-h-screen bg-[#050510] bg-grid">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 mb-4">
            <Trophy size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-black text-white mb-3">Top Creators</h1>
          <p className="text-slate-400">The most supported creators on TipChain. All tips verified on Solana.</p>
        </div>

        {/* Podium — top 3 */}
        {!loading && creators.length >= 3 && (
          <div className="flex items-end justify-center gap-4 mb-10">
            {/* 2nd */}
            <div className="flex-1 text-center glass rounded-t-2xl pt-6 pb-4 px-3 max-w-[140px]">
              <div className="text-3xl font-black text-slate-300 mb-2">#2</div>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-green-400 flex items-center justify-center text-xl font-bold mx-auto mb-2">
                {creators[1].username[0]?.toUpperCase()}
              </div>
              <p className="text-xs font-semibold text-white truncate">@{creators[1].username}</p>
              <p className="text-xs text-green-400 font-bold flex items-center justify-center gap-1 mt-1">
                <Zap size={11} />{creators[1].total_sol_received?.toFixed(1)}
              </p>
            </div>
            {/* 1st */}
            <div className="flex-1 text-center glass-purple rounded-t-2xl pt-8 pb-4 px-3 max-w-[160px] glow-purple">
              <div className="text-4xl font-black text-yellow-400 mb-2">👑</div>
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-2xl font-bold mx-auto mb-2">
                {creators[0].username[0]?.toUpperCase()}
              </div>
              <p className="text-sm font-bold text-white truncate">@{creators[0].username}</p>
              <p className="text-sm text-green-400 font-black flex items-center justify-center gap-1 mt-1">
                <Zap size={13} />{creators[0].total_sol_received?.toFixed(1)} SOL
              </p>
            </div>
            {/* 3rd */}
            <div className="flex-1 text-center glass rounded-t-2xl pt-4 pb-4 px-3 max-w-[140px]">
              <div className="text-3xl font-black text-amber-600 mb-2">#3</div>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-green-400 flex items-center justify-center text-xl font-bold mx-auto mb-2">
                {creators[2].username[0]?.toUpperCase()}
              </div>
              <p className="text-xs font-semibold text-white truncate">@{creators[2].username}</p>
              <p className="text-xs text-green-400 font-bold flex items-center justify-center gap-1 mt-1">
                <Zap size={11} />{creators[2].total_sol_received?.toFixed(1)}
              </p>
            </div>
          </div>
        )}

        {/* Full list */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 size={40} className="text-purple-400 animate-spin" />
          </div>
        ) : (
          <div className="space-y-3">
            {creators.map((creator, i) => (
              <CreatorCard key={creator.id} creator={creator} rank={i + 1} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

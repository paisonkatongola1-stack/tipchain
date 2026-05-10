'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import CreatorCard from '@/components/CreatorCard'
import { supabase } from '@/lib/supabase'
import { Search, Loader2 } from 'lucide-react'
import type { Creator } from '@/lib/supabase'

const MOCK_CREATORS: Creator[] = [
  { id: '1', wallet_address: 'ABC123', username: 'cryptopaison', bio: 'Web3 educator & NFT artist. Building in public on Solana.', avatar_url: '', twitter: 'cryptopaison', youtube: '', instagram: '', website: '', total_sol_received: 142.5, created_at: '', is_verified: true },
  { id: '2', wallet_address: 'DEF456', username: 'soldev', bio: 'Full-stack Solana developer. Open source contributor.', avatar_url: '', twitter: 'soldev', youtube: '', instagram: '', website: 'https://soldev.app', total_sol_received: 89.2, created_at: '', is_verified: true },
  { id: '3', wallet_address: 'GHI789', username: 'nftartist', bio: 'Digital artist creating compressed NFTs on Solana. New drops weekly.', avatar_url: '', twitter: '', youtube: '', instagram: 'nftartist', website: '', total_sol_received: 67.8, created_at: '', is_verified: false },
  { id: '4', wallet_address: 'JKL012', username: 'defiwhale', bio: 'DeFi analyst. Breaking down protocols so you don\'t have to.', avatar_url: '', twitter: 'defiwhale', youtube: 'defiwhale', instagram: '', website: '', total_sol_received: 54.1, created_at: '', is_verified: false },
  { id: '5', wallet_address: 'MNO345', username: 'gamersol', bio: 'Web3 gaming content. Reviews, guides, and alpha leaks.', avatar_url: '', twitter: 'gamersol', youtube: '', instagram: '', website: '', total_sol_received: 38.6, created_at: '', is_verified: false },
  { id: '6', wallet_address: 'PQR678', username: 'podcastsol', bio: 'Weekly Web3 podcast. Interviews with builders across the Solana ecosystem.', avatar_url: '', twitter: 'podcastsol', youtube: 'podcastsol', instagram: '', website: '', total_sol_received: 22.3, created_at: '', is_verified: false },
]

export default function ExplorePage() {
  const [creators, setCreators] = useState<Creator[]>([])
  const [filtered, setFiltered] = useState<Creator[]>([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from('creators')
        .select('*')
        .order('total_sol_received', { ascending: false })

      const list = data?.length ? data : MOCK_CREATORS
      setCreators(list)
      setFiltered(list)
      setLoading(false)
    }
    load()
  }, [])

  useEffect(() => {
    const q = query.toLowerCase()
    setFiltered(creators.filter(c =>
      c.username.toLowerCase().includes(q) || c.bio?.toLowerCase().includes(q)
    ))
  }, [query, creators])

  return (
    <div className="min-h-screen bg-[#050510] bg-grid">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-white mb-3">Explore Creators</h1>
          <p className="text-slate-400">Discover and support creators on Solana</p>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search creators..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full glass rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 text-sm"
          />
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 size={40} className="text-purple-400 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-500">No creators found</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.map((creator) => (
              <CreatorCard key={creator.id} creator={creator} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

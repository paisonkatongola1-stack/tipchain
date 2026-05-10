'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import TipModal from '@/components/TipModal'
import QRTipCard from '@/components/QRTipCard'
import { supabase } from '@/lib/supabase'
import { getSolanaExplorerUrl, shortenAddress } from '@/lib/solana'
import { Zap, Link2, Video, Camera, Globe, BadgeCheck, ExternalLink, Loader2 } from 'lucide-react'
import type { Creator, Tip } from '@/lib/supabase'

export default function CreatorProfilePage() {
  const { username } = useParams<{ username: string }>()
  const [creator, setCreator] = useState<Creator | null>(null)
  const [tips, setTips] = useState<Tip[]>([])
  const [loading, setLoading] = useState(true)
  const [showTipModal, setShowTipModal] = useState(false)

  useEffect(() => {
    async function load() {
      const { data: creatorData } = await supabase
        .from('creators')
        .select('*')
        .eq('username', username)
        .single()

      if (creatorData) {
        setCreator(creatorData)
        const { data: tipsData } = await supabase
          .from('tips')
          .select('*')
          .eq('creator_id', creatorData.id)
          .order('created_at', { ascending: false })
          .limit(10)
        setTips(tipsData || [])
      }
      setLoading(false)
    }
    load()
  }, [username])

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
      <div className="min-h-screen bg-[#050510] flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-6xl mb-4">404</p>
            <p className="text-slate-400">Creator not found</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#050510] bg-grid">
      <Navbar />

      {/* Hero banner */}
      <div className="h-48 bg-gradient-to-r from-purple-900/50 via-purple-600/30 to-green-900/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050510] to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-4 pb-16">
        {/* Profile header */}
        <div className="-mt-16 mb-8 flex flex-col sm:flex-row items-start sm:items-end gap-4">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-500 to-green-400 flex items-center justify-center text-4xl font-black border-4 border-[#050510] flex-shrink-0">
            {creator.avatar_url ? (
              <img src={creator.avatar_url} alt={creator.username} className="w-full h-full rounded-2xl object-cover" />
            ) : (
              creator.username[0]?.toUpperCase()
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-black text-white">@{creator.username}</h1>
              {creator.is_verified && <BadgeCheck size={20} className="text-purple-400" />}
            </div>
            <p className="text-slate-400">{creator.bio}</p>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-3">
              {creator.twitter && (
                <a href={`https://twitter.com/${creator.twitter}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors">
                  <Link2 size={18} />
                </a>
              )}
              {creator.youtube && (
                <a href={creator.youtube} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-red-400 transition-colors">
                  <Video size={18} />
                </a>
              )}
              {creator.instagram && (
                <a href={`https://instagram.com/${creator.instagram}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-pink-400 transition-colors">
                  <Camera size={18} />
                </a>
              )}
              {creator.website && (
                <a href={creator.website} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-green-400 transition-colors">
                  <Globe size={18} />
                </a>
              )}
            </div>
          </div>

          <div className="text-right sm:text-left">
            <div className="flex items-center gap-1.5 text-green-400 justify-end sm:justify-start mb-1">
              <Zap size={18} />
              <span className="text-xl font-black">{creator.total_sol_received?.toFixed(3) ?? '0.000'}</span>
              <span className="text-slate-400 text-sm">SOL earned</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Tip + QR */}
          <div className="space-y-4">
            <button
              onClick={() => setShowTipModal(true)}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-green-500 text-white font-bold text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 glow-purple"
            >
              <Zap size={20} /> Send a Tip
            </button>

            <QRTipCard walletAddress={creator.wallet_address} username={creator.username} />
          </div>

          {/* Right: Recent tips */}
          <div className="lg:col-span-2">
            <div className="glass rounded-2xl p-5">
              <h2 className="font-bold text-white mb-4 flex items-center gap-2">
                <Zap size={18} className="text-green-400" /> Recent Supporters
              </h2>
              {tips.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <p>Be the first to send a tip!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {tips.map((tip) => (
                    <div key={tip.id} className="flex items-start justify-between glass rounded-xl px-4 py-3">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-green-400 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                          {tip.sender_wallet[0]?.toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm text-white font-medium">{shortenAddress(tip.sender_wallet)}</p>
                          {tip.message && <p className="text-xs text-slate-400 mt-0.5 italic">"{tip.message}"</p>}
                          <p className="text-xs text-slate-500 mt-0.5">{new Date(tip.created_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="text-green-400 font-bold text-sm">{tip.amount_sol} SOL</span>
                        <a
                          href={getSolanaExplorerUrl(tip.tx_signature)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-500 hover:text-purple-400 transition-colors"
                        >
                          <ExternalLink size={13} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showTipModal && (
        <TipModal creator={creator} onClose={() => setShowTipModal(false)} />
      )}
    </div>
  )
}

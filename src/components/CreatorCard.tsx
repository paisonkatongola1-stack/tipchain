'use client'

import Link from 'next/link'
import { Zap, Link2, Globe, BadgeCheck } from 'lucide-react'
import type { Creator } from '@/lib/supabase'

interface CreatorCardProps {
  creator: Creator
  rank?: number
}

export default function CreatorCard({ creator, rank }: CreatorCardProps) {
  return (
    <Link href={`/creator/${creator.username}`}>
      <div className="glass rounded-2xl p-5 hover:border-purple-500/30 transition-all hover:scale-[1.02] cursor-pointer group">
        <div className="flex items-start gap-4">
          {rank && (
            <div className={`text-2xl font-black w-8 text-center flex-shrink-0 ${
              rank === 1 ? 'text-yellow-400' : rank === 2 ? 'text-slate-300' : rank === 3 ? 'text-amber-600' : 'text-slate-600'
            }`}>
              #{rank}
            </div>
          )}

          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-green-400 flex items-center justify-center text-xl font-bold flex-shrink-0 group-hover:scale-110 transition-transform">
            {creator.avatar_url ? (
              <img src={creator.avatar_url} alt={creator.username} className="w-full h-full rounded-full object-cover" />
            ) : (
              creator.username[0]?.toUpperCase()
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="font-semibold text-white truncate">{creator.username}</span>
              {creator.is_verified && <BadgeCheck size={15} className="text-purple-400 flex-shrink-0" />}
            </div>
            <p className="text-sm text-slate-400 line-clamp-2 mb-3">{creator.bio}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-green-400">
                <Zap size={14} />
                <span className="text-sm font-bold">{creator.total_sol_received?.toFixed(3) ?? '0.000'} SOL</span>
              </div>
              <div className="flex items-center gap-2">
                {creator.twitter && (
                  <Link2 size={14} className="text-slate-500" />
                )}
                {creator.website && (
                  <Globe size={14} className="text-slate-500" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

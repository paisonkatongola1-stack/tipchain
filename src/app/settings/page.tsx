'use client'

import { useState, useEffect } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { supabase } from '@/lib/supabase'
import { Save, Loader2, CheckCircle, User } from 'lucide-react'
import toast from 'react-hot-toast'
import type { Creator } from '@/lib/supabase'

export default function SettingsPage() {
  const { connected, publicKey } = useWallet()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    username: '',
    bio: '',
    avatar_url: '',
    twitter: '',
    youtube: '',
    instagram: '',
    website: '',
  })

  useEffect(() => {
    if (!connected || !publicKey) { setLoading(false); return }
    async function load() {
      const { data } = await supabase
        .from('creators')
        .select('*')
        .eq('wallet_address', publicKey!.toBase58())
        .single()
      if (data) {
        setForm({
          username: data.username || '',
          bio: data.bio || '',
          avatar_url: data.avatar_url || '',
          twitter: data.twitter || '',
          youtube: data.youtube || '',
          instagram: data.instagram || '',
          website: data.website || '',
        })
      }
      setLoading(false)
    }
    load()
  }, [connected, publicKey])

  function update(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  async function handleSave() {
    if (!publicKey) return
    if (!form.username.trim()) { toast.error('Username is required'); return }
    if (!/^[a-z0-9_]{3,30}$/.test(form.username)) {
      toast.error('Username: 3-30 chars, lowercase letters, numbers, underscores')
      return
    }

    setSaving(true)
    const wallet = publicKey.toBase58()

    const { data: existing } = await supabase
      .from('creators')
      .select('id')
      .eq('wallet_address', wallet)
      .single()

    const payload = {
      wallet_address: wallet,
      username: form.username.toLowerCase().trim(),
      bio: form.bio.trim(),
      avatar_url: form.avatar_url.trim(),
      twitter: form.twitter.trim(),
      youtube: form.youtube.trim(),
      instagram: form.instagram.trim(),
      website: form.website.trim(),
    }

    let error
    if (existing) {
      ({ error } = await supabase.from('creators').update(payload).eq('wallet_address', wallet))
    } else {
      ({ error } = await supabase.from('creators').insert({ ...payload, total_sol_received: 0, is_verified: false }))
    }

    setSaving(false)
    if (error) {
      if (error.message?.includes('unique') || error.code === '23505') {
        toast.error('Username already taken')
      } else {
        toast.error('Failed to save: ' + error.message)
      }
    } else {
      setSaved(true)
      toast.success('Profile saved!')
      setTimeout(() => {
        router.push('/dashboard')
      }, 1200)
    }
  }

  if (!connected) {
    return (
      <div className="min-h-screen bg-[#050510] bg-grid flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center glass-purple rounded-2xl p-12">
            <User size={48} className="text-purple-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Connect your wallet</h2>
            <p className="text-slate-400 mb-6">Required to create or edit your profile</p>
            <WalletMultiButton />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#050510] bg-grid">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 pt-24 pb-16">
        <h1 className="text-3xl font-black text-white mb-2">Creator Profile</h1>
        <p className="text-slate-400 mb-8">Set up your public tip page</p>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 size={40} className="text-purple-400 animate-spin" />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6 space-y-5">
              <h2 className="font-semibold text-white">Basic Info</h2>

              <div>
                <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">Username *</label>
                <div className="flex items-center glass rounded-xl overflow-hidden">
                  <span className="px-3 py-3 text-slate-500 text-sm border-r border-white/5">@</span>
                  <input
                    type="text"
                    placeholder="yourname"
                    value={form.username}
                    onChange={e => update('username', e.target.value)}
                    className="flex-1 bg-transparent px-3 py-3 text-white placeholder-slate-500 focus:outline-none text-sm"
                    maxLength={30}
                  />
                </div>
                <p className="text-xs text-slate-500 mt-1">tipchain.app/creator/{form.username || 'yourname'}</p>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">Bio</label>
                <textarea
                  placeholder="Tell your fans who you are..."
                  value={form.bio}
                  onChange={e => update('bio', e.target.value)}
                  className="w-full glass rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none text-sm resize-none"
                  rows={3}
                  maxLength={300}
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">Avatar URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={form.avatar_url}
                  onChange={e => update('avatar_url', e.target.value)}
                  className="w-full glass rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none text-sm"
                />
              </div>
            </div>

            <div className="glass rounded-2xl p-6 space-y-5">
              <h2 className="font-semibold text-white">Social Links</h2>

              {[
                { field: 'twitter', label: 'Twitter / X', placeholder: 'username (no @)' },
                { field: 'youtube', label: 'YouTube', placeholder: 'channel URL' },
                { field: 'instagram', label: 'Instagram', placeholder: 'username' },
                { field: 'website', label: 'Website', placeholder: 'https://...' },
              ].map(({ field, label, placeholder }) => (
                <div key={field}>
                  <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">{label}</label>
                  <input
                    type="text"
                    placeholder={placeholder}
                    value={form[field as keyof typeof form]}
                    onChange={e => update(field, e.target.value)}
                    className="w-full glass rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none text-sm"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={handleSave}
              disabled={saving || saved}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-green-500 text-white font-bold text-lg hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {saved ? (
                <><CheckCircle size={20} /> Saved!</>
              ) : saving ? (
                <><Loader2 size={20} className="animate-spin" /> Saving...</>
              ) : (
                <><Save size={20} /> Save Profile</>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

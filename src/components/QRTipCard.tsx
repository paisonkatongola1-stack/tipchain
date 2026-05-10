'use client'

import { useState } from 'react'
import QRCode from 'react-qr-code'
import { Copy, Check, QrCode } from 'lucide-react'
import toast from 'react-hot-toast'

interface QRTipCardProps {
  walletAddress: string
  username: string
}

export default function QRTipCard({ walletAddress, username }: QRTipCardProps) {
  const [copied, setCopied] = useState(false)
  const [showQR, setShowQR] = useState(false)

  const tipUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/tip/${username}`
    : `/tip/${username}`

  async function copyAddress() {
    await navigator.clipboard.writeText(walletAddress)
    setCopied(true)
    toast.success('Address copied!')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="glass-purple rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-white flex items-center gap-2">
          <QrCode size={18} className="text-purple-400" />
          Quick Tip QR
        </h3>
        <button
          onClick={() => setShowQR(!showQR)}
          className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
        >
          {showQR ? 'Hide' : 'Show QR'}
        </button>
      </div>

      {showQR && (
        <div className="flex justify-center mb-4 p-4 bg-white rounded-xl">
          <QRCode value={tipUrl} size={160} />
        </div>
      )}

      <div className="flex items-center gap-2 glass rounded-xl px-3 py-2.5">
        <span className="text-slate-400 text-xs font-mono flex-1 truncate">{walletAddress}</span>
        <button
          onClick={copyAddress}
          className="text-slate-400 hover:text-white transition-colors flex-shrink-0"
        >
          {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
        </button>
      </div>

      <p className="text-xs text-slate-500 mt-2 text-center">
        Scan to tip on mobile
      </p>
    </div>
  )
}

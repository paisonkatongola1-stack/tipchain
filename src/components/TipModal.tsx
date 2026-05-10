'use client'

import { useState } from 'react'
import { useWallet, useConnection } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { sendTip, getSolanaExplorerUrl } from '@/lib/solana'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'
import { X, Zap, ExternalLink, CheckCircle, Loader2 } from 'lucide-react'
import type { Creator } from '@/lib/supabase'

interface TipModalProps {
  creator: Creator
  onClose: () => void
}

const PRESET_AMOUNTS = [0.01, 0.05, 0.1, 0.25, 0.5, 1]

export default function TipModal({ creator, onClose }: TipModalProps) {
  const { connected, publicKey, sendTransaction } = useWallet()
  const { connection } = useConnection()
  const [amount, setAmount] = useState<number>(0.1)
  const [customAmount, setCustomAmount] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [txSig, setTxSig] = useState<string | null>(null)

  const finalAmount = customAmount ? parseFloat(customAmount) : amount

  async function handleTip() {
    if (!connected || !publicKey) {
      toast.error('Please connect your wallet first')
      return
    }
    if (!finalAmount || finalAmount <= 0) {
      toast.error('Enter a valid amount')
      return
    }

    setLoading(true)
    try {
      const signature = await sendTip(
        publicKey,
        creator.wallet_address,
        finalAmount,
        (tx, conn) => sendTransaction(tx, connection)
      )

      // Save to DB
      await supabase.from('tips').insert({
        creator_id: creator.id,
        sender_wallet: publicKey.toBase58(),
        amount_sol: finalAmount,
        message: message || null,
        tx_signature: signature,
      })

      // Update creator total
      await supabase
        .from('creators')
        .update({ total_sol_received: (creator.total_sol_received || 0) + finalAmount })
        .eq('id', creator.id)

      setTxSig(signature)
      toast.success(`Sent ${finalAmount} SOL to ${creator.username}!`)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Transaction failed'
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative glass-purple rounded-2xl p-6 w-full max-w-md glow-purple">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-green-400 flex items-center justify-center text-lg font-bold">
              {creator.username[0]?.toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-white">{creator.username}</p>
              <p className="text-xs text-slate-400">Send a tip on Solana</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {txSig ? (
          // Success state
          <div className="text-center py-6 space-y-4">
            <CheckCircle size={56} className="mx-auto text-green-400" />
            <div>
              <p className="text-xl font-bold text-white mb-1">Tip Sent!</p>
              <p className="text-slate-400 text-sm">{finalAmount} SOL sent to {creator.username}</p>
            </div>
            <a
              href={getSolanaExplorerUrl(txSig)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 text-sm transition-colors"
            >
              View on Solana Explorer <ExternalLink size={14} />
            </a>
            <p className="text-xs text-slate-500 font-mono break-all">{txSig}</p>
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-green-500 text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            {/* Preset amounts */}
            <div className="mb-4">
              <p className="text-xs text-slate-400 mb-3 uppercase tracking-wider font-medium">Select Amount (SOL)</p>
              <div className="grid grid-cols-3 gap-2">
                {PRESET_AMOUNTS.map((a) => (
                  <button
                    key={a}
                    onClick={() => { setAmount(a); setCustomAmount('') }}
                    className={`py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      amount === a && !customAmount
                        ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white glow-purple'
                        : 'glass text-slate-300 hover:text-white hover:border-purple-500/50'
                    }`}
                  >
                    {a} SOL
                  </button>
                ))}
              </div>
            </div>

            {/* Custom amount */}
            <div className="mb-4">
              <input
                type="number"
                placeholder="Custom amount..."
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full glass rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 text-sm"
                min="0.001"
                step="0.001"
              />
            </div>

            {/* Message */}
            <div className="mb-6">
              <textarea
                placeholder="Leave a message (optional)..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full glass rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 text-sm resize-none"
                rows={2}
                maxLength={200}
              />
            </div>

            {/* CTA */}
            {connected ? (
              <button
                onClick={handleTip}
                disabled={loading || !finalAmount}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-green-500 text-white font-bold text-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><Loader2 size={20} className="animate-spin" /> Sending...</>
                ) : (
                  <><Zap size={20} /> Send {finalAmount} SOL</>
                )}
              </button>
            ) : (
              <div className="text-center space-y-3">
                <p className="text-slate-400 text-sm">Connect wallet to send a tip</p>
                <WalletMultiButton />
              </div>
            )}

            <p className="text-center text-xs text-slate-500 mt-3">
              Solana Devnet • Transaction fees ~$0.00025
            </p>
          </>
        )}
      </div>
    </div>
  )
}

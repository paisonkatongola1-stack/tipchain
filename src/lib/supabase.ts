import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Creator = {
  id: string
  wallet_address: string
  username: string
  bio: string
  avatar_url: string
  twitter?: string
  youtube?: string
  instagram?: string
  website?: string
  total_sol_received: number
  created_at: string
  is_verified: boolean
}

export type Tip = {
  id: string
  creator_id: string
  sender_wallet: string
  amount_sol: number
  message?: string
  tx_signature: string
  created_at: string
  creator?: Creator
}

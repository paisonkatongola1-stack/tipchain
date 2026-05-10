import { Connection, PublicKey, SystemProgram, Transaction, LAMPORTS_PER_SOL, clusterApiUrl } from '@solana/web3.js'

export const SOLANA_NETWORK = 'devnet'
export const connection = new Connection(clusterApiUrl(SOLANA_NETWORK), 'confirmed')

export const SOL_TO_LAMPORTS = LAMPORTS_PER_SOL

export async function sendTip(
  senderPublicKey: PublicKey,
  recipientAddress: string,
  amountSol: number,
  sendTransaction: (transaction: Transaction, connection: Connection) => Promise<string>
): Promise<string> {
  const recipientPublicKey = new PublicKey(recipientAddress)
  const lamports = Math.floor(amountSol * LAMPORTS_PER_SOL)

  const transaction = new Transaction().add(
    SystemProgram.transfer({
      fromPubkey: senderPublicKey,
      toPubkey: recipientPublicKey,
      lamports,
    })
  )

  const { blockhash } = await connection.getLatestBlockhash()
  transaction.recentBlockhash = blockhash
  transaction.feePayer = senderPublicKey

  const signature = await sendTransaction(transaction, connection)
  await connection.confirmTransaction(signature, 'confirmed')
  return signature
}

export function getSolanaExplorerUrl(signature: string): string {
  return `https://explorer.solana.com/tx/${signature}?cluster=devnet`
}

export function shortenAddress(address: string, chars = 4): string {
  return `${address.slice(0, chars)}...${address.slice(-chars)}`
}

export async function getSOLBalance(walletAddress: string): Promise<number> {
  try {
    const publicKey = new PublicKey(walletAddress)
    const balance = await connection.getBalance(publicKey)
    return balance / LAMPORTS_PER_SOL
  } catch {
    return 0
  }
}

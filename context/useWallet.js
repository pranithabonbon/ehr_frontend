import { useContext } from 'react'
import { walletContext } from './walletContextValue'

export function useWallet() {
  const context = useContext(walletContext)
  if (!context) throw new Error('useWallet must be used within WalletProvider.')
  return context
}
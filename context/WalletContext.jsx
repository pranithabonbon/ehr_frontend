import { useEffect, useMemo, useState } from 'react'
import { walletContext } from './walletContextValue'
import { connectWallet } from '../services/walletService'

export function WalletProvider({ children }) {
  const [address, setAddress] = useState('')
  const [role, setRole] = useState(() => localStorage.getItem('ehr-demo-role') || '')
  const [walletError, setWalletError] = useState('')
  const [connecting, setConnecting] = useState(false)

  useEffect(() => {
    if (!window.ethereum) return undefined
    const handleAccountsChanged = (accounts) => setAddress(accounts[0] || '')
    window.ethereum.on?.('accountsChanged', handleAccountsChanged)
    return () => window.ethereum.removeListener?.('accountsChanged', handleAccountsChanged)
  }, [])

  const connect = async () => {
    setConnecting(true)
    setWalletError('')
    try {
      setAddress(await connectWallet())
    } catch (error) {
      setWalletError(error.message || 'Wallet connection failed.')
    } finally {
      setConnecting(false)
    }
  }

  const loginAs = (nextRole) => {
    localStorage.setItem('ehr-demo-role', nextRole)
    setRole(nextRole)
  }

  const logout = () => {
    localStorage.removeItem('ehr-demo-role')
    setRole('')
  }

  const value = useMemo(() => ({ address, role, walletError, connecting, connect, loginAs, logout, disconnect: () => setAddress(''), clearWalletError: () => setWalletError('') }), [address, role, walletError, connecting])
  return <walletContext.Provider value={value}>{children}</walletContext.Provider>
}

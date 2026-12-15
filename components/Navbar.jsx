import { Bell, Check, Menu, Wallet } from 'lucide-react'
import { useState } from 'react'
import { shortenAddress } from '../services/walletService'
import { useWallet } from '../context/useWallet'

export default function Navbar({ title, subtitle, onMenu }) {
  const { address, connect, connecting, walletError } = useWallet()
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  return (
    <header className="topbar">
      <button className="icon-button menu-button" aria-label="Open navigation" onClick={onMenu}><Menu size={20} /></button>
      <div className="topbar-heading"><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
      <div className="topbar-actions">
        <span className="network-label"><span className="status-dot" /> Demo network</span>
        <button className={`wallet-button ${address ? 'wallet-connected' : ''}`} onClick={address ? undefined : connect} title={walletError || ''} disabled={connecting}><Wallet size={16} /><span>{connecting ? 'Connecting...' : address ? shortenAddress(address) : 'Connect wallet'}</span></button>
        <div className="notification-wrap"><button className="icon-button notification-button" aria-label="Notifications" aria-expanded={notificationsOpen} aria-controls="notifications-panel" onClick={() => setNotificationsOpen((open) => !open)}><Bell size={18} /><i /></button>{notificationsOpen && <div className="notification-popover" id="notifications-panel"><span className="notification-check"><Check size={15} /></span><div><b>You're all caught up</b><p>No new activity in this demo workspace.</p></div></div>}</div>
        <span className="avatar avatar-small">OR</span>
      </div>
      {walletError && <div className="topbar-wallet-error" role="alert">{walletError}</div>}
    </header>
  )
}

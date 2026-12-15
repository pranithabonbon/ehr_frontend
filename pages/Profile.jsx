import { Check, Copy, ExternalLink, LogOut, ShieldCheck, UserRound, Wallet } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { doctorAccount, patientAccount } from '../data/mockData'
import { useWallet } from '../context/useWallet'
import { shortenAddress } from '../services/walletService'

export default function Profile() {
  const { address, role, connect, disconnect, logout } = useWallet()
  const [copied, setCopied] = useState(false)
  const navigate = useNavigate()
  const account = role === 'doctor' ? doctorAccount : patientAccount
  const displayedWallet = address || account.wallet
  const copyWallet = async () => {
    await navigator.clipboard?.writeText(displayedWallet)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }
  const leave = () => { logout(); navigate('/') }
  return <div className="page-content"><div className="page-intro"><span className="eyebrow"><span className="eyebrow-line" />ACCOUNT SETTINGS</span><h2>My profile</h2><p>Manage your account details and wallet connection status.</p></div><div className="profile-layout"><section className="panel profile-main"><div className="profile-cover"><div className="profile-avatar">{role === 'doctor' ? 'MC' : 'OR'}</div><div><h3>{account.name}</h3><p>{account.accountType} account</p></div><span className="profile-status"><i /> Demo account</span></div><div className="profile-details"><div className="profile-section-title"><UserRound size={17} /><h4>Personal details</h4></div><div className="profile-fields"><div><span>FULL NAME</span><b>{account.name}</b></div><div><span>EMAIL ADDRESS</span><b>{account.email}</b></div><div><span>ACCOUNT TYPE</span><b>{account.accountType}</b></div><div><span>MEMBER SINCE</span><b>{account.memberSince}</b></div></div><div className="profile-section-title wallet-section-title"><Wallet size={17} /><h4>Wallet connection</h4></div><div className="wallet-profile-card"><div className="wallet-profile-top"><span className="wallet-profile-icon"><Wallet size={19} /></span><span><b>{address ? 'MetaMask connected' : 'Demo wallet address'}</b><small>{address ? 'Connected browser wallet' : 'Example address for this prototype'}</small></span><span className={`status-pill ${address ? 'status-verified' : 'status-demo'}`}><i />{address ? 'Connected' : 'Demo'}</span></div><div className="wallet-address-line"><code title={displayedWallet}>{displayedWallet}</code><button className="icon-button" aria-label="Copy wallet address" onClick={copyWallet}>{copied ? <Check size={16} /> : <Copy size={16} />}</button></div><div className="wallet-profile-actions">{address ? <button className="button button-outline" onClick={disconnect}>Disconnect wallet</button> : <button className="button button-outline" onClick={connect}><Wallet size={15} /> Connect MetaMask</button>}<span>Wallet connection is optional</span></div></div></div></section><aside className="profile-side"><div className="panel profile-security"><span className="profile-side-icon"><ShieldCheck size={20} /></span><span className="panel-kicker">ACCOUNT SECURITY</span><h3>Your account<br />is <em>protected.</em></h3><p>This is a frontend-only prototype. No personal details or records are sent to a server.</p><div className="profile-check"><Check size={15} /> Local demo session</div><div className="profile-check"><Check size={15} /> No password stored</div><div className="profile-check"><Check size={15} /> Wallet is optional</div></div><button className="button button-quiet profile-logout" onClick={leave}><LogOut size={16} /> Log out of demo <ExternalLink size={14} /></button></aside></div><div className="profile-footer-note">Wallet display: {address ? shortenAddress(address) : 'sample address'} · No deployed contract connected</div></div>
}

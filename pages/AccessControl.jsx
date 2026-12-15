import { AlertCircle, Check, LockKeyhole, Plus, ShieldCheck, UserRound, X } from 'lucide-react'
import { useState } from 'react'
import { useAppData } from '../context/useAppData'

const addressPattern = /^0x[a-fA-F0-9]{40}$/

export default function AccessControl() {
  const { doctors, setDoctors, records, setRecords } = useAppData()
  const [wallet, setWallet] = useState('')
  const [recordId, setRecordId] = useState(records[0]?.id || '')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const grant = (event) => {
    event.preventDefault()
    const trimmed = wallet.trim()
    if (!addressPattern.test(trimmed)) { setError('Enter a valid 42-character Ethereum wallet address.'); return }
    if (doctors.some((doctor) => doctor.wallet.toLowerCase() === trimmed.toLowerCase() && doctor.status === 'Active')) { setError('This wallet already has active access.'); return }
    const target = records.find((record) => record.id === recordId)
    const name = trimmed.toLowerCase() === '0x3a2d8f094c13e5a7b2c88bb6d2b1fb43a9d7ec10' ? 'Dr. Marcus Chen' : 'Care provider'
    setDoctors((current) => [...current, { id: `DOC-${Date.now()}`, name, specialty: 'External provider', wallet: trimmed, status: 'Active', granted: new Date().toISOString().slice(0, 10), records: 1 }])
    if (target) setRecords((current) => current.map((record) => record.id === recordId ? { ...record, shared: true, doctor: name } : record))
    setWallet('')
    setError('')
    setNotice(`Access granted to ${name} for ${target?.title || 'the selected record'}.`)
    window.setTimeout(() => setNotice(''), 4000)
  }
  const revoke = (doctor) => {
    setDoctors((current) => current.map((item) => item.id === doctor.id ? { ...item, status: 'Revoked' } : item))
    setRecords((current) => current.map((record) => record.doctor === doctor.name ? { ...record, shared: false } : record))
    setNotice(`Access revoked for ${doctor.name}.`)
    window.setTimeout(() => setNotice(''), 4000)
  }
  const activeCount = doctors.filter((doctor) => doctor.status === 'Active').length
  return <div className="page-content"><div className="page-intro"><span className="eyebrow"><span className="eyebrow-line" />PATIENT PERMISSIONS</span><h2>Access control</h2><p>Decide which care providers can view your health records. You can revoke access at any time.</p></div>{notice && <div className="toast-message"><Check size={15} />{notice}</div>}<div className="access-layout"><section className="panel grant-panel"><div className="panel-heading"><div><span className="panel-kicker">NEW PERMISSION</span><h3>Grant a provider access</h3></div><span className="grant-heading-icon"><Plus size={18} /></span></div><p className="section-description">Enter a provider's public wallet address and select the record to share.</p><form onSubmit={grant}><label className="field-label">Provider wallet address <span>*</span><div className="wallet-input-wrap"><span>0x</span><input value={wallet} onChange={(event) => { setWallet(event.target.value); setError('') }} placeholder="Enter the provider's 0x address" maxLength={42} /></div><small>Ethereum address · 42 characters</small></label><label className="field-label access-record-field">Select a medical record <span>*</span><select value={recordId} onChange={(event) => setRecordId(event.target.value)} required>{records.length ? records.map((record) => <option value={record.id} key={record.id}>{record.title} · {record.category}</option>) : <option value="">No records available</option>}</select></label>{error && <p className="form-error"><AlertCircle size={15} />{error}</p>}<button type="submit" className="button button-teal grant-button" disabled={!records.length}><LockKeyhole size={16} /> Grant access</button></form><div className="grant-demo-note"><ShieldCheck size={16} /><p><b>Demo permission only</b><br />No blockchain transaction is submitted.</p></div></section><aside className="access-summary"><div className="summary-top"><span className="summary-icon"><UserRound size={20} /></span><span className="panel-kicker">ACCESS SUMMARY</span></div><strong>{activeCount}<small> active {activeCount === 1 ? 'provider' : 'providers'}</small></strong><p>These providers can currently view records you have shared.</p><div className="summary-divider" /><div className="summary-stat"><span>Patient-managed</span><Check size={16} /></div><div className="summary-stat"><span>Revocable anytime</span><Check size={16} /></div><div className="summary-stat"><span>On-chain status</span><em>Demo only</em></div></aside></div><section className="panel permissions-panel"><div className="panel-heading"><div><span className="panel-kicker">YOUR CARE TEAM</span><h3>Authorized providers</h3></div><span className="share-count">{activeCount} active</span></div>{doctors.length ? <div className="permissions-table-wrap"><table className="permissions-table"><thead><tr><th>PROVIDER</th><th>WALLET ADDRESS</th><th>RECORDS</th><th>ACCESS GRANTED</th><th>STATUS</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{doctors.map((doctor) => <tr key={doctor.id}><td><div className="provider-cell"><span className="provider-avatar">{doctor.name.startsWith('Dr.') ? doctor.name.split(' ').slice(1).map((part) => part[0]).join('').slice(0, 2) : 'CP'}</span><span><b>{doctor.name}</b><small>{doctor.specialty}</small></span></div></td><td><code>{doctor.wallet.slice(0, 8)}...{doctor.wallet.slice(-6)}</code></td><td>{doctor.records}</td><td>{new Date(`${doctor.granted}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td><td><span className={`status-pill ${doctor.status === 'Active' ? 'status-verified' : 'status-revoked'}`}><i />{doctor.status}</span></td><td>{doctor.status === 'Active' && <button className="button button-revoke" onClick={() => revoke(doctor)}><X size={14} /> Revoke</button>}</td></tr>)}</tbody></table></div> : <div className="empty-state"><UserRound size={22} /><p>No providers have access yet. Grant access to get started.</p></div>}</section><div className="records-demo-note"><LockKeyhole size={15} /><span>Permission updates are stored in local React state for this demo only.</span></div></div>
}

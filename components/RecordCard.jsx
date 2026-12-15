import { ArrowDownToLine, ArrowUpRight, FileImage, FileText } from 'lucide-react'

export default function RecordCard({ record, onView, onDownload }) {
  const Icon = record.category === 'Imaging' ? FileImage : FileText
  return (
    <article className="record-card">
      <div className="record-file-icon"><Icon size={19} /></div>
      <div className="record-main"><div className="record-title-line"><h3>{record.title}</h3><span className="status-pill status-verified">{record.status}</span></div><p>{record.category} <span>·</span> {new Date(`${record.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p></div>
      <div className="record-cid"><span>DEMO IPFS CID</span><code>{record.cid}</code></div>
      <div className="record-actions"><button className="icon-button" title="View record details" onClick={() => onView(record)}><ArrowUpRight size={17} /></button><button className="icon-button" title="Download demo record details" onClick={() => onDownload(record)}><ArrowDownToLine size={17} /></button></div>
    </article>
  )
}

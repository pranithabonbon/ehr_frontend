import { AlertCircle, Check, CloudUpload, FileImage, FileText, LockKeyhole, ShieldCheck, Upload, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { categories } from '../data/mockData'
import { useAppData } from '../context/useAppData'

const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png']

export default function UploadRecord() {
  const [file, setFile] = useState(null)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Lab results')
  const [description, setDescription] = useState('')
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState('')
  const [progress, setProgress] = useState(0)
  const [stage, setStage] = useState('')
  const inputRef = useRef(null)
  const { addRecord } = useAppData()
  const navigate = useNavigate()
  const busy = progress > 0 && progress < 100

  const selectFile = (nextFile) => {
    setError('')
    if (!nextFile) return
    if (!allowedTypes.includes(nextFile.type)) { setError('Choose a PDF, JPG, or PNG file.'); return }
    if (nextFile.size > 15 * 1024 * 1024) { setError('File size must be 15 MB or less.'); return }
    setFile(nextFile)
    if (!title) setTitle(nextFile.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '))
  }

  const submit = async (event) => {
    event.preventDefault()
    if (!file) { setError('Select a file to continue.'); return }
    if (!title.trim()) { setError('Enter a title for this record.'); return }
    setError('')
    setStage('Preparing local demo')
    for (let value = 10; value <= 100; value += 10) {
      await new Promise((resolve) => window.setTimeout(resolve, 90))
      setProgress(value)
      if (value === 40) setStage('Simulating encryption')
      if (value === 70) setStage('Simulating IPFS storage')
      if (value === 100) setStage('Demo upload complete')
    }
    addRecord({ id: `REC-${Date.now().toString().slice(-5)}`, title: title.trim(), category, date: new Date().toISOString().slice(0, 10), cid: 'DEMO-PENDING', status: 'Demo', shared: false, patient: 'Olivia Rhye', patientWallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', doctor: '', size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`, description: description.trim() || 'No description provided.', fileName: file.name })
    window.setTimeout(() => navigate('/app/records'), 650)
  }

  return <div className="page-content"><div className="page-intro"><span className="eyebrow"><span className="eyebrow-line" />PATIENT RECORDS</span><h2>Add a health record</h2><p>Keep your health information organized in one private, patient-managed library.</p></div><form className="upload-layout" onSubmit={submit}><div className="panel upload-form-panel"><div className="panel-heading"><div><span className="panel-kicker">RECORD DETAILS</span><h3>Tell us about this record</h3></div><span className="required-note">* Required</span></div><div className="form-grid"><label className="field-label field-full">Record title <span>*</span><input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Annual blood panel" maxLength={80} required /></label><label className="field-label">Medical category <span>*</span><select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><div className="field-label">Record type <span className="field-optional">(auto-detected)</span><div className="input-readonly">{file ? file.type === 'application/pdf' ? 'PDF document' : `${file.type.split('/')[1].toUpperCase()} image` : 'Select a file first'}</div></div><label className="field-label field-full">Description <span className="field-optional">(optional)</span><textarea rows="4" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Add context that will help you identify this record later..." maxLength={400} /></label></div><div className="upload-divider" /><div className="panel-heading file-heading"><div><span className="panel-kicker">ATTACHMENT</span><h3>Choose a file</h3></div><span className="required-note">PDF, JPG, PNG · up to 15 MB</span></div><div className={`drop-zone ${dragging ? 'drop-active' : ''} ${file ? 'has-file' : ''}`} onDragOver={(event) => { event.preventDefault(); setDragging(true) }} onDragLeave={() => setDragging(false)} onDrop={(event) => { event.preventDefault(); setDragging(false); selectFile(event.dataTransfer.files[0]) }} onClick={() => inputRef.current?.click()} role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') inputRef.current?.click() }}><input ref={inputRef} type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" hidden onChange={(event) => selectFile(event.target.files[0])} />{file ? <><div className="selected-file-icon">{file.type === 'application/pdf' ? <FileText size={22} /> : <FileImage size={22} />}</div><div className="selected-file-copy"><b>{file.name}</b><span>{(file.size / (1024 * 1024)).toFixed(2)} MB · Ready for demo</span></div><button type="button" className="icon-button remove-file" aria-label="Remove file" onClick={(event) => { event.stopPropagation(); setFile(null); if (inputRef.current) inputRef.current.value = '' }}><X size={16} /></button></> : <><div className="drop-icon"><CloudUpload size={23} /></div><div><b>Drop your file here, or <span>browse</span></b><small>PDF, JPG or PNG · Maximum 15 MB</small></div></>}</div>{error && <p className="form-error"><AlertCircle size={15} />{error}</p>}{busy && <div className="upload-progress"><div className="progress-label"><span>{stage}</span><b>{progress}%</b></div><div className="progress-track"><i style={{ width: `${progress}%` }} /></div></div>}{progress === 100 && <div className="success-message"><Check size={16} /> {stage}. Redirecting to your records...</div>}<div className="form-footer"><p><ShieldCheck size={16} /> Demo only. Files are not uploaded or stored.</p><button className="button button-teal" type="submit" disabled={busy || progress === 100}><Upload size={16} />{busy ? 'Processing...' : 'Save record'}</button></div></div><aside className="upload-aside"><div className="panel upload-security"><div className="security-emblem"><LockKeyhole size={22} /></div><span className="panel-kicker">PRIVACY CHECK</span><h3>Your file stays<br />on <em>this device.</em></h3><p>This prototype does not transmit or persist the selected file. The progress below is a visual simulation.</p><div className="security-row"><span className="security-check"><Check size={14} /></span><span>Encrypted upload <small>Demo state only</small></span></div><div className="security-row"><span className="security-check"><Check size={14} /></span><span>Decentralized storage <small>Not connected</small></span></div><div className="security-row"><span className="security-check"><Check size={14} /></span><span>Patient-controlled access <small>Local UI state</small></span></div></div><div className="upload-tip"><span><AlertCircle size={16} /></span><p><b>Use sample files only</b><br />Avoid selecting real health information in this demo.</p></div></aside></form></div>
}

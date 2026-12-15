export const patientAccount = {
  name: 'Olivia Rhye',
  email: 'olivia.rhye@example.com',
  wallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
  accountType: 'Patient',
  memberSince: 'March 2024',
}

export const doctorAccount = {
  name: 'Dr. Marcus Chen',
  email: 'marcus.chen@northstar.health',
  wallet: '0x3A2D8F094c13e5A7b2c88bB6d2b1fB43a9D7eC10',
  accountType: 'Doctor',
  memberSince: 'January 2023',
}

export const initialRecords = [
  { id: 'REC-0248', title: 'Annual blood panel', category: 'Lab results', date: '2025-02-14', cid: 'QmX7...a91k', status: 'Verified', shared: true, patient: 'Olivia Rhye', patientWallet: patientAccount.wallet, doctor: 'Dr. Marcus Chen', size: '2.4 MB', description: 'Complete blood count and metabolic panel from annual wellness visit.' },
  { id: 'REC-0247', title: 'Cardiology consultation', category: 'Consultation', date: '2025-02-08', cid: 'QmP3...b72m', status: 'Verified', shared: true, patient: 'Olivia Rhye', patientWallet: patientAccount.wallet, doctor: 'Dr. Marcus Chen', size: '1.8 MB', description: 'Follow-up consultation notes and care recommendations.' },
  { id: 'REC-0246', title: 'Chest X-ray', category: 'Imaging', date: '2025-01-22', cid: 'QmN9...c14p', status: 'Verified', shared: false, patient: 'Olivia Rhye', patientWallet: patientAccount.wallet, doctor: 'Dr. Marcus Chen', size: '4.1 MB', description: 'Two-view chest radiograph, performed at Northstar Medical.' },
  { id: 'REC-0245', title: 'Prescription update', category: 'Prescription', date: '2025-01-10', cid: 'QmL4...d86r', status: 'Verified', shared: true, patient: 'Olivia Rhye', patientWallet: patientAccount.wallet, doctor: 'Dr. Marcus Chen', size: '840 KB', description: 'Updated medication plan and dosage instructions.' },
  { id: 'REC-0244', title: 'Vaccination record', category: 'Immunization', date: '2024-12-19', cid: 'QmB2...e05t', status: 'Verified', shared: false, patient: 'Olivia Rhye', patientWallet: patientAccount.wallet, doctor: 'Dr. Marcus Chen', size: '620 KB', description: 'Seasonal immunization record.' },
]

export const initialDoctors = [
  { id: 'DOC-01', name: 'Dr. Marcus Chen', specialty: 'Cardiology', wallet: doctorAccount.wallet, status: 'Active', granted: '2025-01-18', records: 3 },
  { id: 'DOC-02', name: 'Dr. Aisha Patel', specialty: 'Primary care', wallet: '0x8B6f3aF0eC134D81e5A79E6B97b4A33c2F7aA120', status: 'Active', granted: '2024-11-06', records: 2 },
]

export const categories = ['Lab results', 'Imaging', 'Consultation', 'Prescription', 'Immunization', 'Other']

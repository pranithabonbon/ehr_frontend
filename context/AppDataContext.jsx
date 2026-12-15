import { useMemo, useState } from 'react'
import { appDataContext } from './appDataContextValue'
import { initialDoctors, initialRecords } from '../data/mockData'

export function AppDataProvider({ children }) {
  const [records, setRecords] = useState(initialRecords)
  const [doctors, setDoctors] = useState(initialDoctors)
  const value = useMemo(() => ({ records, setRecords, doctors, setDoctors, addRecord: (record) => setRecords((current) => [record, ...current]) }), [records, doctors])
  return <appDataContext.Provider value={value}>{children}</appDataContext.Provider>
}

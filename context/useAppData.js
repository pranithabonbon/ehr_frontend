import { useContext } from 'react'
import { appDataContext } from './appDataContextValue'

export function useAppData() {
  const context = useContext(appDataContext)
  if (!context) throw new Error('useAppData must be used within AppDataProvider.')
  return context
}
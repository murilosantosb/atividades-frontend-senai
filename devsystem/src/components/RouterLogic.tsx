import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RouterLogic({ children }: { children: ReactNode }) {
  const { logado } = useAuth()

  return logado ? children : <Navigate to="/" replace />
}

import { createContext, useContext } from 'react'

interface AuthContextValue {
  logado: boolean
  setLogado: (logado: boolean) => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider')
  }

  return context
}

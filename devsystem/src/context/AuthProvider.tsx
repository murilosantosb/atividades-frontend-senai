import { useState, type ReactNode } from 'react'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [logado, atualizarLogado] = useState(
    () => sessionStorage.getItem('logado') === 'true',
  )

  function setLogado(valor: boolean) {
    if (valor) {
      sessionStorage.setItem('logado', 'true')
    } else {
      sessionStorage.removeItem('logado')
    }

    atualizarLogado(valor)
  }

  return (
    <AuthContext.Provider value={{ logado, setLogado }}>
      {children}
    </AuthContext.Provider>
  )
}

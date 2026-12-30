import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

interface AuthState {
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  logout: () => void
}

/**
 * Login de demonstração: as credenciais ficam no navegador e NÃO protegem dados.
 * Antes de publicar, troque `login` por uma chamada ao servidor.
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,

      login: (email, password) => {
        const { VITE_ADMIN_EMAIL, VITE_ADMIN_PASSWORD } = import.meta.env
        const isConfigured = Boolean(VITE_ADMIN_EMAIL && VITE_ADMIN_PASSWORD)
        const isAuthenticated =
          isConfigured &&
          email.trim().toLowerCase() === VITE_ADMIN_EMAIL?.toLowerCase() &&
          password === VITE_ADMIN_PASSWORD

        set({ isAuthenticated })
        return isAuthenticated
      },

      logout: () => set({ isAuthenticated: false }),
    }),
    { name: 'pm-imports:auth', storage: createJSONStorage(() => sessionStorage) },
  ),
)

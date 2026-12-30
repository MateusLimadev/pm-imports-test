import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { normalizeBrazilianPhone } from '@/shared/lib/phone'

interface SettingsState {
  /** Formato do wa.me. Null enquanto o dono não configurar. */
  whatsappNumber: string | null
  setWhatsappNumber: (number: string) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      whatsappNumber: normalizeBrazilianPhone(import.meta.env.VITE_WHATSAPP_NUMBER ?? ''),
      setWhatsappNumber: (whatsappNumber) => set({ whatsappNumber }),
    }),
    { name: 'pm-imports:settings' },
  ),
)

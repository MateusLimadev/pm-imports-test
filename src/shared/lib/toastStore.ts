import { create } from 'zustand'

interface ToastState {
  message: string | null
  show: (message: string) => void
}

const DURATION_MS = 3500
let timer: ReturnType<typeof setTimeout> | undefined

export const useToastStore = create<ToastState>()((set) => ({
  message: null,
  show: (message) => {
    clearTimeout(timer)
    set({ message })
    timer = setTimeout(() => set({ message: null }), DURATION_MS)
  },
}))

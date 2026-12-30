import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { defaultStoreInfo } from '../data/defaultStoreInfo'
import type { StoreInfo } from '../types'

interface StoreInfoState {
  info: StoreInfo
  save: (info: StoreInfo) => void
}

export const useStoreInfoStore = create<StoreInfoState>()(
  persist(
    (set) => ({
      info: defaultStoreInfo,
      save: (info) => set({ info }),
    }),
    { name: 'pm-imports:info' },
  ),
)

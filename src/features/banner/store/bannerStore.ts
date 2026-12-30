import { create } from 'zustand'
import { bannerRepository, defaultBanner } from '../data/bannerRepository'
import type { Banner } from '../types'

interface BannerState {
  /** Null enquanto carrega. */
  banner: Banner | null
  load: () => Promise<void>
  save: (banner: Banner) => Promise<void>
}

export const useBannerStore = create<BannerState>()((set) => ({
  banner: null,

  load: async () => {
    try {
      set({ banner: await bannerRepository.load() })
    } catch {
      set({ banner: defaultBanner })
    }
  },

  save: async (banner) => {
    await bannerRepository.save(banner)
    set({ banner })
  },
}))

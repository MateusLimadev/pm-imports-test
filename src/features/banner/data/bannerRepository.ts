import { get, set } from 'idb-keyval'
import { database } from '@/features/catalog/data/database'
import type { Banner } from '../types'

/** Exibido até o dono salvar o próprio banner no painel. */
export const defaultBanner: Banner = {
  isActive: true,
  image: null,
  title: 'Preço baixo pegando fogo',
  text: 'Veja os produtos que estão com desconto agora.',
  buttonLabel: 'Ver ofertas',
  link: '/#ofertas',
}

const KEY = 'banner'

/** Como em productRepository, troque por chamadas à API quando houver backend. */
export const bannerRepository = {
  load: async () => (await get<Banner>(KEY, database)) ?? defaultBanner,
  save: (banner: Banner) => set(KEY, banner, database),
}

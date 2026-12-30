import { create } from 'zustand'
import { productRepository } from '../data/productRepository'
import { upsertProduct } from '../lib/upsertProduct'
import type { Product } from '../types'

interface CatalogState {
  products: Product[]
  status: 'loading' | 'ready' | 'error'
  load: () => Promise<void>
  save: (product: Product) => Promise<void>
  remove: (id: string) => Promise<void>
}

export const useCatalogStore = create<CatalogState>()((set, get) => {
  /** Mostra a mudança na hora e recarrega os dados salvos se a gravação falhar. */
  const commit = async (products: Product[], persist: () => Promise<void>) => {
    set({ products })
    try {
      await persist()
    } catch (error) {
      await get().load()
      throw error
    }
  }

  return {
    products: [],
    status: 'loading',

    load: async () => {
      try {
        set({ products: await productRepository.list(), status: 'ready' })
      } catch {
        set({ status: 'error' })
      }
    },

    save: (product) =>
      commit(upsertProduct(get().products, product), () => productRepository.save(product)),

    remove: (id) =>
      commit(
        get().products.filter((product) => product.id !== id),
        () => productRepository.remove(id),
      ),
  }
})

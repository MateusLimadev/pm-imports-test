import { get, set, update } from 'idb-keyval'
import { migrateProduct } from '../lib/migrateProduct'
import { upsertProduct } from '../lib/upsertProduct'
import type { Product } from '../types'
import { database } from './database'
import { sampleProducts } from './sampleProducts'

/**
 * Contrato de acesso aos produtos. Quando houver backend, crie outra
 * implementação (ex.: via fetch) e troque apenas a exportação no fim do arquivo.
 */
export interface ProductRepository {
  list(): Promise<Product[]>
  save(product: Product): Promise<void>
  remove(id: string): Promise<void>
}

const KEY = 'products'

const localProductRepository: ProductRepository = {
  async list() {
    const stored = await get<Product[]>(KEY, database)
    if (stored) return stored.map(migrateProduct)
    await set(KEY, sampleProducts, database)
    return sampleProducts
  },

  save: (product) =>
    update<Product[]>(KEY, (products = []) => upsertProduct(products, product), database),

  remove: (id) =>
    update<Product[]>(
      KEY,
      (products = []) => products.filter((product) => product.id !== id),
      database,
    ),
}

export const productRepository: ProductRepository = localProductRepository

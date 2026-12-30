import type { Product } from '../types'

/** Atualiza o produto se ele já existir; caso contrário, adiciona no início. */
export function upsertProduct(products: Product[], product: Product): Product[] {
  return products.some(({ id }) => id === product.id)
    ? products.map((current) => (current.id === product.id ? product : current))
    : [product, ...products]
}

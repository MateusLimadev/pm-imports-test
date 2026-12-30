import type { Product } from '../types'

export function isOnSale(product: Product): boolean {
  return product.salePriceInCents !== null && product.salePriceInCents < product.priceInCents
}

/** Preço que o cliente paga hoje, já com a oferta. */
export function getPrice(product: Product): number {
  return isOnSale(product) ? product.salePriceInCents! : product.priceInCents
}

/** Arredonda para baixo, para nunca anunciar um desconto maior que o real. */
export function getDiscountPercent(product: Product): number {
  return Math.floor((1 - getPrice(product) / product.priceInCents) * 100)
}

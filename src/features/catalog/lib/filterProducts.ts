import type { Category, Product } from '../types'
import { getCategoryName } from './categories'
import { normalizeText } from './normalizeText'
import { getPrice } from './pricing'
import { getStockStatus } from './productRules'

export type SortOrder = 'recent' | 'priceAsc' | 'priceDesc'

export interface ProductFilters {
  search: string
  categoryId: string | null
  sort: SortOrder
}

const comparators: Record<SortOrder, (a: Product, b: Product) => number> = {
  recent: (a, b) => b.createdAt.localeCompare(a.createdAt),
  priceAsc: (a, b) => getPrice(a) - getPrice(b),
  priceDesc: (a, b) => getPrice(b) - getPrice(a),
}

/** Procura no nome do produto e no nome atual da categoria. */
export function matchesSearch(
  product: Product,
  search: string,
  categories: Category[],
): boolean {
  const categoryName = getCategoryName(categories, product.categoryId)
  return normalizeText(`${product.name} ${categoryName}`).includes(normalizeText(search))
}

/** Filtra e ordena a vitrine, deixando os esgotados sempre no fim. */
export function filterProducts(
  products: Product[],
  filters: ProductFilters,
  categories: Category[],
): Product[] {
  const soldOutRank = (product: Product) => Number(getStockStatus(product) === 'soldOut')

  return products
    .filter((product) => !filters.categoryId || product.categoryId === filters.categoryId)
    .filter((product) => matchesSearch(product, filters.search, categories))
    .sort((a, b) => soldOutRank(a) - soldOutRank(b) || comparators[filters.sort](a, b))
}

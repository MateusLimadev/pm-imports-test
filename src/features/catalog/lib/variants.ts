import type { Product, ProductOption, ProductVariant } from '../types'
import { getSellableStock } from './productRules'

/** Identifica a combinação. Os valores nunca contêm vírgula (é o separador do painel). */
export function getVariantId(values: string[]): string {
  return values.join(', ')
}

export function findVariant(product: Product, variantId: string): ProductVariant | undefined {
  return product.variants.find(({ values }) => getVariantId(values) === variantId)
}

/** Ex.: "Cor: Preto, Tamanho: 42". */
export function describeVariant(options: ProductOption[], values: string[]): string {
  return options.map(({ name }, index) => `${name}: ${values[index]}`).join(', ')
}

/** Todas as combinações possíveis entre os valores das opções. */
export function combineOptions(options: ProductOption[]): string[][] {
  if (options.length === 0) return []
  return options.reduce<string[][]>(
    (combinations, { values }) =>
      combinations.flatMap((combination) => values.map((value) => [...combination, value])),
    [[]],
  )
}

/** Estoque que pode ser vendido da variação ou, sem variações, do produto. */
export function getItemStock(product: Product, variantId?: string): number {
  const stock = getSellableStock(product)
  if (variantId === undefined || stock === 0) return stock
  return findVariant(product, variantId)?.stock ?? 0
}

/** Diz se ainda há estoque para o valor, considerando o que já foi escolhido nas outras opções. */
export function isValueInStock(
  product: Product,
  selection: string[],
  optionIndex: number,
  value: string,
): boolean {
  return product.variants.some(
    ({ values, stock }) =>
      stock > 0 &&
      values.every((current, index) =>
        index === optionIndex ? current === value : !selection[index] || selection[index] === current,
      ),
  )
}

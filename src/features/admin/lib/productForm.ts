import { defaultCategories } from '@/features/catalog/data/defaultCategories'
import { normalizeText } from '@/features/catalog/lib/normalizeText'
import { combineOptions, getVariantId } from '@/features/catalog/lib/variants'
import type { Product, ProductOption } from '@/features/catalog/types'
import { centsToInput, parsePriceToCents } from '@/shared/lib/money'

export const MAX_OPTIONS = 3
export const MAX_VARIANTS = 60

export interface OptionFormValues {
  name: string
  /** Separados por vírgula, como "Preto, Branco". */
  values: string
}

/** Campos como o usuário digita; a conversão acontece ao salvar. */
export interface ProductFormValues {
  name: string
  description: string
  categoryId: string
  price: string
  salePrice: string
  stock: string
  options: OptionFormValues[]
  /** Estoque digitado para cada combinação, pelo id da variação. */
  variantStocks: Record<string, string>
  isAvailable: boolean
  images: string[]
}

export type ProductFormErrors = Partial<
  Record<'name' | 'price' | 'salePrice' | 'stock' | 'options', string>
>

const isWholeNumber = (text = '') => /^\d+$/.test(text.trim())

export function toFormValues(product?: Product): ProductFormValues {
  return {
    name: product?.name ?? '',
    description: product?.description ?? '',
    categoryId: product?.categoryId ?? defaultCategories[0].id,
    price: product ? centsToInput(product.priceInCents) : '',
    salePrice: product?.salePriceInCents ? centsToInput(product.salePriceInCents) : '',
    stock: String(product?.stock ?? ''),
    options: (product?.options ?? []).map(({ name, values }) => ({
      name,
      values: values.join(', '),
    })),
    variantStocks: Object.fromEntries(
      (product?.variants ?? []).map(({ values, stock }) => [getVariantId(values), String(stock)]),
    ),
    isAvailable: product?.isAvailable ?? true,
    images: product?.images ?? [],
  }
}

/** Separa os valores por vírgula, sem vazios nem repetidos. */
export function parseOptions(options: OptionFormValues[]): ProductOption[] {
  return options.map(({ name, values }) => {
    const unique = new Map<string, string>()
    for (const value of values.split(',').map((text) => text.trim())) {
      const key = normalizeText(value)
      if (key && !unique.has(key)) unique.set(key, value)
    }
    return { name: name.trim(), values: [...unique.values()] }
  })
}

function getSalePriceError({ price, salePrice }: ProductFormValues): string | undefined {
  if (!salePrice.trim()) return undefined
  const saleInCents = parsePriceToCents(salePrice)
  if (!saleInCents) return 'Informe um preço válido, como 99,90.'
  if (saleInCents >= (parsePriceToCents(price) ?? Infinity)) {
    return 'A oferta deve ser menor que o preço normal.'
  }
  return undefined
}

function getOptionsError(values: ProductFormValues): string | undefined {
  const options = parseOptions(values.options)
  if (options.some(({ name, values: list }) => !name || list.length === 0)) {
    return 'Preencha o nome e os valores de cada opção, ou remova a que não usar.'
  }
  if (new Set(options.map(({ name }) => normalizeText(name))).size < options.length) {
    return 'Há duas opções com o mesmo nome.'
  }
  const variants = combineOptions(options)
  if (variants.length > MAX_VARIANTS) {
    return `São ${variants.length} combinações; o limite é ${MAX_VARIANTS}.`
  }
  if (variants.some((variant) => !isWholeNumber(values.variantStocks[getVariantId(variant)]))) {
    return 'Informe o estoque de cada combinação. Use 0 nas que não tiver.'
  }
  return undefined
}

export function validateProductForm(values: ProductFormValues): ProductFormErrors {
  const errors: ProductFormErrors = {}
  if (!values.name.trim()) errors.name = 'Informe o nome do produto.'
  if (!parsePriceToCents(values.price)) errors.price = 'Informe um preço válido, como 129,90.'

  const salePriceError = getSalePriceError(values)
  if (salePriceError) errors.salePrice = salePriceError

  if (values.options.length > 0) {
    const optionsError = getOptionsError(values)
    if (optionsError) errors.options = optionsError
  } else if (!isWholeNumber(values.stock)) {
    errors.stock = 'Informe um número inteiro, como 10.'
  }
  return errors
}

/** Deve ser chamada apenas com valores já validados. */
export function toProduct(values: ProductFormValues, existing?: Product): Product {
  const options = parseOptions(values.options)
  const variants = combineOptions(options).map((combination) => ({
    values: combination,
    stock: Number(values.variantStocks[getVariantId(combination)]),
  }))

  return {
    id: existing?.id ?? crypto.randomUUID(),
    createdAt: existing?.createdAt ?? new Date().toISOString(),
    name: values.name.trim(),
    description: values.description.trim(),
    categoryId: values.categoryId,
    priceInCents: parsePriceToCents(values.price) ?? 0,
    salePriceInCents: parsePriceToCents(values.salePrice),
    stock:
      options.length > 0
        ? variants.reduce((total, { stock }) => total + stock, 0)
        : Number(values.stock),
    options,
    variants,
    isAvailable: values.isAvailable,
    images: values.images,
  }
}

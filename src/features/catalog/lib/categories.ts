import type { Category } from '../types'
import { normalizeText } from './normalizeText'

export const MAX_CATEGORY_NAME = 24

export function getCategoryName(categories: Category[], id: string): string {
  return categories.find((category) => category.id === id)?.name ?? 'Sem categoria'
}

/** Retorna os erros por id de categoria: nome vazio ou repetido. */
export function validateCategories(categories: Category[]): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const { id, name } of categories) {
    const isRepeated = categories.some(
      (other) => other.id !== id && normalizeText(other.name) === normalizeText(name),
    )
    if (!name.trim()) errors[id] = 'Informe o nome da categoria.'
    else if (isRepeated) errors[id] = 'Já existe uma categoria com esse nome.'
  }
  return errors
}

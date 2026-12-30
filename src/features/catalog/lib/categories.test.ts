import { describe, expect, it } from 'vitest'
import { defaultCategories } from '../data/defaultCategories'
import { validateCategories } from './categories'

const rename = (id: string, name: string) =>
  defaultCategories.map((category) => (category.id === id ? { ...category, name } : category))

describe('validateCategories', () => {
  it('aceita as categorias padrão', () => {
    expect(validateCategories(defaultCategories)).toEqual({})
  })

  it('recusa nome vazio', () => {
    expect(Object.keys(validateCategories(rename('outros', '  ')))).toEqual(['outros'])
  })

  it('recusa nome repetido, sem depender de acentos', () => {
    expect(Object.keys(validateCategories(rename('outros', 'relogios')))).toEqual([
      'relogios',
      'outros',
    ])
  })
})

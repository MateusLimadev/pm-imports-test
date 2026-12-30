import { describe, expect, it } from 'vitest'
import { getWingFold } from './wingFold'

describe('getWingFold', () => {
  it('abre as asas depois que a página carrega', () => {
    expect(getWingFold(0, 0)).toBeGreaterThan(0)
    expect(getWingFold(5, 0)).toBe(0)
  })

  it('recolhe as asas aos poucos com a rolagem', () => {
    const half = getWingFold(5, 0.5)
    expect(half).toBeGreaterThan(0)
    expect(getWingFold(5, 1)).toBeGreaterThan(half)
  })
})

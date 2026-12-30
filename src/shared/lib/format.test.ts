import { describe, expect, it } from 'vitest'
import { parsePriceToCents } from './money'
import { normalizeBrazilianPhone } from './phone'

describe('parsePriceToCents', () => {
  it.each([
    ['129,90', 12990],
    ['1.299,90', 129990],
    ['1.299', 129900],
    ['129.90', 12990],
    ['R$ 50', 5000],
    ['19,99', 1999],
  ])('%s vira %i centavos', (input, cents) => {
    expect(parsePriceToCents(input)).toBe(cents)
  })

  it.each(['', 'abc', '-10', '1,2,3', '12.34.56'])('recusa "%s"', (input) => {
    expect(parsePriceToCents(input)).toBeNull()
  })
})

describe('normalizeBrazilianPhone', () => {
  it('acrescenta o código do Brasil', () => {
    expect(normalizeBrazilianPhone('(11) 95555-0100')).toBe('5511955550100')
  })

  it('mantém um número que já tem o código', () => {
    expect(normalizeBrazilianPhone('+55 11 95555-0100')).toBe('5511955550100')
  })

  it('recusa um número incompleto', () => {
    expect(normalizeBrazilianPhone('5555-0100')).toBeNull()
  })
})

import { describe, expect, it } from 'vitest'
import { defaultStoreInfo } from '../data/defaultStoreInfo'
import { normalizeStoreInfo, parseInstagram, validateStoreInfo } from './storeInfoForm'

describe('parseInstagram', () => {
  it.each([
    '@loja.teste',
    'loja.teste',
    'instagram.com/loja.teste',
    'https://www.instagram.com/loja.teste/?hl=pt',
  ])('entende %s', (input) => {
    expect(parseInstagram(input)).toBe('loja.teste')
  })

  it.each(['', 'loja teste', 'https://outro.com/loja'])('recusa "%s"', (input) => {
    expect(parseInstagram(input)).toBeNull()
  })
})

describe('informações da loja', () => {
  it('os textos iniciais são válidos e não mudam ao salvar', () => {
    expect(validateStoreInfo(defaultStoreInfo)).toEqual({ instagram: undefined, faqIds: [] })
    expect(normalizeStoreInfo(defaultStoreInfo)).toEqual(defaultStoreInfo)
  })

  it('aponta pergunta sem resposta', () => {
    const faqs = [{ id: 'x', question: 'Tem loja física?', answer: ' ' }]
    expect(validateStoreInfo({ ...defaultStoreInfo, faqs }).faqIds).toEqual(['x'])
  })
})

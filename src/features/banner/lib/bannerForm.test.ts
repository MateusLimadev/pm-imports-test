import { describe, expect, it } from 'vitest'
import { defaultBanner } from '../data/bannerRepository'
import { validateBanner } from './bannerForm'

const errorsFor = (changes: Partial<typeof defaultBanner>) =>
  Object.keys(validateBanner({ ...defaultBanner, ...changes }))

describe('validateBanner', () => {
  it.each(['/#ofertas', '/produto/fone', 'https://instagram.com/loja'])('aceita %s', (link) => {
    expect(errorsFor({ link })).toEqual([])
  })

  it.each(['', 'instagram.com', 'http://loja.com', 'javascript:alert(1)'])('recusa "%s"', (link) => {
    expect(errorsFor({ link })).toEqual(['link'])
  })

  it('exige título e texto do botão', () => {
    expect(errorsFor({ title: ' ', buttonLabel: '' })).toEqual(['title', 'buttonLabel'])
  })
})

import type { Banner } from '../types'

export type BannerErrors = Partial<Record<'title' | 'buttonLabel' | 'link', string>>

/** Links da loja começam com "/"; os demais precisam ser https. */
export function isExternalLink(link: string): boolean {
  return !link.startsWith('/')
}

function isSecureUrl(link: string): boolean {
  return URL.canParse(link) && new URL(link).protocol === 'https:'
}

export function validateBanner(banner: Banner): BannerErrors {
  const errors: BannerErrors = {}
  if (!banner.title.trim()) errors.title = 'Informe o título do banner.'
  if (!banner.buttonLabel.trim()) errors.buttonLabel = 'Informe o texto do botão.'
  if (isExternalLink(banner.link) && !isSecureUrl(banner.link.trim())) {
    errors.link = 'Informe o endereço completo, começando com https://'
  }
  return errors
}

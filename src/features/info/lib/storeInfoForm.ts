import type { StoreInfo } from '../types'

/** Aceita "@loja", "loja" ou o link do perfil. Retorna null se for inválido. */
export function parseInstagram(input: string): string | null {
  const username = input
    .trim()
    .replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, '')
    .replace(/^@/, '')
    .replace(/[/?].*$/, '')
  return /^[\w.]{1,30}$/.test(username) ? username : null
}

export interface StoreInfoErrors {
  instagram?: string
  /** Ids das perguntas incompletas. */
  faqIds: string[]
}

export function validateStoreInfo(info: StoreInfo): StoreInfoErrors {
  return {
    instagram:
      info.instagram.trim() && !parseInstagram(info.instagram)
        ? 'Informe o usuário, como @pmimports.'
        : undefined,
    faqIds: info.faqs
      .filter(({ question, answer }) => !question.trim() || !answer.trim())
      .map(({ id }) => id),
  }
}

/** Limpa os textos antes de salvar. */
export function normalizeStoreInfo(info: StoreInfo): StoreInfo {
  const { delivery, warranty, returns, payment } = info.policies
  return {
    policies: {
      delivery: delivery.trim(),
      warranty: warranty.trim(),
      returns: returns.trim(),
      payment: payment.trim(),
    },
    instagram: parseInstagram(info.instagram) ?? '',
    faqs: info.faqs.map(({ id, question, answer }) => ({
      id,
      question: question.trim(),
      answer: answer.trim(),
    })),
  }
}

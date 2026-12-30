/** Ignora acentos e maiúsculas: "relogio" encontra "Relógio". */
export function normalizeText(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
}

/** Quanto as asas ficam recolhidas ao carregar a página e ao sair do banner. */
const MAX_FOLD = 0.42
const OPENING_SECONDS = 1.6

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const easeInOut = (value: number) => value * value * (3 - 2 * value)

/**
 * As asas se abrem quando a página carrega e se recolhem aos poucos com a rolagem.
 * `scrolled` vai de 0 (banner inteiro na tela) a 1 (banner fora dela).
 */
export function getWingFold(secondsVisible: number, scrolled: number): number {
  const closing = easeInOut(clamp(scrolled))
  const opening = easeInOut(clamp(secondsVisible / OPENING_SECONDS))
  return MAX_FOLD * Math.max(1 - opening, closing)
}

/**
 * Abre o endereço em outra aba usando um link comum. Bloqueadores de pop-up costumam
 * desativar o `window.open`, e isso impediria o envio do pedido.
 */
export function openInNewTab(url: string) {
  const link = document.createElement('a')
  link.href = url
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.click()
}

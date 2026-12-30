export interface Banner {
  isActive: boolean
  image: string | null
  title: string
  text: string
  buttonLabel: string
  /** Caminho da loja ("/#ofertas") ou endereço https completo. */
  link: string
}

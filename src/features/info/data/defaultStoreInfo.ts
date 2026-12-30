import type { StoreInfo } from '../types'

/**
 * Textos iniciais, para o dono revisar no painel. Garantia e devolução repetem
 * o mínimo do Código de Defesa do Consumidor (arts. 26 e 49).
 */
export const defaultStoreInfo: StoreInfo = {
  policies: {
    delivery: 'O prazo e o valor da entrega são combinados com a loja pelo WhatsApp.',
    warranty: 'Garantia legal de 90 dias para defeitos em produtos duráveis.',
    returns: 'Você pode desistir da compra em até 7 dias depois de receber o produto.',
    payment: 'Pix, cartão ou dinheiro. O pagamento é combinado com a loja.',
  },
  instagram: '',
  faqs: [
    {
      id: 'pedido',
      question: 'Como faço um pedido?',
      answer:
        'Escolha o produto, toque em Comprar e preencha seus dados. O pedido abre pronto no WhatsApp; é só enviar a mensagem.',
    },
    {
      id: 'pagamento',
      question: 'Preciso pagar pelo site?',
      answer:
        'Não. O site apenas monta o pedido. O pagamento é combinado com a loja na conversa do WhatsApp.',
    },
    {
      id: 'estoque',
      question: 'O produto fica reservado?',
      answer: 'A loja confirma o estoque quando recebe a sua mensagem.',
    },
  ],
}

import { MessageCircle } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '@/shared/components/Button'
import { Field } from '@/shared/components/Field'
import { PAYMENT_METHODS, type OrderDetails } from '../lib/whatsappOrder'
import { useCustomerStore } from '../store/customerStore'
import styles from './CheckoutForm.module.css'

interface CheckoutFormProps {
  canSubmit: boolean
  onSubmit: (details: OrderDetails) => void
}

export function CheckoutForm({ canSubmit, onSubmit }: CheckoutFormProps) {
  const { customer, remember } = useCustomerStore()
  const [details, setDetails] = useState<OrderDetails>({ ...customer, notes: '' })
  const [showErrors, setShowErrors] = useState(false)

  const update = (changes: Partial<OrderDetails>) =>
    setDetails((current) => ({ ...current, ...changes }))

  const nameError = details.customerName.trim() ? undefined : 'Informe seu nome.'
  const addressError =
    details.delivery === 'pickup' || details.address.trim()
      ? undefined
      : 'Informe o endereço de entrega.'

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setShowErrors(true)
    if (nameError || addressError) return
    remember(details)
    onSubmit(details)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <Field label="Seu nome" error={showErrors ? nameError : undefined}>
        <input
          name="name"
          autoComplete="name"
          value={details.customerName}
          onChange={(event) => update({ customerName: event.target.value })}
        />
      </Field>

      <fieldset>
        <legend>Como quer receber?</legend>
        <div className={styles.options}>
          <label>
            <input
              type="radio"
              name="delivery"
              checked={details.delivery === 'delivery'}
              onChange={() => update({ delivery: 'delivery' })}
            />
            Entrega
          </label>
          <label>
            <input
              type="radio"
              name="delivery"
              checked={details.delivery === 'pickup'}
              onChange={() => update({ delivery: 'pickup' })}
            />
            Retirada
          </label>
        </div>
      </fieldset>

      {details.delivery === 'delivery' && (
        <Field
          label="Endereço de entrega"
          hint="Rua, número, bairro e cidade."
          error={showErrors ? addressError : undefined}
        >
          <input
            name="address"
            autoComplete="street-address"
            value={details.address}
            onChange={(event) => update({ address: event.target.value })}
          />
        </Field>
      )}

      <fieldset>
        <legend>Forma de pagamento</legend>
        <div className={styles.options}>
          {PAYMENT_METHODS.map((payment) => (
            <label key={payment}>
              <input
                type="radio"
                name="payment"
                checked={details.payment === payment}
                onChange={() => update({ payment })}
              />
              {payment}
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Observações (opcional)" hint="Ponto de referência ou outro detalhe.">
        <textarea
          name="notes"
          value={details.notes}
          onChange={(event) => update({ notes: event.target.value })}
        />
      </Field>

      {!canSubmit && (
        <p className={styles.warning} role="alert">
          A loja ainda não cadastrou o número de WhatsApp, então não é possível enviar o pedido.
        </p>
      )}
      <Button type="submit" disabled={!canSubmit}>
        <MessageCircle size={20} aria-hidden /> Enviar pedido pelo WhatsApp
      </Button>
    </form>
  )
}

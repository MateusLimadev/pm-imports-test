import { useState, type FormEvent } from 'react'
import { useSettingsStore } from '@/features/settings/settingsStore'
import { Button } from '@/shared/components/Button'
import { Field } from '@/shared/components/Field'
import { normalizeBrazilianPhone } from '@/shared/lib/phone'
import { useToastStore } from '@/shared/lib/toastStore'
import styles from './SettingsPage.module.css'

export function SettingsPage() {
  const { whatsappNumber, setWhatsappNumber } = useSettingsStore()
  const showToast = useToastStore((state) => state.show)
  const [phone, setPhone] = useState(whatsappNumber ?? '')
  const [error, setError] = useState<string>()

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const normalized = normalizeBrazilianPhone(phone)
    if (!normalized) {
      setError('Informe o número com DDD, como (11) 95555-0100.')
      return
    }
    setError(undefined)
    setWhatsappNumber(normalized)
    setPhone(normalized)
    showToast('WhatsApp salvo.')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h1>Configurações</h1>
      <Field
        label="WhatsApp que recebe os pedidos"
        hint="Digite com DDD. O código do Brasil (55) é incluído automaticamente."
        error={error}
      >
        <input
          type="tel"
          name="whatsapp"
          autoComplete="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
        />
      </Field>
      <Button type="submit">Salvar</Button>
    </form>
  )
}

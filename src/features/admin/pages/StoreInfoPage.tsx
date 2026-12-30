import { Plus, Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { policies } from '@/features/info/lib/policies'
import { normalizeStoreInfo, validateStoreInfo } from '@/features/info/lib/storeInfoForm'
import { useStoreInfoStore } from '@/features/info/store/storeInfoStore'
import type { Faq, StoreInfo } from '@/features/info/types'
import { Button } from '@/shared/components/Button'
import { Field } from '@/shared/components/Field'
import { useToastStore } from '@/shared/lib/toastStore'
import styles from './StoreInfoPage.module.css'

export function StoreInfoPage() {
  const { info, save } = useStoreInfoStore()
  const showToast = useToastStore((state) => state.show)
  const [draft, setDraft] = useState(info)
  const [showErrors, setShowErrors] = useState(false)
  const errors = showErrors ? validateStoreInfo(draft) : { faqIds: [] }

  const update = (changes: Partial<StoreInfo>) =>
    setDraft((current) => ({ ...current, ...changes }))

  const updateFaq = (id: string, changes: Partial<Faq>) =>
    update({ faqs: draft.faqs.map((faq) => (faq.id === id ? { ...faq, ...changes } : faq)) })

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setShowErrors(true)
    const { instagram, faqIds } = validateStoreInfo(draft)
    if (instagram || faqIds.length > 0) return

    const normalized = normalizeStoreInfo(draft)
    save(normalized)
    setDraft(normalized)
    showToast('Informações salvas.')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h1>Informações da loja</h1>
      <p>Revise os textos antes de divulgar a loja. O que ficar vazio não aparece no site.</p>

      <div className={styles.policies}>
        {policies.map(({ key, title }) => (
          <Field key={key} label={title}>
            <textarea
              name={key}
              value={draft.policies[key]}
              onChange={(event) =>
                update({ policies: { ...draft.policies, [key]: event.target.value } })
              }
            />
          </Field>
        ))}
      </div>

      <Field label="Instagram (opcional)" error={errors.instagram}>
        <input
          name="instagram"
          placeholder="@pmimports"
          value={draft.instagram}
          onChange={(event) => update({ instagram: event.target.value })}
        />
      </Field>

      <h2>Perguntas frequentes</h2>
      <ul className={styles.faqs}>
        {draft.faqs.map(({ id, question, answer }, index) => (
          <li key={id}>
            <Field label={`Pergunta ${index + 1}`}>
              <input
                name={`question-${index}`}
                value={question}
                onChange={(event) => updateFaq(id, { question: event.target.value })}
              />
            </Field>
            <button
              type="button"
              aria-label={`Remover pergunta ${index + 1}`}
              onClick={() => update({ faqs: draft.faqs.filter((faq) => faq.id !== id) })}
            >
              <Trash2 size={18} aria-hidden />
            </button>
            <Field
              label="Resposta"
              error={errors.faqIds.includes(id) ? 'Preencha a pergunta e a resposta.' : undefined}
            >
              <textarea
                name={`answer-${index}`}
                value={answer}
                onChange={(event) => updateFaq(id, { answer: event.target.value })}
              />
            </Field>
          </li>
        ))}
      </ul>

      <div className={styles.actions}>
        <Button type="submit">Salvar informações</Button>
        <Button
          variant="outline"
          onClick={() =>
            update({
              faqs: [...draft.faqs, { id: crypto.randomUUID(), question: '', answer: '' }],
            })
          }
        >
          <Plus size={18} aria-hidden /> Adicionar pergunta
        </Button>
      </div>
    </form>
  )
}

import { useState, type FormEvent } from 'react'
import { BannerView } from '@/features/banner/components/BannerView'
import { isExternalLink, validateBanner } from '@/features/banner/lib/bannerForm'
import { useBannerStore } from '@/features/banner/store/bannerStore'
import type { Banner } from '@/features/banner/types'
import { useCatalogStore } from '@/features/catalog/store/catalogStore'
import { Button } from '@/shared/components/Button'
import { Field } from '@/shared/components/Field'
import { Switch } from '@/shared/components/Switch'
import { useToastStore } from '@/shared/lib/toastStore'
import { PhotoPicker } from './PhotoPicker'
import styles from './BannerForm.module.css'

const EXTERNAL = 'external'

export function BannerForm({ initial }: { initial: Banner }) {
  const save = useBannerStore((state) => state.save)
  const products = useCatalogStore((state) => state.products)
  const showToast = useToastStore((state) => state.show)
  const [draft, setDraft] = useState(initial)
  const [showErrors, setShowErrors] = useState(false)
  const errors = showErrors ? validateBanner(draft) : {}
  const isExternal = isExternalLink(draft.link)

  const update = (changes: Partial<Banner>) => setDraft((current) => ({ ...current, ...changes }))

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setShowErrors(true)
    if (Object.keys(validateBanner(draft)).length > 0) return

    const trimmed: Banner = {
      ...draft,
      title: draft.title.trim(),
      text: draft.text.trim(),
      buttonLabel: draft.buttonLabel.trim(),
      link: draft.link.trim(),
    }
    try {
      await save(trimmed)
      setDraft(trimmed)
      showToast('Banner salvo.')
    } catch {
      showToast('Não foi possível salvar. O armazenamento do navegador pode estar cheio.')
    }
  }

  return (
    <form className={styles.form} onSubmit={(event) => void handleSubmit(event)} noValidate>
      <h1>Banner</h1>

      <div className={styles.preview}>
        <h2>Como vai ficar</h2>
        <div inert>
          <BannerView banner={draft} />
        </div>
      </div>

      <PhotoPicker
        label="Foto do banner"
        max={1}
        images={draft.image ? [draft.image] : []}
        onChange={([image = null]) => update({ image })}
      />

      <div className={styles.fields}>
        <div className={styles.toggle}>
          <span>Mostrar na loja</span>
          <Switch
            label="Mostrar banner na loja"
            isOn={draft.isActive}
            onChange={(isActive) => update({ isActive })}
          />
        </div>
        <Field label="Título" error={errors.title}>
          <input
            name="title"
            maxLength={60}
            value={draft.title}
            onChange={(event) => update({ title: event.target.value })}
          />
        </Field>
        <Field label="Texto (opcional)">
          <textarea
            name="text"
            maxLength={160}
            value={draft.text}
            onChange={(event) => update({ text: event.target.value })}
          />
        </Field>
        <Field label="Texto do botão" error={errors.buttonLabel}>
          <input
            name="buttonLabel"
            maxLength={24}
            value={draft.buttonLabel}
            onChange={(event) => update({ buttonLabel: event.target.value })}
          />
        </Field>
        <Field label="O botão leva para">
          <select
            name="target"
            value={isExternal ? EXTERNAL : draft.link}
            onChange={({ target }) =>
              update({ link: target.value === EXTERNAL ? 'https://' : target.value })
            }
          >
            <option value="/#ofertas">Ofertas</option>
            <option value="/#produtos">Todos os produtos</option>
            <optgroup label="Um produto">
              {products.map(({ id, name }) => (
                <option key={id} value={`/produto/${id}`}>
                  {name}
                </option>
              ))}
            </optgroup>
            <option value={EXTERNAL}>Outro site</option>
          </select>
        </Field>
        {isExternal && (
          <Field label="Endereço do site" error={errors.link}>
            <input
              type="url"
              name="link"
              value={draft.link}
              onChange={(event) => update({ link: event.target.value })}
            />
          </Field>
        )}
        <Button type="submit" className={styles.submit}>
          Salvar banner
        </Button>
      </div>
    </form>
  )
}

import { useState, type FormEvent } from 'react'
import { validateCategories } from '@/features/catalog/lib/categories'
import { useCategoryStore } from '@/features/catalog/store/categoryStore'
import type { Category } from '@/features/catalog/types'
import { Button } from '@/shared/components/Button'
import { useToastStore } from '@/shared/lib/toastStore'
import { CategoryEditor } from '../components/CategoryEditor'
import styles from './CategoriesPage.module.css'

export function CategoriesPage() {
  const { categories, save } = useCategoryStore()
  const showToast = useToastStore((state) => state.show)
  const [draft, setDraft] = useState(categories)
  const [showErrors, setShowErrors] = useState(false)
  const errors = showErrors ? validateCategories(draft) : {}

  const updateCategory = (changed: Category) =>
    setDraft((current) => current.map((item) => (item.id === changed.id ? changed : item)))

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setShowErrors(true)
    if (Object.keys(validateCategories(draft)).length > 0) return

    const trimmed = draft.map((category) => ({ ...category, name: category.name.trim() }))
    save(trimmed)
    setDraft(trimmed)
    showToast('Categorias salvas.')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h1>Categorias</h1>
      <p>Ao renomear, os produtos continuam na mesma categoria.</p>
      <ul>
        {draft.map((category) => (
          <CategoryEditor
            key={category.id}
            category={category}
            error={errors[category.id]}
            onChange={updateCategory}
          />
        ))}
      </ul>
      <Button type="submit">Salvar categorias</Button>
    </form>
  )
}

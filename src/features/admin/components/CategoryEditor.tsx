import { useState } from 'react'
import { MAX_CATEGORY_NAME } from '@/features/catalog/lib/categories'
import { categoryIconNames, categoryIcons } from '@/features/catalog/lib/categoryIcons'
import type { Category } from '@/features/catalog/types'
import { Button } from '@/shared/components/Button'
import { Field } from '@/shared/components/Field'
import styles from './CategoryEditor.module.css'

interface CategoryEditorProps {
  category: Category
  error?: string
  onChange: (category: Category) => void
}

export function CategoryEditor({ category, error, onChange }: CategoryEditorProps) {
  const [isPicking, setIsPicking] = useState(false)
  const { Icon } = categoryIcons[category.icon]

  return (
    <li className={styles.editor}>
      <span className={styles.current}>
        <Icon size={28} strokeWidth={1.75} aria-hidden />
      </span>
      <Field label="Nome" error={error}>
        <input
          name={`category-${category.id}`}
          maxLength={MAX_CATEGORY_NAME}
          value={category.name}
          onChange={(event) => onChange({ ...category, name: event.target.value })}
        />
      </Field>
      <Button
        variant="outline"
        aria-expanded={isPicking}
        aria-label={`Trocar ícone de ${category.name}`}
        onClick={() => setIsPicking(!isPicking)}
      >
        {isPicking ? 'Fechar' : 'Trocar ícone'}
      </Button>

      {isPicking && (
        <div className={styles.icons} role="group" aria-label={`Ícones para ${category.name}`}>
          {categoryIconNames.map((name) => {
            const { label, Icon: Option } = categoryIcons[name]
            return (
              <button
                key={name}
                type="button"
                title={label}
                aria-label={label}
                aria-pressed={name === category.icon}
                onClick={() => onChange({ ...category, icon: name })}
              >
                <Option size={24} strokeWidth={1.75} aria-hidden />
              </button>
            )
          })}
        </div>
      )}
    </li>
  )
}

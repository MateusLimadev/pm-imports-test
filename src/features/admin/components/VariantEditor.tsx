import { Plus, Trash2 } from 'lucide-react'
import { combineOptions, getVariantId } from '@/features/catalog/lib/variants'
import { Button } from '@/shared/components/Button'
import { Field } from '@/shared/components/Field'
import {
  MAX_OPTIONS,
  MAX_VARIANTS,
  parseOptions,
  type OptionFormValues,
  type ProductFormValues,
} from '../lib/productForm'
import styles from './VariantEditor.module.css'

type VariantValues = Pick<ProductFormValues, 'options' | 'variantStocks'>

interface VariantEditorProps extends VariantValues {
  error?: string
  onChange: (changes: Partial<VariantValues>) => void
}

export function VariantEditor({ options, variantStocks, error, onChange }: VariantEditorProps) {
  const variantIds = combineOptions(parseOptions(options)).map(getVariantId)

  const updateOption = (changedIndex: number, changes: Partial<OptionFormValues>) =>
    onChange({
      options: options.map((option, index) =>
        index === changedIndex ? { ...option, ...changes } : option,
      ),
    })

  return (
    <section className={styles.editor} aria-labelledby="variants-title">
      <div>
        <h2 id="variants-title">Variações</h2>
        <p className={styles.hint}>
          Para produtos com cor, tamanho ou modelo. Cada combinação tem o próprio estoque.
        </p>
      </div>

      {options.map((option, index) => (
        <div key={index} className={styles.option}>
          <Field label="Opção">
            <input
              name={`option-name-${index}`}
              list="option-names"
              placeholder="Tamanho"
              value={option.name}
              onChange={(event) => updateOption(index, { name: event.target.value })}
            />
          </Field>
          <Field label="Valores, separados por vírgula">
            <input
              name={`option-values-${index}`}
              placeholder="P, M, G"
              value={option.values}
              onChange={(event) => updateOption(index, { values: event.target.value })}
            />
          </Field>
          <button
            type="button"
            className={styles.remove}
            aria-label={`Remover opção ${option.name}`}
            onClick={() => onChange({ options: options.filter((_, current) => current !== index) })}
          >
            <Trash2 size={18} aria-hidden />
          </button>
        </div>
      ))}
      <datalist id="option-names">
        <option value="Cor" />
        <option value="Tamanho" />
        <option value="Modelo" />
      </datalist>

      {options.length < MAX_OPTIONS && (
        <Button
          variant="outline"
          className={styles.add}
          onClick={() => onChange({ options: [...options, { name: '', values: '' }] })}
        >
          <Plus size={18} aria-hidden /> Adicionar opção
        </Button>
      )}

      {variantIds.length > 0 && variantIds.length <= MAX_VARIANTS && (
        <fieldset>
          <legend>Estoque de cada combinação</legend>
          <div className={styles.stocks}>
            {variantIds.map((id) => (
              <label key={id}>
                <span>{id}</span>
                <input
                  name={`stock-${id}`}
                  inputMode="numeric"
                  placeholder="0"
                  value={variantStocks[id] ?? ''}
                  onChange={(event) =>
                    onChange({ variantStocks: { ...variantStocks, [id]: event.target.value } })
                  }
                />
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </section>
  )
}

import type { ReactNode } from 'react'
import styles from './Field.module.css'

interface FieldProps {
  label: string
  hint?: string
  error?: string
  /** Um único input, select ou textarea. */
  children: ReactNode
}

export function Field({ label, hint, error, children }: FieldProps) {
  return (
    <label className={styles.field} data-invalid={Boolean(error)}>
      <span className={styles.label}>{label}</span>
      {children}
      {error ? (
        <span className={styles.error} role="alert">
          {error}
        </span>
      ) : (
        hint && <span className={styles.hint}>{hint}</span>
      )}
    </label>
  )
}

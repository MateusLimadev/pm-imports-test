import { useToastStore } from '@/shared/lib/toastStore'
import styles from './Toast.module.css'

export function Toast() {
  const message = useToastStore((state) => state.message)

  return (
    <div className={styles.region} role="status">
      {message && <p className={styles.toast}>{message}</p>}
    </div>
  )
}

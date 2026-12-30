import { policies } from '../lib/policies'
import { useStoreInfoStore } from '../store/storeInfoStore'
import styles from './PolicyList.module.css'

export function PolicyList() {
  const texts = useStoreInfoStore((state) => state.info.policies)
  const visible = policies.filter(({ key }) => texts[key])
  if (visible.length === 0) return null

  return (
    <ul className={styles.policies}>
      {visible.map(({ key, title, Icon }) => (
        <li key={key}>
          <Icon size={26} strokeWidth={1.75} aria-hidden />
          <div>
            <h3>{title}</h3>
            <p>{texts[key]}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

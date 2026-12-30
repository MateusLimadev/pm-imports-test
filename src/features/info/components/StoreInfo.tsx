import { ChevronDown } from 'lucide-react'
import { useStoreInfoStore } from '../store/storeInfoStore'
import { PolicyList } from './PolicyList'
import styles from './StoreInfo.module.css'

export function StoreInfo() {
  const faqs = useStoreInfoStore((state) => state.info.faqs)

  return (
    <section id="duvidas" className={styles.section}>
      <h2>Compre sem dúvida</h2>
      <PolicyList />
      {faqs.length > 0 && (
        <div className={styles.faqs}>
          <h3>Perguntas frequentes</h3>
          {faqs.map(({ id, question, answer }) => (
            <details key={id}>
              <summary>
                {question}
                <ChevronDown size={20} aria-hidden />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      )}
    </section>
  )
}

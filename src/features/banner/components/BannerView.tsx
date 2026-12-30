import { ButtonLink } from '@/shared/components/Button'
import type { Banner } from '../types'
import styles from './BannerView.module.css'

export function BannerView({ banner }: { banner: Banner }) {
  return (
    <section className={styles.banner} aria-label="Destaque">
      <div className={styles.text}>
        <h2>{banner.title}</h2>
        {banner.text && <p>{banner.text}</p>}
        <ButtonLink to={banner.link}>{banner.buttonLabel}</ButtonLink>
      </div>
      {banner.image && <img src={banner.image} alt="" />}
    </section>
  )
}

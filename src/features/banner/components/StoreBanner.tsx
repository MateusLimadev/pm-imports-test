import { useBannerStore } from '../store/bannerStore'
import { BannerView } from './BannerView'
import styles from './StoreBanner.module.css'

export function StoreBanner() {
  const banner = useBannerStore((state) => state.banner)
  if (!banner?.isActive) return null

  return (
    <div className={styles.wrapper}>
      <BannerView banner={banner} />
    </div>
  )
}

import { useBannerStore } from '@/features/banner/store/bannerStore'
import { EmptyState } from '@/shared/components/EmptyState'
import { BannerForm } from '../components/BannerForm'

export function BannerPage() {
  const banner = useBannerStore((state) => state.banner)

  return banner ? <BannerForm initial={banner} /> : <EmptyState title="Carregando banner" />
}

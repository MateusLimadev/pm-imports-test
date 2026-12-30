import { useEffect } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import { useBannerStore } from '@/features/banner/store/bannerStore'
import { useCatalogStore } from '@/features/catalog/store/catalogStore'
import { Toast } from '@/shared/components/Toast'

export function RootLayout() {
  const loadCatalog = useCatalogStore((state) => state.load)
  const loadBanner = useBannerStore((state) => state.load)

  useEffect(() => {
    void loadCatalog()
    void loadBanner()
  }, [loadCatalog, loadBanner])

  return (
    <>
      <title>PM Imports</title>
      <Outlet />
      <Toast />
      <ScrollRestoration />
    </>
  )
}

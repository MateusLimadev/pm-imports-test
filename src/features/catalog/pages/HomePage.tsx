import { StoreBanner } from '@/features/banner/components/StoreBanner'
import { StoreInfo } from '@/features/info/components/StoreInfo'
import { Catalog } from '../components/Catalog'
import { Hero } from '../components/Hero'
import { HowToBuy } from '../components/HowToBuy'
import { Offers } from '../components/Offers'

export function HomePage() {
  return (
    <>
      <Hero />
      <StoreBanner />
      <Offers />
      <Catalog />
      <HowToBuy />
      <StoreInfo />
    </>
  )
}

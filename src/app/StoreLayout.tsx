import { Outlet } from 'react-router'
import { CartBar } from '@/features/cart/components/CartBar'
import { CartDrawer } from '@/features/cart/components/CartDrawer'
import { Footer } from './Footer'
import { Header } from './Header'

export function StoreLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CartBar />
      <CartDrawer />
    </>
  )
}

import { createBrowserRouter } from 'react-router'
import { HomePage } from '@/features/catalog/pages/HomePage'
import { ProductPage } from '@/features/catalog/pages/ProductPage'
import { CheckoutPage } from '@/features/checkout/pages/CheckoutPage'
import { NotFoundPage } from './NotFoundPage'
import { RootLayout } from './RootLayout'
import { StoreLayout } from './StoreLayout'

/** O painel é carregado sob demanda: clientes não baixam esse código. */
export const router = createBrowserRouter([
  {
    Component: RootLayout,
    HydrateFallback: () => null,
    children: [
      {
        Component: StoreLayout,
        children: [
          { index: true, Component: HomePage },
          { path: 'produto/:id', Component: ProductPage },
          { path: 'finalizar', Component: CheckoutPage },
          { path: '*', Component: NotFoundPage },
        ],
      },
      {
        path: 'painel/login',
        lazy: async () => ({
          Component: (await import('@/features/auth/LoginPage')).LoginPage,
        }),
      },
      {
        path: 'painel',
        lazy: async () => ({
          Component: (await import('@/features/admin/AdminLayout')).AdminLayout,
        }),
        children: [
          {
            index: true,
            lazy: async () => ({
              Component: (await import('@/features/admin/pages/ProductListPage')).ProductListPage,
            }),
          },
          {
            path: 'produtos/:id',
            lazy: async () => ({
              Component: (await import('@/features/admin/pages/ProductFormPage')).ProductFormPage,
            }),
          },
          {
            path: 'categorias',
            lazy: async () => ({
              Component: (await import('@/features/admin/pages/CategoriesPage')).CategoriesPage,
            }),
          },
          {
            path: 'banner',
            lazy: async () => ({
              Component: (await import('@/features/admin/pages/BannerPage')).BannerPage,
            }),
          },
          {
            path: 'informacoes',
            lazy: async () => ({
              Component: (await import('@/features/admin/pages/StoreInfoPage')).StoreInfoPage,
            }),
          },
          {
            path: 'configuracoes',
            lazy: async () => ({
              Component: (await import('@/features/admin/pages/SettingsPage')).SettingsPage,
            }),
          },
        ],
      },
    ],
  },
])

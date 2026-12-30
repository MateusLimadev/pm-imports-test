import { LogOut, Store } from 'lucide-react'
import { Link, Navigate, NavLink, Outlet } from 'react-router'
import logo from '@/assets/brand/logo.webp'
import { useAuthStore } from '@/features/auth/authStore'
import styles from './AdminLayout.module.css'

export function AdminLayout() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const logout = useAuthStore((state) => state.logout)

  if (!isAuthenticated) return <Navigate to="/painel/login" replace />

  return (
    <>
      <title>Painel | PM Imports</title>
      <meta name="robots" content="noindex" />
      <header className={styles.header}>
        <img src={logo} alt="PM Imports" width={720} height={333} />
        <nav aria-label="Painel">
          <NavLink to="/painel" end>
            Produtos
          </NavLink>
          <NavLink to="/painel/categorias">Categorias</NavLink>
          <NavLink to="/painel/banner">Banner</NavLink>
          <NavLink to="/painel/informacoes">Informações</NavLink>
          <NavLink to="/painel/configuracoes">Configurações</NavLink>
        </nav>
        <div className={styles.actions}>
          <Link to="/" aria-label="Ver loja">
            <Store size={18} aria-hidden /> <span>Ver loja</span>
          </Link>
          <button type="button" onClick={logout} aria-label="Sair">
            <LogOut size={18} aria-hidden /> <span>Sair</span>
          </button>
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </>
  )
}

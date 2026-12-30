import { LogIn } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router'
import phoenix from '@/assets/brand/phoenix.webp'
import { Button } from '@/shared/components/Button'
import { Field } from '@/shared/components/Field'
import { useAuthStore } from './authStore'
import styles from './LoginPage.module.css'

export function LoginPage() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const login = useAuthStore((state) => state.login)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string>()

  if (isAuthenticated) return <Navigate to="/painel" replace />

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!login(email, password)) setError('E-mail ou senha incorretos.')
  }

  return (
    <main className={styles.page}>
      <title>Entrar no painel | PM Imports</title>
      <meta name="robots" content="noindex" />
      <img src={phoenix} alt="" width={1080} height={922} />
      <form className={styles.form} onSubmit={handleSubmit}>
        <h1>Painel da loja</h1>
        <p>Entre para cadastrar produtos, preços e estoque.</p>
        <Field label="E-mail">
          <input
            type="email"
            name="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>
        <Field label="Senha" error={error}>
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Field>
        <Button type="submit">
          <LogIn size={18} aria-hidden /> Entrar
        </Button>
        <Link to="/">Voltar para a loja</Link>
      </form>
    </main>
  )
}

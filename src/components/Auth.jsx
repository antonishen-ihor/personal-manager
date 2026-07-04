import { useState } from 'react'
import { supabase } from '../lib/supabase.js'

export default function Auth() {
  const [mode, setMode] = useState('signin') // signin | signup
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [info, setInfo] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setErr(''); setInfo(''); setBusy(true)
    try {
      if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
        if (error) throw error
      } else {
        const { data, error } = await supabase.auth.signUp({ email: email.trim(), password })
        if (error) throw error
        if (!data.session) {
          setInfo('Акаунт створено. Якщо увімкнено підтвердження — перевірте пошту, інакше просто увійдіть.')
          setMode('signin')
        }
      }
    } catch (e) {
      setErr(e.message || 'Помилка входу')
    }
    setBusy(false)
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-brand"><img src="/logo.svg" alt="antonishen" className="brand-logo" /></div>
        <h1 className="auth-title">{mode === 'signin' ? 'Вхід' : 'Реєстрація'}</h1>
        <p className="auth-sub">Керування проєктами — дані зберігаються у хмарі</p>

        <form className="form" onSubmit={submit}>
          <label className="field">
            <span className="field-label">Email</span>
            <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" autoFocus required />
          </label>
          <label className="field">
            <span className="field-label">Пароль</span>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" minLength={6} required />
          </label>

          {err && <div className="auth-err">{err}</div>}
          {info && <div className="auth-info">{info}</div>}

          <button className="btn primary" type="submit" disabled={busy}>
            {busy ? 'Зачекайте…' : mode === 'signin' ? 'Увійти' : 'Створити акаунт'}
          </button>
        </form>

        <button className="auth-switch" onClick={() => { setErr(''); setInfo(''); setMode(mode === 'signin' ? 'signup' : 'signin') }}>
          {mode === 'signin' ? 'Немає акаунта? Зареєструватися' : 'Уже є акаунт? Увійти'}
        </button>
      </div>
    </div>
  )
}

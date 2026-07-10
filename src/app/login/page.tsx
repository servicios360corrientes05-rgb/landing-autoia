'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [magicSent, setMagicSent] = useState(false)
  const [mode, setMode] = useState<'password' | 'magic'>('password')
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (mode === 'magic') {
      const { error } = await supabase.auth.signInWithOtp({ email })
      if (error) setError(error.message)
      else setMagicSent(true)
      setLoading(false)
      return
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/admin')
      router.refresh()
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">A</span>
            </div>
            <span className="text-2xl font-bold text-slate-900">AutoIA</span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Ingresar al Panel</h1>
          <p className="text-slate-500 mt-1">Accede a tu dashboard de concesionaria.</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          {magicSent ? (
            <div className="text-center py-6">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" /></svg>
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Revisa tu email</h3>
              <p className="text-sm text-slate-500">Te enviamos un link magico a <strong>{email}</strong>. Hace clic en el para ingresar.</p>
              <button onClick={() => setMagicSent(false)} className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">Volver al login</button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="tu@email.com" />
              </div>

              {mode === 'password' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Contrasena</label>
                  <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Tu contrasena" />
                </div>
              )}

              {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}

              <button type="submit" disabled={loading} className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-50">
                {loading ? 'Ingresando...' : mode === 'password' ? 'Ingresar' : 'Enviar Link Magico'}
              </button>

              <button type="button" onClick={() => { setMode(mode === 'password' ? 'magic' : 'password'); setError('') }} className="w-full text-center text-sm text-slate-500 hover:text-blue-600 transition-colors">
                {mode === 'password' ? 'Prefiero un link magico por email' : 'Prefiero usar mi contrasena'}
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          No tenes cuenta? <Link href="/#pricing" className="text-blue-600 hover:text-blue-700">Solicita acceso</Link>
        </p>
      </div>
    </div>
  )
}

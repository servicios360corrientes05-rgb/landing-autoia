'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function PartnersPage() {
  const [registrado, setRegistrado] = useState(false)
  const [codigoAfiliado, setCodigoAfiliado] = useState('')
  const [form, setForm] = useState({ nombre: '', email: '', empresa: '', canal: '' })

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    const codigo = form.empresa.toLowerCase().replace(/\s+/g, '').slice(0, 12) + Math.floor(Math.random() * 999)
    setCodigoAfiliado(codigo)
    setRegistrado(true)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/concesionarias/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold text-slate-900">AutoIA</span>
            </Link>
            <Link href="/concesionarias/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Inicio</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-50 text-purple-600 text-sm font-semibold rounded-full mb-4">
            Programa de Partners
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">
            Gana dinero recomendando AutoIA
          </h1>
          <p className="text-lg text-slate-500 mt-4 max-w-2xl mx-auto">
            Recomienda AutoIA a concesionarias colegas y gana comisiones por cada cliente que traigas. Sin limite de ganancias.
          </p>
        </div>

        {/* Beneficios */}
        <div className="grid sm:grid-cols-3 gap-6 mb-16">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="font-bold text-slate-900 mb-1">30% Recurrente</h3>
            <p className="text-sm text-slate-500">Gana el 30% de cada pago mensual de tus referidos. Mientras ellos paguen, vos cobras.</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
            </div>
            <h3 className="font-bold text-slate-900 mb-1">Link Unico</h3>
            <p className="text-sm text-slate-500">Recibi tu link personalizado para rastrear todas tus referencias automaticamente.</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </div>
            <h3 className="font-bold text-slate-900 mb-1">Dashboard en Vivo</h3>
            <p className="text-sm text-slate-500">Visualiza tus referidos, comisiones y pagos en un panel de control en tiempo real.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Registro */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
            {registrado ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" /></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Tu cuenta esta lista!</h3>
                <p className="text-sm text-slate-500 mb-4">Tu link de afiliado unico es:</p>
                <div className="bg-slate-100 rounded-xl px-4 py-3 font-mono text-sm text-slate-700 break-all">
                  autoia.com.ar/ref/{codigoAfiliado}
                </div>
                <p className="text-xs text-slate-400 mt-3">Compartilo con tus colegas. Cadena de cookie: 30 dias.</p>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Registrate como Partner</h2>
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nombre completo</label>
                    <input type="text" required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Martin Lopez" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="martin@concesionaria.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Empresa / Concesionaria</label>
                    <input type="text" required value={form.empresa} onChange={(e) => setForm({ ...form, empresa: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Concesionaria Lopez" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Principal canal de difusion</label>
                    <select value={form.canal} onChange={(e) => setForm({ ...form, canal: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                      <option value="">Selecciona</option>
                      <option value="instagram">Instagram</option>
                      <option value="youtube">YouTube</option>
                      <option value="linkedin">LinkedIn</option>
                      <option value="referidos">Referidos directos</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30">Unirme al Programa</button>
                </form>
              </>
            )}
          </div>

          {/* Dashboard demo */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Tu Panel de Comisiones</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-emerald-50 rounded-xl p-4 text-center">
                <p className="text-xs text-emerald-600 font-medium">Ganancia Total</p>
                <p className="text-2xl font-bold text-emerald-700 mt-1">$0</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 text-center">
                <p className="text-xs text-blue-600 font-medium">Referidos Activos</p>
                <p className="text-2xl font-bold text-blue-700 mt-1">0</p>
              </div>
            </div>
            <div className="border border-slate-100 rounded-xl overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-100">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Referidos Recientes</p>
              </div>
              <div className="p-6 text-center">
                <p className="text-sm text-slate-400">Tus referidos apareceran aqui cuando registres tu primer afiliado.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

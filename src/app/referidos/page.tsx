'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ReferidosPage() {
  const [enviado, setEnviado] = useState(false)
  const [form, setForm] = useState({
    tuNombre: '',
    tuEmail: '',
    colegaNombre: '',
    colegaEmail: '',
    colegaTelefono: '',
    colegaEmpresa: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setEnviado(true)
    try {
      await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'referral',
          nombre: form.tuNombre,
          email: form.tuEmail,
          colegaNombre: form.colegaNombre,
          colegaEmail: form.colegaEmail,
          colegaTelefono: form.colegaTelefono,
          colegaEmpresa: form.colegaEmpresa,
        }),
      })
    } catch {
      // El formulario ya muestra exito al usuario
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/concesionarias/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold text-slate-900">AutoIA</span>
            </Link>
            <Link
              href="/concesionarias/"
              className="text-sm text-slate-600 hover:text-slate-900 transition-colors duration-200"
            >
              Volver al Inicio
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-50 text-green-600 text-sm font-medium rounded-full mb-6">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
            </svg>
            Programa de Referidos
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight">
            Recomenda AutoIA,{' '}
            <span className="text-blue-600">gana 1 mes gratis.</span>
          </h1>

          <p className="mt-6 text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Si tu colega se suscribe a traves de tu referencia, vos te llevas 1 mes gratis de tu plan y ellos un 20% de descuento en su primer mes.
          </p>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Beneficio para ti */}
            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Para vos</h3>
              <p className="text-slate-600 leading-relaxed">
                <span className="font-bold text-blue-600">1 mes gratis</span> de tu plan actual. Sin letra chica, sin permanencia. Si referis a 3 colegas, son 3 meses gratis.
              </p>
            </div>

            {/* Beneficio para el colega */}
            <div className="bg-emerald-50 rounded-2xl p-8 border border-emerald-100">
              <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Para tu colega</h3>
              <p className="text-slate-600 leading-relaxed">
                <span className="font-bold text-emerald-600">20% de descuento</span> en su primer mes. Ademas recibe toda la onboarding personalizada.
              </p>
            </div>
          </div>

          {/* Como funciona */}
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-slate-900">Como funciona</h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mb-16">
            <div className="text-center">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-blue-600 font-bold">1</span>
              </div>
              <h4 className="font-semibold text-slate-900 text-sm mb-1">Completa el formulario</h4>
              <p className="text-xs text-slate-500">Dejanos los datos de tu colega concesionario.</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-blue-600 font-bold">2</span>
              </div>
              <h4 className="font-semibold text-slate-900 text-sm mb-1">Nuestro equipo lo contacta</h4>
              <p className="text-xs text-slate-500">Le explicamos el servicio y le aplicamos el descuento.</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-blue-600 font-bold">3</span>
              </div>
              <h4 className="font-semibold text-slate-900 text-sm mb-1">Ambos ganan</h4>
              <p className="text-xs text-slate-500">Vos tu mes gratis, tu colega su descuento del 20%.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-xl mx-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
            {enviado ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Referencia enviada!</h3>
                <p className="text-slate-500 text-sm mb-6">
                  Nuestro equipo contactara a tu colega en las proximas 24 horas. Si se suscribe, te avisaremos para activar tu mes gratis.
                </p>
                <Link
                  href="/concesionarias/"
                  className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl transition-all duration-300 ease-in-out hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30"
                >
                  Volver al Inicio
                </Link>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-slate-900 mb-1">Referi a tu colega</h3>
                <p className="text-sm text-slate-500 mb-6">Completa los datos y nos encargamos del resto.</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-100 pb-4 mb-2">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Tus datos</p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Tu nombre</label>
                        <input
                          type="text"
                          required
                          value={form.tuNombre}
                          onChange={(e) => setForm({ ...form, tuNombre: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          placeholder="Martin Lopez"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Tu email</label>
                        <input
                          type="email"
                          required
                          value={form.tuEmail}
                          onChange={(e) => setForm({ ...form, tuEmail: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          placeholder="martin@concesionaria.com"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Datos de tu colega</p>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Nombre del colega</label>
                        <input
                          type="text"
                          required
                          value={form.colegaNombre}
                          onChange={(e) => setForm({ ...form, colegaNombre: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          placeholder="Carlos Garcia"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email del colega</label>
                        <input
                          type="email"
                          required
                          value={form.colegaEmail}
                          onChange={(e) => setForm({ ...form, colegaEmail: e.target.value })}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          placeholder="carlos@otraconcesionaria.com"
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Telefono</label>
                          <input
                            type="tel"
                            value={form.colegaTelefono}
                            onChange={(e) => setForm({ ...form, colegaTelefono: e.target.value })}
                            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            placeholder="11-5555-1234"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Concesionaria</label>
                          <input
                            type="text"
                            value={form.colegaEmpresa}
                            onChange={(e) => setForm({ ...form, colegaEmpresa: e.target.value })}
                            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            placeholder="AutoCenter Rosario"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl transition-all duration-300 ease-in-out hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 mt-2"
                  >
                    Enviar Referencia
                  </button>
                  <p className="text-xs text-slate-400 text-center">
                    Solo contactamos a tu colega. No compartimos tus datos.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">A</span>
            </div>
            <span className="text-sm font-bold text-white">AutoIA</span>
          </div>
          <p className="text-sm text-slate-500">&copy; 2025 AutoIA. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

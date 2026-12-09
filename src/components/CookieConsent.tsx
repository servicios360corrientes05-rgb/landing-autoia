'use client'

import { useState, useEffect } from 'react'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [analyticsHabilitado, setAnalyticsHabilitado] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) setVisible(true)
  }, [])

  /* Mientras el cartel de cookies esta abierto, los tres circulos de la esquina
     se esconden: si no, en el celular quedan detras del cartel. */
  useEffect(() => {
    const raiz = document.documentElement
    if (visible) raiz.classList.add('cookies-abierto')
    else raiz.classList.remove('cookies-abierto')
    return () => raiz.classList.remove('cookies-abierto')
  }, [visible])

  const aceptarTodo = () => {
    localStorage.setItem('cookie-consent', 'all')
    setAnalyticsHabilitado(true)
    setVisible(false)
    // Activar GA y Pixel
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('cookie-consent-all'))
    }
  }

  const soloEsenciales = () => {
    localStorage.setItem('cookie-consent', 'essential')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 sm:p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-slate-200/50 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              <h3 className="font-semibold text-slate-900 text-[17px] sm:text-[21px]">Politica de Cookies</h3>
            </div>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Usamos cookies esenciales para el funcionamiento del sitio y cookies de analitica (Google Analytics, Meta Pixel) para mejorar tu experiencia.
              Al aceptar, habilitas las cookies de terceros para personalizar contenido y medir el rendimiento.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <button onClick={soloEsenciales} className="px-4 py-2.5 border border-slate-200 text-slate-600 text-[15px] font-semibold rounded-xl transition-all duration-200 hover:bg-slate-50 whitespace-nowrap">
              Solo Esenciales
            </button>
            <button onClick={aceptarTodo} className="px-4 py-2.5 bg-blue-600 text-white text-[15px] font-semibold rounded-xl transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 whitespace-nowrap">
              Aceptar Todas
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

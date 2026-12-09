'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function LoginPage() {
  const [panelUrl, setPanelUrl] = useState("https://panel006.rootneaz.com")

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hostname === "localhost") {
      setPanelUrl("http://localhost:3000")
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/concesionarias/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <span className="text-2xl font-bold text-slate-900">AutoIA</span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Ingreso a la Plataforma</h1>
          <p className="text-slate-500 mt-1 text-sm">Selecciona tu tipo de acceso para continuar.</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 space-y-4">
          
          {/* Opción 1: Dueño de Concesionaria */}
          <a
            href={`${panelUrl}/login`}
            className="block p-5 rounded-xl border-2 border-blue-600 bg-blue-50/50 hover:bg-blue-50 transition-all text-left group"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-blue-600">Panel de Control</p>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5 group-hover:text-blue-700">Dueños de Concesionaria</h3>
                <p className="text-xs text-slate-500 mt-1">Gestión de stock, tasador, cotizaciones y WhatsApp IA</p>
              </div>
              <span className="text-blue-600 font-bold text-xl group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </a>

          {/* Opción 2: SuperAdmin CEO */}
          <a
            href={`${panelUrl}/admin`}
            className="block p-5 rounded-xl border border-slate-200 bg-slate-900 text-white hover:bg-slate-800 transition-all text-left group"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-amber-400">Administración Central</p>
                <h3 className="text-lg font-bold text-white mt-0.5 group-hover:text-amber-300">Portal SuperAdmin (CEO) 🔒</h3>
                <p className="text-xs text-slate-400 mt-1">Métricas SaaS, auditoría de pagos MP, clientes y control global</p>
              </div>
              <span className="text-amber-400 font-bold text-xl group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </a>

          <div className="pt-2 text-center">
            <Link href="/concesionarias/#pricing" className="text-xs text-blue-600 hover:text-blue-700 font-medium">
              ¿No tenés una cuenta aún? Elegí el plan para tu concesionaria
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          © 2025 AutoIA. Infraestructura y Panel en <span className="font-semibold text-slate-600">panel006.rootneaz.com</span>
        </p>
      </div>
    </div>
  )
}


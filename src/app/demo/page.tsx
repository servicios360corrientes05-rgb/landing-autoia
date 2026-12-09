'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const autosDemo = [
  { id: 1, marca: 'Toyota', modelo: 'Hilux SRV', anio: 2023, km: 45000, precio: 28500000, estado: 'disponible', color: '#ffffff' },
  { id: 2, marca: 'Fiat', modelo: 'Cronos Precision', anio: 2024, km: 12000, precio: 14200000, estado: 'reservado', color: '#1e40af' },
  { id: 3, marca: 'Volkswagen', modelo: 'Amarok V6', anio: 2022, km: 68000, precio: 32800000, estado: 'disponible', color: '#111827' },
  { id: 4, marca: 'Chevrolet', modelo: 'Onix Premier', anio: 2024, km: 8000, precio: 16900000, estado: 'vendido', color: '#dc2626' },
  { id: 5, marca: 'Toyota', modelo: 'Corolla Cross', anio: 2023, km: 32000, precio: 24100000, estado: 'disponible', color: '#65a30d' },
  { id: 6, marca: 'Hyundai', modelo: 'Tucson 2.0', anio: 2024, km: 5000, precio: 29700000, estado: 'disponible', color: '#334155' },
]

const leadsDemo = [
  { nombre: 'Roberto Garcia', auto: 'Toyota Hilux', fecha: '2025-07-08', estado: 'nuevo' },
  { nombre: 'Laura Martinez', auto: 'Fiat Cronos', fecha: '2025-07-08', estado: 'contactado' },
  { nombre: 'Pedro Sanchez', auto: 'VW Amarok', fecha: '2025-07-07', estado: 'cita-agendada' },
  { nombre: 'Maria Rodriguez', auto: 'Chevrolet Onix', fecha: '2025-07-07', estado: 'nuevo' },
]

export default function DemoPage() {
  const [tiempoRestante, setTiempoRestante] = useState(600)
  const [bloqueado, setBloqueado] = useState(false)
  const [pestana, setPestana] = useState<'stock' | 'leads' | 'config'>('stock')

  useEffect(() => {
    const timer = setInterval(() => {
      setTiempoRestante((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          setBloqueado(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const minutos = Math.floor(tiempoRestante / 60)
  const segundos = tiempoRestante % 60

  if (bloqueado) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Se acabó el tiempo de prueba</h1>
          <p className="text-slate-500 mb-6">Tu demo de 10 minutos ha expirado. Para seguir usando el panel, elegí un plan.</p>
          <Link href="/concesionarias/#pricing" className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30">
            Ver Planes y Precios
          </Link>
        </div>
      </div>
    )
  }

  const formatEstado = (e: string) => {
    const map: Record<string, { label: string; color: string }> = {
      disponible: { label: 'Disponible', color: 'bg-green-100 text-green-700' },
      reservado: { label: 'Reservado', color: 'bg-yellow-100 text-yellow-700' },
      vendido: { label: 'Vendido', color: 'bg-red-100 text-red-700' },
      nuevo: { label: 'Nuevo', color: 'bg-blue-100 text-blue-700' },
      contactado: { label: 'Contactado', color: 'bg-yellow-100 text-yellow-700' },
      'cita-agendada': { label: 'Cita Agendada', color: 'bg-green-100 text-green-700' },
    }
    return map[e] || { label: e, color: 'bg-slate-100 text-slate-700' }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-lg font-bold text-slate-900">AutoIA Panel</span>
              <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-[10px] font-bold rounded-full uppercase">Demo</span>
            </div>
            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                tiempoRestante < 120 ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'
              }`}>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {minutos}:{segundos.toString().padStart(2, '0')}
              </div>
              <Link href="/concesionarias/#pricing" className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg transition-all duration-300 hover:bg-blue-700">
                Contratar Plan
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-56 bg-white border-r border-slate-200 min-h-[calc(100vh-64px)] hidden lg:block p-4">
          <nav className="space-y-1">
            {[
              { id: 'stock' as const, label: 'Stock', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
              { id: 'leads' as const, label: 'Leads', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
              { id: 'config' as const, label: 'Configuracion', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z' },
            ].map((item) => (
              <button key={item.id} onClick={() => setPestana(item.id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${pestana === item.id ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} /></svg>
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 sm:p-8">
          {pestana === 'stock' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Stock de Vehiculos</h1>
                <button className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg transition-all duration-300 hover:bg-blue-700">+ Nuevo Vehiculo</button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {autosDemo.map((auto) => {
                  const est = formatEstado(auto.estado)
                  return (
                    <div key={auto.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                      <div className="h-32 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center" style={{ backgroundColor: auto.color + '15' }}>
                        <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: auto.color + '30' }}>
                          <span className="text-2xl font-bold" style={{ color: auto.color }}>{auto.marca[0]}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-bold text-slate-900 text-sm">{auto.marca} {auto.modelo}</h3>
                            <p className="text-xs text-slate-400">{auto.anio} - {auto.km.toLocaleString('es-AR')} km</p>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${est.color}`}>{est.label}</span>
                        </div>
                        <p className="text-lg font-bold text-slate-900 mt-2">${(auto.precio / 1000000).toFixed(1)}M</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {pestana === 'leads' && (
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-6">Leads del Bot</h1>
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Cliente</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Auto</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Fecha</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leadsDemo.map((lead, i) => {
                      const est = formatEstado(lead.estado)
                      return (
                        <tr key={i} className="border-b border-slate-100 last:border-0">
                          <td className="px-4 py-3 text-sm font-medium text-slate-900">{lead.nombre}</td>
                          <td className="px-4 py-3 text-sm text-slate-500">{lead.auto}</td>
                          <td className="px-4 py-3 text-sm text-slate-400">{lead.fecha}</td>
                          <td className="px-4 py-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${est.color}`}>{est.label}</span></td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {pestana === 'config' && (
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-6">Configuracion</h1>
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h2 className="font-bold text-slate-900 mb-4">Datos de la Concesionaria</h2>
                <div className="space-y-4 max-w-lg">
                  <div><label className="block text-sm font-medium text-slate-700 mb-1">Nombre</label><input type="text" defaultValue="Mi Concesionaria Demo" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" /></div>
                  <div><label className="block text-sm font-medium text-slate-700 mb-1">Email</label><input type="email" defaultValue="demo@autoia.com.ar" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" /></div>
                  <div><label className="block text-sm font-medium text-slate-700 mb-1">Telefono WhatsApp</label><input type="tel" defaultValue="+54 11 5555-1234" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" /></div>
                  <button className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl transition-all duration-300 hover:bg-blue-700">Guardar Cambios</button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'

const autosInit = [
  { id: 1, marca: 'Toyota', modelo: 'Hilux SRV 4x4', anio: 2023, km: 45000, precio: 28500000, estado: 'disponible', color: '#111827' },
  { id: 2, marca: 'Fiat', modelo: 'Cronos Precision', anio: 2024, km: 12000, precio: 14200000, estado: 'reservado', color: '#1e40af' },
  { id: 3, marca: 'Volkswagen', modelo: 'Amarok V6', anio: 2022, km: 68000, precio: 32800000, estado: 'disponible', color: '#374151' },
  { id: 4, marca: 'Chevrolet', modelo: 'Onix Premier', anio: 2024, km: 8000, precio: 16900000, estado: 'vendido', color: '#dc2626' },
  { id: 5, marca: 'Toyota', modelo: 'Corolla Cross', anio: 2023, km: 32000, precio: 24100000, estado: 'disponible', color: '#65a30d' },
  { id: 6, marca: 'Hyundai', modelo: 'Tucson 2.0 GL', anio: 2024, km: 5000, precio: 29700000, estado: 'disponible', color: '#475569' },
]

const estados: Record<string, { label: string; color: string }> = {
  disponible: { label: 'Disponible', color: 'bg-green-100 text-green-700' },
  reservado: { label: 'Reservado', color: 'bg-yellow-100 text-yellow-700' },
  vendido: { label: 'Vendido', color: 'bg-red-100 text-red-700' },
}

export default function StockPage() {
  const [autos, setAutos] = useState(autosInit)
  const [filtro, setFiltro] = useState('todos')

  const filtrados = filtro === 'todos' ? autos : autos.filter((a) => a.estado === filtro)

  const cambiarEstado = (id: number, nuevoEstado: string) => {
    setAutos((prev) => prev.map((a) => a.id === id ? { ...a, estado: nuevoEstado } : a))
  }

  return (
    <div className="p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Stock de Vehiculos</h1>
          <p className="text-sm text-slate-500 mt-1">{autos.length} vehiculos en inventario.</p>
        </div>
        <button className="px-4 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30">+ Nuevo Vehiculo</button>
      </div>

      {/* Filtros */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {['todos', 'disponible', 'reservado', 'vendido'].map((f) => (
          <button key={f} onClick={() => setFiltro(f)} className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${filtro === f ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
            {f === 'todos' ? 'Todos' : estados[f].label} ({f === 'todos' ? autos.length : autos.filter((a) => a.estado === f).length})
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtrados.map((auto) => {
          const est = estados[auto.estado]
          return (
            <div key={auto.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="h-36 flex items-center justify-center" style={{ backgroundColor: auto.color + '15' }}>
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
                <div className="flex gap-2 mt-3">
                  <select value={auto.estado} onChange={(e) => cambiarEstado(auto.id, e.target.value)} className="flex-1 px-2 py-1.5 border border-slate-200 rounded-lg text-xs bg-white">
                    <option value="disponible">Disponible</option>
                    <option value="reservado">Reservado</option>
                    <option value="vendido">Vendido</option>
                  </select>
                  <button className="px-3 py-1.5 text-slate-400 hover:text-slate-600 transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

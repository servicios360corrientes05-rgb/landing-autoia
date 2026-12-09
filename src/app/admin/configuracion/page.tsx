'use client'

import { useState } from 'react'

const colores = [
  { nombre: 'Azul', value: '#2563EB', ring: 'ring-blue-200' },
  { nombre: 'Verde', value: '#16A34A', ring: 'ring-green-200' },
  { nombre: 'Rojo', value: '#DC2626', ring: 'ring-red-200' },
  { nombre: 'Purpura', value: '#9333EA', ring: 'ring-purple-200' },
  { nombre: 'Naranja', value: '#EA580C', ring: 'ring-orange-200' },
  { nombre: 'Dorado', value: '#CA8A04', ring: 'ring-yellow-200' },
]

const plantillas = [
  {
    id: 'premium',
    nombre: 'Premium',
    descripcion: 'Fondo oscuro, detalles dorados, sensacion de lujo.',
    gradiente: 'from-slate-900 to-slate-700',
    icono: 'star',
  },
  {
    id: 'clasica',
    nombre: 'Clasica',
    descripcion: 'Limpio, profesional, confianza corporativa.',
    gradiente: 'from-blue-600 to-blue-800',
    icono: 'building',
  },
  {
    id: 'deportiva',
    nombre: 'Deportiva',
    descripcion: 'Colores vibrantes, energia, dinamismo visual.',
    gradiente: 'from-red-600 to-red-800',
    icono: 'bolt',
  },
]

export default function ConfiguracionPage() {
  const [colorSeleccionado, setColorSeleccionado] = useState(colores[0].value)
  const [plantillaSeleccionada, setPlantillaSeleccionada] = useState('clasica')
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [guardado, setGuardado] = useState(false)

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => setLogoPreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  const handleGuardar = () => {
    setGuardado(true)
    setTimeout(() => setGuardado(false), 2500)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200 z-40 hidden lg:block">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-lg font-bold text-slate-900">AutoIA</span>
          </div>
        </div>
        <nav className="p-4 space-y-1">
          <a href="/concesionarias/admin" className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-600 rounded-lg hover:bg-slate-50 transition-colors duration-200">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Dashboard
          </a>
          <a href="/concesionarias/admin/stock" className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-600 rounded-lg hover:bg-slate-50 transition-colors duration-200">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            Stock
          </a>
          <a href="/concesionarias/admin/leads" className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-600 rounded-lg hover:bg-slate-50 transition-colors duration-200">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Leads
          </a>
          <a href="/concesionarias/admin/configuracion" className="flex items-center gap-3 px-3 py-2.5 text-sm text-white bg-blue-600 rounded-lg font-medium">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Configuracion
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 p-6 sm:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Apariencia</h1>
            <p className="text-sm text-slate-500 mt-1">Personaliza la apariencia de tu concesionaria.</p>
          </div>

          {/* Logo */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Logo de tu Concesionaria</h2>
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
                {logoPreview ? (
                  <img src={logoPreview} alt="Logo" className="w-full h-full object-contain" />
                ) : (
                  <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                )}
              </div>
              <div>
                <label className="inline-block px-4 py-2 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg cursor-pointer transition-all duration-300 ease-in-out hover:bg-slate-200 hover:-translate-y-0.5">
                  Subir Logo
                  <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                </label>
                <p className="text-xs text-slate-400 mt-2">PNG, JPG o SVG. Max 2MB.</p>
              </div>
            </div>
          </div>

          {/* Color Principal */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Color Principal</h2>
            <div className="flex flex-wrap gap-3">
              {colores.map((color) => (
                <button
                  key={color.value}
                  onClick={() => setColorSeleccionado(color.value)}
                  className={`w-12 h-12 rounded-full transition-all duration-300 ease-in-out hover:scale-110 ${
                    colorSeleccionado === color.value
                      ? `ring-4 ${color.ring} ring-offset-2 scale-110`
                      : 'hover:ring-2 hover:ring-slate-200 hover:ring-offset-1'
                  }`}
                  style={{ backgroundColor: color.value }}
                  title={color.nombre}
                />
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-3">Seleccionado: <span className="font-medium text-slate-600">{colores.find(c => c.value === colorSeleccionado)?.nombre}</span></p>
          </div>

          {/* Plantilla de Web */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Plantilla de Web</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {plantillas.map((plantilla) => (
                <button
                  key={plantilla.id}
                  onClick={() => setPlantillaSeleccionada(plantilla.id)}
                  className={`text-left rounded-2xl border-2 transition-all duration-300 ease-in-out overflow-hidden ${
                    plantillaSeleccionada === plantilla.id
                      ? 'border-blue-600 ring-2 ring-blue-100 shadow-lg'
                      : 'border-slate-200 hover:border-slate-300 hover:shadow-md'
                  }`}
                >
                  <div className={`h-24 bg-gradient-to-br ${plantilla.gradiente} flex items-center justify-center`}>
                    {plantilla.icono === 'star' && (
                      <svg className="w-8 h-8 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    )}
                    {plantilla.icono === 'building' && (
                      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    )}
                    {plantilla.icono === 'bolt' && (
                      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="font-bold text-slate-900 text-sm">{plantilla.nombre}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{plantilla.descripcion}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Boton Guardar */}
          <div className="flex justify-end">
            <button
              onClick={handleGuardar}
              className={`px-8 py-3 font-semibold rounded-xl transition-all duration-300 ease-in-out ${
                guardado
                  ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                  : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5'
              }`}
            >
              {guardado ? (
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                  </svg>
                  Guardado
                </span>
              ) : (
                'Guardar Cambios'
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

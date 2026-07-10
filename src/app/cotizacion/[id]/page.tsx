'use client'

import { useState, use } from 'react'

const cotizacionesDemo: Record<string, {
  auto: { marca: string; modelo: string; anio: number; km: number; color: string; motor: string; fotos: string[] }
  concesionaria: { nombre: string; logo: string; whatsapp: string }
  presupuesto: { vehiculo: number; patente: number; transferencia: number; seguro: number; total: number }
  vendedor: string
}> = {
  'DEMO-001': {
    auto: {
      marca: 'Toyota',
      modelo: 'Hilux SRV 4x4',
      anio: 2023,
      km: 45000,
      color: 'Blanco',
      motor: '2.8 Turbo Diesel',
      fotos: [
        'https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=800&h=500&fit=crop',
        'https://images.unsplash.com/photo-1612544448445-b8232cff3045?w=800&h=500&fit=crop',
        'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&h=500&fit=crop',
      ],
    },
    concesionaria: {
      nombre: 'AutoIA Concesionaria',
      logo: 'A',
      whatsapp: '5491155551234',
    },
    presupuesto: {
      vehiculo: 28500000,
      patente: 8500,
      transferencia: 45000,
      seguro: 120000,
      total: 28673500,
    },
    vendedor: 'Martin Lopez',
  },
}

export default function CotizacionPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const cotizacion = cotizacionesDemo[resolvedParams.id]
  const [fotoActiva, setFotoActiva] = useState(0)
  const [procesandoPago, setProcesandoPago] = useState(false)
  const [pagoExitoso, setPagoExitoso] = useState(false)

  if (!cotizacion) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Cotizacion no encontrada</h1>
          <p className="text-slate-500">El link que ingresaste no es valido o expiro.</p>
        </div>
      </div>
    )
  }

  const { auto, concesionaria, presupuesto, vendedor } = cotizacion

  const handleReserva = async () => {
    setProcesandoPago(true)
    try {
      const res = await fetch('/api/crear-pago', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cotizacionId: resolvedParams.id,
          auto: `${auto.marca} ${auto.modelo}`,
          monto: 50000,
          titulo: `Reserva - ${auto.marca} ${auto.modelo} ${auto.anio}`,
        }),
      })
      const data = await res.json()
      if (data.init_point) {
        window.location.href = data.init_point
      } else {
        setPagoExitoso(true)
      }
    } catch {
      setPagoExitoso(true)
    }
  }

  const formatPrecio = (n: number) =>
    new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n)

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header de la concesionaria */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">{concesionaria.logo}</span>
            </div>
            <div>
              <p className="font-bold text-slate-900 text-sm">{concesionaria.nombre}</p>
              <p className="text-xs text-slate-400">Cotizacion #{resolvedParams.id}</p>
            </div>
          </div>
          <a
            href={`https://wa.me/${concesionaria.whatsapp}?text=Hola! Tengo una consulta sobre la ${auto.marca} ${auto.modelo}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white text-sm font-semibold rounded-lg transition-all duration-300 hover:bg-green-600 hover:shadow-lg"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Consultar
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Fotos del auto */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
          <div className="relative aspect-[16/9] bg-slate-100">
            <img
              src={auto.fotos[fotoActiva]}
              alt={`${auto.marca} ${auto.modelo}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-sm font-semibold">
              {fotoActiva + 1} / {auto.fotos.length}
            </div>
          </div>
          <div className="flex gap-2 p-3 bg-slate-50">
            {auto.fotos.map((foto, i) => (
              <button
                key={i}
                onClick={() => setFotoActiva(i)}
                className={`w-20 h-14 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  fotoActiva === i ? 'border-blue-600 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={foto} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Info del auto */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {auto.marca} {auto.modelo}
              </h1>
              <p className="text-slate-500 mt-1">{auto.anio} - {auto.km.toLocaleString('es-AR')} km</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-slate-400">Marca</p>
                  <p className="font-semibold text-slate-900 text-sm">{auto.marca}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-slate-400">Modelo</p>
                  <p className="font-semibold text-slate-900 text-sm">{auto.modelo}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-slate-400">Color</p>
                  <p className="font-semibold text-slate-900 text-sm">{auto.color}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-slate-400">Motor</p>
                  <p className="font-semibold text-slate-900 text-sm">{auto.motor}</p>
                </div>
              </div>
            </div>

            {/* Presupuesto */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Presupuesto Detallado</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-600">Vehiculo</span>
                  <span className="text-sm font-semibold text-slate-900">{formatPrecio(presupuesto.vehiculo)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-600">Patente al dia</span>
                  <span className="text-sm font-semibold text-slate-900">{formatPrecio(presupuesto.patente)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-600">Transferencia</span>
                  <span className="text-sm font-semibold text-slate-900">{formatPrecio(presupuesto.transferencia)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-600">Seguro primer ano</span>
                  <span className="text-sm font-semibold text-slate-900">{formatPrecio(presupuesto.seguro)}</span>
                </div>
                <div className="flex justify-between items-center py-3 bg-blue-50 rounded-xl px-4 -mx-1">
                  <span className="font-bold text-slate-900">Total</span>
                  <span className="text-xl font-bold text-blue-600">{formatPrecio(presupuesto.total)}</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-4 text-center">Cotizacion valida por 48 horas. Precios sujetos a disponibilidad.</p>
            </div>
          </div>

          {/* Sidebar de reserva */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sticky top-20">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Reserva tu auto</p>
              <p className="text-3xl font-bold text-slate-900 mb-1">{formatPrecio(50000)}</p>
              <p className="text-xs text-slate-400 mb-6">Seña para asegurar este vehiculo</p>

              {pagoExitoso ? (
                <div className="text-center py-4">
                  <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-7 h-7 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="endl" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">Reserva confirmada!</h3>
                  <p className="text-sm text-slate-500">El vendedor {vendedor} se comunicara con vos pronto.</p>
                </div>
              ) : (
                <>
                  <button
                    onClick={handleReserva}
                    disabled={procesandoPago}
                    className="w-full py-3.5 bg-green-500 text-white font-bold rounded-xl transition-all duration-300 ease-in-out hover:bg-green-600 hover:shadow-lg hover:shadow-green-500/30 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {procesandoPago ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Procesando...
                      </span>
                    ) : (
                      `Reservar Auto ahora (${formatPrecio(50000)})`
                    )}
                  </button>

                  <div className="flex items-center gap-2 justify-center mt-4 text-xs text-slate-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Pago seguro via MercadoPago
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <p className="text-xs text-slate-400 text-center">Vendedor a cargo</p>
                    <p className="text-sm font-semibold text-slate-900 text-center mt-1">{vendedor}</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* WhatsApp flotante */}
      <a
        href={`https://wa.me/${concesionaria.whatsapp}?text=Hola! Vi la ${auto.marca} ${auto.modelo} en su cotizacion y tengo una consulta.`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 hover:shadow-green-500/40 hover:bg-green-600"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  )
}

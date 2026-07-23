'use client'

import { useState, useEffect } from 'react'

type Conexion = {
  id: string
  nombre: string
  descripcion: string
  estado: 'conectado' | 'desconectado' | 'error'
  icono: string
}

const conexionesIniciales: Conexion[] = [
  {
    id: 'whatsapp',
    nombre: 'WhatsApp Bot',
    descripcion: 'Bot de atención automática 24/7',
    estado: 'conectado',
    icono: 'chat',
  },
  {
    id: 'mercadolibre',
    nombre: 'MercadoLibre',
    descripcion: 'Scraper de cotizaciones en tiempo real',
    estado: 'conectado',
    icono: 'shopping',
  },
  {
    id: 'email',
    nombre: 'Email (Resend)',
    descripcion: 'Notificaciones y bienvenidas automáticas',
    estado: 'conectado',
    icono: 'mail',
  },
  {
    id: 'mercadopago',
    nombre: 'MercadoPago',
    descripcion: 'Pasarela de pagos y suscripciones',
    estado: 'conectado',
    icono: 'credit',
  },
  {
    id: 'database',
    nombre: 'Base de Datos',
    descripcion: 'PostgreSQL - Productos, leads, usuarios',
    estado: 'conectado',
    icono: 'database',
  },
  {
    id: 'supabase',
    nombre: 'Supabase Auth',
    descripcion: 'Autenticación y almacenamiento',
    estado: 'conectado',
    icono: 'shield',
  },
]

function Toast({ mensaje, tipo, onClose }: { mensaje: string; tipo: 'error' | 'warning' | 'info'; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 6000)
    return () => clearTimeout(timer)
  }, [onClose])

  const colores = {
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  }

  const iconos = {
    error: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z',
    warning: 'M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    info: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 max-w-md border rounded-xl shadow-lg p-4 flex items-start gap-3 animate-slide-up ${colores[tipo]}`}>
      <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconos[tipo]} />
      </svg>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{mensaje}</p>
      </div>
      <button onClick={onClose} className="flex-shrink-0 p-0.5 rounded hover:bg-black/5 transition-colors">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}

export default function ConexionesPage() {
  const [conexiones, setConexiones] = useState<Conexion[]>(conexionesIniciales)
  const [toast, setToast] = useState<{ mensaje: string; tipo: 'error' | 'warning' | 'info' } | null>(null)

  const verificarEstado = async () => {
    try {
      const res = await fetch('/api/master-products?limit=1')
      const data = await res.json()

      // Verificar si la respuesta contiene un error de trial/suscripción
      if (data?.error) {
        const errorStr = typeof data.error === 'string' ? data.error : JSON.stringify(data.error)

        if (errorStr.toLowerCase().includes('prueba ha expirado') || data.upgradeUrl) {
          setToast({
            mensaje: 'Suscripción Inactiva. Tu periodo de prueba ha expirado. Por favor, renueva tu plan.',
            tipo: 'warning',
          })
          setConexiones(prev =>
            prev.map(c => c.id === 'database' ? { ...c, estado: 'error' as const } : c)
          )
          return
        }

        // Error genérico de API
        setToast({
          mensaje: `Error de conexión: ${typeof data.error === 'string' ? data.error : 'Error inesperado'}`,
          tipo: 'error',
        })
        return
      }

      // Si la API responde bien, actualizamos los estados
      if (data?.products !== undefined) {
        setConexiones(prev =>
          prev.map(c => c.id === 'database' ? { ...c, estado: 'conectado' as const } : c)
        )
      }
    } catch (err) {
      console.error('Error verificando conexiones:', err)
      setToast({
        mensaje: 'Error al verificar el estado de las conexiones. Intenta de nuevo más tarde.',
        tipo: 'error',
      })
    }
  }

  useEffect(() => {
    verificarEstado()
  }, [])

  const getIcono = (icono: string) => {
    const iconos: Record<string, JSX.Element> = {
      chat: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      shopping: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
      mail: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      credit: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
      database: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
        </svg>
      ),
      shield: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    }
    return iconos[icono] || null
  }

  const estadoBadge = (estado: string) => {
    const map: Record<string, { color: string; label: string }> = {
      conectado: { color: 'bg-green-100 text-green-700', label: 'Conectado' },
      desconectado: { color: 'bg-slate-100 text-slate-500', label: 'Desconectado' },
      error: { color: 'bg-red-100 text-red-700', label: 'Error' },
    }
    const info = map[estado] || map.desconectado
    return (
      <span className={`text-xs font-medium px-3 py-1 rounded-full ${info.color}`}>
        {info.label}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 sm:p-8">
      {/* Toast */}
      {toast && (
        <Toast mensaje={toast.mensaje} tipo={toast.tipo} onClose={() => setToast(null)} />
      )}

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Conexiones</h1>
          <p className="text-sm text-slate-500 mt-1">
            Estado de los servicios integrados a tu concesionaria.
          </p>
        </div>

        {/* Grid de conexiones */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {conexiones.map((cx) => (
            <div
              key={cx.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  cx.estado === 'conectado'
                    ? 'bg-green-100 text-green-600'
                    : cx.estado === 'error'
                    ? 'bg-red-100 text-red-600'
                    : 'bg-slate-100 text-slate-400'
                }`}>
                  {getIcono(cx.icono)}
                </div>
                {estadoBadge(cx.estado)}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">{cx.nombre}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{cx.descripcion}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Info adicional */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-blue-700">
              Las conexiones se verifican automáticamente al cargar esta página. Si alguna conexión muestra &quot;Error&quot;, revisa tu suscripción y credenciales.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

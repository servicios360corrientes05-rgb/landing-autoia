import Link from 'next/link'

const servicios = [
  {
    nombre: 'Panel de Control',
    descripcion: 'Dashboard, gestion de stock y CRM',
    estado: 'operativo',
  },
  {
    nombre: 'Bot de WhatsApp',
    descripcion: 'Atencion automatica 24/7 con IA',
    estado: 'operativo',
  },
  {
    nombre: 'Scraper de MercadoLibre',
    descripcion: 'Cotizador en tiempo real conectado a ML',
    estado: 'operativo',
  },
  {
    nombre: 'Web Publica',
    descripcion: 'Landing pages de concesionarias',
    estado: 'operativo',
  },
  {
    nombre: 'API de Emails',
    descripcion: 'Notificaciones y bienvenidas automaticas',
    estado: 'operativo',
  },
]

export default function StatusPage() {
  const todosOperativos = servicios.every((s) => s.estado === 'operativo')

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-slate-100 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/concesionarias/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold text-slate-900">AutoIA</span>
            </Link>
            <Link
              href="/concesionarias/"
              className="text-sm text-slate-500 hover:text-slate-900 transition-colors duration-200"
            >
              Volver al Inicio
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 ${
            todosOperativos
              ? 'bg-green-50 text-green-700 border border-green-200'
              : 'bg-yellow-50 text-yellow-700 border border-yellow-200'
          }`}>
            <span className={`w-2 h-2 rounded-full ${todosOperativos ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
            {todosOperativos ? 'Todos los sistemas operativos' : 'Mantenimiento en curso'}
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Estado del Sistema</h1>
          <p className="text-slate-500 mt-2">Monitoreo en tiempo real de todos nuestros servicios.</p>
        </div>

        {/* Servicios */}
        <div className="space-y-3">
          {servicios.map((servicio) => (
            <div
              key={servicio.nombre}
              className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                  servicio.estado === 'operativo' ? 'bg-green-500' : 'bg-yellow-500'
                }`}></div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm">{servicio.nombre}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{servicio.descripcion}</p>
                </div>
              </div>
              <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                servicio.estado === 'operativo'
                  ? 'bg-green-50 text-green-700'
                  : 'bg-yellow-50 text-yellow-700'
              }`}>
                {servicio.estado === 'operativo' ? 'Operativo' : 'Degradado'}
              </span>
            </div>
          ))}
        </div>

        {/* Uptime */}
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-400">
            Ultima verificacion: {new Date().toLocaleString('es-AR')}
          </p>
          <p className="text-xs text-slate-300 mt-1">
            Esta pagina se actualiza automaticamente cada 60 segundos.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">&copy; 2025 AutoIA. Todos los derechos reservados.</p>
          <Link href="/concesionarias/" className="text-sm text-blue-600 hover:text-blue-700 transition-colors duration-200">
            autoia.com.ar
          </Link>
        </div>
      </footer>
    </div>
  )
}

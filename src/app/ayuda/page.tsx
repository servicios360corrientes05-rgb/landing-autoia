'use client'

import { useState } from 'react'
import Link from 'next/link'

const categorias = [
  {
    id: 'whatsapp',
    titulo: 'WhatsApp Bot',
    icono: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    color: 'bg-emerald-100 text-emerald-600',
    articulos: [
      {
        titulo: 'Como conectar mi numero de WhatsApp',
        contenido: 'Ingresa a Configuracion > WhatsApp y escanea el codigo QR con tu telefono. El proceso toma menos de 2 minutos. Asegurate de tener WhatsApp Business instalado en tu celular.',
      },
      {
        titulo: 'El bot no esta respondiendo, que hago?',
        contenido: 'Primero verifica que tu numero este conectado en Configuracion > WhatsApp (debe mostrar "Conectado" en verde). Si el problema persiste, reinicia la conexion desde el boton "Reconectar". Si continua, contacta soporte.',
      },
      {
        titulo: 'Puedo cambiar el mensaje de bienvenida del bot?',
        contenido: 'Si! Ve a Configuracion > WhatsApp > Mensajes y edita el "Mensaje de Bienvenida". Podes usar variables como {nombre} y {auto} para personalizarlo.',
      },
    ],
  },
  {
    id: 'cotizador',
    titulo: 'Cotizador de Precios',
    icono: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    color: 'bg-blue-100 text-blue-600',
    articulos: [
      {
        titulo: 'De donde salen los precios del cotizador?',
        contenido: 'El cotizador se conecta en tiempo real a MercadoLibre y analiza los precios de publicaciones activas de tu marca y modelo. La IA calcula un precio justo basado en anio, km y condicion.',
      },
      {
        titulo: 'Puedo ajustar los precios manualmente?',
        contenido: 'Si! El cotizador sugiere un precio, pero vos tenes la ultima palabra. Podes aplicar tu propio margen en Configuracion > Cotizador > Margen por defecto.',
      },
      {
        titulo: 'Cada cuanto se actualizan los precios?',
        contenido: 'Los precios se actualizan automaticamente cada vez que un cliente solicita una cotizacion. No hay cache ni datos desactualizados.',
      },
    ],
  },
  {
    id: 'stock',
    titulo: 'Gestion de Stock',
    icono: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    color: 'bg-purple-100 text-purple-600',
    articulos: [
      {
        titulo: 'Como agrego un auto al stock?',
        contenido: 'Ve a Stock > Nuevo Vehiculo, completa los datos (marca, modelo, anio, km, precio) y subi las fotos. El sistema automaticamente lo publicara en tu web.',
      },
      {
        titulo: 'Puedo sincronizar con otros portales?',
        contenido: 'Si! AutoIA se integra con MercadoLibre, Autocosmos y otros portales principales. Ve a Configuracion > Integraciones para activar las conexiones.',
      },
    ],
  },
  {
    id: 'usuarios',
    titulo: 'Usuarios y Permisos',
    icono: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    color: 'bg-orange-100 text-orange-600',
    articulos: [
      {
        titulo: 'Como creo usuarios para mis vendedores?',
        contenido: 'Ve a Configuracion > Usuarios > Nuevo Usuario. Ingresa el email del vendedor, asignale un rol (Vendedor o Administrador) y enviale la invitacion. Recibira un email con sus datos de acceso.',
      },
      {
        titulo: 'Que roles estan disponibles?',
        contenido: 'Tenemos 3 roles: Administrador (acceso total), Vendedor (ve stock y leads propios) y Visualizador (solo lectura). Podes crear roles personalizados en la version Premium.',
      },
    ],
  },
  {
    id: 'facturacion',
    titulo: 'Facturacion y Pagos',
    icono: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
      </svg>
    ),
    color: 'bg-red-100 text-red-600',
    articulos: [
      {
        titulo: 'Como puedo pagar mi suscripcion?',
        contenido: 'Aceptamos tarjeta de credito, debito y transferencia bancaria. Los pagos se procesan automaticamente el dia 1 de cada mes. Podes configurar tu medio de pago en Configuracion > Facturacion.',
      },
      {
        titulo: 'Puedo cancelar en cualquier momento?',
        contenido: 'Si, no hay contratos ni permanencia. Cancelas cuando quieras desde Configuracion > Facturacion > Cancelar plan. Tu acceso se mantiene hasta el final del periodo ya pagado.',
      },
      {
        titulo: 'Recibo factura por mi pago?',
        contenido: 'Si, automaticamente recibis una factura A o B por cada pago. Las podes descargar desde Configuracion > Facturacion > Historial de pagos.',
      },
    ],
  },
]

export default function AyudaPage() {
  const [categoriaActiva, setCategoriaActiva] = useState(categorias[0].id)
  const [articuloAbierto, setArticuloAbierto] = useState<number | null>(null)

  const categoria = categorias.find((c) => c.id === categoriaActiva)!

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/concesionarias/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold text-slate-900">AutoIA</span>
            </Link>
            <Link href="/concesionarias/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors duration-200">
              Volver al Inicio
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">Centro de Ayuda</h1>
          <p className="text-lg text-slate-500 mt-3">Encontrá respuestas a las preguntas mas frecuentes.</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar de categorias */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-2 sticky top-24">
              {categorias.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { setCategoriaActiva(cat.id); setArticuloAbierto(null) }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                    categoriaActiva === cat.id
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className={cat.color}>{cat.icono}</span>
                  <span className="text-sm">{cat.titulo}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Articulos */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3">
                <span className={categoria.color}>{categoria.icono}</span>
                <h2 className="text-lg font-bold text-slate-900">{categoria.titulo}</h2>
              </div>

              <div className="divide-y divide-slate-100">
                {categoria.articulos.map((articulo, i) => (
                  <div key={i}>
                    <button
                      onClick={() => setArticuloAbierto(articuloAbierto === i ? null : i)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors duration-200"
                    >
                      <span className="text-sm font-medium text-slate-900 pr-4">{articulo.titulo}</span>
                      <svg
                        className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                          articuloAbierto === i ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {articuloAbierto === i && (
                      <div className="px-6 pb-4 text-sm text-slate-500 leading-relaxed">
                        {articulo.contenido}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Contacto */}
            <div className="mt-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 text-center">
              <h3 className="font-bold text-slate-900 mb-2">No encontraste lo que buscabas?</h3>
              <p className="text-sm text-slate-500 mb-4">Nuestro equipo esta listo para ayudarte.</p>
              <a
                href="mailto:soporte@autoia.com.ar"
                className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl transition-all duration-300 ease-in-out hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30"
              >
                Contactar Soporte
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

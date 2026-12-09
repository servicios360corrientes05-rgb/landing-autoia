'use client'
export const dynamic = 'force-dynamic'

const stats = [
  { label: 'Vehiculos en Stock', value: '24', change: '+3', changeType: 'up', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', color: 'blue' },
  { label: 'Leads este Mes', value: '47', change: '+12', changeType: 'up', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', color: 'green' },
  { label: 'Ventas Cerradas', value: '8', change: '+2', changeType: 'up', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: 'purple' },
  { label: 'Consultas Bot (24h)', value: '31', change: '+5', changeType: 'up', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z', color: 'emerald' },
]

const leadsRecientes = [
  { nombre: 'Roberto Garcia', auto: 'Toyota Hilux', estado: 'nuevo', fecha: 'Hace 2h' },
  { nombre: 'Laura Martinez', auto: 'Fiat Cronos', estado: 'contactado', fecha: 'Hace 4h' },
  { nombre: 'Pedro Sanchez', auto: 'VW Amarok', estado: 'cita', fecha: 'Ayer' },
  { nombre: 'Maria Rodriguez', auto: 'Chevrolet Onix', estado: 'nuevo', fecha: 'Ayer' },
  { nombre: 'Carlos Fernandez', auto: 'Toyota Corolla Cross', estado: 'vendido', fecha: 'Hace 3 dias' },
]

const estadoColors: Record<string, string> = {
  nuevo: 'bg-blue-100 text-blue-700',
  contactado: 'bg-yellow-100 text-yellow-700',
  cita: 'bg-green-100 text-green-700',
  vendido: 'bg-emerald-100 text-emerald-700',
}

const estadoLabels: Record<string, string> = {
  nuevo: 'Nuevo',
  contactado: 'Contactado',
  cita: 'Cita Agendada',
  vendido: 'Vendido',
}

export default function AdminDashboard() {
  return (
    <div className="p-6 sm:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Resumen de tu concesionaria.</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-${stat.color}-100`}>
                <svg className={`w-5 h-5 text-${stat.color}-600`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} /></svg>
              </div>
              <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{stat.change}</span>
            </div>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Leads recientes */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center">
            <h2 className="font-bold text-slate-900 text-sm">Leads Recientes</h2>
            <a href="/concesionarias/admin/leads" className="text-xs text-blue-600 hover:text-blue-700 font-medium">Ver todos</a>
          </div>
          <div className="divide-y divide-slate-100">
            {leadsRecientes.map((lead, i) => (
              <div key={i} className="px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0"><span className="text-slate-600 text-xs font-bold">{lead.nombre[0]}</span></div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{lead.nombre}</p>
                    <p className="text-xs text-slate-400">{lead.auto}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${estadoColors[lead.estado]}`}>{estadoLabels[lead.estado]}</span>
                  <span className="text-xs text-slate-400 hidden sm:block">{lead.fecha}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actividad del Bot */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h2 className="font-bold text-slate-900 text-sm mb-4">Actividad del Bot (24h)</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1"><span className="text-slate-500">Mensajes recibidos</span><span className="font-semibold text-slate-900">31</span></div>
              <div className="h-2 bg-slate-100 rounded-full"><div className="h-2 bg-blue-500 rounded-full" style={{ width: '78%' }}></div></div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1"><span className="text-slate-500">Citas agendadas</span><span className="font-semibold text-slate-900">6</span></div>
              <div className="h-2 bg-slate-100 rounded-full"><div className="h-2 bg-green-500 rounded-full" style={{ width: '45%' }}></div></div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1"><span className="text-slate-500">Cotizaciones enviadas</span><span className="font-semibold text-slate-900">12</span></div>
              <div className="h-2 bg-slate-100 rounded-full"><div className="h-2 bg-purple-500 rounded-full" style={{ width: '60%' }}></div></div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1"><span className="text-slate-500">Tasa de conversion</span><span className="font-semibold text-slate-900">19%</span></div>
              <div className="h-2 bg-slate-100 rounded-full"><div className="h-2 bg-emerald-500 rounded-full" style={{ width: '19%' }}></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

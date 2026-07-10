'use client'

import { useState } from 'react'

const leadsInit = [
  { id: 1, nombre: 'Roberto Garcia', email: 'roberto@gmail.com', tel: '11-5555-1234', auto: 'Toyota Hilux', budget: 30000000, estado: 'nuevo', canal: 'bot-whatsapp', fecha: '2025-07-08 14:30' },
  { id: 2, nombre: 'Laura Martinez', email: 'laura@outlook.com', tel: '11-6666-5678', auto: 'Fiat Cronos', budget: 15000000, estado: 'contactado', canal: 'web', fecha: '2025-07-08 10:15' },
  { id: 3, nombre: 'Pedro Sanchez', email: 'pedro@yahoo.com', tel: '11-7777-9012', auto: 'VW Amarok', budget: 35000000, estado: 'cita', canal: 'bot-whatsapp', fecha: '2025-07-07 16:45' },
  { id: 4, nombre: 'Maria Rodriguez', email: 'maria@gmail.com', tel: '11-8888-3456', auto: 'Chevrolet Onix', budget: 18000000, estado: 'nuevo', canal: 'referido', fecha: '2025-07-07 09:00' },
  { id: 5, nombre: 'Carlos Fernandez', email: 'carlos@hotmail.com', tel: '11-9999-7890', auto: 'Toyota Corolla Cross', budget: 25000000, estado: 'vendido', canal: 'web', fecha: '2025-07-05 11:20' },
  { id: 6, nombre: 'Ana Lopez', email: 'ana@gmail.com', tel: '11-1111-2345', auto: 'Hyundai Tucson', budget: 31000000, estado: 'contactado', canal: 'bot-whatsapp', fecha: '2025-07-06 15:30' },
]

const estados: Record<string, { label: string; color: string }> = {
  nuevo: { label: 'Nuevo', color: 'bg-blue-100 text-blue-700' },
  contactado: { label: 'Contactado', color: 'bg-yellow-100 text-yellow-700' },
  cita: { label: 'Cita Agendada', color: 'bg-green-100 text-green-700' },
  vendido: { label: 'Vendido', color: 'bg-emerald-100 text-emerald-700' },
}

const canales: Record<string, string> = {
  'bot-whatsapp': 'Bot WhatsApp',
  web: 'Web',
  referido: 'Referido',
}

export default function LeadsPage() {
  const [leads, setLeads] = useState(leadsInit)
  const [filtro, setFiltro] = useState('todos')

  const filtrados = filtro === 'todos' ? leads : leads.filter((l) => l.estado === filtro)

  const cambiarEstado = (id: number, nuevoEstado: string) => {
    setLeads((prev) => prev.map((l) => l.id === id ? { ...l, estado: nuevoEstado } : l))
  }

  return (
    <div className="p-6 sm:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Leads / Contactos</h1>
        <p className="text-sm text-slate-500 mt-1">{leads.length} contactos en total.</p>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {['todos', 'nuevo', 'contactado', 'cita', 'vendido'].map((f) => (
          <button key={f} onClick={() => setFiltro(f)} className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${filtro === f ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
            {f === 'todos' ? 'Todos' : estados[f].label} ({f === 'todos' ? leads.length : leads.filter((l) => l.estado === f).length})
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase">Cliente</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase hidden sm:table-cell">Auto Interes</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase hidden md:table-cell">Canal</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase">Estado</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase hidden lg:table-cell">Fecha</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((lead) => {
                const est = estados[lead.estado]
                return (
                  <tr key={lead.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0"><span className="text-slate-600 text-xs font-bold">{lead.nombre[0]}</span></div>
                        <div>
                          <p className="font-medium text-slate-900">{lead.nombre}</p>
                          <p className="text-xs text-slate-400">{lead.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600 hidden sm:table-cell">{lead.auto}</td>
                    <td className="px-4 py-3 hidden md:table-cell"><span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{canales[lead.canal]}</span></td>
                    <td className="px-4 py-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${est.color}`}>{est.label}</span></td>
                    <td className="px-4 py-3 text-xs text-slate-400 hidden lg:table-cell">{lead.fecha}</td>
                    <td className="px-4 py-3">
                      <select value={lead.estado} onChange={(e) => cambiarEstado(lead.id, e.target.value)} className="px-2 py-1 border border-slate-200 rounded-lg text-xs bg-white">
                        <option value="nuevo">Nuevo</option>
                        <option value="contactado">Contactado</option>
                        <option value="cita">Cita Agendada</option>
                        <option value="vendido">Vendido</option>
                      </select>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'

const usuariosInit = [
  { id: 1, nombre: 'Daniel Admin', email: 'daniel@autoia.com.ar', rol: 'admin', estado: 'activo', ultimoAcceso: 'Ahora' },
  { id: 2, nombre: 'Martin Lopez', email: 'martin@autoia.com.ar', rol: 'vendedor', estado: 'activo', ultimoAcceso: 'Hace 2h' },
  { id: 3, nombre: 'Laura Garcia', email: 'laura@autoia.com.ar', rol: 'vendedor', estado: 'activo', ultimoAcceso: 'Ayer' },
  { id: 4, nombre: 'Pedro Sanchez', email: 'pedro@autoia.com.ar', rol: 'visualizador', estado: 'inactivo', ultimoAcceso: 'Hace 5 dias' },
]

const roles: Record<string, { label: string; color: string }> = {
  admin: { label: 'Administrador', color: 'bg-purple-100 text-purple-700' },
  vendedor: { label: 'Vendedor', color: 'bg-blue-100 text-blue-700' },
  visualizador: { label: 'Visualizador', color: 'bg-slate-100 text-slate-600' },
}

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState(usuariosInit)
  const [mostrarModal, setMostrarModal] = useState(false)
  const [nuevoUsuario, setNuevoUsuario] = useState({ nombre: '', email: '', rol: 'vendedor' })

  const handleCrear = (e: React.FormEvent) => {
    e.preventDefault()
    setUsuarios((prev) => [...prev, {
      id: prev.length + 1,
      nombre: nuevoUsuario.nombre,
      email: nuevoUsuario.email,
      rol: nuevoUsuario.rol,
      estado: 'activo',
      ultimoAcceso: 'Nunca',
    }])
    setNuevoUsuario({ nombre: '', email: '', rol: 'vendedor' })
    setMostrarModal(false)
  }

  const eliminarUsuario = (id: number) => {
    setUsuarios((prev) => prev.filter((u) => u.id !== id))
  }

  return (
    <div className="p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Usuarios</h1>
          <p className="text-sm text-slate-500 mt-1">{usuarios.length} usuarios registrados.</p>
        </div>
        <button onClick={() => setMostrarModal(true)} className="px-4 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30">+ Nuevo Usuario</button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase">Usuario</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase">Rol</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase hidden sm:table-cell">Estado</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase hidden md:table-cell">Ultimo Acceso</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((user) => {
                const rol = roles[user.rol]
                return (
                  <tr key={user.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0"><span className="text-slate-600 text-xs font-bold">{user.nombre[0]}</span></div>
                        <div>
                          <p className="font-medium text-slate-900">{user.nombre}</p>
                          <p className="text-xs text-slate-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${rol.color}`}>{rol.label}</span></td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className={`w-2 h-2 rounded-full inline-block mr-1.5 ${user.estado === 'activo' ? 'bg-green-500' : 'bg-slate-300'}`}></span>
                      <span className="text-xs text-slate-600">{user.estado === 'activo' ? 'Activo' : 'Inactivo'}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400 hidden md:table-cell">{user.ultimoAcceso}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => eliminarUsuario(user.id)} className="p-1 text-slate-400 hover:text-red-600 transition-colors" title="Eliminar">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {mostrarModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMostrarModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Nuevo Usuario</h3>
            <form onSubmit={handleCrear} className="space-y-4">
              <div><label className="block text-sm font-medium text-slate-700 mb-1">Nombre</label><input type="text" required value={nuevoUsuario.nombre} onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, nombre: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-slate-700 mb-1">Email</label><input type="email" required value={nuevoUsuario.email} onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, email: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-sm font-medium text-slate-700 mb-1">Rol</label><select value={nuevoUsuario.rol} onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, rol: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-white"><option value="admin">Administrador</option><option value="vendedor">Vendedor</option><option value="visualizador">Visualizador</option></select></div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setMostrarModal(false)} className="flex-1 py-2.5 border border-slate-200 text-slate-600 font-semibold rounded-xl">Cancelar</button>
                <button type="submit" className="flex-1 py-2.5 bg-blue-600 text-white font-semibold rounded-xl transition-all duration-300 hover:bg-blue-700">Crear Usuario</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-8">
          <svg className="w-12 h-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>

        <h1 className="text-6xl font-bold text-slate-900 mb-4">404</h1>

        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          Parece que te quedaste sin nafta.
        </h2>

        <p className="text-lg text-slate-500 leading-relaxed mb-8">
          Te perdiste en el camino, pero no te preocupes. Nuestra IA conoce la ruta de regreso.
        </p>

        <Link
          href="/concesionarias/"
          className="inline-block px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl transition-all duration-300 ease-in-out hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5"
        >
          Volver al Inicio
        </Link>
      </div>
    </div>
  )
}

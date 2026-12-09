import Link from 'next/link'
import { getAllPosts } from '@/lib/blog'

export const metadata = {
  title: 'Blog - AutoIA | Noticias y Guias para Concesionarias',
  description: 'Articulos, guias y tendencias sobre inteligencia artificial, ventas automotor y gestion de concesionarias.',
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/concesionarias/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold text-slate-900">AutoIA</span>
            </Link>
            <Link href="/concesionarias/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">Volver al Inicio</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900">Blog</h1>
          <p className="text-lg text-slate-500 mt-3">Guias, noticias y estrategias para vender mas.</p>
        </div>

        <div className="space-y-8">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
              <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full">{post.category}</span>
                  <span className="text-xs text-slate-400">{new Date(post.date).toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{post.title}</h2>
                <p className="text-slate-500 mt-2 leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center gap-2 mt-4">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-[10px] font-bold">{post.author[0]}</span>
                  </div>
                  <span className="text-xs text-slate-400">{post.author}</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}

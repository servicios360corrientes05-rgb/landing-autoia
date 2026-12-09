import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllPosts, getPostBySlug } from '@/lib/blog'

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: `${post.title} - AutoIA Blog`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: 'article' },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const categoryColors: Record<string, string> = {
    Ventas: 'bg-emerald-100 text-emerald-700',
    Guia: 'bg-blue-100 text-blue-700',
    Tendencias: 'bg-purple-100 text-purple-700',
    IA: 'bg-violet-100 text-violet-700',
    default: 'bg-slate-100 text-slate-700',
  }

  const catColor = categoryColors[post.category] || categoryColors.default

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/concesionarias/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold text-slate-900">AutoIA</span>
            </Link>
            <Link href="/concesionarias/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors font-medium">Inicio</Link>
          </div>
        </div>
      </nav>

      {/* Hero del artículo */}
      <header className="pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <span className={`px-3 py-1.5 text-xs font-bold rounded-full uppercase tracking-wider ${catColor}`}>
              {post.category}
            </span>
            <span className="text-sm text-slate-400">
              {new Date(post.date).toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 leading-[1.15] tracking-tight">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-100">
            <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md shadow-blue-500/20">
              <span className="text-white text-sm font-bold">{post.author[0]}</span>
            </div>
            <div>
              <p className="font-semibold text-slate-900 text-sm">{post.author}</p>
              <p className="text-slate-400 text-xs">Autor en AutoIA</p>
            </div>
          </div>
        </div>
      </header>

      {/* Contenido del artículo */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="prose-blog" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

        {/* CTA al final del artículo */}
        <div className="mt-16 relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800"></div>
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 800 300" fill="none">
              <circle cx="700" cy="50" r="200" fill="white" />
              <circle cx="100" cy="250" r="150" fill="white" />
            </svg>
          </div>
          <div className="relative px-8 py-12 text-center">
            <h3 className="text-2xl font-bold text-white mb-3">Queres implementar esto en tu concesionaria?</h3>
            <p className="text-blue-100 text-sm mb-8 max-w-md mx-auto">
              Starta tu prueba gratis de 7 dias sin tarjeta de credito. Setup en 5 minutos.
            </p>
            <Link
              href="/concesionarias/"
              className="inline-block px-8 py-3.5 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-all duration-300 hover:shadow-xl hover:shadow-white/20 hover:-translate-y-0.5"
            >
              Ver Planes
            </Link>
          </div>
        </div>

        {/* Navegación inferior */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex items-center justify-between">
          <Link href="/concesionarias/blog" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors group">
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver al Blog
          </Link>
          <Link href="/concesionarias/" className="text-sm text-slate-400 hover:text-slate-600 transition-colors">
            Ir al Inicio
          </Link>
        </div>
      </article>
    </div>
  )
}

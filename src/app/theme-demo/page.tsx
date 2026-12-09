import Link from 'next/link'

interface ThemeStyles {
  main: string
  nav: string
  navText: string
  hero: string
  heroTitle: string
  heroSubtitle: string
  cardContainer: string
  cardImage: string
  cardContent: string
  cardTitle: string
  cardPrice: string
  buttonPrimary: string
}

function getThemeStyles(themeName: string | undefined): ThemeStyles {
  const theme = themeName?.toLowerCase() || ''

  switch (theme) {
    case 'visionary':
      return {
        main: 'bg-[#0a0a0a] min-h-screen text-white font-sans',
        nav: 'bg-black/80 backdrop-blur-md border-b border-white/10',
        navText: 'text-white font-bold tracking-widest uppercase',
        hero: 'pt-32 pb-20 px-6 text-center',
        heroTitle: 'text-6xl md:text-8xl font-black tracking-tighter text-white',
        heroSubtitle: 'text-gray-400 mt-6 text-xl max-w-2xl mx-auto',
        cardContainer: 'bg-[#111] border border-white/5 rounded-none overflow-hidden group hover:border-white/20 transition-colors',
        cardImage: 'aspect-[16/9] bg-gray-800 relative overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700',
        cardContent: 'p-8',
        cardTitle: 'text-2xl font-bold tracking-tight text-white mb-2',
        cardPrice: 'text-xl text-gray-400 font-light',
        buttonPrimary: 'bg-white text-black font-bold uppercase tracking-widest px-8 py-4 text-sm hover:bg-gray-200 transition-colors',
      }
    case 'bento dealer':
      return {
        main: 'bg-[#F5F5F7] min-h-screen text-gray-900 font-sans',
        nav: 'bg-white/80 backdrop-blur-xl border-b border-gray-200',
        navText: 'text-gray-900 font-semibold',
        hero: 'pt-24 pb-16 px-6 text-center max-w-4xl mx-auto',
        heroTitle: 'text-5xl md:text-7xl font-semibold tracking-tight text-gray-900',
        heroSubtitle: 'text-gray-500 mt-4 text-2xl font-medium',
        cardContainer: 'bg-white rounded-[2rem] p-4 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300',
        cardImage: 'aspect-video bg-gray-100 rounded-[1.5rem] overflow-hidden',
        cardContent: 'pt-6 pb-2 px-2',
        cardTitle: 'text-xl font-semibold text-gray-900',
        cardPrice: 'text-lg text-gray-500 mt-1',
        buttonPrimary: 'bg-[#0071E3] text-white font-medium rounded-full px-8 py-3 hover:bg-[#0077ED] transition-colors',
      }
    case 'speedway':
      return {
        main: 'bg-black min-h-screen text-white font-sans',
        nav: 'bg-black border-b border-green-500/30',
        navText: 'text-green-400 font-black italic tracking-widest',
        hero: 'pt-24 pb-16 px-6 text-left border-b border-green-500/20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-green-900/40 via-black to-black',
        heroTitle: 'text-5xl md:text-8xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 uppercase -skew-x-6',
        heroSubtitle: 'text-gray-400 mt-4 text-lg uppercase tracking-widest font-mono',
        cardContainer: 'bg-[#0a0a0a] rounded-xl overflow-hidden border-2 border-transparent hover:border-green-500 transition-colors duration-300 transform hover:-skew-x-2',
        cardImage: 'aspect-[4/3] bg-gray-900',
        cardContent: 'p-6 bg-black border-t border-green-500/20',
        cardTitle: 'text-2xl font-black italic uppercase text-white',
        cardPrice: 'text-xl text-green-400 font-mono mt-2',
        buttonPrimary: 'bg-green-500 text-black font-black uppercase italic px-8 py-3 hover:bg-green-400 skew-x-[-10deg]',
      }
    case 'heritage':
      return {
        main: 'bg-[#F9F6F0] min-h-screen text-[#2C3E50] font-serif',
        nav: 'bg-[#F9F6F0] border-b border-[#E8E1D5]',
        navText: 'text-[#2C3E50] font-bold tracking-widest uppercase text-sm',
        hero: 'pt-32 pb-24 px-6 text-center max-w-3xl mx-auto',
        heroTitle: 'text-5xl md:text-6xl text-[#1A252F] leading-tight',
        heroSubtitle: 'text-[#7F8C8D] mt-6 text-lg italic font-light',
        cardContainer: 'bg-white border border-[#E8E1D5] shadow-sm hover:shadow-md transition-shadow duration-500 group',
        cardImage: 'aspect-[4/3] bg-[#E8E1D5] overflow-hidden',
        cardContent: 'p-8 text-center',
        cardTitle: 'text-2xl text-[#2C3E50] mb-3',
        cardPrice: 'text-lg text-[#D4AF37]',
        buttonPrimary: 'bg-transparent border border-[#2C3E50] text-[#2C3E50] uppercase tracking-widest text-xs px-8 py-4 hover:bg-[#2C3E50] hover:text-white transition-colors duration-300',
      }
    case 'urban flow':
      return {
        main: 'bg-[#e0e5ec] min-h-screen text-gray-700 font-sans',
        nav: 'bg-[#e0e5ec] shadow-[5px_5px_10px_#a3b1c6,-5px_-5px_10px_#ffffff]',
        navText: 'text-gray-700 font-bold',
        hero: 'pt-24 pb-16 px-6 text-center',
        heroTitle: 'text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-gray-600 to-gray-800',
        heroSubtitle: 'text-gray-500 mt-4 text-xl',
        cardContainer: 'bg-[#e0e5ec] rounded-[2rem] p-6 shadow-[9px_9px_16px_rgb(163,177,198,0.6),-9px_-9px_16px_rgba(255,255,255,0.5)] transition-all hover:shadow-[inset_6px_6px_10px_0_rgba(163,177,198,0.7),inset_-6px_-6px_10px_0_rgba(255,255,255,0.8)] cursor-pointer',
        cardImage: 'aspect-video bg-gray-300 rounded-xl shadow-[inset_4px_4px_8px_rgba(163,177,198,0.5),inset_-4px_-4px_8px_rgba(255,255,255,0.5)] overflow-hidden',
        cardContent: 'pt-6 pb-2',
        cardTitle: 'text-xl font-bold text-gray-800',
        cardPrice: 'text-lg text-blue-600 font-semibold mt-1',
        buttonPrimary: 'bg-[#e0e5ec] text-blue-600 font-bold rounded-full px-8 py-3 shadow-[5px_5px_10px_#a3b1c6,-5px_-5px_10px_#ffffff] hover:shadow-[inset_4px_4px_8px_#a3b1c6,inset_-4px_-4px_8px_#ffffff] transition-all',
      }
    case 'trust & go':
      return {
        main: 'bg-slate-50 min-h-screen text-slate-900 font-sans',
        nav: 'bg-blue-900 text-white shadow-md',
        navText: 'text-white font-bold',
        hero: 'bg-blue-900 text-white pt-20 pb-24 px-6 text-center relative overflow-hidden',
        heroTitle: 'text-4xl md:text-6xl font-bold mb-4 relative z-10',
        heroSubtitle: 'text-blue-100 text-xl relative z-10',
        cardContainer: 'bg-white rounded-xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform duration-300 overflow-hidden',
        cardImage: 'aspect-video bg-slate-200',
        cardContent: 'p-6',
        cardTitle: 'text-xl font-bold text-slate-900 mb-2',
        cardPrice: 'text-2xl font-bold text-blue-600',
        buttonPrimary: 'bg-blue-600 text-white font-bold rounded-lg px-8 py-3 hover:bg-blue-700 transition-colors w-full shadow-lg shadow-blue-500/30',
      }
    case 'flash promo':
      return {
        main: 'bg-white min-h-screen text-black font-sans',
        nav: 'bg-red-600 border-b-4 border-yellow-400',
        navText: 'text-white font-black italic uppercase text-xl',
        hero: 'bg-red-600 pt-16 pb-20 px-6 text-center',
        heroTitle: 'text-6xl md:text-8xl font-black italic text-white uppercase drop-shadow-lg',
        heroSubtitle: 'text-yellow-400 mt-4 text-2xl font-bold uppercase tracking-widest',
        cardContainer: 'bg-white border-4 border-red-600 relative overflow-hidden group hover:scale-105 transition-transform duration-200',
        cardImage: 'aspect-square bg-gray-200',
        cardContent: 'p-4 bg-gray-50 border-t-4 border-red-600 text-center',
        cardTitle: 'text-2xl font-black uppercase mb-1',
        cardPrice: 'text-3xl font-black text-red-600 bg-yellow-400 inline-block px-4 py-1 -skew-x-6',
        buttonPrimary: 'bg-yellow-400 text-red-900 border-2 border-red-900 font-black uppercase text-xl px-8 py-4 hover:bg-white transition-colors',
      }
    case 'glass gallery':
      return {
        main: 'bg-gradient-to-br from-indigo-900 via-purple-900 to-black min-h-screen text-white font-sans',
        nav: 'bg-white/10 backdrop-blur-lg border-b border-white/20',
        navText: 'text-white font-light tracking-widest text-lg',
        hero: 'pt-24 pb-20 px-6 text-center',
        heroTitle: 'text-5xl md:text-7xl font-light text-white drop-shadow-2xl',
        heroSubtitle: 'text-indigo-200 mt-6 text-xl font-light',
        cardContainer: 'bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 overflow-hidden',
        cardImage: 'aspect-video bg-black/30',
        cardContent: 'p-6',
        cardTitle: 'text-xl font-medium text-white mb-2',
        cardPrice: 'text-2xl font-light text-indigo-300',
        buttonPrimary: 'bg-white/20 backdrop-blur-md border border-white/30 text-white font-medium rounded-full px-8 py-3 hover:bg-white/30 transition-all',
      }
    case 'eco drive':
      return {
        main: 'bg-emerald-50 min-h-screen text-emerald-950 font-sans',
        nav: 'bg-white/80 backdrop-blur-md',
        navText: 'text-emerald-700 font-bold',
        hero: 'pt-24 pb-20 px-6 text-center',
        heroTitle: 'text-5xl md:text-6xl font-bold text-emerald-900',
        heroSubtitle: 'text-emerald-700/80 mt-4 text-xl',
        cardContainer: 'bg-white rounded-3xl p-3 shadow-xl shadow-emerald-900/5 border border-emerald-100 hover:shadow-2xl hover:shadow-emerald-900/10 transition-shadow duration-500',
        cardImage: 'aspect-[4/3] bg-emerald-100 rounded-2xl overflow-hidden',
        cardContent: 'p-6',
        cardTitle: 'text-2xl font-bold text-emerald-900 mb-2',
        cardPrice: 'text-lg text-emerald-600 font-semibold',
        buttonPrimary: 'bg-emerald-600 text-white font-semibold rounded-full px-8 py-4 shadow-lg shadow-emerald-600/30 hover:bg-emerald-700 hover:shadow-emerald-600/40 transition-all',
      }
    case 'ferrari':
      return {
        main: 'bg-[#0a0a0a] min-h-screen text-white font-sans',
        nav: 'bg-black/90 backdrop-blur-md border-b border-red-600/30',
        navText: 'text-white font-black italic tracking-widest uppercase',
        hero: 'pt-32 pb-24 px-6 text-center bg-gradient-to-b from-red-900/20 via-[#0a0a0a] to-[#0a0a0a]',
        heroTitle: 'text-5xl md:text-8xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-white via-red-500 to-red-700 uppercase tracking-tighter',
        heroSubtitle: 'text-gray-400 mt-6 text-xl font-light italic tracking-wide',
        cardContainer: 'bg-[#111] border border-red-600/20 rounded-2xl overflow-hidden hover:border-red-500/60 hover:shadow-[0_0_30px_rgba(220,38,38,0.15)] transition-all duration-500 group',
        cardImage: 'aspect-[4/3] bg-gradient-to-br from-red-950/50 to-black relative overflow-hidden',
        cardContent: 'p-6',
        cardTitle: 'text-2xl font-black text-white uppercase tracking-tight italic mb-2',
        cardPrice: 'text-xl text-red-500 font-bold',
        buttonPrimary: 'bg-red-600 text-white font-black uppercase italic px-8 py-3 text-sm tracking-widest hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/40 transition-all -skew-x-3',
      }
    case 'apple':
      return {
        main: 'bg-[#f5f5f7] min-h-screen text-gray-900 font-sans',
        nav: 'bg-white/70 backdrop-blur-xl border-b border-gray-200/50',
        navText: 'text-gray-900 font-semibold tracking-tight',
        hero: 'pt-28 pb-20 px-6 text-center max-w-4xl mx-auto',
        heroTitle: 'text-5xl md:text-7xl font-semibold tracking-tight text-gray-900',
        heroSubtitle: 'text-gray-500 mt-4 text-2xl font-normal',
        cardContainer: 'bg-white rounded-3xl p-4 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300',
        cardImage: 'aspect-video bg-gray-100 rounded-2xl overflow-hidden',
        cardContent: 'pt-5 pb-1 px-1',
        cardTitle: 'text-xl font-semibold text-gray-900',
        cardPrice: 'text-lg text-gray-500 mt-1',
        buttonPrimary: 'bg-[#0071E3] text-white font-medium rounded-full px-8 py-3 hover:bg-[#0077ED] transition-colors',
      }
    case 'tesla':
      return {
        main: 'bg-[#111111] min-h-screen text-white font-sans',
        nav: 'bg-[#111111]/90 backdrop-blur-md border-b border-white/10',
        navText: 'text-white font-medium tracking-widest uppercase text-sm',
        hero: 'pt-32 pb-24 px-6 text-center',
        heroTitle: 'text-6xl md:text-8xl font-normal text-white tracking-tight',
        heroSubtitle: 'text-gray-400 mt-6 text-xl font-light',
        cardContainer: 'bg-[#1a1a1a] border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-500 group',
        cardImage: 'aspect-[4/3] bg-[#222] relative overflow-hidden',
        cardContent: 'p-6',
        cardTitle: 'text-xl font-medium text-white mb-2 tracking-wide',
        cardPrice: 'text-lg text-gray-400 font-light',
        buttonPrimary: 'bg-white text-black font-medium px-8 py-3 text-sm rounded-full hover:bg-gray-200 transition-colors',
      }
    case 'airbnb':
      return {
        main: 'bg-[#fafafa] min-h-screen text-gray-900 font-sans',
        nav: 'bg-white border-b border-gray-200',
        navText: 'text-gray-900 font-semibold',
        hero: 'pt-28 pb-20 px-6 text-center max-w-4xl mx-auto',
        heroTitle: 'text-5xl md:text-6xl text-gray-900 leading-tight',
        heroSubtitle: 'text-gray-500 mt-4 text-xl font-normal',
        cardContainer: 'bg-white rounded-3xl shadow-sm border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group',
        cardImage: 'aspect-[4/3] bg-gray-100 relative overflow-hidden',
        cardContent: 'p-6',
        cardTitle: 'text-xl font-medium text-gray-900',
        cardPrice: 'text-lg text-gray-900 font-semibold mt-1',
        buttonPrimary: 'bg-gradient-to-r from-[#FF385C] to-[#E31C5F] text-white font-semibold rounded-xl px-8 py-3 hover:shadow-lg hover:shadow-[#FF385C]/30 transition-all',
      }
    default:
      return {
        main: 'bg-white min-h-screen text-gray-900 font-sans',
        nav: 'bg-white border-b border-gray-200',
        navText: 'text-gray-900 font-bold',
        hero: 'pt-20 pb-16 px-6 text-center',
        heroTitle: 'text-4xl font-bold',
        heroSubtitle: 'text-gray-600 mt-4',
        cardContainer: 'bg-white rounded-lg shadow border border-gray-200',
        cardImage: 'aspect-video bg-gray-200',
        cardContent: 'p-4',
        cardTitle: 'text-xl font-bold',
        cardPrice: 'text-lg font-semibold text-blue-600',
        buttonPrimary: 'bg-blue-600 text-white rounded-md px-6 py-2',
      }
  }
}

const autosDemo = [
  { id: 1, marca: 'Tesla', modelo: 'Model 3 Performance', precio: 'U$D 45.000', specs: 'Eléctrico • 2024' },
  { id: 2, marca: 'Porsche', modelo: '911 Carrera', precio: 'U$D 180.000', specs: 'Nafta • 2023' },
  { id: 3, marca: 'Toyota', modelo: 'Hilux SRX', precio: 'U$D 35.000', specs: 'Diesel • 2024' },
  { id: 4, marca: 'Audi', modelo: 'e-tron GT', precio: 'U$D 120.000', specs: 'Eléctrico • 2024' },
  { id: 5, marca: 'BMW', modelo: 'M4 Competition', precio: 'U$D 135.000', specs: 'Nafta • 2023' },
  { id: 6, marca: 'Volvo', modelo: 'XC40 Recharge', precio: 'U$D 65.000', specs: 'Híbrido • 2024' }
]

export default function ThemeDemoPage({ searchParams }: { searchParams: { theme?: string } }) {
  const themeName = searchParams.theme || 'Visionary'
  const styles = getThemeStyles(themeName)

  return (
    <div className={styles.main}>
      <div className="bg-slate-900 text-white px-4 py-2 flex justify-between items-center text-xs font-mono border-b border-slate-700 relative z-[100]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          Modo Demostración Activo: <span className="font-bold text-blue-400">{themeName}</span>
        </div>
        <Link href="/concesionarias/#estilos" className="bg-white/10 hover:bg-white/20 px-3 py-1 rounded transition-colors">
          ← Volver al Catálogo
        </Link>
      </div>

      <nav className={`px-6 py-4 flex justify-between items-center ${styles.nav}`}>
        <div className={styles.navText}>AutoMax</div>
        <div className="hidden md:flex gap-6">
          <a href="#" className={`text-sm opacity-80 hover:opacity-100 ${styles.navText}`}>Inventario</a>
          <a href="#" className={`text-sm opacity-80 hover:opacity-100 ${styles.navText}`}>Nosotros</a>
          <a href="#" className={`text-sm opacity-80 hover:opacity-100 ${styles.navText}`}>Contacto</a>
        </div>
      </nav>

      <header className={styles.hero}>
        <h1 className={styles.heroTitle}>Encuentra tu próximo vehículo.</h1>
        <p className={styles.heroSubtitle}>La mejor selección de unidades premium, listas para entregar.</p>
        <div className="mt-10">
          <button className={styles.buttonPrimary}>Ver Inventario Completo</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {autosDemo.map((auto) => (
            <div key={auto.id} className={styles.cardContainer}>
              <div className={styles.cardImage}>
                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                  <svg className="w-16 h-16 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/></svg>
                </div>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{auto.marca} {auto.modelo}</h3>
                <p className={`text-sm opacity-70 mb-4 ${styles.navText}`}>{auto.specs}</p>
                <div className="flex justify-between items-end mt-4">
                  <span className={styles.cardPrice}>{auto.precio}</span>
                  <button className={`${styles.buttonPrimary} !px-4 !py-2 !text-xs`}>Detalles</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      
      <footer className={`${styles.nav} py-12 mt-20 border-t-0`}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className={`${styles.navText} opacity-50 text-sm`}>© 2026 AutoMax. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
